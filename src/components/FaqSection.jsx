import React, { useState } from 'react';
import { Plus } from '@phosphor-icons/react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

// Layout family: single reading column with a hairline accordion.
export function FaqSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).faq;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="site-shell">
      <div className="section section-rule">
        <div className="max-w-[52rem]">
          <h2 id="faq-heading" className="type-h2 m-0 text-ink">
            {t.heading}
          </h2>

          <div className="mt-12 border-b border-hairline">
            {t.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const buttonId = `faq-q-${idx}`;
              const panelId = `faq-a-${idx}`;
              return (
                <div key={item.q} className="border-t border-hairline">
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold tracking-[-0.01em] text-ink"
                    >
                      <span>{item.q}</span>
                      <Plus size={18} weight="regular" aria-hidden="true" className="disclosure-icon shrink-0 text-ink-2" />
                    </button>
                  </h3>
                  <div className="disclosure" data-open={isOpen}>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      inert={!isOpen}
                    >
                      <p className="m-0 max-w-[62ch] pb-6 text-[15px] leading-relaxed text-ink-2">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
