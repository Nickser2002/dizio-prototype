import React, { useState, useRef, useEffect } from 'react';
import { MANAGER_PROFILE } from '../data/dizioData';

const CHANNEL_OPTIONS = [
  { value: 'telegram', label: 'Написать в Telegram' },
  { value: 'phone', label: 'Позвонить по телефону' },
];

export function formatRuPhoneInput(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))) {
    digits = digits.slice(1);
  } else if (digits.length > 10 && digits.startsWith('7')) {
    digits = digits.slice(1, 11);
  } else {
    digits = digits.slice(0, 10);
  }

  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  if (digits.length <= 8) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 8)}-${digits.slice(8, 10)}`;
}

/**
 * Актуальная универсальная форма связи с менеджером (по макетам Figma 1654:674 и 1713:960):
 * - variant="modal": белая карточка 468px с кнопкой закрытия 44×44 и пиллами #F6F4F9 (65px)
 * - variant="inline": карточка #F6F4F9 464px с белыми пиллами (65px) для блока на странице
 * - variant="cart": встроенная форма «Отправить на расчёт» в правой колонке корзины с белыми пиллами
 */
export default function UniversalLeadForm({
  variant = 'modal', // 'modal' | 'inline' | 'cart'
  initialChannel = 'telegram',
  submitLabel = 'Связаться с менеджером',
  compactTitle = 'Отправить на расчёт',
  onClose,
  onToast,
  onSubmitSuccess,
}) {
  const [name, setName] = useState('');
  const [phoneFormatted, setPhoneFormatted] = useState('');
  const [channel, setChannel] = useState(
    initialChannel === 'phone' ? 'phone' : 'telegram'
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const phoneInputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  const isModal = variant === 'modal';
  const isCart = variant === 'cart';
  const pillBg = isModal ? 'bg-[#F6F4F9]' : 'bg-white';
  const pillHeight = isCart ? 'h-[3.375rem]' : 'h-[4.0625rem]'; // 54px в узкой корзине, 65px в модалке и блоке
  const pillText = isCart ? 'text-[0.875rem]' : 'text-[1rem]';
  const selectedOption =
    CHANNEL_OPTIONS.find((opt) => opt.value === channel) || CHANNEL_OPTIONS[0];

  const handlePolicyClick = (e, docLabel) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToast) {
      onToast(`${docLabel} — документ ООО «МЕБЕЛЬ-С» (152-ФЗ)`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;

    const fullPhone = phoneFormatted ? `+7 ${phoneFormatted}` : '+7';
    if (onSubmitSuccess) {
      onSubmitSuccess({
        name: name.trim(),
        phone: fullPhone,
        channel,
      });
      return;
    }

    if (onToast) {
      onToast(
        `Заявка отправлена — ${MANAGER_PROFILE.name} свяжется с вами (${
          channel === 'telegram' ? 'в Telegram' : 'по телефону'
        })`
      );
    }

    if (isModal && onClose) {
      onClose();
    } else {
      setSubmitted(true);
    }
  };

  const outerClass = isModal
    ? 'relative w-full max-w-[29.25rem] rounded-[1.5rem] bg-white border border-[#EFEBF3] p-[1.5rem] shadow-2xl animate-fade-up'
    : isCart
    ? 'relative w-full rounded-[1.5rem] bg-[#F6F4F9] p-[1.25rem]'
    : 'relative w-full rounded-[1.5rem] bg-[#F6F4F9] border border-[#EFEBF3] p-[1.5rem]';

  if (submitted && !isModal) {
    return (
      <div className={outerClass}>
        <div className="py-10 flex flex-col items-start gap-4">
          <span className="inline-flex h-[1.875rem] items-center rounded-full bg-white px-3.5 text-[0.75rem] font-medium text-[#6B3CF5]">
            Заявка принята
          </span>
          <h3 className="text-[1.75rem] font-medium leading-[1.2] tracking-[-0.02em] text-[#3F2B46]">
            Свяжемся с вами в течение 15 минут
          </h3>
          <p className="text-[0.8125rem] leading-[1.5] text-[#69576F]">
            {name ? `${name}, менеджер ` : 'Менеджер '}
            {MANAGER_PROFILE.name}{' '}
            {channel === 'telegram' ? 'напишет в Telegram' : 'перезвонит'} по номеру{' '}
            <span className="font-medium text-[#3F2B46] tabular-nums">
              +7 {phoneFormatted}
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setPhoneFormatted('');
            }}
            className="mt-2 h-[3rem] rounded-full bg-white px-5 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition-colors duration-200"
          >
            Отправить ещё одну заявку
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`${outerClass} flex flex-col ${
        isCart ? 'gap-[1.125rem]' : 'gap-[1.875rem]'
      }`}
    >
      {/* Кнопка закрытия 44×44 (только в поп-апе 1654:674) */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
          className="group absolute top-[1.25rem] right-[1.25rem] w-[2.75rem] h-[2.75rem] rounded-full bg-[#F6F4F9] hover:bg-[#6B3CF5] transition-colors duration-200 flex items-center justify-center"
        >
          <img
            src="./images/icons/form-close.svg"
            alt=""
            width="16"
            height="16"
            className="block shrink-0 transition duration-200 group-hover:brightness-0 group-hover:invert"
          />
        </button>
      )}

      {/* Заголовок и подзаголовок */}
      {isCart ? (
        <div className="text-[0.875rem] font-medium leading-[1.3] text-[#3F2B46]">
          {compactTitle}
        </div>
      ) : (
        <div className="flex flex-col gap-[1.25rem]">
          <h3
            className={`text-[2rem] sm:text-[2.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[#3F2B46] ${
              isModal ? 'pr-12' : ''
            }`}
          >
            Связаться
            <br />с менеджером
          </h3>
          <p className="text-[0.75rem] font-normal leading-[1.125rem] text-[#69576F]">
            Ответим в Telegram или перезвоним
            <br />в течение 15 минут в рабочее время
          </p>
        </div>
      )}

      {/* 3 поля ввода: Имя · +7 (000) 000-00-00 · Способ связи */}
      <div
        className={`flex flex-col ${
          isModal ? 'gap-[0.625rem]' : isCart ? 'gap-[0.625rem]' : 'gap-[0.75rem]'
        } w-full`}
      >
        {/* 1. Поле · Имя */}
        <div
          className={`${pillBg} ${pillHeight} w-full rounded-full px-[1.25rem] flex items-center focus-within:ring-2 focus-within:ring-[#6B3CF5]/30 transition`}
        >
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Имя"
            className={`w-full bg-transparent ${pillText} font-normal text-[#3F2B46] placeholder:text-[#9C90A2] outline-none`}
          />
        </div>

        {/* 2. Поле · Телефон (+7 Medium #3F2B46 + маска (000) 000-00-00) */}
        <div
          onClick={() => phoneInputRef.current?.focus()}
          className={`${pillBg} ${pillHeight} w-full rounded-full px-[1.25rem] flex items-center gap-[0.375rem] cursor-text focus-within:ring-2 focus-within:ring-[#6B3CF5]/30 transition`}
        >
          <span
            className={`${pillText} font-medium text-[#3F2B46] select-none shrink-0`}
          >
            +7
          </span>
          <input
            ref={phoneInputRef}
            type="tel"
            required
            inputMode="tel"
            value={phoneFormatted}
            onChange={(e) => setPhoneFormatted(formatRuPhoneInput(e.target.value))}
            placeholder="(000) 000-00-00"
            pattern="\(\d{3}\)\s\d{3}-\d{2}-\d{2}"
            title="Введите 10 цифр номера телефона"
            className={`w-full bg-transparent ${pillText} font-normal text-[#3F2B46] placeholder:text-[#9C90A2] outline-none tabular-nums`}
          />
        </div>

        {/* 3. Поле · Способ связи */}
        <div ref={dropdownRef} className="relative w-full">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={dropdownOpen}
            className={`${pillBg} ${pillHeight} w-full rounded-full pl-[1.25rem] pr-[1.125rem] flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B3CF5]/30 transition`}
          >
            <span className={`${pillText} font-normal text-[#3F2B46] truncate`}>
              {selectedOption.label}
            </span>
            <img
              src="./images/icons/form-arrow-down.svg"
              alt=""
              width="18"
              height="18"
              className={`block shrink-0 transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {dropdownOpen && (
            <div
              role="listbox"
              className="absolute left-0 right-0 top-[calc(100%+0.375rem)] z-20 rounded-[1.25rem] bg-white border border-[#EFEBF3] p-1.5 shadow-[0_14px_34px_rgba(63,43,70,0.12)]"
            >
              {CHANNEL_OPTIONS.map((opt) => {
                const active = opt.value === channel;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      setChannel(opt.value);
                      setDropdownOpen(false);
                    }}
                    className={`w-full rounded-[0.875rem] px-3.5 py-2.5 text-left text-[0.9375rem] flex items-center justify-between transition-colors duration-150 ${
                      active
                        ? 'bg-[#F6F4F9] font-medium text-[#3F2B46]'
                        : 'text-[#69576F] hover:bg-[#FAF9FC] hover:text-[#3F2B46]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && (
                      <span className="w-2 h-2 rounded-full bg-[#6B3CF5] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Чекбокс 152-ФЗ (20×20, rounded 6px, #6B3CF5 + Solar Check 13×13) */}
      <div className="flex items-center gap-[0.75rem] w-full">
        <button
          type="button"
          role="checkbox"
          aria-checked={agreed}
          aria-label="Согласие на обработку персональных данных"
          onClick={() => setAgreed((v) => !v)}
          className={`w-[1.25rem] h-[1.25rem] rounded-[0.375rem] flex items-center justify-center shrink-0 transition-colors duration-150 ${
            agreed
              ? 'bg-[#6B3CF5]'
              : `${pillBg} border border-[#D3CED6] hover:border-[#6B3CF5]`
          }`}
        >
          {agreed && (
            <img
              src="./images/icons/form-check.svg"
              alt=""
              width="13"
              height="13"
              className="block shrink-0"
            />
          )}
        </button>
        <div className="text-[0.75rem] font-normal leading-[1.0625rem] text-[#69576F]">
          <span
            onClick={() => setAgreed((v) => !v)}
            className="cursor-pointer select-none"
          >
            Я даю{' '}
          </span>
          <a
            href="#personal-data-consent"
            onClick={(e) =>
              handlePolicyClick(e, 'Согласие на обработку персональных данных')
            }
            className="underline decoration-solid underline-offset-2 hover:text-[#3F2B46] transition"
          >
            согласие на обработку персональных данных
          </a>
        </div>
      </div>

      {/* Кнопка отправки (54px, #6B3CF5) и Политика конфиденциальности */}
      <div
        className={`flex flex-col ${
          isModal ? 'gap-[1.25rem]' : isCart ? 'gap-[0.75rem]' : 'gap-[1rem]'
        } w-full`}
      >
        <button
          type="submit"
          disabled={!agreed}
          className="h-[3.375rem] w-full rounded-full bg-[#6B3CF5] px-5 text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {submitLabel}
        </button>

        <p className="text-[0.75rem] font-normal leading-[1.0625rem] text-[#9C90A2] text-left">
          Как мы обрабатываем данные — в{' '}
          <a
            href="#privacy-policy"
            onClick={(e) => handlePolicyClick(e, 'Политика конфиденциальности')}
            className="text-[#69576F] underline decoration-solid underline-offset-2 hover:text-[#3F2B46] transition"
          >
            Политике конфиденциальности
          </a>
        </p>
      </div>
    </form>
  );
}
