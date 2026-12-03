import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { List } from '@phosphor-icons/react';
import { LED_COLORS, evaluateAirState, getCopy } from '../data/airContent';
import { RouteLink, useRouter } from '../router';
import { BrandMark } from './BrandMark';
import { LanguageSwitch } from './LanguageSwitch';
import { SlidingNumber } from './ui/SlidingNumber';

export function SiteHeader({ co2Ppm = 650 }) {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const menuRef = useRef(null);
  const lastMeasuredWidthRef = useRef(0);
  const [isWide, setIsWide] = useState(true);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const { lang, path } = useRouter();
  const reduceMotion = useReducedMotion();

  const t = getCopy(lang);
  const airState = evaluateAirState(co2Ppm, lang);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof HTMLElement !== 'undefined' && !Object.hasOwn(HTMLElement.prototype, 'popover')) {
      import('@oddbird/popover-polyfill').catch(() => {});
    }
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu || typeof ResizeObserver === 'undefined') return undefined;

    let rafId = 0;

    const syncPopoverAttr = (wide) => {
      if (wide) {
        menu.removeAttribute('popover');
      } else {
        menu.setAttribute('popover', 'auto');
      }
    };

    const measureLayout = () => {
      const currentWidth = header.clientWidth;
      if (!header.classList.contains('is-wide') && currentWidth <= lastMeasuredWidthRef.current) {
        return;
      }

      const wasOpen =
        !header.classList.contains('is-wide') &&
        (menu.matches(':popover-open') || menu.classList.contains(':popover-open'));

      setIsMeasuring(true);
      header.classList.add('is-measuring');
      menu.removeAttribute('popover');
      header.classList.add('is-wide');

      const fitsInline = inner.scrollWidth <= inner.clientWidth;
      lastMeasuredWidthRef.current = currentWidth;

      if (!fitsInline) {
        header.classList.remove('is-wide');
      }

      syncPopoverAttr(fitsInline);
      setIsWide(fitsInline);

      if (!fitsInline && wasOpen) {
        try {
          menu.showPopover?.();
        } catch {}
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
        setIsMeasuring(false);
      });
    };

    measureLayout();

    const observer = new ResizeObserver(() => {
      measureLayout();
    });
    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [lang]);

  function handleMenuLinkClick() {
    if (!isWide) {
      try {
        menuRef.current?.hidePopover?.();
      } catch {}
    }
  }

  return (
    <header
      ref={headerRef}
      id="top"
      className={`site-header${isWide ? ' is-wide' : ''}${isMeasuring ? ' is-measuring' : ''}`}
    >
      <div
        ref={innerRef}
        className="site-shell vercel-rail header-inner flex min-h-16 items-center justify-between gap-4"
      >
        <div className="flex items-center gap-5">
          <RouteLink
            to="/"
            aria-label={t.homeAria}
            className="py-1 no-underline transition-opacity hover:opacity-80"
          >
            <BrandMark />
          </RouteLink>

          <RouteLink
            to="/#air"
            aria-label={t.simReadingAria(airState.ppm)}
            className="hidden items-center gap-2.5 border-l border-[var(--border-subtle)] pl-5 text-xs text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--ink-primary)] md:inline-flex"
          >
            <span className="inline-flex items-center gap-1" aria-hidden="true">
              {airState.leds.map((colorName, idx) => (
                <span
                  key={idx}
                  className={`r-pill h-1.5 w-1.5 transition-colors duration-200 ${
                    airState.blinking ? 'led-blinking' : ''
                  }`}
                  style={{ backgroundColor: LED_COLORS[colorName].css }}
                />
              ))}
            </span>
            <SlidingNumber
              value={airState.ppm}
              grouping
              className="font-medium text-[var(--ink-primary)]"
            />
            <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">ppm</span>
          </RouteLink>
        </div>

        <nav className="site-nav flex items-center" aria-label={t.navAria}>
          <button
            type="button"
            className="menu-button r-pill inline-flex h-9 items-center gap-2 border border-[var(--border-subtle)] px-3.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-muted)]"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <List size={16} weight="regular" aria-hidden="true" />
            <span>{t.menu}</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu list-none">
            {t.navLinks.map((item) => {
              const isCurrent = path === item.href;
              return (
                <li key={item.href} className="relative">
                  <RouteLink
                    to={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={handleMenuLinkClick}
                    className={`r-pill relative z-10 block px-3.5 py-1.5 text-[13px] font-medium no-underline transition-colors duration-150 ${
                      isCurrent
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isCurrent && isWide && (
                      <motion.span
                        layoutId="eco2-nav-drop"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="r-pill absolute inset-0 -z-10 border border-[var(--border-subtle)] bg-[var(--surface-elevated)] shadow-[inset_0_1px_0_var(--rim-highlight),0_2px_8px_-3px_var(--shadow-tint)]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </RouteLink>
                </li>
              );
            })}

            {!isWide && (
              <li className="mt-2 border-t border-[var(--border-subtle)] pt-2 sm:hidden">
                <RouteLink
                  to="/#air"
                  onClick={handleMenuLinkClick}
                  className="primary-cta r-pill flex min-h-10 w-full items-center justify-center bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] no-underline"
                >
                  {t.testLedsCta}
                </RouteLink>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitch />

          <RouteLink
            to="/#air"
            className="primary-cta r-pill hidden h-9 items-center justify-center whitespace-nowrap bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-ink)] no-underline transition-[background-color,transform] duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:inline-flex"
          >
            {t.testLedsCta}
          </RouteLink>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none h-[1px] w-full origin-left bg-[var(--ink-primary)]/30"
        style={{ scaleX: reduceMotion ? 0 : smoothProgress }}
      />
    </header>
  );
}
