import React, { useId, useState } from 'react';
import { getCopy } from '../data/schoolContent';
import { useRouter } from '../router';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoSection() {
  const { lang } = useRouter();
  const copy = getCopy(lang);
  const t = copy.demo;
  const uid = useId();
  const ids = {
    email: `${uid}-email`,
    emailHelp: `${uid}-email-help`,
    emailError: `${uid}-email-error`,
    school: `${uid}-school`,
    rooms: `${uid}-rooms`,
    roomsHelp: `${uid}-rooms-help`,
  };

  const [values, setValues] = useState({ email: '', school: '', rooms: '' });
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update(field) {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      if (field === 'email' && emailInvalid) setEmailInvalid(false);
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      setEmailInvalid(true);
      document.getElementById(ids.email)?.focus();
      return;
    }
    setSubmitted(true);
  }

  const mailBody = [
    `${t.mailFields.email}: ${values.email.trim()}`,
    `${t.mailFields.school}: ${values.school.trim() || '-'}`,
    `${t.mailFields.rooms}: ${values.rooms.trim() || '-'}`,
  ].join('\n');
  const mailto = `mailto:info@eco2.cloud?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  return (
    <section id="demo" aria-labelledby="demo-heading" className="site-shell">
      <div className="section section-rule">
        <div className="showcase-tray">
          <div className="showcase-frame grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <h2 id="demo-heading" className="type-h2 m-0 text-ink">
                {t.heading}
              </h2>
              <p className="type-lead m-0 mt-4 max-w-[40ch]">{t.lead}</p>
              <p className="m-0 mt-7 text-sm text-ink-2">
                <a href="mailto:info@eco2.cloud" className="text-link font-medium">
                  {t.direct}
                </a>
              </p>
            </div>

            <div className="min-w-0 lg:col-span-7">
              {submitted ? (
                <div role="status" className="inner-panel p-7 sm:p-8">
                  <p className="m-0 text-lg font-semibold tracking-[-0.015em] text-ink">
                    {t.successTitle}
                  </p>
                  <p className="m-0 mt-2 max-w-[48ch] text-sm leading-relaxed text-ink-2">
                    {t.successBody}
                  </p>
                  <a href={mailto} className="btn btn-primary mt-6">
                    {t.successAction}
                  </a>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="grid gap-5 rounded-[14px] border border-hairline bg-tray/70 p-6 sm:p-7"
                >
                  <div className="grid gap-1.5">
                    <label htmlFor={ids.email} className="field-label">
                      {t.emailLabel}
                    </label>
                    <input
                      id={ids.email}
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      required
                      value={values.email}
                      onChange={update('email')}
                      aria-invalid={emailInvalid}
                      aria-describedby={emailInvalid ? `${ids.emailError} ${ids.emailHelp}` : ids.emailHelp}
                      className="field-input"
                    />
                    <p id={ids.emailHelp} className="field-help m-0">
                      {t.emailHelp}
                    </p>
                    {emailInvalid && (
                      <p id={ids.emailError} role="alert" className="m-0 text-sm font-medium text-crit">
                        {t.emailError}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <label htmlFor={ids.school} className="field-label">
                        {t.schoolLabel}
                      </label>
                      <input
                        id={ids.school}
                        name="school"
                        type="text"
                        autoComplete="organization"
                        value={values.school}
                        onChange={update('school')}
                        aria-describedby={`${ids.school}-help`}
                        className="field-input"
                      />
                      <p id={`${ids.school}-help`} className="field-help m-0">
                        {t.optional}
                      </p>
                    </div>
                    <div className="grid gap-1.5">
                      <label htmlFor={ids.rooms} className="field-label">
                        {t.roomsLabel}
                      </label>
                      <input
                        id={ids.rooms}
                        name="rooms"
                        type="number"
                        min="1"
                        inputMode="numeric"
                        value={values.rooms}
                        onChange={update('rooms')}
                        aria-describedby={ids.roomsHelp}
                        className="field-input tabular"
                      />
                      <p id={ids.roomsHelp} className="field-help m-0">
                        {t.optional}
                      </p>
                    </div>
                  </div>

                  <div>
                    <button type="submit" className="btn btn-primary w-full sm:w-auto">
                      {copy.primaryCta}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
