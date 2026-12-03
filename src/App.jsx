import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { getCopy } from './data/airContent';
import { RouterProvider, useRouter } from './router';
import { SeoHead } from './seo/SeoHead';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { AirExplorerSection } from './components/AirExplorerSection';
import { WhySection } from './components/WhySection';
import { ScienceSection } from './components/ScienceSection';
import { FaqSection } from './components/FaqSection';
import { GuidesHubSection } from './components/GuidesHubSection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { SiteFooter } from './components/SiteFooter';
import {
  Co2LevelsPage,
  FaqPage,
  HowItWorksPage,
  NdirGuidePage,
  SciencePage,
  StoryPage,
} from './pages/SubPages';

function RoutedMain({ co2Ppm, setCo2Ppm, underglow, setUnderglow }) {
  const { lang, path } = useRouter();
  const t = getCopy(lang);

  return (
    <>
      <a className="skip-link visually-hidden" href="#main-heading">
        {t.skipToContent}
      </a>
      <SeoHead lang={lang} path={path} />
      <SiteHeader co2Ppm={co2Ppm} />
      <main id="main">
        {path === '/how-it-works' ? (
          <HowItWorksPage co2Ppm={co2Ppm} onChangePpm={setCo2Ppm} />
        ) : path === '/co2-levels' ? (
          <Co2LevelsPage />
        ) : path === '/ndir-vs-eco2' ? (
          <NdirGuidePage />
        ) : path === '/science' ? (
          <SciencePage />
        ) : path === '/story' ? (
          <StoryPage />
        ) : path === '/faq' ? (
          <FaqPage />
        ) : (
          <>
            <HeroSection
              co2Ppm={co2Ppm}
              onSelectPpm={setCo2Ppm}
              underglow={underglow}
              onToggleUnderglow={() => setUnderglow((prev) => !prev)}
            />
            <AirExplorerSection
              co2Ppm={co2Ppm}
              onChangePpm={setCo2Ppm}
              underglow={underglow}
            />
            <WhySection co2Ppm={co2Ppm} />
            <ScienceSection />
            <FaqSection />
            <GuidesHubSection />
            <ClosingCtaSection />
          </>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

export function App() {
  const [co2Ppm, setCo2Ppm] = useState(650);
  const [underglow, setUnderglow] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <RoutedMain
          co2Ppm={co2Ppm}
          setCo2Ppm={setCo2Ppm}
          underglow={underglow}
          setUnderglow={setUnderglow}
        />
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
