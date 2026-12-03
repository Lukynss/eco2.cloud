import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, FilePdf } from '@phosphor-icons/react';
import { getCopy } from '../data/airContent';
import { useRouter } from '../router';
import { EditorialFade } from './ui/EditorialReveal';
import { SlidingNumber } from './ui/SlidingNumber';

export function ScienceSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).science;
  const [selectedId, setSelectedId] = useState(t.profiles[0].id);
  const reduceMotion = useReducedMotion();

  const activeProfile =
    t.profiles.find((p) => p.id === selectedId) ?? t.profiles[0];

  return (
    <section
      id="science"
      className="vercel-divider bg-[var(--surface-elevated)]"
    >
      <div className="site-shell vercel-rail vercel-cross section-space">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
          <figure className="md:col-span-4">
            <a
              href="https://news.harvard.edu/gazette/wp-content/uploads/2015/10/ehp.1510037.acco.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.pdfAria}
              className="r-panel surface-card block overflow-hidden p-3 transition-transform duration-300 ease-out hover:-translate-y-1"
            >
              <img
                src="/images/study-preview.png"
                alt={t.imgAlt}
                width={918}
                height={1188}
                loading="lazy"
                className="r-item block aspect-[918/1188] w-full object-cover"
              />
            </a>
            <figcaption className="mt-3 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
              <span>Allen et al. (2015)</span>
              <a
                href="https://news.harvard.edu/gazette/wp-content/uploads/2015/10/ehp.1510037.acco.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)] no-underline hover:underline"
              >
                <FilePdf size={14} weight="regular" aria-hidden="true" />
                <span>PDF</span>
              </a>
            </figcaption>
          </figure>

          <div className="md:col-span-8">
            <EditorialFade>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl">
                {t.heading}
              </h2>

              <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                {t.leadBefore}
                <cite className="font-medium not-italic text-[var(--ink-primary)]">
                  {t.leadJournal}
                </cite>
                {t.leadAfter}
              </p>
            </EditorialFade>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-medium text-[var(--ink-primary)]">
                  {t.compareLabel}
                </span>

                <div
                  className="inline-flex border-b border-[var(--border-subtle)]"
                  role="tablist"
                  aria-label={t.tabAria}
                >
                  {t.profiles.map((profile) => {
                    const active = profile.id === activeProfile.id;
                    return (
                      <button
                        key={profile.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(profile.id)}
                        className={`font-mono-num relative px-3.5 py-2 text-xs font-medium transition-colors ${
                          active
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {profile.ppmLabel}
                        {active && (
                          <motion.span
                            layoutId="eco2-study-underline"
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
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 170, damping: 26 }
                        }
                        className="r-pill h-full bg-[var(--signal)]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm text-[var(--ink-secondary)]">
                <strong className="font-medium text-[var(--ink-primary)]">
                  {activeProfile.label}:
                </strong>{' '}
                {activeProfile.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--border-subtle)] pt-6">
              <dl className="flex flex-wrap gap-8">
                {t.benchmarks.map((item) => (
                  <div key={item.range}>
                    <dt className="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">
                      {item.range}
                    </dt>
                    <dd className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {item.meaning}
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href="https://pubmed.ncbi.nlm.nih.gov/26502459/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-[var(--border-strong)] pb-0.5 text-sm font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--ink-primary)]"
              >
                <span>PubMed (2016)</span>
                <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
