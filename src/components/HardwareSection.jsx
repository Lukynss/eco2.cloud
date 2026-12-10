import React, { useState } from 'react';
import { CheckCircle, Cpu, ShieldCheck, Storefront } from '@phosphor-icons/react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

export function HardwareSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).hardware;
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = t.items[activeIndex] || t.items[0];
  const metricChips = selected.measures.split(',').map((s) => s.trim());

  return (
    <section id="hardware" aria-labelledby="hardware-heading" className="site-shell">
      <div className="section section-rule">
        <div className="max-w-[42rem]">
          <h2 id="hardware-heading" className="type-h2 m-0 text-ink">
            {t.heading}
          </h2>
          <p className="type-lead m-0 mt-4">{t.lead}</p>
        </div>

        {/* Mobbin 12-col asymmetric visual showcase: full-bleed photo + tactile hardware inspector */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="bento-tile min-w-0 overflow-hidden p-2.5 lg:col-span-7">
            <img
              src="/images/classroom-sensor.jpg"
              alt={t.imageAlt}
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
              className="block aspect-[16/10] h-full w-full rounded-[14px] object-cover object-[52%_50%]"
            />
          </div>

          <div className="bento-tile flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-2">
                  <Cpu size={14} aria-hidden="true" />
                  <span>{lang === 'cs' ? 'Sériový hardware' : 'Off-the-shelf hardware'}</span>
                </span>

                <div
                  role="tablist"
                  aria-label={lang === 'cs' ? 'Typ senzoru IKEA' : 'IKEA sensor model'}
                  className="seg"
                >
                  {t.items.map((item, idx) => (
                    <button
                      key={item.name}
                      type="button"
                      role="tab"
                      aria-selected={activeIndex === idx}
                      onClick={() => setActiveIndex(idx)}
                      className="seg-item text-[11px]"
                    >
                      {item.name.replace('IKEA ', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="inner-panel mt-5 p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="m-0 text-lg font-semibold tracking-[-0.02em] text-ink">
                    {selected.name}
                  </h3>
                  <span className="rounded-full border border-hairline bg-muted px-2.5 py-0.5 text-[11px] font-medium text-ink-2">
                    {selected.role}
                  </span>
                </div>

                <p className="m-0 mt-3 text-sm leading-relaxed text-ink-2">{selected.note}</p>

                <div className="mt-5 border-t border-hairline pt-4">
                  <p className="m-0 text-[11px] font-medium text-ink-3">{t.labels.measures}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {metricChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1 rounded-full border border-hairline bg-muted/70 px-2.5 py-1 text-xs font-medium text-ink"
                      >
                        <CheckCircle size={12} weight="fill" className="text-good" aria-hidden="true" />
                        <span>{chip}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <dl className="m-0 mt-4 flex items-center justify-between border-t border-hairline pt-3.5 text-xs">
                  <dt className="text-ink-3">{t.labels.protocol}</dt>
                  <dd className="m-0 font-mono font-medium text-ink">{selected.protocol}</dd>
                </dl>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="inner-panel flex items-center gap-2.5 px-3.5 py-3">
                <Storefront size={16} className="shrink-0 text-ink-2" aria-hidden="true" />
                <span className="text-xs font-medium text-ink">
                  {lang === 'cs' ? 'Skladem v IKEA' : 'In stock at IKEA'}
                </span>
              </div>
              <div className="inner-panel flex items-center gap-2.5 px-3.5 py-3">
                <ShieldCheck size={16} className="shrink-0 text-ink-2" aria-hidden="true" />
                <span className="text-xs font-medium text-ink">
                  {lang === 'cs' ? 'CE a 2 roky záruka' : 'CE & 2yr warranty'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
