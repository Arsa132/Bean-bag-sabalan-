import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../../i18n/LocaleContext';

/**
 * Counts a number up from zero the first time it scrolls into view, formatted
 * with the active locale (Persian digits for FA). Static when reduced motion.
 */
export default function CountUp({ value, duration = 900 }) {
  const { num } = useLocale();
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      setDisplay(value);
      return undefined;
    }

    let raf = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) raf = window.requestAnimationFrame(step);
      };
      raf = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 },
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return <span ref={ref}>{num(display)}</span>;
}
