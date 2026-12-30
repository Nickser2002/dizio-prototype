import React, { useState, useCallback, useEffect, useMemo } from 'react';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import Footer from './components/Footer';
import {
  PRODUCTS,
  MANAGER_PROFILE,
  findProduct,
} from './data/dizioData';
import {
  PreloaderOverlay,
  MenuOverlay,
  SearchModal,
  FavoritesDrawer,
  ManagerModal,
} from './components/Overlays';
import * as Solar from './components/SolarIcons';

// Стартовая корзина с 3 разноплановыми позициями HoReCa (по актуальному макету Figma 1553:2182: 3 поз., 42 шт. = 723 480 ₽)
const INITIAL_CART = [
  {
    key: 'dolce__1__Тёмный орех',
    productId: 'dolce',
    fabricCat: 1,
    swatchName: 'Тёмный орех',
    swatchHex: '#7C6252',
    qty: 24,
  },
  {
    key: 'orbis__1__Терракотовый',
    productId: 'orbis',
    fabricCat: 1,
    swatchName: 'Терракотовый',
    swatchHex: '#C2591B',
    qty: 6,
  },
  {
    key: 'sona__1__Дуб натуральный',
    productId: 'sona',
    fabricCat: 1,
    swatchName: 'Дуб натуральный',
    swatchHex: '#D6B588',
    qty: 12,
  },
];

function parseRouteFromLocation() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qProd = params.get('product');
    if (qProd) return { page: 'product', productId: qProd };
    const rawHash = (window.location.hash || '').replace(/^#\/?/, '');
    if (!rawHash) return { page: 'home' };
    const parts = rawHash.split('/').filter(Boolean);
    if (parts[0] === 'product' && parts[1]) {
      return { page: 'product', productId: decodeURIComponent(parts[1]) };
    }
    if (parts[0] === 'catalog') {
      return { page: 'catalog', category: parts[1] ? decodeURIComponent(parts[1]) : 'Все' };
    }
    if (parts[0] === 'cart') return { page: 'cart' };
    if (parts[0] === 'projects') return { page: 'projects' };
    if (parts[0] === 'project' && parts[1]) {
      return { page: 'project', projectId: decodeURIComponent(parts[1]) };
    }
  } catch {
    // fallback to home
  }
  return { page: 'home' };
}

function routeToHash(r) {
  if (!r || r.page === 'home') return '#/';
  if (r.page === 'product' && r.productId) return '#/product/' + encodeURIComponent(r.productId);
  if (r.page === 'catalog') return r.category && r.category !== 'Все' ? '#/catalog/' + encodeURIComponent(r.category) : '#/catalog';
  if (r.page === 'cart') return '#/cart';
  if (r.page === 'projects') return '#/projects';
  if (r.page === 'project' && r.projectId) return '#/project/' + encodeURIComponent(r.projectId);
  return '#/';
}

// Прелоадер показывается один раз за сессию вкладки (sessionStorage dizio_preloader_shown)
const PRELOADER_SESSION_KEY = 'dizio_preloader_shown';
let preloaderDecision = null;
function shouldShowPreloader() {
  if (preloaderDecision !== null) return preloaderDecision;
  try {
    if (window.sessionStorage.getItem(PRELOADER_SESSION_KEY)) {
      preloaderDecision = false;
    } else {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
      preloaderDecision = true;
    }
  } catch {
    preloaderDecision = true;
  }
  return preloaderDecision;
}

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(() => shouldShowPreloader());
  const [route, setRoute] = useState(() => parseRouteFromLocation());
  const [cart, setCart] = useState(INITIAL_CART);
  const [favorites, setFavorites] = useState(['portofino']);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [managerModal, setManagerModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Прелоадер сам вызывает onDone после счётчика, паузы и растворения

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  useEffect(() => {
    const syncRoute = () => setRoute(parseRouteFromLocation());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    try {
      const targetHash = routeToHash(nextRoute);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    } catch {
      // ignore
    }
    if (nextRoute.hash) {
      // Плавный скролл к секции, в том числе при переходе с другой страницы (ждём, пока главная отрисуется)
      let tries = 0;
      const scrollToSection = () => {
        const el = document.getElementById(nextRoute.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries++ < 20) {
          setTimeout(scrollToSection, 80);
        }
      };
      setTimeout(scrollToSection, 70);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, []);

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

  // Добавление одной модели или готовой подборки / комплекта проекта
  const onAddToCart = useCallback(
    (itemOrArray, options = {}) => {
      const incoming = Array.isArray(itemOrArray) ? itemOrArray : [itemOrArray];
      const valid = incoming.filter((it) => it && it.productId);
      if (valid.length === 0) return;

      setCart((prev) => {
        const next = options.replace ? [] : [...prev];
        valid.forEach((raw) => {
          const prod = findProduct(raw.productId);
          const pid = prod.id;
          const fabricCat = [1, 2, 3].includes(Number(raw.fabricCat))
            ? Number(raw.fabricCat)
            : prod.defaultCat || 1;
          const swatchName =
            raw.swatchName || prod?.swatches?.[0]?.name || 'Базовый тон';
          const swatchHex = raw.swatchHex || prod?.swatches?.[0]?.hex || '#ECE8E1';
          const qty = Math.max(1, Number(raw.qty) || 1);
          const matchIdx = next.findIndex(
            (r) =>
              r.productId === pid &&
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
              key: `${pid}__${fabricCat}__${swatchName}`,
              productId: pid,
              fabricCat,
              swatchName,
              swatchHex,
              qty,
            });
          }
        });
        return next;
      });

      if (!options.silent) {
        if (valid.length === 1) {
          const prod = findProduct(valid[0].productId);
          const q = Math.max(1, Number(valid[0].qty) || 1);
          showToast(`В корзине: ${prod ? prod.name : 'Модель'} (+${q} шт.)`);
        } else {
          const totalAdded = valid.reduce(
            (s, it) => s + Math.max(1, Number(it.qty) || 1),
            0
          );
          showToast(`Подборка добавлена в корзину (${totalAdded} шт.)`);
        }
      }
    },
    [showToast]
  );

  const onChangeProductQty = useCallback(
    (productId, delta, fallbackMeta = {}) => {
      const prod = findProduct(productId);
      const pid = prod.id;
      setCart((prev) => {
        const lastIdx = [...prev]
          .map((r, i) => (r.productId === pid ? i : -1))
          .filter((i) => i >= 0)
          .pop();

        if (lastIdx === undefined) {
          if (delta <= 0) return prev;
          const fabricCat = fallbackMeta.fabricCat || prod.defaultCat || 1;
          const swatchName =
            fallbackMeta.swatchName || prod?.swatches?.[0]?.name || 'Базовый тон';
          const swatchHex =
            fallbackMeta.swatchHex || prod?.swatches?.[0]?.hex || '#ECE8E1';
          return [
            ...prev,
            {
              key: `${pid}__${fabricCat}__${swatchName}`,
              productId: pid,
              fabricCat,
              swatchName,
              swatchHex,
              qty: delta,
            },
          ];
        }

        const next = [...prev];
        const newQty = (Number(next[lastIdx].qty) || 0) + delta;
        if (newQty <= 0) {
          next.splice(lastIdx, 1);
          showToast(`${prod ? prod.name : 'Позиция'} убрана из корзины`);
        } else {
          next[lastIdx] = { ...next[lastIdx], qty: newQty };
        }
        return next;
      });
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
      showToast('Позиция удалена из корзины');
    },
    [showToast]
  );

  const onRemoveCartItems = useCallback(
    (indices = []) => {
      if (!Array.isArray(indices) || indices.length === 0) return;
      const toRemove = new Set(indices);
      setCart((prev) => prev.filter((_, i) => !toRemove.has(i)));
      showToast(
        indices.length === 1
          ? 'Позиция удалена из корзины'
          : `Удалено позиций из корзины: ${indices.length}`
      );
    },
    [showToast]
  );

  const onClearCart = useCallback(() => {
    setCart([]);
    showToast('Корзина очищена');
  }, [showToast]);

  const onToggleFavorite = useCallback(
    (productId) => {
      if (!productId) return;
      const prod = PRODUCTS.find(
        (p) => p.id === productId || (p.alias && p.alias === productId)
      );
      const pid = prod ? prod.id : productId;
      const matchesTarget = (id) =>
        id === productId || id === pid || (Boolean(prod?.alias) && id === prod.alias);
      setFavorites((prev) => {
        const exists = prev.some(matchesTarget);
        showToast(
          exists
            ? `«${prod ? prod.name : 'Модель'}» — убрано из избранного`
            : `«${prod ? prod.name : 'Модель'}» — в избранном`
        );
        const nextBase = prev.filter((id) => !matchesTarget(id));
        return exists ? nextBase : [...nextBase, pid];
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

  const sharedPageProps = {
    route,
    productId: route.productId,
    projectId: route.projectId,
    initialCategory: route.category,
    onNavigate: navigate,
    onAddToCart,
    onChangeProductQty,
    onOpenManager,
    onToast: showToast,
    cart,
    favorites,
    onToggleFavorite,
  };

  // Навигация шапки Спринта 1 (Дизайнерам → якорь на Блок 07, На заказ → Блок 04, Контакты → Подвал/Форма)
  const headerNav = [
    { id: 'catalog', label: 'Каталог', dest: { page: 'catalog', category: 'Все' }, match: ['catalog', 'product'] },
    { id: 'projects', label: 'Проекты', dest: { page: 'projects' }, match: ['projects', 'project'] },
    { id: 'designers', label: 'Дизайнерам', dest: { page: 'home', hash: 'section-designers' }, match: [] },
    { id: 'custom', label: 'На заказ', dest: { page: 'home', hash: 'section-custom' }, match: [] },
    { id: 'contacts', label: 'Контакты', dest: { page: 'home', hash: 'section-faq' }, match: [] },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#3F2B46] flex flex-col">
      {preloaderVisible && (
        <PreloaderOverlay onDone={() => setPreloaderVisible(false)} />
      )}

      {/* Шапка сайта из 3 отдельных стеклянных секций со скруглением снизу R24 без серых бордеров (по макету Figma 1553:889..891) */}
      <header className="sticky top-0 z-[70] w-full bg-transparent pointer-events-none">
        {/* Десктоп: Левая секция (flex-1), Центральная секция логотипа (185px), Правая секция (flex-1) */}
        <div className="hidden lg:flex w-full items-stretch gap-[1px]">
          {/* 1. Левая стеклянная секция — навигация по центру секции (gap 30px) */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              backdropFilter: 'blur(24px) saturate(170%)',
              WebkitBackdropFilter: 'blur(24px) saturate(170%)',
            }}
            className="pointer-events-auto flex-1 min-w-0 h-[4.5rem] rounded-b-[1.5rem] shadow-[0_4px_14px_rgba(63,43,70,0.022)] px-6 flex items-center justify-center"
          >
            <nav className="flex items-center gap-[1.875rem] text-[14px] whitespace-nowrap">
              {headerNav.map((item) => {
                const isActive = item.match.includes(route.page);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.dest)}
                    className={`transition ${
                      isActive
                        ? 'font-medium text-[#3F2B46]'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* 2. Центральная малая стеклянная секция под логотип DIZIO (185 × 72, R24 снизу) */}
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="На главную Dizio"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              backdropFilter: 'blur(24px) saturate(170%)',
              WebkitBackdropFilter: 'blur(24px) saturate(170%)',
            }}
            className="pointer-events-auto w-[11.5625rem] shrink-0 h-[4.5rem] rounded-b-[1.5rem] shadow-[0_4px_14px_rgba(63,43,70,0.022)] flex items-center justify-center hover:bg-white/85 transition"
          >
            <img
              src="./images/dizio-logo-dark.svg"
              alt="DIZIO"
              className="h-[1.3125rem] w-auto"
            />
          </button>

          {/* 3. Правая стеклянная секция — телефон и действия по центру секции (равна по ширине левой) */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.78)',
              backdropFilter: 'blur(24px) saturate(170%)',
              WebkitBackdropFilter: 'blur(24px) saturate(170%)',
            }}
            className="pointer-events-auto flex-1 min-w-0 h-[4.5rem] rounded-b-[1.5rem] shadow-[0_4px_14px_rgba(63,43,70,0.022)] px-6 flex items-center justify-center"
          >
            <div className="flex items-center gap-2.5 whitespace-nowrap">
              <a
                href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                className="hidden xl:inline-block mr-5 text-[14px] text-[#3F2B46] underline underline-offset-4 decoration-[#3F2B46]/35 hover:text-[#6B3CF5] transition tabular-nums"
              >
                {MANAGER_PROFILE.phone}
              </a>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-[2.375rem] h-[2.375rem] rounded-full bg-[#F6F4F9]/90 text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
                title="Поиск по каталогу (⌘K)"
                aria-label="Поиск"
              >
                <Solar.Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setFavoritesOpen(true)}
                className="relative w-[2.375rem] h-[2.375rem] rounded-full bg-[#F6F4F9]/90 text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
                title="Избранное"
                aria-label="Избранное"
              >
                <Solar.Heart className="w-4 h-4" />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[1.25rem] h-[1.25rem] rounded-full bg-[#3F2B46] px-1 text-[12px] font-medium text-white flex items-center justify-center tabular-nums">
                    {favorites.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => navigate({ page: 'cart' })}
                className={`h-[2.5rem] rounded-full pl-3.5 pr-2.5 text-[14px] font-medium transition flex items-center gap-2 tabular-nums ${
                  cartPositionsCount > 0
                    ? 'bg-[#6B3CF5] text-white hover:bg-[#5b2ee6]'
                    : 'bg-[#F6F4F9]/90 text-[#3F2B46] hover:bg-[#EDE7F5]'
                }`}
                aria-label="Корзина"
              >
                <Solar.Cart className="w-3.5 h-3.5 shrink-0" />
                <span>Корзина</span>
                {cartPositionsCount > 0 && (
                  <span className="min-w-[1.25rem] h-[1.25rem] rounded-full bg-[#8862F9] px-1 text-[12px] font-medium text-white flex items-center justify-center leading-none">
                    {cartPositionsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Связаться с менеджером',
                    subtitle: 'Оставьте номер — перезвоним или напишем в Telegram.',
                  })
                }
                className="h-[2.5rem] rounded-full bg-[#3F2B46] px-4 inline-flex items-center gap-2 text-[14px] font-medium text-white hover:bg-[#2e1e34] transition"
              >
                <svg
                  style={{ width: '0.8125rem', height: '0.8125rem' }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
                </svg>
                <span>Связаться</span>
              </button>
            </div>
          </div>
        </div>

        {/* Мобильная / планшетная версия (<1024px): тоже 3 стеклянные секции со скруглением снизу */}
        <div className="flex lg:hidden w-full items-stretch gap-[1px]">
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(20px) saturate(165%)',
              WebkitBackdropFilter: 'blur(20px) saturate(165%)',
            }}
            className="pointer-events-auto flex-1 h-[4rem] rounded-b-[1.25rem] shadow-[0_4px_12px_rgba(63,43,70,0.022)] pl-3 pr-2 flex items-center"
          >
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="dz-touch w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              aria-label="Открыть меню"
            >
              <Solar.Menu className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            aria-label="На главную Dizio"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(20px) saturate(165%)',
              WebkitBackdropFilter: 'blur(20px) saturate(165%)',
            }}
            className="pointer-events-auto w-[7.75rem] shrink-0 h-[4rem] rounded-b-[1.25rem] shadow-[0_4px_12px_rgba(63,43,70,0.022)] flex items-center justify-center"
          >
            <img
              src="./images/dizio-logo-dark.svg"
              alt="DIZIO"
              className="h-[1.125rem] w-auto"
            />
          </button>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.75)',
              backdropFilter: 'blur(20px) saturate(165%)',
              WebkitBackdropFilter: 'blur(20px) saturate(165%)',
            }}
            className="pointer-events-auto flex-1 h-[4rem] rounded-b-[1.25rem] shadow-[0_4px_12px_rgba(63,43,70,0.022)] pr-3 pl-2 flex items-center justify-end gap-2"
          >
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="dz-touch w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center shrink-0"
              aria-label="Поиск"
            >
              <Solar.Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setFavoritesOpen(true)}
              className="dz-touch relative w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center shrink-0"
              aria-label="Избранное"
            >
              <Solar.Heart className="w-4 h-4" filled={favorites.length > 0} />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[1rem] h-[1rem] rounded-full bg-[#6B3CF5] px-1 text-[10px] font-medium text-white flex items-center justify-center leading-none tabular-nums">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate({ page: 'cart' })}
              className={`h-9 rounded-full px-2.5 text-[14px] font-medium flex items-center gap-1.5 tabular-nums ${
                cartPositionsCount > 0
                  ? 'bg-[#6B3CF5] text-white'
                  : 'bg-[#F6F4F9] text-[#3F2B46]'
              }`}
              aria-label="Корзина"
            >
              <Solar.Cart className="w-3.5 h-3.5 shrink-0" />
              {cartPositionsCount > 0 && <span>{cartPositionsCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Основной контент страницы изолирован в собственном z-0 контексте, чтобы ни один блок не перекрывал меню */}
      <main className="relative z-0 isolate flex-1">
        {route.page === 'home' && <HomePage {...sharedPageProps} />}
        {route.page === 'catalog' && <CatalogPage {...sharedPageProps} />}
        {route.page === 'product' && <ProductPage {...sharedPageProps} />}
        {route.page === 'cart' && (
          <CartPage
            {...sharedPageProps}
            onUpdateCartItem={onUpdateCartItem}
            onRemoveCartItem={onRemoveCartItem}
            onRemoveCartItems={onRemoveCartItems}
            onClearCart={onClearCart}
          />
        )}
        {route.page === 'projects' && <ProjectsPage {...sharedPageProps} />}
        {route.page === 'project' && <ProjectDetailPage {...sharedPageProps} />}
      </main>

      <Footer onNavigate={navigate} onOpenManager={onOpenManager} />

      {/* Оверлеи */}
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
          cart={cart}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
          onChangeProductQty={onChangeProductQty}
          onNavigate={navigate}
          onClose={() => setFavoritesOpen(false)}
        />
      )}

      {managerModal && (
        <ManagerModal
          payload={managerModal}
          onClose={() => setManagerModal(null)}
          onToast={showToast}
        />
      )}

      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-[110] rounded-full bg-[#3F2B46] px-5 py-3 text-[14px] font-medium text-white shadow-xl flex items-center gap-2.5 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
