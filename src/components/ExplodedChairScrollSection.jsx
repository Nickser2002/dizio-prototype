import React, { useEffect, useRef } from 'react';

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

/**
 * Отдельный скролл-блок расщепления «Стула Рикко» (1610:2284) на 4 конструктивных слоя:
 * 01 — Мягкая дуга спинки-подлокотников (ГКД + ППУ, 1200×290)
 * 02 — Мягкий блок сиденья (рогожка + ППУ ST 2536, 1200×275)
 * 03 — Щит основания из берёзовой фанеры 10 мм на бруске 60×26 мм (1200×260)
 * 04 — Несущая А-образная рама из массива бука («старинный орех») на царгах (1200×800)
 * (+ синхронный передний план ближней буковой боковины 04b, чтобы сиденье физически
 *    входило внутрь между двумя деревянными А-рамами и сходилось 1-в-1 в реальное фото!)
 */
export default function ExplodedChairScrollSection() {
  const sectionRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);
  const layer4Ref = useRef(null);
  const layer4FrontRef = useRef(null);
  const watermarkRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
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

    const applyTransforms = (p) => {
      const e = smoothstep(0, 1, p);

      // Координаты Y в виртуальной сетке 1200 × 1920:
      // При p=0: все 4 слоя сходятся 1-в-1 в реальный «Стул Рикко» (1610:2284) без единого зазора
      // При p=1: все 4 слоя разведены строго по вертикальной оси Y
      const y1 = lerp(465, 35, e);   // H1 = 290 (спинка)
      const y2 = lerp(765, 395, e);  // H2 = 275 (сиденье)
      const y3 = lerp(777, 735, e);  // H3 = 260 (фанерный щит 10 мм)
      const y4 = lerp(655, 1055, e); // H4 = 800 (рама из массива бука)

      const innerOpacity = smoothstep(0.02, 0.14, p);
      const y4Pct = ((y4 / 800) * 100).toFixed(3);

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(0, ${((y1 / 290) * 100).toFixed(3)}%, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(0, ${((y2 / 275) * 100).toFixed(3)}%, 0)`;
      }
      if (layer3Ref.current) {
        layer3Ref.current.style.transform = `translate3d(0, ${((y3 / 260) * 100).toFixed(3)}%, 0)`;
        layer3Ref.current.style.opacity = innerOpacity.toFixed(3);
      }
      if (layer4Ref.current) {
        layer4Ref.current.style.transform = `translate3d(0, ${y4Pct}%, 0)`;
      }
      if (layer4FrontRef.current) {
        layer4FrontRef.current.style.transform = `translate3d(0, ${y4Pct}%, 0)`;
      }

      // Крупная белая фоновая надпись DIZIO
      if (watermarkRef.current) {
        const wmT = smoothstep(0.06, 0.52, p);
        const wmScale = lerp(0.955, 1.0, wmT);
        watermarkRef.current.style.opacity = wmT.toFixed(3);
        watermarkRef.current.style.transform = `translate3d(0, -50%, 0) scale(${wmScale.toFixed(4)})`;
      }

      // Левый верхний текст («Каркас из бука и фанеры 10 мм»)
      if (leftTextRef.current) {
        const lt = smoothstep(0.22, 0.62, p);
        const ly = lerp(22, 0, lt);
        leftTextRef.current.style.opacity = lt.toFixed(3);
        leftTextRef.current.style.transform = `translate3d(0, ${ly.toFixed(2)}px, 0)`;
      }

      // Правый нижний текст («Массив бука и фанера»)
      if (rightTextRef.current) {
        const rt = smoothstep(0.42, 0.84, p);
        const ry = lerp(22, 0, rt);
        rightTextRef.current.style.opacity = rt.toFixed(3);
        rightTextRef.current.style.transform = `translate3d(0, ${ry.toFixed(2)}px, 0)`;
      }

      // Подсказка до старта скролла
      if (hintRef.current) {
        const ht = 1 - smoothstep(0.02, 0.16, p);
        hintRef.current.style.opacity = ht.toFixed(3);
      }
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) > 0.0004) {
        currentP += diff * 0.22;
        applyTransforms(currentP);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentP = targetP;
        applyTransforms(currentP);
        rafId = null;
      }
    };

    const onScrollOrResize = () => {
      targetP = computeTargetProgress();
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    targetP = computeTargetProgress();
    currentP = targetP;
    applyTransforms(currentP);

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-exploded-frame"
      aria-label="Разбор конструкции стула Рикко по скроллу"
      className="relative mt-[6.5rem] h-[270vh] w-full bg-[#F4F2F8]/80 select-none"
    >
      {/* Sticky-сцена на весь экран (с учётом высоты sticky-шапки 4.5rem) */}
      <div className="sticky top-0 h-screen w-full pt-[3.75rem] overflow-hidden flex items-center justify-center">
        {/* Крупная белая фоновая надпись DIZIO по центру за стулом */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            transform: 'translate3d(0, -50%, 0) scale(0.955)',
            willChange: 'transform, opacity',
          }}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 dizio-container px-4 flex justify-center"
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

        {/* Контентная сетка контейнера */}
        <div className="relative z-10 dizio-container h-full px-5 sm:px-12 flex items-center justify-center">
          {/* Левый верхний текстовый блок */}
          <div
            ref={leftTextRef}
            style={{
              opacity: 0,
              transform: 'translate3d(0, 22px, 0)',
              willChange: 'transform, opacity',
            }}
            className="absolute left-5 sm:left-12 lg:left-[5rem] top-[5.75rem] sm:top-[7.25rem] max-w-[17rem] sm:max-w-[22.5rem] z-20"
          >
            <h2 className="text-[1.25rem] sm:text-[1.5rem] font-medium leading-[1.22] text-[#3F2B46]">
              Каркас из бука
              <br />и фанеры 10 мм
            </h2>
            <p className="mt-3 text-[0.8125rem] sm:text-[0.875rem] leading-[1.45] text-[#69576F]">
              Шиповые соединения на столярном клею держат ежедневную посадку и не расшатываются со временем.
            </p>
          </div>

          {/* Центральная сцена сборки «Стула Рикко» (1200 × 1920 пропорция) */}
          <div
            style={{
              aspectRatio: '1200 / 1920',
              height: 'min(86vh, 56rem)',
              maxWidth: '88vw',
            }}
            className="relative z-10 shrink-0"
          >
            {/* Слой 04 (база): Несущая А-образная рама из массива бука с поперечными царгами */}
            <img
              ref={layer4Ref}
              src="./images/rikko/04_karkas_buk.webp"
              alt="Несущая А-образная рама из массива бука"
              draggable={false}
              style={{ willChange: 'transform' }}
              className="pointer-events-none absolute top-0 left-0 w-full h-auto z-[1]"
            />

            {/* Слой 03: Щит основания из берёзовой фанеры 10 мм на бруске 60×26 мм */}
            <img
              ref={layer3Ref}
              src="./images/rikko/03_fanera_10mm.webp"
              alt="Основание сиденья из берёзовой фанеры 10 мм"
              draggable={false}
              style={{ opacity: 0, willChange: 'transform, opacity' }}
              className="pointer-events-none absolute top-0 left-0 w-full h-auto z-[2]"
            />

            {/* Слой 02: Мягкий блок сиденья с ППУ ST 2536 */}
            <img
              ref={layer2Ref}
              src="./images/rikko/02_sidenie.webp"
              alt="Мягкий блок сиденья стула Рикко"
              draggable={false}
              style={{ willChange: 'transform' }}
              className="pointer-events-none absolute top-0 left-0 w-full h-auto z-[3]"
            />

            {/* Синхронный передний план ближней буковой А-рамы (движется строго с y4, чтобы сиденье входило внутрь между двумя рамами!) */}
            <img
              ref={layer4FrontRef}
              src="./images/rikko/04b_perednyaya_rama.webp"
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{ willChange: 'transform' }}
              className="pointer-events-none absolute top-0 left-0 w-full h-auto z-[4]"
            />

            {/* Слой 01 (верх): Мягкая дуга спинки-подлокотников */}
            <img
              ref={layer1Ref}
              src="./images/rikko/01_spinka.webp"
              alt="Мягкая дуга спинки стула Рикко"
              draggable={false}
              style={{ willChange: 'transform' }}
              className="pointer-events-none absolute top-0 left-0 w-full h-auto z-[5]"
            />
          </div>

          {/* Правый нижний текстовый блок */}
          <div
            ref={rightTextRef}
            style={{
              opacity: 0,
              transform: 'translate3d(0, 22px, 0)',
              willChange: 'transform, opacity',
            }}
            className="absolute right-5 sm:right-12 lg:right-[5rem] bottom-[6vh] sm:bottom-[12vh] max-w-[15.5rem] sm:max-w-[18rem] z-20 text-right sm:text-left"
          >
            <h3 className="text-[1.25rem] sm:text-[1.5rem] font-medium leading-[1.22] text-[#3F2B46]">
              Массив бука
              <br />и фанера
            </h3>
            <p className="mt-3 text-[0.8125rem] sm:text-[0.875rem] leading-[1.45] text-[#69576F]">
              Гнутоклееная фанера и щит на берёзовом бруске 60×26 мм ложатся на цельные А-образные боковины из бука.
            </p>
          </div>

          {/* Ненавязчивая подсказка до старта скролла */}
          <div
            ref={hintRef}
            className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.75rem] tracking-[0.02em] text-[#9C90A2]"
          >
            Скролльте вниз — разбор конструкции
          </div>
        </div>
      </div>
    </section>
  );
}
