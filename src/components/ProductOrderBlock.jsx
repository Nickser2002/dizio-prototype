import React from 'react';
import QtyInput from './QtyInput';
import { formatRub } from '../data/dizioData';

export const ORDER_QTY_PRESETS = [12, 24, 48, 96];

/**
 * Общий блок покупки партии для карточек товара (мягкая и корпусная мебель).
 * Считает итоговую сумму по единой формуле unitPrice * qty и адаптируется под 390 px.
 */
export default function ProductOrderBlock({
  qty,
  onQtyChange,
  unitPrice,
  selectedLabel,
  colorIndicator = null,
  onAddToCart,
  className = 'mt-4 flex-1',
  configClassName = 'mt-auto pt-6',
  buttonClassName = 'mt-5',
}) {
  const lineTotal = (Number(unitPrice) || 0) * qty;

  return (
    <div data-testid="order-block" className={`${className} flex flex-col rounded-[24px] bg-[#F6F4F9] p-4 sm:p-5`}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3 sm:h-11 sm:flex-nowrap sm:gap-0">
        <div className="w-[126px] h-10 sm:w-[152px] sm:h-11 rounded-full bg-white px-1 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => onQtyChange((q) => Math.max(1, q - 1))}
            aria-label="Уменьшить количество"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#EEEAF4] text-[#69576F] hover:bg-[#E2DCEE] transition-colors flex items-center justify-center text-[16px]"
          >
            −
          </button>
          <QtyInput value={qty} onCommit={onQtyChange} className="text-[#2F1E36]" />
          <button
            type="button"
            onClick={() => onQtyChange((q) => q + 1)}
            aria-label="Увеличить количество"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#6B3CF5] text-white hover:bg-[#5B2EE6] flex items-center justify-center text-[16px]"
          >
            +
          </button>
        </div>
        <div className="flex-1 min-w-0 grid grid-cols-4 gap-[4px] sm:flex-none sm:ml-[15px] sm:flex sm:items-center sm:gap-[5px]">
          {ORDER_QTY_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onQtyChange(preset)}
              className={
                'h-9 px-1 sm:px-0 sm:w-16 rounded-full text-[12px] sm:text-[14px] font-medium tabular-nums whitespace-nowrap transition ' +
                (qty === preset ? 'bg-[#35233B] text-white' : 'bg-white text-[#69576F] hover:text-[#2F1E36]')
              }
            >
              {preset} шт.
            </button>
          ))}
        </div>
        <div
          data-testid="line-total"
          className="w-full sm:w-auto sm:ml-auto text-[26px] leading-[32px] font-semibold text-[#2F1E36] tabular-nums"
        >
          {formatRub(lineTotal)}
        </div>
      </div>
      <div data-testid="selected-config" className={`${configClassName} flex items-center gap-2 text-[14px] leading-[18px] min-w-0`}>
        {colorIndicator}
        <span className="truncate">
          <span className="text-[#6E6A75]">Выбрано: </span>
          <span className="text-[#1F1B24] font-medium">{selectedLabel}</span>
        </span>
      </div>
      <button
        type="button"
        onClick={onAddToCart}
        className={`${buttonClassName} h-[52px] w-full rounded-full bg-[#6B3CF5] text-[14px] font-medium text-white hover:bg-[#5B2EE6] transition`}
      >
        Добавить в корзину
      </button>
    </div>
  );
}
