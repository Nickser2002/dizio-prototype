import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

export default function ProjectsPage({
  onNavigate,
  onAddToCart,
  onOpenManager,
}) {
  const [filter, setFilter] = useState('Все');
  const filters = ['Все', 'Рестораны', 'Кафе и бистро', 'Отели и лобби'];

  const filtered = useMemo(() => {
    if (filter === 'Все') return PROJECTS;
    return PROJECTS.filter((p) => p.type === filter);
  }, [filter]);

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      <div className="px-4 sm:px-6">
        <div className="text-[12px] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46]"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Проекты</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4 pb-6 hairline-b">
          <div>
            <h1 className="text-[34px] sm:text-[40px] font-medium leading-[1.12] text-[#3F2B46]">
              Реализованные проекты
            </h1>
            <p className="mt-1.5 text-[14px] text-[#69576F]">
              Готовые залы ресторанов, бистро и отелей — любой комплект мебели можно сразу добавить в корзину.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                  filter === f
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Сетка проектов */}
      <div className="mt-7 px-[10px] grid grid-cols-1 md:grid-cols-2 gap-[12px]">
        {filtered.map((proj) => {
          const kitCount = (proj.kit || []).reduce((s, r) => s + (r.qty || 0), 0);
          return (
            <div
              key={proj.id}
              className="card-lift rounded-[24px] bg-[#F6F4F9] p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'project', projectId: proj.id })}
                  className="group relative h-[300px] sm:h-[330px] w-full rounded-[18px] overflow-hidden bg-white block text-left"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                      {proj.badge} · {proj.city}
                    </span>
                    <span className="rounded-full bg-[#150A19]/75 px-3 py-1 text-[11px] font-medium text-white tabular-nums">
                      {proj.metrics}
                    </span>
                  </div>
                </button>

                <div className="mt-4 px-1">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project', projectId: proj.id })}
                    className="text-[22px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
                  >
                    {proj.title}
                  </button>
                  <p className="mt-1.5 text-[13.5px] leading-[1.48] text-[#69576F]">
                    {proj.summary}
                  </p>
                  <div className="mt-3 text-[12px] text-[#9C90A2]">
                    Автор интерьера: <span className="text-[#3F2B46]">{proj.designer}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 hairline-t px-1 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'project', projectId: proj.id })}
                  className="rounded-full bg-white px-5 py-2.5 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  Открыть проект →
                </button>

                {onAddToCart && kitCount > 0 && (
                  <button
                    type="button"
                    onClick={() => onAddToCart(proj.kit)}
                    className="rounded-full bg-[#3F2B46] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-[#6B3CF5] transition flex items-center gap-1.5 tabular-nums"
                  >
                    <Solar.Cart className="w-3.5 h-3.5" />
                    <span>Весь комплект в корзину ({kitCount}&nbsp;шт.)</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Нижний призыв */}
      <div className="mt-10 px-[10px]">
        <div className="rounded-[24px] bg-[#3F2B46] p-7 sm:p-9 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-[22px] sm:text-[24px] font-medium">
              Комплектуете ресторан, кофейню или отель?
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#D3CED6]">
              Подберём модели под ваш бюджет и количество посадочных мест за 1 рабочий день.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenManager({
                title: 'Рассчитать мебель под ваш зал',
                subtitle: 'Оставьте телефон — менеджер Максим свяжется с вами.',
                withFile: true,
              })
            }
            className="rounded-full bg-[#6B3CF5] px-7 py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] transition shrink-0"
          >
            Обсудить проект
          </button>
        </div>
      </div>
    </div>
  );
}
