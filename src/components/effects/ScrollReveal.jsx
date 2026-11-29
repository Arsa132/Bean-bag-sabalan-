import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Observes every `[data-reveal]` element and flips it to `.is-revealed` once it
 * scrolls into view. Re-runs on route change. Reduced motion (or a browser
 * without IntersectionObserver) reveals everything instantly.
 */
export default function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const nodes = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!nodes.length) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    nodes.forEach((node) => {
      if (!node.classList.contains('is-revealed')) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
