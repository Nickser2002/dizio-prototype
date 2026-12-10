import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  PROJECTS,
  HERO_CATEGORIES,
  FABRIC_TIERS,
  FABRIC_SWATCHES,
  BEECH_STAINS,
  FACTORY_TECH_FACTS,
  ROLES,
  ORDER_STEPS,
  PODCAST_EPISODES,
  VIDEO_REVIEWS,
  FAQS,
  MANAGER_PROFILE,
  SOCIAL_LINKS,
  formatRub,
  formatPrice,
} from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

function QuickShowcaseCard({
  item,
  onNavigate,
  onAddToCart,
  favorites = [],
  onToggleFavorite,
}) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [fabricCat, setFabricCat] = useState(2);

  const angles = item.angles || item.gallery || [item.image];
  const activeImg = angles[angleIdx] || item.image;
  const isFav = favorites.includes(item.id);
  const currentPrice = item.prices[fabricCat];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const idx = Math.min(angles.length - 1, Math.floor(relX * angles.length));
    if (idx !== angleIdx) setAngleIdx(idx);
  };

  return (
    <div className="rounded-[24px] bg-white p-3.5 flex flex-col justify-between transition hover:shadow-[0_14px_34px_rgba(63,43,70,0.06)]">
      <div>
        {/* 4-Angle Hover Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setAngleIdx(0)}
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="group relative h-[264px] w-full rounded-[18px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center cursor-pointer"
        >
          {/* Top Badges */}
          <div className="absolute left-3 top-3 z-10 flex flex-wrap items-center gap-1.5">
            {item.isNew && (
              <span className="rounded-full bg-[#6B3CF5] px-2.5 py-0.5 text-[10px] font-medium text-white">
                NEW
              </span>
            )}
            {item.stockQty > 0 ? (
              <span className="rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-medium text-[#3F2B46] tabular-nums">
                В наличии {item.stockQty} шт.
              </span>
            ) : (
              <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-medium text-[#69576F] tabular-nums">
                Под заказ · {item.leadDays} дн.
              </span>
            )}
          </div>

          {/* Favorite Heart */}
          {onToggleFavorite && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(item.id);
              }}
              aria-label="В избранное"
              className={`absolute right-3 top-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition ${
                isFav
                  ? 'bg-[#6B3CF5] text-white'
                  : 'bg-white/90 text-[#69576F] hover:text-[#3F2B46]'
              }`}
            >
              <Solar.Heart className="w-3.5 h-3.5" />
            </button>
          )}

          <img
            src={activeImg}
            alt={item.name}
            className={
              angleIdx === 0 && item.mode !== 'FILL'
                ? 'w-[196px] h-[196px] object-contain transition-transform duration-300 group-hover:scale-[1.03]'
                : 'w-full h-full object-cover'
            }
          />

          {/* Angle Label + 4-Segment Scrubber */}
          <div className="absolute inset-x-3 bottom-2.5 z-10 flex flex-col gap-1.5">
            <div className="self-start rounded-full bg-[#150A19]/65 px-2.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition">
              Ракурс {angleIdx + 1}/4 · {item.angleLabels?.[angleIdx] || 'Вид'}
            </div>
            <div className="grid grid-cols-4 gap-1">
              {angles.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAngleIdx(i);
                  }}
                  aria-label={`Ракурс ${i + 1}`}
                  className={`h-[3px] rounded-full transition ${
                    angleIdx === i ? 'bg-[#6B3CF5]' : 'bg-[#3F2B46]/20 hover:bg-[#3F2B46]/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Title & Price */}
        <div className="mt-3.5 px-1 flex items-baseline justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'product', productId: item.id })}
            className="text-[14px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
          >
            {item.name}
          </button>
          <span className="text-[14px] font-medium text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(currentPrice)}
          </span>
        </div>

        <div className="mt-1 px-1 flex items-center justify-between text-[11px] text-[#9C90A2]">
          <span>{item.dims}</span>
          <span>{fabricCat} кат.</span>
        </div>

        {/* Live Swatches & Fabric Tier Switch */}
        <div className="mt-3 px-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {item.swatches.map((hex, i) => (
              <button
                key={hex}
                type="button"
                onMouseEnter={() => {
                  setSwatchIdx(i);
                  setFabricCat((i % 3) + 1);
                }}
                onClick={() => {
                  setSwatchIdx(i);
                  setFabricCat((i % 3) + 1);
                }}
                title={item.swatchNames?.[i] || 'Оттенок'}
                className={`w-4 h-4 rounded-full transition ${
                  swatchIdx === i ? 'ring-2 ring-[#6B3CF5] ring-offset-1 ring-offset-white' : ''
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full bg-[#F6F4F9] p-0.5 text-[10px]">
            {[1, 2, 3].map((catNum) => (
              <button
                key={catNum}
                type="button"
                onClick={() => setFabricCat(catNum)}
                className={`rounded-full px-2 py-0.5 transition tabular-nums ${
                  fabricCat === catNum
                    ? 'bg-[#3F2B46] text-white font-medium'
                    : 'text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                {catNum}к
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Direct Add to Cart */}
      <div className="mt-3.5 pt-3 hairline-t flex items-center gap-2">
        <button
          type="button"
          onClick={() =>
            onAddToCart({
              productId: item.id,
              fabricCat,
              swatchName: item.swatchNames?.[swatchIdx] || 'Базовый тон',
              swatchHex: item.swatches?.[swatchIdx] || '#ECE7DF',
              qty: 1,
            })
          }
          className="flex-1 rounded-full bg-[#F6F4F9] py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center gap-1.5"
        >
          <Solar.Plus className="w-3.5 h-3.5" />
          <span>В корзину</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'product', productId: item.id })}
          className="rounded-full bg-[#F6F4F9] px-3 py-2.5 text-[12px] text-[#69576F] hover:text-[#3F2B46] transition"
          aria-label="Открыть карточку"
        >
          <Solar.ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function SprintSectionBadge({ show, num, label, extra }) {
  if (!show) return null;
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 text-[11.5px]">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7F4EE] px-3 py-1 font-medium text-[#1F6A4C]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1F6A4C]" />
        <span>Спринт 1 · Входит в базовую версию (156 000 ₽)</span>
      </span>
      <span className="text-[#69576F]">
        Блок {num} — {label}
      </span>
      {extra && (
        <span className="rounded-full bg-[#EFE9FE] px-2.5 py-1 font-medium text-[#6B3CF5]">
          {extra}
        </span>
      )}
    </div>
  );
}

export default function HomePage({
  onNavigate,
  onAddToCart,
  onOpenManager,
  onOpenMediaModal,
  onToast,
  favorites = [],
  onToggleFavorite,
  showSprintScope = true,
}) {
  // Block 02 Projects Slider
  const sliderProjects = PROJECTS.slice(0, 4);
  const [projIdx, setProjIdx] = useState(0);
  const activeProj = sliderProjects[projIdx];
  const nextProj = sliderProjects[(projIdx + 1) % sliderProjects.length];

  // Block 03 Quick Cart Showcase Tabs
  const [showcaseTab, setShowcaseTab] = useState('hits'); // 'hits' | 'new' | 'stock'
  const showcaseItems = useMemo(() => {
    if (showcaseTab === 'new') return PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    if (showcaseTab === 'stock') return PRODUCTS.filter((p) => p.stockQty >= 10).slice(0, 4);
    return PRODUCTS.filter((p) => p.isHit).slice(0, 4);
  }, [showcaseTab]);

  // Block 05 Roles Accordion
  const [activeRoleId, setActiveRoleId] = useState('designer');

  // Block 06 Honest Economy of 3 Fabric Tiers
  const [activeTierId, setActiveTierId] = useState(2);
  const [demoModelId, setDemoModelId] = useState('lilia');
  const [selectedStainId, setSelectedStainId] = useState('natural');
  const demoModel = PRODUCTS.find((p) => p.id === demoModelId) || PRODUCTS[0];
  const tierSwatches = FABRIC_SWATCHES.filter((s) => s.catId === activeTierId).slice(0, 6);

  // Block 08 Steps
  const [activeStepIdx, setActiveStepIdx] = useState(2);

  // Block 10 FAQ & Simple 3-Field Form
  const [openFaq, setOpenFaq] = useState(0);
  const [leadName, setLeadName] = useState('');
  const [leadContact, setLeadContact] = useState('');
  const [leadComment, setLeadComment] = useState('');
  const [leadFile, setLeadFile] = useState('');
  const [leadSent, setLeadSent] = useState(false);

  return (
    <div className="space-y-[116px] pb-12 animate-fade-up">
      {/* ====================================================== */}
      {/* 01 · HERO + OBVIOUS 6-CATEGORY GRID                    */}
      {/* ====================================================== */}
      <section className="dizio-container pt-8 px-[10px]">
        <SprintSectionBadge
          show={showSprintScope}
          num="01"
          label="Первый экран и сетка категорий каталога"
          extra="Кнопка «Личный кабинет» в шапке ведёт в сервис Dizio Studio (Спринт 4)"
        />
        <div className="rounded-[24px] bg-[#F6F4F9] p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46]">
              <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
              <span>Фабрика контрактной мебели для HoReCa · счёт с НДС 20%</span>
            </div>

            <h1 className="mt-5 text-[40px] lg:text-[46px] font-medium leading-[1.12] tracking-[-0.02em] text-[#3F2B46] max-w-[780px]">
              Мягкая мебель и столы для ресторанов, кафе и отелей
            </h1>

            <p className="mt-4 text-[15px] leading-[1.5] text-[#69576F] max-w-[650px]">
              Серийные модели со складским заделом каркасов из бука и адаптация под планировку зала. Открытые цены по 3 категориям контрактных тканей, сбор комплектации в корзину и фиксация даты отгрузки в договоре.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="rounded-full bg-[#6B3CF5] px-7 py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-2"
              >
                <span>Перейти в каталог</span>
                <Solar.ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenManager({ contextNote: 'Запрос расчёта комплектации с первого экрана' })
                }
                className="rounded-full bg-[#3F2B46] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
              >
                <Solar.Chat className="w-4 h-4" />
                <span>Написать проектному менеджеру</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections' })}
                className="rounded-full bg-white px-5 py-3.5 text-[13px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Готовые подборки залов →
              </button>
            </div>
          </div>

          {/* Right Hero Venue Proof Card */}
          <div className="relative h-[300px] rounded-[20px] overflow-hidden bg-[#3F2B46]">
            <img
              src="./images/interior-evening-lounge.jpg"
              alt="Зал ресторана с мебелью Dizio"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/80 via-[#150A19]/20 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
              <div>
                <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]">
                  РЕАЛЬНАЯ ПОСАДКА · МОСКВА
                </div>
                <div className="mt-1 text-[16px] font-medium">
                  Ресторан «Терраса» · 120 мест за 24 рабочих дня
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: 'terrace' })}
                className="rounded-full bg-white/92 px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-white transition shrink-0"
              >
                Кейс →
              </button>
            </div>
          </div>
        </div>

        {/* Obvious 6-Category Grid */}
        <div className="mt-4">
          <div className="px-3 py-2 flex items-center justify-between text-[11px] text-[#9C90A2]">
            <span className="font-medium tracking-[0.04em]">6 КАТЕГОРИЙ СЕРИЙНОГО КАТАЛОГА</span>
            <span>Нажмите на раздел, чтобы выбрать обивку и собрать позиции в корзину</span>
          </div>

          <div className="mt-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[10px]">
            {HERO_CATEGORIES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: tile.id })}
                className="group h-[238px] rounded-[24px] bg-[#F6F4F9] p-4 flex flex-col justify-between text-left transition hover:bg-[#EDE7F5]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[14px] font-medium leading-[1.25] text-[#3F2B46]">
                      {tile.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#69576F]">{tile.count}</div>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition shrink-0">
                    <Solar.ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="my-2 h-[112px] w-full rounded-[16px] overflow-hidden flex items-center justify-center">
                  <img
                    src={tile.img}
                    alt={tile.label}
                    className={
                      tile.mode === 'FILL'
                        ? 'w-full h-full object-cover rounded-[14px] transition-transform duration-300 group-hover:scale-[1.04]'
                        : 'w-[106px] h-[106px] object-contain transition-transform duration-300 group-hover:scale-[1.06]'
                    }
                  />
                </div>

                <div className="text-[11px] text-[#9C90A2] truncate">{tile.note}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 02 · WHOLE VENUE PROJECTS IN HALLS                     */}
      {/* ====================================================== */}
      <section id="section-projects" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="02" label="Цельные проекты в открытых залах" />
        <div className="flex flex-wrap items-end justify-between px-4 pb-7 gap-4">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              02 · ЦЕЛЬНЫЕ ПРОЕКТЫ В ЗАЛАХ (ОТ 48 ДО 120 МЕСТ)
            </div>
            <div className="mt-1.5 flex items-baseline gap-3">
              <h2 className="text-[32px] font-medium text-[#3F2B46]">Реализованные объекты</h2>
              <span className="text-[16px] text-[#9C90A2] tabular-nums">10 залов</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'map' })}
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
            >
              <Solar.MapPin className="w-3.5 h-3.5 text-[#6B3CF5]" />
              <span>Карта объектов по РФ</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'projects' })}
              className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
            >
              Все проекты →
            </button>

            <div className="flex items-center gap-1.5 ml-2">
              <button
                type="button"
                onClick={() =>
                  setProjIdx((projIdx - 1 + sliderProjects.length) % sliderProjects.length)
                }
                className="w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                aria-label="Предыдущий проект"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setProjIdx((projIdx + 1) % sliderProjects.length)}
                className="w-9 h-9 rounded-full bg-[#3F2B46] text-white hover:bg-[#2d1d33] transition flex items-center justify-center"
                aria-label="Следующий проект"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr_290px] gap-[12px] items-stretch">
          {/* Col 1: Passport with Designer Credit */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-medium text-[#6B3CF5]">
                {activeProj.num} · {activeProj.badge.toUpperCase()} · {activeProj.city.toUpperCase()}
              </div>
              <h3 className="mt-2 text-[26px] font-medium text-[#3F2B46]">{activeProj.title}</h3>
              <p className="mt-2.5 text-[13px] leading-[1.45] text-[#69576F]">
                {activeProj.summary}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 text-[12px]">
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Площадь и посадка</span>
                <span className="font-medium text-[#3F2B46] text-right tabular-nums">
                  {activeProj.area}
                </span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Срок по договору</span>
                <span className="font-medium text-[#3F2B46] text-right tabular-nums">
                  {activeProj.leadTime}
                </span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Автор проекта</span>
                <span className="font-medium text-[#3F2B46] text-right">
                  {activeProj.designer}
                </span>
              </div>
              <div className="hairline-t pt-2.5 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Комплектация</span>
                <span className="font-medium text-[#3F2B46] text-right max-w-[190px]">
                  {activeProj.modelsText}
                </span>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
                  className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
                >
                  Открыть кейс зала →
                </button>
              </div>
            </div>
          </div>

          {/* Col 2: Main Hall Photo */}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'project', projectId: activeProj.id })}
            className="group relative min-h-[440px] rounded-[24px] overflow-hidden bg-[#F6F4F9] text-left"
          >
            <img
              src={activeProj.image}
              alt={activeProj.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute left-5 bottom-5 rounded-full bg-white/92 px-4 py-1.5 text-[11px] font-medium text-[#3F2B46]">
              Рендер проекта → реальный зал и прямая речь дизайнера внутри кейса
            </div>
          </button>

          {/* Col 3: Next Venue Card */}
          <button
            type="button"
            onClick={() => setProjIdx((projIdx + 1) % sliderProjects.length)}
            className="group rounded-[24px] bg-[#F6F4F9] p-4 text-left flex flex-col justify-between hover:bg-[#EDE7F5] transition"
          >
            <div>
              <div className="text-[11px] font-medium text-[#9C90A2]">
                Следующий зал · {nextProj.num}
              </div>
              <div className="mt-3 h-[280px] w-full rounded-[18px] overflow-hidden bg-white">
                <img
                  src={nextProj.image}
                  alt={nextProj.title}
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
            <div className="pt-3 px-1">
              <div className="text-[15px] font-medium text-[#3F2B46]">
                {nextProj.title} · {nextProj.city}
              </div>
              <div className="mt-0.5 text-[12px] text-[#69576F]">{nextProj.metrics}</div>
              <div className="mt-1 text-[11px] text-[#9C90A2] truncate">{nextProj.designer}</div>
            </div>
          </button>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 03 · QUICK CART SHOWCASE (REPLACES REMOVED 3D BLOCK)   */}
      {/* ====================================================== */}
      <section id="section-quick-cart" className="dizio-container px-[10px]">
        <SprintSectionBadge
          show={showSprintScope}
          num="03"
          label="Живая витрина хитов и быстрый сбор в корзину (замена 3D-студии)"
          extra="Раздел «Готовые подборки залов» → Спринт 2"
        />
        <div className="rounded-[24px] bg-[#F6F4F9] p-7 lg:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
            <div>
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#6B3CF5]">
                03 · БЫСТРЫЙ СБОР КОМПЛЕКТАЦИИ В КОРЗИНУ
              </div>
              <h2 className="mt-1.5 text-[30px] font-medium leading-[1.2] text-[#3F2B46]">
                Хиты залов, новинки и складской задел
              </h2>
              <p className="mt-1.5 text-[13px] text-[#69576F]">
                Наведите на карточку для просмотра 4 ракурсов, переключите обивку и соберите несколько позиций в единый счёт с НДС 20%.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1.5 rounded-full bg-white p-1.5">
              {[
                { id: 'hits', label: 'Хиты залов' },
                { id: 'new', label: 'Новинки NEW' },
                { id: 'stock', label: 'В наличии на складе' },
              ].map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setShowcaseTab(tb.id)}
                  className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
                    showcaseTab === tb.id
                      ? 'bg-[#3F2B46] text-white'
                      : 'text-[#69576F] hover:text-[#3F2B46]'
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Live Interactive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[10px]">
            {showcaseItems.map((item) => (
              <QuickShowcaseCard
                key={item.id}
                item={item}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          {/* Bottom Strip -> Collections & Full Catalog & Designers 3D */}
          <div className="mt-6 pt-5 hairline-t flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections' })}
                className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
              >
                <Solar.Layers className="w-3.5 h-3.5" />
                <span>Или выберите готовую подборку зала под ключ →</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'designers' })}
                className="rounded-full bg-white px-4 py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                3D-библиотека (3ds Max / OBJ) переехала в раздел «Дизайнерам» →
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
              className="text-[12px] font-medium text-[#6B3CF5] underline underline-offset-4"
            >
              Открыть весь каталог · 73 модели →
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 04 · REWORKED CUSTOM ADAPTATION (NO QUIZ / NO UPLOAD)  */}
      {/* ====================================================== */}
      <section id="section-custom" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="04" label="Адаптация и нестандарт по эскизу через менеджера" />
        <div className="grid grid-cols-1 lg:grid-cols-[540px_1fr] gap-[10px]">
          {/* Left Visual: Sketch / Render -> Real Item in Hall */}
          <div className="rounded-[24px] bg-[#3F2B46] p-7 text-white flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]/80">
                04 · АДАПТАЦИЯ И НЕСТАНДАРТ ПО ПРОЕКТУ
              </div>
              <h3 className="mt-2 text-[22px] font-medium leading-[1.25]">
                Эскиз или рендер дизайнера → готовое изделие в открытом зале
              </h3>
            </div>

            <div className="my-6 grid grid-cols-2 gap-3">
              {/* Step A: Blueprint / Sketch */}
              <div className="rounded-[18px] bg-white/10 p-4 flex flex-col justify-between h-[210px]">
                <span className="self-start rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-medium text-[#D3CED6]">
                  1 · Эскиз / чертёж зала
                </span>
                <svg viewBox="0 0 220 110" className="w-full h-[108px]" fill="none">
                  <path
                    d="M24 84 C24 42, 68 24, 110 24 C152 24, 196 42, 196 84"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M38 84 C38 52, 74 38, 110 38 C146 38, 182 52, 182 84 Z"
                    stroke="#EDE7F5"
                    strokeWidth="1.5"
                  />
                  <line x1="20" y1="96" x2="200" y2="96" stroke="#D3CED6" strokeOpacity="0.45" />
                  <text x="72" y="74" fill="#EDE7F5" fontSize="10" fontFamily="Inter">
                    R = 2 400 мм · шаг 100 мм
                  </text>
                </svg>
                <div className="text-[11px] text-[#D3CED6]/85">
                  Согласуем узел посадки, угол наклона спинки и расход ткани
                </div>
              </div>

              {/* Step B: Finished Venue Item */}
              <div className="relative rounded-[18px] overflow-hidden h-[210px]">
                <img
                  src="./images/sofa-channel-tuft.jpg"
                  alt="Готовый радиусный диван в зале"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/80 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium text-[#3F2B46]">
                  2 · Готовая партия в зале
                </span>
                <div className="absolute left-3 right-3 bottom-3 text-[11px] text-white">
                  Сборка на производстве, проверка ОТК и монтаж по зонам
                </div>
              </div>
            </div>

            <div className="text-[12px] text-[#D3CED6]/75">
              Серийная база идёт в общий счёт, а нестандартные позиции просчитывает конструкторский отдел вместе с менеджером.
            </div>
          </div>

          {/* Right 3 Scenarios + Single Direct Telegram CTA */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-[30px] font-medium leading-[1.2] text-[#3F2B46]">
                Нет нужной модели в каталоге — адаптируем серийную или изготовим под ваш зал
              </h2>
              <p className="mt-3 text-[14px] leading-[1.5] text-[#69576F] max-w-[640px]">
                Без длинных анкет на сайте: пришлите кадр из визуализации или план расстановки проектному менеджеру в Telegram, и мы скажем, что выгоднее адаптировать из серии, а что собрать с нуля.
              </p>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    num: '01',
                    title: 'Адаптация размеров под посадку',
                    desc: 'Меняем длину диванов с шагом 100 мм, корректируем высоту спинки и глубину сиденья под формат столов.',
                  },
                  {
                    num: '02',
                    title: 'Радиусные диваны и банкетки',
                    desc: 'Изготавливаем пристенные и островные секции по лекалам стен, ниш и колонн вашего помещения.',
                  },
                  {
                    num: '03',
                    title: 'Выкрас массива бука в тон проекта',
                    desc: 'Подбираем тонировку букового каркаса под ваш образец шпона, паркета или стойки бара.',
                  },
                ].map((sc) => (
                  <div key={sc.num} className="rounded-[18px] bg-white p-5">
                    <div className="text-[11px] font-medium text-[#6B3CF5]">{sc.num}</div>
                    <div className="mt-2 text-[14px] font-medium text-[#3F2B46] leading-[1.3]">
                      {sc.title}
                    </div>
                    <p className="mt-2 text-[12px] text-[#69576F] leading-[1.45]">{sc.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 hairline-t flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    channel: 'telegram',
                    contextNote: 'Обсудить нестандартную модель / адаптацию размеров по проекту',
                  })
                }
                className="rounded-full bg-[#6B3CF5] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-2"
              >
                <Solar.Chat className="w-4 h-4" />
                <span>Обсудить нестандарт с менеджером в Telegram</span>
              </button>
              <span className="text-[12px] text-[#69576F]">
                Менеджер {MANAGER_PROFILE.shortName} · подключит технолога цеха к диалогу
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 05 · THREE ROLES — SHARPLY DIFFERENTIATED BENEFITS     */}
      {/* ====================================================== */}
      <section id="section-roles" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="05" label="Один процесс для дизайнера, комплектатора и владельца" />
        <div className="flex flex-wrap items-end justify-between px-4 pb-7 gap-4">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              05 · ДЛЯ КОМАНДЫ ПРОЕКТА
            </div>
            <h2 className="mt-1.5 text-[32px] font-medium leading-[1.2] text-[#3F2B46]">
              Один процесс — спокойствие для 3 ролей
            </h2>
          </div>
          <div className="text-[12px] text-[#9C90A2]">
            Нажмите на роль, чтобы открыть рабочие условия и профильный раздел
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-[10px] lg:h-[430px]">
          {ROLES.map((role) => {
            const isOpen = role.id === activeRoleId;
            return (
              <div
                key={role.id}
                onClick={() => !isOpen && setActiveRoleId(role.id)}
                className={`rounded-[24px] transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                  isOpen
                    ? 'lg:flex-[3.2] bg-[#F6F4F9] p-8 cursor-default'
                    : 'lg:flex-1 bg-[#F6F4F9]/60 hover:bg-[#F6F4F9] p-7 cursor-pointer'
                }`}
              >
                {isOpen ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[11px] font-medium text-[#6B3CF5]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />
                          <span>
                            {role.num} · {role.label.toUpperCase()}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(role.ctaRoute)}
                          className="rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition"
                        >
                          {role.ctaLabel}
                        </button>
                      </div>
                      <h3 className="mt-4 text-[22px] font-medium leading-[1.3] text-[#3F2B46] max-w-[680px]">
                        {role.quote}
                      </h3>
                    </div>

                    <div className="mt-6 hairline-t pt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                      {role.points.map(([t, d]) => (
                        <div key={t}>
                          <div className="text-[14px] font-medium text-[#3F2B46]">{t}</div>
                          <div className="text-[12px] text-[#69576F] mt-1 leading-[1.45]">{d}</div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-medium text-[#9C90A2]">{role.num}</span>
                        <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#3F2B46]">
                          <Solar.Plus className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="mt-6 text-[20px] font-medium leading-[1.25] text-[#3F2B46]/85 whitespace-pre-line">
                        {role.shortTitle}
                      </div>
                    </div>

                    <div className="mt-6 hairline-t pt-4 space-y-1.5 text-[12px] text-[#69576F]">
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
      {/* 06 · HONEST ECONOMY OF 3 FABRIC TIERS + 4 BEECH STAINS */}
      {/* ====================================================== */}
      <section id="section-fabrics" className="dizio-container px-[10px]">
        <SprintSectionBadge
          show={showSprintScope}
          num="06"
          label="Честная экономика 3 категорий ткани и 4 выкраса бука"
          extra="Физический сэмпл-бокс и 3D-библиотека → Спринт 2 (/designers)"
        />
        <div className="rounded-[24px] bg-[#F6F4F9] p-7 lg:p-10">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
            <div>
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#6B3CF5]">
                06 · ЧЕСТНАЯ ЭКОНОМИКА МАТЕРИАЛОВ
              </div>
              <h2 className="mt-1.5 text-[30px] font-medium leading-[1.2] text-[#3F2B46]">
                От чего зависит цена: 3 категории ткани и массив бука в базе
              </h2>
              <p className="mt-2 text-[13px] text-[#69576F] max-w-[740px]">
                Обивка составляет до половины себестоимости мягкого кресла или дивана. Поэтому мы открыто показываем закупочную вилку ткани за погонный метр, циклы Мартиндейла и сдвиг цены на живых моделях.
              </p>
            </div>

            {/* Model Switcher to Test Real Price Shift */}
            <div className="flex items-center gap-1.5 rounded-full bg-white p-1.5">
              {['lilia', 'nora', 'alto'].map((mId) => {
                const m = PRODUCTS.find((p) => p.id === mId);
                if (!m) return null;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDemoModelId(m.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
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

          {/* 3 Interactive Fabric Tier Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[10px]">
            {FABRIC_TIERS.map((tier) => {
              const isAct = tier.id === activeTierId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTierId(tier.id)}
                  className={`rounded-[22px] p-6 text-left transition flex flex-col justify-between ${
                    isAct
                      ? 'bg-[#3F2B46] text-white'
                      : 'bg-white text-[#3F2B46] hover:bg-[#FAF9FC]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          isAct ? 'bg-[#6B3CF5] text-white' : 'bg-[#F6F4F9] text-[#3F2B46]'
                        }`}
                      >
                        {tier.label}
                      </span>
                      <span
                        className={`text-[13px] font-medium tabular-nums ${
                          isAct ? 'text-[#EDE7F5]' : 'text-[#6B3CF5]'
                        }`}
                      >
                        Ткань: {tier.pricePerMeter}
                      </span>
                    </div>

                    <div className="mt-4 text-[18px] font-medium tabular-nums">{tier.cycles}</div>
                    <div
                      className={`mt-1.5 text-[12px] leading-[1.45] ${
                        isAct ? 'text-[#D3CED6]' : 'text-[#69576F]'
                      }`}
                    >
                      {tier.protection}
                    </div>
                    <div
                      className={`mt-3 text-[12px] leading-[1.45] ${
                        isAct ? 'text-[#D3CED6]/85' : 'text-[#9C90A2]'
                      }`}
                    >
                      Где ставим: {tier.recommendedFor}
                    </div>
                  </div>

                  <div
                    className={`mt-5 pt-4 flex items-baseline justify-between ${
                      isAct ? 'border-t border-white/15' : 'hairline-t'
                    }`}
                  >
                    <span className={`text-[11px] ${isAct ? 'text-[#D3CED6]' : 'text-[#9C90A2]'}`}>
                      {demoModel.name} в этой категории:
                    </span>
                    <span className="text-[18px] font-medium tabular-nums">
                      {formatRub(demoModel.prices[tier.id])}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Tier Swatches + 4 Beech Wood Stains */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-[10px]">
            {/* Left: Swatches in Active Tier */}
            <div className="rounded-[20px] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                  ПРИМЕРЫ АРТИКУЛОВ · {activeTierId} КАТЕГОРИЯ
                </span>
                <span className="text-[11px] text-[#69576F]">
                  {FABRIC_TIERS[activeTierId - 1].materials}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {tierSwatches.map((sw) => (
                  <div
                    key={sw.id}
                    className="rounded-[14px] bg-[#F6F4F9] p-2.5 flex items-center gap-2.5"
                  >
                    <span
                      className="w-7 h-7 rounded-full shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <div className="min-w-0">
                      <div className="text-[12px] font-medium text-[#3F2B46] truncate">
                        {sw.name}
                      </div>
                      <div className="text-[10px] text-[#69576F] tabular-nums">
                        {sw.pricePerM} · {sw.cycles}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 4 Beech Wood Stains (Included in Base Price) */}
            <div className="rounded-[20px] bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                    4 БАЗОВЫХ ВЫКРАСА МАССИВА БУКА (БЕЗ ДОПЛАТЫ)
                  </span>
                  <span className="rounded-full bg-[#F6F4F9] px-2.5 py-0.5 text-[10px] font-medium text-[#3F2B46]">
                    Входит в базовую цену
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {BEECH_STAINS.map((st) => {
                    const isSel = selectedStainId === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSelectedStainId(st.id)}
                        className={`rounded-[14px] p-3 text-left transition ${
                          isSel ? 'bg-[#EDE7F5]' : 'bg-[#F6F4F9] hover:bg-[#EDE7F5]/60'
                        }`}
                      >
                        <span
                          className="block w-8 h-8 rounded-full"
                          style={{ backgroundColor: st.hex }}
                        />
                        <div className="mt-2 text-[12px] font-medium text-[#3F2B46]">{st.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-3 hairline-t flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="text-[#69576F]">
                  {BEECH_STAINS.find((s) => s.id === selectedStainId)?.note}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'designers' })}
                  className="font-medium text-[#6B3CF5] underline underline-offset-4"
                >
                  Бокс лицевых материалов для дизайнеров →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 07 · NEW FACTORY ENGINEERING & PRECISION BLOCK         */}
      {/* ====================================================== */}
      <section id="section-factory-tech" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="07" label="Технологичность фабрики (задел каркасов, ЧПУ, м³, ОТК)" />
        <div className="flex flex-wrap items-end justify-between px-4 pb-7 gap-4">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              07 · ПРОИЗВОДСТВО И ТОЧНОСТЬ РАСЧЁТА
            </div>
            <h2 className="mt-1.5 text-[32px] font-medium leading-[1.2] text-[#3F2B46]">
              За счёт чего даём точный расчёт и держим срок в договоре
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'delivery' })}
            className="text-[12px] font-medium text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5]"
          >
            Подробнее о сроках, упаковке и гарантии 36 мес. →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[10px]">
          {FACTORY_TECH_FACTS.map((fact) => (
            <div
              key={fact.num}
              className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between min-h-[268px]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[#9C90A2]">{fact.num}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#6B3CF5] tabular-nums">
                    {fact.metric}
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-medium leading-[1.3] text-[#3F2B46]">
                  {fact.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.48] text-[#69576F]">{fact.desc}</p>
              </div>
              <div className="mt-4 pt-3 hairline-t text-[11px] text-[#9C90A2]">
                Стандарт производства Dizio · HoReCa
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================== */}
      {/* 08 · 4 WORK STEPS + QR PRODUCTION TRACKER IN TELEGRAM  */}
      {/* ====================================================== */}
      <section id="section-steps" className="dizio-container px-[10px]">
        <SprintSectionBadge
          show={showSprintScope}
          num="08"
          label="4 понятных шага работы по договору"
          extra="Интерактивный QR-трекер заказа и Telegram Mini App → Спринт 3"
        />
        <div className="flex flex-wrap items-end justify-between px-4 pb-7 gap-4">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              08 · ПРОЗРАЧНЫЙ ХОД ЗАКАЗА
            </div>
            <h2 className="mt-1.5 text-[32px] font-medium leading-[1.2] text-[#3F2B46]">
              4 шага работы и QR-трекер партии в Telegram
            </h2>
          </div>
          <p className="text-[13px] text-[#69576F] max-w-[440px]">
            Клиент и комплектатор видят, на каком участке цеха находится партия — от торцовки бука до фото готовых изделий на ОТК.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-[10px]">
          {/* Left 4 Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[10px]">
            {ORDER_STEPS.map((st, idx) => {
              const isAct = idx === activeStepIdx;
              return (
                <button
                  key={st.num}
                  type="button"
                  onMouseEnter={() => setActiveStepIdx(idx)}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-[24px] p-6 text-left flex flex-col justify-between transition ${
                    isAct ? 'bg-white shadow-[0_12px_28px_rgba(63,43,70,0.05)]' : 'bg-[#F6F4F9] hover:bg-[#EDE7F5]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                          isAct ? 'bg-[#EDE7F5] text-[#6B3CF5]' : 'bg-white text-[#69576F]'
                        }`}
                      >
                        {st.time}
                      </span>
                      <span className="text-[12px] font-medium text-[#9C90A2]">{st.num}</span>
                    </div>
                    <div className="mt-4 text-[17px] font-medium text-[#3F2B46]">{st.title}</div>
                    <p className="mt-2 text-[12.5px] leading-[1.45] text-[#69576F]">{st.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 hairline-t text-[11px] font-medium text-[#3F2B46]">
                    {st.stageTag}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive QR Tracker Preview Card */}
          <div className="rounded-[24px] bg-[#3F2B46] p-7 text-white flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium tracking-[0.04em] text-[#D3CED6]/80">
                  ОНЛАЙН-ТРЕКЕР ЦЕХА
                </span>
                <span className="rounded-full bg-[#6B3CF5] px-2.5 py-0.5 text-[10px] font-medium text-white">
                  Демо · DZ-104
                </span>
              </div>

              <div className="mt-3 text-[19px] font-medium leading-[1.3]">
                Ресторан «Терраса» · 64 предмета
              </div>

              <div className="mt-4 space-y-2 text-[12px]">
                {[
                  ['01 · Торцовка и столярка бука', 'Готово'],
                  ['02 · Покраска и раскрой ткани', 'Готово'],
                  ['03 · Обивка и фото ОТК', 'В работе · 75%'],
                  ['04 · Упаковка по зонам и отгрузка', 'По плану'],
                ].map(([label, state], i) => (
                  <div
                    key={label}
                    className={`rounded-[12px] px-3 py-2 flex items-center justify-between ${
                      i === 2 ? 'bg-white/15 text-white font-medium' : 'bg-white/6 text-[#D3CED6]/85'
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-[11px] tabular-nums">{state}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Stylized QR + CTA to /tracker */}
            <div className="mt-6 pt-5 border-t border-white/15 flex items-center gap-4">
              <div className="w-16 h-16 rounded-[14px] bg-white p-2 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 48 48" className="w-full h-full" fill="#3F2B46">
                  <rect x="2" y="2" width="14" height="14" rx="2" fill="none" stroke="#3F2B46" strokeWidth="3" />
                  <rect x="6" y="6" width="6" height="6" />
                  <rect x="32" y="2" width="14" height="14" rx="2" fill="none" stroke="#3F2B46" strokeWidth="3" />
                  <rect x="36" y="6" width="6" height="6" />
                  <rect x="2" y="32" width="14" height="14" rx="2" fill="none" stroke="#3F2B46" strokeWidth="3" />
                  <rect x="6" y="36" width="6" height="6" />
                  <rect x="20" y="6" width="4" height="4" />
                  <rect x="20" y="14" width="8" height="4" />
                  <rect x="20" y="22" width="12" height="4" fill="#6B3CF5" />
                  <rect x="6" y="22" width="10" height="4" />
                  <rect x="36" y="22" width="8" height="8" />
                  <rect x="22" y="32" width="6" height="12" />
                  <rect x="32" y="36" width="12" height="6" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-[11px] text-[#D3CED6]/85">
                  По QR-коду из договора статусы приходят прямо в Telegram
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'tracker' })}
                  className="mt-2 rounded-full bg-white px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  Открыть трекер заказа →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 09 · PODCAST & VENUE VIDEO REVIEWS (NO CUTOUT PORTRAIT)*/}
      {/* ====================================================== */}
      <section id="section-podcast" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="09" label="Подкаст, видеоотзывы из залов и соцсети" />
        <div className="flex flex-wrap items-end justify-between px-4 pb-7 gap-4">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              09 · МЕДИА, ПОДКАСТ И ОТЗЫВЫ ИЗ ЗАЛОВ
            </div>
            <h2 className="mt-1.5 text-[32px] font-medium leading-[1.2] text-[#3F2B46]">
              Подкаст «Дизайн и общение» и видео из заведений
            </h2>
            <p className="mt-2 text-[13px] text-[#69576F] max-w-[680px]">
              Обсуждаем с архитекторами, комплектаторами и рестораторами реальную эксплуатацию мебели спустя 6–18 месяцев работы зала.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1.5"
              >
                <span>{soc.label}</span>
                <Solar.ArrowUpRight className="w-3.5 h-3.5 text-[#6B3CF5]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'media' })}
              className="rounded-full bg-[#3F2B46] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
            >
              Все статьи и выпуски →
            </button>
          </div>
        </div>

        {/* Podcast 4-Card Row -> YouTube / MediaModal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[10px]">
          {PODCAST_EPISODES.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() =>
                onOpenMediaModal
                  ? onOpenMediaModal({ type: 'podcast', item: ep })
                  : onNavigate({ page: 'media' })
              }
              className="group rounded-[24px] bg-[#F6F4F9] p-4 text-left flex flex-col justify-between hover:bg-[#EDE7F5] transition"
            >
              <div>
                <div className="relative h-[156px] w-full rounded-[16px] overflow-hidden">
                  <img
                    src={ep.image}
                    alt={ep.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-white/95 flex items-center justify-center text-[#3F2B46] group-hover:scale-110 transition">
                    <Solar.Play className="w-4 h-4" />
                  </span>
                  <span className="absolute left-3 bottom-3 rounded-full bg-[#150A19]/70 px-2.5 py-0.5 text-[10px] font-medium text-white">
                    YouTube · {ep.ep}
                  </span>
                </div>
                <div className="mt-3.5 px-1 text-[14px] font-medium leading-[1.35] text-[#3F2B46]">
                  {ep.title}
                </div>
              </div>
              <div className="mt-3 px-1 pt-2.5 hairline-t flex items-center justify-between text-[11px] text-[#69576F]">
                <span>{ep.guest}</span>
                <Solar.ArrowUpRight className="w-3.5 h-3.5 text-[#3F2B46]" />
              </div>
            </button>
          ))}
        </div>

        {/* 4 Venue Video Reviews */}
        <div className="mt-6">
          <div className="px-3 pb-3 flex items-center justify-between text-[11px] text-[#9C90A2]">
            <span className="font-medium tracking-[0.04em]">
              КОРОТКИЕ ВИДЕООТЗЫВЫ ИЗ ОТКРЫТЫХ ЗАЛОВ (15 СЕКУНД)
            </span>
            <span>Доступны также внутри карточки каждого проекта</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[10px]">
            {VIDEO_REVIEWS.map((rv) => (
              <button
                key={rv.id}
                type="button"
                onClick={() =>
                  onOpenMediaModal
                    ? onOpenMediaModal({ type: 'review', item: rv })
                    : onNavigate({ page: 'project', projectId: rv.projectId })
                }
                className="group rounded-[24px] bg-white p-3.5 text-left flex flex-col justify-between h-[288px] hover:bg-[#F6F4F9] transition"
              >
                <div>
                  <div className="relative h-[154px] w-full rounded-[16px] overflow-hidden">
                    <img
                      src={rv.image}
                      alt={rv.venue}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 m-auto w-9 h-9 rounded-full bg-white/95 flex items-center justify-center text-[#3F2B46]">
                      <Solar.Play className="w-3.5 h-3.5" />
                    </span>
                    <span className="absolute left-3 bottom-3 rounded-full bg-[#150A19]/70 px-2.5 py-0.5 text-[10px] font-medium text-white tabular-nums">
                      Видео · {rv.dur}
                    </span>
                  </div>
                  <p className="mt-3 px-1.5 text-[13px] font-medium leading-[1.4] text-[#3F2B46]">
                    {rv.quote}
                  </p>
                </div>
                <div className="px-1.5 text-[11px] text-[#9C90A2]">
                  {rv.venue} · {rv.role}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* 10 · REAL FAQ + LIVE MANAGER CARD + SIMPLE 3-FIELD FORM */}
      {/* ====================================================== */}
      <section id="section-faq" className="dizio-container px-[10px]">
        <SprintSectionBadge show={showSprintScope} num="10" label="Реальный FAQ, карточка менеджера и простая форма (3 поля без квиза)" />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-8 items-start">
          {/* Left: Real HoReCa FAQ */}
          <div>
            <div className="px-4 pb-6">
              <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                10 · ЧАСТЫЕ ВОПРОСЫ И ПРЯМАЯ СВЯЗЬ
              </div>
              <h2 className="mt-1.5 text-[32px] font-medium leading-[1.2] text-[#3F2B46]">
                Условия работы, счёт с НДС и сроки без оговорок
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
                      className="w-full flex items-center justify-between text-left gap-5"
                    >
                      <div className="flex items-center gap-5">
                        <span
                          className={`text-[11px] font-medium tabular-nums ${
                            isOpen ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="text-[15px] font-medium text-[#3F2B46]">{item.q}</span>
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
                      <p className="mt-3 pl-[36px] pr-6 text-[13px] leading-[1.5] text-[#69576F] animate-fade-up">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Live Manager Максим Card + Simple 3-Field Form (NO QUIZ!) */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-7 lg:p-8 space-y-6">
            {/* Live Manager Card */}
            <div className="rounded-[20px] bg-[#3F2B46] p-6 text-white">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-[14px] font-medium text-white shrink-0">
                  {MANAGER_PROFILE.avatarInitials}
                </div>
                <div>
                  <div className="text-[16px] font-medium text-white">{MANAGER_PROFILE.name}</div>
                  <div className="text-[12px] text-[#D3CED6]/85">{MANAGER_PROFILE.role}</div>
                </div>
              </div>

              <p className="mt-4 text-[13px] leading-[1.45] text-[#D3CED6]/90">
                {MANAGER_PROFILE.slaNote}. Отправьте готовую ведомость, план зала или напишите напрямую в Telegram.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={MANAGER_PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    if (onToast) onToast(`Переход в Telegram менеджера (${MANAGER_PROFILE.telegram})`);
                  }}
                  className="rounded-full bg-[#6B3CF5] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-1.5"
                >
                  <Solar.Chat className="w-3.5 h-3.5" />
                  <span>Telegram · {MANAGER_PROFILE.telegram}</span>
                </a>

                <a
                  href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="rounded-full bg-white/12 px-4 py-2.5 text-[12px] font-medium text-white hover:bg-white/20 transition tabular-nums"
                >
                  {MANAGER_PROFILE.phone}
                </a>
              </div>
            </div>

            {/* Simple 3-Field Form */}
            {leadSent ? (
              <div className="rounded-[20px] bg-white p-6 text-center animate-fade-up">
                <div className="mx-auto w-11 h-11 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
                  <Solar.CheckCircle className="w-5 h-5" />
                </div>
                <div className="mt-3 text-[17px] font-medium text-[#3F2B46]">
                  Проектный менеджер Максим получил ваш файл и контакты
                </div>
                <p className="mt-2 text-[12.5px] text-[#69576F] leading-[1.45]">
                  Считаем КП с НДС 20% и объёмом груза в м³ в течение рабочего дня ({MANAGER_PROFILE.hours}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLeadSent(false);
                    setLeadName('');
                    setLeadContact('');
                    setLeadComment('');
                    setLeadFile('');
                  }}
                  className="mt-4 rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46]"
                >
                  Отправить ещё один запрос
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setLeadSent(true);
                  if (onToast) onToast('Запрос отправлен проектному менеджеру Максиму');
                }}
                className="rounded-[20px] bg-white p-6 space-y-3.5"
              >
                <div>
                  <div className="text-[16px] font-medium text-[#3F2B46]">
                    Быстрый расчёт КП по спецификации
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#69576F]">
                    3 поля без опросов — принимаем Excel, PDF, рендеры и ссылки
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#69576F]">Имя *</label>
                  <input
                    required
                    type="text"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Ваше имя"
                    className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#69576F]">
                    Телефон или Telegram *
                  </label>
                  <input
                    required
                    type="text"
                    value={leadContact}
                    onChange={(e) => setLeadContact(e.target.value)}
                    placeholder="+7 (999) 000-00-00 или @username"
                    className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#69576F]">
                    Файл спецификации или комментарий
                  </label>
                  <textarea
                    rows={2}
                    value={leadComment}
                    onChange={(e) => setLeadComment(e.target.value)}
                    placeholder="Город, количество посадочных мест или ссылка на проект"
                    className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none resize-none"
                  />
                  <label className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#F6F4F9] px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition cursor-pointer">
                    <Solar.Upload className="w-3.5 h-3.5 text-[#6B3CF5]" />
                    <span className="truncate max-w-[260px]">
                      {leadFile || 'Прикрепить спецификацию / рендер'}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setLeadFile(e.target.files?.[0]?.name || '')}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
                >
                  Отправить Максиму на расчёт →
                </button>

                <div className="text-center text-[11px] text-[#9C90A2]">
                  {MANAGER_PROFILE.email} · {MANAGER_PROFILE.hours}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
