import React, { useEffect, useRef } from 'react';
import { List } from '@phosphor-icons/react';
import { getCopy } from '../data/schoolContent';
import { RouteLink, useRouter } from '../router';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  const menuRef = useRef(null);
  const { lang, path } = useRouter();
  const t = getCopy(lang);

  useEffect(() => {
    if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill').catch(() => {});
    }
  }, []);

  function closeMenu() {
    try {
      menuRef.current?.hidePopover?.();
    } catch {}
  }

  return (
    <header id="top" className="site-header">
      <div className="site-shell flex h-16 items-center justify-between gap-2 sm:gap-5">
        <RouteLink to="/" aria-label={t.homeAria} className="shrink-0 py-1 no-underline">
          <BrandMark />
        </RouteLink>

        {/* Desktop single-line nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.navAria}>
          {t.navLinks.map((item) => {
            const isCurrent = path === item.href;
            return (
              <RouteLink
                key={item.href}
                to={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium no-underline transition-colors ${
                  isCurrent ? 'bg-muted text-ink' : 'text-ink-2 hover:bg-muted/60 hover:text-ink'
                }`}
              >
                {item.label}
              </RouteLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitch />
          <ThemeToggle />
          <RouteLink to="/#demo" className="btn btn-primary btn-sm hidden sm:inline-flex">
            {t.primaryCta}
          </RouteLink>

          <button
            type="button"
            className="menu-button inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:border-hairline-strong lg:hidden"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <List size={15} weight="regular" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">{t.menu}</span>
          </button>
        </div>

        {/* Mobile popover menu */}
        <ul id="site-menu" ref={menuRef} popover="auto" className="site-menu m-0 list-none lg:hidden">
          {t.navLinks.map((item) => {
            const isCurrent = path === item.href;
            return (
              <li key={item.href}>
                <RouteLink
                  to={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={closeMenu}
                  className={`block rounded-[10px] px-3 py-2 text-sm font-medium no-underline transition-colors ${
                    isCurrent ? 'bg-muted text-ink' : 'text-ink-2 hover:bg-muted/60 hover:text-ink'
                  }`}
                >
                  {item.label}
                </RouteLink>
              </li>
            );
          })}
          <li className="mt-1.5 border-t border-hairline pt-2 sm:hidden">
            <RouteLink to="/#demo" onClick={closeMenu} className="btn btn-primary btn-sm w-full">
              {t.primaryCta}
            </RouteLink>
          </li>
        </ul>
      </div>
    </header>
  );
}
