import { useEffect, useState } from 'react';

const LEAF =
  'M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z';
const STEM = 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12';

/**
 * First-paint curtain: the leaf outline draws itself, the gradient fill blooms
 * in, then the whole screen fades away. Skipped quickly for reduced motion.
 */
export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeAt = reduce ? 120 : 980;
    const hideAt = reduce ? 260 : 1400;
    const t1 = window.setTimeout(() => setLeaving(true), fadeAt);
    const t2 = window.setTimeout(() => setVisible(false), hideAt);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`loading-screen ${leaving ? 'is-leaving' : ''}`}
    >
      <svg viewBox="0 0 24 24" className="loading-leaf" fill="none">
        <defs>
          <linearGradient id="leafGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF6B8B" />
            <stop offset="55%" stopColor="#C86BDC" />
            <stop offset="100%" stopColor="#8A4BA0" />
          </linearGradient>
        </defs>
        <path d={LEAF} className="leaf-fill" fill="url(#leafGrad)" />
        <path
          d={LEAF}
          className="leaf-draw"
          stroke="url(#leafGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={STEM}
          className="leaf-draw leaf-draw-stem"
          stroke="url(#leafGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
