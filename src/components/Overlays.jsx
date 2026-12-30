import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import QtyInput from './QtyInput';
import {
  PRODUCTS,
  PROJECTS,
  HERO_CATEGORIES,
  MANAGER_PROFILE,
  SOCIAL_LINKS,
  findProduct,
  formatRub,
} from '../data/dizioData';
import * as Solar from './SolarIcons';
import UniversalLeadForm from './UniversalLeadForm';

/**
 * Прелоадер (Figma 1932:7338): тёмный фон #120A16, линия по центру экрана (трек #9C90A2, активная часть #F0EDF1, 1px),
 * счётчик процентов снизу по центру (Inter Regular, белый, 26px).
 * Логотип DIZIO сверху стоит ровно на месте логотипа шапки: координаты синхронизируются с реальным <img> шапки.
 * После 100% фон, линия и проценты растворяются, а логотип плавно меняет цвет с белого на тёмный цвет шапки.
 */
const PRELOADER_COUNT_MS = 1250;
const PRELOADER_HOLD_MS = 140;
const PRELOADER_FADE_MS = 500;

function DizioLogoSvg({ fill, style }) {
  return (
    <svg viewBox="0 0 311 78" fill="none" xmlns="http://www.w3.org/2000/svg" style={style} aria-hidden="true">
      <path d="M43.8779 0.00292969C65.5977 0.272858 83.1201 17.6292 83.1201 39C83.1201 60.5391 65.3209 78 43.3643 78H17.5439V60.4902H0V42.9795H26.3154C31.1598 42.9795 35.0867 46.8992 35.0869 51.7344V60.3096H43.3643C55.3612 60.3096 65.0869 50.7688 65.0869 39C65.0869 27.2312 55.3612 17.6904 43.3643 17.6904H17.5439V0H43.3643L43.8779 0.00292969Z" fill={fill} />
      <path d="M109.352 78H91.3174V0H109.352V78Z" fill={fill} />
      <path d="M180.666 0C185.646 2.13537e-07 189.683 3.96055 189.683 8.8457V18.4951L148.459 60.3096H189.815V78H132.436C127.456 77.9998 123.419 74.0393 123.419 69.1543V60.3096L166.4 17.6904H123.286V0H180.666Z" fill={fill} />
      <path d="M223.291 78H205.258V0H223.291V78Z" fill={fill} />
      <path d="M271.244 0C293.201 4.85382e-05 311 17.4609 311 39C311 60.5391 293.201 78 271.244 78C249.288 78 231.488 60.5391 231.488 39C231.488 17.4609 249.288 0 271.244 0ZM271.244 17.6904C259.247 17.6904 249.521 27.2312 249.521 39C249.521 50.7688 259.247 60.3096 271.244 60.3096C283.241 60.3095 292.967 50.7688 292.967 39C292.967 27.2312 283.241 17.6905 271.244 17.6904Z" fillRule="evenodd" clipRule="evenodd" fill={fill} />
    </svg>
  );
}

export function PreloaderOverlay({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [logoRect, setLogoRect] = useState(null);
  const speedRef = useRef(1);
  const leavingRef = useRef(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  // Позиция логотипа = позиция видимого логотипа в шапке сайта (с точностью до пикселя на любой ширине)
  useLayoutEffect(() => {
    const measure = () => {
      const imgs = Array.from(document.querySelectorAll('header img[alt="DIZIO"]'));
      const visible = imgs.find((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      if (visible) {
        const r = visible.getBoundingClientRect();
        setLogoRect({ top: r.top, left: r.left, width: r.width, height: r.height });
      }
    };
    measure();
    // Логотип шапки может получить размер только после загрузки SVG или позже при монтировании
    let rafId = 0;
    let tries = 0;
    const retry = () => {
      tries += 1;
      measure();
      if (tries < 240) rafId = requestAnimationFrame(retry);
    };
    rafId = requestAnimationFrame(retry);
    const imgs = Array.from(document.querySelectorAll('header img[alt="DIZIO"]'));
    imgs.forEach((el) => el.addEventListener('load', measure));
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(rafId);
      imgs.forEach((el) => el.removeEventListener('load', measure));
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let elapsed = 0;
    let last = performance.now();
    let holdTimer = 0;
    let doneTimer = 0;
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      elapsed += (now - last) * speedRef.current;
      last = now;
      const t = Math.min(1, elapsed / PRELOADER_COUNT_MS);
      setProgress(easeOutCubic(t) * 100);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => {
          leavingRef.current = true;
          setLeaving(true);
          doneTimer = window.setTimeout(() => doneRef.current && doneRef.current(), PRELOADER_FADE_MS + 20);
        }, PRELOADER_HOLD_MS);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(holdTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  // Клик по прелоадеру мягко ускоряет завершение
  const handleClick = () => {
    if (!leavingRef.current) speedRef.current = 4;
  };

  const pct = Math.round(progress);
  const fadeStyle = {
    opacity: leaving ? 0 : 1,
    transition: 'opacity ' + PRELOADER_FADE_MS + 'ms ease-out',
  };
  const logoFade = { transition: 'opacity ' + PRELOADER_FADE_MS + 'ms ease-out' };

  return (
    <div
      onClick={handleClick}
      data-preloader
      data-leaving={leaving ? 'true' : 'false'}
      className="fixed inset-0 z-[120] select-none overflow-hidden"
      style={{ pointerEvents: leaving ? 'none' : 'auto', cursor: 'default' }}
    >
      {/* Тёмный фон */}
      <div className="absolute inset-0 bg-[#120A16]" style={fadeStyle} />

      {/* Линия загрузки по центру экрана: отступ 50/1920 ширины с каждой стороны, толщина 1px */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] w-[94.7917%]"
        style={fadeStyle}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[#9C90A2]" />
        <div
          className="absolute left-0 top-0 h-full bg-[#F0EDF1]"
          style={{ width: progress + '%' }}
          data-preloader-bar
        />
      </div>

      {/* Проценты снизу по центру */}
      <div
        className="absolute left-1/2 -translate-x-1/2 text-white tabular-nums leading-none whitespace-nowrap"
        style={{
          ...fadeStyle,
          bottom: '4.63vh',
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          fontWeight: 400,
          fontSize: '26px',
          fontVariantNumeric: 'tabular-nums',
        }}
        data-preloader-pct
      >
        <span>{pct}</span>
        <span>%</span>
      </div>

      {/* Логотип DIZIO ровно на месте логотипа шапки: белый слой поверх тёмного, при растворении белый уходит */}
      {logoRect && (
        <div
          className="absolute"
          data-preloader-logo
          style={{ top: logoRect.top, left: logoRect.left, width: logoRect.width, height: logoRect.height }}
        >
          <DizioLogoSvg fill="#3F2B46" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }} />
          <DizioLogoSvg
            fill="#FFFFFF"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', opacity: leaving ? 0 : 1, ...logoFade }}
          />
        </div>
      )}
    </div>
  );
}

/**
 * Полноэкранное меню — строго разделы Спринта 1
 */
export function MenuOverlay({
  onClose,
  onNavigate,
}) {
  const navItems = [
    { id: 'catalog', label: 'Каталог', dest: { page: 'catalog', category: 'Все' } },
    { id: 'projects', label: 'Проекты', dest: { page: 'projects' } },
    { id: 'designers', label: 'Дизайнерам', dest: { page: 'home', hash: 'section-designers' } },
    { id: 'custom', label: 'На заказ', dest: { page: 'home', hash: 'section-custom' } },
    { id: 'contacts', label: 'Контакты', dest: { page: 'home', hash: 'section-faq' } },
  ];

  const getSocialUrl = (matcher, fallback) => {
    const found = SOCIAL_LINKS.find((s) => matcher.test(s.id || '') || matcher.test(s.label || ''));
    return found?.url || fallback;
  };
  const vkUrl = getSocialUrl(/vk|вконт/i, 'https://vk.com');
  const tgUrl = getSocialUrl(/tg|tele/i, MANAGER_PROFILE.telegramUrl);
  const ytUrl = getSocialUrl(/yt|you/i, 'https://youtube.com');

  return (
    <div className="fixed inset-0 z-[90] bg-[#FAF9FC] flex flex-col animate-fade-up overflow-y-auto">
      {/* Верхняя полоса меню: логотип слева, только крестик закрытия справа */}
      <div className="dizio-container h-[4rem] px-4 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            onClose();
          }}
          aria-label="На главную Dizio"
          className="flex items-center"
        >
          <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[1.125rem] w-auto" />
        </button>

        <button
          type="button"
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
          aria-label="Закрыть меню"
        >
          <Solar.Close className="w-4 h-4" />
        </button>
      </div>

      {/* Тело меню: только 5 разделов (как в десктопной шапке) + 3 иконки соцсетей */}
      <div className="dizio-container flex-1 px-4 pt-8 pb-10 flex flex-col justify-between">
        <nav aria-label="Основное меню" className="flex flex-col items-start gap-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.dest);
                onClose();
              }}
              className="text-[24px] leading-[1.2] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition whitespace-nowrap text-left"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-12 flex items-center gap-3">
          <a
            href={vkUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="ВКонтакте"
            className="w-11 h-11 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.162 18.994c.609 0 .858-.406.851-.915-.031-1.917.714-2.949 2.059-1.604 1.488 1.488 1.796 2.519 3.603 2.519h3.2c.808 0 1.126-.26 1.126-.668 0-.863-1.421-2.386-2.625-3.504-1.686-1.565-1.765-1.602-.313-3.486 1.801-2.339 4.157-5.336 2.073-5.336h-3.981c-.772 0-.828.435-1.103 1.083-.995 2.347-2.886 5.387-3.604 4.922-.751-.485-.407-2.406-.35-5.261.015-.754.011-1.271-1.141-1.539-.629-.145-1.241-.205-1.809-.205-2.273 0-3.841.953-2.95 1.119 1.571.293 1.42 3.692 1.054 5.16-.638 2.556-3.036-2.024-4.035-4.305-.241-.548-.315-.974-1.175-.974h-3.255c-.492 0-.787.16-.787.516 0 .602 2.96 6.72 5.786 9.77 2.756 2.975 5.48 2.708 7.376 2.708Z" />
            </svg>
          </a>
          <a
            href={tgUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="w-11 h-11 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434Z" />
            </svg>
          </a>
          <a
            href={ytUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="w-11 h-11 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Быстрый поиск по каталогу и проектам (⌘K)
 */
export function SearchModal({ onClose, onNavigate, onAddToCart }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedProjects = useMemo(() => {
    if (!q) return PROJECTS.slice(0, 4);
    return PROJECTS.filter(
      (pr) =>
        (pr.title || '').toLowerCase().includes(q) ||
        (pr.city || '').toLowerCase().includes(q) ||
        (pr.badge || '').toLowerCase().includes(q) ||
        (pr.designer || '').toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <div
      className="fixed inset-0 z-[90] bg-[#150A19]/50 backdrop-blur-[2px] flex items-start justify-center pt-16 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[45rem] rounded-[1.5rem] bg-[#FAF9FC] p-6 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 rounded-[1rem] bg-[#F6F4F9] px-4 h-[3rem]">
          <Solar.Search className="w-4 h-4 text-[#69576F] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по моделям, артикулам и проектам..."
            className="w-full bg-transparent text-[16px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#9C90A2] hover:bg-[#F6F4F9] hover:text-[#3F2B46] transition shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="mt-5 max-h-[26.25rem] overflow-y-auto space-y-5 pr-1">
          <div>
            <div className="text-[12px] text-[#9C90A2] mb-2.5">
              Модели каталога ({matchedProducts.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {matchedProducts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-[1.125rem] bg-white p-3 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'product', productId: p.id });
                      onClose();
                    }}
                    className="flex items-center gap-3 min-w-0 text-left flex-1"
                  >
                    <div className="w-[3rem] h-[3rem] rounded-[0.75rem] bg-[#F7F5F3] flex items-center justify-center shrink-0">
                      <img
                        src={p.fitImage || p.image}
                        alt={p.name}
                        className="w-[2.5rem] h-[2.5rem] object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[16px] font-medium text-[#3F2B46] truncate">
                        {p.name}
                      </div>
                      <div className="text-[12px] text-[#9C90A2] tabular-nums">
                        от {formatRub(p.prices[1])}
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        productId: p.id,
                        fabricCat: p.defaultCat || 1,
                        qty: 1,
                      })
                    }
                    className="w-[2.125rem] h-[2.125rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center shrink-0 leading-none"
                    title="В корзину"
                    aria-label="Добавить в корзину"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="block">
                      <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {matchedProjects.length > 0 && (
            <div>
              <div className="text-[12px] text-[#9C90A2] mb-2.5">
                Реализованные проекты
              </div>
              <div className="space-y-2">
                {matchedProjects.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'project', projectId: pr.id });
                      onClose();
                    }}
                    className="w-full rounded-[1rem] bg-white p-3 flex items-center justify-between gap-3 text-left hover:bg-[#F6F4F9] transition"
                  >
                    <div>
                      <div className="text-[16px] font-medium text-[#3F2B46]">
                        {pr.title}
                      </div>
                      <div className="text-[12px] text-[#69576F]">
                        {[pr.city, pr.badge, pr.designer].filter(Boolean).join(', ')}
                      </div>
                    </div>
                    <span className="text-[12px] text-[#6B3CF5]">Открыть →</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Панель «Избранное» (простые живые формулировки без нейрослопа)
 */
export function FavoritesDrawer({
  favorites = [],
  cart = [],
  onToggleFavorite,
  onAddToCart,
  onChangeProductQty,
  onNavigate,
  onClose,
}) {
  const favItems = useMemo(() => {
    const seen = new Set();
    const result = [];
    favorites.forEach((id) => {
      const p = PRODUCTS.find((item) => item.id === id || item.alias === id);
      if (p && !seen.has(p.id)) {
        seen.add(p.id);
        result.push(p);
      }
    });
    return result;
  }, [favorites]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-[#150A19]/45 backdrop-blur-[2px] flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[27.5rem] h-full bg-[#FAF9FC] p-6 flex flex-col justify-between shadow-2xl animate-fade-up"
      >
        <div className="flex-1 overflow-y-auto">
          <div className="flex items-center justify-between pb-4 border-b border-[#F0EDF1]">
            <div className="text-[26px] font-medium text-[#3F2B46]">
              Избранное{' '}
              <span className="text-[16px] text-[#9C90A2] tabular-nums">
                {favItems.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition-colors duration-200 flex items-center justify-center"
              aria-label="Закрыть"
            >
              <svg
                style={{ width: '0.75rem', height: '0.75rem' }}
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5" />
              </svg>
            </button>
          </div>

          {favItems.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-[16px] font-medium text-[#3F2B46]">
                Пока нет сохранённых моделей
              </div>
              <p className="mt-2 text-[12px] text-[#69576F]">
                Нажмите на сердечко на любой карточке в каталоге, чтобы отложить модель.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {favItems.map((p) => {
                const inCartQty = cart
                  .filter(
                    (c) =>
                      c.productId === p.id || (p.alias && c.productId === p.alias)
                  )
                  .reduce((sum, c) => sum + (Number(c.qty) || 0), 0);
                const displayPrice =
                  p.exactCardPrice && p.defaultCat
                    ? p.prices[p.defaultCat] || p.prices[1]
                    : p.prices[1];
                const firstSwatch = p.swatches?.[0] || {
                  name: p.fabricLabel || 'Базовый тон',
                  hex: '#D8CCB8',
                };
                const swatchLabel = p.fabricLabel
                  ? `${p.fabricLabel}, ${firstSwatch.name}`
                  : firstSwatch.name;

                return (
                  <div
                    key={p.id}
                    className="rounded-[1.25rem] bg-white p-3.5 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'product', productId: p.id });
                        onClose();
                      }}
                      className="flex items-center gap-3 min-w-0 text-left flex-1"
                    >
                      <div className="w-[3.875rem] h-[3.875rem] rounded-[0.875rem] bg-[#F6F4F9] flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={p.fitImage || p.image}
                          alt={p.name}
                          className="w-[3.25rem] h-[3.25rem] object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] font-medium text-[#3F2B46] truncate">
                          {p.name}
                        </div>
                        <div className="mt-0.5 text-[12px] text-[#69576F] tabular-nums">
                          {p.exactCardPrice ? '' : 'от '}
                          {formatRub(displayPrice)}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {inCartQty > 0 ? (
                        <div className="h-[2.125rem] rounded-full bg-[#EFEAF8] p-[0.1875rem] inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeProductQty
                                ? onChangeProductQty(p.id, -1, {
                                    fabricCat: p.defaultCat || 1,
                                    swatchName: swatchLabel,
                                    swatchHex: firstSwatch.hex,
                                  })
                                : null
                            }
                            aria-label="Убавить 1 шт."
                            className="w-[1.75rem] h-[1.75rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition-colors duration-200 flex items-center justify-center text-[14px] leading-none"
                          >
                            −
                          </button>
                          <QtyInput
                            value={inCartQty}
                            className="px-1.5 text-[#3F2B46]"
                            onCommit={(n) =>
                              onChangeProductQty
                                ? onChangeProductQty(p.id, n - inCartQty, {
                                    fabricCat: p.defaultCat || 1,
                                    swatchName: swatchLabel,
                                    swatchHex: firstSwatch.hex,
                                  })
                                : null
                            }
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onChangeProductQty
                                ? onChangeProductQty(p.id, 1, {
                                    fabricCat: p.defaultCat || 1,
                                    swatchName: swatchLabel,
                                    swatchHex: firstSwatch.hex,
                                  })
                                : onAddToCart({
                                    productId: p.id,
                                    fabricCat: p.defaultCat || 1,
                                    swatchName: swatchLabel,
                                    swatchHex: firstSwatch.hex,
                                    qty: 1,
                                  })
                            }
                            aria-label="Добавить 1 шт."
                            className="w-[1.75rem] h-[1.75rem] rounded-full bg-[#6B3CF5] text-white hover:bg-[#5b2ee6] transition-colors duration-200 flex items-center justify-center text-[14px] leading-none"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onAddToCart({
                              productId: p.id,
                              fabricCat: p.defaultCat || 1,
                              swatchName: swatchLabel,
                              swatchHex: firstSwatch.hex,
                              qty: 1,
                            })
                          }
                          className="h-[2.125rem] rounded-full bg-[#F6F4F9] px-3.5 text-[14px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition-colors duration-200 whitespace-nowrap"
                        >
                          + В корзину
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(p.id)}
                        aria-label="Убрать из избранного"
                        className="w-[2.125rem] h-[2.125rem] rounded-full bg-[#F6F4F9] text-[#69576F] hover:bg-[#6B3CF5] hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0"
                      >
                        <svg
                          style={{ width: '0.6875rem', height: '0.6875rem' }}
                          viewBox="0 0 12 12"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        >
                          <path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {favItems.length > 0 && (
          <div className="pt-4 border-t border-[#F0EDF1]">
            <button
              type="button"
              onClick={() => {
                onAddToCart(
                  favItems.map((p) => ({
                    productId: p.id,
                    fabricCat: p.defaultCat || 1,
                    qty: 1,
                  }))
                );
                onClose();
                onNavigate({ page: 'cart' });
              }}
              className="h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition"
            >
              Добавить всё в корзину ({favItems.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Универсальный поп-ап «Связь с менеджером» (по актуальному макету Figma 1654:674)
 */
export function ManagerModal({ payload = {}, onClose, onToast }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-[#150A19]/50 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[29.25rem] flex justify-center"
      >
        <UniversalLeadForm
          variant="modal"
          initialChannel={payload.channel === 'telegram' ? 'telegram' : 'phone'}
          withFile={Boolean(payload.withFile)}
          title={payload.withFile && payload.title ? payload.title : null}
          subtitle={payload.withFile && payload.subtitle ? payload.subtitle : null}
          onClose={onClose}
          onToast={onToast}
        />
      </div>
    </div>
  );
}
