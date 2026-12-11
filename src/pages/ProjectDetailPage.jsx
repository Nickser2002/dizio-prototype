import React, { useState, useMemo, useRef } from 'react';
import { PROJECTS, findProduct, formatRub } from '../data/dizioData';

export default function ProjectDetailPage({
  projectId = 'terrace',
  onNavigate,
  onAddToCart,
  onOpenManager,
}) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject =
    PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];

  // Ползунок «До и после» (0..100%)
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef(null);
  const draggingRef = useRef(false);

  const updateSliderFromClientX = (clientX) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const kitRows = useMemo(() => {
    return (project.kit || []).map((entry) => {
      const prod = findProduct(entry.productId);
      const unitPrice = prod.prices[entry.fabricCat] || prod.prices[1];
      return {
        ...entry,
        prod,
        unitPrice,
        lineTotal: unitPrice * entry.qty,
      };
    });
  }, [project]);

  const totalKitUnits = kitRows.reduce((acc, r) => acc + r.qty, 0);
  const totalKitSum = kitRows.reduce((acc, r) => acc + r.lineTotal, 0);

  const handleAddWholeKit = (goToCart = false) => {
    if (!onAddToCart) return;
    onAddToCart(project.kit);
    if (goToCart) onNavigate({ page: 'cart' });
  };

  return (
    <div className="dizio-container max-w-[82rem] px-[0.625rem] pt-6 pb-8 animate-fade-up">
      {/* Хлебные крошки + Следующий проект */}
      <div className="px-3 flex flex-wrap items-center justify-between gap-4 text-[0.875rem] text-[#9C90A2]">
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
            onClick={() => onNavigate({ page: 'projects' })}
            className="hover:text-[#3F2B46]"
          >
            Проекты
          </button>{' '}
          / <span className="text-[#3F2B46]">{project.title}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSliderPos(50);
            onNavigate({ page: 'project', projectId: nextProject.id });
          }}
          className="text-[0.875rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
        >
          Следующий проект: {nextProject.shortTitle} →
        </button>
      </div>

      {/* Главное фото зала + Паспорт объекта (по макету 1470:753) */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-[1.34fr_1fr] gap-[0.75rem]">
        <div className="relative h-[21.5rem] sm:h-[25rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2">
            <span className="h-[1.875rem] rounded-full bg-white/95 px-3.5 inline-flex items-center text-[0.875rem] text-[#3F2B46]">
              {project.badge} · {project.city}
            </span>
            <span className="h-[1.875rem] rounded-full bg-[#150A19]/75 px-3.5 inline-flex items-center text-[0.875rem] text-white tabular-nums">
              {project.seats}
            </span>
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 flex flex-col justify-between">
          <div>
            <h1 className="text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46]">
              {project.title}
            </h1>
            <p className="mt-[0.875rem] text-[0.875rem] leading-[1.45] text-[#69576F]">
              {project.summary}
            </p>
          </div>

          <div className="my-5 text-[0.875rem]">
            {[
              ['Площадь и посадка', project.area],
              ['Объём поставки', project.volume],
              ['Срок изготовления', project.leadTime],
              ['Дизайнер интерьера', project.designer],
            ].map(([k, v]) => (
              <div
                key={k}
                className="border-t border-[#3F2B46]/[0.09] py-2.5 flex justify-between gap-4"
              >
                <span className="text-[#9C90A2] shrink-0">{k}</span>
                <span className="font-medium text-[#3F2B46] text-right">{v}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => handleAddWholeKit(true)}
              className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] px-5 text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center tabular-nums"
            >
              Добавить весь комплект зала ({totalKitUnits}&nbsp;шт. ·{' '}
              {formatRub(totalKitSum)})
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: `Рассчитать похожий зал (${project.seats})`,
                  subtitle: 'Оставьте телефон — посчитаем комплект под вашу площадь.',
                  withFile: true,
                })
              }
              className="h-[2.625rem] w-full rounded-full bg-white px-5 text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
            >
              Рассчитать похожий зал под мою площадь
            </button>
          </div>
        </div>
      </div>

      {/* Блок «Комментарий дизайнера проекта» (1473:23) */}
      <section className="mt-[2.25rem] rounded-[1.5rem] bg-[#F6F4F9] p-5 grid grid-cols-1 lg:grid-cols-[396px_1fr] gap-8 items-center">
        <div className="rounded-[1.25rem] bg-white p-6 flex flex-col justify-between min-h-[15.625rem]">
          <div className="flex items-center gap-4">
            <span className="w-[3.25rem] h-[3.25rem] rounded-full bg-[#EDE7F5] text-[#6B3CF5] text-[1rem] font-medium flex items-center justify-center shrink-0">
              {project.designerInitials}
            </span>
            <div>
              <div className="text-[1.5rem] font-medium leading-[1.2] text-[#3F2B46]">
                {project.designerName}
              </div>
              <div className="mt-1 text-[0.875rem] text-[#9C90A2]">
                {project.designerStudio}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#F0EDF1] space-y-2 text-[0.875rem]">
            <div className="flex justify-between">
              <span className="text-[#9C90A2]">Объект</span>
              <span className="text-[#3F2B46] font-medium">{project.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9C90A2]">Поставка Dizio</span>
              <span className="text-[#3F2B46] tabular-nums">
                {totalKitUnits}&nbsp;шт. · {project.leadTime}
              </span>
            </div>
          </div>
        </div>

        <div className="px-2 sm:px-4 py-2">
          <div className="text-[0.875rem] text-[#9C90A2]">
            Комментарий дизайнера проекта
          </div>
          <blockquote className="mt-4 text-[1rem] leading-[1.48] text-[#3F2B46] max-w-[53.75rem]">
            {project.designerQuote}
          </blockquote>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home', hash: 'section-designers' })}
            className="mt-8 text-[0.875rem] font-medium text-[#6B3CF5] hover:underline"
          >
            Условия сотрудничества для дизайнеров интерьера →
          </button>
        </div>
      </section>

      {/* Блок «До и после» (интерактивный слайдер сравнения 1-в-1, 1473:41) */}
      <section className="mt-[2.75rem]">
        <h2 className="px-3 text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
          До и после
        </h2>

        <div
          ref={sliderRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateSliderFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateSliderFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerCancel={() => {
            draggingRef.current = false;
          }}
          className="mt-[1.375rem] relative h-[22.5rem] sm:h-[32.5rem] w-full rounded-[1.5rem] overflow-hidden select-none cursor-ew-resize bg-[#150A19]"
        >
          {/* Правый слой: После (реальный зал) */}
          <img
            src={project.image}
            alt="После — готовый зал с мебелью Dizio"
            draggable="false"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute right-5 top-5 z-10 h-[2rem] rounded-full bg-[#3F2B46]/90 px-4 inline-flex items-center text-[0.875rem] font-medium text-white">
            После · Готовый зал
          </span>

          {/* Левый слой: До (3D-визуализация / проект) */}
          <div
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            className="absolute inset-0"
          >
            <img
              src={project.beforeImage || './images/v3/clay-render-terrasa.png'}
              alt="До — 3D-визуализация дизайнера"
              draggable="false"
              className="w-full h-full object-cover"
            />
            <span className="absolute left-5 top-5 z-10 h-[2rem] rounded-full bg-white/95 px-4 inline-flex items-center text-[0.875rem] font-medium text-[#3F2B46]">
              До · 3D-проект дизайнера
            </span>
          </div>

          {/* Линия и ручка ‹ › */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="pointer-events-none absolute inset-y-0 -translate-x-1/2 w-[2px] bg-white shadow-md z-20"
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2.875rem] h-[2.875rem] rounded-full bg-white text-[#3F2B46] shadow-xl flex items-center justify-center text-[0.875rem] font-medium tracking-widest">
              ‹ ›
            </div>
          </div>
        </div>
      </section>

      {/* Блок «Мебель в этом проекте» (1470:821) */}
      <section className="mt-[3rem] rounded-[1.5rem] bg-[#F6F4F9] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <h2 className="text-[1.5rem] font-medium text-[#3F2B46]">
            Мебель в этом проекте
          </h2>

          <button
            type="button"
            onClick={() => handleAddWholeKit(false)}
            className="h-[2.625rem] rounded-full bg-[#3F2B46] px-5 text-[0.875rem] font-medium text-white hover:bg-[#6B3CF5] transition tabular-nums"
          >
            Добавить все {totalKitUnits}&nbsp;шт. в корзину
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.875rem]">
          {kitRows.map((row) => (
            <div
              key={row.prod.id}
              className="rounded-[1.25rem] bg-white p-5 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'product', productId: row.prod.id })
                  }
                  className="h-[11.25rem] w-full rounded-[1rem] bg-[#F7F5F3] overflow-hidden flex items-center justify-center"
                >
                  <img
                    src={row.prod.fitImage || row.prod.image}
                    alt={row.prod.name}
                    className="w-[9.5rem] h-[8.875rem] object-contain"
                  />
                </button>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'product', productId: row.prod.id })
                    }
                    className="text-[1rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] text-left"
                  >
                    {row.prod.name}
                  </button>
                  <span className="text-[0.875rem] font-medium text-[#6B3CF5] tabular-nums">
                    {row.qty}&nbsp;шт. в зале
                  </span>
                </div>

                <div className="mt-1.5 flex items-center gap-2 text-[0.875rem] text-[#69576F]">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: row.swatchHex }}
                  />
                  <span>{row.swatchName}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F0EDF1] flex items-center justify-between gap-2">
                <span className="text-[1rem] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(row.unitPrice)}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      productId: row.prod.id,
                      fabricCat: row.fabricCat,
                      swatchName: row.swatchName,
                      swatchHex: row.swatchHex,
                      qty: row.qty,
                    })
                  }
                  className="h-[2.25rem] rounded-full bg-[#F6F4F9] px-4 text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition"
                >
                  + В корзину ({row.qty}&nbsp;шт.)
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
