import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import QtyInput from '../components/QtyInput';
import { createPortal } from 'react-dom';
import {
  FABRIC_TIERS,
  MANAGER_PROFILE,
  PRODUCTS,
  findProduct,
  formatRub,
} from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import Reveal from '../components/Reveal';
import { formatCartMaterial, isUpholsteredFurniture, getUpholsteredUnitPrice } from '../data/upholsteredMeta';
import { getNonUpholsteredUnitPrice } from '../data/nonUpholsteredMeta';
import UniversalLeadForm from '../components/UniversalLeadForm';
import { downloadCartPdf } from '../utils/cartPdf';

// Порядок карточек в слайдере «Рекомендуем приобрести» (первые 4 — точное совпадение с Figma 1635:714)
const RECOMMENDED_IDS = [
  'allen',
  'golum',
  'bali',
  'medison',
  'portofino',
  'teo',
  'lilia',
  'pong',
];

function CartCheckbox({ checked, indeterminate = false, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={checked}
      className={`w-[1.25rem] h-[1.25rem] rounded-[0.375rem] flex items-center justify-center shrink-0 transition-colors duration-150 ${
        checked || indeterminate
          ? 'bg-[#6B3CF5] text-white hover:bg-[#5b2ee6]'
          : 'bg-[#F6F4F9] border border-[#D3CED6] hover:border-[#6B3CF5]'
      }`}
    >
      {checked ? (
        <svg
          style={{ width: '0.875rem', height: '0.875rem' }}
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.79102 7.46667L5.89102 9.625L10.4993 4.375"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : indeterminate ? (
        <span className="block w-[0.5625rem] h-[1.5px] rounded-full bg-white" />
      ) : null}
    </button>
  );
}

/**
 * Актуальная страница «Корзина» (/cart) по макету Figma 1553:2182:
 * - Левая колонка (964px на 1440):
 *   1) Панель управления корзиной (1635:663): «Корзина N», кнопка «Свернуть / Развернуть» с шевроном,
 *      чекбокс «Выбрать все» + действие «Удалить выбранные»
 *   2) Карточки позиций (1553:2227): чекбокс выбора, миниатюра 82×82 R16 #F6F4F9, название + материал, тон, габариты,
 *      степпер 152×44 («− / N шт. / +»), сумма и цена за шт., кнопка Избранное (сердце) и кнопка Удалить (Solar Trash Bin)
 *   3) Встроенный в левую колонку блок-слайдер «Рекомендуем приобрести» (1635:714) со стрелками ← / → и актуальными ProductCard
 * - Правая колонка (416px на 1440):
 *   «Ваш заказ» + переключатель «Без НДС / С НДС 20%» + живой пересчёт выбранных позиций +
 *   актуальная форма «Отправить на расчёт» (UniversalLeadForm variant="cart") + PDF-спецификация с картинками
 */
export default function CartPage({
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
  onUpdateCartItem,
  onRemoveCartItem,
  onRemoveCartItems,
}) {
  const [vatMode, setVatMode] = useState('no_vat'); // 'no_vat' | 'with_vat'
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [deselectedKeys, setDeselectedKeys] = useState([]);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [pdfBuilding, setPdfBuilding] = useState(false);

  // Горизонтальный слайдер «Рекомендуем приобрести» внутри левой колонки
  const recTrackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const enrichedRows = useMemo(() => {
    return cart
      .map((row, idx) => {
        const product = findProduct(row.productId);
        if (!product) return null;
        const cat = [1, 2, 3].includes(Number(row.fabricCat))
          ? Number(row.fabricCat)
          : product.defaultCat || 1;
        const qty = Math.max(1, Number(row.qty) || 1);
        // Мебель без обивки: цена за штуку из таблицы (от 10 шт. оптовая цена)
        const hardPrice = getNonUpholsteredUnitPrice(product, qty);
        // Мягкая мебель: от 10 шт. цена «от 10 шт.» из таблицы с той же скидкой для выбранной категории ткани
        const softPrice = !hardPrice && isUpholsteredFurniture(product) ? getUpholsteredUnitPrice(product, cat, qty) : null;
        const unitPrice = hardPrice || softPrice || product.prices[cat] || product.prices[1];
        const lineTotal = unitPrice * qty;
        const rowKey =
          row.key || `${product.id}__${cat}__${row.swatchName || ''}__${idx}`;

        // Подпись «Ткань, Оттенок»: выбранная ткань без дубля базовой ткани модели
        const materialAndTone = formatCartMaterial(product, row.swatchName, cat);
        const subtitle = product.dims
          ? `${materialAndTone}, ${product.dims}`
          : materialAndTone;

        return {
          ...row,
          idx,
          rowKey,
          product,
          fabricCat: cat,
          qty,
          unitPrice,
          lineTotal,
          subtitle,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const deselectedSet = useMemo(() => new Set(deselectedKeys), [deselectedKeys]);

  const selectedRows = useMemo(
    () => enrichedRows.filter((r) => !deselectedSet.has(r.rowKey)),
    [enrichedRows, deselectedSet]
  );

  const allSelected =
    enrichedRows.length > 0 && selectedRows.length === enrichedRows.length;
  const someSelected =
    selectedRows.length > 0 && selectedRows.length < enrichedRows.length;

  const summary = useMemo(() => {
    const positionsCount = selectedRows.length;
    const totalUnits = selectedRows.reduce((s, r) => s + r.qty, 0);
    const baseRub = selectedRows.reduce((s, r) => s + r.lineTotal, 0);
    const vatRub = vatMode === 'with_vat' ? Math.round(baseRub * 0.2) : 0;
    const totalRub = baseRub + vatRub;
    return {
      positionsCount,
      totalUnits,
      baseRub,
      vatRub,
      totalRub,
    };
  }, [selectedRows, vatMode]);

  const recommendedProducts = useMemo(() => {
    const list = RECOMMENDED_IDS.map((id) =>
      PRODUCTS.find((p) => p.id === id || p.alias === id)
    ).filter(Boolean);
    return list;
  }, []);

  const updateRecScrollState = useCallback(() => {
    const el = recTrackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateRecScrollState();
    window.addEventListener('resize', updateRecScrollState);
    return () => window.removeEventListener('resize', updateRecScrollState);
  }, [updateRecScrollState, recommendedProducts.length]);

  const handleSlideRec = (dir) => {
    const el = recTrackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 16 : 357;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleToggleRow = (rowKey) => {
    setDeselectedKeys((prev) =>
      prev.includes(rowKey)
        ? prev.filter((k) => k !== rowKey)
        : [...prev, rowKey]
    );
  };

  const handleToggleSelectAll = () => {
    if (allSelected) {
      setDeselectedKeys(enrichedRows.map((r) => r.rowKey));
    } else {
      setDeselectedKeys([]);
    }
  };

  const handleRemoveSelected = () => {
    if (selectedRows.length === 0) return;
    const indices = selectedRows.map((r) => r.idx);
    const removedKeys = new Set(selectedRows.map((r) => r.rowKey));
    if (onRemoveCartItems) {
      onRemoveCartItems(indices);
    } else if (onRemoveCartItem) {
      [...indices].sort((a, b) => b - a).forEach((i) => onRemoveCartItem(i));
    }
    setDeselectedKeys((prev) => prev.filter((k) => !removedKeys.has(k)));
  };

  const handleLoadSample = () => {
    setDeselectedKeys([]);
    setIsCollapsed(false);
    onAddToCart([
      {
        productId: 'dolce',
        fabricCat: 1,
        swatchName: 'Тёмный орех',
        swatchHex: '#7C6252',
        qty: 24,
      },
      {
        productId: 'orbis',
        fabricCat: 1,
        swatchName: 'Терракотовый',
        swatchHex: '#C2591B',
        qty: 6,
      },
      {
        productId: 'sona',
        fabricCat: 1,
        swatchName: 'Дуб натуральный',
        swatchHex: '#D6B588',
        qty: 12,
      },
    ]);
  };

  const handleOrderFormSubmit = ({ name, phone, channel }) => {
    if (summary.positionsCount === 0) {
      if (onToast) {
        onToast('Выберите хотя бы одну позицию в корзине для расчёта');
      }
      return;
    }
    const code = `DZ-${210 + summary.positionsCount}`;
    setSubmittedOrder({
      code,
      clientName: name,
      clientPhone: phone,
      channelLabel: channel === 'telegram' ? 'в Telegram' : 'по телефону',
      vatLabel: vatMode === 'with_vat' ? 'с НДС 20%' : 'без НДС',
      positionsCount: summary.positionsCount,
      unitsCount: summary.totalUnits,
      totalRub: summary.totalRub,
    });
    if (onToast) {
      onToast(
        `Заказ ${code} отправлен менеджеру (${
          channel === 'telegram' ? 'Telegram' : 'звонок'
        })`
      );
    }
  };

  useEffect(() => {
    if (!submittedOrder) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !showPdfModal) setSubmittedOrder(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [submittedOrder, showPdfModal]);

  const pdfRows = selectedRows.length > 0 ? selectedRows : enrichedRows;

  // Настоящий PDF dizio-korzina.pdf прямо в браузере по текущему содержимому корзины
  const handleDownloadPdf = async () => {
    if (pdfBuilding || pdfRows.length === 0) return;
    setPdfBuilding(true);
    try {
      await downloadCartPdf({ rows: pdfRows, withVat: vatMode === 'with_vat' });
    } catch (err) {
      console.error('Не удалось собрать PDF', err);
      if (onToast) onToast('Не удалось собрать PDF, попробуйте ещё раз');
    } finally {
      setPdfBuilding(false);
    }
  };

  return (
    <div className="dizio-container px-4 md:px-[0.625rem] pt-6 lg:pt-[2.5rem] pb-0 md:pb-14 animate-fade-up">
      {/* Хлебные крошки по сетке (Figma 1553:2222: 12px, 40px от шапки) */}
      <div className="px-[1.25rem] text-[12px] text-[#9C90A2] flex items-center gap-2">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#3F2B46] transition"
        >
          Главная
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
          className="hover:text-[#3F2B46] transition"
        >
          Каталог
        </button>
        <span>/</span>
        <span className="text-[#9C90A2]">Корзина</span>
      </div>

      <div className="mt-[1.25rem] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_26rem] gap-[1.25rem] items-start">
          {/* ЛЕВАЯ КОЛОНКА (964px на 1440px): Панель управления + Позиции + Рекомендуем приобрести */}
          <div className="min-w-0">
            {enrichedRows.length === 0 ? (
              <div className="rounded-[1.5rem] bg-white p-10 sm:p-12 text-center">
                <h1 className="text-[26px] font-medium text-[#3F2B46]">
                  В корзине пока пусто
                </h1>
                <p className="mt-2 text-[14px] text-[#69576F] max-w-[28rem] mx-auto">
                  Добавьте модели из блока рекомендаций ниже, перейдите в каталог или загрузите пример комплектации зала.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                    className="h-[3rem] rounded-full bg-[#6B3CF5] px-7 text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition"
                  >
                    Перейти в каталог
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="h-[3rem] rounded-full bg-[#F6F4F9] px-6 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                  >
                    Загрузить пример (3 поз., 42 шт.)
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* 1. Панель управления корзиной (Figma 1635:663) */}
                <div className="rounded-[1.5rem] bg-white pt-[1.375rem] pb-[1.125rem] px-[1.5rem] flex flex-col gap-[1rem]">
                  {/* Верхняя строка: «Корзина 3» + «Свернуть / Развернуть» */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-[0.375rem]">
                      <h1 className="text-[26px] font-medium leading-[1.2] text-[#3F2B46]">
                        Корзина
                      </h1>
                      <span className="text-[12px] font-medium leading-none text-[#9C90A2] tabular-nums pt-[0.125rem]">
                        {enrichedRows.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsCollapsed((v) => !v)}
                      className="inline-flex items-center gap-[0.375rem] text-[12px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                    >
                      <span>{isCollapsed ? 'Развернуть' : 'Свернуть'}</span>
                      <svg
                        style={{ width: '1rem', height: '1rem' }}
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-200 ${
                          isCollapsed ? 'rotate-180' : ''
                        }`}
                      >
                        <path
                          d="M12.6673 10L8.00065 6L3.33398 10"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Разделитель 1px */}
                  <div className="h-[1px] w-full bg-[#3F2B46]/[0.08]" />

                  {/* Нижняя строка: «Выбрать все» + «Удалить выбранные» */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-[0.75rem]">
                      <CartCheckbox
                        checked={allSelected}
                        indeterminate={someSelected}
                        onClick={handleToggleSelectAll}
                        label="Выбрать все позиции"
                      />
                      <button
                        type="button"
                        onClick={handleToggleSelectAll}
                        className="text-[12px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
                      >
                        Выбрать все
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={selectedRows.length === 0}
                      onClick={handleRemoveSelected}
                      className="text-[12px] font-normal text-[#69576F] underline decoration-[#69576F]/40 underline-offset-[4px] hover:text-[#3F2B46] hover:decoration-[#3F2B46] transition disabled:opacity-40 disabled:pointer-events-none"
                    >
                      Удалить выбранные
                    </button>
                  </div>
                </div>

                {/* 2. Список карточек позиций корзины (сворачивается по кнопке «Свернуть») */}
                {!isCollapsed && (
                  <div className="mt-[0.75rem] space-y-[0.625rem]">
                    {enrichedRows.map((row) => {
                      const isSelected = !deselectedSet.has(row.rowKey);
                      const isFav =
                        favorites.includes(row.product.id) ||
                        Boolean(
                          row.product.alias && favorites.includes(row.product.alias)
                        );
                      const thumbSrc =
                        row.product.angles?.[0] ||
                        row.product.fitImage ||
                        row.product.image;

                      return (
                        <div
                          key={row.rowKey}
                          className={`rounded-[1.5rem] bg-white px-[1.5rem] py-[1.25rem] min-h-[7.625rem] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-opacity duration-150 ${
                            isSelected ? 'opacity-100' : 'opacity-65'
                          }`}
                        >
                          {/* Левая часть: Чекбокс 20×20 + Фото 82×82 R16 + Название и параметры */}
                          <div className="flex items-center min-w-0 flex-1">
                            <CartCheckbox
                              checked={isSelected}
                              onClick={() => handleToggleRow(row.rowKey)}
                              label={`Выбрать «${row.product.name}»`}
                            />

                            <button
                              type="button"
                              onClick={() =>
                                onNavigate({
                                  page: 'product',
                                  productId: row.product.id,
                                })
                              }
                              className="ml-[0.875rem] w-[5.125rem] h-[5.125rem] rounded-[1rem] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0"
                            >
                              <img
                                src={thumbSrc}
                                alt={row.product.name}
                                className="w-[4.625rem] h-[4.625rem] object-contain"
                              />
                            </button>

                            <div className="ml-[1rem] min-w-0 flex-1 pr-2">
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    page: 'product',
                                    productId: row.product.id,
                                  })
                                }
                                className="text-[16px] font-medium leading-[1.25] text-[#3F2B46] hover:text-[#6B3CF5] transition text-left truncate block max-w-full"
                              >
                                {row.product.name}
                              </button>
                              <div className="mt-[0.375rem] text-[12px] font-normal leading-[1.38] text-[#69576F]">
                                {row.subtitle}
                              </div>
                            </div>
                          </div>

                          {/* Правая часть: Степпер 144×44 («24 шт.») + Сумма/шт. + Избранное 36×36 + Корзинка 36×36 */}
                          <div className="flex items-center justify-between sm:justify-end gap-3 xl:gap-[1.125rem] shrink-0">
                            {/* Степпер (Figma 1611:3820) */}
                            <div className="h-[2.75rem] w-[8.75rem] rounded-full bg-[#F6F4F9] p-[0.25rem] flex items-center justify-between shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  if (row.qty <= 1) {
                                    onRemoveCartItem(row.idx);
                                  } else {
                                    onUpdateCartItem(row.idx, { qty: row.qty - 1 });
                                  }
                                }}
                                aria-label="Убавить 1 шт."
                                className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-[16px] leading-none"
                              >
                                −
                              </button>
                              <QtyInput value={row.qty} onCommit={(n) => onUpdateCartItem(row.idx, { qty: n })} className="leading-[1.32] text-[#3F2B46]" />
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartItem(row.idx, { qty: row.qty + 1 })
                                }
                                aria-label="Добавить 1 шт."
                                className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center text-[16px] leading-none"
                              >
                                +
                              </button>
                            </div>

                            {/* Сумма позиции и цена за шт. */}
                            <div className="text-right min-w-[5.875rem]">
                              <div className="text-[16px] font-medium leading-[1.35] text-[#3F2B46] tabular-nums">
                                {formatRub(row.lineTotal)}
                              </div>
                              <div className="mt-[0.1875rem] text-[12px] font-normal leading-[1.35] text-[#9C90A2] tabular-nums">
                                {formatRub(row.unitPrice)} / шт.
                              </div>
                            </div>

                            {/* Пара иконок действий 36×36 (gap 8px): В избранное + Удалить (Solar Trash Bin) */}
                            <div className="flex items-center gap-[0.5rem] shrink-0">
                              {onToggleFavorite && (
                                <button
                                  type="button"
                                  onClick={() => onToggleFavorite(row.product.id)}
                                  aria-label={
                                    isFav ? 'Убрать из избранного' : 'В избранное'
                                  }
                                  title={
                                    isFav ? 'Убрать из избранного' : 'В избранное'
                                  }
                                  className="dz-touch group/fav w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] text-[#69576F] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                                >
                                  <svg
                                    style={{ width: '1rem', height: '1rem' }}
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    aria-hidden="true"
                                  >
                                    <path
                                      d="M8.00001 13.6667C8.00001 13.6667 1.33334 9.55 1.33334 6.09134C1.33334 4.1 2.86668 2.33334 4.86668 2.33334C6.13334 2.33334 7.36668 3.01668 8.00001 4.01376C8.63334 3.01668 9.86668 2.33334 11.1333 2.33334C13.1333 2.33334 14.6667 4.1 14.6667 6.09134C14.6667 9.55 8.00001 13.6667 8.00001 13.6667Z"
                                      className={
                                        isFav
                                          ? 'fill-[#6B3CF5] stroke-[#6B3CF5] group-hover/fav:fill-white group-hover/fav:stroke-white transition-colors'
                                          : 'fill-none stroke-current transition-colors'
                                      }
                                      strokeWidth="1.15"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => onRemoveCartItem(row.idx)}
                                aria-label={`Удалить «${row.product.name}»`}
                                title="Удалить из корзины"
                                className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] text-[#69576F] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                              >
                                {/* Точная иконка Solar, Trash Bin из Figma 1635:686 */}
                                <svg
                                  style={{ width: '1rem', height: '1rem' }}
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M13.6674 4H2.33398"
                                    stroke="currentColor"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M12.5564 5.66602L12.2498 10.2654C12.1318 12.0353 12.0728 12.9204 11.4961 13.4598C10.9195 13.9994 10.0325 13.9993 8.25867 13.9993H7.74307C5.96921 13.9993 5.08228 13.9994 4.50561 13.4598C3.92893 12.9204 3.86993 12.0353 3.75194 10.2654L3.44531 5.66602"
                                    stroke="currentColor"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M6.33398 7.33398L6.66732 10.6673"
                                    stroke="currentColor"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M9.66732 7.33398L9.33398 10.6673"
                                    stroke="currentColor"
                                    strokeWidth="1.1"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M4.33398 4C4.37124 4 4.38986 4 4.40675 3.99957C4.95571 3.98566 5.44 3.63661 5.6268 3.12021C5.63254 3.10433 5.63843 3.08666 5.65021 3.05131L5.71494 2.85714C5.77019 2.69139 5.79782 2.60851 5.83446 2.53813C5.98066 2.25738 6.25114 2.06243 6.56372 2.01251C6.64207 2 6.72945 2 6.90418 2H9.09712C9.27185 2 9.35925 2 9.43758 2.01251C9.75018 2.06243 10.0207 2.25738 10.1669 2.53813C10.2035 2.60851 10.2311 2.69139 10.2864 2.85714L10.3511 3.05131C10.3629 3.08661 10.3688 3.10434 10.3745 3.12021C10.5613 3.63661 11.0456 3.98566 11.5946 3.99957C11.6115 4 11.6301 4 11.6673 4"
                                    stroke="currentColor"
                                    strokeWidth="1.1"
                                  />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* 3. Встроенный в левую колонку блок-слайдер «Рекомендуем приобрести» (Figma 1635:714) */}
            <Reveal className="mt-[1.25rem] rounded-[1.5rem] bg-white p-[1.5rem] overflow-hidden">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-[26px] font-medium leading-[1.2] text-[#3F2B46]">
                  Рекомендуем приобрести
                </h2>

                <div className="flex items-center gap-[0.5rem] shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSlideRec(-1)}
                    disabled={!canScrollPrev}
                    aria-label="Предыдущие рекомендации"
                    className={`w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] flex items-center justify-center transition ${
                      canScrollPrev
                        ? 'text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
                        : 'text-[#9C90A2] cursor-default'
                    }`}
                  >
                    <svg
                      style={{ width: '1rem', height: '1rem' }}
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 3.33398L6 8.00065L10 12.6673"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSlideRec(1)}
                    disabled={!canScrollNext}
                    aria-label="Следующие рекомендации"
                    className={`w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] flex items-center justify-center transition ${
                      canScrollNext
                        ? 'text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white'
                        : 'text-[#9C90A2] cursor-default'
                    }`}
                  >
                    <svg
                      style={{ width: '1rem', height: '1rem' }}
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 3.33398L10 8.00065L6 12.6673"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div
                ref={recTrackRef}
                onScroll={updateRecScrollState}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                className="mt-[1.375rem] flex items-stretch gap-[1rem] overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
              >
                {recommendedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="w-[calc(100vw-5rem)] max-w-[21.3125rem] md:w-[21.3125rem] shrink-0"
                  >
                    <ProductCard
                      item={item}
                      bordered
                      onNavigate={onNavigate}
                      onAddToCart={onAddToCart}
                      onChangeProductQty={onChangeProductQty}
                      onToast={onToast}
                      cart={cart}
                      favorites={favorites}
                      onToggleFavorite={onToggleFavorite}
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* ПРАВАЯ КОЛОНКА (416px на 1440px): «Ваш заказ» + актуальная форма (Figma 1553:2275 + 1654:674) */}
          <div className="rounded-[1.5rem] bg-white p-[1.25rem] lg:sticky lg:top-[5.5rem]">
            <div className="px-1">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[16px] font-medium text-[#3F2B46]">
                  Ваш заказ
                </div>

                {/* Переключатель НДС (Без НДС / С НДС 20%) */}
                <div className="h-[2.5rem] rounded-full bg-[#F6F4F9] p-[0.1875rem] grid grid-cols-2 items-center gap-[0.125rem]">
                  <button
                    type="button"
                    onClick={() => setVatMode('no_vat')}
                    className={`h-[2.125rem] w-full rounded-full px-3 text-[14px] font-medium inline-flex items-center justify-center transition-colors duration-200 whitespace-nowrap ${
                      vatMode === 'no_vat'
                        ? 'bg-[#3F2B46] text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    Без НДС
                  </button>
                  <button
                    type="button"
                    onClick={() => setVatMode('with_vat')}
                    className={`h-[2.125rem] w-full rounded-full px-3 text-[14px] font-medium inline-flex items-center justify-center transition-colors duration-200 whitespace-nowrap ${
                      vatMode === 'with_vat'
                        ? 'bg-[#3F2B46] text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    С НДС 20%
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-[0.9375rem] text-[12px] leading-[1.32]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#69576F]">
                    Товары ({summary.positionsCount}&nbsp;поз., {summary.totalUnits}
                    &nbsp;шт.)
                  </span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(summary.baseRub)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 text-[#9C90A2]">
                  <span>НДС</span>
                  <span className="tabular-nums">
                    {vatMode === 'with_vat'
                      ? `+20% (${formatRub(summary.vatRub)})`
                      : 'без НДС'}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#69576F]">Скидка от объёма</span>
                  <span className="text-[#9C90A2]">рассчитает менеджер</span>
                </div>

                <div className="flex items-center justify-between gap-3 text-[#9C90A2]">
                  <span>Доставка</span>
                  <span>рассчитает менеджер</span>
                </div>
              </div>

              <div className="my-5 h-[1px] w-full bg-[#3F2B46]/[0.09]" />

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[16px] font-medium text-[#3F2B46]">Итого</span>
                <span className="text-[26px] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(summary.totalRub)}
                </span>
              </div>
            </div>

            {/* Актуальная форма отправки менеджеру (UniversalLeadForm по макету 1654:674) */}
            <div className="mt-5">
              <UniversalLeadForm
                variant="cart"
                compactTitle="Отправить на расчёт"
                submitLabel="Отправить заказ менеджеру"
                onToast={onToast}
                onSubmitSuccess={handleOrderFormSubmit}
              />
            </div>

            {/* Кнопка сохранения визуальной спецификации с картинками + иконка Solar Document PDF */}
            <button
              type="button"
              disabled={pdfRows.length === 0}
              onClick={() => setShowPdfModal(true)}
              className="mt-2.5 h-[2.875rem] w-full rounded-full bg-[#F6F4F9] px-4 text-[14px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-45 disabled:pointer-events-none"
            >
              <img
                src="./images/icons/form-pdf.svg"
                alt=""
                width="16"
                height="16"
                className="block shrink-0"
              />
              <span>Сохранить корзину в PDF с картинками</span>
            </button>
          </div>
        </div>

      {/* Попап подтверждения отправки заявки на расчёт */}
      {submittedOrder &&
        createPortal(
          <div
            onClick={() => setSubmittedOrder(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-confirm-title"
            data-cart-confirm
            className="fixed inset-0 z-[200] flex items-center justify-center p-[16px] sm:p-[24px] bg-[#120A16]/60 backdrop-blur-[5px]"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[780px] rounded-[28px] bg-white px-[36px] py-[48px] sm:px-[56px] sm:py-[56px] relative text-center shadow-[0_24px_80px_rgba(18,10,22,0.22)] animate-fade-up"
            >
              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                aria-label="Закрыть"
                className="absolute top-[20px] right-[20px] w-[36px] h-[36px] rounded-full bg-[#F4F1F8] hover:bg-[#EAE4F3] text-[#3F2B46] transition flex items-center justify-center"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="inline-flex h-[30px] items-center rounded-full bg-[#F6F4F9] px-[16px] text-[14px] font-medium text-[#6B3CF5]">
                  Заявка № {submittedOrder.code} отправлена
                </span>

                <h2 id="cart-confirm-title" className="mt-[18px] text-[26px] leading-[34px] font-semibold text-[#1E1324]">
                  {submittedOrder.clientName ? `Спасибо, ${submittedOrder.clientName}.` : 'Спасибо.'} Менеджер уже получил ваш заказ
                </h2>

                <p className="mt-[12px] max-w-[580px] mx-auto text-[14px] leading-[22px] text-[#6E6A75]">
                  Расчёт партии ({submittedOrder.positionsCount}&nbsp;поз.,{' '}
                  {submittedOrder.unitsCount}&nbsp;шт. на сумму{' '}
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(submittedOrder.totalRub)}
                  </span>
                  ,{' '}
                  <span className="font-medium text-[#3F2B46]">
                    {submittedOrder.vatLabel}
                  </span>
                  ). Свяжемся с вами {submittedOrder.channelLabel} по номеру{' '}
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {submittedOrder.clientPhone}
                  </span>{' '}
                  для подтверждения оттенков, скидки от объёма и счёта.
                </p>

                <div className="mt-[28px] flex flex-wrap items-center justify-center gap-[12px]">
                  <button
                    type="button"
                    onClick={() => setShowPdfModal(true)}
                    className="h-[48px] px-[24px] rounded-full bg-[#35233B] text-white text-[14px] font-medium hover:bg-[#2c1d31] transition inline-flex items-center gap-[8px]"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="block shrink-0 text-white" aria-hidden="true">
                      <path d="M7.33333 14.6667H8.66667C11.1808 14.6667 12.4379 14.6667 13.219 13.8856C14 13.1046 14 11.8475 14 9.33333V6.66667C14 4.15251 14 2.89543 13.219 2.11438C12.4379 1.33333 11.1808 1.33333 8.66667 1.33333H7.33333C4.81918 1.33333 3.5621 1.33333 2.78105 2.11438C2 2.89543 2 4.15251 2 6.66667V9.33333C2 11.8475 2 13.1046 2.78105 13.8856C3.5621 14.6667 4.81918 14.6667 7.33333 14.6667Z" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M5.33333 8H10.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M5.33333 5.33333H10.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M5.33333 10.6667H8.66667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span>Сохранить корзину в PDF с картинками</span>
                  </button>
                  <a
                    href={MANAGER_PROFILE.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="h-[48px] px-[24px] rounded-full bg-[#F4F1F8] text-[#3F2B46] text-[14px] font-medium hover:bg-[#EAE4F3] transition inline-flex items-center"
                  >
                    Написать в Telegram ↗
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Модалка «Лист PDF-комплектации с фотографиями» */}
      {showPdfModal &&
        createPortal(
          <div
            onClick={() => setShowPdfModal(false)}
            className="fixed inset-0 z-[210] bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[54.5rem] rounded-[1.5rem] bg-white p-7 shadow-2xl animate-fade-up"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F0EDF1]">
                <div className="flex items-center gap-4">
                  <img
                    src="./images/dizio-logo-dark.svg"
                    alt="DIZIO"
                    className="h-[1.1875rem] w-auto"
                  />
                  <span className="text-[12px] text-[#69576F]">
                    Предварительная комплектация с фотографиями
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    disabled={pdfBuilding}
                    className="h-[2.25rem] min-w-[9.5rem] rounded-full bg-[#6B3CF5] px-5 text-[14px] font-medium text-white hover:bg-[#5b2ee6] transition disabled:opacity-70"
                  >
                    {pdfBuilding ? 'Собираем PDF…' : '↓ Скачать PDF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPdfModal(false)}
                    aria-label="Закрыть"
                    className="w-[2rem] h-[2rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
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

              <div className="mt-4 space-y-2.5 max-h-[26.25rem] overflow-y-auto pr-1">
                {pdfRows.map((row) => (
                  <div
                    key={`pdf-${row.rowKey}`}
                    className="rounded-[1rem] bg-[#FAF9FC] p-3 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-[3.375rem] h-[3.375rem] rounded-[0.75rem] bg-[#F6F4F9] flex items-center justify-center shrink-0">
                        <img
                          src={
                            row.product.angles?.[0] ||
                            row.product.fitImage ||
                            row.product.image
                          }
                          alt={row.product.name}
                          className="w-[2.75rem] h-[2.75rem] object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[16px] font-medium text-[#3F2B46] truncate">
                          {row.product.name}
                        </div>
                        <div className="text-[12px] text-[#69576F] truncate">
                          {row.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 shrink-0 tabular-nums">
                      <span className="text-[12px] text-[#69576F]">
                        {row.qty}&nbsp;шт. × {formatRub(row.unitPrice)}
                      </span>
                      <span className="text-[16px] font-medium text-[#3F2B46] min-w-[6.5rem] text-right">
                        {formatRub(row.lineTotal)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0EDF1] flex flex-wrap items-baseline justify-between gap-4">
                <span className="text-[12px] text-[#69576F]">
                  <a
                    href="https://dizio.ru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#5D30F4] hover:underline"
                  >
                    dizio.ru
                  </a>
                  {', '}
                  {MANAGER_PROFILE.phone},{' '}
                  {MANAGER_PROFILE.email}
                </span>
                <span className="text-[16px] font-medium text-[#3F2B46] tabular-nums">
                  Итого ({vatMode === 'with_vat' ? 'с НДС 20%' : 'без НДС'}):{' '}
                  {formatRub(
                    vatMode === 'with_vat'
                      ? Math.round(
                          pdfRows.reduce((s, r) => s + r.lineTotal, 0) * 1.2
                        )
                      : pdfRows.reduce((s, r) => s + r.lineTotal, 0)
                  )}{' '}
                  ({pdfRows.reduce((s, r) => s + r.qty, 0)}&nbsp;шт.)
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
