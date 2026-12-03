import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const LANG_STORAGE_KEY = 'eco2-lang';

export function parseLocationPath(rawPath) {
  const cleaned = (rawPath || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (cleaned === '/cs') {
    return { lang: 'cs', basePath: '/', fullPath: '/cs' };
  }
  if (cleaned.startsWith('/cs/')) {
    const rest = cleaned.slice(3) || '/';
    return { lang: 'cs', basePath: rest, fullPath: `/cs${rest}` };
  }
  return { lang: 'en', basePath: cleaned, fullPath: cleaned };
}

export function buildLocalizedPath(to, lang) {
  if (!to) return lang === 'cs' ? '/cs' : '/';
  const [rawPathname, hash] = to.split('#');
  const { basePath } = parseLocationPath(rawPathname || '/');
  const localized =
    lang === 'cs' ? (basePath === '/' ? '/cs' : `/cs${basePath}`) : basePath;
  return hash ? `${localized}#${hash}` : localized;
}

const RouterContext = createContext({
  lang: 'en',
  path: '/',
  fullPath: '/',
  navigate: () => {},
  setLang: () => {},
});

export function RouterProvider({ children }) {
  const [fullPath, setFullPath] = useState(() => {
    if (typeof window === 'undefined') return '/';
    const initial = parseLocationPath(window.location.pathname);

    // Auto-prefer Czech on root '/' if user previously chose 'cs' or browser is Czech
    if (initial.fullPath === '/') {
      try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        const browserCs =
          typeof navigator !== 'undefined' &&
          navigator.language?.toLowerCase().startsWith('cs');
        if (saved === 'cs' || (!saved && browserCs)) {
          window.history.replaceState({}, '', '/cs' + window.location.hash);
          return '/cs';
        }
      } catch {}
    }
    return initial.fullPath;
  });

  useEffect(() => {
    function handlePopState() {
      setFullPath(parseLocationPath(window.location.pathname).fullPath);
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const parsed = useMemo(() => parseLocationPath(fullPath), [fullPath]);

  const navigate = useCallback(
    (to, options = {}) => {
      if (typeof window === 'undefined') return;
      const targetLang = options.lang ?? parsed.lang;
      const localized = options.raw ? to : buildLocalizedPath(to, targetLang);
      const [rawNextPath, hash] = localized.split('#');
      const nextParsed = parseLocationPath(rawNextPath);
      const curParsed = parseLocationPath(window.location.pathname);

      if (nextParsed.fullPath !== curParsed.fullPath) {
        window.history.pushState(
          {},
          '',
          hash ? `${nextParsed.fullPath}#${hash}` : nextParsed.fullPath
        );
        setFullPath(nextParsed.fullPath);
        if (hash) {
          requestAnimationFrame(() => {
            document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
          });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
        return;
      }

      if (hash) {
        window.history.replaceState({}, '', `${nextParsed.fullPath}#${hash}`);
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }
    },
    [parsed.lang]
  );

  const setLang = useCallback(
    (nextLang) => {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {}
      const hash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
      const target = hash ? `${parsed.basePath}#${hash}` : parsed.basePath;
      navigate(target, { lang: nextLang });
    },
    [navigate, parsed.basePath]
  );

  const value = useMemo(
    () => ({
      lang: parsed.lang,
      path: parsed.basePath,
      fullPath: parsed.fullPath,
      navigate,
      setLang,
    }),
    [parsed.lang, parsed.basePath, parsed.fullPath, navigate, setLang]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

export function RouteLink({ to, raw = false, onClick, children, ...rest }) {
  const { lang, navigate } = useRouter();
  const href = raw ? to : buildLocalizedPath(to, lang);

  function handleClick(event) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    navigate(to, { raw });
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
