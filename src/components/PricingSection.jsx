import React, { useState } from 'react';
import { Check } from '@phosphor-icons/react';
import { formatNumber, getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { SlidingNumber } from './ui/SlidingNumber';

const IKEA_UNIT_CZK = 850;

export function PricingSection() {
  const { lang } = useRouter();
  const copy = getCopy(lang);
  const t = copy.pricing;
  const [rooms, setRooms] = useState(20);

  const isPilot = rooms <= 8;
  const setupCost = isPilot ? 14900 : 34900;
  const hwCost = rooms * IKEA_UNIT_CZK;
  const totalEst = setupCost + hwCost;

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="site-shell">
      <div className="section section-rule">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="pricing-heading" className="type-h2 m-0 text-ink">
              {t.heading}
            </h2>
            <p className="type-lead m-0 mt-4">{t.lead}</p>
          </div>

          {/* Interactive transparent IKEA + setup school cost estimator */}
          <div className="bento-tile min-w-0 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="school-rooms-range" className="text-xs font-semibold text-ink">
                {lang === 'cs' ? 'Orientační kalkulace pro vaši školu' : 'Estimate for your school'}
              </label>
              <span className="tabular rounded-full border border-hairline bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink">
                {rooms} {lang === 'cs' ? 'místností' : 'rooms'}
              </span>
            </div>

            <input
              id="school-rooms-range"
              type="range"
              min="4"
              max="35"
              step="1"
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="room-slider mt-3.5"
            />

            <div className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
              <div className="inner-panel px-3 py-2">
                <p className="m-0 text-[10px] text-ink-3">
                  {lang === 'cs' ? 'IKEA senzory' : 'IKEA sensors'}
                </p>
                <p className="tabular m-0 mt-0.5 font-semibold text-ink">
                  ~{formatNumber(hwCost, lang)} Kč
                </p>
              </div>
              <div className="inner-panel px-3 py-2">
                <p className="m-0 text-[10px] text-ink-3">
                  {lang === 'cs' ? 'Instalace + 3D' : 'Setup + 3D'}
                </p>
                <p className="tabular m-0 mt-0.5 font-semibold text-ink">
                  {formatNumber(setupCost, lang)} Kč
                </p>
              </div>
              <div className="inner-panel px-3 py-2">
                <p className="m-0 text-[10px] text-ink-3">
                  {lang === 'cs' ? 'Celkem odhadem' : 'Est. total'}
                </p>
                <p className="m-0 mt-0.5 font-semibold text-ink">
                  <SlidingNumber value={totalEst} grouping /> Kč
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {t.plans.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`plan-${plan.id}`}
              className={`flex min-w-0 flex-col ${
                plan.featured
                  ? 'showcase-tray lg:col-span-7'
                  : 'bento-tile p-7 sm:p-9 lg:col-span-5'
              }`}
            >
              <div className={plan.featured ? 'showcase-frame flex h-full flex-col p-7 sm:p-9' : 'flex h-full flex-col'}>
                <div className="flex items-center justify-between gap-3">
                  <h3 id={`plan-${plan.id}`} className="m-0 text-base font-semibold text-ink">
                    {plan.name}
                  </h3>
                  {plan.featured && (
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-ink-2">
                      {lang === 'cs' ? 'Nejčastější volba' : 'Most common'}
                    </span>
                  )}
                </div>

                <p className="m-0 mt-5 text-[2.45rem] leading-none font-semibold tracking-[-0.04em] text-ink">
                  {plan.price}
                </p>
                <p className="m-0 mt-2 text-sm text-ink-3">{plan.unit}</p>
                <p className="m-0 mt-5 max-w-[42ch] text-[15px] leading-relaxed text-ink-2">
                  {plan.desc}
                </p>

                <ul className="m-0 mt-7 grid list-none gap-2.5 border-t border-hairline p-0 pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[14px] text-ink">
                      <Check size={15} weight="bold" aria-hidden="true" className="mt-[3px] shrink-0 text-good" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {plan.extra && <p className="m-0 mt-5 text-xs font-medium text-ink-3">{plan.extra}</p>}

                <div className="mt-auto pt-8">
                  <RouteLink
                    to="/#demo"
                    className={`btn w-full sm:w-auto ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {copy.primaryCta}
                  </RouteLink>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-hairline bg-tray px-6 py-5">
          <div>
            <h3 className="m-0 text-sm font-semibold text-ink">{t.founders.title}</h3>
            <p className="m-0 mt-1 text-sm text-ink-2">{t.founders.body}</p>
          </div>
          <p className="m-0 text-xs text-ink-3">{t.hardwareNote}</p>
        </div>
      </div>
    </section>
  );
}
