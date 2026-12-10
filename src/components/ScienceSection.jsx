import React, { useRef, useState } from 'react';
import { COGNITIVE_STUDY, formatNumber, getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { SlidingNumber } from './ui/SlidingNumber';

function CognitiveCurve({ activeId, lang }) {
  const W = 440;
  const H = 170;
  const padL = 22;
  const padR = 26;
  const padT = 18;
  const padB = 30;

  const minPpm = 450;
  const maxPpm = 1650;
  const toX = (ppm) => padL + ((ppm - minPpm) / (maxPpm - minPpm)) * (W - padL - padR);
  const toY = (score) => padT + ((105 - score) / 70) * (H - padT - padB);

  const pts = COGNITIVE_STUDY.map((d) => ({ ...d, x: toX(d.ppm), y: toY(d.score) }));
  const lineD = `M ${pts[0].x} ${pts[0].y} C ${(pts[0].x + pts[1].x) / 2} ${pts[0].y}, ${(pts[0].x + pts[1].x) / 2} ${pts[1].y}, ${pts[1].x} ${pts[1].y} C ${(pts[1].x + pts[2].x) / 2} ${pts[1].y}, ${(pts[1].x + pts[2].x) / 2} ${pts[2].y}, ${pts[2].x} ${pts[2].y}`;
  const limitX = toX(1500);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-[175px] w-full overflow-visible" aria-hidden="true">
      {/* Legal Czech school limit 1,500 ppm vertical marker */}
      <line
        x1={limitX}
        y1={padT - 4}
        x2={limitX}
        y2={H - padB + 4}
        stroke="var(--status-crit)"
        strokeDasharray="4 4"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <text
        x={limitX - 6}
        y={padT + 8}
        textAnchor="end"
        fontSize="10"
        fontFamily="var(--font-mono-stack)"
        fill="var(--status-crit)"
      >
        {lang === 'cs' ? '1 500 ppm limit' : '1,500 ppm limit'}
      </text>

      {/* Baseline gridline */}
      <line
        x1={padL}
        y1={H - padB}
        x2={W - padR}
        y2={H - padB}
        stroke="var(--hairline-strong)"
        strokeWidth="1"
      />

      <path
        d={lineD}
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {pts.map((p) => {
        const isActive = p.id === activeId;
        const tone = p.score === 100 ? 'var(--status-good)' : p.score === 85 ? 'var(--status-warn)' : 'var(--status-crit)';
        return (
          <g key={p.id}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isActive ? 7 : 4.5}
              fill={isActive ? tone : 'var(--surface)'}
              stroke={tone}
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={H - 10}
              textAnchor="middle"
              fontSize="10.5"
              fontFamily="var(--font-mono-stack)"
              fill={isActive ? 'var(--ink)' : 'var(--ink-muted)'}
              fontWeight={isActive ? '600' : '400'}
            >
              {formatNumber(p.ppm, lang)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ScienceSection({ showReadMore = true }) {
  const { lang, path } = useRouter();
  const t = getCopy(lang).science;
  const [selectedId, setSelectedId] = useState('elevated');
  const tabRefs = useRef([]);
  const active = COGNITIVE_STUDY.find((item) => item.id === selectedId) || COGNITIVE_STUDY[2];

  function onKeyDown(event, index) {
    const last = COGNITIVE_STUDY.length - 1;
    let next = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setSelectedId(COGNITIVE_STUDY[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="science" aria-labelledby="science-heading" className="site-shell">
      <div className="section section-rule">
        <div className="max-w-[44rem]">
          <h2 id="science-heading" className="type-h2 m-0 text-ink">
            {t.heading}
          </h2>
          <p className="type-lead m-0 mt-4">{t.lead}</p>
        </div>

        <div className="bento-tile mt-10 grid gap-5 p-5 sm:p-7 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label={t.tabsAria}
            aria-orientation="vertical"
            className="flex min-w-0 flex-col gap-2 lg:col-span-4"
          >
            {COGNITIVE_STUDY.map((item, index) => {
              const selected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`study-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="study-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedId(item.id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`flex flex-col items-start gap-0.5 rounded-[12px] border px-4 py-3.5 text-left transition-colors ${
                    selected
                      ? 'border-hairline-strong bg-surface shadow-xs'
                      : 'border-transparent hover:bg-surface/60'
                  }`}
                >
                  <span
                    className={`tabular text-base font-semibold tracking-[-0.02em] ${
                      selected ? 'text-ink' : 'text-ink-2'
                    }`}
                  >
                    {formatNumber(item.ppm, lang)} ppm
                  </span>
                  <span className="text-xs text-ink-3">{item.context[lang]}</span>
                </button>
              );
            })}
          </div>

          <div
            id="study-panel"
            role="tabpanel"
            aria-labelledby={`study-tab-${active.id}`}
            className="inner-panel grid min-w-0 items-center gap-6 p-6 sm:grid-cols-12 lg:col-span-8"
          >
            <div className="sm:col-span-5">
              <p className="m-0 flex items-start gap-1 text-ink">
                <SlidingNumber
                  tabular={false}
                  value={active.score}
                  className="text-[clamp(4.2rem,3.5rem+3.5vw,6.2rem)] leading-[0.9] font-semibold tracking-[-0.055em]"
                />
                <span className="mt-[0.22em] text-3xl leading-none font-semibold tracking-[-0.04em]">
                  %
                </span>
              </p>
              <p className="m-0 mt-3 text-sm leading-snug text-ink-2">{t.scoreCaption}</p>
            </div>

            <div className="sm:col-span-7">
              <CognitiveCurve activeId={active.id} lang={lang} />
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-hairline pt-4 sm:col-span-12">
              <p className="tabular m-0 text-sm font-semibold text-ink">{t.limitValue}</p>
              <p className="m-0 text-xs text-ink-2">{t.limitCaption}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
          <p className="m-0 max-w-[60ch] text-xs text-ink-3">{t.source}</p>
          {showReadMore && path !== '/science' && (
            <RouteLink to="/science" className="text-link text-xs">
              {t.readMore}
            </RouteLink>
          )}
        </div>
      </div>
    </section>
  );
}
