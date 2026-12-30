# Vitrina Diaria 四宫格商业图进度与多模型交接看板

- **更新时间**：`2026-12-29`
- **基准提交**：`3886416` (`origin/main`)
- **线上地址**：`https://vueltacole.com/vitrina.html`
- **选品与制作规范**：见 [flagship-sku-studio.md](./flagship-sku-studio.md) 与 `.agent/skills/flagship-sku-studio/SKILL.md`（已写入第零阶段去重铁律）

---

## 1. 当前总体进度

- **Top 100 爆款池**：**41 / 100（41%）** 已完成多图/四宫格套图（加上独立旗舰 `PP948`，全馆共 **42 / 101**）。
- **2026-12-29 本轮已完成并上线**：
  - `51df7a4`：修复 `PE224-1`、`PE140A-12`、`PP633-1` 被 `FLAGSHIP_ITEMS` 提前 return 遮蔽的问题；补齐 `PE439` 第 4 张微距特写图。
  - `1a456ed`：登记 4 套已有本地四宫格目录至 `LOCAL_4GRID_OVERRIDES`（`#37 PN165-03`、`#51 PP066`、`#57 PE300`、`#58 PE216A`）。
  - `64e1e88`：写入第零阶段选品与系列去重铁律（同色系/同规格只做 1 套通用图；剔除记录卡/信封/普通纸品耗材）。
  - `e74fe46`：完成并上线 **`#48 PG128`**（蛋形双孔卷笔刀+可替换橡皮擦）。
  - `3886416`：完成并上线 **`#70 PE471`**（2.6mm 60°C 耐水洗黑色布艺纺织笔）。

---

## 2. 后续队列（已按第零阶段原则去重）

> 2026-12-30 · KY-OPS-01 复用五套素材，源代码已登记。生产进度待合并、重新构建及在线核对后更新。双语视频由 kyrmax.de/media/ 托管。协作记录见 [内容中心](https://github.com/nicolas9366/kyrmax-content-ops)。

> **重要提醒**：开始前先 `git pull origin main`，阅读 `docs/production/flagship-sku-studio.md` 第零～第三阶段；切勿重复制作 `PP631-*`、`PA457-*`、`PE140*`、`PE224*`、`PE240*`、`PE486*`、`PN300`/`PN331`、`PN165*` 等同系列变体或日常纸品耗材。

| 优先级 | 排名 | SKU | 产品名称 | 包规 / 箱规 | 备注 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 已登记 · 待上线验收 | #65 | `PP053` | 液体硅胶 100ml (`PEGAMENTO DE SILICONA LÍQUIDA 100 ml`) | 12 / 144 | 复用原片与方图，不重复生成 |
| 已登记 · 待上线验收 | #95 | `PE025N` | 黑色科学函数计算器 (`CALCULADORA CIENTÍFICA NEGRO`) | 10 / 80 | 复用原片与方图，不重复生成 |
| 已登记 · 待上线验收 | #68 | `PP851` | 12色经典水彩笔 (`ROTULADORES CLÁSICOS 12 Uds.`) | 12 / 144 | 复用原片与方图，不重复生成 |
| 已登记 · 待上线验收 | #75 | `PP231` | 专业圆头画笔 3支装 (`PINCEL REDONDO PROFESIONAL 3 Uds.`) | 12 / 288 | 复用原片与方图，不重复生成 |
| 备选 | #88 | `PP930` | 12色儿童塑料蜡笔 (`CERA PLÁSTICA KIDS 12 Uds.`) | 12 / 144 | 开学刚需 |
| 已登记 · 待上线验收 | #96 | `PB650` | 精装 A5 商务记事本 (`CUADERNO DE NOTAS TAPA FORRADA NEGRO A5`) | 6 / 48 | 复用原片与方图，不重复生成 |
| 备选 | #61 | `PA144` | 塑料套尺 4件套 (`REGLAS DE DIBUJO 4 PIEZAS`) | 12 / 144 | 几何测量套装 |
| 备选 | #86 | `PE135` | 0.7mm 自动铅笔+笔芯 (`PORTAMINAS AGARRE FÁCIL 0.7 mm`) | 12 / 288 | 书写套装 |

---

## 3. 上线标准操作步骤

1. 从 `src/data/mainpaper_catalog_no_price.json` 按 `usercode == "<SKU>"` 提取官方 `imageUrl`，**先看原图再生成**。
2. 生成 4 张 1:1 无字商业图并放入 `public/daily/vitrina/<SKU>/`（`hero_pack.jpg`、`model_ad.jpg`、`scene_01.jpg`、`detail_01.jpg`）。
3. 在 `src/data/dailyVitrinaDB.ts` 的 `LOCAL_4GRID_OVERRIDES` 登记 4 张图路径与中/英/西三语图注。
4. 运行 `npm run build`（自动执行 `tsc -b` 与 `scripts/build_for_netcup.mjs`，同步 `public/daily/` -> `daily/` 并更新静态资源）。
5. 提交并 `git push origin main`，Netcup Plesk 自动拉取上线 `vueltacole.com/vitrina.html`。
