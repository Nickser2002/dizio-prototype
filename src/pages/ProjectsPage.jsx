import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../data/dizioData';

const PROJ_TABS = [
  { id: 'Все', label: 'Все 10' },
  { id: 'Рестораны', label: 'Рестораны 5' },
  { id: 'Кофейни и бистро', label: 'Кофейни и бистро 2' },
  { id: 'Отели', label: 'Отели 2' },
  { id: 'Бары и лаунж', label: 'Бары и лаунж 1' },
];

export default function ProjectsPage({
  onNavigate,
  onAddToCart,
}) {
  const [filter, setFilter] = useState('Все');

  const filtered = useMemo(() => {
    if (filter === 'Все') return PROJECTS;
    return PROJECTS.filter((p) => p.type === filter);
  }, [filter]);

  // Разбиваем по 2 карточки в строку для чередующейся сетки 2/3 + 1/3 → 1/3 + 2/3
  const rows = useMemo(() => {
    const out = [];
    for (let i = 0; i < filtered.length; i += 2) {
      out.push(filtered.slice(i, i + 2));
    }
    return out;
  }, [filtered]);

  return (
    <div className="dizio-container max-w-[86rem] px-[0.625rem] pt-10 pb-8 animate-fade-up">
      {/* Центральная шапка по аналогии с Каталогом (по макету 1470:615) */}
      <div className="text-center max-w-[47.5rem] mx-auto px-4">
        <div className="inline-flex items-start justify-center gap-1.5">
          <h1 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Реализованные проекты
          </h1>
          <span className="mt-1 text-[1rem] text-[#9C90A2] tabular-nums">10</span>
        </div>

        <p className="mt-[1rem] text-[1rem] leading-[1.35] text-[#69576F]">
          Рестораны, кофейни и отели, которые мы укомплектовали по всей России и СНГ.
        </p>
      </div>

      {/* Текстовые табы с подчёркиванием над 1px линией */}
      <div className="mt-[2.125rem] pb-[0.875rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-center gap-7">
        {PROJ_TABS.map((t) => {
          const isAct = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`relative py-1 text-[0.875rem] transition ${
                isAct
                  ? 'font-medium text-[#3F2B46]'
                  : 'text-[#9C90A2] hover:text-[#3F2B46]'
              }`}
            >
              <span>{t.label}</span>
              {isAct && (
                <span className="absolute left-0 right-0 -bottom-[0.9375rem] h-[1.5px] bg-[#6B3CF5]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Асимметричная сетка всех 10 проектов: 2/3 + 1/3 → 1/3 + 2/3 */}
      <div className="mt-[2.125rem] space-y-[1rem]">
        {rows.map((pair, rowIdx) => {
          const gridClass =
            pair.length === 1
              ? 'grid-cols-1'
              : rowIdx % 2 === 0
              ? 'grid-cols-1 lg:grid-cols-[2fr_1fr]'
              : 'grid-cols-1 lg:grid-cols-[1fr_2fr]';

          return (
            <div key={rowIdx} className={`grid ${gridClass} gap-[0.625rem]`}>
              {pair.map((proj, colIdx) => {
                const isWide =
                  pair.length === 1 ||
                  (rowIdx % 2 === 0 && colIdx === 0) ||
                  (rowIdx % 2 === 1 && colIdx === 1);
                const kitCount = (proj.kit || []).reduce(
                  (s, r) => s + (r.qty || 0),
                  0
                );

                return (
                  <div
                    key={proj.id}
                    onClick={() =>
                      onNavigate({ page: 'project', projectId: proj.id })
                    }
                    className="card-lift rounded-[1.5rem] bg-[#F6F4F9] p-[0.875rem] pb-[1.25rem] flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'project', projectId: proj.id })
                        }
                        className="group relative h-[18rem] sm:h-[19.5rem] w-full rounded-[1.125rem] overflow-hidden bg-white block text-left"
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                        />

                        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                          <span className="h-[1.8125rem] rounded-full bg-white/95 px-3.5 inline-flex items-center text-[0.875rem] text-[#3F2B46]">
                            {proj.badge} · {proj.city}
                          </span>
                          <span className="h-[1.8125rem] rounded-full bg-[#150A19]/75 px-3.5 inline-flex items-center text-[0.875rem] text-white tabular-nums">
                            {proj.metrics}
                          </span>
                        </div>
                      </button>

                      <div className="mt-[1.125rem] px-[0.5rem]">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate({ page: 'project', projectId: proj.id })
                          }
                          className="text-[1.5rem] font-medium leading-[1.28] text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
                        >
                          {proj.title}
                        </button>

                        <p className="mt-[0.5rem] text-[0.875rem] leading-[1.45] text-[#69576F]">
                          {proj.summary}
                        </p>

                        <div className="mt-[0.875rem] text-[0.875rem] text-[#9C90A2]">
                          {isWide ? 'Автор интерьера: ' : 'Автор: '}
                          <span className="text-[#69576F]">{proj.designer}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-[1.25rem] px-[0.5rem] flex flex-wrap items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'project', projectId: proj.id })
                        }
                        className="h-[2.375rem] rounded-full bg-white px-5 text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                      >
                        Открыть проект →
                      </button>

                      {onAddToCart && kitCount > 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(proj.kit);
                          }}
                          className="h-[2.375rem] rounded-full bg-[#3F2B46] px-4 text-[0.875rem] font-medium text-white hover:bg-[#6B3CF5] transition tabular-nums"
                        >
                          {isWide
                            ? `Весь комплект в корзину (${kitCount}\u00A0шт.)`
                            : `В корзину (${kitCount}\u00A0шт.)`}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
