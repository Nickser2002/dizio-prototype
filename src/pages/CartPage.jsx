import React, { useState, useMemo } from 'react';
import {
  FABRIC_TIERS,
  MANAGER_PROFILE,
  findProduct,
  formatRub,
} from '../data/dizioData';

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
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState('delivery'); // 'delivery' | 'pickup'
  const [deliveryCity, setDeliveryCity] = useState('');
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
    const totalUnits = enrichedRows.reduce((s, r) => s + r.qty, 0);
    const totalRub = enrichedRows.reduce((s, r) => s + r.lineTotal, 0);
    const vatRub = Math.round(totalRub / 6); // В том числе НДС 20% (20/120)
    const totalM3 = enrichedRows.reduce((s, r) => s + r.lineM3, 0);
    const totalKg = enrichedRows.reduce((s, r) => s + r.lineKg, 0);
    return {
      totalUnits,
      totalRub,
      vatRub,
      totalM3,
      totalKg,
    };
  }, [enrichedRows]);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = `DZ-${210 + enrichedRows.length}`;
    const methodLabel =
      deliveryMethod === 'pickup'
        ? 'Самовывоз со склада'
        : deliveryCity.trim()
        ? `Доставка до зала / ТК (${deliveryCity.trim()})`
        : 'Доставка до зала / ТК';
    setSubmittedOrder({
      code,
      clientName,
      clientPhone,
      deliveryLabel: methodLabel,
      unitsCount: summary.totalUnits,
      totalRub: summary.totalRub,
    });
    if (onToast) {
      onToast(
        `Заказ ${code} (${
          deliveryMethod === 'pickup' ? 'самовывоз' : 'доставка'
        }) отправлен менеджеру ${MANAGER_PROFILE.name}`
      );
    }
  };

  const fmtKg = Math.round(summary.totalKg);
  const fmtM3 = summary.totalM3.toFixed(1).replace('.', ',');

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
              Способ получения:{' '}
              <span className="font-medium text-[#3F2B46]">
                {submittedOrder.deliveryLabel}
              </span>
              . Проверим наличие на складе и свяжемся по номеру{' '}
              <span className="font-medium text-[#3F2B46]">
                {submittedOrder.clientPhone}
              </span>{' '}
              для подтверждения оттенков тканей и счёта.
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
              const wStr = String(row.product.weightKg).replace('.', ',');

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
                      className="w-[5.375rem] h-[5.375rem] rounded-[1.125rem] bg-[#F7F5F3] overflow-hidden flex items-center justify-center shrink-0"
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
                        {row.swatchName} · {tierText} · {wStr}&nbsp;кг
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

          {/* Правая колонка: Ваш заказ (по макету 1470:567) */}
          <div className="rounded-[1.5rem] bg-[#F6F4F9] p-[1.25rem]">
            <div className="px-1">
              <div className="text-[1rem] font-medium text-[#3F2B46]">Ваш заказ</div>

              <div className="mt-4 space-y-2.5 text-[0.875rem]">
                <div className="flex justify-between gap-3">
                  <span className="text-[#69576F]">
                    Товары ({summary.totalUnits}&nbsp;шт.)
                  </span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(summary.totalRub)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#9C90A2]">В том числе НДС 20%</span>
                  <span className="text-[#9C90A2] tabular-nums">
                    {formatRub(summary.vatRub)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#69576F]">Вес и объём партии</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {fmtKg}&nbsp;кг · {fmtM3}&nbsp;м³
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-[#69576F]">Получение</span>
                  <span className="text-[#3F2B46]">
                    {deliveryMethod === 'pickup'
                      ? 'самовывоз со склада (0 ₽)'
                      : 'доставка · рассчитает менеджер'}
                  </span>
                </div>
              </div>

              <div className="my-4 h-[1px] w-full bg-[#3F2B46]/[0.09]" />

              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[1rem] font-medium text-[#3F2B46]">Итого</span>
                <span className="text-[1.5rem] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(summary.totalRub)}
                </span>
              </div>
            </div>

            {/* Белая форма отправки менеджеру с выбором Доставка / Самовывоз */}
            <form
              onSubmit={handleSubmit}
              className="mt-5 rounded-[1.25rem] bg-white p-[1.25rem]"
            >
              <div className="text-[0.875rem] font-medium text-[#3F2B46]">
                Способ получения и контакты
              </div>

              {/* Шаг выбора: Доставка или Самовывоз */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`rounded-[0.875rem] px-3 py-2.5 text-left transition border ${
                    deliveryMethod === 'delivery'
                      ? 'bg-[#F6F4F9] border-[#6B3CF5] text-[#3F2B46]'
                      : 'bg-[#FAF9FC] border-transparent text-[#69576F] hover:bg-[#F6F4F9]'
                  }`}
                >
                  <div className="text-[0.8125rem] font-medium text-[#3F2B46]">
                    Доставка
                  </div>
                  <div className="mt-0.5 text-[0.75rem] text-[#69576F]">
                    ТК или до зала
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`rounded-[0.875rem] px-3 py-2.5 text-left transition border ${
                    deliveryMethod === 'pickup'
                      ? 'bg-[#F6F4F9] border-[#6B3CF5] text-[#3F2B46]'
                      : 'bg-[#FAF9FC] border-transparent text-[#69576F] hover:bg-[#F6F4F9]'
                  }`}
                >
                  <div className="text-[0.8125rem] font-medium text-[#3F2B46]">
                    Самовывоз
                  </div>
                  <div className="mt-0.5 text-[0.75rem] text-[#69576F]">
                    Со склада · 0 ₽
                  </div>
                </button>
              </div>

              {deliveryMethod === 'delivery' && (
                <input
                  type="text"
                  value={deliveryCity}
                  onChange={(e) => setDeliveryCity(e.target.value)}
                  placeholder="Город доставки (например, Москва)"
                  className="mt-2.5 h-[2.75rem] w-full rounded-[0.75rem] bg-[#F6F4F9] px-3.5 text-[0.875rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-1 focus:ring-[#6B3CF5]"
                />
              )}

              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ваше имя"
                className="mt-2.5 h-[2.75rem] w-full rounded-[0.75rem] bg-[#F6F4F9] px-3.5 text-[0.875rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-1 focus:ring-[#6B3CF5]"
              />

              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                className="mt-2.5 h-[2.75rem] w-full rounded-[0.75rem] bg-[#F6F4F9] px-3.5 text-[0.875rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none focus:ring-1 focus:ring-[#6B3CF5]"
              />

              <button
                type="submit"
                className="mt-4 h-[3.25rem] w-full rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5b2ee6] transition"
              >
                Отправить заказ менеджеру
              </button>
            </form>

            {/* Кнопка сохранения визуальной спецификации с картинками */}
            <button
              type="button"
              onClick={() => setShowPdfModal(true)}
              className="mt-3 h-[2.875rem] w-full rounded-full bg-white text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
            >
              Сохранить корзину в PDF с картинками
            </button>
          </div>
        </div>
      )}

      {/* Модалка «Лист PDF-комплектации с фотографиями» (по макету 1470:905) */}
      {showPdfModal && (
        <div
          onClick={() => setShowPdfModal(false)}
          className="fixed inset-0 z-50 bg-[#150A19]/55 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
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
                Итого с НДС 20%: {formatRub(summary.totalRub)} ({summary.totalUnits}
                &nbsp;шт., {fmtKg}&nbsp;кг)
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
