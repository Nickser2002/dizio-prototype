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

// Цены мягкой мебели из таблицы Максима dizio_v4.xlsx, лист «Модели»:
// price1 = колонка «Цена 1 шт.», price10 = колонка «Цена от 10 шт.» (обе цены для 1 категории ткани).
// Цены по категориям ткани на сайте (product.prices) для 1 категории совпадают с price1.
export const UPHOLSTERED_WHOLESALE = {
  portofino: { price1: 22000, price10: 20690 }, // Кресло Портофино, ДИВ-011
  teo: { price1: 10600, price10: 10290 }, // Стул Тео, СТУ-001
  golum: { price1: 38600, price10: 32990 }, // Диван Голдум, ДИВ-002
  pong: { price1: 28400, price10: 22590 }, // Кресло Понг, ДИВ-023
  bali: { price1: 15790, price10: 10490 }, // Стул Бали, СТУ-020
  orbis: { price1: 28600, price10: 26100 }, // Диван Орбис, ДИВ-030
  dolce: { price1: 12600, price10: 11190 }, // Полукресло Дольче, КРЕ-003
  monti: { price1: 10600, price10: 10290 }, // Стул Монти, СТУ-002
  oskol: { price1: 39800, price10: 35600 }, // Диван Оскол, ДИВ-025
  lilia: { price1: 18200, price10: 15590 }, // Полукресло Лилия, КРЕ-001
  'stul-tyulpan': { price1: 8300, price10: 8090 }, // Стул Тюльпан, СТУ-003
  'divan-neo': { price1: 16200, price10: 15990 }, // Диван Neo, КРЕ-002
  'polukreslo-fendi': { price1: 7200, price10: 6190 }, // Полукресло Fendi, КРЕ-004
  rockwell: { price1: 7490, price10: 6390 }, // Стул Роквелл, СТУ-004
  felini: { price1: 31800, price10: 30890 }, // Диван Фелини, КРЕ-005
  'kreslo-toko': { price1: 20200, price10: 20190 }, // Кресло Токо, КРЕ-006
  'stul-safir': { price1: 6000, price10: 5490 }, // Стул Сафир, СТУ-005
  'divan-crug': { price1: 23000, price10: 21490 }, // Диван Crug, КРЕ-008
  'polukreslo-ostin': { price1: 14100, price10: 9390 }, // Полукресло Ostin, КРЕ-010
  'stul-toni': { price1: 5800, price10: 5490 }, // Стул Тони, СТУ-006
  'divan-lineynyy': { price1: 18700, price10: 18990 }, // Диван Линейный, КРЕ-009
  'kreslo-dash': { price1: 12000, price10: 20090 }, // Кресло Даш, ДИВ-012
  'stul-konsberg': { price1: 6600, price10: 6390 }, // Стул Консберг, СТУ-007
  'divan-steyt-gross': { price1: 26600, price10: 31990 }, // Диван Стэйт Гросс, КРЕ-011
  'kreslo-lord': { price1: 15200, price10: 17190 }, // Кресло Лорд, ДИВ-013
  'stul-krossbek': { price1: 10690, price10: 9590 }, // Стул Кроссбэк, СТУ-008
  'divan-pong': { price1: 38400, price10: 38790 }, // Диван Понг, КРЕ-012
  'kreslo-dzhenks': { price1: 36800, price10: 35190 }, // Кресло Дженкс, ДИВ-014
  'stul-flay': { price1: 9500, price10: 9300 }, // Стул Флай, СТУ-009
  'divan-golf': { price1: 16200, price10: 19590 }, // Диван Golf, КРЕ-013
  'kreslo-kapuchino': { price1: 13200, price10: 14490 }, // Кресло Капучино, ДИВ-015
  'divan-zhemchuzhina': { price1: 40700, price10: 35990 }, // Диван Жемчужина, ДИВ-001
  'kreslo-prit': { price1: 17300, price10: 14490 }, // Кресло Прит, ДИВ-016
  'stul-topas': { price1: 6200, price10: 5690 }, // Стул Топас, СТУ-011
  'divan-biznes-nyu': { price1: 24200, price10: 19290 }, // Диван Бизнес Нью, ДИВ-003
  'kreslo-kvadr': { price1: 16300, price10: 12390 }, // Кресло Квадр, ДИВ-017
  'divan-biznes': { price1: 18500, price10: 15990 }, // Диван Бизнес, ДИВ-004
  hank: { price1: 11400, price10: 17390 }, // Кресло Хэнк, ДИВ-019
  'stul-dark': { price1: 8200, price10: 7890 }, // Стул Дарк, СТУ-013
  savit: { price1: 23300, price10: 29920 }, // Диван Савит, ДИВ-005
  'kreslo-kub': { price1: 21700, price10: 19890 }, // Кресло Куб, ДИВ-021
  'divan-duplet': { price1: 25200, price10: 28790 }, // Диван Дуплет, ДИВ-006
  'kreslo-konnor': { price1: 14800, price10: 29690 }, // Кресло Коннор, ДИВ-022
  rikko: { price1: 9590, price10: 8490 }, // Стул Рикко, СТУ-015
  'divan-garda-s-ekranom': { price1: 22400, price10: 29990 }, // Диван Гарда с экраном, ДИВ-008
  'stul-roza': { price1: 13700, price10: 13590 }, // Стул Роза, СТУ-016
  'divan-prit': { price1: 28200, price10: 22190 }, // Диван Прит, ДИВ-009
  'divan-oregon': { price1: 21500, price10: 22590 }, // Диван Орегон, ДИВ-010
  'divan-khenk': { price1: 11400, price10: 31390 }, // Диван Хэнк, ДИВ-018
  'stul-vente': { price1: 9200, price10: 8950 }, // Стул Венте, СТУ-019
  'divan-strayp': { price1: 23200, price10: 21200 }, // Диван Страйп, ДИВ-024
  'stul-gabana': { price1: 5600, price10: 5390 }, // Стул Габана, СТУ-025
  'divan-sofiya': { price1: 20000, price10: 18300 }, // Диван София, ДИВ-026
  'divan-froza': { price1: 22800, price10: 21700 }, // Диван Фроза, ДИВ-027
  'divan-kudri': { price1: 25300, price10: 23500 }, // Диван Кудри, ДИВ-028
  'divan-mello': { price1: 29000, price10: 25900 }, // Диван Мелло, ДИВ-029
  'divan-prosto': { price1: 33200, price10: 29700 }, // Диван Просто, ДИВ-031
  'divan-d26': { price1: 43100, price10: 38700 }, // Диван Д26, ДИВ-032
};

export const WHOLESALE_FROM_QTY = 10;

// Скидка «от 10 шт.» в рублях из таблицы. Если в таблице цена от 10 шт. не ниже цены за 1 шт., скидки нет.
export function getUpholsteredWholesaleDiscount(product) {
  const w = product && UPHOLSTERED_WHOLESALE[product.id];
  if (!w || !(w.price10 < w.price1)) return 0;
  return w.price1 - w.price10;
}

// Действует ли оптовая цена для этого тиража
export function isUpholsteredWholesale(product, qty) {
  return Number(qty) >= WHOLESALE_FROM_QTY && getUpholsteredWholesaleDiscount(product) > 0;
}

// Цена за штуку мягкой мебели для категории ткани и тиража.
// Для 2 и 3 категории из цены категории вычитается та же скидка в рублях, что и для 1 категории
// (цены от 10 шт. по категориям ткани в таблице нет).
export function getUpholsteredUnitPrice(product, fabricCat, qty) {
  if (!product) return null;
  const prices = product.prices || {};
  const cat = [1, 2, 3].includes(Number(fabricCat)) ? Number(fabricCat) : 1;
  const base = prices[cat] || prices[1];
  if (!base) return null;
  return isUpholsteredWholesale(product, qty) ? base - getUpholsteredWholesaleDiscount(product) : base;
}
