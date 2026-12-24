import React, { useLayoutEffect, useRef, useState } from 'react';

// Общий наблюдатель для всех блоков: срабатывает один раз, когда блок подходит к нижней части экрана.
let sharedObserver = null;
const callbacks = new WeakMap();

function getObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const cb = callbacks.get(entry.target);
        if (!cb) continue;
        // Показываем, если блок вошёл в экран ИЛИ уже прокручен выше экрана (быстрый скролл, переход по якорю)
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          cb();
        }
      }
    },
    { threshold: 0, rootMargin: '0px 0px -40px 0px' }
  );
  return sharedObserver;
}

function unobserve(el) {
  callbacks.delete(el);
  if (sharedObserver) sharedObserver.unobserve(el);
}

function prefersReducedMotion() {
  try {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Деликатное появление блока при скролле: opacity 0 → 1 и мягкий сдвиг снизу вверх.
 * Срабатывает один раз. Блоки, которые уже видны при загрузке (первый экран), не скрываются.
 * Без JS, без IntersectionObserver или при prefers-reduced-motion всё сразу видно.
 *
 * distance: сдвиг в px (12 для заголовков, 16 для карточек и блоков)
 * delay: задержка в мс для лёгкого stagger (0 / 60 / 120 / 180)
 */
export default function Reveal({
  as: Tag = 'div',
  distance = 16,
  delay = 0,
  duration = 560,
  className = '',
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);
  // 'static' — без анимации (виден сразу), 'hidden' — ждёт появления, 'shown' — появился
  const [state, setState] = useState('static');

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return undefined;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // Уже в первом экране или выше — оставляем как есть, без скрытия
    if (rect.top < vh - 40 || rect.bottom <= 0) return undefined;

    setState('hidden');

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setState('shown');
      cleanup();
    };
    // Страховка: если блок оказался выше или внутри экрана после резкого скролла или смены контента
    const check = () => {
      const r = el.getBoundingClientRect();
      const h = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < h - 40) reveal();
    };
    function cleanup() {
      unobserve(el);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    }

    const observer = getObserver();
    callbacks.set(el, reveal);
    observer.observe(el);
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return cleanup;
  }, []);

  const revealClass =
    state === 'hidden' ? ' dz-reveal dz-reveal-hidden' : state === 'shown' ? ' dz-reveal dz-reveal-shown' : '';

  const mergedStyle =
    state === 'static'
      ? style
      : {
          ...style,
          '--dz-reveal-y': distance + 'px',
          '--dz-reveal-delay': delay + 'ms',
          '--dz-reveal-dur': duration + 'ms',
        };

  return (
    <Tag
      ref={ref}
      className={className + revealClass}
      style={mergedStyle}
      data-reveal={state === 'static' ? undefined : state}
      {...rest}
    >
      {children}
    </Tag>
  );
}
