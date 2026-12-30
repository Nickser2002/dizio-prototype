import { ShieldCheck, Clock, Layers, BadgeCheck } from 'lucide-react';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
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
import { glbHref } from '../data/glbModels';
import ExplodedChairScrollSection from '../components/ExplodedChairScrollSection';
import UniversalLeadForm from '../components/UniversalLeadForm';
import Reveal from '../components/Reveal';
import * as Solar from '../components/SolarIcons';
import { fixWidows } from '../utils/typography';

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

// Карточка готовой подборки (Блок 08 — попиксельно по актуальному макету Figma 1776:2436)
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
    <div className="rounded-[1.5rem] bg-white pt-[0.75rem] pb-[1.25rem] flex flex-col justify-between">
      <div>
        {/* Фото интерьера (670 × 406 при ширине карточки 694, отступ 12px сверху и по бокам, R18, без верхних бейджей) */}
        <div className="px-[0.75rem]">
          <div className="relative w-full aspect-[670/406] rounded-[1.125rem] overflow-hidden bg-[#F6F4F9]">
            <img
              src={set.image}
              alt={set.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />

            {/* Стеклянные точки-хотспоты 26×26 (белое стекло rgba(255,255,255,0.38) + blur 8px, точка 8×8 #3F2B46 -> #6B3CF5 при наведении/выборе) */}
            {set.pins.map((pin, idx) => {
              const isOpen = activePin === idx;
              const pinProd = findProduct(pin.productId);
              const pinName = pinProd ? pinProd.name : '';
              const pinPriceFrom = pinProd
                ? `от ${formatRub(pinProd.prices[1])}`
                : '';

              return (
                <div
                  key={`${pin.productId}-${idx}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                    isOpen ? 'z-20' : 'z-10'
                  }`}
                >
                  {isOpen && pinProd && (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'product', productId: pinProd.id })
                      }
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.38)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                      }}
                      className={`absolute bottom-full mb-[0.5rem] ${
                        pin.x > 62
                          ? 'right-0 translate-x-0'
                          : pin.x < 38
                          ? 'left-0 translate-x-0'
                          : 'left-1/2 -translate-x-1/2'
                      } max-w-[calc(100vw-64px)] sm:max-w-none h-[1.9375rem] rounded-full pl-[0.75rem] sm:pl-[0.875rem] pr-[0.3125rem] py-[0.25rem] inline-flex items-center gap-[0.5rem] sm:gap-[0.625rem] whitespace-nowrap transition-transform duration-150 hover:scale-[1.02]`}
                    >
                      <span
                        className={`text-[12px] font-medium leading-none ${
                          set.tooltipDarkText ? 'text-[#150A19]' : 'text-white'
                        }`}
                      >
                        {pinName}
                      </span>
                      <span className="rounded-full bg-white/[0.72] px-[0.625rem] py-[0.25rem] text-[12px] font-medium leading-none text-[#3F2B46] tabular-nums">
                        {pinPriceFrom}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onMouseEnter={() => setActivePin(idx)}
                    onClick={() => setActivePin(idx)}
                    aria-label={pinName}
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.38)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                    className="group/pin w-[1.625rem] h-[1.625rem] rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105"
                  >
                    <span
                      className={`w-[0.5rem] h-[0.5rem] rounded-full transition-colors duration-150 ${
                        isOpen
                          ? 'bg-[#6B3CF5]'
                          : 'bg-[#3F2B46] group-hover/pin:bg-[#6B3CF5]'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Заголовок + общая цена комплекта (на мобилке цена меньше названия) */}
        <div className="mt-[1.25rem] px-4 sm:px-[1.25rem] flex items-baseline justify-between gap-3 sm:gap-4">
          <h3 className="text-[20px] sm:text-[26px] font-medium leading-[1.25] sm:leading-[1.32] text-[#3F2B46]">
            {fixWidows(set.title)}
          </h3>
          <span className="text-[16px] sm:text-[26px] font-medium leading-[1.28] text-[#3F2B46] tabular-nums shrink-0">
            {formatRub(totalSum)}
          </span>
        </div>

        {/* Подпись 12px #9C90A2: «N предметов в комплекте» и «за весь комплект» */}
        <div className="mt-[0.9375rem] px-[1.25rem] flex items-center justify-between gap-4 text-[12px] leading-[1.32] text-[#9C90A2]">
          <span>{set.subtitle}</span>
          <span className="shrink-0">за весь комплект</span>
        </div>

        {/* 3 мини-карточки позиций (208 × 216, R18, рамка 1px #F4F0FF, сцена #F6F4F9 196 × 143 R14, пилюля количества 24px) */}
        <div className="mt-[1.5625rem] px-[1.25rem] grid grid-cols-1 sm:grid-cols-3 gap-[0.9375rem]">
          {enrichedItems.map((item, idx) => {
            const isHighlighted =
              set.pins[activePin]?.productId === item.prod.id;
            const thumbSrc =
              item.thumb ||
              item.prod.angles?.[0] ||
              item.prod.fitImage ||
              item.prod.image;

            return (
              <button
                key={item.prod.id + idx}
                type="button"
                onMouseEnter={() => {
                  const pIdx = set.pins.findIndex(
                    (p) => p.productId === item.prod.id
                  );
                  if (pIdx >= 0) setActivePin(pIdx);
                }}
                onClick={() =>
                  onNavigate({ page: 'product', productId: item.prod.id })
                }
                className={`rounded-[1.125rem] bg-white border p-[0.3125rem] pb-[0.875rem] text-left transition ${
                  isHighlighted
                    ? 'border-[#DCD0FF]'
                    : 'border-[#F4F0FF] hover:border-[#DCD0FF]'
                }`}
              >
                <div className="relative h-[8.9375rem] w-full rounded-[0.875rem] bg-[#F6F4F9] flex items-center justify-center overflow-hidden">
                  <img
                    src={thumbSrc}
                    alt={item.prod.name}
                    loading="lazy"
                    decoding="async"
                    className={`object-contain ${
                      item.thumb
                        ? 'w-[7.75rem] h-[7.75rem]'
                        : 'w-[10.25rem] h-[10.25rem] scale-[1.08]'
                    }`}
                  />
                  <span className="absolute right-[0.5rem] top-[0.5rem] h-[1.5rem] rounded-full bg-white px-[0.75rem] inline-flex items-center text-[12px] font-medium text-[#3F2B46] tabular-nums">
                    {item.qty}&nbsp;шт.
                  </span>
                </div>

                <div className="mt-[0.9375rem] px-[0.5625rem] text-[16px] font-medium leading-[1.25] text-[#3F2B46] truncate">
                  {item.prod.name}
                </div>
                <div className="mt-[0.375rem] px-[0.5625rem] text-[14px] font-normal leading-[1.3] text-[#9C90A2] tabular-nums">
                  {formatRub(item.unitPrice)} / шт.
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Акцентная кнопка #6B3CF5 «Открыть подборку в корзине» 52px (без разделительной полосы, отступ 15px от мини-карточек) */}
      <div className="mt-[0.9375rem] px-[1.25rem]">
        <button
          type="button"
          onClick={() => onOpenSetInCart(set)}
          className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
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
  // 01 — Виртуальный курсор 3D-слайдера проектов на первом экране (бесконечная плавная лента)
  const [heroCursor, setHeroCursor] = useState(0);

  // 03 — Каталог на главной
  const [homeCat, setHomeCat] = useState('Все');
  const [homeSort, setHomeSort] = useState('popular'); // 'popular' | 'price' | 'stock'
  const [homeSortOpen, setHomeSortOpen] = useState(false);
  const [homeOnly3d, setHomeOnly3d] = useState(false);

  // 06 — Модалка видео с производства
  const [videoOpen, setVideoOpen] = useState(false);
  useEffect(() => {
    if (!videoOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [videoOpen]);

  // 08 — Готовые подборки
  const [setsTab, setSetsTab] = useState('Все');
  const [showAllSets, setShowAllSets] = useState(false);

  // 10 — Аккордеон FAQ
  const [openFaq, setOpenFaq] = useState(0);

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
  // (setInterval не глохнет при переключении вкладок и сбрасывает отсчёт после клика по стрелке или слайду)
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!document.hidden) {
        setHeroCursor((c) => c + 1);
      }
    }, 3500);
    return () => window.clearInterval(interval);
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
  // «Только с 3D-моделью»: реально есть файл GLB на сервере, всего 60 моделей
  const homeProducts = useMemo(() => {
    const inCat = (p) => homeCat === 'Все' || p.category === homeCat;
    let list = PRODUCTS.filter((p) => inCat(p) && (!homeOnly3d || glbHref(p.id)));

    if (homeSort === 'price') {
      list = [...list].sort((a, b) => a.prices[1] - b.prices[1]);
    } else if (homeSort === 'priceDesc') {
      list = [...list].sort((a, b) => b.prices[1] - a.prices[1]);
    }
    if (!homeOnly3d && homeCat === 'Все') {
      list = list.slice(0, 12);
    }
    return list;
  }, [homeCat, homeSort, homeOnly3d]);

  const homeCatTabs3dCount = (c) =>
    PRODUCTS.filter((p) => glbHref(p.id) && (c === 'Все' || p.category === c)).length;

  const filteredSets = useMemo(() => {
    const base =
      setsTab === 'Все'
        ? CURATED_SETS
        : CURATED_SETS.filter((s) => s.category === setsTab);
    if (setsTab !== 'Все') return base;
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

  const setsTabs = useMemo(() => {
    const countOf = (c) => CURATED_SETS.filter((s) => s.category === c).length;
    return [
      { id: 'Все', label: `Все ${CURATED_SETS.length}` },
      { id: 'Рестораны', label: `Рестораны ${countOf('Рестораны')}` },
      { id: 'Кофейни и бистро', label: `Кофейни и бистро ${countOf('Кофейни и бистро')}` },
      { id: 'Отели и лобби', label: `Отели и лобби ${countOf('Отели и лобби')}` },
      { id: 'Бары и лаунж', label: `Бары и лаунж ${countOf('Бары и лаунж')}` },
    ];
  }, []);

  const sortLabels = {
    popular: 'По популярности',
    price: 'Сначала дешевле',
    priceDesc: 'Сначала дороже',
  };


  return (
    <div className="overflow-x-clip">
      {/* ===================================================================== */}
      {/* БЛОК 01 — ПЕРВЫЙ ЭКРАН + ИЗОГНУТЫЙ 3D-СЛАЙДЕР ПРОЕКТОВ ВО ВСЮ ШИРИНУ  */}
      {/* ===================================================================== */}
      <section className="pt-8 sm:pt-12">
        {/* Главный оффер по центру */}
        <div className="mx-auto px-4 text-center max-w-[42.5rem]">
          <h1 className="text-[30px] leading-[1.16] md:text-[40px] md:leading-[1.2] font-medium text-[#3F2B46]">
            Мебель
            <br className="md:hidden" />{' '}
            для ресторанов,
            <br />
            кафе и отелей
          </h1>
          <p className="mt-4 md:mt-[1.25rem] text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.32] text-[#69576F]">
            Индивидуальное производство в России
            <br className="md:hidden" />{' '}
            для коммерческих интерьеров
          </p>

          <div className="mt-6 md:mt-[1.75rem] flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Рассчитать проект',
                  subtitle: 'Оставьте номер — перезвоним или напишем в Telegram.',
                  withFile: true,
                })
              }
              className="w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[15px] md:text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
            >
              Рассчитать проект
            </button>

            <a
              href={MANAGER_PROFILE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 md:mt-[1.125rem] w-[16rem] text-center inline-flex items-center justify-center text-[14px] text-[#3F2B46] hover:text-[#6B3CF5] transition"
            >
              Написать в Telegram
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
          className="relative w-full mt-6 md:mt-2 select-none"
        >
          {/* Полотно фотографий под верхним и нижним овалом */}
          <div className="relative w-full h-[18rem] sm:h-[25rem] md:h-[28.875rem] overflow-hidden bg-[#FAF9FC]">
            {/* Верхний овал (экватор строго по y=0 -> идеальное бесшовное соприкосновение по всей ширине) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block absolute -left-[0.5%] w-[101%] top-0 -translate-y-1/2 h-[14.4375rem] rounded-[50%] bg-[#FAF9FC] z-20"
            />

            {/* Стрелки переключения внутри верхней вогнутой дуги (только десктоп; на мобилке точки и стрелки под фото) */}
            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-[3.375rem] z-[25] items-center gap-[0.5rem]">
              <button
                type="button"
                onClick={goHeroPrev}
                aria-label="Предыдущий проект"
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors duration-200 flex items-center justify-center shadow-sm"
              >
                <Solar.ArrowLeft className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={goHeroNext}
                aria-label="Следующий проект"
                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors duration-200 flex items-center justify-center shadow-sm"
              >
                <Solar.ArrowRight className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.8} />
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
              className="md:hidden w-full h-full px-4 cursor-pointer"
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

          {/* Мобильный пагинатор (точки) строго ПОД фото, между фото и текстовой частью */}
          <div className="md:hidden mt-3 flex items-center justify-center gap-2 px-4">
            {PROJECTS.map((pr, idx) => {
              const isAct = ((heroCursor % PROJECTS.length) + PROJECTS.length) % PROJECTS.length === idx;
              return (
                <button
                  key={pr.id}
                  type="button"
                  aria-label={`Проект: ${pr.title}`}
                  aria-pressed={isAct}
                  onClick={() => setHeroCursor(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    isAct ? 'w-5 bg-[#6B3CF5]' : 'w-2 bg-[#D3CED6]'
                  }`}
                />
              );
            })}
          </div>

          {/* Подпись активного проекта внутри нижней вогнутой дуги (точно по координатам y=744..858 из Figma 1424:2513) */}
          <div className="relative z-[25] mt-3 md:-mt-[4.625rem] flex flex-col items-center text-center px-4">
            <div
              key={activeHeroProj.id}
              className="animate-fade-up flex flex-col items-center"
            >
              <div className="text-[12px] md:text-[14px] text-[#69576F] tabular-nums">
                {activeHeroProj.heroMeta}
              </div>
              <div className="mt-1.5 md:mt-[0.5rem] text-[22px] md:text-[26px] font-medium leading-[1.25] text-[#3F2B46]">
                {fixWidows(activeHeroProj.title)}
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'project', projectId: activeHeroProj.id })
                }
                className="mt-[0.875rem] h-[2.625rem] min-w-[11.5rem] rounded-full bg-[#3F2B46] px-[2.25rem] inline-flex items-center justify-center text-[14px] font-medium text-white hover:bg-[#6B3CF5] transition-colors duration-200"
              >
                Смотреть проект
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 02 — 5 КАРТОЧЕК КАТЕГОРИЙ (СТУДИЙНАЯ МАКРО-СЪЁМКА НА #F6F4F9)   */}
      {/* ===================================================================== */}
      <section className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[5.5rem] relative z-20">
        {/* Верхний ряд: Кресла, Стулья, Столы */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.625rem]">
          {HERO_CATEGORIES.slice(0, 3).map((cat, i) => (
            <Reveal key={cat.id} delay={i * 60} className="h-full">
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryTileClick(cat.id)}
              className="card-lift group relative w-full h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem] flex flex-col justify-between"
            >
              <img
                src={cat.img}
                alt={cat.label}
                className="pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-none object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="relative z-10 flex items-start justify-between w-full">
                <div>
                  <div className="text-[26px] font-medium leading-[1.2] text-[#3F2B46]">
                    {cat.label}
                  </div>
                  <div className="mt-[0.625rem] text-[14px] text-[#69576F] tabular-nums">
                    {cat.priceFrom}
                  </div>
                </div>
                <span className="w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition flex items-center justify-center text-[14px] shrink-0">
                  ↗
                </span>
              </div>

              <div className="relative z-10 text-[14px] text-[#9C90A2]">
                {cat.count}
              </div>
            </button>
            </Reveal>
          ))}
        </div>

        {/* Нижний ряд: Диваны (2/3) + Подстолья и столешницы (1/3) */}
        <div className="mt-[0.625rem] grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-[0.625rem]">
          {/* Широкая карточка Диваны: на мобилке текст сверху как у остальных, диван вписан и не вылезает за правый край */}
          <Reveal delay={180} className="h-full">
          <button
            type="button"
            onClick={() => handleCategoryTileClick('Диваны')}
            className="card-lift group relative w-full h-[22rem] sm:h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem] flex flex-col justify-between sm:block"
          >
            <img
              src={HERO_CATEGORIES[3].img}
              alt="Диваны"
              className="pointer-events-none absolute left-0 bottom-0 w-full h-auto max-h-full hidden sm:block object-contain object-left-bottom transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <img
              src="./images/catalog/golum/1.jpg"
              alt="Диваны"
              className="pointer-events-none absolute max-w-none h-auto sm:hidden mobile-sofa-full"
            />

            {/* Текст Диваны и цена сверху слева на мобилке, справа на sm+ */}
            <div className="relative z-10 flex items-start justify-between w-full sm:block sm:ml-[64%] sm:w-auto">
              <div>
                <div className="text-[26px] font-medium leading-[1.2] text-[#3F2B46]">
                  Диваны
                </div>
                <div className="mt-[0.625rem] text-[14px] text-[#69576F] tabular-nums">
                  {HERO_CATEGORIES[3].priceFrom}
                </div>
              </div>
              <span className="sm:hidden w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] flex items-center justify-center text-[14px] shrink-0">
                ↗
              </span>
            </div>

            <span className="hidden sm:flex absolute right-[1.25rem] top-[1.125rem] z-10 w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition items-center justify-center text-[14px]">
              ↗
            </span>

            <div className="mobile-sofa-count relative z-10 sm:absolute sm:left-[1.25rem] sm:bottom-[1.25rem] text-[14px] text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:drop-shadow-none">
              {HERO_CATEGORIES[3].count}
            </div>
          </button>
          </Reveal>

          {/* Подстолья и столешницы */}
          <Reveal delay={240} className="h-full">
          <button
            type="button"
            onClick={() => handleCategoryTileClick('Подстолья и столешницы')}
            className="card-lift group relative w-full h-[17.625rem] rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden text-left p-[1.25rem] flex flex-col justify-between"
          >
            <img
              src={HERO_CATEGORIES[4].img}
              alt="Подстолья и столешницы"
              className="pointer-events-none absolute right-0 bottom-0 h-[96%] w-auto max-w-none object-contain object-right-bottom transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="relative z-10 flex items-start justify-between w-full">
              <div>
                <div className="text-[26px] font-medium leading-[1.18] text-[#3F2B46] whitespace-pre-line">
                  {HERO_CATEGORIES[4].label}
                </div>
                <div className="mt-[0.625rem] text-[14px] text-[#69576F] tabular-nums">
                  {HERO_CATEGORIES[4].priceFrom}
                </div>
              </div>
              <span className="w-[2.125rem] h-[2.125rem] rounded-full bg-white text-[#3F2B46] group-hover:bg-[#3F2B46] group-hover:text-white transition flex items-center justify-center text-[14px] shrink-0">
                ↗
              </span>
            </div>

            <div className="relative z-10 text-[14px] text-[#9C90A2]">
              {HERO_CATEGORIES[4].count}
            </div>
          </button>
          </Reveal>
        </div>
      </section>

      {/* Крупный фоновый знак DIZIO — наполовину заходит под нижний ряд карточек категорий (как в Figma y=1444 при низе карточек y=1595) */}
      <div
        aria-hidden="true"
        className="dizio-container px-[0.625rem] relative z-0 -mt-[7.5rem] sm:-mt-[9.4rem] mb-[3.25rem] select-none pointer-events-none hidden md:flex justify-center overflow-hidden"
      >
        <img
          src="./images/dizio-logo-dark.svg"
          alt=""
          className="w-full h-auto opacity-[0.035]"
        />
      </div>

      {/* ===================================================================== */}
      {/* БЛОК 03 — ВИТРИНА КАТАЛОГА НА ГЛАВНОЙ (12 МОДЕЛЕЙ)                   */}
      {/* ===================================================================== */}
      <section
        id="section-home-catalog"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-0 scroll-mt-24"
      >
        {/* Заголовок Каталог */}
        <Reveal distance={12} className="flex items-start justify-center gap-1.5">
          <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.32] font-medium text-[#3F2B46]">
            Каталог
          </h2>
          <span className="mt-1 text-[16px] text-[#9C90A2] tabular-nums">
            {homeOnly3d ? PRODUCTS.filter((p) => glbHref(p.id)).length : PRODUCTS.length}
          </span>
        
        </Reveal>

        {/* Строка табов и фильтров: на мобилке сначала горизонтальные категории по левому краю, ниже 1 строка фильтров */}
        <div className="mt-5 md:mt-[1.625rem] pb-3 md:pb-[0.875rem] border-b border-[#F0EDF1] flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-3 md:gap-4">
          {/* Категории: на мобилке 1 строка со скроллом по левому краю крупнее (16px), на md+ по центру */}
          <div className="order-1 md:order-2 mob-hscroll -mx-4 px-4 md:mx-0 md:px-0 flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-5 md:gap-7">
            {homeCatTabs.map((tab) => {
              const isAct = homeCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHomeCat(tab.id)}
                  className={`dz-touch-y relative py-1.5 md:py-1 text-[16px] md:text-[14px] leading-[1.35] whitespace-nowrap shrink-0 transition ${
                    isAct
                      ? 'font-medium text-[#3F2B46]'
                      : 'text-[#9C90A2] hover:text-[#3F2B46]'
                  }`}
                >
                  <span>
                    {tab.id} {homeOnly3d ? homeCatTabs3dCount(tab.id) : tab.label.replace(tab.id + ' ', '')}
                  </span>
                  {isAct && (
                    <span className="absolute left-0 right-0 bottom-0 md:-bottom-[0.9375rem] h-[2px] md:h-[1.5px] bg-[#6B3CF5]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Фильтры: на мобилке строго в 1 строку (слева сортировка, справа Только с 3D), на md+ по краям */}
          <div className="order-2 md:contents flex items-center justify-between gap-2 w-full">
          {/* Левый выпадающий фильтр */}
          <div className="relative md:order-1 shrink-0">
            <button
              type="button"
              onClick={() => setHomeSortOpen((v) => !v)}
              className={`h-[2.375rem] md:h-[2.5rem] md:min-w-[12.25rem] rounded-full px-3.5 md:px-[1.625rem] text-[13px] md:text-[14px] whitespace-nowrap transition-colors duration-200 inline-flex items-center justify-center gap-[0.375rem] ${
                homeSortOpen
                  ? 'bg-[#3F2B46] text-white'
                  : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
              }`}
            >
              <span>{sortLabels[homeSort]}</span>
              <Solar.ChevronDown
                strokeWidth={1.75}
                className={`w-[0.9375rem] h-[0.9375rem] shrink-0 transition-transform duration-200 ${
                  homeSortOpen ? 'rotate-180' : ''
                }`}
              />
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
                    className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[14px] transition ${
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

          {/* Правый переключатель «Только с 3D-моделью» */}
          <button
            type="button"
            aria-pressed={homeOnly3d}
            onClick={() => {
              setHomeOnly3d((v) => !v);
              setHomeSortOpen(false);
            }}
            className={
              'md:order-3 h-[2.375rem] md:h-[2.5rem] md:min-w-[12.25rem] rounded-full px-3.5 md:px-[1.375rem] text-[13px] md:text-[14px] whitespace-nowrap transition-colors duration-200 inline-flex items-center justify-center gap-1.5 md:gap-[0.5rem] shrink-0 ' +
              (homeOnly3d
                ? 'bg-[#3F2B46] text-white'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white')
            }
          >
            {/* Та же иконка Solar Linear, Box Minimalistic, что на бейдже «3D» карточек товаров */}
                        <svg
                          style={{ width: '1rem', height: '1rem' }}
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M10.3851 2.25464L11.7185 2.95435C13.1529 3.70711 13.8701 4.08349 14.2684 4.75983C14.6667 5.43617 14.6667 6.27778 14.6667 7.96101V8.03899C14.6667 9.72222 14.6667 10.5638 14.2684 11.2402C13.8701 11.9165 13.1529 12.2929 11.7185 13.0457L10.3851 13.7454C9.21472 14.3596 8.62951 14.6667 8 14.6667C7.37049 14.6667 6.78528 14.3596 5.61486 13.7454L4.28153 13.0457C2.84708 12.2929 2.12986 11.9165 1.7316 11.2402C1.33333 10.5638 1.33333 9.72222 1.33333 8.03899V7.96101C1.33333 6.27778 1.33333 5.43617 1.7316 4.75983C2.12986 4.08349 2.84708 3.70711 4.28153 2.95435L5.61486 2.25464C6.78528 1.64044 7.37049 1.33333 8 1.33333C8.62951 1.33333 9.21472 1.64044 10.3851 2.25464Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                          />
                          <path
                            d="M14 5L8 8M8 8L2 5M8 8V14.3333"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
            <span>Только с 3D-моделью</span>
            <span className={'tabular-nums ' + (homeOnly3d ? 'text-white/70' : 'text-[#9C90A2]')}>
              {homeCatTabs3dCount(homeCat)}
            </span>
          </button>
          </div>
        </div>

        {/* Сетка карточек (3 ряда по 4 карточки) */}
        <Reveal className="mt-[1.875rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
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
        </Reveal>

        {/* Кнопка «Перейти к каталогу» 256 × 52 по центру */}
        <Reveal distance={12} delay={80} className="mt-[3rem] flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'catalog', category: homeCat })}
            className="w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[14px] font-medium text-white hover:bg-[#2c1d31] transition flex items-center justify-center"
          >
            Перейти к каталогу
          </button>
        </Reveal>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 04 — ТЁМНЫЙ КОНТЕЙНЕР «ИЗГОТОВИМ МЕБЕЛЬ ПО ВАШЕМУ ПРОЕКТУ»      */}
      {/* ===================================================================== */}
      <section
        id="section-custom"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[8.75rem] scroll-mt-24"
      >
        <Reveal className="relative h-auto py-12 sm:py-0 sm:h-[49rem] lg:h-[53rem] w-full rounded-[1.5rem] overflow-hidden bg-[#0D0514] flex items-center justify-center px-5 sm:px-6">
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
            <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.22] font-medium text-white">
              Изготовим
              <br className="md:hidden" />{' '}
              мебель
              <br className="hidden md:inline" />{' '}
              по вашему
              <br className="md:hidden" />{' '}
              проекту
            </h2>
            <p className="mt-4 md:mt-[1.375rem] text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.35] text-white/75">
              По чертежу, 3D-модели или фото
              <br className="md:hidden" />{' '}
              — расчёт за 1 рабочий день
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Прислать фото или проект',
                  subtitle: 'Оставьте контакт и прикрепите визуализацию, чертёж или список.',
                  withFile: true,
                })
              }
              className="mt-[1.875rem] w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
            >
              Прислать фото или проект
            </button>

            <a
              href={MANAGER_PROFILE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-[1.125rem] w-[16rem] text-center inline-flex items-center justify-center text-[14px] text-white/85 hover:text-white transition"
            >
              Написать в Telegram
            </a>
          </div>
        </Reveal>
      </section>

      {/* ===================================================================== */}
      {/* ОБЪЕДИНЁННЫЙ СКРОЛЛ-БЛОК, СТУЛ РОЗА: ПРОЧНОСТЬ, КАРКАС И EASY CLEAN  */}
      {/* ===================================================================== */}
      <ExplodedChairScrollSection />

      {/* ===================================================================== */}
      {/* ФАКТЫ НАДЁЖНОСТИ ПОД НАГРУЗКУ ЗАЛА                                    */}
      {/* ===================================================================== */}
      <section className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[2.5rem]">
        {/* 4 карточки фактов с цифрами */}
        <div className="mt-0 md:mt-[0.75rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {[
            [ShieldCheck, '3 года', 'Гарантия по договору', 'На каркас, сварные швы и пошив каждого изделия в партии.'],
            [Clock, '7+ лет', 'Срок службы в зале', 'Расчётный ресурс при ежедневной ресторанной посадке.'],
            [Layers, '60 000', 'Циклов Мартиндейла', 'Коммерческий велюр, шенилл и букле под трафик вашего зала.'],
            [BadgeCheck, 'ОТК', 'Проверка до упаковки', 'Мастер проверяет геометрию и швы каждого предмета перед отгрузкой.'],
          ].map(([Icon, num, ttl, sub], i) => (
            <Reveal key={num} delay={i * 60} className="rounded-[1.5rem] bg-[#F6F4F9] p-[1.5rem] flex flex-col">
              <div className="flex items-center gap-[12px] h-[34px]">
                <Icon size={24} strokeWidth={1.8} color="#6B3CF5" className="shrink-0" />
                <div className="text-[26px] font-medium leading-[1.3] text-[#3F2B46] tabular-nums">{num}</div>
              </div>
              <div className="mt-[32px]">
                <div className="text-[16px] font-medium leading-[1.3] text-[#3F2B46] whitespace-nowrap">{ttl}</div>
                <div className="mt-[8px] text-[14px] leading-[1.4] text-[#69576F] min-h-[2.8em]">{fixWidows(sub)}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 06 — СОБСТВЕННОЕ ПРОИЗВОДСТВО                                   */}
      {/* ===================================================================== */}
      <section
        id="section-production"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[10rem] scroll-mt-24">
        <Reveal distance={12} className="text-center max-w-[42.5rem] mx-auto">
          <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.22] font-medium text-[#3F2B46]">
            Собственное производство
          </h2>
          <p className="mt-3 md:mt-[0.875rem] text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.45] text-[#69576F]">
            {fixWidows('Полный цикл в Кировской области: работа с металлом и деревом, распил, швейный и обивочный цеха.')}
          </p>
        </Reveal>

        {/* Одна большая карточка с видео цеха (Figma 1776:2339, 1400 × 788, R24) */}
        <Reveal>
        <button
          type="button"
          onClick={() => setVideoOpen(true)}
          aria-label="Смотреть видео из цеха"
          className="group relative mt-6 md:mt-[3.125rem] block w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[1400/788] rounded-[1.5rem] overflow-hidden bg-[#150C1A] text-left"
        >
          <img
            src="./images/production/workshop-video.webp"
            loading="lazy"
            decoding="async"
            alt="Сборочный цех Dizio"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          {/* Круглая кнопка Play: на мобилке в 2 раза меньше, viewBox расширен до 30×28 чтобы не обрезалось справа */}
          <span
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.38)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[2.75rem] h-[2.75rem] md:w-[5rem] md:h-[5rem] rounded-full flex items-center justify-center transition group-hover:scale-105"
            >
            <svg className="w-[1rem] h-[1rem] md:w-[1.75rem] md:h-[1.75rem] translate-x-[1px]" viewBox="0 0 30 28" fill="none">
              <path d="M5.5 5.8724V22.1289C5.5 24.823 8.4567 26.526 10.8627 25.2176L25.81 17.0893C28.2856 15.7431 28.2856 12.2582 25.81 10.912L10.8627 2.7837C8.4567 1.4753 5.5 3.1783 5.5 5.8724Z" stroke="#3F2B46" strokeWidth="1.6" />
            </svg>
          </span>
        </button>
        </Reveal>

        {/* 3 белые карточки 01, 02, 03 (Figma 1776:2372 / 2379 / 2386, 453 × 180, R20) */}
        <div className="mt-[1.25rem] grid grid-cols-1 md:grid-cols-3 gap-[1.25rem]">
          {[
            {
              n: '01',
              icon: './images/production/prod-icon-factory.svg',
              title: 'Прямая цена производства',
              desc: 'Все этапы выполняем в собственных цехах — без посредников и лишних наценок.',
            },
            {
              n: '02',
              icon: './images/production/prod-icon-check.svg',
              title: 'Срок закреплён в договоре',
              desc: 'Стандарт 10 рабочих дней, кастом 15, нестандарт 45. Каждую партию проверяет ОТК перед отгрузкой.',
            },
            {
              n: '03',
              icon: './images/production/prod-icon-delivery.svg',
              title: 'Доставка по всей России',
              desc: 'Отправляем заказы транспортными компаниями в любой регион или выдаём самовывозом со склада в Кирове.',
            },
          ].map((card, i) => (
            <Reveal
              key={card.n}
              delay={i * 60}
              className="rounded-[1.25rem] bg-white px-[1.625rem] pt-[1.875rem] pb-[1.75rem] min-h-[11.25rem] flex flex-col"
            >
              <div className="flex items-start justify-between">
                <img src={card.icon} alt="" aria-hidden="true" width="40" height="40" className="block w-10 h-10" />
                <span className="text-[12px] font-medium leading-[1.25] text-[#9C90A2] tabular-nums pt-[0.3125rem]">
                  {card.n}
                </span>
              </div>
              <div className="mt-[0.9375rem] text-[16px] font-medium leading-[1.2] text-[#3F2B46]">{card.title}</div>
              <p className="mt-[0.625rem] text-[14px] leading-[1.4] text-[#69576F]">{card.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 07 — ДИЗАЙНЕРАМ ИНТЕРЬЕРА (КОМПЛЕКТУЙТЕ ПРОЕКТЫ С DIZIO, 1810:5433) */}
      {/* ===================================================================== */}
      <section
        id="section-designers"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[10rem] scroll-mt-24"
      >
        <Reveal className="rounded-[1.5rem] bg-[#F6F4F9] overflow-hidden px-6 py-8 sm:px-10 sm:py-10 lg:px-[3.125rem] lg:py-[3.125rem] lg:min-h-[46.125rem] grid grid-cols-1 lg:grid-cols-[minmax(0,42.1875rem)_minmax(0,34.5625rem)] justify-between items-center gap-10 lg:gap-8">
          {/* Левая колонка: бейдж + заголовок + описание + 4 карточки выгод + 2 кнопки */}
          <div className="flex flex-col">
            {/* Надзаголовок с иконкой Linear / Design, Tools / Ruler Pen (16×16, #6B3CF5) */}
            <div className="inline-flex items-center gap-[0.625rem]">
              <img
                src="./images/designers/icon-ruler-pen-purple.svg"
                alt=""
                width="16"
                height="16"
                className="block shrink-0"
              />
              <span className="text-[12px] font-medium leading-none text-[#6B3CF5]">
                Партнёрская программа для дизайнеров
              </span>
            </div>

            <h2 className="mt-5 md:mt-[1.875rem] text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.2] font-medium text-[#3F2B46]">
              {fixWidows('Комплектуйте проекты с Dizio')}
            </h2>

            <p className="mt-3 md:mt-[0.9375rem] text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.45] font-normal text-[#69576F] max-w-[40.5rem]">
              {fixWidows('Закрепляем объект за вашим бюро, выплачиваем агентское вознаграждение и указываем авторство в каждом опубликованном кейсе.')}
            </p>

            {/* Сетка 2×2 карточек выгод (330 × 160, R20, шаг 15px) */}
            <div className="mt-[2.5rem] lg:mt-[3.125rem] grid grid-cols-1 sm:grid-cols-2 gap-[0.9375rem] max-w-[42.1875rem]">
              {[
                {
                  title: 'от 10%',
                  icon: './images/designers/icon-sale.svg',
                  desc: 'Агентское вознаграждение по договору сразу после оплаты счёта.',
                  descMaxW: 'max-w-[14.25rem]',
                },
                {
                  title: '90 дней',
                  icon: './images/designers/icon-shield-check.svg',
                  desc: 'Фиксация клиента за вашим бюро в CRM с момента первого расчёта.',
                  descMaxW: 'max-w-[15.5rem]',
                },
                {
                  title: '3D + PDF',
                  icon: './images/designers/icon-ruler-pen.svg',
                  desc: 'Точные модели .max / .obj и чертежи всех 80+ позиций без регистрации.',
                  descMaxW: 'max-w-[18.125rem]',
                },
                {
                  title: 'Бокс тканей',
                  icon: './images/designers/icon-palette.svg',
                  desc: 'Доставим бокс с образцами тканей Easy Clean и выкрасами массива курьером в студию.',
                  descMaxW: 'max-w-[18.125rem]',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[1.25rem] bg-white p-4 sm:p-[1.25rem] min-h-[8.5rem] sm:min-h-[10rem] h-full flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-[24px] sm:text-[26px] font-medium leading-[1.2] text-[#3F2B46] tabular-nums">
                      {card.title}
                    </div>
                    <span className="w-[2.5rem] h-[2.5rem] rounded-[0.625rem] bg-[#F6F4F9] flex items-center justify-center shrink-0">
                      <img
                        src={card.icon}
                        alt=""
                        width="18"
                        height="18"
                        className="block shrink-0"
                      />
                    </span>
                  </div>

                  <p
                    className={`mt-3 sm:mt-4 text-[12px] tracking-[-0.01em] sm:tracking-normal sm:text-[14px] font-normal leading-[1.38] sm:leading-[1.4] text-[#69576F] min-h-[2.76em] max-w-none sm:${card.descMaxW}`}
                  >
                    {fixWidows(card.desc)}
                  </p>
                </div>
              ))}
            </div>

            {/* Кнопки действий: на мобилке строго одной ширины (w-full), на sm+ прежние */}
            <div className="mt-6 sm:mt-[2.5rem] lg:mt-[3.125rem] flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Партнёрская программа для дизайнеров',
                    subtitle:
                      'Закрепим объект за вашим бюро, пришлём условия вознаграждения от 10% и отправим бокс тканей курьером.',
                  })
                }
                className="w-full sm:w-[15rem] h-[3.25rem] rounded-full bg-[#6B3CF5] px-5 text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                Условия для дизайнеров
              </button>

              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-[15rem] h-[3.25rem] rounded-full bg-white px-5 inline-flex items-center justify-center text-[14px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition"
              >
                Написать в Telegram
              </a>
            </div>
          </div>

          {/* Правая композиция: портрет дизайнера с веером тканей и выкрасов внутри белого знака D (553 × 575, голова выходит за верхний контур D) */}
          <div className="w-full max-w-[26rem] sm:max-w-[31rem] lg:max-w-[34.5625rem] mx-auto lg:mx-0 lg:-mt-[0.75rem]">
            <div className="relative w-full aspect-[553/575] select-none pointer-events-none">
              {/* 1. Белый фоновый знак D (x: 0, top: 8.668%, 553 × 525) */}
              <img
                src="./images/designers/dizio-d-bg.svg"
                alt=""
                aria-hidden="true"
                style={{
                  left: '0%',
                  top: '8.6678%',
                  width: '100%',
                  height: '91.3043%',
                }}
                className="absolute block max-w-none"
              />

              {/* 2. Портрет, замаскированный по контуру знака D (обрезает низ и правый локоть строго по силуэту D) */}
              <div
                aria-hidden="true"
                style={{
                  left: '0%',
                  top: '8.6678%',
                  width: '100%',
                  height: '91.3043%',
                  maskImage: 'url("./images/designers/dizio-d-mask.svg")',
                  WebkitMaskImage: 'url("./images/designers/dizio-d-mask.svg")',
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }}
                className="absolute overflow-hidden"
              >
                <div
                  style={{
                    left: '2.8933%',
                    top: '-9.4933%',
                    width: '91.8626%',
                    height: '109.5238%',
                  }}
                  className="absolute overflow-hidden"
                >
                  <img
                    src="./images/designers/designer-portrait.webp"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{
                      top: '-6.11%',
                      height: '117.56%',
                    }}
                    className="absolute left-0 w-full max-w-none"
                  />
                </div>
              </div>

              {/* 3. Верхний pop-out слой (y: 0..79.304% — голова и плечо свободно выходят за верхний и внутренний контур D без шва) */}
              <div
                style={{
                  left: '2.8933%',
                  top: '0%',
                  width: '91.8626%',
                  height: '100%',
                  clipPath: 'inset(0 0 20.6957% 0)',
                  WebkitClipPath: 'inset(0 0 20.6957% 0)',
                }}
                className="absolute overflow-hidden"
              >
                <img
                  src="./images/designers/designer-portrait.webp"
                  alt="Дизайнер интерьера с образцами тканей Easy Clean и выкрасами массива Dizio"
                  loading="lazy"
                  decoding="async"
                  style={{
                    top: '-6.11%',
                    height: '117.56%',
                  }}
                  className="absolute left-0 w-full max-w-none"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 08 — ГОТОВЫЕ ПОДБОРКИ ПОД ФОРМАТ ЗАЛА (FIGMA 1776:2436)          */}
      {/* ===================================================================== */}
      <section
        id="section-sets"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[10rem] scroll-mt-24"
      >
        <Reveal distance={12} className="flex items-start justify-center gap-1.5">
          <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.32] font-medium text-[#3F2B46]">
            Готовые подборки
          </h2>
          <span className="mt-0.5 md:mt-1 text-[14px] md:text-[16px] text-[#9C90A2] tabular-nums">12</span>
        </Reveal>

        {/* Текстовые табы форматов заведений: на мобилке 1 строка со скроллом по левому краю */}
        <div className="mt-5 md:mt-[1.875rem] pb-3 md:pb-[1.1875rem] border-b border-[#F0EDF1] mob-hscroll -mx-4 px-4 md:mx-0 md:px-0 flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-6 md:gap-8">
          {setsTabs.map((t) => {
            const isAct = setsTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSetsTab(t.id)}
                className={`dz-touch-y relative pb-[0.3125rem] text-[15px] md:text-[14px] leading-[1.32] whitespace-nowrap shrink-0 transition ${
                  isAct
                    ? 'font-medium text-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                <span>{t.label}</span>
                {isAct && (
                  <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#6B3CF5]" />
                )}
              </button>
            );
          })}
        </div>

        {/* По 2 крупные белые карточки подборок в ряд (зазор 12px = 0.75rem) */}
        <Reveal className="mt-[1.875rem] grid grid-cols-1 lg:grid-cols-2 gap-[0.75rem]">
          {filteredSets.map((set) => (
            <CuratedSetCard
              key={set.id}
              set={set}
              onOpenSetInCart={handleOpenSetInCart}
              onNavigate={onNavigate}
            />
          ))}
        </Reveal>

        {setsTab === 'Все' && (
          <div className="mt-[4.5rem] flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllSets((v) => !v)}
              className="w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[14px] font-medium text-white hover:bg-[#2c1d31] transition flex items-center justify-center"
            >
              {showAllSets ? 'Свернуть подборки' : 'Показать ещё подборки'}
            </button>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 09 — КАК ПРОХОДИТ ЗАКАЗ (1-в-1 Figma 1553:1311)                  */}
      {/* ===================================================================== */}
      <section
        id="section-order"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[10rem] scroll-mt-24">
        <Reveal distance={12} className="text-center mx-auto">
          <h2 className="text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.2] font-medium text-[#3F2B46]">
            Как проходит заказ
          </h2>
          <p className="mt-3 md:mt-[0.75rem] mx-auto max-w-[37rem] text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.4] text-[#69576F]">
            {fixWidows('Фиксируем дату отгрузки в договоре и проверяем всю партию в отделе контроля качества перед отправкой.')}
          </p>
        </Reveal>

        {/* 4 карточки 341 × 249, шаг 12px; линия-коннектор 1px #E6E3E8 идёт от плашки иконки через кружок номера к следующей карточке */}
        <div className="relative mt-[2.5rem] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
          {ORDER_STEPS.map((step, idx) => (
            <Reveal
              key={step.num}
              delay={idx * 60}
              className="relative rounded-[1.5rem] bg-[#F6F4F9] h-[15.5625rem]"
            >
              {/* Белая плашка 44 × 44, r10, с фиолетовой иконкой Solar 22 × 22 */}
              <span className="absolute left-[1.875rem] top-[1.875rem] w-[2.75rem] h-[2.75rem] rounded-[0.625rem] bg-white flex items-center justify-center">
                <img
                  src={'images/order-steps/' + step.icon + '.svg'}
                  alt=""
                  width={22}
                  height={22}
                  className="block w-[1.375rem] h-[1.375rem]"
                />
              </span>

              {/* Линия от правого края плашки иконки до кружка номера */}
              <span
                aria-hidden="true"
                className="hidden lg:block absolute left-[4.625rem] right-[4.625rem] top-[3.25rem] h-px bg-[#E6E3E8]"
              />
              {/* Линия от кружка номера через зазор 12px до плашки иконки следующей карточки */}
              {idx < ORDER_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute left-[calc(100%-1.875rem)] top-[3.25rem] w-[4.5rem] h-px bg-[#E6E3E8]"
                />
              )}

              {/* Белый кружок 44 × 44 с номером шага (белое стекло 38%, blur 8px) */}
              <span
                className="absolute right-[1.875rem] top-[1.875rem] w-[2.75rem] h-[2.75rem] rounded-full flex items-center justify-center text-[12px] font-medium text-[#9C90A2] tabular-nums"
                style={{
                  background: 'rgba(255, 255, 255, 0.38)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                {step.num}
              </span>

              <h3 className="absolute left-[1.875rem] top-[7.75rem] text-[26px] font-medium leading-[1.2] text-[#3F2B46] whitespace-nowrap">
                {step.title}
              </h3>
              <p
                className="absolute left-[1.5rem] right-[1.5rem] md:left-[1.875rem] md:right-auto top-[10.25rem] md:top-[10.5rem] text-[14px] leading-[1.38] md:leading-[1.45] text-[#69576F]"
                style={{ maxWidth: step.descWidth }}
              >
                {fixWidows(step.desc)}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* БЛОК 10 — ЧАСТЫЕ ВОПРОСЫ + АКТУАЛЬНАЯ ФОРМА СВЯЗИ (1553:1247 / 1713:960) */}
      {/* ===================================================================== */}
      <section
        id="section-faq"
        className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-[10rem] scroll-mt-24"
      >
        {/* Заголовок над обеими колонками: на мобилке по центру */}
        <Reveal as="h2" distance={12} className="text-center lg:text-left text-[24px] leading-[1.2] md:text-[40px] md:leading-[1.32] font-medium text-[#3F2B46]">
          Частые вопросы
        </Reveal>

        <div className="mt-[2.25rem] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_29rem] gap-[1.25rem] items-stretch">
          {/* Левая колонка: 6 белых карточек вопросов с зазором 5px (Figma 1958:1263) */}
          <div className="flex flex-col gap-[5px]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal
                  key={faq.num}
                  distance={12}
                  delay={Math.min(idx, 4) * 60}
                  className={`w-full rounded-[1.25rem] bg-white pl-4 pr-4 md:pl-[1.75rem] md:pr-[1.5rem] ${
                    isOpen ? 'pt-4 pb-5 md:pt-[1.625rem] md:pb-[1.75rem]' : 'py-4 md:py-[1.375rem]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[4.25rem] md:min-h-0 flex items-center justify-between gap-3 md:gap-4 text-left"
                  >
                    <div className="flex items-center gap-3 md:gap-[1.5rem] min-w-0 flex-1">
                      <span
                        className={`w-[1.5rem] shrink-0 text-[12px] font-medium leading-[1.125rem] tabular-nums ${
                          isOpen ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'
                        }`}
                      >
                        {faq.num}
                      </span>
                      <span className="text-[14px] leading-[1.38] md:text-[16px] md:leading-[1.5] font-medium text-[#3F2B46]">
                        {fixWidows(faq.q)}
                      </span>
                    </div>

                    <span className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] flex items-center justify-center shrink-0">
                      <img
                        src={isOpen ? './images/icons/faq-minus.svg' : './images/icons/faq-plus.svg'}
                        alt=""
                        aria-hidden="true"
                        width="16"
                        height="16"
                        className="block w-4 h-4"
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-3 md:mt-[1rem] pl-[2.25rem] pr-2 md:pl-[3rem] md:pr-[3.5rem] text-[14px] leading-[1.38] md:leading-[1.375rem] text-[#69576F]">
                      {fixWidows(faq.a)}
                    </p>
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* Правая колонка: актуальная форма связи прототипа (по умолчанию «Позвонить по телефону») */}
          <Reveal delay={120} className="h-full">
            <UniversalLeadForm variant="inline" onToast={onToast} />
          </Reveal>
        </div>
      </section>

      {/* Попап «ТЗ на съёмку видео с производства» вместо заглушки видео из цеха */}
      {videoOpen &&
        createPortal(
          <div
            onClick={() => setVideoOpen(false)}
            className="fixed inset-0 z-[90] bg-[#150A19]/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="video-tz-title"
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-[52rem] rounded-[1.5rem] bg-white p-6 sm:p-8 lg:p-[2.5rem] text-[#3F2B46] animate-fade-up"
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Закрыть"
                className="absolute top-[1.25rem] right-[1.25rem] w-[2.75rem] h-[2.75rem] rounded-full bg-[#F5F4F9] hover:bg-[#6B3CF5] hover:text-white text-[#3F2B46] transition-colors duration-200 flex items-center justify-center"
              >
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>

              <div className="pr-[3.5rem]">
                <h3 id="video-tz-title" className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#3F2B46]">
                  ТЗ на съёмку видео с производства
                </h3>
                <p className="mt-[0.75rem] max-w-[42rem] text-[14px] leading-[1.45] text-[#69576F]">
                  Короткий ролик 30–45 секунд в формате 16:9 для главной страницы: показать масштаб фабрики, оборудование, живых мастеров и путь мебели по цехам. Должен хорошо читаться даже без звука.
                </p>
              </div>

              <div className="mt-[1.75rem] text-[16px] font-medium leading-[1.3] text-[#3F2B46]">
                Какие цеха подснять
              </div>
              <div className="mt-[0.75rem] flex flex-col gap-[0.5rem]">
                {[
                  ['01', 'Металлоцех', 'Сварка, гибка и зачистка каркасов, станки, линия порошковой покраски.'],
                  ['02', 'Столярный цех и раскрой', 'Раскрой фанеры и листовых материалов, сборка деревянных оснований и столешниц.'],
                  ['03', 'Швейный и обивочный цех', 'Раскрой ткани, строчка швов, натяжка обивки и финальная сборка мягкой мебели.'],
                  ['04', 'Цех нестандартной мебели', 'Индивидуальные модели и сложные изделия под проекты заведений.'],
                  ['05', 'ОТК и упаковка', 'Проверка швов и каркаса перед отправкой, готовая партия на отгрузке.'],
                ].map(([n, t, d]) => (
                  <div
                    key={n}
                    className="rounded-[1rem] bg-[#F5F4F9] px-[1.125rem] py-[0.75rem] flex gap-[0.875rem]"
                  >
                    <span className="pt-[0.125rem] text-[12px] font-medium leading-[1.25rem] text-[#6B3CF5] tabular-nums shrink-0">
                      {n}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium leading-[1.4] text-[#3F2B46]">{t}</div>
                      <p className="mt-[0.25rem] text-[14px] leading-[1.4] text-[#69576F]">{d}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-[1.5rem] text-[16px] font-medium leading-[1.3] text-[#3F2B46]">
                Главные акценты в кадре
              </div>
              <div className="mt-[0.75rem] grid grid-cols-1 sm:grid-cols-3 gap-[0.625rem]">
                {[
                  ['Масштабность', 'Общие пролёты по цехам, ряды готовой мебели и просторные рабочие зоны.'],
                  ['Этапность', 'Путь одного изделия по шагам: заготовка, каркас, покраска, обивка, готовый стул или диван.'],
                  ['Станки и люди', 'Крупные планы оборудования и живой работы мастеров, швей и сборщиков в кадре.'],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-[1rem] bg-[#F5F4F9] px-[1.125rem] py-[1rem]">
                    <div className="text-[14px] font-medium leading-[1.4] text-[#3F2B46]">{t}</div>
                    <p className="mt-[0.375rem] text-[14px] leading-[1.4] text-[#69576F]">{d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-[1.75rem] flex justify-end">
                <button
                  type="button"
                  onClick={() => setVideoOpen(false)}
                  className="h-[3rem] rounded-full bg-[#3F2B46] px-[1.75rem] text-[14px] font-medium text-white hover:bg-[#2c1d31] transition-colors duration-200 flex items-center justify-center"
                >
                  Понятно, закрыть
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
