import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  FABRIC_TIERS,
  MANAGER_PROFILE,
  findProduct,
  formatRub,
} from '../data/dizioData';
import UniversalLeadForm from '../components/UniversalLeadForm';

/**
 * Корзина Спринта 1 (по макету 1470:489 + модалка PDF-комплектации 1470:905)
 * - Ровные круглые кнопки удаления 36×36 с векторным X
 * - Степперы с белыми круглыми кнопками 36×36 под «−» и «+»
 * - Чистый расчёт без дублирования суммы: Товары · В том числе НДС 20% · Вес и объём · Доставка · Итого
 * - Рабочая модалка «Сохранить корзину в PDF с картинками» с печатью/сохранением в PDF
 */
export default function CartPage({
  onNavigate,
  onAddToCart,
  onToast,
  cart = [],
  onUpdateCartItem,
  onRemoveCartItem,
  onClearCart,
}) {
  const [vatMode, setVatMode] = useState('no_vat'); // 'no_vat' | 'with_vat'
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [showPdfModal, setShowPdfModal] = useState(false);

  const enrichedRows = useMemo(() => {
    return cart
      .map((row, idx) => {
        const product = findProduct(row.productId);
        if (!product) return null;
        const cat = [1, 2, 3].includes(Number(row.fabricCat))
          ? Number(row.fabricCat)
          : product.defaultCat || 2;
        const qty = Math.max(1, Number(row.qty) || 1);
        const unitPrice = product.prices[cat] || product.prices[1];
        const lineTotal = unitPrice * qty;
        const lineM3 = (product.cargoM3 || 0.28) * qty;
        const lineKg = (product.weightKg || 14) * qty;
        return {
          ...row,
          idx,
          product,
          fabricCat: cat,
          qty,
          unitPrice,
          lineTotal,
          lineM3,
          lineKg,
        };
      })
      .filter(Boolean);
  }, [cart]);

  const summary = useMemo(() => {
    const positionsCount = enrichedRows.length;
    const totalUnits = enrichedRows.reduce((s, r) => s + r.qty, 0);
    const baseRub = enrichedRows.reduce((s, r) => s + r.lineTotal, 0);
    const vatRub = vatMode === 'with_vat' ? Math.round(baseRub * 0.2) : 0;
    const totalRub = baseRub + vatRub;
    return {
      positionsCount,
      totalUnits,
      baseRub,
      vatRub,
      totalRub,
    };
  }, [enrichedRows, vatMode]);

  const handleLoadSample = () => {
    onAddToCart([
      {
        productId: 'k120',
        fabricCat: 2,
        swatchName: 'Сливочное букле',
        swatchHex: '#ECE8E1',
        qty: 12,
      },
      {
        productId: 'dolce',
        fabricCat: 2,
        swatchName: 'Эспрессо',
        swatchHex: '#4B364C',
        qty: 16,
      },
      {
        productId: 'sona',
        fabricCat: 1,
        swatchName: 'Дуб и чёрный',
        swatchHex: '#A78767',
        qty: 8,
      },
    ]);
  };

  const handleOrderFormSubmit = ({ name, phone, channel }) => {
    const code = `DZ-${210 + enrichedRows.length}`;
    setSubmittedOrder({
      code,
      clientName: name,
      clientPhone: phone,
      channelLabel: channel === 'telegram' ? 'в Telegram' : 'по телефону',
      vatLabel: vatMode === 'with_vat' ? 'с НДС 20%' : 'без НДС',
      unitsCount: summary.totalUnits,
      totalRub: summary.totalRub,
    });
    if (onToast) {
      onToast(
        `Заказ ${code} отправлен менеджеру ${MANAGER_PROFILE.name} (${
          channel === 'telegram' ? 'Telegram' : 'звонок'
        })`
      );
    }
  };

  return (
    <div className="dizio-container max-w-[82rem] px-[0.625rem] pt-6 pb-8 animate-fade-up">
      {/* Хлебные крошки */}
      <div className="px-3 text-[0.875rem] text-[#9C90A2]">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="hover:text-[#3F2B46]"
        >
          Главная
        </button>{' '}
        /{' '}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
          className="hover:text-[#3F2B46]"
        >
          Каталог
        </button>{' '}
        / <span className="text-[#3F2B46]">Корзина</span>
      </div>

      {/* Заголовок Корзина + счётчик + Очистить */}
      <div className="mt-3 px-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <h1 className="text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46]">
            Корзина
          </h1>
          {summary.totalUnits > 0 && (
            <span className="text-[1rem] text-[#9C90A2] tabular-nums">
              {summary.totalUnits}&nbsp;шт.
            </span>
          )}
        </div>

        {enrichedRows.length > 0 && onClearCart && (
          <button
            type="button"
            onClick={onClearCart}
            className="h-[2.625rem] rounded-full bg-[#F6F4F9] px-7 text-[0.75rem] text-[#69576F] hover:text-[#3F2B46] hover:bg-[#EDE7F5] transition"
          >
            Очистить
          </button>
        )}
      </div>

      {submittedOrder ? (
        <div className="mt-7">
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-8 sm:p-10 max-w-[47.5rem]">
            <span className="inline-flex h-[1.875rem] items-center rounded-full bg-white px-4 text-[0.75rem] font-medium text-[#6B3CF5]">
              Заявка № {submittedOrder.code} отправлена
            </span>

            <h2 className="mt-4 text-[1.5rem] font-medium leading-[1.3] text-[#3F2B46]">
              Спасибо, {submittedOrder.clientName}. Менеджер {MANAGER_PROFILE.name} уже получил ваш заказ
            </h2>

            <p className="mt-2.5 text-[1rem] leading-[1.45] text-[#69576F]">
              Расчёт партии ({submittedOrder.unitsCount}&nbsp;шт.,{' '}
              <span className="font-medium text-[#3F2B46]">
                {submittedOrder.vatLabel}
              </span>
              ). Свяжемся с вами {submittedOrder.channelLabel} по номеру{' '}
              <span className="font-medium text-[#3F2B46] tabular-nums">
                {submittedOrder.clientPhone}
              </span>{' '}
              для подтверждения оттенков тканей, скидки от объёма и счёта.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPdfModal(true)}
                className="h-[3.25rem] rounded-full bg-[#3F2B46] px-7 text-[0.75rem] font-medium text-white hover:bg-[#2c1d31] transition"
              >
                Сохранить корзину в PDF с картинками
              </button>
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="h-[3.25rem] rounded-full bg-white px-6 inline-flex items-center text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Написать в Telegram ↗
              </a>
              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                className="px-3 text-[0.75rem] font-medium text-[#6B3CF5] hover:underline"
              >
                Вернуться к списку
              </button>
            </div>
          </div>
        </div>
      ) : enrichedRows.length === 0 ? (
        <div className="mt-7">
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-12 text-center">
            <h2 className="text-[1.5rem] font-medium text-[#3F2B46]">
              В корзине пока пусто
            </h2>
            <p className="mt-2 text-[1rem] text-[#69576F] max-w-[30rem] mx-auto">
              Добавьте модели из каталога или выберите одну из готовых подборок зала на главной странице.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="w-[16rem] h-[3.25rem] rounded-full bg-[#6B3CF5] text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] transition"
              >
                Перейти в каталог
              </button>
              <button
                type="button"
                onClick={handleLoadSample}
                className="h-[3.25rem] rounded-full bg-white px-7 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Загрузить пример на 36 шт.
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_26rem] gap-[1.25rem] items-start">
          {/* Левая колонка: строки корзины */}
          <div className="space-y-[0.75rem]">
            {enrichedRows.map((row) => {
              const tierText =
                row.product.specType === 'table'
                  ? row.product.dims
                  : FABRIC_TIERS[row.fabricCat - 1]?.shortLabel || 'Базовая ткань';

              return (
                <div
                  key={`${row.product.id}-${row.idx}`}
                  className="rounded-[1.5rem] bg-white p-[1.125rem] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  {/* Фото + Название и обивка */}
                  <div className="flex items-center gap-[1.125rem] min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'product', productId: row.product.id })
                      }
                      className="w-[5.375rem] h-[5.375rem] rounded-[1.125rem] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0"
                    >
                      <img
                        src={row.product.fitImage || row.product.image}
                        alt={row.product.name}
                        className="w-[4.25rem] h-[4.25rem] object-contain"
                      />
                    </button>

                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'product', productId: row.product.id })
                        }
                        className="text-[1rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left truncate block"
                      >
                        {row.product.name}
                      </button>
                      <div className="mt-[0.375rem] text-[0.75rem] text-[#69576F] truncate">
                        {row.swatchName} · {tierText}
                      </div>
                    </div>
                  </div>

                  {/* Правая часть строки: степпер с кругами 36×36 + цена + ровный круг удаления 36×36 */}
                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    {/* Степпер 132 × 44 */}
                    <div className="h-[2.75rem] w-[8.25rem] rounded-full bg-[#F6F4F9] p-[0.25rem] flex items-center justify-between shrink-0">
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
                        className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center text-[1rem] leading-none"
                      >
                        −
                      </button>
                      <span className="text-[0.75rem] font-medium text-[#3F2B46] tabular-nums">
                        {row.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCartItem(row.idx, { qty: row.qty + 1 })
                        }
                        aria-label="Добавить 1 шт."
                        className="w-[2.25rem] h-[2.25rem] rounded-full bg-white text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center text-[1rem] leading-none"
                      >
                        +
                      </button>
                    </div>

                    {/* Сумма и цена за шт. */}
                    <div className="text-right min-w-[7.25rem]">
                      <div className="text-[1rem] font-medium text-[#3F2B46] tabular-nums">
                        {formatRub(row.lineTotal)}
                      </div>
                      <div className="mt-0.5 text-[0.75rem] text-[#9C90A2] tabular-nums">
                        {formatRub(row.unitPrice)} / шт.
                      </div>
                    </div>

                    {/* Ровная круглая кнопка удаления 36×36 с векторным X */}
                    <button
                      type="button"
                      onClick={() => onRemoveCartItem(row.idx)}
                      aria-label="Удалить позицию"
                      className="w-[2.25rem] h-[2.25rem] rounded-full bg-[#F6F4F9] text-[#69576F] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center shrink-0"
                    >
                      <svg style={{ width: "0.75rem", height: "0.75rem" }}
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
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

          {/* Правая колонка: Ваш заказ + актуальная форма (по макету Figma 1553:2275 + 1654:674) */}
          <div className="rounded-[1.5rem] bg-white border border-[#EFEBF3] p-[1.25rem]">
            <div className="px-1">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[1rem] font-medium text-[#3F2B46]">
                  Ваш заказ
                </div>

                {/* Переключатель НДС (Без НДС / С НДС 20%) */}
                <div className="h-[2.5rem] rounded-full bg-[#F6F4F9] p-[0.1875rem] inline-flex items-center gap-[0.125rem]">
                  <button
                    type="button"
                    onClick={() => setVatMode('no_vat')}
                    className={`h-[2.125rem] rounded-full px-3 text-[0.75rem] transition-colors duration-200 whitespace-nowrap ${
                      vatMode === 'no_vat'
                        ? 'bg-[#3F2B46] font-medium text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    Без НДС
                  </button>
                  <button
                    type="button"
                    onClick={() => setVatMode('with_vat')}
                    className={`h-[2.125rem] rounded-full px-3 text-[0.75rem] transition-colors duration-200 whitespace-nowrap ${
                      vatMode === 'with_vat'
                        ? 'bg-[#3F2B46] font-medium text-white'
                        : 'text-[#69576F] hover:text-[#3F2B46]'
                    }`}
                  >
                    С НДС 20%
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-[0.9375rem] text-[0.75rem] leading-[1.32]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#69576F]">
                    Товары ({summary.positionsCount}&nbsp;поз. · {summary.totalUnits}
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
                <span className="text-[1rem] font-medium text-[#3F2B46]">Итого</span>
                <span className="text-[1.5rem] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(summary.totalRub)}
                </span>
              </div>
            </div>

            {/* Актуальная форма отправки менеджеру (3 пилла + чекбокс 152-ФЗ + политика) */}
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
              onClick={() => setShowPdfModal(true)}
              className="mt-2.5 h-[2.875rem] w-full rounded-full bg-[#F6F4F9] px-4 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition-colors duration-200 flex items-center justify-center gap-2"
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
      )}

      {/* Модалка «Лист PDF-комплектации с фотографиями» (по макету 1470:905) */}
      {showPdfModal &&
        createPortal(
          <div
            onClick={() => setShowPdfModal(false)}
            className="fixed inset-0 z-[90] bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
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
                <span className="text-[0.75rem] text-[#69576F]">
                  Предварительная комплектация с фотографиями
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="h-[2.25rem] rounded-full bg-[#6B3CF5] px-5 text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] transition"
                >
                  ↓ Скачать PDF
                </button>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  aria-label="Закрыть"
                  className="w-[2rem] h-[2rem] rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                >
                  <svg style={{ width: "0.6875rem", height: "0.6875rem" }}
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
              {enrichedRows.map((row) => (
                <div
                  key={`pdf-${row.product.id}-${row.idx}`}
                  className="rounded-[1rem] bg-[#FAF9FC] p-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-[3.375rem] h-[3.375rem] rounded-[0.75rem] bg-[#F7F5F3] flex items-center justify-center shrink-0">
                      <img
                        src={row.product.fitImage || row.product.image}
                        alt={row.product.name}
                        className="w-[2.75rem] h-[2.75rem] object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[1rem] font-medium text-[#3F2B46] truncate">
                        {row.product.name}
                      </div>
                      <div className="text-[0.75rem] text-[#69576F] truncate">
                        {row.swatchName} · {row.product.dims}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 shrink-0 tabular-nums">
                    <span className="text-[0.75rem] text-[#69576F]">
                      {row.qty}&nbsp;шт. × {formatRub(row.unitPrice)}
                    </span>
                    <span className="text-[1rem] font-medium text-[#3F2B46] min-w-[6.5rem] text-right">
                      {formatRub(row.lineTotal)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-[#F0EDF1] flex flex-wrap items-baseline justify-between gap-4">
              <span className="text-[0.75rem] text-[#69576F]">
                {MANAGER_PROFILE.name} · {MANAGER_PROFILE.phone} ·{' '}
                {MANAGER_PROFILE.email}
              </span>
              <span className="text-[1rem] font-medium text-[#3F2B46] tabular-nums">
                Итого ({vatMode === 'with_vat' ? 'с НДС 20%' : 'без НДС'}):{' '}
                {formatRub(summary.totalRub)} ({summary.totalUnits}&nbsp;шт.)
              </span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
