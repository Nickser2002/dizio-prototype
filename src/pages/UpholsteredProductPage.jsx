import React, { useState, useMemo, useEffect } from 'react';
import QtyInput from '../components/QtyInput';
import {
  CURATED_SETS,
  findProduct,
  formatRub,
} from '../data/dizioData';
import {
  POPULAR_FABRIC_IDS,
  getFabricById,
  getSwatchImage,
  formatMartindaleShort,
} from '../data/fabricsData';
import FabricPickerModal from '../components/FabricPickerModal';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import FurnitureBlueprintSvg from '../components/FurnitureBlueprintSvg';
import {
  getSeatHeightMm,
  getBlueprintKind,
  getModelTypeLabel,
  parseDims,
  isUpholsteredWholesale,
  getUpholsteredUnitPrice,
} from '../data/upholsteredMeta';
import { PRODUCTS } from '../data/dizioData';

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
export function InlineCuratedSetCard({ set, productId, onOpenSetInCart, onNavigate }) {
  const defaultPinIdx = Math.max(
    0,
    set.pins.findIndex((p) => p.productId === productId || p.defaultOpen)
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
                        className={`text-[12px] font-medium leading-none ${
                          set.tooltipDarkText ? 'text-[#150A19]' : 'text-white'
                        }`}
                      >
                        {pinName}
                      </span>
                      <span className="rounded-full bg-white/[0.72] px-[0.625rem] py-[0.25rem] text-[12px] font-medium leading-none text-[#3F2B46] tabular-nums">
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
          <h3 className="text-[26px] font-medium leading-[1.32] text-[#3F2B46]">
            {set.title}
          </h3>
          <span className="text-[26px] font-medium leading-[1.28] text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(totalSum)}
          </span>
        </div>

        <div className="mt-[0.5rem] px-[1.25rem] flex items-center justify-between gap-4 text-[12px] leading-[1.32] text-[#9C90A2]">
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
                  <span className="absolute right-[0.5rem] top-[0.5rem] h-[1.5rem] rounded-full bg-white px-[0.75rem] inline-flex items-center text-[12px] font-medium text-[#3F2B46] tabular-nums">
                    {item.qty}&nbsp;шт.
                  </span>
                </div>
                <div className="mt-[0.75rem] px-[0.5rem] text-[16px] font-medium leading-[1.25] text-[#3F2B46] truncate">
                  {item.prod.name}
                </div>
                <div className="mt-[0.375rem] px-[0.5rem] text-[14px] font-normal leading-[1.3] text-[#9C90A2] tabular-nums">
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
          className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5B2EE6] transition flex items-center justify-center"
        >
          Открыть подборку в корзине
        </button>
      </div>
    </div>
  );
}

export default function UpholsteredProductPage({
  product,
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'dims'
  const [activeThumb, setActiveThumb] = useState(0);

  // Выбор ткани и цвета — по умолчанию Velutto, Беж (Кат. 2, 19 400 ₽)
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

  // Оттенок, показанный на каждой из 3 карточек популярных тканей (запоминается для каждой карточки отдельно)
  const [cardColorByFabric, setCardColorByFabric] = useState({ velutto: 'Беж' });
  const rememberCardColor = (fabId, colorName) => {
    if (!POPULAR_FABRIC_IDS.includes(fabId)) return;
    setCardColorByFabric((prev) => (prev[fabId] === colorName ? prev : { ...prev, [fabId]: colorName }));
  };


  // При переходе между моделями сбрасываем вид, ракурс, попап и вкладку
  useEffect(() => {
    setViewMode('photo');
    setActiveThumb(0);
    setPopupOpen(false);
    setActiveTab('specs');
  }, [product.id]);

  // Фото модели всегда из её собственной папки каталога (совпадает с каталогом, главной и корзиной)
  const angles = useMemo(() => {
    const list = (product.angles && product.angles.length ? product.angles : [product.image]).filter(Boolean);
    return list.length ? list : [product.fitImage].filter(Boolean);
  }, [product]);
  const angleLabels = product.angleLabels || [];
  const safeThumb = Math.min(activeThumb, Math.max(0, angles.length - 1));
  // Кадры 1–3: студийные ракурсы (показываем крупно, целиком). Кадры 4–5: крупный план и интерьер (заполняют контейнер)
  const isDetailShot = (idx) => idx >= 3 || /детал|интерьер/i.test(angleLabels[idx] || '');
  const dims = useMemo(() => parseDims(product.dims), [product]);
  const seatHeightMm = getSeatHeightMm(product);
  const blueprintKind = getBlueprintKind(product);
  const modelType = getModelTypeLabel(product);
  const prices = product.prices || { 1: 18200, 2: 19400, 3: 21300 };
  // От 10 шт. действует цена «от 10 шт.» из таблицы (как на карточках мебели без обивки)
  const wholesale = isUpholsteredWholesale(product, qty);
  const priceForCat = (cat) => getUpholsteredUnitPrice(product, cat, qty) || prices[cat] || prices[1];
  const retailPrice = prices[selectedFabric.category] || prices[2];
  const unitPrice = priceForCat(selectedFabric.category) || retailPrice;
  // Файлы модели для проекта: data-driven. null/undefined → кнопка скрыта; нет обоих → плашка не рендерится.
  // Реальных 3D/PDF Лилии в public/ пока нет — эталон держит демо-заглушки.
  const fileBase = `DI-ZIO_${product.shortName || product.name}_${product.sku || ''}`.replace(/\s+/g, '_');
  const projectFiles = product.projectFiles !== undefined ? product.projectFiles : {
    model3d: product.has3d
      ? { onDownload: () => triggerStubDownload(`${fileBase}_3D.txt`, `DI,ZIO, 3D-модель ${product.name} (${product.sku})\n`, onToast, `Файл загружается: 3D-модель ${product.shortName || product.name} (max / obj)`) }
      : null,
    pdf: product.hasPassport
      ? { onDownload: () => triggerStubDownload(`${fileBase}_Techpassport.txt`, `DI,ZIO, Техпаспорт ${product.name} (${product.sku})\n`, onToast, `Файл загружается: Техпаспорт PDF (${product.sku})`) }
      : null,
  };
  const has3d = Boolean(projectFiles && projectFiles.model3d);
  const hasPdf = Boolean(projectFiles && projectFiles.pdf);
  const lineTotal = unitPrice * qty;

  // Все готовые подборки, в которые входит эта модель
  const modelSets = useMemo(
    () =>
      CURATED_SETS.filter(
        (st) =>
          (st.items || []).some((it) => it.productId === product.id) ||
          (st.pins || []).some((pin) => pin.productId === product.id)
      ),
    [product.id]
  );
  const hasBlueprint = Boolean(product.blueprintImage);
  const effectiveViewMode = hasBlueprint ? viewMode : 'photo';

  // Похожие модели: строго из той же категории (кресла к креслам, диваны к диванам, стулья к стульям)
  const similarModels = useMemo(() => {
    const same = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
    if (same.length >= 4) return same.slice(0, 4);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...same, ...others].slice(0, 4);
  }, [product.id, product.category]);

  const frameText = String(product.frameSpec || '')
    .replace(/^["«]+/, '')
    .replace(/\s+/g, ' ')
    .replace(/[;,.s]+$/, '')
    .trim();

  const handleOpenPopup = (focusId) => {
    setPopupFocusFabricId(focusId || selectedFabric.id);
    setPopupOpen(true);
  };

  const handleSelectPopularFabric = (fab, colorName) => {
    rememberCardColor(fab.id, colorName);
    setSelectedFabricId(fab.id);
    const col =
      fab.swatches.find((s) => s.name === colorName) || fab.swatches[0];
    setSelectedColorName(col.name);
  };

  const handleApplyFromPopup = (fabId, colorName) => {
    rememberCardColor(fabId, colorName);
    setSelectedFabricId(fabId);
    setSelectedColorName(colorName);
    const fab = getFabricById(fabId);
    if (onToast) {
      onToast(`Выбрана обивка: ${fab.name}, ${colorName}`);
    }
  };

  const handleAddToCart = () => {
    onAddToCart({
      productId: product.id,
      fabricCat: selectedFabric.category,
      swatchName: `${selectedFabric.name}, ${selectedColor.name}`,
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
    <div className="dizio-container px-[0.625rem] pt-10 sm:pt-14 pb-6 animate-fade-up">
      {/* Хлебные крошки и артикул */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#9C90A2]">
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
            onClick={() => onNavigate({ page: 'catalog', category: product.category })}
            className="hover:text-[#3F2B46] transition"
          >
            {product.category}
          </button>
          <span>/</span>
          <span className="text-[#69576F]">{product.name}</span>
        </nav>
        <span className="tabular-nums text-[#9C90A2]">Артикул: {product.sku}</span>
      </div>

      {/* ===== БЛОК 1, ВЕРХНИЙ ЭКРАН строго по Figma 1752:877: левая 700 px, gap 40, правая 640 px; обе колонки заканчиваются на y=793 ===== */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1.09fr)_minmax(0,1fr)] gap-10 items-start lg:items-stretch">
        {/* ЛЕВАЯ КОЛОНКА: фото 700×480 → gap 10 → миниатюры 132×95 → gap 10 → файлы 700×51 */}
        <div>
          <div className="relative w-full aspect-[700/480] rounded-[24px] bg-[#F5F4F9] overflow-hidden flex items-center justify-center">
            {hasBlueprint && (
              <div
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                className="absolute top-5 left-5 z-20 inline-flex items-center gap-1 rounded-full p-1"
              >
                <button type="button" onClick={() => setViewMode('photo')}
                  className={'h-8 w-[114px] rounded-full text-[14px] font-medium transition ' + (effectiveViewMode === 'photo' ? 'bg-[#3F2B46] text-white' : 'text-[#3F2B46]')}>
                  Фотографии
                </button>
                <button type="button" onClick={() => setViewMode('dims')}
                  className={'h-8 w-[120px] rounded-full text-[14px] font-medium transition ' + (effectiveViewMode === 'dims' ? 'bg-[#3F2B46] text-white' : 'text-[#3F2B46]')}>
                  Размеры (мм)
                </button>
              </div>
            )}
            {effectiveViewMode === 'photo' ? (
              isDetailShot(safeThumb) ? (
                <img src={angles[safeThumb]} alt={product.name} className="w-full h-full object-cover select-none" />
              ) : (
                <img src={angles[safeThumb]} alt={product.name} className="w-[90%] h-[90%] mt-[4%] object-contain scale-[1.4] select-none" />
              )
            ) : (
              <img
                src={product.blueprintImage}
                alt={`${product.name}, размеры в мм`}
                data-testid="blueprint-image"
                className="absolute inset-0 w-full h-full object-contain pt-[3.25rem] pb-[0.5rem] select-none"
              />
            )}
            {effectiveViewMode === 'photo' && (
              <span data-testid="photo-note" className="absolute bottom-4 left-4 z-20 rounded-full bg-white/90 backdrop-blur-sm px-3.5 py-1.5 text-[12px] leading-[16px] text-[#6E6A75] pointer-events-none">
                На фото: образец в базовой обивке
              </span>
            )}
          </div>

          {effectiveViewMode === 'photo' && angles.length > 1 && (
            <div
              className="mt-[10px] grid gap-[10px]"
              style={{ gridTemplateColumns: `repeat(${Math.min(angles.length, 5)}, minmax(0, 1fr))` }}
            >
              {angles.map((src, idx) => (
                <button key={src + idx} type="button" onClick={() => setActiveThumb(idx)} aria-label={angleLabels[idx] || 'Ракурс ' + (idx + 1)}
                  className="group relative h-[95px] rounded-[16px] bg-[#F5F4F9] overflow-hidden transition">
                  <img src={src} alt="" className={'w-full h-full ' + (isDetailShot(idx) ? 'object-cover' : 'object-contain p-2 scale-[1.4]')} />
                  <span aria-hidden="true" className={'pointer-events-none absolute inset-0 z-10 rounded-[16px] border-2 transition ' + (idx === safeThumb ? 'border-[#6B3CF5]' : 'border-transparent group-hover:border-[#D9CFE8]')} />
                </button>
              ))}
            </div>
          )}
          {effectiveViewMode === 'dims' && angles.length > 1 && (
            <div aria-hidden="true" className="mt-[10px] h-[95px]" />
          )}

          {(has3d || hasPdf) && (
          <div className="mt-[10px] h-[51px] rounded-full bg-[#F6F4F9] pl-6 pr-2 flex items-center justify-between">
            <span className="text-[12px] text-[#69576F]">Файлы модели для проекта:</span>
            <div className="flex items-center gap-[5px]">
              {has3d && (
              <button type="button"
                onClick={() => projectFiles.model3d.onDownload()}
                className="w-[clamp(150px,14vw,220px)] h-[35px] rounded-full bg-white text-[14px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L13.5 4.7V11.3L8 14.5L2.5 11.3V4.7L8 1.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round"/><path d="M2.5 4.7L8 7.9L13.5 4.7M8 7.9V14.5" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round"/></svg>
                Скачать 3D (max / obj)
              </button>
              )}
              {hasPdf && (
              <button type="button"
                onClick={() => projectFiles.pdf.onDownload()}
                className="w-[clamp(150px,14vw,220px)] h-[35px] rounded-full bg-white text-[14px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="1.75" width="10" height="12.5" rx="1.8" stroke="currentColor" strokeWidth="1.35"/><path d="M5.5 5.5H10.5M5.5 8.2H10.5M5.5 10.9H8.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/></svg>
                Техпаспорт PDF
              </button>
              )}
            </div>
          </div>
          )}
        </div>

        {/* ПРАВАЯ КОЛОНКА: заголовок y+20 → цена y+84 → разделитель y+140 → «Материал» y+162 → карточки 207×288 y+192 → gap 10 → блок покупки 640×156 */}
        <div className="relative flex flex-col h-full">
          <h1 className="pt-5 text-[40px] leading-[48px] font-medium text-[#2F1E36]">{product.name}</h1>
          <div data-testid="unit-price" className="mt-5 min-h-[32px] flex flex-wrap items-end gap-x-5 gap-y-1">
            <span className="text-[26px] leading-[32px] font-semibold text-[#2F1E36] tabular-nums">{formatRub(unitPrice)}</span>
            {wholesale ? (
              <span className="pb-[2px] flex items-baseline gap-3 text-[12px] leading-[15px]">
                <span className="text-[#6B3CF5] font-medium">Оптовая цена от 10 шт., без НДС</span>
                <span className="text-[#9C90A2] line-through tabular-nums">{formatRub(retailPrice)}</span>
              </span>
            ) : (
              <span className="pb-[2px] text-[12px] leading-[15px] text-[#9C90A2]">за 1 шт. без НДС</span>
            )}
          </div>
          <div className="mt-[27px] h-px bg-[#EEEAF4]" />
          <div className="mt-[21px] min-h-[18px] sm:h-[15px] flex items-baseline sm:items-center justify-between gap-3">
            <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Материал обивки (самые популярные)</span>
            <button type="button" onClick={() => handleOpenPopup(selectedFabric.id)} className="text-[14px] leading-[18px] font-medium text-[#6B3CF5] hover:text-[#5528D8] whitespace-nowrap shrink-0">все 14 тканей →</button>
          </div>

          <div className="mt-[15px] grid grid-cols-1 sm:grid-cols-3 gap-[9px]">
            {popularFabrics.map((fab) => {
              const isAct = selectedFabric.id === fab.id;
              const fabPrice = priceForCat(fab.category);
              const tip = fab.martindale >= 60000
                ? 'Тест Мартиндейла на истираемость. 60 000 циклов — повышенная износостойкость для залов с интенсивной посадкой.'
                : 'Тест Мартиндейла на истираемость. 40 000 циклов — контрактный класс для ресторанов и кафе с ежедневной посадкой.';
              const pick = (name) => handleSelectPopularFabric(fab, name);
              const cardColorName = isAct ? selectedColor.name : cardColorByFabric[fab.id];
              const cardSwatch = cardColorName ? fab.swatches.find((sw) => sw.name === cardColorName) : null;
              const cardImage = cardSwatch ? getSwatchImage(fab, cardSwatch) : fab.textureImage;
              return (
                <div key={fab.id} role="button" tabIndex={0}
                  onClick={() => pick(isAct ? selectedColor.name : fab.swatches[0].name)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(isAct ? selectedColor.name : fab.swatches[0].name); } }}
                  className={'rounded-[20px] p-[6px] cursor-pointer transition flex flex-row sm:flex-col gap-2.5 sm:gap-0 ' + (isAct ? 'bg-[#35233B] text-white' : 'bg-[#F6F4F9] hover:bg-[#EFEBF5] text-[#2F1E36]')}>
                  <div className="relative w-[108px] sm:w-full aspect-[4/3] sm:aspect-[16/9] rounded-[14px] overflow-hidden bg-[#D5C9BC] shrink-0">
                    {cardImage && <img src={cardImage} alt={fab.name + ', ' + fab.type + (cardSwatch ? ', ' + cardSwatch.name : '')} className="w-full h-full object-cover" />}
                    {fab.popularBadge && (
                      <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 h-5 sm:h-6 rounded-full bg-white px-2 sm:px-[10px] inline-flex items-center text-[11px] sm:text-[12px] font-medium text-[#2F1E36]">{fab.popularBadge}</span>
                    )}
                  </div>
                  <div className="px-1.5 py-0.5 sm:py-0 sm:px-[9px] flex-1 min-w-0 flex flex-col">
                    <div className="mt-0.5 sm:mt-3 text-[14px] leading-[18px] font-medium">{fab.name}, {fab.type}</div>
                    <div className={'mt-1.5 sm:mt-4 text-[12px] leading-[15px] ' + (isAct ? 'text-white/75' : 'text-[#8E8296]')}>
                      {isAct ? 'Цвет: ' + selectedColor.name : fab.swatches.length + ' ' + pluralShade(fab.swatches.length) + ':'}
                    </div>
                    <div className="mt-2 sm:mt-[13px] min-h-6 sm:h-6 flex flex-wrap sm:flex-nowrap items-center gap-[7px]">
                      {fab.swatches.slice(0, 4).map((sw) => {
                        const on = isAct && selectedColor.name === sw.name;
                        return (
                          <button key={sw.name} type="button" title={sw.name} aria-label={fab.name + ': ' + sw.name}
                            onClick={(e) => { e.stopPropagation(); pick(sw.name); }}
                            className={'w-[22px] h-[22px] rounded-full shrink-0 transition ' + (on ? 'ring-2 ring-[#B89BFF] ring-offset-2 ring-offset-[#35233B]' : 'hover:scale-110')}
                            style={{ backgroundColor: sw.hex }} />
                        );
                      })}
                      <button type="button" onClick={(e) => { e.stopPropagation(); handleOpenPopup(fab.id); }} title={'Все оттенки ' + fab.name}
                        className={'w-[22px] h-[22px] p-0 shrink-0 rounded-full inline-flex items-center justify-center leading-none transition ' + (isAct ? 'bg-white/15 text-white hover:bg-white/25' : 'bg-white text-[#69576F] hover:text-[#6B3CF5]')}><svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M5 1.5V8.5M1.5 5H8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></button>
                    </div>
                    <div className="mt-2.5 sm:mt-4 mb-0.5 sm:mb-[9px] flex items-center justify-between gap-2">
                      <span className="text-[16px] leading-[20px] font-semibold tabular-nums whitespace-nowrap">{formatRub(fabPrice)}</span>
                      <div className="relative group/mart inline-flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <span className={'text-[12px] tabular-nums whitespace-nowrap ' + (isAct ? 'text-white/65' : 'text-[#9C90A2]')}>{formatMartindaleShort(fab.martindale)}</span>
                        <span aria-label="Что такое циклы Мартиндейла"
                          className={'w-[14px] h-[14px] rounded-full inline-flex items-center justify-center text-[12px] font-semibold cursor-help ' + (isAct ? 'bg-white/20 text-white group-hover/mart:bg-[#6B3CF5]' : 'bg-white text-[#8E8296] group-hover/mart:bg-[#6B3CF5] group-hover/mart:text-white')}>?</span>
                        <div role="tooltip" className="pointer-events-none opacity-0 translate-y-1 group-hover/mart:opacity-100 group-hover/mart:translate-y-0 transition-all duration-150 absolute bottom-full right-0 mb-2 z-30 w-[216px] whitespace-normal rounded-[12px] bg-[#1E1324] text-white px-3 py-[10px] text-[12px] leading-[1.45] font-normal shadow-[0_10px_28px_rgba(18,10,22,0.28)]">{tip}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


          {/* Блок покупки партии 640×156: p20, счётчик 152×44, пилюли 64×36, сумма, кнопка 600×52 */}
          <div data-testid="order-block" className="mt-4 flex-1 flex flex-col rounded-[24px] bg-[#F6F4F9] p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-3 sm:h-11 sm:flex-nowrap sm:gap-0">
              <div className="w-[126px] h-10 sm:w-[152px] sm:h-11 rounded-full bg-white px-1 flex items-center justify-between shrink-0">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Уменьшить количество" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EEEAF4] text-[#69576F] hover:bg-[#E2DCEE] transition-colors flex items-center justify-center text-[16px]">−</button>
                <QtyInput value={qty} onCommit={setQty} className="text-[#2F1E36]" />
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Увеличить количество" className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#6B3CF5] text-white hover:bg-[#5B2EE6] flex items-center justify-center text-[16px]">+</button>
              </div>
              <div className="flex-1 min-w-0 grid grid-cols-4 gap-[4px] sm:flex-none sm:ml-[15px] sm:flex sm:items-center sm:gap-[5px]">
                {QTY_PRESETS.map((preset) => (
                  <button key={preset} type="button" onClick={() => setQty(preset)}
                    className={'h-9 px-1 sm:px-0 sm:w-16 rounded-full text-[12px] sm:text-[14px] font-medium tabular-nums whitespace-nowrap transition ' + (qty === preset ? 'bg-[#35233B] text-white' : 'bg-white text-[#69576F] hover:text-[#2F1E36]')}>
                    {preset} шт.
                  </button>
                ))}
              </div>
              <div data-testid="line-total" className="w-full sm:w-auto sm:ml-auto text-[26px] leading-[32px] font-semibold text-[#2F1E36] tabular-nums">{formatRub(lineTotal)}</div>
            </div>
            <div data-testid="selected-config" className="mt-auto pt-6 flex items-center gap-2 text-[14px] leading-[18px] min-w-0">
              <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: selectedColor.hex }} />
              <span className="truncate"><span className="text-[#6E6A75]">Выбрано: </span><span className="text-[#1F1B24] font-medium">{selectedFabric.fullName || selectedFabric.name}{selectedFabric.type ? ' (' + selectedFabric.type + ')' : ''}, {selectedColor.name}</span></span>
            </div>
            <button type="button" onClick={handleAddToCart} className="mt-5 h-[52px] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5B2EE6] transition">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>

      {/* ===== БЛОК 2, ТАБЫ: ХАРАКТЕРИСТИКИ / О МОДЕЛИ / ГАРАНТИЯ И КАЧЕСТВО (воздух ~3×) ===== */}
      <Reveal as="section" className="mt-28 sm:mt-32">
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
                className={`pb-3.5 text-[16px] font-medium transition border-b-2 -mb-[1px] ${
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
              <h2 className="text-[16px] font-medium text-[#2F1E36] mb-3">
                Габариты и назначение
              </h2>
              <dl className="divide-y divide-[#EFEBF5] text-[14px]">
                {[
                  ['Ширина', dims.w ? dims.w + ' мм' : ''],
                  ['Глубина', dims.d ? dims.d + ' мм' : ''],
                  ['Высота', dims.h ? dims.h + ' мм' : ''],
                  ['Высота сиденья', seatHeightMm ? seatHeightMm + ' мм' : ''],
                  ['Тип', modelType],
                  ['Артикул', product.sku],
                ].filter(([, value]) => Boolean(value)).map(([label, value]) => (
                  <div key={label} className="py-3.5 flex items-baseline justify-between gap-4">
                    <dt className="text-[#9C90A2]">{label}</dt>
                    <dd className="text-[#2F1E36] font-medium text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="text-[16px] font-medium text-[#2F1E36] mb-3">
                Материалы и обивка
              </h2>
              <dl className="divide-y divide-[#EFEBF5] text-[14px]">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">Каркас</dt>
                  <dd className="text-[#2F1E36] font-medium text-right max-w-[70%]">
                    {frameText || 'Уточняется у менеджера'}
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
                      style={{ backgroundColor: selectedColor.hex }}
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
          <div className="mt-8 max-w-[44rem] space-y-3 text-[16px] leading-[1.6] text-[#4C3954]">
            <p>
              {product.name} (артикул {product.sku}), модель для залов HoReCa: ресторанов,
              кафе, кофеен, отелей и лаунж-зон.
            </p>
            <p>
              Габариты {product.dims}{seatHeightMm ? `, высота сиденья ${seatHeightMm} мм` : ''}.
              {frameText ? ` Каркас: ${frameText}.` : ''} Доступно исполнение в любой
              из 14 контрактных тканей каталога Dizio.
            </p>
          </div>
        )}

        {/* ТАБ 3: Гарантия и качество — белые карточки на #FAF9FC БЕЗ бордеров, без фейковых PDF */}
        {activeTab === 'warranty' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[1.25rem] bg-white p-6">
              <div className="text-[16px] font-medium text-[#2F1E36]">
                Гарантия 3 года по договору
              </div>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#69576F]">
                Распространяется на каркас и пошив каждого изделия при коммерческой
                эксплуатации в залах HoReCa.
              </p>
            </div>
            <div className="rounded-[1.25rem] bg-white p-6">
              <div className="text-[16px] font-medium text-[#2F1E36]">
                Проверка ОТК до упаковки
              </div>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#69576F]">
                Контроль геометрии, устойчивости опор и качества обивки перед отгрузкой
                партии со склада производства.
              </p>
            </div>
            <div className="rounded-[1.25rem] bg-[#F4F1F8] p-6">
              <div className="text-[16px] font-medium text-[#2F1E36]">
                Документы на изделие
              </div>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#69576F]">
                Руководство по эксплуатации, гарантийный талон и декларацию
                соответствия передаём вместе с партией. Если документы нужны заранее
                для согласования, менеджер пришлёт скан-копии по запросу.
              </p>
            </div>
          </div>
        )}
      </Reveal>

      {/* ===== БЛОК 3, ГДЕ ИСПОЛЬЗУЕТСЯ ЭТА МЕБЕЛЬ (если модель есть в подборке) ===== */}
      {modelSets.length > 0 && (
        <Reveal as="section" className="mt-28 sm:mt-32">
          <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">
            Где используется эта мебель
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {modelSets.map((ms) => (
              <InlineCuratedSetCard
                key={ms.id}
                set={ms}
                productId={product.id}
                onOpenSetInCart={handleOpenSetInCart}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </Reveal>
      )}

      {/* ===== БЛОК 4, ПОХОЖИЕ МОДЕЛИ (всегда) ===== */}
      <Reveal as="section" className="mt-28 sm:mt-32">
        <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">
          Похожие модели
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {similarModels.map((m) => (
            <ProductCard
              key={m.id}
              item={m}
              onNavigate={onNavigate}
              onAddToCart={onAddToCart}
              onChangeProductQty={onChangeProductQty}
              onToast={onToast}
              cart={cart}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </Reveal>

      {/* Единый интерактивный попап выбора ткани и цвета */}
      <FabricPickerModal
        isOpen={popupOpen}
        onClose={() => setPopupOpen(false)}
        onApply={handleApplyFromPopup}
        product={product}
        qty={qty}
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
