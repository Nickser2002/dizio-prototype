import React, { useState, useRef, useEffect } from 'react';
import { MANAGER_PROFILE } from '../data/dizioData';
import { Paperclip as SolarPaperclip, Close as SolarClose } from './SolarIcons';

const CHANNEL_OPTIONS = [
  { value: 'phone', label: 'Позвонить по телефону' },
  { value: 'telegram', label: 'Написать в Telegram' },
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
  initialChannel = 'phone',
  submitLabel = 'Связаться с менеджером',
  withFile = false,
  title = null,
  subtitle = null,
  compactTitle = 'Отправить на расчёт',
  onClose,
  onToast,
  onSubmitSuccess,
}) {
  const [name, setName] = useState('');
  const [phoneFormatted, setPhoneFormatted] = useState('');
  const [channel, setChannel] = useState(
    initialChannel === 'telegram' ? 'telegram' : 'phone'
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [tgContact, setTgContact] = useState('');
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const isTelegram = channel === 'telegram';

  // При выборе Telegram контакт может быть @username или номером телефона
  const handleTgContactChange = (raw) => {
    const v = String(raw || '');
    if (/^[\d\s()+-]*$/.test(v) && /\d/.test(v)) {
      setTgContact(formatRuPhoneInput(v));
    } else {
      setTgContact(v.replace(/^\s+/, ''));
    }
  };
  const tgIsPhone = /^[\d\s()+-]*$/.test(tgContact) && /\d/.test(tgContact);
  const contactValue = isTelegram
    ? tgIsPhone
      ? `+7 ${tgContact}`
      : tgContact.trim()
        ? tgContact.trim().startsWith('@') || /^\+?\d/.test(tgContact.trim())
          ? tgContact.trim()
          : `@${tgContact.trim()}`
        : ''
    : phoneFormatted
      ? `+7 ${phoneFormatted}`
      : '';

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
  const pillText = isCart ? 'text-[14px]' : 'text-[16px]';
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

    const fullPhone = contactValue || '+7';
    if (onSubmitSuccess) {
      onSubmitSuccess({
        name: name.trim(),
        phone: fullPhone,
        channel,
        fileName: file ? file.name : null,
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
    : 'relative w-full h-full lg:min-h-[38.75rem] rounded-[1.5rem] bg-[#F6F4F9] pt-[1.75rem] px-[1.75rem] pb-[2.125rem]';

  if (submitted && !isModal) {
    return (
      <div className={outerClass}>
        <div className="py-10 flex flex-col items-start gap-4">
          <span className="inline-flex h-[1.875rem] items-center rounded-full bg-white px-3.5 text-[12px] font-medium text-[#6B3CF5]">
            Заявка принята
          </span>
          <h3 className="text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-[#3F2B46]">
            Свяжемся с вами в течение 15 минут
          </h3>
          <p className="text-[14px] leading-[1.5] text-[#69576F]">
            {name ? `${name}, менеджер ` : 'Менеджер '}
            {MANAGER_PROFILE.name}{' '}
            {channel === 'telegram' ? 'напишет в Telegram' : 'перезвонит'}{' '}
            <span className="font-medium text-[#3F2B46] tabular-nums">
              {contactValue}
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
            className="mt-2 h-[3rem] rounded-full bg-white px-5 text-[14px] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition-colors duration-200"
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
        isCart ? 'gap-[1.125rem]' : isModal ? 'gap-[1.875rem]' : 'gap-[1.875rem] lg:justify-between'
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
        <div className="text-[14px] font-medium leading-[1.3] text-[#3F2B46]">
          {compactTitle}
        </div>
      ) : (
        <div className="flex flex-col gap-[1.25rem]">
          <h3
            className={`text-[40px] font-medium leading-[1.2] tracking-[-0.02em] text-[#3F2B46] ${
              isModal ? 'pr-12' : ''
            }`}
          >
            {title ? (
              title
            ) : (
              <>
                Связаться
                <br />с менеджером
              </>
            )}
          </h3>
          <p className="text-[12px] font-normal leading-[1.125rem] text-[#69576F]">
            {subtitle ? (
              subtitle
            ) : (
              <>
                Ответим в Telegram или перезвоним
                <br />в течение 15 минут в рабочее время
              </>
            )}
          </p>
        </div>
      )}

      {/* 3 поля ввода: Имя, +7 (000) 000-00-00 — Способ связи */}
      <div
        className={`flex flex-col ${
          isModal ? 'gap-[0.625rem]' : isCart ? 'gap-[0.625rem]' : 'gap-[0.75rem]'
        } w-full`}
      >
        {/* 1. Поле, Имя */}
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

        {/* 2. Поле, Контакт: телефон при звонке, @username или телефон при Telegram */}
        {isTelegram ? (
          <div
            onClick={() => phoneInputRef.current?.focus()}
            className={`${pillBg} ${pillHeight} w-full rounded-full px-[1.25rem] flex items-center cursor-text focus-within:ring-2 focus-within:ring-[#6B3CF5]/30 transition`}
          >
            <input
              ref={phoneInputRef}
              type="text"
              required
              autoComplete="off"
              value={tgIsPhone && tgContact ? `+7 ${tgContact}` : tgContact}
              onChange={(e) => handleTgContactChange(e.target.value.replace(/^\+7\s?/, ''))}
              placeholder="@username или +7 (000) 000-00-00"
              title="Укажите @username в Telegram или номер телефона"
              className={`w-full bg-transparent ${pillText} font-normal text-[#3F2B46] placeholder:text-[#9C90A2] outline-none`}
            />
          </div>
        ) : (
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
        )}

        {/* 3. Поле, Способ связи */}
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
                    className={`w-full rounded-[0.875rem] px-3.5 py-2.5 text-left text-[14px] flex items-center justify-between transition-colors duration-150 ${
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
        {/* 4. Прикрепление файла (необязательно), например «Прислать фото или проект» */}
        {withFile && (
          <div className="w-full">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.dwg,.dxf,.zip,.rar,.3ds,.max,.obj,.fbx,.skp,.doc,.docx,.xls,.xlsx"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files && e.target.files[0];
                if (f) setFile(f);
              }}
            />
            {file ? (
              <div
                className={`${pillBg} min-h-[3.375rem] w-full rounded-full pl-[1.25rem] pr-[0.5rem] py-[0.375rem] flex items-center justify-between gap-3`}
              >
                <span className="flex items-center gap-[0.625rem] min-w-0">
                  <SolarPaperclip className="w-[1.125rem] h-[1.125rem] shrink-0 text-[#6B3CF5]" />
                  <span className="text-[14px] text-[#3F2B46] truncate" title={file.name}>
                    {file.name}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  aria-label="Убрать прикреплённый файл"
                  className={`w-[2.5rem] h-[2.5rem] rounded-full ${isModal ? 'bg-white' : 'bg-[#F6F4F9]'} hover:bg-[#3F2B46] hover:text-white text-[#69576F] transition-colors duration-200 flex items-center justify-center shrink-0`}
                >
                  <SolarClose className="w-[0.875rem] h-[0.875rem]" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`${pillBg} min-h-[3.375rem] w-full rounded-full px-[1.25rem] flex items-center gap-[0.625rem] text-left hover:text-[#6B3CF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B3CF5]/30 transition`}
              >
                <SolarPaperclip className="w-[1.125rem] h-[1.125rem] shrink-0 text-[#6B3CF5]" />
                <span className="text-[14px] font-normal text-[#69576F] truncate">
                  Прикрепить фото, чертёж, 3D или PDF
                </span>
                <span className="ml-auto text-[12px] text-[#9C90A2] shrink-0">необязательно</span>
              </button>
            )}
          </div>
        )}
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
        <div className="text-[12px] font-normal leading-[1.0625rem] text-[#69576F]">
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
          className="h-[3.375rem] w-full rounded-full bg-[#6B3CF5] px-5 text-[14px] font-medium text-white hover:bg-[#5b2ee6] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {submitLabel}
        </button>

        <p
          className={`text-[12px] font-normal leading-[1.0625rem] text-[#9C90A2] ${
            isModal || isCart ? 'text-left' : 'text-left lg:text-center'
          }`}
        >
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
