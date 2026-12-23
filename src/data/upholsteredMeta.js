import { FABRICS_CATALOG } from './fabricsData.js';

// Метаданные карточки мягкой мебели (сверено с таблицей v4.xlsx, лист «Модели»).
// Мягкая мебель = вся обитая мебель: диваны, кресла, полукресла и стулья с обивкой.
// Столы и стулья с пометкой «Без обивки» (Такер, Наполеон, Кьявари, Толикс с локтями,
// Толикс барный) сюда не входят и открываются в прежней карточке ProductPage.

// Стулья и кресла без обивки либо с обивкой только сиденья, которые в данных помечены иначе
const NO_UPHOLSTERY_IDS = new Set([
  'stul-taker',
  'stul-napoleon',
  'stul-kyavari',
  'stul-toliks-s-loktyami',
  'stul-toliks-barnyy',
]);

export function isUpholsteredFurniture(product) {
  if (!product) return false;
  if (product.specType === 'table' || product.category === 'Столы') return false;
  if (NO_UPHOLSTERY_IDS.has(product.id)) return false;
  return true;
}

// Высота сиденья, мм, только там, где она указана в таблице (иначе не показываем,
// потому что в данных у части моделей стоит условное значение 450 мм)
export const SEAT_HEIGHTS = {
  portofino: null,
  teo: 460,
  golum: null,
  pong: null,
  bali: 460,
  orbis: null,
  dolce: 450,
  monti: 460,
  oskol: null,
  lilia: 480,
  'stul-tyulpan': 470,
  'divan-neo': null,
  'polukreslo-fendi': 460,
  rockwell: 480,
  felini: null,
  'kreslo-toko': null,
  'stul-safir': 480,
  'divan-crug': null,
  'polukreslo-ostin': 520,
  'stul-toni': 480,
  'divan-lineynyy': null,
  'kreslo-dash': null,
  'stul-konsberg': 470,
  'divan-steyt-gross': null,
  'kreslo-lord': null,
  'stul-krossbek': 460,
  'divan-pong': null,
  'kreslo-dzhenks': null,
  'stul-flay': 470,
  'divan-golf': null,
  'kreslo-kapuchino': null,
  'divan-zhemchuzhina': null,
  'kreslo-prit': null,
  'stul-topas': 430,
  'divan-biznes-nyu': null,
  'kreslo-kvadr': null,
  'divan-biznes': null,
  hank: null,
  'stul-dark': 470,
  savit: null,
  'kreslo-kub': null,
  'divan-duplet': null,
  'kreslo-konnor': null,
  rikko: 480,
  'divan-garda-s-ekranom': 790,
  'stul-roza': 480,
  'divan-prit': null,
  'divan-oregon': null,
  'divan-khenk': null,
  'stul-vente': 450,
  'divan-strayp': null,
  'stul-gabana': 490,
  'divan-sofiya': null,
  'divan-froza': null,
  'divan-kudri': null,
  'divan-mello': null,
  'divan-prosto': null,
  'divan-d26': null,
};

export function getSeatHeightMm(product) {
  if (!product) return null;
  const v = SEAT_HEIGHTS[product.id];
  return typeof v === 'number' ? v : null;
}

// Силуэт контурного чертежа: sofa | armchair | chair
const ARMCHAIR_IDS = new Set([
  'portofino',
  'pong',
  'kreslo-toko',
  'kreslo-dash',
  'kreslo-lord',
  'kreslo-dzhenks',
  'kreslo-kapuchino',
  'kreslo-prit',
  'kreslo-kvadr',
  'hank',
  'kreslo-kub',
  'kreslo-konnor',
]);

export function getBlueprintKind(product) {
  if (!product) return 'chair';
  if (product.category === 'Диваны') return 'sofa';
  if (ARMCHAIR_IDS.has(product.id)) return 'armchair';
  return 'chair';
}

// Тип модели для характеристик
export function getModelTypeLabel(product) {
  if (!product) return '';
  const n = product.name || '';
  if (/^полукресло/i.test(n)) return 'Полукресло';
  if (/^кресло/i.test(n)) return 'Кресло';
  if (/^диван/i.test(n)) return 'Диван';
  if (/^стул/i.test(n)) return 'Стул';
  return product.category || '';
}

// «530 × 590 × 840 мм» → { w: '530', d: '590', h: '840' }
export function parseDims(dims) {
  const nums = String(dims || '').match(/\d+(?:[.,]\d+)?/g) || [];
  return { w: nums[0] || '', d: nums[1] || '', h: nums[2] || '' };
}

// Подпись «ткань, оттенок» для строки корзины.
// Если в swatchName уже записана выбранная ткань (например «Fiji, Беж» или «Velutto, Серый»),
// показываем её как есть, без базовой ткани модели. Если записан только оттенок
// («Тёмный орех»), добавляем базовую ткань модели один раз.
const FABRIC_NAME_TOKENS = FABRICS_CATALOG.flatMap((f) =>
  [f.name, f.fullName].filter(Boolean).map((n) => n.toLowerCase())
);

function mentionsFabric(text) {
  const t = text.toLowerCase();
  return FABRIC_NAME_TOKENS.some((n) => t.includes(n));
}

export function formatCartMaterial(product, swatchName, fabricCat) {
  const raw = String(swatchName || '').trim();
  const base = String((product && product.fabricLabel) || '').trim();
  if (!product) return raw;
  // Мебель без обивки: в swatchName уже записана выбранная комплектация целиком
  if (/^(Столешница|Каркас|Цвет):/.test(raw) || (!isUpholsteredFurniture(product) && product.specType !== 'table' && raw)) {
    return raw;
  }
  if (product.specType === 'table') {
    if (!raw) return base;
    if (base && raw.toLowerCase().startsWith(base.toLowerCase())) return raw;
    return base ? base + ', ' + raw : raw;
  }
  if (!raw) return base;
  if (isUpholsteredFurniture(product)) {
    if (mentionsFabric(raw)) {
      // «Велюр Velutto, Velutto, Беж» → «Velutto, Беж»
      if (base && raw.toLowerCase().startsWith(base.toLowerCase() + ',')) {
        const rest = raw.slice(base.length + 1).trim();
        if (mentionsFabric(rest)) return rest;
      }
      return raw;
    }
    if (base && raw.toLowerCase().startsWith(base.toLowerCase())) return raw;
    return base ? base + ', ' + raw : raw;
  }
  if (base && raw.toLowerCase().startsWith(base.toLowerCase())) return raw;
  return base ? base + ', ' + raw : raw;
}
