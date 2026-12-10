import React from 'react';
import { getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { SchoolTwinPanel } from './SchoolTwinPanel';

function Rise({ delay = 0, children, className = '' }) {
  return (
    <div className={`rise ${className}`} style={{ '--rise-delay': `${delay}ms` }}>
      {children}
    </div>
  );
}

export function HeroSection() {
  const { lang } = useRouter();
  const t = getCopy(lang);

  return (
    <section className="pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      <div className="site-shell">
        {/* Linear / Mobbin / VibeKeyboard commanding editorial top row */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <Rise>
              <h1 id="main-heading" className="type-display m-0 text-ink">
                <span className="block">{t.hero.titleLine1}</span>{' '}
                <span className="block text-ink-2">{t.hero.titleLine2}</span>
              </h1>
            </Rise>
          </div>

          <div className="min-w-0 lg:col-span-5 lg:pb-1">
            <Rise delay={70}>
              <p className="type-lead m-0 max-w-[40ch]">{t.hero.lead}</p>
            </Rise>
            <Rise delay={140} className="mt-6 flex flex-wrap items-center gap-2.5">
              <RouteLink to="/#demo" className="btn btn-primary">
                {t.primaryCta}
              </RouteLink>
              <RouteLink to="/installation" className="btn btn-secondary">
                {t.hero.secondaryCta}
              </RouteLink>
            </Rise>
          </div>
        </div>

        {/* Full-width interactive Mobbin / Linear 3D School Workspace */}
        <Rise delay={210} className="mt-10 sm:mt-12">
          <SchoolTwinPanel idPrefix="hero-twin" />
        </Rise>
      </div>
    </section>
  );
}
