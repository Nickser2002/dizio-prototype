// Метаданные карточки мебели без обивки (столы и стулья без обивки).
// Все значения строго из таблицы Максима dizio_v4.xlsx, лист «Модели»:
// материалы и цвета только из колонок «Материал» и «Обивка / Цвет» строки модели,
// цены из колонок «Цена 1 шт.» и «Цена от 10 шт.», габариты из колонок размеров.
// Флаги 3D / чертёж / паспорт в dizioData.js сверены с колонками MVP 1 таблицы и совпадают.

// Цвета для кружков свотчей (визуальная подсказка к названию из таблицы)
const C = {
  oak: '#C8A27A',
  lightOak: '#D9BE97',
  bardolino: '#B99A78',
  lightWood: '#D8C39F',
  walnut: '#7A5236',
  wenge: '#43332B',
  white: '#F2F0EB',
  black: '#232226',
  blackMatte: '#29282D',
  grey: '#9B9DA1',
  gold: '#C6A15B',
  champagne: '#DCC9A3',
  glass: '#E4EEF1',
  red: '#B5372E',
  blue: '#2F4F8F',
  yellow: '#E2B93B',
  natural: '#D2B48C',
  naturalWood: '#D2B48C',
  silver: '#C3C6CA',
  blackGloss: '#1C1B1F',
  clear: '#EAF1F4',
};

const BLACK_MATTE_9005 = { name: 'Чёрный матовый (RAL 9005)', hex: C.blackMatte };

export const NON_UPHOLSTERED_META = {
  // ---------------- Столы ----------------
  'stol-simba': {
    kind: 'table', price1: 15890, price10: 12890,
    topMaterial: 'HPL + МДФ',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }],
    frameMaterial: 'Металл (порошковая краска)',
    frameColors: [BLACK_MATTE_9005, { name: 'Белый', hex: C.white }, { name: 'Серый', hex: C.grey }],
    shape: 'rect', base: 'legs4',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'stol-rokki': {
    kind: 'table', price1: 23190, price10: 20190,
    topMaterial: 'ЛДСП / HPL',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Белый', hex: C.white }],
    frameMaterial: 'Металл (П-образная опора)',
    frameColors: [BLACK_MATTE_9005, { name: 'Белый', hex: C.white }, { name: 'Серый', hex: C.grey }],
    shape: 'rect', base: 'uloop',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'stol-fud-kort': {
    kind: 'table', price1: 11890, price10: 8890,
    topMaterial: 'HPL + МДФ',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }],
    frameMaterial: 'Металл (рифленая колонна)',
    frameColors: [{ name: 'Чёрный матовый', hex: C.blackMatte }],
    shape: 'round', base: 'column-ribbed',
    dims: { dia: 800, h: 740 },
  },
  'stol-klassik-kr': {
    kind: 'table', price1: 11690, price10: 8690,
    topMaterial: 'HPL + МДФ',
    topOptions: [{ name: 'Светлое дерево', hex: C.lightWood }, { name: 'Чёрный', hex: C.black }],
    frameMaterial: 'Металл (центральная стойка)',
    frameColors: [{ name: 'Чёрный (RAL 9005)', hex: C.blackMatte }],
    shape: 'round', base: 'pedestal-round',
    dims: { dia: 800, h: 740 },
  },
  'stol-loft-tu': {
    kind: 'table', price1: 11990, price10: 8990,
    topMaterial: 'ЛДСП / HPL',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }],
    frameMaterial: 'Металл (П-образная опора)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'rect', base: 'uloop',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'stol-klassik-kv': {
    kind: 'table', price1: 12590, price10: 9590,
    topMaterial: 'HPL + МДФ',
    topOptions: [{ name: 'Светлое дерево', hex: C.lightWood }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Чёрный', hex: C.black }],
    frameMaterial: 'Металл (центральная стойка на квадратном основании)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'square', base: 'pedestal-square',
    dims: { w: 800, d: 800, h: 740 },
  },
  'stol-ma-07': {
    kind: 'table', price1: 15990, price10: 12990,
    topMaterial: 'ЛДСП / HPL',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Чёрный', hex: C.black }],
    frameMaterial: 'Металл (колонна с декоративной решеткой)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'rect', base: 'lattice',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'stol-poster': {
    kind: 'table', price1: 15890, price10: 12890,
    topMaterial: 'ЛДСП / HPL (овальная)',
    topOptions: [{ name: 'Светлый дуб', hex: C.lightOak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Белый', hex: C.white }],
    frameMaterial: 'Металл (рифленая колонна)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'oval', base: 'column-ribbed',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'stol-vostrikova': {
    kind: 'table', price1: 19290, price10: 16290,
    topMaterial: 'ЛДСП / HPL (скругленная форма)',
    topOptions: [{ name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Белый', hex: C.white }],
    frameMaterial: 'Металл (Х-образная опора)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'rounded-rect', base: 'x',
    dims: { w: 1200, d: 800, h: 740 },
  },
  allen: {
    kind: 'table', price1: 17990, price10: 14990,
    topMaterial: 'ЛДСП / HPL (овальная)',
    topOptions: [{ name: 'Светлый дуб', hex: C.lightOak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Белый', hex: C.white }],
    frameMaterial: 'Металл (рифленая колонна на овальном основании)',
    frameColors: [BLACK_MATTE_9005],
    shape: 'oval', base: 'column-ribbed-oval',
    dims: { w: 1200, d: 800, h: 740 },
  },
  sona: {
    kind: 'table', price1: 20790, price10: 17790,
    topMaterial: 'ЛДСП / HPL (со скругленными углами)',
    topOptions: [{ name: 'Чёрный', hex: C.black }, { name: 'Дуб', hex: C.oak }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }],
    frameMaterial: 'Металл (две колонны с изогнутыми опорами)',
    frameColors: [BLACK_MATTE_9005, { name: 'Белый', hex: C.white }, { name: 'Серый', hex: C.grey }],
    shape: 'rounded-rect', base: 'two-curved',
    dims: { w: 1200, d: 800, h: 740 },
  },
  'classic-ov': {
    kind: 'table', price1: 14190, price10: 11190,
    topMaterial: 'ЛДСП / HPL',
    topOptions: [{ name: 'Дуб бардолино', hex: C.bardolino }, { name: 'Орех', hex: C.walnut }, { name: 'Венге', hex: C.wenge }, { name: 'Чёрный', hex: C.black }, { name: 'Белый', hex: C.white }],
    frameMaterial: 'Металл (две стойки на общем овальном основании)',
    frameColors: [BLACK_MATTE_9005, { name: 'Белый', hex: C.white }],
    shape: 'rounded-rect', base: 'two-oval',
    dims: { w: 1200, d: 800, h: 740 },
  },
  // Столешница из стекла, декоры столешницы в таблице не указаны
  medison: {
    kind: 'table', price1: 19590, price10: 16700,
    topMaterial: 'Стекло',
    topOptions: [{ name: 'Стекло', hex: C.glass, glass: true }],
    frameMaterial: 'Металл',
    frameColors: [{ name: 'Золото', hex: C.gold }, { name: 'Шампань', hex: C.champagne }, { name: 'Чёрный', hex: C.black }],
    shape: 'coffee-round', base: 'ring',
    dims: { dia: 750, h: 450 },
  },
  // В таблице указано только «Цвет: Белый / Чёрный» без уточнения, столешница это или каркас
  'stol-krak': {
    kind: 'table', price1: 13290, price10: 11300,
    topMaterial: 'ЛДСП',
    topOptions: [],
    frameMaterial: 'Металл',
    frameColors: [],
    colorOptions: [{ name: 'Белый', hex: C.white }, { name: 'Чёрный', hex: C.black }],
    shape: 'square', base: 'cross',
    dims: { w: 1000, d: 1000, h: 750 },
  },

  // ---------------- Стулья без обивки ----------------
  'stul-taker': {
    kind: 'chair', price1: 6890, price10: 5790,
    bodyMaterial: 'Массив дерева',
    bodyColors: [
      { name: 'Красный', hex: C.red }, { name: 'Белый', hex: C.white }, { name: 'Синий', hex: C.blue },
      { name: 'Жёлтый', hex: C.yellow }, { name: 'Чёрный', hex: C.black }, { name: 'Натуральный', hex: C.natural },
    ],
    chairStyle: 'wood', arms: false, bar: false,
    dims: { w: 450, d: 530, h: 860, seat: 440 },
  },
  'stul-napoleon': {
    kind: 'chair', price1: 11190, price10: 10090,
    bodyMaterial: 'Массив дерева',
    bodyColors: [
      { name: 'Белый', hex: C.white }, { name: 'Натуральное дерево', hex: C.naturalWood }, { name: 'Чёрный', hex: C.black },
      { name: 'Золотой', hex: C.gold }, { name: 'Серебро', hex: C.silver },
    ],
    chairStyle: 'chiavari', arms: false, bar: false,
    dims: { w: 400, d: 460, h: 900, seat: 400 },
  },
  'stul-kyavari': {
    kind: 'chair', price1: 5490, price10: 4390,
    bodyMaterial: 'Поликарбонат (ударопрочный пластик)',
    bodyColors: [{ name: 'Прозрачный', hex: C.clear, glass: true }],
    chairStyle: 'chiavari', arms: false, bar: false,
    dims: { w: 460, d: 440, h: 910, seat: 420 },
  },
  'stul-toliks-s-loktyami': {
    kind: 'chair', price1: 3390, price10: 2890,
    bodyMaterial: 'Металл',
    bodyColors: [{ name: 'Чёрный глянец', hex: C.blackGloss }, { name: 'Серебро', hex: C.silver }],
    chairStyle: 'tolix', arms: true, bar: false,
    dims: { w: 460, d: 520, h: 730, seat: 440 },
  },
  'stul-toliks-barnyy': {
    kind: 'chair', price1: 7190, price10: 6090,
    bodyMaterial: 'Металл (сталь) с глянцевым порошковым покрытием',
    bodyColors: [{ name: 'Чёрный глянец', hex: C.blackGloss }, { name: 'Белый глянец', hex: C.white }, { name: 'Красный глянец', hex: C.red }],
    chairStyle: 'tolix', arms: true, bar: true,
    dims: { w: 430, d: 430, h: 970, seat: 755 },
  },
};

// Текстуры материалов: public/images/materials (480×480). Базовые макро-текстуры, древесные и цветные
// варианты перекрашены в Lab с сохранением фактуры.
const MAT = './images/materials/';
const TOP_DECOR_TEXTURES = {
  'Светлый дуб': 'ldsp-svetlyy-dub',
  'Дуб': 'ldsp-dub',
  'Дуб бардолино': 'ldsp-dub-bardolino',
  'Светлое дерево': 'ldsp-svetloe-derevo',
  'Орех': 'ldsp-oreh',
  'Венге': 'ldsp-venge',
  'Белый': 'plain-belyy',
  'Чёрный': 'plain-chernyy',
  'Стекло': 'glass',
};
const WOOD_BODY_TEXTURES = {
  'Натуральный': 'wood-naturalnyy',
  'Натуральное дерево': 'wood-naturalnoe-derevo',
  'Белый': 'wood-belyy',
  'Чёрный': 'wood-chernyy',
  'Красный': 'wood-krasnyy',
  'Синий': 'wood-siniy',
  'Жёлтый': 'wood-zheltyy',
  'Золотой': 'wood-zolotoy',
  'Серебро': 'wood-serebro',
};
const METAL_BODY_TEXTURES = {
  'Чёрный глянец': 'metal-chernyy-glyanec',
  'Белый глянец': 'metal-belyy-glyanec',
  'Красный глянец': 'metal-krasnyy-glyanec',
  'Серебро': 'metal-serebro',
};

// Материалы столешницы для крупных карточек. Если в таблице указано «ЛДСП / HPL», это два материала
// на выбор с одной ценой из таблицы. Иначе один материал.
export function getTopMaterials(meta) {
  if (!meta || meta.kind !== 'table') return [];
  const m = String(meta.topMaterial || '');
  if (/^ЛДСП\s*\/\s*HPL/.test(m)) return ['ЛДСП', 'HPL'];
  return [m.replace(/\s*\(.*\)\s*$/, '')];
}

export function getTopDecorTexture(meta, decorName) {
  if (meta && meta.topMaterial === 'Стекло') return MAT + 'glass.jpg';
  if (meta && meta.colorOptions && meta.colorOptions.length) {
    // Стол Крак: в таблице указан только цвет без уточнения части изделия
    return MAT + (decorName === 'Чёрный' ? 'plain-chernyy' : 'plain-belyy') + '.jpg';
  }
  const f = TOP_DECOR_TEXTURES[decorName];
  return f ? MAT + f + '.jpg' : MAT + 'ldsp-dub.jpg';
}

export function getBodyTexture(meta, colorName) {
  if (!meta || meta.kind !== 'chair') return null;
  const m = String(meta.bodyMaterial || '');
  if (/поликарбонат/i.test(m)) return MAT + 'polycarbonate.jpg';
  const map = /металл/i.test(m) ? METAL_BODY_TEXTURES : WOOD_BODY_TEXTURES;
  const f = map[colorName] || Object.values(map)[0];
  return MAT + f + '.jpg';
}

export function getNonUpholsteredMeta(product) {
  if (!product) return null;
  return NON_UPHOLSTERED_META[product.id] || null;
}

export const NON_UPHOLSTERED_WHOLESALE_FROM = 10;

// Действует ли оптовая цена для этого тиража мебели без обивки
export function isNonUpholsteredWholesale(product, qty) {
  const m = getNonUpholsteredMeta(product);
  if (!m) return false;
  return Number(qty) >= NON_UPHOLSTERED_WHOLESALE_FROM && m.price10 < m.price1;
}

// Цена за штуку для мебели без обивки: от 10 шт. действует оптовая цена из таблицы
export function getNonUpholsteredUnitPrice(product, qty) {
  const m = getNonUpholsteredMeta(product);
  if (!m) return null;
  return Number(qty) >= NON_UPHOLSTERED_WHOLESALE_FROM ? m.price10 : m.price1;
}
