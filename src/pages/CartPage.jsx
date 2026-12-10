import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  FABRIC_TIERS,
  MANAGER_PROFILE,
  formatRub,
} from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

/**
 * Простая, привычная корзина (референс Артура: divan.ru)
 * - Никаких сложных «ведомостей» и лишних полей ИНН
 * - Плюс / минус / удаление каждой позиции
 * - «Сохранить в PDF с картинками» (готовый визуальный лист комплектации с фото товаров)
 * - Быстрая отправка заказа менеджеру: Имя + Телефон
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
  const [clientCity, setClientCity] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [showPdfSheet, setShowPdfSheet] = useState(false);

  const enrichedRows = useMemo(() => {
    return cart
      .map((row, idx) => {
        const product = PRODUCTS.find((p) => p.id === row.productId);
        if (!product) return null;
        const cat = [1, 2, 3].includes(Number(row.fabricCat)) ? Number(row.fabricCat) : 2;
        const qty = Math.max(1, Number(row.qty) || 1);
        const unitPrice = product.prices[cat];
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
    const totalPositions = enrichedRows.length;
    const totalUnits = enrichedRows.reduce((s, r) => s + r.qty, 0);
    const totalRub = enrichedRows.reduce((s, r) => s + r.lineTotal, 0);
    const totalM3 = enrichedRows.reduce((s, r) => s + r.lineM3, 0);
    const totalKg = enrichedRows.reduce((s, r) => s + r.lineKg, 0);
    return {
      totalPositions,
      totalUnits,
      totalRub,
      totalM3,
      totalKg,
    };
  }, [enrichedRows]);

  const handleLoadSample = () => {
    onAddToCart([
      {
        productId: 'lilia',
        fabricCat: 2,
        swatchName: 'Сливочное букле',
        swatchHex: '#ECE7DF',
        qty: 12,
      },
      {
        productId: 'nora',
        fabricCat: 2,
        swatchName: 'Эспрессо',
        swatchHex: '#6D5642',
        qty: 16,
      },
      {
        productId: 'sona-800',
        fabricCat: 1,
        swatchName: 'Натуральный бук',
        swatchHex: '#C89B6E',
        qty: 8,
      },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    const code = `DZ-${204 + enrichedRows.length}`;
    setSubmittedOrder({
      code,
      clientName,
      clientPhone,
      clientCity,
      unitsCount: summary.totalUnits,
      totalRub: summary.totalRub,
    });
    if (onToast) onToast(`Заказ ${code} отправлен менеджеру ${MANAGER_PROFILE.name}`);
  };

  const handleDownloadHtmlPdf = () => {
    setShowPdfSheet(true);
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Хлебные крошки */}
      <div className="px-4 sm:px-6 text-[12px] text-[#9C90A2]">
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

      {/* Заголовок корзины */}
      <div className="mt-3 px-4 sm:px-6 flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1 className="text-[34px] sm:text-[38px] font-medium text-[#3F2B46]">Корзина</h1>
          {summary.totalUnits > 0 && (
            <span className="text-[16px] text-[#9C90A2] tabular-nums">
              {summary.totalUnits}&nbsp;шт.
            </span>
          )}
        </div>

        {enrichedRows.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadHtmlPdf}
              className="rounded-full bg-[#F6F4F9] px-5 py-2.5 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2"
            >
              <Solar.Download className="w-4 h-4 text-[#6B3CF5]" />
              <span>Сохранить в PDF с фото</span>
            </button>

            {onClearCart && (
              <button
                type="button"
                onClick={onClearCart}
                className="rounded-full bg-[#F6F4F9] px-4 py-2.5 text-[12.5px] text-[#69576F] hover:text-[#3F2B46] transition"
              >
                Очистить корзину
              </button>
            )}
          </div>
        )}
      </div>

      {submittedOrder ? (
        <div className="mt-8 px-[10px]">
          <div className="rounded-[24px] bg-[#F6F4F9] p-8 lg:p-10 max-w-[760px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-[#6B3CF5]">
              <Solar.CheckCircle className="w-4 h-4" />
              <span>Заявка № {submittedOrder.code} отправлена</span>
            </div>

            <h2 className="mt-4 text-[28px] font-medium leading-[1.2] text-[#3F2B46]">
              Спасибо, {submittedOrder.clientName}. Менеджер {MANAGER_PROFILE.name} уже получил ваш список
            </h2>

            <p className="mt-2.5 text-[14px] leading-[1.5] text-[#69576F]">
              Проверим наличие на складе, уточним оттенки тканей и свяжемся по номеру{' '}
              <span className="font-medium text-[#3F2B46]">{submittedOrder.clientPhone}</span> для подтверждения сроков и счёта.
            </p>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-[18px] bg-white p-4">
                <div className="text-[11.5px] text-[#9C90A2]">Количество</div>
                <div className="mt-1 text-[17px] font-medium text-[#3F2B46] tabular-nums">
                  {submittedOrder.unitsCount}&nbsp;шт.
                </div>
              </div>
              <div className="rounded-[18px] bg-white p-4">
                <div className="text-[11.5px] text-[#9C90A2]">Предварительно с НДС</div>
                <div className="mt-1 text-[17px] font-medium text-[#3F2B46] tabular-nums">
                  {formatRub(submittedOrder.totalRub)}
                </div>
              </div>
              <div className="rounded-[18px] bg-white p-4">
                <div className="text-[11.5px] text-[#9C90A2]">Менеджер</div>
                <div className="mt-1 text-[15px] font-medium text-[#3F2B46]">
                  {MANAGER_PROFILE.name} · {MANAGER_PROFILE.telegram}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowPdfSheet(true)}
                className="rounded-full bg-[#3F2B46] px-6 py-3 text-[12.5px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
              >
                <Solar.Download className="w-4 h-4" />
                <span>Сохранить список в PDF с фото</span>
              </button>
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-3 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Открыть диалог в Telegram ↗
              </a>
              <button
                type="button"
                onClick={() => setSubmittedOrder(null)}
                className="text-[12.5px] font-medium text-[#6B3CF5] hover:underline px-2"
              >
                Вернуться к корзине
              </button>
            </div>
          </div>
        </div>
      ) : enrichedRows.length === 0 ? (
        <div className="mt-8 px-[10px]">
          <div className="rounded-[24px] bg-[#F6F4F9] p-12 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-white flex items-center justify-center">
              <Solar.Cart className="w-6 h-6 text-[#6B3CF5]" />
            </div>
            <h2 className="mt-4 text-[22px] font-medium text-[#3F2B46]">В корзине пока пусто</h2>
            <p className="mt-2 text-[13.5px] text-[#69576F] max-w-[460px] mx-auto">
              Добавьте кресла, стулья или столы из каталога, чтобы собрать список и отправить на расчёт.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="rounded-full bg-[#6B3CF5] px-6 py-3 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Перейти в каталог
              </button>
              <button
                type="button"
                onClick={handleLoadSample}
                className="rounded-full bg-white px-5 py-3 text-[13px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Показать пример заказа на зал
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-6 px-[10px] grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start">
          {/* Левая колонка: список товаров как в привычном интернет-магазине */}
          <div className="space-y-3">
            {enrichedRows.map((row) => {
              const isTable = row.product.specType === 'table';
              return (
                <div
                  key={`${row.product.id}-${row.idx}`}
                  className="rounded-[24px] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'product', productId: row.product.id })
                      }
                      className="w-22 h-22 rounded-[18px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0"
                    >
                      <img
                        src={row.product.image}
                        alt={row.product.name}
                        className={
                          row.product.mode === 'FILL'
                            ? 'w-full h-full object-cover'
                            : 'w-18 h-18 object-contain'
                        }
                      />
                    </button>

                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'product', productId: row.product.id })
                        }
                        className="text-[16px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
                      >
                        {row.product.name}
                      </button>

                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[12.5px] text-[#69576F]">
                        {row.swatchHex && (
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0 ring-1 ring-black/10"
                            style={{ backgroundColor: row.swatchHex }}
                          />
                        )}
                        <span>{row.swatchName}</span>
                        <span className="text-[#D3CED6]">·</span>
                        <span className="tabular-nums">{row.product.weightKg}&nbsp;кг</span>
                      </div>

                      {!isTable && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {FABRIC_TIERS.map((tier) => (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() =>
                                onUpdateCartItem &&
                                onUpdateCartItem(row.idx, { fabricCat: tier.id })
                              }
                              className={`rounded-full px-2.5 py-1 text-[11px] transition ${
                                row.fabricCat === tier.id
                                  ? 'bg-[#3F2B46] text-white font-medium'
                                  : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
                              }`}
                            >
                              {tier.shortLabel}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Справа: плюс/минус, сумма и удаление */}
                  <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#3F2B46]/[0.08]">
                    <div className="inline-flex items-center rounded-full bg-[#F6F4F9] p-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (row.qty <= 1) {
                            if (onRemoveCartItem) onRemoveCartItem(row.idx);
                          } else if (onUpdateCartItem) {
                            onUpdateCartItem(row.idx, { qty: row.qty - 1 });
                          }
                        }}
                        className="w-8 h-8 rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                        aria-label="Уменьшить количество"
                      >
                        <Solar.Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3.5 text-[13.5px] font-medium text-[#3F2B46] tabular-nums">
                        {row.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCartItem &&
                          onUpdateCartItem(row.idx, { qty: row.qty + 1 })
                        }
                        className="w-8 h-8 rounded-full bg-white text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                        aria-label="Увеличить количество"
                      >
                        <Solar.Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[104px]">
                      <div className="text-[16px] font-medium text-[#3F2B46] tabular-nums">
                        {formatRub(row.lineTotal)}
                      </div>
                      <div className="text-[11px] text-[#9C90A2] tabular-nums">
                        {formatRub(row.unitPrice)} / шт.
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveCartItem && onRemoveCartItem(row.idx)}
                      className="w-9 h-9 rounded-full bg-[#F6F4F9] text-[#9C90A2] hover:bg-[#EDE7F5] hover:text-[#3F2B46] transition flex items-center justify-center shrink-0"
                      title="Удалить позицию"
                      aria-label="Удалить позицию"
                    >
                      <Solar.Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Правая колонка: Итого + минимальная форма отправки менеджеру */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-6 space-y-5 lg:sticky lg:top-20">
            <div>
              <div className="text-[18px] font-medium text-[#3F2B46]">Ваш заказ</div>
              <div className="mt-3 space-y-2 text-[13px]">
                <div className="flex justify-between text-[#69576F]">
                  <span>Товары ({summary.totalUnits}&nbsp;шт.)</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(summary.totalRub)}
                  </span>
                </div>
                <div className="flex justify-between text-[#69576F]">
                  <span>Вес и объём для доставки</span>
                  <span className="tabular-nums">
                    {Math.round(summary.totalKg)}&nbsp;кг · {summary.totalM3.toFixed(1)}&nbsp;м³
                  </span>
                </div>
                <div className="pt-2.5 hairline-t flex items-baseline justify-between">
                  <span className="text-[14px] font-medium text-[#3F2B46]">Итого с НДС 20%</span>
                  <span className="text-[22px] font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(summary.totalRub)}
                  </span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[20px] bg-white p-5 space-y-3">
              <div className="text-[14px] font-medium text-[#3F2B46]">
                Отправить на расчёт и счёт
              </div>
              <p className="text-[12px] text-[#69576F] leading-[1.4]">
                Без онлайн-оплаты: менеджер {MANAGER_PROFILE.name} проверит наличие, сроки и подготовит счёт.
              </p>

              <input
                required
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />

              <input
                required
                type="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="+7 (___) ___-__-__"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none tabular-nums"
              />

              <input
                type="text"
                value={clientCity}
                onChange={(e) => setClientCity(e.target.value)}
                placeholder="Город доставки (необязательно)"
                className="w-full rounded-[14px] bg-[#F6F4F9] px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />

              <label className="flex items-start gap-2 cursor-pointer select-none pt-0.5">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-[#6B3CF5] w-4 h-4"
                />
                <span className="text-[11px] text-[#69576F]">
                  Согласен на обработку персональных данных
                </span>
              </label>

              <button
                type="submit"
                disabled={!agreed}
                className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13.5px] font-medium text-white hover:bg-[#5c2ee8] disabled:opacity-50 transition"
              >
                Отправить заказ менеджеру
              </button>
            </form>

            <button
              type="button"
              onClick={handleDownloadHtmlPdf}
              className="w-full rounded-full bg-white py-3 text-[12.5px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center gap-2"
            >
              <Solar.Download className="w-4 h-4 text-[#6B3CF5]" />
              <span>Сохранить корзину в PDF с картинками</span>
            </button>
          </div>
        </div>
      )}

      {/* Модальное окно готового PDF-листа с фотографиями моделей */}
      {showPdfSheet && (
        <div
          className="fixed inset-0 z-50 bg-[#150A19]/60 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setShowPdfSheet(false)}
        >
          <div
            className="w-full max-w-[820px] rounded-[24px] bg-white p-7 sm:p-9 shadow-2xl animate-fade-up my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 hairline-b">
              <div className="flex items-center gap-4">
                <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[18px] w-auto" />
                <span className="text-[12.5px] text-[#69576F]">
                  Предварительная комплектация с фотографиями
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onToast) onToast('Файл Dizio_Комплектация.pdf сохранён');
                    setShowPdfSheet(false);
                  }}
                  className="rounded-full bg-[#6B3CF5] px-5 py-2 text-[12.5px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center gap-1.5"
                >
                  <Solar.Download className="w-3.5 h-3.5" />
                  <span>Скачать PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPdfSheet(false)}
                  className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center"
                  aria-label="Закрыть"
                >
                  <Solar.Close className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3 max-h-[55vh] overflow-y-auto pr-1">
              {enrichedRows.map((row, i) => (
                <div
                  key={`${row.product.id}-pdf-${i}`}
                  className="rounded-[16px] bg-[#FAF9FC] p-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-[12px] font-medium text-[#9C90A2] w-5 tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="w-14 h-14 rounded-[12px] bg-white overflow-hidden flex items-center justify-center shrink-0">
                      <img
                        src={row.product.image}
                        alt={row.product.name}
                        className={
                          row.product.mode === 'FILL'
                            ? 'w-full h-full object-cover'
                            : 'w-12 h-12 object-contain'
                        }
                      />
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-[#3F2B46]">
                        {row.product.name}
                      </div>
                      <div className="text-[12px] text-[#69576F]">
                        {row.swatchName} · {row.product.dims} · {row.product.weightKg}&nbsp;кг
                      </div>
                    </div>
                  </div>

                  <div className="text-right tabular-nums shrink-0">
                    <div className="text-[14px] font-medium text-[#3F2B46]">
                      {row.qty}&nbsp;шт. × {formatRub(row.unitPrice)}
                    </div>
                    <div className="text-[13px] font-medium text-[#6B3CF5]">
                      {formatRub(row.lineTotal)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 hairline-t flex flex-wrap items-center justify-between gap-4">
              <div className="text-[12px] text-[#69576F]">
                Менеджер {MANAGER_PROFILE.name} · {MANAGER_PROFILE.phone} · {MANAGER_PROFILE.email}
              </div>
              <div className="text-[18px] font-medium text-[#3F2B46] tabular-nums">
                Итого с НДС 20%: {formatRub(summary.totalRub)} ({summary.totalUnits}&nbsp;шт.,{' '}
                {Math.round(summary.totalKg)}&nbsp;кг)
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
