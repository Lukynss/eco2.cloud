import React, { useEffect, useState } from 'react';
import { useMotionValue, useMotionValueEvent, useReducedMotion, useSpring } from 'motion/react';
import { useRouter } from '../../router';

function parseNumericMeta(value) {
  const str = String(value);
  const num = Number(str);
  const dotIdx = str.indexOf('.');
  const decimals = dotIdx === -1 ? 0 : str.length - dotIdx - 1;
  return { str, num, decimals, isNumeric: !Number.isNaN(num) };
}

function formatNumber(num, decimals, useGrouping, lang) {
  const locale = lang === 'cs' ? 'cs-CZ' : 'en-US';
  if (decimals > 0) {
    return num.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  const rounded = Math.round(num);
  return useGrouping
    ? rounded.toLocaleString(locale, { useGrouping: 'always' })
    : String(rounded);
}

export function SlidingNumber({
  value,
  grouping = false,
  tabular = true,
  className = '',
  style,
}) {
  const { lang } = useRouter();
  const reduceMotion = useReducedMotion();
  const meta = parseNumericMeta(value);
  const target = useMotionValue(meta.isNumeric ? meta.num : 0);
  const spring = useSpring(target, {
    stiffness: 260,
    damping: 30,
    mass: 0.65,
  });

  const [display, setDisplay] = useState(() =>
    meta.isNumeric ? formatNumber(meta.num, meta.decimals, grouping, lang) : meta.str
  );

  useEffect(() => {
    if (!meta.isNumeric) {
      setDisplay(meta.str);
      return;
    }
    if (reduceMotion) {
      target.jump(meta.num);
      setDisplay(formatNumber(meta.num, meta.decimals, grouping, lang));
      return;
    }
    target.set(meta.num);
    setDisplay(formatNumber(spring.get(), meta.decimals, grouping, lang));
  }, [meta.isNumeric, meta.num, meta.decimals, meta.str, grouping, lang, reduceMotion, target, spring]);

  useMotionValueEvent(spring, 'change', (latest) => {
    if (!meta.isNumeric || reduceMotion) return;
    setDisplay(formatNumber(latest, meta.decimals, grouping, lang));
  });

  return (
    <span className={`${tabular ? 'tabular ' : ''}inline-block ${className}`} style={style}>
      {display}
    </span>
  );
}
