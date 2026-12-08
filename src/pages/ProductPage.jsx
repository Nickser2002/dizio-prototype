import React, { useState } from 'react';
import { PRODUCTS, PROJECTS, formatPrice } from '../data/dizioData';
import Footer from '../components/Footer';

const LEGS = ['Металл RAL 9005', 'Массив дуба', 'Массив бука', 'Латунь'];
const FABRIC_CATS = [
  { id: 1, label: '1 категория', cycles: '25 000 циклов' },
  { id: 2, label: '2 категория', cycles: '50 000 · HoReCa' },
  { id: 3, label: '3 категория', cycles: '75 000 · Easy Clean' },
];

export default function ProductPage({
  productId = 'lilia',
  onNavigate,
  onOpenQuiz,
  onOpenSampleBox,
  onToast,
}) {
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | '3d' | 'blueprint' | 'tryon'
  const [activeThumb, setActiveThumb] = useState(0);
  const [fabricCat, setFabricCat] = useState(2);
  const [swatchIdx, setSwatchIdx] = useState(0);
  const [selectedLeg, setSelectedLeg] = useState(LEGS[0]);
  const [angle, setAngle] = useState(120);

  const usedProjects = PROJECTS.filter((pr) => product.usedInProjects.includes(pr.id));
  const currentPrice = product.prices[fabricCat];

  return (
    <div className="dizio-container pt-6 pb-8 animate-fade-up">
      {/* Breadcrumbs */}
      <div className="px-6 text-[11px] text-[#9C90A2]">
        <button type="button" onClick={() => onNavigate({ page: 'home' })} className="hover:text-[#3F2B46]">
          Главная
        </button>{' '}
        /{' '}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'catalog', category: product.category })}
          className="hover:text-[#3F2B46]"
        >
          Каталог · {product.category}
        </button>{' '}
        / <span className="text-[#3F2B46]">{product.name}</span>
      </div>

      {/* Main 2-Col Split: Left Gallery/3D (800px) | Right Configurator (1fr) */}
      <div className="mt-5 grid grid-cols-[800px_1fr] gap-8 px-[10px]">
        {/* Left Gallery */}
        <div>
          <div className="relative h-[560px] rounded-[24px] bg-[#F6F4F9] overflow-hidden flex items-center justify-center">
            {/* Mode Switcher */}
            <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
              {[
                { id: 'photo', label: 'Фото', electric: false },
                { id: '3d', label: '3D · 360°', electric: false },
                { id: 'blueprint', label: 'Чертёж мм', electric: false },
                { id: 'tryon', label: '↑ В свой зал', electric: true },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                    viewMode === m.id
                      ? 'bg-[#3F2B46] text-white'
                      : m.electric
                      ? 'bg-[#6B3CF5]/12 text-[#6B3CF5] hover:bg-[#6B3CF5]/20'
                      : 'bg-white/90 text-[#3F2B46] hover:bg-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {viewMode === 'photo' && (
              <img
                src={product.gallery[activeThumb] || product.image}
                alt={product.name}
                className={
                  activeThumb === 0 && product.mode !== 'FILL'
                    ? 'w-[420px] h-[420px] object-contain'
                    : 'w-full h-full object-cover'
                }
              />
            )}

            {viewMode === '3d' && (
              <div className="flex flex-col items-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-[380px] h-[380px] object-contain transition-transform duration-150"
                  style={{
                    transform: `perspective(900px) rotateY(${Math.sin(((angle - 120) * Math.PI) / 180) * 26}deg)`,
                  }}
                />
                <div className="mt-4 flex items-center gap-3 text-[12px] text-[#69576F]">
                  <span>{angle}° · вращение 360°</span>
                  <input
                    type="range"
                    min="0"
                    max="359"
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-32 accent-[#6B3CF5] cursor-pointer"
                  />
                </div>
              </div>
            )}

            {viewMode === 'blueprint' && (
              <div className="flex flex-col items-center">
                <svg width="420" height="300" viewBox="0 0 420 300" fill="none">
                  <circle cx="210" cy="150" r="118" stroke="#3F2B46" strokeOpacity="0.08" strokeDasharray="3 4" />
                  <line x1="40" y1="248" x2="380" y2="248" stroke="#3F2B46" strokeOpacity="0.18" />
                  <path
                    d="M130 112 C130 68, 160 50, 210 50 C260 50, 290 68, 290 112 L290 166 C290 178, 280 186, 266 186 L154 186 C140 186, 130 178, 130 166 Z"
                    stroke="#3F2B46"
                    strokeWidth="1.4"
                  />
                  <rect x="150" y="138" width="120" height="48" rx="12" stroke="#3F2B46" strokeWidth="1.2" />
                  <line x1="156" y1="186" x2="150" y2="248" stroke="#3F2B46" strokeWidth="1.6" />
                  <line x1="264" y1="186" x2="270" y2="248" stroke="#3F2B46" strokeWidth="1.6" />
                  <line x1="210" y1="30" x2="210" y2="262" stroke="#6B3CF5" strokeOpacity="0.35" strokeDasharray="4 4" />
                </svg>
                <div className="text-[12px] text-[#69576F]">
                  Габариты: {product.dims} · посадка {product.seatHeight} · шаг кастомизации ±100 мм
                </div>
              </div>
            )}

            {viewMode === 'tryon' && (
              <div className="relative w-full h-full">
                <img
                  src="./images/interior-evening-lounge.jpg"
                  alt="Примерка в зал"
                  className="w-full h-full object-cover brightness-90"
                />
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[250px] h-[250px] object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)]"
                />
                <div className="absolute right-5 bottom-5 rounded-full bg-[#150A19]/75 px-4 py-1.5 text-[11px] text-white">
                  Демо ИИ-примерки · {product.name}
                </div>
              </div>
            )}
          </div>

          {/* 4 Thumbnails */}
          <div className="mt-[10px] grid grid-cols-4 gap-[10px]">
            {product.gallery.map((src, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setViewMode('photo');
                  setActiveThumb(idx);
                }}
                className={`h-[130px] rounded-[18px] overflow-hidden flex items-center justify-center transition ${
                  activeThumb === idx && viewMode === 'photo'
                    ? 'bg-white ring-2 ring-[#3F2B46]/25'
                    : 'bg-[#F6F4F9] opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className={idx === 0 && product.mode !== 'FILL' ? 'w-[104px] h-[104px] object-contain' : 'w-full h-full object-cover'}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Configurator Panel */}
        <div className="pr-4 pt-1">
          <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
            АРТ. {product.sku} · ПРОИЗВОДСТВО ОТ {product.leadDays} РАБОЧИХ ДНЕЙ
          </div>
          <h1 className="mt-2 text-[34px] font-medium text-[#3F2B46]">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-[26px] font-medium text-[#3F2B46]">{formatPrice(currentPrice)}</span>
            <span className="text-[12px] text-[#9C90A2]">
              с НДС · {fabricCat} категория ткани ({FABRIC_CATS[fabricCat - 1].cycles})
            </span>
          </div>

          {/* 3 Fabric Categories */}
          <div className="mt-6 hairline-t pt-5">
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
              КАТЕГОРИЯ ТКАНИ (ВЛИЯЕТ НА ЦЕНУ И РЕСУРС)
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2.5">
              {FABRIC_CATS.map((fc) => {
                const isAct = fabricCat === fc.id;
                return (
                  <button
                    key={fc.id}
                    type="button"
                    onClick={() => setFabricCat(fc.id)}
                    className={`rounded-[16px] p-3.5 text-left transition ${
                      isAct ? 'bg-[#3F2B46] text-white' : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EFEBF5]'
                    }`}
                  >
                    <div className="text-[12px] font-medium">{fc.label}</div>
                    <div className="text-[13px] font-medium mt-1">{formatPrice(product.prices[fc.id])}</div>
                    <div className={`text-[10px] mt-1 ${isAct ? 'text-[#D3CED6]' : 'text-[#9C90A2]'}`}>
                      {fc.cycles}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Swatches + Own Fabric */}
          <div className="mt-6">
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">
              ОТТЕНОК ОБИВКИ
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              {product.swatches.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setSwatchIdx(i)}
                  className={`w-7 h-7 rounded-full transition ${
                    swatchIdx === i ? 'ring-2 ring-[#6B3CF5] ring-offset-2 ring-offset-[#FAF9FC]' : ''
                  }`}
                  style={{ backgroundColor: hex }}
                  aria-label="Выбрать оттенок"
                />
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenQuiz({
                    task: 'Изготовить по эскизу',
                    contextNote: `${product.name} · Пошив в ткани заказчика`,
                  })
                }
                className="ml-2 rounded-full bg-[#F6F4F9] px-3.5 py-1.5 text-[11px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5]"
              >
                + В вашей ткани
              </button>
            </div>
          </div>

          {/* Legs / Base */}
          <div className="mt-6">
            <div className="text-[10px] font-medium tracking-[0.04em] text-[#9C90A2]">ОПОРЫ</div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {LEGS.map((lg) => (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setSelectedLeg(lg)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] transition ${
                    selectedLeg === lg
                      ? 'bg-[#3F2B46] text-white font-medium'
                      : 'bg-[#F6F4F9] text-[#3F2B46] hover:bg-[#EFEBF5]'
                  }`}
                >
                  {lg}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                onOpenQuiz({
                  task: 'Рассчитать КП по файлу',
                  contextNote: `${product.name} · ${fabricCat} кат. ткани · ${selectedLeg}`,
                })
              }
              className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition"
            >
              Рассчитать КП на партию за 2 часа →
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onToast(`Архив 3ds Max / OBJ для «${product.name}» скачан`)}
                className="rounded-full bg-[#F6F4F9] py-3 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition"
              >
                ↓ Скачать 3D (max / obj)
              </button>
              <button
                type="button"
                onClick={() => onToast(`Техпаспорт PDF для «${product.name}» открыт`)}
                className="rounded-full bg-[#F6F4F9] py-3 text-[12px] font-medium text-[#3F2B46] hover:bg-[#EFEBF5] transition"
              >
                ↓ Техпаспорт PDF
              </button>
            </div>
          </div>

          {/* Compact 1px Specs */}
          <div className="mt-7 text-[12px]">
            <div className="hairline-t py-3.5 flex justify-between">
              <span className="text-[#9C90A2]">Габариты (Ш × Г × В)</span>
              <span className="font-medium text-[#3F2B46]">
                {product.dims} · посадка {product.seatHeight}
              </span>
            </div>
            <div className="hairline-t py-3.5 flex justify-between">
              <span className="text-[#9C90A2]">Конструктив и ресурс</span>
              <span className="font-medium text-[#3F2B46]">Фанерный каркас, ППУ HR · гарантия 3 года</span>
            </div>
            <div className="hairline-t py-3.5 flex justify-between">
              <span className="text-[#9C90A2]">Сэмпл-бокс</span>
              <button
                type="button"
                onClick={() => onOpenSampleBox('Ресторан')}
                className="font-medium text-[#6B3CF5] underline underline-offset-4"
              >
                Заказать бесплатные палетки этих тканей →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Used In Real Venues */}
      {usedProjects.length > 0 && (
        <div className="mt-16 hairline-t pt-10 px-[10px]">
          <div className="px-4 text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
            {product.name.toUpperCase()} В РЕАЛЬНЫХ ЗАЛАХ
          </div>
          <div className="mt-5 grid grid-cols-2 gap-[10px]">
            {usedProjects.map((pr) => (
              <button
                key={pr.id}
                type="button"
                onClick={() => onNavigate({ page: 'project', projectId: pr.id })}
                className="group rounded-[24px] bg-[#F6F4F9] p-3.5 flex gap-6 text-left hover:bg-[#EFEBF5] transition"
              >
                <div className="w-[300px] h-[196px] rounded-[16px] overflow-hidden shrink-0">
                  <img
                    src={pr.image}
                    alt={pr.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col justify-between py-4 pr-4">
                  <div>
                    <div className="text-[18px] font-medium text-[#3F2B46]">
                      {pr.title} · {pr.city}
                    </div>
                    <div className="mt-2 text-[13px] text-[#69576F]">{pr.metrics} · {pr.fabrics}</div>
                  </div>
                  <span className="text-[12px] font-medium text-[#3F2B46] underline underline-offset-4 group-hover:text-[#6B3CF5]">
                    Открыть кейс проекта →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <Footer onNavigate={onNavigate} onOpenQuiz={onOpenQuiz} />
    </div>
  );
}
