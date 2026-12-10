export const SITE_URL = 'https://eco2.cloud';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/school-architecture.jpg`;

export const BASE_PATHS = [
  '/',
  '/platform',
  '/hardware',
  '/installation',
  '/science',
  '/faq',
];

export const ROUTES_META_BY_LANG = {
  en: {
    '/': {
      path: '/',
      fullPath: '/',
      lang: 'en',
      locale: 'en_US',
      title: 'ECO₂ | Live 3D air quality monitoring for schools',
      description:
        'Turnkey CO₂ and air quality monitoring for schools: IKEA sensors installed for you, a local Home Assistant server and a live 3D model of the whole building.',
      heading: 'Classroom air, live in 3D.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'ECO₂ School Air Platform',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Home Assistant',
          url: `${SITE_URL}/`,
          inLanguage: ['en', 'cs'],
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'ECO₂ School Air Platform',
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/favicon.svg`,
          sameAs: [
            'https://github.com/LomkaKa1ff/eco2.cloud',
            'https://www.instagram.com/eco2.sensors/',
            'https://x.com/eco2sensors',
            'https://www.facebook.com/profile.php?id=61595930057064',
          ],
        },
      ],
    },
    '/platform': {
      path: '/platform',
      fullPath: '/platform',
      lang: 'en',
      locale: 'en_US',
      title: '3D school model and local Home Assistant | ECO₂',
      description:
        'How ECO₂ pairs a Home Assistant server inside the school with an interactive 3D model, so principals and caretakers see CO₂, temperature and humidity floor by floor.',
      heading: '3D digital twin, powered by Home Assistant.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: '3D school digital twin and Home Assistant architecture',
          inLanguage: 'en',
          url: `${SITE_URL}/platform`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/hardware': {
      path: '/hardware',
      fullPath: '/hardware',
      lang: 'en',
      locale: 'en_US',
      title: 'IKEA ALPSTUGA and VINDSTYRKA sensors for schools | ECO₂',
      description:
        'Why we install off-the-shelf IKEA ALPSTUGA (Matter over Thread) and VINDSTYRKA (Zigbee) sensors instead of custom hardware: CE certified, affordable and easy to replace.',
      heading: 'Proven IKEA sensors, installed for you.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'IKEA ALPSTUGA and VINDSTYRKA for school air quality monitoring',
          inLanguage: 'en',
          url: `${SITE_URL}/hardware`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/installation': {
      path: '/installation',
      fullPath: '/installation',
      lang: 'en',
      locale: 'en_US',
      title: 'Turnkey sensor installation and pricing for schools | ECO₂',
      description:
        'A turnkey weekend installation: building survey, 3D model, IKEA sensor mounting, Thread and Zigbee mesh setup, and training for the principal and caretaker.',
      heading: 'Turnkey installation and pricing.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'ECO₂ turnkey school air monitoring installation',
          url: `${SITE_URL}/installation`,
        },
      ],
    },
    '/science': {
      path: '/science',
      fullPath: '/science',
      lang: 'en',
      locale: 'en_US',
      title: 'Classroom CO₂, focus and the 1,500 ppm limit | ECO₂',
      description:
        'What a Harvard study found about CO₂ and decision-making, and how Czech Decree 410/2005 Sb. limits classroom CO₂ to 1,500 ppm.',
      heading: 'Classroom air and student focus.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Why classroom CO₂ affects focus and decision-making',
          inLanguage: 'en',
          url: `${SITE_URL}/science`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/faq': {
      path: '/faq',
      fullPath: '/faq',
      lang: 'en',
      locale: 'en_US',
      title: 'FAQ for principals, caretakers and IT admins | ECO₂',
      description:
        'Answers on IKEA ALPSTUGA CO₂ measurement, local Home Assistant and GDPR, 3D school models, weekend installation and pricing.',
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
              name: 'Why IKEA sensors instead of your own hardware?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IKEA ALPSTUGA and VINDSTYRKA are CE certified, affordable and on the shelf when you need a spare. Our work is the installation, the Home Assistant setup and the 3D model.',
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
      title: 'ECO₂ | Živý 3D monitoring vzduchu ve školách',
      description:
        'Senzory IKEA nainstalované na klíč, lokální server Home Assistant a živý 3D model celé budovy. Přehled CO₂, teploty a vlhkosti pro ředitele i školníka.',
      heading: 'Vzduch ve třídách živě ve 3D.',
      ogType: 'website',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'ECO₂ 3D monitoring škol',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Home Assistant',
          url: `${SITE_URL}/cs`,
          inLanguage: ['cs', 'en'],
        },
      ],
    },
    '/platform': {
      path: '/platform',
      fullPath: '/cs/platform',
      lang: 'cs',
      locale: 'cs_CZ',
      title: '3D model školy a lokální Home Assistant | ECO₂',
      description:
        'Jak spolupracuje server Home Assistant přímo ve škole s interaktivním 3D modelem budovy po patrech a s upozorněním na překročení 1 500 ppm.',
      heading: '3D digitální dvojče na Home Assistantu.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: '3D digitální dvojče školy a architektura Home Assistant',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/platform`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/hardware': {
      path: '/hardware',
      fullPath: '/cs/hardware',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Senzory IKEA ALPSTUGA a VINDSTYRKA pro školy | ECO₂',
      description:
        'Proč nevyrábíme vlastní hardware a instalujeme ověřené senzory IKEA ALPSTUGA (Matter přes Thread) a VINDSTYRKA (Zigbee) s běžnou zárukou.',
      heading: 'Ověřené senzory IKEA, nainstalované za vás.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'Senzory IKEA ALPSTUGA a VINDSTYRKA pro monitorování škol',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/hardware`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/installation': {
      path: '/installation',
      fullPath: '/cs/installation',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Instalace senzorů ve škole na klíč a ceník | ECO₂',
      description:
        'Víkendová montáž IKEA senzorů po celé škole, tvorba 3D modelu z evakuačních plánků, nastavení lokálního Home Assistantu a zaškolení ředitele.',
      heading: 'Instalace na klíč a ceník.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Instalace 3D monitoringu kvality vzduchu ve školách na klíč',
          url: `${SITE_URL}/cs/installation`,
        },
      ],
    },
    '/science': {
      path: '/science',
      fullPath: '/cs/science',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Vliv CO₂ na soustředění žáků a vyhláška 410/2005 Sb. | ECO₂',
      description:
        'Co zjistila studie z Harvardu o CO₂ a rozhodování a jak vyhláška č. 410/2005 Sb. omezuje CO₂ ve třídách na 1 500 ppm.',
      heading: 'Kvalita vzduchu ve třídě a soustředění žáků.',
      ogType: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Proč CO₂ ve třídách ovlivňuje soustředění žáků',
          inLanguage: 'cs',
          url: `${SITE_URL}/cs/science`,
          image: DEFAULT_OG_IMAGE,
        },
      ],
    },
    '/faq': {
      path: '/faq',
      fullPath: '/cs/faq',
      lang: 'cs',
      locale: 'cs_CZ',
      title: 'Časté otázky pro ředitele škol, školníky a IT správce | ECO₂',
      description:
        'Odpovědi k senzorům IKEA ALPSTUGA, lokálnímu provozu Home Assistantu a GDPR, tvorbě 3D modelu budovy a cenám instalace.',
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
              name: 'Proč senzory z IKEA, a ne vlastní hardware?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'IKEA ALPSTUGA a VINDSTYRKA mají CE certifikaci, dostupnou cenu a náhradní kus koupíte hned v obchodě. Naše práce je instalace, nastavení Home Assistantu a 3D model.',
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
      to: '/platform',
      title: '3D platform and Home Assistant',
      summary: 'The interactive 3D model, alerts for the principal, and why everything runs inside the school.',
    },
    {
      to: '/hardware',
      title: 'IKEA ALPSTUGA and VINDSTYRKA',
      summary: 'Which IKEA sensor goes where, and why off-the-shelf beats custom hardware.',
    },
    {
      to: '/installation',
      title: 'Turnkey installation',
      summary: 'From evacuation plans to a live 3D model of your school in one weekend.',
    },
    {
      to: '/science',
      title: 'Classroom CO₂ and the legal limit',
      summary: 'The Harvard study on CO₂ and decision-making, and the 1,500 ppm classroom limit.',
    },
    {
      to: '/faq',
      title: 'Questions from principals and IT',
      summary: 'GDPR, the local server, IKEA warranty and ongoing support.',
    },
  ],
  cs: [
    {
      to: '/platform',
      title: '3D platforma a Home Assistant',
      summary: 'Interaktivní 3D model, upozornění pro ředitele a proč vše běží přímo ve škole.',
    },
    {
      to: '/hardware',
      title: 'Senzory IKEA ALPSTUGA a VINDSTYRKA',
      summary: 'Který senzor IKEA patří kam a proč sériový hardware vyhrává nad vlastní výrobou.',
    },
    {
      to: '/installation',
      title: 'Instalace na klíč',
      summary: 'Od evakuačních plánů po živý 3D model školy za jeden víkend.',
    },
    {
      to: '/science',
      title: 'CO₂ ve třídách a zákonný limit',
      summary: 'Studie z Harvardu o CO₂ a rozhodování a limit 1 500 ppm pro učebny.',
    },
    {
      to: '/faq',
      title: 'Otázky ředitelů a IT',
      summary: 'GDPR, lokální server, záruka IKEA a možnosti správy.',
    },
  ],
};
