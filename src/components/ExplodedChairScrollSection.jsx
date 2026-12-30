import React, { useEffect, useRef, useState } from 'react';
import { fixWidows } from '../utils/typography';

const TOTAL_FRAMES = 36;
const FRAME_URLS = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => './images/roza-velour-v3/roza_' + String(idx + 1).padStart(2, '0') + '.webp'
);

const PART_LAYERS = [
  { id: 'legs', src: './images/roza-velour-v3/parts/part_legs.webp', zIndex: 1 },
  { id: 'frame', src: './images/roza-velour-v3/parts/part_down.webp', zIndex: 2 },
  { id: 'velour', src: './images/roza-velour-v3/parts/part_sit.webp', zIndex: 3 },
  { id: 'easy-clean', src: './images/roza-velour-v3/parts/part_back.webp', zIndex: 4 },
];

const CARDS = [
  {
    id: 'easy-clean',
    side: 'left',
    title: 'Ткани\nEasy Clean',
    subtitle:
      'Вино и кофе убираются салфеткой: пропитка не впитывает пятна, капли остаются на поверхности',
    pinU: 0.305,
    pinV: 0.305,
  },
  {
    id: 'frame',
    side: 'left',
    title: 'Каркас из бука\nи фанеры',
    subtitle:
      'Твёрдое и прочное основание держит ежедневную нагрузку зала и не расшатывается со временем',
    pinU: 0.375,
    pinV: 0.578,
  },
  {
    id: 'velour',
    side: 'right',
    title: 'Велюр Velutto\nдля HoReCa',
    subtitle:
      'Плотная обивка с кантом держит ежедневную посадку в зале и сохраняет форму',
    pinU: 0.725,
    pinV: 0.488,
  },
  {
    id: 'legs',
    side: 'right',
    title: 'Металлические\nопоры',
    subtitle:
      'Четыре раздельные опоры из металла рассчитаны на высокую нагрузку в ресторанах и кафе',
    pinU: 0.76,
    pinV: 0.745,
  },
];

const LEFT_CARDS = CARDS.filter((c) => c.side === 'left');
const RIGHT_CARDS = CARDS.filter((c) => c.side === 'right');

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function ExplodedChairScrollSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const layersWrapRef = useRef(null);
  const leftRailRef = useRef(null);
  const rightRailRef = useRef(null);
  const pinsWrapRef = useRef(null);
  const mobileCardsRef = useRef(null);
  const mobileScrollRef = useRef(null);
  const titleRef = useRef(null);
  const hitMapsRef = useRef({});

  const [activeId, setActiveId] = useState(null);
  const [mobileSlideIdx, setMobileSlideIdx] = useState(0);
  const [interactiveReady, setInteractiveReady] = useState(false);
  const [layersLoaded, setLayersLoaded] = useState(false);

  const interactiveReadyRef = useRef(false);
  const layersLoadedRef = useRef(false);
  const activeIdRef = useRef(null);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    let cancelled = false;
    let loadedParts = 0;

    PART_LAYERS.forEach((layer) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        try {
          const c = document.createElement('canvas');
          c.width = 200; c.height = 240;
          const cx = c.getContext('2d', { willReadFrequently: true });
          cx.drawImage(img, 0, 0, 200, 240);
          hitMapsRef.current[layer.id] = cx.getImageData(0, 0, 200, 240).data;
        } catch (e) {}
        loadedParts += 1;
        if (loadedParts === PART_LAYERS.length) {
          layersLoadedRef.current = true;
          setLayersLoaded(true);
        }
      };
      img.src = layer.src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const images = new Array(TOTAL_FRAMES);
    let lastDrawn = -1;
    let rafId = 0;
    let destroyed = false;

    const drawFrame = (idx) => {
      const img = images[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return false;
      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      lastDrawn = idx;
      return true;
    };

    const drawNearest = (targetIdx) => {
      if (drawFrame(targetIdx)) return;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (targetIdx - d >= 0 && drawFrame(targetIdx - d)) return;
        if (targetIdx + d < TOTAL_FRAMES && drawFrame(targetIdx + d)) return;
      }
    };

    const update = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = clamp01(-rect.top / scrollable);

      // 0.00 -> 0.56: chair explodes smoothly across 36 frames
      const explodeT = smoothstep(0.0, 0.56, p);
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.round(explodeT * (TOTAL_FRAMES - 1))
      );
      if (frameIdx !== lastDrawn) {
        drawNearest(frameIdx);
      }

      // Handoff from 36-frame canvas to 4 individual part layers at full explosion
      const useLayers = p >= 0.56 && layersLoadedRef.current;
      const dimT = smoothstep(0.58, 0.8, p);
      const baseOpacity = lerp(1, 0.4, dimT);

      if (canvasRef.current) {
        canvasRef.current.style.opacity = useLayers ? '0' : '1';
      }
      if (layersWrapRef.current) {
        layersWrapRef.current.style.opacity = useLayers ? '1' : '0';
        layersWrapRef.current.style.setProperty('--chair-base-opacity', baseOpacity.toFixed(3));
      }

      // Bookmark cards slide in from left and right viewport edges
      const cardsT = smoothstep(0.6, 0.84, p);
      const isReady = cardsT > 0.65 && useLayers;
      if (isReady !== interactiveReadyRef.current) {
        interactiveReadyRef.current = isReady;
        setInteractiveReady(isReady);
        if (!isReady && activeIdRef.current !== null) {
          setActiveId(null);
        }
      }

      if (leftRailRef.current) {
        const tx = lerp(-105, 0, cardsT);
        leftRailRef.current.style.transform = 'translate3d(' + tx.toFixed(2) + '%, 0, 0)';
        leftRailRef.current.style.opacity = cardsT.toFixed(3);
      }
      if (rightRailRef.current) {
        const tx = lerp(105, 0, cardsT);
        rightRailRef.current.style.transform = 'translate3d(' + tx.toFixed(2) + '%, 0, 0)';
        rightRailRef.current.style.opacity = cardsT.toFixed(3);
      }

      // Pins fade & scale in on the 4 parts
      const pinsT = smoothstep(0.64, 0.86, p);
      if (pinsWrapRef.current) {
        pinsWrapRef.current.style.opacity = pinsT.toFixed(3);
        pinsWrapRef.current.style.transform =
          'scale(' + lerp(0.88, 1, pinsT).toFixed(3) + ')';
      }

      // Mobile cards
      if (mobileCardsRef.current) {
        mobileCardsRef.current.style.opacity = cardsT.toFixed(3);
        mobileCardsRef.current.style.transform =
          'translate3d(0, ' + lerp(16, 0, cardsT).toFixed(1) + 'px, 0)';
      }

      // Scroll hint (только на десктопе >= 768px, на мобилке заголовок всегда выше кресла)
      if (titleRef.current && canvasRef.current) {
        if (window.innerWidth < 768) {
          titleRef.current.style.transform = 'translate3d(0, 0px, 0)';
        } else {
          const ch = canvasRef.current.getBoundingClientRect().height || 600;
          const off = lerp(ch * 0.15, 0, explodeT);
          titleRef.current.style.transform = 'translate3d(0, ' + off.toFixed(1) + 'px, 0)';
        }
      }
    };

    const schedule = () => {
      if (!rafId && !destroyed) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    FRAME_URLS.forEach((src, i) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (destroyed) return;
        if (i === 0 && lastDrawn === -1) {
          drawFrame(0);
        }
        schedule();
      };
      img.src = src;
      images[i] = img;
    });

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      destroyed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [layersLoaded]);

  const handleEnter = (id) => {
    if (!interactiveReady) return;
    setActiveId(id);
  };

  const handleLeave = () => {
    setActiveId(null);
  };

  const handleToggle = (id) => {
    if (!interactiveReady) return;
    setActiveId((prev) => (prev === id ? null : id));
  };

  const HIT_ORDER = ['easy-clean', 'velour', 'frame', 'legs'];
  const hitTest = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * 200);
    const y = Math.floor(((e.clientY - r.top) / r.height) * 240);
    if (x < 0 || y < 0 || x >= 200 || y >= 240) return null;
    for (const id of HIT_ORDER) {
      const d = hitMapsRef.current[id];
      if (d && d[(y * 200 + x) * 4 + 3] > 40) return id;
    }
    return null;
  };
  const handlePartMove = (e) => {
    if (!interactiveReady) return;
    const id = hitTest(e);
    e.currentTarget.style.cursor = id ? 'pointer' : 'default';
    if (id !== activeIdRef.current) setActiveId(id);
  };
  const handlePartClick = (e) => {
    if (!interactiveReady) return;
    const id = hitTest(e);
    if (id) setActiveId(id);
  };

  const getLayerStyle = (layerId) => {
    const isActive = activeId === layerId;
    const hasActive = activeId !== null;

    let opacity = 'var(--chair-base-opacity, 0.4)';
    if (isActive) {
      opacity = 1;
    } else if (hasActive) {
      opacity = 0.34;
    }

    return {
      opacity,
      transition: 'opacity 260ms ease',
    };
  };

  const renderBookmarkCard = (card, side) => {
    const isActive = activeId === card.id;
    const isLeft = side === 'left';

    return (
      <button
        key={card.id}
        type="button"
        data-part-card={card.id}
        aria-pressed={isActive}
        onMouseEnter={() => handleEnter(card.id)}
        onMouseLeave={handleLeave}
        onFocus={() => handleEnter(card.id)}
        onBlur={handleLeave}
        onClick={() => handleToggle(card.id)}
        className={[
          'group text-left flex flex-col justify-center w-full',
          'min-h-[190px] lg:h-[224px] xl:h-[229px]',
          isLeft
            ? 'rounded-r-[24px] pl-[clamp(28px,9.6vw,144px)] pr-[clamp(24px,4.2vw,60px)]'
            : 'rounded-l-[24px] pl-[clamp(24px,3.6vw,52px)] pr-[clamp(28px,8.5vw,124px)]',
          'py-6 transition-[background-color,border-color,color,box-shadow] duration-300 ease-out outline-none focus-visible:shadow-[var(--shadow-overlay)]',
          isActive
            ? 'bg-[#120A16] shadow-[0_16px_40px_-24px_rgba(18,10,22,0.18)]'
            : 'bg-[var(--accent)] hover:bg-[var(--card)] hover:shadow-[var(--shadow-selected)]',
        ].join(' ')}
      >
        <h3
          className={[
            'text-[26px] font-medium leading-[1.18] tracking-[-0.015em] whitespace-pre-line transition-colors duration-300',
            isActive ? 'text-white' : 'text-[#3F2B46]',
          ].join(' ')}
        >
          {card.title}
        </h3>
        <p
          className={[
            'mt-3.5 text-[14px] leading-[1.48] max-w-[238px] transition-colors duration-300',
            isActive ? 'text-[#A397AA]' : 'text-[#69576F]',
          ].join(' ')}
        >
          {card.subtitle}
        </p>
      </button>
    );
  };

  return (
    <section
      id="section-exploded-chair"
      ref={sectionRef}
      className="relative w-full h-[240vh] md:h-[270vh] mt-[var(--mob-section-gap)] md:mt-0 bg-[#FAF9FC]"
    >
      <div className="sticky top-0 h-screen w-full overflow-x-clip bg-[#FAF9FC] flex flex-col justify-between pt-[4.5rem] md:pt-[clamp(84px,calc(17vh-7px),146px)] pb-4 lg:pb-4">
        {/* Заголовок секции */}
        <div ref={titleRef} className="relative z-20 px-4 text-center shrink-0 will-change-transform">
          <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.15] font-medium tracking-[-0.02em] text-[#3F2B46]">
            {fixWidows('Сделано под нагрузку зала')}
          </h2>
        </div>

        {/* Основная сцена: стул по центру + 2 закладки слева + 2 закладки справа */}
        <div className="relative flex-1 min-h-0 w-full flex flex-col md:flex-row items-center justify-center">
          {/* Левые карточки-закладки (вылезают из-за левого края viewport) */}
          <div
            ref={leftRailRef}
            style={{
              transform: 'translate3d(-105%, 0, 0)',
              opacity: 0,
              pointerEvents: interactiveReady ? 'auto' : 'none',
            }}
            className="hidden md:flex flex-col gap-5 absolute left-0 top-1/2 -translate-y-1/2 z-20 w-[clamp(275px,29.17vw,440px)] will-change-transform"
          >
            {LEFT_CARDS.map((card) => renderBookmarkCard(card, 'left'))}
          </div>

          {/* Правые карточки-закладки (вылезают из-за правого края viewport) */}
          <div
            ref={rightRailRef}
            style={{
              transform: 'translate3d(105%, 0, 0)',
              opacity: 0,
              pointerEvents: interactiveReady ? 'auto' : 'none',
            }}
            className="hidden md:flex flex-col gap-5 absolute right-0 top-1/2 -translate-y-1/2 z-20 w-[clamp(275px,29.17vw,440px)] will-change-transform"
          >
            {RIGHT_CARDS.map((card) => renderBookmarkCard(card, 'right'))}
          </div>

          {/* Контейнер стула (точное соотношение 1200x1440 = 5:6) */}
          <div onMouseMove={handlePartMove} onMouseLeave={handleLeave} onClick={handlePartClick} className="relative z-10 h-[456px] max-h-[456px] md:h-[min(74vh,calc(100vh-200px))] lg:h-[min(77vh,calc(100vh-210px))] md:max-h-[760px] aspect-[5/6] shrink-0 select-none">
            {/* Скролл-последовательность 36 кадров */}
            <canvas
              ref={canvasRef}
              width={1200}
              height={1440}
              aria-label="Разложение конструкции стула Роза в сиреневом велюре"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />

            {/* 4 отдельных слоя деталей для финального разложенного кадра */}
            <div
              ref={layersWrapRef}
              style={{ opacity: 0, '--chair-base-opacity': '1' }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {PART_LAYERS.map((layer) => (
                <img
                  key={layer.id}
                  src={layer.src}
                  alt=""
                  draggable={false}
                  style={{
                    zIndex: layer.zIndex,
                    ...getLayerStyle(layer.id),
                  }}
                  className="absolute inset-0 w-full h-full object-contain will-change-[opacity]"
                />
              ))}
            </div>

            {/* 4 интерактивные точки-пины на деталях стула */}
            <div
              ref={pinsWrapRef}
              style={{
                opacity: 0,
                pointerEvents: interactiveReady ? 'auto' : 'none',
              }}
              className="absolute inset-0 z-30 will-change-transform"
            >
              {CARDS.map((card) => {
                const isActive = activeId === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    data-part-pin={card.id}
                    aria-label={card.title.replace('\n', ' ')}
                    aria-pressed={isActive}
                    onMouseEnter={() => handleEnter(card.id)}
                    onMouseLeave={handleLeave}
                    onFocus={() => handleEnter(card.id)}
                    onBlur={handleLeave}
                    onClick={() => handleToggle(card.id)}
                    style={{
                      left: (card.pinU * 100).toFixed(2) + '%',
                      top: (card.pinV * 100).toFixed(2) + '%',
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full outline-none group"
                  >
                    <span
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.38)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                      }}
                      className={[
                        'w-[1.625rem] h-[1.625rem] rounded-full flex items-center justify-center transition-transform duration-150',
                        isActive ? 'scale-110' : 'group-hover:scale-105',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'w-[0.5rem] h-[0.5rem] rounded-full transition-colors duration-150',
                          isActive ? 'bg-[#6B3CF5]' : 'bg-[#3F2B46]',
                        ].join(' ')}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Мобильная лента карточек (<768px): 1 карточка почти на ширину экрана + видна следующая + свайп + точки */}
          <div
            ref={mobileCardsRef}
            style={{
              opacity: 0,
              pointerEvents: interactiveReady ? 'auto' : 'none',
            }}
            className="md:hidden w-full mt-2 z-20"
          >
            <div
              ref={mobileScrollRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                const firstCard = el.firstElementChild;
                const step = firstCard ? firstCard.getBoundingClientRect().width + 12 : el.clientWidth * 0.84;
                const idx = Math.max(0, Math.min(CARDS.length - 1, Math.round(el.scrollLeft / step)));
                if (idx !== mobileSlideIdx) {
                  setMobileSlideIdx(idx);
                  if (interactiveReady) setActiveId(CARDS[idx].id);
                }
              }}
              className="mob-hscroll flex items-stretch gap-3 px-4 snap-x snap-mandatory scroll-pl-4"
            >
              {CARDS.map((card, idx) => {
                const isActive = activeId === card.id || (activeId === null && mobileSlideIdx === idx);
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setMobileSlideIdx(idx);
                      setActiveId(card.id);
                      const el = mobileScrollRef.current;
                      const child = el?.children?.[idx];
                      if (el && child) {
                        el.scrollTo({ left: child.offsetLeft - 16, behavior: 'smooth' });
                      }
                    }}
                    className={[
                      'w-[calc(100vw-56px)] max-w-[334px] shrink-0 snap-start text-left rounded-[1.25rem] px-4 py-4 transition-colors duration-250',
                      isActive
                        ? 'bg-[#120A16] shadow-[0_12px_28px_rgba(18,10,22,0.16)]'
                        : 'bg-white shadow-[0_6px_20px_rgba(63,43,70,0.06)]',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'text-[18px] font-medium leading-[1.25]',
                        isActive ? 'text-white' : 'text-[#3F2B46]',
                      ].join(' ')}
                    >
                      {fixWidows(card.title.replace(/\n/g, ' '))}
                    </div>
                    <p
                      className={[
                        'mt-2 text-[14px] leading-[1.38]',
                        isActive ? 'text-[#A397AA]' : 'text-[#69576F]',
                      ].join(' ')}
                    >
                      {fixWidows(card.subtitle)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Точки слайдера под карточками */}
            <div className="mt-3 flex items-center justify-center gap-2">
              {CARDS.map((card, idx) => {
                const isCurrent = mobileSlideIdx === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    aria-label={`Показать: ${card.title.replace(/\n/g, ' ')}`}
                    aria-pressed={isCurrent}
                    onClick={() => {
                      setMobileSlideIdx(idx);
                      setActiveId(card.id);
                      const el = mobileScrollRef.current;
                      const child = el?.children?.[idx];
                      if (el && child) {
                        el.scrollTo({ left: child.offsetLeft - 16, behavior: 'smooth' });
                      }
                    }}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      isCurrent ? 'w-5 bg-[#6B3CF5]' : 'w-2 bg-[#D3CED6]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

