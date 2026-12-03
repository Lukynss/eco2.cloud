import React from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { getCopy } from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { EditorialFade } from './ui/EditorialReveal';

export function ClosingCtaSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).closing;

  return (
    <section className="vercel-divider bg-[var(--studio-bg)] text-[var(--studio-ink)]">
      <div className="site-shell vercel-rail vercel-cross section-space">
        <EditorialFade className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--studio-ink)] sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--studio-ink-secondary)]">
              {t.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <RouteLink
              to="/#concept"
              className="primary-cta r-pill inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-[#F5F5F7] px-6 py-2.5 text-sm font-semibold text-[#09090B] no-underline transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.98]"
            >
              <span>{t.cta}</span>
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            </RouteLink>

            <a
              href="https://github.com/LomkaKa1ff/eco2.cloud"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 border-b border-[var(--studio-border-strong)] pb-0.5 text-sm font-medium text-[var(--studio-ink)] no-underline transition-colors hover:border-[#F5F5F7]"
            >
              <span>GitHub</span>
              <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
            </a>

            <a
              href="https://www.instagram.com/eco2.sensors/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 border-b border-[var(--studio-border-strong)] pb-0.5 text-sm font-medium text-[var(--studio-ink)] no-underline transition-colors hover:border-[#F5F5F7]"
            >
              <span>Instagram</span>
              <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </EditorialFade>
      </div>
    </section>
  );
}
