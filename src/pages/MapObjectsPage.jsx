import React, { useState } from 'react';
import { PRODUCTS } from '../data/dizioData';
import { MapPin, Truck, ArrowRight } from '../components/SolarIcons';

const CITY_FILTERS = [
  'Все города',
  'Москва',
  'Санкт-Петербург',
  'Казань',
  'Сочи',
  'Екатеринбург',
  'Калининград',
  'Владивосток',
];

const MAP_VENUES = [
  {
    id: 'moscow-terrace',
    projectId: 'terrace',
    city: 'Москва',
    x: 222,
    y: 232,
    venue: 'Ресторан «Терраса»',
    badge: 'Ресторан',
    seats: '120 посадочных мест',
    area: '280 м²',
    logistics: 'Собственный фургон фабрики · ночная выгрузка за 1 смену',
    designer: 'Бюро «Форма и Свет», Анна Соколова',
    image: './images/interior-evening-lounge.jpg',
    modelIds: ['lilia', 'alto', 'sona-800'],
    batchText: '64 изделия · 24 рабочих дня',
  },
  {
    id: 'moscow-grand',
    projectId: 'grand-hall',
    city: 'Москва',
    x: 238,
    y: 246,
    venue: 'Отельный ресторан «Гранд Холл»',
    badge: 'Отель 4*',
    seats: '96 посадочных мест',
    area: '260 м²',
    logistics: 'Доставка с подъёмом и расстановкой по зонам завтрак / a la carte',
    designer: 'Бюро «Ателье Пространств», Павел Морозов',
    image: './images/table-fluted-sona.jpg',
    modelIds: ['sona-black', 'sona-800', 'lilia'],
    batchText: '52 изделия · 28 рабочих дней',
  },
  {
    id: 'spb-white',
    projectId: 'white-hall',
    city: 'Санкт-Петербург',
    x: 184,
    y: 174,
    venue: 'Ресторан «Светлый зал»',
    badge: 'Ресторан',
    seats: '84 посадочных места',
    area: '210 м²',
    logistics: 'Прямой рейс 1 сутки в пятислойном коробе · 18.2 м³',
    designer: 'Архитектурное бюро «Север», Дарья Ковалёва',
    image: './images/interior-white-boucle-hall.jpg',
    modelIds: ['lilia-velour', 'lilia', 'alto'],
    batchText: '54 изделия + радиусный диван 8 м',
  },
  {
    id: 'kaliningrad-baltic',
    projectId: 'white-hall',
    city: 'Калининград',
    x: 92,
    y: 204,
    venue: 'Гастробар «Балтийский берег»',
    badge: 'Гастробар',
    seats: '56 посадочных мест',
    area: '165 м²',
    logistics: 'Мультимодальная поставка с таможенным сопровождением · паллетный борт',
    designer: 'Студия «Вест Архитектс»',
    image: './images/chair-ochre-daylight.jpg',
    modelIds: ['nora', 'lilia', 'bistro-700'],
    batchText: '44 изделия · 22 рабочих дня',
  },
  {
    id: 'kazan-botanika',
    projectId: 'botanika',
    city: 'Казань',
    x: 304,
    y: 244,
    venue: 'Городское бистро «Ботаника»',
    badge: 'Бистро',
    seats: '48 посадочных мест',
    area: '140 м²',
    logistics: 'Выделенный фургон 16 м³ · 2 дня в пути · маркировка по залам',
    designer: 'Архитектурная студия «Линия», Марат Валеев',
    image: './images/interior-cafe-bistro.jpg',
    modelIds: ['nora', 'mid', 'bistro-700'],
    batchText: '38 изделий · 20 рабочих дней',
  },
  {
    id: 'sochi-atrium',
    projectId: 'atrium',
    city: 'Сочи',
    x: 208,
    y: 344,
    venue: 'Курортный отель «Атриум 4*»',
    badge: 'Лобби отеля',
    seats: '64 посадочных места',
    area: '320 м²',
    logistics: 'Фура с гидробортом по М-4 · ткани стандарта FR с сертификатами',
    designer: 'Бюро «Атриум Проект», Елена Кравцова',
    image: './images/interior-hotel-lobby.jpg',
    modelIds: ['lilia', 'felini', 'sona-800'],
    batchText: '44 изделия · 22 рабочих дня',
  },
  {
    id: 'ekb-dusk',
    projectId: 'dusk-lounge',
    city: 'Екатеринбург',
    x: 408,
    y: 252,
    venue: 'Коктейльный бар «Сумеречный лаунж»',
    badge: 'Бар и лаунж',
    seats: '60 посадочных мест',
    area: '190 м²',
    logistics: 'Магистральная ТК в жёсткой обрешётке · 4 суток · 100% страховка',
    designer: 'Студия «Контур», Илья Громов',
    image: './images/hero-velvet-detail.jpg',
    modelIds: ['rockwell', 'alto', 'sona-black'],
    batchText: '42 изделия · 25 рабочих дней',
  },
  {
    id: 'vladivostok-port',
    projectId: 'terrace',
    city: 'Владивосток',
    x: 862,
    y: 344,
    venue: 'Панорамный ресторан «Бухта Золотой Рог»',
    badge: 'Ресторан у моря',
    seats: '92 посадочных места',
    area: '245 м²',
    logistics: 'Ж/д контейнер в 5-слойной влагозащитной упаковке · 11 суток без сколов',
    designer: 'Бюро «Тихий Океан Проект»',
    image: './images/interior-evening-lounge.jpg',
    modelIds: ['lilia', 'felini', 'sona-black'],
    batchText: '58 изделий · 24 рабочих дня + логистика',
  },
];

// Unique primary pin per city on the SVG map
const CITY_PINS = [
  { city: 'Калининград', x: 92, y: 204, labelOffset: [0, -16], count: 1 },
  { city: 'Санкт-Петербург', x: 184, y: 174, labelOffset: [0, -16], count: 1 },
  { city: 'Москва', x: 226, y: 236, labelOffset: [-6, -18], count: 2 },
  { city: 'Сочи', x: 208, y: 344, labelOffset: [0, 22], count: 1 },
  { city: 'Казань', x: 304, y: 244, labelOffset: [0, 22], count: 1 },
  { city: 'Екатеринбург', x: 408, y: 252, labelOffset: [12, -16], count: 1 },
  { city: 'Владивосток', x: 862, y: 344, labelOffset: [-14, -18], count: 1 },
];

export default function MapObjectsPage({
  onNavigate,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  const [cityFilter, setCityFilter] = useState('Все города');
  const [selectedVenueId, setSelectedVenueId] = useState('moscow-terrace');

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const filteredVenues =
    cityFilter === 'Все города'
      ? MAP_VENUES
      : MAP_VENUES.filter((v) => v.city === cityFilter);

  const activeVenue =
    MAP_VENUES.find((v) => v.id === selectedVenueId) || filteredVenues[0] || MAP_VENUES[0];

  const handleSelectCity = (city) => {
    setCityFilter(city);
    if (city !== 'Все города') {
      const firstInCity = MAP_VENUES.find((v) => v.city === city);
      if (firstInCity) setSelectedVenueId(firstInCity.id);
    }
  };

  const activeModels = activeVenue.modelIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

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
          /{' '}
          <button
            type="button"
            onClick={() => onNavigate({ page: 'projects' })}
            className="hover:text-[#3F2B46] transition"
          >
            Проекты
          </button>{' '}
          / <span className="text-[#3F2B46]">Карта объектов по России</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#6B3CF5]">
              ГЕОГРАФИЯ ПОСТАВОК Dizio · ОТ КАЛИНИНГРАДА ДО ВЛАДИВОСТОКА
            </div>
            <h1 className="mt-1.5 text-[2.375rem] font-medium tracking-[-0.02em] text-[#3F2B46]">
              Карта объектов Dizio по России
            </h1>
          </div>

          <p className="max-w-[30.625rem] text-[0.8125rem] leading-[1.48] text-[#69576F]">
            Доставляем мебель по всей России. Выберите город на карте, чтобы посмотреть готовые заведения, модели и сроки доставки.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="mt-7 pb-5 hairline-b flex flex-wrap items-center gap-2">
          {CITY_FILTERS.map((city) => {
            const isAct = cityFilter === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => handleSelectCity(city)}
                className={`rounded-full px-4 py-2 text-[0.75rem] font-medium transition ${
                  isAct
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-[#F6F4F9] text-[#69576F] hover:bg-[#EFEBF5] hover:text-[#3F2B46]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Swiss SVG Map + Selected Venue Card */}
      <section className="mt-6 px-[0.625rem] grid grid-cols-1 lg:grid-cols-[1fr_26.875rem] gap-[0.625rem]">
        {/* Left Stylized Dark Swiss Map Stage */}
        <div className="relative rounded-[1.5rem] bg-[#150A19] p-6 text-white flex flex-col justify-between min-h-[31.875rem] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[0.625rem] font-medium tracking-[0.05em] text-[#A68BFF]">
                <MapPin size={13} />
                <span>ИНТЕРАКТИВНАЯ КАРТА ОТГРУЗОК · НАЖМИТЕ НА МАРКЕР ГОРОДА</span>
              </div>
              <div className="text-[0.875rem] text-white/85 mt-0.5">
                Активный город: <span className="font-medium text-white">{activeVenue.city}</span> · {activeVenue.venue}
              </div>
            </div>
            <div className="flex items-center gap-4 text-[0.6875rem] text-white/60">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6B3CF5]" />
                Выбранный объект
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-white/75" />
                Города присутствия
              </span>
            </div>
          </div>

          {/* Stylized Swiss Cartographic SVG of Russia */}
          <div className="my-2 w-full overflow-x-auto">
            <svg
              viewBox="0 0 960 410"
              className="w-full h-auto min-w-[40rem] select-none"
              role="img"
              aria-label="Стилизованная карта объектов Dizio по городам России"
            >
              {/* Swiss Coordinate Grid */}
              {[90, 170, 250, 330].map((gy) => (
                <line
                  key={gy}
                  x1="36"
                  y1={gy}
                  x2="924"
                  y2={gy}
                  stroke="#FFFFFF"
                  strokeOpacity="0.05"
                  strokeDasharray="3 5"
                />
              ))}
              {[140, 280, 420, 560, 700, 840].map((gx) => (
                <line
                  key={gx}
                  x1={gx}
                  y1="36"
                  x2={gx}
                  y2="380"
                  stroke="#FFFFFF"
                  strokeOpacity="0.05"
                  strokeDasharray="3 5"
                />
              ))}

              {/* Kaliningrad Enclave Silhouette */}
              <path
                d="M72 196 L108 188 L114 210 L80 216 Z"
                fill="#FFFFFF"
                fillOpacity="0.08"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />

              {/* Stylized Geometric Silhouette of Russia (West -> Arctic -> Far East -> Pacific -> South) */}
              <path
                d="M148 164 L172 118 L224 102 L262 132 L318 112 L386 88 L466 86 L544 68 L636 74 L738 82 L836 96 L914 134 L894 188 L858 214 L882 268 L878 356 L838 358 L806 314 L732 322 L658 338 L576 322 L494 316 L418 296 L342 292 L274 320 L226 364 L188 352 L176 296 L146 254 L138 202 Z"
                fill="#FFFFFF"
                fillOpacity="0.07"
                stroke="#FFFFFF"
                strokeOpacity="0.2"
                strokeWidth="1.3"
                strokeLinejoin="round"
              />

              {/* Supply Route Arcs from Moscow Hub (226, 236) to Regional Venues */}
              {CITY_PINS.filter((p) => p.city !== 'Москва').map((pin) => {
                const isSelected = activeVenue.city === pin.city;
                const midX = (226 + pin.x) / 2;
                const midY = Math.min(236, pin.y) - Math.min(68, Math.abs(pin.x - 226) * 0.12 + 18);
                return (
                  <path
                    key={pin.city}
                    d={`M 226 236 Q ${midX} ${midY} ${pin.x} ${pin.y}`}
                    fill="none"
                    stroke={isSelected ? '#A68BFF' : '#FFFFFF'}
                    strokeOpacity={isSelected ? '0.65' : '0.16'}
                    strokeWidth={isSelected ? '1.8' : '1'}
                    strokeDasharray={isSelected ? 'none' : '4 4'}
                  />
                );
              })}

              {/* Interactive City Pins */}
              {CITY_PINS.map((pin) => {
                const isAct = activeVenue.city === pin.city;
                const isFilteredOut =
                  cityFilter !== 'Все города' && cityFilter !== pin.city;
                return (
                  <g
                    key={pin.city}
                    onClick={() => {
                      const match = MAP_VENUES.find((v) => v.city === pin.city);
                      if (match) setSelectedVenueId(match.id);
                      if (cityFilter !== 'Все города' && cityFilter !== pin.city) {
                        setCityFilter(pin.city);
                      }
                    }}
                    className="cursor-pointer"
                    style={{ opacity: isFilteredOut ? 0.35 : 1 }}
                  >
                    {isAct && (
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="18"
                        fill="#6B3CF5"
                        fillOpacity="0.28"
                      />
                    )}
                    <circle
                      cx={pin.x}
                      cy={pin.y}
                      r={isAct ? '8.5' : '6'}
                      fill={isAct ? '#6B3CF5' : '#FFFFFF'}
                      stroke="#150A19"
                      strokeWidth="2"
                    />
                    <text
                      x={pin.x + pin.labelOffset[0]}
                      y={pin.y + pin.labelOffset[1]}
                      textAnchor="middle"
                      fill={isAct ? '#FFFFFF' : 'rgba(255,255,255,0.75)'}
                      fontSize="11.5"
                      fontWeight={isAct ? '600' : '400'}
                    >
                      {pin.city}
                      {pin.count > 1 ? ` (${pin.count})` : ''}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Logistics Facts inside Map Stage */}
          <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-[0.6875rem] text-white/65 tabular-nums">
            <div>
              <span className="text-white font-medium">7 опорных городов</span> в открытых кейсах + поставки по РФ и СНГ
            </div>
            <div>
              <span className="text-white font-medium">0% боя в пути</span> за счёт 5-слойной тары и паллетного борта
            </div>
            <div>
              <span className="text-white font-medium">100% страхование</span> партии до подписания акта приёмки у зала
            </div>
          </div>
        </div>

        {/* Right Selected Venue Detail Card */}
        <div className="rounded-[1.5rem] bg-[#F6F4F9] p-6 flex flex-col justify-between">
          <div>
            <div className="relative h-[13.125rem] w-full rounded-[1.125rem] overflow-hidden bg-white">
              <img
                src={activeVenue.image}
                alt={activeVenue.venue}
                className="w-full h-full object-cover"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 backdrop-blur px-3 py-1 text-[0.6875rem] font-medium text-[#3F2B46]">
                {activeVenue.city} · {activeVenue.badge}
              </span>
              <span className="absolute right-3.5 top-3.5 rounded-full bg-[#150A19]/78 backdrop-blur px-3 py-1 text-[0.6875rem] font-medium text-white tabular-nums">
                {activeVenue.seats}
              </span>
            </div>

            <div className="mt-4">
              <div className="text-[0.625rem] font-medium tracking-[0.05em] text-[#6B3CF5]">
                ВЫБРАННЫЙ ОБЪЕКТ НА КАРТЕ
              </div>
              <h2 className="mt-1 text-[1.375rem] font-medium leading-[1.24] text-[#3F2B46]">
                {activeVenue.venue}
              </h2>
              <div className="mt-1 text-[0.75rem] text-[#69576F]">
                Дизайн: {activeVenue.designer}
              </div>
            </div>

            <div className="mt-4 text-[0.75rem]">
              <div className="hairline-t py-2 flex justify-between gap-3">
                <span className="text-[#9C90A2]">Площадь и партия</span>
                <span className="font-medium text-[#3F2B46] text-right tabular-nums">
                  {activeVenue.area} · {activeVenue.batchText}
                </span>
              </div>
              <div className="hairline-t py-2 flex justify-between gap-3">
                <span className="text-[#9C90A2] shrink-0">Логистика</span>
                <span className="font-medium text-[#3F2B46] text-right">
                  {activeVenue.logistics}
                </span>
              </div>
            </div>

            {/* Clickable Models Used */}
            <div className="mt-3 pt-3 hairline-t">
              <div className="text-[0.6875rem] text-[#9C90A2] mb-2">Модели Dizio на объекте:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeModels.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => onNavigate({ page: 'product', productId: prod.id })}
                    className="rounded-full bg-white px-3 py-1.5 text-[0.6875rem] font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition flex items-center gap-1.5"
                  >
                    <img src={prod.image} alt="" className="w-4 h-4 object-contain" />
                    {prod.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'project', projectId: activeVenue.projectId })}
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[0.8125rem] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center justify-center gap-2"
            >
              <span>Открыть полный кейс зала</span>
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() =>
                openManager({
                  context: `Расчёт комплектации и доставки в г. ${activeVenue.city}`,
                })
              }
              className="w-full rounded-full bg-white py-2.5 text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition inline-flex items-center justify-center gap-1.5"
            >
              <Truck size={14} className="text-[#6B3CF5]" />
              <span>Рассчитать поставку в г. {activeVenue.city}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Regional Venues Directory Grid */}
      <section className="mt-10 px-[0.625rem]">
        <div className="px-4 pb-4 flex items-center justify-between">
          <span className="text-[0.6875rem] font-medium tracking-[0.04em] text-[#9C90A2]">
            ОБЪЕКТЫ В ВЫБРАННОЙ ГЕОГРАФИИ ({filteredVenues.length})
          </span>
          {cityFilter !== 'Все города' && (
            <button
              type="button"
              onClick={() => setCityFilter('Все города')}
              className="text-[0.75rem] font-medium text-[#6B3CF5] hover:underline"
            >
              Показать все 8 объектов по России
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[0.625rem]">
          {filteredVenues.map((v) => {
            const isSelected = v.id === activeVenue.id;
            return (
              <div
                key={v.id}
                onClick={() => setSelectedVenueId(v.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedVenueId(v.id);
                  }
                }}
                className={`rounded-[1.5rem] p-5 flex flex-col justify-between cursor-pointer transition ${
                  isSelected
                    ? 'bg-[#3F2B46] text-white'
                    : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EFEBF5]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[0.6875rem]">
                    <span className={isSelected ? 'text-[#C7B6FF] font-medium' : 'text-[#6B3CF5] font-medium'}>
                      {v.city}
                    </span>
                    <span className={`tabular-nums ${isSelected ? 'text-white/70' : 'text-[#9C90A2]'}`}>
                      {v.seats}
                    </span>
                  </div>
                  <div className="mt-2 text-[1rem] font-medium leading-[1.3]">{v.venue}</div>
                  <div className={`mt-1.5 text-[0.75rem] leading-[1.4] ${isSelected ? 'text-white/75' : 'text-[#69576F]'}`}>
                    {v.logistics}
                  </div>
                </div>

                <div className={`mt-4 pt-3 flex items-center justify-between text-[0.75rem] ${isSelected ? 'border-t border-white/15' : 'hairline-t'}`}>
                  <span className={isSelected ? 'text-white/70' : 'text-[#9C90A2]'}>{v.area}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate({ page: 'project', projectId: v.projectId });
                    }}
                    className={`font-medium underline underline-offset-4 ${
                      isSelected ? 'text-white' : 'text-[#3F2B46] hover:text-[#6B3CF5]'
                    }`}
                  >
                    Кейс →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
