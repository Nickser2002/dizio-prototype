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
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 bg-[#120A16]/65 backdrop-blur-[4px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fabric-picker-title"
    >
      <div
        className="w-full max-w-[66rem] max-h-[92vh] rounded-[1.5rem] bg-white shadow-[0_24px_80px_rgba(18,10,22,0.32)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Шапка попапа */}
        <div className="px-6 pt-5 pb-4 flex items-start justify-between gap-4 border-b border-[#F2EEF7]">
          <div>
            <h2
              id="fabric-picker-title"
              className="text-[1.375rem] font-semibold leading-tight text-[#1E1324]"
            >
              Выбор ткани и цвета
            </h2>
            <p className="mt-1 text-[0.8125rem] text-[#8E8296]">
              {product?.name || 'Полукресло Лилия'} · {product?.sku || 'КРЕ-001'} ·{' '}
              {FABRICS_CATALOG.length} коллекций из каталога Dizio
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-9 h-9 rounded-full bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#ECE7F4] transition flex items-center justify-center shrink-0"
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
        <div className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F2EEF7] bg-white">
          <div className="flex flex-wrap items-center gap-2">
            {filterPills.map((pill) => {
              const isAct = catFilter === pill.cat;
              return (
                <button
                  key={pill.cat}
                  type="button"
                  onClick={() => handleFilterClick(pill.cat)}
                  className={`h-9 px-4 rounded-full text-[0.8125rem] font-medium transition tabular-nums ${
                    isAct
                      ? 'bg-[#120A16] text-white'
                      : 'bg-white border border-[#E7E2EE] text-[#3F2B46] hover:border-[#C5B6DC]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
          <div className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#F4F0FF] text-[#6B3CF5] text-[0.75rem] font-medium">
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
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-[1fr_22rem] divide-y lg:divide-y-0 lg:divide-x divide-[#F2EEF7]">
          {/* Левая часть: сетка 14 реальных коллекций */}
          <div className="p-5 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {visibleFabrics.map((fab) => {
                const isSelected = fab.id === draftFabric.id;
                const fabPrice = prices[fab.category] || basePrice;
                return (
                  <button
                    key={fab.id}
                    type="button"
                    onClick={() => handleSelectFabric(fab)}
                    className={`rounded-[1rem] p-3 text-left transition border flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-[#120A16] border-[#6B3CF5] ring-2 ring-[#6B3CF5]/35 text-white'
                        : 'bg-white border-[#EAE5F0] hover:border-[#C5B6DC] text-[#1E1324]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-[0.5rem] shrink-0 overflow-hidden border border-black/10"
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
                          className={`mt-0.5 text-[0.72rem] leading-tight truncate ${
                            isSelected ? 'text-white/65' : 'text-[#8E8296]'
                          }`}
                        >
                          {fab.type} · Кат. {fab.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[0.875rem] font-semibold tabular-nums">
                        {formatRub(fabPrice)}
                      </span>
                      <span
                        className={`text-[0.72rem] tabular-nums ${
                          isSelected ? 'text-white/65' : 'text-[#9C90A2]'
                        }`}
                      >
                        {formatMartindaleShort(fab.martindale)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {fab.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: sw.hex }}
                          />
                        ))}
                      </div>
                      <span
                        className={`text-[0.72rem] font-medium ${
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

          {/* Правая панель выбранной коллекции */}
          <div className="p-5 sm:p-6 bg-[#FCFBFE] flex flex-col gap-4">
            <div className="flex items-start gap-3.5">
              <div
                className="w-14 h-14 rounded-[0.875rem] shrink-0 overflow-hidden border border-black/10"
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
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#6B3CF5] text-[0.7rem] font-medium">
                    Категория {draftFabric.category}
                  </span>
                  {draftFabric.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#120A16] text-white text-[0.7rem] font-medium">
                      {draftFabric.badge}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-[1.1875rem] font-semibold leading-tight text-[#1E1324]">
                  {draftFabric.fullName || draftFabric.name}
                </div>
                <div className="mt-0.5 text-[0.75rem] text-[#8E8296]">
                  {draftFabric.type.charAt(0).toUpperCase() + draftFabric.type.slice(1)} ·{' '}
                  {draftFabric.textureDesc} · {draftFabric.pricePerMeter} ₽/м
                </div>
              </div>
            </div>

            {/* 3 мини-плашки параметров */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-[0.75rem] bg-white border border-[#EAE5F0] px-2.5 py-2">
                <div className="text-[0.68rem] text-[#9C90A2]">Мартиндейл</div>
                <div className="mt-0.5 text-[0.8125rem] font-semibold text-[#1E1324] tabular-nums">
                  {formatMartindaleShort(draftFabric.martindale)}
                </div>
              </div>
              <div className="rounded-[0.75rem] bg-white border border-[#EAE5F0] px-2.5 py-2">
                <div className="text-[0.68rem] text-[#9C90A2]">Защита</div>
                <div className="mt-0.5 text-[0.8125rem] font-semibold text-[#1E1324]">
                  Easy Clean
                </div>
              </div>
              <div className="rounded-[0.75rem] bg-white border border-[#EAE5F0] px-2.5 py-2">
                <div className="text-[0.68rem] text-[#9C90A2]">Образец</div>
                <div className="mt-0.5 text-[0.8125rem] font-semibold text-[#1E1324]">
                  {draftFabric.sampleInStock ? 'В наличии' : 'Под запрос'}
                </div>
              </div>
            </div>

            {/* Оттенки из таблицы */}
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-2.5">
                <span className="text-[0.875rem] font-semibold text-[#1E1324]">
                  Оттенок · {draftColor.name}
                </span>
                <span className="text-[0.72rem] text-[#9C90A2]">
                  {colorCountLabel(draftFabric.swatches.length)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {draftFabric.swatches.map((sw) => {
                  const isAct = sw.name === draftColor.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setDraftColorName(sw.name)}
                      className={`rounded-[0.75rem] px-3 py-2.5 border text-left flex items-center gap-2.5 transition ${
                        isAct
                          ? 'border-[#6B3CF5] bg-white ring-1 ring-[#6B3CF5]/30 text-[#1E1324]'
                          : 'border-[#EAE5F0] bg-white hover:border-[#C5B6DC] text-[#3F2B46]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0 border border-black/15"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <span className="text-[0.8125rem] font-medium truncate">
                        {sw.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Честная плашка «Палитра пополняется» */}
            <div className="rounded-[0.875rem] border border-dashed border-[#DFD8EA] bg-[#F7F4FB] p-3.5">
              <div className="text-[0.75rem] font-semibold text-[#3F2B46]">
                Палитра пополняется
              </div>
              <p className="mt-1 text-[0.72rem] leading-[1.45] text-[#7D6E86]">
                Сейчас показаны {draftFabric.swatches.length} базовых оттенков из файла
                Максима. Остальные цвета коллекции добавим после выгрузки полных карт
                поставщика.
              </p>
            </div>

            {/* Плашка «На фото показан образец» */}
            <div className="rounded-[0.875rem] border border-[#EAE5F0] bg-white p-3 flex items-center gap-3">
              <img
                src={'./images/lilia-card/1.jpg'}
                alt={product?.name || 'Полукресло Лилия'}
                className="w-10 h-10 rounded-[0.5rem] object-cover bg-[#F6F4F9] shrink-0"
              />
              <p className="text-[0.72rem] leading-[1.4] text-[#7D6E86]">
                На фото в карточке показан образец модели. Точный оттенок обивки
                подтвердим живым образцом перед запуском.
              </p>
            </div>
          </div>
        </div>

        {/* Нижний футер попапа */}
        <div className="px-6 py-4 border-t border-[#F2EEF7] bg-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full p-[3px] border-2 border-[#6B3CF5] flex items-center justify-center shrink-0">
              <span
                className="w-full h-full rounded-full border border-black/15"
                style={{ backgroundColor: draftColor.hex }}
              />
            </span>
            <div>
              <div className="text-[0.875rem] font-semibold text-[#1E1324]">
                {draftFabric.name} · {draftColor.name} · Категория {draftFabric.category}
              </div>
              <div className="text-[0.75rem] text-[#8E8296] tabular-nums">
                {formatRub(activePrice)} / шт. без НДС ·{' '}
                {priceDiff > 0
                  ? `+${formatRub(priceDiff)} к базовой цене`
                  : 'Базовая цена'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-5 rounded-full border border-[#E3DCEB] text-[0.875rem] font-medium text-[#3F2B46] hover:bg-[#F6F4F9] transition"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="h-10 px-6 rounded-full bg-[#6B3CF5] text-[0.875rem] font-medium text-white hover:bg-[#5B2EE6] transition"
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
