import React, { useEffect, useState } from 'react';
import { Moon, Sun } from '@phosphor-icons/react';
import { getCopy } from '../data/airContent';
import { useRouter } from '../router';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(value) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = value ?? 'light dark';
  }
}

export function ThemeToggle() {
  const { lang } = useRouter();
  const t = getCopy(lang).footer;
  const [stored, setStored] = useState(() => readStoredScheme());
  const [system, setSystem] = useState(() => getSystemScheme());

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      setSystem(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handleMediaChange);

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        const next = readStoredScheme();
        setStored(next);
        applyMetaScheme(next);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      media.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const resolvedScheme = stored ?? system;
  const nextLabel =
    resolvedScheme === 'dark' ? t.switchToLightAria : t.switchToDarkAria;

  function handleToggle() {
    const target = resolvedScheme === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemScheme();

    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
      setStored(null);
      applyMetaScheme(null);
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {}
    setStored(target);
    applyMetaScheme(target);
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={nextLabel}
      className="theme-toggle r-pill inline-flex h-9 items-center gap-2 border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3.5 text-xs font-medium text-[var(--ink-primary)] transition-[background-color,border-color] duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
    >
      <span className="theme-option-light items-center gap-1.5">
        <Moon size={15} weight="regular" aria-hidden="true" />
        <span>{t.darkMode}</span>
      </span>
      <span className="theme-option-dark items-center gap-1.5">
        <Sun size={15} weight="regular" aria-hidden="true" />
        <span>{t.lightMode}</span>
      </span>
    </button>
  );
}
