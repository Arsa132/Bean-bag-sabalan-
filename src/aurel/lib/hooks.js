import { useEffect, useRef, useState } from 'react';

export function useReducedMotion() {
  const [reduce, setReduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return reduce;
}

/** Keeps the app frame tied to the visual viewport so the CTA stays above the keyboard. */
export function useViewportHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const vv = window.visualViewport;
    const apply = () => {
      const height = vv ? vv.height : window.innerHeight;
      root.style.setProperty('--app-h', `${Math.round(height)}px`);
    };
    apply();
    vv?.addEventListener('resize', apply);
    vv?.addEventListener('scroll', apply);
    window.addEventListener('resize', apply);
    return () => {
      vv?.removeEventListener('resize', apply);
      vv?.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
      root.style.removeProperty('--app-h');
    };
  }, []);
}

/** Edge-swipe back gesture, mirrored for RTL. */
export function useSwipeBack(onBack, enabled = true) {
  const handler = useRef(onBack);
  handler.current = onBack;

  useEffect(() => {
    if (!enabled) return;
    let start = null;

    const onStart = (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      const rtl = document.documentElement.dir === 'rtl';
      const fromEdge = rtl ? window.innerWidth - touch.clientX : touch.clientX;
      if (fromEdge <= 40) start = { x: touch.clientX, y: touch.clientY, at: Date.now() };
    };

    const onEnd = (event) => {
      if (!start) return;
      const touch = event.changedTouches[0];
      if (touch) {
        const rtl = document.documentElement.dir === 'rtl';
        const dx = touch.clientX - start.x;
        const dy = Math.abs(touch.clientY - start.y);
        const travelled = rtl ? -dx : dx;
        if (travelled > 70 && dy < 70 && Date.now() - start.at < 800) handler.current();
      }
      start = null;
    };

    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [enabled]);
}
