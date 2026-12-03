import React from 'react';
import { getCopy } from '../data/airContent';
import { useRouter } from '../router';

export function LanguageSwitch({ className = '' }) {
  const { lang, setLang } = useRouter();
  const t = getCopy(lang).footer;

  return (
    <div
      role="group"
      aria-label={t.langSwitchAria}
      className={`r-pill inline-flex h-9 items-center border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-0.5 text-xs font-medium ${className}`}
    >
      {['cs', 'en'].map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            className={`r-pill h-full px-2.5 uppercase transition-colors ${
              active
                ? 'bg-[var(--accent)] font-semibold text-[var(--accent-ink)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
