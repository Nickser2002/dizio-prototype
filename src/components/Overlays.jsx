import React, { useState, useMemo, useEffect } from 'react';
import {
  PRODUCTS,
  PROJECTS,
  HERO_CATEGORIES,
  MANAGER_PROFILE,
  SOCIAL_LINKS,
  formatPrice,
} from '../data/dizioData';
import * as Solar from './SolarIcons';

export function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone(), 240);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-50 bg-[#FAF9FC] flex flex-col items-center justify-center">
      <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="w-[132px] h-auto" />
    </div>
  );
}

export function MenuOverlay({
  onClose,
  onNavigate,
  onOpenManager,
  cartCount = 0,
  favoritesCount = 0,
  onOpenFavorites,
}) {
  const navItems = [
    { num: '01', label: 'Каталог мебели', badge: 'Спринт 1 · 73 SKU', dest: { page: 'catalog', category: 'Все' } },
    { num: '02', label: 'Выполненные проекты', badge: 'Спринт 1 · 10 залов', dest: { page: 'projects' } },
    { num: '03', label: 'Готовые подборки залов', badge: 'Спринт 2 · 4 сета', dest: { page: 'collections' } },
    { num: '04', label: 'Дизайнерам, 3D и сэмпл-бокс', badge: 'Спринт 2 · 3ds Max', dest: { page: 'designers' } },
    { num: '05', label: 'Доставка, оплата с НДС и гарантия', badge: 'Спринт 3 · 36 мес.', dest: { page: 'delivery' } },
    { num: '06', label: 'Карта объектов по России', badge: 'Спринт 3 · РФ и СНГ', dest: { page: 'map' } },
    { num: '07', label: 'Медиа, статьи и подкаст', badge: 'Спринт 3 · Журнал', dest: { page: 'media' } },
    { num: '08', label: 'Трекер заказа в производстве', badge: 'Спринт 3 · Telegram QR', dest: { page: 'tracker' } },
  ];

  return (
    <div className="fixed inset-0 z-40 bg-[#FAF9FC] flex flex-col animate-fade-up overflow-y-auto">
      {/* Top Bar */}
      <div className="dizio-container h-[60px] px-6 flex items-center justify-between hairline-b shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            onClose();
          }}
          className="flex items-center"
        >
          <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[18px] w-auto" />
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenFavorites) onOpenFavorites();
            }}
            className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Heart className="w-3.5 h-3.5 text-[#3F2B46]" />
            <span>Избранное · {favoritesCount}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'cart' });
              onClose();
            }}
            className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Cart className="w-3.5 h-3.5 text-[#6B3CF5]" />
            <span>Корзина · {cartCount}</span>
          </button>

          <a
            href="https://nickser2002.github.io/dizio-studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#EFE9FE] px-4 py-2 text-[12px] font-medium text-[#6B3CF5] hover:bg-[#6B3CF5] hover:text-white transition flex items-center gap-2"
          >
            <Solar.User className="w-3.5 h-3.5" />
            <span>Личный кабинет · Dizio Studio (С4) ↗</span>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenManager({ contextNote: 'Вопрос из меню сайта' });
            }}
            className="rounded-full bg-[#3F2B46] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
          >
            <Solar.Chat className="w-3.5 h-3.5" />
            <span>Написать менеджеру</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
            aria-label="Закрыть меню"
          >
            <Solar.Close className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="dizio-container flex-1 grid grid-cols-1 lg:grid-cols-[1fr_520px]">
        {/* Left Full Sitemap */}
        <div className="px-10 py-10 flex flex-col justify-between hairline-r">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАРТА МНОГОСТРАНИЧНОГО САЙТА · Dizio
            </div>
            <nav className="mt-6 space-y-3.5">
              {navItems.map((item, idx) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    onNavigate(item.dest);
                    onClose();
                  }}
                  className="group w-full flex items-baseline justify-between py-1.5 text-left hover:translate-x-1 transition-transform"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`text-[12px] font-medium tabular-nums ${
                        idx < 3 ? 'text-[#6B3CF5]' : 'text-[#9C90A2]'
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="text-[24px] font-medium text-[#3F2B46]/85 group-hover:text-[#3F2B46] transition">
                      {item.label}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#F6F4F9] px-3 py-1 text-[11px] font-medium text-[#69576F] group-hover:bg-[#EDE7F5] group-hover:text-[#3F2B46] transition">
                    {item.badge}
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-8 pt-6 hairline-t flex items-center justify-between text-[12px] text-[#69576F]">
            <span>Мебель, которая держит слово</span>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition flex items-center gap-1"
                >
                  <span>{soc.short}</span>
                  <Solar.ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Quick Categories + Direct Manager Card */}
        <div className="px-10 py-10 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТЕГОРИИ КАТАЛОГА (6 РАЗДЕЛОВ)
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {HERO_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'catalog', category: cat.id });
                    onClose();
                  }}
                  className="rounded-[18px] bg-[#F6F4F9] px-4 py-3 text-left hover:bg-[#EDE7F5] transition"
                >
                  <div className="text-[13px] font-medium text-[#3F2B46]">{cat.label}</div>
                  <div className="mt-0.5 text-[11px] text-[#9C90A2]">{cat.count}</div>
                </button>
              ))}
            </div>

            <div className="mt-7 rounded-[24px] bg-[#3F2B46] p-7 text-white">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-[13px] font-medium text-white">
                  {MANAGER_PROFILE.avatarInitials}
                </div>
                <div>
                  <div className="text-[14px] font-medium text-white">{MANAGER_PROFILE.name}</div>
                  <div className="text-[11px] text-[#D3CED6]/80">{MANAGER_PROFILE.role}</div>
                </div>
              </div>

              <div className="mt-4 text-[18px] font-medium leading-[1.3]">
                Прямая связь с проектным менеджером без анкет и ожиданий
              </div>
              <p className="mt-2 text-[12px] text-[#D3CED6]/80 leading-[1.45]">
                {MANAGER_PROFILE.slaNote}. Подскажем по наличию каркасов из бука, тканям и выставим счёт с НДС 20%.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenManager({ channel: 'telegram' });
                  }}
                  className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-2"
                >
                  <Solar.Chat className="w-3.5 h-3.5" />
                  <span>Написать Максиму в Telegram</span>
                </button>
                <a
                  href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="rounded-full bg-white/12 px-4 py-2.5 text-[12px] font-medium text-white hover:bg-white/20 transition tabular-nums"
                >
                  {MANAGER_PROFILE.phone}
                </a>
              </div>

              <div className="mt-4 text-[11px] text-[#D3CED6]/65">
                {MANAGER_PROFILE.email} · {MANAGER_PROFILE.hours}
              </div>
            </div>
          </div>

          <div className="mt-6 text-[12px] text-[#9C90A2]">
            Работаем по счёту с НДС 20% и ЭДО · доставка по РФ и СНГ
          </div>
        </div>
      </div>
    </div>
  );
}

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
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        (p.fabricTexture && p.fabricTexture.toLowerCase().includes(q))
    );
  }, [q]);

  const matchedProjects = useMemo(() => {
    if (!q) return PROJECTS.slice(0, 3);
    return PROJECTS.filter(
      (pr) =>
        pr.title.toLowerCase().includes(q) ||
        pr.city.toLowerCase().includes(q) ||
        pr.designer.toLowerCase().includes(q)
    );
  }, [q]);

  const quickPages = [
    { label: 'Корзина-комплектация', sub: 'Счёт с НДС 20% и расчёт м³', dest: { page: 'cart' } },
    { label: 'Готовые подборки залов', sub: 'Кофейня, бистро, ресторан, отель', dest: { page: 'collections' } },
    { label: 'Дизайнерам и 3D-модели', sub: '3ds Max, техпаспорта и сэмпл-бокс', dest: { page: 'designers' } },
    { label: 'Трекер заказа', sub: 'Статусы столярки и ОТК по коду', dest: { page: 'tracker' } },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/55 backdrop-blur-[2px] flex items-start justify-center pt-16 p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] rounded-[24px] bg-[#FAF9FC] p-6 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 rounded-[16px] bg-[#F6F4F9] px-4 py-3">
          <Solar.Search className="w-4 h-4 text-[#69576F] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по моделям (Лилия, Нора, Сона), артикулам, городам проектов..."
            className="w-full bg-transparent text-[14px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] text-[#9C90A2] hover:text-[#3F2B46]"
            >
              Сбросить
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#69576F] hover:text-[#3F2B46]"
          >
            Esc
          </button>
        </div>

        <div className="mt-5 max-h-[62vh] overflow-y-auto space-y-6 pr-1">
          {/* Products */}
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2] px-2">
              МОДЕЛИ КАТАЛОГА ({matchedProducts.length})
            </div>
            {matchedProducts.length === 0 ? (
              <div className="mt-2 px-2 text-[13px] text-[#69576F]">
                По запросу «{query}» серийных моделей не найдено. Можно обсудить изготовление по эскизу с менеджером.
              </div>
            ) : (
              <div className="mt-2 space-y-1.5">
                {matchedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-[18px] bg-white p-3 flex items-center justify-between gap-4 hover:bg-[#F6F4F9] transition"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'product', productId: p.id });
                        onClose();
                      }}
                      className="flex items-center gap-3.5 text-left flex-1"
                    >
                      <div className="w-12 h-12 rounded-[12px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className={p.mode === 'FILL' ? 'w-full h-full object-cover' : 'w-10 h-10 object-contain'}
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-medium text-[#3F2B46]">{p.name}</span>
                          <span className="text-[11px] text-[#9C90A2]">{p.sku}</span>
                          {p.stockQty > 0 && (
                            <span className="rounded-full bg-[#EDE7F5] px-2 py-0.5 text-[10px] font-medium text-[#3F2B46] tabular-nums">
                              В наличии {p.stockQty} шт.
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-[#69576F]">
                          {p.category} · {p.dims} · {formatPrice(p.prices[2])} (2 кат.)
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          productId: p.id,
                          fabricCat: 2,
                          swatchName: p.swatchNames?.[0] || 'Базовый тон',
                          swatchHex: p.swatches?.[0] || '#ECE7DF',
                          qty: 1,
                        })
                      }
                      className="rounded-full bg-[#F6F4F9] px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition shrink-0"
                    >
                      + В корзину
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Projects */}
          {matchedProjects.length > 0 && (
            <div>
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2] px-2">
                РЕАЛИЗОВАННЫЕ ЗАЛЫ
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {matchedProjects.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'project', projectId: pr.id });
                      onClose();
                    }}
                    className="rounded-[16px] bg-white p-3 text-left hover:bg-[#F6F4F9] transition"
                  >
                    <div className="text-[12px] font-medium text-[#3F2B46]">
                      {pr.title} · {pr.city}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#69576F]">{pr.metrics}</div>
                    <div className="mt-1 text-[10px] text-[#9C90A2] truncate">{pr.designer}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Sections */}
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2] px-2">
              БЫСТРЫЙ ПЕРЕХОД ПО РАЗДЕЛАМ
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {quickPages.map((pg) => (
                <button
                  key={pg.label}
                  type="button"
                  onClick={() => {
                    onNavigate(pg.dest);
                    onClose();
                  }}
                  className="rounded-[16px] bg-[#F6F4F9] px-4 py-2.5 text-left hover:bg-[#EDE7F5] transition flex items-center justify-between"
                >
                  <div>
                    <div className="text-[12px] font-medium text-[#3F2B46]">{pg.label}</div>
                    <div className="text-[11px] text-[#69576F]">{pg.sub}</div>
                  </div>
                  <Solar.ArrowRight className="w-3.5 h-3.5 text-[#3F2B46]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FavoritesDrawer({
  favorites = [],
  onToggleFavorite,
  onAddToCart,
  onNavigate,
  onClose,
}) {
  const favProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  const handleAddAll = () => {
    if (favProducts.length === 0) return;
    onAddToCart(
      favProducts.map((p) => ({
        productId: p.id,
        fabricCat: 2,
        swatchName: p.swatchNames?.[0] || 'Базовый тон',
        swatchHex: p.swatches?.[0] || '#ECE7DF',
        qty: 1,
      }))
    );
    onClose();
    onNavigate({ page: 'cart' });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/45 backdrop-blur-[2px] flex justify-end"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#FAF9FC] p-7 flex flex-col justify-between animate-fade-up shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-5 hairline-b">
            <div className="flex items-center gap-2.5">
              <Solar.Heart className="w-4 h-4 text-[#6B3CF5]" />
              <h3 className="text-[18px] font-medium text-[#3F2B46]">
                Избранные модели · {favProducts.length}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
            >
              <Solar.Close className="w-4 h-4" />
            </button>
          </div>

          {favProducts.length === 0 ? (
            <div className="mt-14 text-center px-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#F6F4F9] flex items-center justify-center text-[#9C90A2]">
                <Solar.Heart className="w-5 h-5" />
              </div>
              <div className="mt-4 text-[16px] font-medium text-[#3F2B46]">
                В избранном пока пусто
              </div>
              <p className="mt-2 text-[12px] text-[#69576F] leading-[1.45]">
                Отмечайте модели сердечком в каталоге, чтобы сравнить их с заказчиком или перенести в корзину-комплектацию одним действием.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate({ page: 'catalog', category: 'Все' });
                }}
                className="mt-6 rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
              >
                Перейти в каталог
              </button>
            </div>
          ) : (
            <div className="mt-5 space-y-2.5 max-h-[68vh] overflow-y-auto pr-1">
              {favProducts.map((p) => (
                <div
                  key={p.id}
                  className="rounded-[20px] bg-white p-3.5 flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate({ page: 'product', productId: p.id });
                    }}
                    className="flex items-center gap-3.5 text-left flex-1"
                  >
                    <div className="w-14 h-14 rounded-[14px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className={p.mode === 'FILL' ? 'w-full h-full object-cover' : 'w-11 h-11 object-contain'}
                      />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium text-[#3F2B46]">{p.name}</div>
                      <div className="text-[11px] text-[#69576F] tabular-nums">
                        {formatPrice(p.prices[2])} · {p.stockQty > 0 ? `в наличии ${p.stockQty} шт.` : `под заказ ${p.leadDays} дн.`}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          productId: p.id,
                          fabricCat: 2,
                          swatchName: p.swatchNames?.[0] || 'Базовый тон',
                          swatchHex: p.swatches?.[0] || '#ECE7DF',
                          qty: 1,
                        })
                      }
                      className="rounded-full bg-[#F6F4F9] px-3 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition"
                    >
                      + В корзину
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(p.id)}
                      className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#9C90A2] hover:text-[#3F2B46] flex items-center justify-center"
                      aria-label="Убрать из избранного"
                    >
                      <Solar.Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {favProducts.length > 0 && (
          <div className="pt-5 hairline-t space-y-2.5">
            <button
              type="button"
              onClick={handleAddAll}
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Перенести все ({favProducts.length}) в корзину-комплектацию →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ManagerModal({ payload, onClose, onToast }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState(payload?.contextNote || '');
  const [fileName, setFileName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[600px] rounded-[24px] bg-[#FAF9FC] p-8 animate-fade-up shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
          aria-label="Закрыть окно"
        >
          <Solar.Close className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
              <Solar.CheckCircle className="w-6 h-6" />
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#F6F4F9] px-3.5 py-1 text-[11px] font-medium text-[#3F2B46]">
              <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
              <span>Запрос передан Максиму Кравцову</span>
            </div>
            <h3 className="mt-4 text-[22px] font-medium text-[#3F2B46]">
              Проектный менеджер Максим получил ваш запрос
            </h3>
            <p className="mt-2.5 text-[13px] text-[#69576F] max-w-[440px] mx-auto leading-[1.5]">
              Проверим наличие сухих каркасов из бука, подберём категорию ткани под трафик зала и свяжемся с вами в рабочее время ({MANAGER_PROFILE.hours}).
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Открыть диалог в Telegram ↗
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[#F6F4F9] px-5 py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Вернуться на сайт
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Manager Live Card */}
            <div className="rounded-[20px] bg-[#F6F4F9] p-4 flex items-center justify-between gap-4 pr-10">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#3F2B46] text-white flex items-center justify-center text-[13px] font-medium shrink-0">
                  {MANAGER_PROFILE.avatarInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-medium text-[#3F2B46]">{MANAGER_PROFILE.name}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#6B3CF5]">
                      На связи в рабочие часы
                    </span>
                  </div>
                  <div className="text-[11px] text-[#69576F] mt-0.5">{MANAGER_PROFILE.slaNote}</div>
                </div>
              </div>
            </div>

            {/* Direct Telegram & Phone Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (onToast) onToast(`Открыт чат Telegram с менеджером (${MANAGER_PROFILE.telegram})`);
                }}
                className="rounded-[16px] bg-[#3F2B46] px-4 py-3 text-white hover:bg-[#2d1d33] transition flex items-center justify-between"
              >
                <div>
                  <div className="text-[12px] font-medium">Написать в Telegram</div>
                  <div className="text-[11px] text-[#D3CED6]/80">{MANAGER_PROFILE.telegram}</div>
                </div>
                <Solar.ArrowUpRight className="w-4 h-4 text-white" />
              </a>

              <a
                href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                className="rounded-[16px] bg-[#F6F4F9] px-4 py-3 text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-between"
              >
                <div>
                  <div className="text-[12px] font-medium tabular-nums">{MANAGER_PROFILE.phone}</div>
                  <div className="text-[11px] text-[#69576F]">{MANAGER_PROFILE.hours}</div>
                </div>
                <Solar.Phone className="w-4 h-4 text-[#3F2B46]" />
              </a>
            </div>

            {/* Simple 3-Field Form (NO quiz!) */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-5 pt-5 hairline-t space-y-3.5"
            >
              <div className="text-[13px] font-medium text-[#3F2B46]">
                Или оставьте контакты и спецификацию — Максим подготовит КП с НДС 20%
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-[#69576F]">Ваше имя *</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например, Анна"
                    className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-[#69576F]">
                    Телефон или @telegram *
                  </label>
                  <input
                    required
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+7 (999) 000-00-00 или @nick"
                    className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Комментарий, ссылка на проект или задача по нестандартной модели
                </label>
                <textarea
                  rows={2}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Укажите модели, количество мест или прикрепите файл спецификации / эскиза"
                  className="mt-1 w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition cursor-pointer flex items-center gap-2">
                  <Solar.Upload className="w-3.5 h-3.5 text-[#6B3CF5]" />
                  <span className="truncate max-w-[210px]">
                    {fileName || 'Прикрепить файл (PDF, XLSX, JPG)'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                  />
                </label>

                <button
                  type="submit"
                  className="rounded-full bg-[#6B3CF5] px-6 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition"
                >
                  Отправить менеджеру →
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export function SampleBoxModal({ initialFormat = 'Ресторан', onClose }) {
  const [fmt, setFmt] = useState(initialFormat || 'Ресторан');
  const [sent, setSent] = useState(false);

  return (
    <div
      className="fixed inset-0 z-40 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[560px] rounded-[24px] bg-[#FAF9FC] p-8 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-6 top-6 w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
        >
          <Solar.Close className="w-4 h-4" />
        </button>

        {sent ? (
          <div className="py-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
              <Solar.CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-[22px] font-medium text-[#3F2B46]">Сэмпл-бокс забронирован</h3>
            <p className="mt-2 text-[13px] text-[#69576F]">
              Соберём лицевые материалы под формат «{fmt}» (палетки тканей 1–3 категорий, выкрасы массива бука, металл RAL и HPL) и передадим курьеру.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#3F2B46] px-6 py-2.5 text-[12px] font-medium text-white"
            >
              Вернуться на сайт
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              БОКС ЛИЦЕВЫХ МАТЕРИАЛОВ ДЛЯ ДИЗАЙНЕРОВ
            </div>
            <h3 className="mt-1.5 text-[22px] font-medium text-[#3F2B46]">Заказать сэмпл-бокс Dizio</h3>
            <p className="mt-1.5 text-[12px] text-[#69576F]">
              Только лицевые образцы: веера контрактных тканей 1–3 категорий с циклами и ценой за метр, 4 выкраса бука, металл RAL и пластик HPL.
            </p>

            <div className="mt-4 flex items-center gap-2">
              {['Ресторан', 'Кафе', 'Отель', 'Лаунж'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFmt(f)}
                  className={`rounded-full px-4 py-1.5 text-[12px] transition ${
                    fmt === f ? 'bg-[#3F2B46] text-white font-medium' : 'bg-[#F6F4F9] text-[#3F2B46]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              <input
                required
                type="text"
                placeholder="Имя и студия *"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />
              <input
                required
                type="text"
                placeholder="Telegram или телефон *"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />
              <input
                required
                type="text"
                placeholder="Город и адрес доставки *"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Запросить сэмпл-бокс в студию →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function MediaModal({ media, onClose, onNavigate }) {
  if (!media) return null;
  const { type, item } = media;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/65 backdrop-blur-[2px] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] rounded-[24px] bg-[#FAF9FC] overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[340px] bg-[#150A19]">
          <img src={item.image} alt="" className="w-full h-full object-cover opacity-85" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/90 text-[#3F2B46] flex items-center justify-center"
          >
            <Solar.Close className="w-4 h-4" />
          </button>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-white/95 text-[#3F2B46] flex items-center justify-center shadow-xl">
              <Solar.Play className="w-6 h-6 text-[#3F2B46]" />
            </div>
          </div>
          <div className="absolute left-5 bottom-4 rounded-full bg-[#150A19]/75 px-3.5 py-1 text-[11px] text-white">
            {type === 'podcast' ? item.ep : `Видеоотзыв из зала · ${item.dur}`}
          </div>
        </div>

        <div className="p-7">
          {type === 'podcast' ? (
            <>
              <div className="text-[11px] font-medium text-[#6B3CF5]">ПОДКАСТ «ДИЗАЙН И ОБЩЕНИЕ»</div>
              <h3 className="mt-1.5 text-[20px] font-medium text-[#3F2B46]">{item.title}</h3>
              <p className="mt-2 text-[13px] text-[#69576F] leading-[1.45]">{item.desc}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] text-[#9C90A2]">{item.guest}</span>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  onClick={onClose}
                  className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white flex items-center gap-1.5"
                >
                  <span>Смотреть на YouTube</span>
                  <Solar.ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          ) : (
            <>
              <div className="text-[11px] font-medium text-[#6B3CF5]">{item.venue.toUpperCase()}</div>
              <h3 className="mt-1.5 text-[20px] font-medium text-[#3F2B46]">{item.quote}</h3>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] text-[#9C90A2]">{item.role}</span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({ page: 'project', projectId: item.projectId });
                  }}
                  className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12px] font-medium text-white"
                >
                  Открыть кейс этого зала →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
