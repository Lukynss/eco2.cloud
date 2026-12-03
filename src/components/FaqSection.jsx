import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Plus } from '@phosphor-icons/react';
import { getCopy } from '../data/airContent';
import { useRouter } from '../router';
import { EditorialFade } from './ui/EditorialReveal';

export function FaqSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).faq;
  const [openId, setOpenId] = useState(t.items[0].id);
  const reduceMotion = useReducedMotion();

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="vercel-divider">
      <div className="site-shell vercel-rail vercel-cross section-space">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <EditorialFade className="lg:col-span-4">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl">
              {t.heading}
            </h2>
          </EditorialFade>

          <div className="lg:col-span-8">
            <div className="border-t border-[var(--border-subtle)]">
              {t.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="border-b border-[var(--border-subtle)]"
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[var(--ink-primary)] transition-colors hover:text-[var(--signal)] sm:text-lg"
                      >
                        <span>{item.question}</span>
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
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-8 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            <p className="max-w-[58ch]">{item.answer}</p>
                            {item.linkHref && (
                              <p className="mt-3">
                                <a
                                  href={item.linkHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 border-b border-[var(--border-strong)] pb-0.5 text-xs font-medium text-[var(--ink-primary)] no-underline hover:border-[var(--ink-primary)]"
                                >
                                  <span>{item.linkLabel}</span>
                                  <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                                </a>
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
