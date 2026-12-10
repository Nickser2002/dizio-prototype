import React, { useState, useCallback, useEffect, useMemo } from 'react';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import DesignersPage from './pages/DesignersPage';
import CollectionsPage from './pages/CollectionsPage';
import DeliveryWarrantyPage from './pages/DeliveryWarrantyPage';
import MapObjectsPage from './pages/MapObjectsPage';
import MediaBlogPage from './pages/MediaBlogPage';
import OrderTrackerPage from './pages/OrderTrackerPage';
import {
  PRODUCTS,
  HERO_CATEGORIES,
  MANAGER_PROFILE,
  SOCIAL_LINKS,
} from './data/dizioData';
import {
  MenuOverlay,
  SearchModal,
  FavoritesDrawer,
  ManagerModal,
  MediaModal,
} from './components/Overlays';
import * as Solar from './components/SolarIcons';

const INITIAL_CART = [
  {
    key: 'lilia__2__Букле Сливочный',
    productId: 'lilia',
    fabricCat: 2,
    swatchName: 'Букле Сливочный',
    swatchHex: '#ECE7DF',
    qty: 12,
  },
  {
    key: 'nora__2__Экокожа Эспрессо',
    productId: 'nora',
    fabricCat: 2,
    swatchName: 'Экокожа Эспрессо',
    swatchHex: '#6D5642',
    qty: 16,
  },
  {
    key: 'sona-800__2__Натуральный бук',
    productId: 'sona-800',
    fabricCat: 2,
    swatchName: 'Натуральный бук',
    swatchHex: '#C89B6E',
    qty: 7,
  },
];

export default function App() {
  const [route, setRoute] = useState({ page: 'home' });
  const [cart, setCart] = useState(INITIAL_CART);
  const [favorites, setFavorites] = useState(['lilia', 'alto']);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [managerModal, setManagerModal] = useState(null);
  const [mediaModal, setMediaModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [showSprintScope, setShowSprintScope] = useState(true);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    if (nextRoute.hash) {
      setTimeout(() => {
        const el = document.getElementById(nextRoute.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Cmd+K / Ctrl+K quick search
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Shared contract: accepts single item OR array of items, merges productId + fabricCat + swatchName
  const onAddToCart = useCallback(
    (itemOrArray) => {
      const incoming = Array.isArray(itemOrArray) ? itemOrArray : [itemOrArray];
      const valid = incoming.filter((it) => it && it.productId);
      if (valid.length === 0) return;

      setCart((prev) => {
        const next = [...prev];
        valid.forEach((raw) => {
          const prod = PRODUCTS.find((p) => p.id === raw.productId);
          const fabricCat = [1, 2, 3].includes(Number(raw.fabricCat))
            ? Number(raw.fabricCat)
            : 2;
          const swatchName =
            raw.swatchName || prod?.swatchNames?.[0] || 'Базовое исполнение';
          const swatchHex = raw.swatchHex || prod?.swatches?.[0] || '#ECE7DF';
          const qty = Math.max(1, Number(raw.qty) || 1);
          const matchIdx = next.findIndex(
            (r) =>
              r.productId === raw.productId &&
              Number(r.fabricCat) === fabricCat &&
              (r.swatchName || '') === swatchName
          );
          if (matchIdx >= 0) {
            next[matchIdx] = {
              ...next[matchIdx],
              qty: (Number(next[matchIdx].qty) || 0) + qty,
            };
          } else {
            next.push({
              key: `${raw.productId}__${fabricCat}__${swatchName}`,
              productId: raw.productId,
              fabricCat,
              swatchName,
              swatchHex,
              qty,
            });
          }
        });
        return next;
      });

      if (valid.length === 1) {
        const prod = PRODUCTS.find((p) => p.id === valid[0].productId);
        const q = Math.max(1, Number(valid[0].qty) || 1);
        showToast(
          `Добавлено в корзину: ${prod ? prod.name : 'Позиция'} (${q} шт.)`
        );
      } else {
        const totalAdded = valid.reduce(
          (s, it) => s + Math.max(1, Number(it.qty) || 1),
          0
        );
        showToast(
          `Комплект добавлен в корзину: ${valid.length} поз. (${totalAdded} шт.)`
        );
      }
    },
    [showToast]
  );

  const onUpdateCartItem = useCallback((idx, patch) => {
    setCart((prev) =>
      prev.map((row, i) => {
        if (i !== idx) return row;
        const updated = { ...row, ...patch };
        updated.key = `${updated.productId}__${updated.fabricCat}__${updated.swatchName || ''}`;
        return updated;
      })
    );
  }, []);

  const onRemoveCartItem = useCallback(
    (idx) => {
      setCart((prev) => prev.filter((_, i) => i !== idx));
      showToast('Позиция удалена из ведомости');
    },
    [showToast]
  );

  const onClearCart = useCallback(() => {
    setCart([]);
    showToast('Корзина-комплектация очищена');
  }, [showToast]);

  const onToggleFavorite = useCallback(
    (productId) => {
      if (!productId) return;
      setFavorites((prev) => {
        const exists = prev.includes(productId);
        const prod = PRODUCTS.find((p) => p.id === productId);
        showToast(
          exists
            ? `${prod ? prod.name : 'Модель'} убрана из избранного`
            : `${prod ? prod.name : 'Модель'} сохранена в избранное`
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const onOpenManager = useCallback((payload = {}) => {
    setManagerModal(payload || {});
  }, []);

  const cartPositionsCount = cart.length;
  const cartUnitsCount = useMemo(
    () => cart.reduce((s, r) => s + (Number(r.qty) || 0), 0),
    [cart]
  );

  // Exact shared props contract across ALL 12 routes
  const sharedPageProps = {
    route,
    productId: route.productId,
    projectId: route.projectId,
    initialCategory: route.category,
    onNavigate: navigate,
    onAddToCart,
    onOpenManager,
    onToast: showToast,
    cart,
    favorites,
    onToggleFavorite,
    showSprintScope,
  };

  const ROUTE_SPRINT_META = {
    home: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Основная главная страница (блоки 01–10). Подборки залов, 3D-раздел и трекер относятся к следующим спринтам.',
    },
    catalog: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Каталог моделей с живыми карточками (4 ракурса, смена обивки, наличие, корзина и избранное).',
    },
    product: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Карточка модели: 3 категории ткани с ценой за метр, параметры и добавление в корзину.',
    },
    cart: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Сбор нескольких позиций в одну заявку менеджеру с суммой с НДС и объёмом груза.',
    },
    projects: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Реализованные заведения с переходом в кейсы.',
    },
    project: {
      sprint: 1,
      badge: 'Входит в спринт 1',
      short: 'С1',
      desc: 'Кейс зала: цифры проекта, комментарий дизайнера, фото и модели в корзину.',
    },
    designers: {
      sprint: 2,
      badge: 'Спринт 2 · Следующий этап',
      short: 'С2',
      desc: 'Раздел для дизайнеров: 3D-модели, техпаспорта и заказ бокса материалов.',
    },
    collections: {
      sprint: 2,
      badge: 'Спринт 2 · Следующий этап',
      short: 'С2',
      desc: 'Готовые подборки мебели для кофеен, бистро, ресторанов и отелей.',
    },
    delivery: {
      sprint: 3,
      badge: 'Спринт 3 · Следующий этап',
      short: 'С3',
      desc: 'Страница со сроками производства, условиями оплаты с НДС, доставкой и гарантией 36 месяцев.',
    },
    map: {
      sprint: 3,
      badge: 'Спринт 3 · Следующий этап',
      short: 'С3',
      desc: 'Карта реализованных заведений по городам России.',
    },
    media: {
      sprint: 3,
      badge: 'Спринт 3 · Следующий этап',
      short: 'С3',
      desc: 'Статьи, разборы тканей и выпуски подкаста.',
    },
    tracker: {
      sprint: 3,
      badge: 'Спринт 3 · Следующий этап',
      short: 'С3',
      desc: 'Трекер этапов производства заказа и уведомления в Telegram.',
    },
  };

  const currentSprintMeta = ROUTE_SPRINT_META[route.page] || ROUTE_SPRINT_META.home;

  const headerNav = [
    { id: 'catalog', label: 'Каталог', sprint: 1, dest: { page: 'catalog', category: 'Все' }, match: ['catalog', 'product'] },
    { id: 'projects', label: 'Проекты', sprint: 1, dest: { page: 'projects' }, match: ['projects', 'project'] },
    { id: 'collections', label: 'Подборки', sprint: 2, dest: { page: 'collections' }, match: ['collections'] },
    { id: 'designers', label: 'Дизайнерам', sprint: 2, dest: { page: 'designers' }, match: ['designers'] },
    { id: 'delivery', label: 'Доставка', sprint: 3, dest: { page: 'delivery' }, match: ['delivery'] },
    { id: 'media', label: 'Медиа', sprint: 3, dest: { page: 'media' }, match: ['media'] },
    { id: 'tracker', label: 'Трекер', sprint: 3, dest: { page: 'tracker' }, match: ['tracker'] },
  ];

  const STUDIO_URL = 'https://nickser2002.github.io/dizio-studio/';
  const ROADMAP_URL = 'https://nickser2002.github.io/dizio-roadmap/';

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#3F2B46] flex flex-col">
      {/* Executive Sprint Scope Bar (helps stakeholders distinguish Sprint 1 base vs Sprint 2–4 growth) */}
      <div className="bg-[#3F2B46] text-white text-[11.5px]">
        <div className="dizio-container px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-white/65 font-medium">Прототип многостраничника:</span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                currentSprintMeta.sprint === 1
                  ? 'bg-[#236B4E] text-white'
                  : currentSprintMeta.sprint === 2
                  ? 'bg-[#6B3CF5] text-white'
                  : 'bg-white/15 text-[#E5D9FF]'
              }`}
            >
              {currentSprintMeta.badge}
            </span>
            <span className="hidden lg:inline text-white/75 text-[11px]">
              · С1 — основная версия · С2, С3, С4 — следующие этапы развития
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowSprintScope((v) => !v)}
              className="px-2.5 py-0.5 rounded-full bg-white/12 hover:bg-white/20 text-white text-[11px] font-medium transition"
            >
              Метки спринтов: {showSprintScope ? 'ВКЛ' : 'ВЫКЛ'}
            </button>
            <a
              href={ROADMAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D7C6FF] hover:text-white transition inline-flex items-center gap-1 text-[11px] font-medium"
            >
              <span>Дорожная карта</span>
              <Solar.ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Multi-Page Functional Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#FAF9FC]/92 backdrop-blur-md hairline-b">
        <div className="dizio-container h-[60px] px-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="flex items-center shrink-0"
              aria-label="На главную Dizio"
            >
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[17px] w-auto" />
            </button>

            <nav className="hidden xl:flex items-center gap-3.5 text-[12px]">
              {headerNav.map((item) => {
                const isActive = item.match.includes(route.page);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.dest)}
                    className={`transition whitespace-nowrap inline-flex items-center gap-1 ${
                      isActive
                        ? 'font-medium text-[#3F2B46]'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {showSprintScope && (
                      <span
                        className={`text-[9.5px] font-semibold px-1.5 py-[1px] rounded-full leading-tight ${
                          item.sprint === 1
                            ? 'bg-[#E7F4EE] text-[#1F6A4C]'
                            : item.sprint === 2
                            ? 'bg-[#EFE9FE] text-[#6B3CF5]'
                            : 'bg-[#F0ECF7] text-[#69576F]'
                        }`}
                      >
                        С{item.sprint}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Quick Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              aria-label="Поиск по каталогу и сайту"
              title="Поиск по сайту (⌘K)"
            >
              <Solar.Search className="w-3.5 h-3.5" />
            </button>

            {/* Favorites Drawer Button */}
            <button
              type="button"
              onClick={() => setFavoritesOpen(true)}
              className="rounded-full bg-[#F6F4F9] px-2.5 py-1.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1 tabular-nums"
              aria-label="Избранные модели"
            >
              <Solar.Heart className="w-3.5 h-3.5 text-[#3F2B46]" />
              <span>{favorites.length}</span>
            </button>

            {/* Cart / Multi-Item Specification Button */}
            <button
              type="button"
              onClick={() => navigate({ page: 'cart' })}
              className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition flex items-center gap-1.5 tabular-nums whitespace-nowrap ${
                route.page === 'cart'
                  ? 'bg-[#6B3CF5] text-white'
                  : 'bg-[#EDE7F5] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white'
              }`}
            >
              <Solar.Cart className="w-3.5 h-3.5" />
              <span>Корзина · {cartPositionsCount}</span>
            </button>

            {/* Direct Link to Dizio Studio / Личный кабинет (visible right in Header!) */}
            <a
              href={STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F6F4F9] hover:bg-[#EDE7F5] px-3 py-1.5 text-[12px] font-medium text-[#3F2B46] transition whitespace-nowrap"
              title="Перейти в сервис комплектации Dizio Studio (Спринт 4)"
            >
              <Solar.User className="w-3.5 h-3.5 text-[#6B3CF5]" />
              <span>Личный кабинет</span>
              {showSprintScope && (
                <span className="text-[9.5px] font-semibold px-1.5 py-[1px] rounded-full bg-[#3F2B46] text-white leading-tight">
                  С4
                </span>
              )}
              <Solar.ArrowUpRight className="w-3 h-3 text-[#9C90A2]" />
            </a>

            {/* Direct Manager Contact Button (NO Quiz on Main Path) */}
            <button
              type="button"
              onClick={() => onOpenManager({ contextNote: `Страница: ${route.page}` })}
              className="hidden md:flex rounded-full bg-[#3F2B46] px-3.5 py-1.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition items-center gap-1.5 whitespace-nowrap"
            >
              <Solar.Chat className="w-3.5 h-3.5" />
              <span>Менеджер</span>
            </button>

            {/* Full Sitemap Burger Menu */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="w-8 h-8 rounded-full bg-[#F6F4F9] hover:bg-[#EDE7F5] flex items-center justify-center text-[#3F2B46] transition"
              aria-label="Открыть карту сайта"
            >
              <Solar.Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Active Route (All 12 Multi-Page Routes) */}
      <main className="flex-1">
        {/* Contextual Page Sprint Banner for all non-home routes when Sprint Scope mode is ON */}
        {showSprintScope && route.page !== 'home' && (
          <div className="dizio-container px-[10px] pt-5">
            <div
              className={`rounded-[20px] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 ${
                currentSprintMeta.sprint === 1
                  ? 'bg-[#EAF5F0] text-[#1D5B42]'
                  : 'bg-[#EFE9FE] text-[#3F2B46]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2.5 text-[12.5px]">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                    currentSprintMeta.sprint === 1
                      ? 'bg-[#1F6A4C] text-white'
                      : 'bg-[#6B3CF5] text-white'
                  }`}
                >
                  {currentSprintMeta.badge}
                </span>
                <span>{currentSprintMeta.desc}</span>
              </div>
              <a
                href={ROADMAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-medium underline underline-offset-4 hover:opacity-80 shrink-0"
              >
                Смотреть в дорожной карте ↗
              </a>
            </div>
          </div>
        )}
        {route.page === 'home' && (
          <HomePage
            {...sharedPageProps}
            onOpenMediaModal={(m) => setMediaModal(m)}
          />
        )}

        {route.page === 'catalog' && (
          <CatalogPage
            key={route.category || 'Все'}
            {...sharedPageProps}
          />
        )}

        {route.page === 'product' && (
          <ProductPage
            key={route.productId || 'lilia'}
            {...sharedPageProps}
          />
        )}

        {route.page === 'cart' && (
          <CartPage
            {...sharedPageProps}
            onUpdateCartItem={onUpdateCartItem}
            onRemoveCartItem={onRemoveCartItem}
            onClearCart={onClearCart}
          />
        )}

        {route.page === 'projects' && <ProjectsPage {...sharedPageProps} />}

        {route.page === 'project' && (
          <ProjectDetailPage
            key={route.projectId || 'terrace'}
            {...sharedPageProps}
          />
        )}

        {route.page === 'designers' && <DesignersPage {...sharedPageProps} />}

        {route.page === 'collections' && <CollectionsPage {...sharedPageProps} />}

        {route.page === 'delivery' && <DeliveryWarrantyPage {...sharedPageProps} />}

        {route.page === 'map' && <MapObjectsPage {...sharedPageProps} />}

        {route.page === 'media' && <MediaBlogPage {...sharedPageProps} />}

        {route.page === 'tracker' && <OrderTrackerPage {...sharedPageProps} />}
      </main>

      {/* Global Multi-Page Footer */}
      <footer className="dizio-container mt-10 hairline-t px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand + Socials */}
          <div className="flex flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="flex items-center"
              >
                <img
                  src="./images/dizio-logo-dark.svg"
                  alt="DIZIO"
                  className="h-[20px] w-auto"
                />
              </button>
              <div className="mt-3 text-[13px] text-[#69576F]">
                Мебель, которая держит слово
              </div>
              <p className="mt-2 text-[12px] text-[#9C90A2] leading-[1.45]">
                Фабрика контрактной мебели для ресторанов, кафе и отелей. Ведём проект вместе с дизайнером и комплектатором.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-[#F6F4F9] px-3 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-1"
                  >
                    <span>{soc.short}</span>
                    <Solar.ArrowUpRight className="w-3 h-3 text-[#6B3CF5]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 text-[11px] text-[#9C90A2]">
              © 2026 Dizio · Контрактная мебель для HoReCa
            </div>
          </div>

          {/* Col 2: 6 Catalog Categories */}
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТАЛОГ И ПОДБОРКИ
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#3F2B46]">
              {HERO_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'catalog', category: cat.id })}
                    className="hover:text-[#6B3CF5] transition text-left"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'collections' })}
                  className="font-medium text-[#6B3CF5] hover:underline text-left"
                >
                  Готовые подборки залов под ключ →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Multi-Page Sections */}
          <div>
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
              РАЗДЕЛЫ САЙТА
            </div>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#3F2B46]">
              {[
                ['Выполненные проекты (10 залов)', { page: 'projects' }],
                ['Карта объектов по России', { page: 'map' }],
                ['Дизайнерам: 3D и сэмпл-бокс', { page: 'designers' }],
                ['Доставка, оплата с НДС и гарантия', { page: 'delivery' }],
                ['Медиа, статьи и подкаст', { page: 'media' }],
                ['Трекер заказа по QR в Telegram', { page: 'tracker' }],
                ['Корзина-комплектация', { page: 'cart' }],
              ].map(([label, dest]) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => navigate(dest)}
                    className="hover:text-[#6B3CF5] transition text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Project Manager */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                ПРОЕКТНЫЙ ОТДЕЛ
              </div>
              <div className="mt-4 rounded-[20px] bg-[#F6F4F9] p-4 space-y-2 text-[12px]">
                <div className="font-medium text-[#3F2B46]">{MANAGER_PROFILE.name}</div>
                <div className="text-[#69576F]">{MANAGER_PROFILE.slaNote}</div>
                <div className="pt-1 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenManager({ channel: 'telegram' })}
                    className="self-start font-medium text-[#6B3CF5] hover:underline flex items-center gap-1"
                  >
                    <span>Telegram · {MANAGER_PROFILE.telegram}</span>
                    <Solar.ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                    className="text-[#3F2B46] font-medium tabular-nums"
                  >
                    {MANAGER_PROFILE.phone}
                  </a>
                  <span className="text-[#69576F]">{MANAGER_PROFILE.email}</span>
                </div>
              </div>
              <div className="mt-3 text-[11px] text-[#9C90A2]">
                Счёт с НДС 20% и ЭДО · доставка по РФ и СНГ
              </div>
            </div>

            <div className="mt-6 text-[11px] text-[#9C90A2]">
              Политика конфиденциальности
            </div>
          </div>
        </div>
      </footer>

      {/* Global Overlays */}
      {menuOpen && (
        <MenuOverlay
          onClose={() => setMenuOpen(false)}
          onNavigate={navigate}
          onOpenManager={onOpenManager}
          cartCount={cartPositionsCount}
          favoritesCount={favorites.length}
          onOpenFavorites={() => setFavoritesOpen(true)}
        />
      )}

      {searchOpen && (
        <SearchModal
          onClose={() => setSearchOpen(false)}
          onNavigate={navigate}
          onAddToCart={onAddToCart}
        />
      )}

      {favoritesOpen && (
        <FavoritesDrawer
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
          onNavigate={navigate}
          onClose={() => setFavoritesOpen(false)}
        />
      )}

      {managerModal !== null && (
        <ManagerModal
          payload={managerModal}
          onClose={() => setManagerModal(null)}
          onToast={showToast}
        />
      )}

      {mediaModal && (
        <MediaModal
          media={mediaModal}
          onClose={() => setMediaModal(null)}
          onNavigate={navigate}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full bg-[#3F2B46] text-white px-5 py-3 text-[12px] font-medium shadow-xl animate-fade-up flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
