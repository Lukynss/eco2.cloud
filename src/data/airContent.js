export const LED_COLORS = {
  green: { name: 'green', hex: '#22C55E', glow: '#4ADE80', css: '#22C55E' },
  orange: { name: 'orange', hex: '#F97316', glow: '#FB923C', css: '#F97316' },
  red: { name: 'red', hex: '#EF4444', glow: '#F87171', css: '#EF4444' },
};

export const HERO_LED_STEPS = [
  { ppm: 650, label: '650' },
  { ppm: 1200, label: '1 200', labelEn: '1,200' },
  { ppm: 1500, label: '1 500', labelEn: '1,500' },
  { ppm: 1800, label: '1 800', labelEn: '1,800' },
  { ppm: 2200, label: '2 200', labelEn: '2,200' },
];

export const COPY = {
  en: {
    skipToContent: 'Skip to content',
    navAria: 'Primary',
    menu: 'Menu',
    testLedsCta: 'Test 5 LEDs',
    homeAria: 'ECO2 home',
    simReadingAria: (ppm) => `Simulated room reading ${ppm} ppm`,
    navLinks: [
      { href: '/', label: 'Overview' },
      { href: '/how-it-works', label: 'How it works' },
      { href: '/co2-levels', label: 'CO₂ guide' },
      { href: '/story', label: 'Our story' },
      { href: '/faq', label: 'FAQ' },
    ],
    footerLinks: [
      { href: '/', label: 'Overview' },
      { href: '/how-it-works', label: 'How 5 LEDs work' },
      { href: '/co2-levels', label: 'CO₂ levels chart' },
      { href: '/ndir-vs-eco2', label: 'NDIR vs. eCO₂' },
      { href: '/science', label: 'Science' },
      { href: '/story', label: 'Our story' },
      { href: '/faq', label: 'FAQ' },
    ],
    hero: {
      line1: 'Good air for ',
      line2: 'clearer thinking.',
      lead: "We're a student company building an indoor CO₂ sensor from scratch—3D-printed, assembled by hand, with five front LEDs instead of an expensive screen.",
      ctaPrimary: 'Explore 5-LED logic',
      ctaSecondary: 'See our roadmap',
      sliderLabel: 'Adjust CO2 level on 3D concept model',
      presetsAria: 'Quick CO2 presets for 3D model',
    },
    viewer3d: {
      canvasAria: (ppm) =>
        `Interactive 3D concept model of the 3D-printed white flat rectangular ECO2 sensor with rounded sides and five front LEDs at ${ppm} ppm`,
      viewsAria: '3D camera angle presets',
      views: {
        'hero-34': '3/4 View',
        front: 'Front (5 LEDs)',
        side: 'Rounded side',
        back: 'Back (Air & USB-C)',
      },
      underglow: (on) => `Underglow LEDs: ${on ? 'On' : 'Off'}`,
      turntableAria: 'Toggle 3D turntable rotation',
      turntable: 'Turntable',
    },
    explorer: {
      heading: 'Five front LEDs, no display.',
      lead: 'Green up to 1,000 ppm, then one LED shifts every 100 ppm through orange to red.',
      stepsLink: 'See all 100 ppm steps',
      sliderLabel: 'Adjust room reading',
      simPauseAiring: 'Pause airing',
      simPauseBuildup: 'Pause buildup',
      simStartAiring: 'Simulate airing',
      simStartBuildup: 'Simulate buildup',
      statusAria: (label) => `Ventilation status: ${label}`,
      temp: 'Temp',
      humidity: 'Humidity',
      flush: 'Flush',
      flushBalanced: 'Balanced',
      flushMin: (m) => `~${m} min`,
      windowOpen: 'Window open',
      closed: 'Closed',
      showChart: 'Show chart',
      showValues: 'Show values',
      tableCaption: 'Projected CO2 levels over 60 minutes with window open versus closed room',
      tableTime: 'Time',
      tableOpen: 'Window open',
      tableClosed: 'Closed room',
      presets: [
        { id: 'morning', label: 'Fresh morning room', ppm: 450 },
        { id: 'solo', label: 'Solo study desk', ppm: 650 },
        { id: 'meeting', label: 'Closed meeting room', ppm: 1250 },
        { id: 'crowded', label: 'Stuffy study session', ppm: 2200 },
      ],
      ledRules: [
        { range: '≤ 1,000 ppm', behavior: 'All 5 LEDs stay green' },
        { range: '1,100 – 1,500 ppm', behavior: '+1 LED turns orange every 100 ppm' },
        { range: '1,600 – 2,000 ppm', behavior: '+1 LED turns red every 100 ppm' },
        { range: '> 2,000 ppm', behavior: 'All 5 red LEDs blink continuously' },
      ],
    },
    journey: {
      heading: '3D-printed and assembled by hand.',
      lead: 'No factory run yet—we print our own enclosures, wire the ESP32 electronics by hand, and refine each revision step by step.',
      imgAlt:
        'Matte white 3D-printed horizontal rectangular ECO2 prototype facing forward with five glowing green LEDs, rear cable, and ESP32 circuit board beside it',
      caption:
        'Concept render of our 3D-printed white enclosure facing forward with five green LEDs, rear cable, and ESP32 module.',
      tabAria: 'Development view',
      tabRoadmap: 'Roadmap',
      tabJson: 'LAN JSON sample',
      localWifi: 'Local Wi-Fi',
      roadmap: [
        {
          id: 'concept',
          title: 'Concept & 5-LED scale',
          status: 'Done',
          isCurrent: false,
          isDone: true,
          note: 'Replaced costly screens with five front LEDs readable from across a room.',
        },
        {
          id: 'electronics',
          title: 'ESP32 breadboard prototype',
          status: 'In progress',
          isCurrent: true,
          isDone: false,
          note: 'Testing CO₂, temperature, and humidity readings over local Wi-Fi.',
        },
        {
          id: 'enclosure',
          title: '3D-printed shell & hand assembly',
          status: 'Next',
          isCurrent: false,
          isDone: false,
          note: 'Printing the flat white rounded enclosure with rear air intake and cable port.',
        },
        {
          id: 'pilots',
          title: 'First pilot units',
          status: 'Planned',
          isCurrent: false,
          isDone: false,
          note: 'Hand-assembled sensors tested in real classrooms and student workspaces.',
        },
      ],
    },
    science: {
      heading: 'Fresh air sharpens focus.',
      leadBefore: 'Controlled office trials in ',
      leadJournal: 'Environmental Health Perspectives',
      leadAfter:
        ' linked better ventilation with higher decision-making scores. CO₂ is a practical proxy for how stale room air has become.',
      pdfAria: 'Open the original Allen et al. study PDF',
      imgAlt:
        'First page of the Allen et al. Environmental Health Perspectives study on cognitive function, ventilation, and indoor carbon dioxide',
      compareLabel: 'Compare exposure conditions',
      tabAria: 'Ventilation study condition',
      profiles: [
        {
          id: 'green-plus',
          label: 'Green+ ventilation',
          ppmLabel: '~550 ppm',
          summary: 'Highest decision-task scores with steady fresh-air exchange.',
          domains: [
            { name: 'Crisis response', score: 97 },
            { name: 'Information usage', score: 94 },
            { name: 'Strategic thinking', score: 96 },
          ],
        },
        {
          id: 'conventional',
          label: 'Conventional office',
          ppmLabel: '~945 ppm',
          summary: 'Measurable dip in planning scores under standard ventilation.',
          domains: [
            { name: 'Crisis response', score: 74 },
            { name: 'Information usage', score: 66 },
            { name: 'Strategic thinking', score: 61 },
          ],
        },
        {
          id: 'elevated',
          label: 'Elevated CO₂ session',
          ppmLabel: '~1,400 ppm',
          summary: 'Sharpest drop in strategy and focus in closed rooms.',
          domains: [
            { name: 'Crisis response', score: 56 },
            { name: 'Information usage', score: 48 },
            { name: 'Strategic thinking', score: 41 },
          ],
        },
      ],
      benchmarks: [
        { range: '≤ 1,000 ppm', meaning: 'Well-ventilated room air.' },
        { range: '≥ 1,500 ppm', meaning: 'UK HSE sustained action threshold.' },
      ],
    },
    faq: {
      heading: 'Common questions.',
      items: [
        {
          id: 'student-build',
          question: 'Is the sensor ready to buy yet?',
          answer:
            'Not yet — we are a student company building ECO₂ from scratch. Each prototype will be 3D-printed and assembled by hand while we finalize the design.',
        },
        {
          id: 'no-display',
          question: 'Why five LEDs instead of a display?',
          answer:
            'Screens drive up hardware cost. Five front LEDs keep it affordable and let you read room air quality at a glance, while the air intake and power cable stay hidden on the back.',
        },
        {
          id: 'clean-air',
          question: 'Does ECO₂ clean or filter the air?',
          answer:
            'No. It tracks CO₂, temperature, and humidity so you know when to open a window.',
        },
        {
          id: 'co2-levels',
          question: 'What do the CO₂ levels mean?',
          answer:
            'Up to 1,000 ppm stays green, 1,100–2,000 ppm steps through orange to red every 100 ppm, and above 2,000 ppm all five red LEDs blink.',
          linkLabel: 'UK HSE guidance',
          linkHref: 'https://www.hse.gov.uk/ventilation/using-co2-monitors.htm',
        },
      ],
    },
    guidesHub: {
      heading: 'Explore deeper guides.',
      backLink: '← Back to 3D overview',
    },
    closing: {
      heading: 'Follow the build from scratch.',
      lead: '3D-printed prototypes, hand-assembled electronics, and open progress as we go.',
      cta: 'Inspect 3D model',
    },
    footer: {
      tagline: 'Student company building an indoor CO₂ sensor from scratch.',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      switchToDarkAria: 'Switch to dark theme',
      switchToLightAria: 'Switch to light theme',
      langSwitchAria: 'Switch website language',
    },
    airState: {
      goodLabel: 'Good ventilation',
      goodSensation: 'Fresh indoor air. All five LEDs stay green.',
      warnLabel: 'Consider fresh air',
      warnSensation: 'CO₂ is rising. LEDs shift toward orange every 100 ppm.',
      alertLabel: 'Needs ventilation',
      alertSensation: 'High CO₂. LEDs shift into red — time to air out the room.',
      blinkSensation: 'Above 2,000 ppm — all five red LEDs blink. Open windows now.',
    },
  },
  cs: {
    skipToContent: 'Přeskočit na obsah',
    navAria: 'Hlavní navigace',
    menu: 'Menu',
    testLedsCta: 'Vyzkoušet 5 LED',
    homeAria: 'ECO2 domů',
    simReadingAria: (ppm) => `Simulovaná hodnota v místnosti ${ppm} ppm`,
    navLinks: [
      { href: '/', label: 'Přehled' },
      { href: '/how-it-works', label: 'Jak to funguje' },
      { href: '/co2-levels', label: 'Průvodce CO₂' },
      { href: '/story', label: 'Náš příběh' },
      { href: '/faq', label: 'Otázky' },
    ],
    footerLinks: [
      { href: '/', label: 'Přehled' },
      { href: '/how-it-works', label: 'Jak funguje 5 LED' },
      { href: '/co2-levels', label: 'Tabulka hladin CO₂' },
      { href: '/ndir-vs-eco2', label: 'NDIR vs. eCO₂' },
      { href: '/science', label: 'Výzkum' },
      { href: '/story', label: 'Náš příběh' },
      { href: '/faq', label: 'Otázky' },
    ],
    hero: {
      line1: 'Čerstvý vzduch pro ',
      line2: 'jasnější hlavu.',
      lead: 'Jsme studentská firma a stavíme interiérový CO₂ senzor od nuly — tištěný na 3D tiskárně, ručně skládaný a s pěti předními LED místo drahého displeje.',
      ctaPrimary: 'Jak funguje 5 LED',
      ctaSecondary: 'Naše roadmapa',
      sliderLabel: 'Nastavit hladinu CO2 na 3D modelu',
      presetsAria: 'Rychlé hodnoty CO2 pro 3D model',
    },
    viewer3d: {
      canvasAria: (ppm) =>
        `Interaktivní 3D model bílého 3D tištěného obdélníkového senzoru ECO2 se zakulacenými boky a pěti předními LED při ${ppm} ppm`,
      viewsAria: 'Úhly pohledu 3D kamery',
      views: {
        'hero-34': '3/4 pohled',
        front: 'Přední (5 LED)',
        side: 'Zakulacený bok',
        back: 'Zadní (Vzduch & USB-C)',
      },
      underglow: (on) => `Spodní podsvícení: ${on ? 'Zap' : 'Vyp'}`,
      turntableAria: 'Přepnout automatické otáčení 3D modelu',
      turntable: 'Otáčet',
    },
    explorer: {
      heading: 'Pět předních LED, žádný displej.',
      lead: 'Do 1 000 ppm svítí zeleně, pak každých 100 ppm přepne jedna LED přes oranžovou do červené.',
      stepsLink: ' Všech 13 kroků po 100 ppm',
      sliderLabel: 'Nastavit hodnotu v místnosti',
      simPauseAiring: 'Pozastavit větrání',
      simPauseBuildup: 'Pozastavit nárůst',
      simStartAiring: 'Simulovat vyvětrání',
      simStartBuildup: 'Simulovat vydýchání',
      statusAria: (label) => `Stav větrání: ${label}`,
      temp: 'Teplota',
      humidity: 'Vlhkost',
      flush: 'Vyvětrání',
      flushBalanced: 'V normě',
      flushMin: (m) => `~${m} min`,
      windowOpen: 'Otevřené okno',
      closed: 'Zavřeno',
      showChart: 'Zobrazit graf',
      showValues: 'Tabulka hodnot',
      tableCaption: 'Projekce hladiny CO2 na 60 minut s otevřeným oknem oproti zavřené místnosti',
      tableTime: 'Čas',
      tableOpen: 'Otevřené okno',
      tableClosed: 'Zavřený pokoj',
      presets: [
        { id: 'morning', label: 'Ranní vyvětraný pokoj', ppm: 450 },
        { id: 'solo', label: 'Samostatný stůl', ppm: 650 },
        { id: 'meeting', label: 'Zavřená zasedačka', ppm: 1250 },
        { id: 'crowded', label: 'Vydýchaná studovna', ppm: 2200 },
      ],
      ledRules: [
        { range: '≤ 1 000 ppm', behavior: 'Všech 5 LED svítí klidně zeleně' },
        { range: '1 100 – 1 500 ppm', behavior: 'Každých 100 ppm +1 oranžová LED' },
        { range: '1 600 – 2 000 ppm', behavior: 'Každých 100 ppm +1 červená LED' },
        { range: '> 2 000 ppm', behavior: 'Všech 5 červených LED bliká' },
      ],
    },
    journey: {
      heading: 'Tištěné na 3D tiskárně, skládané ručně.',
      lead: 'Žádná tovární sériovka — krabičky si sami tiskneme, elektroniku s ESP32 pájíme a skládáme ručně a každou revizi ladíme krok za krokem.',
      imgAlt:
        'Matně bílý 3D tištěný vodorovný obdélníkový prototyp ECO2 s pěti svítícími zelenými LED vepředu, zadním kabelem a deskou ESP32 vedle',
      caption:
        'Vizualizace naší 3D tištěné bílé krabičky s pěti předními LED, zadním kabelem a modulem ESP32.',
      tabAria: 'Zobrazení vývoje',
      tabRoadmap: 'Roadmapa',
      tabJson: 'Ukázka LAN JSON',
      localWifi: 'Lokální Wi-Fi',
      roadmap: [
        {
          id: 'concept',
          title: 'Koncept a 5-LED stupnice',
          status: 'Hotovo',
          isCurrent: false,
          isDone: true,
          note: 'Nahradili jsme drahý displej pěti předními LED čitelnými přes celou místnost.',
        },
        {
          id: 'electronics',
          title: 'ESP32 prototyp na nepájivém poli',
          status: 'Probíhá',
          isCurrent: true,
          isDone: false,
          note: 'Testujeme měření CO₂, teploty a vlhkosti přes lokální Wi-Fi.',
        },
        {
          id: 'enclosure',
          title: '3D tištěné tělo a ruční kompletace',
          status: 'Další krok',
          isCurrent: false,
          isDone: false,
          note: 'Ladíme bílou zaoblenou krabičku se zadním otvorem na vzduch a USB-C.',
        },
        {
          id: 'pilots',
          title: 'První pilotní kusy',
          status: 'V plánu',
          isCurrent: false,
          isDone: false,
          note: 'Ručně složené senzory otestujeme ve třídách, na kolejích a u pracovních stolů.',
        },
      ],
    },
    science: {
      heading: 'Čerstvý vzduch zlepšuje soustředění.',
      leadBefore: 'Kontrolované kancelářské studie v časopise ',
      leadJournal: 'Environmental Health Perspectives',
      leadAfter:
        ' prokázaly výrazně lepší výsledky v rozhodovacích úlohách v dobře větraných místnostech. CO₂ slouží jako spolehlivý ukazatel vydýchaného vzduchu.',
      pdfAria: 'Otevřít původní PDF studii Allen et al.',
      imgAlt:
        'Titulní strana studie Allen et al. v Environmental Health Perspectives o kognitivních funkcích, větrání a CO2',
      compareLabel: 'Porovnání podmínek ve studii',
      tabAria: 'Podmínky větrání ve studii',
      profiles: [
        {
          id: 'green-plus',
          label: 'Silné větrání (Green+)',
          ppmLabel: '~550 ppm',
          summary: 'Nejvyšší skóre v rozhodovacích testech při plynulém přísunu čerstvého vzduchu.',
          domains: [
            { name: 'Krizová reakce', score: 97 },
            { name: 'Práce s informacemi', score: 94 },
            { name: 'Strategické myšlení', score: 96 },
          ],
        },
        {
          id: 'conventional',
          label: 'Běžná kancelář',
          ppmLabel: '~945 ppm',
          summary: 'Měřitelný pokles v plánování a strategii při standardním větrání.',
          domains: [
            { name: 'Krizová reakce', score: 74 },
            { name: 'Práce s informacemi', score: 66 },
            { name: 'Strategické myšlení', score: 61 },
          ],
        },
        {
          id: 'elevated',
          label: 'Zvýšené CO₂',
          ppmLabel: '~1 400 ppm',
          summary: 'Nejvýraznější propad soustředění a strategického rozhodování v nevětrané místnosti.',
          domains: [
            { name: 'Krizová reakce', score: 56 },
            { name: 'Práce s informacemi', score: 48 },
            { name: 'Strategické myšlení', score: 41 },
          ],
        },
      ],
      benchmarks: [
        { range: '≤ 1 000 ppm', meaning: 'Dobře větraná místnost.' },
        { range: '≥ 1 500 ppm', meaning: 'Hranice pro vyvětrání (UK HSE).' },
      ],
    },
    faq: {
      heading: 'Časté otázky.',
      items: [
        {
          id: 'student-build',
          question: 'Dá se už senzor koupit?',
          answer:
            'Zatím ne — jsme studentská firma a ECO₂ vyvíjíme od nuly. Každý prototyp tiskneme na 3D tiskárně a skládáme ručně, zatímco ladíme finální podobu.',
        },
        {
          id: 'no-display',
          question: 'Proč pět LED místo displeje?',
          answer:
            'Displej zbytečně prodražuje výrobu. Pět předních LED udrží cenu nízko a ukáže kvalitu vzduchu na jediný pohled přes celý pokoj, zatímco sání vzduchu a kabel zůstávají schované vzadu.',
        },
        {
          id: 'clean-air',
          question: 'Čistí nebo filtruje ECO₂ vzduch?',
          answer:
            'Ne. Měří CO₂, teplotu a vlhkost, abyste přesně věděli, kdy otevřít okno.',
        },
        {
          id: 'co2-levels',
          question: 'Co znamenají jednotlivé hodnoty CO₂?',
          answer:
            'Do 1 000 ppm svítí všech 5 LED zeleně, mezi 1 100 a 2 000 ppm se po každých 100 ppm mění přes oranžovou do červené a nad 2 000 ppm všech pět červených LED bliká.',
          linkLabel: 'Doporučení UK HSE',
          linkHref: 'https://www.hse.gov.uk/ventilation/using-co2-monitors.htm',
        },
      ],
    },
    guidesHub: {
      heading: 'Podrobnější průvodci.',
      backLink: '← Zpět na 3D přehled',
    },
    closing: {
      heading: 'Sledujte vývoj od nuly.',
      lead: '3D tištěné prototypy, ručně skládaná elektronika a otevřený postup vývoje.',
      cta: 'Prohlédnout 3D model',
    },
    footer: {
      tagline: 'Studentská firma stavějící interiérový CO₂ senzor od nuly.',
      darkMode: 'Tmavý režim',
      lightMode: 'Světlý režim',
      switchToDarkAria: 'Přepnout na tmavý režim',
      switchToLightAria: 'Přepnout na světlý režim',
      langSwitchAria: 'Změnit jazyk webu',
    },
    airState: {
      goodLabel: 'Dobré větrání',
      goodSensation: 'Čerstvý vzduch v místnosti. Všech pět LED svítí zeleně.',
      warnLabel: 'Zvažte vyvětrání',
      warnSensation: 'CO₂ stoupá. Každých 100 ppm přepne další LED na oranžovou.',
      alertLabel: 'Nutné vyvětrat',
      alertSensation: 'Vydýchaný vzduch. LED přecházejí do červené — je čas otevřít okno.',
      blinkSensation: 'Nad 2 000 ppm — všech pět červených LED bliká. Hned vyvětrejte.',
    },
  },
};

export function getCopy(lang = 'en') {
  return COPY[lang] || COPY.en;
}

export function evaluateFiveLeds(ppm) {
  const clamped = Math.max(400, Math.min(2500, ppm));
  const blinking = clamped > 2000;
  const stepsOver =
    clamped <= 1000 ? 0 : Math.min(10, Math.ceil((clamped - 1000) / 100));

  const leds = Array.from({ length: 5 }, (_, idx) => {
    if (stepsOver <= 5) {
      return idx < stepsOver ? 'orange' : 'green';
    }
    const redCount = stepsOver - 5;
    return idx < redCount ? 'red' : 'orange';
  });

  const dominantColor =
    stepsOver === 0 ? 'green' : stepsOver <= 5 ? 'orange' : 'red';

  return {
    leds,
    blinking,
    stepsOver,
    dominantColor,
    dominantHex: LED_COLORS[dominantColor].css,
  };
}

export function evaluateAirState(ppm, lang = 'en') {
  const t = getCopy(lang).airState;
  const clamped = Math.max(400, Math.min(2500, ppm));
  const progress = ((clamped - 400) / (2500 - 400)) * 100;
  const temperature = (21.6 + ((clamped - 400) / 2100) * 3.4).toFixed(1);
  const humidity = Math.round(43 + ((clamped - 400) / 2100) * 16);
  const flushMinutes =
    clamped < 800 ? 0 : Math.min(18, Math.max(4, Math.round((clamped - 650) / 85)));
  const ledState = evaluateFiveLeds(clamped);

  if (clamped <= 1000) {
    return {
      ppm: clamped,
      progress,
      temperature,
      humidity,
      flushMinutes,
      ...ledState,
      tier: 'good',
      label: t.goodLabel,
      sensation: t.goodSensation,
    };
  }

  if (clamped < 1500) {
    return {
      ppm: clamped,
      progress,
      temperature,
      humidity,
      flushMinutes,
      ...ledState,
      tier: 'warn',
      label: t.warnLabel,
      sensation: t.warnSensation,
    };
  }

  return {
    ppm: clamped,
    progress,
    temperature,
    humidity,
    flushMinutes,
    ...ledState,
    tier: 'alert',
    label: t.alertLabel,
    sensation: clamped > 2000 ? t.blinkSensation : t.alertSensation,
  };
}

export function buildVentilationCurve(ppm) {
  const steps = ['0m', '10m', '20m', '30m', '45m', '60m'];
  const outdoor = Math.min(ppm, 420);
  return steps.map((time, index) => {
    const sealed = Math.round(Math.min(2550, ppm + index * 145));
    const decayFactor = Math.exp(-index * 0.55);
    const aired = Math.round(outdoor + (ppm - outdoor) * decayFactor);
    return { time, sealed, aired };
  });
}

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/eco2.sensors/',
    label: 'ECO₂ on Instagram',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61595930057064',
    label: 'ECO₂ on Facebook',
  },
  {
    name: 'X',
    href: 'https://x.com/eco2sensors',
    label: 'ECO₂ on X',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/LomkaKa1ff/eco2.cloud',
    label: 'ECO₂ repository on GitHub',
  },
];
