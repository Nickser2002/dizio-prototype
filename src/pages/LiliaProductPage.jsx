import React, { useState, useMemo } from 'react';
import {
  CURATED_SETS,
  findProduct,
  formatRub,
} from '../data/dizioData';
import {
  POPULAR_FABRIC_IDS,
  getFabricById,
  formatMartindaleShort,
} from '../data/fabricsData';
import FabricPickerModal from '../components/FabricPickerModal';
import LiliaBlueprintSvg from '../components/LiliaBlueprintSvg';

function pluralShade(n){const a=n%10,b=n%100;if(a===1&&b!==11)return 'оттенок';if(a>=2&&a<=4&&(b<10||b>=20))return 'оттенка';return 'оттенков';}

const QTY_PRESETS = [12, 24, 48, 96];

function triggerStubDownload(filename, content, onToast, toastText) {
  try {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    // ignore in restricted environments
  }
  if (onToast) onToast(toastText);
}

// Карточка готовой подборки с интерактивными стеклянными точками (как на главной; белая на #FAF9FC → без внешнего бордера)
function InlineCuratedSetCard({ set, onOpenSetInCart, onNavigate }) {
  const defaultPinIdx = Math.max(
    0,
    set.pins.findIndex((p) => p.productId === 'lilia' || p.defaultOpen)
  );
  const [activePin, setActivePin] = useState(defaultPinIdx);

  const enrichedItems = useMemo(() => {
    return set.items.map((it) => {
      const prod = findProduct(it.productId);
      const unitPrice = prod.prices[it.fabricCat] || prod.prices[1];
      return { ...it, prod, unitPrice, lineSum: unitPrice * it.qty };
    });
  }, [set]);

  const totalSum = enrichedItems.reduce((acc, r) => acc + r.lineSum, 0);

  return (
    <div className="rounded-[1.5rem] bg-white pt-[0.75rem] pb-[1.25rem] flex flex-col justify-between">
      <div>
        <div className="px-[0.75rem]">
          <div className="relative w-full aspect-[670/406] rounded-[1.125rem] overflow-hidden bg-[#F6F4F9]">
            <img
              src={set.image}
              alt={set.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            {set.pins.map((pin, idx) => {
              const isOpen = activePin === idx;
              const pinProd = findProduct(pin.productId);
              const pinName = pinProd ? pinProd.name : '';
              const pinPriceFrom = pinProd ? `от ${formatRub(pinProd.prices[1])}` : '';

              return (
                <div
                  key={`${pin.productId}-${idx}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${isOpen ? 'z-20' : 'z-10'}`}
                >
                  {isOpen && pinProd && (
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'product', productId: pinProd.id })}
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.38)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                      }}
                      className={`absolute bottom-full mb-[0.625rem] left-1/2 ${
                        pin.x > 83
                          ? '-translate-x-[68%]'
                          : pin.x < 17
                          ? '-translate-x-[32%]'
                          : '-translate-x-1/2'
                      } h-[1.9375rem] rounded-full pl-[0.875rem] pr-[0.3125rem] py-[0.25rem] inline-flex items-center gap-[0.625rem] whitespace-nowrap transition-transform duration-150 hover:scale-[1.02]`}
                    >
                      <span
                        className={`text-[0.75rem] font-medium leading-none ${
                          set.tooltipDarkText ? 'text-[#150A19]' : 'text-white'
                        }`}
                      >
                        {pinName}
                      </span>
                      <span className="rounded-full bg-white/[0.72] px-[0.625rem] py-[0.25rem] text-[0.75rem] font-medium leading-none text-[#3F2B46] tabular-nums">
                        {pinPriceFrom}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onMouseEnter={() => setActivePin(idx)}
                    onClick={() => setActivePin(idx)}
                    aria-label={pinName}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.38)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                    className="group/pin w-[1.625rem] h-[1.625rem] rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105"
                  >
                    <span
                      className={`w-[0.5rem] h-[0.5rem] rounded-full transition-colors duration-150 ${
                        isOpen
                          ? 'bg-[#6B3CF5]'
                          : 'bg-[#3F2B46] group-hover/pin:bg-[#6B3CF5]'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-[1.25rem] px-[1.25rem] flex items-baseline justify-between gap-4">
          <h3 className="text-[1.5rem] font-medium leading-[1.32] text-[#3F2B46]">
            {set.title}
          </h3>
          <span className="text-[1.5rem] font-medium leading-[1.28] text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(totalSum)}
          </span>
        </div>

        <div className="mt-[0.5rem] px-[1.25rem] flex items-center justify-between gap-4 text-[0.75rem] leading-[1.32] text-[#9C90A2]">
          <span>{set.subtitle}</span>
          <span className="shrink-0">за весь комплект</span>
        </div>

        <div className="mt-[1.25rem] px-[1.25rem] grid grid-cols-1 sm:grid-cols-3 gap-[0.625rem]">
          {enrichedItems.map((item, idx) => {
            const isHighlighted = set.pins[activePin]?.productId === item.prod.id;
            const thumbSrc =
              item.thumb ||
              item.prod.angles?.[0] ||
              item.prod.fitImage ||
              item.prod.image;

            return (
              <button
                key={item.prod.id + idx}
                type="button"
                onMouseEnter={() => {
                  const pIdx = set.pins.findIndex((p) => p.productId === item.prod.id);
                  if (pIdx >= 0) setActivePin(pIdx);
                }}
                onClick={() => onNavigate({ page: 'product', productId: item.prod.id })}
                className={`rounded-[1.125rem] bg-white border p-[0.3125rem] pb-[0.875rem] text-left transition ${
                  isHighlighted
                    ? 'border-[#DCD0FF]'
                    : 'border-[#F4F0FF] hover:border-[#DCD0FF]'
                }`}
              >
                <div className="relative h-[8.5rem] w-full rounded-[0.875rem] bg-[#F6F4F9] flex items-center justify-center overflow-hidden">
                  <img
                    src={thumbSrc}
                    alt={item.prod.name}
                    loading="lazy"
                    decoding="async"
                    className={`object-contain ${
                      item.thumb
                        ? 'w-[7.25rem] h-[7.25rem]'
                        : 'w-[9.5rem] h-[9.5rem] scale-[1.06]'
                    }`}
                  />
                  <span className="absolute right-[0.5rem] top-[0.5rem] h-[1.5rem] rounded-full bg-white px-[0.75rem] inline-flex items-center text-[0.75rem] font-medium text-[#3F2B46] tabular-nums">
                    {item.qty}&nbsp;шт.
                  </span>
                </div>
                <div className="mt-[0.75rem] px-[0.5rem] text-[0.75rem] font-medium leading-[1.32] text-[#3F2B46] truncate">
                  {item.prod.name}
                </div>
                <div className="mt-[0.2rem] px-[0.5rem] text-[0.75rem] font-normal leading-[1.32] text-[#9C90A2] tabular-nums">
                  {formatRub(item.unitPrice)} / шт.
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-[0.9375rem] px-[1.25rem]">
        <button
          type="button"
          onClick={() => onOpenSetInCart(set)}
          className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[0.8125rem] font-medium text-white hover:bg-[#5B2EE6] transition flex items-center justify-center"
        >
          Открыть подборку в корзине
        </button>
      </div>
    </div>
  );
}

export default function LiliaProductPage({
  product,
  onNavigate,
  onAddToCart,
  onToast,
}) {
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'dims'
  const [activeThumb, setActiveThumb] = useState(0);

  // Выбор ткани и цвета — по умолчанию Velutto · Беж (Кат. 2 · 19 400 ₽)
  const [selectedFabricId, setSelectedFabricId] = useState('velutto');
  const [selectedColorName, setSelectedColorName] = useState('Беж');

  // Единый попап выбора ткани и цвета
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupFocusFabricId, setPopupFocusFabricId] = useState('velutto');

  // Тираж (по умолчанию 12 шт., как в макете 1752:877: 12 × 19 400 = 232 800 ₽)
  const [qty, setQty] = useState(12);

  // Нижние табы
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'about' | 'warranty'

  const selectedFabric = useMemo(
    () => getFabricById(selectedFabricId),
    [selectedFabricId]
  );

  const selectedColor = useMemo(() => {
    return (
      selectedFabric.swatches.find((s) => s.name === selectedColorName) ||
      selectedFabric.swatches[0]
    );
  }, [selectedFabric, selectedColorName]);

  const popularFabrics = useMemo(
    () => POPULAR_FABRIC_IDS.map((id) => getFabricById(id)),
    []
  );

  const isPopularSelected = POPULAR_FABRIC_IDS.includes(selectedFabric.id);

  const angles = [
    './images/lilia-card/1.jpg',
    './images/lilia-card/2.jpg',
    './images/lilia-card/3.jpg',
    './images/lilia-card/4.jpg',
    './images/lilia-card/5.jpg',
  ];
  const prices = product.prices || { 1: 18200, 2: 19400, 3: 21300 };
  const unitPrice = prices[selectedFabric.category] || prices[2];
  const lineTotal = unitPrice * qty;

  // Подборка «Вечерний ресторан», в которой реально есть Полукресло Лилия (24 шт.)
  const liliaSet = useMemo(
    () =>
      CURATED_SETS.find((s) =>
        s.items.some((it) => it.productId === 'lilia')
      ) || CURATED_SETS[0],
    []
  );

  const handleOpenPopup = (focusId) => {
    setPopupFocusFabricId(focusId || selectedFabric.id);
    setPopupOpen(true);
  };

  const handleSelectPopularFabric = (fab, colorName) => {
    setSelectedFabricId(fab.id);
    const col =
      fab.swatches.find((s) => s.name === colorName) || fab.swatches[0];
    setSelectedColorName(col.name);
  };

  const handleApplyFromPopup = (fabId, colorName) => {
    setSelectedFabricId(fabId);
    setSelectedColorName(colorName);
    const fab = getFabricById(fabId);
    if (onToast) {
      onToast(`Выбрана обивка: ${fab.name} · ${colorName}`);
    }
  };

  const handleAddToCart = () => {
    onAddToCart({
      productId: product.id,
      fabricCat: selectedFabric.category,
      swatchName: `${selectedFabric.name} · ${selectedColor.name}`,
      swatchHex: selectedColor.hex,
      qty,
    });
  };

  const handleOpenSetInCart = (set) => {
    onAddToCart(
      set.items.map((it) => ({
        productId: it.productId,
        fabricCat: it.fabricCat,
        swatchName: it.swatchName,
        swatchHex: it.swatchHex,
        qty: it.qty,
      }))
    );
    onNavigate({ page: 'cart' });
  };

  return (
    <div className="dizio-container max-w-[82rem] px-4 sm:px-6 pt-10 sm:pt-14 pb-24 animate-fade-up">
      {/* Хлебные крошки и артикул */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-[#9C90A2]">
        <nav aria-label="Хлебные крошки" className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'catalog', category: 'Кресла' })}
            className="hover:text-[#3F2B46] transition"
          >
            Кресла
          </button>
          <span>/</span>
          <span className="text-[#69576F]">Полукресло Лилия</span>
        </nav>
        <span className="tabular-nums text-[#9C90A2]">Артикул: {product.sku || 'КРЕ-001'}</span>
      </div>

      {/* ===== БЛОК 1 · ВЕРХНИЙ ЭКРАН: ГАЛЕРЕЯ + КОНФИГУРАТОР (равная нижняя силовая линия) ===== */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] gap-6 lg:gap-8 items-stretch">
        {/* ЛЕВАЯ КОЛОНКА — ГАЛЕРЕЯ */}
        <div className="flex flex-col">
          <div className="relative rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden aspect-[4/3.15] flex items-center justify-center">
            {/* Стеклянный переключатель Фотографии / Размеры (мм) без бордера */}
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.45)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }}
              className="absolute top-4 left-4 z-20 inline-flex items-center rounded-full p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`h-8 px-4 rounded-full text-[0.75rem] font-medium transition ${
                  viewMode === 'photo'
                    ? 'bg-[#3F2B46] text-white'
                    : 'text-[#3F2B46] hover:text-[#1E1324]'
                }`}
              >
                Фотографии
              </button>
              <button
                type="button"
                onClick={() => setViewMode('dims')}
                className={`h-8 px-4 rounded-full text-[0.75rem] font-medium transition ${
                  viewMode === 'dims'
                    ? 'bg-[#3F2B46] text-white'
                    : 'text-[#3F2B46] hover:text-[#1E1324]'
                }`}
              >
                Размеры (мм)
              </button>
            </div>

            {viewMode === 'photo' ? (
              <img
                src={angles[activeThumb] || angles[0]}
                alt={`${product.name} — ракурс ${activeThumb + 1}`}
                className={`w-full h-full select-none ${
                  activeThumb >= 3 ? 'object-cover' : 'object-cover mix-blend-multiply'
                }`}
              />
            ) : (
              <LiliaBlueprintSvg />
            )}
          </div>

          {/* Нижний ряд миниатюр — скрываем в режиме «Размеры (мм)» */}
          {viewMode === 'photo' && (
            <div className="mt-3 grid grid-cols-5 gap-2.5">
              {angles.map((src, idx) => {
                const isAct = idx === activeThumb;
                return (
                  <button
                    key={src + idx}
                    type="button"
                    onClick={() => setActiveThumb(idx)}
                    aria-label={`Ракурс ${idx + 1}`}
                    className={`aspect-[4/3] rounded-[0.875rem] bg-[#F6F4F9] overflow-hidden transition flex items-center justify-center ${
                      isAct
                        ? 'ring-2 ring-[#6B3CF5]'
                        : 'hover:ring-2 hover:ring-[#D9CFE8]'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Файлы модели для проекта — 2 кнопки строго одинаковой ширины БЕЗ бордеров */}
          <div className="mt-auto pt-3.5">
            <div className="rounded-[1.125rem] bg-[#F6F4F9] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[0.8125rem] text-[#69576F] shrink-0">
                Файлы модели для проекта:
              </span>
              <div className="grid grid-cols-2 gap-2.5 w-full sm:w-[25rem]">
                <button
                  type="button"
                  onClick={() =>
                    triggerStubDownload(
                      'DI-ZIO_Lilia_KRE-001_3D_model_info.txt',
                      'DI·ZIO — 3D-модель Полукресло Лилия (КРЕ-001)\nГабариты: 530 × 590 × 840 мм, посадка 480 мм.\nФорматы в архиве проекта: .max (3ds Max / Corona / V-Ray), .obj, .fbx.\n',
                      onToast,
                      'Файл загружается: 3D-модель Лилия (max / obj)'
                    )
                  }
                  className="h-9 px-3 rounded-full bg-white text-[0.75rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <path
                      d="M8 1.5L13.5 4.7V11.3L8 14.5L2.5 11.3V4.7L8 1.5Z"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2.5 4.7L8 7.9L13.5 4.7M8 7.9V14.5"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Скачать 3D (max / obj)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    triggerStubDownload(
                      'DI-ZIO_Lilia_KRE-001_Techpassport.txt',
                      'DI·ZIO — Технический паспорт изделия\nМодель: Полукресло Лилия (КРЕ-001)\nГабариты: 530 × 590 × 840 мм · Высота сиденья: 480 мм\nКаркас: Металл, чёрный матовый (RAL 9005)\nГарантия: 3 года по договору\n',
                      onToast,
                      'Файл загружается: Техпаспорт PDF (КРЕ-001)'
                    )
                  }
                  className="h-9 px-3 rounded-full bg-white text-[0.75rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" className="shrink-0">
                    <rect
                      x="3"
                      y="1.75"
                      width="10"
                      height="12.5"
                      rx="1.8"
                      stroke="currentColor"
                      strokeWidth="1.35"
                    />
                    <path
                      d="M5.5 5.5H10.5M5.5 8.2H10.5M5.5 10.9H8.5"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Техпаспорт PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА — РАСТЯНУТА РОВНО ДО НИЖНЕЙ ГРАНИЦЫ ЛЕВОЙ КОЛОНКИ */}
        <div className="flex flex-col h-full">
          <h1 className="text-[2rem] sm:text-[2.25rem] font-medium leading-[1.16] text-[#2F1E36]">
            {product.name}
          </h1>

          {/* Цена (без плашки «Под заказ») */}
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="text-[1.625rem] font-semibold text-[#2F1E36] tabular-nums">
              {formatRub(unitPrice)}
            </span>
            <span className="text-[0.8125rem] text-[#9C90A2]">
              за 1 шт. без НДС
            </span>
          </div>

          {/* Секция выбора обивки — растягивается, чтобы заполнить высоту правой колонки с воздухом */}
          <div className="mt-6 pt-6 border-t border-[#EEEAF4] flex-1 flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-3.5">
              <span className="text-[0.8125rem] font-medium text-[#3F2B46]">
                Материал обивки (самые популярные)
              </span>
              <button
                type="button"
                onClick={() => handleOpenPopup(selectedFabric.id)}
                className="text-[0.8125rem] font-medium text-[#6B3CF5] hover:text-[#5528D8] transition whitespace-nowrap"
              >
                все 14 тканей →
              </button>
            </div>

            {/* 3 вытянутые карточки популярных тканей по обновлённому 1752:877 (без «Кат.», циклы внизу справа + ? тултип) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
              {popularFabrics.map((fab) => {
                const isAct = selectedFabric.id === fab.id;
                const fabPrice = prices[fab.category] || prices[1];
                const visibleSwatches = fab.swatches.slice(0, 4);
                const tooltipText =
                  fab.martindale >= 60000
                    ? 'Тест Мартиндейла на истираемость. 60 000 циклов — повышенная износостойкость для залов с интенсивной посадкой.'
                    : 'Тест Мартиндейла на истираемость. 40 000 циклов — контрактный класс для ресторанов и кафе с ежедневной посадкой.';

                return (
                  <div
                    key={fab.id}
                    role="button"
                    tabIndex={0}
                    onClick={() =>
                      handleSelectPopularFabric(
                        fab,
                        isAct ? selectedColor.name : fab.swatches[0].name
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectPopularFabric(
                          fab,
                          isAct ? selectedColor.name : fab.swatches[0].name
                        );
                      }
                    }}
                    className={`rounded-[1.25rem] p-3 cursor-pointer transition flex flex-col ${
                      isAct
                        ? 'bg-[#35233B] text-white'
                        : 'bg-[#F6F4F9] hover:bg-[#EFEBF5] text-[#2F1E36]'
                    }`}
                  >
                    <div className="flex-1 flex flex-col">
                      {/* Превью текстуры ткани */}
                      <div className="relative flex-1 min-h-[6.75rem] w-full rounded-[0.875rem] overflow-hidden bg-[#D5C9BC]">
                        {fab.textureImage && (
                          <img
                            src={fab.textureImage}
                            alt={`${fab.name}, ${fab.type}`}
                            className="w-full h-full object-cover"
                          />
                        )}
                        {fab.popularBadge && (
                          <span className="absolute top-2 right-2 rounded-full bg-white/95 px-2.5 py-0.5 text-[0.6875rem] font-medium text-[#2F1E36]">
                            {fab.popularBadge}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 px-0.5 text-[0.8125rem] font-medium leading-snug">
                        {fab.name}, {fab.type}
                      </div>
                    </div>

                    <div className="pt-6 px-0.5">
                      <div
                        className={`text-[0.72rem] mb-2 truncate ${
                          isAct ? 'text-white/80' : 'text-[#8E8296]'
                        }`}
                      >
                        {isAct
                          ? `Цвет: ${selectedColor.name}`
                          : `${fab.swatches.length} ${pluralShade(fab.swatches.length)}:`}
                      </div>

                      {/* Свотчи + кнопка открытия попапа на этой ткани */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {visibleSwatches.map((sw) => {
                          const isSwAct = isAct && selectedColor.name === sw.name;
                          return (
                            <button
                              key={sw.name}
                              type="button"
                              title={sw.name}
                              aria-label={`${fab.name}: ${sw.name}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectPopularFabric(fab, sw.name);
                              }}
                              className={`w-5 h-5 rounded-full transition flex items-center justify-center ${
                                isSwAct
                                  ? 'ring-2 ring-[#B89BFF] ring-offset-1 ring-offset-[#35233B]'
                                  : 'hover:scale-110'
                              }`}
                            >
                              <span
                                className="w-full h-full rounded-full"
                                style={{
                                  backgroundColor: sw.hex,
                                  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.12)',
                                }}
                              />
                            </button>
                          );
                        })}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenPopup(fab.id);
                          }}
                          title={`Все оттенки ${fab.name}`}
                          className={`h-5 px-2 rounded-full text-[0.6875rem] font-medium transition ${
                            isAct
                              ? 'bg-white/15 text-white hover:bg-white/25'
                              : 'bg-white text-[#69576F] hover:text-[#6B3CF5]'
                          }`}
                        >
                          +
                        </button>
                      </div>

                      {/* Нижняя строка: Цена слева + Циклы Мартиндейла с ? тултипом справа */}
                      <div className="mt-4 flex items-center justify-between gap-1.5">
                        <span className="text-[0.9375rem] font-semibold tabular-nums whitespace-nowrap">
                          {formatRub(fabPrice)}
                        </span>

                        <div
                          className="relative group/mart inline-flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span
                            className={`text-[0.7rem] tabular-nums whitespace-nowrap ${
                              isAct ? 'text-white/65' : 'text-[#9C90A2]'
                            }`}
                          >
                            {formatMartindaleShort(fab.martindale)}
                          </span>
                          <span
                            aria-label="Что такое циклы Мартиндейла"
                            className={`w-3.5 h-3.5 rounded-full inline-flex items-center justify-center text-[0.625rem] font-semibold leading-none cursor-help transition ${
                              isAct
                                ? 'bg-white/18 text-white/85 group-hover/mart:bg-[#6B3CF5] group-hover/mart:text-white'
                                : 'bg-white text-[#8E8296] group-hover/mart:bg-[#6B3CF5] group-hover/mart:text-white'
                            }`}
                          >
                            ?
                          </span>

                          {/* Аккуратный hover-тултип про циклы Мартиндейла */}
                          <div
                            role="tooltip"
                            className="pointer-events-none opacity-0 translate-y-1 group-hover/mart:opacity-100 group-hover/mart:translate-y-0 transition-all duration-150 absolute bottom-full right-0 mb-2 z-30 w-[13.5rem] rounded-[0.75rem] bg-[#1E1324] text-white px-3 py-2.5 text-[0.72rem] leading-[1.45] font-normal shadow-[0_10px_28px_rgba(18,10,22,0.28)]"
                          >
                            {tooltipText}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Активная плашка, если выбрана одна из остальных 11 тканей каталога */}
            {!isPopularSelected && (
              <div className="mt-3 rounded-[1rem] bg-[#35233B] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-7 h-7 rounded-full ring-2 ring-[#B89BFF] shrink-0"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <div className="min-w-0">
                    <div className="text-[0.8125rem] font-medium truncate">
                      Выбрано из каталога: {selectedFabric.fullName || selectedFabric.name} · {selectedColor.name}
                    </div>
                    <div className="text-[0.72rem] text-white/65">
                      {formatMartindaleShort(selectedFabric.martindale)} · {formatRub(unitPrice)} / шт.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenPopup(selectedFabric.id)}
                  className="text-[0.75rem] font-medium text-[#C8B2FF] hover:text-white transition shrink-0"
                >
                  Изменить →
                </button>
              </div>
            )}
          </div>

          {/* Блок тиража и кнопки «Добавить в корзину» — БЕЗ бордеров у счётчика и пилюль */}
          <div className="mt-3 rounded-[1.5rem] bg-[#F6F4F9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Счётчик - [12 шт.] + без бордера */}
                <div className="inline-flex items-center h-9 rounded-full bg-white px-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Уменьшить количество"
                    className="w-7 h-7 rounded-full text-[#69576F] hover:bg-[#F6F4F9] transition flex items-center justify-center text-[1rem]"
                  >
                    −
                  </button>
                  <span className="min-w-[3.75rem] text-center text-[0.8125rem] font-medium text-[#2F1E36] tabular-nums">
                    {qty} шт.
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Увеличить количество"
                    className="w-7 h-7 rounded-full bg-[#6B3CF5] text-white hover:bg-[#5B2EE6] transition flex items-center justify-center text-[1rem]"
                  >
                    +
                  </button>
                </div>

                {/* Быстрые пресеты тиража — без бордеров */}
                <div className="flex items-center gap-1.5">
                  {QTY_PRESETS.map((preset) => {
                    const isAct = qty === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQty(preset)}
                        className={`h-9 px-3 rounded-full text-[0.75rem] font-medium transition tabular-nums ${
                          isAct
                            ? 'bg-[#35233B] text-white'
                            : 'bg-white text-[#69576F] hover:text-[#2F1E36]'
                        }`}
                      >
                        {preset} шт.
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-[1.375rem] font-semibold text-[#2F1E36] tabular-nums ml-auto">
                {formatRub(lineTotal)}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-3.5 h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5B2EE6] transition flex items-center justify-center"
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>

      {/* ===== БЛОК 2 · ТАБЫ: ХАРАКТЕРИСТИКИ / О МОДЕЛИ / ГАРАНТИЯ И КАЧЕСТВО (воздух ~3×) ===== */}
      <section className="mt-28 sm:mt-32">
        <div className="flex items-center gap-8 border-b border-[#EAE5F0]">
          {[
            { id: 'specs', label: 'Характеристики' },
            { id: 'about', label: 'О модели' },
            { id: 'warranty', label: 'Гарантия и качество' },
          ].map((tab) => {
            const isAct = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3.5 text-[0.9375rem] font-medium transition border-b-2 -mb-[1px] ${
                  isAct
                    ? 'border-[#6B3CF5] text-[#2F1E36]'
                    : 'border-transparent text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ТАБ 1: Характеристики */}
        {activeTab === 'specs' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-[1rem] font-medium text-[#2F1E36] mb-3">
                Габариты и назначение
              </h2>
              <dl className="divide-y divide-[#EFEBF5] text-[0.875rem]">
                {[
                  ['Ширина', '530 мм'],
                  ['Глубина', '590 мм'],
                  ['Высота', '840 мм'],
                  ['Высота сиденья', '480 мм'],
                  ['Тип', 'Полукресло'],
                  ['Где применяется', 'Кофейня, лаунж, отель, лобби, ресторан'],
                ].map(([label, value]) => (
                  <div key={label} className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#9C90A2]">{label}</dt>
                    <dd className="text-[#2F1E36] font-medium text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="text-[1rem] font-medium text-[#2F1E36] mb-3">
                Материалы и обивка
              </h2>
              <dl className="divide-y divide-[#EFEBF5] text-[0.875rem]">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Каркас</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    Металл, чёрный матовый (RAL 9005)
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Обивка</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    {selectedFabric.fullName || selectedFabric.name} ({selectedFabric.type}), кат. {selectedFabric.category}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="text-[#9C90A2]">Выбранный оттенок</dt>
                  <dd className="text-[#2F1E36] font-medium inline-flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{
                        backgroundColor: selectedColor.hex,
                        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.14)',
                      }}
                    />
                    <span>{selectedColor.name}</span>
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Износостойкость</dt>
                  <dd className="text-[#2F1E36] font-medium text-right tabular-nums">
                    {Number(selectedFabric.martindale).toLocaleString('ru-RU')} циклов Мартиндейла
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Защита</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    Easy Clean
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Живой образец ткани</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    {selectedFabric.sampleInStock ? 'В наличии' : 'Под запрос'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* ТАБ 2: О модели — только проверенные факты из таблицы Dizio (без выдуманного копирайта) */}
        {activeTab === 'about' && (
          <div className="mt-8 max-w-[44rem] space-y-3 text-[0.9375rem] leading-[1.6] text-[#4C3954]">
            <p>
              Полукресло «Лилия» (артикул КРЕ-001) — модель для залов HoReCa: кофейни,
              лаунж-зоны, отели, лобби и рестораны.
            </p>
            <p>
              Габариты 530 × 590 × 840 мм, высота посадки 480 мм. Каркас выполнен из
              металла с чёрным матовым покрытием RAL 9005. Доступно исполнение в любой
              из 14 контрактных тканей каталога Dizio с защитой Easy Clean.
            </p>
          </div>
        )}

        {/* ТАБ 3: Гарантия и качество — белые карточки на #FAF9FC БЕЗ бордеров, без фейковых PDF */}
        {activeTab === 'warranty' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[1.25rem] bg-white p-6">
              <div className="text-[1rem] font-medium text-[#2F1E36]">
                Гарантия 3 года по договору
              </div>
              <p className="mt-2 text-[0.875rem] leading-[1.55] text-[#69576F]">
                Распространяется на каркас и пошив каждого изделия при коммерческой
                эксплуатации в залах HoReCa.
              </p>
            </div>
            <div className="rounded-[1.25rem] bg-white p-6">
              <div className="text-[1rem] font-medium text-[#2F1E36]">
                Проверка ОТК до упаковки
              </div>
              <p className="mt-2 text-[0.875rem] leading-[1.55] text-[#69576F]">
                Контроль геометрии, устойчивости опор и качества обивки перед отгрузкой
                партии со склада производства.
              </p>
            </div>
            <div className="rounded-[1.25rem] bg-[#F4F1F8] p-6">
              <div className="text-[1rem] font-medium text-[#2F1E36]">
                Документы на изделие
              </div>
              <p className="mt-2 text-[0.875rem] leading-[1.55] text-[#69576F]">
                Руководство по эксплуатации, гарантийные обязательства и декларация
                соответствия будут прикреплены в карточку после выгрузки комплекта
                документов со стороны производства.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* ===== БЛОК 3 · ГДЕ ИСПОЛЬЗУЕТСЯ ЭТА МЕБЕЛЬ (только 1 карточка подборки «Вечерний ресторан», воздух ~3×) ===== */}
      <section className="mt-28 sm:mt-32">
        <h2 className="text-[1.5rem] font-medium text-[#2F1E36] mb-7">
          Где используется эта мебель
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InlineCuratedSetCard
            set={liliaSet}
            onOpenSetInCart={handleOpenSetInCart}
            onNavigate={onNavigate}
          />
        </div>
      </section>

      {/* Единый интерактивный попап выбора ткани и цвета */}
      <FabricPickerModal
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        onApply={handleApplyFromPopup}
        product={product}
        initialFabricId={popupFocusFabricId}
        initialColorName={
          popupFocusFabricId === selectedFabric.id
            ? selectedColor.name
            : getFabricById(popupFocusFabricId).swatches[0].name
        }
      />
    </div>
  );
}
