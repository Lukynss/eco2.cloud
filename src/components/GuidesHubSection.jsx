import React from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { getCopy } from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { SUBPAGE_CARDS_BY_LANG } from '../seo/routesMeta';
import { EditorialFade } from './ui/EditorialReveal';

export function GuidesHubSection({ title }) {
  const { lang, path } = useRouter();
  const t = getCopy(lang).guidesHub;
  const list = SUBPAGE_CARDS_BY_LANG[lang] || SUBPAGE_CARDS_BY_LANG.en;
  const cards = list.filter((card) => card.to !== path);

  return (
    <section className="vercel-divider bg-[var(--surface-canvas)]">
      <div className="site-shell vercel-rail vercel-cross section-space">
        <EditorialFade className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 sm:flex-row sm:items-end">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl">
            {title || t.heading}
          </h2>
          {path !== '/' && (
            <RouteLink
              to="/"
              className="text-sm font-medium text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--ink-primary)]"
            >
              {t.backLink}
            </RouteLink>
          )}
        </EditorialFade>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <RouteLink
              key={card.to}
              to={card.to}
              className="r-panel surface-card group flex flex-col justify-between p-6 no-underline transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                    {card.title}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    weight="regular"
                    aria-hidden="true"
                    className="shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--ink-primary)]"
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {card.summary}
                </p>
              </div>
            </RouteLink>
          ))}
        </div>
      </div>
    </section>
  );
}
