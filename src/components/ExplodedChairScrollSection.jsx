import React, { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 36;
const FRAME_URLS = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => './images/roza-velour-v2/roza_' + String(idx + 1).padStart(2, '0') + '.webp'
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
 * Заголовок фиксируется строго НАД линией (bottom), подзаголовок — строго ПОД линией (top),
 * поэтому линия никогда не пересекает текст ни на одном разрешении.
 */
const CALLOUTS = [
  {
    id: 'easy-clean',
    side: 'left',
    title: 'Ткани Easy Clean',
    subtitle:
      'Вино и кофе убираются салфеткой: пропитка не впитывает пятна, капли остаются на поверхности.',
    lineY: 162,
    points: '36,162 345,162 478,196',
    dot: { cx: 478, cy: 196 },
    revealStart: 0.44,
    revealEnd: 0.68,
  },
  {
    id: 'velour',
    side: 'right',
    title: 'Велюр Velutto для HoReCa',
    subtitle:
      'Плотная обивка с кантом по периметру выдерживает ежедневную посадку в ресторане и сохраняет форму.',
    lineY: 312,
    points: '1164,312 855,312 732,378',
    dot: { cx: 732, cy: 378 },
    revealStart: 0.50,
    revealEnd: 0.74,
  },
  {
    id: 'frame',
    side: 'left',
    title: 'Каркас из бука и фанеры',
    subtitle:
      'Твёрдое и прочное основание держит ежедневную нагрузку зала и не расшатывается со временем.',
    lineY: 504,
    points: '36,504 358,504 518,426',
    dot: { cx: 518, cy: 426 },
    revealStart: 0.56,
    revealEnd: 0.80,
  },
  {
    id: 'legs',
    side: 'right',
    title: 'Металлические опоры',
    subtitle:
      'Четыре раздельные опоры из металла рассчитаны на высокую нагрузку в ресторанах и кафе.',
    lineY: 572,
    points: '1164,572 855,572 730,534',
    dot: { cx: 730, cy: 534 },
    revealStart: 0.62,
    revealEnd: 0.86,
  },
];

export default function ExplodedChairScrollSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const watermarkRef = useRef(null);
  const headerRef = useRef(null);
  const hintRef = useRef(null);
  const calloutGroupRefs = useRef([]);
  const calloutLineRefs = useRef([]);
  const calloutDotRefs = useRef([]);
  const mobileCardsRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    if (canvas) {
      canvas.width = 900;
      canvas.height = 1080;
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

    const lineLengths = CALLOUTS.map((_, i) => {
      const el = calloutLineRefs.current[i];
      if (!el || typeof el.getTotalLength !== 'function') return 500;
      const len = el.getTotalLength();
      el.style.strokeDasharray = String(len);
      el.style.strokeDashoffset = String(len);
      return len;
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
        const wmScale = lerp(0.96, 1.0, wmT);
        watermarkRef.current.style.opacity = (wmT * 0.95).toFixed(3);
        watermarkRef.current.style.transform = 'translate3d(0, -50%, 0) scale(' + wmScale.toFixed(4) + ')';
      }

      if (headerRef.current) {
        const headFade = 1 - smoothstep(0.32, 0.62, p) * 0.15;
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
          const len = lineLengths[i] || 500;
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
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center pt-[4.75rem] pb-6">
        <div
          ref={headerRef}
          className="pointer-events-none relative z-20 text-center px-4 mb-1"
        >
          <div className="text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-[#8E7F96]">
            Прочность и долговечность для HoReCa
          </div>
          <h2 className="mt-0.5 text-[1.5rem] sm:text-[1.875rem] font-medium leading-[1.2] text-[#3F2B46]">
            Сделано под нагрузку зала
          </h2>
        </div>

        <div
          ref={watermarkRef}
          aria-hidden="true"
          style={{ opacity: 0, transform: 'translate3d(0, -50%, 0) scale(0.96)', willChange: 'transform, opacity' }}
          className="pointer-events-none select-none absolute inset-x-0 top-[54%] flex items-center justify-center z-0"
        >
          <span
            className="font-bold tracking-[0.08em] text-white leading-none"
            style={{ fontSize: 'clamp(7.5rem, 23vw, 22rem)' }}
          >
            DIZIO
          </span>
        </div>

        <div className="relative z-10 w-full max-w-[1200px] px-2 sm:px-4 flex-1 flex items-center justify-center min-h-0">
          <div className="relative w-full aspect-[1200/720] max-h-[75vh] mx-auto">
            <div
              className="absolute z-10 flex items-center justify-center pointer-events-none"
              style={{
                left: '28.333%',
                top: '5.5%',
                width: '43.333%',
                height: '89%',
              }}
            >
              <canvas
                ref={canvasRef}
                aria-label="3D-модель стула Роза в сиреневом велюре с разложением на детали"
                className="w-full h-full object-contain select-none"
              />
            </div>

            <svg
              viewBox="0 0 1200 720"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full z-20"
            >
              {CALLOUTS.map((c, i) => (
                <g key={c.id}>
                  <polyline
                    ref={(el) => {
                      calloutLineRefs.current[i] = el;
                    }}
                    points={c.points}
                    fill="none"
                    stroke="#3F2B46"
                    strokeOpacity="0.65"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ opacity: 0 }}
                  />
                  <circle
                    ref={(el) => {
                      calloutDotRefs.current[i] = el;
                    }}
                    cx={c.dot.cx}
                    cy={c.dot.cy}
                    r="4"
                    fill="#3F2B46"
                    stroke="#F5F4F8"
                    strokeWidth="2"
                    style={{ opacity: 0 }}
                  />
                </g>
              ))}
            </svg>

            {CALLOUTS.map((c, i) => {
              const linePct = (c.lineY / 720) * 100;
              const sidePos = c.side === 'right' ? { right: '3%', width: '25.5%' } : { left: '3%', width: '25.5%' };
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
                      bottom: (100 - linePct + 1.2).toFixed(2) + '%',
                    }}
                    className={'absolute text-[1rem] lg:text-[1.1875rem] font-medium leading-[1.2] text-[#3F2B46] ' + (c.side === 'right' ? 'text-right' : 'text-left')}
                  >
                    {c.title}
                  </h3>
                  <p
                    style={{
                      ...sidePos,
                      top: (linePct + 1.6).toFixed(2) + '%',
                    }}
                    className={'absolute text-[0.75rem] lg:text-[0.8125rem] leading-[1.42] text-[#69576F] ' + (c.side === 'right' ? 'text-right' : 'text-left')}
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
            className="md:hidden mt-2 grid grid-cols-2 gap-2.5 px-2"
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
          className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[0.75rem] tracking-[0.02em] text-[#8E7F96] z-20"
        >
          Скролльте вниз — разбор конструкции
        </div>
      </div>
    </section>
  );
}
