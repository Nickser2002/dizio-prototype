import React, { useState, useRef } from 'react';
import { PRODUCTS } from '../data/dizioData';
import { Download, FileText, ExternalLink, Cart, Swatch } from '../components/SolarIcons';

const formatRub = (num) => `${Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;

const FACE_MATERIAL_GROUPS = [
  {
    id: 'fabrics',
    tab: 'Ткани 1–3 категорий',
    subtitle: '3 палетки по 12 артикулов с указанием вилки ₽/м и циклов Мартиндейла',
    items: [
      {
        code: 'КАТ. 1',
        name: 'Рогожка и базовый шенилл',
        spec: '350–500 ₽/м · 25 000–45 000 циклов',
        note: 'Дневные кофейни, пекарни и залы со спокойной посадкой',
        swatches: ['#E3D4BE', '#9FA58D', '#D4C7B4', '#7C7268'],
      },
      {
        code: 'КАТ. 2',
        name: 'Фактурное букле и велюр Easy Clean',
        spec: '500–1 000 ₽/м · 50 000–65 000 циклов',
        note: 'Основной стандарт для городских ресторанов и бистро',
        swatches: ['#F2ECE1', '#C89B6E', '#2F5A4B', '#333845'],
      },
      {
        code: 'КАТ. 3',
        name: 'Контрактный бархат, шерсть и экокожа FR',
        spec: '1 000–3 000 ₽/м · 75 000–100 000 циклов',
        note: 'Лобби отелей 24/7, вечерние бары и зоны плотного трафика',
        swatches: ['#3F2B46', '#622A44', '#A85C37', '#1F443E'],
      },
    ],
  },
  {
    id: 'beech',
    tab: 'Выкрасы массива бука',
    subtitle: '4 плашки цельного кавказского бука под матовым двухкомпонентным лаком',
    items: [
      {
        code: 'БУК 01',
        name: 'Натуральный бук · матовый лак',
        spec: 'Влажность 8% · защита от бытовой химии',
        note: 'Светлые скандинавские залы, бистро и дневные кафе',
        swatches: ['#D7B892'],
      },
      {
        code: 'БУК 02',
        name: 'Тёплый орех · глубокая тонировка',
        spec: 'Массив бука · сохранение рисунка волокон',
        note: 'Универсальный тон под латунь, кожу и тёплый велюр',
        swatches: ['#8E6B4E'],
      },
      {
        code: 'БУК 03',
        name: 'Венге и графитовая эмаль',
        spec: 'Массив бука · укрывистая и полупрозрачная отделка',
        note: 'Вечерние рестораны, бары и строгие лобби отелей',
        swatches: ['#3B2E2A', '#26282E', '#EFECE6'],
      },
    ],
  },
  {
    id: 'metal-hpl',
    tab: 'Металл RAL и пластик HPL',
    subtitle: 'Образцы порошковой окраски подстольев и износостойких столешниц HoReCa',
    items: [
      {
        code: 'RAL',
        name: 'Порошковая эмаль металла муар',
        spec: 'RAL 9005 · RAL 7021 · Латунный сатин · RAL 9010',
        note: 'Чугунные и стальные подстолья без сколов от обуви гостей',
        swatches: ['#212832', '#42474F', '#B5945B', '#F1EFEA'],
      },
      {
        code: 'HPL 12 ММ',
        name: 'Компакт-пластик HPL для столешниц',
        spec: 'Термостойкость до 180 °C · влагостойкий торец',
        note: 'Для высокой оборачиваемости столов без скатертей',
        swatches: ['#2D2F34', '#C9B79C', '#7A6552', '#E5E0D7'],
      },
      {
        code: 'ШПОН + БУК',
        name: 'Столешницы с массивом и обкладом из бука',
        spec: 'Толщина 28–36 мм · коммерческий полиуретановый лак',
        note: 'Рестораны a la carte и камерные гастрономические залы',
        swatches: ['#9C7A58', '#6D5642', '#3A302B'],
      },
    ],
  },
];

export default function DesignersPage({
  onNavigate,
  onAddToCart,
  onOpenManager,
  onOpenQuiz,
  onToast,
}) {
  // 3D Library State
  const [cat3d, setCat3d] = useState('Все');
  const [selectedId, setSelectedId] = useState('lilia');
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'blueprint' | 'wireframe'
  const [angle, setAngle] = useState(135);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(135);

  // Face-Materials Sample Box State
  const [matGroup, setMatGroup] = useState('fabrics');
  const [venueType, setVenueType] = useState('Ресторан');
  const [studioName, setStudioName] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [boxSubmitted, setBoxSubmitted] = useState(false);

  const openManager = (payload) => {
    if (onOpenManager) onOpenManager(payload);
    else if (onOpenQuiz) onOpenQuiz(payload);
    else if (onToast) onToast('Запрос передан проектному менеджеру Максиму');
  };

  const notify = (msg) => {
    if (onToast) onToast(msg);
  };

  const cats = ['Все', 'Кресла', 'Стулья', 'Диваны', 'Столы'];
  const filtered3d =
    cat3d === 'Все' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat3d);
  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedId) || filtered3d[0] || PRODUCTS[0];

  const handlePointerDown = (e) => {
    if (viewMode !== '3d') return;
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

  const rad = ((angle - 135) * Math.PI) / 180;
  const rotY = Math.sin(rad) * 24;
  const scaleX = Math.cos(rad) < -0.2 ? -1 : 1;

  const currentMatGroup =
    FACE_MATERIAL_GROUPS.find((g) => g.id === matGroup) || FACE_MATERIAL_GROUPS[0];

  const handleBoxSubmit = (e) => {
    e.preventDefault();
    if (!studioName.trim() || !contactPhone.trim()) {
      notify('Укажите имя или бюро и контакт для курьера');
      return;
    }
    setBoxSubmitted(true);
    notify('Заявка на сэмпл-бокс лицевых материалов передана Максиму');
  };

  return (
    <div className="dizio-container pt-6 pb-14 animate-fade-up">
      {/* Breadcrumbs & Page Hero */}
      <div className="px-6">
        <div className="text-[11px] text-[#9C90A2]">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="hover:text-[#3F2B46] transition"
          >
            Главная
          </button>{' '}
          / <span className="text-[#3F2B46]">Дизайнерам и комплектаторам</span>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-6 pb-8 hairline-b">
          <div className="max-w-[720px]">
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#6B3CF5]">
              ИНСТРУМЕНТЫ АРХИТЕКТОРА И КОМПЛЕКТАТОРА · БЕЗ РЕГИСТРАЦИИ
            </div>
            <h1 className="mt-2 text-[38px] font-medium leading-[1.15] tracking-[-0.02em] text-[#3F2B46]">
              3D-библиотека, бокс лицевых материалов и партнёрские условия Dizio
            </h1>
          </div>

          <div className="max-w-[440px] space-y-3">
            <p className="text-[13px] leading-[1.48] text-[#69576F]">
              Скачивайте чистые модели 1:1 и техпаспорта в один клик, заказывайте палетки лицевых материалов под конкретный объект и собирайте ведомость с защитой агентского вознаграждения.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  notify('Полный архив 3D-библиотеки Dizio (73 модели · max/obj/pdf) поставлен на загрузку')
                }
                className="rounded-full bg-[#3F2B46] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#2d1d33] transition inline-flex items-center gap-1.5"
              >
                <Download size={14} />
                <span>Скачать всю базу 3D (ZIP)</span>
              </button>
              <a
                href="https://nickser2002.github.io/dizio-studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#F6F4F9] px-4 py-2 text-[12px] font-medium text-[#6B3CF5] hover:bg-[#EFEBF5] transition inline-flex items-center gap-1.5"
              >
                <span>Открыть Dizio Studio</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 01 · 3D LIBRARY & TECH PASSPORTS (DARK #150A19 STAGE + MINI CATALOG) */}
      {/* =================================================================== */}
      <section className="mt-8 px-[10px]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 pb-5">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              01 · БИБЛИОТЕКА МОДЕЛЕЙ И ЧЕРТЕЖЕЙ
            </div>
            <h2 className="mt-1.5 text-[28px] font-medium text-[#3F2B46]">
              3D-модели 1:1 и технические паспорта PDF
            </h2>
          </div>
          <div className="text-[12px] text-[#69576F]">
            Корректная сетка под Corona и V-Ray · развёртка UVW · габариты с точностью до миллиметра
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[960px_1fr] gap-[10px]">
          {/* Left Dark CAD Stage (#150A19) */}
          <div
            className="relative h-[680px] rounded-[24px] bg-[#150A19] text-white overflow-hidden select-none flex flex-col justify-between"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
          >
            {/* CAD Crosshairs & Grid */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/[0.04]" />
              <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/[0.04]" />
              <div className="absolute top-[65%] left-0 right-0 h-px bg-white/[0.05]" />
              <span className="absolute left-7 top-28 text-white/25 text-xs">+</span>
              <span className="absolute right-7 top-28 text-white/25 text-xs">+</span>
              <span className="absolute left-7 bottom-24 text-white/25 text-xs">+</span>
              <span className="absolute right-7 bottom-24 text-white/25 text-xs">+</span>
            </div>

            {/* Stage Top Bar */}
            <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 px-8 pt-7">
              <div>
                <div className="text-[11px] font-medium tracking-[0.05em] text-[#A68BFF]">
                  АРТИКУЛ {activeProduct.sku} · {activeProduct.category.toUpperCase()}
                </div>
                <h3 className="mt-1 text-[24px] font-medium text-white">
                  {activeProduct.name}
                </h3>
              </div>

              <div className="flex items-center gap-1.5">
                {[
                  { id: '3d', label: '3D · 360°' },
                  { id: 'blueprint', label: 'Чертёж мм' },
                  { id: 'wireframe', label: 'Сетка полигонов' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setViewMode(m.id)}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-medium transition ${
                      viewMode === m.id
                        ? 'bg-white text-[#150A19]'
                        : 'bg-white/[0.07] text-white/75 hover:bg-white/[0.14]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Center Viewport */}
            <div className="relative z-10 flex-1 flex items-center justify-center">
              {/* Left Technical Specs Column */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 space-y-4 text-left z-20 hidden sm:block">
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Габариты Ш × Г × В</div>
                  <div className="text-[12px] font-medium text-white/90 mt-0.5 tabular-nums">
                    {activeProduct.dims}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Высота посадки / стола</div>
                  <div className="text-[12px] font-medium text-white/90 mt-0.5 tabular-nums">
                    {activeProduct.seatHeight}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Каркас изделия</div>
                  <div className="text-[12px] font-medium text-white/90 mt-0.5">
                    Массив бука · влажность 8%
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Состав архива</div>
                  <div className="text-[12px] font-medium text-white/90 mt-0.5">
                    3ds Max 2021 · OBJ · FBX · PDF
                  </div>
                </div>
              </div>

              {viewMode === 'blueprint' ? (
                <div className="flex flex-col items-center">
                  <svg width="440" height="300" viewBox="0 0 460 320" fill="none" className="opacity-92">
                    <circle cx="230" cy="160" r="126" stroke="#FFFFFF" strokeOpacity="0.1" strokeDasharray="3 4" />
                    <line x1="60" y1="264" x2="400" y2="264" stroke="#FFFFFF" strokeOpacity="0.22" />
                    <path
                      d="M150 116 C150 72, 180 54, 230 54 C280 54, 310 72, 310 116 L310 174 C310 186, 300 194, 286 194 L174 194 C160 194, 150 186, 150 174 Z"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                    <rect x="170" y="144" width="120" height="50" rx="12" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.8" />
                    <line x1="176" y1="194" x2="170" y2="264" stroke="#FFFFFF" strokeWidth="1.6" />
                    <line x1="284" y1="194" x2="290" y2="264" stroke="#FFFFFF" strokeWidth="1.6" />
                    <line x1="230" y1="36" x2="230" y2="278" stroke="#6B3CF5" strokeDasharray="4 4" />
                    <line x1="114" y1="54" x2="114" y2="264" stroke="#FFFFFF" strokeOpacity="0.45" />
                    <line x1="108" y1="54" x2="120" y2="54" stroke="#FFFFFF" strokeOpacity="0.6" />
                    <line x1="108" y1="264" x2="120" y2="264" stroke="#FFFFFF" strokeOpacity="0.6" />
                    <line x1="150" y1="288" x2="310" y2="288" stroke="#FFFFFF" strokeOpacity="0.45" />
                    <line x1="150" y1="282" x2="150" y2="294" stroke="#FFFFFF" strokeOpacity="0.6" />
                    <line x1="310" y1="282" x2="310" y2="294" stroke="#FFFFFF" strokeOpacity="0.6" />
                  </svg>
                  <div className="text-[11px] text-white/60 mt-1 tabular-nums">
                    Ортогональный чертёж 1:10 · {activeProduct.dims} · посадка {activeProduct.seatHeight}
                  </div>
                </div>
              ) : (
                <div className="relative flex flex-col items-center cursor-grab active:cursor-grabbing">
                  <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[130px] font-medium tracking-[0.04em] text-white/[0.04] whitespace-nowrap">
                    {activeProduct.shortName}
                  </div>

                  <div
                    className="relative z-10 w-[330px] h-[330px] flex items-center justify-center transition-transform duration-150"
                    style={{
                      transform: `perspective(900px) rotateY(${rotY}deg) scaleX(${scaleX})`,
                    }}
                  >
                    <img
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      draggable={false}
                      className={`w-[300px] h-[300px] object-contain transition-all duration-300 ${
                        viewMode === 'wireframe'
                          ? 'grayscale contrast-200 brightness-75 opacity-80 drop-shadow-[0_0_12px_rgba(107,60,245,0.65)]'
                          : 'drop-shadow-[0_28px_36px_rgba(0,0,0,0.55)]'
                      }`}
                    />
                    {viewMode === 'wireframe' && (
                      <div
                        className="pointer-events-none absolute inset-6 rounded-full opacity-35"
                        style={{
                          backgroundImage:
                            'linear-gradient(rgba(107,60,245,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(107,60,245,0.5) 1px, transparent 1px)',
                          backgroundSize: '16px 16px',
                        }}
                      />
                    )}
                  </div>

                  <div className="relative w-[380px] h-[48px] -mt-6 flex items-center justify-center">
                    <div className="w-full h-full rounded-[100%] border border-dashed border-white/15" />
                    <div
                      className="absolute w-3 h-3 rounded-full bg-[#6B3CF5] shadow-[0_0_12px_#6B3CF5]"
                      style={{
                        left: `${50 + Math.sin(rad) * 44}%`,
                        bottom: `${8 + Math.cos(rad) * 7}px`,
                      }}
                    />
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-[11px] text-white/50 tabular-nums">
                    <span>{angle}° · вращение 360°</span>
                    <input
                      type="range"
                      min="0"
                      max="359"
                      value={angle}
                      onChange={(e) => setAngle(Number(e.target.value))}
                      className="w-28 accent-[#6B3CF5] cursor-pointer"
                      aria-label="Угол вращения 3D-модели"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Stage Bottom Action Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-8 py-5 border-t border-white/[0.08]">
              <div>
                <div className="text-[14px] font-medium text-white tabular-nums">
                  {activeProduct.name} · от {formatRub(activeProduct.prices[1])} с НДС
                </div>
                <div className="text-[11px] text-white/50 mt-0.5">
                  Серийное производство от {activeProduct.leadDays} рабочих дней
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    notify(`Архив 3ds Max / OBJ для «${activeProduct.name}» (${activeProduct.sku}) скачивается`)
                  }
                  className="rounded-full bg-[#6B3CF5] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center gap-1.5"
                >
                  <Download size={14} />
                  <span>Скачать 3ds Max / OBJ</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    notify(`Техпаспорт PDF для «${activeProduct.name}» (${activeProduct.dims}) открыт`)
                  }
                  className="rounded-full bg-white/[0.09] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-white/[0.16] transition inline-flex items-center gap-1.5"
                >
                  <FileText size={14} />
                  <span>Техпаспорт PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onAddToCart) {
                      onAddToCart({
                        productId: activeProduct.id,
                        fabricCat: 2,
                        swatchName: '2 категория HoReCa',
                        swatchHex: activeProduct.swatches?.[0] || '#C89B6E',
                        qty: 1,
                      });
                    } else {
                      notify(`${activeProduct.name} добавлен в спецификацию`);
                    }
                  }}
                  className="rounded-full bg-white/[0.09] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-white/[0.16] transition inline-flex items-center gap-1.5"
                >
                  <Cart size={14} />
                  <span>В корзину</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'product', productId: activeProduct.id })}
                  className="text-[12px] text-white/75 underline underline-offset-4 hover:text-white ml-1"
                >
                  Карточка →
                </button>
              </div>
            </div>
          </div>

          {/* Right Mini-Catalog Selector */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-6 h-[680px] flex flex-col">
            <div className="flex items-center justify-between">
              <span className="text-[15px] font-medium text-[#3F2B46]">Выберите модель</span>
              <span className="text-[11px] text-[#9C90A2] tabular-nums">
                {filtered3d.length} из 73 позиций
              </span>
            </div>

            <div className="mt-3 pb-3 hairline-b flex flex-wrap items-center gap-4 text-[12px]">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setCat3d(c);
                    const nextList = c === 'Все' ? PRODUCTS : PRODUCTS.filter((p) => p.category === c);
                    if (nextList[0]) setSelectedId(nextList[0].id);
                  }}
                  className={`pb-1 transition ${
                    cat3d === c
                      ? 'font-medium text-[#3F2B46] border-b-[1.5px] border-[#3F2B46]'
                      : 'text-[#9C90A2] hover:text-[#3F2B46]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="mt-3 flex-1 overflow-y-auto space-y-2 pr-1">
              {filtered3d.map((item) => {
                const isAct = item.id === activeProduct.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-[16px] p-3.5 flex items-center justify-between text-left transition ${
                      isAct ? 'bg-white' : 'bg-transparent hover:bg-white/60'
                    }`}
                  >
                    <div className="pr-3">
                      <div className="flex items-center gap-2 text-[11px]">
                        {isAct && <span className="w-1.5 h-1.5 rounded-full bg-[#6B3CF5]" />}
                        <span className={isAct ? 'text-[#6B3CF5] font-medium' : 'text-[#9C90A2]'}>
                          {item.sku} · 3ds Max / OBJ
                        </span>
                      </div>
                      <div className="text-[14px] font-medium text-[#3F2B46] mt-0.5">{item.name}</div>
                      <div className="text-[11px] text-[#9C90A2] mt-0.5 tabular-nums">
                        {item.dims} · от {formatRub(item.prices[1])}
                      </div>
                    </div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[58px] h-[58px] object-contain shrink-0"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 · SAMPLE-BOX OF FACE MATERIALS ONLY (NO FOAM) + REQUEST FORM     */}
      {/* =================================================================== */}
      <section className="mt-14 px-[10px]">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 pb-6">
          <div>
            <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
              02 · СЭМПЛ-БОКС ЛИЦЕВЫХ МАТЕРИАЛОВ
            </div>
            <h2 className="mt-1.5 text-[28px] font-medium text-[#3F2B46]">
              Только лицевые материалы для защиты концепции перед заказчиком
            </h2>
          </div>
          <p className="max-w-[520px] text-[13px] leading-[1.46] text-[#69576F]">
            В бокс входят только чистовые отделочные образцы: палетки контрактных тканей 1–3 категорий с ценой за метр, плашки массива бука, выкрасы металла RAL и пластика HPL — без образцов поролона и черновых узлов.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_430px] gap-[10px]">
          {/* Left Composition Explorer */}
          <div className="rounded-[24px] bg-[#F6F4F9] p-7 lg:p-8 flex flex-col justify-between">
            <div>
              {/* Tabs for 3 Face-Material Groups */}
              <div className="pb-4 hairline-b flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {FACE_MATERIAL_GROUPS.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setMatGroup(grp.id)}
                      className={`rounded-full px-4 py-2 text-[12px] font-medium transition ${
                        matGroup === grp.id
                          ? 'bg-[#3F2B46] text-white'
                          : 'bg-white text-[#69576F] hover:text-[#3F2B46]'
                      }`}
                    >
                      {grp.tab}
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-[#9C90A2]">Доставка курьером за 1–2 дня</span>
              </div>

              <div className="mt-4 text-[13px] text-[#69576F]">{currentMatGroup.subtitle}</div>

              {/* 3 Material Cards */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-[10px]">
                {currentMatGroup.items.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-[20px] bg-white p-5 flex flex-col justify-between min-h-[210px]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium tracking-[0.05em] text-[#6B3CF5]">
                          {item.code}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {item.swatches.map((hex) => (
                            <span
                              key={hex}
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="mt-3 text-[15px] font-medium text-[#3F2B46] leading-[1.3]">
                        {item.name}
                      </div>
                      <div className="mt-1.5 text-[12px] font-medium text-[#3F2B46]/80 tabular-nums">
                        {item.spec}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 hairline-t text-[12px] text-[#69576F] leading-[1.4]">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Summary Strip inside Left Card */}
            <div className="mt-6 pt-5 hairline-t grid grid-cols-1 sm:grid-cols-3 gap-4 text-[12px]">
              <div>
                <div className="font-medium text-[#3F2B46]">Маркировка каждого образца</div>
                <div className="text-[#9C90A2] mt-0.5">Категория, вилка ₽/м, циклы и состав волокна на обороте</div>
              </div>
              <div>
                <div className="font-medium text-[#3F2B46]">Только лицевые покрытия</div>
                <div className="text-[#9C90A2] mt-0.5">Ткани, массив бука, металл RAL и HPL — компактный футляр в студию</div>
              </div>
              <div>
                <div className="font-medium text-[#3F2B46]">Своя ткань проекта</div>
                <div className="text-[#9C90A2] mt-0.5">Проверим ваш артикул ткани на посадку и рассчитаем расход метража</div>
              </div>
            </div>
          </div>

          {/* Right Clean Request Form for Designers */}
          <div className="rounded-[24px] bg-[#3F2B46] p-7 lg:p-8 text-white flex flex-col justify-between">
            {boxSubmitted ? (
              <div className="my-auto py-8 space-y-4">
                <span className="inline-block rounded-full bg-[#6B3CF5] px-3.5 py-1 text-[11px] font-medium text-white">
                  Заявка принята в работу
                </span>
                <h3 className="text-[24px] font-medium leading-[1.25]">
                  Проектный менеджер Максим уже собирает бокс под ваш формат «{venueType}»
                </h3>
                <p className="text-[13px] leading-[1.5] text-[#D3CED6]/85">
                  Свяжемся с вами в рабочее время для уточнения точного времени курьера в город {deliveryCity || 'доставки'} и приложим актуальный прайс по 3 категориям тканей.
                </p>
                <button
                  type="button"
                  onClick={() => setBoxSubmitted(false)}
                  className="mt-2 rounded-full bg-white/15 px-5 py-2.5 text-[12px] font-medium text-white hover:bg-white/25 transition"
                >
                  Оформить ещё один бокс
                </button>
              </div>
            ) : (
              <form onSubmit={handleBoxSubmit} className="flex flex-col justify-between h-full gap-5">
                <div>
                  <div className="text-[10px] font-medium tracking-[0.05em] text-[#D3CED6]/75">
                    БЕСПЛАТНАЯ ДОСТАВКА В БЮРО ИЛИ НА ОБЪЕКТ
                  </div>
                  <h3 className="mt-2 text-[22px] font-medium leading-[1.25]">
                    Заказать сэмпл-бокс для студии
                  </h3>

                  {/* Format Pills */}
                  <div className="mt-4">
                    <div className="text-[11px] text-[#D3CED6]/75 mb-2">Под какой объект комплектуем палетки:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Ресторан', 'Кафе и бистро', 'Отель', 'Бар и лаунж'].map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setVenueType(fmt)}
                          className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                            venueType === fmt
                              ? 'bg-white text-[#3F2B46]'
                              : 'bg-white/10 text-white/85 hover:bg-white/20'
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Borderless Inputs */}
                  <div className="mt-4 space-y-2.5">
                    <input
                      type="text"
                      value={studioName}
                      onChange={(e) => setStudioName(e.target.value)}
                      placeholder="Ваше имя и название студии / бюро"
                      className="w-full rounded-[14px] bg-white/12 px-4 py-3 text-[13px] text-white placeholder:text-white/50 focus:outline-none focus:bg-white/18"
                    />
                    <input
                      type="text"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="Город и адрес доставки курьером"
                      className="w-full rounded-[14px] bg-white/12 px-4 py-3 text-[13px] text-white placeholder:text-white/50 focus:outline-none focus:bg-white/18"
                    />
                    <input
                      type="text"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Телефон или @username в Telegram"
                      className="w-full rounded-[14px] bg-white/12 px-4 py-3 text-[13px] text-white placeholder:text-white/50 focus:outline-none focus:bg-white/18"
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#6B3CF5] py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center justify-center gap-2"
                  >
                    <Swatch size={15} />
                    <span>Отправить заявку на сэмпл-бокс</span>
                  </button>
                  <div className="mt-2.5 text-[11px] text-[#D3CED6]/65 text-center">
                    Отправляем СДЭК или курьером за 1–2 рабочих дня по РФ
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03 · PARTNER TERMS & PREVIEW OF DIZIO STUDIO WORKSPACE              */}
      {/* =================================================================== */}
      <section className="mt-14 px-[10px]">
        <div className="px-4 pb-6">
          <div className="text-[11px] font-medium tracking-[0.04em] text-[#9C90A2]">
            03 · ПАРТНЁРСКАЯ ПРОГРАММА И ЦИФРОВОЙ КАБИНЕТ
          </div>
          <h2 className="mt-1.5 text-[28px] font-medium text-[#3F2B46]">
            Условия работы с дизайнерами и сервис комплектации Dizio Studio
          </h2>
        </div>

        {/* 3 Partner Terms Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[10px]">
          {[
            {
              num: '01 · ПРОЕКТНЫЙ МЕНЕДЖЕР',
              title: 'Прямой контакт Максима без колл-центров и квизов',
              desc: 'Присылайте ведомость в Excel, PDF или рендеры зала в Telegram. Закрепляем проект за вашим бюро в день обращения и возвращаемся с расчётом в течение рабочего дня.',
              actionLabel: 'Написать Максиму в Telegram →',
              onClick: () => openManager({ context: 'Партнёрское обращение дизайнера со страницы Дизайнерам' }),
            },
            {
              num: '02 · АГЕНТСКИЕ УСЛОВИЯ И ПРОМОКОДЫ',
              title: 'Фиксация агентского бонуса по договору и публикация в кейсах',
              desc: 'Прозрачное агентское вознаграждение до 12% с возможностью гибко разделить его между бонусом студии и прямой скидкой вашему заказчику в счёте. Указываем авторство бюро в портфолио.',
              actionLabel: 'Запросить партнёрский регламент →',
              onClick: () => openManager({ context: 'Запрос агентского договора и именного промокода дизайнера' }),
            },
            {
              num: '03 · СИГНАЛЬНЫЙ ОБРАЗЕЦ И КАСТОМ',
              title: 'Адаптация посадки и столярки под проектную отметку',
              desc: 'Корректируем ширину диванных секций с шагом 100 мм, подбираем тон массива бука под паркет или панели зала и выпускаем пилотный образец перед запуском всей партии.',
              actionLabel: 'Смотреть реализованные залы →',
              onClick: () => onNavigate({ page: 'projects' }),
            },
          ].map((card) => (
            <div
              key={card.num}
              className="rounded-[24px] bg-[#F6F4F9] p-7 flex flex-col justify-between min-h-[250px]"
            >
              <div>
                <div className="text-[10px] font-medium tracking-[0.05em] text-[#6B3CF5]">
                  {card.num}
                </div>
                <h3 className="mt-2.5 text-[18px] font-medium leading-[1.3] text-[#3F2B46]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.48] text-[#69576F]">{card.desc}</p>
              </div>

              <button
                type="button"
                onClick={card.onClick}
                className="mt-5 self-start text-[12px] font-medium text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5] transition"
              >
                {card.actionLabel}
              </button>
            </div>
          ))}
        </div>

        {/* Dizio Studio Live Service Preview Card */}
        <div className="mt-[10px] rounded-[24px] bg-[#150A19] p-8 lg:p-10 text-white grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] font-medium text-[#A68BFF]">
              <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
              РАБОЧИЙ СЕРВИС КОМПЛЕКТАЦИИ · Dizio Studio
            </div>
            <h3 className="mt-4 text-[28px] font-medium leading-[1.2] text-white">
              Собирайте спецификацию зала по зонам, управляйте агентским бонусом и согласовывайте смету с заказчиком по ссылке
            </h3>
            <p className="mt-3 text-[13px] leading-[1.5] text-white/70 max-w-[680px]">
              Для постоянных партнёров и комплектаторов работает веб-кабинет Dizio Studio: таблица спецификации с автоматическим расчётом кубатуры груза и НДС 20%, примерочная моделей на фото зала, режим «Глазами заказчика» со скрытием агентской комиссии и живой трекер цеха.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="https://nickser2002.github.io/dizio-studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#6B3CF5] px-6 py-3.5 text-[13px] font-medium text-white hover:bg-[#5c2ee8] transition inline-flex items-center gap-2"
              >
                <span>Перейти в сервис Dizio Studio</span>
                <ExternalLink size={15} />
              </a>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections' })}
                className="rounded-full bg-white/10 px-5 py-3.5 text-[13px] font-medium text-white hover:bg-white/18 transition"
              >
                Готовые подборки под зал
              </button>
            </div>
          </div>

          {/* Schematic UI Preview of Dizio Studio */}
          <div className="rounded-[20px] bg-white/[0.06] p-5 space-y-3">
            <div className="flex items-center justify-between text-[11px] text-white/60 pb-2 border-b border-white/10">
              <span>Dizio Studio · Спецификация «Ресторан Терраса»</span>
              <span className="rounded-full bg-[#6B3CF5]/30 px-2.5 py-0.5 text-[#C7B6FF]">
                Бонус скрыт от заказчика
              </span>
            </div>
            {[
              ['Кресло Лилия · Кат. 3 Easy Clean', '42 шт.', '1 411 200 ₽'],
              ['Диван Альто 1600 мм · Кат. 3', '10 шт.', '720 000 ₽'],
              ['Стол Сона Ø800 · Массив бука', '12 шт.', '376 800 ₽'],
            ].map(([name, qty, sum]) => (
              <div
                key={name}
                className="rounded-[12px] bg-white/[0.05] px-3.5 py-2.5 flex items-center justify-between text-[12px]"
              >
                <span className="text-white/90 truncate pr-2">{name}</span>
                <div className="flex items-center gap-4 shrink-0 tabular-nums">
                  <span className="text-white/55">{qty}</span>
                  <span className="font-medium text-white">{sum}</span>
                </div>
              </div>
            ))}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[12px] tabular-nums">
              <span className="text-white/55">Объём партии: 18.4 м³ · 24 раб. дня</span>
              <span className="font-semibold text-white">2 508 000 ₽ с НДС</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
