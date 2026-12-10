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

/**
 * Полноэкранное меню — строго по разделам Спринта 1 (без бэклога и «С1/С2/С3»)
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
    { num: '01', label: 'Каталог мебели', note: '5 разделов', dest: { page: 'catalog', category: 'Все' } },
    { num: '02', label: 'Реализованные проекты', note: 'Готовые залы', dest: { page: 'projects' } },
    { num: '03', label: 'Дизайнерам и комплектаторам', note: 'Условия и 3D', dest: { page: 'designers' } },
    { num: '04', label: 'Мебель по вашему проекту', note: 'По фото и чертежу', dest: { page: 'home', hash: 'section-custom' } },
    { num: '05', label: 'Ткани и массив бука', note: 'Визуальный разбор', dest: { page: 'home', hash: 'section-fabrics' } },
    { num: '06', label: 'Частые вопросы и контакты', note: 'Связь с менеджером', dest: { page: 'home', hash: 'section-faq' } },
  ];

  return (
    <div className="fixed inset-0 z-40 bg-[#FAF9FC] flex flex-col animate-fade-up overflow-y-auto">
      <div className="dizio-container h-[68px] px-6 flex items-center justify-between hairline-b shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            onClose();
          }}
          className="flex items-center"
        >
          <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[20px] w-auto" />
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenFavorites) onOpenFavorites();
            }}
            className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Heart className="w-4 h-4" />
            <span>Избранное · {favoritesCount}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'cart' });
              onClose();
            }}
            className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2 tabular-nums"
          >
            <Solar.Cart className="w-4 h-4 text-[#6B3CF5]" />
            <span>Корзина · {cartCount}</span>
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
      </div>

      <div className="dizio-container flex-1 grid grid-cols-1 lg:grid-cols-[1fr_480px]">
        {/* Навигация */}
        <div className="px-6 lg:px-10 py-10 flex flex-col justify-between hairline-r">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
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
                    <span className="text-[24px] font-medium text-[#3F2B46]/90 group-hover:text-[#6B3CF5] transition">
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

          <div className="mt-10 pt-6 hairline-t flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#69576F]">
            <span>Мебель, которая держит слово</span>
            <div className="flex items-center gap-5">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition flex items-center gap-1"
                >
                  <span>{soc.label}</span>
                  <Solar.ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 5 категорий + быстрый контакт */}
        <div className="px-6 lg:px-10 py-10 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТАЛОГ · 5 КАТЕГОРИЙ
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
                  className="rounded-[18px] bg-[#F6F4F9] px-4 py-3.5 text-left hover:bg-[#EDE7F5] transition"
                >
                  <div className="text-[13.5px] font-medium text-[#3F2B46]">{cat.label}</div>
                  <div className="mt-0.5 text-[11.5px] text-[#69576F]">
                    {cat.count} · {cat.priceFrom}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-7 rounded-[24px] bg-[#3F2B46] p-7 text-white">
              <div className="text-[18px] font-medium leading-[1.3]">
                Нужна помощь с подбором мебели под зал?
              </div>
              <p className="mt-2 text-[13px] text-[#D3CED6]/90 leading-[1.45]">
                Менеджер {MANAGER_PROFILE.name} подскажет по наличию, пришлёт образцы тканей и посчитает заказ.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenManager({ title: 'Обсудить проект с менеджером' });
                  }}
                  className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#5c2ee8] transition"
                >
                  Оставить телефон
                </button>
                <a
                  href={MANAGER_PROFILE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white/14 px-4 py-2.5 text-[12.5px] font-medium text-white hover:bg-white/22 transition"
                >
                  Написать в Telegram ↗
                </a>
              </div>

              <div className="mt-4 text-[12px] text-[#D3CED6]/75 tabular-nums">
                {MANAGER_PROFILE.phone} · {MANAGER_PROFILE.hours}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Быстрый поиск по каталогу и проектам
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

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/50 backdrop-blur-[2px] flex items-start justify-center pt-16 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[720px] rounded-[24px] bg-[#FAF9FC] p-6 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 rounded-[16px] bg-[#F6F4F9] px-4 py-3">
          <Solar.Search className="w-4 h-4 text-[#69576F] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти кресло, стул, стол или проект..."
            className="w-full bg-transparent text-[14px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[12px] text-[#9C90A2] hover:text-[#3F2B46]"
            >
              Очистить
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white text-[#69576F] hover:text-[#3F2B46] flex items-center justify-center shrink-0"
            aria-label="Закрыть поиск"
          >
            <Solar.Close className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 max-h-[60vh] overflow-y-auto space-y-5 pr-1">
          <div>
            <div className="text-[11px] font-medium text-[#9C90A2] px-2">
              Модели в каталоге ({matchedProducts.length})
            </div>
            {matchedProducts.length === 0 ? (
              <div className="mt-2 px-2 text-[13px] text-[#69576F]">
                По запросу «{query}» ничего не нашлось. Попробуйте название категории: кресла, стулья, диваны, столы.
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
                      className="flex items-center gap-3.5 text-left flex-1 min-w-0"
                    >
                      <div className="w-12 h-12 rounded-[12px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          className={
                            p.mode === 'FILL'
                              ? 'w-full h-full object-cover'
                              : 'w-10 h-10 object-contain'
                          }
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13.5px] font-medium text-[#3F2B46] truncate">
                            {p.name}
                          </span>
                          {p.stockQty > 0 && (
                            <span className="rounded-full bg-[#EDE7F5] px-2 py-0.5 text-[10px] font-medium text-[#3F2B46] tabular-nums shrink-0">
                              В наличии {p.stockQty}&nbsp;шт.
                            </span>
                          )}
                        </div>
                        <div className="text-[11.5px] text-[#69576F] tabular-nums">
                          {p.dims} · {p.weightKg}&nbsp;кг · {formatPrice(p.prices[1])}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          productId: p.id,
                          fabricCat: 1,
                          swatchName: p.swatches?.[0]?.name || 'Базовый тон',
                          swatchHex: p.swatches?.[0]?.hex || '#ECE7DF',
                          qty: 1,
                        })
                      }
                      className="rounded-full bg-[#F6F4F9] px-3.5 py-2 text-[11.5px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition shrink-0"
                    >
                      + В корзину
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {matchedProjects.length > 0 && (
            <div>
              <div className="text-[11px] font-medium text-[#9C90A2] px-2">Готовые залы</div>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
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
                    <div className="text-[12.5px] font-medium text-[#3F2B46]">
                      {pr.shortTitle} · {pr.city}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#69576F]">{pr.metrics}</div>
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
 * Избранное — чистые и простые формулировки (без «перенести в корзину-комплектацию»)
 */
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
        fabricCat: 1,
        swatchName: p.swatches?.[0]?.name || 'Базовый тон',
        swatchHex: p.swatches?.[0]?.hex || '#ECE7DF',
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
        className="w-full max-w-[440px] h-full bg-[#FAF9FC] p-7 flex flex-col justify-between animate-fade-up shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-5 hairline-b">
            <div className="flex items-center gap-2.5">
              <Solar.Heart className="w-4 h-4 text-[#6B3CF5]" />
              <h3 className="text-[18px] font-medium text-[#3F2B46]">
                Избранное · {favProducts.length}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
              aria-label="Закрыть избранное"
            >
              <Solar.Close className="w-4 h-4" />
            </button>
          </div>

          {favProducts.length === 0 ? (
            <div className="mt-14 text-center px-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#F6F4F9] flex items-center justify-center text-[#9C90A2]">
                <Solar.Heart className="w-5 h-5" />
              </div>
              <div className="mt-4 text-[16px] font-medium text-[#3F2B46]">Пока пусто</div>
              <p className="mt-2 text-[12.5px] text-[#69576F] leading-[1.45]">
                Нажимайте на сердечко у понравившихся моделей, чтобы сохранить их и показать заказчику.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate({ page: 'catalog', category: 'Все' });
                }}
                className="mt-6 rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition"
              >
                Открыть каталог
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
                    className="flex items-center gap-3.5 text-left flex-1 min-w-0"
                  >
                    <div className="w-14 h-14 rounded-[14px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className={
                          p.mode === 'FILL'
                            ? 'w-full h-full object-cover'
                            : 'w-11 h-11 object-contain'
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-[#3F2B46] truncate">
                        {p.name}
                      </div>
                      <div className="text-[11.5px] text-[#69576F] tabular-nums">
                        {formatPrice(p.prices[1])} ·{' '}
                        {p.stockQty > 0 ? `в наличии ${p.stockQty} шт.` : `${p.leadDays} дн.`}
                      </div>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          productId: p.id,
                          fabricCat: 1,
                          swatchName: p.swatches?.[0]?.name || 'Базовый тон',
                          swatchHex: p.swatches?.[0]?.hex || '#ECE7DF',
                          qty: 1,
                        })
                      }
                      className="rounded-full bg-[#F6F4F9] px-3 py-1.5 text-[11.5px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition"
                    >
                      В корзину
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(p.id)}
                      className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#9C90A2] hover:text-[#3F2B46] flex items-center justify-center"
                      aria-label="Удалить из избранного"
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
          <div className="pt-5 hairline-t">
            <button
              type="button"
              onClick={handleAddAll}
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Добавить всё в корзину ({favProducts.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Ультра-простое окно связи с менеджером (референс Артура: ПризываНет)
 * Минимум текста: Имя + Номер телефона + галочка согласия + Отправить (и быстрая ссылка в Telegram)
 */
export function ManagerModal({ payload, onClose, onToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [channel, setChannel] = useState(payload?.channel || 'phone'); // 'phone' | 'telegram'
  const [fileName, setFileName] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const allowFile = Boolean(payload?.withFile);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] rounded-[24px] bg-[#FAF9FC] p-7 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
          aria-label="Закрыть окно"
        >
          <Solar.Close className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-5 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
              <Solar.CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="mt-4 text-[20px] font-medium text-[#3F2B46]">
              Спасибо, заявка у менеджера
            </h3>
            <p className="mt-2 text-[13px] text-[#69576F] leading-[1.45]">
              {MANAGER_PROFILE.name} свяжется с вами по номеру {phone} в ближайшее время.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-full bg-[#3F2B46] py-3 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center justify-center gap-1.5"
              >
                <Solar.Telegram className="w-4 h-4" />
                <span>Или напишите сразу в Telegram</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full bg-[#F6F4F9] py-2.5 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Закрыть
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!agreed) return;
              setSubmitted(true);
              if (onToast) onToast(`Заявка отправлена менеджеру ${MANAGER_PROFILE.name}`);
            }}
          >
            <h3 className="text-[22px] font-medium leading-[1.2] text-[#3F2B46] pr-8">
              {payload?.title || 'Связаться с менеджером'}
            </h3>
            <p className="mt-1.5 text-[13px] text-[#69576F]">
              {payload?.subtitle || 'Оставьте номер — перезвоним или напишем в Telegram.'}
            </p>

            {/* Переключатель: Позвонить / Telegram */}
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full bg-[#F6F4F9] p-1">
              {[
                { id: 'phone', label: 'Позвонить' },
                { id: 'telegram', label: 'Написать в Telegram' },
              ].map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setChannel(ch.id)}
                  className={`rounded-full py-2 text-[12px] font-medium transition ${
                    channel === ch.id
                      ? 'bg-white text-[#3F2B46] shadow-xs'
                      : 'text-[#69576F] hover:text-[#3F2B46]'
                  }`}
                >
                  {ch.label}
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2.5">
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13.5px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-2 focus:ring-[#6B3CF5]/30"
              />

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={channel === 'telegram' ? 'Телефон или @telegram' : '+7 (___) ___-__-__'}
                className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-3 text-[13.5px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-2 focus:ring-[#6B3CF5]/30 tabular-nums"
              />

              {allowFile && (
                <label className="w-full rounded-[14px] bg-[#F6F4F9] px-4 py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition cursor-pointer flex items-center gap-2">
                  <Solar.Upload className="w-4 h-4 text-[#6B3CF5] shrink-0" />
                  <span className="truncate">
                    {fileName || 'Прикрепить фото, рендер или список мебели'}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                  />
                </label>
              )}
            </div>

            <label className="mt-3.5 flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 accent-[#6B3CF5] w-4 h-4 rounded"
              />
              <span className="text-[11.5px] leading-[1.35] text-[#69576F]">
                Согласен на обработку персональных данных
              </span>
            </label>

            <button
              type="submit"
              disabled={!agreed}
              className="mt-4 w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] disabled:opacity-50 transition"
            >
              Отправить
            </button>

            <div className="mt-3.5 pt-3 hairline-t flex items-center justify-between text-[12px] text-[#69576F]">
              <span className="tabular-nums">{MANAGER_PROFILE.phone}</span>
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition flex items-center gap-1"
              >
                <span>Открыть Telegram</span>
                <Solar.ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
