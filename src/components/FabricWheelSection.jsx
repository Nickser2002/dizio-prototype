import React, { useState } from 'react';
import { FABRIC_SWATCHES } from '../data/dizioData';

const TEXTURE_TABS = ['Все ткани', 'Букле', 'Велюр', 'Рогожка', 'Экокожа', 'Дерево и металл'];
const VENUE_FORMATS = ['Ресторан', 'Кафе', 'Отель', 'Офис'];

export default function FabricWheelSection({ onOpenSampleBox }) {
  const [activeTab, setActiveTab] = useState('Все ткани');
  const [activeSwatchId, setActiveSwatchId] = useState(4);
  const [venueFormat, setVenueFormat] = useState('Ресторан');

  const activeSwatch = FABRIC_SWATCHES.find((s) => s.id === activeSwatchId) || FABRIC_SWATCHES[3];

  return (
    <section id="section-fabrics" className="dizio-container px-[0.625rem]">
      {/* Header */}
      <div className="flex items-end justify-between px-4 pb-6">
        <div>
          <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
            06 · МАТЕРИАЛЫ И ОБРАЗЦЫ
          </div>
          <h2 className="mt-2 text-[1.875rem] font-medium leading-[1.22] text-[#3F2B46]">
            Ткани на 3+ года работы зала<br />
            и бесплатный сэмпл-бокс
          </h2>
        </div>

        <div className="max-w-[40.625rem]">
          <p className="text-[0.8125rem] leading-[1.45] text-[#69576F]">
            Мебель в заведениях двигают и чистят каждый день — подбираем износостойкие обивки, которые держат форму и цвет. А если в проекте своя ткань, изготовим в ней.
          </p>
          <div className="mt-4 flex items-center gap-5 text-[0.75rem]">
            {TEXTURE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  const firstMatch =
                    tab === 'Все ткани' ? FABRIC_SWATCHES[3] : FABRIC_SWATCHES.find((s) => s.type === tab);
                  if (firstMatch) setActiveSwatchId(firstMatch.id);
                }}
                className={`pb-1 transition ${
                  activeTab === tab
                    ? 'text-[#3F2B46] font-medium border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Borderless R 24 Cards Row: Left Quiet (330) | Center Wheel (690) | Right Dusk Sample-Box (340) */}
      <div className="grid grid-cols-[330px_1fr_21.25rem] gap-[0.625rem]">
        {/* Left Quiet Categories Card */}
        <div className="rounded-[1.5rem] bg-[#F6F4F9]/65 p-6 flex flex-col justify-between h-[38.75rem]">
          {[
            ['01', 'Базовая категория', 'от 25 000 циклов', 'Кофейни, пекарни и спокойные залы с умеренной посадкой.'],
            ['02', 'Основная для HoReCa', 'от 50 000 циклов', 'Рестораны и бистро с ежедневной вечерней посадкой.'],
            ['03', 'Повышенная нагрузка', 'от 75 000 циклов · Easy Clean', 'Бары, лобби отелей и зоны высокой проходимости.'],
            ['04', 'Пошив в вашей ткани', 'любой каталог и поставщик', 'Пришлите артикул — проверим и рассчитаем партию за 2 часа.'],
          ].map(([num, title, metric, desc], idx) => (
            <div key={num} className={idx > 0 ? 'hairline-t pt-4' : ''}>
              <div className="text-[0.6875rem] text-[#9C90A2]">{num}</div>
              <div className="text-[0.875rem] font-medium text-[#3F2B46]/90 mt-1">{title}</div>
              <div className="text-[0.75rem] text-[#9C90A2] mt-0.5">{metric}</div>
              <div className="text-[0.75rem] text-[#69576F]/85 mt-1.5 leading-[1.4]">{desc}</div>
            </div>
          ))}
        </div>

        {/* Center Interactive Radial Swatch Wheel (690 x 620, R 24) */}
        <div className="relative rounded-[1.5rem] bg-[#F6F4F9] h-[38.75rem] flex items-center justify-center overflow-hidden">
          <span className="absolute left-5 top-4 text-[#9C90A2]/45 text-xs">+</span>
          <span className="absolute right-5 top-4 text-[#9C90A2]/45 text-xs">+</span>
          <span className="absolute left-5 bottom-4 text-[#9C90A2]/45 text-xs">+</span>
          <span className="absolute right-5 bottom-4 text-[#9C90A2]/45 text-xs">+</span>

          {/* Floating Tooltip Card top-right */}
          <div className="absolute right-5 top-5 z-20 w-[13.5rem] rounded-[1rem] bg-white p-3.5 shadow-[0_10px_28px_rgba(63,43,70,0.09)] transition-all">
            <div className="flex items-center gap-2">
              <span
                className="w-3.5 h-3.5 rounded-[0.25rem] shrink-0"
                style={{ backgroundColor: activeSwatch.hex }}
              />
              <span className="text-[0.75rem] font-medium text-[#3F2B46] truncate">
                № {String(activeSwatch.id).padStart(2, '0')} · {activeSwatch.name}
              </span>
            </div>
            <div className="mt-1.5 text-[0.6875rem] text-[#69576F]">
              {activeSwatch.cat} · {activeSwatch.cycles}
            </div>
            <div className="mt-1 text-[0.6875rem] font-medium text-[#6B3CF5]">
              ● {activeSwatch.easyClean ? 'Easy Clean · есть в боксе' : 'Есть в сэмпл-боксе'}
            </div>
          </div>

          {/* Outer subtle dashed orbit */}
          <div className="pointer-events-none absolute w-[32.5rem] h-[32.5rem] rounded-full border border-dashed border-[#3F2B46]/[0.08]" />

          {/* 24 Interactive Swatch Petals */}
          <div className="relative w-[33.75rem] h-[33.75rem] flex items-center justify-center">
            {FABRIC_SWATCHES.map((sw, idx) => {
              const deg = (idx / FABRIC_SWATCHES.length) * 360;
              const isAct = sw.id === activeSwatch.id;
              const isDimmed = activeTab !== 'Все ткани' && sw.type !== activeTab;
              const radius = isAct ? 222 : 196;

              return (
                <button
                  key={sw.id}
                  type="button"
                  onMouseEnter={() => setActiveSwatchId(sw.id)}
                  onClick={() => setActiveSwatchId(sw.id)}
                  title={sw.name}
                  className="absolute w-[1.5rem] h-[4.625rem] rounded-[0.3125rem] transition-all duration-250 ease-out"
                  style={{
                    background: `linear-gradient(180deg, ${sw.hex} 0%, ${sw.hex}dd 100%)`,
                    transform: `rotate(${deg}deg) translateY(-${radius}px)`,
                    opacity: isDimmed ? 0.22 : 1,
                    boxShadow: isAct
                      ? '0 0 0 2px #6B3CF5, 0 10px 20px rgba(63,43,70,0.25)'
                      : '0 2px 5px rgba(63,43,70,0.1)',
                    zIndex: isAct ? 15 : 5,
                  }}
                  aria-label={sw.name}
                />
              );
            })}

            {/* Center Core: Sample-Box Slot with official Dizio D sign */}
            <div className="relative z-10 w-[17.625rem] h-[17.625rem] rounded-full bg-white shadow-[0_14px_34px_rgba(63,43,70,0.06)] flex flex-col items-center justify-center p-6 text-center">
              <div className="w-[15.875rem] h-[15.875rem] rounded-full bg-[#FAF9FC] border border-dashed border-[#3F2B46]/12 flex flex-col items-center justify-center">
                <img
                  src="./images/dizio-sign-d-dark.svg"
                  alt="Знак Dizio"
                  className="w-[3.875rem] h-[3.875rem] object-contain"
                />
                <div className="mt-4 text-[0.8125rem] font-medium text-[#3F2B46]">Сэмпл-бокс Dizio</div>
                <div className="mt-1 text-[0.6875rem] text-[#9C90A2]">3 палетки обивок + выкрасы</div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 text-[0.6875rem] text-[#9C90A2]">
            Наведите на любой образец в круге — покажем фактуру, категорию и износостойкость
          </div>
        </div>

        {/* Right Highlighted Dusk Conversion Card (340 x 620, R 24, #3F2B46) */}
        <div className="rounded-[1.5rem] bg-[#3F2B46] p-6 text-white h-[38.75rem] flex flex-col justify-between">
          <div>
            <div className="text-[0.625rem] font-medium tracking-[0.04em] text-[#D3CED6]/75">
              БЕСПЛАТНЫЙ СЭМПЛ-БОКС · ЧТО ВНУТРИ
            </div>

            <div className="mt-5 space-y-5">
              {[
                ['Палетки 3 категорий обивок', 'Букле, велюр, рогожка и экокожа с маркировкой износостойкости.'],
                ['Выкрасы дерева и металла', 'Натуральный дуб, бук, шпон и порошковые оттенки опор по RAL.'],
                ['Условия для студий', 'Каталог, сроки по позициям и партнёрский прайс на партию.'],
              ].map(([t, d]) => (
                <div key={t} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A68BFF] mt-1.5 shrink-0" />
                  <div>
                    <div className="text-[0.8125rem] font-medium text-white">{t}</div>
                    <div className="text-[0.75rem] text-[#D3CED6]/80 mt-0.5 leading-[1.35]">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/12 pt-5">
            <div className="text-[0.625rem] font-medium tracking-[0.04em] text-[#D3CED6]/75">
              ПОД КАКОЙ ФОРМАТ ЗАЛА
            </div>
            <div className="mt-1.5 text-[0.75rem] text-[#D3CED6]/80">
              Соберём бокс прицельно под нагрузку объекта:
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {VENUE_FORMATS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setVenueFormat(fmt)}
                  className={`rounded-full px-3 py-1.5 text-[0.6875rem] font-medium transition ${
                    venueFormat === fmt
                      ? 'bg-white text-[#3F2B46]'
                      : 'bg-white/10 text-white/85 hover:bg-white/20'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/12 pt-5">
            <div className="text-[1rem] font-medium text-white">Отправка за 1–2 дня</div>
            <p className="mt-1 text-[0.75rem] text-[#D3CED6]/85 leading-[1.4]">
              Бесплатно доставим курьером в вашу студию или прямо на объект по РФ и СНГ.
            </p>
            <button
              type="button"
              onClick={() => onOpenSampleBox(venueFormat)}
              className="mt-4 w-full rounded-full bg-[#6B3CF5] py-3 text-[0.75rem] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Заказать бесплатный бокс →
            </button>
            <button
              type="button"
              onClick={() => onOpenSampleBox(venueFormat)}
              className="mt-2.5 w-full text-center text-[0.6875rem] text-[#D3CED6]/80 underline underline-offset-4 hover:text-white"
            >
              Или напишите в Telegram
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Quiet 4-Benefit Strip (R 24, borderless) */}
      <div className="mt-[0.625rem] rounded-[1.5rem] bg-[#F6F4F9]/65 px-7 py-6 grid grid-cols-4 gap-6">
        {[
          ['Фанерный каркас и ППУ HR', 'Держит геометрию при ежедневной нагрузке'],
          ['Защита Easy Clean', 'Кофе и вино убираются влажной салфеткой'],
          ['Своя ткань заказчика', 'Работаем с любыми поставщиками текстиля'],
          ['Гарантия 3 года на зал', 'Фиксируем ресурс и сроки в договоре'],
        ].map(([t, s], idx) => (
          <div key={t} className={idx > 0 ? 'hairline-l pl-6' : ''}>
            <div className="text-[0.8125rem] font-medium text-[#3F2B46]/85">{t}</div>
            <div className="text-[0.75rem] text-[#9C90A2] mt-1">{s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
