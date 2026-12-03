import React from 'react';
import { ArrowDownRight, ArrowUpRight } from '@phosphor-icons/react';
import {
  HERO_LED_STEPS,
  LED_COLORS,
  evaluateAirState,
  getCopy,
} from '../data/airContent';
import { useRouter } from '../router';
import { EditorialFade, EditorialLine } from './ui/EditorialReveal';
import { SensorConcept3D } from './ui/SensorConcept3D';
import { SlidingNumber } from './ui/SlidingNumber';

export function HeroSection({
  co2Ppm = 650,
  onSelectPpm,
  underglow = false,
  onToggleUnderglow,
}) {
  const { lang } = useRouter();
  const t = getCopy(lang).hero;
  const airState = evaluateAirState(co2Ppm, lang);
  const isCs = lang === 'cs';

  return (
    <section id="concept" className="site-shell vercel-rail section-space">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1
            id="main-heading"
            tabIndex={-1}
            className="text-[clamp(2.75rem,1.4rem+4.2vw,4.85rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ink-primary)] focus:outline-none"
          >
            <EditorialLine delay={0.02}>{t.line1}</EditorialLine>
            <EditorialLine delay={0.1}>{t.line2}</EditorialLine>
          </h1>
        </div>

        <EditorialFade
          inView={false}
          delay={0.18}
          y={12}
          className="flex flex-col justify-end lg:col-span-5"
        >
          <p className="max-w-[40ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {t.lead}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href="#air"
              className="primary-cta r-pill inline-flex min-h-11 items-center gap-2 whitespace-nowrap bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-ink)] no-underline transition-[background-color,transform] duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDownRight size={16} weight="bold" aria-hidden="true" />
            </a>

            <a
              href="#journey"
              className="group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap border-b border-[var(--border-strong)] pb-0.5 text-sm font-medium text-[var(--ink-primary)] no-underline transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>{t.ctaSecondary}</span>
              <ArrowUpRight
                size={15}
                weight="regular"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </EditorialFade>
      </div>

      {/* Studio 3D Concept Stage + Synchronized Top CO2 Slider */}
      <div className="mt-10 space-y-6">
        <SensorConcept3D
          co2Ppm={co2Ppm}
          underglow={underglow}
          onToggleUnderglow={onToggleUnderglow}
        />

        <div className="r-panel surface-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center gap-2" aria-hidden="true">
                {airState.leds.map((colorName, idx) => (
                  <span
                    key={idx}
                    className={`r-pill h-3 w-3 transition-colors duration-200 ${
                      airState.blinking ? 'led-blinking' : ''
                    }`}
                    style={{
                      backgroundColor: LED_COLORS[colorName].css,
                      boxShadow: `0 0 10px ${LED_COLORS[colorName].css}88`,
                    }}
                  />
                ))}
              </div>

              <div className="flex items-baseline gap-1.5">
                <SlidingNumber
                  value={airState.ppm}
                  grouping
                  className="text-xl font-medium text-[var(--ink-primary)]"
                />
                <span className="font-mono-num text-xs text-[var(--ink-muted)]">ppm</span>
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t.presetsAria}
            >
              {HERO_LED_STEPS.map((step) => {
                const active = co2Ppm === step.ppm;
                const label = isCs ? step.label : step.labelEn || step.label;
                return (
                  <button
                    key={step.ppm}
                    type="button"
                    onClick={() => onSelectPpm?.(step.ppm)}
                    aria-pressed={active}
                    className={`font-mono-num r-pill px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="hero-co2-slider" className="visually-hidden">
              {t.sliderLabel}
            </label>
            <input
              id="hero-co2-slider"
              type="range"
              min={400}
              max={2500}
              step={50}
              value={co2Ppm}
              onChange={(event) => onSelectPpm?.(Number(event.target.value))}
              style={{
                '--range-progress': `${airState.progress}%`,
                '--slider-led': airState.dominantHex,
              }}
              className="co2-fader"
            />
            <div
              className="font-mono-num mt-2 flex justify-between text-xs text-[var(--ink-muted)]"
              aria-hidden="true"
            >
              <span>400 ppm</span>
              <span>{isCs ? '1 000' : '1,000'}</span>
              <span>{isCs ? '1 500' : '1,500'}</span>
              <span>{isCs ? '2 000' : '2,000'}</span>
              <span>{isCs ? '2 500 ppm' : '2,500 ppm'}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
