import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  FABRICS_CATALOG,
  getFabricById,
  formatMartindaleShort,
} from '../data/fabricsData';
import { formatRub } from '../data/dizioData';

export default function FabricPickerModal({
  isOpen,
  onClose,
  onApply,
  product,
  initialFabricId = 'velutto',
  initialColorName = 'Беж',
}) {
  const [catFilter, setCatFilter] = useState(0); // 0 = all, 1, 2, 3
  const [draftFabricId, setDraftFabricId] = useState(initialFabricId);
  const [draftColorName, setDraftColorName] = useState(initialColorName);

  useEffect(() => {
    if (!isOpen) return;
    setCatFilter(0);
    const fab = getFabricById(initialFabricId);
    setDraftFabricId(fab.id);
    const matchedColor =
      fab.swatches.find((s) => s.name === initialColorName)?.name ||
      fab.swatches[0]?.name ||
      'Беж';
    setDraftColorName(matchedColor);
  }, [isOpen, initialFabricId, initialColorName]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const prices = product?.prices || { 1: 18200, 2: 19400, 3: 21300 };
  const basePrice = prices[1] || 18200;

  const visibleFabrics = useMemo(() => {
    if (catFilter === 0) return FABRICS_CATALOG;
    return FABRICS_CATALOG.filter((f) => f.category === catFilter);
  }, [catFilter]);

  const draftFabric = useMemo(
    () => getFabricById(draftFabricId),
    [draftFabricId]
  );

  const draftColor = useMemo(() => {
    return (
      draftFabric.swatches.find((s) => s.name === draftColorName) ||
      draftFabric.swatches[0]
    );
  }, [draftFabric, draftColorName]);

  if (!isOpen) return null;

  const activePrice = prices[draftFabric.category] || basePrice;
  const priceDiff = activePrice - basePrice;

  const handleSelectFabric = (fab) => {
    setDraftFabricId(fab.id);
    const keepColor = fab.swatches.find((s) => s.name === draftColorName);
    setDraftColorName(keepColor ? keepColor.name : fab.swatches[0].name);
  };

  const handleFilterClick = (cat) => {
    setCatFilter(cat);
    if (cat !== 0 && draftFabric.category !== cat) {
      const firstInCat = FABRICS_CATALOG.find((f) => f.category === cat);
      if (firstInCat) {
        setDraftFabricId(firstInCat.id);
        setDraftColorName(firstInCat.swatches[0].name);
      }
    }
  };

  const handleApply = () => {
    onApply(draftFabric.id, draftColor.name);
    onClose();
  };

  const filterPills = [
    { cat: 0, label: `Все ткани · ${FABRICS_CATALOG.length}` },
    { cat: 1, label: `Кат. 1 · ${formatRub(prices[1])}` },
    { cat: 2, label: `Кат. 2 · ${formatRub(prices[2])}` },
    { cat: 3, label: `Кат. 3 · ${formatRub(prices[3])}` },
  ];

  const colorCountLabel = (n) => {
    if (n === 1) return '1 цвет в таблице';
    if (n >= 2 && n <= 4) return `${n} цвета в таблице`;
    return `${n} цветов в таблице`;
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-[#120A16]/60 backdrop-blur-[5px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fabric-picker-title"
    >
      <div
        className="w-full max-w-[74rem] max-h-[93vh] rounded-[1.75rem] bg-white shadow-[0_24px_80px_rgba(18,10,22,0.32)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Шапка попапа — больше воздуха */}
        <div className="px-7 sm:px-8 pt-6 sm:pt-7 pb-5 flex items-start justify-between gap-4 border-b border-[#F2EEF7]">
          <div>
            <h2
              id="fabric-picker-title"
              className="text-[1.5rem] font-semibold leading-tight text-[#1E1324]"
            >
              Выбор ткани и цвета
            </h2>
            <p className="mt-1.5 text-[0.875rem] text-[#8E8296]">
              {product?.name || 'Полукресло Лилия'} · {product?.sku || 'КРЕ-001'} ·{' '}
              {FABRICS_CATALOG.length} коллекций из таблицы Dizio
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-10 h-10 rounded-full bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3] transition flex items-center justify-center shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Фильтры по категориям */}
        <div className="px-7 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EEF7] bg-white">
          <div className="flex flex-wrap items-center gap-2.5">
            {filterPills.map((pill) => {
              const isAct = catFilter === pill.cat;
              return (
                <button
                  key={pill.cat}
                  type="button"
                  onClick={() => handleFilterClick(pill.cat)}
                  className={`h-10 px-4.5 rounded-full text-[0.8125rem] font-medium transition tabular-nums ${
                    isAct
                      ? 'bg-[#120A16] text-white'
                      : 'bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
          <div className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#F4F0FF] text-[#6B3CF5] text-[0.75rem] font-medium">
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
              <path
                d="M2.5 7.2L5.6 10.2L11.5 3.8"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Easy Clean · все {FABRICS_CATALOG.length}</span>
          </div>
        </div>

        {/* Основная 2-колоночная область */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-[1fr_25rem]">
          {/* Левая часть: просторная сетка 14 коллекций (белые карточки на белом фоне → тонкий бордер допустим) */}
          <div className="p-7 sm:p-8 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {visibleFabrics.map((fab) => {
                const isSelected = fab.id === draftFabric.id;
                const fabPrice = prices[fab.category] || basePrice;
                return (
                  <button
                    key={fab.id}
                    type="button"
                    onClick={() => handleSelectFabric(fab)}
                    className={`rounded-[1.125rem] p-4 text-left transition flex flex-col justify-between gap-3.5 ${
                      isSelected
                        ? 'bg-[#120A16] ring-2 ring-[#6B3CF5] text-white'
                        : 'bg-white border border-[#ECE7F2] hover:border-[#C5B6DC] text-[#1E1324]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-[0.625rem] shrink-0 overflow-hidden"
                        style={{ backgroundColor: fab.previewHex }}
                      >
                        {fab.textureImage && (
                          <img
                            src={fab.textureImage}
                            alt={fab.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="text-[0.875rem] font-semibold leading-tight truncate">
                          {fab.name}
                        </div>
                        <div
                          className={`mt-1 text-[0.75rem] leading-tight truncate ${
                            isSelected ? 'text-white/65' : 'text-[#8E8296]'
                          }`}
                        >
                          {fab.type} · Кат. {fab.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[0.9375rem] font-semibold tabular-nums">
                        {formatRub(fabPrice)}
                      </span>
                      <span
                        className={`text-[0.75rem] tabular-nums ${
                          isSelected ? 'text-white/65' : 'text-[#9C90A2]'
                        }`}
                      >
                        {formatMartindaleShort(fab.martindale)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {fab.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{
                              backgroundColor: sw.hex,
                              boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)',
                            }}
                          />
                        ))}
                      </div>
                      <span
                        className={`text-[0.75rem] font-medium ${
                          isSelected ? 'text-[#B89BFF]' : 'text-[#9C90A2]'
                        }`}
                      >
                        {fab.swatches.length} цв.
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Правая панель выбранной коллекции: контрастная подложка #F4F1F8 → белые элементы БЕЗ бордеров */}
          <div className="p-7 sm:p-8 bg-[#F4F1F8] flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-[1rem] shrink-0 overflow-hidden"
                style={{ backgroundColor: draftFabric.previewHex }}
              >
                {draftFabric.textureImage && (
                  <img
                    src={draftFabric.textureImage}
                    alt={draftFabric.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[#6B3CF5] text-[0.72rem] font-medium">
                    Категория {draftFabric.category}
                  </span>
                  {draftFabric.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#120A16] text-white text-[0.72rem] font-medium">
                      {draftFabric.badge}
                    </span>
                  )}
                </div>
                <div className="mt-2 text-[1.25rem] font-semibold leading-tight text-[#1E1324]">
                  {draftFabric.fullName || draftFabric.name}
                </div>
                <div className="mt-1 text-[0.8125rem] text-[#7D6E86]">
                  {draftFabric.type.charAt(0).toUpperCase() + draftFabric.type.slice(1)} ·{' '}
                  {draftFabric.textureDesc} · {draftFabric.pricePerMeter} ₽/м
                </div>
              </div>
            </div>

            {/* 3 мини-плашки параметров — белые на #F4F1F8, БЕЗ бордеров */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-[0.875rem] bg-white px-3 py-2.5">
                <div className="text-[0.7rem] text-[#9C90A2]">Мартиндейл</div>
                <div className="mt-1 text-[0.875rem] font-semibold text-[#1E1324] tabular-nums">
                  {formatMartindaleShort(draftFabric.martindale)}
                </div>
              </div>
              <div className="rounded-[0.875rem] bg-white px-3 py-2.5">
                <div className="text-[0.7rem] text-[#9C90A2]">Защита</div>
                <div className="mt-1 text-[0.875rem] font-semibold text-[#1E1324]">
                  Easy Clean
                </div>
              </div>
              <div className="rounded-[0.875rem] bg-white px-3 py-2.5">
                <div className="text-[0.7rem] text-[#9C90A2]">Образец</div>
                <div className="mt-1 text-[0.875rem] font-semibold text-[#1E1324]">
                  {draftFabric.sampleInStock ? 'В наличии' : 'Под запрос'}
                </div>
              </div>
            </div>

            {/* Оттенки из таблицы — белые на #F4F1F8, БЕЗ серых бордеров */}
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <span className="text-[0.9375rem] font-semibold text-[#1E1324]">
                  Оттенок · {draftColor.name}
                </span>
                <span className="text-[0.75rem] text-[#8E8296]">
                  {colorCountLabel(draftFabric.swatches.length)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {draftFabric.swatches.map((sw) => {
                  const isAct = sw.name === draftColor.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setDraftColorName(sw.name)}
                      className={`rounded-[0.875rem] px-3.5 py-3 text-left flex items-center gap-2.5 transition ${
                        isAct
                          ? 'bg-[#35233B] text-white'
                          : 'bg-white text-[#3F2B46] hover:bg-[#FCFBFE]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0"
                        style={{
                          backgroundColor: sw.hex,
                          boxShadow: isAct
                            ? '0 0 0 1.5px rgba(255,255,255,0.45)'
                            : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
                        }}
                      />
                      <span className="text-[0.8125rem] font-medium truncate">
                        {sw.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Честная плашка «Палитра пополняется» — БЕЗ бордера */}
            <div className="rounded-[1rem] bg-[#EAE4F3]/75 p-4">
              <div className="text-[0.8125rem] font-semibold text-[#3F2B46]">
                Палитра пополняется
              </div>
              <p className="mt-1.5 text-[0.75rem] leading-[1.5] text-[#69576F]">
                Сейчас показаны {draftFabric.swatches.length} базовых оттенков из файла
                Dizio. Остальные цвета коллекции добавим после выгрузки полных карт
                поставщика.
              </p>
            </div>

            {/* Плашка «На фото показан образец» — белая на #F4F1F8, БЕЗ бордера */}
            <div className="rounded-[1rem] bg-white p-3.5 flex items-center gap-3.5 mt-auto">
              <img
                src="./images/lilia-card/1.jpg"
                alt={product?.name || 'Полукресло Лилия'}
                className="w-11 h-11 rounded-[0.625rem] object-cover bg-[#F6F4F9] shrink-0"
              />
              <p className="text-[0.75rem] leading-[1.45] text-[#7D6E86]">
                На фото в карточке показан образец модели. Точный оттенок обивки
                подтвердим живым образцом перед запуском.
              </p>
            </div>
          </div>
        </div>

        {/* Нижний футер попапа */}
        <div className="px-7 sm:px-8 py-5 border-t border-[#F2EEF7] bg-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-9 h-9 rounded-full p-[3px] ring-2 ring-[#6B3CF5] flex items-center justify-center shrink-0">
              <span
                className="w-full h-full rounded-full"
                style={{
                  backgroundColor: draftColor.hex,
                  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.12)',
                }}
              />
            </span>
            <div>
              <div className="text-[0.9375rem] font-semibold text-[#1E1324]">
                {draftFabric.name} · {draftColor.name} · Категория {draftFabric.category}
              </div>
              <div className="text-[0.8125rem] text-[#8E8296] tabular-nums">
                {formatRub(activePrice)} / шт. без НДС ·{' '}
                {priceDiff > 0
                  ? `+${formatRub(priceDiff)} к базовой цене`
                  : 'Базовая цена'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="h-11 px-6 rounded-full bg-[#F4F1F8] text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#EAE4F3] transition"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="h-11 px-7 rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5B2EE6] transition"
            >
              Применить ткань
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
