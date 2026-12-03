import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play } from '@phosphor-icons/react';
import {
  LED_COLORS,
  buildVentilationCurve,
  evaluateAirState,
  getCopy,
} from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { SlidingNumber } from './ui/SlidingNumber';
import { EditorialFade } from './ui/EditorialReveal';

function buildSmoothPath(coords) {
  if (coords.length < 2) return '';
  let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i += 1) {
    const p0 = coords[Math.max(0, i - 1)];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[Math.min(coords.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function FrontLedBarPreview({ state, underglow }) {
  return (
    <div className="r-panel relative flex flex-col items-center justify-center overflow-hidden border border-[var(--studio-border)] bg-[#08080A] px-6 py-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 18%, rgba(255,255,255,0.07) 0%, transparent 72%)',
        }}
      />

      <div className="relative flex w-full max-w-[340px] flex-col items-center">
        <div className="r-pill relative z-10 flex h-20 w-full items-center justify-center border border-white/40 bg-gradient-to-b from-[#FFFFFF] via-[#F2F3F5] to-[#D6D8DE] px-10 shadow-[0_28px_54px_rgba(0,0,0,0.8),inset_0_1.5px_1px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(0,0,0,0.12)]">
          <div className="flex w-full items-center justify-between px-2">
            {state.leds.map((colorName, idx) => {
              const color = LED_COLORS[colorName].css;
              return (
                <span
                  key={idx}
                  className={`r-pill h-3 w-3 ring-[2.5px] ring-[#CFD1D8] transition-colors duration-200 ${
                    state.blinking ? 'led-blinking' : ''
                  }`}
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 12px ${color}, 0 0 24px ${color}99`,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-3 flex w-full items-center justify-between px-10"
        >
          {state.leds.map((colorName, idx) => {
            const color = LED_COLORS[colorName].css;
            return (
              <span
                key={idx}
                className={`r-pill h-3 w-4 blur-[6px] transition-colors duration-200 ${
                  state.blinking ? 'led-blinking' : ''
                }`}
                style={{ backgroundColor: color, opacity: 0.55 }}
              />
            );
          })}
        </div>

        {underglow && (
          <div
            aria-hidden="true"
            className={`r-pill -mt-2 h-2.5 w-4/5 blur-md transition-colors duration-200 ${
              state.blinking ? 'led-blinking' : ''
            }`}
            style={{ backgroundColor: state.dominantHex, opacity: 0.75 }}
          />
        )}
      </div>
    </div>
  );
}

function ArchitecturalTrajectoryPlot({ ppm, ledHex, reduceMotion, lang, t }) {
  const [showTable, setShowTable] = useState(false);
  const [activeIndex, setActiveIndex] = useState(5);
  const points = useMemo(() => buildVentilationCurve(ppm), [ppm]);
  const isCs = lang === 'cs';

  const width = 460;
  const height = 160;
  const padX = 24;
  const padTop = 20;
  const padBottom = 26;
  const minVal = 380;
  const maxVal = 2600;

  const toX = (idx) =>
    padX + (idx / (points.length - 1)) * (width - padX * 2);
  const toY = (val) =>
    height -
    padBottom -
    ((val - minVal) / (maxVal - minVal)) * (height - padTop - padBottom);

  const sealedPath = buildSmoothPath(
    points.map((pt, idx) => ({ x: toX(idx), y: toY(pt.sealed) }))
  );
  const airedPath = buildSmoothPath(
    points.map((pt, idx) => ({ x: toX(idx), y: toY(pt.aired) }))
  );

  const thresholdY = toY(1000);
  const startPoint = points[0];
  const focusedPoint = points[activeIndex] ?? points[points.length - 1];
  const curveTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  const svgAria = isCs
    ? `Projekce CO2 na 60 minut od ${startPoint.aired} ppm: otevřené okno klesá k ${focusedPoint.aired} ppm, zavřená místnost stoupá k ${focusedPoint.sealed} ppm.`
    : `Projected 60-minute CO2 trajectory starting at ${startPoint.aired} ppm: opening a window reaches ${focusedPoint.aired} ppm while keeping the room closed climbs toward ${focusedPoint.sealed} ppm.`;

  return (
    <div className="r-panel border border-[var(--studio-border)] bg-[var(--studio-surface)]/55 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--studio-ink-secondary)]">
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-[2px] w-3.5"
              style={{ backgroundColor: ledHex }}
              aria-hidden="true"
            />
            <span>
              {t.windowOpen}:{' '}
              <strong className="font-mono-num font-medium text-[var(--studio-ink)]">
                {focusedPoint.aired} ppm
              </strong>
            </span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="inline-block h-[1px] w-3.5 border-t border-dashed border-[#71717A]"
              aria-hidden="true"
            />
            <span>
              {t.closed} ({focusedPoint.time}):{' '}
              <strong className="font-mono-num font-medium text-[var(--studio-ink)]">
                {focusedPoint.sealed} ppm
              </strong>
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          aria-expanded={showTable}
          className="r-pill border border-[var(--studio-border-strong)] px-3 py-1 text-xs font-medium text-[var(--studio-ink)] transition-colors hover:bg-white/5"
        >
          {showTable ? t.showChart : t.showValues}
        </button>
      </div>

      {!showTable ? (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={svgAria}
          className="mt-4 block h-auto w-full select-none overflow-visible"
        >
          <line
            x1={padX}
            y1={thresholdY}
            x2={width - padX}
            y2={thresholdY}
            stroke="#F5F5F7"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          <text
            x={width - padX}
            y={thresholdY - 6}
            textAnchor="end"
            fill="#71717A"
            fontSize="9.5"
            fontFamily="var(--font-mono)"
          >
            {isCs ? '1 000 ppm' : '1,000 ppm'}
          </text>

          <motion.line
            animate={{ x1: toX(activeIndex), x2: toX(activeIndex) }}
            transition={curveTransition}
            y1={padTop}
            y2={height - padBottom}
            stroke="#F5F5F7"
            strokeOpacity="0.14"
            strokeWidth="1"
          />

          <motion.path
            animate={{ d: sealedPath }}
            transition={curveTransition}
            fill="none"
            stroke="#71717A"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          <motion.path
            animate={{ d: airedPath }}
            transition={curveTransition}
            fill="none"
            stroke={ledHex}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {points.map((pt, idx) => {
            const isSelected = idx === activeIndex;
            const cx = toX(idx);
            return (
              <g
                key={pt.time}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className="cursor-pointer"
              >
                <rect
                  x={cx - 26}
                  y={padTop - 8}
                  width="52"
                  height={height - padTop}
                  fill="transparent"
                />
                <motion.circle
                  cx={cx}
                  animate={{ cy: toY(pt.aired) }}
                  transition={curveTransition}
                  r={isSelected ? 4 : 2.5}
                  fill={ledHex}
                  stroke="#0C0C0E"
                  strokeWidth="1.5"
                />
                <text
                  x={cx}
                  y={height - 4}
                  textAnchor="middle"
                  fill={isSelected ? '#F5F5F7' : '#71717A'}
                  fontWeight={isSelected ? '600' : '400'}
                  fontSize="10"
                  fontFamily="var(--font-mono)"
                >
                  {pt.time}
                </text>
              </g>
            );
          })}
        </svg>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="font-mono-num w-full border-collapse text-left text-xs">
            <caption className="visually-hidden">{t.tableCaption}</caption>
            <thead>
              <tr className="border-b border-[var(--studio-border)] text-[var(--studio-ink-muted)]">
                <th scope="col" className="py-2 pr-4 font-medium">{t.tableTime}</th>
                <th scope="col" className="py-2 pr-4 font-medium">{t.tableOpen}</th>
                <th scope="col" className="py-2 font-medium">{t.tableClosed}</th>
              </tr>
            </thead>
            <tbody>
              {points.map((pt) => (
                <tr
                  key={pt.time}
                  className="border-b border-[var(--studio-border)] last:border-b-0"
                >
                  <td className="py-2 pr-4 text-[var(--studio-ink)]">{pt.time}</td>
                  <td className="py-2 pr-4" style={{ color: ledHex }}>{pt.aired} ppm</td>
                  <td className="py-2 text-[var(--studio-ink-secondary)]">{pt.sealed} ppm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function AirExplorerSection({ co2Ppm, onChangePpm, underglow = false }) {
  const [simMode, setSimMode] = useState(null);
  const reduceMotion = useReducedMotion();
  const { lang } = useRouter();
  const t = getCopy(lang).explorer;
  const isCs = lang === 'cs';
  const state = useMemo(() => evaluateAirState(co2Ppm, lang), [co2Ppm, lang]);

  useEffect(() => {
    if (!simMode) return undefined;

    const timer = window.setInterval(() => {
      onChangePpm((prev) => {
        if (simMode === 'airing') {
          if (prev <= 450) {
            setSimMode(null);
            return 450;
          }
          const step = Math.max(50, Math.round(((prev - 450) * 0.16) / 50) * 50);
          return Math.max(450, prev - step);
        }
        if (simMode === 'buildup') {
          if (prev >= 2200) {
            setSimMode(null);
            return 2200;
          }
          return Math.min(2200, prev + 50);
        }
        return prev;
      });
    }, 140);

    return () => window.clearInterval(timer);
  }, [simMode, onChangePpm]);

  function handlePresetSelect(ppm) {
    setSimMode(null);
    onChangePpm(ppm);
  }

  function handleSliderChange(nextVal) {
    setSimMode(null);
    onChangePpm(nextVal);
  }

  function handleToggleSim() {
    if (simMode) {
      setSimMode(null);
      return;
    }
    setSimMode(co2Ppm > 550 ? 'airing' : 'buildup');
  }

  return (
    <section
      id="air"
      className="vercel-divider bg-[var(--studio-bg)] text-[var(--studio-ink)]"
    >
      <div className="site-shell vercel-rail vercel-cross section-space">
        {/* Clean, spacious header */}
        <EditorialFade className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--studio-ink)] sm:text-4xl">
              {t.heading}
            </h2>
            <p className="mt-2 max-w-[48ch] text-base text-[var(--studio-ink-secondary)]">
              {t.lead}
            </p>
          </div>

          <RouteLink
            to="/how-it-works"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--studio-ink)] no-underline opacity-85 transition-opacity hover:opacity-100"
          >
            <span>{t.stepsLink.trim()}</span>
            <ArrowUpRight
              size={15}
              weight="regular"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </RouteLink>
        </EditorialFade>

        {/* Balanced, decluttered two-column stage */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: 5-LED Bar + Slider + Lightweight Pill Presets */}
          <div className="space-y-7 lg:col-span-6">
            <FrontLedBarPreview state={state} underglow={underglow} />

            <div>
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="co2-range"
                  className="text-sm font-medium text-[var(--studio-ink)]"
                >
                  {t.sliderLabel}
                </label>

                <button
                  type="button"
                  onClick={handleToggleSim}
                  className="r-pill inline-flex items-center gap-1.5 border border-[var(--studio-border-strong)] px-3 py-1 text-xs font-medium text-[var(--studio-ink)] transition-colors hover:bg-white/6"
                >
                  {simMode ? (
                    <Pause size={12} weight="fill" aria-hidden="true" />
                  ) : (
                    <Play size={12} weight="fill" aria-hidden="true" />
                  )}
                  <span>
                    {simMode === 'airing'
                      ? t.simPauseAiring
                      : simMode === 'buildup'
                        ? t.simPauseBuildup
                        : co2Ppm > 550
                          ? t.simStartAiring
                          : t.simStartBuildup}
                  </span>
                </button>
              </div>

              <input
                id="co2-range"
                type="range"
                min={400}
                max={2500}
                step={50}
                value={co2Ppm}
                onChange={(event) => handleSliderChange(Number(event.target.value))}
                style={{
                  '--range-progress': `${state.progress}%`,
                  '--slider-led': state.dominantHex,
                  '--slider-track-bg': 'rgb(255 255 255 / 0.14)',
                }}
                className="co2-fader mt-4"
              />

              <div
                className="font-mono-num mt-2 flex justify-between text-xs text-[var(--studio-ink-muted)]"
                aria-hidden="true"
              >
                <span>400</span>
                <span>{isCs ? '1 000' : '1,000'}</span>
                <span>{isCs ? '1 500' : '1,500'}</span>
                <span>{isCs ? '2 000' : '2,000'}</span>
                <span>{isCs ? '2 500' : '2,500'}</span>
              </div>
            </div>

            {/* Clean inline pill presets */}
            <div className="flex flex-wrap gap-2">
              {t.presets.map((preset) => {
                const selected = co2Ppm === preset.ppm;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetSelect(preset.ppm)}
                    aria-pressed={selected}
                    className={`r-pill inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
                      selected
                        ? 'border-[#F5F5F7] bg-[#F5F5F7] text-[#09090B]'
                        : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-ink-secondary)] hover:border-[var(--studio-border-strong)] hover:text-[var(--studio-ink)]'
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span
                      className={`font-mono-num ${
                        selected ? 'text-[#09090B]/65' : 'text-[var(--studio-ink-muted)]'
                      }`}
                    >
                      {preset.ppm}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Spacious Readout + Inline Climate Context + Clean 60-Min Chart */}
          <div className="space-y-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-2.5">
                  <output
                    htmlFor="co2-range"
                    aria-live="off"
                    className="text-5xl font-semibold leading-none tracking-[-0.035em] text-[var(--studio-ink)] sm:text-6xl"
                  >
                    <SlidingNumber value={state.ppm} grouping />
                  </output>
                  <span className="font-mono-num text-sm text-[var(--studio-ink-muted)]">
                    ppm
                  </span>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  aria-label={t.statusAria(state.label)}
                  className="inline-flex items-center gap-2 text-sm font-medium"
                  style={{ color: state.dominantHex }}
                >
                  <span
                    className={`r-pill h-2 w-2 ${state.blinking ? 'led-blinking' : ''}`}
                    style={{ backgroundColor: state.dominantHex }}
                    aria-hidden="true"
                  />
                  <span>{state.label}</span>
                </p>
              </div>

              <p className="mt-3 text-base text-[var(--studio-ink-secondary)]">
                {state.sensation}
              </p>

              {/* Subtle single-line climate context */}
              <div className="font-mono-num mt-4 flex flex-wrap items-center gap-5 text-xs text-[var(--studio-ink-muted)]">
                <span>
                  {t.temp}{' '}
                  <strong className="font-medium text-[var(--studio-ink)]">
                    <SlidingNumber value={state.temperature} /> °C
                  </strong>
                </span>
                <span>·</span>
                <span>
                  {t.humidity}{' '}
                  <strong className="font-medium text-[var(--studio-ink)]">
                    <SlidingNumber value={state.humidity} />%
                  </strong>
                </span>
                <span>·</span>
                <span>
                  {t.flush}{' '}
                  <strong className="font-medium text-[var(--studio-ink)]">
                    {state.flushMinutes === 0 ? t.flushBalanced : t.flushMin(state.flushMinutes)}
                  </strong>
                </span>
              </div>
            </div>

            <ArchitecturalTrajectoryPlot
              ppm={co2Ppm}
              ledHex={state.dominantHex}
              reduceMotion={reduceMotion}
              lang={lang}
              t={t}
            />
          </div>
        </div>

        {/* Calm, spacious 4-column LED key across the bottom */}
        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-[var(--studio-border)] pt-8 lg:grid-cols-4">
          {t.ledRules.map((rule) => (
            <div key={rule.range}>
              <dt className="font-mono-num text-sm font-medium text-[var(--studio-ink)]">
                {rule.range}
              </dt>
              <dd className="mt-1 text-xs leading-relaxed text-[var(--studio-ink-secondary)]">
                {rule.behavior}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
