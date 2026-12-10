# ECO₂: 3D school air quality platform (`eco2.cloud`)

B2B SaaS website and interactive 3D school digital twin for **ECO₂**: turnkey installation of off-the-shelf **IKEA air quality sensors** (**ALPSTUGA** Matter/Thread CO₂ & **VINDSTYRKA** Zigbee), local **Home Assistant** backend, and an interactive **3D building model** for school principals, caretakers, and municipal founders.

## What ECO₂ Delivers

- **Zero Custom Hardware Manufacturing**: Uses CE-certified, mass-produced **IKEA ALPSTUGA** (CO₂, PM2.5, temperature, humidity via Matter/Thread) and **IKEA VINDSTYRKA** (PM2.5, tVOC, Zigbee mesh router).
- **Turnkey School Installation**: Weekend mounting across classrooms, Thread/Zigbee mesh coverage, and local Home Assistant mini-server setup.
- **Interactive 3D School Digital Twin**: Floor-by-floor Three.js WebGL building model with live room CO₂ status, principal KPIs, and automated hygiene alerts (Czech Decree 410/2005 Sb., `1,500 ppm` threshold).
- **Mobbin-grade minimalist SaaS design system**: crisp alabaster light (`#FBFBFD`) and obsidian dark (`#08090A`) palettes, tonal framing trays, hairline specular borders, monochrome pill CTAs, interactive full-width 3D school workspace with live floating pins and daily CO₂ sparkline, plus interactive hardware, notification, automation, and school cost estimator widgets.

## Features

- **Bilingual (`CS` + `EN`)**: Full English (`/`, `/platform`, `/hardware`, `/installation`, `/science`, `/faq`) and Czech (`/cs`, `/cs/...`) routes.
- **Static SEO Prerendering**: Build-time HTML generation for all 12 localized routes with canonical URLs, `hreflang` alternates, Open Graph / Twitter metadata, Schema.org JSON-LD, `sitemap.xml`, and `robots.txt`.
- **Light & Dark Theme**: System-aware light/dark theme synced between header and footer toggles.

## Tech Stack

- React 19 + Vite 8 + Tailwind CSS v4
- Three.js (`SchoolTwin3D.jsx`) + Motion (`motion/react`) + Phosphor Icons
- Self-hosted Manrope Variable & IBM Plex Mono fonts
- Vitest + React Testing Library

## Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run unit and route tests
npm run build    # Build bundle + prerender static SEO routes into build/
```
