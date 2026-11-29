import { useMemo } from 'react';

const COLORS = ['#FF6B8B', '#FFB48A', '#C86BDC', '#B79CFF', '#F5C26B', '#B5707F'];

/**
 * A celebratory 3D burst of floating petals and golden sparkles for the order
 * success screen. Decorative only; the global reduced-motion rule freezes it.
 */
export default function PetalBurst({ pieces = 30 }) {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        id: index,
        angle: (index / pieces) * 360 + Math.random() * 24,
        dist: 90 + Math.random() * 170,
        delay: Math.random() * 0.5,
        duration: 1.6 + Math.random() * 1.2,
        size: 8 + Math.random() * 10,
        spin: (Math.random() * 2 - 1) * 220,
        sparkle: index % 4 === 0,
        color: COLORS[index % COLORS.length],
      })),
    [pieces],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <span
          key={item.id}
          className={item.sparkle ? 'petal-sparkle' : 'petal-burst'}
          style={{
            '--angle': `${item.angle}deg`,
            '--dist': `${item.dist}px`,
            '--spin': `${item.spin}deg`,
            width: item.size,
            height: item.sparkle ? item.size : item.size * 1.4,
            background: item.color,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
