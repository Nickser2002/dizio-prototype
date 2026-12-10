import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, HERO_CATEGORIES } from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import * as Solar from '../components/SolarIcons';

const CAT_TABS = [
  { id: 'Все', label: 'Все модели' },
  ...HERO_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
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
  const [chairSubFilter, setChairSubFilter] = useState('all'); // 'all' | 'dining' | 'bar'
  const [onlyInStock, setOnlyInStock] = useState(false);

  useEffect(() => {
    setCategory(initialCategory || 'Все');
    setChairSubFilter('all');
  }, [initialCategory]);

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'Все') {
      items = items.filter((p) => p.category === category);
    }
    if (category === 'Стулья' && chairSubFilter !== 'all') {
      if (chairSubFilter === 'bar') {
        items = items.filter((p) => p.name.toLowerCase().includes('полубар') || p.sku.startsWith('B-'));
      } else {
        items = items.filter((p) => !p.name.toLowerCase().includes('полубар') && !p.sku.startsWith('B-'));
      }
    }
    if (onlyInStock) {
      items = items.filter((p) => p.stockQty > 0);
    }
    // Новинки показываем сверху (решение созвона 08.12)
    items.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return items;
  }, [category, chairSubFilter, onlyInStock]);

  const totalCartUnits = useMemo(
    () => cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0),
    [cart]
  );

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      <div className="px-4 sm:px-6">
        <div className="text-[12px] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Каталог</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[34px] sm:text-[40px] font-medium leading-[1.12] text-[#3F2B46]">
              {category === 'Все' ? 'Каталог мебели' : category}
            </h1>
            <p className="mt-1.5 text-[14px] text-[#69576F]">
              Наведите на фото, чтобы посмотреть ракурсы, или выберите цвет обивки прямо на карточке.
            </p>
          </div>

          {totalCartUnits > 0 && (
            <button
              type="button"
              onClick={() => onNavigate({ page: 'cart' })}
              className="rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2 tabular-nums"
            >
              <Solar.Cart className="w-4 h-4 text-[#EDE7F5]" />
              <span>Корзина · {totalCartUnits}&nbsp;шт.</span>
            </button>
          )}
        </div>

        {/* Чистая панель из 5 категорий + фильтр «В наличии» */}
        <div className="mt-7 pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {CAT_TABS.map((t) => {
              const isAct = category === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setCategory(t.id);
                    setChairSubFilter('all');
                  }}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition ${
                    isAct
                      ? 'bg-[#3F2B46] text-white'
                      : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOnlyInStock((v) => !v)}
            className={`rounded-full px-4 py-2 text-[12.5px] font-medium transition flex items-center gap-2 ${
              onlyInStock
                ? 'bg-[#6B3CF5] text-white'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EDE7F5]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                onlyInStock ? 'bg-white' : 'bg-[#6B3CF5]'
              }`}
            />
            <span>Только в наличии</span>
          </button>
        </div>

        {/* Внутри «Стулья» — аккуратное разделение на обеденные и полубарные */}
        {category === 'Стулья' && (
          <div className="mt-3 flex items-center gap-2 text-[12px]">
            <span className="text-[#9C90A2]">Высота посадки:</span>
            {[
              { id: 'all', label: 'Все стулья' },
              { id: 'dining', label: 'Обеденные (460 мм)' },
              { id: 'bar', label: 'Полубарные и барные (650–750 мм)' },
            ].map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setChairSubFilter(sub.id)}
                className={`rounded-full px-3 py-1 transition ${
                  chairSubFilter === sub.id
                    ? 'bg-[#EDE7F5] font-medium text-[#3F2B46]'
                    : 'text-[#69576F] hover:text-[#3F2B46]'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Сетка товаров */}
      <div className="mt-6 px-[10px]">
        {filtered.length === 0 ? (
          <div className="rounded-[24px] bg-[#F6F4F9] p-12 text-center">
            <div className="text-[18px] font-medium text-[#3F2B46]">
              В этом разделе сейчас нет готовых моделей на складе
            </div>
            <p className="mt-2 text-[13.5px] text-[#69576F]">
              Выключите фильтр «Только в наличии», чтобы посмотреть модели под заказ (14–22 рабочих дня).
            </p>
            <button
              type="button"
              onClick={() => setOnlyInStock(false)}
              className="mt-5 rounded-full bg-[#3F2B46] px-5 py-2.5 text-[12.5px] font-medium text-white"
            >
              Показать все модели
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
            {filtered.map((item) => (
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

      {/* Спокойный блок индивидуального заказа внизу каталога */}
      <div className="mt-10 px-[10px]">
        <div className="rounded-[24px] bg-[#3F2B46] p-7 sm:p-9 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-[640px]">
            <h3 className="text-[22px] sm:text-[24px] font-medium">
              Не нашли нужный размер или форму?
            </h3>
            <p className="mt-2 text-[13.5px] text-[#D3CED6] leading-[1.48]">
              Изготовим диваны, кресла и столы по вашей визуализации, чертежу или фото в один заказ со стандартными моделями.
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
            className="rounded-full bg-[#6B3CF5] px-7 py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] transition shrink-0"
          >
            Прислать фото или проект
          </button>
        </div>
      </div>
    </div>
  );
}
