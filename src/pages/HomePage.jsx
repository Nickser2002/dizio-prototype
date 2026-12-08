import React, { useState } from 'react';
import {
  PROJECTS,
  ROLES,
  ORDER_STEPS,
  PODCAST_EPISODES,
  VIDEO_REVIEWS,
  FAQS,
} from '../data/dizioData';
import Studio3DSection from '../components/Studio3DSection';
import BeforeAfterSection from '../components/BeforeAfterSection';
import FabricWheelSection from '../components/FabricWheelSection';
import QuizCard from '../components/QuizCard';
import Footer from '../components/Footer';

const HERO_TILES = [
  { label: 'Кресла', count: '24 модели', img: './images/prod-lilia.png' },
  { label: 'Стулья', count: '19 моделей', img: './images/prod-nora.png' },
  { label: 'Диваны', count: '18 моделей', img: './images/prod-alto.png' },
  { label: 'Столы', count: '12 моделей', img: './images/prod-sona-800.png' },
];

export default function HomePage({
  onNavigate,
  onOpenQuiz,
  onOpenSampleBox,
  onOpenMediaModal,
  onToast,
}) {
  // Block 02 Projects Slider state
  const sliderProjects = PROJECTS.slice(0, 4);
  const [projIdx, setProjIdx] = useState(0);
  const activeProj = sliderProjects[projIdx];
  const nextProj = sliderProjects[(projIdx + 1) % sliderProjects.length];

  // Block 05 Roles Accordion state
  const [activeRoleId, setActiveRoleId] = useState('designer');

  // Block 07 Steps state
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Block 08A Podcast carousel offset
  const [podOffset, setPodOffset] = useState(0);

  // Block 09 FAQ open index
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="space-y-[140px] pb-6">
      {/* ====================================================== */}
      {/* 01 · HERO + 4 CATEGORY TILES                           */}
      {/* ====================================================== */}
      <section className="dizio-container pt-[110px]">
        <div className="px-[110px]">
          <h1 className="text-[44px] font-medium leading-[1.14] tracking-[-0.02em] text-[#3F2B46] max-w-[820px]">
            Мягкая мебель и столы<br />
            для заведений HoReCa
          </h1>
          <p className="mt-5 text-[16px] leading-[1.45] text-[#69576F] max-w-[600px]">
            Серийные модели и изготовление по вашим эскизам. Работаем в любой ткани и фиксируем срок отгрузки в договоре.
          </p>
        </div>

        {/* 4 Category Tiles (R 24, borderless, 10px gap & margin) */}
        <div className="mt-[76px] grid grid-cols-4 gap-[10px] px-[10px]">
          {HERO_TILES.map((tile) => (
            <button
              key={tile.label}
              type="button"
              onClick={() => onNavigate({ page: 'catalog', category: tile.label })}
              className="group relative h-[348px] rounded-[24px] bg-[#F6F4F9] p-6 flex flex-col justify-between text-left transition-colors hover:bg-[#EFEBF5]"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[16px] font-medium text-[#3F2B46]">{tile.label}</span>
                <span className="text-[12px] text-[#9C90A2] group-hover:text-[#3F2B46] transition">
                  {tile.count} →
                </span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={tile.img}
                  alt={tile.label}
                  className="w-[228px] h-[228px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 02 · PROJECTS 10 — SWISS SLIDER                        */}
      {/* ====================================================== */}
      <section id="section-projects" className="dizio-container">
        <div className="flex items-end justify-between px-6 pb-8">
          <div className="flex items-baseline gap-3">
            <h2 className="text-[36px] font-medium text-[#3F2B46]">Проекты</h2>
            <span className="text-[18px] text-[#9C90A2]">10</span>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-5 text-[12px] text-[#9C90A2]">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'projects' })}
                className="text-[#3F2B46] font-medium underline underline-offset-4"
              >
                Все 10 →
              </button>
              <span>Рестораны</span>
              <span>Кафе</span>
              <span>Отели</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setProjIdx((projIdx - 1 + sliderProjects.length) % sliderProjects.length)}
                className="w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-sm"
                aria-label="Предыдущий проект"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setProjIdx((projIdx + 1) % sliderProjects.length)}
                className="w-9 h-9 rounded-full bg-[#3F2B46] text-white hover:bg-[#2d1d33] transition flex items-center justify-center text-sm"
                aria-label="Следующий проект"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* 4-column Swiss Slider: Col 1 Passport | Cols 2-3 Big Photo | Col 4 Next Preview */}
        <div className="grid grid-cols-[310px_1fr_310px] gap-[18px] px-6 items-end">
          {/* Col 1: Active Case Specs */}
          <div className="h-[480px] flex flex-col justify-between py-2">
            <div>
              <div className="text-[11px] font-medium text-[#6B3CF5]">
                {activeProj.num} · {activeProj.badge.toUpperCase()} · {activeProj.city.toUpperCase()}
              </div>
              <h3 className="mt-2 text-[28px] font-medium text-[#3F2B46]">{activeProj.title}</h3>
              <p className="mt-3 text-[13px] leading-[1.45] text-[#69576F]">{activeProj.summary}</p>
            </div>

            <div className="space-y-3 text-[12px]">
              <div className="hairline-t pt-3 flex justify-between">
                <span className="text-[#9C90A2]">Объём</span>
                <span className="font-medium text-[#3F2B46]">{activeProj.metrics}</span>
              </div>
              <div className="hairline-t pt-3 flex justify-between">
                <span className="text-[#9C90A2]">Модели</span>
                <span className="font-medium text-[#3F2B46] text-right max-w-[190px]">
                  {activeProj.modelsText}
                </span>
              </div>
              <div className="hairline-t pt-3 flex justify-between">
                <span className="text-[#9C90A2]">Обивки</span>
                <span className="font-medium text-[#3F2B46] text-right max-w-[190px]">
                  {activeProj.fabrics}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
                className="pt-2 inline-block text-[12px] font-medium text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5]"
              >
                Открыть кейс проекта →
              </button>
            </div>
          </div>

          {/* Cols 2-3: Active Case Photo */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
            className="group relative h-[480px] w-full rounded-[24px] overflow-hidden bg-[#F6F4F9]"
          >
            <img
              src={activeProj.image}
              alt={activeProj.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>

          {/* Col 4: Next Case Preview */}
          <button
            type="button"
            onClick={() => setProjIdx((projIdx + 1) % sliderProjects.length)}
            className="group text-left flex flex-col gap-3"
          >
            <div className="text-[11px] text-[#9C90A2]">Следующий · {nextProj.num}</div>
            <div className="h-[320px] w-full rounded-[20px] overflow-hidden bg-[#F6F4F9]">
              <img
                src={nextProj.image}
                alt={nextProj.title}
                className="w-full h-full object-cover opacity-85 transition duration-300 group-hover:opacity-100 group-hover:scale-[1.03]"
              />
            </div>
            <div className="text-[14px] font-medium text-[#3F2B46]">
              {nextProj.title} · {nextProj.city}
            </div>
          </button>
        </div>

        {/* Bottom 1px Progress Scale */}
        <div className="mt-10 px-6">
          <div className="relative h-px w-full bg-[#3F2B46]/10">
            <div
              className="absolute top-0 h-[2px] bg-[#3F2B46] transition-all duration-300"
              style={{
                width: `${100 / sliderProjects.length}%`,
                left: `${(projIdx * 100) / sliderProjects.length}%`,
              }}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 text-[12px]">
            {sliderProjects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProjIdx(idx)}
                className={`text-left transition ${
                  idx === projIdx ? 'font-medium text-[#3F2B46]' : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {p.num} {p.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 03 · 3D STUDIO + AI INTERIOR TRY-ON                    */}
      {/* ====================================================== */}
      <Studio3DSection
        onOpenProduct={(productId) => onNavigate({ page: 'product', productId })}
        onToast={onToast}
      />

      {/* ====================================================== */}
      {/* 04 · CUSTOM PRODUCTION — BEFORE / AFTER                */}
      {/* ====================================================== */}
      <BeforeAfterSection onOpenQuiz={onOpenQuiz} />

      {/* ====================================================== */}
      {/* 05 · THREE ROLES — HORIZONTAL ACCORDION                */}
      {/* ====================================================== */}
      <section id="section-roles" className="dizio-container px-[10px]">
        <div className="flex items-end justify-between px-4 pb-8">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              05 · ДЛЯ КОМАНДЫ ПРОЕКТА
            </div>
            <h2 className="mt-2 text-[32px] font-medium leading-[1.22] text-[#3F2B46]">
              Один процесс — спокойствие<br />
              для каждой роли
            </h2>
          </div>
          <div className="text-[12px] text-[#9C90A2]">Нажмите на роль, чтобы раскрыть условия</div>
        </div>

        <div className="flex gap-[10px] h-[440px]">
          {ROLES.map((role) => {
            const isOpen = role.id === activeRoleId;
            return (
              <div
                key={role.id}
                onClick={() => !isOpen && setActiveRoleId(role.id)}
                className={`rounded-[24px] transition-all duration-350 overflow-hidden flex flex-col justify-between ${
                  isOpen
                    ? 'flex-[3.2] bg-[#F6F4F9] p-9 cursor-default'
                    : 'flex-1 bg-[#F6F4F9]/55 hover:bg-[#F6F4F9]/85 p-7 cursor-pointer'
                }`}
              >
                {isOpen ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#6B3CF5]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />
                          {role.num} · {role.label.toUpperCase()}
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#3F2B46] text-sm">
                          –
                        </span>
                      </div>
                      <h3 className="mt-5 text-[24px] font-medium leading-[1.3] text-[#3F2B46] max-w-[700px]">
                        {role.quote}
                      </h3>
                    </div>

                    <div className="hairline-t pt-6 grid grid-cols-2 gap-x-10 gap-y-6">
                      {role.points.map(([t, d]) => (
                        <div key={t}>
                          <div className="text-[14px] font-medium text-[#3F2B46]">{t}</div>
                          <div className="text-[13px] text-[#69576F] mt-1 leading-[1.4]">{d}</div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#9C90A2]">{role.num}</span>
                        <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#3F2B46] text-base">
                          +
                        </span>
                      </div>
                      <div className="mt-6 text-[20px] font-medium leading-[1.25] text-[#3F2B46]/85 whitespace-pre-line">
                        {role.shortTitle}
                      </div>
                    </div>

                    <div className="hairline-t pt-4 space-y-1 text-[12px] text-[#9C90A2]">
                      {role.summary.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 06 · FABRICS WHEEL + FREE SAMPLE-BOX                   */}
      {/* ====================================================== */}
      <FabricWheelSection onOpenSampleBox={onOpenSampleBox} />

      {/* ====================================================== */}
      {/* 07 · 4 ORDER STEPS + BOTTOM TIMELINE SCALE             */}
      {/* ====================================================== */}
      <section id="section-steps" className="dizio-container px-[10px]">
        <div className="flex items-end justify-between px-4 pb-8">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              07 · КАК ПРОХОДИТ ЗАКАЗ
            </div>
            <h2 className="mt-2 text-[32px] font-medium leading-[1.22] text-[#3F2B46]">
              Предсказуемый срок<br />
              в рабочих днях
            </h2>
          </div>
          <p className="text-right text-[13px] leading-[1.45] text-[#9C90A2]">
            Фиксируем дату отгрузки в договоре.<br />
            Если возникает риск сдвига — предупреждаем сами заранее.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-[10px]">
          {ORDER_STEPS.map((st, idx) => {
            const isAct = idx === activeStepIdx;
            return (
              <button
                key={st.num}
                type="button"
                onMouseEnter={() => setActiveStepIdx(idx)}
                onClick={() => setActiveStepIdx(idx)}
                className={`h-[290px] rounded-[24px] p-7 text-left flex flex-col justify-between transition-colors ${
                  isAct ? 'bg-white' : 'bg-[#F6F4F9]/75 hover:bg-[#F6F4F9]'
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1.5 text-[11px] font-medium ${
                      isAct ? 'bg-[#F6F4F9] text-[#6B3CF5]' : 'bg-white/85 text-[#69576F]'
                    }`}
                  >
                    {st.time}
                  </span>
                  <div className="mt-6 text-[18px] font-medium text-[#3F2B46]">{st.title}</div>
                  <p className="mt-2.5 text-[13px] leading-[1.45] text-[#69576F]">{st.desc}</p>
                </div>
                <div className={`text-[12px] font-medium ${isAct ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'}`}>
                  {st.num}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom 1px Timeline Scale with Pill Indicators */}
        <div className="relative mt-10 pt-2">
          <div className="absolute left-0 right-0 top-[21px] h-px bg-[#3F2B46]/12" />
          <div
            className="absolute top-[20px] h-[2px] bg-[#3F2B46] transition-all duration-300"
            style={{
              width: '25%',
              left: `${activeStepIdx * 25}%`,
            }}
          />
          <div className="relative grid grid-cols-4 gap-[10px]">
            {ORDER_STEPS.map((st, idx) => {
              const isAct = idx === activeStepIdx;
              return (
                <div key={st.num} className="pl-6">
                  <button
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                      isAct ? 'bg-[#3F2B46] text-white' : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    {st.pill}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 08A · FOUNDER ALEXANDER + PODCAST CAROUSEL             */}
      {/* ====================================================== */}
      <section id="section-podcast" className="dizio-container px-[10px]">
        <div className="grid grid-cols-[520px_1fr] gap-14 items-center">
          {/* Clean Edge-to-Edge Studio Portrait */}
          <div className="relative h-[480px] rounded-[24px] overflow-hidden bg-[#3F2B46]">
            <img
              src="./images/alex-studio.png"
              alt="Александр Востриков — основатель Dizio"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Editorial Manifesto */}
          <div className="pr-10">
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              08 · ЛИЦО БРЕНДА И ПОДКАСТ
            </div>
            <h2 className="mt-4 text-[36px] font-medium leading-[1.2] text-[#3F2B46]">
              «Дизайнер отвечает за интерьер.<br />
              Мы отвечаем за мебель и сроки.»
            </h2>
            <p className="mt-6 text-[15px] leading-[1.5] text-[#69576F] max-w-[660px]">
              От лица Dizio всегда выступают живые люди — собственник и проектная команда. В подкасте «Дизайн и общение» мы открыто говорим с архитекторами и рестораторами о тканях, комплектации и реальных сроках на объектах.
            </p>
            <div className="mt-8 hairline-t pt-6 flex items-center justify-between">
              <div>
                <div className="text-[18px] font-medium text-[#3F2B46]">Александр Востриков</div>
                <div className="mt-1 text-[13px] text-[#9C90A2]">
                  Основатель Dizio · ведущий подкаста «Дизайн и общение»
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenMediaModal({ type: 'podcast', item: PODCAST_EPISODES[0] })}
                className="rounded-full bg-[#3F2B46] px-6 py-3 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
              >
                Смотреть выпуски на YouTube ↗
              </button>
            </div>
          </div>
        </div>

        {/* Podcast Carousel Strip */}
        <div className="mt-12">
          <div className="flex items-center justify-between px-4 mb-4">
            <span className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              ПОСЛЕДНИЕ ВЫПУСКИ ПОДКАСТА «ДИЗАЙН И ОБЩЕНИЕ»
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPodOffset(Math.max(0, podOffset - 1))}
                className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition text-xs"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setPodOffset(Math.min(1, podOffset + 1))}
                className="w-8 h-8 rounded-full bg-[#3F2B46] text-white hover:bg-[#2d1d33] transition text-xs"
              >
                →
              </button>
            </div>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex gap-3 transition-transform duration-350"
              style={{ transform: `translateX(-${podOffset * 260}px)` }}
            >
              {PODCAST_EPISODES.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => onOpenMediaModal({ type: 'podcast', item: ep })}
                  className="group shrink-0 w-[404px] h-[186px] rounded-[24px] bg-[#F6F4F9] p-4 flex gap-4 text-left hover:bg-[#EFEBF5] transition"
                >
                  <div className="relative w-[138px] h-[154px] rounded-[16px] overflow-hidden shrink-0">
                    <img src={ep.image} alt={ep.title} className="w-full h-full object-cover" />
                    <span className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-white/92 flex items-center justify-center text-[11px] text-[#3F2B46] group-hover:scale-110 transition">
                      ▶
                    </span>
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <div className="text-[10px] font-medium text-[#9C90A2]">{ep.ep}</div>
                      <div className="mt-1.5 text-[14px] font-medium leading-[1.32] text-[#3F2B46]">
                        {ep.title}
                      </div>
                    </div>
                    <div className="text-[11px] text-[#9C90A2]">{ep.guest}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 08B · STANDALONE 15-SEC VENUE VIDEO REVIEWS            */}
      {/* ====================================================== */}
      <section className="dizio-container px-[10px]">
        <div className="flex items-end justify-between px-4 pb-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              ОТЗЫВЫ ИЗ РЕАЛЬНЫХ ЗАЛОВ
            </div>
            <h2 className="mt-2 text-[30px] font-medium text-[#3F2B46]">
              15-секундные видео от владельцев
            </h2>
          </div>
          <div className="text-[13px] text-[#9C90A2]">Живые залы спустя 6–18 месяцев ежедневной посадки</div>
        </div>

        <div className="grid grid-cols-4 gap-[10px]">
          {VIDEO_REVIEWS.map((rv) => (
            <button
              key={rv.id}
              type="button"
              onClick={() => onOpenMediaModal({ type: 'review', item: rv })}
              className="group rounded-[24px] bg-[#F6F4F9] p-3.5 text-left flex flex-col justify-between h-[330px] hover:bg-[#EFEBF5] transition"
            >
              <div>
                <div className="relative h-[176px] w-full rounded-[16px] overflow-hidden">
                  <img
                    src={rv.image}
                    alt={rv.venue}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[12px] text-[#3F2B46] group-hover:scale-110 transition">
                    ▶
                  </span>
                  <span className="absolute left-3 bottom-3 rounded-full bg-[#150A19]/65 px-2.5 py-0.5 text-[10px] font-medium text-white">
                    {rv.dur}
                  </span>
                </div>
                <p className="mt-4 px-2 text-[13px] font-medium leading-[1.4] text-[#3F2B46]">
                  {rv.quote}
                </p>
              </div>
              <div className="px-2 pb-1 text-[11px] text-[#9C90A2]">
                {rv.venue} · {rv.role}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 09 · ASYMMETRIC SWISS FAQ                              */}
      {/* ====================================================== */}
      <section id="section-faq" className="dizio-container px-[10px]">
        <div className="grid grid-cols-[440px_1fr] gap-12">
          {/* Left Sticky Column */}
          <div className="flex flex-col justify-between">
            <div className="px-4">
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                09 · ЧАСТЫЕ ВОПРОСЫ
              </div>
              <h2 className="mt-2 text-[32px] font-medium leading-[1.22] text-[#3F2B46]">
                Коротко о главном<br />
                до старта проекта
              </h2>
              <p className="mt-4 text-[13px] leading-[1.45] text-[#69576F] max-w-[360px]">
                Условия поставки, сроки, документы и гарантия для заведений HoReCa — без скрытых оговорок.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#F6F4F9] p-7">
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                ОСТАЛСЯ ВОПРОС ПО ОБЪЕКТУ?
              </div>
              <div className="mt-2 text-[16px] font-medium text-[#3F2B46]">
                Напишите проектному менеджеру — ответим за 15 минут
              </div>
              <p className="mt-2 text-[12px] text-[#69576F]">
                Подскажем по нагрузке, тканям, габаритам и наличию позиций на ваш срок.
              </p>
              <button
                type="button"
                onClick={() => onOpenQuiz({})}
                className="mt-5 text-[13px] font-medium text-[#6B3CF5] underline underline-offset-4"
              >
                Задать вопрос в Telegram →
              </button>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="space-y-1">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.num}
                  className={`transition-all ${
                    isOpen ? 'rounded-[20px] bg-[#F6F4F9] px-7 py-6 my-2' : 'hairline-b px-7 py-6'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between text-left gap-6"
                  >
                    <div className="flex items-center gap-6">
                      <span
                        className={`text-[11px] font-medium ${
                          isOpen ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-[16px] font-medium text-[#3F2B46]">{item.q}</span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm ${
                        isOpen ? 'bg-white text-[#3F2B46]' : 'bg-[#F6F4F9] text-[#3F2B46]'
                      }`}
                    >
                      {isOpen ? '–' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pl-[42px] pr-10 text-[13px] leading-[1.5] text-[#69576F] animate-fade-up">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 10 · 3-STEP ARCHITECTURAL QUIZ + FOOTER                */}
      {/* ====================================================== */}
      <section id="section-quiz" className="dizio-container px-[10px]">
        <div className="grid grid-cols-[460px_1fr] gap-[10px]">
          {/* Left Dusk Promise Card */}
          <div className="rounded-[24px] bg-[#3F2B46] p-9 text-white h-[530px] flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#D3CED6]/75">
                10 · РАСЧЁТ ПРОЕКТА
              </div>
              <h2 className="mt-3 text-[30px] font-medium leading-[1.2] text-white">
                Пришлите проект —<br />
                вернёмся с расчётом<br />
                за 2 часа
              </h2>
              <p className="mt-5 text-[13px] leading-[1.45] text-[#D3CED6]/85">
                Подготовим КП с точными сроками в рабочих днях, вариантами обивок и габаритами тары для логистики.
              </p>
            </div>

            <div className="border-t border-white/15 pt-6">
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]/75">
                ЕСТЬ ГОТОВАЯ СПЕЦИФИКАЦИЯ?
              </div>
              <p className="mt-1.5 text-[12px] text-[#D3CED6]/85">
                Можно не проходить шаги — просто отправьте файл или ссылку в чат.
              </p>
              <button
                type="button"
                onClick={() => onToast('Переход в Telegram проектного отдела Dizio (@dizio_projects)')}
                className="mt-4 rounded-full bg-white px-6 py-3 text-[12px] font-medium text-[#3F2B46] hover:bg-white/90 transition"
              >
                Скинуть сразу в Telegram →
              </button>
              <div className="mt-8 text-[11px] text-[#D3CED6]/60">
                project@dizio.ru · Пн–Пт 9:00–19:00 МСК
              </div>
            </div>
          </div>

          {/* Right 3-Step Quiz */}
          <QuizCard />
        </div>

        <Footer onNavigate={onNavigate} onOpenQuiz={onOpenQuiz} />
      </section>
    </div>
  );
}
