import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';
const SYNC_EVENT = 'eco2-theme-sync';

export function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function readStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(value) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.content = value ?? 'light dark';
}

/**
 * Resolved page theme ('light' | 'dark'), kept in sync across every
 * consumer (theme toggles, the 3D scene) and across tabs.
 */
export function useColorScheme() {
  const [stored, setStored] = useState(() => readStoredScheme());
  const [system, setSystem] = useState(() => getSystemScheme());

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const onMedia = (event) => setSystem(event.matches ? 'dark' : 'light');
    media?.addEventListener?.('change', onMedia);

    const onSync = () => setStored(readStoredScheme());
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      const next = readStoredScheme();
      setStored(next);
      applyMetaScheme(next);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    window.addEventListener('storage', onStorage);

    return () => {
      media?.removeEventListener?.('change', onMedia);
      window.removeEventListener(SYNC_EVENT, onSync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const scheme = stored ?? system;

  const toggle = useCallback(() => {
    const target = scheme === 'dark' ? 'light' : 'dark';
    // Choosing the system theme clears the override so the page follows the OS again.
    const next = target === getSystemScheme() ? null : target;
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
    applyMetaScheme(next);
    setStored(next);
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, [scheme]);

  return { scheme, toggle };
}
