import React, { useState } from 'react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

export function InstallationSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).installation;
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="installation" aria-labelledby="installation-heading" className="site-shell">
      <div className="section section-rule">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <h2 id="installation-heading" className="type-h2 m-0 text-ink">
              {t.heading}
            </h2>
            <p className="type-lead m-0 mt-4 max-w-[44ch]">{t.lead}</p>

            <ol className="m-0 mt-8 grid list-none gap-2.5 p-0">
              {t.steps.map((step, index) => {
                const selected = activeStep === index;
                return (
                  <li key={step.title}>
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveStep(index)}
                      className={`w-full rounded-[14px] border p-5 text-left transition-colors ${
                        selected
                          ? 'border-hairline-strong bg-surface shadow-xs'
                          : 'border-transparent bg-tray/60 hover:bg-tray'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="m-0 text-base font-semibold tracking-[-0.015em] text-ink">
                          {step.title}
                        </h3>
                        <span className="shrink-0 text-xs font-medium text-ink-3">{step.when}</span>
                      </div>
                      <p className="m-0 mt-2 text-sm leading-relaxed text-ink-2">{step.body}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="bento-tile min-w-0 overflow-hidden p-2.5 lg:col-span-6">
            <img
              src="/images/school-architecture.jpg"
              alt={t.imageAlt}
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
              className="block aspect-[4/3] w-full rounded-[14px] object-cover object-[50%_50%] lg:aspect-[5/5]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
