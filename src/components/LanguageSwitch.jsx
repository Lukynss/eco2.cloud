import React from 'react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

export function LanguageSwitch({ className = '' }) {
  const { lang, setLang } = useRouter();
  const t = getCopy(lang).footer;

  return (
    <div role="group" aria-label={t.langSwitchAria} className={`seg ${className}`}>
      {['cs', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className="seg-item uppercase"
        >
          {code}
        </button>
      ))}
    </div>
  );
}
