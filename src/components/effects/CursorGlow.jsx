import { useEffect, useRef, useState } from 'react';

/**
 * A hollow, softly tinted halo that trails the pointer on desktop. The centre is
 * transparent so it never sits over the text you are reading. Disabled on touch
 * devices and when reduced motion is requested.
 */
export default function CursorGlow() {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !fine) return undefined;

    setEnabled(true);
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const loop = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      raf = window.requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  if (!enabled) return null;
  return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
}
