import { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, ROUTES_META_BY_LANG, SITE_URL } from './routesMeta';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

export function SeoHead({ lang = 'en', path = '/' }) {
  useEffect(() => {
    const langRoutes = ROUTES_META_BY_LANG[lang] || ROUTES_META_BY_LANG.en;
    const meta = langRoutes[path] || langRoutes['/'];

    const enUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    const csUrl = path === '/' ? `${SITE_URL}/cs` : `${SITE_URL}/cs${path}`;
    const canonicalUrl = lang === 'cs' ? csUrl : enUrl;

    document.documentElement.lang = lang;
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', 'index, follow');

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });
    upsertLink('link[rel="alternate"][hreflang="en"]', {
      rel: 'alternate',
      hreflang: 'en',
      href: enUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="cs"]', {
      rel: 'alternate',
      hreflang: 'cs',
      href: csUrl,
    });
    upsertLink('link[rel="alternate"][hreflang="x-default"]', {
      rel: 'alternate',
      hreflang: 'x-default',
      href: enUrl,
    });

    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', meta.locale);
    upsertMeta('property', 'og:site_name', 'ECO₂ Air Sensors');
    upsertMeta('property', 'og:type', meta.ogType || 'website');
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

    let ldScript = document.getElementById('eco2-jsonld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'eco2-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(meta.jsonLd);
  }, [lang, path]);

  return null;
}
