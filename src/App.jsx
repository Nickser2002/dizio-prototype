import React, { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import DesignersPage from './pages/DesignersPage';
import Footer from './components/Footer';
import {
  PRODUCTS,
  MANAGER_PROFILE,
} from './data/dizioData';
import {
  MenuOverlay,
  SearchModal,
  FavoritesDrawer,
  ManagerModal,
} from './components/Overlays';
import * as Solar from './components/SolarIcons';

// По умолчанию корзина пустая (как на живом сайте), чтобы не путать цифрой «35 в корзине» на старте
const INITIAL_CART = [];

export default function App() {
  const [route, setRoute] = useState({ page: 'home' });
  const [cart, setCart] = useState(INITIAL_CART);
  const [favorites, setFavorites] = useState(['lilia', 'nora']);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [managerModal, setManagerModal] = useState(null);
  const [toast, setToast] = useState(null);

  // Мягкая плашка «вдогонку» при уводе курсора к закрытию вкладки (по идее Александра и Максима, максимум 1 раз)
  const [exitBannerOpen, setExitBannerOpen] = useState(false);
  const exitShownRef = useRef(false);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    if (nextRoute.hash) {
      setTimeout(() => {
        const el = document.getElementById(nextRoute.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, []);

  // Поиск по Cmd+K / Ctrl+K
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

  // Деликатный exit-intent (срабатывает не раньше чем через 18 сек и только 1 раз за сессию)
  useEffect(() => {
    let ready = false;
    const armTimer = setTimeout(() => {
      ready = true;
    }, 18000);

    const onMouseLeave = (e) => {
      if (!ready || exitShownRef.current) return;
      if (e.clientY <= 4 && !managerModal && !menuOpen && !searchOpen) {
        exitShownRef.current = true;
        setExitBannerOpen(true);
      }
    };
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      clearTimeout(armTimer);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [managerModal, menuOpen, searchOpen]);

  // Добавление одной позиции или комплекта зала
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
            : 1;
          const swatchName =
            raw.swatchName || prod?.swatches?.[0]?.name || 'Базовый тон';
          const swatchHex = raw.swatchHex || prod?.swatches?.[0]?.hex || '#ECE7DF';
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
        showToast(`В корзине: ${prod ? prod.name : 'Модель'} (+${q} шт.)`);
      } else {
        const totalAdded = valid.reduce(
          (s, it) => s + Math.max(1, Number(it.qty) || 1),
          0
        );
        showToast(`Комплект зала добавлен в корзину (${totalAdded} шт.)`);
      }
    },
    [showToast]
  );

  // Прямое прибавление / убавление / удаление из карточки каталога («− [ N ] +»)
  const onChangeProductQty = useCallback(
    (productId, delta, fallbackMeta = {}) => {
      setCart((prev) => {
        const lastIdx = [...prev]
          .map((r, i) => (r.productId === productId ? i : -1))
          .filter((i) => i >= 0)
          .pop();

        if (lastIdx === undefined) {
          if (delta <= 0) return prev;
          const prod = PRODUCTS.find((p) => p.id === productId);
          const fabricCat = fallbackMeta.fabricCat || 1;
          const swatchName =
            fallbackMeta.swatchName || prod?.swatches?.[0]?.name || 'Базовый тон';
          const swatchHex =
            fallbackMeta.swatchHex || prod?.swatches?.[0]?.hex || '#ECE7DF';
          return [
            ...prev,
            {
              key: `${productId}__${fabricCat}__${swatchName}`,
              productId,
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
          const prod = PRODUCTS.find((p) => p.id === productId);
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

  const onClearCart = useCallback(() => {
    setCart([]);
    showToast('Корзина очищена');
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
            : `${prod ? prod.name : 'Модель'} добавлена в избранное`
        );
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const onOpenManager = useCallback((payload = {}) => {
    setExitBannerOpen(false);
    setManagerModal(payload || {});
  }, []);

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

  // Чистая шапка только с разделами Спринта 1 (быстрый доступ для повторных заходов дизайнера/комплектатора)
  const headerNav = [
    { id: 'catalog', label: 'Каталог', dest: { page: 'catalog', category: 'Все' }, match: ['catalog', 'product'] },
    { id: 'projects', label: 'Проекты', dest: { page: 'projects' }, match: ['projects', 'project'] },
    { id: 'designers', label: 'Дизайнерам', dest: { page: 'designers' }, match: ['designers'] },
    { id: 'custom', label: 'На заказ', dest: { page: 'home', hash: 'section-custom' }, match: [] },
    { id: 'contacts', label: 'Контакты', dest: { page: 'home', hash: 'section-faq' }, match: [] },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#3F2B46] flex flex-col">
      {/* Липкая шапка сайта — чистая, без меток спринтов и лишних вкладок */}
      <header className="sticky top-0 z-30 bg-[#FAF9FC]/92 backdrop-blur-md hairline-b">
        <div className="dizio-container h-[68px] px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Логотип + навигация */}
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="flex items-center shrink-0"
              aria-label="На главную Dizio"
            >
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[20px] w-auto" />
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-[13.5px]">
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

          {/* Быстрые действия справа: телефон, поиск, избранное, корзина, 1 кнопка связи */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
              className="hidden xl:inline-block mr-2 text-[13px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition tabular-nums"
            >
              {MANAGER_PROFILE.phone}
            </a>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              title="Поиск по каталогу (⌘K)"
              aria-label="Поиск"
            >
              <Solar.Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setFavoritesOpen(true)}
              className="relative w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              title="Избранное"
              aria-label="Избранное"
            >
              <Solar.Heart className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] rounded-full bg-[#3F2B46] px-1 text-[10px] font-medium text-white flex items-center justify-center tabular-nums">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'cart' })}
              className={`rounded-full px-4 h-10 text-[13px] font-medium transition flex items-center gap-2 tabular-nums ${
                cartUnitsCount > 0
                  ? 'bg-[#EDE7F5] text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white'
                  : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
              }`}
              aria-label="Корзина"
            >
              <Solar.Cart className="w-4 h-4 text-[#6B3CF5] group-hover:text-current" />
              <span className="hidden sm:inline">Корзина</span>
              {cartUnitsCount > 0 && <span>· {cartUnitsCount}</span>}
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Связаться с менеджером',
                  subtitle: 'Оставьте телефон — перезвоним или напишем в Telegram.',
                })
              }
              className="hidden sm:inline-flex rounded-full bg-[#3F2B46] px-5 h-10 items-center text-[13px] font-medium text-white hover:bg-[#2d1d33] transition"
            >
              Связаться
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              aria-label="Открыть меню"
            >
              <Solar.Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Основной контент страницы */}
      <main className="flex-1">
        {route.page === 'home' && <HomePage {...sharedPageProps} />}
        {route.page === 'catalog' && <CatalogPage {...sharedPageProps} />}
        {route.page === 'product' && <ProductPage {...sharedPageProps} />}
        {route.page === 'cart' && (
          <CartPage
            {...sharedPageProps}
            onUpdateCartItem={onUpdateCartItem}
            onRemoveCartItem={onRemoveCartItem}
            onClearCart={onClearCart}
          />
        )}
        {route.page === 'projects' && <ProjectsPage {...sharedPageProps} />}
        {route.page === 'project' && <ProjectDetailPage {...sharedPageProps} />}
        {route.page === 'designers' && <DesignersPage {...sharedPageProps} />}
      </main>

      <Footer onNavigate={navigate} onOpenManager={onOpenManager} />

      {/* Оверлеи */}
      {menuOpen && (
        <MenuOverlay
          onClose={() => setMenuOpen(false)}
          onNavigate={navigate}
          onOpenManager={onOpenManager}
          cartCount={cartUnitsCount}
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

      {managerModal && (
        <ManagerModal
          payload={managerModal}
          onClose={() => setManagerModal(null)}
          onToast={showToast}
        />
      )}

      {/* Ненавязчивая карточка в правом нижнем углу при попытке закрыть вкладку */}
      {exitBannerOpen && (
        <div className="fixed right-5 bottom-5 z-40 w-[340px] rounded-[22px] bg-[#3F2B46] p-5 text-white shadow-2xl animate-fade-up">
          <button
            type="button"
            onClick={() => setExitBannerOpen(false)}
            className="absolute right-3.5 top-3.5 w-7 h-7 rounded-full bg-white/10 text-white/80 hover:bg-white/20 flex items-center justify-center"
            aria-label="Закрыть подсказку"
          >
            <Solar.Close className="w-3.5 h-3.5" />
          </button>
          <div className="text-[15px] font-medium pr-6">
            Не нашли нужную модель?
          </div>
          <p className="mt-1.5 text-[12.5px] text-[#D3CED6] leading-[1.45]">
            Пришлём полный PDF-прайс или подберём мебель по фото вашего зала в Telegram.
          </p>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Получить подборку и прайс в Telegram',
                  channel: 'telegram',
                })
              }
              className="flex-1 rounded-full bg-[#6B3CF5] py-2 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Получить в Telegram
            </button>
            <button
              type="button"
              onClick={() => setExitBannerOpen(false)}
              className="rounded-full bg-white/12 px-3.5 py-2 text-[12px] text-white/85 hover:bg-white/20 transition"
            >
              Позже
            </button>
          </div>
        </div>
      )}

      {/* Уведомления (Тосты) */}
      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-6 z-50 rounded-full bg-[#3F2B46] px-5 py-3 text-[13px] font-medium text-white shadow-xl flex items-center gap-2.5 animate-fade-up">
          <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
