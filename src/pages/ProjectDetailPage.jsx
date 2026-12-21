import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { PROJECTS, findProduct } from '../data/dizioData';
import ProductCard from '../components/ProductCard';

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
    <div className="pt-6 pb-12 animate-fade-up overflow-x-clip">
      {/* Верхняя строка: хлебные крошки + следующий кейс */}
      <div className="dizio-container px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-[0.75rem] text-[#9C90A2]">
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

      {/* Центральный заголовок, описание (если есть) и теги известных параметров (Figma 1679:788..1695:725) */}
      <header className="dizio-container px-4 mt-8 text-center">
        <h1 className="text-[2rem] sm:text-[2.25rem] font-medium leading-[1.2] text-[#3F2B46] max-w-[47.5rem] mx-auto">
          {project.title}
        </h1>

        {project.summary && (
          <p className="mt-[1.125rem] text-[1rem] leading-[1.45] text-[#69576F] max-w-[48.75rem] mx-auto">
            {project.summary}
          </p>
        )}

        {/* Пилюли локации, формата, мест и фото — выводятся только реально заполненные поля */}
        <div className="mt-[1.375rem] flex flex-wrap items-center justify-center gap-2.5">
          {project.city && (
            <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[0.75rem] font-medium text-[#3F2B46]">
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
            <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[0.75rem] font-medium text-[#3F2B46]">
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
            <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[0.75rem] font-medium text-[#3F2B46] tabular-nums">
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

          {photos.length > 1 && (
            <span className="h-[2.5rem] rounded-full bg-[#F6F4F9] px-4 inline-flex items-center gap-2 text-[0.75rem] font-medium text-[#69576F] tabular-nums">
              <span>{photos.length} фото интерьера</span>
            </span>
          )}
        </div>
      </header>

      {/* ======================================================================= */}
      {/* ВЕРХНЯЯ ЦЕНТРАЛЬНАЯ КАРУСЕЛЬ (унифицирована под горизонталь и вертикаль) */}
      {/* ======================================================================= */}
      <section className="relative w-full mt-10 select-none">
        <div className="relative mx-auto w-full max-w-[100vw] h-[23rem] sm:h-[30rem] lg:h-[33.75rem] flex items-center justify-center">
          {/* Левый приподнятый превью-слайд */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setSlideIdx((i) => (i - 1 + photos.length) % photos.length)
              }
              aria-label="Предыдущее фото"
              style={{
                right: isPortraitCenter
                  ? 'calc(50% + 14.5rem)'
                  : 'calc(50% + 28.5rem)',
                transition: 'right 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hidden lg:block absolute top-0 w-[34rem] h-[25.5rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] opacity-85 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <img
                src={prevPhoto.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          )}

          {/* Центральный активный кадр: плавно меняет ширину под горизонтальный (16:10) или вертикальный (3:4) снимок без обрезки */}
          <div
            onClick={() => setLightboxIdx(slideIdx)}
            style={{
              transition: 'width 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`relative z-10 h-full mx-4 rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] shadow-[0_20px_50px_rgba(63,43,70,0.08)] cursor-zoom-in ${
              isPortraitCenter
                ? 'w-[18.5rem] sm:w-[23.5rem] lg:w-[25.75rem]'
                : 'w-[calc(100%-2rem)] sm:w-[44rem] lg:w-[53.5rem]'
            }`}
          >
            <img
              key={activePhoto.src}
              src={activePhoto.src}
              alt={`${project.title} — фото ${slideIdx + 1}`}
              className="w-full h-full object-cover animate-fade-up"
            />

            {/* Стеклянный пагинатор снизу по центру */}
            {photos.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.44)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                }}
                className="absolute left-1/2 -translate-x-1/2 bottom-4 z-20 h-[1.375rem] px-3 rounded-full inline-flex items-center gap-[0.375rem]"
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

          {/* Правый приподнятый превью-слайд */}
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % photos.length)}
              aria-label="Следующее фото"
              style={{
                left: isPortraitCenter
                  ? 'calc(50% + 14.5rem)'
                  : 'calc(50% + 28.5rem)',
                transition: 'left 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="hidden lg:block absolute top-0 w-[34rem] h-[25.5rem] rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] opacity-85 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <img
                src={nextPhoto.src}
                alt=""
                className="w-full h-full object-cover"
              />
            </button>
          )}

          {/* Круглые кнопки 48×48 влево / вправо (Figma 1679:794 / 1679:797) */}
          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + photos.length) % photos.length)
                }
                aria-label="Предыдущее фото"
                style={{
                  left: isPortraitCenter
                    ? 'max(1rem, calc(50% - 17.5rem))'
                    : 'max(1rem, calc(50% - 31.5rem))',
                  transition: 'left 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute bottom-6 z-20 w-[3rem] h-[3rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors shadow-lg flex items-center justify-center"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => setSlideIdx((i) => (i + 1) % photos.length)}
                aria-label="Следующее фото"
                style={{
                  right: isPortraitCenter
                    ? 'max(1rem, calc(50% - 17.5rem))'
                    : 'max(1rem, calc(50% - 31.5rem))',
                  transition: 'right 420ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute bottom-6 z-20 w-[3rem] h-[3rem] rounded-full bg-[#3F2B46] text-white hover:bg-[#6B3CF5] transition-colors shadow-lg flex items-center justify-center"
              >
                ›
              </button>
            </>
          )}
        </div>
      </section>

      {/* ======================================================================= */}
      {/* КАРТОЧКИ ФАКТОВ ПРОЕКТА (рендерятся только если факты известны) + CTA    */}
      {/* ======================================================================= */}
      <section className="dizio-container px-[0.625rem] mt-10">
        {hasFacts && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
            {project.facts.map((fact, idx) => (
              <div
                key={idx}
                className="rounded-[1.5rem] bg-[#F6F4F9] p-7 min-h-[12.25rem] flex flex-col justify-between"
              >
                <span className="w-[2.625rem] h-[2.625rem] rounded-full bg-white flex items-center justify-center">
                  <FactSolarIcon type={fact.icon} />
                </span>

                <div className="mt-5">
                  <div className="text-[2rem] sm:text-[2.25rem] font-medium leading-[1.15] text-[#3F2B46] tabular-nums">
                    {fact.value}
                  </div>
                  <p className="mt-2.5 text-[0.75rem] leading-[1.45] text-[#69576F]">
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
            className="h-[3.25rem] min-w-[16rem] px-7 rounded-full bg-[#6B3CF5] text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
          >
            Рассчитать похожий зал
          </button>

          {kitProducts.length > 0 && (
            <button
              type="button"
              onClick={() => handleAddWholeKit(true)}
              className="h-[3.25rem] min-w-[16rem] px-7 rounded-full bg-[#F6F4F9] text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition flex items-center justify-center"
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
                  <div className="text-[1.5rem] font-medium leading-[1.25]">
                    {project.designerName}
                  </div>
                  {project.designerStudio && (
                    <div className="mt-1.5 text-[0.75rem] text-white/60">
                      {project.designerStudio}
                    </div>
                  )}
                  {project.designerSite && (
                    <div className="mt-3 text-[0.75rem] text-[#A98BFF]">
                      {project.designerSite}
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-[0.75rem] text-[#A98BFF]">
                    Комментарий автора дизайн-проекта
                  </div>
                  <blockquote className="mt-3 text-[1.25rem] sm:text-[1.5rem] leading-[1.42] text-white/95">
                    {project.designerQuote}
                  </blockquote>
                </div>
              </div>
            ) : (
              /* Компактная архитектурная карточка бюро, когда имя/сайт есть, но прямой цитаты и портрета нет */
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div>
                  <div className="text-[0.75rem] text-[#A98BFF]">
                    Архитектурное бюро и проектирование зала
                  </div>
                  <div className="mt-2 text-[1.5rem] font-medium leading-[1.25]">
                    {project.designerName}
                  </div>
                  <div className="mt-1 text-[0.8125rem] text-white/65">
                    {[project.designerStudio, project.designerSite]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>

                {project.authorStats?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-6 sm:gap-9">
                    {project.authorStats.map((st, idx) => (
                      <div key={idx}>
                        <div className="text-[0.9375rem] font-medium text-white">
                          {st.title}
                        </div>
                        <div className="mt-0.5 text-[0.75rem] text-white/55">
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
                  className="h-[2.625rem] px-5 rounded-full bg-white/10 hover:bg-[#6B3CF5] text-[0.75rem] font-medium text-white transition shrink-0 self-start lg:self-center"
                >
                  Условия для дизайнеров →
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ======================================================================= */}
      {/* ВСЕ ФОТОГРАФИИ ИНТЕРЬЕРА (унифицированная сетка горизонтали и вертикали) */}
      {/* ======================================================================= */}
      {photos.length > 1 && (
        <section className="dizio-container px-[0.625rem] mt-16">
          <div className="text-center">
            <h2 className="text-[1.75rem] sm:text-[2.25rem] font-medium leading-[1.28] text-[#3F2B46]">
              Фотографии зала
            </h2>
            <p className="mt-2 text-[0.875rem] text-[#9C90A2]">
              Нажмите на любой кадр, чтобы открыть фотографию целиком
            </p>
          </div>

          <div className="mt-8 space-y-[0.875rem]">
            {editorialRows.map((row, rIdx) => {
              if (row.kind === 'landscape-2') {
                return (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 md:grid-cols-2 gap-[0.875rem]"
                  >
                    {row.items.map((ph) => (
                      <button
                        key={ph.src}
                        type="button"
                        onClick={() => setLightboxIdx(ph.globalIdx)}
                        className="group relative aspect-[4/3] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                      >
                        <img
                          src={ph.src}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </button>
                    ))}
                  </div>
                );
              }

              if (row.kind === 'landscape-1') {
                const ph = row.items[0];
                return (
                  <button
                    key={rIdx}
                    type="button"
                    onClick={() => setLightboxIdx(ph.globalIdx)}
                    className="group relative aspect-[16/9] max-h-[36rem] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                  >
                    <img
                      src={ph.src}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                );
              }

              if (row.kind === 'mixed-port-land') {
                const [portPh, landPh] = row.items;
                return (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 lg:grid-cols-[1fr_1.78fr] gap-[0.875rem]"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(portPh.globalIdx)}
                      className="group relative h-[26rem] sm:h-[31rem] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                    >
                      <img
                        src={portPh.src}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(landPh.globalIdx)}
                      className="group relative h-[26rem] sm:h-[31rem] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                    >
                      <img
                        src={landPh.src}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                      />
                    </button>
                  </div>
                );
              }

              if (row.kind === 'portrait-3') {
                return (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-[0.875rem]"
                  >
                    {row.items.map((ph) => (
                      <button
                        key={ph.src}
                        type="button"
                        onClick={() => setLightboxIdx(ph.globalIdx)}
                        className="group relative aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                      >
                        <img
                          src={ph.src}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </button>
                    ))}
                  </div>
                );
              }

              if (row.kind === 'portrait-2') {
                return (
                  <div
                    key={rIdx}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-[0.875rem] max-w-[58rem] mx-auto"
                  >
                    {row.items.map((ph) => (
                      <button
                        key={ph.src}
                        type="button"
                        onClick={() => setLightboxIdx(ph.globalIdx)}
                        className="group relative aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                      >
                        <img
                          src={ph.src}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                        />
                      </button>
                    ))}
                  </div>
                );
              }

              // portrait-1
              const ph = row.items[0];
              return (
                <div key={rIdx} className="max-w-[28.5rem] mx-auto">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(ph.globalIdx)}
                    className="group relative aspect-[3/4] w-full rounded-[1.5rem] overflow-hidden bg-[#F6F4F9] block cursor-zoom-in"
                  >
                    <img
                      src={ph.src}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ======================================================================= */}
      {/* МЕБЕЛЬ В ЭТОМ ПРОЕКТЕ (новые карточки ProductCard — если известна)      */}
      {/* ======================================================================= */}
      {hasFurniture ? (
        <section className="dizio-container px-[0.625rem] mt-16">
          <h2 className="text-center text-[1.75rem] sm:text-[2.25rem] font-medium leading-[1.28] text-[#3F2B46]">
            Мебель в этом проекте
          </h2>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[0.75rem]">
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
                  <span className="inline-flex h-[1.8125rem] items-center rounded-full bg-white px-3 text-[0.75rem] font-medium text-[#6B3CF5]">
                    Нестандарт по чертежам
                  </span>
                  <h3 className="mt-4 text-[1.0625rem] font-medium leading-[1.32] text-[#3F2B46]">
                    {project.customBatch.title}
                  </h3>
                  <p className="mt-2.5 text-[0.75rem] leading-[1.5] text-[#69576F]">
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
                  className="mt-6 h-[2.75rem] w-full rounded-full bg-white text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#3F2B46] hover:text-white transition flex items-center justify-center"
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
                className="h-[3.25rem] px-8 rounded-full bg-[#6B3CF5] text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] transition flex items-center justify-center"
              >
                Добавить комплект в корзину
              </button>
            </div>
          )}
        </section>
      ) : (
        /* Чистый компактный B2B-баннер внизу кейса, когда список артикулов не передан */
        <section className="dizio-container px-[0.625rem] mt-16">
          <div className="rounded-[1.5rem] bg-[#F6F4F9] px-7 sm:px-11 py-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[38rem]">
              <h2 className="text-[1.5rem] font-medium leading-[1.28] text-[#3F2B46]">
                Понравились решения из проекта «{project.shortTitle}»?
              </h2>
              <p className="mt-2 text-[0.9375rem] leading-[1.45] text-[#69576F]">
                Подберём серийные модели из каталога Dizio и изготовим диваны, кресла и столы под размеры и палитру вашего зала.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'catalog', category: 'Все' })}
                className="h-[3.125rem] px-6 rounded-full bg-white text-[0.75rem] font-medium text-[#3F2B46] hover:bg-[#EDE7F5] transition"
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
                className="h-[3.125rem] px-7 rounded-full bg-[#6B3CF5] text-[0.75rem] font-medium text-white hover:bg-[#5b2ee6] transition"
              >
                Подобрать мебель под мой зал
              </button>
            </div>
          </div>
        </section>
      )}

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
              className="absolute right-5 top-5 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white text-[1.25rem] flex items-center justify-center transition"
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
                className="absolute left-4 sm:left-7 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/15 hover:bg-[#6B3CF5] text-white text-[1.5rem] flex items-center justify-center transition"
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
                className="absolute right-4 sm:right-7 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/15 hover:bg-[#6B3CF5] text-white text-[1.5rem] flex items-center justify-center transition"
              >
                ›
              </button>
            )}

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 text-[0.75rem] text-white tabular-nums">
              {lightboxIdx + 1} / {photos.length} · {project.title}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
