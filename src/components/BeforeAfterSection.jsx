import React, { useState, useRef } from 'react';

export default function BeforeAfterSection({ onOpenQuiz }) {
  const [splitPct, setSplitPct] = useState(50);
  const stageRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(12, Math.min(88, pct)));
  };

  return (
    <section id="section-custom" className="dizio-container px-[0.625rem]">
      {/* Airy Header */}
      <div className="flex items-end justify-between px-4 pb-8">
        <div>
          <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
            04 · ПРОИЗВОДСТВО ПО ЭСКИЗАМ
          </div>
          <h2 className="mt-2 text-[2rem] font-medium leading-[1.22] text-[#3F2B46]">
            Нет нужной модели —<br />
            разработаем под ваш объект
          </h2>
        </div>
        <p className="max-w-[25rem] text-right text-[0.8125rem] leading-[1.45] text-[#9C90A2]">
          От вашего эскиза или рендера до готовой партии в зал — потяните ползунок, чтобы увидеть переход.
        </p>
      </div>

      {/* Interactive Before / After Stage (R 24, borderless) */}
      <div
        ref={stageRef}
        className="relative h-[26.875rem] w-full rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden select-none cursor-ew-resize"
        onPointerDown={(e) => {
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerLeave={() => {
          dragging.current = false;
        }}
      >
        {/* AFTER LAYER (Full width real finished chair) */}
        <div className="absolute inset-0 bg-[#F6F4F9] flex items-center justify-center">
          <img
            src="./images/prod-lilia.webp"
            alt="Готовый образец Кресло Лилия"
            draggable={false}
            className="w-[21.25rem] h-[21.25rem] object-contain"
          />
          <div className="absolute right-7 top-6 text-[0.6875rem] font-medium text-[#3F2B46]">
            ПОСЛЕ · ГОТОВЫЙ ОБРАЗЕЦ
          </div>
          <div className="absolute right-7 bottom-6 text-[0.75rem] text-[#69576F]">
            От 20 рабочих дней в любой ткани
          </div>
        </div>

        {/* BEFORE LAYER (Blueprint CAD clipped cleanly by splitPct) */}
        <div
          className="absolute inset-0 bg-[#F3EFF8] flex items-center justify-center"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          {/* Blueprint subtle grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgba(63,43,70,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(63,43,70,0.06) 1px, transparent 1px)',
              backgroundSize: '120px 120px',
            }}
          />

          {/* Ghost photo + crisp SVG wireframe aligned 1:1 with the real armchair */}
          <div className="relative w-[21.25rem] h-[21.25rem] flex items-center justify-center">
            <img
              src="./images/prod-lilia.webp"
              alt=""
              draggable={false}
              className="w-[21.25rem] h-[21.25rem] object-contain opacity-[0.09] grayscale"
            />
            <svg
              viewBox="0 0 340 340"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
            >
              <circle cx="170" cy="170" r="164" stroke="#3F2B46" strokeOpacity="0.09" strokeDasharray="3 4" />
              <line x1="-100" y1="278" x2="440" y2="278" stroke="#3F2B46" strokeOpacity="0.16" />
              <line x1="-80" y1="160" x2="420" y2="160" stroke="#6B3CF5" strokeOpacity="0.22" strokeDasharray="4 4" />
              <line x1="-80" y1="54" x2="420" y2="54" stroke="#3F2B46" strokeOpacity="0.10" strokeDasharray="4 4" />

              {/* Full CAD wireframe contour */}
              <path
                d="M170 60 C124 52, 68 50, 54 64 C42 76, 46 140, 58 188 C66 218, 78 232, 102 236 L236 244 C264 244, 282 228, 286 196 C292 152, 288 100, 270 76 C250 56, 208 62, 170 60 Z"
                stroke="#3F2B46"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M58 64 C82 68, 102 92, 110 128 C116 154, 116 188, 114 216 C114 228, 122 236, 138 238"
                stroke="#3F2B46"
                strokeWidth="1.2"
              />
              <path d="M116 160 C150 152, 224 152, 278 164" stroke="#3F2B46" strokeWidth="1.2" />
              <path d="M114 224 C156 232, 230 234, 280 222" stroke="#3F2B46" strokeWidth="1.15" />
              <line x1="78" y1="230" x2="72" y2="262" stroke="#3F2B46" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="158" y1="240" x2="160" y2="278" stroke="#3F2B46" strokeWidth="1.6" strokeLinecap="round" />
              <line x1="262" y1="232" x2="268" y2="274" stroke="#3F2B46" strokeWidth="1.6" strokeLinecap="round" />

              {/* Anchor nodes */}
              <circle cx="54" cy="64" r="3" fill="#6B3CF5" />
              <circle cx="116" cy="160" r="3" fill="#6B3CF5" />
              <circle cx="160" cy="278" r="3" fill="#3F2B46" />

              {/* Left Height Dimension */}
              <line x1="-40" y1="54" x2="-40" y2="278" stroke="#3F2B46" strokeOpacity="0.45" />
              <line x1="-46" y1="54" x2="-34" y2="54" stroke="#3F2B46" strokeOpacity="0.55" />
              <line x1="-46" y1="278" x2="-34" y2="278" stroke="#3F2B46" strokeOpacity="0.55" />
              <line x1="-44" y1="160" x2="-36" y2="160" stroke="#6B3CF5" strokeWidth="1.4" />
              <text x="-98" y="114" fill="#3F2B46" fillOpacity="0.72" fontSize="10" fontWeight="500">H 780 мм</text>
              <text x="-90" y="164" fill="#6B3CF5" fontSize="10" fontWeight="500">460 мм</text>

              {/* Bottom Depth Dimension */}
              <line x1="54" y1="304" x2="284" y2="304" stroke="#3F2B46" strokeOpacity="0.45" />
              <line x1="54" y1="298" x2="54" y2="310" stroke="#3F2B46" strokeOpacity="0.55" />
              <line x1="284" y1="298" x2="284" y2="310" stroke="#3F2B46" strokeOpacity="0.55" />
              <text x="118" y="322" fill="#3F2B46" fillOpacity="0.72" fontSize="10" fontWeight="500">
                W 620 × D 640 · шаг ±100 мм
              </text>
            </svg>
          </div>

          <div className="absolute left-7 top-6 text-[0.6875rem] font-medium text-[#9C90A2]">
            ДО · ВАШ ЭСКИЗ ИЛИ РЕНДЕР
          </div>
          <div className="absolute left-7 bottom-6 text-[0.75rem] text-[#9C90A2]">
            Габариты, посадка и узлы под ваш план
          </div>
        </div>

        {/* Center interactive vertical divider & handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[1.5px] bg-[#6B3CF5]"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[2.875rem] h-[2.875rem] rounded-full bg-white shadow-[0_8px_22px_rgba(63,43,70,0.18)] flex items-center justify-center text-[0.9375rem] font-medium text-[#3F2B46]">
            ‹ &nbsp;›
          </div>
        </div>
      </div>

      {/* Natural Bottom UX Bar: 3 short specs + primary CTA on bottom-right */}
      <div className="mt-7 flex items-center justify-between px-4">
        <div className="grid grid-cols-3 gap-10">
          {[
            ['01', 'Габариты ±100 мм', 'и радиусные формы'],
            ['02', 'Любые опоры и RAL', 'дуб, бук, латунь, ваша ткань'],
            ['03', 'Аналог в бюджет', 'сохраняем силуэт референса'],
          ].map(([num, title, sub], idx) => (
            <div key={num} className={`flex items-start gap-3 ${idx > 0 ? 'hairline-l pl-8' : ''}`}>
              <span className="text-[0.6875rem] font-medium text-[#9C90A2] mt-0.5">{num}</span>
              <div>
                <div className="text-[0.875rem] font-medium text-[#3F2B46]">{title}</div>
                <div className="text-[0.75rem] text-[#9C90A2] mt-0.5">{sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <button
            type="button"
            onClick={() => onOpenQuiz({ task: 'Изготовить по эскизу' })}
            className="rounded-full bg-[#3F2B46] px-6 py-3.5 text-[0.8125rem] font-medium text-white hover:bg-[#2f1e35] transition"
          >
            Прислать рендер или чертёж →
          </button>
          <span className="mt-2 text-[0.6875rem] text-[#9C90A2]">Вернёмся с расчётом за 2 часа</span>
        </div>
      </div>
    </section>
  );
}
