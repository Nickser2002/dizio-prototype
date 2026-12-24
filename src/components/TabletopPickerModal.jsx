import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { formatRub } from '../data/dizioData';

// Попап выбора столешницы / цвета по макету Figma 1931:1270, визуально повторяет FabricPickerModal.
// Варианты, материалы и цены берутся только из таблицы Максима (nonUpholsteredMeta).
// Характеристики из макета, которых нет в таблице (толщина 25 мм, кромка ПВХ 2 мм,
// «Термо и влага», «Топ продаж», описание покрытия), не выводятся.

const WOOD_RE = /дуб|орех|венге|дерев|натуральн/i;

function isLightHex(hex) {
  const h = String(hex || '').replace('#', '');
  if (h.length !== 6) return false;
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 215;
}

// Квадратный свотч текстуры 36×36 (в макете у светлого свотча тонкий контур, чтобы он был виден на белом)
function Swatch({ src, hex, size = 36, radius = 10, lightBorderOn = 'light' }) {
  const light = isLightHex(hex);
  const border = light && lightBorderOn === 'light' ? 'inset 0 0 0 1px #E4DEEC' : undefined;
  return (
    <span
      aria-hidden="true"
      className="shrink-0 overflow-hidden inline-block"
      style={{ width: size, height: size, borderRadius: radius, backgroundColor: hex || '#E6E1EA', boxShadow: border }}
    >
      {src && <img src={src} alt="" className="w-full h-full object-cover" />}
    </span>
  );
}

export default function TabletopPickerModal({
  isOpen,
  onClose,
  onApply,
  product,
  kind = 'table', // 'table' | 'chair'
  options,
  materials = [],
  materialLabel,
  initialDecorIdx = 0,
  initialMaterialIdx = 0,
  price,
  getTexture,
}) {
  const isChair = kind === 'chair';
  const [draftDecor, setDraftDecor] = useState(initialDecorIdx);
  const [draftMaterial, setDraftMaterial] = useState(initialMaterialIdx);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!isOpen) return;
    setDraftDecor(initialDecorIdx);
    setDraftMaterial(initialMaterialIdx);
    setFilter('all');
  }, [isOpen, initialDecorIdx, initialMaterialIdx]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const list = options || [];
  const indexed = useMemo(() => list.map((opt, idx) => ({ opt, idx, wood: WOOD_RE.test(opt.name) })), [list]);
  const woodCount = indexed.filter((o) => o.wood).length;
  const plainCount = indexed.length - woodCount;
  const twoGroups = woodCount > 0 && plainCount > 0;

  if (!isOpen || list.length === 0) return null;

  const twoMaterials = !isChair && materials.length > 1;
  const decor = list[Math.min(draftDecor, list.length - 1)];
  const currentMaterial = twoMaterials ? materials[Math.min(draftMaterial, materials.length - 1)] : materialLabel;
  // Подпись материала под названием: для ЛДСП / HPL оба материала, как в макете
  const cardMaterial = twoMaterials ? materials.join(' / ') : materialLabel;

  const visible = indexed.filter((o) => filter === 'all' || (filter === 'wood' ? o.wood : !o.wood));
  const pills = twoGroups
    ? [
        { key: 'all', label: (isChair ? 'Все цвета, ' : 'Все декоры, ') + indexed.length },
        { key: 'wood', label: 'Древесные, ' + woodCount },
        { key: 'plain', label: 'Однотонные, ' + plainCount },
      ]
    : [];

  const title = isChair ? 'Выбор цвета' : 'Выбор столешницы';

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-[16px] sm:p-[24px] bg-[#120A16]/60 backdrop-blur-[5px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tabletop-picker-title"
    >
      <div
        className="w-full max-w-[1300px] max-h-[calc(100vh-32px)] sm:max-h-[calc(100vh-48px)] rounded-[28px] bg-white shadow-[0_24px_80px_rgba(18,10,22,0.32)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-tabletop-modal
      >
        {/* Шапка */}
        <div className="px-[30px] pt-[30px] pb-[30px] [@media(max-height:960px)]:pt-[20px] [@media(max-height:960px)]:pb-[20px] flex items-start justify-between gap-[16px] shrink-0">
          <div className="flex flex-col gap-[10px]">
            <h2 id="tabletop-picker-title" className="text-[26px] font-semibold leading-[33px] text-[#1E1324]">{title}</h2>
            <p className="text-[14px] leading-[21px] text-[#8E8296]">{product?.name}{product?.sku ? ', ' + product.sku : ''}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="w-[40px] h-[40px] rounded-full bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3] transition flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>

        {/* Тело: слева фильтры и сетка вариантов, справа выбранный вариант */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row lg:pr-[30px]">
          <div className="lg:flex-1 lg:min-w-0 lg:min-h-0 lg:overflow-y-auto flex flex-col gap-[30px] px-[30px] pb-[30px]">
            {pills.length > 0 && (
              <div className="flex flex-wrap items-center gap-[10px] shrink-0" data-testid="tabletop-modal-filters">
                {pills.map((pill) => {
                  const isAct = filter === pill.key;
                  return (
                    <button
                      key={pill.key}
                      type="button"
                      onClick={() => setFilter(pill.key)}
                      aria-pressed={isAct}
                      className={'h-[40px] px-[18px] rounded-full text-[14px] font-medium leading-[20px] transition tabular-nums ' + (isAct ? 'bg-[#120A16] text-white' : 'bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3]')}
                    >
                      {pill.label}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]" data-testid="tabletop-modal-grid">
              {visible.map(({ opt, idx }) => {
                const isSelected = idx === draftDecor;
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setDraftDecor(idx)}
                    aria-pressed={isSelected}
                    data-testid={'tabletop-modal-card-' + idx}
                    className={'rounded-[24px] p-[16px] text-left transition flex flex-col gap-[14px] ' + (isSelected ? 'bg-[#120A16] text-white border border-[#120A16]' : 'bg-white border border-[#ECE7F2] hover:border-[#C5B6DC] text-[#1E1324]')}
                  >
                    <div className="flex items-center gap-[12px] w-full">
                      <Swatch src={getTexture(opt.name)} hex={opt.hex} lightBorderOn={isSelected ? 'none' : 'light'} />
                      <div className="min-w-0 flex flex-col gap-[4px]">
                        <div className="text-[14px] font-semibold leading-[18px] truncate">{opt.name}</div>
                        {cardMaterial && (
                          <div className={'text-[12px] leading-[15px] truncate ' + (isSelected ? 'text-white/65' : 'text-[#8E8296]')}>{cardMaterial}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-[8px] w-full">
                      <span className="text-[16px] font-semibold leading-[22px] tabular-nums">{formatRub(price)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:w-[408px] lg:shrink-0 lg:self-start lg:h-fit lg:max-h-full lg:overflow-hidden mx-[16px] mb-[16px] lg:mx-0 lg:mb-0 rounded-[24px] bg-[#F6F4F9] px-[30px] pt-[30px] pb-[32px] [@media(max-height:960px)]:pt-[20px] [@media(max-height:960px)]:pb-[20px] flex flex-col gap-[20px]" data-tabletop-detail>
            <div className="flex flex-col gap-[30px] [@media(max-height:960px)]:gap-[16px]">
              <div className="h-[200px] [@media(max-height:960px)]:h-[clamp(96px,calc(100vh-702px),180px)] w-full rounded-[16px] overflow-hidden shrink-0 bg-[#E6E1EA]">
                <img src={getTexture(decor.name)} alt={decor.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                {currentMaterial && (
                  <div className="flex flex-wrap items-center gap-[6px]">
                    <span className="h-[40px] px-[16px] rounded-full bg-white text-[#1E1324] text-[12px] font-medium leading-[16px] inline-flex items-center justify-center whitespace-nowrap">
                      {currentMaterial}
                    </span>
                  </div>
                )}
                <div className={(currentMaterial ? 'pt-[20px] ' : '') + 'flex flex-col gap-[10px]'}>
                  <div className="text-[26px] font-semibold leading-[33px] text-[#1E1324]">{decor.name}</div>
                  {cardMaterial && cardMaterial !== currentMaterial && (
                    <div className="text-[14px] leading-[20px] text-[#7D6E86]">{cardMaterial}</div>
                  )}
                </div>
              </div>
            </div>

            {twoMaterials && (
              <div className="flex flex-col gap-[12px]">
                <div className="text-[16px] font-medium leading-[22px] text-[#1E1324]">Материал столешницы</div>
                <div role="group" aria-label="Материал столешницы" className="flex gap-[4px] h-[44px] items-center p-[4px] rounded-full bg-white shadow-[0_2px_10px_rgba(63,43,70,0.05)]">
                  {materials.map((mat, mi) => {
                    const isAct = mi === draftMaterial;
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setDraftMaterial(mi)}
                        aria-pressed={isAct}
                        className={'flex-1 min-w-0 h-[36px] rounded-full text-[14px] font-medium leading-[20px] transition ' + (isAct ? 'bg-[#3F2B46] text-white shadow-[0_2px_6px_rgba(30,19,36,0.16)]' : 'text-[#3F2B46] hover:bg-[#F6F4F9]')}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Низ */}
        <div className="pl-[30px] pr-[32px] py-[30px] [@media(max-height:960px)]:py-[20px] border-t border-[#F2EEF7] shrink-0 flex flex-wrap items-center justify-between gap-[16px] bg-white">
          <div className="flex items-center gap-[14px] px-[2px] min-w-0">
            <span className="w-[44px] h-[44px] rounded-full shrink-0 overflow-hidden bg-[#E6E1EA]">
              <img src={getTexture(decor.name)} alt="" className="w-full h-full object-cover" />
            </span>
            <div className="flex flex-col gap-[5px] min-w-0">
              <div className="text-[16px] font-semibold leading-[22px] text-[#1E1324] truncate">{decor.name}{twoMaterials ? ', ' + currentMaterial : ''}</div>
              <div className="text-[14px] leading-[20px] text-[#8E8296] tabular-nums">{formatRub(price)} / шт. без НДС</div>
            </div>
          </div>
          <div className="flex items-center gap-[12px] ml-auto">
            <button type="button" onClick={onClose} className="h-[44px] px-[24px] rounded-full bg-[#F4F1F8] text-[14px] font-medium leading-[20px] text-[#3F2B46] hover:bg-[#EAE4F3] transition">Отмена</button>
            <button type="button" onClick={() => { onApply(draftDecor, draftMaterial); onClose(); }} className="h-[44px] px-[28px] rounded-full bg-[#6B3CF5] text-[14px] font-medium leading-[20px] text-white hover:bg-[#5B2EE6] transition">{isChair ? 'Применить' : 'Применить столешницу'}</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
