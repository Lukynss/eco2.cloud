import React from 'react';
import { getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { ROUTES_META_BY_LANG, SUBPAGE_CARDS_BY_LANG } from '../seo/routesMeta';
import { DemoSection } from '../components/DemoSection';
import { FaqSection } from '../components/FaqSection';
import { HardwareSection } from '../components/HardwareSection';
import { InstallationSection } from '../components/InstallationSection';
import { PlatformSection } from '../components/PlatformSection';
import { PricingSection } from '../components/PricingSection';
import { SchoolTwinPanel } from '../components/SchoolTwinPanel';
import { ScienceSection } from '../components/ScienceSection';

function SubPageShell({ routePath, children }) {
  const { lang } = useRouter();
  const t = getCopy(lang);
  const meta =
    (ROUTES_META_BY_LANG[lang] || ROUTES_META_BY_LANG.en)[routePath] || ROUTES_META_BY_LANG.en['/'];
  const related = (SUBPAGE_CARDS_BY_LANG[lang] || SUBPAGE_CARDS_BY_LANG.en).filter(
    (card) => card.to !== routePath
  );

  return (
    <>
      <header className="site-shell pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-20">
        <RouteLink to="/" className="text-sm font-medium text-ink-2 no-underline hover:text-ink">
          {t.subpages.backHome}
        </RouteLink>
        <h1 id="main-heading" className="type-display m-0 mt-8 max-w-[20ch] text-ink">
          {meta.heading}
        </h1>
        <p className="type-lead m-0 mt-6 max-w-[52ch]">{meta.description}</p>
      </header>

      {children}

      <nav aria-labelledby="related-heading" className="site-shell">
        <div className="section section-rule grid gap-8 lg:grid-cols-12">
          <h2 id="related-heading" className="m-0 text-base font-semibold text-ink lg:col-span-4">
            {t.subpages.related}
          </h2>
          <ul className="m-0 list-none divide-y divide-hairline border-y border-hairline p-0 lg:col-span-8">
            {related.map((card) => (
              <li key={card.to}>
                <RouteLink
                  to={card.to}
                  className="group grid gap-1 py-5 no-underline sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6"
                >
                  <span className="text-[15px] font-semibold text-ink group-hover:underline group-hover:underline-offset-4">
                    {card.title}
                  </span>
                  <span className="text-[15px] text-ink-2">{card.summary}</span>
                </RouteLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <DemoSection />
    </>
  );
}

export function PlatformPage() {
  return (
    <SubPageShell routePath="/platform">
      <div className="site-shell pb-20">
        <SchoolTwinPanel idPrefix="platform-twin" />
      </div>
      <PlatformSection />
    </SubPageShell>
  );
}

export function HardwarePage() {
  return (
    <SubPageShell routePath="/hardware">
      <HardwareSection />
      <PricingSection />
    </SubPageShell>
  );
}

export function InstallationPage() {
  return (
    <SubPageShell routePath="/installation">
      <InstallationSection />
      <PricingSection />
    </SubPageShell>
  );
}

export function SciencePage() {
  return (
    <SubPageShell routePath="/science">
      <ScienceSection />
    </SubPageShell>
  );
}

export function FaqPage() {
  return (
    <SubPageShell routePath="/faq">
      <FaqSection />
    </SubPageShell>
  );
}
