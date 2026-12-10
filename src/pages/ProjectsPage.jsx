import React, { useState } from 'react';
import { PROJECTS } from '../data/dizioData';
import { MapPin, Layers, Telegram, ArrowRight } from '../components/SolarIcons';

const VENUE_TABS = ['Все объекты', 'Рестораны', 'Кафе и бистро', 'Отели и лобби'];

const PROJECT_META = {
  terrace: {
    seats: '120 посадочных мест',
    areaSqm: '280 м²',
    batchCount: '64 изделия',
    workDays: '24 раб. дня',
    designerName: 'Анна Соколова',
    designerStudio: 'Бюро «Форма и Свет»',
    designerTask: 'Вечерняя посадка с плотным трафиком и винной картой — велюр и букле 3 категории с защитой Easy Clean.',
  },
  botanika: {
    seats: '48 посадочных мест',
    areaSqm: '140 м²',
    batchCount: '38 изделий',
    workDays: '20 раб. дней',
    designerName: 'Марат Валеев',
    designerStudio: 'Архитектурная студия «Линия»',
    designerTask: 'Городское бистро с 5 сменами посадки в день — лёгкие стулья на каркасе из массива бука и столы Ø700.',
  },
  atrium: {
    seats: '64 посадочных места',
    areaSqm: '320 м²',
    batchCount: '44 изделия',
    workDays: '22 раб. дня',
    designerName: 'Елена Кравцова',
    designerStudio: 'Бюро «Атриум Проект»',
    designerTask: 'Круглосуточное лобби отеля 4* — глубокие лаунж-кресла на усиленном каркасе и ткани 75 000 циклов.',
  },
  'white-hall': {
    seats: '84 посадочных места',
    areaSqm: '210 м²',
    batchCount: '54 изделия',
    workDays: '26 раб. дней',
    designerName: 'Дарья Ковалёва',
    designerStudio: 'Архитектурное бюро «Север»',
    designerTask: 'Светлый зал с молочным букле и радиусным диваном 8 метров — сохранили чистоту обивки при полной посадке.',
  },
  'dusk-lounge': {
    seats: '60 посадочных мест',
    areaSqm: '190 м²',
    batchCount: '42 изделия',
    workDays: '25 раб. дней',
    designerName: 'Илья Громов',
    designerStudio: 'Студия «Контур»',
    designerTask: 'Камерный коктейльный зал — тонировка массива бука в тёмный венге и сливовый бархат 3 категории.',
  },
  'grand-hall': {
    seats: '96 посадочных мест',
    areaSqm: '260 м²',
    batchCount: '52 изделия',
    workDays: '28 раб. дней',
    designerName: 'Павел Морозов',
    designerStudio: 'Бюро «Ателье Пространств»',
    designerTask: 'Зал завтраков и вечерний ресторан при отеле — единая поставка серийных кресел и столов в один договор.',
  },
};

export default function ProjectsPage({
  onNavigate,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const [filter, setFilter] = useState('Все объекты');

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const enrichedProjects = PROJECTS.map((pr) => ({
    ...pr,
    meta: PROJECT_META[pr.id] || {
      seats: '60 посадочных мест',
      areaSqm: '200 м²',
      batchCount: pr.volume,
      workDays: '22 раб. дня',
      designerName: 'Проектная команда',
      designerStudio: pr.designer,
      designerTask: pr.summary,
    },
  }));

  const list =
    filter === 'Все объекты'
      ? enrichedProjects
      : enrichedProjects.filter((p) => p.type === filter);

  const spanPattern = [
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-5',
    'col-span-12 lg:col-span-7',
    'col-span-12 lg:col-span-6',
    'col-span-12 lg:col-span-6',
  ];

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Header & Breadcrumbs */}
      <div className="px-6">
        <div className="text-[11px] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Проекты</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              КОМПЛЕКСНОЕ ОСНАЩЕНИЕ ЗАЛОВ · ОТ 48 ДО 120 ПОСАДОЧНЫХ МЕСТ
            </div>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h1 className="text-[38px] font-medium tracking-[-0.02em] text-[#3F2B46]">
                Проекты заведений HoReCa
              </h1>
              <span className="text-[18px] text-[#9C90A2] tabular-nums">{PROJECTS.length}</span>
            </div>
          </div>

          <p className="max-w-[500px] text-[13px] leading-[1.48] text-[#69576F]">
            Показываем только цельные реализованные залы ресторанов, бистро и отелей — с автором дизайн-проекта, сравнением визуализации с живой посадкой и точной спецификацией изделий.
          </p>
        </div>

        {/* Filter Bar + Cross-Navigation */}
        <div className="mt-8 pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-7 text-[13px]">
            {VENUE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`pb-1.5 transition ${
                  filter === tab
                    ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'map' })}
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center gap-1.5"
            >
              <MapPin size={14} className="text-[#6B3CF5]" />
              <span>Карта объектов по России</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections' })}
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center gap-1.5"
            >
              <Layers size={14} className="text-[#6B3CF5]" />
              <span>Готовые подборки под зал</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Asymmetric Grid of Whole Venue Projects */}
      <div className="mt-6 px-[10px] grid grid-cols-12 gap-[10px]">
        {list.map((pr, idx) => (
          <div
            key={pr.id}
            onClick={() => onNavigate({ page: 'project', projectId: pr.id })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNavigate({ page: 'project', projectId: pr.id });
              }
            }}
            className={`group rounded-[24px] bg-[#F6F4F9] p-4 flex flex-col justify-between text-left cursor-pointer hover:bg-[#EFEBF5] transition ${
              filter === 'Все объекты' ? spanPattern[idx % spanPattern.length] : 'col-span-12 lg:col-span-6'
            }`}
          >
            <div>
              {/* Venue Cover Photo */}
              <div className="relative h-[320px] w-full rounded-[18px] overflow-hidden bg-white">
                <img
                  src={pr.image}
                  alt={`${pr.title} · ${pr.city}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                  <span className="rounded-full bg-white/92 backdrop-blur px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                    {pr.badge} · {pr.city}
                  </span>
                  <span className="rounded-full bg-[#150A19]/75 backdrop-blur px-3 py-1 text-[11px] font-medium text-white tabular-nums">
                    {pr.meta.seats}
                  </span>
                </div>
                <span className="absolute right-3.5 top-3.5 rounded-full bg-white/92 backdrop-blur px-3 py-1 text-[11px] font-medium text-[#3F2B46] tabular-nums">
                  {pr.meta.workDays}
                </span>
                <div className="absolute left-3.5 bottom-3.5 rounded-full bg-[#150A19]/78 backdrop-blur px-3.5 py-1.5 text-[11px] text-white/95">
                  Дизайн: <span className="font-medium">{pr.meta.designerStudio}</span> · {pr.meta.designerName}
                </div>
              </div>

              {/* Venue Title & Task Summary */}
              <div className="mt-4 px-2">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[20px] font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] transition">
                    {pr.title} · {pr.city}
                  </h2>
                  <span className="text-[12px] font-medium text-[#69576F] tabular-nums shrink-0">
                    {pr.meta.areaSqm} · {pr.meta.batchCount}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] leading-[1.45] text-[#69576F]">
                  {pr.meta.designerTask}
                </p>
              </div>
            </div>

            {/* Bottom Spec Strip */}
            <div className="mt-4 mx-2 pt-3 hairline-t flex items-center justify-between gap-4 text-[12px]">
              <span className="text-[#9C90A2] truncate">{pr.modelsText}</span>
              <span className="font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] shrink-0 transition inline-flex items-center gap-1">
                <span>Кейс, рендер → зал и комплект</span>
                <ArrowRight size={13} />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Project Manager Callout */}
      <div className="mt-10 px-[10px]">
        <div className="rounded-[24px] bg-[#3F2B46] p-8 text-white grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-8">
          <div>
            <div className="text-[10px] font-medium tracking-[0.05em] text-[#D3CED6]/75">
              КОМПЛЕКТАЦИЯ ЗАЛА ПО ПЛАНУ ПОСАДКИ
            </div>
            <h3 className="mt-2 text-[24px] font-medium leading-[1.25]">
              Укомплектуем зал от 30 до 200 посадочных мест в один договор с НДС 20%
            </h3>
            <p className="mt-2 text-[13px] leading-[1.45] text-[#D3CED6]/85 max-w-[720px]">
              Пришлите план расстановки, ведомость из проекта или рендеры. Проектный менеджер Максим подберёт серийные позиции из задела каркасов, рассчитает кубатуру доставки и подготовит КП в течение рабочего дня.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                openManager({
                  context: 'Расчёт комплектации зала со страницы Проекты',
                })
              }
              className="rounded-full bg-[#6B3CF5] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center gap-2"
            >
              <Telegram size={15} />
              <span>Передать план зала менеджеру</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'designers' })}
              className="rounded-full bg-white/12 px-5 py-3.5 text-[13px] font-medium text-white hover:bg-white/20 transition"
            >
              Условия для дизайнеров
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
