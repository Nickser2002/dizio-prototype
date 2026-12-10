import React, { useState, useMemo } from 'react';
import { formatRub } from '../data/dizioData';
import * as Solar from './SolarIcons';

/**
 * Единая карточка товара Dizio (Главная + Каталог)
 * - 4 ракурса при наведении курсора (без перехода в карточку)
 * - Живая перекраска фото при выборе цвета обивки / дерева
 * - Без непонятных «1к / 2к / 3к»
 * - Счётчик «− [ N ] +» прямо на карточке: можно добавить И убрать из корзины на месте
 * - Быстрая плашка «3D» при наведении (скачать в 1 клик)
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
    hex: '#ECE7DF',
    filter: 'none',
    cat: 1,
  };

  const angles = item.angles || [item.image];
  const activeImg = angles[angleIdx] || item.image;
  const isFav = favorites.includes(item.id);

  // Цена соответствует выбранному цвету/ткани (по умолчанию от базовой или выбранного свотча)
  const priceCat = swatchIdx === 0 ? 1 : activeSwatch.cat || 2;
  const displayPrice = item.prices[priceCat] || item.prices[1];

  // Сколько штук этой модели уже лежит в корзине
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

  return (
    <div className="card-lift rounded-[24px] bg-white p-4 flex flex-col justify-between">
      <div>
        {/* Фото-сцена с 4 ракурсами при наведении */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setAngleIdx(0)}
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="group relative h-[276px] w-full rounded-[18px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center cursor-pointer"
        >
          {/* Верхние метки: Новинка + Наличие */}
          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
            {item.isNew && (
              <span className="rounded-full bg-[#6B3CF5] px-2.5 py-1 text-[10.5px] font-medium text-white">
                Новинка
              </span>
            )}
            {item.stockQty > 0 ? (
              <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-medium text-[#3F2B46] tabular-nums">
                В наличии {item.stockQty}&nbsp;шт.
              </span>
            ) : (
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10.5px] font-medium text-[#69576F] tabular-nums">
                Под заказ · {item.leadDays}&nbsp;дн.
              </span>
            )}
          </div>

          {/* Избранное + быстрая кнопка 3D на наведении */}
          <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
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
                className="opacity-0 group-hover:opacity-100 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center gap-1"
              >
                <Solar.Download className="w-3 h-3" />
                <span>3D</span>
              </button>
            )}

            {onToggleFavorite && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item.id);
                }}
                aria-label="Сохранить в избранное"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition ${
                  isFav
                    ? 'bg-[#6B3CF5] text-white'
                    : 'bg-white/95 text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                <Solar.Heart className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Само изображение с живой перекраской на главном ракурсе */}
          <img
            src={activeImg}
            alt={item.name}
            style={{
              filter: angleIdx === 0 ? activeSwatch.filter || 'none' : 'none',
            }}
            className={
              angleIdx === 0 && item.mode !== 'FILL'
                ? 'w-[214px] h-[214px] object-contain transition-all duration-300 group-hover:scale-[1.03]'
                : 'w-full h-full object-cover transition-all duration-300 group-hover:scale-[1.02]'
            }
          />

          {/* Полоски 4 ракурсов внизу кадра */}
          <div className="absolute inset-x-3 bottom-2.5 z-10 flex flex-col gap-1.5">
            <div className="self-start rounded-full bg-[#150A19]/70 px-2.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition">
              {item.angleLabels?.[angleIdx] || `Фото ${angleIdx + 1}`}
            </div>
            <div className="grid grid-cols-4 gap-1">
              {angles.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAngleIdx(i);
                  }}
                  aria-label={`Ракурс ${i + 1}`}
                  className={`h-[3px] rounded-full transition ${
                    angleIdx === i
                      ? 'bg-[#6B3CF5]'
                      : 'bg-[#3F2B46]/18 hover:bg-[#3F2B46]/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Название и цена */}
        <div className="mt-4 px-0.5 flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'product', productId: item.id })}
            className="text-[15.5px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
          >
            {item.name}
          </button>
          <span className="text-[15.5px] font-medium text-[#3F2B46] tabular-nums shrink-0">
            {swatchIdx === 0 ? `от ${formatRub(item.prices[1])}` : formatRub(displayPrice)}
          </span>
        </div>

        {/* Размеры и вес */}
        <div className="mt-1 px-0.5 flex items-center justify-between text-[11.5px] text-[#9C90A2] tabular-nums">
          <span className="truncate">{item.dims}</span>
          <span className="shrink-0 ml-2">{item.weightKg}&nbsp;кг</span>
        </div>

        {/* Цвета обивки / дерева — клик реально перекрашивает модель */}
        <div className="mt-3 px-0.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {swatches.map((sw, i) => (
              <button
                key={sw.name}
                type="button"
                onMouseEnter={() => {
                  setSwatchIdx(i);
                  setAngleIdx(0);
                }}
                onClick={() => {
                  setSwatchIdx(i);
                  setAngleIdx(0);
                }}
                title={sw.name}
                aria-label={`Цвет ${sw.name}`}
                className={`w-4.5 h-4.5 rounded-full transition ${
                  swatchIdx === i
                    ? 'ring-2 ring-[#6B3CF5] ring-offset-2 ring-offset-white scale-105'
                    : 'opacity-85 hover:opacity-100'
                }`}
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
          <span className="text-[11.5px] text-[#69576F] truncate max-w-[140px]">
            {activeSwatch.name}
          </span>
        </div>
      </div>

      {/* Действие: либо «В корзину», либо живой счётчик «− [ N ] +» с возможностью убрать */}
      <div className="mt-4 pt-3 hairline-t flex items-center gap-2">
        {inCartQty > 0 ? (
          <div className="flex-1 rounded-full bg-[#EDE7F5] p-1 flex items-center justify-between">
            <button
              type="button"
              onClick={(e) => handleDelta(e, -1)}
              aria-label="Убавить или убрать из корзины"
              className="w-8 h-8 rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
            >
              <Solar.Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'cart' })}
              className="px-2 text-[12px] font-medium text-[#3F2B46] tabular-nums hover:text-[#6B3CF5] transition"
              title="Открыть корзину"
            >
              В корзине: {inCartQty}&nbsp;шт.
            </button>
            <button
              type="button"
              onClick={(e) => handleDelta(e, 1)}
              aria-label="Добавить ещё 1 шт."
              className="w-8 h-8 rounded-full bg-[#6B3CF5] text-white hover:bg-[#5c2ee8] transition flex items-center justify-center"
            >
              <Solar.Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleAddOne}
            className="flex-1 rounded-full bg-[#F6F4F9] py-2.5 px-4 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center gap-1.5"
          >
            <Solar.Plus className="w-3.5 h-3.5" />
            <span>В корзину</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="w-10 h-10 rounded-full bg-[#F6F4F9] text-[#69576F] hover:bg-[#EDE7F5] hover:text-[#3F2B46] transition flex items-center justify-center shrink-0"
          title="Открыть карточку модели"
          aria-label="Открыть карточку модели"
        >
          <Solar.ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
