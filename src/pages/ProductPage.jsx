import React, { useState, useMemo, useEffect } from 'react';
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
  onChangeProductQty,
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
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [fabricCat, setFabricCat] = useState(2);
  const [beechStainId, setBeechStainId] = useState('natural');
  const [tableFinish, setTableFinish] = useState(
    product.tableSpec?.topFinishes?.[0] || 'Натуральный бук'
  );
  const [qty, setQty] = useState(6);

  useEffect(() => {
    setViewMode('photo');
    setActiveThumb(0);
    setSwatchIdx(0);
    setFabricCat(product.swatches?.[0]?.cat || 2);
    setTableFinish(product.tableSpec?.topFinishes?.[0] || 'Натуральный бук');
  }, [productId, product]);

  const swatches = product.swatches || [];
  const activeSwatch = swatches[swatchIdx] || swatches[0] || {
    name: 'Базовый тон',
    hex: '#ECE7DF',
    filter: 'none',
    cat: 2,
  };
  const activeStain = BEECH_STAINS.find((s) => s.id === beechStainId) || BEECH_STAINS[0];

  const angles = product.angles || [product.image];
  const usedProjects = PROJECTS.filter((pr) => product.usedInProjects?.includes(pr.id));

  const unitPrice = product.prices[fabricCat] || product.prices[2];
  const lineTotal = unitPrice * qty;
  const isFav = favorites.includes(product.id);

  const inCartCount = useMemo(
    () =>
      cart
        .filter((c) => c.productId === product.id)
        .reduce((s, c) => s + (Number(c.qty) || 0), 0),
    [cart, product.id]
  );

  // Характеристики с весом (кг), габаритами и высотой посадки (запрос Максима)
  const specRows = useMemo(() => {
    if (isTable && product.tableSpec) {
      return [
        ['Размеры', product.dims],
        ['Вес изделия', `${product.weightKg} кг`],
        ['Столешница', product.tableSpec.topMaterial],
        ['Толщина и кромка', product.tableSpec.topThickness],
        ['Основание', product.tableSpec.baseMaterial],
        ['Объём в упаковке', `${product.cargoM3} м³ · пятислойный картон`],
        ['Гарантия для заведений', '3 года по договору'],
      ];
    }

    return [
      ['Размеры (Ш × Г × В)', product.dims],
      ['Высота сиденья', product.seatHeight],
      ['Вес изделия', `${product.weightKg} кг`],
      ['Каркас', `${product.frameSpec} · цвет: ${activeStain.name}`],
      ['Мягкая часть', product.foamSpec],
      ['Выбранная обивка', `${FABRIC_TIERS[fabricCat - 1].label} · ${activeSwatch.name}`],
      ['Объём 1 шт. в упаковке', `${product.cargoM3} м³`],
      ['Гарантия для заведений', '3 года по договору'],
    ];
  }, [product, isTable, fabricCat, activeSwatch, activeStain]);

  const handleAddBatch = () => {
    const label = isTable
      ? tableFinish
      : `${activeSwatch.name} · ${activeStain.name}`;
    onAddToCart({
      productId: product.id,
      fabricCat,
      swatchName: label,
      swatchHex: activeSwatch.hex,
      qty,
    });
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Хлебные крошки */}
      <div className="px-4 sm:px-6 text-[12px] text-[#9C90A2] flex flex-wrap items-center justify-between gap-2">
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
            {product.category}
          </button>{' '}
          / <span className="text-[#3F2B46]">{product.name}</span>
        </div>
        <span className="tabular-nums">Артикул: {product.sku}</span>
      </div>

      {/* Основная сетка: слева галерея, справа настройка и корзина */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[720px_1fr] gap-8 px-[10px]">
        {/* Левая колонка: фото + 4 ракурса + схема размеров + файлы 3D/PDF */}
        <div>
          <div className="relative h-[460px] sm:h-[520px] rounded-[24px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center">
            <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`rounded-full px-4 py-1.5 text-[11.5px] font-medium transition ${
                  viewMode === 'photo'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/90 text-[#3F2B46] hover:bg-white'
                }`}
              >
                Фотографии
              </button>
              <button
                type="button"
                onClick={() => setViewMode('blueprint')}
                className={`rounded-full px-4 py-1.5 text-[11.5px] font-medium transition ${
                  viewMode === 'blueprint'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/90 text-[#3F2B46] hover:bg-white'
                }`}
              >
                Размеры (мм)
              </button>
            </div>

            <div className="absolute right-5 top-5 z-20 flex items-center gap-2">
              {product.stockQty > 0 ? (
                <span className="rounded-full bg-white/95 px-3 py-1 text-[11.5px] font-medium text-[#3F2B46] tabular-nums">
                  В наличии {product.stockQty}&nbsp;шт.
                </span>
              ) : (
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11.5px] font-medium text-[#69576F] tabular-nums">
                  Под заказ · {product.leadDays}&nbsp;дн.
                </span>
              )}
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                    isFav ? 'bg-[#6B3CF5] text-white' : 'bg-white/95 text-[#3F2B46]'
                  }`}
                  aria-label="Сохранить в избранное"
                >
                  <Solar.Heart className="w-4 h-4" />
                </button>
              )}
            </div>

            {viewMode === 'photo' ? (
              <img
                src={angles[activeThumb] || product.image}
                alt={product.name}
                style={{
                  filter: activeThumb === 0 ? activeSwatch.filter || 'none' : 'none',
                }}
                className={
                  activeThumb === 0 && product.mode !== 'FILL'
                    ? 'w-[370px] h-[370px] object-contain transition-all duration-300'
                    : 'w-full h-full object-cover transition-all duration-300'
                }
              />
            ) : (
              <div className="flex flex-col items-center px-6 text-center">
                <svg width="400" height="260" viewBox="0 0 420 280" fill="none">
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
                <div className="text-[14px] font-medium text-[#3F2B46] tabular-nums">
                  {product.dims} · посадка {product.seatHeight} · вес {product.weightKg}&nbsp;кг
                </div>
                <div className="mt-1 text-[12.5px] text-[#69576F]">
                  Точный чертёж доступен в PDF-техпаспорте модели
                </div>
              </div>
            )}
          </div>

          {/* 4 миниатюры ракурсов */}
          <div className="mt-[10px] grid grid-cols-4 gap-[10px]">
            {angles.slice(0, 4).map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setViewMode('photo');
                  setActiveThumb(idx);
                }}
                className={`relative h-[120px] rounded-[18px] overflow-hidden flex items-center justify-center transition ${
                  activeThumb === idx && viewMode === 'photo'
                    ? 'bg-white ring-2 ring-[#6B3CF5]'
                    : 'bg-[#F6F4F9] opacity-85 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  style={{
                    filter: idx === 0 ? activeSwatch.filter || 'none' : 'none',
                  }}
                  className={
                    idx === 0 && product.mode !== 'FILL'
                      ? 'w-[92px] h-[92px] object-contain'
                      : 'w-full h-full object-cover'
                  }
                />
                <span className="absolute left-2 bottom-2 rounded-full bg-[#150A19]/65 px-2 py-0.5 text-[10px] text-white">
                  {product.angleLabels?.[idx] || `Фото ${idx + 1}`}
                </span>
              </button>
            ))}
          </div>

          {/* Файлы для дизайнера в 1 клик */}
          <div className="mt-3.5 rounded-[20px] bg-[#F6F4F9] p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12.5px] text-[#69576F]">Файлы модели для проекта:</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onToast && onToast(`3D-модель «${product.name}» (3ds Max / OBJ) скачивается`)
                }
                className="rounded-full bg-white px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
              >
                <Solar.Download className="w-3.5 h-3.5 text-[#6B3CF5]" />
                <span>Скачать 3D (max / obj)</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onToast && onToast(`Техпаспорт PDF для «${product.name}» открыт`)
                }
                className="rounded-full bg-white px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
              >
                <Solar.Document className="w-3.5 h-3.5 text-[#3F2B46]" />
                <span>Техпаспорт PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* Правая колонка: цена, визуальный выбор ткани, цвет и добавление в корзину */}
        <div className="lg:pr-2">
          <div className="text-[12px] text-[#69576F]">
            {product.category} ·{' '}
            {product.stockQty > 0
              ? `отгрузка от 10–14 рабочих дней`
              : `изготовление ${product.leadDays} рабочих дней`}
          </div>

          <h1 className="mt-1.5 text-[32px] sm:text-[36px] font-medium leading-[1.15] text-[#3F2B46]">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="text-[30px] font-medium text-[#3F2B46] tabular-nums">
              {formatRub(unitPrice)}
            </span>
            <span className="text-[12.5px] text-[#69576F]">
              за 1&nbsp;шт. с НДС · вес {product.weightKg}&nbsp;кг
            </span>
          </div>

          {!isTable ? (
            <>
              {/* Оттенок обивки (живая перекраска) */}
              <div className="mt-6 pt-5 hairline-t">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-[#3F2B46]">Цвет обивки</span>
                  <span className="text-[#69576F]">{activeSwatch.name}</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {swatches.map((sw, i) => (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => {
                        setSwatchIdx(i);
                        setActiveThumb(0);
                        setViewMode('photo');
                        if (sw.cat) setFabricCat(sw.cat);
                      }}
                      className={`rounded-full px-3 py-1.5 text-[12px] flex items-center gap-2 transition ${
                        swatchIdx === i
                          ? 'bg-[#3F2B46] text-white font-medium'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0 ring-1 ring-black/10"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span>{sw.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Визуальный выбор категории ткани (с фото фактуры, без сухих «1К / 2К / 3К») */}
              <div className="mt-6 pt-5 hairline-t">
                <div className="flex items-center justify-between">
                  <span className="text-[12.5px] font-medium text-[#3F2B46]">
                    Вариант ткани (влияет на цену)
                  </span>
                  <span className="text-[11.5px] text-[#69576F]">
                    Сделаем и в вашей ткани
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {FABRIC_TIERS.map((fc) => {
                    const isAct = fabricCat === fc.id;
                    return (
                      <button
                        key={fc.id}
                        type="button"
                        onClick={() => setFabricCat(fc.id)}
                        className={`rounded-[18px] p-2.5 text-left transition flex flex-col justify-between ${
                          isAct
                            ? 'bg-[#3F2B46] text-white'
                            : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                        }`}
                      >
                        <div>
                          <div className="h-[58px] w-full rounded-[12px] overflow-hidden mb-2">
                            <img
                              src={fc.macroImage}
                              alt={fc.shortLabel}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="text-[12px] font-medium leading-[1.25]">
                            {fc.shortLabel}
                          </div>
                          <div
                            className={`mt-0.5 text-[11px] ${
                              isAct ? 'text-[#D3CED6]' : 'text-[#69576F]'
                            }`}
                          >
                            {fc.visualTag}
                          </div>
                        </div>
                        <div className="mt-2 pt-1.5 border-t border-current/10 text-[14px] font-medium tabular-nums">
                          {formatRub(product.prices[fc.id])}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Цвет массива бука (без доплаты, без конфигуратора ножек) */}
              <div className="mt-6 pt-5 hairline-t">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-[#3F2B46]">Цвет дерева (массив бука)</span>
                  <span className="text-[#69576F]">{activeStain.name} · без доплаты</span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {BEECH_STAINS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setBeechStainId(st.id)}
                      className={`rounded-full px-3 py-1.5 text-[12px] flex items-center gap-2 transition ${
                        beechStainId === st.id
                          ? 'bg-[#EDE7F5] font-medium text-[#3F2B46] ring-1 ring-[#6B3CF5]'
                          : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: st.hex }}
                      />
                      <span>{st.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Для столов и подстольев — выбор отделки столешницы / опоры */
            <div className="mt-6 pt-5 hairline-t">
              <div className="text-[12.5px] font-medium text-[#3F2B46]">
                Отделка столешницы / опоры
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(product.tableSpec?.topFinishes || []).map((fin, idx) => (
                  <button
                    key={fin}
                    type="button"
                    onClick={() => {
                      setTableFinish(fin);
                      setFabricCat(Math.min(3, idx + 1));
                    }}
                    className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                      tableFinish === fin
                        ? 'bg-[#3F2B46] text-white'
                        : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                    }`}
                  >
                    {fin}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Количество + быстрые кнопки партии + Корзина */}
          <div className="mt-6 rounded-[24px] bg-[#F6F4F9] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="inline-flex items-center rounded-full bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-9 h-9 rounded-full text-[#3F2B46] hover:bg-[#F6F4F9] flex items-center justify-center"
                    aria-label="Меньше"
                  >
                    <Solar.Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-[14px] font-medium text-[#3F2B46] tabular-nums">
                    {qty}&nbsp;шт.
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="w-9 h-9 rounded-full text-[#3F2B46] hover:bg-[#F6F4F9] flex items-center justify-center"
                    aria-label="Больше"
                  >
                    <Solar.Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Быстрый выбор комплекта на зал */}
                <div className="flex items-center gap-1">
                  {[12, 24, 48].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setQty(preset)}
                      className={`rounded-full px-2.5 py-1.5 text-[11.5px] font-medium transition tabular-nums ${
                        qty === preset
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-white text-[#69576F] hover:text-[#3F2B46]'
                      }`}
                    >
                      {preset}&nbsp;шт.
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <div className="text-[11px] text-[#9C90A2]">Итого за {qty}&nbsp;шт.</div>
                <div className="text-[18px] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(lineTotal)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddBatch}
                className="rounded-full bg-[#6B3CF5] py-3.5 px-5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center justify-center gap-2"
              >
                <Solar.Cart className="w-4 h-4" />
                <span>Добавить в корзину</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: `Уточнить по модели «${product.name}»`,
                    subtitle: 'Оставьте телефон — менеджер подскажет по наличию и пришлёт фото тканей.',
                  })
                }
                className="rounded-full bg-white py-3.5 px-5 text-[13.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Спросить менеджера
              </button>
            </div>

            {/* Если модель уже в корзине — можно сразу убавить/прибавить или перейти в корзину */}
            {inCartCount > 0 && (
              <div className="pt-3 hairline-t flex items-center justify-between gap-3 text-[12.5px]">
                <div className="flex items-center gap-2">
                  <span className="text-[#3F2B46] font-medium tabular-nums">
                    Уже в корзине: {inCartCount}&nbsp;шт.
                  </span>
                  {onChangeProductQty && (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onChangeProductQty(product.id, -1)}
                        className="w-6 h-6 rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                        title="Убрать 1 шт."
                      >
                        <Solar.Minus className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeProductQty(product.id, 1)}
                        className="w-6 h-6 rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                        title="Добавить 1 шт."
                      >
                        <Solar.Plus className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'cart' })}
                  className="font-medium text-[#6B3CF5] hover:underline"
                >
                  Перейти в корзину →
                </button>
              </div>
            )}
          </div>

          {/* Таблица характеристик (включая вес изделия) */}
          <div className="mt-7">
            <h2 className="text-[16px] font-medium text-[#3F2B46] mb-3">Характеристики</h2>
            <div className="text-[13px]">
              {specRows.map(([k, v]) => (
                <div key={k} className="hairline-t py-2.5 flex justify-between gap-4">
                  <span className="text-[#9C90A2] shrink-0">{k}</span>
                  <span className="text-[#3F2B46] text-right tabular-nums">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* В каких реальных залах стоит эта модель */}
      {usedProjects.length > 0 && (
        <section className="mt-14 px-[10px]">
          <div className="px-3 pb-5 flex items-baseline justify-between">
            <h2 className="text-[24px] font-medium text-[#3F2B46]">
              Эта модель в готовых залах
            </h2>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="text-[13px] font-medium text-[#3F2B46] hover:text-[#6B3CF5]"
            >
              Все проекты →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[12px]">
            {usedProjects.map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: pr.id })}
                className="card-lift group rounded-[24px] bg-[#F6F4F9] p-4 text-left"
              >
                <div className="h-[200px] w-full rounded-[16px] overflow-hidden">
                  <img
                    src={pr.image}
                    alt={pr.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 px-1 flex items-baseline justify-between gap-2">
                  <span className="text-[15.5px] font-medium text-[#3F2B46]">
                    {pr.title} · {pr.city}
                  </span>
                  <span className="text-[12px] text-[#69576F] shrink-0">{pr.seats}</span>
                </div>
                <div className="mt-0.5 px-1 text-[12px] text-[#9C90A2]">{pr.designer}</div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
