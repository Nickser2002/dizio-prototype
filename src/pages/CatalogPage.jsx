import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  FABRIC_TIERS,
  formatRub,
} from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

const CAT_TABS = [
  { id: 'Все', count: 73 },
  { id: 'Кресла', count: 24 },
  { id: 'Стулья', count: 19 },
  { id: 'Диваны', count: 18 },
  { id: 'Столы', count: 12 },
  { id: 'Барные стулья', count: 8 },
  { id: 'Подстолья и столешницы', count: 14 },
];

function CatalogCard({
  item,
  defaultFabricCat,
  onNavigate,
  onAddToCart,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [localCat, setLocalCat] = useState(null);

  const effectiveCat = localCat || defaultFabricCat;
  const angles = item.angles || item.gallery || [item.image];
  const activeImg = angles[angleIdx] || item.image;
  const currentPrice = item.prices[effectiveCat];
  const isFav = favorites.includes(item.id);

  const inCartQty = useMemo(
    () =>
      cart
        .filter((c) => c.productId === item.id)
        .reduce((sum, c) => sum + (c.qty || 0), 0),
    [cart, item.id]
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const idx = Math.min(angles.length - 1, Math.floor(relX * angles.length));
    if (idx !== angleIdx) setAngleIdx(idx);
  };

  return (
    <div className="rounded-[24px] bg-white p-3.5 flex flex-col justify-between transition hover:shadow-[0_14px_34px_rgba(63,43,70,0.06)]">
      <div>
        {/* 4-Angle Hover Scrubber & Tabs */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setAngleIdx(0)}
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="group relative h-[288px] w-full rounded-[18px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center cursor-pointer"
        >
          {/* Badges: NEW + Stock Qty */}
          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
            {item.isNew && (
              <span className="rounded-full bg-[#6B3CF5] px-2.5 py-0.5 text-[10px] font-medium text-white">
                NEW
              </span>
            )}
            {item.stockQty > 0 ? (
              <span className="rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-medium text-[#3F2B46] tabular-nums">
                В наличии {item.stockQty} шт.
              </span>
            ) : (
              <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-[#69576F] tabular-nums">
                Под заказ · {item.leadDays} раб. дн.
              </span>
            )}
          </div>

          {/* Favorite Toggle */}
          {onToggleFavorite && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(item.id);
              }}
              aria-label="Добавить в избранное"
              className={`absolute right-3 top-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition ${
                isFav
                  ? 'bg-[#6B3CF5] text-white'
                  : 'bg-white/90 text-[#69576F] hover:text-[#3F2B46]'
              }`}
            >
              <Solar.Heart className="w-3.5 h-3.5" />
            </button>
          )}

          <img
            src={activeImg}
            alt={item.name}
            className={
              angleIdx === 0 && item.mode !== 'FILL'
                ? 'w-[212px] h-[212px] object-contain transition-transform duration-300 group-hover:scale-[1.03]'
                : 'w-full h-full object-cover'
            }
          />

          {/* 4-Angle Tabs & Scrubber Bars */}
          <div className="absolute inset-x-3 bottom-2.5 z-10 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#150A19]/70 px-2.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition">
                {angleIdx + 1}/4 · {item.angleLabels?.[angleIdx] || 'Ракурс'}
              </span>
              {item.has3d && (
                <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#3F2B46]">
                  3D
                </span>
              )}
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
                  className={`h-[3.5px] rounded-full transition ${
                    angleIdx === i ? 'bg-[#6B3CF5]' : 'bg-[#3F2B46]/20 hover:bg-[#3F2B46]/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Title & Live Price */}
        <div className="mt-3.5 px-1 flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'product', productId: item.id })}
            className="text-[15px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
          >
            {item.name}
          </button>
          <span className="text-[15px] font-medium text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(currentPrice)}
          </span>
        </div>

        <div className="mt-1 px-1 flex items-center justify-between text-[11px] text-[#9C90A2]">
          <span>{item.dims}</span>
          <span>
            {item.specType === 'table'
              ? 'Шпон / HPL'
              : `${effectiveCat} кат. · ${FABRIC_TIERS[effectiveCat - 1].pricePerMeter}`}
          </span>
        </div>

        {/* Live Upholstery Swatches + Category Pills */}
        <div className="mt-3 px-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.swatches.map((hex, i) => (
              <button
                key={hex}
                type="button"
                onMouseEnter={() => {
                  setSwatchIdx(i);
                  setLocalCat((i % 3) + 1);
                }}
                onClick={() => {
                  setSwatchIdx(i);
                  setLocalCat((i % 3) + 1);
                }}
                title={item.swatchNames?.[i] || 'Оттенок'}
                className={`w-4 h-4 rounded-full transition ${
                  swatchIdx === i ? 'ring-2 ring-[#6B3CF5] ring-offset-1 ring-offset-white' : ''
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
            <span className="ml-1 text-[11px] text-[#69576F] truncate max-w-[105px]">
              {item.swatchNames?.[swatchIdx] || ''}
            </span>
          </div>

          <div className="flex items-center gap-0.5 rounded-full bg-[#F6F4F9] p-0.5 text-[10px] shrink-0">
            {[1, 2, 3].map((cId) => (
              <button
                key={cId}
                type="button"
                onClick={() => setLocalCat(cId)}
                className={`rounded-full px-2 py-0.5 transition tabular-nums ${
                  effectiveCat === cId
                    ? 'bg-[#3F2B46] text-white font-medium'
                    : 'text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                {cId}к
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Direct Add to Cart Bar */}
      <div className="mt-3.5 pt-3 hairline-t flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            onAddToCart({
              productId: item.id,
              fabricCat: effectiveCat,
              swatchName: item.swatchNames?.[swatchIdx] || 'Базовый тон',
              swatchHex: item.swatches?.[swatchIdx] || '#ECE7DF',
              qty: 1,
            })
          }
          className={`flex-1 rounded-full py-2.5 text-[12px] font-medium transition flex items-center justify-center gap-1.5 ${
            inCartQty > 0
              ? 'bg-[#EDE7F5] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white'
              : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white'
          }`}
        >
          <Solar.Plus className="w-3.5 h-3.5" />
          <span>{inCartQty > 0 ? `В корзине (${inCartQty}) · +1` : 'В корзину'}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="rounded-full bg-[#F6F4F9] px-3 py-2.5 text-[12px] font-medium text-[#69576F] hover:text-[#3F2B46] transition"
          title="Открыть карточку товара"
        >
          Карточка
        </button>
      </div>
    </div>
  );
}

export default function CatalogPage({
  initialCategory = 'Все',
  onNavigate,
  onAddToCart,
  onOpenManager,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const [category, setCategory] = useState(initialCategory || 'Все');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [baseFabricCat, setBaseFabricCat] = useState(2);

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'Все') items = items.filter((p) => p.category === category);
    if (onlyInStock) items = items.filter((p) => p.stockQty > 0);
    // Put NEW items first as agreed on 08.12 call [0:38:24]
    items.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return items;
  }, [category, onlyInStock]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + (item.qty || 0), 0),
    [cart]
  );

  return (
    <div className="dizio-container pt-6 pb-12 animate-fade-up">
      {/* Breadcrumbs & Header */}
      <div className="px-6">
        <div className="text-[11px] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46]"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Каталог</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3">
              <h1 className="text-[38px] font-medium text-[#3F2B46]">Каталог мебели</h1>
              <span className="text-[18px] text-[#9C90A2] tabular-nums">73 модели</span>
            </div>
            <p className="mt-1.5 text-[13px] text-[#69576F] max-w-[640px]">
              Наводите курсор на фото для просмотра 4 ракурсов, переключайте свотчи обивки с живым пересчётом цены и собирайте несколько позиций в корзину-комплектацию.
            </p>
          </div>

          {totalCartItems > 0 && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'cart' })}
              className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-2 tabular-nums"
            >
              <Solar.Cart className="w-4 h-4" />
              <span>В корзине {totalCartItems} шт. · Перейти к ведомости →</span>
            </button>
          )}
        </div>

        {/* Minimal Filter Bar (per 08.12 decision: ONLY categories + In Stock toggle + base tier view) */}
        <div className="mt-7 pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-[13px]">
            {CAT_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCategory(t.id)}
                className={`pb-1.5 transition tabular-nums ${
                  category === t.id
                    ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {t.id} <span className="text-[11px]">{t.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* In Stock Only Toggle */}
            <button
              type="button"
              onClick={() => setOnlyInStock((v) => !v)}
              className={`rounded-full px-4 py-2 text-[11px] font-medium transition flex items-center gap-1.5 ${
                onlyInStock
                  ? 'bg-[#3F2B46] text-white'
                  : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  onlyInStock ? 'bg-[#6B3CF5]' : 'bg-[#3F2B46]/35'
                }`}
              />
              <span>Только в наличии на складе</span>
            </button>

            {/* Default Fabric Tier Selector */}
            <div className="rounded-full bg-[#F6F4F9] p-1 flex items-center gap-1 text-[11px]">
              {[1, 2, 3].map((catId) => (
                <button
                  key={catId}
                  type="button"
                  onClick={() => setBaseFabricCat(catId)}
                  className={`rounded-full px-2.5 py-1 transition ${
                    baseFabricCat === catId
                      ? 'bg-white font-medium text-[#3F2B46] shadow-xs'
                      : 'text-[#69576F] hover:text-[#3F2B46]'
                  }`}
                >
                  {catId} кат.
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-6 px-[10px]">
        {filtered.length === 0 ? (
          <div className="rounded-[24px] bg-[#F6F4F9] p-12 text-center">
            <div className="text-[18px] font-medium text-[#3F2B46]">
              В выбранной категории сейчас нет позиций со складским остатком
            </div>
            <p className="mt-2 text-[13px] text-[#69576F]">
              Отключите фильтр «Только в наличии», чтобы увидеть серийные модели со сроком изготовления 18–22 рабочих дня.
            </p>
            <button
              type="button"
              onClick={() => setOnlyInStock(false)}
              className="mt-5 rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white"
            >
              Показать все модели раздела
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[10px]">
            {filtered.map((item) => (
              <CatalogCard
                key={item.id}
                item={item}
                defaultFabricCat={baseFabricCat}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                cart={cart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Turnkey Sets + Custom Adaptation Banner */}
      <div className="mt-8 px-[10px] grid grid-cols-1 lg:grid-cols-2 gap-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              ГОТОВЫЕ КОМПЛЕКТЫ ПОД ЗАЛ
            </div>
            <h3 className="mt-1.5 text-[22px] font-medium text-[#3F2B46]">
              Нужен сразу согласованный сет столов, стульев и диванов?
            </h3>
            <p className="mt-2 text-[13px] text-[#69576F] leading-[1.45]">
              Собрали 4 готовые подборки под кофейню (24 места), бистро (48 мест), вечерний ресторан (72 места) и лобби отеля — с добавлением в корзину в один клик.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections' })}
              className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
            >
              Смотреть готовые подборки →
            </button>
          </div>
        </div>

        <div className="rounded-[24px] bg-[#3F2B46] p-7 text-white flex flex-col justify-between">
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]/80">
              АДАПТАЦИЯ И НЕСТАНДАРТ
            </div>
            <h3 className="mt-1.5 text-[22px] font-medium">
              Не нашли нужный габарит или радиус дивана?
            </h3>
            <p className="mt-2 text-[13px] text-[#D3CED6]/85 leading-[1.45]">
              Адаптируем серийные модели с шагом 100 мм или изготовим партию по рендерам вашего дизайнера в один общий договор.
            </p>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  channel: 'telegram',
                  contextNote: 'Вопрос из каталога: нестандартный размер / модель по проекту',
                })
              }
              className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-2"
            >
              <Solar.Chat className="w-3.5 h-3.5" />
              <span>Написать проектному менеджеру Максиму</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
