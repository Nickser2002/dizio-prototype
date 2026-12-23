import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 36;
const FRAME_URLS = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => './images/roza-velour-v3/roza_' + String(idx + 1).padStart(2, '0') + '.webp'
);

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

/*
 * 4 выноски с Apple-линиями (горизонтальное подчёркивание под заголовком + диагональ к детали).
 * Тексты выровнены строго по левой и правой границе сетки dizio-container (как блок с падающей мебелью выше),
 * а координаты точек рассчитываются относительно реального положения canvas-стула на экране.
 */
const CALLOUTS = [
  {
    id: 'easy-clean',
    side: 'left',
    title: 'Ткани Easy Clean',
    subtitle:
      'Вино и кофе убираются салфеткой: пропитка не впитывает пятна, капли остаются на поверхности.',
    lineV: 0.21,
    dotU: 0.30,
    dotV: 0.265,
    revealStart: 0.44,
    revealEnd: 0.68,
  },
  {
    id: 'velour',
    side: 'right',
    title: 'Велюр Velutto для HoReCa',
    subtitle:
      'Плотная обивка с кантом по периметру выдерживает ежедневную посадку в ресторане и сохраняет форму.',
    lineV: 0.42,
    dotU: 0.74,
    dotV: 0.50,
    revealStart: 0.50,
    revealEnd: 0.74,
  },
  {
    id: 'frame',
    side: 'left',
    title: 'Каркас из бука и фанеры',
    subtitle:
      'Твёрдое и прочное основание держит ежедневную нагрузку зала и не расшатывается со временем.',
    lineV: 0.66,
    dotU: 0.40,
    dotV: 0.585,
    revealStart: 0.56,
    revealEnd: 0.80,
  },
  {
    id: 'legs',
    side: 'right',
    title: 'Металлические опоры',
    subtitle:
      'Четыре раздельные опоры из металла рассчитаны на высокую нагрузку в ресторанах и кафе.',
    lineV: 0.79,
    dotU: 0.766,
    dotV: 0.76,
    revealStart: 0.62,
    revealEnd: 0.86,
  },
];

export default function ExplodedChairScrollSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const watermarkRef = useRef(null);
  const headerRef = useRef(null);
  const hintRef = useRef(null);
  const calloutGroupRefs = useRef([]);
  const calloutLineRefs = useRef([]);
  const calloutDotRefs = useRef([]);
  const lineLengthsRef = useRef(CALLOUTS.map(() => 500));
  const mobileCardsRef = useRef(null);

  const [geom, setGeom] = useState({
    stageW: 1420,
    stageH: 720,
    labelW: 334,
    lines: CALLOUTS.map((c) => {
      const y = c.lineV * 720;
      const dotX = 410 + c.dotU * 600;
      const dotY = c.dotV * 720;
      const pts =
        c.side === 'left'
          ? '0,' + y.toFixed(1) + ' 334,' + y.toFixed(1) + ' ' + dotX.toFixed(1) + ',' + dotY.toFixed(1)
          : '1420,' + y.toFixed(1) + ' 1086,' + y.toFixed(1) + ' ' + dotX.toFixed(1) + ',' + dotY.toFixed(1);
      return { y, dotX, dotY, points: pts };
    }),
  });

  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;
      const sr = stage.getBoundingClientRect();
      const cr = canvas.getBoundingClientRect();
      if (sr.width < 10 || sr.height < 10 || cr.width < 10 || cr.height < 10) return;

      const stageW = sr.width;
      const stageH = sr.height;
      const labelW = Math.min(340, Math.max(210, stageW * 0.235));
      const cLeft = cr.left - sr.left;
      const cTop = cr.top - sr.top;

      const lines = CALLOUTS.map((c) => {
        const y = c.lineV * stageH;
        const dotX = cLeft + c.dotU * cr.width;
        const dotY = cTop + c.dotV * cr.height;
        const startX = c.side === 'left' ? 0 : stageW;
        const elbowX = c.side === 'left' ? labelW : stageW - labelW;
        const points =
          startX.toFixed(1) +
          ',' +
          y.toFixed(1) +
          ' ' +
          elbowX.toFixed(1) +
          ',' +
          y.toFixed(1) +
          ' ' +
          dotX.toFixed(1) +
          ',' +
          dotY.toFixed(1);
        return { y, dotX, dotY, points };
      });

      setGeom({ stageW, stageH, labelW, lines });
    };

    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    lineLengthsRef.current = CALLOUTS.map((_, i) => {
      const el = calloutLineRefs.current[i];
      if (!el || typeof el.getTotalLength !== 'function') return 500;
      const len = el.getTotalLength();
      el.style.strokeDasharray = String(len);
      return len;
    });
  }, [geom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (canvas) {
      canvas.width = 1200;
      canvas.height = 1440;
    }

    const images = new Array(TOTAL_FRAMES);
    let lastDrawnIdx = -1;

    const drawFrame = (idx) => {
      if (!ctx || !canvas) return;
      let img = images[idx];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let d = 1; d < TOTAL_FRAMES; d++) {
          if (idx - d >= 0 && images[idx - d]?.complete && images[idx - d].naturalWidth > 0) {
            img = images[idx - d];
            break;
          }
          if (idx + d < TOTAL_FRAMES && images[idx + d]?.complete && images[idx + d].naturalWidth > 0) {
            img = images[idx + d];
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      lastDrawnIdx = idx;
    };

    FRAME_URLS.forEach((url, i) => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => {
        if (i === 0 && lastDrawnIdx === -1) {
          drawFrame(0);
        }
      };
      im.src = url;
      images[i] = im;
    });

    let rafId = null;
    let currentP = 0;
    let targetP = 0;

    const computeTargetProgress = () => {
      const el = sectionRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const scrollable = Math.max(1, rect.height - vh);
      return clamp01(-rect.top / (scrollable * 0.88));
    };

    const applyProgress = (p) => {
      const explodeT = smoothstep(0.04, 0.72, p);
      const frameIdx = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(explodeT * (TOTAL_FRAMES - 1))));
      if (frameIdx !== lastDrawnIdx) {
        drawFrame(frameIdx);
      }

      if (watermarkRef.current) {
        const wmT = smoothstep(0.06, 0.55, p);
        const wmScale = lerp(0.955, 1.0, wmT);
        watermarkRef.current.style.opacity = (wmT * 0.96).toFixed(3);
        watermarkRef.current.style.transform = 'translate3d(0, -50%, 0) scale(' + wmScale.toFixed(4) + ')';
      }

      if (headerRef.current) {
        const headFade = 1 - smoothstep(0.32, 0.62, p) * 0.12;
        headerRef.current.style.opacity = headFade.toFixed(3);
      }

      CALLOUTS.forEach((c, i) => {
        const t = smoothstep(c.revealStart, c.revealEnd, p);
        const grp = calloutGroupRefs.current[i];
        const line = calloutLineRefs.current[i];
        const dot = calloutDotRefs.current[i];
        if (grp) {
          grp.style.opacity = t.toFixed(3);
          const dy = lerp(10, 0, t);
          grp.style.transform = 'translate3d(0, ' + dy.toFixed(1) + 'px, 0)';
        }
        if (line) {
          const len = lineLengthsRef.current[i] || 500;
          line.style.strokeDasharray = String(len);
          line.style.strokeDashoffset = (len * (1 - t)).toFixed(1);
          line.style.opacity = t > 0.01 ? '1' : '0';
        }
        if (dot) {
          const dt = smoothstep(c.revealStart + 0.10, c.revealEnd, p);
          dot.style.opacity = dt.toFixed(3);
        }
      });

      if (mobileCardsRef.current) {
        const mt = smoothstep(0.45, 0.78, p);
        mobileCardsRef.current.style.opacity = mt.toFixed(3);
      }

      if (hintRef.current) {
        const hintOp = 1 - smoothstep(0.02, 0.14, p);
        hintRef.current.style.opacity = hintOp.toFixed(3);
      }
    };

    const tick = () => {
      targetP = computeTargetProgress();
      currentP += (targetP - currentP) * 0.16;
      if (Math.abs(targetP - currentP) < 0.0005) {
        currentP = targetP;
      }
      applyProgress(currentP);
      if (Math.abs(targetP - currentP) > 0.0005) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    currentP = computeTargetProgress();
    applyProgress(currentP);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="section-exploded-chair"
      ref={sectionRef}
      aria-label="Конструкция стула Роза — прочность и долговечность для HoReCa"
      className="relative w-full h-[290vh] bg-[#F5F4F8] mt-[6.5rem]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center pt-[4.75rem] pb-4">
        <div
          ref={headerRef}
          className="pointer-events-none relative z-20 text-center px-4 shrink-0"
        >
          <div className="text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-[#8E7F96]">
            Прочность и долговечность для HoReCa
          </div>
          <h2 className="mt-0.5 text-[1.5rem] sm:text-[1.875rem] font-medium leading-[1.2] text-[#3F2B46]">
            Сделано под нагрузку зала
          </h2>
        </div>

        {/* Оригинальный белый SVG-логотип DI·ZIO на фоне за стулом */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            transform: 'translate3d(0, -50%, 0) scale(0.955)',
            willChange: 'transform, opacity',
          }}
          className="pointer-events-none select-none absolute inset-x-0 top-[54%] z-0 dizio-container px-[0.625rem] flex justify-center"
        >
          <svg
            viewBox="0 0 311 78"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[88rem] h-auto"
          >
            <path
              d="M43.8779 0.00292969C65.5977 0.272858 83.1201 17.6292 83.1201 39C83.1201 60.5391 65.3209 78 43.3643 78H17.5439V60.4902H0V42.9795H26.3154C31.1598 42.9795 35.0867 46.8992 35.0869 51.7344V60.3096H43.3643C55.3612 60.3096 65.0869 50.7688 65.0869 39C65.0869 27.2312 55.3612 17.6904 43.3643 17.6904H17.5439V0H43.3643L43.8779 0.00292969Z"
              fill="#FFFFFF"
            />
            <path d="M109.352 78H91.3174V0H109.352V78Z" fill="#FFFFFF" />
            <path
              d="M180.666 0C185.646 2.13537e-07 189.683 3.96055 189.683 8.8457V18.4951L148.459 60.3096H189.815V78H132.436C127.456 77.9998 123.419 74.0393 123.419 69.1543V60.3096L166.4 17.6904H123.286V0H180.666Z"
              fill="#FFFFFF"
            />
            <path d="M223.291 78H205.258V0H223.291V78Z" fill="#FFFFFF" />
            <path
              d="M271.244 0C293.201 4.85382e-05 311 17.4609 311 39C311 60.5391 293.201 78 271.244 78C249.288 78 231.488 60.5391 231.488 39C231.488 17.4609 249.288 0 271.244 0ZM271.244 17.6904C259.247 17.6904 249.521 27.2312 249.521 39C249.521 50.7688 259.247 60.3096 271.244 60.3096C283.241 60.3095 292.967 50.7688 292.967 39C292.967 27.2312 283.241 17.6905 271.244 17.6904Z"
              fillRule="evenodd"
              clipRule="evenodd"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* Контейнер сцены строго по сетке dizio-container px-[0.625rem], как блок с падающей мебелью выше */}
        <div className="relative z-10 dizio-container px-[0.625rem] flex-1 w-full min-h-0 flex flex-col justify-center">
          <div
            ref={stageRef}
            className="relative w-full h-full max-h-[82vh] flex items-center justify-center"
          >
            {/* Крупный стул по центру сцены (~78-82vh) */}
            <canvas
              ref={canvasRef}
              aria-label="3D-модель стула Роза в сиреневом велюре с разложением на детали"
              className="relative z-10 h-full w-auto max-w-full aspect-[5/6] object-contain select-none pointer-events-none"
            />

            {/* Apple-линии выносок в пикселях сцены */}
            <svg
              viewBox={'0 0 ' + geom.stageW + ' ' + geom.stageH}
              width={geom.stageW}
              height={geom.stageH}
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-20 overflow-visible"
            >
              {CALLOUTS.map((c, i) => {
                const ln = geom.lines[i];
                return (
                  <g key={c.id}>
                    <polyline
                      ref={(el) => {
                        calloutLineRefs.current[i] = el;
                      }}
                      points={ln.points}
                      fill="none"
                      stroke="#3F2B46"
                      strokeOpacity="0.68"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ opacity: 0 }}
                    />
                    <circle
                      ref={(el) => {
                        calloutDotRefs.current[i] = el;
                      }}
                      cx={ln.dotX}
                      cy={ln.dotY}
                      r="4.2"
                      fill="#3F2B46"
                      stroke="#F5F4F8"
                      strokeWidth="2"
                      style={{ opacity: 0 }}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Текстовые выноски строго по левой и правой границе сетки */}
            {CALLOUTS.map((c, i) => {
              const ln = geom.lines[i];
              const sidePos =
                c.side === 'right'
                  ? { right: 0, width: geom.labelW + 'px' }
                  : { left: 0, width: geom.labelW + 'px' };
              return (
                <div
                  key={c.id}
                  ref={(el) => {
                    calloutGroupRefs.current[i] = el;
                  }}
                  style={{ opacity: 0, transform: 'translate3d(0, 10px, 0)', willChange: 'transform, opacity' }}
                  className="hidden md:block absolute inset-0 pointer-events-none z-30"
                >
                  <h3
                    style={{
                      ...sidePos,
                      bottom: (geom.stageH - ln.y + 8).toFixed(1) + 'px',
                    }}
                    className={
                      'absolute text-[1.0625rem] lg:text-[1.25rem] font-medium leading-[1.2] text-[#3F2B46] ' +
                      (c.side === 'right' ? 'text-right' : 'text-left')
                    }
                  >
                    {c.title}
                  </h3>
                  <p
                    style={{
                      ...sidePos,
                      top: (ln.y + 10).toFixed(1) + 'px',
                    }}
                    className={
                      'absolute text-[0.75rem] lg:text-[0.875rem] leading-[1.45] text-[#69576F] ' +
                      (c.side === 'right' ? 'text-right' : 'text-left')
                    }
                  >
                    {c.subtitle}
                  </p>
                </div>
              );
            })}
          </div>

          <div
            ref={mobileCardsRef}
            style={{ opacity: 0 }}
            className="md:hidden mt-2 grid grid-cols-2 gap-2.5"
          >
            {CALLOUTS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-white/85 backdrop-blur-sm px-3 py-2.5 border border-[#3F2B46]/10"
              >
                <div className="text-[0.8125rem] font-medium leading-[1.2] text-[#3F2B46]">
                  {c.title}
                </div>
                <p className="mt-1 text-[0.6875rem] leading-[1.35] text-[#69576F]">
                  {c.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 text-[0.75rem] tracking-[0.02em] text-[#8E7F96] z-20"
        >
          Скролльте вниз — разбор конструкции
        </div>
      </div>
    </section>
  );
}

