import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  HERO_CATEGORIES,
  PRODUCTS,
  PROJECTS,
  CURATED_SETS,
  ORDER_STEPS,
  FAQS,
  MANAGER_PROFILE,
  findProduct,
  formatRub,
} from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import ExplodedChairScrollSection from '../components/ExplodedChairScrollSection';

// Единая иконка Telegram с первого экрана (клон вектора 1424:2594)
function TelegramPaperPlane({ className = 'w-4 h-4 text-[#6B3CF5]' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.2 2.1 1.6 7.1c-.6.2-.6.8 0 1l3.2 1.1 7.4-4.7c.4-.2.7 0 .4.3l-6 5.5-.2 2.7c.3 0 .5-.1.7-.3l1.6-1.6 3.3 2.4c.6.3 1 .1 1.2-.6l2-9.9c.2-.8-.3-1.1-1-.9Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Иконки Solar Linear для 4 шагов заказа (Блок 09)
function StepSolarIcon({ type }) {
  if (type === 'bag') {
    return (
      <svg style={{ width: "1.375rem", height: "1.375rem" }} viewBox="0 0 24 24" fill="none">
        <path
          d="M6.3 9h11.4l.9 9.2c.1 1.5-1 2.8-2.6 2.8H8c-1.6 0-2.7-1.3-2.6-2.8L6.3 9Z"
          stroke="#6B3CF5"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 9V6.8C9 5.2 10.3 4 12 4s3 1.2 3 2.8V9"
          stroke="#6B3CF5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === 'doc') {
    return (
      <svg style={{ width: "1.375rem", height: "1.375rem" }} viewBox="0 0 24 24" fill="none">
        <rect x="5" y="3.5" width="14" height="17" rx="3" stroke="#6B3CF5" strokeWidth="1.6" />
        <path
          d="M9 8.5h6M9 12.5h6M9 16.5h3.5"
          stroke="#6B3CF5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === 'shield') {
    return (
      <svg style={{ width: "1.375rem", height: "1.375rem" }} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3.5 5.5 6.2v5.3c0 4.4 2.8 7.8 6.5 9 3.7-1.2 6.5-4.6 6.5-9V6.2L12 3.5Z"
          stroke="#6B3CF5"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m9.3 12.2 1.9 1.9 3.6-3.8"
          stroke="#6B3CF5"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg style={{ width: "1.375rem", height: "1.375rem" }} viewBox="0 0 24 24" fill="none">
      <path
        d="M3.5 7.5A2.5 2.5 0 0 1 6 5h7.5v11.5h-10V7.5Z"
        stroke="#6B3CF5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 9h3.4c.7 0 1.4.4 1.8 1l1.8 2.8v3.7h-7V9Z"
        stroke="#6B3CF5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="17.5" r="2" fill="#FFFFFF" stroke="#6B3CF5" strokeWidth="1.6" />
      <circle cx="17" cy="17.5" r="2" fill="#FFFFFF" stroke="#6B3CF5" strokeWidth="1.6" />
    </svg>
  );
}

// Карточка готовой подборки (Блок 08 — по паттерну IKEA Shop the Room)
function CuratedSetCard({ set, onOpenSetInCart, onNavigate }) {
  const defaultPinIdx = Math.max(
    0,
    set.pins.findIndex((p) => p.defaultOpen)
  );
  const [activePin, setActivePin] = useState(defaultPinIdx);

  const enrichedItems = useMemo(() => {
    return set.items.map((it) => {
      const prod = findProduct(it.productId);
      const unitPrice = prod.prices[it.fabricCat] || prod.prices[1];
      return {
        ...it,
        prod,
        unitPrice,
        lineSum: unitPrice * it.qty,
      };
    });
  }, [set]);

  const totalSum = enrichedItems.reduce((acc, r) => acc + r.lineSum, 0);

  return (
    <div className="rounded-[1.5rem] bg-[#F6F4F9] p-[0.875rem] pb-[1.375rem] flex flex-col justify-between">
      <div>
        {/* Фото интерьера с интерактивными точками мебели */}
        <div className="relative h-[21.25rem] sm:h-[25.25rem] w-full rounded-[1.125rem] overflow-hidden bg-white">
          <img
            src={set.image}
            alt={set.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />

          {/* Верхние плашки: Посадка и Срок */}
          <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3.5 h-[1.8125rem] inline-flex items-center text-[0.875rem] text-[#3F2B46]">
            {set.seatsBadge}
          </div>
          <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3.5 h-[1.8125rem] inline-flex items-center text-[0.875rem] text-[#3F2B46] tabular-nums">
            {set.leadBadge}
          </div>

          {/* Хотспоты (пины) как у IKEA */}
          {set.pins.map((pin, idx) => {
            const isOpen = activePin === idx;
            return (
              <div
                key={pin.label}
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                {isOpen && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ page: 'product', productId: pin.productId })
                    }
                    className="mb-2 -translate-x-1/2 left-1/2 relative whitespace-nowrap rounded-full bg-white px-3.5 h-[1.875rem] inline-flex items-center text-[0.875rem] font-medium text-[#3F2B46] shadow-md hover:text-[#6B3CF5] transition"
                  >
                    {pin.label}
                  </button>
                )}
                <button
                  type="button"
                  onMouseEnter={() => setActivePin(idx)}
                  onClick={() => setActivePin(idx)}
                  aria-label={pin.label}
                  className={`w-[1.625rem] h-[1.625rem] rounded-full bg-white/95 shadow-md flex items-center justify-center transition ${
                    isOpen ? 'scale-110 ring-2 ring-[#6B3CF5]/40' : 'hover:scale-105'
                  }`}
                >
                  <span
                    className={`w-[0.5rem] h-[0.5rem] rounded-full ${
                      isOpen ? 'bg-[#6B3CF5]' : 'bg-[#3F2B46]'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Заголовок + общая цена комплекта (воздух 20px до подписи) */}
        <div className="mt-[1.5rem] px-[0.5rem] flex items-baseline justify-between gap-4">
          <h3 className="text-[1.5rem] font-medium leading-[1.32] text-[#3F2B46]">
            {set.title}
          </h3>
          <span className="text-[1.5rem] font-medium leading-[1.32] text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(totalSum)}
          </span>
        </div>

        <div className="mt-[0.75rem] px-[0.5rem] flex items-center justify-between gap-4 text-[0.875rem] leading-[1.32] text-[#9C90A2]">
          <span>{set.subtitle}</span>
          <span className="shrink-0">за весь комплект</span>
        </div>

        {/* 3 мини-карточки мебели (FIT без обрезки ножек и спинок) */}
        <div className="mt-[1.375rem] px-[0.5rem] grid grid-cols-1 sm:grid-cols-3 gap-[0.8125rem]">
          {enrichedItems.map((item, idx) => {
            const isHighlighted =
              set.pins[activePin]?.productId === item.prod.id;
            return (
              <button
                key={item.prod.id + idx}
                type="button"
                onMouseEnter={() => {
                  const pIdx = set.pins.findIndex((p) => p.productId === item.prod.id);
                  if (pIdx >= 0) setActivePin(pIdx);
                }}
                onClick={() =>
                  onNavigate({ page: 'product', productId: item.prod.id })
                }
                className={`rounded-[1.125rem] bg-white p-[0.5rem] pb-[0.875rem] text-left transition ${
                  isHighlighted ? 'ring-1 ring-[#6B3CF5]/35' : 'hover:bg-white/90'
                }`}
              >
                <div className="relative h-[8.625rem] w-full rounded-[0.75rem] bg-[#F7F5F3] flex items-center justify-center overflow-hidden">
                  <img
                    src={item.prod.fitImage || item.prod.image}
                    alt={item.prod.name}
                    loading="lazy"
                    decoding="async"
                    className="w-[8.25rem] h-[7.625rem] object-contain"
                  />
                  <span className="absolute right-[0.375rem] top-[0.375rem] h-[1.5rem] rounded-full bg-white px-2.5 inline-flex items-center text-[0.875rem] text-[#3F2B46] tabular-nums">
                    {item.qty}&nbsp;шт.
                  </span>
                </div>
                <div className="mt-[0.75rem] px-[0.375rem] text-[0.875rem] font-medium text-[#3F2B46] truncate">
                  {item.prod.name}
                </div>
                <div className="mt-[0.25rem] px-[0.375rem] text-[0.875rem] text-[#9C90A2] tabular-nums">
                  {formatRub(item.unitPrice)} / шт.
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Разделитель 1px + акцентная кнопка #6B3CF5 «Открыть подборку в корзине» */}
      <div className="mt-[1.5rem] px-[0.5rem]">
        <div className="h-[1px] w-full bg-[#3F2B46]/[0.08] mb-[1.25rem]" />
        <button
          type="button"
          onClick={() => onOpenSetInCart(set)}
          className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
        >
          Открыть подборку в корзине
        </button>
      </div>
    </div>
  );
}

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
  // 01 · Виртуальный курсор 3D-слайдера проектов на первом экране (бесконечная плавная лента)
  const [heroCursor, setHeroCursor] = useState(0);

  // 03 · Каталог на главной
  const [homeCat, setHomeCat] = useState('Все');
  const [homeSort, setHomeSort] = useState('popular'); // 'popular' | 'price' | 'stock'
  const [homeSortOpen, setHomeSortOpen] = useState(false);
  const [homeFabricHintOpen, setHomeFabricHintOpen] = useState(false);
  const [homeFabricCat, setHomeFabricCat] = useState(0); // 0 = от 1 кат.

  // 06 · Модалка видео с производства
  const [videoOpen, setVideoOpen] = useState(false);

  // 08 · Готовые подборки
  const [setsTab, setSetsTab] = useState('Все');
  const [showAllSets, setShowAllSets] = useState(false);

  // 10 · Аккордеон FAQ и форма связи
  const [openFaq, setOpenFaq] = useState(0);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadChannel, setLeadChannel] = useState('phone');
  const [leadFile, setLeadFile] = useState(null);
  const [leadAgreed, setLeadAgreed] = useState(true);
  const [leadSent, setLeadSent] = useState(false);
  const fileInputRef = useRef(null);

  // Все 7 реальных переданных проектов для 3D-слайдера первого экрана
  const heroProjects = useMemo(() => {
    const orderedIds = [
      'astropolis',
      'puma',
      'misty-park',
      'byk',
      'migusto',
      'bizum-park',
      'trampoline-park',
    ];
    const mapped = orderedIds
      .map((id) => PROJECTS.find((p) => p.id === id))
      .filter(Boolean);
    return mapped.length > 0 ? mapped : PROJECTS;
  }, []);

  const getHeroProjAt = (virtualIdx) => {
    const len = heroProjects.length;
    const mod = ((virtualIdx % len) + len) % len;
    return heroProjects[mod];
  };

  const activeHeroProj = getHeroProjAt(heroCursor);
  const heroWheelLockRef = useRef(0);
  const heroTouchStartXRef = useRef(null);

  // Предыдущий проект (← : левый кадр выезжает в центр)
  const goHeroPrev = () => setHeroCursor((c) => c - 1);
  // Следующий проект (→ : правый кадр выезжает в центр)
  const goHeroNext = () => setHeroCursor((c) => c + 1);

  // Автоматическая смена проектов на первом экране каждые 3,5 секунды
  // (таймер сбрасывается после любого ручного клика по стрелке или боковому слайду)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setHeroCursor((c) => c + 1);
      }
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [heroCursor]);

  // Переключение главного слайдера проектов стрелками клавиатуры ← / →
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (window.scrollY > 680) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setHeroCursor((c) => c - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setHeroCursor((c) => c + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleHeroWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
      const now = Date.now();
      if (now - heroWheelLockRef.current < 680) return;
      heroWheelLockRef.current = now;
      if (e.deltaX > 0) goHeroNext();
      else goHeroPrev();
    }
  };

  // Клик по плитке категории → переключает таб в Блоке 03 и плавно скроллит к каталогу на главной
  const handleCategoryTileClick = (catId) => {
    setHomeCat(catId === 'Подстолья и столешницы' ? 'Столы' : catId);
    const el = document.getElementById('section-home-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 12 карточек на главной
  const homeProducts = useMemo(() => {
    let list =
      homeCat === 'Все'
        ? PRODUCTS.slice(0, 12)
        : PRODUCTS.filter((p) => p.category === homeCat);

    if (homeSort === 'price') {
      list = [...list].sort((a, b) => a.prices[1] - b.prices[1]);
    } else if (homeSort === 'priceDesc') {
      list = [...list].sort((a, b) => b.prices[1] - a.prices[1]);
    }
    if (homeFabricCat > 0) {
      list = list.map((p) => ({
        ...p,
        defaultCat: homeFabricCat,
        exactCardPrice: true,
      }));
    }
    return list.slice(0, 12);
  }, [homeCat, homeSort, homeFabricCat]);

  const filteredSets = useMemo(() => {
    const base =
      setsTab === 'Все'
        ? CURATED_SETS
        : CURATED_SETS.filter((s) => s.category === setsTab);
    return showAllSets ? base : base.slice(0, 2);
  }, [setsTab, showAllSets]);

  // Скип лишнего шага: «Открыть подборку в корзине» сразу кладёт комплект и открывает /cart
  const handleOpenSetInCart = (set) => {
    onAddToCart(set.items, { silent: true });
    if (onToast) {
      const cnt = set.items.reduce((s, i) => s + i.qty, 0);
      onToast(`Подборка «${set.title}» (${cnt} шт.) открыта в корзине`);
    }
    onNavigate({ page: 'cart' });
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadAgreed) return;
    setLeadSent(true);
    if (onToast) {
      onToast(
        `Заявка отправлена (${
          leadChannel === 'telegram' ? 'Telegram' : 'звонок'
        })`
      );
    }
  };

  const homeCatTabs = useMemo(() => {
    const countOf = (c) => PRODUCTS.filter((p) => p.category === c).length;
    return [
      { id: 'Все', label: `Все ${PRODUCTS.length}` },
      { id: 'Кресла', label: `Кресла ${countOf('Кресла')}` },
      { id: 'Стулья', label: `Стулья ${countOf('Стулья')}` },
      { id: 'Диваны', label: `Диваны ${countOf('Диваны')}` },
      { id: 'Столы', label: `Столы ${countOf('Столы')}` },
    ];
  }, []);

  const setsTabs = [
    { id: 'Все', label: 'Все 12' },
    { id: 'Рестораны', label: 'Рестораны 4' },
    { id: 'Кофейни и бистро', label: 'Кофейни и бистро 3' },
    { id: 'Отели и лобби', label: 'Отели и лобби 3' },
    { id: 'Бары и лаунж', label: 'Бары и лаунж 2' },
  ];

  const sortLabels = {
    popular: 'По популярности',
    price: 'Сначала дешевле',
    priceDesc: 'Сначала дороже',
  };

  const fabricFilterLabels = {
    0: 'Категория ткани',
    1: '1 кат. · Базовая',
    2: '2 кат. · Easy Clean',
    3: '3 кат. · 75 000',
  };

  return (
    <div className="overflow-x-clip">
      {/* ===================================================================== */}
      {/* БЛОК 01 · ПЕРВЫЙ ЭКРАН + ИЗОГНУТЫЙ 3D-СЛАЙДЕР ПРОЕКТОВ ВО ВСЮ ШИРИНУ  */}
      {/* ===================================================================== */}
      <section className="pt-10 sm:pt-12">
        {/* Главный оффер по центру */}
        <div className="mx-auto px-4 text-center max-w-[42.5rem]">
          <h1 className="text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46]">
            Мебель для ресторанов,
            <br />
            кафе и отелей
          </h1>
          <p className="mt-[1.25rem] text-[1rem] leading-[1.32] text-[#69576F]">
            Индивидуальное производство в России для коммерческих интерьеров
          </p>

          <div className="mt-[1.75rem] flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Рассчитать проект',
                  subtitle: 'Оставьте номер — перезвоним или напишем в Telegram.',
                  withFile: true,
                })
              }
              className="w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
            >
              Рассчитать проект
            </button>

            <a
              href={MANAGER_PROFILE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-[1.125rem] w-[16rem] text-center inline-flex items-center justify-center text-[0.875rem] text-[#3F2B46] hover:text-[#6B3CF5] transition"
            >
              Написать в Telegram
            </a>
          </div>
        </div>

        {/* Изогнутая 3D-панорама проектов на 100% ширины экрана (точные овалы Ellipse 1 & 2 и 2 перегородки 20px из Figma 1424:2513) */}
        <div
          onWheel={handleHeroWheel}
          onTouchStart={(e) => {
            heroTouchStartXRef.current = e.touches?.[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (heroTouchStartXRef.current === null) return;
            const endX = e.changedTouches?.[0]?.clientX ?? heroTouchStartXRef.current;
            const dx = endX - heroTouchStartXRef.current;
            heroTouchStartXRef.current = null;
            if (Math.abs(dx) > 40) {
              if (dx < 0) goHeroNext();
              else goHeroPrev();
            }
          }}
          className="relative w-full mt-2 select-none"
        >
          {/* Полотно фотографий под верхним и нижним овалом */}
          <div className="relative w-full h-[20rem] sm:h-[25rem] md:h-[28.875rem] overflow-hidden bg-[#FAF9FC]">
            {/* Верхний овал (экватор строго по y=0 -> идеальное бесшовное соприкосновение по всей ширине) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -left-[0.5%] w-[101%] top-0 -translate-y-1/2 h-[14.4375rem] rounded-[50%] bg-[#FAF9FC] z-20"
            />

            {/* Стрелки переключения внутри верхней вогнутой дуги (y=410 в макете) */}
            <div className="absolute left-1/2 -translate-x-1/2 top-3 md:top-[3.375rem] z-30 flex items-center gap-[0.5rem]">
              <button
                type="button"
                onClick={goHeroPrev}
                aria-label="Предыдущий проект"
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition flex items-center justify-center text-[0.9375rem] shadow-sm"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goHeroNext}
                aria-label="Следующий проект"
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition flex items-center justify-center text-[0.9375rem] shadow-sm"
              >
                →
              </button>
            </div>

            {/* Живая скользящая лента из 5 слотов (-2 .. +2) с постоянными перегородками 20px (1.3889%) */}
            <div className="hidden md:block relative w-full h-full">
              {[-2, -1, 0, 1, 2].map((offset) => {
                const vIdx = heroCursor + offset;
                const proj = getHeroProjAt(vIdx);

                // Точная геометрия слотов из Figma (508 : 20 : 384 : 20 : 508 на 1440px):
                // При любом сдвиге зазор между соседними кадрами остаётся ровно 1.3889% (20px) в каждую миллисекунду!
                const slotStyles = {
                  '-2': { left: '-36.6667%', width: '35.2778%' },
                  '-1': { left: '0%', width: '35.2778%' },
                  0: { left: '36.6667%', width: '26.6667%' },
                  1: { left: '64.7222%', width: '35.2778%' },
                  2: { left: '101.3889%', width: '35.2778%' },
                }[String(offset)];

                const handleSlideClick = () => {
                  if (offset === -1) goHeroPrev();
                  else if (offset === 1) goHeroNext();
                  else if (offset === 0) {
                    onNavigate({ page: 'project', projectId: proj.id });
                  }
                };

                return (
                  <div
                    key={vIdx}
                    onClick={handleSlideClick}
                    style={{
                      left: slotStyles.left,
                      width: slotStyles.width,
                      transition:
                        'left 680ms cubic-bezier(0.22, 1, 0.36, 1), width 680ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className="absolute top-0 bottom-0 overflow-hidden bg-[#EAE6EE] cursor-pointer group"
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      fetchPriority={Math.abs(offset) <= 1 ? 'high' : 'low'}
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                );
              })}
            </div>

            {/* Мобильная версия (<768px) */}
            <div
              onClick={() =>
                onNavigate({ page: 'project', projectId: activeHeroProj.id })
              }
              className="md:hidden w-full h-full px-3 cursor-pointer"
            >
              <img
                src={activeHeroProj.image}
                alt={activeHeroProj.title}
                className="w-full h-full rounded-[1.25rem] object-cover"
              />
            </div>

            {/* Нижний овал (экватор строго по bottom=0 -> единая чистая дуга по низу всех 3 фотографий) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -left-[0.5%] w-[101%] bottom-0 translate-y-1/2 h-[14.4375rem] rounded-[50%] bg-[#FAF9FC] z-20"
            />
          </div>

          {/* Подпись активного проекта внутри нижней вогнутой дуги (точно по координатам y=744..858 из Figma 1424:2513) */}
          <div className="relative z-30 mt-4 md:-mt-[4.625rem] flex flex-col items-center text-center px-4">
            <div
              key={activeHeroProj.id}
              className="animate-fade-up flex flex-col items-center"
            >
              <div className="text-[0.875rem] text-[#69576F] tabular-nums">
                {activeHeroProj.heroMeta}
              </div>
              <div className="mt-[0.5rem] text-[1.5rem] font-medium leading-[1.25] text-[#3F2B46]">
                {activeHeroProj.title}
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'project', projectId: activeHeroProj.id })
                }
                className="mt-[0.875rem] h-[2.25rem] rounded-full bg-[#3F2B46] px-[1.5rem] inline-flex items-center justify-center text-[0.875rem] font-medium text-white hover:bg-[#6B3CF5] transition"
              >
                Смотреть проект
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 02 · 5 КАРТОЧЕК КАТЕГОРИЙ (СТУДИЙНАЯ МАКРО-СЪЁМКА НА #F6F4F9)   */}
      {/* ===================================================================== */}
      <section className="dizio-container px-[0.625rem] mt-[5.5rem] relative z-20">
        {/* Верхний ряд: Кресла · Стулья · Столы */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.625rem]">
          {HERO_CATEGORIES.slice(0, 3).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryTileClick(cat.id)}
              className="card-lift group relative h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem] flex flex-col justify-between"
            >
              <img
                src={cat.img}
                alt={cat.label}
                className="pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-none object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="relative z-10 flex items-start justify-between w-full">
                <div>
                  <div className="text-[1.5rem] font-medium leading-[1.2] text-[#3F2B46]">
                    {cat.label}
                  </div>
                  <div className="mt-[0.625rem] text-[0.875rem] text-[#69576F] tabular-nums">
                    {cat.priceFrom}
                  </div>
                </div>
                <span className="w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition flex items-center justify-center text-[0.875rem] shrink-0">
                  ↗
                </span>
              </div>

              <div className="relative z-10 text-[0.875rem] text-[#9C90A2]">
                {cat.count}
              </div>
            </button>
          ))}
        </div>

        {/* Нижний ряд: Диваны (2/3) + Подстолья и столешницы (1/3) */}
        <div className="mt-[0.625rem] grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[0.625rem]">
          {/* Широкая карточка Диваны */}
          <button
            type="button"
            onClick={() => handleCategoryTileClick('Диваны')}
            className="card-lift group relative h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem]"
          >
            <img
              src={HERO_CATEGORIES[3].img}
              alt="Диваны"
              className="pointer-events-none absolute left-0 bottom-0 w-full h-auto max-h-full object-contain object-left-bottom transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Текст Диваны и цена выровнены по верхней линии справа в чистой зоне циклорамы */}
            <div className="relative z-10 sm:ml-[64%]">
              <div className="text-[1.5rem] font-medium leading-[1.2] text-[#3F2B46]">
                Диваны
              </div>
              <div className="mt-[0.625rem] text-[0.875rem] text-[#69576F] tabular-nums">
                {HERO_CATEGORIES[3].priceFrom}
              </div>
            </div>

            <span className="absolute right-[1.25rem] top-[1.125rem] z-10 w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition flex items-center justify-center text-[0.875rem]">
              ↗
            </span>

            <div className="absolute left-[1.25rem] bottom-[1.25rem] z-10 text-[0.875rem] text-white/90">
              {HERO_CATEGORIES[3].count}
            </div>
          </button>

          {/* Подстолья и столешницы */}
          <button
            type="button"
            onClick={() => handleCategoryTileClick('Подстолья и столешницы')}
            className="card-lift group relative h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem] flex flex-col justify-between"
          >
            <img
              src={HERO_CATEGORIES[4].img}
              alt="Подстолья и столешницы"
              className="pointer-events-none absolute right-0 bottom-0 h-[96%] w-auto max-w-none object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="relative z-10 flex items-start justify-between w-full">
              <div>
                <div className="text-[1.5rem] font-medium leading-[1.18] text-[#3F2B46] whitespace-pre-line">
                  {HERO_CATEGORIES[4].label}
                </div>
                <div className="mt-[0.625rem] text-[0.875rem] text-[#69576F] tabular-nums">
                  {HERO_CATEGORIES[4].priceFrom}
                </div>
              </div>
              <span className="w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition flex items-center justify-center text-[0.875rem] shrink-0">
                ↗
              </span>
            </div>

            <div className="relative z-10 text-[0.875rem] text-[#9C90A2]">
              {HERO_CATEGORIES[4].count}
            </div>
          </button>
        </div>
      </section>

      {/* Крупный фоновый знак DIZIO — наполовину заходит под нижний ряд карточек категорий (как в Figma y=1444 при низе карточек y=1595) */}
      <div
        aria-hidden="true"
        className="dizio-container px-[0.625rem] relative z-0 -mt-[7.5rem] sm:-mt-[9.4rem] mb-[3.25rem] select-none pointer-events-none flex justify-center overflow-hidden"
      >
        <img
          src="./images/dizio-logo-dark.svg"
          alt=""
          className="w-full h-auto opacity-[0.035]"
        />
      </div>

      {/* ===================================================================== */}
      {/* БЛОК 03 · ВИТРИНА КАТАЛОГА НА ГЛАВНОЙ (12 МОДЕЛЕЙ)                   */}
      {/* ===================================================================== */}
      <section
        id="section-home-catalog"
        className="dizio-container px-[0.625rem] scroll-mt-24"
      >
        {/* Заголовок Каталог */}
        <div className="flex items-start justify-center gap-1.5">
          <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Каталог
          </h2>
          <span className="mt-1 text-[1rem] text-[#9C90A2] tabular-nums">{PRODUCTS.length}</span>
        </div>

        {/* Строка фильтров и текстовых табов над линией 1px */}
        <div className="mt-[1.625rem] pb-[0.875rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-between gap-4">
          {/* Левый выпадающий фильтр */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setHomeSortOpen((v) => !v);
                setHomeFabricHintOpen(false);
              }}
              className="h-[2.25rem] rounded-full bg-[#F6F4F9] px-5 text-[0.875rem] text-[#3F2B46] hover:bg-[#EDE7F5] transition inline-flex items-center gap-2.5"
            >
              <span>{sortLabels[homeSort]}</span>
              <span className="text-[0.6875rem]">▾</span>
            </button>

            {homeSortOpen && (
              <div className="absolute left-0 mt-2 w-[12.5rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
                {Object.entries(sortLabels).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setHomeSort(k);
                      setHomeSortOpen(false);
                    }}
                    className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[0.875rem] transition ${
                      homeSort === k
                        ? 'bg-[#F6F4F9] font-medium text-[#3F2B46]'
                        : 'text-[#69576F] hover:bg-[#FAF9FC]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Центральные текстовые табы с подчёркиванием 1.5px #6B3CF5 */}
          <div className="flex flex-wrap items-center justify-center gap-7">
            {homeCatTabs.map((tab) => {
              const isAct = homeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHomeCat(tab.id)}
                  className={`relative py-1 text-[0.875rem] transition ${
                    isAct
                      ? 'font-medium text-[#3F2B46]'
                      : 'text-[#9C90A2] hover:text-[#3F2B46]'
                  }`}
                >
                  <span>{tab.label}</span>
                  {isAct && (
                    <span className="absolute left-0 right-0 -bottom-[0.9375rem] h-[1.5px] bg-[#6B3CF5]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Правый выпадающий фильтр категории ткани */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setHomeFabricHintOpen((v) => !v);
                setHomeSortOpen(false);
              }}
              className="h-[2.25rem] rounded-full bg-[#F6F4F9] px-5 text-[0.875rem] text-[#3F2B46] hover:bg-[#EDE7F5] transition inline-flex items-center gap-2.5"
            >
              <span>{fabricFilterLabels[homeFabricCat]}</span>
              <span className="text-[0.6875rem]">▾</span>
            </button>

            {homeFabricHintOpen && (
              <div className="absolute right-0 mt-2 w-[13.125rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
                {Object.entries(fabricFilterLabels).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setHomeFabricCat(Number(k));
                      setHomeFabricHintOpen(false);
                    }}
                    className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[0.875rem] transition ${
                      homeFabricCat === Number(k)
                        ? 'bg-[#F6F4F9] font-medium text-[#3F2B46]'
                        : 'text-[#69576F] hover:bg-[#FAF9FC]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Сетка карточек (3 ряда по 4 карточки) */}
        <div className="mt-[1.875rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {homeProducts.map((item) => (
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

        {/* Кнопка «Перейти к каталогу» 256 × 52 по центру */}
        <div className="mt-[3rem] flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'catalog', category: homeCat })}
            className="w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[0.875rem] font-medium text-white hover:bg-[#2c1d31] transition flex items-center justify-center"
          >
            Перейти к каталогу
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 04 · ТЁМНЫЙ КОНТЕЙНЕР «ИЗГОТОВИМ МЕБЕЛЬ ПО ВАШЕМУ ПРОЕКТУ»      */}
      {/* ===================================================================== */}
      <section
        id="section-custom"
        className="dizio-container px-[0.625rem] mt-[8.75rem] scroll-mt-24"
      >
        <div className="relative h-[42.5rem] sm:h-[49rem] lg:h-[53rem] w-full rounded-[1.5rem] overflow-hidden bg-[#0D0514] flex items-center justify-center px-6">
          {/* Живой переливающийся mesh/aurora градиент в фирменных глубоких фиолетовых тонах */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Вращающееся коническое шелковое поле */}
            <div
              className="dizio-aurora-conic absolute -inset-[38%]"
              style={{
                background:
                  'conic-gradient(from 180deg at 50% 50%, #0D0514 0deg, #321266 72deg, #6B3CF5 142deg, #240D47 215deg, #5223C4 288deg, #0D0514 360deg)',
                filter: 'blur(68px)',
                opacity: 0.88,
              }}
            />
            {/* Плавающее пятно электрик-индиго */}
            <div
              className="dizio-aurora-blob-a absolute left-[8%] top-[6%] w-[56%] h-[62%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(107, 60, 245, 0.62) 0%, rgba(76, 29, 149, 0.28) 48%, rgba(13, 5, 20, 0) 76%)',
                filter: 'blur(54px)',
              }}
            />
            {/* Второе пятно в противофазе (глубокий сливово-фиолетовый) */}
            <div
              className="dizio-aurora-blob-b absolute right-[4%] bottom-[4%] w-[60%] h-[64%] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(139, 92, 246, 0.48) 0%, rgba(63, 25, 130, 0.32) 45%, rgba(13, 5, 20, 0) 74%)',
                filter: 'blur(60px)',
              }}
            />
            {/* Мягкое затемнение к центру и краям для идеальной читаемости текста и кнопки */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(15, 6, 24, 0.56) 0%, rgba(15, 6, 24, 0.16) 52%, rgba(10, 4, 16, 0.68) 100%)',
              }}
            />
          </div>

          {/* Бесконечно падающая сверху вниз мебель в 3 планах глубины (дальний, средний за текстом, и крупный передний план поверх надписи) */}

          {/* ДАЛЬНИЙ ПЛАН (мелкие, медленные, лёгкий расфокус — создают перспективу) */}
          <img
            src="./images/v3/portal-item-4.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '17s',
              animationDelay: '-4.5s',
              '--rot-start': '8deg',
              '--rot-end': '-9deg',
              '--drift-x': '0.9rem',
              '--item-opacity': '0.62',
              '--fall-start': '-18rem',
              '--fall-end': '62rem',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden lg:block absolute left-[24%] w-[9rem] lg:w-[10.5rem] h-auto blur-[1.2px] z-[1]"
          />

          <img
            src="./images/v3/portal-item-4.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '18.5s',
              animationDelay: '-12.2s',
              '--rot-start': '-12deg',
              '--rot-end': '7deg',
              '--drift-x': '-0.8rem',
              '--item-opacity': '0.55',
              '--fall-start': '-18rem',
              '--fall-end': '62rem',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden lg:block absolute right-[23%] w-[8.5rem] lg:w-[9.5rem] h-auto blur-[1.4px] z-[1]"
          />

          {/* СРЕДНИЙ ПЛАН (за текстом, разные пропорции) */}
          <img
            src="./images/v3/portal-item-1.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '13s',
              animationDelay: '-1.8s',
              '--rot-start': '-9deg',
              '--rot-end': '8deg',
              '--drift-x': '1.2rem',
              '--item-opacity': '0.95',
              '--fall-start': '-30rem',
              '--fall-end': '66rem',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden sm:block absolute -left-[2.5rem] w-[19rem] lg:w-[25.5rem] h-auto z-[3]"
          />

          <img
            src="./images/v3/portal-item-3.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '14.5s',
              animationDelay: '-8.2s',
              '--rot-start': '-5deg',
              '--rot-end': '9deg',
              '--drift-x': '1.4rem',
              '--item-opacity': '0.92',
              '--fall-start': '-30rem',
              '--fall-end': '66rem',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden md:block absolute left-[11%] w-[20rem] lg:w-[27.5rem] h-auto z-[3]"
          />

          <img
            src="./images/v3/portal-item-5.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '12.5s',
              animationDelay: '-5.8s',
              '--rot-start': '-7deg',
              '--rot-end': '12deg',
              '--drift-x': '-1.3rem',
              '--item-opacity': '0.96',
              '--fall-start': '-28rem',
              '--fall-end': '66rem',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden sm:block absolute -right-[1.5rem] w-[17rem] lg:w-[23rem] h-auto z-[3]"
          />

          {/* ПЕРЕДНИЙ ПЛАН (z-20, ПОВЕРХ НАДПИСИ): крупный стул летит ближе к камере, задевая и перекрывая заголовок */}
          <img
            src="./images/v3/portal-item-2.webp"
            alt=""
            aria-hidden="true"
            style={{
              animationDuration: '10.5s',
              animationDelay: '-3.4s',
              '--rot-start': '11deg',
              '--rot-end': '-14deg',
              '--drift-x': '-2.2rem',
              '--item-opacity': '0.98',
              '--fall-start': '-38rem',
              '--fall-end': '68rem',
              filter: 'drop-shadow(0 32px 48px rgba(7, 2, 14, 0.68))',
            }}
            className="dizio-falling-item pointer-events-none select-none hidden sm:block absolute left-[38%] lg:left-[42%] w-[25rem] lg:w-[35rem] h-auto z-[20]"
          />

          {/* Центральный контент */}
          <div className="relative z-10 text-center max-w-[30.9375rem] flex flex-col items-center">
            <h2 className="text-[2.25rem] font-medium leading-[1.22] text-white">
              Изготовим мебель
              <br />
              по вашему проекту
            </h2>
            <p className="mt-[1.375rem] text-[1rem] leading-[1.35] text-white/75">
              По чертежу, 3D-модели или фото — расчёт за 1 рабочий день
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Прислать фото или проект',
                  subtitle: 'Оставьте телефон и прикрепите визуализацию, чертёж или список.',
                  withFile: true,
                })
              }
              className="mt-[1.875rem] w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
            >
              Прислать фото или проект
            </button>

            <a
              href={MANAGER_PROFILE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-[1.125rem] w-[16rem] text-center inline-flex items-center justify-center text-[0.875rem] text-white/85 hover:text-white transition"
            >
              Написать в Telegram
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ОТДЕЛЬНЫЙ СКРОЛЛ-БЛОК · РАСЩЕПЛЕНИЕ КРЕСЛА ЛИЛИЯ НА 4 СЛОЯ ПО СКРОЛЛУ  */}
      {/* ===================================================================== */}
      <ExplodedChairScrollSection />

      {/* ===================================================================== */}
      {/* БЛОК 05 · СДЕЛАНО ПОД НАГРУЗКУ ЗАЛА                                  */}
      {/* ===================================================================== */}
      <section className="dizio-container px-[0.625rem] mt-[7.5rem]">
        <div className="text-center max-w-[36.25rem] mx-auto">
          <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Сделано под нагрузку зала
          </h2>
          <p className="mt-[0.875rem] text-[1rem] leading-[1.35] text-[#69576F]">
            Крепкий каркас и износостойкие ткани. Мебель служит годами даже при ежедневной посадке зала.
          </p>
        </div>

        {/* 2 крупные фото-карточки: Ткани Easy Clean (2/3) + Каркас (1/3) */}
        <div className="mt-[2.75rem] grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[0.625rem]">
          <div className="relative h-[28.75rem] sm:h-[36.25rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9]">
            <img
              src="./images/v3/wine-boucle.jpg"
              loading="lazy"
              decoding="async"
              alt="Ткани Easy Clean"
              className="w-full h-full object-cover"
            />
            <div className="absolute left-[1.75rem] top-[1.5rem] text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46]">
              Ткани Easy Clean
            </div>
            <div className="absolute left-[1.5rem] bottom-[1.5rem] max-w-[24.5rem] rounded-[1.125rem] bg-white/95 p-[1.25rem]">
              <div className="text-[1rem] font-medium text-[#3F2B46]">
                Вино и кофе убираются салфеткой
              </div>
              <div className="mt-[0.5rem] text-[0.875rem] leading-[1.4] text-[#69576F]">
                Пятна не впитываются в ткань · до 75 000 циклов истирания.
              </div>
            </div>
          </div>

          <div className="relative h-[28.75rem] sm:h-[36.25rem] rounded-[1.5rem] overflow-hidden bg-[#3F2B46]">
            <img
              src="./images/v3/frame-detail.jpg"
              loading="lazy"
              decoding="async"
              alt="Каркас из бука и фанеры 18 мм"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-[17.5rem] bg-gradient-to-t from-[#150A19]/80 via-[#150A19]/35 to-transparent" />
            <div className="absolute left-[1.75rem] right-[1.75rem] bottom-[2.125rem] text-white">
              <div className="text-[2.25rem] font-medium leading-[1.18]">
                Каркас из бука
                <br />и фанеры 18 мм
              </div>
              <p className="mt-[1rem] text-[1rem] leading-[1.35] text-white/85 max-w-[16.25rem]">
                Держит ежедневную посадку и не расшатывается со временем.
              </p>
            </div>
          </div>
        </div>

        {/* 4 карточки фактов с цифрами */}
        <div className="mt-[0.75rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {[
            ['3 года', 'Гарантия по договору', 'На каркас и пошив каждого изделия.'],
            ['7+ лет', 'Срок службы в зале', 'При ежедневной посадке и уходе по инструкции.'],
            ['75 000', 'Циклов истирания ткани', 'Три категории: 25, 50 и 75 тысяч циклов.'],
            ['ОТК', 'Проверка каждого изделия', 'Мастер ставит подпись на бирке перед отгрузкой.'],
          ].map(([num, ttl, sub]) => (
            <div
              key={num}
              className="rounded-[1.5rem] bg-[#F6F4F9] p-[1.5rem] min-h-[11.625rem] flex flex-col justify-between"
            >
              <div className="text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46] tabular-nums">
                {num}
              </div>
              <div className="mt-4">
                <div className="text-[1rem] font-medium text-[#3F2B46]">{ttl}</div>
                <div className="mt-[0.5rem] text-[0.875rem] leading-[1.38] text-[#69576F]">
                  {sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 06 · СОБСТВЕННОЕ ПРОИЗВОДСТВО                                   */}
      {/* ===================================================================== */}
      <section className="dizio-container px-[0.625rem] mt-[10rem]">
        <div className="text-center max-w-[42.5rem] mx-auto">
          <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Собственное производство
          </h2>
          <p className="mt-[0.875rem] text-[1rem] leading-[1.35] text-[#69576F]">
            Каркас, пошив и сборка в своём цеху. Поэтому за срок и качество отвечаем сами.
          </p>
        </div>

        <div className="mt-[2.75rem] grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[0.625rem]">
          {/* Видео из цеха */}
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="group relative h-[27.5rem] sm:h-[37.5rem] rounded-[1.5rem] overflow-hidden bg-[#3F2B46] text-left"
          >
            <img
              src="./images/v3/workshop-ceh.jpg"
              loading="lazy"
              decoding="async"
              alt="Цех Dizio"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 h-[16.25rem] bg-gradient-to-t from-[#150A19]/75 to-transparent" />

            {/* Круглая белая кнопка Play 84×84 */}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[5.25rem] h-[5.25rem] rounded-full bg-white text-[#3F2B46] shadow-xl group-hover:scale-105 transition flex items-center justify-center">
              <svg style={{ width: "1.375rem", height: "1.5rem" }} viewBox="0 0 22 24" fill="currentColor">
                <path d="M4 2.8v18.4c0 1.1 1.2 1.8 2.2 1.2l14.2-9.2c.9-.6.9-1.9 0-2.4L6.2 1.6C5.2 1 4 1.7 4 2.8Z" />
              </svg>
            </span>

            <div className="absolute left-[1.875rem] bottom-[1.875rem] max-w-[21.25rem] text-[1.5rem] font-medium leading-[1.28] text-white">
              Как мы собираем кресло от каркаса до обивки
            </div>
          </button>

          {/* Правая колонка: Массив бука + карточка срока от 14 дней */}
          <div className="grid grid-rows-2 gap-[0.75rem]">
            <div className="relative h-[18.375rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9]">
              <img
                src="./images/v3/beech-macro.jpg"
                loading="lazy"
                decoding="async"
                alt="Раскрой и каркас"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-[8.125rem] bg-gradient-to-t from-[#150A19]/75 to-transparent" />
              <div className="absolute left-[1.75rem] bottom-[1.625rem] max-w-[16.25rem] text-[1.5rem] font-medium leading-[1.28] text-white">
                Раскрой и каркас делаем сами
              </div>
            </div>

            <div className="h-[18.375rem] rounded-[1.5rem] bg-[#3F2B46] p-[1.5rem] text-white flex flex-col justify-between">
              <div>
                <div className="text-[2.25rem] font-medium leading-[1.2] tabular-nums">
                  от 14 дней
                </div>
                <p className="mt-[0.875rem] text-[1rem] leading-[1.35] text-white/75 max-w-[22.5rem]">
                  От подписания договора до отгрузки серийной партии из цеха.
                </p>
              </div>
              <div>
                <div className="h-[1px] w-full bg-white/15 mb-[1.125rem]" />
                <div className="text-[0.875rem] text-white/90">
                  Дату отгрузки фиксируем в договоре
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 швейцарские колонки внизу блока производства */}
        <div className="mt-[2.25rem] grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            [
              '01',
              'Свои мастера',
              'Мебель делают наши мастера в нашем цеху. В цене нет наценки посредника.',
            ],
            [
              '02',
              'Срок в договоре',
              'О любых изменениях по сроку предупреждаем сами и заранее.',
            ],
            [
              '03',
              'Доставка по России и СНГ',
              'Отправляем готовую мебель до вашего зала.',
            ],
          ].map(([n, ttl, txt]) => (
            <div key={n} className="pt-[0.875rem] border-t border-[#3F2B46]/[0.09]">
              <div className="text-[0.875rem] text-[#9C90A2] tabular-nums">{n}</div>
              <div className="mt-[0.5rem] text-[1rem] font-medium text-[#3F2B46]">{ttl}</div>
              <p className="mt-[0.375rem] text-[0.875rem] leading-[1.42] text-[#69576F] max-w-[18.75rem]">
                {txt}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 07 · ДИЗАЙНЕРАМ ИНТЕРЬЕРА (КОМПЛЕКТУЙТЕ ПРОЕКТЫ С DIZIO)        */}
      {/* ===================================================================== */}
      <section
        id="section-designers"
        className="dizio-container px-[0.625rem] mt-[10rem] scroll-mt-24"
      >
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[1fr_42.25rem] gap-6 items-stretch">
          <div className="p-4 sm:p-9 flex flex-col justify-between">
            <div>
              <h2 className="text-[2.25rem] font-medium leading-[1.22] text-[#3F2B46]">
                Комплектуйте проекты с Dizio
              </h2>
              <p className="mt-[1.125rem] text-[1rem] leading-[1.36] text-[#69576F] max-w-[28.125rem]">
                Закрепляем проект за вами, платим вознаграждение и указываем ваше имя в каждом кейсе.
              </p>

              {/* 4 белые карточки выгод */}
              <div className="mt-[2rem] grid grid-cols-1 sm:grid-cols-2 gap-[0.75rem] max-w-[38.25rem]">
                {[
                  ['10%', 'вознаграждение от суммы заказа'],
                  ['90 дней', 'защита вашего клиента в нашей базе'],
                  ['3D', 'модели и техпаспорта бесплатно'],
                  ['Бокс', 'образцы тканей и выкрасов курьером'],
                ].map(([big, cap]) => (
                  <div
                    key={big}
                    className="rounded-[1.25rem] bg-white p-[1.25rem] min-h-[7.875rem] flex flex-col justify-between"
                  >
                    <div className="text-[1.5rem] font-medium text-[#3F2B46] tabular-nums">
                      {big}
                    </div>
                    <div className="mt-3 text-[0.875rem] text-[#69576F]">{cap}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-[1.75rem] flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Условия для дизайнеров и комплектаторов',
                    subtitle: 'Закрепим проект за вами, пришлём образцы тканей и 3D-библиотеку.',
                  })
                }
                className="w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                Условия для дизайнеров
              </button>

              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center text-[0.875rem] text-[#3F2B46] hover:text-[#6B3CF5] transition"
              >
                Написать в Telegram
              </a>
            </div>
          </div>

          <div className="h-[23.75rem] lg:h-[35.5rem] rounded-[1.125rem] overflow-hidden bg-white">
            <img
              src="./images/interior-white-boucle-hall.jpg"
              alt="Интерьер с мебелью Dizio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 08 · ГОТОВЫЕ ПОДБОРКИ ПОД ФОРМАТ ЗАЛА (ПАТТЕРН IKEA)            */}
      {/* ===================================================================== */}
      <section
        id="section-sets"
        className="dizio-container px-[0.625rem] mt-[10rem] scroll-mt-24"
      >
        <div className="flex items-start justify-center gap-1.5">
          <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Готовые подборки
          </h2>
          <span className="mt-1 text-[1rem] text-[#9C90A2] tabular-nums">12</span>
        </div>

        {/* Текстовые табы форматов заведений */}
        <div className="mt-[1.625rem] pb-[1rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-center gap-8">
          {setsTabs.map((t) => {
            const isAct = setsTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSetsTab(t.id)}
                className={`relative py-1 text-[0.875rem] transition ${
                  isAct
                    ? 'font-medium text-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                <span>{t.label}</span>
                {isAct && (
                  <span className="absolute left-0 right-0 -bottom-[1.0625rem] h-[1.5px] bg-[#6B3CF5]" />
                )}
              </button>
            );
          })}
        </div>

        {/* По 2 крупные карточки подборок в ряд */}
        <div className="mt-[1.875rem] grid grid-cols-1 lg:grid-cols-2 gap-[0.75rem]">
          {filteredSets.map((set) => (
            <CuratedSetCard
              key={set.id}
              set={set}
              onOpenSetInCart={handleOpenSetInCart}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {setsTab === 'Все' && (
          <div className="mt-[2.5rem] flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSets((v) => !v)}
              className="w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[0.875rem] font-medium text-white hover:bg-[#2c1d31] transition flex items-center justify-center"
            >
              {showAllSets ? 'Свернуть подборки' : 'Показать ещё подборки'}
            </button>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 09 · КАК ПРОХОДИТ ЗАКАЗ (4 ШАГА С ИКОНКАМИ SOLAR LINEAR)        */}
      {/* ===================================================================== */}
      <section className="dizio-container px-[0.625rem] mt-[10rem]">
        <div className="text-center max-w-[46.25rem] mx-auto">
          <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
            Как проходит заказ
          </h2>
          <p className="mt-[0.875rem] text-[1rem] leading-[1.35] text-[#69576F]">
            Фиксируем дату отгрузки в договоре и присылаем фото готовой мебели из цеха перед отправкой.
          </p>
        </div>

        <div className="mt-[2.5rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {ORDER_STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-[1.5rem] bg-[#F6F4F9] p-[1.5rem] min-h-[17.375rem] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-[2.75rem] h-[2.75rem] rounded-full bg-white flex items-center justify-center shrink-0">
                  <StepSolarIcon type={step.icon} />
                </span>
                <span className="h-[1.875rem] rounded-full bg-white px-3.5 inline-flex items-center text-[0.875rem] text-[#6B3CF5] tabular-nums">
                  {step.time}
                </span>
              </div>

              <div className="mt-6">
                <div className="text-[0.875rem] text-[#9C90A2] tabular-nums">{step.num}</div>
                <h3 className="mt-[0.5rem] text-[1.5rem] font-medium leading-[1.24] text-[#3F2B46]">
                  {step.title}
                </h3>
                <p className="mt-[0.875rem] text-[0.875rem] leading-[1.42] text-[#69576F]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 10 · ЧАСТЫЕ ВОПРОСЫ + ПРОСТАЯ ФОРМА СВЯЗИ (2 ПОЛЯ + ДРОПЗОНА)   */}
      {/* ===================================================================== */}
      <section
        id="section-faq"
        className="dizio-container px-[0.625rem] mt-[10rem] scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_28.5rem] gap-7 items-start">
          {/* Левая колонка: 6 вопросов */}
          <div>
            <h2 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
              Частые вопросы
            </h2>

            <div className="mt-[1.75rem]">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.num}
                    className={
                      isOpen
                        ? 'rounded-[1.25rem] bg-[#F6F4F9] p-[1.375rem] mb-2'
                        : 'border-b border-[#3F2B46]/[0.09]'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={`w-full flex items-center justify-between gap-4 text-left ${
                        isOpen ? '' : 'py-[1.25rem] px-[1.375rem]'
                      }`}
                    >
                      <div className="flex items-baseline gap-[1.375rem]">
                        <span
                          className={`text-[0.875rem] tabular-nums shrink-0 ${
                            isOpen ? 'font-medium text-[#6B3CF5]' : 'text-[#9C90A2]'
                          }`}
                        >
                          {faq.num}
                        </span>
                        <span className="text-[1rem] font-medium leading-[1.35] text-[#3F2B46]">
                          {faq.q}
                        </span>
                      </div>

                      <span
                        className={`w-[2rem] h-[2rem] rounded-full flex items-center justify-center text-[1rem] shrink-0 transition ${
                          isOpen
                            ? 'bg-white text-[#3F2B46]'
                            : 'bg-[#F6F4F9] text-[#3F2B46]'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-[0.875rem] pl-[2.375rem] pr-8 text-[0.875rem] leading-[1.52] text-[#69576F]">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Правая колонка: только чистая форма расчёта (карточка Максима убрана по итогам встречи) */}
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-[1.5rem] self-start">
            <div className="rounded-[1.25rem] bg-white p-[1.5rem]">
              {leadSent ? (
                <div className="py-6 text-center">
                  <div className="text-[1.5rem] font-medium text-[#3F2B46]">
                    Заявка принята
                  </div>
                  <p className="mt-2 text-[0.875rem] leading-[1.48] text-[#69576F]">
                    Свяжемся с вами ({leadChannel === 'telegram' ? 'в Telegram' : 'по телефону'}){' '}
                    по номеру <span className="font-medium text-[#3F2B46]">{leadPhone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSent(false);
                      setLeadName('');
                      setLeadPhone('');
                      setLeadFile(null);
                    }}
                    className="mt-5 text-[0.875rem] font-medium text-[#6B3CF5] hover:underline"
                  >
                    Отправить ещё один запрос
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit}>
                  <h3 className="text-[1.5rem] font-medium leading-[1.25] text-[#3F2B46]">
                    Оставить заявку на расчёт
                  </h3>
                  <p className="mt-1.5 text-[0.875rem] leading-[1.45] text-[#69576F]">
                    Посчитаем стоимость партии, сроки производства и пришлём образцы тканей.
                  </p>

                  <input
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Ваше имя"
                    className="mt-[1.125rem] h-[2.875rem] w-full rounded-[0.875rem] bg-[#F6F4F9] px-4 text-[0.875rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-1 focus:ring-[#6B3CF5]"
                  />

                  <input
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="+7 (___) ___-__-__"
                    className="mt-[0.75rem] h-[2.875rem] w-full rounded-[0.875rem] bg-[#F6F4F9] px-4 text-[0.875rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-1 focus:ring-[#6B3CF5]"
                  />

                  {/* 3-й инпут: выпадающий список выбора способа связи */}
                  <div className="relative mt-[0.75rem]">
                    <select
                      value={leadChannel}
                      onChange={(e) => setLeadChannel(e.target.value)}
                      aria-label="Способ связи"
                      className="h-[2.875rem] w-full appearance-none rounded-[0.875rem] bg-[#F6F4F9] pl-4 pr-10 text-[0.875rem] text-[#3F2B46] outline-none focus:ring-1 focus:ring-[#6B3CF5] cursor-pointer"
                    >
                      <option value="phone">Позвонить</option>
                      <option value="telegram">Написать в Telegram</option>
                    </select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.875rem] text-[#69576F]">
                      ▾
                    </span>
                  </div>

                  {/* Пунктирная дропзона со скрепкой */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={(e) => setLeadFile(e.target.files?.[0] || null)}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-[0.75rem] h-[2.875rem] w-full rounded-[0.875rem] bg-[#FAF9FC] border border-dashed border-[#3F2B46]/30 hover:border-[#6B3CF5] px-4 text-[0.875rem] text-[#3F2B46] transition flex items-center justify-center gap-2"
                  >
                    <svg style={{ width: "0.9375rem", height: "0.9375rem" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#6B3CF5"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m15.5 7.5-6.8 6.8a2.2 2.2 0 0 0 3.1 3.1l7.2-7.2a4.4 4.4 0 0 0-6.2-6.2l-7.2 7.2a6.6 6.6 0 0 0 9.3 9.3l6.1-6.1" />
                    </svg>
                    <span className="truncate">
                      {leadFile
                        ? `Файл: ${leadFile.name}`
                        : 'Прикрепить проект или список (необязательно)'}
                    </span>
                  </button>

                  <label className="mt-[1rem] flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={leadAgreed}
                      onChange={(e) => setLeadAgreed(e.target.checked)}
                      className="sr-only"
                    />
                    <span
                      className={`w-[1rem] h-[1rem] rounded-[0.25rem] flex items-center justify-center text-[0.6875rem] text-white transition shrink-0 ${
                        leadAgreed ? 'bg-[#6B3CF5]' : 'bg-[#D3CED6]'
                      }`}
                    >
                      {leadAgreed ? '✓' : ''}
                    </span>
                    <span className="text-[0.8125rem] text-[#69576F]">
                      Согласен на обработку персональных данных
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="mt-[1.125rem] h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition"
                  >
                    Отправить
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Модалка просмотра видео из цеха */}
      {videoOpen && (
        <div
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 bg-[#150A19]/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[55rem] rounded-[1.5rem] bg-[#150A19] p-4 text-white animate-fade-up"
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <span className="text-[1rem] font-medium">
                Производство Dizio · от каркаса из бука и фанеры до проверки ОТК
              </span>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
                aria-label="Закрыть видео"
              >
                ✕
              </button>
            </div>
            <div className="relative h-[28.75rem] rounded-[1.125rem] overflow-hidden">
              <img
                src="./images/v3/workshop-ceh.jpg"
              loading="lazy"
              decoding="async"
                alt="Цех Dizio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#150A19]/35 flex flex-col items-center justify-center text-center p-6">
                <div className="rounded-full bg-white/95 px-5 py-2 text-[0.875rem] font-medium text-[#3F2B46]">
                  Слот под живое видео с производства Dizio (30–45 сек)
                </div>
                <p className="mt-3 max-w-[27.5rem] text-[0.875rem] text-white/85">
                  Раскрой фанеры 18 мм и массива бука, пошив обивки Easy Clean, сборка и личная подпись мастера ОТК на бирке.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
