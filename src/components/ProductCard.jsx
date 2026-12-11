import React, { useState, useMemo } from 'react';
import { formatRub } from '../data/dizioData';
import * as Solar from './SolarIcons';

/**
 * Эталонная карточка каталога Dizio (по макету 1431:2977 из Прототипа v3)
 * - Шкала шрифтов строго 16 / 12
 * - 4 ракурса при движении мыши + 4 полоски-пагинатора (2px высотой, 12px от краёв)
 * - Плашки «Новинка», «В наличии N шт.», «3D» и круглая кнопка избранного ♡
 * - Круглые свотчи обивки (18×18) с живой сменой оттенка и цены
 * - Кнопка «+ В корзину» (44px) → счётчик «−  В корзине: N шт.  +» с круглыми кнопками 36×36
 */
export default function ProductCard({
  item,
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(0);

  const swatches = item.swatches || [];
  const activeSwatch = swatches[swatchIdx] || swatches[0] || {
    name: 'Базовый тон',
    hex: '#ECE8E1',
    filter: 'none',
    cat: 1,
  };

  const angles = item.angles || [item.image];
  const activeImg = angles[angleIdx] || item.image;
  const isFav = favorites.includes(item.id);

  const priceCat = swatchIdx === 0 ? item.defaultCat || 1 : activeSwatch.cat || 2;
  const displayPrice = item.prices[priceCat] || item.prices[1];

  const inCartQty = useMemo(
    () =>
      cart
        .filter((c) => c.productId === item.id)
        .reduce((sum, c) => sum + (Number(c.qty) || 0), 0),
    [cart, item.id]
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const idx = Math.min(angles.length - 1, Math.floor(relX * angles.length));
    if (idx !== angleIdx) setAngleIdx(idx);
  };

  const handleAddOne = (e) => {
    e.stopPropagation();
    onAddToCart({
      productId: item.id,
      fabricCat: priceCat,
      swatchName: activeSwatch.name,
      swatchHex: activeSwatch.hex,
      qty: 1,
    });
  };

  const handleDelta = (e, delta) => {
    e.stopPropagation();
    if (onChangeProductQty) {
      onChangeProductQty(item.id, delta, {
        fabricCat: priceCat,
        swatchName: activeSwatch.name,
        swatchHex: activeSwatch.hex,
      });
    } else if (delta > 0) {
      handleAddOne(e);
    }
  };

  const formattedWeight = String(item.weightKg).replace('.', ',');

  return (
    <div
      onClick={() => onNavigate({ page: 'product', productId: item.id })}
      className="card-lift rounded-[1.5rem] bg-white p-[0.875rem] flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Сцена 4 ракурса (313 × 250 в пропорции карточки) */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setAngleIdx(0)}
          className="group relative h-[15.625rem] w-full rounded-[1.125rem] bg-[#F4F2F0] overflow-hidden"
        >
          {/* Верхние плашки слева */}
          <div className="absolute left-[0.625rem] top-[0.625rem] z-10 flex items-center gap-[0.25rem]">
            {item.isNew && (
              <span className="h-[1.625rem] rounded-full bg-[#6B3CF5] px-[0.625rem] inline-flex items-center text-[0.6875rem] font-medium text-white leading-none whitespace-nowrap">
                Новинка
              </span>
            )}
            {item.stockQty > 0 ? (
              <span className="h-[1.625rem] rounded-full bg-white/95 px-[0.625rem] inline-flex items-center text-[0.6875rem] text-[#3F2B46] tabular-nums leading-none whitespace-nowrap">
                В наличии {item.stockQty}&nbsp;шт.
              </span>
            ) : (
              <span className="h-[1.625rem] rounded-full bg-white/95 px-[0.625rem] inline-flex items-center text-[0.6875rem] text-[#69576F] tabular-nums leading-none whitespace-nowrap">
                Под заказ {item.leadDays}&nbsp;дн.
              </span>
            )}
          </div>

          {/* Верхние кнопки справа: 3D + Сердечко */}
          <div className="absolute right-[0.625rem] top-[0.625rem] z-10 flex items-center gap-[0.25rem]">
            {item.has3d && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onToast) {
                    onToast(`3D-модель «${item.name}» (3ds Max / OBJ) скачивается`);
                  }
                }}
                title="Скачать 3D-модель"
                className="h-[1.625rem] px-[0.5rem] rounded-full bg-white/95 text-[0.6875rem] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center leading-none"
              >
                3D
              </button>
            )}

            {onToggleFavorite && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item.id);
                }}
                aria-label="В избранное"
                className={`w-[1.625rem] h-[1.625rem] rounded-full flex items-center justify-center transition ${
                  isFav
                    ? 'bg-white text-[#6B3CF5]'
                    : 'bg-white/95 text-[#3F2B46] hover:text-[#6B3CF5]'
                }`}
              >
                <svg style={{ width: "0.875rem", height: "0.875rem" }}
                  viewBox="0 0 24 24"
                  fill={isFav ? '#6B3CF5' : 'none'}
                  stroke={isFav ? '#6B3CF5' : 'currentColor'}
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 20.5s-7.5-4.6-9.3-9.1C1.4 8 3.6 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.6 1.1-1.5 2.7-2.6 4.7-2.6 3.7 0 5.9 3.5 4.6 6.9-1.8 4.5-9.3 9.1-9.3 9.1Z"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Изображение модели */}
          <img
            src={activeImg}
            alt={item.name}
            style={{
              filter: angleIdx === 0 ? activeSwatch.filter || 'none' : 'none',
            }}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.025]"
          />

          {/* 4 полоски-пагинатора: высота 2px, отступы снизу/слева/справа ровно 12px */}
          <div className="absolute left-[0.75rem] right-[0.75rem] bottom-[0.75rem] z-10 grid grid-cols-4 gap-[0.3125rem]">
            {angles.slice(0, 4).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setAngleIdx(i);
                }}
                aria-label={`Ракурс ${i + 1}`}
                className={`h-[2px] rounded-full transition ${
                  angleIdx === i
                    ? 'bg-[#6B3CF5]'
                    : 'bg-[#3F2B46]/18 hover:bg-[#3F2B46]/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Название и цена (16px) */}
        <div className="mt-[1rem] px-[2px] flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'product', productId: item.id })}
            className="text-[1rem] font-medium leading-[1.32] text-[#3F2B46] hover:text-[#6B3CF5] transition text-left truncate"
          >
            {item.name}
          </button>
          <span className="text-[1rem] font-medium leading-[1.32] text-[#3F2B46] tabular-nums shrink-0">
            {swatchIdx === 0 && !item.exactCardPrice
              ? `от ${formatRub(item.prices[1])}`
              : formatRub(displayPrice)}
          </span>
        </div>

        {/* Габариты и вес (14px для комфортного чтения) */}
        <div className="mt-[0.5rem] px-[2px] flex items-center justify-between text-[0.8125rem] leading-[1.35] text-[#9C90A2] tabular-nums">
          <span className="truncate">{item.dims}</span>
          <span className="shrink-0 ml-2">{formattedWeight}&nbsp;кг</span>
        </div>

        {/* Круглые свотчи (18×18) + название цвета */}
        <div className="mt-[1.125rem] px-[2px] flex items-center justify-between gap-2">
          <div className="flex items-center gap-[0.4375rem]">
            {swatches.map((sw, i) => (
              <button
                key={sw.name}
                type="button"
                onMouseEnter={() => {
                  setSwatchIdx(i);
                  setAngleIdx(0);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSwatchIdx(i);
                  setAngleIdx(0);
                }}
                title={sw.name}
                aria-label={`Цвет ${sw.name}`}
                className={`w-[1.125rem] h-[1.125rem] rounded-full transition ${
                  swatchIdx === i
                    ? 'ring-[1.6px] ring-[#6B3CF5] ring-offset-[2px] ring-offset-white'
                    : 'opacity-85 hover:opacity-100'
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
          <span className="text-[0.8125rem] leading-[1.35] text-[#69576F] truncate max-w-[9.6875rem] text-right">
            {activeSwatch.name}
          </span>
        </div>
      </div>

      {/* Нижняя линия 1px + кнопка 44px / степпер с кругами 36×36 */}
      <div
        className="mt-[1.125rem] px-[2px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-[1px] w-full bg-[#F0EDF1] mb-[1rem]" />
        {inCartQty > 0 ? (
          <div className="h-[2.75rem] w-full rounded-full bg-[#EFEAF8] p-[0.25rem] flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => handleDelta(e, -1)}
              aria-label="Убавить 1 шт."
              className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-[1rem] leading-none"
            >
              −
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate({ page: 'cart' });
              }}
              className="px-2 text-[0.875rem] font-medium text-[#3F2B46] tabular-nums hover:text-[#6B3CF5] transition"
            >
              В корзине: {inCartQty}&nbsp;шт.
            </button>
            <button
              type="button"
              onClick={(e) => handleDelta(e, 1)}
              aria-label="Добавить 1 шт."
              className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#6B3CF5] text-white hover:bg-[#5b2ee6] transition flex items-center justify-center text-[1rem] leading-none"
            >
              +
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAddOne}
            className="h-[2.75rem] w-full rounded-full bg-[#F6F4F9] text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center gap-1"
          >
            <span>+ В корзину</span>
          </button>
        )}
      </div>
    </div>
  );
}
