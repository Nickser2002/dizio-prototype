import React, { useState } from 'react';
import { PRODUCTS, MANAGER_PROFILE, formatPrice } from '../data/dizioData';
import * as Solar from '../components/SolarIcons';

/**
 * Страница «Дизайнерам» для Спринта 1 (по референсу Артура: Boca Designers / boca.su)
 * Сначала: прямое обращение к дизайнеру, партнёрский оффер и условия сотрудничества.
 * Затем: понятный порядок взаимодействия (4 шага) и быстрый доступ к 3D-моделям и образцам (без тяжёлого 3D-редактора).
 */
export default function DesignersPage({
  onNavigate,
  onOpenManager,
  onToast,
}) {
  const [catFilter, setCatFilter] = useState('Все');
  const [partnerName, setPartnerName] = useState('');
  const [partnerContact, setPartnerContact] = useState('');
  const [partnerStudio, setPartnerStudio] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [sent, setSent] = useState(false);

  const cats = ['Все', 'Кресла', 'Стулья', 'Диваны', 'Столы'];
  const modelsFor3d =
    catFilter === 'Все'
      ? PRODUCTS.filter((p) => p.has3d).slice(0, 8)
      : PRODUCTS.filter((p) => p.has3d && p.category === catFilter);

  return (
    <div className="dizio-container pt-6 pb-14 space-y-16 animate-fade-up">
      {/* 01 · ОФФЕР И ОБРАЩЕНИЕ К ДИЗАЙНЕРУ / АРХИТЕКТОРУ */}
      <section className="px-[0.625rem]">
        <div className="px-4 pb-4 text-[0.75rem] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46]"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Дизайнерам</span>
        </div>

        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-[1fr_28.75rem] gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[0.7188rem] font-medium text-[#6B3CF5]">
              <span>Партнёрская программа Dizio Designers</span>
            </div>

            <h1 className="mt-4 text-[2.125rem] sm:text-[2.625rem] font-medium leading-[1.12] tracking-[-0.02em] text-[#3F2B46]">
              Ведём проекты ресторанов, кафе и отелей вместе с дизайнером
            </h1>

            <p className="mt-4 text-[0.9375rem] leading-[1.52] text-[#69576F] max-w-[36.25rem]">
              Закрепляем проект за вами на 90&nbsp;дней, выплачиваем прозрачное агентское вознаграждение по договору и берём на себя образцы, расчёты, чертежи и поставку в зал.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('partner-join-form');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-full bg-[#6B3CF5] px-7 py-3.5 text-[0.8438rem] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Стать партнёром
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: 'Обсудить проект дизайнера',
                    subtitle: 'Оставьте телефон — менеджер Максим пришлёт условия и смету по вашей визуализации.',
                    withFile: true,
                  })
                }
                className="rounded-full bg-white px-6 py-3.5 text-[0.8438rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
              >
                Прислать проект на расчёт
              </button>
            </div>
          </div>

          <div className="relative h-[20rem] sm:h-[22.5rem] rounded-[1.25rem] overflow-hidden bg-[#3F2B46]">
            <img
              src="./images/chair-walnut-bistro.jpg"
              alt="Стул Dizio из массива бука в интерьере"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#150A19]/75 via-transparent to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 text-white">
              <div className="text-[0.75rem] text-white/80">Совместная реализация залов</div>
              <div className="mt-0.5 text-[1rem] font-medium">
                От вашей 3D-визуализации — до расстановки мебели к открытию
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · УСЛОВИЯ СОТРУДНИЧЕСТВА (КАК МЫ РАБОТАЕМ С ВАМИ) */}
      <section className="px-[0.625rem]">
        <div className="px-3 pb-7">
          <h2 className="text-[1.75rem] sm:text-[2rem] font-medium text-[#3F2B46]">
            Условия сотрудничества
          </h2>
          <p className="mt-1.5 text-[0.875rem] text-[#69576F]">
            Прозрачные правила партнёрства — даже если заказчик потом оплачивает счёт напрямую.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[0.75rem]">
          {[
            {
              num: '01',
              badge: 'Фиксация 90 дней',
              title: 'Агентское вознаграждение и защита проекта',
              desc: 'Фиксируем заведение за вами в день первого обращения по названию или адресу объекта. Выплачиваем агентский процент официально по партнёрскому договору сразу после оплаты заказа клиентом.',
            },
            {
              num: '02',
              badge: 'Один менеджер',
              title: 'Адаптация размеров и выкрасов под ваш рендер',
              desc: 'Подгоняем длину и радиус диванов под планировку, присылаем живые образцы тканей и выкрасы массива бука курьером в вашу студию или сразу на встречу с заказчиком.',
            },
            {
              num: '03',
              badge: 'Публикация бюро',
              title: 'Съёмка открытого зала и ваше имя в кейсе',
              desc: 'Не обходим дизайнера и помогаем расти: после открытия заведения организуем совместную фотосъёмку и указываем вас и вашу студию автором проекта на всех площадках Dizio.',
            },
          ].map((card) => (
            <div
              key={card.num}
              className="rounded-[1.5rem] bg-white p-7 flex flex-col justify-between min-h-[16.25rem]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[0.75rem] font-medium text-[#9C90A2] tabular-nums">
                    {card.num}
                  </span>
                  <span className="rounded-full bg-[#EDE7F5] px-3 py-1 text-[0.6875rem] font-medium text-[#3F2B46]">
                    {card.badge}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.1875rem] font-medium leading-[1.28] text-[#3F2B46]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[0.8438rem] leading-[1.5] text-[#69576F]">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · КАК СТРОИТСЯ ВЗАИМОДЕЙСТВИЕ ПО ПРОЕКТУ (4 ШАГА) */}
      <section className="px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#3F2B46] p-7 sm:p-10 text-white">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
            <div>
              <h2 className="text-[1.625rem] sm:text-[1.875rem] font-medium">
                Как мы взаимодействуем на проекте
              </h2>
              <p className="mt-1.5 text-[0.8438rem] text-[#D3CED6]">
                Снимаем с вас рутину по сметам, согласованию выкрасов и контролю отгрузки.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              [
                'Шаг 1',
                'Регистрация проекта',
                'Присылаете рендер, план расстановки или список позиций. Закрепляем объект за вами на 90 дней.',
              ],
              [
                'Шаг 2',
                'Смета в 2–3 вариантах бюджета',
                'За 1 рабочий день собираем КП с фото и ценами в разных категориях ткани, чтобы легко защитить бюджет перед инвестором.',
              ],
              [
                'Шаг 3',
                'Живые образцы в студию',
                'Отправляем палетки тканей и выкрасы массива бука. При необходимости изготавливаем пилотный образец кресла.',
              ],
              [
                'Шаг 4',
                'Поставка и выплата бонуса',
                'Заказчик оплачивает счёт с НДС напрямую фабрике — мы выплачиваем ваше вознаграждение и сдаём мебель точно к открытию.',
              ],
            ].map(([step, title, text]) => (
              <div key={step} className="rounded-[1.25rem] bg-white/10 p-5">
                <div className="text-[0.7188rem] font-medium text-[#EDE7F5]">{step}</div>
                <div className="mt-2 text-[1rem] font-medium text-white leading-[1.3]">
                  {title}
                </div>
                <p className="mt-2 text-[0.7813rem] leading-[1.48] text-[#D3CED6]/90">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · БЫСТРОЕ СКАЧИВАНИЕ 3D-МОДЕЛЕЙ И ЧЕРТЕЖЕЙ (БЕЗ РЕГИСТРАЦИИ) */}
      <section className="px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-6 sm:p-9">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <h2 className="text-[1.625rem] sm:text-[1.875rem] font-medium text-[#3F2B46]">
                3D-модели и техпаспорта для ваших сцен
              </h2>
              <p className="mt-1.5 text-[0.8438rem] text-[#69576F]">
                Точные модели 1:1 для 3ds Max (Corona / V-Ray) и OBJ в открытом доступе без регистрации.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onToast &&
                onToast('Полный архив 3D-моделей Dizio (3ds Max + OBJ + PDF) скачивается')
              }
              className="rounded-full bg-[#3F2B46] px-5 py-3 text-[0.7813rem] font-medium text-white hover:bg-[#2d1d33] transition flex items-center gap-2"
            >
              <Solar.Download className="w-4 h-4" />
              <span>Скачать всю базу 3D одним архивом (ZIP)</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pb-5">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`rounded-full px-3.5 py-1.5 text-[0.7813rem] font-medium transition ${
                  catFilter === c
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-white text-[#3F2B46] hover:bg-[#EDE7F5]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {modelsFor3d.map((m) => (
              <div
                key={m.id}
                className="rounded-[1.25rem] bg-white p-4 flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'product', productId: m.id })}
                    className="h-[9.375rem] w-full rounded-[0.875rem] bg-[#F6F4F9] overflow-hidden flex items-center justify-center"
                  >
                    <img
                      src={m.image}
                      alt={m.name}
                      className={
                        m.mode === 'FILL'
                          ? 'w-full h-full object-cover'
                          : 'w-[7.5rem] h-[7.5rem] object-contain'
                      }
                    />
                  </button>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-[0.9063rem] font-medium text-[#3F2B46]">{m.name}</span>
                    <span className="text-[0.75rem] text-[#69576F] tabular-nums">
                      {formatPrice(m.prices[1])}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[0.7188rem] text-[#9C90A2] tabular-nums">
                    {m.dims}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 hairline-t flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      onToast && onToast(`3D-архив «${m.name}» (max / obj) скачивается`)
                    }
                    className="flex-1 rounded-full bg-[#F6F4F9] py-2 text-[0.7188rem] font-medium text-[#3F2B46] hover:bg-[#6B3CF5] hover:text-white transition flex items-center justify-center gap-1"
                  >
                    <Solar.Download className="w-3.5 h-3.5" />
                    <span>3ds Max / OBJ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onToast && onToast(`Техпаспорт PDF «${m.name}» открыт`)
                    }
                    className="rounded-full bg-[#F6F4F9] px-3 py-2 text-[0.7188rem] font-medium text-[#69576F] hover:text-[#3F2B46] transition"
                  >
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · АНКЕТА ПАРТНЁРА И ЗАКАЗ ОБРАЗЦОВ В СТУДИЮ */}
      <section id="partner-join-form" className="px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-[1fr_27.5rem] gap-8 items-center">
          <div>
            <h2 className="text-[1.75rem] sm:text-[2rem] font-medium leading-[1.18] text-[#3F2B46]">
              Присоединиться к партнёрской программе
            </h2>
            <p className="mt-2.5 text-[0.9063rem] leading-[1.52] text-[#69576F] max-w-[35rem]">
              Оставьте контакт — менеджер {MANAGER_PROFILE.name} пришлёт партнёрский договор с условиями вознаграждения, закрепит за вами текущий объект и отправит образцы тканей и бука в вашу студию.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.8125rem] text-[#3F2B46]">
              <a
                href={MANAGER_PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-white px-5 py-2.5 font-medium hover:bg-[#EDE7F5] transition flex items-center gap-2"
              >
                <Solar.Telegram className="w-4 h-4 text-[#6B3CF5]" />
                <span>Написать напрямую в Telegram ({MANAGER_PROFILE.telegram})</span>
              </a>
              <span className="text-[#69576F] tabular-nums">{MANAGER_PROFILE.phone}</span>
            </div>
          </div>

          {sent ? (
            <div className="rounded-[1.375rem] bg-white p-7 text-center animate-fade-up">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#EDE7F5] text-[#6B3CF5] flex items-center justify-center">
                <Solar.CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="mt-3.5 text-[1.1875rem] font-medium text-[#3F2B46]">
                Рады знакомству, {partnerName}
              </h3>
              <p className="mt-2 text-[0.8125rem] text-[#69576F]">
                {MANAGER_PROFILE.name} свяжется с вами, передаст партнёрские условия и уточнит адрес для отправки образцов.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!agreed) return;
                setSent(true);
                if (onToast) onToast('Заявка партнёра отправлена менеджеру Максиму');
              }}
              className="rounded-[1.375rem] bg-white p-6 space-y-3"
            >
              <div className="text-[1.0625rem] font-medium text-[#3F2B46]">
                Получить партнёрские условия и образцы
              </div>

              <input
                required
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="Ваше имя"
                className="w-full rounded-[0.875rem] bg-[#F6F4F9] px-4 py-3 text-[0.8438rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />

              <input
                type="text"
                value={partnerStudio}
                onChange={(e) => setPartnerStudio(e.target.value)}
                placeholder="Бюро / студия или город (необязательно)"
                className="w-full rounded-[0.875rem] bg-[#F6F4F9] px-4 py-3 text-[0.8438rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />

              <input
                required
                type="text"
                value={partnerContact}
                onChange={(e) => setPartnerContact(e.target.value)}
                placeholder="Телефон или @telegram"
                className="w-full rounded-[0.875rem] bg-[#F6F4F9] px-4 py-3 text-[0.8438rem] text-[#3F2B46] placeholder:text-[#9C90A2] outline-none"
              />

              <label className="pt-1 flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 accent-[#6B3CF5] w-4 h-4"
                />
                <span className="text-[0.7188rem] text-[#69576F]">
                  Согласен на обработку персональных данных
                </span>
              </label>

              <button
                type="submit"
                disabled={!agreed}
                className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[0.8438rem] font-medium text-white hover:bg-[#5c2ee8] disabled:opacity-50 transition"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
