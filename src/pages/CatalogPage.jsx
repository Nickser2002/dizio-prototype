import React, { useState, useMemo, useEffect } from 'react';
import { PRODUCTS } from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import { glbHref } from '../data/glbModels';
import Reveal from '../components/Reveal';
import * as Solar from '../components/SolarIcons';

const SEAT_OPTIONS = [
  { id: 'all', label: 'Высота посадки: все' },
  { id: 'dining', label: 'Обеденные (450–460 мм)' },
  { id: 'bar', label: 'Барные (750 мм)' },
];

const SORT_OPTIONS = [
  { id: 'popular', label: 'По популярности' },
  { id: 'price_asc', label: 'Сначала дешевле' },
  { id: 'price_desc', label: 'Сначала дороже' },
  { id: 'only_3d', label: 'С 3D-моделью' },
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
  const normalizeCat = (cat) =>
    cat === 'Подстолья и столешницы' ? 'Столы' : cat || 'Все';

  const [category, setCategory] = useState(normalizeCat(initialCategory));
  const [seatFilter, setSeatFilter] = useState('all');
  const [sortMode, setSortMode] = useState('popular');
  const [seatDropdownOpen, setSeatDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  useEffect(() => {
    setCategory(normalizeCat(initialCategory));
    setSeatFilter('all');
  }, [initialCategory]);

  const catTabs = useMemo(() => {
    const countOf = (c) => PRODUCTS.filter((p) => p.category === c).length;
    return [
      { id: 'Все', label: `Все ${PRODUCTS.length}` },
      { id: 'Кресла', label: `Кресла ${countOf('Кресла')}` },
      { id: 'Стулья', label: `Стулья ${countOf('Стулья')}` },
      { id: 'Диваны', label: `Диваны ${countOf('Диваны')}` },
      { id: 'Столы', label: `Столы ${countOf('Столы')}` },
    ];
  }, []);

  const filtered = useMemo(() => {
    let items = [...PRODUCTS];
    if (category !== 'Все') {
      items = items.filter((p) => p.category === category);
    }
    if (seatFilter !== 'all') {
      items = items.filter((p) => p.seatType === seatFilter);
    }
    if (sortMode === 'only_3d') {
      items = items.filter((p) => glbHref(p.id));
    } else if (sortMode === 'price_asc') {
      items.sort((a, b) => (a.prices[1] || 0) - (b.prices[1] || 0));
    } else if (sortMode === 'price_desc') {
      items.sort((a, b) => (b.prices[1] || 0) - (a.prices[1] || 0));
    }
    return items;
  }, [category, seatFilter, sortMode]);

  const activeSeatLabel =
    seatFilter === 'all'
      ? 'Высота посадки'
      : SEAT_OPTIONS.find((o) => o.id === seatFilter)?.label || 'Высота посадки';

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.id === sortMode)?.label || 'По популярности';

  return (
    <div className="dizio-container px-4 md:px-[0.625rem] pt-[3.5rem] lg:pt-[5rem] pb-10 animate-fade-up">
      {/* Центральная шапка каталога: 80px (5rem) от меню сверху и 80px (5rem) до панели фильтров снизу (Figma 1553:1721) */}
      <Reveal distance={12}>
      <div className="text-center mx-auto px-4">
        <h1 className="text-[40px] font-medium leading-[1.22] text-[#3F2B46]">
          Каталог мебели
        </h1>
        <p className="mt-[1.25rem] text-[16px] leading-[1.35] text-[#69576F] lg:whitespace-nowrap">
          Наведите на фото, чтобы посмотреть все 5 ракурсов, или выберите оттенок на карточке.
        </p>
      </div>
      </Reveal>

      {/* Панель фильтров и текстовых табов с фиолетовым подчёркиванием */}
      <div className="mt-[3.25rem] lg:mt-[5rem] pb-[0.875rem] border-b border-[#F0EDF1] flex flex-wrap items-center justify-between gap-4">
        {/* Левый выпадающий фильтр «Высота посадки» */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setSeatDropdownOpen((v) => !v);
              setSortDropdownOpen(false);
            }}
            className={`h-[2.5rem] min-w-[12.25rem] rounded-full px-[1.625rem] text-[14px] transition-colors duration-200 inline-flex items-center justify-center gap-[0.375rem] ${
              seatDropdownOpen
                ? 'bg-[#3F2B46] text-white'
                : seatFilter !== 'all'
                ? 'bg-[#EDE7F5] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
            }`}
          >
            <span>{activeSeatLabel}</span>
            <Solar.ChevronDown
              strokeWidth={1.75}
              className={`w-[0.9375rem] h-[0.9375rem] shrink-0 transition-transform duration-200 ${
                seatDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {seatDropdownOpen && (
            <div className="absolute left-0 mt-2 w-[14.5rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
              {SEAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSeatFilter(opt.id);
                    if (opt.id === 'bar' && category !== 'Все' && category !== 'Стулья') {
                      setCategory('Стулья');
                    }
                    setSeatDropdownOpen(false);
                  }}
                  className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[14px] transition ${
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

        {/* Текстовые табы категорий: на мобилке горизонтальный скролл без переноса */}
        <div className="mob-hscroll -mx-4 px-4 md:mx-0 md:px-0 w-[calc(100%+2rem)] md:w-auto flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-5 md:gap-7">
          {catTabs.map((t) => {
            const isAct = category === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setCategory(t.id);
                  if (t.id === 'Столы') {
                    setSeatFilter('all');
                  }
                }}
                className={`dz-touch-y relative py-1.5 md:py-1 text-[16px] md:text-[14px] whitespace-nowrap shrink-0 transition tabular-nums ${
                  isAct
                    ? 'font-medium text-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                <span>{t.label}</span>
                {isAct && (
                  <span className="absolute left-0 right-0 -bottom-[0.9375rem] h-[2px] bg-[#6B3CF5]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Правый выпадающий фильтр сортировки */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setSortDropdownOpen((v) => !v);
              setSeatDropdownOpen(false);
            }}
            className={`h-[2.5rem] min-w-[12.25rem] rounded-full px-[1.625rem] text-[14px] transition-colors duration-200 inline-flex items-center justify-center gap-[0.375rem] ${
              sortDropdownOpen
                ? 'bg-[#3F2B46] text-white'
                : sortMode !== 'popular'
                ? 'bg-[#EDE7F5] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
                : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
            }`}
          >
            <span>{activeSortLabel}</span>
            <Solar.ChevronDown
              strokeWidth={1.75}
              className={`w-[0.9375rem] h-[0.9375rem] shrink-0 transition-transform duration-200 ${
                sortDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {sortDropdownOpen && (
            <div className="absolute right-0 mt-2 w-[13.75rem] rounded-[1.125rem] bg-white p-1.5 shadow-xl z-20">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSortMode(opt.id);
                    setSortDropdownOpen(false);
                  }}
                  className={`w-full rounded-[0.75rem] px-3.5 py-2 text-left text-[14px] transition ${
                    sortMode === opt.id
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

      {/* Полная сетка всех карточек каталога (4 колонки, шаг 12px = 0.75rem, 1-в-1 Figma 1553:1721) */}
      <div className="mt-[2.125rem]">
        {filtered.length === 0 ? (
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-12 text-center">
            <div className="text-[26px] font-medium text-[#3F2B46]">
              По выбранному фильтру позиций не найдено
            </div>
            <p className="mt-2 text-[16px] text-[#69576F]">
              Сбросьте параметры фильтрации, чтобы увидеть весь раздел.
            </p>
            <button
              type="button"
              onClick={() => {
                setSeatFilter('all');
                setSortMode('popular');
              }}
              className="mt-6 w-[16rem] h-[3.25rem] rounded-full bg-[#3F2B46] text-[14px] font-medium text-white"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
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

      {/* Баннер индивидуального заказа (1-в-1 Figma 1656:8815): текст и кнопка слева, фирменный паттерн справа */}
      <Reveal className="mt-[3.75rem]">
        <div className="relative w-full overflow-hidden rounded-[1.5rem] bg-[#3F2B46] text-white lg:h-[20.5rem]">
          {/* Паттерн из силуэтов мебели Dizio (тайл 1400 × 212 из ноды 1656:8816), бесшовно движется сверху вниз */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="dizio-banner-pattern-track absolute left-0 top-0 w-full">
              {[0, 1, 2].map((i) => (
                <img
                  key={i}
                  src="images/banners/custom-pattern-tile.svg"
                  alt=""
                  className="block w-full h-auto select-none"
                  draggable={false}
                />
              ))}
            </div>
          </div>

          {/* Контент: x 60, y 57; заголовок, подзаголовок, кнопка 256 × 52 снизу */}
          <div className="relative px-6 py-10 sm:px-10 lg:absolute lg:left-[3.75rem] lg:top-[3.5625rem] lg:p-0 lg:w-[40.0625rem]">
            <h3 className="text-[40px] font-medium leading-[1.2]">
              Не нашли нужный
              <br />
              размер или форму?
            </h3>
            <p className="mt-[1.25rem] text-[16px] leading-[1.5] text-[#D3CED6]">
              Изготовим диваны, кресла и столы по вашей идее.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenManager({
                  title: 'Изготовить мебель по вашему проекту',
                  subtitle: 'Оставьте контакты — менеджер свяжется в Telegram или по телефону.',
                  withFile: true,
                })
              }
              className="mt-[1.875rem] w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition inline-flex items-center justify-center"
            >
              Прислать фото или проект
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
