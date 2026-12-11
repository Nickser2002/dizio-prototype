import React, { useState } from 'react';
import { PRODUCTS } from '../data/dizioData';
import {
  Search,
  Factory,
  Swatch,
  Camera,
  Truck,
  CheckCircle,
  Clock,
  QrCode,
  Telegram,
  FileCheck,
  ArrowRight,
} from '../components/SolarIcons';

const DEMO_CHIPS = [
  { code: 'DZ-104', label: 'DZ-104 · Ресторан Терраса' },
  { code: 'DZ-089', label: 'DZ-089 · Бистро Ботаника' },
  { code: 'DZ-112', label: 'DZ-112 · Отель Атриум' },
];

const DEMO_ORDERS = {
  'DZ-104': {
    code: 'DZ-104',
    venue: 'Ресторан «Терраса»',
    city: 'Москва',
    projectId: 'terrace',
    contractDate: 'Договор поставки #104-ДЗ · НДС 20%',
    shipDate: '24 декабря · точно в графике',
    progressPct: 78,
    currentStageIdx: 2,
    volumeM3: '18.4 м³ · 11 паллетомест',
    manager: 'Максим · проектный отдел Dizio',
    items: [
      { productId: 'lilia', qty: 42, spec: 'Велюр Кашемир · 3 кат. Easy Clean · бук Орех' },
      { productId: 'alto', qty: 10, spec: 'Велюр Хвоя · 3 кат. Easy Clean · бук Орех' },
      { productId: 'sona-800', qty: 12, spec: 'Стол Ø800 · тонировка бука Тёплый орех' },
    ],
    stages: [
      {
        num: '01',
        title: '01 · Торцовка и столярка бука',
        status: 'done',
        date: '02.12 — 08.12 · завершено',
        master: 'Начальник столярного участка А. Ковалёв',
        report:
          'Отобран сухой массив кавказского бука (влажность 8.1%). Выполнена ЧПУ-зарезка шиповых соединений для 42 кресел Лилия и 10 каркасов диванов Альто, проведена силовая склейка на клей D4.',
        photos: ['./images/detail-oak-leg.jpg', './images/chair-black-oak-frame.jpg'],
      },
      {
        num: '02',
        title: '02 · Покраска и раскрой ткани',
        status: 'done',
        date: '09.12 — 14.12 · завершено',
        master: 'Мастер малярной камеры С. Миронов',
        report:
          'Нанесена тонировка «Тёплый орех» и два слоя матового двухкомпонентного полиуретанового лака. В раскройном цеху раскроен единый рулон велюра 3 категории Easy Clean без теплового разнотона.',
        photos: ['./images/macro-cognac-leather.jpg', './images/table-fluted-sona.jpg'],
      },
      {
        num: '03',
        title: '03 · Обивка и фото ОТК',
        status: 'active',
        date: '15.12 — 21.12 · идёт приёмка (52 из 64 изд.)',
        master: 'Инженер ОТК И. Петров',
        report:
          'Формованный ППУ марки HR установлен на все 42 кресла Лилия. Проверена симметрия двойной отстрочки и высота посадки 460 мм со столом Сона Ø800. Готовые изделия проходят фотофиксацию на стенде ОТК.',
        photos: ['./images/chair-terracotta-studio.jpg', './images/sofa-channel-tuft.jpg'],
      },
      {
        num: '04',
        title: '04 · Упаковка и отгрузка',
        status: 'pending',
        date: '22.12 — 24.12 · плановая сдача',
        master: 'Склад готовой продукции и логистика',
        report:
          'Подготовлены пятислойные гофрокороба и ярлыки зонирования («Основной зал», «Лаунж у бара»). Выделенный фургон фабрики забронирован на ночное окно разгрузки 24 декабря.',
        photos: ['./images/interior-evening-lounge.jpg'],
      },
    ],
  },
  'DZ-089': {
    code: 'DZ-089',
    venue: 'Городское бистро «Ботаника»',
    city: 'Казань',
    projectId: 'botanika',
    contractDate: 'Договор поставки #089-ДЗ · НДС 20%',
    shipDate: 'Отгружено день в день · партия сдана',
    progressPct: 100,
    currentStageIdx: 3,
    volumeM3: '11.2 м³ · 7 паллетомест',
    manager: 'Максим · проектный отдел Dizio',
    items: [
      { productId: 'nora', qty: 24, spec: 'Рогожка Песок · 2 кат. · натуральный бук' },
      { productId: 'mid', qty: 6, spec: 'Массив бука Орех · 2 кат.' },
      { productId: 'bistro-700', qty: 8, spec: 'Стол Ø700 · HPL Графит + бук' },
    ],
    stages: [
      {
        num: '01',
        title: '01 · Торцовка и столярка бука',
        status: 'done',
        date: 'Завершено за 3 дня (из складского задела каркасов)',
        master: 'Начальник столярного участка А. Ковалёв',
        report:
          'Использован готовый складской задел сухих буковых каркасов стульев Нора и Мид — экономия 6 рабочих дней на старте заказа.',
        photos: ['./images/detail-oak-leg.jpg'],
      },
      {
        num: '02',
        title: '02 · Покраска и раскрой ткани',
        status: 'done',
        date: 'Завершено по графику',
        master: 'Мастер малярной камеры С. Миронов',
        report:
          'Каркасы покрыты защитным матовым лаком с сохранением светлой текстуры натурального бука. Раскроена рогожка 2 категории (50 000 циклов).',
        photos: ['./images/chair-ochre-daylight.jpg'],
      },
      {
        num: '03',
        title: '03 · Обивка и фото ОТК',
        status: 'done',
        date: '38 из 38 изделий приняты ОТК',
        master: 'Инженер ОТК И. Петров',
        report:
          'На каждое изделие закреплена номерная бирка с подписью мастера. Установлены износостойкие войлочные подпятники под керамогранит зала.',
        photos: ['./images/interior-cafe-bistro.jpg'],
      },
      {
        num: '04',
        title: '04 · Упаковка и отгрузка',
        status: 'done',
        date: 'Доставлено в Казань · УПД подписан в ЭДО',
        master: 'Отдел региональной логистики Dizio',
        report:
          'Партия упакована в 5-слойный картон и паллетный борт, доставлена выделенным фургоном в Казань за 2 суток. Акт приёмки без замечаний, закрывающий УПД проведён через Диадок.',
        photos: ['./images/interior-cafe-bistro.jpg'],
      },
    ],
  },
  'DZ-112': {
    code: 'DZ-112',
    venue: 'Курортный отель «Атриум 4*»',
    city: 'Сочи',
    projectId: 'atrium',
    contractDate: 'Договор поставки #112-ДЗ · НДС 20%',
    shipDate: '19 января · в плановом графике',
    progressPct: 52,
    currentStageIdx: 1,
    volumeM3: '19.6 м³ · 12 паллетомест',
    manager: 'Максим · проектный отдел Dizio',
    items: [
      { productId: 'lilia', qty: 20, spec: 'Букле Сливочный FR · 3 кат. · 75 000 циклов' },
      { productId: 'felini', qty: 16, spec: 'Рогожка Шалфей FR · 3 кат. · лобби 24/7' },
      { productId: 'sona-800', qty: 8, spec: 'Сервировочный стол Ø800 · натуральный бук' },
    ],
    stages: [
      {
        num: '01',
        title: '01 · Торцовка и столярка бука',
        status: 'done',
        date: 'Завершено · 36 усиленных каркасов готовы',
        master: 'Начальник столярного участка А. Ковалёв',
        report:
          'Собраны усиленные фанерно-буковые короба для круглосуточной зоны ожидания лобби 4*. Проведены испытания жёсткости угловых соединений.',
        photos: ['./images/detail-oak-leg.jpg'],
      },
      {
        num: '02',
        title: '02 · Покраска и раскрой ткани',
        status: 'active',
        date: 'В работе · раскрой негорючих тканей FR',
        master: 'Мастер раскройного участка Е. Захарова',
        report:
          'Принята партия сертифицированного текстиля 3 категории со стандартом негорючести FR для гостиниц. Идёт автоматизированный раскрой чехлов кресел Фелини и тонировка буковых опор.',
        photos: ['./images/macro-boucle-sand.jpg', './images/swatch-boucle-light.jpg'],
      },
      {
        num: '03',
        title: '03 · Обивка и фото ОТК',
        status: 'pending',
        date: 'Следующий этап по графику',
        master: 'Инженер ОТК И. Петров',
        report:
          'Формовка подушек ППУ повышенной плотности HR 45 кг/м³, сборка и поштучный фотоотчёт в Telegram для службы комплектации отеля.',
        photos: ['./images/interior-hotel-lobby.jpg'],
      },
      {
        num: '04',
        title: '04 · Упаковка и отгрузка',
        status: 'pending',
        date: 'Отправка фурой с гидробортом в Сочи',
        master: 'Склад готовой продукции и логистика',
        report:
          'Пятислойная влагозащитная упаковка для морского климата, маркировка по зонам «Ресепшен» и «Лобби-бар», комплект сертификатов FR и УПД.',
        photos: ['./images/interior-hotel-lobby.jpg'],
      },
    ],
  },
};

const STAGE_ICONS = [Factory, Swatch, Camera, Truck];

export default function OrderTrackerPage({
  onNavigate,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const [inputCode, setInputCode] = useState('DZ-104');
  const [activeOrderCode, setActiveOrderCode] = useState('DZ-104');
  const [selectedStageIdx, setSelectedStageIdx] = useState(2);
  const [tgSubscribed, setTgSubscribed] = useState(false);

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const notify = (msg) => {
    if (onToast) onToast(msg);
  };

  const order = DEMO_ORDERS[activeOrderCode] || DEMO_ORDERS['DZ-104'];
  const activeStage = order.stages[selectedStageIdx] || order.stages[order.currentStageIdx];

  const selectDemoOrder = (code) => {
    const normalized = code.trim().toUpperCase();
    const matchedKey = Object.keys(DEMO_ORDERS).find((k) =>
      normalized.includes(k)
    );
    if (matchedKey) {
      setInputCode(matchedKey);
      setActiveOrderCode(matchedKey);
      setSelectedStageIdx(DEMO_ORDERS[matchedKey].currentStageIdx);
      setTgSubscribed(false);
    } else {
      notify('Код не найден в демо-базе. Доступны DZ-104, DZ-089 и DZ-112');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    selectDemoOrder(inputCode);
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs & Page Title */}
      <div className="px-6">
        <div className="text-[0.6875rem] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Трекер заказа в производстве</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              ПРОЗРАЧНЫЙ КОНТРОЛЬ СРОКА · 4 УЧАСТКА ЦЕХА И ФОТО ОТК
            </div>
            <h1 className="mt-1.5 text-[2.375rem] font-medium tracking-[-0.02em] text-[#3F2B46]">
              Трекер производства заказа
            </h1>
          </div>

          <p className="max-w-[30.625rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
            Введите номер заказа, чтобы увидеть текущий этап производства, фото готовой мебели и дату отгрузки.
          </p>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 01 · ORDER CODE SEARCH BAR + 3 CLICKABLE DEMO CHIPS                 */}
      {/* =================================================================== */}
      <section className="mt-7 px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-6 lg:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 max-w-[33.75rem]"
          >
            <div className="relative flex-1 min-w-[13.75rem]">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C90A2] pointer-events-none"
              />
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Код заказа, например DZ-104"
                aria-label="Код заказа из спецификации"
                className="w-full rounded-full bg-white pl-11 pr-4 py-3 text-[0.8125rem] font-medium text-[#3F2B46] placeholder:text-[#9C90A2] focus:outline-none focus:ring-2 focus:ring-[#6B3CF5]/30"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#3F2B46] px-6 py-3 text-[0.8125rem] font-medium text-white hover:bg-[#2d1d33] transition shrink-0"
            >
              Показать статус
            </button>
          </form>

          {/* 3 Clickable Demo Order Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.6875rem] text-[#9C90A2] mr-1">Демо-заказы в цеху:</span>
            {DEMO_CHIPS.map((chip) => {
              const isAct = activeOrderCode === chip.code;
              return (
                <button
                  key={chip.code}
                  type="button"
                  onClick={() => selectDemoOrder(chip.code)}
                  className={`rounded-full px-4 py-2 text-[0.75rem] font-medium transition ${
                    isAct
                      ? 'bg-[#6B3CF5] text-white'
                      : 'bg-white text-[#3F2B46] hover:bg-[#EFEBF5]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 · LIVE ORDER HEADER + 4 PRODUCTION STAGES                        */}
      {/* =================================================================== */}
      <section className="mt-4 px-[0.625rem]">
        <div className="rounded-[1.5rem] bg-white p-7 lg:p-8">
          {/* Top Passport Strip */}
          <div className="pb-6 hairline-b flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[0.6875rem]">
                <span className="rounded-full bg-[#F6F4F9] px-3 py-1 font-semibold text-[#6B3CF5] tabular-nums">
                  ЗАКАЗ {order.code}
                </span>
                <span className="text-[#9C90A2]">{order.contractDate}</span>
              </div>
              <h2 className="mt-2.5 text-[1.625rem] font-medium text-[#3F2B46]">
                {order.venue} · {order.city}
              </h2>
              <div className="mt-1 text-[0.8125rem] text-[#69576F]">
                Ведёт заказ: <span className="font-medium text-[#3F2B46]">{order.manager}</span> · Объём партии: {order.volumeM3}
              </div>
            </div>

            <div className="min-w-[16.25rem] rounded-[1.125rem] bg-[#F6F4F9] p-4">
              <div className="flex items-center justify-between text-[0.75rem]">
                <span className="text-[#69576F]">Готовность партии</span>
                <span className="font-semibold text-[#3F2B46] tabular-nums">{order.progressPct}%</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-white overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#6B3CF5] transition-all duration-500"
                  style={{ width: `${order.progressPct}%` }}
                />
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[0.6875rem] text-[#3F2B46] font-medium">
                <Clock size={14} className="text-[#6B3CF5] shrink-0" />
                <span>Отгрузка: {order.shipDate}</span>
              </div>
            </div>
          </div>

          {/* 4 Interactive Stage Cards */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[0.625rem]">
            {order.stages.map((st, idx) => {
              const IconComp = STAGE_ICONS[idx] || Factory;
              const isSelected = idx === selectedStageIdx;
              const isDone = st.status === 'done';
              const isActive = st.status === 'active';

              return (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className={`rounded-[1.25rem] p-5 text-left flex flex-col justify-between min-h-[11.75rem] transition ${
                    isSelected
                      ? 'bg-[#3F2B46] text-white'
                      : isDone || isActive
                      ? 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EFEBF5]'
                      : 'bg-[#F6F4F9]/55 text-[#69576F] hover:bg-[#F6F4F9]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-9 h-9 rounded-[0.75rem] flex items-center justify-center ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : isActive
                          ? 'bg-[#6B3CF5] text-white'
                          : 'bg-white text-[#3F2B46]'
                      }`}
                    >
                      <IconComp size={18} />
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.625rem] font-medium ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : isDone
                          ? 'bg-white text-[#3F2B46]'
                          : isActive
                          ? 'bg-[#6B3CF5]/15 text-[#6B3CF5]'
                          : 'bg-white/75 text-[#9C90A2]'
                      }`}
                    >
                      {isDone && <CheckCircle size={12} />}
                      {isDone ? 'Готово' : isActive ? 'В работе сейчас' : 'По графику'}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="text-[0.9375rem] font-medium leading-[1.3]">{st.title}</div>
                    <div
                      className={`mt-1.5 text-[0.6875rem] leading-[1.35] ${
                        isSelected ? 'text-white/75' : 'text-[#9C90A2]'
                      }`}
                    >
                      {st.date}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Workshop Report + Batch Specification + Telegram Push QR */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_24.375rem] gap-[0.625rem]">
            {/* Left: Detailed Workshop Report & Batch SKUs */}
            <div className="rounded-[1.375rem] bg-[#F6F4F9] p-6 lg:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 hairline-b">
                  <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
                    ЖУРНАЛ УЧАСТКА · {activeStage.title.toUpperCase()}
                  </div>
                  <div className="text-[0.75rem] text-[#69576F]">{activeStage.master}</div>
                </div>

                <p className="mt-4 text-[0.875rem] leading-[1.55] text-[#3F2B46]">
                  {activeStage.report}
                </p>

                {/* Workshop / QC Photos */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeStage.photos.map((src, i) => (
                    <div
                      key={`${activeStage.num}-${i}`}
                      className="relative h-[10.625rem] rounded-[1rem] overflow-hidden bg-white"
                    >
                      <img
                        src={src}
                        alt={activeStage.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute left-3 bottom-3 rounded-full bg-[#150A19]/75 backdrop-blur px-3 py-1 text-[0.625rem] font-medium text-white">
                        Фотофиксация участка · {order.code}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specification Items in This Order */}
              <div className="pt-4 hairline-t">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
                    СОСТАВ ПАРТИИ В ПРОИЗВОДСТВЕ
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project', projectId: order.projectId })}
                    className="text-[0.75rem] font-medium text-[#6B3CF5] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Кейс объекта</span>
                    <ArrowRight size={13} />
                  </button>
                </div>

                <div className="space-y-2">
                  {order.items.map((row) => {
                    const prod = PRODUCTS.find((p) => p.id === row.productId);
                    if (!prod) return null;
                    return (
                      <div
                        key={row.productId}
                        onClick={() => onNavigate({ page: 'product', productId: prod.id })}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onNavigate({ page: 'product', productId: prod.id });
                          }
                        }}
                        className="rounded-[0.875rem] bg-white px-4 py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-[#FAF9FC] transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-10 h-10 object-contain shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="text-[0.8125rem] font-medium text-[#3F2B46] truncate">
                              {prod.name}
                            </div>
                            <div className="text-[0.6875rem] text-[#69576F] truncate">{row.spec}</div>
                          </div>
                        </div>
                        <span className="rounded-full bg-[#F6F4F9] px-3 py-1 text-[0.6875rem] font-medium text-[#3F2B46] shrink-0 tabular-nums">
                          {row.qty} шт.
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Telegram Status Push Subscription + QR Code */}
            <div className="rounded-[1.375rem] bg-[#150A19] p-6 lg:p-7 text-white flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[0.625rem] font-medium tracking-[0.04em] text-[#C7B6FF]">
                  <Telegram size={13} />
                  <span>УВЕДОМЛЕНИЯ В TELEGRAM</span>
                </div>

                <h3 className="mt-3.5 text-[1.3125rem] font-medium leading-[1.26]">
                  Получайте пуш-уведомления и фото ОТК по заказу {order.code} в смартфон
                </h3>
                <p className="mt-2 text-[0.75rem] leading-[1.48] text-white/70">
                  Отсканируйте QR-код камерой телефона или нажмите кнопку ниже. Бот Dizio пришлёт сообщение при переходе партии на следующий участок цеха, фото готовых изделий и контакт водителя перед выгрузкой.
                </p>

                {/* Crisp Architectural QR Code Card */}
                <div className="mt-5 rounded-[1.125rem] bg-white p-4 flex items-center gap-4 text-[#3F2B46]">
                  <div className="w-[5.5rem] h-[5.5rem] rounded-[0.75rem] bg-[#FAF9FC] flex items-center justify-center shrink-0 p-2">
                    <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="QR-код Telegram-трекера Dizio">
                      <rect x="4" y="4" width="18" height="18" rx="3" fill="none" stroke="#3F2B46" strokeWidth="3.5" />
                      <rect x="9.5" y="9.5" width="7" height="7" rx="1.5" fill="#6B3CF5" />
                      <rect x="42" y="4" width="18" height="18" rx="3" fill="none" stroke="#3F2B46" strokeWidth="3.5" />
                      <rect x="47.5" y="9.5" width="7" height="7" rx="1.5" fill="#3F2B46" />
                      <rect x="4" y="42" width="18" height="18" rx="3" fill="none" stroke="#3F2B46" strokeWidth="3.5" />
                      <rect x="9.5" y="47.5" width="7" height="7" rx="1.5" fill="#3F2B46" />
                      <rect x="27" y="6" width="5" height="5" rx="1" fill="#3F2B46" />
                      <rect x="27" y="15" width="5" height="9" rx="1" fill="#3F2B46" />
                      <rect x="35" y="11" width="4" height="7" rx="1" fill="#6B3CF5" />
                      <rect x="6" y="27" width="9" height="5" rx="1" fill="#3F2B46" />
                      <rect x="19" y="27" width="14" height="5" rx="1" fill="#3F2B46" />
                      <rect x="37" y="27" width="8" height="5" rx="1" fill="#6B3CF5" />
                      <rect x="49" y="27" width="11" height="5" rx="1" fill="#3F2B46" />
                      <rect x="27" y="36" width="5" height="10" rx="1" fill="#3F2B46" />
                      <rect x="36" y="36" width="10" height="5" rx="1" fill="#3F2B46" />
                      <rect x="50" y="36" width="10" height="10" rx="2" fill="#3F2B46" />
                      <rect x="27" y="51" width="11" height="8" rx="1.5" fill="#6B3CF5" />
                      <rect x="42" y="50" width="6" height="9" rx="1" fill="#3F2B46" />
                      <rect x="52" y="51" width="8" height="8" rx="1.5" fill="#3F2B46" />
                    </svg>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-[0.6875rem] font-medium text-[#6B3CF5]">
                      <QrCode size={14} />
                      <span>t.me/dizio_tracker_bot</span>
                    </div>
                    <div className="mt-1 text-[0.8125rem] font-semibold text-[#3F2B46]">
                      Прямая привязка к заказу {order.code}
                    </div>
                    <div className="mt-0.5 text-[0.6875rem] text-[#69576F]">
                      Доступ для заказчика, дизайнера и комплектатора объекта
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setTgSubscribed(true);
                    notify(`Telegram-уведомления по заказу ${order.code} активированы (@dizio_tracker_bot)`);
                  }}
                  className={`w-full rounded-full py-3.5 px-5 text-[0.8125rem] font-medium transition inline-flex items-center justify-center gap-2 ${
                    tgSubscribed
                      ? 'bg-white text-[#3F2B46]'
                      : 'bg-[#6B3CF5] text-white hover:bg-[#5c2ee8]'
                  }`}
                >
                  {tgSubscribed ? <CheckCircle size={16} /> : <Telegram size={16} />}
                  <span>
                    {tgSubscribed
                      ? `Уведомления по ${order.code} подключены`
                      : 'Подписаться на статусы в Telegram'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openManager({
                      context: `Вопрос менеджеру Максиму по заказу ${order.code} (${order.venue})`,
                    })
                  }
                  className="w-full rounded-full bg-white/10 py-3 px-5 text-[0.75rem] font-medium text-white hover:bg-white/18 transition inline-flex items-center justify-center gap-2"
                >
                  <FileCheck size={15} />
                  <span>Запросить УПД или график выгрузки у Максима</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
