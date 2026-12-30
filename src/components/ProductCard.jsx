import React, { useState, useMemo, useEffect, useRef } from 'react';
import QtyInput from './QtyInput';
import { glbHref } from '../data/glbModels';
import { formatRub } from '../data/dizioData';
import { getRecolorEntry } from '../data/recolorMap';

/**
 * Утверждённая карточка каталога Dizio (341 × 459, по макету Figma 1566:24 / 1589:3673)
 * Точное попиксельное соответствие:
 * - Корпус 341 × 459, #FFFFFF, R24, без внешней рамки
 * - Сцена фото: отступ 6px сверху/слева/справа (329 × 258, R18, фон #F5F3F8)
 * - 5 ракурсов при наведении курсора без клика + точное кадрирование [x, y, w, h] каждого ракурса из Figma
 * - Справа сверху: пилюля «3D» (29px, иконка Solar Linear, Box Minimalistic 16×16) + круглая кнопка Избранное (29×29)
 * - Снизу по центру: стеклянный пагинатор 80×16 (R8, rgba(255,255,255,0.38) + blur 16px) с 5 точками #6B3CF5 (8 / 6 / 4 px)
 * - Без плашки «В наличии» и без веса в кг
 * - Заголовок 16px Medium + цена «от X ₽» 16px Medium
 * - Габариты 12px Regular #9C90A2
 * - 4 кружка цветов 20×20 (шаг 6px, активный с внутренней обводкой 2px #6B3CF5) + подпись материала справа 12px #69576F
 * - Разделитель 1px #F0EDF1 + кнопка «+ В корзину» 44px #F6F4F9 (12px Medium #3F2B46)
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
  bordered = false,
}) {
  // Перекраска первого ракурса: только миниатюра каталога.
  // sourceIdx — цвет исходного фото. Если ни один цвет не совпадает с фото, -1: ни один кружок не подсвечен.
  const recolor = getRecolorEntry(item.id);
  const recolorFrames = recolor ? recolor.frames || {} : {};
  const sourceSwatch = recolor
    ? recolor.sourceIdx !== null && recolor.sourceIdx !== undefined
      ? recolor.sourceIdx
      : -1
    : item.defaultSwatchIdx ?? 0;
  const initialSwatch = recolor ? sourceSwatch : item.defaultSwatchIdx ?? 0;
  const [angleIdx, setAngleIdx] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(initialSwatch);
  const [readyFrames, setReadyFrames] = useState({});
  const [hoveredOnce, setHoveredOnce] = useState(false);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });
  const didSwipeRef = useRef(false);

  useEffect(() => {
    setSwatchIdx(initialSwatch);
    setAngleIdx(0);
  }, [item.id, initialSwatch]);

  // Предзагрузка и декодирование перекрашенных кадров, чтобы клик по кружку не мигал
  const recolorKey = Object.values(recolorFrames).join('|');
  useEffect(() => {
    if (!recolorKey) return undefined;
    let alive = true;
    recolorKey.split('|').forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      const done = () => {
        if (alive) setReadyFrames((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
      };
      if (img.decode) img.decode().then(done).catch(() => { if (img.complete && img.naturalWidth) done(); });
      else img.onload = done;
    });
    return () => {
      alive = false;
    };
  }, [recolorKey]);

  // Кадр перекраски показываем только на первом ракурсе и только если он уже загружен.
  const wantedRecolor = angleIdx === 0 && swatchIdx !== sourceSwatch ? recolorFrames[swatchIdx] : null;
  const shownRecolor = wantedRecolor && readyFrames[wantedRecolor] ? wantedRecolor : null;
  // На других ракурсах цвет исходный, поэтому подсвечен кружок исходного цвета.
  const highlightedSwatch = angleIdx === 0 ? swatchIdx : sourceSwatch;

  const swatches = item.swatches || [];
  const activeSwatch = swatches[swatchIdx] || swatches[0] || {
    name: item.fabricLabel || 'Базовый тон',
    hex: '#D8CCB8',
    cat: 1,
  };

  const angles = item.angles && item.angles.length > 0 ? item.angles : [item.image];
  const crops = item.angleCrops || [];
  const isFav =
    favorites.includes(item.id) ||
    Boolean(item.alias && favorites.includes(item.alias));

  const displayPrice =
    item.exactCardPrice && item.defaultCat
      ? item.prices[item.defaultCat] || item.prices[1]
      : item.prices[1];

  const inCartQty = useMemo(
    () =>
      cart
        .filter((c) => c.productId === item.id)
        .reduce((sum, c) => sum + (Number(c.qty) || 0), 0),
    [cart, item.id]
  );

  // Листание ракурсов сбрасывает выбранный цвет: при возврате на первый ракурс — исходное фото.
  const changeAngle = (idx) => {
    if (idx === angleIdx) return;
    setAngleIdx(idx);
    if (recolor) setSwatchIdx(sourceSwatch);
  };

  const handleMouseMove = (e) => {
    if (!hoveredOnce) setHoveredOnce(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.9999, (e.clientX - rect.left) / rect.width));
    const idx = Math.min(angles.length - 1, Math.floor(relX * angles.length));
    changeAngle(idx);
  };

  const handlePhotoTouchStart = (e) => {
    if (angles.length <= 1) return;
    const t = e.touches?.[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY, active: true };
    didSwipeRef.current = false;
    if (!hoveredOnce) setHoveredOnce(true);
  };

  const handlePhotoTouchMove = (e) => {
    if (!touchStartRef.current.active) return;
    const t = e.touches?.[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
    }
  };

  const handlePhotoTouchEnd = (e) => {
    if (!touchStartRef.current.active) return;
    touchStartRef.current.active = false;
    const t = e.changedTouches?.[0];
    if (!t) return;
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    if (Math.abs(dx) >= 24 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      const nextIdx =
        dx < 0 ? (angleIdx + 1) % angles.length : (angleIdx - 1 + angles.length) % angles.length;
      changeAngle(nextIdx);
      window.setTimeout(() => {
        didSwipeRef.current = false;
      }, 350);
    }
  };

  const handleAddOne = (e) => {
    e.stopPropagation();
    const cat = item.defaultCat || 1;
    onAddToCart({
      productId: item.id,
      fabricCat: cat,
      swatchName: item.fabricLabel
        ? `${item.fabricLabel}, ${activeSwatch.name}`
        : activeSwatch.name,
      swatchHex: activeSwatch.hex,
      qty: 1,
    });
  };

  const handleDelta = (e, delta) => {
    e.stopPropagation();
    const cat = item.defaultCat || 1;
    if (onChangeProductQty) {
      onChangeProductQty(item.id, delta, {
        fabricCat: cat,
        swatchName: item.fabricLabel
          ? `${item.fabricLabel}, ${activeSwatch.name}`
          : activeSwatch.name,
        swatchHex: activeSwatch.hex,
      });
    } else if (delta > 0) {
      handleAddOne(e);
    }
  };

  // Проверим светлый ли свотч, чтобы белый круг не сливался с белым фоном карточки без выбора
  const isVeryLightHex = (hex = '') => {
    const h = hex.replace('#', '');
    if (h.length !== 6) return false;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return (r + g + b) / 3 > 232;
  };

  return (
    <div
      onClick={() => {
        if (didSwipeRef.current) {
          didSwipeRef.current = false;
          return;
        }
        onNavigate({ page: 'product', productId: item.id });
      }}
      className={`group/card rounded-[1.5rem] bg-white flex flex-col justify-between cursor-pointer transition-shadow duration-200 hover:shadow-[0_14px_34px_rgba(63,43,70,0.06)] ${
        bordered ? 'border border-[#EFEBF3]' : ''
      }`}
    >
      {/* Верхний блок сцены: отступы 6px (0.375rem) сверху и по бокам, внутри 329 × 258 */}
      <div className="pt-[0.375rem] px-[0.375rem]">
        <div
          onMouseEnter={() => setHoveredOnce(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => changeAngle(0)}
          onTouchStart={handlePhotoTouchStart}
          onTouchMove={handlePhotoTouchMove}
          onTouchEnd={handlePhotoTouchEnd}
          style={{ touchAction: 'pan-y' }}
          className="relative w-full aspect-[329/258] rounded-[1.125rem] bg-[#F5F3F8] overflow-hidden select-none"
        >
          {/* 5 ракурсов с точным попиксельным кадрированием из Figma [x, y, w, h] внутри 329×258 */}
          {angles.map((src, i) => {
            if (i > 0 && !hoveredOnce && angleIdx !== i) return null;
            const c = crops[i];
            const cropStyle = c
              ? {
                  left: `${(c[0] / 329) * 100}%`,
                  top: `${(c[1] / 258) * 100}%`,
                  width: `${(c[2] / 329) * 100}%`,
                  height: `${(c[3] / 258) * 100}%`,
                }
              : {
                  left: '0%',
                  top: '-13.95%',
                  width: '100%',
                  height: '127.5%',
                };

            return (
              <img
                key={src + i}
                src={src}
                alt={i === 0 ? item.name : ''}
                loading={i === 0 ? 'lazy' : 'eager'}
                decoding="async"
                draggable={false}
                style={cropStyle}
                className={`pointer-events-none absolute max-w-none object-cover transition-opacity duration-150 ${
                  angleIdx === i ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              />
            );
          })}

          {/* Перекрашенный первый ракурс: лежит поверх исходного первого кадра, без смены src */}
          {Object.values(recolorFrames).map((src) => {
            const c = crops[0];
            const cropStyle = c
              ? {
                  left: `${(c[0] / 329) * 100}%`,
                  top: `${(c[1] / 258) * 100}%`,
                  width: `${(c[2] / 329) * 100}%`,
                  height: `${(c[3] / 258) * 100}%`,
                }
              : {
                  left: '0%',
                  top: '-13.95%',
                  width: '100%',
                  height: '127.5%',
                };
            const visible = shownRecolor === src;
            return (
              <img
                key={`recolor-${src}`}
                src={src}
                alt=""
                aria-hidden="true"
                decoding="async"
                draggable={false}
                data-recolor={visible ? 'shown' : 'hidden'}
                style={cropStyle}
                onError={() =>
                  setReadyFrames((prev) => {
                    const next = { ...prev };
                    delete next[src];
                    return next;
                  })
                }
                className={`pointer-events-none absolute max-w-none object-cover ${
                  visible ? 'opacity-100 z-[2]' : 'opacity-0 z-[2]'
                }`}
              />
            );
          })}

          {/* Верхние кнопки справа (x: 222 / 290, top: 10px, right: 10px, gap: 5px): 3D + Избранное */}
          <div className="absolute right-[0.625rem] top-[0.625rem] z-10 flex items-center gap-[0.3125rem]">
            {glbHref(item.id) && (
              <span
                aria-label="Есть 3D-модель"
                className="h-[1.8125rem] px-[0.75rem] rounded-full bg-white text-[#3F2B46] pointer-events-none select-none inline-flex items-center justify-center gap-[0.375rem]"
              >
                {/* Solar, Linear, Box Minimalistic (16×16 из Figma 1581:92) */}
                <svg
                  style={{ width: '1rem', height: '1rem' }}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10.3851 2.25464L11.7185 2.95435C13.1529 3.70711 13.8701 4.08349 14.2684 4.75983C14.6667 5.43617 14.6667 6.27778 14.6667 7.96101V8.03899C14.6667 9.72222 14.6667 10.5638 14.2684 11.2402C13.8701 11.9165 13.1529 12.2929 11.7185 13.0457L10.3851 13.7454C9.21472 14.3596 8.62951 14.6667 8 14.6667C7.37049 14.6667 6.78528 14.3596 5.61486 13.7454L4.28153 13.0457C2.84708 12.2929 2.12986 11.9165 1.7316 11.2402C1.33333 10.5638 1.33333 9.72222 1.33333 8.03899V7.96101C1.33333 6.27778 1.33333 5.43617 1.7316 4.75983C2.12986 4.08349 2.84708 3.70711 4.28153 2.95435L5.61486 2.25464C6.78528 1.64044 7.37049 1.33333 8 1.33333C8.62951 1.33333 9.21472 1.64044 10.3851 2.25464Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M14 5L8 8M8 8L2 5M8 8V14.3333"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[12px] font-medium leading-none">3D</span>
              </span>
            )}

            {onToggleFavorite && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(item.id);
                }}
                aria-label="В избранное"
                className="dz-touch group/fav w-[1.8125rem] h-[1.8125rem] rounded-full bg-white flex items-center justify-center text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition"
              >
                <svg
                  style={{ width: '0.875rem', height: '0.875rem' }}
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7.00001 11.9583C7.00001 11.9583 2.04167 8.86667 2.04167 5.36667C2.04167 3.675 3.32501 2.33333 4.95834 2.33333C5.95001 2.33333 6.82501 2.85833 7.00001 3.55833C7.17501 2.85833 8.05001 2.33333 9.04167 2.33333C10.675 2.33333 11.9583 3.675 11.9583 5.36667C11.9583 8.86667 7.00001 11.9583 7.00001 11.9583Z"
                    className={
                      isFav
                        ? 'fill-[#6B3CF5] stroke-[#6B3CF5] group-hover/fav:fill-white group-hover/fav:stroke-white transition-colors'
                        : 'fill-none stroke-current transition-colors'
                    }
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Пагинатор, белое стекло 80×16 (R8, #FFFFFF 38%, backdrop-blur 16px, 5 точек #6B3CF5) */}
          {angles.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.38)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }}
              className="absolute left-1/2 -translate-x-1/2 bottom-[0.625rem] z-10 w-[5rem] h-[1rem] rounded-[0.5rem] flex items-center justify-center gap-[0.3125rem]"
            >
              {angles.slice(0, 5).map((_, i) => {
                const dist = Math.abs(i - angleIdx);
                const sizeRem =
                  dist === 0 ? '0.5rem' : dist === 1 ? '0.375rem' : '0.25rem';
                const blurPx = dist === 0 ? 0 : dist === 1 ? 0.7 : 1.4;
                return (
                  <button
                    key={i}
                    type="button"
                    onMouseEnter={() => changeAngle(i)}
                    onClick={(e) => {
                      e.stopPropagation();
                      changeAngle(i);
                    }}
                    aria-label={`Ракурс ${i + 1}`}
                    style={{
                      width: sizeRem,
                      height: sizeRem,
                      filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                    }}
                    className="rounded-full bg-[#6B3CF5] shrink-0 transition-all duration-150"
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Нижняя информационная часть: отступы 16px (1rem) слева, справа и снизу */}
      <div className="px-[1rem] pt-[1rem] pb-[1rem] flex flex-col">
        {/* Строка 1 (y: 280): Название и цена «от X ₽» (16px Inter Medium #3F2B46) */}
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[16px] font-medium leading-[1.2] text-[#3F2B46] group-hover/card:text-[#6B3CF5] transition-colors truncate">
            {item.name}
          </span>
          <span className="text-[16px] font-medium leading-[1.45] text-[#3F2B46] tabular-nums shrink-0">
            {item.exactCardPrice
              ? formatRub(displayPrice)
              : `от ${formatRub(displayPrice)}`}
          </span>
        </div>

        {/* Строка 2 (y: 309): Только габариты в мм (12px Inter Regular #9C90A2) */}
        <div className="mt-[0.5625rem] text-[12px] font-normal leading-[1.25] text-[#9C90A2] tabular-nums truncate">
          {item.dims}
        </div>

        {/* Строка 3 (y: 343): 4 кружка цветов 20×20 (gap 6px) + подпись ткани/материала 12px #69576F */}
        <div
          className="mt-[1.1875rem] flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-[0.375rem]">
            {swatches.slice(0, 4).map((sw, i) => {
              const isSelected = highlightedSwatch === i;
              const lightBorder = !isSelected && isVeryLightHex(sw.hex);
              return (
                <button
                  key={`${sw.hex}-${i}`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSwatchIdx(i);
                    // Кружок всегда показывает первый ракурс
                    if (recolor) setAngleIdx(0);
                  }}
                  title={sw.name}
                  aria-label={`Оттенок ${sw.name}`}
                  style={{
                    backgroundColor: sw.hex,
                    boxShadow: isSelected
                      ? 'inset 0 0 0 2px #6B3CF5'
                      : lightBorder
                      ? 'inset 0 0 0 1px rgba(63, 43, 70, 0.14)'
                      : 'none',
                  }}
                  className="w-[1.25rem] h-[1.25rem] rounded-full shrink-0 transition-transform hover:scale-105"
                />
              );
            })}
          </div>

          <span className="text-[12px] font-normal leading-[1.45] text-[#69576F] truncate text-right">
            {item.fabricLabel || activeSwatch.name}
          </span>
        </div>

        {/* Разделитель 1px #F0EDF1 (y: 382) + Кнопка «+ В корзину» 44px #F6F4F9 (y: 399) */}
        <div
          className="mt-[1.1875rem]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="h-[1px] w-full bg-[#F0EDF1] mb-[1rem]" />
          {inCartQty > 0 ? (
            <div className="h-[2.75rem] w-full rounded-full bg-[#EFEAF8] p-[0.25rem] flex items-center justify-between">
              <button
                type="button"
                onClick={(e) => handleDelta(e, -1)}
                aria-label="Убавить 1 шт."
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-[14px] leading-none"
              >
                −
              </button>
              <span className="px-2 text-[14px] font-medium text-[#3F2B46] tabular-nums inline-flex items-baseline">
                <button type="button" onClick={(e) => { e.stopPropagation(); onNavigate({ page: 'cart' }); }} className="hover:text-[#6B3CF5] transition">В корзине:</button>&nbsp;
                <QtyInput value={inCartQty} onCommit={(n) => handleDelta({ stopPropagation() {} }, n - inCartQty)} />
              </span>
              <button
                type="button"
                onClick={(e) => handleDelta(e, 1)}
                aria-label="Добавить 1 шт."
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#6B3CF5] text-white hover:bg-[#5b2ee6] transition flex items-center justify-center text-[14px] leading-none"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAddOne}
              className="h-[2.75rem] w-full rounded-full bg-[#F6F4F9] text-[14px] font-medium leading-[1.45] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
            >
              + В корзину
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
