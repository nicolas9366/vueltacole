import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = process.cwd();
const CATALOG_JS_URL = 'https://kyrmax.de/media/catalog.js';
const MEDIA_BASE = 'https://kyrmax.de/media/';

async function main() {
  console.log(`Fetching ${CATALOG_JS_URL}...`);
  const res = await fetch(CATALOG_JS_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching catalog.js`);
  const code = await res.text();

  const sandbox = {};
  vm.runInNewContext(code + '\nthis.__entries = entries;', sandbox);
  const entries = sandbox.__entries || [];

  const top100 = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/data/top100PromoDB.json'), 'utf8')
  ).items;
  const top100Set = new Set(top100.map((x) => x.sku));

  const mainCatRaw = JSON.parse(
    fs.readFileSync(path.join(rootDir, 'src/data/mainpaper_catalog_no_price.json'), 'utf8')
  );
  const mainCatItems = Array.isArray(mainCatRaw)
    ? mainCatRaw
    : mainCatRaw.items || mainCatRaw.products || [];
  const mainCatMap = new Map();
  for (const item of mainCatItems) {
    if (item.usercode) mainCatMap.set(item.usercode.toUpperCase(), item);
  }

  const localVitrinaDir = path.join(rootDir, 'public/daily/vitrina');
  const localDirs = new Set(
    fs.existsSync(localVitrinaDir) ? fs.readdirSync(localVitrinaDir) : []
  );

  const overrides = {};
  const extraItems = [];
  const videoLinks = {};

  for (const entry of entries) {
    const sku = (entry.sku || entry.id || '').toUpperCase();
    if (!sku || !Array.isArray(entry.images) || entry.images.length < 4) continue;
    // Skip non-SKU brand/editorial entries (must look like a product code with digits)
    if (!/[A-Z]{2}\d/.test(sku)) continue;

    const anchor = (entry.id || sku).toLowerCase();
    if (entry.video) {
      videoLinks[sku] = {
        zh: `${MEDIA_BASE}#${anchor}`,
        es: `${MEDIA_BASE}?lang=es#${anchor}`,
      };
    }

    // Do not overwrite verified local vueltacole 4-grid suites
    if (localDirs.has(sku)) continue;

    const labels = [
      { zh: `${sku} · 包装与商品主图`, en: `${sku} · Packaging & Product Hero`, es: `${sku} · Envase y Producto` },
      { zh: `${sku} · 核心工艺微距特写`, en: `${sku} · Craft & Functional Macro`, es: `${sku} · Macro de detalle` },
      { zh: `${sku} · 创意使用场景俯拍`, en: `${sku} · Creative Use Flat-Lay`, es: `${sku} · Escena creativa` },
      { zh: `${sku} · 西班牙实景氛围大片`, en: `${sku} · Mediterranean Lifestyle Shot`, es: `${sku} · Ambiente real en España` },
    ];

    const images = entry.images.slice(0, 4).map((rel, idx) => {
      const fullUrl = `${MEDIA_BASE}${rel}`;
      return {
        src: fullUrl,
        downloadUrl: fullUrl,
        labelZh: labels[idx].zh,
        labelEn: labels[idx].en,
        labelEs: labels[idx].es,
      };
    });

    if (top100Set.has(sku)) {
      overrides[sku] = images;
    } else {
      const cat = mainCatMap.get(sku) || {};
      const titleClean = (entry.title || sku).trim();
      const namecn = cat.namecn || titleClean;
      const namees = cat.namees || titleClean;
      const packet = cat.packet || 12;
      const box = cat.box || 48;
      extraItems.push({
        sku,
        id: anchor,
        ean: cat.code || '',
        rank: cat.salesRank && cat.salesRank < 90000 ? cat.salesRank : 120,
        namecn,
        namees,
        titleTheme: titleClean,
        category: cat.category || cat.deptEs || '',
        subcat: cat.subZh || cat.subEs || '',
        packet,
        box,
        images,
      });
    }
  }

  const out = {
    syncedAt: new Date().toISOString().slice(0, 10),
    source: CATALOG_JS_URL,
    top100OverrideCount: Object.keys(overrides).length,
    extraItemCount: extraItems.length,
    videoLinkCount: Object.keys(videoLinks).length,
    overrides,
    extraItems,
    videoLinks,
  };

  const outPath = path.join(rootDir, 'src/data/kyrmaxMediaSync.json');
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8');
  console.log(
    `Synced kyrmax.de/media -> ${outPath}: ${out.top100OverrideCount} Top100 overrides, ${out.extraItemCount} extra items, ${out.videoLinkCount} bilingual video links.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
