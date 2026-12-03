import React from 'react';

export function BrandMark({ className = '' }) {
  return (
    <span className={`group/brand inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0 text-[var(--ink-primary)]"
      >
        <path
          d="M32 3 59 18 32 33 5 18Z"
          className="transition-transform duration-300 ease-out group-hover/brand:-translate-y-[2px]"
        />
        <path d="M4 23 29 37 29 61 4 47Z" opacity="0.58" />
        <path d="M35 37 60 23 60 47 35 61Z" opacity="0.82" />
      </svg>
      <span className="text-[1.05rem] font-semibold tracking-[-0.03em] text-[var(--ink-primary)]">
        ECO<sub className="text-[0.68em] font-semibold">2</sub>
      </span>
    </span>
  );
}
