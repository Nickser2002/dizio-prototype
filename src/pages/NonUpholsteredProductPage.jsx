import React, { useState, useMemo, useEffect } from 'react';
import QtyInput from '../components/QtyInput';
import { CURATED_SETS, PRODUCTS, findProduct, formatRub } from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import HardFurnitureBlueprintSvg from '../components/HardFurnitureBlueprintSvg';
import { InlineCuratedSetCard } from './UpholsteredProductPage';
import { getNonUpholsteredMeta, getTopMaterials, getTopDecorTexture, getBodyTexture } from '../data/nonUpholsteredMeta';
import TabletopPickerModal from '../components/TabletopPickerModal';

// Карточка мебели без обивки (столы и стулья без обивки) на визуальной базе эталона мягкой мебели.
// Все материалы, цвета, цены и габариты берутся из nonUpholsteredMeta (таблица Максима, dizio_v4.xlsx).

// «все 4 варианта», «все 5 вариантов»
function variantWord(n) {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return 'вариант';
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'варианта';
  return 'вариантов';
}

// Не больше 3 карточек в ряд: если выбран 4-й или 5-й вариант, он встаёт на место третьей карточки
function visibleThree(total, selected) {
  const idx = [];
  for (let i = 0; i < Math.min(total, 3); i++) idx.push(i);
  if (selected >= 3 && selected < total) idx[2] = selected;
  return idx;
}

const QTY_PRESETS = [12, 24, 48, 96];
const WHOLESALE_FROM = 10;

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

function isLight(hex) {
  const h = String(hex || '').replace('#', '');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 215;
}

function luminance(hex) {
  const h = String(hex || '').replace('#', '');
  if (h.length !== 6) return 255;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

// Тёмный кружок на тёмной активной пилюле (#35233B) получает светлый контур,
// светлый кружок или стекло на светлой подложке получает серый контур.
function dotOutline(color, onDark) {
  if (onDark) return luminance(color.hex) < 80 ? '0 0 0 1px rgba(255, 255, 255, 0.45)' : undefined;
  return color.glass || isLight(color.hex) ? 'inset 0 0 0 1px rgba(63, 43, 70, 0.25)' : undefined;
}

// Кружок цвета. onDark = кружок стоит на тёмной подложке (выбранная пилюля).
function ColorDot({ color, size = 22, onDark = false }) {
  return (
    <span
      aria-hidden="true"
      className="rounded-full shrink-0 inline-block"
      style={{
        width: size,
        height: size,
        backgroundColor: color.hex,
        boxShadow: dotOutline(color, onDark),
      }}
    />
  );
}

// Секция выбора исполнения: если вариант один, показываем статичную плашку без ложного переключения.
function OptionSection({ title, note, options, value, onChange, testId }) {
  if (!options || options.length === 0) return null;
  const single = options.length === 1;
  return (
    <div data-testid={testId}>
      <div className="h-[18px] flex items-center justify-between gap-4">
        <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">{title}</span>
        {note && <span className="text-[12px] leading-[15px] text-[#9C90A2] text-right truncate">{note}</span>}
      </div>
      <div className="mt-[10px] flex flex-wrap gap-[8px]">
        {options.map((opt, idx) => {
          const active = !single && idx === value;
          if (single) {
            return (
              <div key={opt.name} className="h-10 rounded-full bg-[#F6F4F9] pl-[10px] pr-4 inline-flex items-center gap-[9px]">
                <ColorDot color={opt} />
                <span className="text-[14px] leading-[18px] font-medium text-[#2F1E36]">{opt.name}</span>
              </div>
            );
          }
          return (
            <button
              key={opt.name}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(idx)}
              className={'h-10 rounded-full pl-[10px] pr-4 inline-flex items-center gap-[9px] transition ' + (active ? 'bg-[#35233B] text-white' : 'bg-[#F6F4F9] text-[#2F1E36] hover:bg-[#EFEBF5]')}
            >
              <ColorDot color={opt} onDark={active} />
              <span className="text-[14px] leading-[18px] font-medium">{opt.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Крупная визуальная карточка в стиле карточек популярных тканей (UpholsteredProductPage):
// сверху превью текстуры, ниже название, подпись и кружки вариантов.
function TextureCard({ image, alt, title, subtitle, price, active, onSelect, swatches, swatchActiveName, onPickSwatch, swatchPrefix, testId }) {
  const clickable = Boolean(onSelect);
  return (
    <div
      data-testid={testId}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      aria-pressed={clickable ? active : undefined}
      onClick={clickable ? onSelect : undefined}
      onKeyDown={clickable ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(); } } : undefined}
      className={'rounded-[20px] p-[6px] transition flex flex-col ' + (clickable ? 'cursor-pointer ' : '') + (active ? 'bg-[#35233B] text-white' : 'bg-[#F6F4F9] text-[#2F1E36]' + (clickable ? ' hover:bg-[#EFEBF5]' : ''))}
    >
      <div className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-[#E6E1EA] shrink-0">
        {image && <img src={image} alt={alt || title} className="w-full h-full object-cover" />}
      </div>
      <div className="px-[9px] flex flex-col flex-1">
        <div className="mt-3 text-[14px] leading-[18px] font-medium">{title}</div>
        {subtitle && (
          <div className={'mt-[6px] text-[12px] leading-[15px] ' + (active ? 'text-white/75' : 'text-[#8E8296]')}>{subtitle}</div>
        )}
        {swatches && swatches.length > 0 && (
          <div className="mt-[12px] min-h-6 flex flex-wrap items-center gap-[7px]">
            {swatches.map((sw) => {
              const on = sw.name === swatchActiveName;
              return (
                <button
                  key={sw.name}
                  type="button"
                  title={sw.name}
                  aria-label={(swatchPrefix || title) + ': ' + sw.name}
                  aria-pressed={on}
                  onClick={(e) => { e.stopPropagation(); onPickSwatch && onPickSwatch(sw.name); }}
                  className={'w-[22px] h-[22px] rounded-full shrink-0 transition ' + (on ? (active ? 'ring-2 ring-[#B89BFF] ring-offset-2 ring-offset-[#35233B]' : 'ring-2 ring-[#6B3CF5] ring-offset-2 ring-offset-[#F6F4F9]') : 'hover:scale-110')}
                  style={{ backgroundColor: sw.hex, boxShadow: dotOutline(sw, active) }}
                />
              );
            })}
          </div>
        )}
        {price && (
          <div className="mt-3 mb-[9px] flex items-center justify-between">
            <span className="text-[16px] leading-[20px] font-semibold tabular-nums">{price}</span>
          </div>
        )}
        {!price && <div className="mb-[9px]" />}
      </div>
    </div>
  );
}

// Компактная светлая плашка каркаса: описание опоры из таблицы и цвета каркаса
function FramePlate({ note, options, value, onChange, materialOnly }) {
  const single = !options || options.length <= 1;
  return (
    <div data-testid="frame-section" className="rounded-[20px] bg-[#F7F5FA] px-5 py-[14px]">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Каркас</span>
        {note && <span className="text-[12px] leading-[15px] text-[#9C90A2] text-right">{note}</span>}
      </div>
      {materialOnly ? null : (
        <div className="mt-3 flex flex-wrap gap-[8px]">
          {options.map((opt, idx) => {
            const active = !single && idx === value;
            if (single) {
              return (
                <div key={opt.name} className="h-9 rounded-full bg-white pl-[9px] pr-4 inline-flex items-center gap-[9px]">
                  <ColorDot color={opt} size={20} />
                  <span className="text-[14px] leading-[18px] font-medium text-[#2F1E36]">{opt.name}</span>
                </div>
              );
            }
            return (
              <button
                key={opt.name}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(idx)}
                className={'h-9 rounded-full pl-[9px] pr-4 inline-flex items-center gap-[9px] transition ' + (active ? 'bg-[#35233B] text-white' : 'bg-white text-[#2F1E36] hover:bg-[#EFEBF5]')}
              >
                <ColorDot color={opt} size={20} onDark={active} />
                <span className="text-[14px] leading-[18px] font-medium">{opt.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function NonUpholsteredProductPage({
  product,
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const meta = getNonUpholsteredMeta(product);
  const isTable = meta.kind === 'table';

  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'dims'
  const [activeThumb, setActiveThumb] = useState(0);
  const [topIdx, setTopIdx] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [bodyIdx, setBodyIdx] = useState(0);
  const [materialIdx, setMaterialIdx] = useState(0);
  // Декор, показанный на каждой карточке материала столешницы
  const [qty, setQty] = useState(12);
  const [topPopupOpen, setTopPopupOpen] = useState(false);

  useEffect(() => {
    setViewMode('photo');
    setActiveThumb(0);
    setTopIdx(0);
    setFrameIdx(0);
    setColorIdx(0);
    setBodyIdx(0);
    setMaterialIdx(0);
    setQty(12);
    setTopPopupOpen(false);
  }, [product.id]);

  const angles = useMemo(() => {
    const list = (product.angles && product.angles.length ? product.angles : [product.image]).filter(Boolean);
    return list.length ? list : [product.fitImage].filter(Boolean);
  }, [product]);
  const angleLabels = product.angleLabels || [];
  const safeThumb = Math.min(activeThumb, Math.max(0, angles.length - 1));
  const isDetailShot = (idx) => idx >= 3 || /детал|интерьер/i.test(angleLabels[idx] || '');

  const top = isTable && meta.topOptions && meta.topOptions.length ? meta.topOptions[Math.min(topIdx, meta.topOptions.length - 1)] : null;
  const frame = isTable && meta.frameColors && meta.frameColors.length ? meta.frameColors[Math.min(frameIdx, meta.frameColors.length - 1)] : null;
  const generic = isTable && meta.colorOptions && meta.colorOptions.length ? meta.colorOptions[Math.min(colorIdx, meta.colorOptions.length - 1)] : null;
  const body = !isTable && meta.bodyColors && meta.bodyColors.length ? meta.bodyColors[Math.min(bodyIdx, meta.bodyColors.length - 1)] : null;

  const topMaterials = isTable ? getTopMaterials(meta) : [];
  const topOptions = isTable && meta.topOptions ? meta.topOptions : [];
  const bodyColors = !isTable && meta.bodyColors ? meta.bodyColors : [];
  const variantOptions = topOptions.length ? topOptions : (isTable && meta.colorOptions ? meta.colorOptions : bodyColors);
  const variantCount = variantOptions.length;
  const selectedVariantIdx = !isTable ? bodyIdx : topOptions.length ? topIdx : colorIdx;
  const visibleIdx = visibleThree(variantCount, selectedVariantIdx);
  const bodyVisibleIdx = visibleThree(bodyColors.length, bodyIdx);
  const materialName = topMaterials.length > 1 ? topMaterials[Math.min(materialIdx, topMaterials.length - 1)] : null;

  const wholesale = qty >= WHOLESALE_FROM;
  const unitPrice = wholesale ? meta.price10 : meta.price1;
  const lineTotal = unitPrice * qty;

  // Выбранная комплектация одной строкой
  const configParts = [];
  if (isTable) {
    if (top) configParts.push('Столешница: ' + (materialName ? materialName + ', ' : '') + top.name);
    else if (materialName && meta.topMaterial) configParts.push('Столешница: ' + meta.topMaterial);
    else if (meta.topMaterial) configParts.push('Столешница: ' + meta.topMaterial);
    if (frame) configParts.push('Каркас: ' + frame.name);
    if (generic) configParts.push('Цвет: ' + generic.name);
  } else {
    if (meta.bodyMaterial) configParts.push(meta.bodyMaterial);
    if (body) configParts.push(body.name);
  }
  const configText = configParts.join(', ');
  const configDot = top && !top.glass ? top : frame || generic || body || top;

  const fileBase = `DI-ZIO_${product.shortName || product.name}_${product.sku || ''}`.replace(/\s+/g, '_');
  const has3d = Boolean(product.has3d);
  const hasPdf = Boolean(product.hasPassport);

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

  // Похожие модели: строго из той же категории
  const similarModels = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4),
    [product.id, product.category]
  );

  const handleAddToCart = () => {
    onAddToCart({
      productId: product.id,
      fabricCat: 1,
      swatchName: configText,
      swatchHex: (configDot && configDot.hex) || '#ECE8E1',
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

  const d = meta.dims || {};
  const specRows = [
    ['Тип', isTable ? (meta.shape === 'coffee-round' ? 'Журнальный стол' : 'Стол') : meta.bar ? 'Барный стул' : 'Стул'],
    d.dia ? ['Диаметр', d.dia + ' мм'] : ['Ширина', d.w ? d.w + ' мм' : ''],
    d.dia ? null : ['Глубина', d.d ? d.d + ' мм' : ''],
    ['Высота', d.h ? d.h + ' мм' : ''],
    !isTable && d.seat ? ['Высота сиденья', d.seat + ' мм'] : null,
    ['Артикул', product.sku],
  ].filter((r) => r && r[1]);

  const joinNames = (arr) => (arr || []).map((o) => o.name).join(', ');
  const materialRows = isTable
    ? [
        ['Столешница', meta.topMaterial],
        meta.topOptions && meta.topOptions.length > 1 ? ['Декоры столешницы', joinNames(meta.topOptions)] : null,
        ['Каркас', meta.frameMaterial],
        meta.frameColors && meta.frameColors.length ? ['Цвет каркаса', joinNames(meta.frameColors)] : null,
        meta.colorOptions && meta.colorOptions.length ? ['Цвет', joinNames(meta.colorOptions)] : null,
      ].filter((r) => r && r[1])
    : [
        ['Материал', meta.bodyMaterial],
        ['Цвет', joinNames(meta.bodyColors)],
      ].filter((r) => r && r[1]);

  return (
    <div className="dizio-container px-[0.625rem] pt-10 sm:pt-14 pb-6 animate-fade-up">
      {/* Хлебные крошки и артикул */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#9C90A2]">
        <nav aria-label="Хлебные крошки" className="flex items-center gap-1.5">
          <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-[#3F2B46] transition">
            Главная
          </button>
          <span>/</span>
          <button type="button" onClick={() => onNavigate({ page: 'catalog', category: product.category })} className="hover:text-[#3F2B46] transition">
            {product.category}
          </button>
          <span>/</span>
          <span className="text-[#69576F]">{product.name}</span>
        </nav>
        <span className="tabular-nums text-[#9C90A2]">Артикул: {product.sku}</span>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1.09fr)_minmax(0,1fr)] gap-10 items-start lg:items-stretch">
        {/* ЛЕВАЯ КОЛОНКА */}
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
            <div data-testid="project-files" className="mt-[10px] h-[51px] rounded-full bg-[#F6F4F9] pl-6 pr-2 flex items-center justify-between">
              <span className="text-[12px] text-[#69576F]">Файлы модели для проекта:</span>
              <div className="flex items-center gap-[5px]">
                {has3d && (
                  <button type="button"
                    onClick={() => triggerStubDownload(`${fileBase}_3D.txt`, `DIZIO 3D-модель ${product.name} (${product.sku})\n`, onToast, `Файл загружается: 3D-модель ${product.shortName || product.name} (max / obj)`)}
                    className="w-[clamp(150px,14vw,220px)] h-[35px] rounded-full bg-white text-[14px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.5L13.5 4.7V11.3L8 14.5L2.5 11.3V4.7L8 1.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round"/><path d="M2.5 4.7L8 7.9L13.5 4.7M8 7.9V14.5" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round"/></svg>
                    Скачать 3D (max / obj)
                  </button>
                )}
                {hasPdf && (
                  <button type="button"
                    onClick={() => triggerStubDownload(`${fileBase}_Techpassport.txt`, `DIZIO Техпаспорт ${product.name} (${product.sku})\n`, onToast, `Файл загружается: Техпаспорт PDF (${product.sku})`)}
                    className="w-[clamp(150px,14vw,220px)] h-[35px] rounded-full bg-white text-[14px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition inline-flex items-center justify-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="3" y="1.75" width="10" height="12.5" rx="1.8" stroke="currentColor" strokeWidth="1.35"/><path d="M5.5 5.5H10.5M5.5 8.2H10.5M5.5 10.9H8.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/></svg>
                    Техпаспорт PDF
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ПРАВАЯ КОЛОНКА */}
        <div className="relative flex flex-col h-full">
          <h1 className="pt-5 text-[40px] leading-[48px] font-medium text-[#2F1E36]">{product.name}</h1>
          <div data-testid="unit-price" className="mt-5 min-h-[32px] flex flex-wrap items-end gap-x-5 gap-y-1">
            <span className="text-[26px] leading-[32px] font-semibold text-[#2F1E36] tabular-nums">{formatRub(unitPrice)}</span>
            {wholesale ? (
              <span className="pb-[2px] flex items-baseline gap-3 text-[12px] leading-[15px]">
                <span className="text-[#6B3CF5] font-medium">Оптовая цена от 10 шт., без НДС</span>
                <span className="text-[#9C90A2] line-through tabular-nums">{formatRub(meta.price1)}</span>
              </span>
            ) : (
              <span className="pb-[2px] flex items-baseline gap-3 text-[12px] leading-[15px]">
                <span className="text-[#9C90A2]">за 1 шт. без НДС</span>
                <span className="text-[#69576F] tabular-nums">От 10 шт. {formatRub(meta.price10)} / шт.</span>
              </span>
            )}
          </div>

          <div className="mt-[27px] h-px bg-[#EEEAF4]" />

          <div className="mt-[21px] flex flex-col gap-[12px]">
            {isTable ? (
              <>
                {/* Столешница: 3 карточки декоров в ряд; если в таблице два материала (ЛДСП / HPL), материал выбирается компактным переключателем в шапке */}
                <div data-testid="top-section">
                  <div className={(topMaterials.length > 1 ? 'min-h-[44px] ' : 'min-h-[18px] sm:h-[18px] ') + 'flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-2'}>
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Столешница</span>
                      {topMaterials.length > 1 && (
                        <div role="group" aria-label="Материал столешницы" data-testid="material-switch" className="inline-grid grid-cols-2 gap-[2px] min-w-[168px] sm:min-w-[184px] rounded-full bg-[#F1EDF6] p-[4px]">
                          {topMaterials.map((matName, mi) => {
                            const on = mi === materialIdx;
                            return (
                              <button
                                key={matName}
                                type="button"
                                aria-pressed={on}
                                onClick={() => setMaterialIdx(mi)}
                                className={'h-[36px] px-4 sm:px-[20px] rounded-full text-[14px] leading-[20px] font-medium transition inline-flex items-center justify-center ' + (on ? 'bg-[#3F2B46] text-white' : 'text-[#3F2B46] hover:bg-[#E7E1EF]')}
                              >
                                {matName}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      {topMaterials.length === 1 && topOptions.length > 1 && (
                        <span className="text-[12px] leading-[15px] text-[#9C90A2]">{meta.topMaterial}</span>
                      )}
                      {variantCount > 3 && (
                        <button type="button" onClick={() => setTopPopupOpen(true)} data-testid="all-top-variants" className="text-[14px] leading-[18px] font-medium text-[#6B3CF5] hover:text-[#5528D8] whitespace-nowrap shrink-0">
                          все {variantCount} {variantWord(variantCount)} →
                        </button>
                      )}
                    </div>
                  </div>

                  {meta.topMaterial === 'Стекло' ? (
                    <div className={(topMaterials.length > 1 ? 'mt-[20px] ' : 'mt-[12px] ') + 'grid gap-[9px] grid-cols-3'} data-testid="glass-card">
                      <TextureCard image={getTopDecorTexture(meta, 'Стекло')} alt="Стекло" title="Стекло" subtitle="Столешница" />
                    </div>
                  ) : topOptions.length > 0 ? (
                    <div className={(topMaterials.length > 1 ? 'mt-[20px] ' : 'mt-[12px] ') + 'grid gap-[9px] grid-cols-3'} data-testid="decor-cards">
                      {visibleIdx.map((di) => {
                        const opt = topOptions[di];
                        return (
                        <TextureCard
                          key={opt.name}
                          testId={'decor-card-' + di}
                          image={getTopDecorTexture(meta, opt.name)}
                          alt={opt.name}
                          title={opt.name}
                          subtitle={topMaterials.length > 1 ? topMaterials[Math.min(materialIdx, topMaterials.length - 1)] : topMaterials[0]}
                          active={di === topIdx}
                          onSelect={() => setTopIdx(di)}
                        />
                        );
                      })}
                    </div>
                  ) : generic ? (
                    <div className={(topMaterials.length > 1 ? 'mt-[20px] ' : 'mt-[12px] ') + 'grid gap-[9px] grid-cols-3'} data-testid="color-section">
                      {visibleIdx.map((ci) => {
                        const opt = meta.colorOptions[ci];
                        return (
                        <TextureCard
                          key={opt.name}
                          testId={'color-card-' + ci}
                          image={getTopDecorTexture(meta, opt.name)}
                          alt={opt.name}
                          title={opt.name}
                          subtitle={'Столешница ' + meta.topMaterial}
                          active={ci === colorIdx}
                          onSelect={() => setColorIdx(ci)}
                        />
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                {/* Каркас */}
                {meta.frameColors && meta.frameColors.length > 0 ? (
                  <FramePlate note={meta.frameMaterial} options={meta.frameColors} value={frameIdx} onChange={setFrameIdx} />
                ) : (
                  <FramePlate note={meta.frameMaterial} materialOnly />
                )}
              </>
            ) : (
              <div data-testid="body-section">
                {/* Стул без обивки: та же 3-колоночная сетка карточек, что и у столешниц столов; один вариант не растягивается */}
                <div className="h-[18px] flex items-center justify-between gap-4">
                  <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Материал и цвет</span>
                  <div className="flex items-center gap-4">
                    {bodyColors.length > 1 && (
                      <span className="text-[12px] leading-[15px] text-[#9C90A2]">{meta.bodyMaterial}</span>
                    )}
                    {bodyColors.length > 3 && (
                      <button type="button" onClick={() => setTopPopupOpen(true)} data-testid="all-top-variants" className="text-[14px] leading-[18px] font-medium text-[#6B3CF5] hover:text-[#5528D8] whitespace-nowrap">
                        все {bodyColors.length} {variantWord(bodyColors.length)} →
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-[12px] grid gap-[9px] grid-cols-3" data-testid="body-cards">
                  {bodyVisibleIdx.map((bi) => {
                    const opt = bodyColors[bi];
                    return (
                      <TextureCard
                        key={opt.name}
                        testId={'body-card-' + bi}
                        image={getBodyTexture(meta, opt.name)}
                        alt={meta.bodyMaterial + ', ' + opt.name}
                        title={opt.name}
                        subtitle={meta.bodyMaterial}
                        active={bodyColors.length > 1 && bi === bodyIdx}
                        onSelect={bodyColors.length > 1 ? () => setBodyIdx(bi) : undefined}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Блок покупки партии */}
          <div data-testid="order-block" className="mt-auto flex flex-col rounded-[24px] bg-[#F6F4F9] p-4 sm:p-5">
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
            <div data-testid="selected-config" className="mt-4 flex items-center gap-2 text-[14px] leading-[18px] min-w-0">
              {configDot && <ColorDot color={configDot} size={14} />}
              <span className="truncate"><span className="text-[#6E6A75]">Выбрано: </span><span className="text-[#1F1B24] font-medium">{configText}</span></span>
            </div>
            <button type="button" onClick={handleAddToCart} className="mt-4 h-[52px] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5B2EE6] transition">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>

      {variantCount > 3 && (
        <TabletopPickerModal
          isOpen={topPopupOpen}
          onClose={() => setTopPopupOpen(false)}
          product={product}
          kind={isTable ? 'table' : 'chair'}
          options={variantOptions}
          materials={isTable ? topMaterials : []}
          materialLabel={isTable ? topMaterials[0] || meta.topMaterial : meta.bodyMaterial}
          initialDecorIdx={selectedVariantIdx}
          initialMaterialIdx={materialIdx}
          price={unitPrice}
          getTexture={(name) => (isTable ? getTopDecorTexture(meta, name) : getBodyTexture(meta, name))}
          onApply={(di, mi) => {
            if (!isTable) {
              setBodyIdx(di);
            } else if (topOptions.length) {
              setTopIdx(di);
              if (topMaterials.length > 1) {
                setMaterialIdx(mi);
              }
            } else {
              setColorIdx(di);
            }
          }}
        />
      )}

      {/* ХАРАКТЕРИСТИКИ: только факты из таблицы */}
      <Reveal as="section" className="mt-28 sm:mt-32" data-testid="specs">
        <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">Характеристики</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-[16px] font-medium text-[#2F1E36] mb-3">Габариты</h3>
            <dl className="divide-y divide-[#EFEBF5] text-[14px]">
              {specRows.map(([label, value]) => (
                <div key={label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">{label}</dt>
                  <dd className="text-[#2F1E36] font-medium text-right tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className="text-[16px] font-medium text-[#2F1E36] mb-3">{isTable ? 'Материалы и цвета' : 'Материал и цвет'}</h3>
            <dl className="divide-y divide-[#EFEBF5] text-[14px]">
              {materialRows.map(([label, value]) => (
                <div key={label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#9C90A2]">{label}</dt>
                  <dd className="text-[#2F1E36] font-medium text-right max-w-[70%]">{value}</dd>
                </div>
              ))}
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#9C90A2]">Цена за 1 шт.</dt>
                <dd className="text-[#2F1E36] font-medium text-right tabular-nums">{formatRub(meta.price1)}</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#9C90A2]">Цена от 10 шт.</dt>
                <dd className="text-[#2F1E36] font-medium text-right tabular-nums">{formatRub(meta.price10)} / шт.</dd>
              </div>
            </dl>
          </div>
        </div>
      </Reveal>

      {/* ГДЕ ИСПОЛЬЗУЕТСЯ ЭТА МЕБЕЛЬ (если модель есть в подборке) */}
      {modelSets.length > 0 && (
        <Reveal as="section" className="mt-28 sm:mt-32">
          <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">Где используется эта мебель</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {modelSets.map((ms) => (
              <InlineCuratedSetCard key={ms.id} set={ms} productId={product.id} onOpenSetInCart={handleOpenSetInCart} onNavigate={onNavigate} />
            ))}
          </div>
        </Reveal>
      )}

      {/* ПОХОЖИЕ МОДЕЛИ (всегда) */}
      <Reveal as="section" className="mt-28 sm:mt-32">
        <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">Похожие модели</h2>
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
    </div>
  );
}
