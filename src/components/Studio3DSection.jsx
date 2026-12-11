import React, { useState, useRef } from 'react';
import { PRODUCTS, formatPrice } from '../data/dizioData';

const DEMO_INTERIORS = [
  { id: 'lounge', label: 'Вечерний ресторан', img: './images/interior-evening-lounge.jpg' },
  { id: 'white', label: 'Светлый зал', img: './images/interior-white-boucle-hall.jpg' },
];

export default function Studio3DSection({ onOpenProduct, onToast }) {
  const [activeCat, setActiveCat] = useState('Все');
  const [selectedId, setSelectedId] = useState('lilia');
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'blueprint' | 'wireframe'
  const [angle, setAngle] = useState(135);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(135);

  // AI Try-on state
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [tryOnLoading, setTryOnLoading] = useState(false);
  const [tryOnBg, setTryOnBg] = useState(null);
  const fileInputRef = useRef(null);

  const cats = ['Все', 'Кресла', 'Стулья', 'Диваны', 'Столы'];
  const list = activeCat === 'Все' ? PRODUCTS.slice(0, 4) : PRODUCTS.filter((p) => p.category === activeCat).slice(0, 4);
  const activeProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];

  const handlePointerDown = (e) => {
    if (viewMode !== '3d' || tryOnBg) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle;
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX.current;
    const next = (dragStartAngle.current + Math.round(dx * 0.6)) % 360;
    setAngle(next < 0 ? next + 360 : next);
  };

  const handlePointerUp = () => setIsDragging(false);

  const runDemoTryOn = (imgUrl) => {
    setTryOnOpen(false);
    setTryOnLoading(true);
    setTimeout(() => {
      setTryOnBg(imgUrl);
      setTryOnLoading(false);
    }, 1100);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    runDemoTryOn(url);
  };

  // Visual 3D-feel transform from angle
  const rad = ((angle - 135) * Math.PI) / 180;
  const rotY = Math.sin(rad) * 24;
  const scaleX = Math.cos(rad) < -0.2 ? -1 : 1;

  return (
    <section id="section-3d" className="dizio-container px-[0.625rem]">
      <div className="grid grid-cols-[1020px_1fr] gap-[0.625rem]">
        {/* LEFT DARK CAD 3D STAGE (1020 x 820, R 24) */}
        <div
          className="relative h-[51.25rem] rounded-[1.5rem] bg-[#150A19] text-white overflow-hidden select-none flex flex-col justify-between"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Subtle CAD vertical grid lines */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/[0.04]" />
            <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/[0.04]" />
            <div className="absolute top-[64%] left-0 right-0 h-px bg-white/[0.05]" />
            <span className="absolute left-7 top-40 text-white/30 text-xs">+</span>
            <span className="absolute right-7 top-40 text-white/30 text-xs">+</span>
            <span className="absolute left-7 bottom-24 text-white/30 text-xs">+</span>
            <span className="absolute right-7 bottom-24 text-white/30 text-xs">+</span>
          </div>

          {/* Header row */}
          <div className="relative z-10 flex items-start justify-between px-8 pt-8">
            <div>
              <h2 className="text-[1.75rem] font-medium leading-[1.2] tracking-[-0.01em] text-white">
                3D-модели и примерка в вашем зале
              </h2>
              <p className="mt-2 text-[0.8125rem] text-white/55">
                Покрутите модель, заберите файл в проект или загрузите фото интерьера для примерки.
              </p>
            </div>

            {/* Mode pills */}
            <div className="flex items-center gap-1.5">
              {[
                { id: '3d', label: '3D · 360°' },
                { id: 'blueprint', label: 'Чертёж мм' },
                { id: 'wireframe', label: 'Сетка' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setTryOnBg(null);
                    setViewMode(m.id);
                  }}
                  className={`rounded-full px-4 py-1.5 text-[0.6875rem] font-medium transition ${
                    viewMode === m.id && !tryOnBg
                      ? 'bg-white text-[#150A19]'
                      : 'bg-white/[0.06] text-white/75 hover:bg-white/[0.12]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center 3D Viewport */}
          <div className="relative z-10 flex-1 flex items-center justify-center">
            {/* Left vertical spec column */}
            <div className="absolute left-8 top-1/2 -translate-y-1/2 space-y-4 text-left z-20">
              <div>
                <div className="text-[0.625rem] text-white/40 uppercase">Ш × Г × В</div>
                <div className="text-[0.75rem] font-medium text-white/90 mt-0.5">{activeProduct.dims}</div>
              </div>
              <div>
                <div className="text-[0.625rem] text-white/40 uppercase">Посадка</div>
                <div className="text-[0.75rem] font-medium text-white/90 mt-0.5">{activeProduct.seatHeight}</div>
              </div>
              <div>
                <div className="text-[0.625rem] text-white/40 uppercase">Форматы</div>
                <div className="text-[0.75rem] font-medium text-white/90 mt-0.5">max · obj · fbx · pdf</div>
              </div>
            </div>

            {/* AI Try-On Result Overlay */}
            {tryOnLoading ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-[#6B3CF5] border-t-transparent animate-spin" />
                <div className="text-[0.8125rem] text-white/80">
                  Вписываем {activeProduct.name} в свет и перспективу вашего зала...
                </div>
              </div>
            ) : tryOnBg ? (
              <div className="relative w-[42.5rem] h-[27.5rem] rounded-[1.25rem] overflow-hidden shadow-2xl">
                <img src={tryOnBg} alt="Интерьер пользователя" className="w-full h-full object-cover brightness-90" />
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[14.375rem] h-[14.375rem] object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)] transition-all duration-300"
                />
                <div className="absolute top-4 left-4 rounded-full bg-[#150A19]/75 backdrop-blur px-3.5 py-1.5 text-[0.6875rem] text-white/90">
                  ИИ-примерка · {activeProduct.name}
                </div>
                <button
                  type="button"
                  onClick={() => setTryOnBg(null)}
                  className="absolute top-4 right-4 rounded-full bg-white text-[#150A19] px-3.5 py-1.5 text-[0.6875rem] font-medium hover:bg-white/90"
                >
                  Вернуться в 3D ✕
                </button>
              </div>
            ) : viewMode === 'blueprint' ? (
              <div className="flex flex-col items-center">
                <svg style={{ width: "28.75rem", maxWidth: "100%", height: "auto" }} viewBox="0 0 460 320" fill="none" className="opacity-90">
                  <circle cx="230" cy="160" r="126" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 4" />
                  <line x1="60" y1="264" x2="400" y2="264" stroke="#FFFFFF" strokeOpacity="0.2" />
                  <path
                    d="M150 116 C150 72, 180 54, 230 54 C280 54, 310 72, 310 116 L310 174 C310 186, 300 194, 286 194 L174 194 C160 194, 150 186, 150 174 Z"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <rect x="170" y="144" width="120" height="50" rx="12" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" />
                  <line x1="176" y1="194" x2="170" y2="264" stroke="#FFFFFF" strokeWidth="1.6" />
                  <line x1="284" y1="194" x2="290" y2="264" stroke="#FFFFFF" strokeWidth="1.6" />
                  <line x1="230" y1="36" x2="230" y2="278" stroke="#6B3CF5" strokeDasharray="4 4" />
                  {/* Dimension lines */}
                  <line x1="114" y1="54" x2="114" y2="264" stroke="#FFFFFF" strokeOpacity="0.45" />
                  <line x1="108" y1="54" x2="120" y2="54" stroke="#FFFFFF" strokeOpacity="0.6" />
                  <line x1="108" y1="264" x2="120" y2="264" stroke="#FFFFFF" strokeOpacity="0.6" />
                  <line x1="150" y1="288" x2="310" y2="288" stroke="#FFFFFF" strokeOpacity="0.45" />
                  <line x1="150" y1="282" x2="150" y2="294" stroke="#FFFFFF" strokeOpacity="0.6" />
                  <line x1="310" y1="282" x2="310" y2="294" stroke="#FFFFFF" strokeOpacity="0.6" />
                </svg>
                <div className="text-[0.6875rem] text-white/55 mt-1">
                  Ортогональная проекция 1:10 · {activeProduct.dims}
                </div>
              </div>
            ) : (
              <div className="relative flex flex-col items-center cursor-grab active:cursor-grabbing">
                {/* Giant watermark name behind model */}
                <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[9.375rem] font-medium tracking-[0.04em] text-white/[0.045] whitespace-nowrap">
                  {activeProduct.shortName}
                </div>

                {/* Product image with interactive 360 rotation & optional wireframe filter */}
                <div
                  className="relative z-10 w-[23.75rem] h-[23.75rem] flex items-center justify-center transition-transform duration-150"
                  style={{
                    transform: `perspective(900px) rotateY(${rotY}deg) scaleX(${scaleX})`,
                  }}
                >
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    draggable={false}
                    className={`w-[21.25rem] h-[21.25rem] object-contain transition-all duration-300 ${
                      viewMode === 'wireframe'
                        ? 'grayscale contrast-200 brightness-75 opacity-80 drop-shadow-[0_0_12px_rgba(107,60,245,0.65)]'
                        : 'drop-shadow-[0_32px_40px_rgba(0,0,0,0.55)]'
                    }`}
                  />
                  {viewMode === 'wireframe' && (
                    <div
                      className="pointer-events-none absolute inset-6 rounded-full opacity-35"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(107,60,245,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(107,60,245,0.5) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    />
                  )}
                </div>

                {/* Turntable orbit ring + interactive dot */}
                <div className="relative w-[26.25rem] h-[3.5rem] -mt-8 flex items-center justify-center">
                  <div className="w-full h-full rounded-[100%] border border-dashed border-white/15" />
                  <div
                    className="absolute w-3 h-3 rounded-full bg-[#6B3CF5] shadow-[0_0_12px_#6B3CF5]"
                    style={{
                      left: `${50 + Math.sin(rad) * 44}%`,
                      bottom: `${10 + Math.cos(rad) * 8}px`,
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center gap-3 text-[0.6875rem] text-white/45">
                  <span>{angle}° · потяните для вращения на 360°</span>
                  <input
                    type="range"
                    min="0"
                    max="359"
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-24 accent-[#6B3CF5] cursor-pointer"
                    aria-label="Угол вращения 3D-модели"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Bottom Stage Action Dock */}
          <div className="relative z-10 flex items-center justify-between px-8 py-6 border-t border-white/[0.08]">
            <div>
              <div className="text-[0.875rem] font-medium text-white">
                0{PRODUCTS.findIndex((p) => p.id === activeProduct.id) + 1} &nbsp; {activeProduct.name} ·{' '}
                {formatPrice(activeProduct.prices[1])}
              </div>
              <div className="text-[0.6875rem] text-white/45 mt-0.5">
                1:1 масштаб · чистая развёртка под любую ткань
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onToast(`Архив 3ds Max / OBJ для «${activeProduct.name}» готов к скачиванию`)}
                className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[0.75rem] font-medium text-white hover:bg-[#5c2ee8] transition"
              >
                Скачать 3D-модель
              </button>
              <button
                type="button"
                onClick={() => onToast(`Техпаспорт PDF для «${activeProduct.name}» (${activeProduct.dims}) открыт`)}
                className="rounded-full bg-white/[0.08] px-5 py-2.5 text-[0.75rem] font-medium text-white/90 hover:bg-white/[0.14] transition"
              >
                Техпаспорт PDF
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct(activeProduct.id)}
                className="text-[0.75rem] text-white/75 underline underline-offset-4 hover:text-white ml-1"
              >
                Карточка →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT RAIL: MINI CATALOG (R 24) + DUSK AI TRY-ON CARD (R 24) */}
        <div className="flex flex-col gap-[0.625rem] h-[51.25rem]">
          {/* Mini Catalog Card */}
          <div className="flex-1 rounded-[1.5rem] bg-[#F6F4F9] p-5 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-[0.875rem] font-medium text-[#3F2B46]">Каталог 3D</span>
              <span className="text-[0.6875rem] text-[#9C90A2]">01 / 73</span>
            </div>

            {/* Category filter tabs */}
            <div className="mt-3 flex items-center gap-4 text-[0.75rem]">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setActiveCat(c);
                    const filtered = c === 'Все' ? PRODUCTS : PRODUCTS.filter((p) => p.category === c);
                    if (filtered[0]) setSelectedId(filtered[0].id);
                  }}
                  className={`pb-1 transition ${
                    activeCat === c
                      ? 'text-[#3F2B46] font-medium border-b-[1.5px] border-[#3F2B46]'
                      : 'text-[#9C90A2] hover:text-[#3F2B46]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Product rows */}
            <div className="mt-4 flex-1 flex flex-col gap-2 overflow-y-auto">
              {list.map((item, idx) => {
                const isAct = item.id === activeProduct.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-[1rem] p-3.5 flex items-center justify-between text-left transition ${
                      isAct ? 'bg-white' : 'bg-transparent hover:bg-white/55'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-[0.6875rem]">
                        {isAct && <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />}
                        <span className={isAct ? 'text-[#6B3CF5] font-medium' : 'text-[#9C90A2]'}>
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="text-[0.875rem] font-medium text-[#3F2B46] mt-0.5">{item.name}</div>
                      <div className="text-[0.6875rem] text-[#9C90A2] mt-0.5">
                        {item.dims.replace(' мм', '')} · {formatPrice(item.prices[1])}
                      </div>
                    </div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[3.875rem] h-[3.875rem] object-contain shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dusk AI Interior Try-On Card (R 24) */}
          <div className="h-[13.25rem] rounded-[1.5rem] bg-[#3F2B46] p-6 text-white flex flex-col justify-between">
            <div>
              <div className="text-[1rem] font-medium text-white">Примерить в своём зале</div>
              <p className="mt-1.5 text-[0.75rem] leading-[1.4] text-[#D3CED6]/85">
                Загрузите фото вашего ресторана или отеля — нейросеть аккуратно поставит {activeProduct.name} в ваш свет и перспективу за 15 секунд.
              </p>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
              {!tryOnOpen ? (
                <button
                  type="button"
                  onClick={() => setTryOnOpen(true)}
                  className="w-full rounded-[0.875rem] border border-dashed border-[#A68BFF]/55 bg-[#6B3CF5]/20 py-2.5 text-[0.75rem] font-medium text-white hover:bg-[#6B3CF5]/35 transition"
                >
                  ↑ Загрузить фото интерьера
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 rounded-full bg-[#6B3CF5] py-2 text-[0.6875rem] font-medium text-white hover:bg-[#5c2ee8]"
                  >
                    Свой файл
                  </button>
                  {DEMO_INTERIORS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => runDemoTryOn(d.img)}
                      className="rounded-full bg-white/15 px-3 py-2 text-[0.6875rem] text-white hover:bg-white/25"
                    >
                      {d.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-2 text-[0.625rem] text-[#D3CED6]/60 text-center">
                Для оценки образа · точный масштаб проверим по плану
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
