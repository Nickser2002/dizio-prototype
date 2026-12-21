// Dizio · Чистовые данные Спринта 1 (Прототип v3 — по макетам Figma 1475:3460)
// Шкала шрифтов в макете: 36 / 24 / 16 / 12 · Спокойный живой язык без нейрослопа.

export const FABRIC_TIERS = [
  {
    id: 1,
    label: '1 категория · Базовая ткань',
    shortLabel: 'Базовая ткань',
    pricePerMeter: '350–500 ₽/м',
    cycles: '25 000 циклов',
    macroImage: './images/swatch-boucle-light.jpg',
    desc: 'Плотная рогожка и базовый микровелюр для дневных кафе, кофеен и пекарен.',
  },
  {
    id: 2,
    label: '2 категория · С защитой Easy Clean',
    shortLabel: 'С защитой Easy Clean',
    pricePerMeter: '500–1 000 ₽/м',
    cycles: '50 000 циклов',
    macroImage: './images/easy-clean-drops.jpg',
    desc: 'Букле и велюр с водоотталкивающей пропиткой: капли вина и кофе убираются салфеткой.',
  },
  {
    id: 3,
    label: '3 категория · Плотная ткань 75 000',
    shortLabel: 'Плотная ткань · 75 000',
    pricePerMeter: '1 000–3 000 ₽/м',
    cycles: '75 000 циклов',
    macroImage: './images/macro-plum-velvet.jpg',
    desc: 'Контрактный бархат, плотное букле и экокожа для вечерних ресторанов, баров и отелей 24/7.',
  },
];

// 5 категорий каталога (Блок 02 — студийные макро-плитки на циклораме #F6F4F9)
export const HERO_CATEGORIES = [
  {
    "id": "Кресла",
    "label": "Кресла",
    "count": "16 моделей",
    "countNum": 16,
    "priceFrom": "от 7 200 ₽",
    "img": "./images/v3/cat-armchairs.png",
    "span": "normal"
  },
  {
    "id": "Стулья",
    "label": "Стулья",
    "count": "21 модель",
    "countNum": 21,
    "priceFrom": "от 3 390 ₽",
    "img": "./images/v3/cat-chairs.png",
    "span": "normal"
  },
  {
    "id": "Столы",
    "label": "Столы",
    "count": "14 моделей",
    "countNum": 14,
    "priceFrom": "от 11 690 ₽",
    "img": "./images/v3/cat-tables.png",
    "span": "normal"
  },
  {
    "id": "Диваны",
    "label": "Диваны",
    "count": "26 моделей",
    "countNum": 26,
    "priceFrom": "от 11 400 ₽",
    "img": "./images/v3/cat-sofas.png",
    "span": "wide"
  },
  {
    "id": "Подстолья и столешницы",
    "label": "Подстолья\nи столешницы",
    "flatLabel": "Подстолья и столешницы",
    "count": "14 позиций",
    "countNum": 14,
    "priceFrom": "от 11 690 ₽",
    "img": "./images/v3/cat-bases.png",
    "span": "normal"
  }
];

// Полный утверждённый каталог из Figma 1589:3673 (все 77 моделей × 5 ракурсов = 385 кадров)
export const PRODUCTS = [
  {
    "id": "portofino",
    "alias": "k120",
    "figmaRow": 1,
    "sku": "КРЕ-001",
    "name": "Кресло Портофино",
    "shortName": "Портофино",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "730 × 800 × 740 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (черный матовый RAL 9005)",
    "materialNote": "Материал каркаса: Металл (черный матовый RAL 9005).",
    "prices": {
      "1": 22000,
      "2": 24600,
      "3": 27700
    },
    "defaultCat": 1,
    "image": "./images/catalog/portofino/1.jpg",
    "fitImage": "./images/catalog/portofino/1.jpg",
    "swatches": [
      {
        "name": "Светлый песок",
        "hex": "#D8CCB8",
        "cat": 1
      },
      {
        "name": "Дымчатый серый",
        "hex": "#A4A1A8",
        "cat": 2
      },
      {
        "name": "Хвойный оливковый",
        "hex": "#6E7443",
        "cat": 2
      },
      {
        "name": "Антрацит",
        "hex": "#3B3A40",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/portofino/1.jpg",
      "./images/catalog/portofino/2.jpg",
      "./images/catalog/portofino/3.jpg",
      "./images/catalog/portofino/4.jpg",
      "./images/catalog/portofino/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "teo",
    "alias": null,
    "figmaRow": 5,
    "sku": "СТУ-001",
    "name": "Стул Тео",
    "shortName": "Тео",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "550 × 600 × 810 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 1,
    "frameSpec": "Бук/старинный орех/Светлый орех / Черный / Натуральный бук",
    "materialNote": "Бук/старинный орех/Светлый орех / Черный / Натуральный бук",
    "prices": {
      "1": 10600,
      "2": 11400,
      "3": 12500
    },
    "defaultCat": 1,
    "image": "./images/catalog/teo/1.jpg",
    "fitImage": "./images/catalog/teo/1.jpg",
    "swatches": [
      {
        "name": "Светлый песок",
        "hex": "#D8CCB8",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#7A7B82",
        "cat": 1
      },
      {
        "name": "Хвойный оливковый",
        "hex": "#6E7443",
        "cat": 2
      },
      {
        "name": "Антрацит",
        "hex": "#3B3A40",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/teo/1.jpg",
      "./images/catalog/teo/2.jpg",
      "./images/catalog/teo/3.jpg",
      "./images/catalog/teo/4.jpg",
      "./images/catalog/teo/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -48,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "golum",
    "alias": null,
    "figmaRow": 2,
    "sku": "ДИВ-002",
    "name": "Диван Голум",
    "shortName": "Голум",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "2300 × 740 × 600 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 2,
    "frameSpec": "Каркас: массив дерева / комбинированный; наполнитель: ППУ высокой плотности",
    "materialNote": "Каркас: массив дерева / комбинированный; наполнитель: ППУ высокой плотности",
    "prices": {
      "1": 38600,
      "2": 41000,
      "3": 45100
    },
    "defaultCat": 1,
    "image": "./images/catalog/golum/1.jpg",
    "fitImage": "./images/catalog/golum/1.jpg",
    "swatches": [
      {
        "name": "Светлый песок",
        "hex": "#D8CCB8",
        "cat": 1
      },
      {
        "name": "Дымчатый серый",
        "hex": "#A4A1A8",
        "cat": 2
      },
      {
        "name": "Хвойный оливковый",
        "hex": "#6E7443",
        "cat": 1
      },
      {
        "name": "Антрацит",
        "hex": "#3B3A40",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/golum/1.jpg",
      "./images/catalog/golum/2.jpg",
      "./images/catalog/golum/3.jpg",
      "./images/catalog/golum/4.jpg",
      "./images/catalog/golum/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "allen",
    "alias": null,
    "figmaRow": 3,
    "sku": "СТО-011",
    "name": "Стол Аллен",
    "shortName": "Аллен",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 3,
    "frameSpec": "Металл (рифленая колонна на овальном основании)",
    "materialNote": "Материал каркаса: Металл (рифленая колонна на овальном основании).\nМатериал столешницы: ЛДСП / HPL (овальная).\nЦвет столешницы: Светлый дуб, Орех, Венге, Белый (палитра декоров).",
    "prices": {
      "1": 17990,
      "2": 19790,
      "3": 21950
    },
    "defaultCat": 1,
    "image": "./images/catalog/allen/1.jpg",
    "fitImage": "./images/catalog/allen/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#D6B588",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#8C5E3C",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3B2B23",
        "cat": 2
      },
      {
        "name": "Молочный",
        "hex": "#EFECE6",
        "cat": 1
      }
    ],
    "angles": [
      "./images/catalog/allen/1.jpg",
      "./images/catalog/allen/2.jpg",
      "./images/catalog/allen/3.jpg",
      "./images/catalog/allen/4.jpg",
      "./images/catalog/allen/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -18,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "pong",
    "alias": null,
    "figmaRow": 65,
    "sku": "ДИВ-023",
    "name": "Кресло Понг",
    "shortName": "Понг",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "860 × 850 × 880 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево ; опоры: дерево/металл тёмный",
    "materialNote": "Каркас: фанера, дерево ; опоры: дерево/металл тёмный",
    "prices": {
      "1": 28400,
      "2": 29900,
      "3": 32900
    },
    "defaultCat": 1,
    "image": "./images/catalog/pong/1.jpg",
    "fitImage": "./images/catalog/pong/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/pong/1.jpg",
      "./images/catalog/pong/2.jpg",
      "./images/catalog/pong/3.jpg",
      "./images/catalog/pong/4.jpg",
      "./images/catalog/pong/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -55,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "bali",
    "alias": null,
    "figmaRow": 35,
    "sku": "СТУ-020",
    "name": "Стул Бали",
    "shortName": "Бали",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "600 × 600 × 820 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Темный (Венге/Черный) / Натуральный",
    "materialNote": "Темный (Венге/Черный) / Натуральный",
    "prices": {
      "1": 15790,
      "2": 17700,
      "3": 19900
    },
    "defaultCat": 1,
    "image": "./images/catalog/bali/1.jpg",
    "fitImage": "./images/catalog/bali/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/bali/1.jpg",
      "./images/catalog/bali/2.jpg",
      "./images/catalog/bali/3.jpg",
      "./images/catalog/bali/4.jpg",
      "./images/catalog/bali/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "orbis",
    "alias": null,
    "figmaRow": 73,
    "sku": "ДИВ-030",
    "name": "Диван Орбис",
    "shortName": "Орбис",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1510 × 780 × 760 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево, металл",
    "materialNote": "Каркас: фанера, дерево, металл",
    "prices": {
      "1": 28600,
      "2": 30700,
      "3": 33800
    },
    "defaultCat": 1,
    "image": "./images/catalog/orbis/1.jpg",
    "fitImage": "./images/catalog/orbis/1.jpg",
    "swatches": [
      {
        "name": "Тёплый орех",
        "hex": "#C2591B",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D4CEC5",
        "cat": 2
      },
      {
        "name": "Оливковый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/orbis/1.jpg",
      "./images/catalog/orbis/2.jpg",
      "./images/catalog/orbis/3.jpg",
      "./images/catalog/orbis/4.jpg",
      "./images/catalog/orbis/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "sona",
    "alias": "sona-800",
    "figmaRow": 6,
    "sku": "СТО-012",
    "name": "Стол Сона",
    "shortName": "Сона",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (две колонны с изогнутыми опорами)",
    "materialNote": "Материал каркаса: Металл (две колонны с изогнутыми опорами).\nМатериал столешницы: ЛДСП / HPL (со скругленными углами).\nЦвет столешницы: Черный, Дуб, Орех, Венге (палитра декоров).",
    "prices": {
      "1": 20790,
      "2": 23300,
      "3": 26200
    },
    "defaultCat": 1,
    "image": "./images/catalog/sona/1.jpg",
    "fitImage": "./images/catalog/sona/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2B2A2D",
        "cat": 1
      },
      {
        "name": "Дуб натуральный",
        "hex": "#D6B588",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#8C5E3C",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3B2B23",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/sona/1.jpg",
      "./images/catalog/sona/2.jpg",
      "./images/catalog/sona/3.jpg",
      "./images/catalog/sona/4.jpg",
      "./images/catalog/sona/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "dolce",
    "alias": null,
    "figmaRow": 4,
    "sku": "КРЕ-003",
    "name": "Полукресло Дольче",
    "shortName": "Дольче",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "580 × 570 × 770 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив дерева (черная морилка)",
    "materialNote": "Материал каркаса: Массив дерева (черная морилка).",
    "prices": {
      "1": 12600,
      "2": 13800,
      "3": 15200
    },
    "defaultCat": 1,
    "image": "./images/catalog/dolce/1.jpg",
    "fitImage": "./images/catalog/dolce/1.jpg",
    "swatches": [
      {
        "name": "Тёплый орех",
        "hex": "#7C6252",
        "cat": 1
      },
      {
        "name": "Светлый песок",
        "hex": "#D8CCB8",
        "cat": 2
      },
      {
        "name": "Дымчатый серый",
        "hex": "#A4A1A8",
        "cat": 2
      },
      {
        "name": "Антрацит",
        "hex": "#3B3A40",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/dolce/1.jpg",
      "./images/catalog/dolce/2.jpg",
      "./images/catalog/dolce/3.jpg",
      "./images/catalog/dolce/4.jpg",
      "./images/catalog/dolce/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -64,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "monti",
    "alias": null,
    "figmaRow": 17,
    "sku": "СТУ-002",
    "name": "Стул Монти",
    "shortName": "Монти",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "550 × 600 × 840 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Бук/старинный орех/Венге / Светлый бук",
    "materialNote": "Бук/старинный орех/Венге / Светлый бук",
    "prices": {
      "1": 10600,
      "2": 11400,
      "3": 12500
    },
    "defaultCat": 1,
    "image": "./images/catalog/monti/1.jpg",
    "fitImage": "./images/catalog/monti/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/monti/1.jpg",
      "./images/catalog/monti/2.jpg",
      "./images/catalog/monti/3.jpg",
      "./images/catalog/monti/4.jpg",
      "./images/catalog/monti/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "oskol",
    "alias": null,
    "figmaRow": 68,
    "sku": "ДИВ-025",
    "name": "Диван Оскол",
    "shortName": "Оскол",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1500 × 700 × 920 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Иск. замша",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: бук",
    "materialNote": "Каркас: бук",
    "prices": {
      "1": 39800,
      "2": 41900,
      "3": 46100
    },
    "defaultCat": 1,
    "image": "./images/catalog/oskol/1.jpg",
    "fitImage": "./images/catalog/oskol/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#9E9E9B",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D4CEC5",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/oskol/1.jpg",
      "./images/catalog/oskol/2.jpg",
      "./images/catalog/oskol/3.jpg",
      "./images/catalog/oskol/4.jpg",
      "./images/catalog/oskol/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "medison",
    "alias": null,
    "figmaRow": 76,
    "sku": "СТО-014",
    "name": "Стол Мэдисон",
    "shortName": "Мэдисон",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "Ø 750 × 450 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Стекло / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл. Столешница: стекло",
    "materialNote": "Каркас: металл. Столешница: стекло",
    "prices": {
      "1": 19590,
      "2": 21900,
      "3": 24700
    },
    "defaultCat": 1,
    "image": "./images/catalog/medison/1.jpg",
    "fitImage": "./images/catalog/medison/1.jpg",
    "swatches": [
      {
        "name": "Латунь / Золото",
        "hex": "#C59B57",
        "cat": 1
      },
      {
        "name": "Светлый дуб",
        "hex": "#D8C6A5",
        "cat": 2
      },
      {
        "name": "Чёрный муар",
        "hex": "#262629",
        "cat": 2
      },
      {
        "name": "Серый графит",
        "hex": "#8C8F96",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/medison/1.jpg",
      "./images/catalog/medison/2.jpg",
      "./images/catalog/medison/3.jpg",
      "./images/catalog/medison/4.jpg",
      "./images/catalog/medison/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        -5,
        -125,
        383,
        383
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "lilia",
    "alias": null,
    "figmaRow": 37,
    "sku": "КРЕ-001",
    "name": "Полукресло Лилия",
    "shortName": "Лилия",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "530 × 590 × 840 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (черный матовый RAL 9005)",
    "materialNote": "Материал каркаса: Металл (черный матовый RAL 9005).",
    "prices": {
      "1": 18200,
      "2": 19400,
      "3": 21300
    },
    "defaultCat": 1,
    "image": "./images/catalog/lilia/1.jpg",
    "fitImage": "./images/catalog/lilia/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/lilia/1.jpg",
      "./images/catalog/lilia/2.jpg",
      "./images/catalog/lilia/3.jpg",
      "./images/catalog/lilia/4.jpg",
      "./images/catalog/lilia/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -46,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-tyulpan",
    "alias": null,
    "figmaRow": 18,
    "sku": "СТУ-003",
    "name": "Стул Тюльпан",
    "shortName": "Тюльпан",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "540 × 630 × 820 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (черный матовый RAL 9005)",
    "materialNote": "Металл (черный матовый RAL 9005).",
    "prices": {
      "1": 8300,
      "2": 9200,
      "3": 10100
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-tyulpan/1.jpg",
    "fitImage": "./images/catalog/stul-tyulpan/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-tyulpan/1.jpg",
      "./images/catalog/stul-tyulpan/2.jpg",
      "./images/catalog/stul-tyulpan/3.jpg",
      "./images/catalog/stul-tyulpan/4.jpg",
      "./images/catalog/stul-tyulpan/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        -14,
        -91,
        358,
        358
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-neo",
    "alias": null,
    "figmaRow": 38,
    "sku": "КРЕ-002",
    "name": "Диван Neo",
    "shortName": "Neo",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 740 × 890 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Материал ножек: Бук (натуральный светлый)",
    "materialNote": "Материал ножек: Бук (натуральный светлый).",
    "prices": {
      "1": 16200,
      "2": 18000,
      "3": 19800
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-neo/1.jpg",
    "fitImage": "./images/catalog/divan-neo/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-neo/1.jpg",
      "./images/catalog/divan-neo/2.jpg",
      "./images/catalog/divan-neo/3.jpg",
      "./images/catalog/divan-neo/4.jpg",
      "./images/catalog/divan-neo/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -53,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-simba",
    "alias": null,
    "figmaRow": 7,
    "sku": "СТО-001",
    "name": "Стол Симба",
    "shortName": "Симба",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "HPL / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (порошковая краска)",
    "materialNote": "Материал каркаса: Металл (порошковая краска).\nМатериал столешницы: HPL + МДФ (защита от царапин и влаги).\nЦвет столешницы: Дуб / Орех / Венге (палитра декоров).",
    "prices": {
      "1": 15890,
      "2": 17480,
      "3": 19390
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-simba/1.jpg",
    "fitImage": "./images/catalog/stol-simba/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-simba/1.jpg",
      "./images/catalog/stol-simba/2.jpg",
      "./images/catalog/stol-simba/3.jpg",
      "./images/catalog/stol-simba/4.jpg",
      "./images/catalog/stol-simba/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "polukreslo-fendi",
    "alias": null,
    "figmaRow": 39,
    "sku": "КРЕ-004",
    "name": "Полукресло Фенди",
    "shortName": "Фенди",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "530 × 610 × 770 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив дерева (палитра цветов)",
    "materialNote": "Материал каркаса: Массив дерева (палитра цветов).\nЦвет каркаса: Белый, Черный, Светлый бук, Орех",
    "prices": {
      "1": 7200,
      "2": 8200,
      "3": 9200
    },
    "defaultCat": 1,
    "image": "./images/catalog/polukreslo-fendi/1.jpg",
    "fitImage": "./images/catalog/polukreslo-fendi/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/polukreslo-fendi/1.jpg",
      "./images/catalog/polukreslo-fendi/2.jpg",
      "./images/catalog/polukreslo-fendi/3.jpg",
      "./images/catalog/polukreslo-fendi/4.jpg",
      "./images/catalog/polukreslo-fendi/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "rockwell",
    "alias": null,
    "figmaRow": 19,
    "sku": "СТУ-004",
    "name": "Стул Роквелл",
    "shortName": "Роквелл",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "500 × 470 × 780 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Темный орех, Светлый бук, Черный, Белый, Серый",
    "materialNote": "Темный орех, Светлый бук, Черный, Белый, Серый",
    "prices": {
      "1": 7490,
      "2": 8400,
      "3": 9400
    },
    "defaultCat": 1,
    "image": "./images/catalog/rockwell/1.jpg",
    "fitImage": "./images/catalog/rockwell/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/rockwell/1.jpg",
      "./images/catalog/rockwell/2.jpg",
      "./images/catalog/rockwell/3.jpg",
      "./images/catalog/rockwell/4.jpg",
      "./images/catalog/rockwell/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        -65,
        -136,
        394,
        394
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "felini",
    "alias": null,
    "figmaRow": 40,
    "sku": "КРЕ-005",
    "name": "Диван Фелини",
    "shortName": "Фелини",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1500 × 700 × 900 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Комбинированный (дерево + металл)",
    "materialNote": "Материал каркаса: Комбинированный (дерево + металл).\nМатериал ножек: Массив бука (натуральный цвет / морилка).",
    "prices": {
      "1": 31800,
      "2": 33900,
      "3": 37300
    },
    "defaultCat": 1,
    "image": "./images/catalog/felini/1.jpg",
    "fitImage": "./images/catalog/felini/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/felini/1.jpg",
      "./images/catalog/felini/2.jpg",
      "./images/catalog/felini/3.jpg",
      "./images/catalog/felini/4.jpg",
      "./images/catalog/felini/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -45,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-rokki",
    "alias": null,
    "figmaRow": 8,
    "sku": "СТО-002",
    "name": "Стол Рокки",
    "shortName": "Рокки",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (П-образная опора)",
    "materialNote": "Материал каркаса: Металл (П-образная опора).\nМатериал столешницы: ЛДСП / HPL.\nЦвет столешницы: Дуб, Орех, Венге, Белый (палитра декоров).",
    "prices": {
      "1": 23190,
      "2": 25510,
      "3": 28290
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-rokki/1.jpg",
    "fitImage": "./images/catalog/stol-rokki/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-rokki/1.jpg",
      "./images/catalog/stol-rokki/2.jpg",
      "./images/catalog/stol-rokki/3.jpg",
      "./images/catalog/stol-rokki/4.jpg",
      "./images/catalog/stol-rokki/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -46,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-toko",
    "alias": null,
    "figmaRow": 41,
    "sku": "КРЕ-006",
    "name": "Кресло Токо",
    "shortName": "Токо",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "800 × 790 × 850 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (черный матовый)",
    "materialNote": "Материал каркаса: Металл (черный матовый).",
    "prices": {
      "1": 20200,
      "2": 21400,
      "3": 23500
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-toko/1.jpg",
    "fitImage": "./images/catalog/kreslo-toko/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-toko/1.jpg",
      "./images/catalog/kreslo-toko/2.jpg",
      "./images/catalog/kreslo-toko/3.jpg",
      "./images/catalog/kreslo-toko/4.jpg",
      "./images/catalog/kreslo-toko/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -42,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-safir",
    "alias": null,
    "figmaRow": 20,
    "sku": "СТУ-005",
    "name": "Стул Сафир",
    "shortName": "Сафир",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "520 × 540 × 840 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Бук/старинный орех",
    "materialNote": "Бук/старинный орех",
    "prices": {
      "1": 6000,
      "2": 6600,
      "3": 7200
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-safir/1.jpg",
    "fitImage": "./images/catalog/stul-safir/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-safir/1.jpg",
      "./images/catalog/stul-safir/2.jpg",
      "./images/catalog/stul-safir/3.jpg",
      "./images/catalog/stul-safir/4.jpg",
      "./images/catalog/stul-safir/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -61,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-crug",
    "alias": null,
    "figmaRow": 42,
    "sku": "ДИВ-003",
    "name": "Диван Crug",
    "shortName": "Crug",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "2000 × 2000 × 460 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл (хром/",
    "materialNote": "Каркас: фанера, дерево; опоры: металл (хром/",
    "prices": {
      "1": 23000,
      "2": 26000,
      "3": 28600
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-crug/1.jpg",
    "fitImage": "./images/catalog/divan-crug/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-crug/1.jpg",
      "./images/catalog/divan-crug/2.jpg",
      "./images/catalog/divan-crug/3.jpg",
      "./images/catalog/divan-crug/4.jpg",
      "./images/catalog/divan-crug/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -47,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-fud-kort",
    "alias": null,
    "figmaRow": 9,
    "sku": "СТО-003",
    "name": "Стол Фуд-корт",
    "shortName": "Фуд-корт",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "Ø 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "HPL / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (рифленая колонна)",
    "materialNote": "Материал каркаса: Металл (рифленая колонна).\nМатериал столешницы: HPL + МДФ.\nЦвет столешницы: Дуб, Орех, Венге (палитра декоров).",
    "prices": {
      "1": 11890,
      "2": 13080,
      "3": 14510
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-fud-kort/1.jpg",
    "fitImage": "./images/catalog/stol-fud-kort/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-fud-kort/1.jpg",
      "./images/catalog/stol-fud-kort/2.jpg",
      "./images/catalog/stol-fud-kort/3.jpg",
      "./images/catalog/stol-fud-kort/4.jpg",
      "./images/catalog/stol-fud-kort/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -44,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "polukreslo-ostin",
    "alias": null,
    "figmaRow": 44,
    "sku": "КРЕ-010",
    "name": "Полукресло Остин",
    "shortName": "Остин",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "530 × 690 × 780 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив бука (натуральный/светлый)",
    "materialNote": "Материал каркаса: Массив бука (натуральный/светлый).",
    "prices": {
      "1": 14100,
      "2": 15300,
      "3": 16800
    },
    "defaultCat": 1,
    "image": "./images/catalog/polukreslo-ostin/1.jpg",
    "fitImage": "./images/catalog/polukreslo-ostin/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/polukreslo-ostin/1.jpg",
      "./images/catalog/polukreslo-ostin/2.jpg",
      "./images/catalog/polukreslo-ostin/3.jpg",
      "./images/catalog/polukreslo-ostin/4.jpg",
      "./images/catalog/polukreslo-ostin/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -49,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-toni",
    "alias": null,
    "figmaRow": 21,
    "sku": "СТУ-006",
    "name": "Стул Тони",
    "shortName": "Тони",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "530 × 600 × 815 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл/белый муар",
    "materialNote": "Металл/белый муар",
    "prices": {
      "1": 5800,
      "2": 6600,
      "3": 7400
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-toni/1.jpg",
    "fitImage": "./images/catalog/stul-toni/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-toni/1.jpg",
      "./images/catalog/stul-toni/2.jpg",
      "./images/catalog/stul-toni/3.jpg",
      "./images/catalog/stul-toni/4.jpg",
      "./images/catalog/stul-toni/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        -79,
        -134,
        427,
        427
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-lineynyy",
    "alias": null,
    "figmaRow": 43,
    "sku": "КРЕ-009",
    "name": "Диван Линейный",
    "shortName": "Линейный",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1800 × 650 × 900 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Материал ножек: Массив бука (черная морилка)",
    "materialNote": "Материал ножек: Массив бука (черная морилка).",
    "prices": {
      "1": 18700,
      "2": 20500,
      "3": 22500
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-lineynyy/1.jpg",
    "fitImage": "./images/catalog/divan-lineynyy/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-lineynyy/1.jpg",
      "./images/catalog/divan-lineynyy/2.jpg",
      "./images/catalog/divan-lineynyy/3.jpg",
      "./images/catalog/divan-lineynyy/4.jpg",
      "./images/catalog/divan-lineynyy/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -39,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-klassik-kr",
    "alias": null,
    "figmaRow": 10,
    "sku": "СТО-005",
    "name": "Стол Классик КР",
    "shortName": "Классик КР",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "Ø 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "HPL / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (центральная стойка)",
    "materialNote": "Материал каркаса: Металл (центральная стойка).\nМатериал столешницы: HPL + МДФ.\nЦвет столешницы: Светлое дерево / Черный",
    "prices": {
      "1": 11690,
      "2": 12860,
      "3": 14260
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-klassik-kr/1.jpg",
    "fitImage": "./images/catalog/stol-klassik-kr/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-klassik-kr/1.jpg",
      "./images/catalog/stol-klassik-kr/2.jpg",
      "./images/catalog/stol-klassik-kr/3.jpg",
      "./images/catalog/stol-klassik-kr/4.jpg",
      "./images/catalog/stol-klassik-kr/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -53,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-dash",
    "alias": null,
    "figmaRow": 56,
    "sku": "ДИВ-012",
    "name": "Кресло Даш",
    "shortName": "Даш",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "700 × 680 × 790 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "опоры: массив дерева (тёмный)",
    "materialNote": "опоры: массив дерева (тёмный)",
    "prices": {
      "1": 12000,
      "2": 21100,
      "3": 23100
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-dash/1.jpg",
    "fitImage": "./images/catalog/kreslo-dash/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-dash/1.jpg",
      "./images/catalog/kreslo-dash/2.jpg",
      "./images/catalog/kreslo-dash/3.jpg",
      "./images/catalog/kreslo-dash/4.jpg",
      "./images/catalog/kreslo-dash/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-konsberg",
    "alias": null,
    "figmaRow": 22,
    "sku": "СТУ-007",
    "name": "Стул Консберг",
    "shortName": "Консберг",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "500 × 620 × 920 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл/черный муар",
    "materialNote": "Металл/черный муар",
    "prices": {
      "1": 6600,
      "2": 7500,
      "3": 8400
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-konsberg/1.jpg",
    "fitImage": "./images/catalog/stul-konsberg/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-konsberg/1.jpg",
      "./images/catalog/stul-konsberg/2.jpg",
      "./images/catalog/stul-konsberg/3.jpg",
      "./images/catalog/stul-konsberg/4.jpg",
      "./images/catalog/stul-konsberg/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-steyt-gross",
    "alias": null,
    "figmaRow": 45,
    "sku": "КРЕ-011",
    "name": "Диван Стэйт Гросс",
    "shortName": "Стэйт Гросс",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "2100 × 830 × 800 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (П-образная опора)",
    "materialNote": "Материал каркаса: Металл (П-образная опора).\nЦвет каркаса: Черный матовый (RAL 9005) / Белый / Серый (возможность кастомизации цвета).",
    "prices": {
      "1": 26600,
      "2": 29400,
      "3": 34100
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-steyt-gross/1.jpg",
    "fitImage": "./images/catalog/divan-steyt-gross/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-steyt-gross/1.jpg",
      "./images/catalog/divan-steyt-gross/2.jpg",
      "./images/catalog/divan-steyt-gross/3.jpg",
      "./images/catalog/divan-steyt-gross/4.jpg",
      "./images/catalog/divan-steyt-gross/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -58,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-loft-tu",
    "alias": null,
    "figmaRow": 11,
    "sku": "СТО-006",
    "name": "Стол Лофт ТУ",
    "shortName": "Лофт ТУ",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (П-образная опора)",
    "materialNote": "Материал каркаса: Металл (П-образная опора).\nМатериал столешницы: ЛДСП / HPL.\nЦвет столешницы: Дуб, Орех, Венге (палитра декоров).",
    "prices": {
      "1": 11990,
      "2": 13190,
      "3": 14630
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-loft-tu/1.jpg",
    "fitImage": "./images/catalog/stol-loft-tu/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-loft-tu/1.jpg",
      "./images/catalog/stol-loft-tu/2.jpg",
      "./images/catalog/stol-loft-tu/3.jpg",
      "./images/catalog/stol-loft-tu/4.jpg",
      "./images/catalog/stol-loft-tu/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -63,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-lord",
    "alias": null,
    "figmaRow": 57,
    "sku": "ДИВ-013",
    "name": "Кресло Лорд",
    "shortName": "Лорд",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "750 × 750 × 800 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас из массива бука и берёзовой фанеры 18 мм",
    "materialNote": "",
    "prices": {
      "1": 15200,
      "2": 18500,
      "3": 21600
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-lord/1.jpg",
    "fitImage": "./images/catalog/kreslo-lord/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-lord/1.jpg",
      "./images/catalog/kreslo-lord/2.jpg",
      "./images/catalog/kreslo-lord/3.jpg",
      "./images/catalog/kreslo-lord/4.jpg",
      "./images/catalog/kreslo-lord/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-krossbek",
    "alias": null,
    "figmaRow": 23,
    "sku": "СТУ-008",
    "name": "Стул Кроссбэк",
    "shortName": "Кроссбэк",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "410 × 410 × 870 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Бук/венге",
    "materialNote": "Бук/венге",
    "prices": {
      "1": 10690,
      "2": 12000,
      "3": 13500
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-krossbek/1.jpg",
    "fitImage": "./images/catalog/stul-krossbek/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-krossbek/1.jpg",
      "./images/catalog/stul-krossbek/2.jpg",
      "./images/catalog/stul-krossbek/3.jpg",
      "./images/catalog/stul-krossbek/4.jpg",
      "./images/catalog/stul-krossbek/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-pong",
    "alias": null,
    "figmaRow": 46,
    "sku": "КРЕ-012",
    "name": "Диван Понг",
    "shortName": "Понг",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1400 × 850 × 880 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Комбинированный",
    "materialNote": "Материал каркаса: Комбинированный.\nМатериал ножек: Металл (черный матовый).\nЦвет каркаса: Черный матовый (RAL 9005).",
    "prices": {
      "1": 38400,
      "2": 40800,
      "3": 44900
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-pong/1.jpg",
    "fitImage": "./images/catalog/divan-pong/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-pong/1.jpg",
      "./images/catalog/divan-pong/2.jpg",
      "./images/catalog/divan-pong/3.jpg",
      "./images/catalog/divan-pong/4.jpg",
      "./images/catalog/divan-pong/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -56,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-klassik-kv",
    "alias": null,
    "figmaRow": 12,
    "sku": "СТО-007",
    "name": "Стол Классик КВ",
    "shortName": "Классик КВ",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "800 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "HPL / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (центральная стойка на квадратном основании)",
    "materialNote": "Материал каркаса: Металл (центральная стойка на квадратном основании).\nМатериал столешницы: HPL + МДФ.\nЦвет столешницы: Светлое дерево, Орех, Венге, Черный (палитра декоров).",
    "prices": {
      "1": 12590,
      "2": 13850,
      "3": 15360
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-klassik-kv/1.jpg",
    "fitImage": "./images/catalog/stol-klassik-kv/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-klassik-kv/1.jpg",
      "./images/catalog/stol-klassik-kv/2.jpg",
      "./images/catalog/stol-klassik-kv/3.jpg",
      "./images/catalog/stol-klassik-kv/4.jpg",
      "./images/catalog/stol-klassik-kv/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-dzhenks",
    "alias": null,
    "figmaRow": 58,
    "sku": "ДИВ-014",
    "name": "Кресло Дженкс",
    "shortName": "Дженкс",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "860 × 890 × 1030 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "опоры: тёмное дерево",
    "materialNote": "опоры: тёмное дерево",
    "prices": {
      "1": 36800,
      "2": 38600,
      "3": 42400
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-dzhenks/1.jpg",
    "fitImage": "./images/catalog/kreslo-dzhenks/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-dzhenks/1.jpg",
      "./images/catalog/kreslo-dzhenks/2.jpg",
      "./images/catalog/kreslo-dzhenks/3.jpg",
      "./images/catalog/kreslo-dzhenks/4.jpg",
      "./images/catalog/kreslo-dzhenks/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -43,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-flay",
    "alias": null,
    "figmaRow": 24,
    "sku": "СТУ-009",
    "name": "Стул Флай",
    "shortName": "Флай",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "570 × 590 × 820 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл/черный муар",
    "materialNote": "Металл/черный муар",
    "prices": {
      "1": 9500,
      "2": 10400,
      "3": 11400
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-flay/1.jpg",
    "fitImage": "./images/catalog/stul-flay/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-flay/1.jpg",
      "./images/catalog/stul-flay/2.jpg",
      "./images/catalog/stul-flay/3.jpg",
      "./images/catalog/stul-flay/4.jpg",
      "./images/catalog/stul-flay/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-golf",
    "alias": null,
    "figmaRow": 47,
    "sku": "КРЕ-013",
    "name": "Диван Golf",
    "shortName": "Golf",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1800 × 840 × 850 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Комбинированный (дерево + металл)",
    "materialNote": "Материал каркаса: Комбинированный (дерево + металл).\nМатериал ножек: Металл (хром/полировка).",
    "prices": {
      "1": 16200,
      "2": 18000,
      "3": 21200
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-golf/1.jpg",
    "fitImage": "./images/catalog/divan-golf/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-golf/1.jpg",
      "./images/catalog/divan-golf/2.jpg",
      "./images/catalog/divan-golf/3.jpg",
      "./images/catalog/divan-golf/4.jpg",
      "./images/catalog/divan-golf/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-ma-07",
    "alias": null,
    "figmaRow": 13,
    "sku": "СТО-008",
    "name": "Стол МА 07",
    "shortName": "МА 07",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (колонна с декоративной решеткой)",
    "materialNote": "Материал каркаса: Металл (колонна с декоративной решеткой).\nМатериал столешницы: ЛДСП / HPL.\nЦвет столешницы: Дуб, Орех, Венге, Черный (палитра декоров).",
    "prices": {
      "1": 15990,
      "2": 17590,
      "3": 19510
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-ma-07/1.jpg",
    "fitImage": "./images/catalog/stol-ma-07/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-ma-07/1.jpg",
      "./images/catalog/stol-ma-07/2.jpg",
      "./images/catalog/stol-ma-07/3.jpg",
      "./images/catalog/stol-ma-07/4.jpg",
      "./images/catalog/stol-ma-07/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-kapuchino",
    "alias": null,
    "figmaRow": 59,
    "sku": "ДИВ-015",
    "name": "Кресло Капучино",
    "shortName": "Капучино",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "720 × 680 × 780 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас из массива бука и берёзовой фанеры 18 мм",
    "materialNote": "",
    "prices": {
      "1": 13200,
      "2": 14900,
      "3": 16900
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-kapuchino/1.jpg",
    "fitImage": "./images/catalog/kreslo-kapuchino/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-kapuchino/1.jpg",
      "./images/catalog/kreslo-kapuchino/2.jpg",
      "./images/catalog/kreslo-kapuchino/3.jpg",
      "./images/catalog/kreslo-kapuchino/4.jpg",
      "./images/catalog/kreslo-kapuchino/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -60,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-taker",
    "alias": null,
    "figmaRow": 25,
    "sku": "СТУ-010",
    "name": "Стул Такер",
    "shortName": "Такер",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "450 × 530 × 860 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив дерева/Красный, Белый, Синий, Желтый, Черный, Натуральный",
    "materialNote": "Массив дерева/Красный, Белый, Синий, Желтый, Черный, Натуральный",
    "prices": {
      "1": 6890,
      "2": 7700,
      "3": 8700
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-taker/1.jpg",
    "fitImage": "./images/catalog/stul-taker/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-taker/1.jpg",
      "./images/catalog/stul-taker/2.jpg",
      "./images/catalog/stul-taker/3.jpg",
      "./images/catalog/stul-taker/4.jpg",
      "./images/catalog/stul-taker/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-zhemchuzhina",
    "alias": null,
    "figmaRow": 48,
    "sku": "ДИВ-001",
    "name": "Диван Жемчужина",
    "shortName": "Жемчужина",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1400 × 800 × 900 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Материал ножек: Массив бука (морилка красное дерево)",
    "materialNote": "Материал ножек: Массив бука (морилка красное дерево).",
    "prices": {
      "1": 40700,
      "2": 42800,
      "3": 47100
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-zhemchuzhina/1.jpg",
    "fitImage": "./images/catalog/divan-zhemchuzhina/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-zhemchuzhina/1.jpg",
      "./images/catalog/divan-zhemchuzhina/2.jpg",
      "./images/catalog/divan-zhemchuzhina/3.jpg",
      "./images/catalog/divan-zhemchuzhina/4.jpg",
      "./images/catalog/divan-zhemchuzhina/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-poster",
    "alias": null,
    "figmaRow": 14,
    "sku": "СТО-009",
    "name": "Стол Постер",
    "shortName": "Постер",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (рифленая колонна)",
    "materialNote": "Материал каркаса: Металл (рифленая колонна).\nМатериал столешницы: ЛДСП / HPL (овальная).\nЦвет столешницы: Светлый дуб, Орех, Венге, Белый (палитра декоров).",
    "prices": {
      "1": 15890,
      "2": 17480,
      "3": 19390
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-poster/1.jpg",
    "fitImage": "./images/catalog/stol-poster/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-poster/1.jpg",
      "./images/catalog/stol-poster/2.jpg",
      "./images/catalog/stol-poster/3.jpg",
      "./images/catalog/stol-poster/4.jpg",
      "./images/catalog/stol-poster/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-prit",
    "alias": null,
    "figmaRow": 60,
    "sku": "ДИВ-016",
    "name": "Кресло Прит",
    "shortName": "Прит",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "770 × 700 × 740 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл",
    "materialNote": "Каркас: фанера, дерево; опоры: металл",
    "prices": {
      "1": 17300,
      "2": 18500,
      "3": 20300
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-prit/1.jpg",
    "fitImage": "./images/catalog/kreslo-prit/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-prit/1.jpg",
      "./images/catalog/kreslo-prit/2.jpg",
      "./images/catalog/kreslo-prit/3.jpg",
      "./images/catalog/kreslo-prit/4.jpg",
      "./images/catalog/kreslo-prit/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-topas",
    "alias": null,
    "figmaRow": 26,
    "sku": "СТУ-011",
    "name": "Стул Топас",
    "shortName": "Топас",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "480 × 510 × 840 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Старинный орех / Черный / Натуральный бук",
    "materialNote": "Старинный орех / Черный / Натуральный бук",
    "prices": {
      "1": 6200,
      "2": 6800,
      "3": 7500
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-topas/1.jpg",
    "fitImage": "./images/catalog/stul-topas/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-topas/1.jpg",
      "./images/catalog/stul-topas/2.jpg",
      "./images/catalog/stul-topas/3.jpg",
      "./images/catalog/stul-topas/4.jpg",
      "./images/catalog/stul-topas/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-biznes-nyu",
    "alias": null,
    "figmaRow": 49,
    "sku": "ДИВ-003",
    "name": "Диван Бизнес Нью",
    "shortName": "Бизнес Нью",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "2100 × 540 × 770 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл (хром/",
    "materialNote": "Каркас: фанера, дерево; опоры: металл (хром/",
    "prices": {
      "1": 24200,
      "2": 26000,
      "3": 28600
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-biznes-nyu/1.jpg",
    "fitImage": "./images/catalog/divan-biznes-nyu/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-biznes-nyu/1.jpg",
      "./images/catalog/divan-biznes-nyu/2.jpg",
      "./images/catalog/divan-biznes-nyu/3.jpg",
      "./images/catalog/divan-biznes-nyu/4.jpg",
      "./images/catalog/divan-biznes-nyu/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -49,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-vostrikova",
    "alias": null,
    "figmaRow": 15,
    "sku": "СТО-010",
    "name": "Стол Вострикова",
    "shortName": "Вострикова",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (Х-образная опора)",
    "materialNote": "Материал каркаса: Металл (Х-образная опора).\nМатериал столешницы: ЛДСП / HPL (скругленная форма).\nЦвет столешницы: Дуб, Орех, Венге, Белый (палитра декоров).",
    "prices": {
      "1": 19290,
      "2": 21220,
      "3": 23530
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-vostrikova/1.jpg",
    "fitImage": "./images/catalog/stol-vostrikova/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-vostrikova/1.jpg",
      "./images/catalog/stol-vostrikova/2.jpg",
      "./images/catalog/stol-vostrikova/3.jpg",
      "./images/catalog/stol-vostrikova/4.jpg",
      "./images/catalog/stol-vostrikova/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-kvadr",
    "alias": null,
    "figmaRow": 61,
    "sku": "ДИВ-017",
    "name": "Кресло Квадр",
    "shortName": "Квадр",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "920 × 830 × 700 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево (со скрина); опоры: скрытые",
    "materialNote": "Каркас: фанера, дерево (со скрина); опоры: скрытые",
    "prices": {
      "1": 16300,
      "2": 17800,
      "3": 19600
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-kvadr/1.jpg",
    "fitImage": "./images/catalog/kreslo-kvadr/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-kvadr/1.jpg",
      "./images/catalog/kreslo-kvadr/2.jpg",
      "./images/catalog/kreslo-kvadr/3.jpg",
      "./images/catalog/kreslo-kvadr/4.jpg",
      "./images/catalog/kreslo-kvadr/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-toliks-s-loktyami",
    "alias": null,
    "figmaRow": 27,
    "sku": "СТУ-012",
    "name": "Стул Толикс с локтями",
    "shortName": "Толикс с локтями",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "460 × 520 × 730 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Металл RAL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл/черный глянец/серебро",
    "materialNote": "Металл/черный глянец/серебро",
    "prices": {
      "1": 3390,
      "2": 3800,
      "3": 4300
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-toliks-s-loktyami/1.jpg",
    "fitImage": "./images/catalog/stul-toliks-s-loktyami/1.jpg",
    "swatches": [
      {
        "name": "Чёрный муар",
        "hex": "#262629",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#7C8087",
        "cat": 2
      },
      {
        "name": "Молочный",
        "hex": "#E6E4E0",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#8B3A2B",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-toliks-s-loktyami/1.jpg",
      "./images/catalog/stul-toliks-s-loktyami/2.jpg",
      "./images/catalog/stul-toliks-s-loktyami/3.jpg",
      "./images/catalog/stul-toliks-s-loktyami/4.jpg",
      "./images/catalog/stul-toliks-s-loktyami/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-biznes",
    "alias": null,
    "figmaRow": 50,
    "sku": "ДИВ-003",
    "name": "Диван Бизнес",
    "shortName": "Бизнес",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1480 × 810 × 740 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл (хром/",
    "materialNote": "Каркас: фанера, дерево; опоры: металл (хром/",
    "prices": {
      "1": 18500,
      "2": 26000,
      "3": 28600
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-biznes/1.jpg",
    "fitImage": "./images/catalog/divan-biznes/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-biznes/1.jpg",
      "./images/catalog/divan-biznes/2.jpg",
      "./images/catalog/divan-biznes/3.jpg",
      "./images/catalog/divan-biznes/4.jpg",
      "./images/catalog/divan-biznes/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -49,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "classic-ov",
    "alias": null,
    "figmaRow": 16,
    "sku": "СТО-013",
    "name": "Стол Классик ОВ",
    "shortName": "Классик ОВ",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1200 × 800 × 740 мм",
    "seatHeight": "740 мм",
    "fabricLabel": "ЛДСП / HPL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (две стойки на общем овальном основании)",
    "materialNote": "Материал каркаса: Металл (две стойки на общем овальном основании).\nМатериал столешницы: ЛДСП / HPL.\nЦвет столешницы: Дуб бардолино, Орех, Венге, Черный, Белый (палитра декоров).",
    "prices": {
      "1": 14190,
      "2": 15900,
      "3": 17900
    },
    "defaultCat": 1,
    "image": "./images/catalog/classic-ov/1.jpg",
    "fitImage": "./images/catalog/classic-ov/1.jpg",
    "swatches": [
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#3E2F28",
        "cat": 2
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/classic-ov/1.jpg",
      "./images/catalog/classic-ov/2.jpg",
      "./images/catalog/classic-ov/3.jpg",
      "./images/catalog/classic-ov/4.jpg",
      "./images/catalog/classic-ov/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "hank",
    "alias": null,
    "figmaRow": 62,
    "sku": "ДИВ-019",
    "name": "Кресло Хэнк",
    "shortName": "Хэнк",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "890 × 960 × 700 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл (чёрный); накладки на подлокотники: дерево (дуб/натуральный);",
    "materialNote": "Каркас: металл (чёрный); накладки на подлокотники: дерево (дуб/натуральный);",
    "prices": {
      "1": 11400,
      "2": 17800,
      "3": 19400
    },
    "defaultCat": 1,
    "image": "./images/catalog/hank/1.jpg",
    "fitImage": "./images/catalog/hank/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/hank/1.jpg",
      "./images/catalog/hank/2.jpg",
      "./images/catalog/hank/3.jpg",
      "./images/catalog/hank/4.jpg",
      "./images/catalog/hank/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-dark",
    "alias": null,
    "figmaRow": 28,
    "sku": "СТУ-013",
    "name": "Стул Дарк",
    "shortName": "Дарк",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "530 × 600 × 730 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив дерева/Морилка «Старинный орех» / «Черный» / «Натуральный бук»",
    "materialNote": "Массив дерева/Морилка «Старинный орех» / «Черный» / «Натуральный бук»",
    "prices": {
      "1": 8200,
      "2": 9000,
      "3": 9900
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-dark/1.jpg",
    "fitImage": "./images/catalog/stul-dark/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-dark/1.jpg",
      "./images/catalog/stul-dark/2.jpg",
      "./images/catalog/stul-dark/3.jpg",
      "./images/catalog/stul-dark/4.jpg",
      "./images/catalog/stul-dark/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -113,
        424,
        424
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "savit",
    "alias": null,
    "figmaRow": 51,
    "sku": "ДИВ-005",
    "name": "Диван Савит",
    "shortName": "Савит",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1800 × 860 × 850 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл (хром/",
    "materialNote": "Каркас: фанера, дерево; опоры: металл (хром/",
    "prices": {
      "1": 23300,
      "2": 25800,
      "3": 29900
    },
    "defaultCat": 1,
    "image": "./images/catalog/savit/1.jpg",
    "fitImage": "./images/catalog/savit/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/savit/1.jpg",
      "./images/catalog/savit/2.jpg",
      "./images/catalog/savit/3.jpg",
      "./images/catalog/savit/4.jpg",
      "./images/catalog/savit/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stol-krak",
    "alias": null,
    "figmaRow": 77,
    "sku": "СТО-015",
    "name": "Стол Крак",
    "shortName": "Крак",
    "category": "Столы",
    "seatType": null,
    "specType": "table",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1000 × 1000 × 750 мм",
    "seatHeight": "750 мм",
    "fabricLabel": "ЛДСП / Металл",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл. Столешница: ЛДСП",
    "materialNote": "Каркас: металл. Столешница: ЛДСП",
    "prices": {
      "1": 13290,
      "2": 14900,
      "3": 16700
    },
    "defaultCat": 1,
    "image": "./images/catalog/stol-krak/1.jpg",
    "fitImage": "./images/catalog/stol-krak/1.jpg",
    "swatches": [
      {
        "name": "Белый матовый",
        "hex": "#F0EFEA",
        "cat": 1
      },
      {
        "name": "Чёрный матовый",
        "hex": "#222225",
        "cat": 2
      },
      {
        "name": "Натуральный дуб",
        "hex": "#C8A27A",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#7A5236",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stol-krak/1.jpg",
      "./images/catalog/stol-krak/2.jpg",
      "./images/catalog/stol-krak/3.jpg",
      "./images/catalog/stol-krak/4.jpg",
      "./images/catalog/stol-krak/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 24.0,
    "cargoM3": 0.28
  },
  {
    "id": "kreslo-kub",
    "alias": null,
    "figmaRow": 63,
    "sku": "ДИВ-021",
    "name": "Кресло Куб",
    "shortName": "Куб",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "800 × 800 × 700 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл, покрытие «золото» (открытая рама);",
    "materialNote": "Каркас: металл, покрытие «золото» (открытая рама);",
    "prices": {
      "1": 21700,
      "2": 23200,
      "3": 25500
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-kub/1.jpg",
    "fitImage": "./images/catalog/kreslo-kub/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-kub/1.jpg",
      "./images/catalog/kreslo-kub/2.jpg",
      "./images/catalog/kreslo-kub/3.jpg",
      "./images/catalog/kreslo-kub/4.jpg",
      "./images/catalog/kreslo-kub/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "stul-napoleon",
    "alias": null,
    "figmaRow": 29,
    "sku": "СТУ-014",
    "name": "Стул Наполеон",
    "shortName": "Наполеон",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "400 × 460 × 900 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив дерева/Белый / Натуральное дерево / Черный / Золотой / Серебро",
    "materialNote": "Массив дерева/Белый / Натуральное дерево / Черный / Золотой / Серебро",
    "prices": {
      "1": 11190,
      "2": 12500,
      "3": 14100
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-napoleon/1.jpg",
    "fitImage": "./images/catalog/stul-napoleon/1.jpg",
    "swatches": [
      {
        "name": "Молочный",
        "hex": "#F0EEE9",
        "cat": 1
      },
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#6E4A32",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#2B2624",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-napoleon/1.jpg",
      "./images/catalog/stul-napoleon/2.jpg",
      "./images/catalog/stul-napoleon/3.jpg",
      "./images/catalog/stul-napoleon/4.jpg",
      "./images/catalog/stul-napoleon/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-duplet",
    "alias": null,
    "figmaRow": 52,
    "sku": "ДИВ-006",
    "name": "Диван Дуплет",
    "shortName": "Дуплет",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1800 × 780 × 900 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "\"Материал каркаса дерево",
    "materialNote": "\"Материал каркаса дерево \nМатериал ножек: бук",
    "prices": {
      "1": 25200,
      "2": 28000,
      "3": 32700
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-duplet/1.jpg",
    "fitImage": "./images/catalog/divan-duplet/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-duplet/1.jpg",
      "./images/catalog/divan-duplet/2.jpg",
      "./images/catalog/divan-duplet/3.jpg",
      "./images/catalog/divan-duplet/4.jpg",
      "./images/catalog/divan-duplet/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "kreslo-konnor",
    "alias": null,
    "figmaRow": 64,
    "sku": "ДИВ-022",
    "name": "Кресло Коннор",
    "shortName": "Коннор",
    "category": "Кресла",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "760 × 810 × 780 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл, чёрный муар (открытые салазки); накладки на подлокотники: дерево/металл под орех;",
    "materialNote": "Каркас: металл, чёрный муар (открытые салазки); накладки на подлокотники: дерево/металл под орех;",
    "prices": {
      "1": 14800,
      "2": 31800,
      "3": 34400
    },
    "defaultCat": 1,
    "image": "./images/catalog/kreslo-konnor/1.jpg",
    "fitImage": "./images/catalog/kreslo-konnor/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/kreslo-konnor/1.jpg",
      "./images/catalog/kreslo-konnor/2.jpg",
      "./images/catalog/kreslo-konnor/3.jpg",
      "./images/catalog/kreslo-konnor/4.jpg",
      "./images/catalog/kreslo-konnor/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -59,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 13.5,
    "cargoM3": 0.32
  },
  {
    "id": "rikko",
    "alias": null,
    "figmaRow": 30,
    "sku": "СТУ-015",
    "name": "Стул Рикко",
    "shortName": "Рикко",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "wood-chair",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "540 × 690 × 720 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Массив бука",
    "defaultSwatchIdx": 0,
    "frameSpec": "Массив бука/старинный орех",
    "materialNote": "Массив бука/старинный орех",
    "prices": {
      "1": 9590,
      "2": 10700,
      "3": 12100
    },
    "defaultCat": 1,
    "image": "./images/catalog/rikko/1.jpg",
    "fitImage": "./images/catalog/rikko/1.jpg",
    "swatches": [
      {
        "name": "Дуб натуральный",
        "hex": "#C59E74",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#7C5338",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#463227",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#262423",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/rikko/1.jpg",
      "./images/catalog/rikko/2.jpg",
      "./images/catalog/rikko/3.jpg",
      "./images/catalog/rikko/4.jpg",
      "./images/catalog/rikko/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-garda-s-ekranom",
    "alias": null,
    "figmaRow": 53,
    "sku": "ДИВ-008",
    "name": "Диван Гарда с экраном",
    "shortName": "Гарда с экраном",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1600 × 780 × 1010 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл",
    "materialNote": "Каркас: фанера, дерево; опоры: металл",
    "prices": {
      "1": 22400,
      "2": 24900,
      "3": 29000
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-garda-s-ekranom/1.jpg",
    "fitImage": "./images/catalog/divan-garda-s-ekranom/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-garda-s-ekranom/1.jpg",
      "./images/catalog/divan-garda-s-ekranom/2.jpg",
      "./images/catalog/divan-garda-s-ekranom/3.jpg",
      "./images/catalog/divan-garda-s-ekranom/4.jpg",
      "./images/catalog/divan-garda-s-ekranom/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stul-roza",
    "alias": null,
    "figmaRow": 31,
    "sku": "СТУ-016",
    "name": "Стул Роза",
    "shortName": "Роза",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "540 × 600 × 810 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (черный матовый) — RAL 9005",
    "materialNote": "Металл (черный матовый) — RAL 9005.",
    "prices": {
      "1": 13700,
      "2": 14700,
      "3": 16200
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-roza/1.jpg",
    "fitImage": "./images/catalog/stul-roza/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-roza/1.jpg",
      "./images/catalog/stul-roza/2.jpg",
      "./images/catalog/stul-roza/3.jpg",
      "./images/catalog/stul-roza/4.jpg",
      "./images/catalog/stul-roza/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -66,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-prit",
    "alias": null,
    "figmaRow": 54,
    "sku": "ДИВ-009",
    "name": "Диван Прит",
    "shortName": "Прит",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1350 × 760 × 740 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево; опоры: металл",
    "materialNote": "Каркас: фанера, дерево; опоры: металл",
    "prices": {
      "1": 28200,
      "2": 30000,
      "3": 33000
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-prit/1.jpg",
    "fitImage": "./images/catalog/divan-prit/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-prit/1.jpg",
      "./images/catalog/divan-prit/2.jpg",
      "./images/catalog/divan-prit/3.jpg",
      "./images/catalog/divan-prit/4.jpg",
      "./images/catalog/divan-prit/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stul-kyavari",
    "alias": null,
    "figmaRow": 32,
    "sku": "СТУ-017",
    "name": "Стул Кьявари",
    "shortName": "Кьявари",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "460 × 440 × 910 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Поликарбонат",
    "defaultSwatchIdx": 0,
    "frameSpec": "Поликарбонат / Ударопрочный пластик/прозрачный",
    "materialNote": "Поликарбонат / Ударопрочный пластик/прозрачный",
    "prices": {
      "1": 5490,
      "2": 6100,
      "3": 6900
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-kyavari/1.jpg",
    "fitImage": "./images/catalog/stul-kyavari/1.jpg",
    "swatches": [
      {
        "name": "Молочный",
        "hex": "#EAECEF",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D6C4A8",
        "cat": 2
      },
      {
        "name": "Серый графит",
        "hex": "#8C8F96",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#2B2B2E",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-kyavari/1.jpg",
      "./images/catalog/stul-kyavari/2.jpg",
      "./images/catalog/stul-kyavari/3.jpg",
      "./images/catalog/stul-kyavari/4.jpg",
      "./images/catalog/stul-kyavari/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -54,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-oregon",
    "alias": null,
    "figmaRow": 55,
    "sku": "ДИВ-010",
    "name": "Диван Орегон",
    "shortName": "Орегон",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1400 × 750 × 810 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металлическая рама (чёрный/графит); обивка: базовая ткань/экокожа (коричнево-серый оттенок), по продажам — велюр Furla",
    "materialNote": "Каркас: металлическая рама (чёрный/графит); обивка: базовая ткань/экокожа (коричнево-серый оттенок), по продажам — велюр Furla",
    "prices": {
      "1": 21500,
      "2": 23000,
      "3": 25600
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-oregon/1.jpg",
    "fitImage": "./images/catalog/divan-oregon/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#4A5248",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-oregon/1.jpg",
      "./images/catalog/divan-oregon/2.jpg",
      "./images/catalog/divan-oregon/3.jpg",
      "./images/catalog/divan-oregon/4.jpg",
      "./images/catalog/divan-oregon/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -36,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stul-toliks-barnyy",
    "alias": null,
    "figmaRow": 33,
    "sku": "СТУ-018",
    "name": "Стул Толикс барный",
    "shortName": "Толикс барный",
    "category": "Стулья",
    "seatType": "bar",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "430 × 430 × 970 мм",
    "seatHeight": "750 мм",
    "fabricLabel": "Металл RAL",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (сталь) с глянцевым порошковым покрытием./Черный глянец / Белый глянец / Красный глянец",
    "materialNote": "Металл (сталь) с глянцевым порошковым покрытием./Черный глянец / Белый глянец / Красный глянец",
    "prices": {
      "1": 7190,
      "2": 8100,
      "3": 9100
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-toliks-barnyy/1.jpg",
    "fitImage": "./images/catalog/stul-toliks-barnyy/1.jpg",
    "swatches": [
      {
        "name": "Чёрный муар",
        "hex": "#262629",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#7C8087",
        "cat": 2
      },
      {
        "name": "Молочный",
        "hex": "#E6E4E0",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#8B3A2B",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-toliks-barnyy/1.jpg",
      "./images/catalog/stul-toliks-barnyy/2.jpg",
      "./images/catalog/stul-toliks-barnyy/3.jpg",
      "./images/catalog/stul-toliks-barnyy/4.jpg",
      "./images/catalog/stul-toliks-barnyy/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -53,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-khenk",
    "alias": null,
    "figmaRow": 66,
    "sku": "ДИВ-018",
    "name": "Диван Хэнк",
    "shortName": "Хэнк",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": true,
    "hasPassport": true,
    "dims": "1800 × 960 × 700 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: металл (чёрный); накладки на подлокотники: дерево (дуб/натуральный);",
    "materialNote": "Каркас: металл (чёрный); накладки на подлокотники: дерево (дуб/натуральный);",
    "prices": {
      "1": 11400,
      "2": 17800,
      "3": 19400
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-khenk/1.jpg",
    "fitImage": "./images/catalog/divan-khenk/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-khenk/1.jpg",
      "./images/catalog/divan-khenk/2.jpg",
      "./images/catalog/divan-khenk/3.jpg",
      "./images/catalog/divan-khenk/4.jpg",
      "./images/catalog/divan-khenk/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -48,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stul-vente",
    "alias": null,
    "figmaRow": 34,
    "sku": "СТУ-019",
    "name": "Стул Венте",
    "shortName": "Венте",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "560 × 600 × 790 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Рогожка Practik",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл (RAL 9005 — черный матовый)",
    "materialNote": "Металл (RAL 9005 — черный матовый)",
    "prices": {
      "1": 9200,
      "2": 10000,
      "3": 11100
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-vente/1.jpg",
    "fitImage": "./images/catalog/stul-vente/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#CFC7BC",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#8E877E",
        "cat": 2
      },
      {
        "name": "Шалфей / Хвоя",
        "hex": "#5A6355",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#38383B",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-vente/1.jpg",
      "./images/catalog/stul-vente/2.jpg",
      "./images/catalog/stul-vente/3.jpg",
      "./images/catalog/stul-vente/4.jpg",
      "./images/catalog/stul-vente/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -63,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-strayp",
    "alias": null,
    "figmaRow": 67,
    "sku": "ДИВ-024",
    "name": "Диван Страйп",
    "shortName": "Страйп",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1200 × 650 × 1000 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: бук. Вставки: ЛДСП",
    "materialNote": "Каркас: бук. Вставки: ЛДСП",
    "prices": {
      "1": 23200,
      "2": 25000,
      "3": 27500
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-strayp/1.jpg",
    "fitImage": "./images/catalog/divan-strayp/1.jpg",
    "swatches": [
      {
        "name": "Глубокий синий",
        "hex": "#1F438C",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D4CEC5",
        "cat": 2
      },
      {
        "name": "Оливковый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-strayp/1.jpg",
      "./images/catalog/divan-strayp/2.jpg",
      "./images/catalog/divan-strayp/3.jpg",
      "./images/catalog/divan-strayp/4.jpg",
      "./images/catalog/divan-strayp/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "stul-gabana",
    "alias": null,
    "figmaRow": 36,
    "sku": "СТУ-025",
    "name": "Стул Габана",
    "shortName": "Габана",
    "category": "Стулья",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": true,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "580 × 570 × 780 мм",
    "seatHeight": "460 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Металл/Черный глянец",
    "materialNote": "Металл/Черный глянец",
    "prices": {
      "1": 5600,
      "2": 6500,
      "3": 7400
    },
    "defaultCat": 1,
    "image": "./images/catalog/stul-gabana/1.jpg",
    "fitImage": "./images/catalog/stul-gabana/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#D4CEC5",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#5C6470",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/stul-gabana/1.jpg",
      "./images/catalog/stul-gabana/2.jpg",
      "./images/catalog/stul-gabana/3.jpg",
      "./images/catalog/stul-gabana/4.jpg",
      "./images/catalog/stul-gabana/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        0,
        -24,
        329,
        329
      ],
      [
        0,
        -51,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 7.4,
    "cargoM3": 0.21
  },
  {
    "id": "divan-sofiya",
    "alias": null,
    "figmaRow": 69,
    "sku": "ДИВ-026",
    "name": "Диван София",
    "shortName": "София",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1200 × 650 × 1000 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Жаккард",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: дерево",
    "materialNote": "Каркас: дерево",
    "prices": {
      "1": 20000,
      "2": 21500,
      "3": 23600
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-sofiya/1.jpg",
    "fitImage": "./images/catalog/divan-sofiya/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#3A3A3D",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#C89B3C",
        "cat": 2
      },
      {
        "name": "Глубокий синий",
        "hex": "#2A4B7C",
        "cat": 2
      },
      {
        "name": "Графит",
        "hex": "#D4CEC5",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-sofiya/1.jpg",
      "./images/catalog/divan-sofiya/2.jpg",
      "./images/catalog/divan-sofiya/3.jpg",
      "./images/catalog/divan-sofiya/4.jpg",
      "./images/catalog/divan-sofiya/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "divan-froza",
    "alias": null,
    "figmaRow": 70,
    "sku": "ДИВ-027",
    "name": "Диван Фроза",
    "shortName": "Фроза",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "2020 × 780 × 780 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево, металл",
    "materialNote": "Каркас: фанера, дерево, металл",
    "prices": {
      "1": 22800,
      "2": 25500,
      "3": 28200
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-froza/1.jpg",
    "fitImage": "./images/catalog/divan-froza/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#686B70",
        "cat": 1
      },
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-froza/1.jpg",
      "./images/catalog/divan-froza/2.jpg",
      "./images/catalog/divan-froza/3.jpg",
      "./images/catalog/divan-froza/4.jpg",
      "./images/catalog/divan-froza/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "divan-kudri",
    "alias": null,
    "figmaRow": 71,
    "sku": "ДИВ-028",
    "name": "Диван Кудри",
    "shortName": "Кудри",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1800 × 710 × 890 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: дерево",
    "materialNote": "Каркас: дерево",
    "prices": {
      "1": 25300,
      "2": 27700,
      "3": 30500
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-kudri/1.jpg",
    "fitImage": "./images/catalog/divan-kudri/1.jpg",
    "swatches": [
      {
        "name": "Глубокий синий",
        "hex": "#6A357A",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D4CEC5",
        "cat": 2
      },
      {
        "name": "Оливковый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-kudri/1.jpg",
      "./images/catalog/divan-kudri/2.jpg",
      "./images/catalog/divan-kudri/3.jpg",
      "./images/catalog/divan-kudri/4.jpg",
      "./images/catalog/divan-kudri/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "divan-mello",
    "alias": null,
    "figmaRow": 72,
    "sku": "ДИВ-029",
    "name": "Диван Мелло",
    "shortName": "Мелло",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1200 × 650 × 1000 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Велюр Velutto",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево",
    "materialNote": "Каркас: фанера, дерево",
    "prices": {
      "1": 29000,
      "2": 30500,
      "3": 33500
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-mello/1.jpg",
    "fitImage": "./images/catalog/divan-mello/1.jpg",
    "swatches": [
      {
        "name": "Тёмный графит",
        "hex": "#6E1926",
        "cat": 1
      },
      {
        "name": "Базовый серый",
        "hex": "#D4CEC5",
        "cat": 2
      },
      {
        "name": "Оливковый",
        "hex": "#6E7664",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#323033",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-mello/1.jpg",
      "./images/catalog/divan-mello/2.jpg",
      "./images/catalog/divan-mello/3.jpg",
      "./images/catalog/divan-mello/4.jpg",
      "./images/catalog/divan-mello/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "divan-prosto",
    "alias": null,
    "figmaRow": 74,
    "sku": "ДИВ-031",
    "name": "Диван Просто",
    "shortName": "Просто",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1200 × 780 × 780 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: ЛДСП, металл",
    "materialNote": "Каркас: ЛДСП, металл",
    "prices": {
      "1": 33200,
      "2": 35000,
      "3": 38500
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-prosto/1.jpg",
    "fitImage": "./images/catalog/divan-prosto/1.jpg",
    "swatches": [
      {
        "name": "Светлый тон",
        "hex": "#565356",
        "cat": 1
      },
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-prosto/1.jpg",
      "./images/catalog/divan-prosto/2.jpg",
      "./images/catalog/divan-prosto/3.jpg",
      "./images/catalog/divan-prosto/4.jpg",
      "./images/catalog/divan-prosto/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  },
  {
    "id": "divan-d26",
    "alias": null,
    "figmaRow": 75,
    "sku": "ДИВ-032",
    "name": "Диван Д26",
    "shortName": "Д26",
    "category": "Диваны",
    "seatType": "dining",
    "specType": "upholstered",
    "has3d": false,
    "hasBlueprint": false,
    "hasPassport": false,
    "dims": "1700 × 750 × 700 мм",
    "seatHeight": "450 мм",
    "fabricLabel": "Экокожа Fiji",
    "defaultSwatchIdx": 0,
    "frameSpec": "Каркас: фанера, дерево, металл",
    "materialNote": "Каркас: фанера, дерево, металл",
    "prices": {
      "1": 43100,
      "2": 45500,
      "3": 50000
    },
    "defaultCat": 1,
    "image": "./images/catalog/divan-d26/1.jpg",
    "fitImage": "./images/catalog/divan-d26/1.jpg",
    "swatches": [
      {
        "name": "Тёплый орех",
        "hex": "#A64B17",
        "cat": 1
      },
      {
        "name": "Тёплый орех",
        "hex": "#6B4433",
        "cat": 2
      },
      {
        "name": "Тёмный графит",
        "hex": "#2F2C2B",
        "cat": 2
      },
      {
        "name": "Тёплый орех",
        "hex": "#A9896C",
        "cat": 3
      }
    ],
    "angles": [
      "./images/catalog/divan-d26/1.jpg",
      "./images/catalog/divan-d26/2.jpg",
      "./images/catalog/divan-d26/3.jpg",
      "./images/catalog/divan-d26/4.jpg",
      "./images/catalog/divan-d26/5.jpg"
    ],
    "angleCrops": [
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        310,
        310
      ],
      [
        10,
        -26,
        309,
        310
      ],
      [
        0,
        -36,
        329,
        329
      ],
      [
        0,
        -71,
        329,
        329
      ]
    ],
    "angleLabels": [
      "Ракурс 3/4",
      "Вид спереди",
      "Вид сзади",
      "Деталь вблизи",
      "В интерьере"
    ],
    "stockQty": 16,
    "leadDays": 16,
    "weightKg": 38.0,
    "cargoM3": 0.88
  }
];

export function findProduct(idOrAlias) {
  return (
    PRODUCTS.find((p) => p.id === idOrAlias || p.alias === idOrAlias) || PRODUCTS[0]
  );
}

// Блок 08 — Готовые подборки под формат зала (по паттерну IKEA Shop the Room)
export const CURATED_SETS = [
  {
    id: 'evening-restaurant',
    category: 'Рестораны',
    title: 'Вечерний ресторан',
    seatsBadge: 'На 60 посадочных мест',
    leadBadge: '18 раб. дней',
    subtitle: '44 предмета в комплекте · основной зал и мягкая зона',
    image: './images/interior-evening-lounge.jpg',
    pins: [
      { x: 29, y: 55, productId: 'k120', label: 'Кресло К120 · 24 900 ₽' },
      { x: 72, y: 52, productId: 'golum', label: 'Диван Голум · 54 000 ₽', defaultOpen: true },
      { x: 52, y: 72, productId: 'allen', label: 'Стол Аллен · 26 500 ₽' },
    ],
    items: [
      { productId: 'k120', qty: 24, fabricCat: 1, swatchName: 'Сливочное букле', swatchHex: '#ECE8E1' },
      { productId: 'golum', qty: 8, fabricCat: 1, swatchName: 'Хвойный велюр', swatchHex: '#2D4732' },
      { productId: 'allen', qty: 12, fabricCat: 1, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'coffee-bistro',
    category: 'Кофейни и бистро',
    title: 'Кофейня и бистро',
    seatsBadge: 'На 30 посадочных мест',
    leadBadge: '14 раб. дней',
    subtitle: '30 предметов в комплекте · светлая дневная посадка',
    image: './images/interior-cafe-bistro.jpg',
    pins: [
      { x: 74, y: 55, productId: 'dolce', label: 'Полукресло Дольче · 18 200 ₽', defaultOpen: true },
      { x: 16, y: 61, productId: 'teo', label: 'Стул Тео · 21 400 ₽' },
      { x: 35, y: 58, productId: 'sona', label: 'Стол Сона · 28 900 ₽' },
    ],
    items: [
      { productId: 'dolce', qty: 16, fabricCat: 2, swatchName: 'Эспрессо', swatchHex: '#4B364C' },
      { productId: 'teo', qty: 6, fabricCat: 3, swatchName: 'Серый и дуб', swatchHex: '#71727A' },
      { productId: 'sona', qty: 8, fabricCat: 1, swatchName: 'Дуб и чёрный', swatchHex: '#A78767' },
    ],
  },
  {
    id: 'hotel-lobby-set',
    category: 'Отели и лобби',
    title: 'Лобби и зона завтраков отеля',
    seatsBadge: 'На 48 посадочных мест',
    leadBadge: '20 раб. дней',
    subtitle: '36 предметов · износостойкие ткани 75 000 циклов',
    image: './images/interior-hotel-lobby.jpg',
    pins: [
      { x: 34, y: 62, productId: 'pong', label: 'Кресло Понг · 25 400 ₽', defaultOpen: true },
      { x: 68, y: 56, productId: 'felini', label: 'Диван Фелини · 49 800 ₽' },
      { x: 50, y: 74, productId: 'allen', label: 'Стол Аллен · 26 500 ₽' },
    ],
    items: [
      { productId: 'pong', qty: 18, fabricCat: 2, swatchName: 'Шалфейное букле', swatchHex: '#96A685' },
      { productId: 'felini', qty: 6, fabricCat: 2, swatchName: 'Тёплый песок', swatchHex: '#C7B5A7' },
      { productId: 'allen', qty: 12, fabricCat: 1, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'wine-lounge-set',
    category: 'Бары и лаунж',
    title: 'Камерный винный бар',
    seatsBadge: 'На 36 посадочных мест',
    leadBadge: '16 раб. дней',
    subtitle: '28 предметов · тёмный каркас и глубокая вечерняя посадка',
    image: './images/evening-restaurant-candle.jpg',
    pins: [
      { x: 38, y: 60, productId: 'hank', label: 'Кресло Хэнк · 23 800 ₽', defaultOpen: true },
      { x: 72, y: 54, productId: 'savit', label: 'Диван Савит · 51 200 ₽' },
      { x: 55, y: 72, productId: 'classic-ov', label: 'Стол Классик ОВ · 31 400 ₽' },
    ],
    items: [
      { productId: 'hank', qty: 14, fabricCat: 2, swatchName: 'Тёмный графит', swatchHex: '#38363A' },
      { productId: 'savit', qty: 4, fabricCat: 2, swatchName: 'Антрацит', swatchHex: '#333438' },
      { productId: 'classic-ov', qty: 10, fabricCat: 1, swatchName: 'Светлый дуб', swatchHex: '#D2B48C' },
    ],
  },
];

// Все 10 реализованных проектов (асимметричная сетка 2/3 + 1/3 → 1/3 + 2/3 со страницы 1470:615)
export const PROJECTS = [
  {
    id: 'terrace',
    num: '01',
    title: 'Ресторан «Терраса»',
    shortTitle: 'Терраса',
    city: 'Москва',
    type: 'Рестораны',
    badge: 'Ресторан',
    area: '280 м² · 120 мест',
    seats: '120 мест',
    leadTime: '24 рабочих дня',
    heroMeta: 'Москва · 120 мест · 24 рабочих дня',
    metrics: '120 мест · 24 раб. дня',
    volume: '64 предмета: кресла, диваны и столы',
    designer: 'Анна Соколова · бюро «Форма»',
    designerName: 'Анна Соколова',
    designerStudio: 'Архитектурное бюро «Форма» · Москва',
    designerInitials: 'АС',
    designerQuote:
      '«Для вечернего зала „Террасы“ нам нужны были глубокие диваны и полукресла в светлом букле, которые выдержат плотную пятничную посадку и не потеряют вид от пролитого вина. Команда Dizio собрала пилотный образец за 5 дней, точно попала в оттенок шпона под наш паркет и привезла все 64 предмета одной машиной в день монтажа.»',
    summary:
      'Укомплектовали основной зал и мягкую зону одним заказом: 42 кресла К120, 10 диванов Голум и 12 столов Аллен.',
    image: './images/interior-evening-lounge.jpg',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'k120', qty: 42, fabricCat: 2, swatchName: 'Сливочное букле', swatchHex: '#ECE8E1' },
      { productId: 'golum', qty: 10, fabricCat: 2, swatchName: 'Хвойный велюр', swatchHex: '#2D4732' },
      { productId: 'allen', qty: 12, fabricCat: 1, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'botanika',
    num: '02',
    title: 'Бистро «Ботаника»',
    shortTitle: 'Ботаника',
    city: 'Казань',
    type: 'Кофейни и бистро',
    badge: 'Бистро',
    area: '140 м² · 48 мест',
    seats: '48 мест',
    leadTime: '20 рабочих дней',
    heroMeta: 'Казань · 48 мест · 20 рабочих дней',
    metrics: '48 мест · 20 дней',
    volume: '38 предметов: полукресла, стулья и столы',
    designer: 'Марат Валеев · студия «Линия»',
    designerName: 'Марат Валеев',
    designerStudio: 'Студия интерьера «Линия» · Казань',
    designerInitials: 'МВ',
    designerQuote:
      '«В дневном бистро столы сдвигают по несколько раз за смену. Полукресла Дольче на шиповом буковом каркасе встали идеально под высоту столов 750 мм и приехали без единой задержки.»',
    summary:
      'Стулья из массива бука и компактные столы HPL под плотный дневной поток.',
    image: './images/v3/hero-left-boucle.png',
    beforeImage: './images/chair-walnut-bistro.jpg',
    kit: [
      { productId: 'dolce', qty: 22, fabricCat: 2, swatchName: 'Эспрессо', swatchHex: '#4B364C' },
      { productId: 'teo', qty: 8, fabricCat: 1, swatchName: 'Серый и дуб', swatchHex: '#71727A' },
      { productId: 'sona', qty: 8, fabricCat: 1, swatchName: 'Дуб и чёрный', swatchHex: '#A78767' },
    ],
  },
  {
    id: 'atrium',
    num: '03',
    title: 'Отель «Атриум 4*»',
    shortTitle: 'Атриум 4*',
    city: 'Сочи',
    type: 'Отели',
    badge: 'Отель',
    area: '320 м² · 86 мест',
    seats: '86 мест',
    leadTime: '26 рабочих дней',
    heroMeta: 'Сочи · 86 мест · 26 рабочих дней',
    metrics: '86 мест · 26 дней',
    volume: '52 предмета для лобби и зоны завтраков',
    designer: 'Елена Громова · бюро «Атриум»',
    designerName: 'Елена Громова',
    designerStudio: 'Бюро «Атриум» · Сочи',
    designerInitials: 'ЕГ',
    designerQuote:
      '«Лобби курортного отеля работает круглосуточно. Выбрали плотные ткани 3 категории на 75 000 циклов — после высокого сезона мебель выглядит как в день открытия.»',
    summary:
      'Лобби и зона завтраков: износостойкие кресла и диваны под поток 24/7.',
    image: './images/interior-hotel-lobby.jpg',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'pong', qty: 28, fabricCat: 3, swatchName: 'Шалфейное букле', swatchHex: '#96A685' },
      { productId: 'felini', qty: 12, fabricCat: 3, swatchName: 'Тёплый песок', swatchHex: '#C7B5A7' },
      { productId: 'allen', qty: 12, fabricCat: 2, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'white-hall',
    num: '04',
    title: 'Ресторан «Светлый зал»',
    shortTitle: 'Светлый зал',
    city: 'Петербург',
    type: 'Рестораны',
    badge: 'Ресторан',
    area: '210 м² · 54 места',
    seats: '54 места',
    leadTime: '18 рабочих дней',
    heroMeta: 'Петербург · 54 места · 18 рабочих дней',
    metrics: '54 места · 18 раб. дней',
    volume: '44 предмета: полукресла букле и круглые столы',
    designer: 'Дарья Белова · студия «Контур»',
    designerName: 'Дарья Белова',
    designerStudio: 'Студия «Контур» · Санкт-Петербург',
    designerInitials: 'ДБ',
    designerQuote:
      '«Заказчик переживал за молочное букле в основном зале. Ткань Easy Clean сняла все вопросы на первой же проверке с эспрессо и красным вином.»',
    summary:
      'Мягкие полукресла в светлом букле с защитой Easy Clean от пятен вина и кофе и круглые столы на рифлёных опорах.',
    image: './images/interior-white-boucle-hall.jpg',
    beforeImage: './images/v3/wine-boucle.png',
    kit: [
      { productId: 'k120', qty: 28, fabricCat: 2, swatchName: 'Сливочное букле', swatchHex: '#ECE8E1' },
      { productId: 'felini', qty: 4, fabricCat: 2, swatchName: 'Тёплый песок', swatchHex: '#C7B5A7' },
      { productId: 'allen', qty: 12, fabricCat: 1, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'vecher',
    num: '05',
    title: 'Винный бар «Вечер»',
    shortTitle: 'Вечер',
    city: 'Москва',
    type: 'Бары и лаунж',
    badge: 'Бар и лаунж',
    area: '190 м² · 68 мест',
    seats: '68 мест',
    leadTime: '22 рабочих дня',
    heroMeta: 'Москва · 68 мест · 22 рабочих дня',
    metrics: '68 мест · 22 раб. дня',
    volume: '48 предметов для вечернего зала и барной линии',
    designer: 'Илья Морозов · бюро «Среда»',
    designerName: 'Илья Морозов',
    designerStudio: 'Бюро «Среда» · Москва',
    designerInitials: 'ИМ',
    designerQuote:
      '«Искали глубокий матовый велюр без лишнего блеска и точную тонировку дерева под винные стеллажи. Попали в цвет с первого выкраса.»',
    summary:
      'Глубокие бархатные полукресла в тёплом коньячном велюре и столы для вечерней камерной посадки.',
    image: './images/evening-restaurant-candle.jpg',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'hank', qty: 24, fabricCat: 3, swatchName: 'Коньячный велюр', swatchHex: '#8F5B3C' },
      { productId: 'teo-bar', qty: 10, fabricCat: 2, swatchName: 'Графит и венге', swatchHex: '#2E2A2D' },
      { productId: 'sona', qty: 14, fabricCat: 2, swatchName: 'Чёрный муар', swatchHex: '#232326' },
    ],
  },
  {
    id: 'boucle-gastro',
    num: '06',
    title: 'Гастробар «Букле»',
    shortTitle: 'Букле',
    city: 'Екатеринбург',
    type: 'Рестораны',
    badge: 'Ресторан',
    area: '130 м² · 36 мест',
    seats: '36 мест',
    leadTime: '16 рабочих дней',
    heroMeta: 'Екатеринбург · 36 мест · 16 рабочих дней',
    metrics: '36 мест · 16 дней',
    volume: '26 предметов: радиусные диваны и столы',
    designer: 'Ксения Орлова · «Форма+»',
    designerName: 'Ксения Орлова',
    designerStudio: 'Студия «Форма+» · Екатеринбург',
    designerInitials: 'КО',
    designerQuote:
      '«Сделали радиусные диваны точно по шаблону эркерных окон зала — встали без единого зазора при монтаже в Екатеринбурге.»',
    summary:
      'Радиусные диваны по чертежам дизайнера под эркерные окна зала.',
    image: './images/v3/proj-boucle.png',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'savit', qty: 8, fabricCat: 2, swatchName: 'Тёплый кашемир', swatchHex: '#BFA78E' },
      { productId: 'k120', qty: 10, fabricCat: 2, swatchName: 'Сливочное букле', swatchHex: '#ECE8E1' },
      { productId: 'allen', qty: 8, fabricCat: 1, swatchName: 'Дуб натуральный', swatchHex: '#C9A477' },
    ],
  },
  {
    id: 'utro',
    num: '07',
    title: 'Кофейня «Утро»',
    shortTitle: 'Утро',
    city: 'Краснодар',
    type: 'Кофейни и бистро',
    badge: 'Кофейня',
    area: '95 м² · 32 места',
    seats: '32 места',
    leadTime: '14 рабочих дней',
    heroMeta: 'Краснодар · 32 места · 14 рабочих дней',
    metrics: '32 места · 14 дней',
    volume: '28 предметов из наличия со склада',
    designer: 'Полина Савина · студия «Свет»',
    designerName: 'Полина Савина',
    designerStudio: 'Студия «Свет» · Краснодар',
    designerInitials: 'ПС',
    designerQuote:
      '«Сроки поджимали к открытию террасы — Dizio отгрузили партию за 14 рабочих дней за счёт готового задела каркасов.»',
    summary:
      'Светлые стулья и круглые столы из натурального дерева для утренней посадки.',
    image: './images/v3/proj-utro.png',
    beforeImage: './images/interior-cafe-bistro.jpg',
    kit: [
      { productId: 'monti', qty: 20, fabricCat: 2, swatchName: 'Молочный и венге', swatchHex: '#EAE5DD' },
      { productId: 'allen', qty: 8, fabricCat: 1, swatchName: 'Светлый ясень', swatchHex: '#E6DBC9' },
    ],
  },
  {
    id: 'sosny',
    num: '08',
    title: 'Загородный клуб «Сосны»',
    shortTitle: 'Сосны',
    city: 'Подмосковье',
    type: 'Рестораны',
    badge: 'Ресторан и спа',
    area: '360 м² · 94 места',
    seats: '94 места',
    leadTime: '25 рабочих дней',
    heroMeta: 'Подмосковье · 94 места · 25 рабочих дней',
    metrics: '94 места · 25 раб. дней',
    volume: '74 предмета для панорамного зала и каминной гостиной',
    designer: 'Роман Ковалёв · архитектурное бюро «Север»',
    designerName: 'Роман Ковалёв',
    designerStudio: 'Архитектурное бюро «Север» · Москва',
    designerInitials: 'РК',
    designerQuote:
      '«Удобно, что и ресторанную посадку, и глубокие лаунж-диваны у камина заказали на одном производстве в единой палитре дуба и тканей.»',
    summary:
      'Комплексная поставка мягких диванов, лаунж-кресел и обеденных столов в панорамный ресторан и каминную гостиную клуба.',
    image: './images/interior-cafe-bistro.jpg',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'golum', qty: 12, fabricCat: 2, swatchName: 'Молочное букле', swatchHex: '#E6E0D6' },
      { productId: 'pong', qty: 40, fabricCat: 2, swatchName: 'Шалфейное букле', swatchHex: '#96A685' },
      { productId: 'classic-ov', qty: 22, fabricCat: 1, swatchName: 'Светлый дуб', swatchHex: '#D2B48C' },
    ],
  },
  {
    id: 'most',
    num: '09',
    title: 'Брассерия «Мост»',
    shortTitle: 'Мост',
    city: 'Нижний Новгород',
    type: 'Рестораны',
    badge: 'Ресторан',
    area: '230 м² · 76 мест',
    seats: '76 мест',
    leadTime: '21 рабочий день',
    heroMeta: 'Нижний Новгород · 76 мест · 21 рабочий день',
    metrics: '76 мест · 21 раб. день',
    volume: '58 предметов: стулья с переплётом, диваны и столы',
    designer: 'Вера Никитина · студия «Берег»',
    designerName: 'Вера Никитина',
    designerStudio: 'Студия «Берег» · Нижний Новгород',
    designerInitials: 'ВН',
    designerQuote:
      '«Коробки приехали промаркированными по залам — сборщики расставили 58 предметов за полдня без путаницы.»',
    summary:
      'Обеденные полукресла Дольче с переплётом, модульные диваны вдоль окон и столы с утолщённой дубовой столешницей.',
    image: './images/v3/proj-most.png',
    beforeImage: './images/v3/clay-render-terrasa.png',
    kit: [
      { productId: 'dolce', qty: 36, fabricCat: 2, swatchName: 'Эспрессо', swatchHex: '#4B364C' },
      { productId: 'felini', qty: 8, fabricCat: 2, swatchName: 'Тёплый песок', swatchHex: '#C7B5A7' },
      { productId: 'classic-ov', qty: 14, fabricCat: 2, swatchName: 'Тёплый орех', swatchHex: '#755139' },
    ],
  },
  {
    id: 'palas',
    num: '10',
    title: 'Бутик-отель «Палас»',
    shortTitle: 'Палас',
    city: 'Калининград',
    type: 'Отели',
    badge: 'Отель',
    area: '180 м² · 42 места',
    seats: '42 места',
    leadTime: '18 рабочих дней',
    heroMeta: 'Калининград · 42 места · 18 рабочих дней',
    metrics: '42 места · 18 дней',
    volume: '34 предмета для номерного фонда и лобби-бара',
    designer: 'Алексей Титов · бюро «Арка»',
    designerName: 'Алексей Титов',
    designerStudio: 'Бюро «Арка» · Калининград',
    designerInitials: 'АТ',
    designerQuote:
      '«Отдельно отмечу упаковку в пятислойный картон и страховку партии — вся мебель дошла до Калининграда без единой царапины.»',
    summary:
      'Камерные кресла и столики для номерного фонда и лобби-бара.',
    image: './images/v3/proj-palas.png',
    beforeImage: './images/interior-hotel-lobby.jpg',
    kit: [
      { productId: 'k120', qty: 24, fabricCat: 3, swatchName: 'Тёплый кашемир', swatchHex: '#C7A687' },
      { productId: 'sona', qty: 10, fabricCat: 1, swatchName: 'Дуб и чёрный', swatchHex: '#A78767' },
    ],
  },
];

// Блок 09 — Как проходит заказ (4 шага с иконками Solar Linear)
export const ORDER_STEPS = [
  {
    num: '01',
    icon: 'bag',
    time: 'В день обращения',
    title: 'Заявка или корзина',
    desc: 'Соберите мебель в каталоге или пришлите свой проект менеджеру. Посчитаем точную стоимость и срок.',
  },
  {
    num: '02',
    icon: 'doc',
    time: '1–2 дня',
    title: 'Образцы и договор',
    desc: 'Согласуем обивку и материалы, зафиксируем дату отгрузки в договоре и выставим счёт.',
  },
  {
    num: '03',
    icon: 'shield',
    time: '14–24 раб. дня',
    title: 'Производство и ОТК',
    desc: 'Изготовим партию, проверим швы и каркас каждого изделия и пришлём фото из цеха перед упаковкой.',
  },
  {
    num: '04',
    icon: 'truck',
    time: 'Зависит от региона',
    title: 'Доставка в ваш зал',
    desc: 'Упакуем мебель в плотный пятислойный картон с маркировкой по зонам зала и доставим по России или СНГ.',
  },
];

// Блок 10 — Частые вопросы (6 практических B2B-вопросов без дублирования блоков страницы)
export const FAQS = [
  {
    num: '01',
    q: 'Какой минимальный объём заказа — можно ли заказать от 2–4 предметов?',
    a: 'Ограничений по минимальной сумме нет — делаем заказы и от нескольких позиций для обновления зоны. При комплектации зала целиком выгоднее выходит логистика одной машиной.',
  },
  {
    num: '02',
    q: 'Как устроена оплата для юрлиц, работаете ли с НДС и по ЭДО?',
    a: 'Работаем с юрлицами и ИП по договору и счёту с НДС 20%, обмениваемся закрывающими документами через ЭДО. Стандартно заказ запускается по предоплате, остаток — по готовности партии перед отгрузкой.',
  },
  {
    num: '03',
    q: 'Можно ли изготовить мебель в ткани заказчика?',
    a: 'Да. Вы можете выбрать ткань из нашей складской программы или прислать свою контрактную обивку на наше производство — менеджер рассчитает точный метраж ткани на партию.',
  },
  {
    num: '04',
    q: 'Можно ли заказать пилотный образец перед запуском всей партии?',
    a: 'Да, для комплектации залов мы изготавливаем сигнальный образец кресла или стула за 5–7 рабочих дней, чтобы вы проверили посадку, швы и оттенок вживую. Стоимость образца учитывается в общей партии.',
  },
  {
    num: '05',
    q: 'Застрахована ли мебель при доставке транспортной компанией в регионы?',
    a: 'Каждая партия упаковывается в плотный пятислойный картон с защитой углов и страхуется на полную стоимость на всё время перевозки по России и странам СНГ.',
  },
  {
    num: '06',
    q: 'Как ухаживать за светлыми тканями Easy Clean в ресторане?',
    a: 'Пропитка не даёт кофе, вину и соусам впитаться внутрь волокна. Свежее пятно достаточно промокнуть бумажной салфеткой и протереть влажной тканью с мыльным раствором без хлора и растворителей.',
  },
];

export const MANAGER_PROFILE = {
  name: 'Максим',
  fullName: 'Максим · менеджер проектов Dizio',
  role: 'Комплектация ресторанов, кафе и отелей',
  telegram: '@dizio_maksim',
  telegramUrl: 'https://t.me/dizio_projects',
  phone: '+7 (495) 142-88-40',
  email: 'project@dizio.ru',
  hours: 'Пн–Пт, 9:00–19:00',
  workLine: 'Производство в России · Пн–Пт, 9:00–19:00',
  avatarInitials: 'М',
};

export const SOCIAL_LINKS = [
  { id: 'tg', label: 'Telegram', url: 'https://t.me/dizio_horeca' },
  { id: 'vk', label: 'ВКонтакте', url: 'https://vk.com' },
  { id: 'yt', label: 'YouTube', url: 'https://youtube.com' },
];

export const formatRub = (num) =>
  `${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} ₽`;

export const formatPrice = (num) =>
  `от ${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} ₽`;
