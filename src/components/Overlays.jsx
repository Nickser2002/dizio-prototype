import React, { useState, useMemo, useEffect, useRef } from 'react';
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
 * Прелоадер (1316:60): логотип DIZIO по центру, полоска 1.5px (0 → 100%) и слоган
 */
export function PreloaderOverlay({ onDone }) {
  const [pct, setPct] = useState(12);

  useEffect(() => {
    const t1 = setTimeout(() => setPct(100), 50);
    return () => clearTimeout(t1);
  }, []);

  return (
    <div
      onClick={onDone}
      className="fixed inset-0 z-[120] bg-[#FAF9FC] flex flex-col items-center justify-between py-12 px-6 select-none"
    >
      <div />
      <div className="flex flex-col items-center">
        <img
          src="./images/dizio-logo-dark.svg"
          alt="DIZIO"
          className="h-[1.75rem] w-auto"
        />
        <div className="mt-6 w-[11.25rem] h-[1.5px] rounded-full bg-[#3F2B46]/10 overflow-hidden">
          <div
            style={{ width: `${pct}%` }}
            className="h-full bg-[#6B3CF5] transition-all duration-700 ease-out"
          />
        </div>
      </div>
      <div className="text-[12px] text-[#9C90A2]">
        Мебель, которая держит слово
      </div>
    </div>
  );
}

/**
 * Полноэкранное меню — строго разделы Спринта 1
 */
export function MenuOverlay({
  onClose,
  onNavigate,
  onOpenManager,
  cartCount = 0,
  favoritesCount = 0,
  onOpenFavorites,
}) {
  const navItems = [
    { num: '01', label: 'Каталог мебели', note: '73 модели', dest: { page: 'catalog', category: 'Все' } },
    { num: '02', label: 'Реализованные проекты', note: '10 объектов', dest: { page: 'projects' } },
    { num: '03', label: 'Дизайнерам интерьера', note: '10% и 3D', dest: { page: 'home', hash: 'section-designers' } },
    { num: '04', label: 'Мебель по вашему проекту', note: 'По фото и чертежу', dest: { page: 'home', hash: 'section-custom' } },
    { num: '05', label: 'Готовые подборки', note: 'Комплекты залов', dest: { page: 'home', hash: 'section-sets' } },
    { num: '06', label: 'Частые вопросы и контакты', note: 'Связь с менеджером', dest: { page: 'home', hash: 'section-faq' } },
  ];

  return (
    <div className="fixed inset-0 z-[90] bg-[#FAF9FC] flex flex-col animate-fade-up overflow-y-auto">
      <div className="dizio-container h-[4.5rem] px-6 flex items-center justify-between border-b border-[#3F2B46]/[0.09] shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            onClose();
          }}
          className="flex items-center"
        >
          <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[1.25rem] w-auto" />
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenFavorites) onOpenFavorites();
            }}
            className="h-[2.375rem] rounded-full bg-[#F6F4F9] px-4 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Heart className="w-4 h-4" />
            <span>Избранное ({favoritesCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'cart' });
              onClose();
            }}
            className="h-[2.375rem] rounded-full bg-[#6B3CF5] px-4 text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Cart className="w-4 h-4" />
            <span>Корзина ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-[2.375rem] h-[2.375rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
            aria-label="Закрыть меню"
          >
            <Solar.Close className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="dizio-container flex-1 grid grid-cols-1 lg:grid-cols-[1fr_28.75rem]">
        <div className="px-6 lg:px-10 py-10 flex flex-col justify-between border-r border-[#3F2B46]/[0.09]">
          <div>
            <div className="text-[12px] font-medium tracking-[0.04em] text-[#9C90A2]">
              РАЗДЕЛЫ САЙТА
            </div>
            <nav className="mt-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    onNavigate(item.dest);
                    onClose();
                  }}
                  className="group w-full flex items-baseline justify-between py-2 text-left hover:translate-x-1 transition-transform"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="text-[12px] font-medium text-[#9C90A2] tabular-nums">
                      {item.num}
                    </span>
                    <span className="text-[26px] font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] transition">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-[12px] text-[#9C90A2] group-hover:text-[#3F2B46] transition">
                    {item.note}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-10 pt-6 border-t border-[#3F2B46]/[0.09] flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#69576F]">
            <span>Мебель, которая держит слово</span>
            <div className="flex items-center gap-5">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                >
                  {soc.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 lg:px-10 py-10 flex flex-col justify-between">
          <div>
            <div className="text-[12px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТАЛОГ, 5 КАТЕГОРИЙ
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HERO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'catalog', category: cat.id });
                    onClose();
                  }}
                  className="rounded-[1.125rem] bg-[#F6F4F9] px-4 py-3.5 text-left hover:bg-[#EDE7F5] transition"
                >
                  <div className="text-[16px] font-medium text-[#3F2B46]">
                    {cat.flatLabel || cat.label}
                  </div>
                  <div className="mt-1 text-[12px] text-[#69576F]">
                    {cat.count}, {cat.priceFrom}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-7 rounded-[1.5rem] bg-[#3F2B46] p-7 text-white">
              <div className="text-[26px] font-medium leading-[1.25]">
                Нужна помощь с подбором?
              </div>
              <p className="mt-2 text-[12px] text-[#D3CED6] leading-[1.45]">
                Менеджер {MANAGER_PROFILE.name} подскажет по наличию, пришлёт образцы тканей и посчитает заказ.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenManager({ title: 'Связаться с менеджером' });
                  }}
                  className="h-[2.625rem] rounded-full bg-[#6B3CF5] px-5 text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition"
                >
                  Оставить телефон
                </button>
                <a
                  href={MANAGER_PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="h-[2.625rem] rounded-full bg-white/14 px-4 inline-flex items-center text-[12px] font-medium text-white hover:bg-white/22 transition"
                >
                  Telegram ↗
                </a>
              </div>
            </div>
          </div>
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
            className="text-[12px] text-[#9C90A2] hover:text-[#3F2B46]"
          >
            Закрыть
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
                    className="w-[2.125rem] h-[2.125rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center text-[16px] shrink-0"
                    title="В корзину"
                  >
                    +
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
