import React from 'react';
import { MotionConfig } from 'motion/react';
import { getCopy } from './data/schoolContent';
import { RouterProvider, useRouter } from './router';
import { SeoHead } from './seo/SeoHead';
import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { HardwareSection } from './components/HardwareSection';
import { PlatformSection } from './components/PlatformSection';
import { InstallationSection } from './components/InstallationSection';
import { PricingSection } from './components/PricingSection';
import { ScienceSection } from './components/ScienceSection';
import { FaqSection } from './components/FaqSection';
import { DemoSection } from './components/DemoSection';
import { SiteFooter } from './components/SiteFooter';
import {
  FaqPage,
  HardwarePage,
  InstallationPage,
  PlatformPage,
  SciencePage,
} from './pages/SubPages';

const SUBPAGES = {
  '/platform': PlatformPage,
  '/hardware': HardwarePage,
  '/installation': InstallationPage,
  '/science': SciencePage,
  '/faq': FaqPage,
};

function HomePage() {
  return (
    <>
      <HeroSection />
      <HardwareSection />
      <PlatformSection />
      <InstallationSection />
      <PricingSection />
      <ScienceSection />
      <FaqSection />
      <DemoSection />
    </>
  );
}

function RoutedMain() {
  const { lang, path } = useRouter();
  const t = getCopy(lang);
  const Page = SUBPAGES[path] || HomePage;

  return (
    <>
      <a className="skip-link visually-hidden" href="#main">
        {t.skipToContent}
      </a>
      <SeoHead lang={lang} path={path} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Page key={path} />
      </main>
      <SiteFooter />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <RoutedMain />
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
