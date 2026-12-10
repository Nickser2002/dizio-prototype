import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  PROJECTS,
  FABRIC_TIERS,
  BEECH_STAINS,
  formatRub,
} from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

export default function ProductPage({
  productId = 'lilia',
  onNavigate,
  onAddToCart,
  onOpenManager,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const isTable = product.specType === 'table';

  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'blueprint'
  const [activeThumb, setActiveThumb] = useState(0);
  const [fabricCat, setFabricCat] = useState(2);
  const [showTierExplainer, setShowTierExplainer] = useState(false);
  const [textureChoice, setTextureChoice] = useState(
    product.fabricTexture?.includes('букле') ? 'Фактурная (букле / рогожка)' : 'Гладкая (велюр / экокожа)'
  );
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [beechStain, setBeechStain] = useState(product.woodColors?.[0] || 'Натуральный бук');
  const [tableFinish, setTableFinish] = useState(
    product.tableSpec?.topFinishes?.[0] || 'Натуральный бук'
  );
  const [qty, setQty] = useState(6);

  const angles = product.angles || product.gallery || [product.image];
  const usedProjects = PROJECTS.filter((pr) => product.usedInProjects?.includes(pr.id));
  const matchingProducts = useMemo(
    () =>
      (product.matchingProductIds || [])
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter(Boolean),
    [product]
  );

  const unitPrice = product.prices[fabricCat];
  const lineTotal = unitPrice * qty;
  const lineM3 = ((product.cargoM3 || 0.28) * qty).toFixed(2);
  const isFav = favorites.includes(product.id);

  const inCartCount = useMemo(
    () =>
      cart
        .filter((c) => c.productId === product.id)
        .reduce((s, c) => s + (c.qty || 0), 0),
    [cart, product.id]
  );

  // Category-dependent specification rows (per Alexander & Artur 08.12 [0:33:44])
  const specRows = useMemo(() => {
    if (product.specType === 'table' && product.tableSpec) {
      return [
        ['Габариты изделия', product.dims],
        ['Материал столешницы', product.tableSpec.topMaterial],
        ['Толщина и защита кромки', product.tableSpec.topThickness],
        ['Конструкция подстолья', product.tableSpec.baseMaterial],
        ['Варианты отделки топа', product.tableSpec.topFinishes.join(' · ')],
        [
          'Объём и вес 1 шт. в упаковке',
          `${product.cargoM3 || 0.28} м³ · ${product.weightKg || 24} кг (пятислойный картон)`,
        ],
        ['Коммерческая гарантия HoReCa', '36 месяцев по договору · проверка ОТК'],
      ];
    }

    if (product.specType === 'wood-chair') {
      return [
        ['Габариты (Ш × Г × В) и посадка', `${product.dims} · высота сиденья ${product.seatHeight}`],
        ['Каркас и столярный узел', product.frameSpec || 'Цельный сухой массив бука камерной сушки'],
        ['Выкрасы массива бука (в базе)', (product.woodColors || []).join(' · ')],
        ['Мягкий элемент сиденья', product.foamSpec || 'ППУ повышенной плотности HR'],
        [
          'Обивка сиденья и спинки',
          `${FABRIC_TIERS[fabricCat - 1].label} (${FABRIC_TIERS[fabricCat - 1].cycles}) · ${textureChoice}`,
        ],
        [
          'Объём и вес 1 шт. в упаковке',
          `${product.cargoM3 || 0.23} м³ · ${product.weightKg || 8.2} кг`,
        ],
        ['Коммерческая гарантия HoReCa', '36 месяцев · бирка ОТК с подписью мастера'],
      ];
    }

    // Default: upholstered armchairs & sofas
    return [
      ['Габариты (Ш × Г × В) и посадка', `${product.dims} · высота посадки ${product.seatHeight}`],
      ['Силовой каркас и опоры', `${product.frameSpec || 'Сухой массив бука + берёзовая фанера'} · тон: ${beechStain}`],
      ['Наполнение посадки', product.foamSpec || 'Формованный ППУ HR 35/40 (ресурс 5+ лет)'],
      [
        'Обивка и износостойкость',
        `${FABRIC_TIERS[fabricCat - 1].label} (${FABRIC_TIERS[fabricCat - 1].pricePerMeter} · ${FABRIC_TIERS[fabricCat - 1].cycles})`,
      ],
      ['Фактура ткани', textureChoice],
      [
        'Объём и вес 1 шт. в упаковке',
        `${product.cargoM3 || 0.34} м³ · ${product.weightKg || 15} кг`,
      ],
      ['Коммерческая гарантия HoReCa', '36 месяцев для ресторанов и отелей · фотоконтроль ОТК'],
    ];
  }, [product, fabricCat, textureChoice, beechStain]);

  const handleAddMain = () => {
    const chosenSwatchName = isTable
      ? tableFinish
      : `${product.swatchNames?.[swatchIdx] || 'Базовый тон'} (${textureChoice.split(' ')[0]}, ${beechStain})`;
    onAddToCart({
      productId: product.id,
      fabricCat,
      swatchName: chosenSwatchName,
      swatchHex: product.swatches?.[swatchIdx] || '#ECE7DF',
      qty,
    });
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs */}
      <div className="px-6 text-[11px] text-[#9C90A2] flex flex-wrap items-center justify-between gap-2">
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46]"
          >
            Главная
          </button>{' '}
          /{' '}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'catalog', category: product.category })}
            className="hover:text-[#3F2B46]"
          >
            Каталог · {product.category}
          </button>{' '}
          / <span className="text-[#3F2B46]">{product.name}</span>
        </div>

        <span className="text-[#9C90A2]">
          Артикул техпаспорта: {product.sku}
        </span>
      </div>

      {/* Main 2-Col Split */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[740px_1fr] gap-8 px-[10px]">
        {/* Left Gallery & 4 Angles */}
        <div>
          <div className="relative h-[520px] rounded-[24px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center">
            {/* Top Mode & Badges */}
            <div className="absolute left-5 top-5 z-20 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                  viewMode === 'photo'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/90 text-[#3F2B46] hover:bg-white'
                }`}
              >
                4 ракурса фото
              </button>
              <button
                type="button"
                onClick={() => setViewMode('blueprint')}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                  viewMode === 'blueprint'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/90 text-[#3F2B46] hover:bg-white'
                }`}
              >
                Габаритная схема (мм)
              </button>
            </div>

            <div className="absolute right-5 top-5 z-20 flex items-center gap-2">
              {product.isNew && (
                <span className="rounded-full bg-[#6B3CF5] px-3 py-1 text-[11px] font-medium text-white">
                  NEW
                </span>
              )}
              {product.stockQty > 0 ? (
                <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#3F2B46] tabular-nums">
                  Задел на складе: {product.stockQty} шт.
                </span>
              ) : (
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#69576F] tabular-nums">
                  Серия · от {product.leadDays} раб. дн.
                </span>
              )}
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                    isFav ? 'bg-[#6B3CF5] text-white' : 'bg-white/90 text-[#3F2B46]'
                  }`}
                  aria-label="В избранное"
                >
                  <Solar.Heart className="w-4 h-4" />
                </button>
              )}
            </div>

            {viewMode === 'photo' ? (
              <img
                src={angles[activeThumb] || product.image}
                alt={product.name}
                className={
                  activeThumb === 0 && product.mode !== 'FILL'
                    ? 'w-[390px] h-[390px] object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            ) : (
              <div className="flex flex-col items-center px-6 text-center">
                <svg width="420" height="280" viewBox="0 0 420 280" fill="none">
                  <line x1="40" y1="236" x2="380" y2="236" stroke="#3F2B46" strokeOpacity="0.2" />
                  <path
                    d="M130 104 C130 62, 160 44, 210 44 C260 44, 290 62, 290 104 L290 162 C290 174, 280 182, 266 182 L154 182 C140 182, 130 174, 130 162 Z"
                    stroke="#3F2B46"
                    strokeWidth="1.5"
                  />
                  <rect x="148" y="134" width="124" height="48" rx="12" stroke="#3F2B46" strokeWidth="1.2" />
                  <line x1="156" y1="182" x2="150" y2="236" stroke="#3F2B46" strokeWidth="1.6" />
                  <line x1="264" y1="182" x2="270" y2="236" stroke="#3F2B46" strokeWidth="1.6" />
                  <line x1="210" y1="28" x2="210" y2="250" stroke="#6B3CF5" strokeOpacity="0.4" strokeDasharray="4 4" />
                </svg>
                <div className="text-[13px] font-medium text-[#3F2B46]">
                  Габариты: {product.dims} · высота посадки {product.seatHeight}
                </div>
                <div className="mt-1 text-[12px] text-[#69576F]">
                  Возможна адаптация ширины для диванов и банкеток с шагом 100 мм под план зала
                </div>
              </div>
            )}
          </div>

          {/* 4 Labeled Angle Thumbnails */}
          <div className="mt-[10px] grid grid-cols-4 gap-[10px]">
            {angles.slice(0, 4).map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setViewMode('photo');
                  setActiveThumb(idx);
                }}
                className={`group relative h-[126px] rounded-[18px] overflow-hidden flex items-center justify-center transition ${
                  activeThumb === idx && viewMode === 'photo'
                    ? 'bg-white ring-2 ring-[#6B3CF5]'
                    : 'bg-[#F6F4F9] opacity-85 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className={
                    idx === 0 && product.mode !== 'FILL'
                      ? 'w-[96px] h-[96px] object-contain'
                      : 'w-full h-full object-cover'
                  }
                />
                <span className="absolute left-2 bottom-2 rounded-full bg-[#150A19]/65 px-2 py-0.5 text-[10px] text-white">
                  {product.angleLabels?.[idx] || `Ракурс ${idx + 1}`}
                </span>
              </button>
            ))}
          </div>

          {/* Designer Files Bar (3D & PDF Spec) */}
          <div className="mt-4 rounded-[20px] bg-[#F6F4F9] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-[12px] text-[#69576F]">
              Файлы для рабочей документации архитектора:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onToast && onToast(`Архив 3ds Max + OBJ для «${product.name}» подготовлен к загрузке`)
                }
                className="rounded-full bg-white px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
              >
                <Solar.Download className="w-3.5 h-3.5 text-[#6B3CF5]" />
                <span>Скачать 3D (max / obj)</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onToast && onToast(`Техпаспорт PDF для «${product.name}» открыт`)
                }
                className="rounded-full bg-white px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
              >
                <Solar.Document className="w-3.5 h-3.5 text-[#3F2B46]" />
                <span>Техпаспорт PDF</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'designers' })}
                className="text-[11px] font-medium text-[#6B3CF5] underline underline-offset-4 px-2"
              >
                Все 3D и сэмпл-бокс →
              </button>
            </div>
          </div>
        </div>

        {/* Right B2B Configuration & Specification Panel (NO LEG CONFIGURATOR!) */}
        <div className="pr-2">
          <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
            {product.category.toUpperCase()} · ОТГРУЗКА{' '}
            {product.stockQty > 0
              ? `ИЗ ЗАДЕЛА ОТ 10–14 РАБ. ДНЕЙ (${product.stockQty} ШТ.)`
              : `ОТ ${product.leadDays} РАБОЧИХ ДНЕЙ`}
          </div>

          <h1 className="mt-1.5 text-[34px] font-medium text-[#3F2B46]">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="text-[28px] font-medium text-[#3F2B46] tabular-nums">
              {formatRub(unitPrice)}
            </span>
            <span className="text-[12px] text-[#69576F]">
              за 1 шт. с НДС 20% ·{' '}
              {isTable
                ? `исполнение ${fabricCat}`
                : `${FABRIC_TIERS[fabricCat - 1].label} (${FABRIC_TIERS[fabricCat - 1].pricePerMeter})`}
            </span>
          </div>

          {/* 3 Fabric Tiers with ₽/m + Martindale Inline/Popup Explainer */}
          {!isTable ? (
            <div className="mt-6 hairline-t pt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                  КАТЕГОРИЯ ТКАНИ (ЕДИНСТВЕННЫЙ ФАКТОР СДВИГА ЦЕНЫ)
                </span>
                <button
                  type="button"
                  onClick={() => setShowTierExplainer((v) => !v)}
                  className="text-[11px] font-medium text-[#6B3CF5] underline underline-offset-4"
                >
                  {showTierExplainer ? 'Скрыть разбор категорий' : 'Чем отличаются 1, 2 и 3 категории?'}
                </button>
              </div>

              {showTierExplainer && (
                <div className="mt-3 rounded-[18px] bg-[#F6F4F9] p-4 text-[12px] text-[#69576F] space-y-2 animate-fade-up">
                  <div className="font-medium text-[#3F2B46]">
                    Почему цена меняется по категориям ткани, а не от опор:
                  </div>
                  <p className="leading-[1.45]">
                    Все каркасы и опоры мы делаем из сухого массива бука — его выкрас уже входит в базу. Ткань составляет до 50% себестоимости изделия и выбирается под реальную нагрузку зала:
                  </p>
                  <div className="space-y-1 pt-1">
                    {FABRIC_TIERS.map((t) => (
                      <div key={t.id} className="text-[11.5px]">
                        <span className="font-medium text-[#3F2B46]">
                          {t.label} ({t.pricePerMeter} · {t.shortCycles}):
                        </span>{' '}
                        {t.recommendedFor}.
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-3 grid grid-cols-3 gap-2">
                {FABRIC_TIERS.map((fc) => {
                  const isAct = fabricCat === fc.id;
                  return (
                    <button
                      key={fc.id}
                      type="button"
                      onClick={() => setFabricCat(fc.id)}
                      className={`rounded-[16px] p-3.5 text-left transition ${
                        isAct
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12px] font-medium">{fc.label}</span>
                        <span
                          className={`text-[10px] tabular-nums ${
                            isAct ? 'text-[#EDE7F5]' : 'text-[#6B3CF5]'
                          }`}
                        >
                          {fc.pricePerMeter}
                        </span>
                      </div>
                      <div className="text-[14px] font-medium mt-1.5 tabular-nums">
                        {formatRub(product.prices[fc.id])}
                      </div>
                      <div
                        className={`text-[10px] mt-1 ${
                          isAct ? 'text-[#D3CED6]' : 'text-[#69576F]'
                        }`}
                      >
                        {fc.shortCycles}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Texture Chips (Smooth vs Textured, per Alexander [0:27:31]) */}
              <div className="mt-5">
                <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                  ФАКТУРА И ОТТЕНОК ОБИВКИ
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Гладкая (велюр / экокожа)', 'Фактурная (букле / рогожка)'].map((tx) => (
                    <button
                      key={tx}
                      type="button"
                      onClick={() => setTextureChoice(tx)}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition ${
                        textureChoice === tx
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      {tx}
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {product.swatches.map((hex, i) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setSwatchIdx(i)}
                      className={`w-7 h-7 rounded-full transition ${
                        swatchIdx === i
                          ? 'ring-2 ring-[#6B3CF5] ring-offset-2 ring-offset-[#FAF9FC]'
                          : ''
                      }`}
                      style={{ backgroundColor: hex }}
                      title={product.swatchNames?.[i] || 'Оттенок'}
                    />
                  ))}
                  <span className="text-[12px] font-medium text-[#3F2B46] ml-1">
                    {product.swatchNames?.[swatchIdx] || 'Базовый оттенок'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenManager({
                        contextNote: `${product.name} · проверка пошива в ткани заказчика`,
                      })
                    }
                    className="ml-auto rounded-full bg-[#F6F4F9] px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5]"
                  >
                    В ткани заказчика →
                  </button>
                </div>
              </div>

              {/* Beech Wood Stain (Included in base price — NOT a leg material configurator) */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                    ТОНИРОВКА КАРКАСА ИЗ МАССИВА БУКА (БЕЗ ДОПЛАТЫ)
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {BEECH_STAINS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setBeechStain(st.name)}
                      className={`rounded-full pl-2 pr-3.5 py-1 text-[11px] flex items-center gap-2 transition ${
                        beechStain === st.name
                          ? 'bg-[#EDE7F5] font-medium text-[#3F2B46]'
                          : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full"
                        style={{ backgroundColor: st.hex }}
                      />
                      <span>{st.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Table Finish Options */
            <div className="mt-6 hairline-t pt-5 space-y-4">
              <div>
                <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                  ИСПОЛНЕНИЕ СТОЛЕШНИЦЫ И ПОКРЫТИЯ
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {[
                    { id: 1, label: 'Базовый HPL / лак', note: 'Износостойкий топ' },
                    { id: 2, label: 'Шпон бука / дуба', note: 'Матовый полиуретан' },
                    { id: 3, label: 'Усиленный HPL-компакт 32 мм', note: 'Для плотной посадки' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFabricCat(opt.id)}
                      className={`rounded-[16px] p-3 text-left transition ${
                        fabricCat === opt.id
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      <div className="text-[11px] font-medium">{opt.label}</div>
                      <div className="mt-1 text-[14px] font-medium tabular-nums">
                        {formatRub(product.prices[opt.id])}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                  ОТТЕНОК СТОЛЕШНИЦЫ И ОПОРЫ
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(product.tableSpec?.topFinishes || ['Натуральный бук', 'Графит']).map((fin) => (
                    <button
                      key={fin}
                      type="button"
                      onClick={() => setTableFinish(fin)}
                      className={`rounded-full px-3.5 py-1.5 text-[11px] transition ${
                        tableFinish === fin
                          ? 'bg-[#3F2B46] text-white font-medium'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      {fin}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Qty Stepper + Add to Cart Box */}
          <div className="mt-6 rounded-[22px] bg-[#F6F4F9] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[12px] text-[#69576F]">Партия:</span>
                <div className="inline-flex items-center rounded-full bg-white px-2 py-1 gap-2">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center hover:bg-[#EDE7F5]"
                  >
                    <Solar.Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-[13px] font-medium text-[#3F2B46] tabular-nums">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-7 h-7 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center hover:bg-[#EDE7F5]"
                  >
                    <Solar.Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Quick HoReCa batch presets */}
                <div className="flex items-center gap-1">
                  {[6, 12, 24, 48].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQty(preset)}
                      className={`rounded-full px-2.5 py-1 text-[11px] tabular-nums transition ${
                        qty === preset
                          ? 'bg-[#3F2B46] text-white font-medium'
                          : 'bg-white text-[#69576F] hover:text-[#3F2B46]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[15px] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(lineTotal)} с НДС
                </div>
                <div className="text-[11px] text-[#69576F] tabular-nums">
                  Объём партии: ~{lineM3} м³
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddMain}
                className="flex-1 rounded-full bg-[#6B3CF5] py-3.5 px-6 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center justify-center gap-2"
              >
                <Solar.Cart className="w-4 h-4" />
                <span>Добавить в корзину ({qty} шт.)</span>
              </button>

              {inCartCount > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'cart' })}
                  className="rounded-full bg-[#3F2B46] py-3.5 px-5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition tabular-nums"
                >
                  К ведомости ({inCartCount}) →
                </button>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#69576F]">
              <span>Без онлайн-эквайринга — счёт с НДС 20% после проверки менеджером</span>
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    contextNote: `Вопрос по модели «${product.name}» (${qty} шт., ${fabricCat} кат.)`,
                  })
                }
                className="font-medium text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5]"
              >
                Спросить Максима
              </button>
            </div>
          </div>

          {/* Category-Dependent Technical Parameter Table */}
          <div className="mt-6">
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2] mb-2">
              ТЕХНИЧЕСКИЕ ПАРАМЕТРЫ ({product.category.toUpperCase()})
            </div>
            <div className="text-[12px]">
              {specRows.map(([k, v]) => (
                <div key={k} className="hairline-t py-3 flex justify-between gap-4">
                  <span className="text-[#9C90A2] shrink-0">{k}</span>
                  <span className="font-medium text-[#3F2B46] text-right">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Sell Strip: "К этой модели подойдёт (стол / стул)" */}
      {matchingProducts.length > 0 && (
        <div className="mt-14 hairline-t pt-9 px-[10px]">
          <div className="px-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#6B3CF5]">
                КРОСС-ПОДБОР ПО ВЫСОТЕ ПОСАДКИ И СТОЛЯРКЕ
              </div>
              <h2 className="mt-1 text-[24px] font-medium text-[#3F2B46]">
                К этой модели подойдёт в зале
              </h2>
            </div>
            <span className="text-[12px] text-[#69576F]">
              Проверенная эргономика по высоте сиденья и подстолья — добавьте комплект в один счёт
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-[10px]">
            {matchingProducts.map((mp) => (
              <div
                key={mp.id}
                className="rounded-[24px] bg-[#F6F4F9] p-5 flex items-center justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'product', productId: mp.id })}
                  className="flex items-center gap-4 text-left flex-1"
                >
                  <div className="w-20 h-20 rounded-[16px] bg-white overflow-hidden flex items-center justify-center shrink-0">
                    <img
                      src={mp.image}
                      alt={mp.name}
                      className={
                        mp.mode === 'FILL'
                          ? 'w-full h-full object-cover'
                          : 'w-16 h-16 object-contain'
                      }
                    />
                  </div>
                  <div>
                    <div className="text-[11px] text-[#9C90A2]">{mp.category}</div>
                    <div className="text-[15px] font-medium text-[#3F2B46]">{mp.name}</div>
                    <div className="mt-0.5 text-[12px] text-[#69576F] tabular-nums">
                      {formatRub(mp.prices[2])} · {mp.dims}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      productId: mp.id,
                      fabricCat: 2,
                      swatchName: mp.swatchNames?.[0] || 'Базовый тон',
                      swatchHex: mp.swatches?.[0] || '#ECE7DF',
                      qty: mp.specType === 'table' ? Math.max(1, Math.round(qty / 4)) : qty,
                    })
                  }
                  className="rounded-full bg-white px-3.5 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition shrink-0"
                >
                  + В корзину
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Used in Real Venues */}
      {usedProjects.length > 0 && (
        <div className="mt-14 hairline-t pt-9 px-[10px]">
          <div className="px-4 text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
            {product.name.toUpperCase()} В РЕАЛЬНЫХ ЗАВЕДЕНИЯХ
          </div>
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-[10px]">
            {usedProjects.map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: pr.id })}
                className="group rounded-[24px] bg-[#F6F4F9] p-4 flex flex-col sm:flex-row gap-5 text-left hover:bg-[#EDE7F5] transition"
              >
                <div className="w-full sm:w-[260px] h-[180px] rounded-[16px] overflow-hidden shrink-0">
                  <img
                    src={pr.image}
                    alt={pr.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-between py-2 pr-3">
                  <div>
                    <div className="text-[11px] font-medium text-[#6B3CF5]">{pr.badge}</div>
                    <div className="mt-1 text-[18px] font-medium text-[#3F2B46]">
                      {pr.title} · {pr.city}
                    </div>
                    <div className="mt-1.5 text-[12.5px] text-[#69576F]">
                      {pr.metrics} · {pr.fabrics}
                    </div>
                    <div className="mt-1 text-[11px] text-[#9C90A2]">
                      Дизайнер: {pr.designer}
                    </div>
                  </div>
                  <span className="mt-3 text-[12px] font-medium text-[#3F2B46] underline underline-offset-4 group-hover:text-[#6B3CF5]">
                    Открыть кейс этого зала →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
