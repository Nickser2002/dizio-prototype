import React, { useState, useMemo } from 'react';
import {
  PRODUCTS,
  FABRIC_TIERS,
  MANAGER_PROFILE,
  formatRub,
} from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

export default function CartPage({
  onNavigate,
  onAddToCart,
  onOpenManager,
  onToast,
  cart = [],
  onUpdateCartItem,
  onRemoveCartItem,
  onClearCart,
}) {
  const [clientName, setClientName] = useState('');
  const [companyInn, setCompanyInn] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [clientComment, setClientComment] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  // Enrich cart rows with product metadata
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
        const key = row.key || `${row.productId}__${cat}__${row.swatchName || ''}`;
        return {
          ...row,
          idx,
          key,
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
    const vatRub = Math.round((totalRub * 20) / 120);
    const totalM3 = enrichedRows.reduce((s, r) => s + r.lineM3, 0);
    const totalKg = enrichedRows.reduce((s, r) => s + r.lineKg, 0);
    const pallets = Math.max(1, Math.ceil(totalM3 / 1.45));
    const maxLeadDays = enrichedRows.reduce((max, r) => {
      const itemLead = r.product.stockQty >= r.qty ? 12 : r.product.leadDays || 20;
      return Math.max(max, itemLead);
    }, 14);
    return {
      totalPositions,
      totalUnits,
      totalRub,
      vatRub,
      totalM3,
      totalKg,
      pallets,
      maxLeadDays,
    };
  }, [enrichedRows]);

  // Cross-sell complement suggestions
  const suggestedComplements = useMemo(() => {
    const inCartIds = new Set(enrichedRows.map((r) => r.product.id));
    const suggestions = [];
    enrichedRows.forEach((r) => {
      (r.product.matchingProductIds || []).forEach((mId) => {
        if (!inCartIds.has(mId) && !suggestions.some((s) => s.id === mId)) {
          const mp = PRODUCTS.find((p) => p.id === mId);
          if (mp) suggestions.push(mp);
        }
      });
    });
    return suggestions.slice(0, 3);
  }, [enrichedRows]);

  const handleLoadDemoPreset = () => {
    onAddToCart([
      {
        productId: 'lilia',
        fabricCat: 2,
        swatchName: 'Букле Сливочный',
        swatchHex: '#ECE7DF',
        qty: 12,
      },
      {
        productId: 'nora',
        fabricCat: 2,
        swatchName: 'Экокожа Эспрессо',
        swatchHex: '#6D5642',
        qty: 16,
      },
      {
        productId: 'sona-800',
        fabricCat: 2,
        swatchName: 'Натуральный бук',
        swatchHex: '#C89B6E',
        qty: 7,
      },
    ]);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const orderCode = `DZ-${118 + enrichedRows.length}`;
    setSubmittedOrder({
      code: orderCode,
      clientName,
      companyInn,
      clientContact,
      clientComment,
      rowsCount: summary.totalPositions,
      unitsCount: summary.totalUnits,
      totalRub: summary.totalRub,
      totalM3: summary.totalM3,
    });
    if (onToast) {
      onToast(`Комплектация ${orderCode} отправлена проектному менеджеру Максиму`);
    }
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs */}
      <div className="px-6 text-[11px] text-[#9C90A2]">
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
        / <span className="text-[#3F2B46]">Корзина-комплектация</span>
      </div>

      {/* Header */}
      <div className="mt-3 px-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="text-[36px] font-medium text-[#3F2B46]">
              Корзина-комплектация зала
            </h1>
            {summary.totalUnits > 0 && (
              <span className="text-[16px] text-[#9C90A2] tabular-nums">
                {summary.totalPositions} поз. · {summary.totalUnits} шт.
              </span>
            )}
          </div>
          <p className="mt-1.5 text-[13px] text-[#69576F] max-w-[680px]">
            Соберите стулья, кресла, диваны и столы в единую проектную ведомость. Проверьте итоговую сумму с НДС 20%, кубатуру груза в м³ и отправьте комплектацию менеджеру на выставление счёта.
          </p>
        </div>

        {enrichedRows.length > 0 && (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setShowPdfPreview(true);
                if (onToast) {
                  onToast('Ведомость комплектации PDF сформирована для скачивания и печати');
                }
              }}
              className="rounded-full bg-[#F6F4F9] px-5 py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center gap-2"
            >
              <Solar.Download className="w-3.5 h-3.5 text-[#6B3CF5]" />
              <span>Скачать ведомость PDF</span>
            </button>

            {onClearCart && (
              <button
                type="button"
                onClick={onClearCart}
                className="rounded-full bg-[#F6F4F9] px-4 py-2.5 text-[12px] text-[#69576F] hover:text-[#3F2B46] transition"
              >
                Очистить список
              </button>
            )}
          </div>
        )}
      </div>

      {/* Live Response State After Submission (Alexander [1:11:56]) */}
      {submittedOrder ? (
        <div className="mt-8 px-[10px]">
          <div className="rounded-[24px] bg-[#F6F4F9] p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-center animate-fade-up">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-[#6B3CF5]">
                <Solar.CheckCircle className="w-4 h-4" />
                <span>Заявка на комплектацию № {submittedOrder.code} принята</span>
              </div>

              <h2 className="mt-4 text-[30px] font-medium leading-[1.2] text-[#3F2B46]">
                Проектный менеджер Максим получил вашу комплектацию и готовит счёт
              </h2>

              <p className="mt-3 text-[14px] leading-[1.5] text-[#69576F] max-w-[640px]">
                Мы сверим выбранные категории ткани с трафиком вашего зала, зарезервируем сухие каркасы из массива бука на складе и пришлём официальное КП и счёт с НДС 20% ({MANAGER_PROFILE.hours}).
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-[18px] bg-white p-4">
                  <div className="text-[11px] text-[#9C90A2]">Позиций / единиц</div>
                  <div className="mt-1 text-[16px] font-medium text-[#3F2B46] tabular-nums">
                    {submittedOrder.rowsCount} поз. · {submittedOrder.unitsCount} шт.
                  </div>
                </div>
                <div className="rounded-[18px] bg-white p-4">
                  <div className="text-[11px] text-[#9C90A2]">Сумма с НДС 20%</div>
                  <div className="mt-1 text-[16px] font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(submittedOrder.totalRub)}
                  </div>
                </div>
                <div className="rounded-[18px] bg-white p-4">
                  <div className="text-[11px] text-[#9C90A2]">Объём груза</div>
                  <div className="mt-1 text-[16px] font-medium text-[#3F2B46] tabular-nums">
                    {submittedOrder.totalM3.toFixed(2)} м³
                  </div>
                </div>
                <div className="rounded-[18px] bg-white p-4">
                  <div className="text-[11px] text-[#9C90A2]">Контакт получателя</div>
                  <div className="mt-1 text-[14px] font-medium text-[#3F2B46] truncate">
                    {submittedOrder.clientContact}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowPdfPreview(true)}
                  className="rounded-full bg-[#3F2B46] px-6 py-3 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
                >
                  <Solar.Document className="w-4 h-4" />
                  <span>Открыть ведомость PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'tracker' })}
                  className="rounded-full bg-white px-5 py-3 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
                >
                  Посмотреть, как работает трекер заказа →
                </button>
                <button
                  type="button"
                  onClick={() => setSubmittedOrder(null)}
                  className="text-[12px] font-medium text-[#6B3CF5] underline underline-offset-4 px-2"
                >
                  Вернуться к редактированию списка
                </button>
              </div>
            </div>

            {/* Live Manager Card */}
            <div className="rounded-[24px] bg-[#3F2B46] p-7 text-white">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center text-[14px] font-medium">
                  {MANAGER_PROFILE.avatarInitials}
                </div>
                <div>
                  <div className="text-[15px] font-medium">{MANAGER_PROFILE.name}</div>
                  <div className="text-[11px] text-[#D3CED6]/80">{MANAGER_PROFILE.role}</div>
                </div>
              </div>
              <div className="mt-4 text-[13px] text-[#D3CED6]/90 leading-[1.45]">
                Хотите сразу приложить план расстановки столов или уточнить артикул ткани заказчика? Напишите Максиму в Telegram с номером заявки {submittedOrder.code}.
              </div>
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 w-full rounded-full bg-[#6B3CF5] py-3 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition flex items-center justify-center gap-2"
              >
                <Solar.Chat className="w-4 h-4" />
                <span>Написать в Telegram ({MANAGER_PROFILE.telegram})</span>
              </a>
              <div className="mt-3 text-center text-[11px] text-[#D3CED6]/70 tabular-nums">
                {MANAGER_PROFILE.phone} · {MANAGER_PROFILE.email}
              </div>
            </div>
          </div>
        </div>
      ) : enrichedRows.length === 0 ? (
        /* Empty Cart State */
        <div className="mt-8 px-[10px]">
          <div className="rounded-[24px] bg-[#F6F4F9] p-12 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-white flex items-center justify-center text-[#3F2B46]">
              <Solar.Cart className="w-6 h-6 text-[#6B3CF5]" />
            </div>
            <h2 className="mt-4 text-[24px] font-medium text-[#3F2B46]">
              В корзине-комплектации пока нет моделей
            </h2>
            <p className="mt-2 text-[13px] text-[#69576F] max-w-[520px] mx-auto leading-[1.5]">
              Добавляйте кресла, стулья и столы прямо из каталога, выберите готовую подборку зала под ключ или загрузите демонстрационный комплект на 28 посадочных мест.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="rounded-full bg-[#6B3CF5] px-6 py-3 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Перейти в каталог мебели →
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections' })}
                className="rounded-full bg-[#3F2B46] px-6 py-3 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition"
              >
                Выбрать готовую подборку зала
              </button>
              <button
                type="button"
                onClick={handleLoadDemoPreset}
                className="rounded-full bg-white px-5 py-3 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Загрузить пример комплекта (кресла + стулья + столы)
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Main B2B Cart Split: Left Items + Cross-sell | Right Summary & Manager Invoice Form */
        <div className="mt-7 px-[10px] grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-6 items-start">
          {/* Left Column: Specification Items Table / Cards */}
          <div className="space-y-4">
            <div className="rounded-[24px] bg-[#F6F4F9] p-5 space-y-3">
              <div className="px-2 pb-2 hairline-b flex items-center justify-between text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
                <span>СПЕЦИФИКАЦИЯ ПОЗИЦИЙ (РЕДАКТИРУЕТСЯ НА ЛЕТУ)</span>
                <span>ЦЕНА С НДС 20% И КУБАТУРА М³</span>
              </div>

              {enrichedRows.map((row) => {
                const isTable = row.product.specType === 'table';
                const inStockEnough = row.product.stockQty >= row.qty;
                return (
                  <div
                    key={row.key}
                    className="rounded-[20px] bg-white p-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    {/* Product Thumbnail & Meta */}
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ page: 'product', productId: row.product.id })
                        }
                        className="w-20 h-20 rounded-[16px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center shrink-0"
                      >
                        <img
                          src={row.product.image}
                          alt={row.product.name}
                          className={
                            row.product.mode === 'FILL'
                              ? 'w-full h-full object-cover'
                              : 'w-16 h-16 object-contain'
                          }
                        />
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onNavigate({ page: 'product', productId: row.product.id })
                            }
                            className="text-[15px] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition text-left"
                          >
                            {row.product.name}
                          </button>
                          <span className="text-[11px] text-[#9C90A2]">{row.product.sku}</span>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium tabular-nums ${
                              inStockEnough
                                ? 'bg-[#EDE7F5] text-[#3F2B46]'
                                : 'bg-[#F6F4F9] text-[#69576F]'
                            }`}
                          >
                            {inStockEnough
                              ? `Каркасы в заделе (${row.product.stockQty} шт.) · 10–14 дн.`
                              : `Серия · ${row.product.leadDays} раб. дн.`}
                          </span>
                        </div>

                        <div className="mt-1 flex items-center gap-2 text-[12px] text-[#69576F]">
                          {row.swatchHex && (
                            <span
                              className="w-3.5 h-3.5 rounded-full shrink-0"
                              style={{ backgroundColor: row.swatchHex }}
                            />
                          )}
                          <span className="truncate">
                            {row.swatchName || 'Базовое исполнение'} · {row.product.dims}
                          </span>
                        </div>

                        {/* Inline Fabric Category Switcher */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] text-[#9C90A2] mr-1">
                            {isTable ? 'Исполнение:' : 'Категория ткани:'}
                          </span>
                          {[1, 2, 3].map((catNum) => (
                            <button
                              key={catNum}
                              type="button"
                              onClick={() =>
                                onUpdateCartItem &&
                                onUpdateCartItem(row.idx, { fabricCat: catNum })
                              }
                              className={`rounded-full px-2.5 py-0.5 text-[11px] transition tabular-nums ${
                                row.fabricCat === catNum
                                  ? 'bg-[#3F2B46] text-white font-medium'
                                  : 'bg-[#F6F4F9] text-[#69576F] hover:text-[#3F2B46]'
                              }`}
                            >
                              {isTable
                                ? `Исп. ${catNum}`
                                : `${catNum} кат. (${FABRIC_TIERS[catNum - 1].pricePerMeter})`}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Inline Qty Stepper + Subtotal + Remove */}
                    <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-[#3F2B46]/[0.08]">
                      <div className="inline-flex items-center rounded-full bg-[#F6F4F9] px-1.5 py-1 gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCartItem &&
                            onUpdateCartItem(row.idx, { qty: Math.max(1, row.qty - 1) })
                          }
                          className="w-7 h-7 rounded-full bg-white text-[#3F2B46] flex items-center justify-center hover:bg-[#EDE7F5]"
                          aria-label="Уменьшить количество"
                        >
                          <Solar.Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="number"
                          min="1"
                          max="999"
                          value={row.qty}
                          onChange={(e) => {
                            const val = Math.max(1, parseInt(e.target.value, 10) || 1);
                            if (onUpdateCartItem) onUpdateCartItem(row.idx, { qty: val });
                          }}
                          className="w-11 text-center bg-transparent text-[13px] font-medium text-[#3F2B46] tabular-nums outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCartItem &&
                            onUpdateCartItem(row.idx, { qty: row.qty + 1 })
                          }
                          className="w-7 h-7 rounded-full bg-white text-[#3F2B46] flex items-center justify-center hover:bg-[#EDE7F5]"
                          aria-label="Увеличить количество"
                        >
                          <Solar.Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[122px]">
                        <div className="text-[15px] font-medium text-[#3F2B46] tabular-nums">
                          {formatRub(row.lineTotal)}
                        </div>
                        <div className="text-[11px] text-[#9C90A2] tabular-nums">
                          {formatRub(row.unitPrice)}/шт. · {row.lineM3.toFixed(2)} м³
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveCartItem && onRemoveCartItem(row.idx)}
                        className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#9C90A2] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center shrink-0"
                        aria-label="Удалить позицию"
                      >
                        <Solar.Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="pt-2 px-2 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                  className="font-medium text-[#6B3CF5] hover:underline flex items-center gap-1.5"
                >
                  <Solar.Plus className="w-3.5 h-3.5" />
                  <span>Добавить ещё модели из каталога</span>
                </button>
                <span className="text-[#69576F]">
                  Нестандартные диваны или позиции по эскизу укажите в комментарии к заявке
                </span>
              </div>
            </div>

            {/* Cross-sell Complements inside Cart */}
            {suggestedComplements.length > 0 && (
              <div className="rounded-[24px] bg-[#F6F4F9] p-5">
                <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2] px-1">
                  ДОПОЛНИТЬ КОМПЛЕКТ ЗАЛА ПО ВЫСОТЕ ПОСАДКИ
                </div>
                <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {suggestedComplements.map((mp) => (
                    <div
                      key={mp.id}
                      className="rounded-[18px] bg-white p-3.5 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'product', productId: mp.id })}
                        className="flex items-center gap-3 text-left min-w-0"
                      >
                        <img
                          src={mp.image}
                          alt={mp.name}
                          className="w-11 h-11 rounded-[10px] bg-[#F6F4F9] object-contain shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-[#3F2B46] truncate">
                            {mp.name}
                          </div>
                          <div className="text-[11px] text-[#69576F] tabular-nums">
                            {formatRub(mp.prices[2])}
                          </div>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart({
                            productId: mp.id,
                            fabricCat: 2,
                            swatchName: mp.swatchNames?.[0] || 'Базовый тон',
                            swatchHex: mp.swatches?.[0] || '#ECE7DF',
                            qty: mp.specType === 'table' ? 4 : 8,
                          })
                        }
                        className="rounded-full bg-[#F6F4F9] px-3 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition shrink-0"
                      >
                        + Добавить
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Auto-Calculated Totals (НДС 20% + м³) & Manager Invoice Request */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-6 lg:p-7 space-y-5">
            <div>
              <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
                СВОДКА ПРОЕКТНОЙ ВЕДОМОСТИ
              </div>

              <div className="mt-3 space-y-2.5 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-[#69576F]">Количество изделий</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {summary.totalPositions} поз. · {summary.totalUnits} шт.
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#69576F]">Объём груза в жёсткой упаковке</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    {summary.totalM3.toFixed(2)} м³ (~{summary.pallets} паллет)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#69576F]">Расчётный вес партии</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    ~{Math.round(summary.totalKg)} кг
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#69576F]">Ориентировочный срок производства</span>
                  <span className="font-medium text-[#3F2B46] tabular-nums">
                    до {summary.maxLeadDays} рабочих дней
                  </span>
                </div>

                <div className="hairline-t pt-3 flex items-baseline justify-between">
                  <div>
                    <div className="text-[14px] font-medium text-[#3F2B46]">
                      Итого с НДС 20%
                    </div>
                    <div className="text-[11px] text-[#9C90A2] tabular-nums">
                      в том числе НДС 20%: {formatRub(summary.vatRub)}
                    </div>
                  </div>
                  <span className="text-[24px] font-medium text-[#3F2B46] tabular-nums">
                    {formatRub(summary.totalRub)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPdfPreview(true)}
                className="mt-4 w-full rounded-full bg-white py-2.5 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center gap-2"
              >
                <Solar.Download className="w-3.5 h-3.5 text-[#6B3CF5]" />
                <span>Скачать ведомость PDF ({summary.totalPositions} поз.)</span>
              </button>
            </div>

            {/* Explicit B2B Invoicing Rule (NO online payment, NO installments!) */}
            <div className="rounded-[18px] bg-[#EDE7F5]/75 p-4 text-[12px] text-[#3F2B46] leading-[1.45]">
              <div className="font-medium flex items-center gap-2">
                <Solar.ShieldCheck className="w-4 h-4 text-[#6B3CF5] shrink-0" />
                <span>Без онлайн-оплаты картой и без рассрочек</span>
              </div>
              <p className="mt-1 text-[#69576F]">
                Выставляем счёт с НДС 20% от юрлица после проверки комплектации менеджером: подтверждаем артикулы тканей, график отгрузки и логистику до объекта.
              </p>
            </div>

            {/* Simple Manager Submission Form */}
            <form onSubmit={handleSubmitOrder} className="space-y-3 pt-1">
              <div className="text-[14px] font-medium text-[#3F2B46]">
                Отправить комплектацию проектному менеджеру Максиму
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">Ваше имя *</label>
                <input
                  required
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Имя и роль (дизайнер, комплектатор, владелец)"
                  className="mt-1 w-full rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Компания или ИНН (по желанию — для счёта с НДС)
                </label>
                <input
                  type="text"
                  value={companyInn}
                  onChange={(e) => setCompanyInn(e.target.value)}
                  placeholder="ООО «Проект Холл» или ИНН"
                  className="mt-1 w-full rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Телефон или @telegram *
                </label>
                <input
                  required
                  type="text"
                  value={clientContact}
                  onChange={(e) => setClientContact(e.target.value)}
                  placeholder="+7 (999) 000-00-00 или @username"
                  className="mt-1 w-full rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#69576F]">
                  Комментарий (город доставки, желаемая дата открытия, нестандарт)
                </label>
                <textarea
                  rows={2}
                  value={clientComment}
                  onChange={(e) => setClientComment(e.target.value)}
                  placeholder="Например: Москва, открытие 25 марта, нужен ещё радиусный диван 4,2 м"
                  className="mt-1 w-full rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Отправить комплектацию на счёт с НДС 20% →
              </button>

              <div className="pt-1 flex items-center justify-between text-[11px] text-[#69576F]">
                <span>{MANAGER_PROFILE.slaNote}</span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenManager({
                      contextNote: `Корзина: ${summary.totalUnits} шт. на сумму ${formatRub(summary.totalRub)}`,
                    })
                  }
                  className="font-medium text-[#3F2B46] underline underline-offset-4"
                >
                  Чат в Telegram
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable PDF Specification Modal */}
      {showPdfPreview && (
        <div
          className="fixed inset-0 z-50 bg-[#150A19]/60 backdrop-blur-[2px] flex items-center justify-center p-6"
          onClick={() => setShowPdfPreview(false)}
        >
          <div
            className="w-full max-w-[780px] rounded-[24px] bg-white p-8 shadow-2xl animate-fade-up max-h-[86vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-5 hairline-b">
              <div>
                <img
                  src="./images/dizio-logo-dark.svg"
                  alt="DIZIO"
                  className="h-[18px] w-auto"
                />
                <div className="mt-2 text-[18px] font-medium text-[#3F2B46]">
                  Предварительная ведомость комплектации HoReCa
                </div>
                <div className="text-[12px] text-[#69576F]">
                  Менеджер проекта: {MANAGER_PROFILE.name} · {MANAGER_PROFILE.phone} · {MANAGER_PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPdfPreview(false)}
                className="w-8 h-8 rounded-full bg-[#F6F4F9] text-[#3F2B46] flex items-center justify-center"
              >
                <Solar.Close className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 text-[12px]">
              <div className="grid grid-cols-[1fr_110px_70px_110px_80px] gap-3 pb-2 hairline-b text-[#9C90A2] font-medium">
                <span>Позиция и исполнение</span>
                <span className="text-right">Цена с НДС</span>
                <span className="text-right">Кол-во</span>
                <span className="text-right">Сумма</span>
                <span className="text-right">Объём</span>
              </div>
              {enrichedRows.map((r) => (
                <div
                  key={r.key}
                  className="grid grid-cols-[1fr_110px_70px_110px_80px] gap-3 py-3 hairline-b items-center tabular-nums"
                >
                  <div>
                    <div className="font-medium text-[#3F2B46]">
                      {r.product.name} ({r.product.sku})
                    </div>
                    <div className="text-[11px] text-[#69576F]">
                      {r.fabricCat} категория · {r.swatchName}
                    </div>
                  </div>
                  <span className="text-right text-[#69576F]">{formatRub(r.unitPrice)}</span>
                  <span className="text-right font-medium text-[#3F2B46]">{r.qty} шт.</span>
                  <span className="text-right font-medium text-[#3F2B46]">
                    {formatRub(r.lineTotal)}
                  </span>
                  <span className="text-right text-[#69576F]">{r.lineM3.toFixed(2)} м³</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[18px] bg-[#F6F4F9] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="text-[12px] text-[#69576F] space-y-0.5 tabular-nums">
                <div>
                  Общий объём груза: <strong className="text-[#3F2B46]">{summary.totalM3.toFixed(2)} м³</strong> (~{Math.round(summary.totalKg)} кг · {summary.pallets} паллет)
                </div>
                <div>
                  Выставляем счёт с НДС 20% от юрлица после проверки комплектации менеджером
                </div>
              </div>
              <div className="text-right tabular-nums">
                <div className="text-[11px] text-[#9C90A2]">
                  Итого с НДС 20% (НДС {formatRub(summary.vatRub)})
                </div>
                <div className="text-[22px] font-medium text-[#3F2B46]">
                  {formatRub(summary.totalRub)}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-full bg-[#3F2B46] px-6 py-2.5 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
              >
                <Solar.Download className="w-3.5 h-3.5" />
                <span>Сохранить в PDF / Печать</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
