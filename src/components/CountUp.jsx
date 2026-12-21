import React, { useEffect, useState } from 'react';

// Splits a stat string like "20 000+", "$3 млрд+", "12 000 м²", "30亿美元+"
// into prefix / number / suffix so only the number is animated.
const parseStat = (value) => {
  const match = String(value).match(/^(\D*?)(\d[\d\s  ]*\d|\d)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  return {
    prefix,
    target: parseInt(digits.replace(/\D/g, ''), 10),
    grouped: /[\s  ]/.test(digits),
    suffix,
  };
};

const formatNumber = (n, grouped) =>
  grouped ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(n);

const DURATION_MS = 2000;

const CountUp = ({ value, start }) => {
  const parsed = parseStat(value);
  const [current, setCurrent] = useState(0);
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!parsed || !start || reduceMotion) return undefined;
    let frame;
    const begin = performance.now();
    const tick = (now) => {
      // the first frame's timestamp can be a little earlier than `begin`: clamp at 0, or the figures go negative
      const progress = Math.min(Math.max((now - begin) / DURATION_MS, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCurrent(Math.round(parsed.target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // Re-run when the language (and therefore the string) changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, start]);

  if (!parsed) return <>{value}</>;
  return (
    <>
      {parsed.prefix}
      {/* Until the animation starts (or if it never does) show the final number, never "0" */}
      {formatNumber(!start || reduceMotion ? parsed.target : current, parsed.grouped)}
      {parsed.suffix}
    </>
  );
};

export default CountUp;
