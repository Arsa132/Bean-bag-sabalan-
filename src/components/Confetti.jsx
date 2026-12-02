import { useMemo } from 'react';

const COLORS = ['#B5707F', '#A65D6E', '#F7E6E8', '#EBD2D6', '#5E2A4A', '#C98B98'];

/** Soft mauve/blush confetti, purely decorative. */
export default function Confetti({ pieces = 44 }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 0.9,
        duration: 2.4 + Math.random() * 1.6,
        drift: (Math.random() - 0.5) * 120,
        rotate: Math.random() * 360,
        color: COLORS[index % COLORS.length],
        width: 5 + Math.random() * 5,
        height: 8 + Math.random() * 8,
        round: Math.random() > 0.7,
      })),
    [pieces],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {confetti.map((piece) => (
        <span
          key={piece.id}
          className="absolute top-0 block"
          style={{
            left: `${piece.left}%`,
            width: piece.width,
            height: piece.height,
            background: piece.color,
            borderRadius: piece.round ? '9999px' : '2px',
            opacity: 0.9,
            animationName: 'confetti-fall',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            animationTimingFunction: 'linear',
            animationFillMode: 'forwards',
            '--drift': `${piece.drift}px`,
            '--spin': `${piece.rotate}deg`,
          }}
        />
      ))}
    </div>
  );
}
