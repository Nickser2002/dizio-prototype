import React, { useState } from 'react';
import { PROJECTS } from '../data/dizioData';
import Footer from '../components/Footer';

const VENUE_TABS = ['Все', 'Рестораны', 'Кафе и бистро', 'Отели и лобби'];

export default function ProjectsPage({ onNavigate, onOpenQuiz }) {
  const [filter, setFilter] = useState('Все');
  const list = filter === 'Все' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  // Editorial asymmetric spans matching 1314:19: (2/3 + 1/3), (1/3 + 2/3), (1/2 + 1/2)
  const spanPattern = ['col-span-8', 'col-span-4', 'col-span-4', 'col-span-8', 'col-span-6', 'col-span-6'];

  return (
    <div className="dizio-container pt-6 pb-8 animate-fade-up">
      <div className="px-6">
        <div className="text-[11px] text-[#9C90A2]">
          <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-[#3F2B46]">
            Главная
          </button>{' '}
          / Проекты
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div className="flex items-baseline gap-3">
            <h1 className="text-[38px] font-medium text-[#3F2B46]">Проекты</h1>
            <span className="text-[18px] text-[#9C90A2]">10</span>
          </div>
          <p className="max-w-[496px] text-right text-[13px] leading-[1.45] text-[#69576F]">
            Реальные залы ресторанов, кафе и отелей, укомплектованные мебелью Dizio — с точными сроками и списком позиций.
          </p>
        </div>

        <div className="mt-8 pb-4 hairline-b flex items-center gap-7 text-[13px]">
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
      </div>

      <div className="mt-6 px-[10px] grid grid-cols-12 gap-x-[10px] gap-y-10">
        {list.map((pr, idx) => (
          <button
            key={pr.id}
            type="button"
            onClick={() => onNavigate({ page: 'project', projectId: pr.id })}
            className={`group text-left ${filter === 'Все' ? spanPattern[idx % spanPattern.length] : 'col-span-6'}`}
          >
            <div className="relative h-[340px] w-full rounded-[24px] overflow-hidden bg-[#F6F4F9]">
              <img
                src={pr.image}
                alt={pr.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                {pr.badge}
              </span>
            </div>
            <div className="mt-3.5 px-1.5 flex items-baseline justify-between">
              <span className="text-[16px] font-medium text-[#3F2B46]">
                {pr.title} · {pr.city}
              </span>
              <span className="text-[12px] font-medium text-[#69576F]">{pr.metrics}</span>
            </div>
            <div className="mt-1 px-1.5 text-[12px] text-[#9C90A2]">{pr.modelsText}</div>
          </button>
        ))}
      </div>

      <Footer onNavigate={onNavigate} onOpenQuiz={onOpenQuiz} />
    </div>
  );
}
