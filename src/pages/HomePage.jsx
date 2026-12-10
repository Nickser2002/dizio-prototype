import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  PROJECTS,
  HERO_CATEGORIES,
  FABRIC_TIERS,
  BEECH_STAINS,
  ROLES,
  ORDER_STEPS,
  FAQS,
  MANAGER_PROFILE,
  formatRub,
} from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import * as Solar from '../components/SolarIcons';

export default function HomePage({
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onOpenManager,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  // Слайдер залов на первом экране
  const heroSlides = PROJECTS.slice(0, 4);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const currentHeroProject = heroSlides[heroSlideIdx];

  // Блок 02 · Популярные модели
  const [showcaseTab, setShowcaseTab] = useState('hits');
  const showcaseItems = useMemo(() => {
    if (showcaseTab === 'new') return PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    if (showcaseTab === 'stock') return PRODUCTS.filter((p) => p.stockQty >= 10).slice(0, 4);
    return PRODUCTS.filter((p) => p.isHit).slice(0, 4);
  }, [showcaseTab]);

  // Блок 03 · Проекты в залах
  const [projIdx, setProjIdx] = useState(0);
  const activeProj = PROJECTS[projIdx];
  const nextProj = PROJECTS[(projIdx + 1) % PROJECTS.length];

  // Блок 05 · Визуальное сравнение 3 категорий ткани и 4 цветов бука
  const [activeTierId, setActiveTierId] = useState(2);
  const [demoModelId, setDemoModelId] = useState('lilia');
  const [selectedStainId, setSelectedStainId] = useState('natural');
  const demoModel = PRODUCTS.find((p) => p.id === demoModelId) || PRODUCTS[0];
  const activeStain = BEECH_STAINS.find((s) => s.id === selectedStainId) || BEECH_STAINS[0];

  // Блок 06 · Роли
  const [activeRoleId, setActiveRoleId] = useState('designer');

  // Блок 08 · Частые вопросы и простая форма
  const [openFaq, setOpenFaq] = useState(0);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadFile, setLeadFile] = useState('');
  const [leadAgreed, setLeadAgreed] = useState(true);
  const [leadSent, setLeadSent] = useState(false);

  const handleAddProjectKit = (proj) => {
    if (!proj?.kit) return;
    onAddToCart(proj.kit);
  };

  const activeProjTotalUnits = useMemo(
    () => (activeProj.kit || []).reduce((s, r) => s + (r.qty || 0), 0),
    [activeProj]
  );

  return (
    <div className="space-y-[104px] lg:space-y-[128px] pb-14 animate-fade-up">
      {/* ====================================================== */}
      {/* 01 · ПЕРВЫЙ ЭКРАН (1 КНОПКА + СЛАЙДЕР ЗАЛОВ + 5 КАТЕГОРИЙ) */}
      {/* ====================================================== */}
      <section className="dizio-container pt-6 px-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_470px] gap-8 lg:gap-12 items-center">
          {/* Левая часть: простой оффер + ОДНА целевая кнопка */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#69576F]">
              <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
              <span>Собственное производство мебели</span>
            </div>

            <h1 className="mt-5 text-[36px] sm:text-[44px] lg:text-[48px] font-medium leading-[1.1] tracking-[-0.022em] text-[#3F2B46] max-w-[680px]">
              Мебель для ресторанов, кафе и отелей
            </h1>

            <p className="mt-4 text-[15.5px] leading-[1.52] text-[#69576F] max-w-[540px]">
              Кресла, стулья, диваны и столы на каркасе из массива бука. Делаем под ваш интерьер от 14&nbsp;рабочих дней и доставляем по России и СНГ.
            </p>

            {/* Ровно ОДНА кнопка на первом экране + спокойная текстовая ссылка в Telegram */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Обсудить мебель для вашего зала',
                    subtitle: 'Оставьте телефон — менеджер Максим перезвонит или напишет в Telegram.',
                  })
                }
                className="rounded-full bg-[#6B3CF5] px-8 py-4 text-[14px] font-medium text-white hover:bg-[#5c2ee8] transition shadow-[0_10px_24px_rgba(107,60,245,0.22)]"
              >
                Связаться с менеджером
              </button>

              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[13.5px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition flex items-center gap-1.5"
              >
                <Solar.Telegram className="w-4 h-4 text-[#6B3CF5]" />
                <span>Написать в Telegram</span>
              </a>
            </div>
          </div>

          {/* Правая часть: живой слайдер реализованных проектов */}
          <div className="relative h-[320px] sm:h-[360px] rounded-[20px] overflow-hidden bg-[#3F2B46] group">
            <img
              src={currentHeroProject.image}
              alt={currentHeroProject.title}
              onClick={() => onNavigate({ page: 'project', projectId: currentHeroProject.id })}
              className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#150A19]/85 via-[#150A19]/15 to-transparent" />

            {/* Верхняя плашка и стрелки слайдера */}
            <div className="absolute inset-x-4 top-4 flex items-center justify-between">
              <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                Наши проекты · {heroSlideIdx + 1}/{heroSlides.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setHeroSlideIdx((heroSlideIdx - 1 + heroSlides.length) % heroSlides.length)
                  }
                  aria-label="Предыдущий зал"
                  className="w-8 h-8 rounded-full bg-white/90 text-[#3F2B46] hover:bg-white transition flex items-center justify-center"
                >
                  <Solar.ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHeroSlideIdx((heroSlideIdx + 1) % heroSlides.length)}
                  aria-label="Следующий зал"
                  className="w-8 h-8 rounded-full bg-white/90 text-[#3F2B46] hover:bg-white transition flex items-center justify-center"
                >
                  <Solar.ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Подпись проекта внизу слайда */}
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
              <div>
                <div className="text-[11px] text-white/75">
                  {currentHeroProject.city} · {currentHeroProject.metrics}
                </div>
                <div className="mt-0.5 text-[17px] font-medium leading-[1.25]">
                  {currentHeroProject.title}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: currentHeroProject.id })}
                className="rounded-full bg-white px-3.5 py-1.5 text-[11.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition shrink-0"
              >
                Смотреть зал →
              </button>
            </div>
          </div>
        </div>

        {/* 5 категорий каталога сразу под первым экраном */}
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-[10px]">
          {HERO_CATEGORIES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onNavigate({ page: 'catalog', category: tile.id })}
              className="card-lift group h-[248px] rounded-[24px] bg-[#F6F4F9] p-5 flex flex-col justify-between text-left hover:bg-[#EDE7F5]/75"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[15.5px] font-medium leading-[1.25] text-[#3F2B46]">
                    {tile.label}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#69576F] tabular-nums">
                    {tile.priceFrom}
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition shrink-0">
                  <Solar.ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="my-1 h-[120px] w-full rounded-[16px] overflow-hidden flex items-center justify-center">
                <img
                  src={tile.img}
                  alt={tile.label}
                  className={
                    tile.mode === 'FILL'
                      ? 'w-full h-full object-cover rounded-[14px] transition-transform duration-300 group-hover:scale-[1.04]'
                      : 'w-[116px] h-[116px] object-contain transition-transform duration-300 group-hover:scale-[1.06]'
                  }
                />
              </div>

              <div className="flex items-center justify-between text-[11.5px] text-[#9C90A2]">
                <span>{tile.count}</span>
                <span className="text-[#69576F] opacity-0 group-hover:opacity-100 transition">
                  Открыть
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 02 · ПОПУЛЯРНЫЕ МОДЕЛИ И НАЛИЧИЕ (БЫСТРЫЙ ВХОД В КАТАЛОГ) */}
      {/* ====================================================== */}
      <section id="section-popular" className="dizio-container px-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
            <div>
              <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
                Популярные модели
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#69576F]">
                Наведите на карточку, чтобы полистать ракурсы, или нажмите на кружок цвета для примерки оттенка.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-full bg-white p-1">
                {[
                  { id: 'hits', label: 'Часто берут в залы' },
                  { id: 'new', label: 'Новинки' },
                  { id: 'stock', label: 'В наличии' },
                ].map((tb) => (
                  <button
                    key={tb.id}
                    type="button"
                    onClick={() => setShowcaseTab(tb.id)}
                    className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                      showcaseTab === tb.id
                        ? 'bg-[#3F2B46] text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    {tb.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="rounded-full bg-white px-4 py-2.5 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Весь каталог →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[12px]">
            {showcaseItems.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onChangeProductQty={onChangeProductQty}
                onToast={onToast}
                cart={cart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 03 · МЕБЕЛЬ В ГОТОВЫХ ЗАЛАХ (+ КОМПЛЕКТ ЗАЛА В КОРЗИНУ) */}
      {/* ====================================================== */}
      <section id="section-projects" className="dizio-container px-[10px]">
        <div className="flex flex-wrap items-end justify-between px-3 pb-7 gap-4">
          <div>
            <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
              Мебель в готовых залах
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#69576F]">
              Реальные рестораны, бистро и отели — понравившийся комплект мебели можно сразу добавить в корзину.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="rounded-full bg-[#F6F4F9] px-5 py-2.5 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
            >
              Все проекты →
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setProjIdx((projIdx - 1 + PROJECTS.length) % PROJECTS.length)}
                className="w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                aria-label="Предыдущий проект"
              >
                <Solar.ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setProjIdx((projIdx + 1) % PROJECTS.length)}
                className="w-10 h-10 rounded-full bg-[#3F2B46] text-white hover:bg-[#2d1d33] transition flex items-center justify-center"
                aria-label="Следующий проект"
              >
                <Solar.ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[370px_1fr_280px] gap-[12px] items-stretch">
          {/* Паспорт зала + кнопка «Добавить комплект зала» */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                <span>{activeProj.badge}</span>
                <span className="text-[#9C90A2]">·</span>
                <span>{activeProj.city}</span>
              </div>

              <h3 className="mt-3.5 text-[25px] font-medium leading-[1.2] text-[#3F2B46]">
                {activeProj.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.48] text-[#69576F]">
                {activeProj.summary}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 text-[12.5px]">
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Посадка</span>
                <span className="font-medium text-[#3F2B46] tabular-nums">{activeProj.area}</span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Срок изготовления</span>
                <span className="font-medium text-[#3F2B46] tabular-nums">{activeProj.leadTime}</span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Дизайнер</span>
                <span className="font-medium text-[#3F2B46] text-right">{activeProj.designer}</span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Модели</span>
                <span className="font-medium text-[#3F2B46] text-right max-w-[200px]">
                  {activeProj.modelsText}
                </span>
              </div>

              <div className="pt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleAddProjectKit(activeProj)}
                  className="w-full rounded-full bg-[#6B3CF5] py-3 px-4 text-[12.5px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center justify-center gap-2 tabular-nums"
                >
                  <Solar.Cart className="w-4 h-4" />
                  <span>Добавить комплект зала в корзину ({activeProjTotalUnits}&nbsp;шт.)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
                  className="w-full rounded-full bg-white py-2.5 px-4 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  Подробнее о проекте →
                </button>
              </div>
            </div>
          </div>

          {/* Главное фото зала */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
            className="group relative min-h-[420px] rounded-[24px] overflow-hidden bg-[#F6F4F9] text-left"
          >
            <img
              src={activeProj.image}
              alt={activeProj.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#150A19]/70 to-transparent" />
            <div className="absolute left-5 bottom-5 rounded-full bg-white/95 px-4 py-1.5 text-[12px] font-medium text-[#3F2B46]">
              Открыть фото зала и список мебели →
            </div>
          </button>

          {/* Превью следующего зала */}
          <button
            type="button"
            onClick={() => setProjIdx((projIdx + 1) % PROJECTS.length)}
            className="card-lift group rounded-[24px] bg-[#F6F4F9] p-4 text-left flex flex-col justify-between hover:bg-[#EDE7F5]/70"
          >
            <div>
              <div className="text-[11.5px] font-medium text-[#9C90A2]">
                Следующий проект · {nextProj.num}
              </div>
              <div className="mt-3 h-[286px] w-full rounded-[18px] overflow-hidden bg-white">
                <img
                  src={nextProj.image}
                  alt={nextProj.title}
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="pt-3 px-1">
              <div className="text-[15px] font-medium text-[#3F2B46]">
                {nextProj.shortTitle} · {nextProj.city}
              </div>
              <div className="mt-0.5 text-[12px] text-[#69576F]">{nextProj.metrics}</div>
            </div>
          </button>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 04 · ИЗГОТОВИМ МЕБЕЛЬ ПО ВАШЕМУ ПРОЕКТУ (ПОНЯТНЫЙ БЛОК) */}
      {/* ====================================================== */}
      <section id="section-custom" className="dizio-container px-[10px]">
        <div className="rounded-[24px] bg-[#3F2B46] p-7 sm:p-10 lg:p-12 text-white grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-[11.5px] font-medium text-[#EDE7F5]">
              <span>Индивидуальный заказ и адаптация размеров</span>
            </div>

            <h2 className="mt-4 text-[30px] sm:text-[36px] font-medium leading-[1.16] text-white">
              Изготовим мебель по вашему проекту
            </h2>

            <p className="mt-3.5 text-[15px] leading-[1.52] text-[#D3CED6] max-w-[580px]">
              Если в каталоге не нашлось нужной модели или размера — сделаем диваны, кресла и столы по вашей визуализации, чертежу или фотографии.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  title: 'Нужная длина и радиус',
                  desc: 'Подгоняем диваны и банкетки под стены, ниши и колонны вашего зала.',
                },
                {
                  title: 'Цвет дерева и ткани в тон',
                  desc: 'Подбираем обивку и выкрас бука под ваш пол, столы или барную стойку.',
                },
                {
                  title: 'Расчёт за 1 рабочий день',
                  desc: 'По фото или проекту назовём точную стоимость, расход ткани и срок.',
                },
              ].map((card) => (
                <div key={card.title} className="rounded-[18px] bg-white/10 p-4">
                  <div className="text-[14px] font-medium text-white">{card.title}</div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-[#D3CED6]/90">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Рассчитать мебель по вашему проекту',
                    subtitle: 'Оставьте телефон и при желании прикрепите фото, рендер или план зала.',
                    withFile: true,
                  })
                }
                className="rounded-full bg-[#6B3CF5] px-7 py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Прислать фото или проект
              </button>
              <span className="text-[12.5px] text-[#D3CED6]/80">
                Ответит менеджер {MANAGER_PROFILE.name} вместе с технологом цеха
              </span>
            </div>
          </div>

          {/* Наглядная фото-пара без непонятных технических схем */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-[300px] sm:h-[340px] rounded-[20px] overflow-hidden bg-white/10">
              <img
                src="./images/boucle-wine-corner.jpg"
                alt="Радиусный диван из букле по размерам зала"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/80 via-transparent to-transparent" />
              <div className="absolute left-3.5 right-3.5 bottom-3.5">
                <span className="inline-block rounded-full bg-white/92 px-2.5 py-0.5 text-[10.5px] font-medium text-[#3F2B46]">
                  Радиусные диваны
                </span>
                <div className="mt-1.5 text-[12px] text-white/95 leading-[1.35]">
                  По лекалам стен и эркеров из любого букле и велюра
                </div>
              </div>
            </div>

            <div className="relative h-[300px] sm:h-[340px] rounded-[20px] overflow-hidden bg-white/10">
              <img
                src="./images/evening-restaurant-candle.jpg"
                alt="Кресло и стол в вечернем зале ресторана"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/80 via-transparent to-transparent" />
              <div className="absolute left-3.5 right-3.5 bottom-3.5">
                <span className="inline-block rounded-full bg-white/92 px-2.5 py-0.5 text-[10.5px] font-medium text-[#3F2B46]">
                  Кресла и столы в зал
                </span>
                <div className="mt-1.5 text-[12px] text-white/95 leading-[1.35]">
                  В один заказ и один цвет вместе со стандартными моделями
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 05 · ВИЗУАЛЬНОЕ ОБЪЯСНЕНИЕ 3 КАТЕГОРИЙ ТКАНЕЙ И 4 ЦВЕТОВ БУКА */}
      {/* ====================================================== */}
      <section id="section-fabrics" className="dizio-container px-[10px]">
        <div className="rounded-[24px] bg-[#F6F4F9] p-6 sm:p-9 lg:p-11">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
                Ткани и цвета массива бука
              </h2>
              <p className="mt-2 text-[14px] text-[#69576F] max-w-[660px]">
                Деревянный каркас и его тонировка уже входят в стоимость. Цена модели меняется только от выбранной ткани — посмотрите разницу вблизи на примере{' '}
                <span className="font-medium text-[#3F2B46]">{demoModel.name.toLowerCase()}</span>:
              </p>
            </div>

            {/* Переключатель модели для живого сравнения цен */}
            <div className="flex items-center gap-1 rounded-full bg-white p-1">
              {['lilia', 'nora', 'alto'].map((mId) => {
                const m = PRODUCTS.find((p) => p.id === mId);
                if (!m) return null;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDemoModelId(m.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition ${
                      demoModelId === m.id
                        ? 'bg-[#3F2B46] text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 крупные визуальные карточки с макро-фото фактур */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[12px]">
            {FABRIC_TIERS.map((tier) => {
              const isAct = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTierId(tier.id)}
                  className={`rounded-[22px] p-4 text-left transition flex flex-col justify-between ${
                    isAct
                      ? 'bg-[#3F2B46] text-white shadow-[0_16px_36px_rgba(63,43,70,0.16)]'
                      : 'bg-white text-[#3F2B46] hover:bg-[#FAF9FC]'
                  }`}
                >
                  <div>
                    {/* Крупное фото фактуры глазами */}
                    <div className="relative h-[184px] w-full rounded-[16px] overflow-hidden">
                      <img
                        src={tier.macroImage}
                        alt={tier.label}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.04]"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                        {tier.label}
                      </span>
                      <span className="absolute left-3 bottom-3 rounded-full bg-[#150A19]/75 px-3 py-1 text-[11px] text-white">
                        {tier.visualTag}
                      </span>
                    </div>

                    <div className="mt-4 px-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[12px] text-[#9C90A2]">
                          {demoModel.name}:
                        </span>
                        <span className="text-[22px] font-medium tabular-nums">
                          {formatRub(demoModel.prices[tier.id])}
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-[16px] font-medium leading-[1.3]">
                        {tier.headline}
                      </h3>
                      <p
                        className={`mt-1.5 text-[12.5px] leading-[1.48] ${
                          isAct ? 'text-[#D3CED6]' : 'text-[#69576F]'
                        }`}
                      >
                        {tier.desc}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-4 pt-3 px-1 flex items-center justify-between text-[11.5px] ${
                      isAct
                        ? 'border-t border-white/15 text-[#EDE7F5]'
                        : 'hairline-t text-[#69576F]'
                    }`}
                  >
                    <span>Стоимость ткани: {tier.pricePerMeter}</span>
                    <span className="font-medium">{isAct ? 'Выбрано' : 'Сравнить'}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 4 базовых цвета массива бука — с РЕАЛЬНОЙ сменой крупного фото узла дерева */}
          <div className="mt-5 rounded-[22px] bg-white p-6 lg:p-7 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-6 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-[20px] font-medium text-[#3F2B46]">
                  4 цвета массива бука — без доплаты
                </h3>
                <span className="rounded-full bg-[#EDE7F5] px-3 py-1 text-[11px] font-medium text-[#3F2B46]">
                  Входит в цену модели
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-[#69576F]">
                Нажмите на оттенок дерева, чтобы посмотреть, как выглядит готовый каркас и лаковое покрытие вблизи.
              </p>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {BEECH_STAINS.map((st) => {
                  const isSel = st.id === selectedStainId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStainId(st.id)}
                      className={`rounded-[16px] p-3.5 text-left transition ${
                        isSel
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                      }`}
                    >
                      <span
                        className={`block w-9 h-9 rounded-full ${
                          isSel ? 'ring-2 ring-white/80' : ''
                        }`}
                        style={{ backgroundColor: st.hex }}
                      />
                      <div className="mt-2.5 text-[13px] font-medium leading-[1.25]">
                        {st.name}
                      </div>
                      <div
                        className={`mt-0.5 text-[11px] ${
                          isSel ? 'text-[#D3CED6]' : 'text-[#69576F]'
                        }`}
                      >
                        0&nbsp;₽ к цене
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 text-[13px] text-[#69576F] leading-[1.48]">
                <span className="font-medium text-[#3F2B46]">{activeStain.name}:</span>{' '}
                {activeStain.desc}
              </div>
            </div>

            {/* Живое фото выбранного выкраса дерева */}
            <div className="relative h-[236px] rounded-[18px] overflow-hidden bg-[#F6F4F9]">
              <img
                key={activeStain.id}
                src={activeStain.image}
                alt={activeStain.name}
                className="w-full h-full object-cover animate-fade-up"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#150A19]/75 to-transparent" />
              <div className="absolute left-4 bottom-3.5 right-4 flex items-center justify-between text-white">
                <div>
                  <div className="text-[13px] font-medium">{activeStain.name}</div>
                  <div className="text-[11px] text-white/80">{activeStain.finish}</div>
                </div>
                <span
                  className="w-6 h-6 rounded-full ring-2 ring-white/80 shrink-0"
                  style={{ backgroundColor: activeStain.hex }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 06 · ДЛЯ ДИЗАЙНЕРОВ, КОМПЛЕКТАТОРОВ И ВЛАДЕЛЬЦЕВ        */}
      {/* ====================================================== */}
      <section id="section-roles" className="dizio-container px-[10px]">
        <div className="flex flex-wrap items-end justify-between px-3 pb-7 gap-4">
          <div>
            <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
              С кем мы работаем
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#69576F]">
              Понятные условия для дизайнеров интерьера, комплектаторов и владельцев заведений.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-[#F6F4F9] p-1.5">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveRoleId(r.id)}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition ${
                  activeRoleId === r.id
                    ? 'bg-[#3F2B46] text-white'
                    : 'text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {ROLES.filter((r) => r.id === activeRoleId).map((role) => (
          <div
            key={role.id}
            className="rounded-[24px] bg-[#F6F4F9] p-7 sm:p-9 lg:p-10 animate-fade-up"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 hairline-b">
              <h3 className="text-[22px] sm:text-[25px] font-medium leading-[1.25] text-[#3F2B46] max-w-[720px]">
                {role.headline}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate(role.ctaRoute)}
                className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition"
              >
                {role.ctaLabel}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {role.points.map(([title, desc], idx) => (
                <div key={title} className="rounded-[20px] bg-white p-5">
                  <div className="text-[11px] font-medium text-[#6B3CF5] tabular-nums">
                    0{idx + 1}
                  </div>
                  <div className="mt-2 text-[15px] font-medium text-[#3F2B46] leading-[1.3]">
                    {title}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.48] text-[#69576F]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ====================================================== */}
      {/* 07 · КАК ПРОХОДИТ ЗАКАЗ (4 ПРОСТЫХ ШАГА)               */}
      {/* ====================================================== */}
      <section id="section-steps" className="dizio-container px-[10px]">
        <div className="px-3 pb-7">
          <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
            Как проходит заказ
          </h2>
          <p className="mt-1.5 text-[13.5px] text-[#69576F]">
            Фиксируем дату отгрузки в договоре и присылаем фото готовой мебели из цеха перед отправкой.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
          {ORDER_STEPS.map((st) => (
            <div
              key={st.num}
              className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between min-h-[224px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-[#6B3CF5]">
                    {st.time}
                  </span>
                  <span className="text-[12px] font-medium text-[#9C90A2] tabular-nums">
                    {st.num}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-medium leading-[1.28] text-[#3F2B46]">
                  {st.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.48] text-[#69576F]">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 08 · ЧАСТЫЕ ВОПРОСЫ + ПРОСТАЯ ФОРМА СВЯЗИ              */}
      {/* ====================================================== */}
      <section id="section-faq" className="dizio-container px-[10px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_450px] gap-8 items-start">
          {/* Частые вопросы */}
          <div>
            <div className="px-3 pb-6">
              <h2 className="text-[28px] sm:text-[32px] font-medium leading-[1.18] text-[#3F2B46]">
                Частые вопросы
              </h2>
            </div>

            <div className="space-y-1">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.num}
                    className={`transition-all ${
                      isOpen
                        ? 'rounded-[20px] bg-[#F6F4F9] px-6 py-5 my-1.5'
                        : 'hairline-b px-6 py-5'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between text-left gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-[11.5px] font-medium tabular-nums ${
                            isOpen ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="text-[15.5px] font-medium text-[#3F2B46]">
                          {item.q}
                        </span>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          isOpen ? 'bg-white text-[#3F2B46]' : 'bg-[#F6F4F9] text-[#3F2B46]'
                        }`}
                      >
                        {isOpen ? (
                          <Solar.Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Solar.Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 pl-[32px] pr-4 text-[13.5px] leading-[1.52] text-[#69576F] animate-fade-up">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Простая карточка связи с менеджером */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-7 space-y-5">
            <div className="rounded-[20px] bg-[#3F2B46] p-6 text-white">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center text-[15px] font-medium text-white shrink-0">
                  {MANAGER_PROFILE.avatarInitials}
                </div>
                <div>
                  <div className="text-[16px] font-medium text-white">
                    {MANAGER_PROFILE.fullName}
                  </div>
                  <div className="text-[12px] text-[#D3CED6]/85">{MANAGER_PROFILE.hours}</div>
                </div>
              </div>

              <p className="mt-3.5 text-[13px] leading-[1.48] text-[#D3CED6]/95">
                Помогу подобрать мебель под зал, пришлю образцы тканей и посчитаю заказ.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={MANAGER_PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#6B3CF5] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-1.5"
                >
                  <Solar.Telegram className="w-3.5 h-3.5" />
                  <span>Написать в Telegram</span>
                </a>
                <a
                  href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="rounded-full bg-white/14 px-4 py-2.5 text-[12px] font-medium text-white hover:bg-white/22 transition tabular-nums"
                >
                  {MANAGER_PROFILE.phone}
                </a>
              </div>
            </div>

            {leadSent ? (
              <div className="rounded-[20px] bg-white p-6 text-center animate-fade-up">
                <div className="mx-auto w-11 h-11 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
                  <Solar.CheckCircle className="w-5 h-5" />
                </div>
                <div className="mt-3 text-[17px] font-medium text-[#3F2B46]">
                  Заявка отправлена
                </div>
                <p className="mt-1.5 text-[13px] text-[#69576F]">
                  {MANAGER_PROFILE.name} свяжется с вами в рабочее время.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLeadSent(false);
                    setLeadName('');
                    setLeadPhone('');
                    setLeadFile('');
                  }}
                  className="mt-4 rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46]"
                >
                  Отправить ещё раз
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!leadAgreed) return;
                  setLeadSent(true);
                  if (onToast) onToast(`Заявка отправлена менеджеру ${MANAGER_PROFILE.name}`);
                }}
                className="rounded-[20px] bg-white p-6 space-y-3"
              >
                <div className="text-[17px] font-medium text-[#3F2B46]">
                  Оставить телефон для расчёта
                </div>

                <input
                  required
                  type="text"
                  value={leadName}
                  onChange={(e) => setLeadName(e.target.value)}
                  placeholder="Ваше имя"
                  className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13.5px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />

                <input
                  required
                  type="tel"
                  value={leadPhone}
                  onChange={(e) => setLeadPhone(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13.5px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none tabular-nums"
                />

                <label className="inline-flex items-center gap-2 rounded-full bg-[#F6F4F9] px-3.5 py-2 text-[11.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition cursor-pointer">
                  <Solar.Upload className="w-3.5 h-3.5 text-[#6B3CF5]" />
                  <span className="truncate max-w-[260px]">
                    {leadFile || 'Прикрепить проект или список (необязательно)'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setLeadFile(e.target.files?.[0]?.name || '')}
                  />
                </label>

                <label className="pt-1 flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={leadAgreed}
                    onChange={(e) => setLeadAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#6B3CF5] w-4 h-4"
                  />
                  <span className="text-[11.5px] text-[#69576F]">
                    Согласен на обработку персональных данных
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!leadAgreed}
                  className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] disabled:opacity-50 transition"
                >
                  Отправить
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
