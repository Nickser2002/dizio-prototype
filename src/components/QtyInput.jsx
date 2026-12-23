import React, { useEffect, useRef, useState } from 'react';

// Редактируемое число в счётчиках «− N шт. +». Без бордера, прозрачный фон, 14px.
export default function QtyInput({ value, onCommit, min = 1, max = 9999, suffix = 'шт.', className = '', ariaLabel = 'Количество' }) {
  const [draft, setDraft] = useState(String(value));
  const [focused, setFocused] = useState(false);
  const ref = useRef(null);
  useEffect(() => { if (!focused) setDraft(String(value)); }, [value, focused]);
  const commit = () => {
    let n = parseInt(draft, 10);
    if (!Number.isFinite(n) || n < min) n = min;
    if (n > max) n = max;
    setDraft(String(n));
    if (n !== value) onCommit(n);
  };
  const stop = (e) => e.stopPropagation();
  return (
    <span
      className={'inline-flex items-baseline justify-center text-[14px] font-medium tabular-nums cursor-text whitespace-nowrap ' + className}
      onClick={(e) => { e.stopPropagation(); ref.current && ref.current.focus(); }}
    >
      <input
        ref={ref}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={ariaLabel}
        value={draft}
        onClick={stop}
        onMouseDown={stop}
        onFocus={(e) => { setFocused(true); e.target.select(); }}
        onChange={(e) => setDraft(e.target.value.replace(/[^0-9]/g, '').slice(0, String(max).length))}
        onBlur={() => { setFocused(false); commit(); }}
        onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') e.currentTarget.blur(); }}
        style={{ width: Math.max(1, draft.length) + 0.4 + 'ch' }}
        className="appearance-none border-0 outline-none bg-transparent p-0 m-0 text-center text-[14px] font-medium tabular-nums text-inherit"
      />
      {suffix ? <span className="ml-[0.25em]">{suffix}</span> : null}
    </span>
  );
}
