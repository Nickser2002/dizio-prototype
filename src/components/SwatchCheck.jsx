import React from 'react';

// Отметка выбранного оттенка без обводки.
export default function SwatchCheck({ hex }) {
  let h = String(hex || '').replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const light = h.length === 6
    ? (parseInt(h.slice(0, 2), 16) * 299 + parseInt(h.slice(2, 4), 16) * 587 + parseInt(h.slice(4, 6), 16) * 114) / 1000 > 140
    : true;
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none"
      style={{ color: light ? 'var(--foreground)' : 'var(--card)' }}>
      <path d="M3.5 8.2 6.5 11l6-6.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
