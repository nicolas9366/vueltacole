import top100Raw from './top100PromoDB.json';
import kyrmaxSync from './kyrmaxMediaSync.json';

export type VitrinaCategory = 'writing' | 'art' | 'office' | 'paper';

export interface DailyVitrinaImage {
  src: string;
  downloadUrl: string;
  labelZh: string;
  labelEn: string;
  labelEs: string;
}

export interface DailyVitrinaVideo {
  embedUrl: string;
  downloadUrl: string;
  titleZh: string;
  titleEn: string;
  titleEs: string;
  tagZh: string;
  tagEn: string;
  tagEs: string;
}

export interface DailyVitrinaEntry {
  id: string;
  rank: number;
  sku: string;
  ean: string;
  catKey: VitrinaCategory;
  packInfoZh: string;
  packInfoEn: string;
  packInfoEs: string;
  titleZh: string;
  titleEn: string;
  titleEs: string;
  taglineZh: string;
  taglineEn: string;
  taglineEs: string;
  highlightsZh: string[];
  highlightsEn: string[];
  highlightsEs: string[];
  heroImage: string;
  images: DailyVitrinaImage[];
  videos: DailyVitrinaVideo[];
  kyrmaxVideoUrl?: { zh: string; es: string };
  shareTextZh: string;
  shareTextEn: string;
  shareTextEs: string;
}

const gdImg = (id: string) => `https://lh3.googleusercontent.com/d/${id}=w1200`;
const gdDl = (id: string) => `https://drive.google.com/uc?export=download&id=${id}`;
const gdVid = (id: string) => `https://drive.google.com/file/d/${id}/preview`;

function detectCategory(cat: string, subcat: string, namees: string): VitrinaCategory {
  const txt = `${cat} ${subcat} ${namees}`.toUpperCase();
  if (
    txt.includes('ACRÍLIC') ||
    txt.includes('TÉMPERA') ||
    txt.includes('PINTURA') ||
    txt.includes('PINCEL') ||
    txt.includes('ACUARELA') ||
    txt.includes('PLASTILINA') ||
    txt.includes('ARCILLA') ||
    txt.includes('美术') ||
    txt.includes('颜料')
  ) {
    return 'art';
  }
  if (
    txt.includes('CUADERNO') ||
    txt.includes('BLOC') ||
    txt.includes('CARPETA') ||
    txt.includes('AGENDA') ||
    txt.includes('ARCHIVADOR') ||
    txt.includes('CARTULINA') ||
    txt.includes('本') ||
    txt.includes('纸')
  ) {
    return 'paper';
  }
  if (
    txt.includes('MARCADOR') ||
    txt.includes('ROTULADOR') ||
    txt.includes('BOLÍGRAFO') ||
    txt.includes('LÁPIZ') ||
    txt.includes('PORTAMINA') ||
    txt.includes('SUBRAYADOR') ||
    txt.includes('笔')
  ) {
    return 'writing';
  }
  return 'office';
}

const FLAGSHIP_ITEMS: Record<string, DailyVitrinaEntry> = {
  "PE224-1": {
  "id": "pe224-1",
  "rank": 23,
  "sku": "PE224-1",
  "ean": "8435250996988",
  "catKey": "writing",
  "heroImage": "https://lh3.googleusercontent.com/d/1QMotsIU6khZ-Wx9d4vH9A2I2pxz1FQTL=w1200",
  "images": [
{
  "src": "https://lh3.googleusercontent.com/d/1pYsyOAVdUEF2lbFud7sOF_E6myl9Cx7F=w1200",
  "downloadUrl": "https://drive.google.com/uc?export=download&id=1pYsyOAVdUEF2lbFud7sOF_E6myl9Cx7F",
  "labelZh": "产品与包装展示",
  "labelEn": "Product and packaging",
  "labelEs": "Producto y envase"
},
    {
      "src": "https://lh3.googleusercontent.com/d/1QMotsIU6khZ-Wx9d4vH9A2I2pxz1FQTL=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1QMotsIU6khZ-Wx9d4vH9A2I2pxz1FQTL",
      "labelZh": "桌面平铺",
      "labelEn": "Desk flat-lay",
      "labelEs": "Vista cenital"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1JFZsBSwBka0hWzXuGizsHss-QtqnR2Q7=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1JFZsBSwBka0hWzXuGizsHss-QtqnR2Q7",
      "labelZh": "日常使用",
      "labelEn": "In use",
      "labelEs": "En uso"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1cYM7Q56NOXaQsVRxFMmMGucZLVULYlk5=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1cYM7Q56NOXaQsVRxFMmMGucZLVULYlk5",
      "labelZh": "场景陈列",
      "labelEn": "Product display",
      "labelEs": "Presentación"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/10dTcfTD9KchxRqku1LhmRF_89BaWBlmF=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=10dTcfTD9KchxRqku1LhmRF_89BaWBlmF",
      "labelZh": "结构微距",
      "labelEn": "Detail macro",
      "labelEs": "Detalle macro"
    }
  ],
  "videos": [
    {
      "embedUrl": "https://drive.google.com/file/d/1LmNbJ91x1KY_uoPZWF0_6iDiCyGD1A2d/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1LmNbJ91x1KY_uoPZWF0_6iDiCyGD1A2d",
      "titleZh": "中文门店选品介绍",
      "titleEn": "Chinese retail product introduction",
      "titleEs": "Presentación comercial en chino",
      "tagZh": "B2B中文",
      "tagEn": "B2B Chinese",
      "tagEs": "B2B chino"
    },
    {
      "embedUrl": "https://drive.google.com/file/d/161v1SfJOju8zyOwrUPWS5OyU-OQKRwna/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=161v1SfJOju8zyOwrUPWS5OyU-OQKRwna",
      "titleZh": "西语日常使用介绍",
      "titleEn": "Spanish everyday use introduction",
      "titleEs": "Presentación de uso en español",
      "tagZh": "B2C西语",
      "tagEn": "B2C Spanish",
      "tagEs": "B2C español"
    }
  ],
  "packInfoZh": "2支/份 · 12份/包 · 324份/箱",
  "titleZh": "0.7mm蓝黑中性笔双支装",
  "taglineZh": "透明笔杆 · 螺纹握区 · 按动结构",
  "highlightsZh": [
    "蓝、黑两色搭配，适合日常记事",
    "0.7mm笔尖，按动伸缩",
    "透明笔杆与螺纹握区"
  ],
  "shareTextZh": "0.7mm蓝黑中性笔双支装 · 透明笔杆 · 螺纹握区 · 按动结构",
  "packInfoEn": "2 pens/set · 12 sets/pack · 324 sets/carton",
  "titleEn": "0.7 mm Gel Pens · Blue & Black Pair",
  "taglineEn": "Clear barrel · Ribbed grip · Retractable tip",
  "highlightsEn": [
    "Blue and black ink pair for daily notes",
    "Retractable 0.7 mm ballpoint",
    "Clear barrel with ribbed grip"
  ],
  "shareTextEn": "0.7 mm Gel Pens · Blue & Black Pair · Clear barrel · Ribbed grip · Retractable tip",
  "packInfoEs": "2 bolígrafos/juego · 12 juegos/pack · 324 juegos/caja",
  "titleEs": "Bolígrafos de gel 0,7 mm · azul y negro",
  "taglineEs": "Cuerpo transparente · Agarre estriado · Punta retráctil",
  "highlightsEs": [
    "Juego de tinta azul y negra para notas diarias",
    "Punta de 0,7 mm con mecanismo retráctil",
    "Cuerpo transparente y agarre estriado"
  ],
  "shareTextEs": "Bolígrafos de gel 0,7 mm · azul y negro · Cuerpo transparente · Agarre estriado · Punta retráctil"
},
  "PE140A-12": {
  "id": "pe140a-12",
  "rank": 24,
  "sku": "PE140A-12",
  "ean": "8435464149750",
  "catKey": "writing",
  "heroImage": "https://lh3.googleusercontent.com/d/13rpYsqN_AZWEMu93KgBT2i_qoOjRPLTw=w1200",
  "images": [
{
  "src": "https://lh3.googleusercontent.com/d/13vvw8A0RfENnzsX9M5_sD00ZdplYwaJR=w1200",
  "downloadUrl": "https://drive.google.com/uc?export=download&id=13vvw8A0RfENnzsX9M5_sD00ZdplYwaJR",
  "labelZh": "原包装",
  "labelEn": "Retail packaging",
  "labelEs": "Envase original"
},
    {
      "src": "https://lh3.googleusercontent.com/d/13rpYsqN_AZWEMu93KgBT2i_qoOjRPLTw=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=13rpYsqN_AZWEMu93KgBT2i_qoOjRPLTw",
      "labelZh": "桌面平铺",
      "labelEn": "Desk flat-lay",
      "labelEs": "Vista cenital"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1HRiGQK_IsW4X2rLjOGsxESVUUeJLwWA2=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1HRiGQK_IsW4X2rLjOGsxESVUUeJLwWA2",
      "labelZh": "日常使用",
      "labelEn": "In use",
      "labelEs": "En uso"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1kddd20dbpWX3Hkzl6DAoP0Zs_yQ_lC6u=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1kddd20dbpWX3Hkzl6DAoP0Zs_yQ_lC6u",
      "labelZh": "场景陈列",
      "labelEn": "Product display",
      "labelEs": "Presentación"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1QhlMBWucx_HZRNiR30mVqsQ6ORPejCrF=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1QhlMBWucx_HZRNiR30mVqsQ6ORPejCrF",
      "labelZh": "结构微距",
      "labelEn": "Detail macro",
      "labelEs": "Detalle macro"
    }
  ],
  "videos": [
    {
      "embedUrl": "https://drive.google.com/file/d/1MnxsDdCp9P6K28yumS9XEVm2uHwD9gu3/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1MnxsDdCp9P6K28yumS9XEVm2uHwD9gu3",
      "titleZh": "中文门店选品介绍",
      "titleEn": "Chinese retail product introduction",
      "titleEs": "Presentación comercial en chino",
      "tagZh": "B2B中文",
      "tagEn": "B2B Chinese",
      "tagEs": "B2B chino"
    },
    {
      "embedUrl": "https://drive.google.com/file/d/1DO97twNQ1lf-NMaV8Rc1TCmiYisXX9kU/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1DO97twNQ1lf-NMaV8Rc1TCmiYisXX9kU",
      "titleZh": "西语日常使用介绍",
      "titleEn": "Spanish everyday use introduction",
      "titleEs": "Presentación de uso en español",
      "tagZh": "B2C西语",
      "tagEn": "B2C Spanish",
      "tagEs": "B2C español"
    }
  ],
  "packInfoZh": "12支/份 · 12份/包 · 144份/箱",
  "titleZh": "1.0mm蓝色圆珠笔12支装",
  "taglineZh": "透明笔杆 · 深蓝握套 · 按动式",
  "highlightsZh": [
    "12支蓝色圆珠笔，供日常书写使用",
    "1.0mm笔尖与按动结构",
    "透明笔杆，深蓝握套和塑料笔夹"
  ],
  "shareTextZh": "1.0mm蓝色圆珠笔12支装 · 透明笔杆 · 深蓝握套 · 按动式",
  "packInfoEn": "12 pens/set · 12 sets/pack · 144 sets/carton",
  "titleEn": "1.0 mm Blue Ballpoint Pens · Set of 12",
  "taglineEn": "Clear barrel · Navy grip · Retractable",
  "highlightsEn": [
    "Twelve blue ballpoints for daily writing",
    "1.0 mm retractable tips",
    "Clear barrel, navy grip and plastic clip"
  ],
  "shareTextEn": "1.0 mm Blue Ballpoint Pens · Set of 12 · Clear barrel · Navy grip · Retractable",
  "packInfoEs": "12 bolígrafos/juego · 12 juegos/pack · 144 juegos/caja",
  "titleEs": "Bolígrafos azules 1,0 mm · 12 unidades",
  "taglineEs": "Cuerpo transparente · Agarre azul · Retráctil",
  "highlightsEs": [
    "Doce bolígrafos azules para escritura diaria",
    "Puntas de 1,0 mm retráctiles",
    "Cuerpo transparente, agarre azul y clip de plástico"
  ],
  "shareTextEs": "Bolígrafos azules 1,0 mm · 12 unidades · Cuerpo transparente · Agarre azul · Retráctil"
},
  "PP633-1": {
  "id": "pp633-1",
  "rank": 25,
  "sku": "PP633-1",
  "ean": "8435250985210",
  "catKey": "art",
  "heroImage": "https://lh3.googleusercontent.com/d/1M6M1SmM2k46qykABZTQLlxqgZQOJLpi-=w1200",
  "images": [
{
  "src": "https://lh3.googleusercontent.com/d/1I9MRNQYh-PuwGU-Fg1xYhNOW7i_edurk=w1200",
  "downloadUrl": "https://drive.google.com/uc?export=download&id=1I9MRNQYh-PuwGU-Fg1xYhNOW7i_edurk",
  "labelZh": "产品与包装展示",
  "labelEn": "Product and packaging",
  "labelEs": "Producto y envase"
},
    {
      "src": "https://lh3.googleusercontent.com/d/1M6M1SmM2k46qykABZTQLlxqgZQOJLpi-=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1M6M1SmM2k46qykABZTQLlxqgZQOJLpi-",
      "labelZh": "桌面平铺",
      "labelEn": "Desk flat-lay",
      "labelEs": "Vista cenital"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1H8R12ExnSCUneuzzQNXacjXwzwXhyFSA=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1H8R12ExnSCUneuzzQNXacjXwzwXhyFSA",
      "labelZh": "日常使用",
      "labelEn": "In use",
      "labelEs": "En uso"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1ZptB5iO0K3fOY04BPk2coYvx8WfF0qwh=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1ZptB5iO0K3fOY04BPk2coYvx8WfF0qwh",
      "labelZh": "场景陈列",
      "labelEn": "Product display",
      "labelEs": "Presentación"
    },
    {
      "src": "https://lh3.googleusercontent.com/d/1frLtirTeSm6L2a2FaBM_Ac7rHkZP3Cvo=w1200",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1frLtirTeSm6L2a2FaBM_Ac7rHkZP3Cvo",
      "labelZh": "结构微距",
      "labelEn": "Detail macro",
      "labelEs": "Detalle macro"
    }
  ],
  "videos": [
    {
      "embedUrl": "https://drive.google.com/file/d/1rnV30T1bFIByaBJ9mHG1TRjsSlEdbB1s/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1rnV30T1bFIByaBJ9mHG1TRjsSlEdbB1s",
      "titleZh": "中文门店选品介绍",
      "titleEn": "Chinese retail product introduction",
      "titleEs": "Presentación comercial en chino",
      "tagZh": "B2B中文",
      "tagEn": "B2B Chinese",
      "tagEs": "B2B chino"
    },
    {
      "embedUrl": "https://drive.google.com/file/d/1JaUdWWWGKomNOLVwK6ILnP800Dqmmf14/preview",
      "downloadUrl": "https://drive.google.com/uc?export=download&id=1JaUdWWWGKomNOLVwK6ILnP800Dqmmf14",
      "titleZh": "西语日常使用介绍",
      "titleEn": "Spanish everyday use introduction",
      "titleEs": "Presentación de uso en español",
      "tagZh": "B2C西语",
      "tagEn": "B2C Spanish",
      "tagEs": "B2C español"
    }
  ],
  "packInfoZh": "75ml/支 · 6支/包 · 96支/箱",
  "titleZh": "Artix金属金色丙烯颜料75ml",
  "taglineZh": "金属金色 · 软管包装 · 画笔创作",
  "highlightsZh": [
    "金属金色丙烯颜料，适合绘画与手工创作",
    "75ml软管，挤入调色盘后用画笔上色",
    "黑金包装，带挂孔封口"
  ],
  "shareTextZh": "Artix金属金色丙烯颜料75ml · 金属金色 · 软管包装 · 画笔创作",
  "packInfoEn": "75 ml/tube · 6 tubes/pack · 96 tubes/carton",
  "titleEn": "Artix Metallic Gold Acrylic Paint · 75 ml",
  "taglineEn": "Metallic gold · Squeeze tube · Brush painting",
  "highlightsEn": [
    "Metallic gold acrylic for painting and craft projects",
    "75 ml tube; dispense onto a palette and use a brush",
    "Black-and-gold packaging with hanging slot"
  ],
  "shareTextEn": "Artix Metallic Gold Acrylic Paint · 75 ml · Metallic gold · Squeeze tube · Brush painting",
  "packInfoEs": "75 ml/tubo · 6 tubos/pack · 96 tubos/caja",
  "titleEs": "Pintura acrílica Artix oro metalizado · 75 ml",
  "taglineEs": "Oro metalizado · Tubo flexible · Pintura con pincel",
  "highlightsEs": [
    "Acrílico oro metalizado para pintura y manualidades",
    "Tubo de 75 ml; aplica con pincel desde la paleta",
    "Envase negro y dorado con orificio para colgar"
  ],
  "shareTextEs": "Pintura acrílica Artix oro metalizado · 75 ml · Oro metalizado · Tubo flexible · Pintura con pincel"
},
  PP948: {
    id: 'pp948',
    rank: 0,
    sku: 'PP948-1 / PP948-2 / PP948-3',
    ean: '8435721054384',
    catKey: 'art',
    packInfoZh: '12色 6盒/包·96盒/箱 ｜ 24色 6盒/包·48盒/箱 ｜ 36色 6盒/包·36盒/箱',
    packInfoEn: '12c: 6/pack · 96/ctn ｜ 24c: 6/pack · 48/ctn ｜ 36c: 6/pack · 36/ctn',
    packInfoEs: '12 col: 6/pack · 96/caja ｜ 24 col: 6/pack · 48/caja ｜ 36 col: 6/pack · 36/caja',
    titleZh: 'MP* STYLE 直液丙烯软头马克笔',
    titleEn: 'MP* STYLE Liquid-Ink Acrylic Brush Markers',
    titleEs: 'MP* STYLE Rotulador Acrílico Punta Pincel',
    taglineZh: '弹性软毛刷头 1.5–6mm · 直液控墨视窗 · 黑底高遮盖 · 干后防水耐光',
    taglineEn: 'Flexible 1.5–6 mm brush tip · Direct ink regulator · Extra opaque · Waterproof dry finish',
    taglineEs: 'Punta pincel flexible 1,5–6 mm · Tinta directa · Extra opaco multisuperficie · Impermeable',
    highlightsZh: [
      '直液控墨鳍片视窗，无需按压摇晃，出墨均匀不断水',
      '黑卡纸、黑色陶瓷杯、石头、原木、牛仔布、金属水壶一笔盖色',
      '干透后防水耐光，欧标挂孔彩盒自带多材质使用示例图，陈列即成交',
    ],
    highlightsEn: [
      'Visible direct-ink regulator window: smooth steady flow without shaking or pumping',
      'Extra-opaque coverage on black paper, ceramic, river stone, wood, denim & metal',
      'Waterproof & lightfast once dry; Euro-hook display box shows multi-surface examples',
    ],
    highlightsEs: [
      'Regulador de tinta directa con ventana transparente, flujo continuo sin agitar',
      'Máxima cobertura extra opaca sobre cartulina negra, cerámica, piedra, madera, tela y metal',
      'Resistente al agua y a la luz al secar; caja con eurocolgador lista para lineal',
    ],
    heroImage: "https://lh3.googleusercontent.com/d/13vvw8A0RfENnzsX9M5_sD00ZdplYwaJR=w1200",
    images: [
{
  "src": "https://lh3.googleusercontent.com/d/1T7JAd6snTKUVKnHQAbBdgmDhmjLereNS=w1200",
  "downloadUrl": "https://drive.google.com/uc?export=download&id=1T7JAd6snTKUVKnHQAbBdgmDhmjLereNS",
  "labelZh": "12色与原盒",
  "labelEn": "12 colours and original box",
  "labelEs": "12 colores y caja original"
},
      {
        src: gdImg('1vHb77nyphoS6AAU_J-KEj6ELtU9_OTFD'),
        downloadUrl: gdDl('1vHb77nyphoS6AAU_J-KEj6ELtU9_OTFD'),
        labelZh: '西班牙消费者上镜展示 1',
        labelEn: 'Spanish Creator Showcase 1',
        labelEs: 'Creadora en España 1',
      },
      {
        src: gdImg('17WNX9C7ubQp16eI4lg1P3rGChfmYMC_i'),
        downloadUrl: gdDl('17WNX9C7ubQp16eI4lg1P3rGChfmYMC_i'),
        labelZh: '俯拍桌面平铺创意工坊',
        labelEn: 'Overhead creative desk flat-lay',
        labelEs: 'Vista cenital mesa creativa',
      },
      {
        src: gdImg('1g-07Ls_IOWReMuwlJG9eDbzUHet04F7x'),
        downloadUrl: gdDl('1g-07Ls_IOWReMuwlJG9eDbzUHet04F7x'),
        labelZh: '手持软头笔点绘鹅卵石',
        labelEn: 'Brush painting on river stone',
        labelEs: 'Pintando sobre piedra natural',
      },
      {
        src: gdImg('1t9FUX4-HwUFYSl3AhjFWSAJvdz2cL7UU'),
        downloadUrl: gdDl('1t9FUX4-HwUFYSl3AhjFWSAJvdz2cL7UU'),
        labelZh: '西班牙消费者上镜展示 2',
        labelEn: 'Spanish Creator Showcase 2',
        labelEs: 'Creadora en España 2',
      },
      {
        src: gdImg('1wVhegMwisr7n_SkOx7j-Ty5AWhLZL0pC'),
        downloadUrl: gdDl('1wVhegMwisr7n_SkOx7j-Ty5AWhLZL0pC'),
        labelZh: '牛仔布·木片·石头·金属壶多材质展示',
        labelEn: 'Denim, wood, stone & metal showcase',
        labelEs: 'Aplicación en tela, madera, piedra y metal',
      },
      {
        src: gdImg('16vGz21xYRBIm_ukYB2aTVFwGoiH5PWDr'),
        downloadUrl: gdDl('16vGz21xYRBIm_ukYB2aTVFwGoiH5PWDr'),
        labelZh: '黑瓷盘防水凝珠与笔触细节',
        labelEn: 'Waterproof droplets & brush macro',
        labelEs: 'Detalle impermeable y trazo 1,5–6 mm',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1eyrlWRUZOUUm35O_cKgoSdZ_HFQ7jSiE'),
        downloadUrl: gdDl('1eyrlWRUZOUUm35O_cKgoSdZ_HFQ7jSiE'),
        titleZh: '百元店老板选品短剧《老王的逆袭》',
        titleEn: 'B2B Retail Short: PP948 Bestseller',
        titleEs: 'Corto B2B para Bazares: El éxito de PP948',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1tLuZyPC-M6a_gfTOnJPFevNFC7DD9zkw'),
        downloadUrl: gdDl('1tLuZyPC-M6a_gfTOnJPFevNFC7DD9zkw'),
        titleZh: '西班牙语消费种草短剧《Lucía 的礼物急救》',
        titleEn: 'Consumer Spot: Lucía DIY Rescue',
        titleEs: 'Spot TV España: Lucía salva el regalo con PP948',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '最近店里走得特别快的一款直液丙烯软头笔，型号 PP948，12、24、36色都齐。\n' +
      '不用摇也不用按压，直接在石头、黑卡纸、牛仔布、木片或者水壶上画，遮盖力很强，干透之后碰水也不花。\n' +
      '盒面自带使用效果图，挂在文具区很吸引人，有需要备货的老板随时联系。',
    shareTextEn:
      'Loving how versatile these MP* PP948 acrylic brush markers are. Smooth liquid-ink flow, rich coverage even on black paper, stone, denim, and ceramic, and waterproof once dry.',
    shareTextEs:
      'Así quedan los rotuladores acrílicos punta pincel MP* PP948 sobre piedra, madera, tela vaquera o cerámica negra. Tinta fluida, súper cubriente y resistente al agua al secar.',
  },
  PE517: {
    id: 'pe517',
    rank: 8,
    sku: 'PE517',
    ean: '8435250904600',
    catKey: 'writing',
    packInfoZh: '6支吸塑超值装 ｜ 12 挂板/包 · 144 挂板/箱',
    packInfoEn: 'Blister 6 Pcs Value Pack ｜ 12 packs/inner · 144 packs/carton',
    packInfoEs: 'Blíster 6 Uds. Pack Ahorro ｜ 12 packs/bolsa · 144 packs/caja',
    titleZh: 'MP* 马卡龙柔色荧光笔 6支超值装',
    titleEn: 'MP* Pastel Highlighters 6-Pack Value Set',
    titleEs: 'MP* Marcador Pastel 6 Uds. Pack Ahorro',
    taglineZh: '6种马卡龙柔色 · 1–3 mm 斜头可粗可细 · 水性不晕纸 · 13.5 cm 便携笔身',
    taglineEn: '6 aesthetic pastel tones · 1–3 mm chisel tip · Water-based no-bleed ink · 13.5 cm',
    taglineEs: '6 tonos pastel · Punta biselada 1–3 mm · Tinta base agua sin traspasar · 13,5 cm',
    highlightsZh: [
      '奶油黄、薄荷绿、天空蓝、香芋紫、樱花粉、蜜桃橘 6 色柔和护眼不刺眼',
      '1–3 mm 耐磨斜头设计，横划重点、竖勾细线一本笔记全搞定',
      '欧标挂孔吸塑超值 6 支装，西班牙学生党与办公族高复购爆款，陈列即走量',
    ],
    highlightsEn: [
      '6 soft eye-friendly pastel shades: butter yellow, mint, sky blue, lilac, blush pink & peach',
      'Durable 1–3 mm beveled chisel tip for wide highlights and crisp 1 mm underlines',
      'Retail-ready Euro-hook blister 6-pack with fast sell-through for school & office',
    ],
    highlightsEs: [
      '6 tonos pastel suaves que protegen la vista y dejan apuntes estéticos',
      'Punta biselada de 1 a 3 mm para subrayar títulos o trazar líneas finas',
      'Blíster Pack Ahorro de 6 uds con eurocolgador, top ventas escolar y oficina',
    ],
    heroImage: '/daily/2026-11-18/pe517_scene_01.jpg',
    images: [
      {
        src: gdImg('1WWEVsxgV9ouaQ8z9MvB8RFJIF887KoEd'),
        downloadUrl: gdDl('1WWEVsxgV9ouaQ8z9MvB8RFJIF887KoEd'),
        labelZh: '俯拍书桌笔记与6色平铺',
        labelEn: 'Overhead study desk flat-lay',
        labelEs: 'Vista cenital apuntes y 6 tonos',
      },
      {
        src: gdImg('1ktl9r3OqOS_4xj-CXw18guXLtcXVBSCu'),
        downloadUrl: gdDl('1ktl9r3OqOS_4xj-CXw18guXLtcXVBSCu'),
        labelZh: '手持周计划本划重点场景',
        labelEn: 'Weekly planner highlighting',
        labelEs: 'Subrayando en agenda semanal',
      },
      {
        src: gdImg('1hF81qrV0aTtSY_-WzmcZwieOr-ZFnQ2I'),
        downloadUrl: gdDl('1hF81qrV0aTtSY_-WzmcZwieOr-ZFnQ2I'),
        labelZh: '桌面陈列与学习便签搭配',
        labelEn: 'Desk display & pastel notes',
        labelEs: 'Display de escritorio y notas',
      },
      {
        src: gdImg('13-IeOBtbuZuTEI7sOTklTRGBg5MZUwSB'),
        downloadUrl: gdDl('13-IeOBtbuZuTEI7sOTklTRGBg5MZUwSB'),
        labelZh: '1–3mm斜头粗细笔触微距',
        labelEn: '1–3 mm chisel tip macro',
        labelEs: 'Detalle punta biselada 1–3 mm',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1NpSIP_2l1RG4UvNzGsU9z8ZcZml329vg'),
        downloadUrl: gdDl('1NpSIP_2l1RG4UvNzGsU9z8ZcZml329vg'),
        titleZh: '百元店老板选品短剧《柔色荧光笔破局》',
        titleEn: 'B2B Retail Short: Why PE517 Sells Fast',
        titleEs: 'Corto B2B: Por qué PE517 vuela del lineal',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1xY9iNZW-lEQZs8Z4fNzl_TnER6i7Jrim'),
        downloadUrl: gdDl('1xY9iNZW-lEQZs8Z4fNzl_TnER6i7Jrim'),
        titleZh: '西班牙语学习种草短剧《笔记大变身》',
        titleEn: 'Consumer Spot: Aesthetic Notes with PE517',
        titleEs: 'Spot España: Apuntes bonitos con PE517',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '这两年学生和办公族都偏爱柔和一点的色调，这款 MP* PE517 马卡龙六色荧光笔一直很稳。\n' +
      '斜头 1 到 3 毫米，划重点或者勾细线都顺手，水性墨水不透纸背，长期看笔记不刺眼，整板 6 支装陈列很醒目。',
    shareTextEn:
      'Soft pastel highlighters that make study notes much easier on the eyes. MP* PE517 comes in 6 calm shades with a 1–3 mm chisel tip and clean no-bleed ink.',
    shareTextEs:
      'Seis tonos pastel suaves que no cansan la vista y dejan los apuntes súper limpios. Punta biselada de 1 a 3 mm y tinta al agua que no traspasa el papel.',
  },
  'PP631-01': {
    id: 'pp631-01',
    rank: 1,
    sku: 'PP631-01',
    ean: '8435250982110',
    catKey: 'art',
    packInfoZh: '75 ml 钛白丙烯颜料 ｜ 6 支/包 · 96 支/箱',
    packInfoEn: '75 ml Titanium White Acrylic ｜ 6 tubes/pack · 96 tubes/carton',
    packInfoEs: 'Pintura Acrílica Blanca 75 ml ｜ 6 uds/pack · 96 uds/caja',
    titleZh: 'Artix 专业丙烯颜料 75 ml 钛白色',
    titleEn: 'Artix Paints Titanium White Acrylic 75 ml',
    titleEs: 'Pintura Acrílica Blanca Titanio 75 ml Artix',
    taglineZh: 'TOP 1 冠军单品 · 高浓度奶油膏体 · 缎面哑光 · 干后防水耐晒',
    taglineEn: '#1 Bestseller · Rich creamy body · Satin-matte finish · Waterproof once dry',
    taglineEs: 'Top #1 en ventas · Textura cremosa cubriente · Acabado satinado · Impermeable',
    highlightsZh: [
      '西班牙畅销榜第 1 名单品，深色画布一笔高遮盖不发灰',
      '奶油级厚涂质感，画笔平涂与刮刀肌理都能轻松驾驭',
      '6支一包、96支一箱，美术生、画室与百元店高频复购常青款',
    ],
    highlightsEn: [
      '#1 bestselling fine-arts SKU: high-opacity white over dark canvas',
      'Thick creamy impasto body ideal for both brush and palette knife',
      'Fast-drying waterproof satin finish; wholesale pack 6 / carton 96',
    ],
    highlightsEs: [
      'Referencia #1 en ventas: blanco titanio de alta opacidad sobre fondos oscuros',
      'Cuerpo cremoso ideal para pincel y textura con espátula',
      'Secado rápido e impermeable al secar; 6 uds/pack · 96 uds/caja',
    ],
    heroImage: gdImg('1tWtiTQan2oLZRHurc6jeq4WIvIW2RsIr'),
    images: [
      {
        src: gdImg('1tWtiTQan2oLZRHurc6jeq4WIvIW2RsIr'),
        downloadUrl: gdDl('1tWtiTQan2oLZRHurc6jeq4WIvIW2RsIr'),
        labelZh: '俯拍画室调色盘与75ml开盖场景',
        labelEn: 'Studio flat-lay with wooden palette',
        labelEs: 'Vista cenital con paleta de madera',
      },
      {
        src: gdImg('1U-6EHUl5cqwNH8Mlcp0oUMi6MjhK16Wc'),
        downloadUrl: gdDl('1U-6EHUl5cqwNH8Mlcp0oUMi6MjhK16Wc'),
        labelZh: '手持挤出奶油膏体与深蓝画布上色',
        labelEn: 'Squeezing creamy white onto palette',
        labelEs: 'Aplicando blanco sobre lienzo oscuro',
      },
      {
        src: gdImg('1X9Ctv-sn9AVx5dlqR8SnVmEflPUd-tEi'),
        downloadUrl: gdDl('1X9Ctv-sn9AVx5dlqR8SnVmEflPUd-tEi'),
        labelZh: '画架成品与陶罐画笔桌景陈列',
        labelEn: 'Tabletop easel & studio setup',
        labelEs: 'Caballete de estudio y acabado',
      },
      {
        src: gdImg('1L-Xeonqmtzi-nmYBQCWNSYI0i7tCk_0e'),
        downloadUrl: gdDl('1L-Xeonqmtzi-nmYBQCWNSYI0i7tCk_0e'),
        labelZh: '黑底刮刀厚涂遮盖力微距',
        labelEn: 'Palette knife opacity macro',
        labelEs: 'Macro de opacidad con espátula',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1OK3vXbDv-AuMZBt4MK04H_Bbr6w9nKz6'),
        downloadUrl: gdDl('1OK3vXbDv-AuMZBt4MK04H_Bbr6w9nKz6'),
        titleZh: '百元店选品短剧《第一名白色丙烯》',
        titleEn: 'B2B Retail Short: #1 White Acrylic',
        titleEs: 'Corto B2B: El blanco acrílico #1',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1VNuoiIL1F3mY2cc8n1prZZ1H5irpT18A'),
        downloadUrl: gdDl('1VNuoiIL1F3mY2cc8n1prZZ1H5irpT18A'),
        titleZh: '西班牙语美术种草短剧《一笔高遮盖》',
        titleEn: 'Consumer Spot: High Opacity White',
        titleEs: 'Spot España: Blanco Titanio Artix',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '画室和美术生日常消耗最大的就是白色丙烯。这款 Artix PP631-01 75ml 钛白色膏体很厚实，刷在深色画布上一笔就能盖住，干后防水耐晒，销量一直排在前面。',
    shareTextEn:
      'A reliable studio staple: Artix PP631-01 Titanium White Acrylic in 75 ml. Rich creamy body with strong opacity over dark canvas and a waterproof satin finish.',
    shareTextEs:
      'Un básico imprescindible de estudio: Acrílico Blanco Titanio 75 ml Artix PP631-01. Textura cremosa de alta opacidad sobre fondos oscuros y secado resistente al agua.',
  },
  'PE486-1': {
    id: 'pe486-1',
    rank: 2,
    sku: 'PE486-1',
    ean: '8435250993307',
    catKey: 'writing',
    packInfoZh: '单支吸塑永不干涸黑色记号笔 ｜ 12 支/包 · 480 支/箱',
    packInfoEn: 'No-Dry Black Permanent Marker ｜ 12 pcs/pack · 480 pcs/carton',
    packInfoEs: 'Marcador Permanente No Dry Negro ｜ 12 uds/pack · 480 uds/caja',
    titleZh: 'MP* 永不干涸黑色永久记号笔',
    titleEn: 'MP* No-Dry Black Permanent Marker',
    titleEs: 'MP* Marcador Permanente Negro No Dry',
    taglineZh: 'TOP 2 爆款 · 防干笔头配方 · 纸箱/塑料/金属/玻璃全通吃 · 速干防水',
    taglineEn: 'Top #2 Bestseller · Cap-off No-Dry ink · Cardboard, plastic, metal & glass · Waterproof',
    taglineEs: 'Top #2 en ventas · Tinta No Dry · Cartón, plástico, metal y vidrio · Resistente al agua',
    highlightsZh: [
      '西班牙畅销榜第 2 名，防干笔头久置开盖不易干涸',
      '快递纸箱、塑料袋、玻璃瓶、金属盒都能清晰书写，遇水不晕染',
      '12支/包、480支/箱，仓库打包、百元店与家庭日常刚需单品',
    ],
    highlightsEn: [
      '#2 bestselling marker: No-Dry formula resists drying out if left uncapped',
      'Writes bold crisp black on cardboard, plastic bags, glass & metal',
      'Instant-dry waterproof ink; wholesale 12 pcs/pack, 480 pcs/carton',
    ],
    highlightsEs: [
      'Top #2 en ventas: fórmula No Dry que aguanta destapado sin secarse',
      'Escribe negro intenso sobre cartón, plástico, vidrio y metal',
      'Secado rápido resistente al agua; 12 uds/pack · 480 uds/caja',
    ],
    heroImage: './daily/vitrina/PE486-1/hero_pack.jpg?v=20261120',
    images: [
      {
        src: './daily/vitrina/PE486-1/hero_pack.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE486-1/hero_pack.jpg?v=20261120',
        labelZh: '原装吸塑卡包装与开盖单品展示',
        labelEn: 'Retail blister pack & uncapped marker',
        labelEs: 'Blíster original y marcador destapado',
      },
      {
        src: './daily/vitrina/PE486-1/model_ad.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE486-1/model_ad.jpg?v=20261120',
        labelZh: '商务办公与仓库管理模特使用图',
        labelEn: 'Office & warehouse business model in use',
        labelEs: 'Modelo en oficina y gestión de almacén',
      },
      {
        src: './daily/vitrina/PE486-1/scene_01.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE486-1/scene_01.jpg?v=20261120',
        labelZh: '橡木打包台纸箱标号与原装卡纸俯拍',
        labelEn: 'Cardboard labeling & retail pack flat-lay',
        labelEs: 'Rotulación de cajas y blíster original',
      },
      {
        src: './daily/vitrina/PE486-1/detail_01.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE486-1/detail_01.jpg?v=20261120',
        labelZh: '2/3毫米圆头纤维笔尖与浓黑墨流微距',
        labelEn: '2/3mm bullet felt nib & jet-black ink macro',
        labelEs: 'Macro punta redonda 2/3mm y tinta negra',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1WP7CLOcGfCkmx6-zqldty9x24fdr9rGg'),
        downloadUrl: gdDl('1WP7CLOcGfCkmx6-zqldty9x24fdr9rGg'),
        titleZh: '百元店选品短剧《永不干涸记号笔》',
        titleEn: 'B2B Retail Short: No-Dry Marker',
        titleEs: 'Corto B2B: Marcador No Dry PE486-1',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1Snde0Jl_otk07a1Y_TuESqzgytkBteNL'),
        downloadUrl: gdDl('1Snde0Jl_otk07a1Y_TuESqzgytkBteNL'),
        titleZh: '西班牙语多材质短剧《一笔搞定包装》',
        titleEn: 'Consumer Spot: Multi-Surface Marker',
        titleEs: 'Spot España: Permanente No Dry PE486-1',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '门店、仓库打包最怕记号笔忘盖帽就干了。这款 MP* PE486-1 永不干涸黑色记号笔开盖放置也很耐用，纸箱、塑料袋、玻璃和铁盒上都能一笔黑亮快干，遇水不糊。',
    shareTextEn:
      'Everyday warehouse and shop essential: MP* PE486-1 No-Dry Black Permanent Marker. Writes bold waterproof black on cardboard, plastic, metal, and glass without drying out.',
    shareTextEs:
      'Imprescindible en almacén y tienda: marcador permanente MP* PE486-1 No Dry. Negro intenso de secado rápido y resistente al agua sobre cartón, plástico, vidrio y metal.',
  },
  'PP162-01': {
    id: 'pp162-01',
    rank: 3,
    sku: 'PP162-01',
    ean: '8435250994441',
    catKey: 'art',
    packInfoZh: '6色经典水粉颜料 ｜ 6 盒/包 · 72 盒/箱',
    packInfoEn: '6 Classic Tempera Paint Pots ｜ 6 sets/pack · 72 sets/carton',
    packInfoEs: 'Témpera 6 Colores Clásicos ｜ 6 uds/pack · 72 uds/caja',
    titleZh: 'MP* 6色经典水粉颜料套装',
    titleEn: 'MP* Tempera 6 Classic Colors Paint Set',
    titleEs: 'MP* Témpera 6 Colores Clásicos',
    taglineZh: 'TOP 3 爆款 · 红黄蓝绿黑白 6 大正色 · 细腻易洗 · 学校手工刚需',
    taglineEn: 'Top #3 Bestseller · 6 classic primary shades · Smooth & washable · School favorite',
    taglineEs: 'Top #3 en ventas · 6 colores clásicos cubrientes · Lavable con agua · Uso escolar',
    highlightsZh: [
      '西班牙畅销榜第 3 名，红黄蓝绿黑白 6 大高频正色一盒配齐',
      '水粉膏体细腻顺滑、色彩饱满，水溶性配方沾手衣物易清洗',
      '6盒/包、72盒/箱，返校季与日常儿童手作区高周转常青单品',
    ],
    highlightsEn: [
      '#3 bestselling school & craft SKU with 6 vibrant classic colors',
      'Smooth opaque tempera texture that washes easily with water',
      'Wholesale pack 6 sets/pack · 72 sets/carton for fast retail turnover',
    ],
    highlightsEs: [
      'Top #3 escolar y manualidades con 6 tonos clásicos muy cubrientes',
      'Textura suave lista para pincel y lavable fácilmente con agua',
      'Formato mayorista: 6 uds/pack · 72 uds/caja',
    ],
    heroImage: gdImg('16k6gFuUM0HiBB1SaJYB7DnB48U2q1zxF'),
    images: [
      {
        src: gdImg('16k6gFuUM0HiBB1SaJYB7DnB48U2q1zxF'),
        downloadUrl: gdDl('16k6gFuUM0HiBB1SaJYB7DnB48U2q1zxF'),
        labelZh: '俯拍手工桌6色水粉与调色盘',
        labelEn: 'Overhead craft desk flat-lay',
        labelEs: 'Vista cenital mesa creativa',
      },
      {
        src: gdImg('1FAHwsaFCWzm81DNMCfwDERYyg9_dDzaZ'),
        downloadUrl: gdDl('1FAHwsaFCWzm81DNMCfwDERYyg9_dDzaZ'),
        labelZh: '手持蘸取红色颜料彩绘场景',
        labelEn: 'Dipping brush & painting flowers',
        labelEs: 'Pintando con pincel en papel',
      },
      {
        src: gdImg('1ZQYdZYtCwyoRJb8lZ0-B5pLbPUTL-nhg'),
        downloadUrl: gdDl('1ZQYdZYtCwyoRJb8lZ0-B5pLbPUTL-nhg'),
        labelZh: '画室桌面包装与木艺成品陈列',
        labelEn: 'Studio display with painted crafts',
        labelEs: 'Exposición en taller escolar',
      },
      {
        src: gdImg('194YHcsDhImyEGVobS5zqkMnxk_DjVeHW'),
        downloadUrl: gdDl('194YHcsDhImyEGVobS5zqkMnxk_DjVeHW'),
        labelZh: '四原色厚实哑光笔触微距',
        labelEn: 'Velvet matte pigment macro',
        labelEs: 'Macro textura mate cubriente',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('10Aaovm2Zd0H2MyTXaJPsLKKC3QcU9IYp'),
        downloadUrl: gdDl('10Aaovm2Zd0H2MyTXaJPsLKKC3QcU9IYp'),
        titleZh: '百元店选品短剧《六色经典水粉》',
        titleEn: 'B2B Retail Short: #3 Tempera Set',
        titleEs: 'Corto B2B: Témpera Clásica PP162-01',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1AnCxws1Qu7ydQFqHb4MYgb3qVQrDpO_Y'),
        downloadUrl: gdDl('1AnCxws1Qu7ydQFqHb4MYgb3qVQrDpO_Y'),
        titleZh: '西班牙语校园种草短剧《水粉色彩》',
        titleEn: 'Consumer Spot: Washable Tempera',
        titleEs: 'Spot España: Témperas MP* PP162-01',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '学校美术课和小朋友在家画画都很实用的一盒 6 色水粉颜料，型号 PP162-01。\n' +
      '红黄蓝绿黑白六大经典正色，膏体细腻容易调色，水溶性配方沾到手上也很好洗。',
    shareTextEn:
      'Classic 6-color tempera set MP* PP162-01 for school and kids crafts. Smooth opaque colors that wash off easily with water.',
    shareTextEs:
      'Témperas escolares MP* PP162-01 en los 6 colores clásicos. Textura suave muy cubriente y lavable fácilmente con agua.',
  },
  PE411: {
    id: 'pe411',
    rank: 4,
    sku: 'PE411',
    ean: '8435464171973',
    catKey: 'writing',
    packInfoZh: '细头黑色 CD/塑料记号笔 ｜ 18 支/包 · 432 支/箱',
    packInfoEn: 'Fine-Tip Black CD & Plastic Marker ｜ 18 pcs/pack · 432 pcs/carton',
    packInfoEs: 'Marcador CD Punta Fina Negro ｜ 18 uds/pack · 432 uds/caja',
    titleZh: 'MP* 细头黑色 CD 永久记号笔',
    titleEn: 'MP* Fine-Tip Black CD & Plastic Marker',
    titleEs: 'MP* Marcador CD Punta Fina Negro',
    taglineZh: 'TOP 4 爆款 · 精密金属包头细笔尖 · 速干防水 · 光盘/塑料袋/标签专用',
    taglineEn: 'Top #4 Bestseller · Precision fine needle tip · Quick-dry waterproof on discs & plastic',
    taglineEs: 'Top #4 en ventas · Punta fina precisa · Secado rápido resistente al agua',
    highlightsZh: [
      '西班牙畅销榜第 4 名，细字精准不糊边，小标签与光盘书写清晰利落',
      '光盘、透明文件袋、玻璃器皿、PVC 卡片与塑料包装袋一笔附着',
      '18支/包、432支/箱，办公文具柜台与百元店收银台高频补货单品',
    ],
    highlightsEn: [
      '#4 bestselling fine-tip permanent marker for crisp small labels',
      'Instant-dry waterproof black ink safe for optical discs & glossy plastic',
      'Wholesale pack 18 pcs/pack · 432 pcs/carton',
    ],
    highlightsEs: [
      'Top #4 en ventas: punta fina ideal para rotular etiquetas pequeñas y CDs',
      'Tinta negra permanente de secado instantáneo y resistente al agua',
      'Formato mayorista: 18 uds/pack · 432 uds/caja',
    ],
    heroImage: gdImg('1oh_NGUNHjcsVYvh1_OmNWDqZY7GIdUyO'),
    images: [
      {
        src: gdImg('1oh_NGUNHjcsVYvh1_OmNWDqZY7GIdUyO'),
        downloadUrl: gdDl('1oh_NGUNHjcsVYvh1_OmNWDqZY7GIdUyO'),
        labelZh: '俯拍办公桌面与光盘档案袋标注',
        labelEn: 'Overhead office desk flat-lay',
        labelEs: 'Mesa de oficina y archivos',
      },
      {
        src: gdImg('12TaGXayVLpFcyKOJXFdIOVd5nZ4RGt2O'),
        downloadUrl: gdDl('12TaGXayVLpFcyKOJXFdIOVd5nZ4RGt2O'),
        labelZh: '手持细笔头光盘与透明袋实写',
        labelEn: 'Fine-tip labeling on disc & sleeve',
        labelEs: 'Rotulando CD y funda plástica',
      },
      {
        src: gdImg('1inztH9VFRWE31fWQVS1_i9Vowmv1Iyc-'),
        downloadUrl: gdDl('1inztH9VFRWE31fWQVS1_i9Vowmv1Iyc-'),
        labelZh: '玻璃瓶/PVC卡/拉链袋多材质展示',
        labelEn: 'Glass, PVC card & zip pouch showcase',
        labelEs: 'Vidrio, tarjeta PVC y bolsa zip',
      },
      {
        src: gdImg('1MFrVk1KqtRhT4DfhYJ7ejonkO_2K5167'),
        downloadUrl: gdDl('1MFrVk1KqtRhT4DfhYJ7ejonkO_2K5167'),
        labelZh: '精密细头防水细线微距实测',
        labelEn: 'Fine needle tip waterproof macro',
        labelEs: 'Macro punta fina resistente al agua',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1i9X9eiyLZvvAIDAKxyKiUaVWqUlWun_Q'),
        downloadUrl: gdDl('1i9X9eiyLZvvAIDAKxyKiUaVWqUlWun_Q'),
        titleZh: '百元店选品短剧《细头 CD 记号笔》',
        titleEn: 'B2B Retail Short: #4 Fine CD Marker',
        titleEs: 'Corto B2B: Marcador CD PE411',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1DBemJWZPm85jj6YjkP5d0BxMIsrZQQvO'),
        downloadUrl: gdDl('1DBemJWZPm85jj6YjkP5d0BxMIsrZQQvO'),
        titleZh: '西班牙语办公种草短剧《精细标注》',
        titleEn: 'Consumer Spot: Precision Marker',
        titleEs: 'Spot España: Precisión PE411',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '写光盘、文件袋或者小标签时最需要细头记号笔。这款 MP* PE411 笔尖精细不糊边，写完即干还不怕沾水。',
    shareTextEn:
      'Fine-tip permanent marker MP* PE411 for clean labeling on optical discs, plastic sleeves, and small tags. Quick-dry and waterproof.',
    shareTextEs:
      'Marcador de punta fina MP* PE411 ideal para rotular discos, fundas de plástico y etiquetas pequeñas con trazo limpio y secado rápido.',
  },
  'PA457-04': {
    id: 'pa457-04',
    rank: 5,
    sku: 'PA457-04',
    ean: '8435721028569',
    catKey: 'office',
    packInfoZh: '5mm × 20m 加长修正带 ｜ 12 个/包 · 288 个/箱',
    packInfoEn: '5mm × 20m Long Correction Tape ｜ 12 pcs/pack · 288 pcs/carton',
    packInfoEs: 'Corrector de Cinta 5mm × 20m ｜ 12 uds/pack · 288 uds/caja',
    titleZh: 'MP* 5mm × 20m 超长容量修正带',
    titleEn: 'MP* 5mm × 20m Long-Life Correction Tape',
    titleEs: 'MP* Corrector de Cinta 5mm × 20m',
    taglineZh: 'TOP 5 爆款 · 20 米超长容量 · 顺滑不卡带 · 即涂即写无等待',
    taglineEn: 'Top #5 Bestseller · 20m extra-long tape · Smooth jam-free glide · Instant rewrite',
    taglineEs: 'Top #5 en ventas · Cinta larga de 20m · Deslizamiento suave sin atascos · Escritura inmediata',
    highlightsZh: [
      '20 米加长带芯，单只抵普通修正带两倍以上用量，高年级与办公高频消耗王',
      '高遮盖哑光白带，覆盖清晰不反光，复印扫描不留黑影',
      '12个/包、288个/箱，百元店与传统书店常年热销走量单品',
    ],
    highlightsEn: [
      'Extra-long 20m tape delivers over double the lifespan of standard dispensers',
      'Clean matte-white opaque strip dries instantly with zero shadow on photocopies',
      'Wholesale pack 12 pcs/pack · 288 pcs/carton',
    ],
    highlightsEs: [
      'Cinta extralarga de 20 metros con más del doble de duración que los modelos estándar',
      'Cobertura blanca opaca de secado instantáneo, ideal para escribir encima al segundo',
      'Formato mayorista: 12 uds/pack · 288 uds/caja',
    ],
    heroImage: './daily/vitrina/PA457-04/hero_pack.jpg?v=20261120',
    images: [
      {
        src: './daily/vitrina/PA457-04/hero_pack.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PA457-04/hero_pack.jpg?v=20261120',
        labelZh: '原装吸塑挂卡与20米大双轮陈列',
        labelEn: 'Official 20m Blister Pack & Dispenser',
        labelEs: 'Blíster oficial y corrector de 20m',
      },
      {
        src: './daily/vitrina/PA457-04/model_ad.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PA457-04/model_ad.jpg?v=20261120',
        labelZh: '西班牙学生自习室顺向水平覆写实拍',
        labelEn: 'Student Library Horizontal Rewrite',
        labelEs: 'Estudiante aplicando corrector en biblioteca',
      },
      {
        src: './daily/vitrina/PA457-04/scene_02.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PA457-04/scene_02.jpg?v=20261120',
        labelZh: '低倾角出带与铰链翻折实测',
        labelEn: 'Low-angle gliding & flipped hinge cap in-use',
        labelEs: 'Aplicación en ángulo ergonómico con tapa abatible',
      },
      {
        src: './daily/vitrina/PA457-04/detail_01.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PA457-04/detail_01.jpg?v=20261120',
        labelZh: '出带嘴机械铰链与合盖翻折微距特写',
        labelEn: 'Applicator hinge mechanism & folded cap macro',
        labelEs: 'Macro del cabezal con bisagra y tapa abatible',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1yxhlgUV9odBw-To-nDZEg0_i8Ls2D-2H'),
        downloadUrl: gdDl('1yxhlgUV9odBw-To-nDZEg0_i8Ls2D-2H'),
        titleZh: '百元店选品短剧《20米超长修正带》',
        titleEn: 'B2B Retail Short: #5 20m Correction Tape',
        titleEs: 'Corto B2B: Corrector 20m PA457-04',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1a9MPolEwaCRDfCx3k9pSvNOOyUAQIe-3'),
        downloadUrl: gdDl('1a9MPolEwaCRDfCx3k9pSvNOOyUAQIe-3'),
        titleZh: '西班牙语校园种草短剧《顺滑修正》',
        titleEn: 'Consumer Spot: Smooth 20m Correction',
        titleEs: 'Spot España: Corrector PA457-04',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '学生刷题和办公室改错最怕修正带总用完或卡带。这款 MP* PA457-04 有整整 20 米加长带芯，涂上去平整服帖，马上就能覆盖写字。',
    shareTextEn:
      'MP* PA457-04 20m extra-long correction tape glides smoothly over notes and lets you rewrite immediately without smudging.',
    shareTextEs:
      'Corrector de cinta extralarga MP* PA457-04 de 5mm x 20m: deslizamiento suave, cobertura limpia y escritura inmediata sin esperas.',
  },
  PA137: {
    id: 'pa137',
    rank: 7,
    sku: 'PA137',
    ean: '8435250939879',
    catKey: 'office',
    packInfoZh: '5mm × 8m 便携修正带 ｜ 12 个/包 · 336 个/箱',
    packInfoEn: '5mm × 8m Compact Correction Tape ｜ 12 pcs/pack · 336 pcs/carton',
    packInfoEs: 'Corrector de Cinta 5mm × 8m ｜ 12 uds/pack · 336 uds/caja',
    titleZh: 'MP* 5mm × 8m 经典便携修正带',
    titleEn: 'MP* 5mm × 8m Compact Correction Tape',
    titleEs: 'MP* Corrector de Cinta 5mm × 8m',
    taglineZh: 'TOP 7 爆款 · 轻巧入笔袋 · 顺滑不卡带 · 西班牙校园常青款',
    taglineEn: 'Top #7 Bestseller · Pocket & pencil-case sized · Smooth clean tape · School staple',
    taglineEs: 'Top #7 en ventas · Formato compacto para estuche · Cinta suave sin cortes',
    highlightsZh: [
      '小巧轻便机身，轻松放进学生笔袋与随身文具盒，中小学开学必配款',
      '5mm 标准宽度适配西班牙方格作业本，贴合不翘边，干爽即写',
      '12个/包、336个/箱，收银台边和学生区连带率极高的高频单品',
    ],
    highlightsEn: [
      'Compact ergonomic body fits easily into any school pencil case',
      'Standard 5mm tape width matches European ruled and grid notebooks',
      'Wholesale pack 12 pcs/pack · 336 pcs/carton',
    ],
    highlightsEs: [
      'Diseño compacto que cabe en cualquier estuche escolar',
      'Ancho estándar de 5mm con aplicación limpia y escritura al instante',
      'Formato mayorista: 12 uds/pack · 336 uds/caja',
    ],
    heroImage: gdImg('1qXBWAHT_5B0FUIe3SOEl6XfR-2Ilg1LB'),
    images: [
      {
        src: gdImg('1qXBWAHT_5B0FUIe3SOEl6XfR-2Ilg1LB'),
        downloadUrl: gdDl('1qXBWAHT_5B0FUIe3SOEl6XfR-2Ilg1LB'),
        labelZh: '晨光书桌与笔记本俯拍',
        labelEn: 'Morning desk flat-lay',
        labelEs: 'Mesa de estudio y cuadernos',
      },
      {
        src: gdImg('1UGhcfn6ZqXTw7w2Ss2bmdpqpDxuvde3W'),
        downloadUrl: gdDl('1UGhcfn6ZqXTw7w2Ss2bmdpqpDxuvde3W'),
        labelZh: '欧洲学生教室实景使用',
        labelEn: 'European student applying tape',
        labelEs: 'Uso escolar en clase',
      },
      {
        src: gdImg('1LL8xAqNZGZi-MFBr8g5106Mt8YNSuIhJ'),
        downloadUrl: gdDl('1LL8xAqNZGZi-MFBr8g5106Mt8YNSuIhJ'),
        labelZh: '笔袋与桌面文具收纳搭配',
        labelEn: 'Pencil case & stationery tray',
        labelEs: 'En estuche escolar y bandeja',
      },
      {
        src: gdImg('1eix6W3huDakOYZZIAezYjU44D7S4qexu'),
        downloadUrl: gdDl('1eix6W3huDakOYZZIAezYjU44D7S4qexu'),
        labelZh: '精准压头白带微距实拍',
        labelEn: 'Macro roller tip & white strip',
        labelEs: 'Macro punta aplicadora',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('19rm6FWDQ2iP7ZAzUksP85wHF7BpNDzkk'),
        downloadUrl: gdDl('19rm6FWDQ2iP7ZAzUksP85wHF7BpNDzkk'),
        titleZh: '百元店选品短剧《便携 8 米修正带》',
        titleEn: 'B2B Retail Short: #7 Compact Correction Tape',
        titleEs: 'Corto B2B: Corrector Compacto PA137',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1RcbxxWfPL3fBw69ynI4aSorCsRmtJ10o'),
        downloadUrl: gdDl('1RcbxxWfPL3fBw69ynI4aSorCsRmtJ10o'),
        titleZh: '西班牙语校园种草短剧《笔袋必备》',
        titleEn: 'Consumer Spot: Pencil Case Essential',
        titleEs: 'Spot España: Corrector PA137',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '学生每天放进笔袋里的小巧修正带，型号 MP* PA137。5 毫米宽、8 米长，顺滑一拉就能遮盖错字，写字不打滑。',
    shareTextEn:
      'Compact 5mm x 8m correction tape MP* PA137 built for school pencil cases. Clean, instant dry coverage with zero mess.',
    shareTextEs:
      'Corrector compacto MP* PA137 de 5mm x 8m ideal para llevar en el estuche: cubre al instante con un trazo limpio y uniforme.',
  },
  PE240N: {
    id: 'pe240n',
    rank: 10,
    sku: 'PE240N',
    ean: '8435464124764',
    catKey: 'writing',
    packInfoZh: '0.5mm 黑色直液针管水性笔 ｜ 12 支/盒 · 288 支/箱',
    packInfoEn: '0.5mm Black Liquid-Ink Needle Rollerball ｜ 12 pcs/pack · 288 pcs/carton',
    packInfoEs: 'Bolígrafo Tinta Líquida 0.5mm Negro ｜ 12 uds/pack · 288 uds/caja',
    titleZh: 'MP* 0.5mm 黑色直液针管走珠笔',
    titleEn: 'MP* 0.5mm Black Liquid-Ink Needle Rollerball',
    titleEs: 'MP* Bolígrafo Tinta Líquida Punta Aguja Negro',
    taglineZh: 'TOP 10 爆款 · 0.5mm 精密不锈钢针管 · 直液控墨不断水 · 考生与办公挚爱',
    taglineEn: 'Top #10 Bestseller · 0.5mm steel needle tip · Free-flowing liquid ink · Zero bleed',
    taglineEs: 'Top #10 en ventas · Punta aguja 0.5mm · Tinta líquida fluida · Trazo limpio y preciso',
    highlightsZh: [
      '直液式墨水调节系统，出墨饱满均匀，从第一笔写到最后一滴始终顺滑',
      '0.5mm 超细金属针管笔尖，字迹精细锐利，在西班牙方格本上不渗墨不晕染',
      '12支/盒、288支/箱，学校、备考与办公室全年复购率极高的核心笔款',
    ],
    highlightsEn: [
      'Precision liquid-ink regulator delivers consistent black flow down to the last drop',
      '0.5mm stainless needle tip produces crisp fine lines without bleeding through paper',
      'Wholesale pack 12 pcs/pack · 288 pcs/carton',
    ],
    highlightsEs: [
      'Sistema de tinta líquida regulada con flujo constante hasta la última gota',
      'Punta aguja de 0.5mm para un trazo fino, nítido y sin traspasar el papel',
      'Formato mayorista: 12 uds/pack · 288 uds/caja',
    ],
    heroImage: './daily/vitrina/PE240N/hero_pack.jpg?v=20261120',
    images: [
      {
        src: './daily/vitrina/PE240N/hero_pack.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE240N/hero_pack.jpg?v=20261120',
        labelZh: '原装吸塑卡包装与开盖单品展示',
        labelEn: 'Retail blister pack & uncapped pen',
        labelEs: 'Blíster original y bolígrafo destapado',
      },
      {
        src: './daily/vitrina/PE240N/model_ad.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE240N/model_ad.jpg?v=20261120',
        labelZh: '西班牙中学生课堂笔记实拍',
        labelEn: 'Spanish student classroom study photo',
        labelEs: 'Estudiante en clase tomando apuntes',
      },
      {
        src: './daily/vitrina/PE240N/scene_01.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE240N/scene_01.jpg?v=20261120',
        labelZh: '方格作业本单笔单帽极简俯拍',
        labelEn: 'Quad-ruled notebook minimalist flat-lay',
        labelEs: 'Mesa de estudio y cuaderno de cuadrícula',
      },
      {
        src: './daily/vitrina/PE240N/detail_01.jpg?v=20261120',
        downloadUrl: './daily/vitrina/PE240N/detail_01.jpg?v=20261120',
        labelZh: '0.5mm 不锈钢针管笔尖与储墨窗微距',
        labelEn: '0.5mm stainless needle tip & ink window macro',
        labelEs: 'Macro punta aguja 0.5mm y visor de tinta',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1vX5jjnaZI2hW4gG4OwrP6AUhPPdjGGb9'),
        downloadUrl: gdDl('1vX5jjnaZI2hW4gG4OwrP6AUhPPdjGGb9'),
        titleZh: '百元店选品短剧《直液针管走珠笔》',
        titleEn: 'B2B Retail Short: #10 0.5mm Liquid Ink Pen',
        titleEs: 'Corto B2B: Bolígrafo Punta Aguja PE240N',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1SoSyRIHJ-KhhMpxxW4RjG-sAUt3-lET8'),
        downloadUrl: gdDl('1SoSyRIHJ-KhhMpxxW4RjG-sAUt3-lET8'),
        titleZh: '西班牙语办公学习短剧《顺滑细字体验》',
        titleEn: 'Consumer Spot: Precision 0.5mm Writing',
        titleEs: 'Spot España: Precisión PE240N',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '喜欢写细字和大量记笔记的话，这款 MP* PE240N 0.5mm 直液针管黑笔非常顺手。出墨均匀不断线，在作业本上写久了也不容易透纸。',
    shareTextEn:
      'MP* PE240N 0.5mm black liquid-ink needle rollerball writes ultra-crisp lines with steady ink flow and zero paper bleed.',
    shareTextEs:
      'Bolígrafo de tinta líquida MP* PE240N con punta aguja de 0.5mm: escritura fluida, trazo fino impecable y sin traspasar el papel.',
  },
  PE439: {
    id: 'pe439',
    rank: 12,
    sku: 'PE439',
    ean: '8435250972210',
    catKey: 'writing',
    packInfoZh: '2.0mm 白色工业/手作油漆笔 ｜ 12 支/盒 · 240 支/箱',
    packInfoEn: '2.0mm White Opaque Paint Marker ｜ 12 pcs/pack · 240 pcs/carton',
    packInfoEs: 'Marcador de Pintura Blanco 2.0mm ｜ 12 uds/pack · 240 uds/caja',
    titleZh: 'MP* 2.0mm 白色高遮盖力油漆笔',
    titleEn: 'MP* 2.0mm White Opaque Paint Marker',
    titleEs: 'MP* Marcador de Pintura Blanco 2.0mm',
    taglineZh: 'TOP 12 爆款 · 不透明亮白油漆 · 金属/玻璃/黑卡纸通用 · 防水耐晒',
    taglineEn: 'Top #12 Bestseller · Opaque bright white paint · Metal, glass & dark surfaces · Waterproof',
    taglineEs: 'Top #12 en ventas · Pintura blanca opaca · Metal, vidrio y superficies oscuras',
    highlightsZh: [
      '高浓度不透明白色油漆墨水，深色卡纸、黑陶瓷、玻璃与金属表面一次显色',
      '2.0mm 耐磨纤维圆头，按压出墨稳定不堵头，防水耐晒不易刮花',
      '12支/盒、240支/箱，手工 DIY 创意区与五金汽配标注区高毛利单品',
    ],
    highlightsEn: [
      'High-opacity white valve-action paint ink stands out vividly on dark cardstock, glass, ceramic & metal',
      '2.0mm durable fiber bullet tip resists wear and delivers waterproof, weather-resistant marks',
      'Wholesale pack 12 pcs/pack · 240 pcs/carton',
    ],
    highlightsEs: [
      'Tinta opaca de alta cobertura ideal para cartulina negra, cerámica, vidrio, piedra y metal',
      'Punta redonda de 2.0mm resistente al agua y al desgaste para decoración y rotulación',
      'Formato mayorista: 12 uds/pack · 240 uds/caja',
    ],
    heroImage: gdImg('1-OmX_daq3niV2c0K0paDXpfmjv-FBcIo'),
    images: [
      {
        src: gdImg('1-OmX_daq3niV2c0K0paDXpfmjv-FBcIo'),
        downloadUrl: gdDl('1-OmX_daq3niV2c0K0paDXpfmjv-FBcIo'),
        labelZh: '深色石板与黑纸创意俯拍',
        labelEn: 'Dark slate & matte paper flat-lay',
        labelEs: 'Composición sobre pizarra y papel negro',
      },
      {
        src: gdImg('1a5MbnAAwrj-sSfSbBFcK2yWo_RZH6tFC'),
        downloadUrl: gdDl('1a5MbnAAwrj-sSfSbBFcK2yWo_RZH6tFC'),
        labelZh: '哑光黑陶瓷杯白漆手绘实景',
        labelEn: 'White paint botanical art on black mug',
        labelEs: 'Decoración en taza cerámica negra',
      },
      {
        src: gdImg('1INzcM04-2rFI2rp4t-ngA7EQGqXWByp0'),
        downloadUrl: gdDl('1INzcM04-2rFI2rp4t-ngA7EQGqXWByp0'),
        labelZh: '官方高清产品原图展示',
        labelEn: 'Official studio product view',
        labelEs: 'Vista oficial de estudio',
      },
      {
        src: './daily/vitrina/PE439/detail_01.jpg?v=20261229',
        downloadUrl: './daily/vitrina/PE439/detail_01.jpg?v=20261229',
        labelZh: '2.0mm纤维笔头与黑卡纸/深色玻璃亮白覆盖微距特写',
        labelEn: '2.0mm Bullet Nib & Opaque White Coverage on Black Cardstock & Glass Macro',
        labelEs: 'Macro punta redonda 2.0mm y cobertura blanca opaca sobre cartulina negra y vidrio',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1EZmqgqYTevs6sVDUvQjD8mlHdTU3NW8l'),
        downloadUrl: gdDl('1EZmqgqYTevs6sVDUvQjD8mlHdTU3NW8l'),
        titleZh: '百元店选品短剧《2.0mm 白色油漆笔》',
        titleEn: 'B2B Retail Short: #12 White Paint Marker',
        titleEs: 'Corto B2B: Marcador Pintura PE439',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1jOQWcmb0OPcgFUQRh_-KKtSi2_LhGnCC'),
        downloadUrl: gdDl('1jOQWcmb0OPcgFUQRh_-KKtSi2_LhGnCC'),
        titleZh: '西班牙语手作种草短剧《深色表面高光》',
        titleEn: 'Consumer Spot: Dark Surface Paint Art',
        titleEs: 'Spot España: Creatividad PE439',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '想在黑卡纸、玻璃瓶或者陶瓷杯上画白色线条，普通白笔根本盖不住。这款 MP* PE439 2.0mm 油漆笔一笔亮白，干了之后还防水耐刮。',
    shareTextEn:
      'MP* PE439 2.0mm opaque white paint marker pops cleanly on black paper, ceramic, glass, and metal with waterproof durability.',
    shareTextEs:
      'Marcador de pintura blanco opaco MP* PE439 de 2.0mm: cobertura brillante sobre cartulina negra, vidrio, cerámica o metal, resistente al agua.',
  },
  PP002: {
    id: 'pp002',
    rank: 13,
    sku: 'PP002',
    ean: '8435250959464',
    catKey: 'office',
    packInfoZh: '40g 大容量固体胶棒 ｜ 12 支/包 · 288 支/箱',
    packInfoEn: '40g Large Solid Glue Stick ｜ 12 pcs/pack · 288 pcs/carton',
    packInfoEs: 'Pegamento en Barra 40g ｜ 12 uds/pack · 288 uds/caja',
    titleZh: 'MP* 40g 大容量学生安全固体胶棒',
    titleEn: 'MP* 40g Large School & Office Glue Stick',
    titleEs: 'MP* Pegamento en Barra 40g Escolar',
    taglineZh: 'TOP 13 爆款 · 40 克大号耐用 · 无毒可水洗 · 粘纸平整不起皱',
    taglineEn: 'Top #13 Bestseller · 40g jumbo size · Solvent-free washable · Smooth wrinkle-free bond',
    taglineEs: 'Top #13 en ventas · Formato grande 40g · Sin disolventes y lavable · No arruga el papel',
    highlightsZh: [
      '40 克大号耐用装，单支用量顶普通小胶棒两支以上，西班牙开学季学校清单必点款',
      '无溶剂安全配方、可冷水洗净，涂抹顺滑不拉丝、贴卡纸平整不起皱',
      '12支/包、288支/箱，九月开学与全年手工区百元店必配高复购硬通货',
    ],
    highlightsEn: [
      'Jumbo 40g capacity lasts through an entire school term of paper and cardstock crafts',
      'Solvent-free, child-safe and washable formula glides smoothly without wrinkling thin paper',
      'Wholesale pack 12 pcs/pack · 288 pcs/carton',
    ],
    highlightsEs: [
      'Formato grande de 40g de larga duración para todo el curso escolar',
      'Fórmula segura sin disolventes y lavable con agua, aplicación limpia sin arrugar el papel',
      'Formato mayorista: 12 uds/pack · 288 uds/caja',
    ],
    heroImage: gdImg('1qCUxpRdZoDoF9xHaXjyWqvAa9zwEp45m'),
    images: [
      {
        src: gdImg('1qCUxpRdZoDoF9xHaXjyWqvAa9zwEp45m'),
        downloadUrl: gdDl('1qCUxpRdZoDoF9xHaXjyWqvAa9zwEp45m'),
        labelZh: '手工卡纸与安全剪刀俯拍',
        labelEn: 'Craft table & paper cutouts flat-lay',
        labelEs: 'Mesa de manualidades y cartulinas',
      },
      {
        src: gdImg('1RF1CCK1WXw1xFzmHtIHI5Ti-uK56YkH3'),
        downloadUrl: gdDl('1RF1CCK1WXw1xFzmHtIHI5Ti-uK56YkH3'),
        labelZh: '欧洲儿童课桌干净涂胶实拍',
        labelEn: 'Schoolchild crafting cleanly',
        labelEs: 'Aplicación limpia en escritorio escolar',
      },
      {
        src: gdImg('1qKLGC-ZVz5U_VEaKZ2ILYl_bkvCNnhng'),
        downloadUrl: gdDl('1qKLGC-ZVz5U_VEaKZ2ILYl_bkvCNnhng'),
        labelZh: '笔记本与笔袋开学组合摆拍',
        labelEn: 'School supplies & pencil case arrangement',
        labelEs: 'Set escolar con cuadernos y estuche',
      },
      {
        src: gdImg('1EPGhN0Pk2to4-3sWvI36NDnyIUiNoPdE'),
        downloadUrl: gdDl('1EPGhN0Pk2to4-3sWvI36NDnyIUiNoPdE'),
        labelZh: '官方高清产品原图展示',
        labelEn: 'Official studio product view',
        labelEs: 'Vista oficial de estudio',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1bsnnGXeE0851OW0X2EqrQJZtyON4aVpc'),
        downloadUrl: gdDl('1bsnnGXeE0851OW0X2EqrQJZtyON4aVpc'),
        titleZh: '百元店选品短剧《40克大号固体胶》',
        titleEn: 'B2B Retail Short: #13 40g Glue Stick',
        titleEs: 'Corto B2B: Pegamento Barra 40g PP002',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1we5ul6jwCWxctDI2V0INJhfZ-H7niTYN'),
        downloadUrl: gdDl('1we5ul6jwCWxctDI2V0INJhfZ-H7niTYN'),
        titleZh: '西班牙语校园种草短剧《手工必备》',
        titleEn: 'Consumer Spot: School Craft Glue Stick',
        titleEs: 'Spot España: Pegamento PP002',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '开学给孩子备固体胶，选 MP* PP002 这种 40 克大支装最省心。涂起来顺滑不掉渣，粘完纸张平平整整，蹭到手上清水就能洗掉。',
    shareTextEn:
      'MP* PP002 40g jumbo glue stick is ideal for school crafts and office paper work. Smooth, solvent-free, and easily washable.',
    shareTextEs:
      'Pegamento en barra MP* PP002 de 40g: formato grande que cunde el doble, aplicación suave sin grumos y fácil de lavar con agua.',
  },
  PE461: {
    id: 'pe461',
    rank: 11,
    sku: 'PE461',
    ean: '8435250972357',
    catKey: 'writing',
    packInfoZh: '双头永久记号笔 黑色 ｜ 12 支/包 · 240 支/箱',
    packInfoEn: 'Double-Tip Permanent Marker Black ｜ 12 pcs/pack · 240 pcs/carton',
    packInfoEs: 'Marcador Permanente Doble Punta Negro ｜ 12 uds/pack · 240 uds/caja',
    titleZh: 'MP* 双头永久记号笔 黑色',
    titleEn: 'MP* Double-Tip Permanent Marker Black',
    titleEs: 'MP* Marcador Permanente Doble Punta Negro',
    taglineZh: 'TOP 11 爆款 · 双头一支两用 · 永久快干墨水 · 纸面/纸箱/塑料通用',
    taglineEn: 'Top #11 Bestseller · Two tips in one · Quick-dry permanent ink · Paper, cardboard & plastic',
    taglineEs: 'Top #11 en ventas · Doble punta en un solo rotulador · Tinta permanente de secado rápido',
    highlightsZh: [
      '一支双头：2.0mm 圆头写细字、斜切头涂粗线，仓库贴标、纸箱记号、手工描边一支搞定',
      '黑色永久墨水快干防水，纸面、纸箱、塑料与金属表面标记清晰不晕染',
      '12支/包、240支/箱，办公文具区与仓储物流标注区高复购硬通货',
    ],
    highlightsEn: [
      'Two tips in one pen: 2.0mm round tip for fine writing and chisel tip for bold marking',
      'Black permanent ink dries fast and stays waterproof on paper, cardboard, plastic and metal',
      'Wholesale pack 12 pcs/pack · 240 pcs/carton',
    ],
    highlightsEs: [
      'Doble punta: fina de 2.0mm para escribir y biselada para marcar en trazo grueso',
      'Tinta negra permanente de secado rápido, resistente al agua sobre papel, cartón, plástico y metal',
      'Formato mayorista: 12 uds/pack · 240 uds/caja',
    ],
    heroImage: gdImg('14nvYCb8aCfK8fndCUkihw9KU2dAwjGPb'),
    images: [
      {
        src: gdImg('1p7__SSYmksuDa_BLVGZI20Qg9_bRRNiF'),
        downloadUrl: gdDl('1p7__SSYmksuDa_BLVGZI20Qg9_bRRNiF'),
        labelZh: '产品与包装展示',
        labelEn: 'Product and packaging',
        labelEs: 'Producto y envase',
      },
      {
        src: gdImg('1aZZuPK6W66DXW6Zz6Phpflh9mgtt98VI'),
        downloadUrl: gdDl('1aZZuPK6W66DXW6Zz6Phpflh9mgtt98VI'),
        labelZh: '品牌模特使用图',
        labelEn: 'Brand model in use',
        labelEs: 'Modelo de marca en uso',
      },
      {
        src: gdImg('14nvYCb8aCfK8fndCUkihw9KU2dAwjGPb'),
        downloadUrl: gdDl('14nvYCb8aCfK8fndCUkihw9KU2dAwjGPb'),
        labelZh: '桌面平铺俯拍',
        labelEn: 'Desktop flat-lay',
        labelEs: 'Composición sobre escritorio',
      },
      {
        src: gdImg('1DcnVJV0MQJoWXn7Oj6duokUzmA6xf1vo'),
        downloadUrl: gdDl('1DcnVJV0MQJoWXn7Oj6duokUzmA6xf1vo'),
        labelZh: '上手书写实景',
        labelEn: 'Writing in hand',
        labelEs: 'Escritura en uso real',
      },
      {
        src: gdImg('1beegv5I-rkm0orDfJkAeKY1kGohCE1v8'),
        downloadUrl: gdDl('1beegv5I-rkm0orDfJkAeKY1kGohCE1v8'),
        labelZh: '金属笔筒多材质陈列',
        labelEn: 'Metal cup mixed-material display',
        labelEs: 'Exposición en portalápices metálico',
      },
      {
        src: gdImg('1z1uwFZv67pbRiWCEVF83BM6mzbVOKya7'),
        downloadUrl: gdDl('1z1uwFZv67pbRiWCEVF83BM6mzbVOKya7'),
        labelZh: '双头笔尖微距',
        labelEn: 'Dual-tip macro close-up',
        labelEs: 'Macro de la doble punta',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1WkcfU-EWKcMw3opiTY63tAeFr9RPLYsw'),
        downloadUrl: gdDl('1WkcfU-EWKcMw3opiTY63tAeFr9RPLYsw'),
        titleZh: '百元店选品短剧《双头永久记号笔》',
        titleEn: 'B2B Retail Short: #11 Double-Tip Marker',
        titleEs: 'Corto B2B: Marcador Doble Punta PE461',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1A_kzAmbJFrnNJeYy8CPQHob4hOEjDirm'),
        downloadUrl: gdDl('1A_kzAmbJFrnNJeYy8CPQHob4hOEjDirm'),
        titleZh: '西班牙语日常种草短剧《一支两用》',
        titleEn: 'Consumer Spot: Two Tips, One Marker',
        titleEs: 'Spot España: Doble Punta PE461',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '店里进记号笔，MP* PE461 这种双头的是真的好卖，一头细写一头粗涂，仓库贴标、纸箱上记号都用它，黑色墨水干得快还防水。',
    shareTextEn:
      'MP* PE461 double-tip permanent marker: fine round tip on one end, bold chisel on the other. Fast-drying black ink that stays put on paper, cardboard and plastic.',
    shareTextEs:
      'Marcador permanente MP* PE461 de doble punta: fina para escribir y biselada para marcar. Tinta negra de secado rápido que aguanta en papel, cartón y plástico.',
  },
  'PE128-01': {
    id: 'pe128-01',
    rank: 18,
    sku: 'PE128-01',
    ean: '8435250905034',
    catKey: 'writing',
    packInfoZh: '6 色白板笔套装 ｜ 12 支/包 · 240 支/箱',
    packInfoEn: '6-Colour Whiteboard Marker Set ｜ 12 pcs/pack · 240 pcs/carton',
    packInfoEs: 'Set de 6 Rotuladores de Pizarra ｜ 12 uds/pack · 240 uds/caja',
    titleZh: 'MP* 6 色白板笔套装',
    titleEn: 'MP* 6-Colour Whiteboard Marker Set',
    titleEs: 'MP* Set de 6 Rotuladores de Pizarra Blanca',
    taglineZh: 'TOP 18 爆款 · 6 色成套 · 笔帽自带板擦 · 2.0mm 圆头易擦净',
    taglineEn: 'Top #18 Bestseller · 6 vivid colours · Built-in board eraser · 2.0mm bullet tip',
    taglineEs: 'Top #18 en ventas · 6 colores vivos · Borrador integrado en el tapón · Punta redonda 2.0mm',
    highlightsZh: [
      '黑、紫、粉、蓝、绿、橙 6 色成套，笔帽颜色与墨水一一对应，课堂与会议白板一目了然',
      '笔帽自带毡布板擦与磁吸，随手擦改不用另配板擦，2.0mm 圆头书写流畅易擦净',
      '12支/包、240支/箱，学校、办公室与培训机构常备耗材，复购稳定',
    ],
    highlightsEn: [
      'Six vivid colours in one set, cap colour matched to ink for quick picks on the board',
      'Felt eraser built into every cap, plus magnetic hold; 2.0mm bullet tip writes smoothly and wipes clean',
      'Wholesale pack 12 pcs/pack · 240 pcs/carton',
    ],
    highlightsEs: [
      'Seis colores vivos en un solo estuche, con el tapón del mismo color que la tinta',
      'Borrador de fieltro integrado en el tapón y sujeción magnética; punta redonda de 2.0mm fácil de borrar',
      'Formato mayorista: 12 uds/pack · 240 uds/caja',
    ],
    heroImage: gdImg('1m-z-dozrvfMe1SSm1M2-fPNtLEeVSghC'),
    images: [
      {
        src: gdImg('1PvDu5OLSsF7dQNBnsuEsc6IRBRJT3pM0'),
        downloadUrl: gdDl('1PvDu5OLSsF7dQNBnsuEsc6IRBRJT3pM0'),
        labelZh: '产品与包装展示',
        labelEn: 'Product and packaging',
        labelEs: 'Producto y envase',
      },
      {
        src: gdImg('1tKrquEfOpz-4XQkjwnjD053VFdeS-In4'),
        downloadUrl: gdDl('1tKrquEfOpz-4XQkjwnjD053VFdeS-In4'),
        labelZh: '品牌模特使用图',
        labelEn: 'Brand model in use',
        labelEs: 'Modelo de marca en uso',
      },
      {
        src: gdImg('1m-z-dozrvfMe1SSm1M2-fPNtLEeVSghC'),
        downloadUrl: gdDl('1m-z-dozrvfMe1SSm1M2-fPNtLEeVSghC'),
        labelZh: '6 色成套桌面俯拍',
        labelEn: 'Six-colour set flat-lay',
        labelEs: 'Set de 6 colores sobre escritorio',
      },
      {
        src: gdImg('1320k0hdRzW03MnNgN2FGF9GC8ipDc0Mk'),
        downloadUrl: gdDl('1320k0hdRzW03MnNgN2FGF9GC8ipDc0Mk'),
        labelZh: '白板上手书写实景',
        labelEn: 'Writing on whiteboard in hand',
        labelEs: 'Escritura en pizarra blanca',
      },
      {
        src: gdImg('1rlfH9Kl9LmqZCiMaKEa034tat_JJik0P'),
        downloadUrl: gdDl('1rlfH9Kl9LmqZCiMaKEa034tat_JJik0P'),
        labelZh: '笔筒与玻璃面多材质陈列',
        labelEn: 'Pen cup & glass display',
        labelEs: 'Exposición en portalápices y cristal',
      },
      {
        src: gdImg('1ULupczp1qgK82chqzT1n4jdiSv-GrFpQ'),
        downloadUrl: gdDl('1ULupczp1qgK82chqzT1n4jdiSv-GrFpQ'),
        labelZh: '圆头笔尖微距',
        labelEn: 'Bullet tip macro close-up',
        labelEs: 'Macro de la punta redonda',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('138cP4QO-38ilcAsk-6wYbzlXsz5VglQd'),
        downloadUrl: gdDl('138cP4QO-38ilcAsk-6wYbzlXsz5VglQd'),
        titleZh: '百元店选品短剧《6 色白板笔》',
        titleEn: 'B2B Retail Short: #18 Whiteboard Set',
        titleEs: 'Corto B2B: Pizarra 6 Colores PE128-01',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1dYYLoEsTmXOf7g7vpyJ3eWbaNjzCIE5G'),
        downloadUrl: gdDl('1dYYLoEsTmXOf7g7vpyJ3eWbaNjzCIE5G'),
        titleZh: '西班牙语课堂种草短剧《白板好搭档》',
        titleEn: 'Consumer Spot: Whiteboard Essentials',
        titleEs: 'Spot España: Pizarra PE128-01',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      '家里和办公室的白板，配 MP* PE128-01 这一套 6 色笔就够了，笔帽上还自带小板擦，写错了随手一擦，颜色也够亮。',
    shareTextEn:
      'MP* PE128-01 six-colour whiteboard set covers every board: bright colours, smooth 2.0mm tips, and a felt eraser built into every cap.',
    shareTextEs:
      'Set de 6 rotuladores de pizarra MP* PE128-01: colores vivos, trazo suave de 2.0mm y borrador de fieltro en cada tapón.',
  },
  PT106: {
    id: 'pt106',
    rank: 22,
    sku: 'PT106',
    ean: '8435250930005',
    catKey: 'office',
    packInfoZh: '13.5cm 多用途剪刀 · 圆头安全 ｜ 12 支/包 · 288 支/箱',
    packInfoEn: '13.5cm Multi-Purpose Scissors · Round Tip ｜ 12 pcs/pack · 288 pcs/carton',
    packInfoEs: 'Tijera Multiusos 13.5cm · Punta Redonda ｜ 12 uds/pack · 288 uds/caja',
    titleZh: 'MP* 13.5cm 多用途圆头剪刀',
    titleEn: 'MP* 13.5cm Multi-Purpose Round-Tip Scissors',
    titleEs: 'MP* Tijera Multiusos 13.5cm Punta Redonda',
    taglineZh: 'TOP 22 爆款 · 13.5cm 顺手尺寸 · 圆头安全 · 文具手工办公四栖',
    taglineEn: 'Top #22 Bestseller · Handy 13.5cm size · Safe round tip · Craft, school & office',
    taglineEs: 'Top #22 en ventas · Medida práctica 13.5cm · Punta redonda segura · Manualidades y oficina',
    highlightsZh: [
      '不锈钢圆头刀刃锋利顺滑，裁卡纸、布料、包装都利落，圆头设计学校与家庭用着更安心',
      '黑色包胶人体工学手柄，红圈指环贴合手指，久剪不累手',
      '12支/包、288支/箱，文具、手工、办公、家用四栖常备款，全年走量稳定',
    ],
    highlightsEn: [
      'Sharp stainless round-tip blades cut cardstock, fabric and packaging cleanly, safe for school and home',
      'Ergonomic soft-grip black handles with red-ring finger loops for comfortable long cutting',
      'Wholesale pack 12 pcs/pack · 288 pcs/carton',
    ],
    highlightsEs: [
      'Hojas de acero inoxidable de punta redonda que cortan cartulina, tela y embalaje con seguridad',
      'Mango ergonómico negro con anillas de interior rojo, cómodo incluso en cortes largos',
      'Formato mayorista: 12 uds/pack · 288 uds/caja',
    ],
    heroImage: gdImg('15OHzkI00Et2GhUUCz3kPrAIPYSkCBhQ5'),
    images: [
      {
        src: gdImg('1EZuJYrHdXaqfnackqtSGTpwqIaaZx-qi'),
        downloadUrl: gdDl('1EZuJYrHdXaqfnackqtSGTpwqIaaZx-qi'),
        labelZh: '产品与包装展示',
        labelEn: 'Product and packaging',
        labelEs: 'Producto y envase',
      },
      {
        src: gdImg('1rC50QGvvJleFrh7nw0df5jsdSH66SHZp'),
        downloadUrl: gdDl('1rC50QGvvJleFrh7nw0df5jsdSH66SHZp'),
        labelZh: '品牌模特使用图',
        labelEn: 'Brand model in use',
        labelEs: 'Modelo de marca en uso',
      },
      {
        src: gdImg('15OHzkI00Et2GhUUCz3kPrAIPYSkCBhQ5'),
        downloadUrl: gdDl('15OHzkI00Et2GhUUCz3kPrAIPYSkCBhQ5'),
        labelZh: '卡纸与胶带桌面俯拍',
        labelEn: 'Craft desk flat-lay',
        labelEs: 'Mesa de manualidades',
      },
      {
        src: gdImg('1OjKS7RgqFojGmHvPDsEzLMY5OArY9s0H'),
        downloadUrl: gdDl('1OjKS7RgqFojGmHvPDsEzLMY5OArY9s0H'),
        labelZh: '上手裁剪卡纸实景',
        labelEn: 'Cutting cardstock in hand',
        labelEs: 'Cortando cartulina en uso',
      },
      {
        src: gdImg('1TtDAkQtAz_68jWB7OjXa23hfEIclelCd'),
        downloadUrl: gdDl('1TtDAkQtAz_68jWB7OjXa23hfEIclelCd'),
        labelZh: '笔筒与工具盒多材质陈列',
        labelEn: 'Tool cup & mixed-material display',
        labelEs: 'Exposición en portalápices y caja',
      },
      {
        src: gdImg('1eHTXAYoj4z3VbzBgMM8TKC26hCyEt5BX'),
        downloadUrl: gdDl('1eHTXAYoj4z3VbzBgMM8TKC26hCyEt5BX'),
        labelZh: '刃口与铆钉微距',
        labelEn: 'Blade & pivot macro close-up',
        labelEs: 'Macro de la hoja y el remache',
      },
    ],
    videos: [
      {
        embedUrl: gdVid('1mt3L-psJ1u7mpxr46YjNiwGPyS7Axi9V'),
        downloadUrl: gdDl('1mt3L-psJ1u7mpxr46YjNiwGPyS7Axi9V'),
        titleZh: '百元店选品短剧《13.5cm 多用途剪刀》',
        titleEn: 'B2B Retail Short: #22 Multi-Purpose Scissors',
        titleEs: 'Corto B2B: Tijera Multiusos PT106',
        tagZh: 'B2B 百元店推销版',
        tagEn: 'B2B Retail',
        tagEs: 'B2B Bazares',
      },
      {
        embedUrl: gdVid('1FkUafMUOzCwDNGuc3sFJCz6DUe7VyHcj'),
        downloadUrl: gdDl('1FkUafMUOzCwDNGuc3sFJCz6DUe7VyHcj'),
        titleZh: '西班牙语日常种草短剧《顺手好剪》',
        titleEn: 'Consumer Spot: Everyday Cutting',
        titleEs: 'Spot España: Tijera PT106',
        tagZh: 'B2C 西语消费版',
        tagEn: 'B2C Consumer',
        tagEs: 'B2C España',
      },
    ],
    shareTextZh:
      'MP* PT106 这把 13.5cm 的剪刀，家里、办公室、孩子做手工都能用，圆头不扎手，剪卡纸布料都利落，握着也不累。',
    shareTextEn:
      'MP* PT106 13.5cm multi-purpose scissors: safe round tip, sharp stainless blades and comfy soft-grip handles for craft, school, office and home.',
    shareTextEs:
      'Tijera multiusos MP* PT106 de 13.5cm: punta redonda segura, hojas afiladas de acero y mango cómodo para manualidades, cole y oficina.',
  },
};

const LOCAL_4GRID_OVERRIDES: Record<string, DailyVitrinaImage[]> = {
  'PN221-01': [
    {
      src: './daily/vitrina/PN221-01/hero_pack.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN221-01/hero_pack.jpg?v=20261120',
      labelZh: '原装黑卡挂袋与17克雪梨纸静物首图',
      labelEn: 'Official Black-Header Pack & Folded Tissue',
      labelEs: 'Bolsa original MP* y papel seda 17 gr/m²',
    },
    {
      src: './daily/vitrina/PN221-01/model_ad.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN221-01/model_ad.jpg?v=20261120',
      labelZh: '手工工作室礼盒包装实拍人像',
      labelEn: 'Craft Studio Gift Wrapping Lifestyle',
      labelEs: 'Envoltorio artesanal de regalos en taller',
    },
    {
      src: './daily/vitrina/PN221-01/scene_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN221-01/scene_01.jpg?v=20261120',
      labelZh: '橡木手工桌极简平铺与原装包陈列',
      labelEn: 'Oak Craft Table Flat-Lay & Retail Pack',
      labelEs: 'Composición cenital de manualidades y pack',
    },
    {
      src: './daily/vitrina/PN221-01/detail_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN221-01/detail_01.jpg?v=20261120',
      labelZh: '17克柔韧半透雪梨纸纤维微距特写',
      labelEn: '17 gr/m² Silky Translucent Fiber Macro',
      labelEs: 'Macro de textura sedosa y translúcida',
    },
  ],
  PN430: [
    {
      src: './daily/vitrina/PN430/hero_pack.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN430/hero_pack.jpg?v=20261120',
      labelZh: '200克50×70cm钻石白厚卡纸叠放首图',
      labelEn: '200 gr/m² 50×70cm Diamond-White Cardstock Stack',
      labelEs: 'Cartulina Blanco Diamante 200 gr/m² 50×70cm',
    },
    {
      src: './daily/vitrina/PN430/model_ad.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN430/model_ad.jpg?v=20261120',
      labelZh: '西班牙建筑工作室大尺幅裁切实拍',
      labelEn: 'Architecture Studio Precision Scoring & Cutting',
      labelEs: 'Estudiante de arquitectura cortando cartulina',
    },
    {
      src: './daily/vitrina/PN430/scene_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN430/scene_01.jpg?v=20261120',
      labelZh: '建筑模型折纸与绘图工具创意俯拍',
      labelEn: 'Architectural Paper Models & Drafting Flat-Lay',
      labelEs: 'Maquetas de papel y dibujo técnico cenital',
    },
    {
      src: './daily/vitrina/PN430/detail_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN430/detail_01.jpg?v=20261120',
      labelZh: '200克加厚紧实纸缘与哑光绒面微距',
      labelEn: '200 gr/m² Crisp Stacked Edges & Velvet Surface Macro',
      labelEs: 'Macro de grosor 200 gr/m² y acabado mate fino',
    },
  ],
  PN175: [
    {
      src: './daily/vitrina/PN175/hero_pack.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN175/hero_pack.jpg?v=20261120',
      labelZh: '原装红条挂袋与四色荧光便利贴首图',
      labelEn: 'Official Red-Header Pack & 4-Color Neon Cube',
      labelEs: 'Bolsa original MP* y taco neón 4 colores',
    },
    {
      src: './daily/vitrina/PN175/model_ad.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN175/model_ad.jpg?v=20261120',
      labelZh: '西班牙大学生书桌复习贴标实拍',
      labelEn: 'University Student Textbook Study Note Lifestyle',
      labelEs: 'Estudiante pegando notas de repaso en libro',
    },
    {
      src: './daily/vitrina/PN175/scene_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN175/scene_01.jpg?v=20261120',
      labelZh: '周计划本与四色荧光贴北欧俯拍',
      labelEn: 'Weekly Planner & Neon Notes Desk Flat-Lay',
      labelEs: 'Agenda semanal con notas adhesivas neón',
    },
    {
      src: './daily/vitrina/PN175/detail_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PN175/detail_01.jpg?v=20261120',
      labelZh: '黄粉橙蓝四层霓虹纸缘微距特写',
      labelEn: '4-Layer Neon Yellow/Pink/Orange/Cyan Edge Macro',
      labelEs: 'Macro de capas neón amarillo, rosa, naranja y azul',
    },
  ],
  'PA137M-3': [
    {
      src: './daily/vitrina/PA137M-3/hero_pack.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PA137M-3/hero_pack.jpg?v=20261120',
      labelZh: '原装红卡三只装与蓝绿红迷你鼠静物首图',
      labelEn: 'Official 3-Pack Blister & Blue/Green/Red Mini Mice',
      labelEs: 'Blíster Pack Ahorro 3 uds y correctores mini',
    },
    {
      src: './daily/vitrina/PA137M-3/model_ad.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PA137M-3/model_ad.jpg?v=20261120',
      labelZh: '西班牙学生自习室迷你便携实拍',
      labelEn: 'Student Library Pocket-Size Lifestyle Shot',
      labelEs: 'Estudiante usando corrector mini en biblioteca',
    },
    {
      src: './daily/vitrina/PA137M-3/scene_02.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PA137M-3/scene_02.jpg?v=20261120',
      labelZh: '5.5厘米掌中迷你机身水平覆写实测',
      labelEn: '5.5cm Pocket Dispenser Horizontal Glide Close-Up',
      labelEs: 'Aplicación horizontal fluida tamaño bolsillo 5.5cm',
    },
    {
      src: './daily/vitrina/PA137M-3/detail_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PA137M-3/detail_01.jpg?v=20261120',
      labelZh: '蓝绿红半透壳体与精密白嘴微距特写',
      labelEn: 'Blue/Green/Red Translucent Shells & Tip Macro',
      labelEs: 'Macro trío translúcido azul, verde y rojo',
    },
  ],
  'PE487-1': [
    {
      src: './daily/vitrina/PE487-1/hero_pack.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PE487-1/hero_pack.jpg?v=20261120',
      labelZh: '原装红卡吸塑与白杆黑头白板笔首图',
      labelEn: 'Official Blister Card & Uncapped Whiteboard Marker',
      labelEs: 'Blíster original MP* y marcador de pizarra destapado',
    },
    {
      src: './daily/vitrina/PE487-1/model_ad.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PE487-1/model_ad.jpg?v=20261120',
      labelZh: '西班牙高校课堂白板流畅板书实拍',
      labelEn: 'University Classroom Whiteboard Lecture Lifestyle',
      labelEs: 'Profesor escribiendo en pizarra blanca en aula',
    },
    {
      src: './daily/vitrina/PE487-1/scene_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PE487-1/scene_01.jpg?v=20261120',
      labelZh: '会议白板手写流程图与包装极简俯拍',
      labelEn: 'Meeting Whiteboard Notes & Retail Pack Flat-Lay',
      labelEs: 'Pizarra de reuniones, borrador y pack original',
    },
    {
      src: './daily/vitrina/PE487-1/detail_01.jpg?v=20261120',
      downloadUrl: './daily/vitrina/PE487-1/detail_01.jpg?v=20261120',
      labelZh: '2/3毫米圆头浓黑纤维笔尖与防滑笔帽微距',
      labelEn: '2/3mm Bullet Felt Nib & Ribbed Cap Studio Macro',
      labelEs: 'Macro punta redonda 2/3mm y capuchón estriado',
    },
  ],
  PE415: [
    {
      src: './daily/vitrina/PE415/hero_pack.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE415/hero_pack.jpg?v=20261121',
      labelZh: '原装红卡吸塑与1.0mm黑色CD记号笔首图',
      labelEn: 'Official Blister Card & 1.0mm Black CD Marker',
      labelEs: 'Blíster original MP* y rotulador CD 1.0mm negro',
    },
    {
      src: './daily/vitrina/PE415/model_ad.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE415/model_ad.jpg?v=20261121',
      labelZh: '西班牙音乐工作室光盘手写标号实拍',
      labelEn: 'Music Studio CD-R Labeling Lifestyle Photo',
      labelEs: 'Productor rotulando CD en estudio de audio',
    },
    {
      src: './daily/vitrina/PE415/scene_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE415/scene_01.jpg?v=20261121',
      labelZh: '光盘归档标号与开盒单品极简俯拍',
      labelEn: 'CD Archive Labeling & Retail Pack Flat-Lay',
      labelEs: 'Composición cenital de discos CD y marcador',
    },
    {
      src: './daily/vitrina/PE415/detail_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE415/detail_01.jpg?v=20261121',
      labelZh: '1.0mm中细圆头笔尖与光盘炫彩速干微距',
      labelEn: '1.0mm Medium-Fine Tip on Iridescent CD Macro',
      labelEs: 'Macro punta media 1.0mm sobre superficie de CD',
    },
  ],
  'PE486-0': [
    {
      src: './daily/vitrina/PE486-0/hero_pack.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE486-0/hero_pack.jpg?v=20261121',
      labelZh: '原装白墨吸塑卡与黑杆白帽单品首图',
      labelEn: 'Official White Permanent Blister & Uncapped Marker',
      labelEs: 'Blíster original MP* y marcador permanente blanco',
    },
    {
      src: './daily/vitrina/PE486-0/model_ad.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE486-0/model_ad.jpg?v=20261121',
      labelZh: '精品店黑礼盒手写亮白标语实拍',
      labelEn: 'Boutique Craft Artist Writing White on Black Box',
      labelEs: 'Rotulación blanca opaca sobre caja negra artesanal',
    },
    {
      src: './daily/vitrina/PE486-0/scene_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE486-0/scene_01.jpg?v=20261121',
      labelZh: '黑石板礼盒与深色玻璃瓶白墨标识俯拍',
      labelEn: 'Dark Box & Glass Jar White Ink Flat-Lay',
      labelEs: 'Rotulación blanca sobre caja negra y frasco oscuro',
    },
    {
      src: './daily/vitrina/PE486-0/detail_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PE486-0/detail_01.jpg?v=20261121',
      labelZh: '2/3mm高遮盖白墨纤维笔尖划黑卡微距',
      labelEn: '2/3mm Opaque White Nib on Black Cardstock Macro',
      labelEs: 'Macro punta blanca 2/3mm de alta cobertura',
    },
  ],
  PP001: [
    {
      src: './daily/vitrina/PP001/hero_pack.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PP001/hero_pack.jpg?v=20261121',
      labelZh: '21克红黑经典固体胶开盖静物首图',
      labelEn: '21g Classic Red & Black Glue Stick Studio Hero',
      labelEs: 'Pegamento de barra MP* 21g cerrado y abierto',
    },
    {
      src: './daily/vitrina/PP001/model_ad.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PP001/model_ad.jpg?v=20261121',
      labelZh: '西班牙亲子手工贴画温馨实拍',
      labelEn: 'Mother & Child School Craft Gluing Lifestyle',
      labelEs: 'Manualidades escolares en familia con MP* 21g',
    },
    {
      src: './daily/vitrina/PP001/scene_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PP001/scene_01.jpg?v=20261121',
      labelZh: '彩纸拼贴手工桌与双支胶棒俯拍',
      labelEn: 'Paper Collage Craft Desk Flat-Lay',
      labelEs: 'Composición cenital de collage y pegamento',
    },
    {
      src: './daily/vitrina/PP001/detail_01.jpg?v=20261121',
      downloadUrl: './daily/vitrina/PP001/detail_01.jpg?v=20261121',
      labelZh: '无毒可水洗乳白固体胶芯微距特写',
      labelEn: 'Solvent-Free Solid Adhesive Core Studio Macro',
      labelEs: 'Macro de barra adhesiva sin disolventes 21g',
    },
  ],
  PE505: [
    {
      src: './daily/vitrina/PE505/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE505/hero_pack.jpg?v=20261130',
      labelZh: '6色马卡龙荧光笔原装吸塑挂卡静物首图',
      labelEn: 'MP* 6-Color Pastel Highlighters Original Blister Studio Hero',
      labelEs: 'Blíster original MP* 6 marcadores pastel con cuerpo al detalle',
    },
    {
      src: './daily/vitrina/PE505/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE505/model_ad.jpg?v=20261130',
      labelZh: '欧洲学生书桌自然光线重点标注实拍',
      labelEn: 'European Student Study Desk Highlighting Lifestyle',
      labelEs: 'Estudiante subrayando apuntes con marcadores pastel MP*',
    },
    {
      src: './daily/vitrina/PE505/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE505/scene_01.jpg?v=20261130',
      labelZh: '西语学习计划本6色分科高亮桌面俯拍',
      labelEn: 'Color-Coded Spanish Study Planner Desk Flat-Lay',
      labelEs: 'Plan de estudio subrayado en 6 tonos pastel MP*',
    },
    {
      src: './daily/vitrina/PE505/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE505/detail_01.jpg?v=20261130',
      labelZh: '2/5mm斜切笔尖粗细双线出墨微距特写',
      labelEn: '2/5mm Chisel Nib Dual-Width Swatch Studio Macro',
      labelEs: 'Macro punta biselada 2/5mm y trazos suaves pastel',
    },
  ],
  PB301: [
    {
      src: './daily/vitrina/PB301/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PB301/hero_pack.jpg?v=20261130',
      labelZh: 'Artix A4 160g横版双环素描本原装封面与内页首图',
      labelEn: 'Artix* A4 160gsm Landscape Drawing Block Studio Hero',
      labelEs: 'Block de dibujo Artix* A4 160g con espiral metálica',
    },
    {
      src: './daily/vitrina/PB301/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PB301/model_ad.jpg?v=20261130',
      labelZh: '西班牙美术教室自然光彩铅植物写生实拍',
      labelEn: 'Spanish Art Studio Botanical Colored-Pencil Sketching',
      labelEs: 'Estudiante dibujando ilustración botánica en Artix* PB301',
    },
    {
      src: './daily/vitrina/PB301/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PB301/scene_01.jpg?v=20261130',
      labelZh: '160g无酸厚画纸风景彩铅创作桌面俯拍',
      labelEn: '160gsm Acid-Free Paper Landscape Artwork Flat-Lay',
      labelEs: 'Composición de dibujo artístico sobre papel 160 gr/m²',
    },
    {
      src: './daily/vitrina/PB301/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PB301/detail_01.jpg?v=20261130',
      labelZh: '左侧黑色双线圈装订与160g细腻纸纹上色微距',
      labelEn: 'Black Twin-Wire Spiral & 160gsm Paper Grain Macro',
      labelEs: 'Macro espiral doble negra y grano de papel 160 gr/m²',
    },
  ],
  'PP631-24': [
    {
      src: './daily/vitrina/PP631-24/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP631-24/hero_pack.jpg?v=20261130',
      labelZh: 'Artix 75ml黑色缎面丙烯管与6支展示盒静物首图',
      labelEn: 'Artix* 75ml Black Satin Acrylic Tube & 6-Pack Display Studio Hero',
      labelEs: 'Pintura acrílica negra Artix* 75ml y caja expositora 6 uds',
    },
    {
      src: './daily/vitrina/PP631-24/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP631-24/model_ad.jpg?v=20261130',
      labelZh: '欧洲画室自然光挤墨调色创作实拍',
      labelEn: 'European Art Studio Palette Squeezing Lifestyle',
      labelEs: 'Artista aplicando acrílico negro Artix* en paleta de madera',
    },
    {
      src: './daily/vitrina/PP631-24/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP631-24/scene_01.jpg?v=20261130',
      labelZh: '木质调色板浓黑试色与画笔桌面俯拍',
      labelEn: 'Wooden Palette Satin-Black Swatches & Brushes Flat-Lay',
      labelEs: 'Composición cenital de acrílico negro satinado y pinceles',
    },
    {
      src: './daily/vitrina/PP631-24/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP631-24/detail_01.jpg?v=20261130',
      labelZh: '掀盖挤出厚涂缎面黑膏体与高遮盖笔触微距',
      labelEn: 'Satin-Black Impasto Swirl & High-Opacity Brushstroke Macro',
      labelEs: 'Macro de textura densa y alta cobertura negro satinado 75ml',
    },
  ],
  'PP162-02': [
    {
      src: './daily/vitrina/PP162-02/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP162-02/hero_pack.jpg?v=20261130',
      labelZh: 'MP 6色15ml荧光水粉连体罐与原装红盒首图',
      labelEn: 'MP* 6-Color 15ml Fluorescent Tempera Strip & Retail Tray Hero',
      labelEs: 'Témpera fluorescente MP* 6 colores 15ml con bandeja original',
    },
    {
      src: './daily/vitrina/PP162-02/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP162-02/model_ad.jpg?v=20261130',
      labelZh: '西班牙少儿美术课堂霓虹彩虹涂鸦实拍',
      labelEn: 'Spanish Classroom Kids Neon Rainbow Painting Lifestyle',
      labelEs: 'Niño pintando arcoíris fluorescente en aula escolar con MP*',
    },
    {
      src: './daily/vitrina/PP162-02/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP162-02/scene_01.jpg?v=20261130',
      labelZh: '6色荧光水粉全色系笔触试色桌面俯拍',
      labelEn: '6-Color Fluorescent Tempera Brush Swatches Desk Flat-Lay',
      labelEs: 'Muestrario cenital de los 6 tonos flúor de témpera MP*',
    },
    {
      src: './daily/vitrina/PP162-02/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PP162-02/detail_01.jpg?v=20261130',
      labelZh: '高饱和奶油质感荧光粉蘸取微距特写',
      labelEn: 'Creamy Neon Pink Tempera Pigment & Paintbrush Tip Macro',
      labelEs: 'Macro de pigmento cremoso flúor rosa en bote de 15ml',
    },
  ],
  'PE224-1': [
    {
      src: './daily/vitrina/PE224-1/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE224-1/hero_pack.jpg?v=20261130',
      labelZh: '0.7mm按动中性笔黑蓝双支挂卡静物首图',
      labelEn: 'MP* 0.7mm Retractable Gel Pen 2-Pack Blister Studio Hero',
      labelEs: 'Blíster original MP* 2 bolígrafos gel 0.7mm azul y negro',
    },
    {
      src: './daily/vitrina/PE224-1/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE224-1/model_ad.jpg?v=20261130',
      labelZh: '西班牙大学图书馆流畅书写实拍',
      labelEn: 'Spanish University Library Smooth Gel Writing Lifestyle',
      labelEs: 'Estudiante escribiendo apuntes en biblioteca con gel MP* 0.7mm',
    },
    {
      src: './daily/vitrina/PE224-1/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE224-1/scene_01.jpg?v=20261130',
      labelZh: '黑蓝双色手写西语周计划桌面俯拍',
      labelEn: 'Blue & Black Gel Ink Weekly Notes Desk Flat-Lay',
      labelEs: 'Notas semanales escritas en azul y negro con MP* PE224-1',
    },
    {
      src: './daily/vitrina/PE224-1/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE224-1/detail_01.jpg?v=20261130',
      labelZh: '防滑斜纹软胶护套与0.7mm顺滑笔尖出墨微距',
      labelEn: 'Ribbed Easy-Grip & 0.7mm Skip-Free Gel Nib Macro',
      labelEs: 'Macro grip ergonómico estriado y punta gel 0.7mm suave',
    },
  ],
  'PE140A-12': [
    {
      src: './daily/vitrina/PE140A-12/hero_pack.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE140A-12/hero_pack.jpg?v=20261130',
      labelZh: '12支装1.0mm按动蓝圆珠笔挂卡静物首图',
      labelEn: 'MP* 1.0mm Retractable Blue Ballpoint 12-Pack Blister Hero',
      labelEs: 'Blíster ahorro 12 bolígrafos azules retráctiles MP* 1.0mm',
    },
    {
      src: './daily/vitrina/PE140A-12/model_ad.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE140A-12/model_ad.jpg?v=20261130',
      labelZh: '现代办公桌日常会议记录实拍',
      labelEn: 'Modern Spanish Office Desk Note-Taking Lifestyle',
      labelEs: 'Uso diario en oficina con bolígrafo retráctil azul MP*',
    },
    {
      src: './daily/vitrina/PE140A-12/scene_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE140A-12/scene_01.jpg?v=20261130',
      labelZh: '办公清单本与多支蓝色圆珠笔桌面俯拍',
      labelEn: 'Office Task List & Blue Ballpoint Pens Flat-Lay',
      labelEs: 'Composición de escritorio con lista de tareas y pack 12 uds',
    },
    {
      src: './daily/vitrina/PE140A-12/detail_01.jpg?v=20261130',
      downloadUrl: './daily/vitrina/PE140A-12/detail_01.jpg?v=20261130',
      labelZh: '1.0mm顺滑金属滚珠笔头与深蓝软胶握柄微距',
      labelEn: '1.0mm Metal Ballpoint Tip & Soft Navy Grip Studio Macro',
      labelEs: 'Macro punta metálica 1.0mm y agarre ergonómico azul marino',
    },
  ],
  'PP162-05': [
    {
      src: './daily/vitrina/PP162-05/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP162-05/hero_pack.jpg?v=20261201',
      labelZh: 'MP 6色15ml马卡龙水粉连体罐与原装红盒首图',
      labelEn: 'MP* 6-Color 15ml Pastel Tempera Strip & Retail Box Hero',
      labelEs: 'Témpera pastel MP* 6 colores 15ml con caja expositora original',
    },
    {
      src: './daily/vitrina/PP162-05/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP162-05/model_ad.jpg?v=20261201',
      labelZh: '欧洲女孩阳光手工桌马卡龙云朵绘画实拍',
      labelEn: 'Sunlit Kids Pastel Cloud & Flower Painting Lifestyle',
      labelEs: 'Niña pintando nubes y flores en tonos pastel con témpera MP*',
    },
    {
      src: './daily/vitrina/PP162-05/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP162-05/scene_01.jpg?v=20261201',
      labelZh: '6色柔和马卡龙水粉试色笔触桌面俯拍',
      labelEn: '6-Color Creamy Pastel Tempera Brush Swatches Flat-Lay',
      labelEs: 'Muestrario cenital de los 6 tonos pastel cremosos MP*',
    },
    {
      src: './daily/vitrina/PP162-05/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP162-05/detail_01.jpg?v=20261201',
      labelZh: '细腻丝滑马卡龙樱花粉颜料膏体蘸取微距',
      labelEn: 'Velvety Baby-Pink Pastel Tempera & Brush Tip Macro',
      labelEs: 'Macro de pigmento pastel rosa cremoso en bote de 15ml',
    },
  ],
  'PP633-1': [
    {
      src: './daily/vitrina/PP633-1/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP633-1/hero_pack.jpg?v=20261201',
      labelZh: 'Artix 75ml金属金色丙烯颜料管与6支展示盒首图',
      labelEn: 'Artix* 75ml Metallic Gold Acrylic Tube & 6-Pack Display Hero',
      labelEs: 'Pintura acrílica oro metalizado Artix* 75ml y caja 6 uds',
    },
    {
      src: './daily/vitrina/PP633-1/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP633-1/model_ad.jpg?v=20261201',
      labelZh: '西班牙画室艺术家挤取流金丙烯创作实拍',
      labelEn: 'Spanish Art Studio Metallic Gold Botanical Painting Lifestyle',
      labelEs: 'Artista aplicando acrílico oro metalizado Artix* en estudio',
    },
    {
      src: './daily/vitrina/PP633-1/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP633-1/scene_01.jpg?v=20261201',
      labelZh: '深蓝画布与木调色板璀璨金墨试色桌面俯拍',
      labelEn: 'Dark Canvas & Wooden Palette Metallic Gold Swatches Flat-Lay',
      labelEs: 'Composición cenital de trazos oro metalizado sobre lienzo',
    },
    {
      src: './daily/vitrina/PP633-1/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP633-1/detail_01.jpg?v=20261201',
      labelZh: '高闪珠光流金丙烯厚涂挤出与笔触微距特写',
      labelEn: 'Pearlescent Metallic Gold Impasto & Bristle Brushstroke Macro',
      labelEs: 'Macro de brillo perlado oro metalizado 75ml Artix* PP633-1',
    },
  ],
  PE487: [
    {
      src: './daily/vitrina/PE487/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE487/hero_pack.jpg?v=20261201',
      labelZh: '3支装混色白板笔黑红蓝原装挂卡静物首图',
      labelEn: 'MP* 3-Pack Assorted Whiteboard Markers Blister Studio Hero',
      labelEs: 'Blíster ahorro MP* 3 marcadores de pizarra negro, rojo y azul',
    },
    {
      src: './daily/vitrina/PE487/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE487/model_ad.jpg?v=20261201',
      labelZh: '西班牙现代办公室白板周计划书写实拍',
      labelEn: 'Modern Spanish Office Weekly Plan Whiteboard Writing',
      labelEs: 'Reunión de oficina escribiendo Plan Semanal con MP* PE487',
    },
    {
      src: './daily/vitrina/PE487/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE487/scene_01.jpg?v=20261201',
      labelZh: '三色分项会议白板与笔槽整套陈列实拍',
      labelEn: '3-Color Whiteboard Schedule & Aluminum Tray Setup',
      labelEs: 'Pizarra magnética con horario en 3 colores y borrador',
    },
    {
      src: './daily/vitrina/PE487/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE487/detail_01.jpg?v=20261201',
      labelZh: '2/3mm圆头纤维笔尖鲜艳易擦出墨微距特写',
      labelEn: '2/3mm Bullet Nib Vivid Dry-Erase Ink Swatch Macro',
      labelEs: 'Macro punta redonda 2/3mm y trazos vivos borrables en seco',
    },
  ],
  PA846: [
    {
      src: './daily/vitrina/PA846/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PA846/hero_pack.jpg?v=20261201',
      labelZh: '双孔翻盖集屑卷笔刀薄荷蓝双色与挂卡首图',
      labelEn: 'MP* Double-Hole Flip-Lid Sharpener Blister & Dual Colors Hero',
      labelEs: 'Sacapuntas doble con tapa y depósito MP* PA846 en blíster',
    },
    {
      src: './daily/vitrina/PA846/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PA846/model_ad.jpg?v=20261201',
      labelZh: '西班牙教室学生无碎屑削铅笔实拍',
      labelEn: 'Spanish Classroom Mess-Free Pencil Sharpening Lifestyle',
      labelEs: 'Estudiante afilando lápiz sin manchar gracias al depósito MP*',
    },
    {
      src: './daily/vitrina/PA846/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PA846/scene_01.jpg?v=20261201',
      labelZh: '标准铅笔与粗杆彩铅双孔通用书桌俯拍',
      labelEn: 'Standard & Jumbo Pencils Study Desk Flat-Lay',
      labelEs: 'Escritorio escolar con lápices estándar, jumbo y PA846',
    },
    {
      src: './daily/vitrina/PA846/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PA846/detail_01.jpg?v=20261201',
      labelZh: '双规格开孔与精密双钢刀片透明仓微距特写',
      labelEn: 'Standard & Jumbo Holes & Precision Twin Steel Blades Macro',
      labelEs: 'Macro doble orificio estándar/jumbo y cuchillas de acero',
    },
  ],
  PE180: [
    {
      src: './daily/vitrina/PE180/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE180/hero_pack.jpg?v=20261201',
      labelZh: '2.0mm金银双支金属笔原装吸塑挂卡静物首图',
      labelEn: 'MP* 2.0mm Metallic Gold & Silver Markers 2-Pack Blister Hero',
      labelEs: 'Blíster MP* 2 rotuladores metalizados oro y plata 2.0mm',
    },
    {
      src: './daily/vitrina/PE180/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE180/model_ad.jpg?v=20261201',
      labelZh: '温暖手作桌黑卡鎏金节日手写贺卡实拍',
      labelEn: 'Warm Craft Desk Metallic Gold Holiday Card Lettering',
      labelEs: 'Rotulación manual dorada sobre cartulina negra con MP* PE180',
    },
    {
      src: './daily/vitrina/PE180/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE180/scene_01.jpg?v=20261201',
      labelZh: '黑卡金银双色节庆邀请函与双笔桌面俯拍',
      labelEn: 'Black Cardstock Gold & Silver Holiday Lettering Flat-Lay',
      labelEs: 'Tarjeta negra decorada con trazos oro y plata MP* PE180',
    },
    {
      src: './daily/vitrina/PE180/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PE180/detail_01.jpg?v=20261201',
      labelZh: '2.0mm高遮盖闪亮金银金属墨水黑卡微距',
      labelEn: '2.0mm Opaque Shimmering Gold & Silver Ink on Black Card Macro',
      labelEs: 'Macro punta 2.0mm y brillo metálico opaco sobre papel negro',
    },
  ],
  PB303: [
    {
      src: './daily/vitrina/PB303/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PB303/hero_pack.jpg?v=20261201',
      labelZh: 'Artix A4 180g横版螺旋水彩本封面与厚纸首图',
      labelEn: 'Artix* A4 180gsm Landscape Watercolour Block Studio Hero',
      labelEs: 'Block de acuarela Artix* A4 180g con espiral metálica',
    },
    {
      src: './daily/vitrina/PB303/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PB303/model_ad.jpg?v=20261201',
      labelZh: '西班牙阳光画室地中海风情水彩晕染实拍',
      labelEn: 'Spanish Sunlit Art Studio Watercolor Wash Painting Lifestyle',
      labelEs: 'Artista pintando acuarela sobre block Artix* PB303 en estudio',
    },
    {
      src: './daily/vitrina/PB303/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PB303/scene_01.jpg?v=20261201',
      labelZh: '180g无酸水彩纸清新花卉创作桌面俯拍',
      labelEn: '180gsm Cold-Pressed Watercolor Floral Artwork Flat-Lay',
      labelEs: 'Ilustración floral en acuarela sobre papel 180 gr/m² PB303',
    },
    {
      src: './daily/vitrina/PB303/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PB303/detail_01.jpg?v=20261201',
      labelZh: '双线圈装订与180g冷压水彩纸湿画不起皱微距',
      labelEn: 'Twin-Wire Spiral & 180gsm Wet-on-Wet Paper Grain Macro',
      labelEs: 'Macro espiral doble y textura de papel acuarela 180 gr/m²',
    },
  ],
  PP173: [
    {
      src: './daily/vitrina/PP173/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP173/hero_pack.jpg?v=20261201',
      labelZh: 'Artix 12色12ml丙烯套装彩盒与12支铝管首图',
      labelEn: 'Artix* 12-Color 12ml Acrylic Paint Tube Set Box Studio Hero',
      labelEs: 'Estuche Artix* 12 tubos de pintura acrílica 12ml',
    },
    {
      src: './daily/vitrina/PP173/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP173/model_ad.jpg?v=20261201',
      labelZh: '西班牙画室学生桌面画架多彩丙烯创作实拍',
      labelEn: 'Spanish Art Student Colorful Canvas Painting Lifestyle',
      labelEs: 'Estudiante pintando lienzo colorido con set 12 tubos Artix*',
    },
    {
      src: './daily/vitrina/PP173/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP173/scene_01.jpg?v=20261201',
      labelZh: '12支铝管全色系排列与陶瓷梅花调色盘俯拍',
      labelEn: '12 Acrylic Tubes Color Array & Ceramic Palette Flat-Lay',
      labelEs: 'Los 12 tubos de acrílico Artix* con paleta cerámica y pinceles',
    },
    {
      src: './daily/vitrina/PP173/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PP173/detail_01.jpg?v=20261201',
      labelZh: '群青与柠檬黄厚涂混色浓郁显色微距特写',
      labelEn: 'Ultramarine & Lemon Yellow Rich Impasto Blending Macro',
      labelEs: 'Macro mezcla cremosa azul ultramar y amarillo limón 12ml',
    },
  ],
  'PD140-02': [
    {
      src: './daily/vitrina/PD140-02/hero_pack.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PD140-02/hero_pack.jpg?v=20261201',
      labelZh: '20x20cm 200g牛皮纸螺旋剪贴本正反面首图',
      labelEn: 'MP* 20x20cm 200gsm Kraft Scrapbooking Album Studio Hero',
      labelEs: 'Álbum scrapbooking kraft MP* 20x20cm 200g con espiral negra',
    },
    {
      src: './daily/vitrina/PD140-02/model_ad.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PD140-02/model_ad.jpg?v=20261201',
      labelZh: '居家阳光书桌拍立得旅行手账拼贴实拍',
      labelEn: 'Cozy Home Desk Instant Travel Photo Scrapbooking Lifestyle',
      labelEs: 'Creando álbum de recuerdos con fotos y washi tape en PD140-02',
    },
    {
      src: './daily/vitrina/PD140-02/scene_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PD140-02/scene_01.jpg?v=20261201',
      labelZh: '塞维利亚旅行手账与和纸胶带干花桌面俯拍',
      labelEn: 'Sevilla Travel Scrapbook Spread & Craft Tools Flat-Lay',
      labelEs: 'Composición de scrapbooking Sevilla con fotos y flores secas',
    },
    {
      src: './daily/vitrina/PD140-02/detail_01.jpg?v=20261201',
      downloadUrl: './daily/vitrina/PD140-02/detail_01.jpg?v=20261201',
      labelZh: '黑色双环装订与200g加厚纤维牛皮纸微距特写',
      labelEn: 'Black Twin-Wire Spiral & 200gsm Heavy Kraft Cardstock Macro',
      labelEs: 'Macro espiral metálica doble y papel kraft grueso 200 gr/m²',
    },
  ],
  'PN165-03': [
    {
      src: './daily/vitrina/PN165-03/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PN165-03/hero_pack.jpg?v=20261229',
      labelZh: 'MP* 100x150mm 双胶纸横线记录卡包装首图',
      labelEn: 'MP* 100x150mm Ruled Index Cards Pack Studio Hero',
      labelEs: 'Fichas de cartulina rayadas MP* 100x150mm en envase original',
    },
    {
      src: './daily/vitrina/PN165-03/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PN165-03/model_ad.jpg?v=20261229',
      labelZh: '学生与职场复习卡片整理使用实景',
      labelEn: 'Student & Office Study Flashcard Organization Lifestyle',
      labelEs: 'Estudiante organizando apuntes y fichas de repaso PN165-03',
    },
    {
      src: './daily/vitrina/PN165-03/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PN165-03/scene_01.jpg?v=20261229',
      labelZh: '书桌学习卡片与书写文具搭配俯拍',
      labelEn: 'Study Desk Index Cards & Stationery Flat-Lay',
      labelEs: 'Composición cenital de fichas rayadas y material de estudio',
    },
    {
      src: './daily/vitrina/PN165-03/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PN165-03/detail_01.jpg?v=20261229',
      labelZh: '加厚双胶纸面与清晰横线印刷微距特写',
      labelEn: 'Heavyweight Cardstock Texture & Crisp Ruled Lines Macro',
      labelEs: 'Macro textura de cartulina gruesa y rayado nítido PN165-03',
    },
  ],
  PP066: [
    {
      src: './daily/vitrina/PP066/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PP066/hero_pack.jpg?v=20261229',
      labelZh: 'MP* 120g 液体学生白胶瓶装首图',
      labelEn: 'MP* 120g White Craft & School Liquid Glue Studio Hero',
      labelEs: 'Cola blanca escolar MP* 120g envase con aplicador',
    },
    {
      src: './daily/vitrina/PP066/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PP066/model_ad.jpg?v=20261229',
      labelZh: '亲子手工与校园纸艺粘贴创作实景',
      labelEn: 'School & Family Paper Craft Gluing Lifestyle',
      labelEs: 'Manualidades escolares y bricolaje con cola blanca PP066',
    },
    {
      src: './daily/vitrina/PP066/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PP066/scene_01.jpg?v=20261229',
      labelZh: '手工课彩纸木材与白胶桌面搭配俯拍',
      labelEn: 'Craft Paper, Wood & White Glue Workshop Flat-Lay',
      labelEs: 'Vista cenital de taller creativo con cartulinas y cola PP066',
    },
    {
      src: './daily/vitrina/PP066/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PP066/detail_01.jpg?v=20261229',
      labelZh: '精准尖嘴出胶口与顺滑乳白胶质微距特写',
      labelEn: 'Precision Applicator Nozzle & Smooth PVA Glue Texture Macro',
      labelEs: 'Macro boquilla aplicadora precisa y textura cremosa 120g',
    },
  ],
  PE300: [
    {
      src: './daily/vitrina/PE300/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE300/hero_pack.jpg?v=20261229',
      labelZh: 'MP* HB 三角杆铅笔 5支吸塑挂卡首图',
      labelEn: 'MP* Ergonomic Triangular HB Pencils 5-Pack Blister Hero',
      labelEs: 'Blíster 5 lápices triangulares HB MP* PE300',
    },
    {
      src: './daily/vitrina/PE300/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE300/model_ad.jpg?v=20261229',
      labelZh: '学生舒适握姿书写与课堂速记实景',
      labelEn: 'Ergonomic Triangular Grip Classroom Writing Lifestyle',
      labelEs: 'Escritura cómoda con agarre triangular ergonómico PE300',
    },
    {
      src: './daily/vitrina/PE300/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE300/scene_01.jpg?v=20261229',
      labelZh: '5支三角铅笔与笔记本桌面平铺俯拍',
      labelEn: '5 HB Pencils & Notebook Study Desk Flat-Lay',
      labelEs: 'Composición de escritorio escolar con los 5 lápices HB PE300',
    },
    {
      src: './daily/vitrina/PE300/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE300/detail_01.jpg?v=20261229',
      labelZh: '防滑三角木杆与细腻抗断HB铅芯微距特写',
      labelEn: 'Triangular Barrel & Break-Resistant HB Graphite Core Macro',
      labelEs: 'Macro cuerpo triangular ergonómico y mina HB resistente',
    },
  ],
  PE216A: [
    {
      src: './daily/vitrina/PE216A/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE216A/hero_pack.jpg?v=20261229',
      labelZh: 'MP* 蓝色热敏可擦笔+替芯吸塑装首图',
      labelEn: 'MP* Erasable Blue Gel Pen + Refill Blister Studio Hero',
      labelEs: 'Bolígrafo borrable azul MP* con recambio PE216A',
    },
    {
      src: './daily/vitrina/PE216A/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE216A/model_ad.jpg?v=20261229',
      labelZh: '笔记本随时书写与笔尾摩擦洁净擦除实景',
      labelEn: 'Clean Writing & Friction Erasing on Notebook Lifestyle',
      labelEs: 'Escritura fluida y borrado limpio por fricción con PE216A',
    },
    {
      src: './daily/vitrina/PE216A/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE216A/scene_01.jpg?v=20261229',
      labelZh: '可擦蓝笔、原装替芯与手账笔记桌面俯拍',
      labelEn: 'Erasable Blue Pen, Spare Refill & Study Notes Flat-Lay',
      labelEs: 'Vista cenital de bolígrafo borrable azul, recambio y apuntes',
    },
    {
      src: './daily/vitrina/PE216A/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE216A/detail_01.jpg?v=20261229',
      labelZh: '顺滑笔尖与尾端无屑橡皮擦头微距特写',
      labelEn: 'Smooth Gel Tip & Clean-Erase Rubber Tail Macro',
      labelEs: 'Macro punta de gel fluida y goma borrable sin residuos PE216A',
    },
  ],
  PG128: [
    {
      src: './daily/vitrina/PG128/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PG128/hero_pack.jpg?v=20261229',
      labelZh: 'MP* 蛋形双孔卷笔刀+可替换橡皮擦吸塑挂卡与三色全貌首图',
      labelEn: 'MP* Egg 2-in-1 Dual-Hole Sharpener & Refillable Eraser Blister + 3-Color Lineup Hero',
      labelEs: 'Blíster MP* PG128 goma con sacapuntas Egg doble + recambio y gama de 3 colores',
    },
    {
      src: './daily/vitrina/PG128/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PG128/model_ad.jpg?v=20261229',
      labelZh: '学生书桌开盖顺滑擦拭作业实拍场景',
      labelEn: 'Student Desk Clean Erasing Action with Protective Dome Cap Removed',
      labelEs: 'Estudiante borrando apuntes cómodamente con goma Egg PG128',
    },
    {
      src: './daily/vitrina/PG128/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PG128/scene_01.jpg?v=20261229',
      labelZh: '蓝紫粉三款表情蛋形与替换橡皮擦桌面俯拍',
      labelEn: 'Pastel Trio Cartoon Egg Sharpeners, Refill Eraser & Sketchbook Flat-Lay',
      labelEs: 'Vista cenital de los 3 colores pastel Egg PG128, recambio y cuaderno',
    },
    {
      src: './daily/vitrina/PG128/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PG128/detail_01.jpg?v=20261229',
      labelZh: '三段式拆解结构：卡通防尘盖、大圆头橡皮与标准/粗杆双孔刀片微距',
      labelEn: '3-Part Modular Disassembly: Cartoon Cap, Dome Eraser & Standard/Jumbo Dual Blades Macro',
      labelEs: 'Macro desmontaje 3 piezas: tapa con carita, goma recambiable y doble cuchilla',
    },
  ],
  PE471: [
    {
      src: './daily/vitrina/PE471/hero_pack.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE471/hero_pack.jpg?v=20261229',
      labelZh: 'MP* 2.6mm 60°C耐水洗黑色布艺纺织笔吸塑挂卡与单品首图',
      labelEn: 'MP* 2.6mm 60°C Wash-Resistant Black Textile Marker Blister & Pen Studio Hero',
      labelEs: 'Blíster marcador textil negro MP* PE471 2.6mm resistente al lavado 60°C',
    },
    {
      src: './daily/vitrina/PE471/model_ad.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE471/model_ad.jpg?v=20261229',
      labelZh: '开学季家长给校服棉质领标写名字不晕染实景',
      labelEn: 'Back-to-School Parent Labeling Cotton School Uniform Name Tag Lifestyle',
      labelEs: 'Marcando el nombre escolar en la etiqueta del polo de uniforme con PE471',
    },
    {
      src: './daily/vitrina/PE471/scene_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE471/scene_01.jpg?v=20261229',
      labelZh: '手绘帆布托特包与纯棉T恤姓名标注桌面俯拍',
      labelEn: 'Hand-Drawn Cotton Tote Bag & Kids T-Shirt Name Labeling Flat-Lay',
      labelEs: 'Bolsa tote ilustrada a mano y camiseta escolar marcada con PE471',
    },
    {
      src: './daily/vitrina/PE471/detail_01.jpg?v=20261229',
      downloadUrl: './daily/vitrina/PE471/detail_01.jpg?v=20261229',
      labelZh: '2.6mm纤维笔头棉布清晰落墨与水滴不晕染防水微距特写',
      labelEn: '2.6mm Bullet Nib Crisp Cotton Ink & Water-Beading Washproof Macro',
      labelEs: 'Macro punta 2.6mm sobre algodón y prueba de gotas resistentes al agua',
    },
  ],
  PB322: [
    {
      src: './daily/vitrina/PB322/hero_pack.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PB322/hero_pack.jpg?v=20261231',
      labelZh: 'Artix* 330x230mm 130g 有框双环美术画本原版封面首图',
      labelEn: 'Artix* 330x230mm 130gsm Framed Spiral Drawing Block Cover Hero',
      labelEs: 'Block de dibujo Artix* PB322 33x23cm 130g con recuadro y espiral',
    },
    {
      src: './daily/vitrina/PB322/model_ad.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PB322/model_ad.jpg?v=20261231',
      labelZh: '塞维利亚黄金时刻庭院实景与画本建筑速写呼应大片',
      labelEn: 'Seville Golden-Hour Courtyard Architectural Sketch Lifestyle',
      labelEs: 'Boceto arquitectónico de Sevilla sobre el block Artix* PB322',
    },
    {
      src: './daily/vitrina/PB322/scene_01.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PB322/scene_01.jpg?v=20261231',
      labelZh: '有框画纸塞维利亚拱门手绘俯拍与文具搭配',
      labelEn: 'Framed Seville Archway Sketch Overhead Desk Flat-Lay',
      labelEs: 'Vista cenital de lámina con recuadro PB322 y dibujo arquitectónico',
    },
    {
      src: './daily/vitrina/PB322/detail_01.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PB322/detail_01.jpg?v=20261231',
      labelZh: '130g 无酸画纸细腻纸纹与印刷边框线微距特写',
      labelEn: '130gsm Acid-Free Paper Grain & Printed Technical Margin Macro',
      labelEs: 'Macro textura papel 130g libre de ácido y línea de recuadro',
    },
  ],
  PT103: [
    {
      src: './daily/vitrina/PT103/hero_pack.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PT103/hero_pack.jpg?v=20261231',
      labelZh: 'MP* 13cm 圆头安全儿童剪刀吸塑挂卡与四色全貌首图',
      labelEn: 'MP* 13cm Blunt-Tip School Safety Scissors Blister & 4-Color Hero',
      labelEs: 'Blíster tijera escolar punta roma MP* PT103 13cm y 4 colores',
    },
    {
      src: './daily/vitrina/PT103/model_ad.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PT103/model_ad.jpg?v=20261231',
      labelZh: '地中海阳光露台立体灯塔剪纸手作与四色安全剪实景',
      labelEn: 'Mediterranean Paper-Cut Lighthouse Diorama & Safety Scissors Lifestyle',
      labelEs: 'Maqueta de faro recortada con tijeras escolares de seguridad PT103',
    },
    {
      src: './daily/vitrina/PT103/scene_01.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PT103/scene_01.jpg?v=20261231',
      labelZh: '绿红蓝黄四色安全剪与地中海剪纸拼贴俯拍',
      labelEn: '4-Color Safety Scissors & Coastal Paper Collage Flat-Lay',
      labelEs: 'Vista cenital de collage veraniego y los 4 colores de PT103',
    },
    {
      src: './daily/vitrina/PT103/detail_01.jpg?v=20261231',
      downloadUrl: './daily/vitrina/PT103/detail_01.jpg?v=20261231',
      labelZh: '不锈钢圆头安全刀尖与1-5cm刻度尺刃微距特写',
      labelEn: 'Rounded Safety Tip & 1-5cm Etched Ruler Blade Macro',
      labelEs: 'Macro punta redondeada de seguridad y regla grabada 1-5cm',
    },
  ],
};

const EXTRA_VITRINA_ITEMS: DailyVitrinaEntry[] = [
  {
    id: 'pb001',
    rank: 32,
    sku: 'PB001',
    ean: '8435250900015',
    catKey: 'paper',
    packInfoZh: '小包 8 本/包 ｜ 整箱 24 本/箱',
    packInfoEn: 'Inner Pack: 8 pcs ｜ Master Carton: 24 pcs',
    packInfoEs: 'Pack: 8 uds ｜ Caja máster: 24 uds',
    titleZh: 'Cervantes 硬壳金属环 4mm 方格本 Fº 80张 90g (PB001)',
    titleEn: 'Cervantes Hardcover Folio 4x4mm Grid Notebook 80sh 90g (PB001)',
    titleEs: 'Cuaderno Cervantes Tapa Dura Espiral Metálica Fº 4x4 80h 90g',
    taglineZh: '全店销量榜第 #32 名 · 硬壳金属环 · 90g 加厚纸不透墨 · 8 色常备爆款',
    taglineEn: 'Store Rank #32 Bestseller · Rigid Hardcover · 90gsm Thick Paper · 8 Vivid Colors',
    taglineEs: 'Top #32 en ventas · Tapa dura · Papel extra 90g/m² · 8 colores surtidos',
    highlightsZh: [
      '西班牙学校标准 Folio 大开本（215×315mm），4×4mm 清晰蓝格，80 张 90g 加厚纸书写不透墨',
      '加厚覆膜硬壳封面（Tapa Dura）配高强度黑色金属螺旋环，耐摔耐压一整学期不变形',
      '8 色经典纯色陈列极出片，8 本/包、24 本/箱，百元店与传统书店开学季核心走量王牌',
    ],
    highlightsEn: [
      'Spanish school standard Folio size (215x315mm), 80 sheets of 90gsm bleed-resistant 4x4mm grid paper',
      'Rigid laminated hardcover (Tapa Dura) with durable black metal spiral coil',
      '8 vibrant assorted colors · Wholesale pack 8 pcs/pack · 24 pcs/carton',
    ],
    highlightsEs: [
      'Formato Folio escolar (215x315mm), 80 hojas de papel especial 90 gr/m² cuadrícula 4x4mm',
      'Tapa dura plastificada de alta resistencia con espiral metálica negra',
      '8 colores surtidos de gran rotación · 8 uds/pack · 24 uds/caja',
    ],
    heroImage: './daily/vitrina/PB001/hero_pack.jpg?v=20261231',
    images: [
      {
        src: './daily/vitrina/PB001/hero_pack.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB001/hero_pack.jpg?v=20261231',
        labelZh: 'Cervantes PB001 硬壳金属环 8 色全系列阳光桌面首图',
        labelEn: 'Cervantes PB001 Hardcover Folio 8-Color Lineup Studio Hero',
        labelEs: 'Gama de 8 colores cuaderno tapa dura Cervantes PB001 Folio',
      },
      {
        src: './daily/vitrina/PB001/model_ad.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB001/model_ad.jpg?v=20261231',
        labelZh: '西班牙晨光书房学生 4mm 方格本流畅书写实景',
        labelEn: 'Sunlit Spanish Study Desk 4mm Grid Note-Taking Lifestyle',
        labelEs: 'Estudiante tomando apuntes en cuadrícula 4mm Cervantes PB001',
      },
      {
        src: './daily/vitrina/PB001/scene_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB001/scene_01.jpg?v=20261231',
        labelZh: '4×4mm 方格数理笔记与红蓝硬壳本桌面俯拍',
        labelEn: '4x4mm Grid Math Notes & Hardcover Notebooks Flat-Lay',
        labelEs: 'Vista cenital de apuntes en cuadrícula 4x4mm y tapas duras PB001',
      },
      {
        src: './daily/vitrina/PB001/detail_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB001/detail_01.jpg?v=20261231',
        labelZh: '覆膜硬壳、黑色金属环与 90g 清晰方格纸微距特写',
        labelEn: 'Rigid Hardcover, Black Metal Spiral & 90gsm 4mm Grid Paper Macro',
        labelEs: 'Macro tapa dura, espiral metálica y papel 90g/m² sin traspaso',
      },
    ],
    videos: [],
    shareTextZh:
      '西班牙书店开学季常年走量王牌 Cervantes PB001 硬壳金属环 Fº 大方格本，80 张 90g 加厚纸不透墨，8 色摆上货架非常亮眼。',
    shareTextEn:
      'Cervantes PB001 Hardcover Folio 4x4mm grid notebook (80 sheets, 90gsm) — a perennial back-to-school bestseller in 8 vivid colors.',
    shareTextEs:
      'Cuaderno escolar Cervantes PB001 tapa dura Folio 4x4mm (80 hojas 90g/m²) en 8 colores vivos, imprescindible de alta rotación.',
  },
  {
    id: 'pb258',
    rank: 102,
    sku: 'PB258',
    ean: '8435721030296',
    catKey: 'paper',
    packInfoZh: '小包 6 本/包 ｜ 整箱 24 本/箱',
    packInfoEn: 'Inner Pack: 6 pcs ｜ Master Carton: 24 pcs',
    packInfoEs: 'Pack: 6 uds ｜ Caja máster: 24 uds',
    titleZh: 'Cervantes PP柔韧防水封面+同色塑料环 Fº 4mm方格本 80张 90g (PB258)',
    titleEn: 'Cervantes Flexible PP Cover & Color-Matched Plastic Spiral Folio 4mm 80sh 90g (PB258)',
    titleEs: 'Cuaderno Cervantes Tapa PP y Espiral Plástica Fº 4x4 80h 90g',
    taglineZh: '轻便防水柔韧 PP 封面 · 同色系安全塑料螺旋环 · 90g 加厚纸 · 6 色高颜值',
    taglineEn: 'Waterproof Flexible PP Cover · Color-Matched Plastic Coil · 90gsm Paper · 6 Vivid Colors',
    taglineEs: 'Tapa PP flexible e impermeable · Espiral plástica a juego · 90g/m² · 6 colores',
    highlightsZh: [
      '柔韧耐弯折 PP 塑料封面，防泼水一擦即净，放进书包不折角、轻盈无负担',
      '标志性同色系半透明塑料安全螺旋环（红配红、黄配黄、绿配绿），不生锈不勾挂书包',
      '西班牙标准 Folio 大开本（215×310mm），80 张 90g 清晰 4×4mm 方格纸，6 本/包、24 本/箱',
    ],
    highlightsEn: [
      'Flexible, wipe-clean waterproof polypropylene cover resists spills and backpack wear',
      'Signature color-matched plastic coil spiral (never rusts or snags in backpacks)',
      'Folio format (215x310mm) · 80 sheets 90gsm 4x4mm grid · 6 pcs/pack · 24 pcs/carton',
    ],
    highlightsEs: [
      'Tapa de polipropileno flexible, lavable y resistente al agua para el día a día escolar',
      'Espiral de plástico a juego con el color de la tapa, segura y sin enganches',
      'Formato Folio (215x310mm), 80 hojas 90g/m² cuadrícula 4x4mm · 6 uds/pack · 24 uds/caja',
    ],
    heroImage: './daily/vitrina/PB258/hero_pack.jpg?v=20261231',
    images: [
      {
        src: './daily/vitrina/PB258/hero_pack.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB258/hero_pack.jpg?v=20261231',
        labelZh: 'Cervantes PB258 PP防水封面与6色同色塑料环全貌首图',
        labelEn: 'Cervantes PB258 6-Color Flexible PP & Matched Plastic Coil Hero',
        labelEs: 'Gama de 6 colores Cervantes PB258 tapa PP y espiral plástica a juego',
      },
      {
        src: './daily/vitrina/PB258/model_ad.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB258/model_ad.jpg?v=20261231',
        labelZh: '西班牙校园庭院轻便 PP 笔记本收纳进双肩包实景',
        labelEn: 'Spanish University Campus Lightweight PP Notebook Backpack Lifestyle',
        labelEs: 'Guardando cuadernos ligeros Cervantes PB258 en la mochila escolar',
      },
      {
        src: './daily/vitrina/PB258/scene_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB258/scene_01.jpg?v=20261231',
        labelZh: '蓝黄配色 PP 本与思维导图方格笔记桌面俯拍',
        labelEn: 'Cobalt & Yellow PP Notebooks with Mind-Map Grid Notes Flat-Lay',
        labelEs: 'Vista cenital de cuadernos PB258 azul y amarillo con apuntes',
      },
      {
        src: './daily/vitrina/PB258/detail_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB258/detail_01.jpg?v=20261231',
        labelZh: '橙黄绿同色塑料安全环与防水 PP 封面水珠微距特写',
        labelEn: 'Color-Matched Plastic Coils & Waterproof PP Cover Droplets Macro',
        labelEs: 'Macro espirales plásticas a juego y cubierta PP impermeable',
      },
    ],
    videos: [],
    shareTextZh:
      'Cervantes PB258 轻便防水 PP 封面方格本，配同色系塑料安全环不生锈不勾包，80 张 90g 纸质厚实，学生非常喜欢。',
    shareTextEn:
      'Cervantes PB258 flexible waterproof PP Folio notebook with color-matched plastic coil and 80 sheets of 90gsm 4mm grid paper.',
    shareTextEs:
      'Cuaderno Cervantes PB258 con tapa PP flexible impermeable y espiral plástica a juego (80 hojas 90g/m² 4x4mm), ligero y muy resistente.',
  },
  {
    id: 'pb135',
    rank: 103,
    sku: 'PB135',
    ean: '8435464181712',
    catKey: 'paper',
    packInfoZh: '小包 5 本/包 ｜ 整箱 15 本/箱',
    packInfoEn: 'Inner Pack: 5 pcs ｜ Master Carton: 15 pcs',
    packInfoEs: 'Pack: 5 uds ｜ Caja máster: 15 uds',
    titleZh: 'Cervantes A4 5色分栏硬壳活页撕线本 120张 90g 5mm方格 (PB135)',
    titleEn: 'Cervantes A4 5-Subject Hardcover Microperforated 4-Hole Notebook 120sh 90g (PB135)',
    titleEs: 'Cuaderno Cervantes A4 Tapa Dura 5 Bandas de Color 120h 90g 5x5 Microperforado',
    taglineZh: '中高校热卖爆款 · 1 本管 5 门学科 · 易撕微孔线 + 4 孔活页归档 · 马卡龙硬壳',
    taglineEn: 'Student Bestseller · 5 Color-Coded Subjects · Microperforated + 4 Binder Holes · 120sh 90g',
    taglineEs: 'Superventas estudiante · 5 asignaturas por color · Microperforado 4 taladros · 120h 90g',
    highlightsZh: [
      '内页自带 5 色边栏分区（深蓝/天蓝/红/绿/紫），一本轻松管理 5 门学科笔记',
      '每页带精细微孔易撕线（Microperforado）+ 标准 4 孔活页打孔，撕下直接归档进活页夹',
      '120 张 90g 加厚 5×5mm 方格纸 + 4 款莫兰迪马卡龙硬壳封面，5 本/包、15 本/箱高复购',
    ],
    highlightsEn: [
      '5 vivid color-coded margin bands organize 5 subjects cleanly in one A4 notebook',
      'Microperforated tear-out sheets with 4 standard binder holes for effortless filing',
      '120 sheets of 90gsm 5x5mm grid paper in 4 pastel hardcovers · 5 pcs/pack · 15 pcs/carton',
    ],
    highlightsEs: [
      '5 bandas de color en el margen para organizar hasta 5 asignaturas en un solo cuaderno A4',
      'Hojas microperforadas con 4 taladros listas para arrancar limpiamente y archivar',
      '120 hojas 90g/m² cuadrícula 5x5mm y tapa dura en 4 tonos pastel · 5 uds/pack · 15 uds/caja',
    ],
    heroImage: './daily/vitrina/PB135/hero_pack.jpg?v=20261231',
    images: [
      {
        src: './daily/vitrina/PB135/hero_pack.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB135/hero_pack.jpg?v=20261231',
        labelZh: 'Cervantes PB135 马卡龙四色硬壳与5色分栏腰封首图',
        labelEn: 'Cervantes PB135 4-Pastel Hardcover & 5-Subject Band Studio Hero',
        labelEs: 'Cuaderno Cervantes PB135 New Solution Student 5 colores y 4 tapas pastel',
      },
      {
        src: './daily/vitrina/PB135/model_ad.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB135/model_ad.jpg?v=20261231',
        labelZh: '学生沿微孔线整齐撕页并归档至4孔活页夹实景',
        labelEn: 'Student Cleanly Tearing Microperforated 4-Hole Sheet into Ring Binder',
        labelEs: 'Arrancando hoja microperforada PB135 para archivar en carpeta de 4 anillas',
      },
      {
        src: './daily/vitrina/PB135/scene_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB135/scene_01.jpg?v=20261231',
        labelZh: '大学书桌5色分栏5mm方格笔记与马卡龙封面俯拍',
        labelEn: 'University Desk 5-Subject 5mm Grid Notes & Pastel Covers Flat-Lay',
        labelEs: 'Vista cenital de estudio con cuadernos PB135 pastel y apuntes 5x5mm',
      },
      {
        src: './daily/vitrina/PB135/detail_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PB135/detail_01.jpg?v=20261231',
        labelZh: '5色页边索引条、微孔撕线与4孔活页打孔微距特写',
        labelEn: '5-Color Page Edge Bands, Microperforation & 4 Binder Holes Macro',
        labelEs: 'Macro 5 bandas de color, línea microperforada y 4 taladros de archivo',
      },
    ],
    videos: [],
    shareTextZh:
      '中高校超热卖的 Cervantes PB135 A4 5色分栏硬壳本，120 张 90g 纸带易撕线和 4 孔活页打孔，1 本顶 5 本用，马卡龙配色摆出来特别好卖。',
    shareTextEn:
      'Cervantes PB135 A4 5-subject hardcover notebook (120 sheets, 90gsm) with color-coded margins, microperforated tear-out, and 4 binder holes.',
    shareTextEs:
      'Cuaderno A4 Cervantes PB135 tapa dura 120h 90g con 5 bandas de color, hojas microperforadas y 4 taladros: el favorito de instituto y universidad.',
  },
  {
    id: 'pf050',
    rank: 104,
    sku: 'PF050',
    ean: '8435721052151',
    catKey: 'office',
    packInfoZh: '小包 12 袋/包（每袋 4+1 共 5 张） ｜ 整箱 60 袋/箱',
    packInfoEn: 'Inner Pack: 12 packs (5 covers/pack) ｜ Master Carton: 60 packs',
    packInfoEs: 'Pack: 12 bolsas (4+1 = 5 forros) ｜ Caja máster: 60 bolsas',
    titleZh: 'MP* 29×53cm 150微米加厚自粘可调包书皮 4+1超值装 (PF050)',
    titleEn: 'MP* 29x53cm 150-Micron Self-Adhesive Adjustable Book Covers 4+1 FREE (PF050)',
    titleEs: 'Forro Ajustable Autoadhesivo para Libros MP* 29x53cm 150 Micras Pack 4+1 Gratis',
    taglineZh: '开学季家长必买刚需 · 150微米超厚高透 · 免剪刀自粘条3步包书 · 4+1免费送',
    taglineEn: 'Back-to-School Essential · 150-Micron Heavy-Duty · No-Scissors Self-Adhesive · 4+1 FREE',
    taglineEs: 'Imprescindible Vuelta al Cole · 150 micras ultrarresistente · Autoadhesivo en 3 pasos · 4+1',
    highlightsZh: [
      '150 微米加厚高透环保膜，压边加固耐撕裂，书本用满整个学年依旧崭新如初',
      '自带可调宽度自粘封口条，免剪刀免胶带 3 步快速包好任意厚度课本（29×53cm 黄金尺寸）',
      '包装自带 0–33cm 侧边量尺与 4+1 FREE 醒目促销标，12 袋/包、60 袋/箱，9 月开学季爆量单品',
    ],
    highlightsEn: [
      'Heavy-duty 150-micron crystal-clear sleeves with reinforced welded edges for full-year protection',
      'Built-in adjustable self-adhesive strip wraps any textbook thickness in 3 quick steps without scissors or tape',
      'High-impact 4+1 FREE value pack with built-in edge ruler · 12 packs/inner · 60 packs/carton',
    ],
    highlightsEs: [
      'Plástico transparente extra grueso de 150 micras con bordes reforzados para proteger todo el curso',
      'Sistema ajustable autoadhesivo en 3 pasos rápidos sin tijeras ni celo (29x53cm)',
      'Pack ahorro 4+1 GRATIS con regla lateral incorporada · 12 bolsas/pack · 60 bolsas/caja',
    ],
    heroImage: './daily/vitrina/PF050/hero_pack.jpg?v=20261231',
    images: [
      {
        src: './daily/vitrina/PF050/hero_pack.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PF050/hero_pack.jpg?v=20261231',
        labelZh: 'MP* PF050 4+1超值装包书皮原装袋与已包课本首图',
        labelEn: 'MP* PF050 4+1 FREE Adjustable Book Covers Pack & Wrapped Textbook Hero',
        labelEs: 'Pack 4+1 Gratis forros ajustables MP* PF050 150 micras con libro forrado',
      },
      {
        src: './daily/vitrina/PF050/model_ad.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PF050/model_ad.jpg?v=20261231',
        labelZh: '西班牙家长免剪刀免胶带轻松3步包课本实景',
        labelEn: 'Spanish Parent Effortlessly Wrapping School Textbook in Seconds',
        labelEs: 'Forrando libros escolares en segundos sin tijeras ni celo con PF050',
      },
      {
        src: './daily/vitrina/PF050/scene_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PF050/scene_01.jpg?v=20261231',
        labelZh: '开学季5本高透包好课本、姓名贴与展开书套俯拍',
        labelEn: '5 Wrapped Textbooks, Name Labels & Clear Sleeve Overhead Flat-Lay',
        labelEs: 'Vista cenital de 5 libros escolares forrados, etiquetas y pack PF050',
      },
      {
        src: './daily/vitrina/PF050/detail_01.jpg?v=20261231',
        downloadUrl: './daily/vitrina/PF050/detail_01.jpg?v=20261231',
        labelZh: '撕开自粘离型纸与150微米加固压边微距特写',
        labelEn: 'Peeling Self-Adhesive Flap & 150-Micron Reinforced Edge Macro',
        labelEs: 'Macro banda autoadhesiva y borde reforzado de 150 micras PF050',
      },
    ],
    videos: [],
    shareTextZh:
      '开学季家长抢疯的 MP* PF050 29×53cm 自粘包书皮，150 微米超厚高透、不用剪刀胶带 3 秒套好，还是 4+1 超值 5 张装，门店必备引流款。',
    shareTextEn:
      'MP* PF050 29x53cm 150-micron self-adhesive adjustable book covers (4+1 FREE) — wraps any textbook in seconds with zero scissors or tape.',
    shareTextEs:
      'Forros ajustables autoadhesivos MP* PF050 (29x53cm, 150 micras, pack 4+1 gratis): forra los libros del cole en segundos sin tijeras ni celo.',
  },
];

const kyrmaxOverrides = kyrmaxSync.overrides as Record<string, DailyVitrinaImage[]>;
const kyrmaxVideoLinks = kyrmaxSync.videoLinks as Record<string, { zh: string; es: string }>;

const generatedItems: DailyVitrinaEntry[] = (top100Raw.items || []).map((raw: any) => {
  const local4Grid = LOCAL_4GRID_OVERRIDES[raw.sku] || kyrmaxOverrides[raw.sku];
  const kyrmaxVideoUrl = kyrmaxVideoLinks[raw.sku];
  if (FLAGSHIP_ITEMS[raw.sku]) {
    return {
      ...FLAGSHIP_ITEMS[raw.sku],
      rank: raw.rank,
      ...(local4Grid ? { heroImage: local4Grid[0].src, images: local4Grid } : {}),
      ...(kyrmaxVideoUrl ? { kyrmaxVideoUrl } : {}),
    };
  }
  const catKey = detectCategory(raw.category || '', raw.subcat || '', raw.namees || '');
  const imgUrl = gdImg(raw.imgId);
  const imgDl = gdDl(raw.imgId);
  const vidEmbed = gdVid(raw.vidId);
  const vidDl = gdDl(raw.vidId);

  return {
    id: raw.sku.toLowerCase(),
    rank: raw.rank,
    sku: raw.sku,
    ean: raw.ean || '',
    catKey,
    packInfoZh: `小包 ${raw.packet} 件/包 ｜ 整箱 ${raw.box} 件/箱`,
    packInfoEn: `Inner Pack: ${raw.packet} pcs ｜ Master Carton: ${raw.box} pcs`,
    packInfoEs: `Pack: ${raw.packet} uds ｜ Caja máster: ${raw.box} uds`,
    titleZh: `${raw.namecn} (${raw.sku})`,
    titleEn: `${raw.namees} (${raw.sku})`,
    titleEs: raw.namees,
    taglineZh: `TOP200 畅销榜第 #${raw.rank} 名 · MP* 自有高周转单品`,
    taglineEn: `Top #${raw.rank} Bestseller · High-turnover MP* Stationery SKU`,
    taglineEs: `Top #${raw.rank} en ventas · Referencia estrella MP* de alta rotación`,
    highlightsZh: [
      `西班牙终端门店高频复购 TOP200 第 #${raw.rank} 名`,
      `标准包装规格：${raw.packet} 件/包，${raw.box} 件/箱，适合百元店与文具店陈列`,
      `高清四宫格商业视觉与宣传素材已就绪，支持一键转发推广`,
    ],
    highlightsEn: [
      `Ranked #${raw.rank} in Spain retail bestseller list`,
      `Wholesale packing: ${raw.packet} pcs/pack, ${raw.box} pcs/carton`,
      `Studio 4-grid visuals & bilingual promo media ready for instant sharing`,
    ],
    highlightsEs: [
      `Top #${raw.rank} de ventas en tiendas y papelerías de España`,
      `Formato mayorista: ${raw.packet} uds/pack · ${raw.box} uds/caja`,
      `Galería de 4 fotos comerciales y material promocional listos para compartir`,
    ],
    heroImage: local4Grid ? local4Grid[0].src : imgUrl,
    images: local4Grid || [
      {
        src: imgUrl,
        downloadUrl: imgDl,
        labelZh: `${raw.sku} 商业视觉展示图`,
        labelEn: `${raw.sku} Studio Promo Visual`,
        labelEs: `Imagen promocional ${raw.sku}`,
      },
    ],
    videos: [
      {
        embedUrl: vidEmbed,
        downloadUrl: vidDl,
        titleZh: `${raw.sku} 产品动态展示视频`,
        titleEn: `${raw.sku} Product Promo Video`,
        titleEs: `Vídeo promocional ${raw.sku}`,
        tagZh: '云端宣传视频',
        tagEn: 'Promo Video',
        tagEs: 'Vídeo Promo',
      },
    ],
    ...(kyrmaxVideoUrl ? { kyrmaxVideoUrl } : {}),
    shareTextZh:
      `${raw.namecn}，型号 ${raw.sku}，西班牙门店常备高周转单品，品质稳定好走量，欢迎需要补货的老板随时咨询。`,
    shareTextEn:
      `${raw.namees} (${raw.sku}) — a reliable everyday bestseller in Spanish stationery and retail stores.`,
    shareTextEs:
      `${raw.namees} (${raw.sku}), una referencia imprescindible de alta rotación para papelería y bazar.`,
  };
});

const existingExtraSkus = new Set(EXTRA_VITRINA_ITEMS.map((x) => x.sku));
const kyrmaxSyncedExtraItems: DailyVitrinaEntry[] = (kyrmaxSync.extraItems || [])
  .filter((raw: any) => !existingExtraSkus.has(raw.sku))
  .map((raw: any) => {
    const catKey = detectCategory(raw.category || '', raw.subcat || '', raw.namees || '');
    const kyrmaxVideoUrl = kyrmaxVideoLinks[raw.sku];
    return {
      id: raw.id || raw.sku.toLowerCase(),
      rank: raw.rank || 120,
      sku: raw.sku,
      ean: raw.ean || '',
      catKey,
      packInfoZh: `小包 ${raw.packet} 件/包 ｜ 整箱 ${raw.box} 件/箱`,
      packInfoEn: `Inner Pack: ${raw.packet} pcs ｜ Master Carton: ${raw.box} pcs`,
      packInfoEs: `Pack: ${raw.packet} uds ｜ Caja máster: ${raw.box} uds`,
      titleZh: raw.titleTheme || `${raw.namecn} (${raw.sku})`,
      titleEn: `${raw.namees} (${raw.sku})`,
      titleEs: raw.namees,
      taglineZh: `KYRMAX 精选主推 · 四宫格地中海商业大片 + 双语宣传短片`,
      taglineEn: `KYRMAX Featured Pick · 4-Grid Editorial Suite & Bilingual Promo Film`,
      taglineEs: `Selección KYRMAX · Galería comercial 4 fotos + vídeo promocional bilingüe`,
      highlightsZh: [
        `KYRMAX 品牌素材库同步精选款（${raw.sku}），已配齐 4 张商业四宫格大片`,
        `标准包装规格：${raw.packet} 件/包，${raw.box} 件/箱，适合百元店、书店与开学季陈列`,
        `配套中西双语宣传短片已上线 kyrmax.de/media，支持一键下载与转发`,
      ],
      highlightsEn: [
        `Synced from KYRMAX Media Hub (${raw.sku}) with full 4-grid commercial photography`,
        `Wholesale packing: ${raw.packet} pcs/pack, ${raw.box} pcs/carton`,
        `Bilingual promo film ready on kyrmax.de/media for instant sharing`,
      ],
      highlightsEs: [
        `Sincronizado desde KYRMAX Media (${raw.sku}) con galería comercial de 4 fotos`,
        `Formato mayorista: ${raw.packet} uds/pack · ${raw.box} uds/caja`,
        `Vídeo promocional bilingüe listo en kyrmax.de/media para compartir con clientes`,
      ],
      heroImage: raw.images[0].src,
      images: raw.images,
      videos: [],
      ...(kyrmaxVideoUrl ? { kyrmaxVideoUrl } : {}),
      shareTextZh:
        `${raw.titleTheme || raw.namecn}（型号 ${raw.sku}），高清四宫格与双语宣传短片已备齐，欢迎需要订货或看样的老板随时联系。`,
      shareTextEn:
        `${raw.namees} (${raw.sku}) — complete with 4-grid editorial visuals and bilingual promo film.`,
      shareTextEs:
        `${raw.namees} (${raw.sku}), disponible con galería de 4 fotos comerciales y vídeo promocional bilingüe.`,
    };
  });

export const DAILY_VITRINA_ITEMS: DailyVitrinaEntry[] = [
  FLAGSHIP_ITEMS.PP948,
  ...EXTRA_VITRINA_ITEMS,
  ...generatedItems,
  ...kyrmaxSyncedExtraItems,
];
