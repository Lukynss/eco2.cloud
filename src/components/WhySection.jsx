import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { evaluateAirState, getCopy } from '../data/airContent';
import { useRouter } from '../router';
import { EditorialFade } from './ui/EditorialReveal';

export function WhySection({ co2Ppm = 650 }) {
  const roadmapRef = useRef(null);
  const [tab, setTab] = useState('roadmap');
  const [activeStep, setActiveStep] = useState('electronics');
  const reduceMotion = useReducedMotion();
  const { lang } = useRouter();
  const t = getCopy(lang).journey;
  const state = evaluateAirState(co2Ppm, lang);

  const { scrollYProgress } = useScroll({
    target: roadmapRef,
    offset: ['start 80%', 'end 55%'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const jsonPayload = `{
  "node": "eco2-prototype.local",
  "co2_ppm": ${state.ppm},
  "temp_c": ${state.temperature},
  "humidity_pct": ${state.humidity},
  "leds": ${JSON.stringify(state.leds)},
  "blinking": ${state.blinking},
  "cloud_required": false
}`;

  return (
    <section id="journey" className="vercel-divider">
      <div className="site-shell vercel-rail vercel-cross section-space">
        <EditorialFade className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 lg:flex-row lg:items-end">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-4xl">
            {t.heading}
          </h2>

          <p className="max-w-[44ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t.lead}
          </p>
        </EditorialFade>

        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Studio Front-Facing 3D-Printed Prototype Photo */}
          <motion.figure
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="r-panel surface-frame overflow-hidden border border-[var(--border-subtle)] bg-[#0C0C0E] shadow-[0_20px_50px_-16px_rgba(0,0,0,0.28)]">
              <img
                src="/images/prototype-workbench.jpg"
                alt={t.imgAlt}
                width={1376}
                height={768}
                loading="lazy"
                className="block aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[var(--ink-muted)]">
              {t.caption}
            </figcaption>
          </motion.figure>

          {/* Right: Scroll-Animated Build Roadmap & LAN JSON Tab */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <div className="inline-flex gap-6" role="tablist" aria-label={t.tabAria}>
                {[
                  { id: 'roadmap', label: t.tabRoadmap },
                  { id: 'json', label: t.tabJson },
                ].map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(item.id)}
                      className={`relative pb-2 text-sm font-medium transition-colors ${
                        active
                          ? 'text-[var(--ink-primary)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="eco2-journey-tab"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-x-0 -bottom-[13px] h-[1.5px] bg-[var(--ink-primary)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {tab === 'roadmap' ? (
              <div ref={roadmapRef} className="relative mt-6 pl-8">
                <div
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[11px] w-[1.5px] bg-[var(--border-subtle)]"
                />
                <motion.div
                  aria-hidden="true"
                  className="absolute top-3 bottom-3 left-[11px] w-[1.5px] origin-top bg-[var(--signal)]"
                  style={{ scaleY: reduceMotion ? 1 : lineScale }}
                />

                <ol className="m-0 list-none space-y-4 p-0">
                  {t.roadmap.map((stage, idx) => {
                    const isCurrent = stage.isCurrent;
                    const isDone = stage.isDone;
                    const isSelected = activeStep === stage.id;

                    return (
                      <motion.li
                        key={stage.id}
                        initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.35 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative"
                      >
                        <span
                          aria-hidden="true"
                          className={`r-pill absolute top-5 -left-[26px] flex h-3 w-3 items-center justify-center border-2 transition-colors ${
                            isCurrent
                              ? 'roadmap-pulse border-[var(--signal)] bg-[var(--signal)] text-[var(--signal)]'
                              : isDone
                                ? 'border-[var(--signal)] bg-[var(--signal)]'
                                : 'border-[var(--border-strong)] bg-[var(--surface-canvas)]'
                          }`}
                        />

                        <button
                          type="button"
                          onClick={() => setActiveStep(stage.id)}
                          aria-pressed={isSelected}
                          className={`r-item block w-full border px-5 py-4 text-left transition-[background-color,border-color,box-shadow] duration-200 ${
                            isSelected
                              ? 'surface-card border-[var(--border-strong)]'
                              : 'border-[var(--border-subtle)] bg-transparent hover:border-[var(--border-strong)] hover:bg-[var(--surface-elevated)]/60'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                              {stage.title}
                            </h3>
                            <span
                              className={`shrink-0 text-xs font-medium ${
                                isCurrent || isDone
                                  ? 'text-[var(--signal)]'
                                  : 'text-[var(--ink-muted)]'
                              }`}
                            >
                              {stage.status}
                            </span>
                          </div>

                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {stage.note}
                          </p>
                        </button>
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            ) : (
              <motion.div
                key="json-panel"
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="r-panel surface-card mt-6 p-6"
              >
                <div className="font-mono-num flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 text-xs text-[var(--ink-muted)]">
                  <span>GET http://eco2-prototype.local/api</span>
                  <span>{t.localWifi}</span>
                </div>
                <pre className="font-mono-num mt-4 overflow-x-auto text-xs leading-relaxed text-[var(--ink-primary)]">
                  <code>{jsonPayload}</code>
                </pre>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
