export const SITE_URL = 'https://eco2.cloud';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/prototype-workbench.jpg`;

export const BASE_PATHS = [
  '/',
  '/how-it-works',
  '/co2-levels',
  '/ndir-vs-eco2',
  '/science',
  '/story',
  '/faq',
];

export const ROUTES_META_BY_LANG = {
  en: {
    '/': {
      path: '/',
      fullPath: '/',
      lang: 'en',
      locale: 'en_US',
      title: 'ECO₂ — Student-Built Indoor CO₂ Sensor | 5-LED Air Monitor',
      description:
        'ECO₂ is a student hardware startup building an affordable 3D-printed indoor CO₂, temperature, and humidity sensor from scratch with five intuitive front LEDs and local ESP32 Wi-Fi.',
      heading: 'Good air for clearer thinking.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'ECO₂ Air Sensors',
          url: `${SITE_URL}/`,
          inLanguage: ['en', 'cs'],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'ECO₂ Air Sensors',
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/favicon.svg`,
          sameAs: [
            'https://www.instagram.com/eco2.sensors/',
            'https://www.facebook.com/profile.php?id=61595930057064',
            'https://x.com/eco2sensors',
            'https://github.com/LomkaKa1ff/eco2.cloud',
          ],
        },
      ],
    },
    '/how-it-works': {
      path: '/how-it-works',
      fullPath: '/how-it-works',
      lang: 'en',
      locale: 'en_US',
      title: 'How the 5-LED CO₂ Sensor Works — No Screen, Instant Clarity | ECO₂',
      description:
        'Explore how ECO₂ uses five front LEDs instead of a costly display to show indoor CO₂ from 400 to 2,000+ ppm, paired with rear air intake, USB-C power, and local ESP32 Wi-Fi.',
      heading: 'How the 5-LED sensor works.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'How the ECO₂ 5-LED Indoor CO₂ Sensor Works',
          inLanguage: 'en',
          url: `${SITE_URL}/how-it-works`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/co2-levels': {
      path: '/co2-levels',
      fullPath: '/co2-levels',
      lang: 'en',
      locale: 'en_US',
      title: 'Indoor CO₂ Levels Chart (400–2,500 ppm) & Room Ventilation Guide | ECO₂',
      description:
        'Complete indoor carbon dioxide ppm chart: what 400, 1,000, 1,500, and 2,000+ ppm feel like in bedrooms, offices, and classrooms, and how fast opening a window clears stale air.',
      heading: 'Indoor CO₂ levels & ventilation guide.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Indoor CO₂ Levels Chart (400–2,500 ppm) & Room Ventilation Guide',
          inLanguage: 'en',
          url: `${SITE_URL}/co2-levels`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/ndir-vs-eco2': {
      path: '/ndir-vs-eco2',
      fullPath: '/ndir-vs-eco2',
      lang: 'en',
      locale: 'en_US',
      title: 'NDIR vs. eCO₂ Sensors — How to Choose a True CO₂ Monitor | ECO₂',
      description:
        'Understand the difference between real optical NDIR CO₂ sensors and cheap VOC-based eCO₂ estimates, and how dropping the screen keeps true CO₂ sensing affordable.',
      heading: 'NDIR vs. eCO₂: how to choose a CO₂ monitor.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'NDIR vs. eCO₂ (TVOC) Sensors: How to Choose a True CO₂ Monitor',
          inLanguage: 'en',
          url: `${SITE_URL}/ndir-vs-eco2`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/science': {
      path: '/science',
      fullPath: '/science',
      lang: 'en',
      locale: 'en_US',
      title: 'Why Indoor CO₂ Affects Focus & Decision-Making (Harvard Study) | ECO₂',
      description:
        'Peer-reviewed evidence from Environmental Health Perspectives and UK HSE guidelines on indoor ventilation, carbon dioxide concentration, and cognitive performance.',
      heading: 'The science of fresh air and focus.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Why Indoor CO₂ and Ventilation Shape Cognitive Focus',
          inLanguage: 'en',
          url: `${SITE_URL}/science`,
          image: `${SITE_URL}/images/study-preview.png`,
        },
      ],
    },
    '/story': {
      path: '/story',
      fullPath: '/story',
      lang: 'en',
      locale: 'en_US',
      title: 'Building a 3D-Printed CO₂ Sensor from Scratch — Student Startup | ECO₂',
      description:
        'Follow our student startup journey designing, 3D-printing, and hand-assembling an open, local-first ESP32 indoor CO₂ sensor from zero.',
      heading: 'Built from scratch by students.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About ECO₂ — Student Hardware Startup',
          inLanguage: 'en',
          url: `${SITE_URL}/story`,
        },
      ],
    },
    '/faq': {
      path: '/faq',
      fullPath: '/faq',
      lang: 'en',
      locale: 'en_US',
      title: 'CO₂ Monitor Questions, Placement & Local Wi-Fi FAQ | ECO₂',
      description:
        'Answers to common questions about indoor CO₂ ppm thresholds, sensor placement, 5-LED indicators, local ESP32 Wi-Fi privacy, and student prototype availability.',
      heading: 'Frequently asked questions.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: 'en',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Is the ECO₂ sensor ready to buy yet?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Not yet — we are a student company building ECO2 from scratch. Each prototype is 3D-printed and assembled by hand while we finalize the hardware.',
              },
            },
            {
              '@type': 'Question',
              name: 'Why use five front LEDs instead of a screen?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Displays add significant hardware cost. Five front LEDs keep the sensor affordable and readable from across a room.',
              },
            },
          ],
        },
      ],
    },
  },
  cs: {
    '/': {
      path: '/',
      fullPath: '/cs',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'ECO₂ — Studentský senzor CO₂ do místnosti | 5 předních LED',
      description:
        'ECO₂ je český studentský startup vyvíjející dostupný 3D tištěný senzor CO₂, teploty a vlhkosti od nuly — s pěti přehlednými předními LED a lokálním ESP32 Wi-Fi bez cloudu.',
      heading: 'Čerstvý vzduch pro jasnější hlavu.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'ECO₂ Senzory vzduchu',
          url: `${SITE_URL}/cs`,
          inLanguage: ['cs', 'en'],
        },
      ],
    },
    '/how-it-works': {
      path: '/how-it-works',
      fullPath: '/cs/how-it-works',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Jak funguje 5-LED senzor CO₂ bez displeje | ECO₂',
      description:
        'Podívejte se, jak ECO₂ zobrazuje koncentraci CO₂ od 400 do 2 000+ ppm pomocí pěti předních LED po 100 ppm krocích, se zadním sáním vzduchu, USB-C a lokální ESP32 Wi-Fi.',
      heading: 'Jak funguje senzor s 5 LED.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'Jak funguje 5-LED interiérový senzor CO₂ ECO₂',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/how-it-works`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/co2-levels': {
      path: '/co2-levels',
      fullPath: '/cs/co2-levels',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Tabulka hladin CO₂ v místnosti (400–2 500 ppm) a jak správně větrat | ECO₂',
      description:
        'Přehledná tabulka hodnot CO₂ v ppm: co znamená 400, 1 000, 1 500 a nad 2 000 ppm v ložnici, pracovně nebo třídě a jak rychle vyvětrat.',
      heading: 'Hladiny CO₂ v místnosti a průvodce větráním.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Tabulka hladin CO₂ v místnosti (400–2 500 ppm) a průvodce větráním',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/co2-levels`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/ndir-vs-eco2': {
      path: '/ndir-vs-eco2',
      fullPath: '/cs/ndir-vs-eco2',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'NDIR vs. eCO₂ senzory — Jak vybrat skutečný měřič CO₂ | ECO₂',
      description:
        'Rozdíl mezi skutečným optickým NDIR senzorem CO₂ a levnými VOC odhady (eCO₂) — a proč raději šetříme na displeji než na přesnosti měření.',
      heading: 'NDIR vs. eCO₂: jak vybrat měřič CO₂.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'NDIR vs. eCO₂ senzory: Jak vybrat skutečný měřič CO₂',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/ndir-vs-eco2`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/science': {
      path: '/science',
      fullPath: '/cs/science',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Proč vydýchaný vzduch a CO₂ zhoršují soustředění (Studie Harvard) | ECO₂',
      description:
        'Vědecká data ze studie Environmental Health Perspectives a doporučení UK HSE o vlivu větrání a koncentrace CO₂ na soustředění a rozhodování.',
      heading: 'Věda o čerstvém vzduchu a soustředění.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Proč CO₂ a větrání v místnosti ovlivňují soustředění',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/science`,
          image: `${SITE_URL}/images/study-preview.png`,
        },
      ],
    },
    '/story': {
      path: '/story',
      fullPath: '/cs/story',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Vývoj 3D tištěného CO₂ senzoru od nuly — Studentská firma | ECO₂',
      description:
        'Příběh našeho studentského týmu: návrh, 3D tisk z matného PLA a ruční skládání vlastního ESP32 senzoru CO₂.',
      heading: 'Stavíme od nuly jako studenti.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'O projektu ECO₂ — Studentský hardwarový startup',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/story`,
        },
      ],
    },
    '/faq': {
      path: '/faq',
      fullPath: '/cs/faq',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Časté otázky o měření CO₂, umístění senzoru a lokální Wi-Fi | ECO₂',
      description:
        'Odpovědi na nejčastější otázky o hodnotách CO₂ v ppm, umístění senzoru na stole, 5-LED indikaci, soukromí lokální ESP32 Wi-Fi a dostupnosti prototypů.',
      heading: 'Často kladené otázky.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: 'cs',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Dá se už senzor ECO₂ koupit?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Zatím ne — jsme studentská firma a ECO2 vyvíjíme od nuly. Každý prototyp tiskneme na 3D tiskárně a skládáme ručně.',
              },
            },
            {
              '@type': 'Question',
              name: 'Proč používáte pět předních LED místo displeje?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Displej výrazně zvyšuje výrobní cenu. Pět předních LED udrží senzor cenově dostupný a čitelný na dálku přes celou místnost.',
              },
            },
          ],
        },
      ],
    },
  },
};

export const SUBPAGE_CARDS_BY_LANG = {
  en: [
    {
      to: '/how-it-works',
      title: 'How the 5-LED sensor works',
      summary: 'Step-by-step 100 ppm LED color table, rear airflow port, and local ESP32 telemetry.',
    },
    {
      to: '/co2-levels',
      title: 'Indoor CO₂ levels chart',
      summary: 'What 400, 1,000, 1,500, and 2,000+ ppm mean in bedrooms, offices, and classrooms.',
    },
    {
      to: '/ndir-vs-eco2',
      title: 'NDIR vs. eCO₂ sensors',
      summary: 'How to tell real optical CO₂ sensing apart from cheap VOC-based estimates.',
    },
    {
      to: '/science',
      title: 'Ventilation & focus research',
      summary: 'Inside the Harvard controlled office exposure study and UK HSE guidelines.',
    },
    {
      to: '/story',
      title: 'Our 3D-printed build story',
      summary: 'Why we print enclosures in matte PLA, wire prototypes by hand, and skip the screen.',
    },
    {
      to: '/faq',
      title: 'Placement, Wi-Fi & FAQ',
      summary: 'Where to put a CO₂ monitor in a room, how calibration works, and how to follow along.',
    },
  ],
  cs: [
    {
      to: '/how-it-works',
      title: 'Jak funguje 5-LED senzor',
      summary: 'Tabulka všech kroků po 100 ppm, zadní otvor na vzduch a lokální ESP32 Wi-Fi.',
    },
    {
      to: '/co2-levels',
      title: 'Tabulka hladin CO₂ v místnosti',
      summary: 'Co znamená 400, 1 000, 1 500 a nad 2 000 ppm v ložnici, kanceláři či třídě.',
    },
    {
      to: '/ndir-vs-eco2',
      title: 'NDIR vs. eCO₂ senzory',
      summary: 'Jak poznat skutečné optické měření CO₂ od levných odhadů z těkavých látek.',
    },
    {
      to: '/science',
      title: 'Větrání a soustředění',
      summary: 'Podrobnosti o kontrolované studii z Harvardu a doporučených limitech větrání.',
    },
    {
      to: '/story',
      title: 'Příběh 3D tištěného vývoje',
      summary: 'Proč tiskneme krabičky z matného PLA, pájíme prototypy ručně a nedáváme displej.',
    },
    {
      to: '/faq',
      title: 'Umístění, Wi-Fi a časté otázky',
      summary: 'Kam senzor v pokoji položit, jak funguje lokální síť a jak sledovat vývoj.',
    },
  ],
};
