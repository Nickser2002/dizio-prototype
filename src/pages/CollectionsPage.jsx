import React, { useState } from 'react';
import { PRODUCTS } from '../data/dizioData';
import { Cart, Telegram, ArrowRight } from '../components/SolarIcons';

const formatRub = (num) => `${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;

const COLLECTION_TABS = [
  'Все',
  'Кофейня 24 места',
  'Бистро 48 мест',
  'Вечерний ресторан 72 места',
  'Лобби отеля 32 места',
];

const VENUE_COLLECTIONS = [
  {
    id: 'coffee-24',
    tab: 'Кофейня 24 места',
    badge: 'КОФЕЙНЯ И ПЕКАРНЯ · 24 МЕСТА',
    title: 'Кофейня 24 места — быстрый старт из задела буковых каркасов',
    seats: 24,
    area: '55–75 м²',
    leadTime: '14–16 рабочих дней',
    volumeM3: '7.4 м³',
    image: './images/interior-cafe-bistro.jpg',
    defaultFabricCat: 1,
    desc: 'Сбалансированная посадка для городской кофейни: 8 круглых столов Ø700 на двух-трёх гостей и компактные стулья на массиве бука, которые легко сдвигать под компанию.',
    items: [
      {
        productId: 'nora',
        role: 'Основная посадка у столов',
        qty: 18,
        swatchName: 'Лён Овсяный / Бук натуральный',
        swatchHex: '#DFD5C6',
      },
      {
        productId: 'lilia',
        role: 'Мягкая зона у витрины',
        qty: 6,
        swatchName: 'Букле Сливочный',
        swatchHex: '#ECE7DF',
      },
      {
        productId: 'bistro-700',
        role: 'Круглые столы на 2–3 гостя',
        qty: 8,
        swatchName: 'Столешница HPL + массив бука',
        swatchHex: '#C89B6E',
      },
    ],
  },
  {
    id: 'bistro-48',
    tab: 'Бистро 48 мест',
    badge: 'ГОРОДСКОЕ БИСТРО · 48 МЕСТ',
    title: 'Бистро 48 мест — высокая оборачиваемость 5–6 посадок в день',
    seats: 48,
    area: '120–150 м²',
    leadTime: '18–20 рабочих дней',
    volumeM3: '14.8 м³',
    image: './images/chair-ochre-daylight.jpg',
    defaultFabricCat: 2,
    desc: 'Комбинация одиночных двухместных столов Ø700 и семейных групп на 4 гостя 1400×800 мм. Обивка 2 категории Easy Clean устойчива к ежедневному клинингу между сменами.',
    items: [
      {
        productId: 'nora',
        role: 'Двухместные группы вдоль зала',
        qty: 28,
        swatchName: 'Рогожка Песок Easy Clean',
        swatchHex: '#C89B6E',
      },
      {
        productId: 'mid',
        role: 'Посадка с подлокотниками на 4 гостя',
        qty: 20,
        swatchName: 'Велюр Графит + бук Орех',
        swatchHex: '#333845',
      },
      {
        productId: 'bistro-700',
        role: 'Столы на 2 персоны Ø700',
        qty: 10,
        swatchName: 'Графит HPL + бук Орех',
        swatchHex: '#212832',
      },
      {
        productId: 'sona-black',
        role: 'Столы на 4 персоны 1400×800',
        qty: 7,
        swatchName: 'Шпон и обклад бука Графит',
        swatchHex: '#212832',
      },
    ],
  },
  {
    id: 'restaurant-72',
    tab: 'Вечерний ресторан 72 места',
    badge: 'РЕСТОРАН A LA CARTE · 72 МЕСТА',
    title: 'Вечерний ресторан 72 места — глубокая посадка на 2–3 часа',
    seats: 72,
    area: '180–230 м²',
    leadTime: '22–24 рабочих дня',
    volumeM3: '24.2 м³',
    image: './images/interior-evening-lounge.jpg',
    defaultFabricCat: 3,
    desc: 'Комплект для гастрономического ресторана с вечерним чеком: мягкие кресла Лилия, диванные купе Альто вдоль стен и круглые столы Сона Ø800 с тёплой тонировкой бука.',
    items: [
      {
        productId: 'lilia',
        role: 'Островная посадка в центре зала',
        qty: 40,
        swatchName: 'Велюр Кашемир Easy Clean',
        swatchHex: '#C89B6E',
      },
      {
        productId: 'rockwell',
        role: 'Камерная зона у бара и окна',
        qty: 16,
        swatchName: 'Велюр Слива + бук Венге',
        swatchHex: '#622A44',
      },
      {
        productId: 'alto',
        role: 'Двухместные диваны вдоль стены',
        qty: 8,
        swatchName: 'Велюр Хвоя Easy Clean',
        swatchHex: '#2F5A4B',
      },
      {
        productId: 'sona-800',
        role: 'Круглые столы Ø800',
        qty: 12,
        swatchName: 'Массив бука · Тёплый орех',
        swatchHex: '#8E7358',
      },
      {
        productId: 'sona-black',
        role: 'Прямоугольные столы 1400×800 для диванов',
        qty: 8,
        swatchName: 'Массив бука · Венге',
        swatchHex: '#212832',
      },
    ],
  },
  {
    id: 'hotel-lobby-32',
    tab: 'Лобби отеля 32 места',
    badge: 'ОТЕЛЬ 4–5* · ЛОББИ И ЛАУНЖ · 32 МЕСТА',
    title: 'Лобби отеля 32 места — круглосуточный ресурс 24/7 и ткани FR',
    seats: 32,
    area: '140–210 м²',
    leadTime: '20–22 рабочих дня',
    volumeM3: '16.5 м³',
    image: './images/interior-hotel-lobby.jpg',
    defaultFabricCat: 3,
    desc: 'Зона ожидания ресепшен и лобби-бара: широкие лаунж-кресла Фелини, двухместные диваны Альто на формованном ППУ HR и сервировочные столы Сона. Ткани 75 000+ циклов.',
    items: [
      {
        productId: 'felini',
        role: 'Лаунж-кресла в зоне ожидания',
        qty: 16,
        swatchName: 'Рогожка Шалфей 75 000 циклов FR',
        swatchHex: '#4D6F56',
      },
      {
        productId: 'lilia-velour',
        role: 'Посадка лобби-бара и переговорных групп',
        qty: 8,
        swatchName: 'Dizio Сумеречный Велюр FR',
        swatchHex: '#3F2B46',
      },
      {
        productId: 'alto',
        role: 'Диваны островных групп (по 2 места)',
        qty: 4,
        swatchName: 'Букле Песок Easy Clean FR',
        swatchHex: '#DFD5C6',
      },
      {
        productId: 'sona-800',
        role: 'Сервировочные и кофейные столы',
        qty: 8,
        swatchName: 'Натуральный бук · матовый лак',
        swatchHex: '#C89B6E',
      },
    ],
  },
];

const FABRIC_TIER_LABELS = {
  1: '1 кат. · 350–500 ₽/м',
  2: '2 кат. · 500–1 000 ₽/м · Easy Clean',
  3: '3 кат. · 1 000–3 000 ₽/м · 75к циклов',
};

export default function CollectionsPage({
  onNavigate,
  onAddToCart,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const [activeTab, setActiveTab] = useState('Все');
  // Per-collection selected fabric tier (1 | 2 | 3)
  const [tierByCol, setTierByCol] = useState({
    'coffee-24': 1,
    'bistro-48': 2,
    'restaurant-72': 3,
    'hotel-lobby-32': 3,
  });

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const visibleCollections =
    activeTab === 'Все'
      ? VENUE_COLLECTIONS
      : VENUE_COLLECTIONS.filter((c) => c.tab === activeTab);

  const handleAddPackage = (col) => {
    const cat = tierByCol[col.id] || col.defaultFabricCat;
    const itemsArray = col.items
      .map((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          fabricCat: cat,
          swatchName: entry.swatchName,
          swatchHex: entry.swatchHex,
          qty: entry.qty,
        };
      })
      .filter(Boolean);

    if (onAddToCart) {
      onAddToCart(itemsArray);
    } else if (onToast) {
      onToast(`Подборка «${col.tab}» добавлена в корзину`);
    }
    onNavigate({ page: 'cart' });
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
          / <span className="text-[#3F2B46]">Готовые подборки под ключ</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              КОМПЛЕКТАЦИЯ ЗАЛА В ОДИН КЛИК · СОГЛАСОВАННЫЕ ВЫСОТЫ СТОЛОВ И ПОСАДКИ
            </div>
            <h1 className="mt-1.5 text-[2.375rem] font-medium tracking-[-0.02em] text-[#3F2B46]">
              Готовые подборки под ключ
            </h1>
          </div>

          <p className="max-w-[30.625rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
            Проверенные комплекты стульев, кресел, диванов и столов Dizio под типовые площади заведений. Добавьте всю подборку в корзину одним нажатием и скорректируйте точное число мест перед отправкой менеджеру.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6 text-[0.8125rem]">
            {COLLECTION_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-1.5 transition ${
                  activeTab === tab
                    ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                    : 'text-[#9C90A2] hover:text-[#3F2B46]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <span className="text-[0.75rem] text-[#9C90A2]">
            Все цены включают НДС 20% и коммерческую гарантию 36 месяцев
          </span>
        </div>
      </div>

      {/* Venue Packages List */}
      <div className="mt-6 px-[0.625rem] space-y-6">
        {visibleCollections.map((col) => {
          const selectedCat = tierByCol[col.id] || col.defaultFabricCat;
          const resolvedRows = col.items
            .map((entry) => {
              const prod = PRODUCTS.find((p) => p.id === entry.productId);
              if (!prod) return null;
              const unitPrice = prod.prices[selectedCat] || prod.prices[2] || prod.prices[1];
              return {
                ...entry,
                prod,
                unitPrice,
                lineTotal: unitPrice * entry.qty,
              };
            })
            .filter(Boolean);

          const totalPieces = resolvedRows.reduce((sum, r) => sum + r.qty, 0);
          const totalRub = resolvedRows.reduce((sum, r) => sum + r.lineTotal, 0);
          const perSeatRub = Math.round(totalRub / col.seats);

          return (
            <article
              key={col.id}
              className="rounded-[1.5rem] bg-[#F6F4F9] p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-8"
            >
              {/* Left Column: Interior Photo & Venue Metrics */}
              <div className="flex flex-col justify-between gap-5">
                <div>
                  <div className="relative h-[18.125rem] w-full rounded-[1.125rem] overflow-hidden bg-white">
                    <img
                      src={col.image}
                      alt={col.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 backdrop-blur px-3.5 py-1 text-[0.625rem] font-medium tracking-[0.04em] text-[#3F2B46]">
                      {col.badge}
                    </span>
                    <span className="absolute right-3.5 bottom-3.5 rounded-full bg-[#150A19]/78 backdrop-blur px-3.5 py-1 text-[0.6875rem] font-medium text-white tabular-nums">
                      ~{formatRub(perSeatRub)} / посадочное место
                    </span>
                  </div>

                  <h2 className="mt-4 text-[1.375rem] font-medium leading-[1.25] text-[#3F2B46]">
                    {col.title}
                  </h2>
                  <p className="mt-2 text-[0.8125rem] leading-[1.48] text-[#69576F]">
                    {col.desc}
                  </p>
                </div>

                {/* 4 Venue KPIs */}
                <div className="rounded-[1.125rem] bg-white p-4 grid grid-cols-2 gap-y-3 gap-x-4 text-[0.75rem]">
                  <div>
                    <div className="text-[#9C90A2]">Посадка зала</div>
                    <div className="font-medium text-[#3F2B46] mt-0.5 tabular-nums">
                      {col.seats} посадочных места
                    </div>
                  </div>
                  <div>
                    <div className="text-[#9C90A2]">Рекомендуемая площадь</div>
                    <div className="font-medium text-[#3F2B46] mt-0.5 tabular-nums">{col.area}</div>
                  </div>
                  <div className="hairline-t pt-2.5">
                    <div className="text-[#9C90A2]">Срок готовности</div>
                    <div className="font-medium text-[#3F2B46] mt-0.5 tabular-nums">{col.leadTime}</div>
                  </div>
                  <div className="hairline-t pt-2.5">
                    <div className="text-[#9C90A2]">Объём в упаковке</div>
                    <div className="font-medium text-[#3F2B46] mt-0.5 tabular-nums">
                      {col.volumeM3} · {totalPieces} изд.
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Matched Items Table + Fabric Tier Switch + 1-Click Add to Cart */}
              <div className="flex flex-col justify-between">
                <div>
                  {/* Fabric Tier Switcher */}
                  <div className="pb-4 hairline-b flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
                      СОСТАВ КОМПЛЕКТА ({totalPieces} ПРЕДМЕТОВ)
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[1, 2, 3].map((catNum) => (
                        <button
                          key={catNum}
                          type="button"
                          onClick={() =>
                            setTierByCol((prev) => ({ ...prev, [col.id]: catNum }))
                          }
                          className={`rounded-full px-3 py-1 text-[0.6875rem] font-medium transition ${
                            selectedCat === catNum
                              ? 'bg-[#3F2B46] text-white'
                              : 'bg-white text-[#69576F] hover:text-[#3F2B46]'
                          }`}
                        >
                          {catNum} категория
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 text-[0.6875rem] text-[#69576F]">
                    Расчёт в обивке: <span className="font-medium text-[#3F2B46]">{FABRIC_TIER_LABELS[selectedCat]}</span>
                  </div>

                  {/* Matched Furniture Rows */}
                  <div className="mt-3 space-y-2">
                    {resolvedRows.map((row) => (
                      <div
                        key={row.prod.id}
                        onClick={() => onNavigate({ page: 'product', productId: row.prod.id })}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onNavigate({ page: 'product', productId: row.prod.id });
                          }
                        }}
                        className="group rounded-[1rem] bg-white p-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF9FC] transition"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={row.prod.image}
                            alt={row.prod.name}
                            className="w-14 h-14 object-contain shrink-0 bg-[#F6F4F9] rounded-[0.75rem] p-1.5"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[0.875rem] font-medium text-[#3F2B46] group-hover:text-[#6B3CF5] transition">
                                {row.prod.name}
                              </span>
                              <span className="text-[0.6875rem] text-[#9C90A2]">{row.prod.sku}</span>
                            </div>
                            <div className="text-[0.75rem] text-[#69576F] truncate">{row.role}</div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[0.6875rem] text-[#9C90A2]">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: row.swatchHex }}
                              />
                              <span>{row.swatchName}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 shrink-0 ml-auto tabular-nums">
                          <div className="text-right">
                            <div className="text-[0.75rem] text-[#9C90A2]">
                              {row.qty} шт. × {formatRub(row.unitPrice)}
                            </div>
                            <div className="text-[0.875rem] font-medium text-[#3F2B46]">
                              {formatRub(row.lineTotal)}
                            </div>
                          </div>
                          <ArrowRight size={15} className="text-[#9C90A2] group-hover:text-[#6B3CF5] transition" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Package Total & 1-Click Add Whole Set to Cart */}
                <div className="mt-6 pt-5 hairline-t flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-[0.6875rem] text-[#9C90A2]">
                      Итого комплект на {col.seats} места с НДС 20%
                    </div>
                    <div className="text-[1.625rem] font-semibold text-[#3F2B46] tabular-nums">
                      {formatRub(totalRub)}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        openManager({
                          context: `Адаптация готовой подборки «${col.tab}» (${formatRub(totalRub)}) под план зала`,
                        })
                      }
                      className="rounded-full bg-white px-5 py-3.5 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center gap-1.5"
                    >
                      <Telegram size={14} className="text-[#6B3CF5]" />
                      <span>Пересчитать под мой зал</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddPackage(col)}
                      className="rounded-full bg-[#6B3CF5] px-6 py-3.5 text-[0.8125rem] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center gap-2"
                    >
                      <Cart size={16} />
                      <span>Добавить всю подборку в корзину</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
