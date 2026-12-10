import React from 'react';
import { Moon, Sun } from '@phosphor-icons/react';
import { getCopy } from '../data/schoolContent';
import { useColorScheme } from '../lib/colorScheme';
import { useRouter } from '../router';

export function ThemeToggle() {
  const { lang } = useRouter();
  const t = getCopy(lang).footer;
  const { scheme, toggle } = useColorScheme();
  const label = scheme === 'dark' ? t.switchToLightAria : t.switchToDarkAria;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className="theme-toggle inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface text-ink-2 transition-colors hover:border-hairline-strong hover:text-ink"
    >
      <span className="theme-icon-to-dark items-center">
        <Moon size={16} weight="regular" aria-hidden="true" />
      </span>
      <span className="theme-icon-to-light items-center">
        <Sun size={16} weight="regular" aria-hidden="true" />
      </span>
    </button>
  );
}
