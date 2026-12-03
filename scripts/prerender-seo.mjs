import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BASE_PATHS,
  DEFAULT_OG_IMAGE,
  ROUTES_META_BY_LANG,
  SITE_URL,
  SUBPAGE_CARDS_BY_LANG,
} from '../src/seo/routesMeta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const buildDir = path.join(rootDir, 'build');
const publicDir = path.join(rootDir, 'public');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function injectRouteSeo(baseHtml, meta) {
  const enUrl = meta.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${meta.path}`;
  const csUrl = meta.path === '/' ? `${SITE_URL}/cs` : `${SITE_URL}/cs${meta.path}`;
  const canonicalUrl = meta.lang === 'cs' ? csUrl : enUrl;

  const titleEsc = escapeHtml(meta.title);
  const descEsc = escapeHtml(meta.description);
  const headingEsc = escapeHtml(meta.heading);

  const cards = SUBPAGE_CARDS_BY_LANG[meta.lang] || SUBPAGE_CARDS_BY_LANG.en;
  const prefix = meta.lang === 'cs' ? '/cs' : '';
  const homeHref = meta.lang === 'cs' ? '/cs' : '/';
  const homeLabel = meta.lang === 'cs' ? 'Přehled' : 'Overview';

  const navHtml = cards
    .map(
      (c) =>
        `<li><a href="${prefix}${c.to}">${escapeHtml(c.title)}</a> — ${escapeHtml(c.summary)}</li>`
    )
    .join('');

  let html = baseHtml;
  html = html.replace(/<html\s+lang="[^"]*">/, `<html lang="${meta.lang}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="en" href="${enUrl}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="cs"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="cs" href="${csUrl}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
    `<link rel="alternate" hreflang="x-default" href="${enUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:locale" content="${meta.locale}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<script id="eco2-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="eco2-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`
  );
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main><h1>${headingEsc}</h1><p>${descEsc}</p><nav><ul><li><a href="${homeHref}">${homeLabel}</a></li>${navHtml}</ul></nav></main></noscript>`
  );

  return html;
}

async function run() {
  const baseIndexPath = path.join(buildDir, 'index.html');
  const baseHtml = await fs.readFile(baseIndexPath, 'utf8');

  const allMetas = [
    ...Object.values(ROUTES_META_BY_LANG.en),
    ...Object.values(ROUTES_META_BY_LANG.cs),
  ];

  for (const meta of allMetas) {
    const rendered = injectRouteSeo(baseHtml, meta);
    if (meta.fullPath === '/') {
      await fs.writeFile(baseIndexPath, rendered, 'utf8');
    } else {
      const routeDir = path.join(buildDir, meta.fullPath.slice(1));
      await fs.mkdir(routeDir, { recursive: true });
      await fs.writeFile(path.join(routeDir, 'index.html'), rendered, 'utf8');
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemapEntries = [];

  for (const basePath of BASE_PATHS) {
    const enLoc = basePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${basePath}`;
    const csLoc = basePath === '/' ? `${SITE_URL}/cs` : `${SITE_URL}/cs${basePath}`;
    const priority = basePath === '/' ? '1.0' : '0.8';

    for (const loc of [enLoc, csLoc]) {
      sitemapEntries.push(`  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enLoc}" />
    <xhtml:link rel="alternate" hreflang="cs" href="${csLoc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enLoc}" />
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`);
    }
  }

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.join('\n')}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(buildDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');
  await fs.writeFile(path.join(buildDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `✓ Prerendered static SEO HTML + hreflang + JSON-LD + sitemap.xml for ${allMetas.length} bilingual routes (EN + CS).`
  );
}

run();
