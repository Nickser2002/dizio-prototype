import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS, findProduct } from '../data/dizioData';
import ProductCard from '../components/ProductCard';
import * as Solar from '../components/SolarIcons';
import { fixWidows } from '../utils/typography';

/**
 * Раскрытая страница кейса (по макету Figma 1553:2556 / 1794:985)
 * - Гибкая адаптация под реальную фактуру: показываются ТОЛЬКО известные поля и блоки (город, формат,
 *   посадка, карточки фактов, бюро/дизайнер, серийная мебель проекта). Пустые блоки и «неизвестно» убраны.
 * - Унификация горизонтальных и вертикальных фотографий:
 *   1) В верхней центральной карусели центральный кадр плавно подстраивает пропорцию под ориентацию снимка
 *      (широкий 16:10 для горизонтальных и 3:4 на ту же высоту 520px для вертикальных — без обрезки потолка и мебели),
 *      а боковые превью-слайды симметрично держат отступ 28px.
 *   2) Ниже выводится полная редакционная фотогалерея зала, объединяющая горизонтальные (2 в ряд / панорама)
 *      и вертикальные (3 или 2 в ряд 3:4) снимки с полноэкранным просмотром по клику.
 */

function FactSolarIcon({ type }) {
  if (type === 'seats') {
    return (
      <svg className="w-5 h-5 text-[#6B3CF5]" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 13V7.5C7 5.567 8.567 4 10.5 4h3C15.433 4 17 5.567 17 7.5V13M5 10.5c1.1 0 2 .9 2 2V16h10v-3.5c0-1.1.9-2 2-2s2 .9 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4.5c0-1.1.9-2 2-2ZM6 19v2M18 19v2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === 'calendar') {
    return (
      <svg className="w-5 h-5 text-[#6B3CF5]" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 3v4M16 3v4M3 10h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'bureau') {
    return (
      <svg className="w-5 h-5 text-[#6B3CF5]" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 20h16M6 20V7a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v13M15 11h2a2 2 0 0 1 2 2v7M9 9h3M9 13h3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 text-[#6B3CF5]" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 14.5V11a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3.5M3 13.5a2 2 0 0 1 2 2V18h14v-2.5a2 2 0 1 1 2 2V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3.5a2 2 0 0 1 0-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Умная группировка всех фото зала по ориентации (горизонтальные в 2-колоночные/широкие ряды, вертикальные в 3/2-колоночные ряды 3:4)
function groupPhotosForEditorialGrid(photos) {
  const rows = [];
  let landBuf = [];
  let portBuf = [];

  const flushLand = () => {
    while (landBuf.length >= 2) {
      rows.push({ kind: 'landscape-2', items: landBuf.splice(0, 2) });
    }
    if (landBuf.length === 1) {
      rows.push({ kind: 'landscape-1', items: landBuf.splice(0, 1) });
    }
  };

  const flushPort = () => {
    while (portBuf.length > 0) {
      if (portBuf.length === 4) {
        rows.push({ kind: 'portrait-2', items: portBuf.splice(0, 2) });
        rows.push({ kind: 'portrait-2', items: portBuf.splice(0, 2) });
      } else if (portBuf.length >= 3) {
        rows.push({ kind: 'portrait-3', items: portBuf.splice(0, 3) });
      } else if (portBuf.length === 2) {
        rows.push({ kind: 'portrait-2', items: portBuf.splice(0, 2) });
      } else {
        // Если остался 1 вертикальный и есть хотя бы 1 горизонтальный в буфере — объединим в асимметричный ряд 1/3 + 2/3!
        if (landBuf.length >= 1) {
          rows.push({
            kind: 'mixed-port-land',
            items: [portBuf.splice(0, 1)[0], landBuf.splice(0, 1)[0]],
          });
        } else {
          rows.push({ kind: 'portrait-1', items: portBuf.splice(0, 1) });
        }
      }
    }
  };

  for (let i = 0; i < photos.length; i++) {
    const ph = { ...photos[i], globalIdx: i };
    if (ph.orientation === 'landscape') {
      landBuf.push(ph);
      if (landBuf.length === 2) flushLand();
    } else {
      portBuf.push(ph);
      if (portBuf.length === 3) flushPort();
    }
  }
  flushPort();
  flushLand();
  return rows;
}

export default function ProjectDetailPage({
  projectId = 'misty-park',
  onNavigate,
  onAddToCart,
  onChangeProductQty,
  onOpenManager,
  onToast,
  cart = [],
  favorites = [],
  onToggleFavorite,
}) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : PROJECTS[0];
  const nextProject =
    PROJECTS[(Math.max(0, projectIndex) + 1) % PROJECTS.length];

  const photos = useMemo(
    () =>
      project.photos && project.photos.length > 0
        ? project.photos
        : [{ src: project.image, w: 1280, h: 960, orientation: 'landscape' }],
    [project]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setSlideIdx(0);
    setLightboxIdx(null);
  }, [project.id]);

  // Навигация с клавиатуры в лайтбоксе
  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  const activePhoto = photos[slideIdx] || photos[0];
  const prevPhoto = photos[(slideIdx - 1 + photos.length) % photos.length];
  const nextPhoto = photos[(slideIdx + 1) % photos.length];
  const isPortraitCenter = activePhoto.orientation === 'portrait';

  const kitProducts = useMemo(() => {
    return (project.kit || [])
      .map((entry) => ({
        entry,
        product: findProduct(entry.productId),
      }))
      .filter((x) => Boolean(x.product));
  }, [project]);

  const editorialRows = useMemo(
    () => groupPhotosForEditorialGrid(photos),
    [photos]
  );

  const handleAddWholeKit = (openCart = false) => {
    if (!onAddToCart || !project.kit?.length) return;
    onAddToCart(project.kit);
    if (openCart) onNavigate({ page: 'cart' });
  };

  const hasFacts = Array.isArray(project.facts) && project.facts.length > 0;
  const hasDesigner = Boolean(project.designerName || project.designerQuote);
  const hasFurniture = kitProducts.length > 0 || Boolean(project.customBatch);

  return (
    <div className="relative pt-6 lg:pt-[5rem] pb-0 md:pb-12 animate-fade-up overflow-x-clip">
      {/* Верхняя навигация: на мобилке по центру, на lg+ по краям сетки */}
      <div className="dizio-container px-4 lg:px-[0.625rem] mb-4 lg:mb-0 lg:absolute lg:top-[1.5rem] lg:left-0 lg:right-0 flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-3 text-[12px] text-[#9C90A2]">
        <div>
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
          / <span className="text-[#3F2B46]">{project.title}</span>
        </div>

        {PROJECTS.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'project', projectId: nextProject.id })
            }
            className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
          >
            Следующий проект: {nextProject.shortTitle} →
          </button>
        )}
      </div>

      {/* Центральный смысловой блок: 80px (5rem) от меню сверху и 80px (5rem) до центрального фото слайдера снизу */}
      <header className="dizio-container px-4 text-center">
        <h1 className="text-[26px] leading-[1.16] md:text-[40px] md:leading-[1.22] font-medium text-[#3F2B46] max-w-[44rem] mx-auto">
          {fixWidows(project.title)}
        </h1>

        {/* Пилюли локации, формата и посадочных мест — без дублирующего текста и без счётчика фото */}
        {(project.city || project.formatFull || project.badge || project.seats) && (
          <div className="mt-[1.375rem] flex flex-wrap items-center justify-center gap-2.5">
            {project.city && (
              <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[12px] font-medium text-[#3F2B46]">
                <svg className="w-3.5 h-3.5 text-[#6B3CF5]" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 8.667a1.667 1.667 0 1 0 0-3.334 1.667 1.667 0 0 0 0 3.334Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M3.333 6.96C3.333 4.213 5.422 2 8 2s4.667 2.213 4.667 4.96c0 2.948-2.437 5.83-4.084 6.84a1.11 1.11 0 0 1-1.166 0C5.77 12.79 3.333 9.908 3.333 6.96Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                <span>{project.city}</span>
              </span>
            )}

            {(project.formatFull || project.badge) && (
              <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[12px] font-medium text-[#3F2B46]">
                <svg className="w-3.5 h-3.5 text-[#6B3CF5]" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2.667 13.333h10.666M4 13.333V4.667c0-.737.597-1.334 1.333-1.334h5.334c.736 0 1.333.597 1.333 1.334v8.666M6.667 6.667h2.666M6.667 9.333h2.666"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{project.formatFull || project.badge}</span>
              </span>
            )}

            {project.seats && (
              <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[12px] font-medium text-[#3F2B46] tabular-nums">
                <svg className="w-3.5 h-3.5 text-[#6B3CF5]" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4.667 8.667V5a2.333 2.333 0 0 1 2.333-2.333h2A2.333 2.333 0 0 1 11.333 5v3.667M3.333 7.667c.737 0 1.334.596 1.334 1.333v2h6.666V9a1.333 1.333 0 1 1 2.667 0v2.667c0 .736-.597 1.333-1.333 1.333H3.333A1.333 1.333 0 0 1 2 11.667V9c0-.737.597-1.333 1.333-1.333Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{project.seats}</span>
              </span>
            )}
          </div>
        )}
      </header>

      {/* ======================================================================= */}
      {/* ВЕРХНЯЯ ЦЕНТРАЛЬНАЯ КАРУСЕЛЬ (по макету Figma 1679:790)                 */}
      {/* Боковые превью приподняты выше, центральный кадр динамически меняет     */}
      {/* ширину (16:10 <-> 3:4), а стрелки всегда в фиксированном положении      */}
      {/* и строго отцентрованы по нижней части слайдера.                         */}
      {/* ======================================================================= */}
      <section className="relative w-full mt-[3.5rem] lg:mt-[5rem] select-none">
        <div className="relative mx-auto w-full max-w-[100vw] h-[23rem] sm:h-[30rem] lg:h-[33.75rem] flex items-center justify-center">
          {/* Левый приподнятый превью-слайд (фиксированная позиция у левого края) */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + photos.length) % photos.length)
              }
              aria-label="Предыдущее фото"
              style={{
                right: 'calc(50% + 29.75rem)',
              }}
              className="hidden lg:block absolute -top-[8.75rem] w-[42rem] h-[26rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <img
                src={prevPhoto.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          )}

          {/* Центральный активный кадр: плавно меняет ширину под горизонтальный (16:10) или вертикальный (3:4) снимок */}
          <div
            onClick={() => setLightboxIdx(slideIdx)}
            style={{
              transition: 'width 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`relative z-10 h-full mx-4 rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] shadow-[0_20px_50px_rgba(63,43,70,0.08)] cursor-zoom-in ${
              isPortraitCenter
                ? 'w-[18.5rem] sm:w-[23.5rem] lg:w-[26.5rem]'
                : 'w-[calc(100%-2rem)] sm:w-[44rem] lg:w-[53.5rem]'
            }`}
          >
            <img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={`${project.title} — фото ${slideIdx + 1}`}
              className="w-full h-full object-cover animate-fade-up"
            />

            {/* Стеклянный пагинатор поверх фото — только десктоп (на мобилке точки под фото) */}
            {photos.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.44)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
                className="hidden md:inline-flex absolute left-1/2 -translate-x-1/2 bottom-4 z-20 h-[1.375rem] px-3 rounded-full items-center gap-[0.375rem]"
              >
                {photos.map((_, i) => {
                  const dist = Math.abs(i - slideIdx);
                  const sz =
                    dist === 0 ? '0.5rem' : dist === 1 ? '0.375rem' : '0.25rem';
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Фото ${i + 1}`}
                      style={{ width: sz, height: sz }}
                      className={`rounded-full transition-all duration-150 ${
                        i === slideIdx ? 'bg-[#6B3CF5]' : 'bg-[#6B3CF5]/55'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Правый приподнятый превью-слайд (фиксированная позиция у правого края, при 2 фото не дублирует левый) */}
          {photos.length > 2 && (
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % photos.length)}
              aria-label="Следующее фото"
              style={{
                left: 'calc(50% + 29.75rem)',
              }}
              className="hidden lg:block absolute -top-[8.75rem] w-[42rem] h-[26rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <img
                src={nextPhoto.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          )}

          {/* Круглые кнопки 48×48 влево / вправо: всегда фиксированы по X и отцентрованы по нижней части слайдера (под боковыми превью) */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + photos.length) % photos.length)
                }
                aria-label="Предыдущее фото"
                style={{
                  left: 'max(1.25rem, calc(50% - 32.75rem))',
                }}
                className="absolute bottom-6 lg:bottom-[6.75rem] z-20 w-[3rem] h-[3rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors duration-200 shadow-md flex items-center justify-center"
              >
                <Solar.ChevronLeft className="w-5 h-5" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => setSlideIdx((i) => (i + 1) % photos.length)}
                aria-label="Следующее фото"
                style={{
                  right: 'max(1.25rem, calc(50% - 32.75rem))',
                }}
                className="absolute bottom-6 lg:bottom-[6.75rem] z-20 w-[3rem] h-[3rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors duration-200 shadow-md flex items-center justify-center"
              >
                <Solar.ChevronRight className="w-5 h-5" strokeWidth={1.8} />
              </button>
            </>
          )}
        </div>

        {/* Мобильные точки слайдера строго ПОД фото, между фото и текстовой частью / кнопкой */}
        {photos.length > 1 && (
          <div className="md:hidden mt-3 flex items-center justify-center gap-2 px-4">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Фото ${i + 1}`}
                aria-pressed={i === slideIdx}
                className={`h-2 rounded-full transition-all duration-200 ${
                  i === slideIdx ? 'w-5 bg-[#6B3CF5]' : 'w-2 bg-[#D3CED6]'
                }`}
              />
            ))}
          </div>
        )}
      </section>

      {/* ======================================================================= */}
      {/* КАРТОЧКИ ФАКТОВ ПРОЕКТА (рендерятся только если факты известны) + CTA    */}
      {/* ======================================================================= */}
      <section className="dizio-container px-4 md:px-[0.625rem] mt-6 md:mt-10">
        {hasFacts && (
          <div
            className={[
              "grid grid-cols-1 gap-[0.75rem]",
              project.facts.length === 1
                ? "max-w-[24rem] mx-auto"
                : project.facts.length === 2
                  ? "sm:grid-cols-2 max-w-[48rem] mx-auto"
                  : project.facts.length === 3
                    ? "sm:grid-cols-3"
                    : "sm:grid-cols-2 lg:grid-cols-4",
            ].join(" ")}
          >
            {project.facts.map((fact, idx) => (
              <div
                key={idx}
                className="rounded-[1.5rem] bg-[#F6F4F9] p-7 min-h-[12.25rem] flex flex-col justify-between"
              >
                <span className="w-[2.625rem] h-[2.625rem] rounded-full bg-white flex items-center justify-center">
                  <FactSolarIcon type={fact.icon} />
                </span>

                <div className="mt-5">
                  <div className="text-[40px] font-medium leading-[1.15] text-[#3F2B46] tabular-nums">
                    {fact.value}
                  </div>
                  <p className="mt-2.5 text-[12px] leading-[1.45] text-[#69576F]">
                    {fact.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Центрированные кнопки действий (Figma 1695:781) */}
        <div
          className={`${
            hasFacts ? 'mt-8' : 'mt-2'
          } flex flex-wrap items-center justify-center gap-3`}
        >
          <button
            type="button"
            onClick={() =>
              onOpenManager({
                title: `Рассчитать похожий зал (${project.shortTitle})`,
                subtitle: 'Оставьте контакты — подберём мебель и посчитаем партию под вашу площадь.',
                withFile: true,
              })
            }
            className="h-[3.25rem] min-w-[16rem] px-7 rounded-full bg-[#6B3CF5] text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
          >
            Рассчитать похожий зал
          </button>

          {kitProducts.length > 0 && (
            <button
              type="button"
              onClick={() => handleAddWholeKit(true)}
              className="h-[3.25rem] min-w-[16rem] px-7 rounded-full bg-[#F6F4F9] text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
            >
              Открыть мебель в корзине
            </button>
          )}
        </div>
      </section>

      {/* ======================================================================= */}
      {/* БЛОК АВТОРА / ДИЗАЙНЕРА ПРОЕКТА (скрывается, если автора нет)           */}
      {/* ======================================================================= */}
      {hasDesigner && (
        <section className="dizio-container px-[0.625rem] mt-14">
          <div className="rounded-[1.5rem] bg-[#150A19] text-white p-7 sm:p-10">
            {project.designerQuote ? (
              <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-center">
                <div className="border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
                  <div className="text-[26px] font-medium leading-[1.25]">
                    {project.designerName}
                  </div>
                  {project.designerStudio && (
                    <div className="mt-1.5 text-[12px] text-white/60">
                      {project.designerStudio}
                    </div>
                  )}
                  {project.designerSite && (
                    <div className="mt-3 text-[12px] text-[#A98BFF]">
                      {project.designerSite}
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-[12px] text-[#A98BFF]">
                    Комментарий автора дизайн-проекта
                  </div>
                  <blockquote className="mt-3 text-[26px] leading-[1.42] text-white/95">
                    {project.designerQuote}
                  </blockquote>
                </div>
              </div>
            ) : (
              /* Компактная архитектурная карточка бюро, когда имя/сайт есть, но прямой цитаты и портрета нет */
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                  <div className="text-[12px] text-[#A98BFF]">
                    Архитектурное бюро и проектирование зала
                  </div>
                  <div className="mt-2 text-[26px] font-medium leading-[1.25]">
                    {project.designerName}
                  </div>
                  <div className="mt-1 text-[14px] text-white/65">
                    {[project.designerStudio, project.designerSite]
                      .filter(Boolean)
                      .join(', ')}
                  </div>
                </div>

                {project.authorStats?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-6 sm:gap-9">
                    {project.authorStats.map((st, idx) => (
                      <div key={idx}>
                        <div className="text-[14px] font-medium text-white">
                          {st.title}
                        </div>
                        <div className="mt-0.5 text-[12px] text-white/55">
                          {st.sub}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'home', hash: 'section-designers' })
                  }
                  className="h-[2.625rem] px-5 rounded-full bg-white/10 hover:bg-[#6B3CF5] text-[12px] font-medium text-white transition shrink-0 self-start lg:self-center"
                >
                  Условия для дизайнеров →
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ======================================================================= */}
      {/* МЕБЕЛЬ В ЭТОМ ПРОЕКТЕ (новые карточки ProductCard — если известна)      */}
      {/* ======================================================================= */}
      {hasFurniture ? (
        <section className="dizio-container px-[0.625rem] mt-16">
          <h2 className="text-center text-[40px] font-medium leading-[1.28] text-[#3F2B46]">
            Мебель в этом проекте
          </h2>

          <div
            className={[
              "mt-9 grid grid-cols-1 gap-[0.75rem]",
              kitProducts.length + (project.customBatch ? 1 : 0) === 1
                ? "max-w-[20rem] mx-auto"
                : kitProducts.length + (project.customBatch ? 1 : 0) === 2
                  ? "sm:grid-cols-2 max-w-[40rem] mx-auto"
                  : kitProducts.length + (project.customBatch ? 1 : 0) === 3
                    ? "sm:grid-cols-2 lg:grid-cols-3 max-w-[60rem] mx-auto"
                    : "sm:grid-cols-2 lg:grid-cols-4",
            ].join(" ")}
          >
            {kitProducts.map(({ product }) => (
              <ProductCard
                key={product.id}
                item={product}
                onNavigate={onNavigate}
                onAddToCart={onAddToCart}
                onChangeProductQty={onChangeProductQty}
                onToast={onToast}
                cart={cart}
                favorites={favorites}
                onToggleFavorite={onToggleFavorite}
              />
            ))}

            {project.customBatch && (
              <div className="rounded-[1.5rem] bg-[#F6F4F9] p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-flex h-[1.8125rem] items-center rounded-full bg-white px-3 text-[12px] font-medium text-[#6B3CF5]">
                    Нестандарт по чертежам
                  </span>
                  <h3 className="mt-4 text-[16px] font-medium leading-[1.32] text-[#3F2B46]">
                    {project.customBatch.title}
                  </h3>
                  <p className="mt-2.5 text-[12px] leading-[1.5] text-[#69576F]">
                    {project.customBatch.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenManager({
                      title: 'Рассчитать индивидуальные изделия по проекту',
                      subtitle: 'Прикрепите чертёж или визуализацию — изготовим на производстве Dizio.',
                      withFile: true,
                    })
                  }
                  className="mt-6 h-[2.75rem] w-full rounded-full bg-white text-[12px] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
                >
                  Рассчитать по чертежу
                </button>
              </div>
            )}
          </div>

          {kitProducts.length > 0 && (
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={() => handleAddWholeKit(true)}
                className="h-[3.25rem] px-8 rounded-full bg-[#6B3CF5] text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                Добавить комплект в корзину
              </button>
            </div>
          )}
        </section>
      ) : (
        /* Чистый компактный B2B-баннер внизу кейса, когда список артикулов не передан */
        <section className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-16">
          <div className="rounded-[1.5rem] bg-[#F6F4F9] px-5 sm:px-11 py-7 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[38rem]">
              <h2 className="text-[22px] sm:text-[26px] font-medium leading-[1.25] sm:leading-[1.28] text-[#3F2B46]">
                {fixWidows(`Понравились решения из проекта «${project.shortTitle}»?`)}
              </h2>
              <p className="mt-2.5 text-[14px] leading-[1.38] sm:leading-[1.45] text-[#69576F]">
                {fixWidows('Подберём серийные модели из каталога Dizio и изготовим диваны, кресла и столы под размеры и палитру вашего зала.')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="w-full sm:w-auto h-[3.125rem] px-6 rounded-full bg-white text-[14px] sm:text-[12px] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
              >
                Смотреть каталог
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenManager({
                    title: `Подобрать мебель как в проекте «${project.shortTitle}»`,
                    subtitle: 'Оставьте контакты — менеджер свяжется в Telegram или по телефону.',
                    withFile: true,
                  })
                }
                className="w-full sm:w-auto h-[3.125rem] px-7 rounded-full bg-[#6B3CF5] text-[14px] sm:text-[12px] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                Подобрать мебель под мой зал
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Переход ко всем проектам и следующему кейсу внизу страницы: на мобилке по центру друг под другом, на sm+ по краям */}
      <div className="dizio-container px-4 md:px-[0.625rem] mt-[var(--mob-section-gap)] md:mt-12 pt-6 border-t border-[#F0EDF1] flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 text-[14px]">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'projects' })}
          className="text-[#69576F] hover:text-[#3F2B46] transition"
        >
          ← Все реализованные проекты
        </button>

        {PROJECTS.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'project', projectId: nextProject.id })
            }
            className="font-medium text-[#3F2B46] hover:text-[#6B3CF5] transition"
          >
            Следующий проект: {nextProject.shortTitle} →
          </button>
        )}
      </div>

      {/* Полноэкранный Lightbox через Portal поверх шапки сайта */}
      {lightboxIdx !== null &&
        photos[lightboxIdx] &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[120] bg-[#150A19]/92 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Закрыть фото"
              className="absolute right-5 top-5 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white text-[26px] flex items-center justify-center transition"
            >
              ✕
            </button>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
                }}
                aria-label="Предыдущее фото"
                className="absolute left-4 sm:left-7 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/15 hover:bg-[#6B3CF5] text-white text-[26px] flex items-center justify-center transition"
              >
                ‹
              </button>
            )}

            <img
              src={photos[lightboxIdx].src}
              alt={`${project.title} — кадр ${lightboxIdx + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] rounded-[1.25rem] object-contain shadow-2xl"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((i) => (i + 1) % photos.length);
                }}
                aria-label="Следующее фото"
                className="absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/15 hover:bg-[#6B3CF5] text-white text-[26px] flex items-center justify-center transition"
              >
                ›
              </button>
            )}

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-[12px] text-white tabular-nums">
              {lightboxIdx + 1} / {photos.length}, {project.title}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
