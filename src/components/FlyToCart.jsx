import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';

function Flyer({ flyer }) {
  const pathRef = useRef(null);
  const dx = flyer.to.x - flyer.from.x;
  const dy = flyer.to.y - flyer.from.y;

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const anim = el.animate([{ opacity: 0.9 }, { opacity: 0 }], {
        duration: 500,
        easing: 'ease-out',
        fill: 'forwards',
      });
      return () => anim.cancel();
    }

    // Bend the flight into an arc by offsetting the midpoint perpendicularly.
    const len = Math.hypot(dx, dy) || 1;
    const perpX = -dy / len;
    const perpY = dx / len;
    const bend = 70;
    const midX = dx * 0.5 + perpX * bend;
    const midY = dy * 0.5 + perpY * bend - 40;

    const anim = el.animate(
      [
        { transform: 'translate(-50%, -50%) translate(0px, 0px) scale(1)', opacity: 1 },
        {
          transform: `translate(-50%, -50%) translate(${midX}px, ${midY}px) scale(1.15)`,
          opacity: 1,
          offset: 0.55,
        },
        {
          transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.2)`,
          opacity: 0,
        },
      ],
      { duration: 820, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' },
    );
    return () => anim.cancel();
  }, [dx, dy]);

  return (
    <span
      ref={pathRef}
      aria-hidden="true"
      className="flyer-path"
      style={{ left: flyer.from.x, top: flyer.from.y }}
    >
      <span className="flyer-cube">
        <span className="fc-face fc-front" style={{ backgroundImage: `url(${flyer.image})` }} />
        <span className="fc-face fc-back" />
        <span className="fc-face fc-right" />
        <span className="fc-face fc-left" />
        <span className="fc-face fc-top" />
        <span className="fc-face fc-bottom" />
      </span>
    </span>
  );
}

export default function FlyToCart() {
  const { flyers } = useCart();
  if (!flyers.length) return null;
  return (
    <div aria-hidden="true">
      {flyers.map((flyer) => (
        <Flyer key={flyer.id} flyer={flyer} />
      ))}
    </div>
  );
}
