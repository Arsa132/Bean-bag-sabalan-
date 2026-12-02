import { useCallback, useRef } from 'react';

/**
 * Magnetic pull toward the pointer for a call-to-action. Returns a ref and
 * handlers to spread onto the element. No-op for reduced motion.
 */
export function useMagnetic(strength = 12) {
  const ref = useRef(null);

  const onPointerMove = useCallback(
    (event) => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - (rect.left + rect.width / 2)) / rect.width) * strength;
      const y = ((event.clientY - (rect.top + rect.height / 2)) / rect.height) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    },
    [strength],
  );

  const onPointerLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = '';
  }, []);

  return { ref, onPointerMove, onPointerLeave };
}
