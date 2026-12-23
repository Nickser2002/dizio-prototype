import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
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

// Карточка готовой подборки с интерактивными стеклянными точками (как на главной)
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
    <div className="rounded-[1.5rem] bg-white pt-[0.75rem] pb-[1.25rem] flex flex-col justify-between border border-[#F0ECF6]">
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
  onOpenManager,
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

  const angles = ['./images/lilia-card/1.jpg', './images/lilia-card/2.jpg', './images/lilia-card/3.jpg', './images/lilia-card/4.jpg', './images/lilia-card/5.jpg'];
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

  // Похожие модели для зала (реальные кресла/полукресла из каталога)
  const similarModels = useMemo(() => {
    const ids = ['dolce', 'pong', 'hank', 'teo'];
    return ids
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean);
  }, []);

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
    <div className="dizio-container max-w-[82rem] px-4 sm:px-6 pt-6 pb-16 animate-fade-up">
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

      {/* ===== ВЕРХНИЙ ЭКРАН: ГАЛЕРЕЯ + КОНФИГУРАТОР ===== */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-6 lg:gap-8 items-start">
        {/* ЛЕВАЯ КОЛОНКА — ГАЛЕРЕЯ */}
        <div>
          <div className="relative rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden aspect-[4/3.1] flex items-center justify-center">
            {/* Переключатель Фотографии / Размеры (мм) */}
            <div className="absolute top-4 left-4 z-20 inline-flex items-center rounded-full bg-white/90 backdrop-blur-sm p-1 shadow-[0_2px_10px_rgba(63,43,70,0.06)]">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`h-8 px-4 rounded-full text-[0.75rem] font-medium transition ${
                  viewMode === 'photo'
                    ? 'bg-[#3F2B46] text-white'
                    : 'text-[#69576F] hover:text-[#3F2B46]'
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
                    : 'text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                Размеры (мм)
              </button>
            </div>

            {viewMode === 'photo' ? (
              <>
                <img
                  src={angles[activeThumb] || angles[0]}
                  alt={`${product.name} — ракурс ${activeThumb + 1}`}
                  className={`w-full h-full select-none ${activeThumb >= 3 ? 'object-cover' : 'object-cover mix-blend-multiply'}`}
                />
                {/* Аккуратная полупрозрачная плашка выбранной ткани */}
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.84)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                  }}
                  className="absolute bottom-3.5 left-4 z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.75rem] text-[#3F2B46] border border-white/80 shadow-[0_2px_12px_rgba(63,43,70,0.06)]"
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <span>
                    Выбрано: <strong className="font-medium">{selectedFabric.name} · {selectedColor.name}</strong>
                    <span className="text-[#8E8296]"> · на фото образец модели</span>
                  </span>
                </div>
              </>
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
                    className={`aspect-[4/3] rounded-[0.875rem] bg-[#F6F4F9] overflow-hidden border-2 transition flex items-center justify-center ${
                      isAct
                        ? 'border-[#6B3CF5]'
                        : 'border-transparent hover:border-[#D9CFE8]'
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

          {/* Файлы модели для проекта */}
          <div className="mt-3.5 rounded-[1.125rem] bg-[#F6F4F9] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[0.8125rem] text-[#69576F]">
              Файлы модели для проекта:
            </span>
            <div className="flex flex-wrap items-center gap-2">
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
                className="h-9 px-4 rounded-full bg-white border border-[#E7E2EE] text-[0.75rem] font-medium text-[#3F2B46] hover:border-[#6B3CF5] hover:text-[#6B3CF5] transition inline-flex items-center gap-2"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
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
                className="h-9 px-4 rounded-full bg-white border border-[#E7E2EE] text-[0.75rem] font-medium text-[#3F2B46] hover:border-[#6B3CF5] hover:text-[#6B3CF5] transition inline-flex items-center gap-2"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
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

        {/* ПРАВАЯ КОЛОНКА — КОНФИГУРАТОР И КОРЗИНА */}
        <div>
          <h1 className="text-[2rem] sm:text-[2.25rem] font-medium leading-[1.16] text-[#2F1E36]">
            {product.name}
          </h1>

          {/* Цена и срок производства */}
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[1.625rem] font-semibold text-[#2F1E36] tabular-nums">
                {formatRub(unitPrice)}
              </span>
              <span className="text-[0.8125rem] text-[#9C90A2]">
                за 1 шт. без НДС
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EEFF] px-3 py-1 text-[0.75rem] font-medium text-[#6B3CF5]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />
              Под заказ · 14–21 день
            </span>
          </div>

          <div className="mt-5 pt-5 border-t border-[#EEEAF4]">
            <div className="flex items-center justify-between gap-3 mb-3">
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

            {/* 3 ровные карточки популярных тканей */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {popularFabrics.map((fab) => {
                const isAct = selectedFabric.id === fab.id;
                const fabPrice = prices[fab.category] || prices[1];
                const visibleSwatches = fab.swatches.slice(0, 4);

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
                    className={`rounded-[1.25rem] p-2.5 cursor-pointer transition border flex flex-col justify-between ${
                      isAct
                        ? 'bg-[#35233B] border-[#35233B] text-white'
                        : 'bg-[#F6F4F9] border-transparent hover:border-[#D9CFE8] text-[#2F1E36]'
                    }`}
                  >
                    <div>
                      {/* Превью текстуры ткани */}
                      <div className="relative h-[5.75rem] w-full rounded-[0.875rem] overflow-hidden bg-[#D5C9BC]">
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

                      <div className="mt-2.5 px-1">
                        <div className="text-[0.8125rem] font-medium leading-tight">
                          {fab.name}, {fab.type}
                        </div>
                        <div
                          className={`mt-0.5 text-[0.6875rem] ${
                            isAct ? 'text-white/60' : 'text-[#9C90A2]'
                          }`}
                        >
                          Кат. {fab.category} · {formatMartindaleShort(fab.martindale)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 px-1">
                      <div
                        className={`text-[0.72rem] mb-1.5 truncate ${
                          isAct ? 'text-white/80' : 'text-[#8E8296]'
                        }`}
                      >
                        {isAct
                          ? `Цвет: ${selectedColor.name}`
                          : `${fab.swatches.length} оттенков:`}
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
                                className="w-full h-full rounded-full border border-black/15"
                                style={{ backgroundColor: sw.hex }}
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

                      <div className="mt-3 text-[0.9375rem] font-semibold tabular-nums">
                        {formatRub(fabPrice)}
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
                    className="w-7 h-7 rounded-full border-2 border-[#B89BFF] shrink-0"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <div className="min-w-0">
                    <div className="text-[0.8125rem] font-medium truncate">
                      Выбрано из каталога: {selectedFabric.fullName || selectedFabric.name} · {selectedColor.name}
                    </div>
                    <div className="text-[0.72rem] text-white/65">
                      Кат. {selectedFabric.category} · {formatMartindaleShort(selectedFabric.martindale)} · {formatRub(unitPrice)} / шт.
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

          {/* Блок тиража и кнопки «Добавить в корзину» */}
          <div className="mt-4 rounded-[1.5rem] bg-[#F6F4F9] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Счётчик - [12 шт.] + */}
                <div className="inline-flex items-center h-9 rounded-full bg-white px-1 border border-[#ECE7F4]">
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

                {/* Быстрые пресеты тиража */}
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

      {/* ===== ТАБЫ: ХАРАКТЕРИСТИКИ / О МОДЕЛИ / ГАРАНТИЯ И КАЧЕСТВО ===== */}
      <section className="mt-12">
        <div className="flex items-center gap-7 border-b border-[#EAE5F0]">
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
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-10">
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
                  <div key={label} className="py-3 flex items-baseline justify-between gap-4">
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
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Каркас</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    Металл, чёрный матовый (RAL 9005)
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Обивка</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    {selectedFabric.fullName || selectedFabric.name} ({selectedFabric.type}), кат. {selectedFabric.category}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <dt className="text-[#9C90A2]">Выбранный оттенок</dt>
                  <dd className="text-[#2F1E36] font-medium inline-flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span>{selectedColor.name}</span>
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Износостойкость</dt>
                  <dd className="text-[#2F1E36] font-medium text-right tabular-nums">
                    {Number(selectedFabric.martindale).toLocaleString('ru-RU')} циклов Мартиндейла
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Защита</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    Easy Clean · лёгкая чистка пятен
                  </dd>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Живой образец ткани</dt>
                  <dd className="text-[#2F1E36] font-medium text-right">
                    {selectedFabric.sampleInStock ? 'В наличии на производстве' : 'Под запрос'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        {/* ТАБ 2: О модели */}
        {activeTab === 'about' && (
          <div className="mt-7 max-w-[48rem] space-y-4 text-[0.9375rem] leading-[1.6] text-[#4C3954]">
            <p>
              «Лилия» — компактное полукресло с обхватывающей спинкой, рассчитанное на
              долгую посадку гостей в ресторанах, кофейнях, лаунж-зонах и отельных лобби.
              Ширина 530 мм позволяет ставить модель плотно вокруг стандартных обеденных
              столов, сохраняя удобную поддержку спины и локтей.
            </p>
            <p>
              В основе — сварной металлический каркас с матовым порошковым покрытием RAL 9005,
              устойчивым к сколам и ежедневной уборке зала. Наполнитель сиденья держит форму
              при высокой проходимости, а любая из 14 контрактных тканей каталога Dizio
              имеет пропитку Easy Clean.
            </p>
            <p className="text-[#8E8296] text-[0.875rem]">
              Перед запуском партии в цех отправляем живые образцы выбранной обивки,
              чтобы утвердить оттенок при освещении вашего зала.
            </p>
          </div>
        )}

        {/* ТАБ 3: Гарантия и качество */}
        {activeTab === 'warranty' && (
          <div className="mt-7 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8">
            <div className="space-y-4">
              <div className="rounded-[1.25rem] bg-white border border-[#EFEBF5] p-5">
                <div className="text-[1rem] font-medium text-[#2F1E36]">
                  Гарантия 3 года по договору
                </div>
                <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-[#69576F]">
                  Распространяется на прочность каркаса, сварные узлы и качество пошива
                  каждого полукресла при коммерческой эксплуатации в залах HoReCa.
                </p>
              </div>
              <div className="rounded-[1.25rem] bg-white border border-[#EFEBF5] p-5">
                <div className="text-[1rem] font-medium text-[#2F1E36]">
                  Проверка ОТК перед упаковкой
                </div>
                <p className="mt-1.5 text-[0.875rem] leading-[1.55] text-[#69576F]">
                  Каждая единица проходит контроль геометрии, устойчивости опор и натяжения
                  обивки. При необходимости делаем фотоотчёт готовой партии до отгрузки.
                </p>
              </div>
            </div>

            <div className="rounded-[1.25rem] bg-[#F6F4F9] p-5">
              <div className="text-[0.9375rem] font-medium text-[#2F1E36] mb-3">
                Документы для комплектации и договора
              </div>
              <div className="space-y-2.5">
                {[
                  {
                    title: 'Декларация соответствия ЕАЭС',
                    meta: 'PDF · для коммерческих объектов',
                    file: 'DI-ZIO_Declaration_EAEU.txt',
                  },
                  {
                    title: 'Руководство по эксплуатации и уходу',
                    meta: 'PDF · чистка тканей Easy Clean',
                    file: 'DI-ZIO_Care_Guide.txt',
                  },
                  {
                    title: 'Гарантийный лист (3 года)',
                    meta: 'PDF · образец приложения к договору',
                    file: 'DI-ZIO_Warranty_3y.txt',
                  },
                ].map((doc) => (
                  <button
                    key={doc.title}
                    type="button"
                    onClick={() =>
                      triggerStubDownload(
                        doc.file,
                        `DI·ZIO — ${doc.title}\nМодель: Полукресло Лилия (КРЕ-001)\n`,
                        onToast,
                        `Документ загружается: ${doc.title}`
                      )
                    }
                    className="w-full rounded-[0.875rem] bg-white border border-[#EAE5F0] px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-[#6B3CF5] transition"
                  >
                    <div>
                      <div className="text-[0.8125rem] font-medium text-[#2F1E36]">
                        {doc.title}
                      </div>
                      <div className="text-[0.72rem] text-[#9C90A2]">{doc.meta}</div>
                    </div>
                    <span className="text-[0.75rem] font-medium text-[#6B3CF5] shrink-0">
                      Скачать
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ===== ГДЕ ИСПОЛЬЗУЕТСЯ ЭТА МЕБЕЛЬ ===== */}
      <section className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <h2 className="text-[1.5rem] font-medium text-[#2F1E36]">
            Где используется эта мебель
          </h2>
          <span className="text-[0.8125rem] text-[#9C90A2]">
            Готовая подборка с «Полукреслом Лилия» и похожие модели для зала
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Левая карточка: реальная подборка «Вечерний ресторан» с Лилией */}
          <InlineCuratedSetCard
            set={liliaSet}
            onOpenSetInCart={handleOpenSetInCart}
            onNavigate={onNavigate}
          />

          {/* Правая карточка: Похожие модели для зала (без чужой подборки без Лилии) */}
          <div className="rounded-[1.5rem] bg-white p-5 sm:p-6 border border-[#F0ECF6] flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-[1.375rem] font-medium text-[#3F2B46]">
                    Похожие модели для зала
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-[#9C90A2]">
                    Кресла и стулья в близких габаритах для ресторанов и кофеен
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {similarModels.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'product', productId: item.id })}
                    className="group rounded-[1.125rem] border border-[#F0ECF6] hover:border-[#D5C6FA] bg-white p-2.5 text-left transition flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full rounded-[0.875rem] bg-[#F6F4F9] flex items-center justify-center overflow-hidden p-3">
                      <img
                        src={item.angles?.[0] || item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="mt-2.5 px-1">
                      <div className="text-[0.875rem] font-medium text-[#2F1E36] truncate">
                        {item.name}
                      </div>
                      <div className="mt-0.5 flex items-baseline justify-between gap-2">
                        <span className="text-[0.8125rem] font-semibold text-[#3F2B46] tabular-nums">
                          от {formatRub(item.prices[1])}
                        </span>
                        <span className="text-[0.7rem] text-[#9C90A2] truncate">
                          {item.sku}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Кресла' })}
                className="flex-1 h-[3.25rem] rounded-full bg-[#F6F4F9] text-[0.8125rem] font-medium text-[#3F2B46] hover:bg-[#ECE7F4] transition flex items-center justify-center"
              >
                Все кресла в каталоге →
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Подбор ткани и расчёт партии «Лилия»',
                    subtitle: `Выбрано: ${selectedFabric.name} · ${selectedColor.name}, ${qty} шт. (${formatRub(lineTotal)})`,
                    withFile: true,
                  })
                }
                className="h-[3.25rem] px-5 rounded-full border border-[#E3DCEB] text-[0.8125rem] font-medium text-[#3F2B46] hover:border-[#6B3CF5] hover:text-[#6B3CF5] transition"
              >
                Запросить образцы
              </button>
            </div>
          </div>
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
