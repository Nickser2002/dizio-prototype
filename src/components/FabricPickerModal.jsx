import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  FABRICS_CATALOG,
  getFabricById,
  formatMartindaleShort,
} from '../data/fabricsData';
import { formatRub } from '../data/dizioData';
import {
  Layers,
  Star,
  Award,
  Wallet,
  ShieldCheck,
  Sparkles,
  Heart,
  Pen,
  Tag,
} from './SolarIcons';

// Иконка под бейдж коллекции (комментарий Никиты в Figma: «вставь сюда иконки соответствующие»)
const BADGE_ICONS = {
  'Топ продаж': Star,
  'Топ HoReCa': Award,
  'Бюджетный': Wallet,
  'Антивандальная': ShieldCheck,
  'Трендовый': Sparkles,
  'Мягкий': Heart,
  'Плюшевый': Heart,
  'Повышенная плотность': Layers,
  'Дизайнерское': Pen,
  'Износостойкая': ShieldCheck,
  'Спец. уход': Sparkles,
};

function BadgeIcon({ icon: Icon, size = 14 }) {
  if (!Icon) return null;
  return <Icon size={size} strokeWidth={1.6} className="shrink-0" aria-hidden="true" />;
}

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
    { cat: 0, label: `Все ткани, ${FABRICS_CATALOG.length}` },
    { cat: 1, label: `Кат. 1, ${formatRub(prices[1])}` },
    { cat: 2, label: `Кат. 2, ${formatRub(prices[2])}` },
    { cat: 3, label: `Кат. 3, ${formatRub(prices[3])}` },
  ];

  const badgeLabel = draftFabric.badge;
  const BadgeGlyph = badgeLabel ? BADGE_ICONS[badgeLabel] || Tag : null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-[16px] sm:p-[24px] bg-[#120A16]/60 backdrop-blur-[5px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fabric-picker-title"
    >
      <div
        className="w-full max-w-[1300px] max-h-[calc(100vh-32px)] sm:max-h-[calc(100vh-48px)] rounded-[28px] bg-white shadow-[0_24px_80px_rgba(18,10,22,0.32)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-fabric-modal
      >
        {/* Шапка */}
        <div className="px-[30px] pt-[30px] pb-[30px] flex items-start justify-between gap-[16px] shrink-0">
          <div className="flex flex-col gap-[10px]">
            <h2
              id="fabric-picker-title"
              className="text-[26px] font-semibold leading-[33px] text-[#1E1324]"
            >
              Выбор ткани и цвета
            </h2>
            <p className="text-[14px] leading-[21px] text-[#8E8296]">
              {product?.name || 'Полукресло Лилия'}, {product?.sku || 'КРЕ-001'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="w-[40px] h-[40px] rounded-full bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3] transition flex items-center justify-center shrink-0"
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

        {/* Тело: слева фильтры и сетка тканей, справа карточка выбранной ткани */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row lg:pr-[30px]">
          {/* Левая колонка */}
          <div className="lg:flex-1 lg:min-w-0 lg:min-h-0 lg:overflow-y-auto flex flex-col gap-[30px] px-[30px] pb-[30px]">
            <div className="flex flex-wrap items-center gap-[10px] shrink-0">
              {filterPills.map((pill) => {
                const isAct = catFilter === pill.cat;
                return (
                  <button
                    key={pill.cat}
                    type="button"
                    onClick={() => handleFilterClick(pill.cat)}
                    className={`h-[40px] px-[18px] rounded-full text-[14px] font-medium leading-[20px] transition tabular-nums ${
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]">
              {visibleFabrics.map((fab) => {
                const isSelected = fab.id === draftFabric.id;
                const fabPrice = prices[fab.category] || basePrice;
                return (
                  <button
                    key={fab.id}
                    type="button"
                    onClick={() => handleSelectFabric(fab)}
                    aria-pressed={isSelected}
                    className={`rounded-[24px] p-[16px] text-left transition flex flex-col gap-[14px] ${
                      isSelected
                        ? 'bg-[#120A16] text-white border border-[#120A16]'
                        : 'bg-white border border-[#ECE7F2] hover:border-[#C5B6DC] text-[#1E1324]'
                    }`}
                  >
                    <div className="flex items-center gap-[12px] w-full">
                      <div
                        className="w-[36px] h-[36px] rounded-[10px] shrink-0 overflow-hidden"
                        style={{ backgroundColor: fab.previewHex }}
                      >
                        {fab.textureImage && (
                          <img
                            src={fab.textureImage}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex flex-col gap-[4px]">
                        <div className="text-[14px] font-semibold leading-[18px] truncate">
                          {fab.name}
                        </div>
                        <div
                          className={`text-[12px] leading-[15px] truncate ${
                            isSelected ? 'text-white/65' : 'text-[#8E8296]'
                          }`}
                        >
                          {fab.type}, Кат. {fab.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-[8px] w-full">
                      <span className="text-[16px] font-semibold leading-[22px] tabular-nums">
                        {formatRub(fabPrice)}
                      </span>
                      <span
                        className={`text-[12px] leading-[16px] tabular-nums ${
                          isSelected ? 'text-white/65' : 'text-[#9C90A2]'
                        }`}
                      >
                        {formatMartindaleShort(fab.martindale)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-[8px] w-full h-[16px]">
                      <div className="flex items-center gap-[6px]">
                        {fab.swatches.map((sw) => (
                          <span
                            key={sw.name}
                            title={sw.name}
                            className="w-[12px] h-[12px] rounded-full shrink-0"
                            style={{
                              backgroundColor: sw.hex,
                              boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)',
                            }}
                          />
                        ))}
                      </div>
                      <span
                        className={`text-[12px] font-medium leading-[16px] ${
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

          {/* Правая карточка выбранной ткани */}
          <div className="lg:w-[408px] lg:shrink-0 lg:min-h-0 lg:overflow-y-auto mx-[16px] mb-[16px] lg:mx-0 lg:mb-0 rounded-[24px] bg-[#F6F4F9] px-[30px] pt-[30px] pb-[32px] flex flex-col gap-[20px]">
            <div className="flex flex-col gap-[30px]">
              <div
                className="h-[200px] w-full rounded-[16px] overflow-hidden shrink-0"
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

              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-[6px]">
                  <span className="h-[40px] px-[14px] rounded-full bg-white text-[#1E1324] text-[12px] font-medium leading-[16px] inline-flex items-center justify-center gap-[6px] whitespace-nowrap">
                    <BadgeIcon icon={Layers} />
                    Категория {draftFabric.category}
                  </span>
                  {badgeLabel && (
                    <span className="h-[40px] px-[14px] rounded-full bg-[#120A16] text-white text-[12px] font-medium leading-[16px] inline-flex items-center justify-center gap-[6px] whitespace-nowrap">
                      <BadgeIcon icon={BadgeGlyph} />
                      {badgeLabel}
                    </span>
                  )}
                </div>
                <div className="pt-[20px] flex flex-col gap-[10px]">
                  <div className="text-[26px] font-semibold leading-[33px] text-[#1E1324]">
                    {draftFabric.name}
                  </div>
                  <div className="text-[14px] leading-[20px] text-[#7D6E86]">
                    {draftFabric.type.charAt(0).toUpperCase() + draftFabric.type.slice(1)},{' '}
                    {draftFabric.textureDesc}, {draftFabric.pricePerMeter} ₽/м
                  </div>
                </div>
              </div>
            </div>

            {/* Параметры: белые плашки на #F6F4F9, без бордеров */}
            <div className="grid grid-cols-2 gap-[5px]">
              <div className="rounded-[14px] bg-white h-[70px] pl-[20px] pr-[10px] py-[10px] flex flex-col justify-center gap-[5px]">
                <div className="text-[12px] leading-[16px] text-[#9C90A2]">Мартиндейл</div>
                <div className="text-[14px] font-medium leading-[20px] text-[#1E1324] tabular-nums">
                  {formatMartindaleShort(draftFabric.martindale)}
                </div>
              </div>
              <div className="rounded-[14px] bg-white h-[70px] pl-[20px] pr-[10px] py-[10px] flex flex-col justify-center gap-[4px]">
                <div className="text-[12px] leading-[16px] text-[#9C90A2]">Защита</div>
                <div className="text-[14px] font-medium leading-[20px] text-[#1E1324]">
                  {draftFabric.easyClean ? 'Easy Clean' : 'Стандарт'}
                </div>
              </div>
            </div>

            {/* Оттенки */}
            <div className="flex flex-col gap-[12px]">
              <div className="text-[16px] font-medium leading-[22px] text-[#1E1324]">
                Оттенок, {draftColor.name}
              </div>
              <div className="grid grid-cols-2 gap-[5px]">
                {draftFabric.swatches.map((sw) => {
                  const isAct = sw.name === draftColor.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setDraftColorName(sw.name)}
                      aria-pressed={isAct}
                      className={`px-[14px] py-[12px] text-left flex items-center gap-[10px] transition ${
                        isAct
                          ? 'rounded-[12px] bg-[#35233B] text-white'
                          : 'rounded-[14px] bg-white text-[#3F2B46] hover:bg-[#FCFBFE]'
                      }`}
                    >
                      <span
                        className="w-[16px] h-[16px] rounded-full shrink-0"
                        style={{
                          backgroundColor: sw.hex,
                          boxShadow: isAct
                            ? '0 0 0 1.5px rgba(255,255,255,0.45)'
                            : 'inset 0 0 0 1px rgba(0,0,0,0.12)',
                        }}
                      />
                      <span className="text-[14px] font-medium leading-[20px] truncate">
                        {sw.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Плашка «Палитра пополняется» */}
            <div className="rounded-[24px] bg-white pl-[20px] pr-[16px] py-[20px] mt-auto">
              <div className="text-[14px] font-semibold leading-[20px] text-[#3F2B46]">
                Палитра пополняется
              </div>
              <p className="mt-[6px] text-[12px] leading-[18px] text-[#69576F]">
                Сейчас показаны {draftFabric.swatches.length} базовых оттенков из файла
                Dizio. Остальные цвета коллекции добавим после выгрузки полных карт
                поставщика.
              </p>
            </div>
          </div>
        </div>

        {/* Футер */}
        <div className="pl-[30px] pr-[32px] py-[30px] border-t border-[#F2EEF7] bg-white flex flex-wrap items-center justify-between gap-[16px] shrink-0">
          <div className="flex items-center gap-[14px] px-[2px]">
            <span
              className="w-[44px] h-[44px] rounded-full shrink-0"
              style={{
                backgroundColor: draftColor.hex,
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)',
              }}
            />
            <div className="flex flex-col gap-[5px]">
              <div className="text-[16px] font-semibold leading-[22px] text-[#1E1324]">
                {draftFabric.name}, {draftColor.name}, Категория {draftFabric.category}
              </div>
              <div className="text-[14px] leading-[20px] text-[#8E8296] tabular-nums">
                {formatRub(activePrice)} / шт. без НДС,{' '}
                {priceDiff > 0
                  ? `+${formatRub(priceDiff)} к базовой цене`
                  : 'Базовая цена'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[12px] ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="h-[44px] px-[24px] rounded-full bg-[#F4F1F8] text-[14px] font-medium leading-[20px] text-[#3F2B46] hover:bg-[#EAE4F3] transition"
            >
              Отмена
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="h-[44px] px-[28px] rounded-full bg-[#6B3CF5] text-[14px] font-medium leading-[20px] text-white hover:bg-[#5B2EE6] transition"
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
