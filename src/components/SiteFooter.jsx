import React from 'react';
import { FacebookLogo, GithubLogo, InstagramLogo, XLogo } from '@phosphor-icons/react';
import { SOCIAL_LINKS, getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeToggle } from './ThemeToggle';

const SOCIAL_ICON = {
  Instagram: InstagramLogo,
  Facebook: FacebookLogo,
  X: XLogo,
  GitHub: GithubLogo,
};

export function SiteFooter() {
  const { lang } = useRouter();
  const t = getCopy(lang);

  return (
    <footer className="site-shell">
      <div className="grid gap-10 border-t border-hairline py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <RouteLink to="/" aria-label={t.homeAria} className="inline-block py-1 no-underline">
            <BrandMark />
          </RouteLink>
          <p className="m-0 mt-3 max-w-[38ch] text-sm leading-relaxed text-ink-2">{t.footer.tagline}</p>
        </div>

        <nav aria-label={t.footerNavAria} className="md:col-span-4 md:col-start-7">
          <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-2.5 p-0">
            {t.navLinks.map((item) => (
              <li key={item.href}>
                <RouteLink
                  to={item.href}
                  className="text-sm font-medium text-ink-2 no-underline transition-colors hover:text-ink"
                >
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <ul aria-label={t.footer.socialAria} className="m-0 flex list-none items-start gap-1 p-0 md:col-span-2 md:justify-end">
          {SOCIAL_LINKS.map((item) => {
            const Icon = SOCIAL_ICON[item.name];
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-control text-ink-2 transition-colors hover:bg-muted hover:text-ink"
                >
                  <Icon size={17} weight="regular" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline py-6">
        <p className="m-0 text-sm text-ink-3">{t.footer.copyright}</p>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
