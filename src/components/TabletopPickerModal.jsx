import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { formatRub } from '../data/dizioData';

// Попап «Выбор столешницы» для столов без обивки, визуально повторяет FabricPickerModal.
// Варианты, материалы и цены берутся только из таблицы Максима (nonUpholsteredMeta).
export default function TabletopPickerModal({
  isOpen,
  onClose,
  onApply,
  product,
  options,
  materials,
  materialLabel,
  initialDecorIdx = 0,
  initialMaterialIdx = 0,
  price,
  getTexture,
}) {
  const [draftDecor, setDraftDecor] = useState(initialDecorIdx);
  const [draftMaterial, setDraftMaterial] = useState(initialMaterialIdx);

  useEffect(() => {
    if (!isOpen) return;
    setDraftDecor(initialDecorIdx);
    setDraftMaterial(initialMaterialIdx);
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

  if (!isOpen || !options || options.length === 0) return null;

  const twoMaterials = materials.length > 1;
  const decor = options[Math.min(draftDecor, options.length - 1)];
  const currentMaterial = twoMaterials ? materials[Math.min(draftMaterial, materials.length - 1)] : materialLabel;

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
            <h2 id="tabletop-picker-title" className="text-[26px] font-semibold leading-[33px] text-[#1E1324]">Выбор столешницы</h2>
            <p className="text-[14px] leading-[21px] text-[#8E8296]">{product?.name}{product?.sku ? ', ' + product.sku : ''}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="w-[40px] h-[40px] rounded-full bg-[#F4F1F8] text-[#3F2B46] hover:bg-[#EAE4F3] transition flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>

        {/* Тело: слева сетка вариантов, справа выбранный вариант */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden flex flex-col lg:flex-row lg:pr-[30px]">
          <div className="lg:flex-1 lg:min-w-0 lg:min-h-0 lg:overflow-y-auto flex flex-col gap-[20px] px-[30px] pb-[30px]">
            <div className="text-[14px] leading-[18px] font-medium text-[#3F2B46]">{twoMaterials ? 'Декор столешницы' : 'Варианты столешницы'}, {options.length}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px]" data-testid="tabletop-modal-grid">
              {options.map((opt, di) => {
                const isSelected = di === draftDecor;
                return (
                  <button
                    key={opt.name}
                    type="button"
                    onClick={() => setDraftDecor(di)}
                    aria-pressed={isSelected}
                    className={'rounded-[20px] p-[6px] text-left transition flex flex-col ' + (isSelected ? 'bg-[#35233B] text-white' : 'bg-[#F6F4F9] text-[#2F1E36] hover:bg-[#EFEBF5]')}
                  >
                    <div className="relative aspect-[16/9] w-full rounded-[14px] overflow-hidden bg-[#E6E1EA] shrink-0">
                      <img src={getTexture(opt.name)} alt={opt.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="px-[9px] flex flex-col">
                      <div className="mt-3 text-[14px] leading-[18px] font-medium">{opt.name}</div>
                      <div className={'mt-[6px] text-[12px] leading-[15px] ' + (isSelected ? 'text-white/75' : 'text-[#8E8296]')}>{currentMaterial}</div>
                      <div className="mt-3 mb-[9px] text-[16px] leading-[20px] font-semibold tabular-nums">{formatRub(price)}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:w-[408px] lg:shrink-0 lg:self-start lg:h-fit lg:max-h-full lg:overflow-hidden mx-[16px] mb-[16px] lg:mx-0 lg:mb-0 rounded-[24px] bg-[#F6F4F9] px-[30px] pt-[30px] pb-[30px] [@media(max-height:960px)]:pt-[20px] [@media(max-height:960px)]:pb-[20px] flex flex-col gap-[20px]" data-tabletop-detail>
            <div className="h-[240px] [@media(max-height:960px)]:h-[180px] w-full rounded-[16px] overflow-hidden shrink-0 bg-[#E6E1EA]">
              <img src={getTexture(decor.name)} alt={decor.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col gap-[10px]">
              <div className="text-[26px] font-semibold leading-[33px] text-[#1E1324]">{decor.name}</div>
              <div className="text-[14px] leading-[20px] text-[#7D6E86]">Столешница {currentMaterial}</div>
              <div className="text-[16px] leading-[22px] font-semibold text-[#1E1324] tabular-nums">{formatRub(price)} / шт. без НДС</div>
            </div>
            {twoMaterials && (
              <div className="flex flex-col gap-[12px]">
                <div className="text-[16px] font-medium leading-[22px] text-[#1E1324]">Материал столешницы</div>
                <div className="grid grid-cols-2 gap-[5px]">
                  {materials.map((mat, mi) => {
                    const isAct = mi === draftMaterial;
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setDraftMaterial(mi)}
                        aria-pressed={isAct}
                        className={'h-[44px] px-[14px] rounded-[14px] text-[14px] font-medium text-left transition ' + (isAct ? 'bg-[#35233B] text-white' : 'bg-white text-[#3F2B46] hover:bg-[#FCFBFE]')}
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
        <div className="px-[30px] py-[20px] shrink-0 flex flex-wrap items-center gap-[16px] bg-white">
          <div className="flex items-center gap-[12px] min-w-0">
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
            <button type="button" onClick={() => { onApply(draftDecor, draftMaterial); onClose(); }} className="h-[44px] px-[28px] rounded-full bg-[#6B3CF5] text-[14px] font-medium leading-[20px] text-white hover:bg-[#5B2EE6] transition">Применить</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
