# ECO₂ — Student-Built Indoor Air Sensor (`eco2.cloud`)

Website and interactive 3D hardware viewer for **ECO₂**, a student hardware startup building an affordable indoor CO₂, temperature, and humidity sensor from scratch.

## Hardware Overview

- **Enclosure**: 3D-printed matte-white PLA rectangular bar with rounded left/right sides, flat front face, and zero display clutter.
- **Five Front LEDs**:
  - `≤ 1,000 ppm`: all 5 LEDs stay green
  - `1,100–1,500 ppm`: +1 LED shifts from green to orange every `100 ppm`
  - `1,600–2,000 ppm`: +1 LED shifts from orange to red every `100 ppm`
  - `> 2,000 ppm`: all 5 red LEDs blink continuously
- **Rear I/O & Airflow**: Rear circular air-intake opening and USB-C power port.
- **Optional Underglow & Connectivity**: Toggleable bottom ambient underglow in the interactive 360° WebGL viewer, plus local ESP32 Wi-Fi telemetry without mandatory cloud accounts.

## Features

- **Bilingual (`EN` + `CS`)**: Full English (`/`, `/how-it-works`, `/co2-levels`, `/ndir-vs-eco2`, `/science`, `/story`, `/faq`) and Czech (`/cs`, `/cs/...`) routes.
- **Interactive 360° Three.js Viewer**: Real-time PPM slider, preset room scenarios, front/rear camera presets, and underglow toggle.
- **Static SEO Prerendering**: Build-time HTML generation for all 14 localized routes with canonical URLs, `hreflang` alternates, Open Graph / Twitter cards, Schema.org JSON-LD (`WebSite`, `Product`, `TechArticle`, `FAQPage`, `AboutPage`), `sitemap.xml`, and `robots.txt`.
- **Light & Dark Theme**: System-aware light/dark theme with persistent preference toggle.

## Tech Stack

- React 19 + Vite 8 + Tailwind CSS v4
- Three.js (`three`) + Motion (`motion/react`)
- Self-hosted Manrope Variable & IBM Plex Mono fonts
- Vitest + React Testing Library

## Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run unit and route tests
npm run build    # Build bundle + prerender static SEO routes into build/
```
