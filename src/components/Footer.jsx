import React, { useState, useEffect } from 'react';
import { MANAGER_PROFILE } from '../data/dizioData';

// 5 композиций буквы D с мебелью из Figma (страница «Сайт» 1217:2: 1840:7161, 7160, 7159, 7174, 7190),
// экспортированных на единый прозрачный холст 1104×680 (552×340 @2x) с точным выравниванием буквы D по центру
const D_SHOWCASE_ITEMS = [
  {
    id: 'armchair-oak',
    name: 'Кресло с накладками из массива дуба',
    src: './images/footer/d-comp-1.webp',
  },
  {
    id: 'armchair-pong',
    name: 'Кресло Понг',
    src: './images/footer/d-comp-2.webp',
  },
  {
    id: 'armchair-toko',
    name: 'Кресло Токо',
    src: './images/footer/d-comp-3.webp',
  },
  {
    id: 'table-oval',
    name: 'Овальный стол с рифлёным подстольем',
    src: './images/footer/d-comp-4.webp',
  },
  {
    id: 'chair-tulip',
    name: 'Стул Тюльпан',
    src: './images/footer/d-comp-5.webp',
  },
];

/**
 * Актуальный тёмный архитектурный подвал сайта (#120A16, R24 сверху) по макету Figma 1776:2528:
 * - Архитектурная модульная сетка из тонких контуров #2A232D со скруглением 24px
 * - По центру — крупная буква D (#1B1121) с вписанной мебелью: 5 композиций буквы D с мебелью, вращающиеся вокруг вертикальной оси каждые 2 секунды
 * - Сверху: +7 (495) 142-88-40 · белый логотип DIZIO · project@dizio.ru
 * - 4 смысловые колонки: Каталог, Дизайнерам и B2B, Навигация, Документы и условия + 3 круглые кнопки соцсетей
 * - Нижняя полоса: Политика конфиденциальности, Обработка персональных данных, Настройки cookie, Карта сайта, Яндекс Карты / 2ГИС
 */
export default function Footer({ onNavigate, onOpenManager }) {
  const [flipStep, setFlipStep] = useState(0);
  const [manualTick, setManualTick] = useState(0);

  // Предзагрузка всех 5 композиций, чтобы при первом обороте не было мигания
  useEffect(() => {
    D_SHOWCASE_ITEMS.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
    });
  }, []);

  // Бесконечный 3D-оборот вокруг вертикальной оси Y каждые 2 секунды (2000 мс)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setFlipStep((prev) => prev + 1);
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [manualTick]);

  const handleManualFlip = () => {
    setFlipStep((prev) => prev + 1);
    setManualTick((prev) => prev + 1);
  };

  const count = D_SHOWCASE_ITEMS.length;
  const isEven = flipStep % 2 === 0;
  const frontItem = D_SHOWCASE_ITEMS[(isEven ? flipStep : flipStep - 1) % count];
  const backItem =
    D_SHOWCASE_ITEMS[(isEven ? (flipStep === 0 ? 1 : flipStep - 1) : flipStep) % count];

  const openInfoModal = (title, subtitle) => {
    if (onOpenManager) {
      onOpenManager({ title, subtitle });
    }
  };

  return (
    <footer
      id="section-footer"
      className="mt-[7.5rem] w-full rounded-t-[1.5rem] bg-[#120A16] text-white overflow-hidden relative"
    >
      <div className="relative mx-auto w-full max-w-[92rem]">
        {/* Декоративные архитектурные контуры #2A232D со скруглением R24 (как в Figma 1776:2573..2577) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0"
        >
          {/* Верхний левый угловой контур */}
          <div className="absolute -left-[1.5rem] -top-[1.5rem] right-[70.8333%] h-[10.9375rem] rounded-br-[1.5rem] border-r border-b border-[#2A232D]" />
          {/* Верхний правый угловой контур */}
          <div className="absolute left-[70.9028%] -right-[1.5rem] -top-[1.5rem] h-[10.9375rem] rounded-bl-[1.5rem] border-l border-b border-[#2A232D]" />
          {/* Нижний левый угловой контур */}
          <div className="absolute -left-[1.5rem] -bottom-[1.5rem] right-[70.8333%] h-[11rem] rounded-tr-[1.5rem] border-r border-t border-[#2A232D]" />
          {/* Нижний правый угловой контур */}
          <div className="absolute left-[70.9028%] -right-[1.5rem] -bottom-[1.5rem] h-[11rem] rounded-tl-[1.5rem] border-l border-t border-[#2A232D]" />
        </div>

        {/* 1. ВЕРХНИЙ ЯРУС (151px): Телефон · Белый логотип DIZIO · Почта */}
        <div className="relative z-10 px-6 lg:px-[2.5rem] h-auto py-8 lg:py-0 lg:h-[9.4375rem] flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#2A232D] lg:border-b-0">
          <a
            href={`tel:${MANAGER_PROFILE.phone.replace(/[^+\d]/g, '')}`}
            className="text-[1.25rem] sm:text-[1.5rem] font-medium leading-none text-white hover:text-[#A888FF] transition tabular-nums"
          >
            {MANAGER_PROFILE.phone}
          </a>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            aria-label="На главную Dizio"
            className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex items-center justify-center hover:opacity-85 transition"
          >
            <img
              src="./images/footer/dizio-logo-white.svg"
              alt="DIZIO"
              width="104"
              height="26"
              className="h-[1.625rem] w-auto block"
            />
          </button>

          <a
            href={`mailto:${MANAGER_PROFILE.email}`}
            className="text-[1.25rem] sm:text-[1.5rem] font-medium leading-none text-white hover:text-[#A888FF] transition"
          >
            {MANAGER_PROFILE.email}
          </a>
        </div>

        {/* 2. ЦЕНТРАЛЬНЫЙ ЯРУС (572px): Левые колонки · Центральный бокс с лупом 3 букв D · Правые колонки и соцсети */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[29.1667%_41.7361%_29.0972%] items-stretch">
          {/* Левое крыло: Каталог + Дизайнерам и B2B */}
          <div className="px-6 py-8 lg:pl-[2.5rem] lg:pr-6 lg:pt-[2.5rem] lg:pb-[2.5rem] flex flex-col justify-between gap-10">
            <div>
              <div className="text-[1rem] font-medium text-white">Каталог</div>
              <ul className="mt-[1.875rem] space-y-[0.9375rem] text-[0.75rem] text-[#A397AA]">
                {[
                  ['Кресла и полукресла', { page: 'catalog', category: 'Кресла' }],
                  ['Стулья и барные', { page: 'catalog', category: 'Стулья' }],
                  ['Диваны', { page: 'catalog', category: 'Диваны' }],
                  ['Столы', { page: 'catalog', category: 'Столы' }],
                  ['Подстолья и столешницы', { page: 'catalog', category: 'Столы' }],
                  ['Готовые подборки', { page: 'home', hash: 'section-sets' }],
                  ['Мебель на заказ', { page: 'home', hash: 'section-custom' }],
                ].map(([lbl, dest]) => (
                  <li key={lbl}>
                    <button
                      type="button"
                      onClick={() => onNavigate(dest)}
                      className="hover:text-white transition text-left"
                    >
                      {lbl}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[1rem] font-medium text-white">
                Дизайнерам и B2B
              </div>
              <ul className="mt-[1.875rem] space-y-[0.875rem] text-[0.75rem] text-[#A397AA]">
                {[
                  ['3D-модели мебели (max / obj)', () => onNavigate({ page: 'catalog', category: 'Все' })],
                  ['Техпаспорта и чертежи (PDF)', () => onNavigate({ page: 'catalog', category: 'Все' })],
                  [
                    'Бокс образцов тканей и бука',
                    () =>
                      openInfoModal(
                        'Заказать бокс образцов тканей и бука',
                        'Отправим веер тканей Easy Clean и выкрасы массива курьером в ваше бюро.'
                      ),
                  ],
                  ['Условия для дизайнеров (10%)', () => onNavigate({ page: 'home', hash: 'section-designers' })],
                  [
                    'Расчёт по проекту за 1 день',
                    () =>
                      openInfoModal(
                        'Расчёт комплектации за 1 день',
                        'Пришлите спецификацию, визуализацию или план рассадки зала.'
                      ),
                  ],
                  ['Индивидуальные размеры', () => onNavigate({ page: 'home', hash: 'section-custom' })],
                ].map(([lbl, fn]) => (
                  <li key={lbl}>
                    <button
                      type="button"
                      onClick={fn}
                      className="hover:text-white transition text-left"
                    >
                      {lbl}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Центральная витрина (601 × 572, R24 border #2A232D): 5 композиций буквы D с 3D-вращением вокруг оси Y каждые 2 секунды */}
          <div className="mx-6 lg:mx-0 min-h-[22rem] sm:min-h-[26rem] lg:min-h-[35.75rem] rounded-[1.5rem] border border-[#2A232D] flex items-center justify-center relative overflow-hidden">
            <button
              type="button"
              onClick={handleManualFlip}
              title="Нажмите, чтобы повернуть знак D к следующей модели"
              aria-label="Фирменный знак D с мебелью Dizio"
              style={{ perspective: '1100px' }}
              className="relative w-[13.5rem] h-[12.75rem] sm:w-[22.5rem] sm:h-[21.25rem] flex items-center justify-center select-none cursor-pointer focus:outline-none group"
            >
              {/* Внутренняя 3D-сцена шириной 153.3333% (552/360), чтобы вылет овального стола не обрезался, а ось вращения проходила строго через центр буквы D */}
              <div
                style={{
                  width: '153.3333%',
                  height: '100%',
                  transformStyle: 'preserve-3d',
                  WebkitTransformStyle: 'preserve-3d',
                  transform: `rotateY(${flipStep * 180}deg)`,
                  transition: 'transform 760ms cubic-bezier(0.45, 0.05, 0.25, 1)',
                  willChange: 'transform',
                }}
                className="relative shrink-0"
              >
                {/* Лицевая сторона (0deg) */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg) translateZ(1px)',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <img
                    src={frontItem.src}
                    alt={frontItem.name}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none select-none"
                  />
                </div>

                {/* Обратная сторона (180deg) — без зеркалирования при повороте */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg) translateZ(1px)',
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <img
                    src={backItem.src}
                    alt={backItem.name}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-contain pointer-events-none select-none"
                  />
                </div>
              </div>
            </button>
          </div>

          {/* Правое крыло: 3 вертикальных кружка соцсетей + Навигация + Документы и условия */}
          <div className="px-6 py-8 lg:pl-[2.5rem] lg:pr-[2.5rem] lg:pt-[2.5rem] lg:pb-[2.5rem] flex items-start justify-between gap-6">
            {/* Вертикальная колонка соцсетей (44×44, шаг 5px) */}
            <div className="flex flex-row lg:flex-col items-center gap-[0.3125rem] shrink-0">
              <a
                href="https://vk.com"
                target="_blank"
                rel="noreferrer"
                aria-label="ВКонтакте"
                className="w-[2.75rem] h-[2.75rem] rounded-full bg-white/[0.04] hover:bg-white/[0.12] transition flex items-center justify-center"
              >
                <img
                  src="./images/footer/icon-vk.svg"
                  alt=""
                  width="18"
                  height="18"
                  className="block shrink-0"
                />
              </a>
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-[2.75rem] h-[2.75rem] rounded-full bg-white/[0.04] hover:bg-white/[0.12] transition flex items-center justify-center"
              >
                <img
                  src="./images/footer/icon-telegram.svg"
                  alt=""
                  width="16"
                  height="16"
                  className="block shrink-0"
                />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-[2.75rem] h-[2.75rem] rounded-full bg-white/[0.04] hover:bg-white/[0.12] transition flex items-center justify-center"
              >
                <img
                  src="./images/footer/icon-youtube.svg"
                  alt=""
                  width="16"
                  height="16"
                  className="block shrink-0"
                />
              </a>
            </div>

            {/* Правые колонки ссылок (выровнены по правому краю) */}
            <div className="flex flex-col justify-between items-end text-right gap-10 h-full ml-auto">
              <div>
                <div className="text-[1rem] font-medium text-white">
                  Навигация
                </div>
                <ul className="mt-[1.875rem] space-y-[0.9375rem] text-[0.75rem] text-[#A397AA]">
                  {[
                    ['О компании и производстве', { page: 'home', hash: 'section-faq' }],
                    ['Реализованные проекты', { page: 'projects' }],
                    ['Дизайнерам интерьера', { page: 'home', hash: 'section-designers' }],
                    ['Как проходит заказ', { page: 'home', hash: 'section-sets' }],
                    ['Доставка и сборка', { page: 'home', hash: 'section-faq' }],
                    ['Частые вопросы', { page: 'home', hash: 'section-faq' }],
                    ['Корзина', { page: 'cart' }],
                  ].map(([lbl, dest]) => (
                    <li key={lbl}>
                      <button
                        type="button"
                        onClick={() => onNavigate(dest)}
                        className="hover:text-white transition text-right"
                      >
                        {lbl}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[1rem] font-medium text-white">
                  Документы и условия
                </div>
                <ul className="mt-[1.875rem] space-y-[0.875rem] text-[0.75rem] text-[#A397AA]">
                  {[
                    'Способы оплаты (с НДС / без НДС)',
                    'Договор поставки и ЭДО',
                    'Гарантия 3 года по договору',
                    'Декларации и сертификаты',
                    'Правила эксплуатации мебели',
                    'Реквизиты юрлица',
                  ].map((lbl) => (
                    <li key={lbl}>
                      <button
                        type="button"
                        onClick={() =>
                          openInfoModal(
                            lbl,
                            'Пришлём шаблон договора поставки, реквизиты ООО «МЕБЕЛЬ-С» и сертификаты в Telegram или на почту.'
                          )
                        }
                        className="hover:text-white transition text-right"
                      >
                        {lbl}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 3. НИЖНИЙ ЯРУС (152px): Копирайт · Юр. ссылки · Режим работы, Яндекс Карты и 2ГИС */}
        <div className="relative z-10 px-6 py-8 lg:px-0 lg:py-0 lg:h-[9.5rem] grid grid-cols-1 lg:grid-cols-[29.1667%_41.7361%_29.0972%] items-center gap-6 lg:gap-0 border-t border-[#2A232D] lg:border-t-0">
          {/* Левый нижний блок */}
          <div className="lg:pl-[2.5rem] lg:pr-4 text-[0.75rem] leading-[1.125rem] text-[#6F6278]">
            <div>Dizio — производство контрактной мебели HoReCa</div>
            <div>Все права защищены · Россия и СНГ</div>
          </div>

          {/* Центральный блок юридических ссылок */}
          <div className="flex flex-col items-start lg:items-center gap-[0.875rem] text-[0.75rem]">
            <div className="flex flex-wrap items-center gap-5 text-[#A397AA]">
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  openInfoModal(
                    'Политика конфиденциальности',
                    'Персональные данные обрабатываются ООО «МЕБЕЛЬ-С» строго в соответствии с 152-ФЗ.'
                  );
                }}
                className="underline underline-offset-4 hover:text-white transition"
              >
                Политика конфиденциальности
              </a>
              <a
                href="#personal-data"
                onClick={(e) => {
                  e.preventDefault();
                  openInfoModal(
                    'Обработка персональных данных',
                    'Используем контактные данные только для расчёта вашего заказа и связи с менеджером.'
                  );
                }}
                className="underline underline-offset-4 hover:text-white transition"
              >
                Обработка персональных данных
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[#6F6278]">
              <a
                href="#cookies"
                onClick={(e) => e.preventDefault()}
                className="underline underline-offset-4 hover:text-[#A397AA] transition"
              >
                Настройки cookie
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="underline underline-offset-4 hover:text-[#A397AA] transition"
              >
                Карта сайта
              </button>
            </div>
          </div>

          {/* Правый нижний блок: Режим работы + Яндекс Карты / 2ГИС / © 2026 Dizio */}
          <div className="lg:pl-[2.5rem] lg:pr-[2.5rem] flex items-end justify-between gap-4 text-[0.75rem]">
            <div className="leading-[1.125rem] text-[#6F6278] max-w-[12.75rem]">
              <div>Производство мебели для ресторанов, кафе и отелей</div>
              <div>Пн–Пт 9:00–19:00 · Доставка</div>
              <div>по РФ и СНГ · НДС 20% и ЭДО</div>
            </div>

            <div className="text-right shrink-0">
              <div className="flex flex-col items-end gap-1.5 text-[#A397AA]">
                <a
                  href="https://yandex.ru/maps"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  Яндекс Карты ↗
                </a>
                <a
                  href="https://2gis.ru"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition"
                >
                  2ГИС ↗
                </a>
              </div>
              <div className="mt-3 leading-[1.125rem] text-[#6F6278]">
                © 2026 Dizio
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
