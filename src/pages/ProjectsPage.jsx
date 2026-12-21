import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../data/dizioData';

/**
 * Журнальная страница «Реализованные проекты» (по макету Figma 1553:2327)
 * - Чередующаяся редакционная сетка 2/3 + 1/3 → 1/3 + 2/3 без серых подложек вокруг карточек
 * - Выводятся только реальные известные факты (город, формат, посадочные места, бюро, описание поставки);
 *   если поля нет — оно аккуратно не рендерится (без плашек «неизвестно» и без выдуманных данных).
 */
export default function ProjectsPage({ onNavigate, onOpenManager }) {
  const [filter, setFilter] = useState('Все');

  const tabs = useMemo(() => {
    const countOf = (t) => PROJECTS.filter((p) => p.type === t).length;
    return [
      { id: 'Все', label: `Все ${PROJECTS.length}` },
      { id: 'Рестораны', label: `Рестораны ${countOf('Рестораны')}` },
      { id: 'Парки и центры', label: `Парки и центры ${countOf('Парки и центры')}` },
    ];
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'Все') return PROJECTS;
    return PROJECTS.filter((p) => p.type === filter);
  }, [filter]);

  // Чередующиеся пары 2/3 + 1/3 → 1/3 + 2/3 (924px + 456px при зазоре 20px на 1400px)
  const rows = useMemo(() => {
    const out = [];
    for (let i = 0; i < filtered.length; i += 2) {
      out.push(filtered.slice(i, i + 2));
    }
    return out;
  }, [filtered]);

  return (
    <div className="dizio-container px-[0.625rem] pt-12 pb-10 animate-fade-up">
      {/* Центральная шапка */}
      <div className="text-center max-w-[48rem] mx-auto px-4">
        <div className="inline-flex items-start justify-center gap-1.5">
          <h1 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Реализованные проекты
          </h1>
          <span className="mt-1 text-[1rem] text-[#9C90A2] tabular-nums">
            {PROJECTS.length}
          </span>
        </div>

        <p className="mt-[1rem] text-[1rem] leading-[1.38] text-[#69576F]">
          Рестораны и семейные парки, укомплектованные мебелью производства Dizio.
        </p>
      </div>

      {/* Текстовые табы с подчёркиванием над 1px линией */}
      <div className="mt-[2.125rem] pb-[0.875rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-center gap-7">
        {tabs.map((t) => {
          const isAct = filter === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`relative py-1 text-[0.75rem] transition tabular-nums ${
                isAct
                  ? 'font-medium text-[#3F2B46]'
                  : 'text-[#9C90A2] hover:text-[#3F2B46]'
              }`}
            >
              <span>{t.label}</span>
              {isAct && (
                <span className="absolute left-0 right-0 -bottom-[0.9375rem] h-[2px] bg-[#6B3CF5]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Журнальная асимметричная сетка 2/3 + 1/3 → 1/3 + 2/3 (высота кадра 468px = 29.25rem) */}
      <div className="mt-[2.5rem] space-y-[3.5rem]">
        {rows.map((pair, rowIdx) => {
          const gridClass =
            pair.length === 1
              ? 'grid-cols-1 lg:grid-cols-[2fr_1fr]'
              : rowIdx % 2 === 0
              ? 'grid-cols-1 lg:grid-cols-[2.02fr_1fr]'
              : 'grid-cols-1 lg:grid-cols-[1fr_2.02fr]';

          return (
            <div key={rowIdx} className={`grid ${gridClass} gap-[1.25rem] items-start`}>
              {pair.map((proj) => {
                // Собираем верхнюю пилюлю ТОЛЬКО из реально известных полей
                const badgeParts = [
                  proj.city,
                  proj.formatFull || proj.badge,
                  proj.seatsShort,
                ].filter(Boolean);
                const photoCount = proj.photos ? proj.photos.length : 1;

                return (
                  <article
                    key={proj.id}
                    onClick={() =>
                      onNavigate({ page: 'project', projectId: proj.id })
                    }
                    className="group cursor-pointer"
                  >
                    {/* Фото зала R24 без внешней рамки */}
                    <div className="relative h-[22rem] sm:h-[26.5rem] lg:h-[29.25rem] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9]">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        style={{ objectPosition: proj.coverPos || 'center center' }}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />

                      {/* Левая верхняя пилюля: только известные факты */}
                      {badgeParts.length > 0 && (
                        <div className="absolute left-4 top-4 z-10 flex flex-wrap items-center gap-2 pr-16">
                          <span className="h-[1.875rem] rounded-full bg-white/92 backdrop-blur-md px-3.5 inline-flex items-center text-[0.75rem] font-medium text-[#3F2B46] tabular-nums">
                            {badgeParts.join(' · ')}
                          </span>
                        </div>
                      )}

                      {/* Правая верхняя стеклянная пилюля количества реальных фото */}
                      {photoCount > 1 && (
                        <span
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.72)',
                            backdropFilter: 'blur(14px)',
                            WebkitBackdropFilter: 'blur(14px)',
                          }}
                          className="absolute right-4 top-4 z-10 h-[1.875rem] rounded-full px-3 inline-flex items-center text-[0.75rem] font-medium text-[#3F2B46] tabular-nums"
                        >
                          {photoCount}&nbsp;фото
                        </span>
                      )}
                    </div>

                    {/* Подпись под фото (журнальная подача из Figma 1691:735..783) */}
                    <div className="mt-[1.25rem] px-[0.125rem]">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h2 className="text-[1.5rem] font-medium leading-[1.28] text-[#3F2B46] group-hover:text-[#6B3CF5] transition-colors">
                          {proj.title}
                        </h2>

                        {proj.designer && (
                          <span className="text-[0.75rem] text-[#9C90A2]">
                            {proj.designer}
                          </span>
                        )}
                      </div>

                      {proj.shortSummary && (
                        <p className="mt-[0.5rem] text-[1rem] leading-[1.42] text-[#69576F]">
                          {proj.shortSummary}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}

              {/* Если в последней строке 1 карточка (7-й проект) — аккуратная карточка призыва рассчитать свой проект */}
              {pair.length === 1 && onOpenManager && (
                <div className="h-[22rem] sm:h-[26.5rem] lg:h-[29.25rem] rounded-[1.5rem] bg-[#F6F4F9] p-8 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex h-[1.875rem] items-center rounded-full bg-white px-3.5 text-[0.75rem] font-medium text-[#6B3CF5]">
                      Комплектация под ключ
                    </span>
                    <h3 className="mt-5 text-[1.5rem] font-medium leading-[1.28] text-[#3F2B46]">
                      Укомплектуем ваш ресторан, кафе или отель
                    </h3>
                    <p className="mt-3 text-[0.875rem] leading-[1.48] text-[#69576F]">
                      Пришлите план расстановки, визуализацию или референсы — подберём серийные модели и изготовим нестандарт под размеры зала.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenManager({
                        title: 'Рассчитать комплектацию проекта',
                        subtitle: 'Оставьте контакты — менеджер свяжется в Telegram или по телефону.',
                        withFile: true,
                      })
                    }
                    className="h-[3rem] w-full rounded-full bg-[#3F2B46] text-[0.75rem] font-medium text-white hover:bg-[#6B3CF5] transition flex items-center justify-center"
                  >
                    Рассчитать мой проект
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
