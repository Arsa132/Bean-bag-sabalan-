import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

function Flyer({ flyer }) {
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMoved(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const dx = flyer.to.x - flyer.from.x;
  const dy = flyer.to.y - flyer.from.y;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed z-[80] h-4 w-4 rounded-full bg-brand shadow-lg ring-2 ring-white"
      style={{
        left: flyer.from.x,
        top: flyer.from.y,
        opacity: moved ? 0 : 1,
        transform: moved
          ? `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(0.25)`
          : 'translate(-50%, -50%) scale(1)',
        transition: 'transform 700ms cubic-bezier(0.4, 0, 0.2, 1), opacity 700ms ease-in',
      }}
    />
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
