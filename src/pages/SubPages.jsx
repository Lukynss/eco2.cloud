import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, FilePdf, Plus } from '@phosphor-icons/react';
import {
  LED_COLORS,
  SOCIAL_LINKS,
  evaluateAirState,
  evaluateFiveLeds,
  getCopy,
} from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { EditorialFade } from '../components/ui/EditorialReveal';
import { SlidingNumber } from '../components/ui/SlidingNumber';
import { GuidesHubSection } from '../components/GuidesHubSection';
import { ClosingCtaSection } from '../components/ClosingCtaSection';

function SubpageHeader({ title, lead, backLabel }) {
  return (
    <section className="site-shell vercel-rail pt-12 pb-12 sm:pt-16 sm:pb-14">
      <RouteLink
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink-primary)]"
      >
        <ArrowLeft size={14} weight="regular" aria-hidden="true" />
        <span>{backLabel}</span>
      </RouteLink>

      <h1
        id="main-heading"
        tabIndex={-1}
        className="mt-5 max-w-[22ch] text-[clamp(2.25rem,1.3rem+3.2vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--ink-primary)] focus:outline-none"
      >
        {title}
      </h1>

      <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
        {lead}
      </p>
    </section>
  );
}

const SUBPAGES_COPY = {
  en: {
    backToOverview: 'Back to overview',
    howItWorks: {
      title: 'How the 5-LED sensor works.',
      lead: 'Instead of adding an expensive screen that forces you to walk up and read tiny digits, ECO₂ maps carbon dioxide onto five front LEDs in exact 100 ppm steps.',
      clickHint:
        'Click any row in the 100 ppm progression table to preview how the five front LEDs respond.',
      tableHeading: 'Complete 100 ppm progression',
      steps: [
        { ppm: 650, note: 'Fresh indoor air — all 5 LEDs green' },
        { ppm: 1000, note: 'Upper fresh-air limit — all 5 LEDs green' },
        { ppm: 1100, note: '+100 ppm — LED 1 turns orange' },
        { ppm: 1200, note: '+200 ppm — 2 orange, 3 green' },
        { ppm: 1300, note: '+300 ppm — 3 orange, 2 green' },
        { ppm: 1400, note: '+400 ppm — 4 orange, 1 green' },
        { ppm: 1500, note: 'UK HSE action threshold — all 5 orange' },
        { ppm: 1600, note: '+600 ppm — 1 red, 4 orange' },
        { ppm: 1700, note: '+700 ppm — 2 red, 3 orange' },
        { ppm: 1800, note: '+800 ppm — 3 red, 2 orange' },
        { ppm: 1900, note: '+900 ppm — 4 red, 1 orange' },
        { ppm: 2000, note: 'High stale air — all 5 steady red' },
        { ppm: 2200, note: 'Above 2,000 ppm — all 5 red LEDs blink' },
      ],
      cards: [
        {
          title: 'Front: five recessed LEDs',
          body: 'A completely flat front face with rounded sides keeps visual noise out of your workspace while remaining legible from across a classroom or office.',
        },
        {
          title: 'Back: air hole & USB-C',
          body: 'Both the air-intake opening for the internal sensor and the USB-C power port sit cleanly on the rear face so cables stay out of sight.',
        },
        {
          title: 'Inside: ESP32 local Wi-Fi',
          body: 'When you want exact numbers, the ESP32 serves live CO₂, temperature, and humidity straight over your local network without any cloud account.',
        },
      ],
    },
    co2Levels: {
      title: 'Indoor CO₂ levels & ventilation guide.',
      lead: 'Carbon dioxide is colorless and odorless, and human senses adapt to rising levels within minutes. Here is how indoor ppm readings translate to everyday rooms.',
      chartHeading: 'Indoor CO₂ reference chart',
      colConc: 'Concentration',
      colSpace: 'Typical space',
      colFeel: 'How it feels',
      colAction: 'Recommended action',
      bands: [
        {
          ppm: '~420 ppm',
          place: 'Fresh outdoor air',
          effect: 'Natural outdoor baseline.',
          action: 'Reference baseline.',
        },
        {
          ppm: '450 – 800 ppm',
          place: 'Well-aired room',
          effect: 'Crisp, neutral air ideal for deep focus and sleep.',
          action: 'Keep normal background airflow.',
        },
        {
          ppm: '800 – 1,000 ppm',
          place: 'Occupied desk or bedroom',
          effect: 'Still comfortable; last green stage on ECO₂.',
          action: 'Plan a brief window break soon.',
        },
        {
          ppm: '1,100 – 1,500 ppm',
          place: 'Closed room after 45–60 min',
          effect: 'Air grows subtly warm and heavy; focus begins to dip.',
          action: 'Crack a window for 5–10 minutes.',
        },
        {
          ppm: '1,600 – 2,000 ppm',
          place: 'Small meeting room or study',
          effect: 'Noticeable drowsiness and slower complex thinking.',
          action: 'Cross-ventilate with wide-open windows.',
        },
        {
          ppm: '> 2,000 ppm',
          place: 'Unventilated bedroom or classroom',
          effect: 'Stale indoor air; headaches and fatigue become common.',
          action: 'Flush room air immediately (all 5 LEDs blink red).',
        },
      ],
      tips: [
        {
          title: 'Cross-ventilation beats a cracked window',
          body: 'Opening a window wide—and ideally opening a door or opposite window—replaces stale room air in 4 to 8 minutes without cooling down the walls and furniture in winter.',
        },
        {
          title: 'Where to place a CO₂ sensor',
          body: 'Set the sensor at desk or breathing height, at least 1 meter away from your face so a single breath does not spike the reading, and away from direct window drafts.',
        },
      ],
    },
    ndir: {
      title: 'NDIR vs. eCO₂: how to choose a CO₂ monitor.',
      lead: "Many low-cost air monitors advertise CO₂ readings while actually using an 'eCO₂' (equivalent CO₂) VOC sensor. Knowing the difference saves you from noisy false alarms.",
      tableHeading: 'Side-by-side comparison',
      colCrit: 'Criterion',
      colNdir: 'Optical NDIR CO₂',
      colEco2: 'Estimated eCO₂ (MOX / TVOC)',
      rows: [
        {
          feature: 'What it actually measures',
          ndir: 'Real CO₂ molecules via infrared light absorption',
          eco2: 'Volatile organic compounds (TVOC) & hydrogen, guessing CO₂',
        },
        {
          feature: 'Response to human breathing',
          ndir: 'Direct, repeatable ppm tracking',
          eco2: 'Can drift or under-report when VOCs stay low',
        },
        {
          feature: 'Hand sanitizer, perfume, or cooking',
          ndir: 'Unaffected — ignores alcohol & kitchen vapors',
          eco2: 'Often spikes falsely past 2,000+ ppm from alcohol vapors',
        },
        {
          feature: 'Typical monitor price',
          ndir: 'Usually expensive due to screen, battery & retail markup',
          eco2: 'Cheap, because MOX VOC chips cost far less',
        },
      ],
      calloutTitle: 'Why we dropped the screen instead of the sensor',
      calloutBody:
        'When we started designing ECO₂ as a student startup, we had a choice: put a flashy display on a cheap sensor, or put our budget into accurate sensing and keep the outside simple. Five front LEDs + a 3D-printed shell let us focus on reliable measurement without pricing out students and classrooms.',
    },
    sciencePage: {
      title: 'The science of fresh air and focus.',
      lead: 'Controlled building science research shows that indoor ventilation rates affect cognitive decision-making long before a room smells stuffy.',
      pdfLabel: 'Full PDF',
      sectionHeading: 'Controlled office exposure results',
      sectionBody:
        'In double-blind test sessions, participants worked in comparable office rooms while outdoor ventilation and CO₂ levels were varied across days (~550 ppm, ~945 ppm, and ~1,400 ppm). Higher-order strategic and crisis-response tasks showed the clearest sensitivity.',
      contextStrong: 'Important context:',
      contextBody:
        'CO₂ acts primarily as a reliable indicator of overall room ventilation rate—tracking how quickly exhaled air and indoor bioeffluents accumulate—rather than acting as a toxin at ordinary indoor concentrations.',
      pubmedLink: 'Allen et al. on PubMed (2016)',
      hseLink: 'UK HSE CO₂ monitor guidance',
    },
    story: {
      title: 'Built from scratch by students.',
      lead: 'We started ECO₂ after spending hours in closed classrooms and bedrooms without realizing why everyone felt tired by afternoon. Instead of reselling generic hardware, we are designing every part ourselves.',
      cards: [
        {
          title: '3D-printed in matte PLA',
          body: 'Printing our own shells lets us iterate wall thickness, LED diffusion, and rear air-intake placement overnight without injection-molding tooling costs.',
        },
        {
          title: 'Hand-assembled units',
          body: 'Every early sensor is soldered, flashed, and tested by hand on our desks—including experiments like optional bottom underglow LEDs.',
        },
      ],
      roadmapHeading: 'Development roadmap',
    },
    faqPage: {
      title: 'Frequently asked questions.',
      lead: 'Everything about our student hardware prototype, the 5-LED CO₂ scale, sensor placement, and local ESP32 Wi-Fi.',
      sidebarTitle: 'Reach the student team',
      sidebarBody:
        'Have feedback on our 3D-printed design or want to test a pilot unit in a classroom? Message us on any channel below.',
      items: [
        {
          id: 'buy',
          q: 'Can I buy or pre-order an ECO₂ sensor right now?',
          a: 'Not yet. We are currently prototyping our ESP32 electronics and 3D-printed enclosure as a student startup. Follow our GitHub and Instagram for pilot batch updates.',
        },
        {
          id: 'leds',
          q: 'Why five front LEDs instead of an LCD or OLED screen?',
          a: 'Displays increase BOM cost and draw your eyes to changing numbers. Five front LEDs stay readable from across a room: all green up to 1,000 ppm, stepping one LED every 100 ppm into orange (1,100–1,500) and red (1,600–2,000), and blinking above 2,000 ppm.',
        },
        {
          id: 'ports',
          q: 'Where do the power cable and air intake go?',
          a: 'Both the USB-C power connector and the circular air-intake opening sit on the flat back of the enclosure so the front remains clean.',
        },
        {
          id: 'underglow',
          q: 'Will the final sensor include bottom underglow LEDs?',
          a: 'We are still testing whether to include optional bottom underglow alongside the five front LEDs. You can preview both options live in the 3D model on the overview page.',
        },
        {
          id: 'wifi',
          q: 'Do I need an app or cloud account to see exact ppm numbers?',
          a: 'No. The internal ESP32 serves a lightweight web page and JSON endpoint directly over your local Wi-Fi network—private, fast, and subscription-free.',
        },
        {
          id: 'placement',
          q: 'Where should a CO₂ monitor sit on a desk?',
          a: 'Place it at desk or breathing height roughly 1 to 1.5 meters from your face (so direct exhalation does not skew readings) and away from open window gusts or heaters.',
        },
      ],
    },
  },
  cs: {
    backToOverview: 'Zpět na přehled',
    howItWorks: {
      title: 'Jak funguje senzor s 5 LED.',
      lead: 'Místo drahého displeje, ke kterému musíte přijít a luštit drobná čísla, převádí ECO₂ koncentraci CO₂ na pět předních LED v přesných krocích po 100 ppm.',
      clickHint:
        'Kliknutím na libovolný řádek v tabulce si vyzkoušíte, jak pět předních LED reaguje.',
      tableHeading: 'Kompletní stupnice po 100 ppm',
      steps: [
        { ppm: 650, note: 'Čerstvý vzduch v místnosti — všech 5 LED zeleně' },
        { ppm: 1000, note: 'Horní hranice čerstvého vzduchu — všech 5 LED zeleně' },
        { ppm: 1100, note: '+100 ppm — 1. LED přepne na oranžovou' },
        { ppm: 1200, note: '+200 ppm — 2 oranžové, 3 zelené' },
        { ppm: 1300, note: '+300 ppm — 3 oranžové, 2 zelené' },
        { ppm: 1400, note: '+400 ppm — 4 oranžové, 1 zelená' },
        { ppm: 1500, note: 'Hranice pro vyvětrání (UK HSE) — všech 5 oranžově' },
        { ppm: 1600, note: '+600 ppm — 1 červená, 4 oranžové' },
        { ppm: 1700, note: '+700 ppm — 2 červené, 3 oranžové' },
        { ppm: 1800, note: '+800 ppm — 3 červené, 2 oranžové' },
        { ppm: 1900, note: '+900 ppm — 4 červené, 1 oranžová' },
        { ppm: 2000, note: 'Silně vydýchaný vzduch — všech 5 svítí červeně' },
        { ppm: 2200, note: 'Nad 2 000 ppm — všech 5 červených LED bliká' },
      ],
      cards: [
        {
          title: 'Vepředu: pět zapuštěných LED',
          body: 'Zcela rovná přední strana se zakulacenými boky neruší na pracovním stole a zároveň zůstává čitelná přes celou třídu nebo kancelář.',
        },
        {
          title: 'Vzadu: otvor na vzduch a USB-C',
          body: 'Kruhový otvor pro přístup vzduchu k senzoru i napájecí konektor USB-C jsou schované na zadní straně, takže zepředu nekouká žádný kabel.',
        },
        {
          title: 'Uvnitř: ESP32 a lokální Wi-Fi',
          body: 'Když chcete vidět přesná čísla, čip ESP32 posílá živé hodnoty CO₂, teploty a vlhkosti přímo ve vaší domácí síti — bez cloudu a registrace.',
        },
      ],
    },
    co2Levels: {
      title: 'Hladiny CO₂ v místnosti a průvodce větráním.',
      lead: 'Oxid uhličitý není cítit ani vidět a člověk si na vydýchaný vzduch v místnosti zvykne během několika minut. Tady je přehled, co jednotlivé hodnoty ppm znamenají v praxi.',
      chartHeading: 'Přehledová tabulka CO₂ v interiéru',
      colConc: 'Koncentrace',
      colSpace: 'Typický prostor',
      colFeel: 'Jak se projeví',
      colAction: 'Doporučený krok',
      bands: [
        {
          ppm: '~420 ppm',
          place: 'Venkovní čerstvý vzduch',
          effect: 'Přirozená venkovní úroveň.',
          action: 'Výchozí reference.',
        },
        {
          ppm: '450 – 800 ppm',
          place: 'Dobře vyvětraný pokoj',
          effect: 'Lehký, svěží vzduch ideální na učení, práci i spánek.',
          action: 'Běžný režim.',
        },
        {
          ppm: '800 – 1 000 ppm',
          place: 'Obsazená pracovna nebo ložnice',
          effect: 'Stále příjemný vzduch; poslední čistě zelený stupeň na ECO₂.',
          action: 'Brzy krátce vyvětrat.',
        },
        {
          ppm: '1 100 – 1 500 ppm',
          place: 'Zavřený pokoj po 45–60 minutách',
          effect: 'Vzduch těžkne, pozornost a tempo přemýšlení začínají klesat.',
          action: 'Otevřít okno na 5–10 minut.',
        },
        {
          ppm: '1 600 – 2 000 ppm',
          place: 'Menší zasedačka nebo studovna',
          effect: 'Znatelná ospalost, únava a pomalejší řešení úloh.',
          action: 'Intenzivně vyvětrat průvanem.',
        },
        {
          ppm: '> 2 000 ppm',
          place: 'Nevětraná ložnice přes noc nebo plná třída',
          effect: 'Těžký vydýchaný vzduch, častá bolest hlavy a nesoustředěnost.',
          action: 'Okamžitě vyvětrat dokořán (všech 5 červených LED bliká).',
        },
      ],
      tips: [
        {
          title: 'Krátký průvan funguje lépe než ventilačka',
          body: 'Otevřít okno dokořán — ideálně spolu se dveřmi nebo protějším oknem — vymění vzduch v pokoji za 4 až 8 minut, aniž by v zimě prochladly stěny a nábytek.',
        },
        {
          title: 'Kam senzor CO₂ v pokoji umístit',
          body: 'Položte senzor do výšky stolu nebo hlavy, alespoň 1 metr od sebe (aby přímý výdech nezkresloval měření) a mimo bezprostřední průvan u otevřeného okna.',
        },
      ],
    },
    ndir: {
      title: 'NDIR vs. eCO₂: jak vybrat měřič CO₂.',
      lead: 'Řada levných čidel slibuje měření CO₂, ale ve skutečnosti používá VOC čip s odhadem „eCO₂“ (ekvivalentní CO₂). Rozdíl v praxi rozhoduje o tom, jestli se na senzor můžete spolehnout.',
      tableHeading: 'Přímé srovnání technologií',
      colCrit: 'Kritérium',
      colNdir: 'Optický NDIR senzor CO₂',
      colEco2: 'Odhadované eCO₂ (MOX / TVOC)',
      rows: [
        {
          feature: 'Co skutečně měří',
          ndir: 'Skutečné molekuly CO₂ pomocí pohlcování infračerveného světla',
          eco2: 'Těkavé organické látky (TVOC) a vodík, ze kterých CO₂ jen odhaduje',
        },
        {
          feature: 'Reakce na dýchání v místnosti',
          ndir: 'Přímé a opakovatelné měření v ppm',
          eco2: 'Často ujíždí nebo podměřuje, když v pokoji nejsou jiné výpary',
        },
        {
          feature: 'Dezinfekce na ruce, parfém nebo vaření',
          ndir: 'Bez vlivu — alkohol ani kuchyňské vůně měření nezmátou',
          eco2: 'Falešně vystřelí klidně nad 2 000+ ppm kvůli výparům alkoholu',
        },
        {
          feature: 'Obvyklá cena na trhu',
          ndir: 'Bývá drahý kvůli displeji, baterii a obchodní marži',
          eco2: 'Levný, protože samotný VOC čip stojí zlomek ceny',
        },
      ],
      calloutTitle: 'Proč jsme ušetřili na displeji, ne na měření',
      calloutBody:
        'Když jsme jako studenti začali navrhovat ECO₂, stáli jsme před volbou: dát efektní displej na nepřesný čip, nebo investovat rozpočet do poctivého senzoru a zjednodušit vnějšek. Pět předních LED a 3D tištěná krabička nám umožňují stavět spolehlivý měřič dostupný i pro studenty a školy.',
    },
    sciencePage: {
      title: 'Věda o čerstvém vzduchu a soustředění.',
      lead: 'Kontrolované studie vnitřního prostředí ukazují, že kvalita větrání ovlivňuje rozhodování a soustředění dávno předtím, než začne být v místnosti subjektivně dusno.',
      pdfLabel: 'Celé PDF',
      sectionHeading: 'Výsledky kontrolované kancelářské studie',
      sectionBody:
        'V dvojitě zaslepených testech pracovali účastníci ve srovnatelných kancelářích, kde vědci mezi jednotlivými dny měnili intenzitu větrání a hladinu CO₂ (~550 ppm, ~945 ppm a ~1 400 ppm). Nejcitlivěji reagovaly úlohy vyžadující strategii a krizové rozhodování.',
      contextStrong: 'Důležitý kontext:',
      contextBody:
        'CO₂ v běžných interiérových koncentracích nepůsobí jako jed, ale slouží jako nejspolehlivější měřitelný ukazatel toho, jak rychle se v nevětrané místnosti hromadí vydýchaný vzduch.',
      pubmedLink: 'Studie Allen et al. na PubMed (2016)',
      hseLink: 'Doporučení UK HSE k měřičům CO₂',
    },
    story: {
      title: 'Stavíme od nuly jako studenti.',
      lead: 'Do ECO₂ jsme se pustili po stovkách hodin v zavřených učebnách a pokojích, kde odpoledne padala únava na každého. Místo přeprodávání hotové elektroniky navrhujeme každý díl sami.',
      cards: [
        {
          title: '3D tisk z matného PLA',
          body: 'Vlastní 3D tisk nám dovoluje přes noc upravit tloušťku stěny, rozptyl světla předních LED i tvar zadního otvoru na vzduch bez drahých vstřikovacích forem.',
        },
        {
          title: 'Ručně skládané kusy',
          body: 'Každý prototyp sami pájíme, nahráváme do něj firmware a testujeme na vlastních stolech — včetně experimentů, jako je volitelné spodní podsvícení.',
        },
      ],
      roadmapHeading: 'Roadmapa vývoje',
    },
    faqPage: {
      title: 'Často kladené otázky.',
      lead: 'Vše podstatné o našem studentském prototypu, stupnici pěti předních LED, umístění senzoru i lokální ESP32 Wi-Fi.',
      sidebarTitle: 'Napište našemu týmu',
      sidebarBody:
        'Máte nápad k 3D tištěnému designu nebo byste chtěli otestovat pilotní kus ve třídě či kanceláři? Ozvěte se nám.',
      items: [
        {
          id: 'buy',
          q: 'Dá se už senzor ECO₂ koupit nebo předobjednat?',
          a: 'Zatím ne. Jako studentský startup teď ladíme prototypy elektroniky s ESP32 a 3D tištěnou krabičku. Novinky o prvních pilotních kusech dáváme na GitHub a Instagram.',
        },
        {
          id: 'leds',
          q: 'Proč pět předních LED místo LCD nebo OLED displeje?',
          a: 'Displej výrazně prodražuje součástky a zbytečně přitahuje pozornost k neustále skákajícím číslům. Pět předních LED přečtete jedním pohledem přes celý pokoj: do 1 000 ppm zelená, pak po každých 100 ppm přechod přes oranžovou (1 100–1 500) do červené (1 600–2 000) a nad 2 000 ppm blikání.',
        },
        {
          id: 'ports',
          q: 'Kde je napájecí kabel a otvor pro sání vzduchu?',
          a: 'Napájecí port USB-C i kruhový otvor pro přístup vzduchu k čidlu jsou umístěné na zadní straně krabičky, aby přední strana zůstala naprosto čistá.',
        },
        {
          id: 'underglow',
          q: 'Bude mít finální verze i spodní podsvícení (underglow)?',
          a: 'Stále testujeme, jestli kromě pěti předních LED přidáme i volitelné spodní podsvícení. Obě varianty si můžete rovnou přepnout na interaktivním 3D modelu na hlavní stránce.',
        },
        {
          id: 'wifi',
          q: 'Potřebuji aplikaci nebo cloudový účet, abych viděl přesná čísla ppm?',
          a: 'Ne. Čip ESP32 uvnitř zpřístupní přehlednou stránku i JSON data přímo na vaší lokální Wi-Fi síti — rychle, soukromě a bez předplatného.',
        },
        {
          id: 'placement',
          q: 'Kam je nejlepší senzor CO₂ v místnosti položit?',
          a: 'Ideálně do výšky pracovního stolu zhruba 1 až 1,5 metru od obličeje (aby přímý výdech uměle nezvyšoval hodnoty) a mimo přímý průvan z okna nebo sálající topení.',
        },
      ],
    },
  },
};

export function HowItWorksPage({ co2Ppm, onChangePpm }) {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.howItWorks;
  const isCs = lang === 'cs';
  const state = evaluateAirState(co2Ppm, lang);

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider bg-[var(--studio-bg)] text-[var(--studio-ink)]">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Sticky live preview bar */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <div className="r-panel border border-[var(--studio-border)] bg-[#08080A] px-6 py-12">
                <div className="mx-auto flex max-w-[320px] flex-col items-center">
                  <div className="r-pill flex h-20 w-full items-center justify-center border border-white/40 bg-gradient-to-b from-[#FFFFFF] via-[#F2F3F5] to-[#D6D8DE] px-10 shadow-[0_28px_54px_rgba(0,0,0,0.8)]">
                    <div className="flex w-full items-center justify-between px-1">
                      {state.leds.map((colorName, idx) => {
                        const color = LED_COLORS[colorName].css;
                        return (
                          <span
                            key={idx}
                            className={`r-pill h-3.5 w-3.5 ring-2 ring-[#CFD1D8] ${
                              state.blinking ? 'led-blinking' : ''
                            }`}
                            style={{
                              backgroundColor: color,
                              boxShadow: `0 0 12px ${color}, 0 0 24px ${color}99`,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-baseline justify-between border-t border-[var(--studio-border)] pt-5">
                  <div className="flex items-baseline gap-2">
                    <SlidingNumber
                      value={state.ppm}
                      grouping
                      className="text-4xl font-semibold text-[var(--studio-ink)]"
                    />
                    <span className="font-mono-num text-xs text-[var(--studio-ink-muted)]">
                      ppm
                    </span>
                  </div>
                  <span className="text-sm font-medium" style={{ color: state.dominantHex }}>
                    {state.label}
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[var(--studio-ink-secondary)]">
                {t.clickHint}
              </p>
            </div>

            {/* Interactive 13-row progression table */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--studio-ink)]">
                {t.tableHeading}
              </h2>
              <div className="mt-6 divide-y divide-[var(--studio-border)] border-y border-[var(--studio-border)]">
                {t.steps.map((row) => {
                  const rowState = evaluateFiveLeds(row.ppm);
                  const active = co2Ppm === row.ppm;
                  const formattedPpm =
                    row.ppm > 2000
                      ? isCs
                        ? '> 2 000'
                        : '> 2,000'
                      : row.ppm
                          .toLocaleString(isCs ? 'cs-CZ' : 'en-US')
                          .replace(/\u00A0/g, ' ');
                  return (
                    <button
                      key={row.ppm}
                      type="button"
                      onClick={() => onChangePpm(row.ppm)}
                      aria-pressed={active}
                      className={`flex w-full flex-wrap items-center justify-between gap-4 px-3 py-3.5 text-left transition-colors ${
                        active ? 'bg-white/8' : 'hover:bg-white/4'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono-num w-24 text-sm font-medium text-[var(--studio-ink)]">
                          {formattedPpm} ppm
                        </span>
                        <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                          {rowState.leds.map((c, idx) => (
                            <span
                              key={idx}
                              className={`r-pill h-2.5 w-2.5 ${
                                rowState.blinking ? 'led-blinking' : ''
                              }`}
                              style={{ backgroundColor: LED_COLORS[c].css }}
                            />
                          ))}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--studio-ink-secondary)] sm:text-sm">
                        {row.note}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vercel-divider">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.cards.map((card) => (
              <article key={card.title} className="r-panel surface-card p-6">
                <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                  {card.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}

export function Co2LevelsPage() {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.co2Levels;

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
            {t.chartHeading}
          </h2>

          <div className="r-panel surface-card mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs text-[var(--ink-muted)]">
                  <th scope="col" className="px-6 py-4 font-medium">{t.colConc}</th>
                  <th scope="col" className="px-6 py-4 font-medium">{t.colSpace}</th>
                  <th scope="col" className="px-6 py-4 font-medium">{t.colFeel}</th>
                  <th scope="col" className="px-6 py-4 font-medium">{t.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {t.bands.map((band) => (
                  <tr key={band.ppm}>
                    <td className="font-mono-num whitespace-nowrap px-6 py-4 font-medium text-[var(--ink-primary)]">
                      {band.ppm}
                    </td>
                    <td className="px-6 py-4 text-[var(--ink-primary)]">{band.place}</td>
                    <td className="px-6 py-4 text-[var(--ink-secondary)]">{band.effect}</td>
                    <td className="px-6 py-4 text-[var(--ink-secondary)]">{band.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.tips.map((tip) => (
              <article key={tip.title} className="r-panel surface-card p-6">
                <h3 className="text-lg font-semibold text-[var(--ink-primary)]">
                  {tip.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {tip.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}

export function NdirGuidePage() {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.ndir;

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
            {t.tableHeading}
          </h2>

          <div className="r-panel surface-card mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs text-[var(--ink-muted)]">
                  <th scope="col" className="px-6 py-4 font-medium">{t.colCrit}</th>
                  <th scope="col" className="px-6 py-4 font-medium text-[var(--ink-primary)]">
                    {t.colNdir}
                  </th>
                  <th scope="col" className="px-6 py-4 font-medium">
                    {t.colEco2}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {t.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-medium text-[var(--ink-primary)]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-[var(--ink-primary)]">{row.ndir}</td>
                    <td className="px-6 py-4 text-[var(--ink-secondary)]">{row.eco2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <EditorialFade className="r-panel surface-card mt-10 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
              {t.calloutTitle}
            </h3>
            <p className="mt-2.5 max-w-[64ch] text-base leading-relaxed text-[var(--ink-secondary)]">
              {t.calloutBody}
            </p>
          </EditorialFade>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}

export function SciencePage() {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.sciencePage;
  const scienceShared = getCopy(lang).science;

  const [selectedId, setSelectedId] = useState(scienceShared.profiles[0].id);
  const reduceMotion = useReducedMotion();
  const activeProfile =
    scienceShared.profiles.find((p) => p.id === selectedId) ??
    scienceShared.profiles[0];

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider bg-[var(--surface-elevated)]">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
            <figure className="md:col-span-4">
              <a
                href="https://news.harvard.edu/gazette/wp-content/uploads/2015/10/ehp.1510037.acco.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="r-panel surface-card block overflow-hidden p-3"
              >
                <img
                  src="/images/study-preview.png"
                  alt={scienceShared.imgAlt}
                  width={918}
                  height={1188}
                  className="r-item block aspect-[918/1188] w-full object-cover"
                />
              </a>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>Allen et al., EHP (2015 / 2016)</span>
                <a
                  href="https://news.harvard.edu/gazette/wp-content/uploads/2015/10/ehp.1510037.acco.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] no-underline hover:underline"
                >
                  <FilePdf size={14} weight="regular" aria-hidden="true" />
                  <span>{t.pdfLabel}</span>
                </a>
              </figcaption>
            </figure>

            <div className="md:col-span-8">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-3xl">
                {t.sectionHeading}
              </h2>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.sectionBody}
              </p>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
                <div
                  className="inline-flex border-b border-[var(--border-subtle)]"
                  role="tablist"
                  aria-label={scienceShared.tabAria}
                >
                  {scienceShared.profiles.map((profile) => {
                    const active = profile.id === activeProfile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(profile.id)}
                        className={`font-mono-num relative px-4 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {profile.ppmLabel}
                        {active && (
                          <motion.span
                            layoutId="science-page-tab"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 380, damping: 32 }
                            }
                            className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[var(--ink-primary)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 space-y-4">
                  {activeProfile.domains.map((domain, idx) => (
                    <div key={idx}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-medium text-[var(--ink-primary)]">
                          {domain.name}
                        </span>
                        <span className="font-mono-num text-xs text-[var(--ink-secondary)]">
                          <SlidingNumber value={domain.score} />%
                        </span>
                      </div>
                      <div className="r-pill mt-2 h-1.5 w-full overflow-hidden bg-[var(--surface-muted)]">
                        <motion.div
                          initial={false}
                          animate={{ width: `${domain.score}%` }}
                          className="r-pill h-full bg-[var(--signal)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-sm text-[var(--ink-secondary)]">
                  <strong className="font-medium text-[var(--ink-primary)]">
                    {t.contextStrong}
                  </strong>{' '}
                  {t.contextBody}
                </p>

                <div className="mt-6 flex flex-wrap gap-6">
                  <a
                    href="https://pubmed.ncbi.nlm.nih.gov/26502459/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[var(--border-strong)] pb-0.5 text-sm font-medium text-[var(--ink-primary)] no-underline"
                  >
                    <span>{t.pubmedLink}</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.hse.gov.uk/ventilation/using-co2-monitors.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border-b border-[var(--border-strong)] pb-0.5 text-sm font-medium text-[var(--ink-primary)] no-underline"
                  >
                    <span>{t.hseLink}</span>
                    <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}

export function StoryPage() {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.story;
  const journeyShared = getCopy(lang).journey;

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="r-panel overflow-hidden border border-[var(--border-subtle)] bg-[#0C0C0E]">
                <img
                  src="/images/prototype-workbench.jpg"
                  alt={journeyShared.imgAlt}
                  width={1376}
                  height={768}
                  className="block aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {t.cards.map((card) => (
                  <div key={card.title} className="r-panel surface-card p-5">
                    <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
                {t.roadmapHeading}
              </h2>
              <ol className="mt-6 m-0 list-none space-y-4 p-0">
                {journeyShared.roadmap.map((stage) => (
                  <li key={stage.id} className="r-panel surface-card p-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                        {stage.title}
                      </h3>
                      <span className="shrink-0 text-xs font-medium text-[var(--signal)]">
                        {stage.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {stage.note}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}

export function FaqPage() {
  const { lang } = useRouter();
  const s = SUBPAGES_COPY[lang] || SUBPAGES_COPY.en;
  const t = s.faqPage;
  const [openId, setOpenId] = useState(t.items[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <SubpageHeader
        title={t.title}
        lead={t.lead}
        backLabel={s.backToOverview}
      />

      <section className="vercel-divider">
        <div className="site-shell vercel-rail vercel-cross section-space">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="border-t border-[var(--border-subtle)]">
                {t.items.map((item) => {
                  const isOpen = openId === item.id;
                  return (
                    <div key={item.id} className="border-b border-[var(--border-subtle)]">
                      <h2>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenId(isOpen ? null : item.id)}
                          className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--signal)] sm:text-lg"
                        >
                          <span>{item.q}</span>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 320, damping: 24 }
                            }
                            className="inline-flex shrink-0 text-[var(--ink-muted)]"
                          >
                            <Plus size={18} weight="regular" aria-hidden="true" />
                          </motion.span>
                        </button>
                      </h2>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 pr-8 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="r-panel surface-card p-6">
                <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                  {t.sidebarTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t.sidebarBody}
                </p>
                <ul className="mt-5 m-0 list-none space-y-2.5 p-0">
                  {SOCIAL_LINKS.map((soc) => (
                    <li key={soc.name}>
                      <a
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-primary)] no-underline hover:text-[var(--signal)]"
                      >
                        <span>{soc.name}</span>
                        <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GuidesHubSection />
      <ClosingCtaSection />
    </>
  );
}
