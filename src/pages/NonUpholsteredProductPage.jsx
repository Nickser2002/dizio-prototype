import React, { useState, useMemo, useEffect } from 'react';
import QtyInput from '../components/QtyInput';
import { CURATED_SETS, PRODUCTS, findProduct, formatRub } from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import HardFurnitureBlueprintSvg from '../components/HardFurnitureBlueprintSvg';
import { InlineCuratedSetCard } from './UpholsteredProductPage';
import { getNonUpholsteredMeta } from '../data/nonUpholsteredMeta';

// Карточка мебели без обивки (столы и стулья без обивки) на визуальной базе эталона мягкой мебели.
// Все материалы, цвета, цены и габариты берутся из nonUpholsteredMeta (таблица Максима, dizio_v4.xlsx).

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

// Кружок цвета. Светлые цвета и стекло получают тонкую внутреннюю обводку, иначе кружок сливается с подложкой.
function ColorDot({ color, size = 22 }) {
  const light = color.glass || isLight(color.hex);
  return (
    <span
      aria-hidden="true"
      className="rounded-full shrink-0 inline-block"
      style={{
        width: size,
        height: size,
        backgroundColor: color.hex,
        boxShadow: light ? 'inset 0 0 0 1px #D9D4DF' : undefined,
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
              <ColorDot color={opt} />
              <span className="text-[14px] leading-[18px] font-medium">{opt.name}</span>
            </button>
          );
        })}
      </div>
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
  const [qty, setQty] = useState(12);

  useEffect(() => {
    setViewMode('photo');
    setActiveThumb(0);
    setTopIdx(0);
    setFrameIdx(0);
    setColorIdx(0);
    setBodyIdx(0);
    setQty(12);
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

  const wholesale = qty >= WHOLESALE_FROM;
  const unitPrice = wholesale ? meta.price10 : meta.price1;
  const lineTotal = unitPrice * qty;

  // Выбранная комплектация одной строкой
  const configParts = [];
  if (isTable) {
    if (top) configParts.push('Столешница: ' + top.name);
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

  const modelSet = useMemo(
    () =>
      CURATED_SETS.find(
        (st) =>
          st.items.some((it) => it.productId === product.id) ||
          st.pins.some((pin) => pin.productId === product.id)
      ) || null,
    [product.id]
  );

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
            <div
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.45)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
              className="absolute top-5 left-5 z-20 inline-flex items-center gap-1 rounded-full p-1"
            >
              <button type="button" onClick={() => setViewMode('photo')}
                className={'h-8 w-[114px] rounded-full text-[14px] font-medium transition ' + (viewMode === 'photo' ? 'bg-[#3F2B46] text-white' : 'text-[#3F2B46]')}>
                Фотографии
              </button>
              <button type="button" onClick={() => setViewMode('dims')}
                className={'h-8 w-[120px] rounded-full text-[14px] font-medium transition ' + (viewMode === 'dims' ? 'bg-[#3F2B46] text-white' : 'text-[#3F2B46]')}>
                Размеры (мм)
              </button>
            </div>
            {viewMode === 'photo' ? (
              isDetailShot(safeThumb) ? (
                <img src={angles[safeThumb]} alt={product.name} className="w-full h-full object-cover select-none" />
              ) : (
                <img src={angles[safeThumb]} alt={product.name} className="w-[90%] h-[90%] mt-[4%] object-contain scale-[1.4] select-none" />
              )
            ) : (
              <HardFurnitureBlueprintSvg product={product} meta={meta} />
            )}
          </div>

          {viewMode === 'photo' && angles.length > 1 && (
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
          {viewMode === 'dims' && angles.length > 1 && (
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

          <div className="mt-[24px] -mx-5 h-px bg-[#EEEAF4]" />

          <div className="mt-[20px] flex flex-col gap-[18px]">
            {isTable ? (
              <>
                {meta.topOptions && meta.topOptions.length > 0 ? (
                  <OptionSection
                    testId="top-section"
                    title="Столешница"
                    note={top && top.name !== meta.topMaterial ? meta.topMaterial : null}
                    options={meta.topOptions}
                    value={topIdx}
                    onChange={setTopIdx}
                  />
                ) : (
                  <div data-testid="top-section">
                    <div className="h-[18px] flex items-center">
                      <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Столешница</span>
                    </div>
                    <div className="mt-[10px] flex flex-wrap gap-[8px]">
                      <div className="h-10 rounded-full bg-[#F6F4F9] px-4 inline-flex items-center">
                        <span className="text-[14px] leading-[18px] font-medium text-[#2F1E36]">{meta.topMaterial}</span>
                      </div>
                    </div>
                  </div>
                )}
                {meta.frameColors && meta.frameColors.length > 0 ? (
                  <OptionSection
                    testId="frame-section"
                    title="Каркас"
                    note={meta.frameMaterial}
                    options={meta.frameColors}
                    value={frameIdx}
                    onChange={setFrameIdx}
                  />
                ) : (
                  <div data-testid="frame-section">
                    <div className="h-[18px] flex items-center">
                      <span className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">Каркас</span>
                    </div>
                    <div className="mt-[10px] flex flex-wrap gap-[8px]">
                      <div className="h-10 rounded-full bg-[#F6F4F9] px-4 inline-flex items-center">
                        <span className="text-[14px] leading-[18px] font-medium text-[#2F1E36]">{meta.frameMaterial}</span>
                      </div>
                    </div>
                  </div>
                )}
                {meta.colorOptions && meta.colorOptions.length > 0 && (
                  <OptionSection
                    testId="color-section"
                    title="Цвет"
                    note={null}
                    options={meta.colorOptions}
                    value={colorIdx}
                    onChange={setColorIdx}
                  />
                )}
              </>
            ) : (
              <OptionSection
                testId="body-section"
                title="Материал и цвет"
                note={meta.bodyMaterial}
                options={meta.bodyColors}
                value={bodyIdx}
                onChange={setBodyIdx}
              />
            )}
          </div>

          {/* Блок покупки партии */}
          <div data-testid="order-block" className="mt-auto flex flex-col rounded-[24px] bg-[#F6F4F9] p-5">
            <div className="h-11 flex items-center">
              <div className="w-[152px] h-11 rounded-full bg-white px-1 flex items-center justify-between shrink-0">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Уменьшить количество" className="w-9 h-9 rounded-full bg-[#EEEAF4] text-[#69576F] hover:bg-[#E2DCEE] transition-colors flex items-center justify-center text-[16px]">−</button>
                <QtyInput value={qty} onCommit={setQty} className="text-[#2F1E36]" />
                <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Увеличить количество" className="w-9 h-9 rounded-full bg-[#6B3CF5] text-white hover:bg-[#5B2EE6] flex items-center justify-center text-[16px]">+</button>
              </div>
              <div className="ml-[15px] flex items-center gap-[5px]">
                {QTY_PRESETS.map((preset) => (
                  <button key={preset} type="button" onClick={() => setQty(preset)}
                    className={'w-16 h-9 rounded-full text-[14px] font-medium tabular-nums transition ' + (qty === preset ? 'bg-[#35233B] text-white' : 'bg-white text-[#69576F] hover:text-[#2F1E36]')}>
                    {preset} шт.
                  </button>
                ))}
              </div>
              <div data-testid="line-total" className="ml-auto text-[26px] leading-[32px] font-semibold text-[#2F1E36] tabular-nums">{formatRub(lineTotal)}</div>
            </div>
            <div data-testid="selected-config" className="mt-5 flex items-center gap-2 text-[14px] leading-[18px] min-w-0">
              {configDot && <ColorDot color={configDot} size={14} />}
              <span className="truncate"><span className="text-[#6E6A75]">Выбрано: </span><span className="text-[#1F1B24] font-medium">{configText}</span></span>
            </div>
            <button type="button" onClick={handleAddToCart} className="mt-5 h-[52px] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5B2EE6] transition">
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>

      {/* ХАРАКТЕРИСТИКИ: только факты из таблицы */}
      <section className="mt-28 sm:mt-32" data-testid="specs">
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
      </section>

      {/* ГДЕ ИСПОЛЬЗУЕТСЯ ЭТА МЕБЕЛЬ (если модель есть в подборке) */}
      {modelSet && (
        <section className="mt-28 sm:mt-32">
          <h2 className="text-[26px] font-medium text-[#2F1E36] mb-7">Где используется эта мебель</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <InlineCuratedSetCard set={modelSet} productId={product.id} onOpenSetInCart={handleOpenSetInCart} onNavigate={onNavigate} />
          </div>
        </section>
      )}

      {/* ПОХОЖИЕ МОДЕЛИ (всегда) */}
      <section className="mt-28 sm:mt-32">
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
      </section>
    </div>
  );
}
