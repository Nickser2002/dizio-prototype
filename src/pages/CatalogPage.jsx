import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from '../data/dizioData';
import ProductCard from '../components/ProductCard';

const CAT_TABS = [
  { id: 'Все', label: 'Все 73' },
  { id: 'Кресла', label: 'Кресла 24' },
  { id: 'Стулья', label: 'Стулья 19' },
  { id: 'Диваны', label: 'Диваны 18' },
  { id: 'Столы', label: 'Столы 12' },
  { id: 'Подстолья и столешницы', label: 'Подстолья и столешницы 14' },
];

const SEAT_OPTIONS = [
  { id: 'all', label: 'Высота посадки: все' },
  { id: 'dining', label: 'Обеденные (460 мм)' },
  { id: 'semibar', label: 'Полубарные (650 мм)' },
  { id: 'bar', label: 'Барные (750 мм)' },
];

const STOCK_OPTIONS = [
  { id: 'all', label: 'Только в наличии' },
  { id: 'instock', label: 'В наличии на складе' },
  { id: 'preorder', label: 'Под заказ 14–18 дн.' },
];

export default function CatalogPage({
  initialCategory = 'Все',
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onOpenManager,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const [category, setCategory] = useState(initialCategory || 'Все');
  const [seatFilter, setSeatFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [seatDropdownOpen, setSeatDropdownOpen] = useState(false);
  const [stockDropdownOpen, setStockDropdownOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setCategory(initialCategory || 'Все');
    setSeatFilter('all');
  }, [initialCategory]);

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'Все') {
      items = items.filter((p) => p.category === category);
    }
    if (seatFilter !== 'all') {
      items = items.filter((p) => p.seatType === seatFilter);
    }
    if (stockFilter === 'instock') {
      items = items.filter((p) => p.stockQty > 0);
    } else if (stockFilter === 'preorder') {
      items = items.filter((p) => p.stockQty === 0);
    }
    return items;
  }, [category, seatFilter, stockFilter]);

  const visibleItems =
    expanded || category !== 'Все' || seatFilter !== 'all' || stockFilter !== 'all'
      ? filtered
      : filtered.slice(0, 8);

  const activeSeatLabel =
    seatFilter === 'all'
      ? 'Высота посадки'
      : SEAT_OPTIONS.find((o) => o.id === seatFilter)?.label || 'Высота посадки';

  const activeStockLabel =
    stockFilter === 'all'
      ? 'Только в наличии'
      : STOCK_OPTIONS.find((o) => o.id === stockFilter)?.label || 'Только в наличии';

  return (
    <div className="dizio-container px-[0.625rem] pt-12 pb-6 animate-fade-up">
      {/* Центральная шапка каталога (по макету 1470:23) */}
      <div className="text-center max-w-[47.5rem] mx-auto px-4">
        <h1 className="text-[2.25rem] font-medium leading-[1.32] text-[#3F2B46]">
          Каталог мебели
        </h1>
        <p className="mt-[1rem] text-[1rem] leading-[1.35] text-[#69576F]">
          Наведите на фото, чтобы посмотреть ракурсы, или выберите цвет обивки прямо на карточке.
        </p>
      </div>

      {/* Панель: слева «Высота посадки ▾», по центру текстовые табы, справа «Только в наличии ▾» */}
      <div className="mt-[2.125rem] pb-[0.875rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-between gap-4">
        {/* Левый выпадающий фильтр «Высота посадки» */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setSeatDropdownOpen((v) => !v);
              setStockDropdownOpen(false);
            }}
            className={`h-[2.25rem] rounded-full px-5 text-[0.875rem] transition inline-flex items-center gap-2.5 ${
              seatFilter !== 'all'
                ? 'bg-[#EDE7F5] font-medium text-[#3F2B46]'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
            }`}
          >
            <span>{activeSeatLabel}</span>
            <svg style={{ width: "0.75rem", height: "0.75rem" }}
              viewBox="0 0 12 12"
              fill="none"
              className={`transition-transform ${seatDropdownOpen ? 'rotate-180' : ''}`}
            >
              <path
                d="M2.5 4.5 6 8l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {seatDropdownOpen && (
            <div className="absolute left-0 mt-2 w-[13.75rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
              {SEAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSeatFilter(opt.id);
                    if (opt.id !== 'all' && category !== 'Все' && category !== 'Стулья') {
                      setCategory('Стулья');
                    }
                    setSeatDropdownOpen(false);
                  }}
                  className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[0.875rem] transition ${
                    seatFilter === opt.id
                      ? 'bg-[#F6F4F9] font-medium text-[#3F2B46]'
                      : 'text-[#69576F] hover:bg-[#FAF9FC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Текстовые табы категорий с фиолетовым подчёркиванием */}
        <div className="flex flex-wrap items-center justify-center gap-7">
          {CAT_TABS.map((t) => {
            const isAct = category === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setCategory(t.id);
                  if (t.id !== 'Все' && t.id !== 'Стулья') {
                    setSeatFilter('all');
                  }
                }}
                className={`relative py-1 text-[0.875rem] transition ${
                  isAct
                    ? 'font-medium text-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                <span>{t.label}</span>
                {isAct && (
                  <span className="absolute left-0 right-0 -bottom-[0.9375rem] h-[1.5px] bg-[#6B3CF5]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Правый выпадающий фильтр «Только в наличии» */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setStockDropdownOpen((v) => !v);
              setSeatDropdownOpen(false);
            }}
            className={`h-[2.25rem] rounded-full px-5 text-[0.875rem] transition inline-flex items-center gap-2.5 ${
              stockFilter !== 'all'
                ? 'bg-[#EDE7F5] font-medium text-[#3F2B46]'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
            }`}
          >
            <span>{activeStockLabel}</span>
            <svg style={{ width: "0.75rem", height: "0.75rem" }}
              viewBox="0 0 12 12"
              fill="none"
              className={`transition-transform ${stockDropdownOpen ? 'rotate-180' : ''}`}
            >
              <path
                d="M2.5 4.5 6 8l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {stockDropdownOpen && (
            <div className="absolute right-0 mt-2 w-[13.75rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
              {STOCK_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setStockFilter(opt.id);
                    setStockDropdownOpen(false);
                  }}
                  className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[0.875rem] transition ${
                    stockFilter === opt.id
                      ? 'bg-[#F6F4F9] font-medium text-[#3F2B46]'
                      : 'text-[#69576F] hover:bg-[#FAF9FC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Сетка карточек */}
      <div className="mt-[2.125rem]">
        {visibleItems.length === 0 ? (
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-12 text-center">
            <div className="text-[1.5rem] font-medium text-[#3F2B46]">
              По выбранному фильтру позиций не найдено
            </div>
            <p className="mt-2 text-[1rem] text-[#69576F]">
              Сбросьте фильтр высоты посадки или наличия, чтобы увидеть весь раздел.
            </p>
            <button
              type="button"
              onClick={() => {
                setSeatFilter('all');
                setStockFilter('all');
              }}
              className="mt-6 w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[0.875rem] font-medium text-white"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
            {visibleItems.map((item) => (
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
        )}
      </div>

      {/* Кнопка «Показать ещё модели» 256 × 52 */}
      {!expanded && filtered.length > visibleItems.length && (
        <div className="mt-[2.625rem] flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[0.875rem] font-medium text-white hover:bg-[#2c1d31] transition flex items-center justify-center tabular-nums"
          >
            Показать ещё модели ({visibleItems.length} из 73)
          </button>
        </div>
      )}

      {/* Баннер индивидуального заказа */}
      <div className="mt-[3.75rem]">
        <div className="rounded-[1.5rem] bg-[#3F2B46] px-8 sm:px-11 py-9 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-[42.5rem]">
            <h3 className="text-[1.5rem] font-medium leading-[1.3]">
              Не нашли нужный размер или форму?
            </h3>
            <p className="mt-[0.625rem] text-[1rem] leading-[1.38] text-[#D3CED6]">
              Изготовим диваны, кресла и столы по вашей визуализации, чертежу или фото.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenManager({
                title: 'Изготовить мебель по вашему проекту',
                subtitle: 'Оставьте телефон и при желании прикрепите фото или рендер.',
                withFile: true,
              })
            }
            className="w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition shrink-0 flex items-center justify-center"
          >
            Прислать фото или проект
          </button>
        </div>
      </div>
    </div>
  );
}
