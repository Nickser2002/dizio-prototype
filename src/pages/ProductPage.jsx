import React, { useState, useEffect, useMemo } from 'react';
import SwatchCheck from '../components/SwatchCheck';
import QtyInput from '../components/QtyInput';
import UpholsteredProductPage from './UpholsteredProductPage';
import NonUpholsteredProductPage from './NonUpholsteredProductPage';
import { getNonUpholsteredMeta } from '../data/nonUpholsteredMeta';
import { isUpholsteredFurniture } from '../data/upholsteredMeta';
import {
  CURATED_SETS,
  FABRIC_TIERS,
  PRODUCTS,
  findProduct,
  formatRub,
} from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import { InlineCuratedSetCard } from './UpholsteredProductPage';

export default function ProductPage(props) {
  const prod = findProduct(props.productId || 'k120');
  if (isUpholsteredFurniture(prod)) {
    return <UpholsteredProductPage {...props} product={prod} />;
  }
  if (getNonUpholsteredMeta(prod)) {
    return <NonUpholsteredProductPage {...props} product={prod} />;
  }
  return <LegacyProductPage {...props} />;
}

function LegacyProductPage({
  productId = 'k120',
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onOpenManager,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const product = findProduct(productId);
  const isTable = product.specType === 'table';

  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'blueprint'
  const [activeThumb, setActiveThumb] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [fabricCat, setFabricCat] = useState(2);

  useEffect(() => {
    setViewMode('photo');
    setActiveThumb(0);
    const defSw = product.defaultSwatchIdx ?? 0;
    setSwatchIdx(defSw);
    setFabricCat(product.defaultCat || 1);
  }, [productId, product]);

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

  // Похожие модели: строго из той же категории (столы к столам, стулья к стульям)
  const similarModels = useMemo(() => {
    const same = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
    if (same.length >= 4) return same.slice(0, 4);
    const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
    return [...same, ...others].slice(0, 4);
  }, [product.id, product.category]);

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

  const swatches = product.swatches || [];
  const activeSwatch = swatches[swatchIdx] || swatches[0] || {
    name: 'Сливочное букле',
    hex: '#ECE8E1',
    filter: 'none',
    cat: 2,
  };

  const inCartQty = useMemo(
    () =>
      cart
        .filter((c) => c.productId === product.id)
        .reduce((sum, c) => sum + (Number(c.qty) || 0), 0),
    [cart, product.id]
  );

  const angles = product.angles || [product.image];
  const unitPrice = product.prices[fabricCat] || product.prices[2] || product.prices[1];
  const displayQty = inCartQty > 0 ? inCartQty : 1;
  const lineTotal = unitPrice * displayQty;
  const isFav =
    favorites.includes(product.id) ||
    Boolean(product.alias && favorites.includes(product.alias));
  const formattedWeight = String(product.weightKg).replace('.', ',');
  const formattedVolume = String(product.cargoM3).replace('.', ',');

  const getTierLabel = () =>
    isTable
      ? activeSwatch.name
      : `${activeSwatch.name}, ${FABRIC_TIERS[fabricCat - 1]?.shortLabel || ''}`;

  const handleAddOne = () => {
    onAddToCart({
      productId: product.id,
      fabricCat,
      swatchName: getTierLabel(),
      swatchHex: activeSwatch.hex,
      qty: 1,
    });
  };

  const handleDelta = (delta) => {
    if (onChangeProductQty) {
      onChangeProductQty(product.id, delta, {
        fabricCat,
        swatchName: getTierLabel(),
        swatchHex: activeSwatch.hex,
      });
    } else if (delta > 0) {
      handleAddOne();
    }
  };

  const handleSelectPreset = (presetQty) => {
    if (inCartQty === 0) {
      onAddToCart({
        productId: product.id,
        fabricCat,
        swatchName: getTierLabel(),
        swatchHex: activeSwatch.hex,
        qty: presetQty,
      });
    } else if (onChangeProductQty && presetQty !== inCartQty) {
      onChangeProductQty(product.id, presetQty - inCartQty, {
        fabricCat,
        swatchName: getTierLabel(),
        swatchHex: activeSwatch.hex,
      });
      if (onToast) {
        onToast(`В корзине: ${product.name} (${presetQty} шт.)`);
      }
    }
  };

  return (
    <div className="dizio-container max-w-[82rem] px-[0.625rem] pt-6 pb-8 animate-fade-up">
      {/* Хлебные крошки + Артикул (14px) */}
      <div className="px-3 flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#9C90A2]">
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
            onClick={() =>
              onNavigate({ page: 'catalog', category: product.category })
            }
            className="hover:text-[#3F2B46]"
          >
            {product.category}
          </button>{' '}
          / <span className="text-[#3F2B46]">{product.name}</span>
        </div>
        <span className="tabular-nums">Артикул: {product.sku}</span>
      </div>

      {/* Основная сетка по макету 1470:336: слева галерея, справа конфигуратор */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1.06fr_1fr] gap-7 items-start">
        {/* Левая колонка: Главный кадр + 4 миниатюры + Файлы 3D/PDF */}
        <div>
          <div className="relative h-[23.5rem] sm:h-[26.5rem] rounded-[1.5rem] bg-[#F5F3F8] overflow-hidden flex items-center justify-center">
            {/* Переключатель Фотографии / Размеры (мм) */}
            <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode('photo')}
                className={`h-[2rem] rounded-full px-4 text-[12px] font-medium transition ${
                  viewMode === 'photo'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/95 text-[#3F2B46] hover:bg-white'
                }`}
              >
                Фотографии
              </button>
              <button
                type="button"
                onClick={() => setViewMode('blueprint')}
                className={`h-[2rem] rounded-full px-4 text-[12px] font-medium transition ${
                  viewMode === 'blueprint'
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white/95 text-[#3F2B46] hover:bg-white'
                }`}
              >
                Размеры (мм)
              </button>
            </div>

            {/* Избранное */}
            <div className="absolute right-5 top-5 z-20 flex items-center gap-2">
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label="В избранное"
                  className="group/fav w-[2rem] h-[2rem] rounded-full bg-white/95 flex items-center justify-center text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition"
                >
                  <svg
                    style={{ width: '0.9375rem', height: '0.9375rem' }}
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={
                        isFav
                          ? 'fill-[#6B3CF5] stroke-[#6B3CF5] group-hover/fav:fill-white group-hover/fav:stroke-white transition-colors'
                          : 'fill-none stroke-current transition-colors'
                      }
                      d="M12 20.5s-7.5-4.6-9.3-9.1C1.4 8 3.6 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.6 1.1-1.5 2.7-2.6 4.7-2.6 3.7 0 5.9 3.5 4.6 6.9-1.8 4.5-9.3 9.1-9.3 9.1Z"
                    />
                  </svg>
                </button>
              )}
            </div>

            {viewMode === 'photo' ? (
              <img
                src={angles[activeThumb] || product.image}
                alt={product.name}
                className={
                  activeThumb < 3
                    ? 'w-[90%] h-[90%] object-contain transition-all duration-300'
                    : 'w-full h-full object-cover transition-all duration-300'
                }
              />
            ) : (
              <div className="flex flex-col items-center px-6 text-center">
                <svg style={{ width: "24.375rem", maxWidth: "100%", height: "auto" }} viewBox="0 0 420 280" fill="none">
                  <line x1="40" y1="236" x2="380" y2="236" stroke="#3F2B46" strokeOpacity="0.2" />
                  <path
                    d="M130 104 C130 62, 160 44, 210 44 C260 44, 290 62, 290 104 L290 162 C290 174, 280 182, 266 182 L154 182 C140 182, 130 174, 130 162 Z"
                    stroke="#3F2B46"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="148"
                    y="134"
                    width="124"
                    height="48"
                    rx="12"
                    stroke="#3F2B46"
                    strokeWidth="1.2"
                  />
                  <line x1="156" y1="182" x2="150" y2="236" stroke="#3F2B46" strokeWidth="1.6" />
                  <line x1="264" y1="182" x2="270" y2="236" stroke="#3F2B46" strokeWidth="1.6" />
                  <line
                    x1="210"
                    y1="28"
                    x2="210"
                    y2="250"
                    stroke="#6B3CF5"
                    strokeOpacity="0.45"
                    strokeDasharray="4 4"
                  />
                </svg>
                <div className="text-[16px] font-medium text-[#3F2B46] tabular-nums">
                  {product.dims}, посадка {product.seatHeight}
                </div>
                <div className="mt-1.5 text-[12px] text-[#69576F]">
                  Ортогональный чертёж в масштабе доступен в техпаспорте PDF
                </div>
              </div>
            )}
          </div>

          {/* 5 миниатюр всех ракурсов модели */}
          <div className="mt-[0.75rem] grid grid-cols-5 gap-[0.625rem]">
            {angles.slice(0, 5).map((src, idx) => {
              const isSelected = activeThumb === idx && viewMode === 'photo';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setViewMode('photo');
                    setActiveThumb(idx);
                  }}
                  className={`relative aspect-square rounded-[1rem] overflow-hidden bg-[#F5F3F8] transition ${
                    isSelected
                      ? 'bg-[var(--primary)]/15 p-[3px]'
                      : 'opacity-85 hover:opacity-100'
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

          {/* Файлы модели для проекта: показываем только то, что есть у модели; если нет ни 3D, ни PDF, плашка скрыта */}
          {(product.has3d || product.hasPassport) && (
          <div className="mt-[0.875rem] h-auto sm:h-[3.875rem] rounded-[1.25rem] bg-[#F6F4F9] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[14px] text-[#69576F]">
              Файлы модели для проекта:
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {product.has3d && (
                <button
                  type="button"
                  onClick={() =>
                    onToast &&
                    onToast(`3D-модель «${product.name}» (3ds Max / OBJ) скачивается`)
                  }
                  className="h-[2.375rem] rounded-full bg-white px-5 text-[14px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  ↓ Скачать 3D (max / obj)
                </button>
              )}
              {product.hasPassport && (
              <button
                type="button"
                onClick={() =>
                  onToast && onToast(`Техпаспорт PDF для «${product.name}» открыт`)
                }
                className="h-[2.375rem] rounded-full bg-white px-5 text-[14px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Техпаспорт PDF
              </button>
              )}
            </div>
          </div>
          )}
        </div>

        {/* Правая колонка */}
        <div className="pt-2">
          <h1 className="text-[40px] font-medium leading-[1.2] text-[#3F2B46]">
            {product.name}
          </h1>

          {/* Цена 24px */}
          <div className="mt-[1.125rem] flex flex-wrap items-baseline gap-4">
            <span className="text-[26px] font-medium text-[#3F2B46] tabular-nums">
              {formatRub(unitPrice)}
            </span>
            <span className="text-[14px] text-[#69576F] tabular-nums">
              за 1 шт. с НДС{product.fabricLabel ? `, ${product.fabricLabel}` : ''}
            </span>
          </div>

          <div className="mt-[1.25rem] h-[1px] w-full bg-[#F0EDF1]" />

          {/* Круглые свотчи цвета обивки (24×24 с кольцом #6B3CF5) */}
          <div className="mt-[1rem]">
            <div className="text-[14px] text-[#3F2B46]">
              Цвет обивки:{' '}
              <span className="font-medium">{activeSwatch.name}</span>
            </div>

            <div className="mt-[0.875rem] flex items-center gap-[0.875rem]">
              {swatches.map((sw, idx) => {
                const isAct = swatchIdx === idx;
                return (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => {
                      setSwatchIdx(idx);
                      setActiveThumb(0);
                    }}
                    title={sw.name}
                    aria-label={sw.name}
                    className={`w-[1.5rem] h-[1.5rem] rounded-full transition ${
                      isAct
                        ? 'inline-flex items-center justify-center'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: sw.hex }}
                  >
                    {isAct && <SwatchCheck hex={sw.hex} />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-[1.25rem] h-[1px] w-full bg-[#F0EDF1]" />

          {/* 3 наглядные карточки вариантов ткани */}
          <div className="mt-[1rem]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
              <span className="text-[#3F2B46]">Вариант ткани (влияет на цену)</span>
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: `Пошив «${product.name}» в ткани заказчика`,
                    subtitle: 'Оставьте телефон — рассчитаем метраж ткани на вашу партию.',
                  })
                }
                className="text-[#69576F] hover:text-[#6B3CF5] underline underline-offset-4 transition"
              >
                Сделаем и в вашей ткани
              </button>
            </div>

            <div className="mt-[0.875rem] grid grid-cols-1 sm:grid-cols-3 gap-[0.625rem]">
              {FABRIC_TIERS.map((tier) => {
                const isAct = fabricCat === tier.id;
                const tPrice = product.prices[tier.id] || product.prices[1];
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setFabricCat(tier.id)}
                    className={`rounded-[1.125rem] p-[0.625rem] pb-[0.875rem] text-left transition ${
                      isAct
                        ? 'bg-[#3F2B46] text-white'
                        : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                    }`}
                  >
                    <div className="h-[3.625rem] w-full rounded-[0.75rem] overflow-hidden bg-white/20">
                      <img
                        src={tier.macroImage}
                        alt={tier.shortLabel}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className={`mt-[0.625rem] px-[2px] text-[14px] truncate ${
                        isAct ? 'text-white/90' : 'text-[#3F2B46]'
                      }`}
                    >
                      {tier.shortLabel}
                    </div>
                    <div className="mt-[0.5rem] px-[2px] text-[16px] font-medium tabular-nums">
                      {formatRub(tPrice)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Блок покупки: сверху только быстрые пресеты 12/24/48/96 шт. + сумма, снизу кнопка со встроенным степпером как на малой карточке */}
          <div className="mt-[1.125rem] rounded-[1.375rem] bg-[#F6F4F9] p-[1.25rem]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-[0.5rem]">
                {[12, 24, 48, 96].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`h-[2.25rem] rounded-full px-4 text-[14px] tabular-nums transition ${
                      inCartQty === preset
                        ? 'bg-[#3F2B46] font-medium text-white'
                        : 'bg-white text-[#3F2B46] hover:bg-[#EDE7F5]'
                    }`}
                  >
                    {preset}&nbsp;шт.
                  </button>
                ))}
              </div>

              <div className="text-right">
                <div className="text-[26px] font-medium text-[#3F2B46] tabular-nums leading-tight">
                  {formatRub(lineTotal)}
                </div>
                {inCartQty > 0 && (
                  <div className="text-[14px] text-[#69576F] tabular-nums">
                    за {inCartQty}&nbsp;шт.
                  </div>
                )}
              </div>
            </div>

            {inCartQty > 0 ? (
              <div className="mt-[1.125rem] h-[3.25rem] w-full rounded-full bg-[#EFEAF8] p-[0.3125rem] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleDelta(-1)}
                  aria-label="Убавить 1 шт."
                  className="w-[2.625rem] h-[2.625rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-[16px] leading-none"
                >
                  −
                </button>
                <span className="px-3 text-[14px] font-medium text-[#3F2B46] tabular-nums inline-flex items-baseline">
                  <button type="button" onClick={() => onNavigate({ page: 'cart' })} className="hover:text-[#6B3CF5] transition">В корзине:</button>&nbsp;
                  <QtyInput value={inCartQty} onCommit={(n) => handleDelta(n - inCartQty)} />
                </span>
                <button
                  type="button"
                  onClick={() => handleDelta(1)}
                  aria-label="Добавить 1 шт."
                  className="w-[2.625rem] h-[2.625rem] rounded-full bg-[#6B3CF5] text-white hover:bg-[#5b2ee6] transition flex items-center justify-center text-[16px] leading-none"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleAddOne}
                className="mt-[1.125rem] h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                + Добавить в корзину
              </button>
            )}
          </div>

          {/* 3 строки характеристик */}
          <div className="mt-[1.125rem] text-[14px]">
            <div className="py-3 flex justify-between gap-4">
              <span className="text-[#9C90A2]">Размеры и посадка</span>
              <span className="text-[#3F2B46] text-right tabular-nums">
                {product.dims}, сиденье {product.seatHeight}
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-[#9C90A2]">Вес изделия и упаковка</span>
              <span className="text-[#3F2B46] text-right tabular-nums">
                {formattedWeight}&nbsp;кг, объём {formattedVolume}&nbsp;м³
              </span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="text-[#9C90A2]">Каркас и гарантия</span>
              <span className="text-[#3F2B46] text-right">
                {product.frameSpec}, гарантия 3 года
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Где используется эта мебель (если модель есть в подборке) */}
      {modelSets.length > 0 && (
        <section className="mt-28 sm:mt-32">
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
        </section>
      )}

      {/* Похожие модели (всегда) */}
      <section className="mt-28 sm:mt-32">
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
      </section>
    </div>
  );
}
