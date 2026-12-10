// Semantic CO2 bands. Colors live in CSS tokens (--status-*) and in the 3D
// scene theme, so this module only classifies.
export const AIR_STATUS = {
  good: { id: 'good' },
  warn: { id: 'warn' },
  crit: { id: 'crit' },
};

export const HYGIENE_LIMIT_PPM = 1500;

export function classifyCo2(ppm) {
  if (ppm <= 1000) return AIR_STATUS.good;
  if (ppm <= HYGIENE_LIMIT_PPM) return AIR_STATUS.warn;
  return AIR_STATUS.crit;
}

export function formatNumber(value, lang = 'en') {
  return Number(value).toLocaleString(lang === 'cs' ? 'cs-CZ' : 'en-US');
}

export const SCHOOL_ROOMS = [
  // Floor 1 (1. NP)
  {
    id: 'r1a',
    floor: 1,
    code: '1.A',
    name: { cs: 'Učebna 1.A', en: 'Classroom 1.A' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_1a_co2',
    x: -2.25,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 26,
    readings: {
      morning: { co2: 460, temp: 20.6, rh: 44, pm25: 5 },
      lesson3: { co2: 1180, temp: 22.8, rh: 52, pm25: 11 },
      recess: { co2: 640, temp: 20.9, rh: 46, pm25: 7 },
      afternoon: { co2: 1290, temp: 23.2, rh: 53, pm25: 12 },
    },
  },
  {
    id: 'r1b',
    floor: 1,
    code: '1.B',
    name: { cs: 'Učebna 1.B', en: 'Classroom 1.B' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_1b_co2',
    x: 0,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 28,
    readings: {
      morning: { co2: 475, temp: 20.4, rh: 45, pm25: 6 },
      lesson3: { co2: 890, temp: 22.1, rh: 49, pm25: 9 },
      recess: { co2: 590, temp: 20.5, rh: 45, pm25: 6 },
      afternoon: { co2: 720, temp: 21.8, rh: 48, pm25: 8 },
    },
  },
  {
    id: 'pc',
    floor: 1,
    code: 'IT',
    name: { cs: 'PC učebna', en: 'Computer Lab' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_it_lab_co2',
    x: 2.25,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 24,
    readings: {
      morning: { co2: 520, temp: 21.5, rh: 42, pm25: 7 },
      lesson3: { co2: 1740, temp: 24.6, rh: 56, pm25: 18 },
      recess: { co2: 880, temp: 22.3, rh: 48, pm25: 10 },
      afternoon: { co2: 1580, temp: 24.3, rh: 54, pm25: 15 },
    },
  },
  {
    id: 'staff',
    floor: 1,
    code: 'SB',
    name: { cs: 'Sborovna', en: 'Staff Room' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_staff_co2',
    x: -1.45,
    z: 1.15,
    w: 3.65,
    d: 1.65,
    capacity: 18,
    readings: {
      morning: { co2: 490, temp: 21.1, rh: 44, pm25: 5 },
      lesson3: { co2: 680, temp: 21.8, rh: 46, pm25: 7 },
      recess: { co2: 810, temp: 22.0, rh: 47, pm25: 8 },
      afternoon: { co2: 610, temp: 21.4, rh: 45, pm25: 6 },
    },
  },
  {
    id: 'canteen',
    floor: 1,
    code: 'JÍD',
    name: { cs: 'Jídelna', en: 'Cafeteria' },
    sensor: 'IKEA VINDSTYRKA',
    protocol: 'Zigbee',
    entityId: 'sensor.school_cafeteria_pm25',
    x: 1.95,
    z: 1.15,
    w: 2.65,
    d: 1.65,
    capacity: 60,
    readings: {
      morning: { co2: 450, temp: 20.2, rh: 47, pm25: 6 },
      lesson3: { co2: 760, temp: 21.9, rh: 54, pm25: 14 },
      recess: { co2: 690, temp: 21.4, rh: 51, pm25: 11 },
      afternoon: { co2: 1120, temp: 23.0, rh: 58, pm25: 22 },
    },
  },
  // Floor 2 (2. NP)
  {
    id: 'r2a',
    floor: 2,
    code: '2.A',
    name: { cs: 'Učebna 2.A', en: 'Classroom 2.A' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_2a_co2',
    x: -2.25,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 27,
    readings: {
      morning: { co2: 455, temp: 20.3, rh: 44, pm25: 5 },
      lesson3: { co2: 940, temp: 22.0, rh: 49, pm25: 9 },
      recess: { co2: 560, temp: 20.6, rh: 45, pm25: 6 },
      afternoon: { co2: 530, temp: 21.0, rh: 45, pm25: 5 },
    },
  },
  {
    id: 'r2b',
    floor: 2,
    code: '2.B',
    name: { cs: 'Učebna 2.B', en: 'Classroom 2.B' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_2b_co2',
    x: 0,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 30,
    readings: {
      morning: { co2: 480, temp: 20.5, rh: 45, pm25: 5 },
      lesson3: { co2: 1620, temp: 23.9, rh: 55, pm25: 14 },
      recess: { co2: 740, temp: 21.2, rh: 47, pm25: 8 },
      afternoon: { co2: 660, temp: 21.6, rh: 46, pm25: 7 },
    },
  },
  {
    id: 'lab',
    floor: 2,
    code: 'LAB',
    name: { cs: 'Laboratoř F/Ch', en: 'Science Lab' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_lab_co2',
    x: 2.25,
    z: -1.15,
    w: 2.05,
    d: 1.75,
    capacity: 24,
    readings: {
      morning: { co2: 470, temp: 20.4, rh: 43, pm25: 6 },
      lesson3: { co2: 1310, temp: 22.9, rh: 51, pm25: 13 },
      recess: { co2: 670, temp: 20.8, rh: 45, pm25: 8 },
      afternoon: { co2: 890, temp: 22.0, rh: 48, pm25: 10 },
    },
  },
  {
    id: 'aula',
    floor: 2,
    code: 'AULA',
    name: { cs: 'Aula / Studovna', en: 'Assembly Hall' },
    sensor: 'IKEA ALPSTUGA',
    protocol: 'Matter / Thread',
    entityId: 'sensor.school_aula_co2',
    x: 0,
    z: 1.15,
    w: 6.55,
    d: 1.65,
    capacity: 85,
    readings: {
      morning: { co2: 440, temp: 20.1, rh: 44, pm25: 5 },
      lesson3: { co2: 820, temp: 21.7, rh: 48, pm25: 8 },
      recess: { co2: 540, temp: 20.4, rh: 45, pm25: 6 },
      afternoon: { co2: 690, temp: 21.5, rh: 47, pm25: 7 },
    },
  },
];

export const SCENARIOS = ['morning', 'lesson3', 'recess', 'afternoon'];

export const TIMELINE_START = 450; // 07:30
export const TIMELINE_END = 960; // 16:00
export const TIMELINE_DEFAULT = 635; // 10:35 (3rd period peak)

export const TIMELINE_MARKS = [
  { id: 'morning', min: 465 },
  { id: 'lesson3', min: 635 },
  { id: 'recess', min: 650 },
  { id: 'afternoon', min: 855 },
];

export function formatMinutes(totalMinutes) {
  const clamped = Math.max(TIMELINE_START, Math.min(TIMELINE_END, Math.round(totalMinutes)));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function getTimelinePhase(minute, lang = 'en') {
  if (lang === 'cs') {
    if (minute < 485) return 'Před vyučováním';
    if (minute < 580) return '1. a 2. hodina';
    if (minute < 643) return '3. hodina';
    if (minute < 670) return 'Velká přestávka';
    if (minute < 780) return 'Polední vyučování';
    if (minute < 905) return 'Odpolední výuka';
    return 'Po vyučování';
  }
  if (minute < 485) return 'Before lessons';
  if (minute < 580) return '1st & 2nd period';
  if (minute < 643) return 'Third period';
  if (minute < 670) return 'Long break';
  if (minute < 780) return 'Midday lessons';
  if (minute < 905) return 'Afternoon';
  return 'After school';
}

function buildRoomKeyframes(room) {
  const m = room.readings.morning;
  const l = room.readings.lesson3;
  const r = room.readings.recess;
  const a = room.readings.afternoon;

  const isCanteen = room.id === 'canteen';
  const midday = isCanteen
    ? { co2: 1280, temp: 23.4, rh: 59, pm25: 24 }
    : {
        co2: Math.round((r.co2 + a.co2) * 0.52),
        temp: Number(((r.temp + a.temp) * 0.5).toFixed(1)),
        rh: Math.round((r.rh + a.rh) * 0.5),
        pm25: Math.round((r.pm25 + a.pm25) * 0.5),
      };

  const endDay = {
    co2: Math.round(m.co2 + 45),
    temp: Number((m.temp + 0.4).toFixed(1)),
    rh: m.rh + 1,
    pm25: m.pm25,
  };

  return [
    { min: TIMELINE_START, ...m },
    { min: 465, ...m },
    { min: 635, ...l },
    { min: 650, ...r },
    { min: 750, ...midday },
    { min: 855, ...a },
    { min: TIMELINE_END, ...endDay },
  ];
}

export function getRoomReadingAtTime(room, minute) {
  const frames = buildRoomKeyframes(room);
  const clamped = Math.max(TIMELINE_START, Math.min(TIMELINE_END, minute));

  for (let i = 0; i < frames.length - 1; i += 1) {
    const a = frames[i];
    const b = frames[i + 1];
    if (clamped >= a.min && clamped <= b.min) {
      const span = b.min - a.min || 1;
      const t = (clamped - a.min) / span;
      return {
        co2: Math.round(a.co2 + (b.co2 - a.co2) * t),
        temp: Number((a.temp + (b.temp - a.temp) * t).toFixed(1)),
        rh: Math.round(a.rh + (b.rh - a.rh) * t),
        pm25: Math.round(a.pm25 + (b.pm25 - a.pm25) * t),
      };
    }
  }
  const last = frames[frames.length - 1];
  return { co2: last.co2, temp: last.temp, rh: last.rh, pm25: last.pm25 };
}

export function getRoomCurvePoints(room) {
  return buildRoomKeyframes(room);
}

export function computeBuildingMetricsAtTime(minute = TIMELINE_DEFAULT) {
  const rooms = SCHOOL_ROOMS.map((room) => {
    const reading = getRoomReadingAtTime(room, minute);
    const status = classifyCo2(reading.co2);
    return { ...room, ...reading, status };
  });

  const avgCo2 = Math.round(rooms.reduce((sum, r) => sum + r.co2, 0) / rooms.length);
  const maxRoom = rooms.reduce((best, r) => (r.co2 > best.co2 ? r : best), rooms[0]);
  const criticalCount = rooms.filter((r) => r.co2 > HYGIENE_LIMIT_PPM).length;
  const warnCount = rooms.filter((r) => r.co2 > 1000 && r.co2 <= HYGIENE_LIMIT_PPM).length;
  const goodCount = rooms.filter((r) => r.co2 <= 1000).length;

  return {
    rooms,
    avgCo2,
    maxRoom,
    criticalCount,
    warnCount,
    goodCount,
    compliancePct: Math.round(((rooms.length - criticalCount) / rooms.length) * 100),
  };
}

export function computeBuildingMetrics(scenarioId = 'lesson3') {
  const mark = TIMELINE_MARKS.find((m) => m.id === scenarioId);
  return computeBuildingMetricsAtTime(mark ? mark.min : TIMELINE_DEFAULT);
}

export const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/LomkaKa1ff/eco2.cloud', label: 'ECO₂ on GitHub' },
  { name: 'Instagram', href: 'https://www.instagram.com/eco2.sensors/', label: 'ECO₂ on Instagram' },
  { name: 'X', href: 'https://x.com/eco2sensors', label: 'ECO₂ on X' },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61595930057064',
    label: 'ECO₂ on Facebook',
  },
];

// Allen et al., Environmental Health Perspectives (2016): cognitive scores were
// about 15% lower at ~945 ppm and about 50% lower at ~1,400 ppm.
export const COGNITIVE_STUDY = [
  {
    id: 'baseline',
    ppm: 550,
    score: 100,
    context: { en: 'Well-ventilated room', cs: 'Vyvětraná místnost' },
  },
  {
    id: 'moderate',
    ppm: 945,
    score: 85,
    context: { en: 'Windows kept closed', cs: 'Zavřená okna' },
  },
  {
    id: 'elevated',
    ppm: 1400,
    score: 50,
    context: { en: 'Full room, no airing', cs: 'Plná třída bez větrání' },
  },
];

const NBSP = ' ';

export const COPY = {
  en: {
    skipToContent: 'Skip to content',
    navAria: 'Primary',
    footerNavAria: 'Footer',
    menu: 'Menu',
    homeAria: 'ECO₂ home',
    primaryCta: 'Book a 3D demo',
    navLinks: [
      { href: '/platform', label: 'Platform' },
      { href: '/hardware', label: 'Hardware' },
      { href: '/installation', label: 'Installation' },
      { href: '/science', label: 'Science' },
      { href: '/faq', label: 'FAQ' },
    ],
    hero: {
      title: 'Classroom air, live in 3D.',
      titleLine1: 'Classroom air.',
      titleLine2: 'Live in 3D.',
      lead: 'We fit IKEA sensors in every room, run Home Assistant on site, and show it all in one 3D model.',
      secondaryCta: 'How installation works',
    },
    twin: {
      regionLabel: 'Interactive 3D model of a sample school',
      scenarioAria: 'Time of day',
      floorAria: 'Floors',
      scenarios: {
        morning: { time: '07:45', label: 'Before lessons' },
        lesson3: { time: '10:35', label: 'Third period' },
        recess: { time: '10:50', label: 'Long break' },
        afternoon: { time: '14:15', label: 'Afternoon' },
      },
      floors: { all: 'Building', 1: 'Floor 1', 2: 'Floor 2' },
      floorName: { 1: 'Floor 1', 2: 'Floor 2' },
      status: { good: 'Fresh air', warn: 'Ventilate soon', crit: 'Ventilate now' },
      statusAria: 'Room status',
      co2: 'CO₂',
      temp: 'Temperature',
      humidity: 'Humidity',
      pm25: 'PM2.5',
      roomsHeading: 'Rooms by CO₂',
      overLimit: (count, total) => `${count} of ${total} above 1,500 ppm`,
      note: 'Sample data from a two-floor demo school. Drag the model to rotate it.',
      canvasAria:
        'Rotatable 3D model of the sample school. Use the room list to select a room.',
    },
    hardware: {
      heading: 'Sensors you can buy at any IKEA.',
      lead: 'We stopped building our own devices. We buy, mount and pair proven IKEA sensors, so a spare is always in stock.',
      imageAlt:
        'Sunlit classroom with a small white air sensor mounted on the wall beside the whiteboard',
      labels: { protocol: 'Connects over', measures: 'Measures' },
      items: [
        {
          name: 'IKEA ALPSTUGA',
          role: 'For classrooms',
          protocol: 'Matter over Thread',
          measures: 'CO₂, PM2.5, temperature, humidity',
          note: 'Measures real CO₂, the value the hygiene limit is written in.',
        },
        {
          name: 'IKEA VINDSTYRKA',
          role: 'For cafeterias and corridors',
          protocol: 'Zigbee',
          measures: 'PM2.5, VOC index, temperature, humidity',
          note: 'Runs on USB-C power and repeats the signal through thick school walls.',
        },
      ],
    },
    platform: {
      heading: 'Runs on a server inside your school.',
      lead: 'Home Assistant collects every reading on your own network. No student data leaves the building, and alerts keep working when the internet is down.',
      features: [
        {
          title: 'Alerts at 1,500 ppm',
          body: 'The teacher and caretaker get a notification when a room stays above the legal limit for five minutes.',
        },
        {
          title: 'Reports for the founder',
          body: 'A monthly PDF with the CO₂ history of every room, ready for the school founder or a hygiene inspection.',
        },
        {
          title: 'Readable configuration',
          body: 'Automations are plain YAML. Your IT admin can read, change or extend every rule.',
        },
        {
          title: 'Yours to keep',
          body: 'The school owns the sensors and the server. Add radiator valves or heat recovery whenever you like.',
        },
      ],
      codeFile: 'automations.yaml',
      codeLabel: 'Example Home Assistant automation for the 1,500 ppm limit',
      codeTitle: 'Ventilate',
    },
    installation: {
      heading: 'Installed over one weekend.',
      lead: 'No drilling into walls, no rewiring, no lost lessons. We handle purchasing, mounting, the network and the 3D model.',
      imageAlt:
        'Contemporary school building with a glazed corridor behind a concrete and timber facade',
      steps: [
        {
          when: 'One to two weeks before',
          title: 'Survey the building',
          body: 'Send us your evacuation plans or we walk the building with your caretaker. We plan every sensor position and build your 3D model.',
        },
        {
          when: 'One weekend',
          title: 'Install the sensors',
          body: 'We mount and pair the sensors, set up the Home Assistant server and test the signal in every room.',
        },
        {
          when: 'The following week',
          title: 'Hand over the dashboard',
          body: 'We set up alerts, train the principal and caretaker, and stay on call if you choose the care plan.',
        },
      ],
    },
    pricing: {
      heading: 'Sensors at IKEA price. Setup and software from us.',
      lead: 'A one-time installation fee, an optional care plan and no markup on hardware.',
      plans: [
        {
          id: 'pilot',
          name: 'Pilot floor',
          price: '14,900 CZK',
          unit: 'One-time, up to 8 rooms',
          desc: 'Try the 3D model and alerts in your busiest classrooms first.',
          features: [
            'Installation of up to 8 IKEA sensors',
            'Home Assistant server, configured',
            '3D model of one floor',
            'Principal dashboard on web and mobile',
            'Pilot report after 30 days',
          ],
        },
        {
          id: 'school',
          name: 'Whole school',
          price: '34,900 CZK',
          unit: 'One-time, 10 to 35 rooms',
          desc: 'Every room on every floor, with alerts and monthly reports.',
          features: [
            '3D model of the whole building',
            'Purchase and weekend installation',
            'Thread and Zigbee mesh through thick walls',
            'Alerts above 1,500 ppm by email, Teams or mobile',
            'Monthly reports for the school founder',
          ],
          extra: 'Optional care plan: 1,490 CZK per month',
          featured: true,
        },
      ],
      founders: {
        title: 'Several schools under one founder?',
        body: 'Custom pricing for municipalities and regions, with one overview across every school and kindergarten.',
      },
      hardwareNote: 'IKEA sensors are billed at retail price, about 700 to 1,000 CZK per room.',
    },
    science: {
      heading: 'Stale air makes thinking measurably harder.',
      lead: 'In a Harvard study, decision-making scores fell as indoor CO₂ rose. Czech law caps classrooms at 1,500 ppm.',
      tabsAria: 'CO₂ level in the study',
      scoreCaption: 'of the decision-making score measured in a well-ventilated room',
      limitValue: '1,500 ppm',
      limitCaption: 'Legal CO₂ limit for Czech classrooms, Decree 410/2005 Sb.',
      source:
        'Allen et al., Environmental Health Perspectives, 2016. The study tested office workers in controlled rooms.',
      readMore: 'Read the research summary',
    },
    faq: {
      heading: 'Questions principals ask.',
      items: [
        {
          q: 'Why IKEA sensors instead of your own hardware?',
          a: 'Small-batch hardware is expensive to certify and hard to support in a school for five years or more. IKEA ALPSTUGA and VINDSTYRKA are CE certified, affordable and on the shelf when you need a spare. Our work is the installation, the Home Assistant setup and the 3D model.',
        },
        {
          q: 'Do IKEA sensors measure real CO₂?',
          a: 'Yes. IKEA ALPSTUGA measures CO₂ concentration in ppm, along with PM2.5, temperature and humidity, over Matter and Thread. In corridors and cafeterias we add VINDSTYRKA units over Zigbee, which also strengthen the wireless mesh.',
        },
        {
          q: 'Does any school data go to an outside cloud?',
          a: 'No. Home Assistant runs on a small server inside the school, so every reading stays on the school network. If the principal wants access from home, it runs over an encrypted connection the school controls.',
        },
        {
          q: 'How do you build the 3D model of our school?',
          a: 'From your evacuation plans or floor plans. We model each floor and link every room to its sensor in Home Assistant, so the model updates live.',
        },
        {
          q: 'How long does installation take, and does it disrupt lessons?',
          a: 'A school with 20 to 30 classrooms takes one weekend or a holiday. Sensors run on USB-C power adapters, so there is no drilling into walls and no rewiring.',
        },
        {
          q: 'Can the school run Home Assistant on its own later?',
          a: 'Yes. The school owns the hardware and the server. Your IT admin gets full documentation and can add energy meters, radiator valves or ventilation control at any time.',
        },
      ],
    },
    demo: {
      heading: 'See your own school in 3D.',
      lead: 'Send us a contact and a rough room count. Within 48 hours you get a 3D preview of your building and a fixed quote.',
      emailLabel: 'School email',
      emailHelp: 'We only reply to this address.',
      emailError: 'Enter an email address, for example reditel@skola.cz.',
      schoolLabel: 'School name',
      roomsLabel: 'Number of classrooms',
      optional: 'Optional',
      successTitle: 'Your request is ready to send',
      successBody:
        'Open the prepared email and press send. If your email app does not open, write to info@eco2.cloud.',
      successAction: 'Open email draft',
      direct: 'Prefer email? Write to info@eco2.cloud',
      mailSubject: 'ECO2 3D demo request',
      mailFields: { email: 'School email', school: 'School', rooms: 'Classrooms' },
    },
    footer: {
      tagline:
        'IKEA sensors, a local Home Assistant server and a 3D model of your school, installed for you.',
      langSwitchAria: 'Language',
      switchToDarkAria: 'Switch to dark theme',
      switchToLightAria: 'Switch to light theme',
      socialAria: 'ECO₂ on social media',
      copyright: '© 2026 ECO₂',
    },
    subpages: {
      backHome: 'Back to overview',
      related: 'More about ECO₂',
    },
  },
  cs: {
    skipToContent: 'Přeskočit na obsah',
    navAria: 'Hlavní navigace',
    footerNavAria: 'Patička',
    menu: 'Menu',
    homeAria: 'ECO₂ úvod',
    primaryCta: 'Objednat 3D ukázku',
    navLinks: [
      { href: '/platform', label: 'Platforma' },
      { href: '/hardware', label: 'Senzory' },
      { href: '/installation', label: 'Instalace' },
      { href: '/science', label: 'Věda' },
      { href: '/faq', label: 'Dotazy' },
    ],
    hero: {
      title: 'Vzduch ve třídách živě ve 3D.',
      titleLine1: 'Vzduch ve třídách.',
      titleLine2: 'Živě ve 3D.',
      lead: 'Do tříd namontujeme senzory IKEA, ve škole zprovozníme Home Assistant a vše uvidíte v jednom 3D modelu.',
      secondaryCta: 'Jak probíhá instalace',
    },
    twin: {
      regionLabel: 'Interaktivní 3D model ukázkové školy',
      scenarioAria: 'Denní doba',
      floorAria: 'Podlaží',
      scenarios: {
        morning: { time: '07:45', label: 'Před vyučováním' },
        lesson3: { time: '10:35', label: '3. hodina' },
        recess: { time: '10:50', label: 'Velká přestávka' },
        afternoon: { time: '14:15', label: 'Odpoledne' },
      },
      floors: { all: 'Budova', 1: '1. NP', 2: '2. NP' },
      floorName: { 1: '1. NP', 2: '2. NP' },
      status: { good: 'Čerstvý vzduch', warn: 'Brzy vyvětrat', crit: 'Vyvětrat hned' },
      statusAria: 'Stav učebny',
      co2: 'CO₂',
      temp: 'Teplota',
      humidity: 'Vlhkost',
      pm25: 'Prach PM2.5',
      roomsHeading: 'Místnosti podle CO₂',
      overLimit: (count, total) => `${count} z ${total} nad 1${NBSP}500 ppm`,
      note: 'Ukázková data ze dvoupatrové školy. Model otočíte tažením.',
      canvasAria: '3D model ukázkové školy, který lze otáčet. Učebnu vyberete v seznamu místností.',
    },
    hardware: {
      heading: 'Senzory, které koupíte v každé IKEA.',
      lead: 'Vlastní zařízení už nevyrábíme. Ověřené senzory IKEA nakoupíme, namontujeme a spárujeme, takže náhradní kus je vždy skladem.',
      imageAlt: 'Prosluněná učebna s malým bílým senzorem kvality vzduchu na zdi vedle tabule',
      labels: { protocol: 'Připojení', measures: 'Měří' },
      items: [
        {
          name: 'IKEA ALPSTUGA',
          role: 'Do učeben',
          protocol: 'Matter přes Thread',
          measures: 'CO₂, PM2.5, teplota, vlhkost',
          note: 'Měří skutečné CO₂, tedy přesně tu hodnotu, ve které je napsaný hygienický limit.',
        },
        {
          name: 'IKEA VINDSTYRKA',
          role: 'Do jídelen a na chodby',
          protocol: 'Zigbee',
          measures: 'PM2.5, index VOC, teplota, vlhkost',
          note: 'Napájí se přes USB-C a zesiluje signál přes silné školní zdi.',
        },
      ],
    },
    platform: {
      heading: 'Běží na serveru přímo ve vaší škole.',
      lead: 'Home Assistant sbírá všechna měření ve školní síti. Data žáků budovu neopouštějí a upozornění fungují i bez internetu.',
      features: [
        {
          title: `Upozornění při 1${NBSP}500 ppm`,
          body: 'Učitel a školník dostanou zprávu, když učebna zůstane nad zákonným limitem déle než pět minut.',
        },
        {
          title: 'Reporty pro zřizovatele',
          body: 'Měsíční PDF s historií CO₂ v každé místnosti, připravené pro zřizovatele i kontrolu hygieny.',
        },
        {
          title: 'Čitelná konfigurace',
          body: 'Automatizace jsou v prostém YAML. Správce IT každé pravidlo přečte, upraví nebo rozšíří.',
        },
        {
          title: 'Patří škole',
          body: 'Senzory i server vlastní škola. Termostatické hlavice nebo rekuperaci můžete přidat kdykoli.',
        },
      ],
      codeFile: 'automations.yaml',
      codeLabel: `Ukázka automatizace Home Assistantu pro limit 1${NBSP}500 ppm`,
      codeTitle: 'Vyvětrat',
    },
    installation: {
      heading: 'Nainstalováno za jeden víkend.',
      lead: 'Žádné sekání do zdí, žádná nová elektroinstalace, žádné zrušené hodiny. Postaráme se o nákup, montáž, síť i 3D model.',
      imageAlt: 'Moderní budova školy s proskleným koridorem za fasádou z betonu a dřeva',
      steps: [
        {
          when: '1 až 2 týdny předem',
          title: 'Zaměříme budovu',
          body: 'Pošlete nám evakuační plány, nebo školu projdeme se školníkem. Navrhneme umístění senzorů a vytvoříme 3D model.',
        },
        {
          when: 'Jeden víkend',
          title: 'Namontujeme senzory',
          body: 'Senzory namontujeme a spárujeme, zprovozníme server Home Assistant a ověříme signál v každé místnosti.',
        },
        {
          when: 'Následující týden',
          title: 'Předáme přehled',
          body: 'Nastavíme upozornění, zaškolíme ředitele i školníka a s plánem správy jsme vám dál k dispozici.',
        },
      ],
    },
    pricing: {
      heading: 'Senzory za cenu IKEA. Instalace a software od nás.',
      lead: 'Jednorázová instalace, volitelná správa a žádná přirážka na hardware.',
      plans: [
        {
          id: 'pilot',
          name: 'Pilotní patro',
          price: `14${NBSP}900 Kč`,
          unit: 'Jednorázově, až 8 místností',
          desc: 'Vyzkoušejte 3D model a upozornění nejdřív v nejvytíženějších učebnách.',
          features: [
            'Instalace až 8 senzorů IKEA',
            'Nastavený server Home Assistant',
            '3D model jednoho patra',
            'Přehled pro ředitele na webu i v mobilu',
            'Vyhodnocení pilotu po 30 dnech',
          ],
        },
        {
          id: 'school',
          name: 'Celá škola',
          price: `34${NBSP}900 Kč`,
          unit: 'Jednorázově, 10 až 35 místností',
          desc: 'Každá místnost na každém patře, s upozorněními a měsíčními reporty.',
          features: [
            '3D model celé budovy',
            'Nákup a víkendová instalace',
            'Síť Thread a Zigbee přes silné zdi',
            `Upozornění nad 1${NBSP}500 ppm e-mailem, v Teams nebo v mobilu`,
            'Měsíční reporty pro zřizovatele',
          ],
          extra: `Volitelná správa: 1${NBSP}490 Kč měsíčně`,
          featured: true,
        },
      ],
      founders: {
        title: 'Více škol pod jedním zřizovatelem?',
        body: 'Individuální cena pro obce a kraje, s jedním přehledem všech škol včetně mateřských.',
      },
      hardwareNote: `Senzory IKEA účtujeme v maloobchodní ceně, přibližně 700 až 1${NBSP}000 Kč za místnost.`,
    },
    science: {
      heading: 'Ve vydýchané třídě se hůř přemýšlí.',
      lead: `Studie z Harvardu ukázala, že s rostoucím CO₂ klesá schopnost rozhodovat. Česká vyhláška omezuje CO₂ ve třídách na 1${NBSP}500 ppm.`,
      tabsAria: 'Úroveň CO₂ ve studii',
      scoreCaption: 'skóre rozhodování naměřeného ve vyvětrané místnosti',
      limitValue: `1${NBSP}500 ppm`,
      limitCaption: 'Zákonný limit CO₂ pro české učebny, vyhláška č. 410/2005 Sb.',
      source:
        'Allen a kol., Environmental Health Perspectives, 2016. Studie testovala kancelářské pracovníky v kontrolovaných podmínkách.',
      readMore: 'Přečíst shrnutí výzkumu',
    },
    faq: {
      heading: 'Na co se ředitelé ptají.',
      items: [
        {
          q: 'Proč senzory z IKEA, a ne vlastní hardware?',
          a: 'Malosériový hardware je drahý na certifikaci a ve škole se těžko udržuje pět a více let. IKEA ALPSTUGA a VINDSTYRKA mají CE certifikaci, dostupnou cenu a náhradní kus koupíte hned v obchodě. Naše práce je instalace, nastavení Home Assistantu a 3D model.',
        },
        {
          q: 'Měří senzory z IKEA opravdu CO₂?',
          a: 'Ano. IKEA ALPSTUGA měří koncentraci CO₂ v ppm, k tomu prach PM2.5, teplotu a vlhkost, a připojuje se přes Matter a Thread. Na chodby a do jídelen přidáváme VINDSTYRKA přes Zigbee, které zároveň posilují bezdrátovou síť.',
        },
        {
          q: 'Posílají se data ze školy do cizího cloudu?',
          a: 'Ne. Home Assistant běží na malém serveru přímo ve škole, takže všechna měření zůstávají ve školní síti. Pokud chce ředitel přístup z domova, vede přes šifrované spojení pod kontrolou školy.',
        },
        {
          q: 'Jak vytvoříte 3D model naší školy?',
          a: 'Z evakuačních plánů nebo půdorysů. Vymodelujeme každé patro a každou místnost propojíme s jejím senzorem v Home Assistantu, takže se model aktualizuje živě.',
        },
        {
          q: 'Jak dlouho trvá instalace a naruší výuku?',
          a: 'Škola s 20 až 30 učebnami zabere jeden víkend nebo prázdniny. Senzory napájíme přes USB-C adaptéry, takže se nic neseká do zdí ani nemění elektroinstalace.',
        },
        {
          q: 'Může si škola Home Assistant později spravovat sama?',
          a: 'Ano. Hardware i server patří škole. Váš správce IT dostane kompletní dokumentaci a může kdykoli přidat měření energií, termostatické hlavice nebo řízení vzduchotechniky.',
        },
      ],
    },
    demo: {
      heading: 'Podívejte se na svou školu ve 3D.',
      lead: 'Pošlete nám kontakt a přibližný počet učeben. Do 48 hodin dostanete 3D náhled budovy a pevnou cenovou nabídku.',
      emailLabel: 'Školní e-mail',
      emailHelp: 'Odpovíme jen na tuto adresu.',
      emailError: 'Zadejte e-mail, například reditel@skola.cz.',
      schoolLabel: 'Název školy',
      roomsLabel: 'Počet učeben',
      optional: 'Nepovinné',
      successTitle: 'Poptávka je připravená k odeslání',
      successBody:
        'Otevřete připravený e-mail a odešlete ho. Pokud se e-mailová aplikace neotevře, napište nám na info@eco2.cloud.',
      successAction: 'Otevřít e-mail',
      direct: 'Raději e-mailem? Pište na info@eco2.cloud',
      mailSubject: 'ECO2 poptávka 3D ukázky',
      mailFields: { email: 'Školní e-mail', school: 'Škola', rooms: 'Počet učeben' },
    },
    footer: {
      tagline: 'Senzory IKEA, lokální server Home Assistant a 3D model vaší školy, nainstalované na klíč.',
      langSwitchAria: 'Jazyk',
      switchToDarkAria: 'Přepnout na tmavý motiv',
      switchToLightAria: 'Přepnout na světlý motiv',
      socialAria: 'ECO₂ na sociálních sítích',
      copyright: '© 2026 ECO₂',
    },
    subpages: {
      backHome: 'Zpět na přehled',
      related: 'Další o ECO₂',
    },
  },
};

export function getCopy(lang = 'en') {
  return COPY[lang] || COPY.en;
}
