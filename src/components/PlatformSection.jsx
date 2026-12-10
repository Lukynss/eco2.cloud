import React, { useState } from 'react';
import {
  BellRinging,
  CheckCircle,
  Code,
  DeviceMobile,
  EnvelopeSimple,
  FlowArrow,
  LockSimple,
  MicrosoftTeamsLogo,
} from '@phosphor-icons/react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

function automationYaml(lang, title) {
  const message =
    lang === 'cs'
      ? 'CO2 {{ trigger.to_state.state }} ppm, otevřete okna.'
      : 'CO2 {{ trigger.to_state.state }} ppm, open the windows.';
  return `- alias: Classroom CO2 above 1500 ppm
  triggers:
    - trigger: numeric_state
      entity_id:
        - sensor.school_it_lab_co2
        - sensor.school_2b_co2
      above: 1500
      for: "00:05:00"
  actions:
    - action: notify.principal_and_caretaker
      data:
        title: "${title}: {{ trigger.to_state.name }}"
        message: "${message}"
  mode: parallel`;
}

const WEEK_BARS = [
  { day: { cs: 'Po', en: 'Mon' }, pct: 94 },
  { day: { cs: 'Út', en: 'Tue' }, pct: 98 },
  { day: { cs: 'St', en: 'Wed' }, pct: 91 },
  { day: { cs: 'Čt', en: 'Thu' }, pct: 96 },
  { day: { cs: 'Pá', en: 'Fri' }, pct: 100 },
];

export function PlatformSection() {
  const { lang } = useRouter();
  const t = getCopy(lang).platform;
  const [channel, setChannel] = useState('teams');
  const [haMode, setHaMode] = useState('visual');

  const alertsByChannel = {
    teams: {
      icon: MicrosoftTeamsLogo,
      label: 'Teams',
      sender: lang === 'cs' ? 'ECO₂ Bot, Sborovna' : 'ECO₂ Bot, Staff channel',
      title: lang === 'cs' ? 'PC učebna nad 1 500 ppm' : 'Computer Lab above 1,500 ppm',
      body:
        lang === 'cs'
          ? 'Naměřeno 1 740 ppm po dobu 5 min. Doporučeno vyvětrat o přestávce.'
          : 'Measured 1,740 ppm for 5 min. Recommend airing during break.',
      time: '10:35',
    },
    email: {
      icon: EnvelopeSimple,
      label: 'E-mail',
      sender: 'homeassistant@skola.local',
      title: lang === 'cs' ? 'Denní přehled kvality vzduchu' : 'Daily air quality digest',
      body:
        lang === 'cs'
          ? '7 ze 9 místností v limitu celý den. 2 upozornění: PC učebna, 2.B.'
          : '7 of 9 rooms stayed under limit all day. 2 alerts: Computer Lab, 2.B.',
      time: '15:00',
    },
    mobile: {
      icon: DeviceMobile,
      label: lang === 'cs' ? 'Mobil' : 'Mobile',
      sender: 'Home Assistant',
      title: lang === 'cs' ? 'Vyvětrat: Učebna 2.B' : 'Ventilate: Classroom 2.B',
      body:
        lang === 'cs'
          ? '1 620 ppm CO₂, teplota 23,9 °C. Posláno třídnímu učiteli a školníkovi.'
          : '1,620 ppm CO₂, 23.9 °C. Sent to class teacher and caretaker.',
      time: '10:36',
    },
  };

  const activeAlert = alertsByChannel[channel];
  const AlertIcon = activeAlert.icon;

  return (
    <section id="platform" aria-labelledby="platform-heading" className="site-shell">
      <div className="section section-rule">
        <div className="max-w-[42rem]">
          <h2 id="platform-heading" className="type-h2 m-0 text-ink">
            {t.heading}
          </h2>
          <p className="type-lead m-0 mt-4">{t.lead}</p>
        </div>

        {/* Mobbin 2-row asymmetric interactive product Bento */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Tile 1: Interactive Principal Alert Feed */}
          <div className="bento-tile flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="m-0 text-base font-semibold text-ink">{t.features[0].title}</h3>
                <div
                  role="tablist"
                  aria-label={lang === 'cs' ? 'Kanál upozornění' : 'Notification channel'}
                  className="seg"
                >
                  {Object.entries(alertsByChannel).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={channel === key}
                      onClick={() => setChannel(key)}
                      className="seg-item text-[11px]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <p className="m-0 mt-2 text-sm text-ink-2">{t.features[0].body}</p>

              <div className="inner-panel mt-5 p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-3">
                  <span className="inline-flex items-center gap-1.5 font-medium text-ink-2">
                    <AlertIcon size={14} aria-hidden="true" />
                    <span>{activeAlert.sender}</span>
                  </span>
                  <span className="tabular font-mono">{activeAlert.time}</span>
                </div>
                <p className="m-0 mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <BellRinging size={15} className="text-crit shrink-0" aria-hidden="true" />
                  <span>{activeAlert.title}</span>
                </p>
                <p className="m-0 mt-1 text-xs leading-relaxed text-ink-2">{activeAlert.body}</p>
              </div>
            </div>

            {/* Quiet weekly compliance mini-bars */}
            <div className="inner-panel mt-4 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-ink">{t.features[1].title}</span>
                <span className="tabular font-mono text-xs font-semibold text-good">95,8 %</span>
              </div>
              <div className="mt-3 grid grid-cols-5 items-end gap-2">
                {WEEK_BARS.map((bar) => (
                  <div key={bar.day.en} className="flex flex-col items-center gap-1.5">
                    <div className="flex h-12 w-full items-end rounded-[6px] bg-muted/80 p-1">
                      <div
                        className="w-full rounded-[4px] bg-good/70"
                        style={{ height: `${Math.max(24, (bar.pct - 80) * 5)}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-ink-3">{bar.day[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tile 2: Local Home Assistant Visual Rule <-> YAML Toggle */}
          <div className="bento-tile flex min-w-0 flex-col justify-between p-5 sm:p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="m-0 text-base font-semibold text-ink">{t.features[2].title}</h3>
                  <p className="m-0 mt-1 text-sm text-ink-2">{t.features[2].body}</p>
                </div>

                <div
                  role="tablist"
                  aria-label={lang === 'cs' ? 'Zobrazení automatizace' : 'Automation view'}
                  className="seg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={haMode === 'visual'}
                    onClick={() => setHaMode('visual')}
                    className="seg-item gap-1 text-[11px]"
                  >
                    <FlowArrow size={12} aria-hidden="true" />
                    <span>{lang === 'cs' ? 'Přehled' : 'Visual'}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={haMode === 'yaml'}
                    onClick={() => setHaMode('yaml')}
                    className="seg-item gap-1 text-[11px]"
                  >
                    <Code size={12} aria-hidden="true" />
                    <span>YAML</span>
                  </button>
                </div>
              </div>

              {haMode === 'visual' ? (
                <div className="inner-panel mt-5 p-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-[10px] border border-hairline bg-muted/60 p-3.5">
                      <p className="m-0 text-[11px] font-medium text-ink-3">
                        {lang === 'cs' ? 'Spouštěč' : 'Trigger'}
                      </p>
                      <p className="m-0 mt-1 text-sm font-semibold text-ink">CO₂ &gt; 1 500 ppm</p>
                      <p className="m-0 mt-1 font-mono text-[11px] text-ink-3">sensor.school_*_co2</p>
                    </div>
                    <div className="rounded-[10px] border border-hairline bg-muted/60 p-3.5">
                      <p className="m-0 text-[11px] font-medium text-ink-3">
                        {lang === 'cs' ? 'Podmínka' : 'Duration'}
                      </p>
                      <p className="m-0 mt-1 text-sm font-semibold text-ink">
                        {lang === 'cs' ? 'Trvá 5 minut' : 'Sustained 5 min'}
                      </p>
                      <p className="m-0 mt-1 text-[11px] text-ink-3">
                        {lang === 'cs' ? 'Bez planých poplachů' : 'Avoids brief spikes'}
                      </p>
                    </div>
                    <div className="rounded-[10px] border border-hairline bg-muted/60 p-3.5">
                      <p className="m-0 text-[11px] font-medium text-ink-3">
                        {lang === 'cs' ? 'Akce' : 'Action'}
                      </p>
                      <p className="m-0 mt-1 text-sm font-semibold text-ink">
                        {lang === 'cs' ? 'Upozornit vedení' : 'Notify staff'}
                      </p>
                      <p className="m-0 mt-1 text-[11px] text-ink-3">Teams / E-mail / App</p>
                    </div>
                  </div>
                </div>
              ) : (
                <figure className="inner-panel m-0 mt-5 overflow-hidden">
                  <figcaption className="flex items-center justify-between border-b border-hairline px-4 py-2.5 font-mono text-xs text-ink-2">
                    <span>
                      <span className="visually-hidden">{t.codeLabel}: </span>
                      {t.codeFile}
                    </span>
                    <span className="text-[11px] text-ink-3">Home Assistant</span>
                  </figcaption>
                  <pre className="code-block m-0 overflow-x-auto px-4 py-4 text-ink" tabIndex={0}>
                    <code>{automationYaml(lang, t.codeTitle)}</code>
                  </pre>
                </figure>
              )}
            </div>

            {/* Bottom ownership & privacy trust row */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="inner-panel flex items-start gap-3 p-4">
                <LockSimple size={17} className="mt-0.5 shrink-0 text-good" aria-hidden="true" />
                <div>
                  <p className="m-0 text-xs font-semibold text-ink">
                    {lang === 'cs' ? '100 % lokálně ve škole' : '100% local on school LAN'}
                  </p>
                  <p className="m-0 mt-0.5 text-xs text-ink-2">
                    {lang === 'cs'
                      ? 'Funguje i při výpadku internetu, bez cloudu.'
                      : 'Works offline with zero external cloud.'}
                  </p>
                </div>
              </div>
              <div className="inner-panel flex items-start gap-3 p-4">
                <CheckCircle size={17} className="mt-0.5 shrink-0 text-good" aria-hidden="true" />
                <div>
                  <p className="m-0 text-xs font-semibold text-ink">{t.features[3].title}</p>
                  <p className="m-0 mt-0.5 text-xs text-ink-2">{t.features[3].body}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
