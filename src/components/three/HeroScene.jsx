import { useEffect, useRef } from 'react';

const PETALS = [
  { top: '18%', left: '16%', delay: '0s', scale: 1 },
  { top: '30%', left: '78%', delay: '-2s', scale: 0.8 },
  { top: '62%', left: '10%', delay: '-4s', scale: 1.1 },
  { top: '72%', left: '84%', delay: '-1s', scale: 0.9 },
  { top: '10%', left: '58%', delay: '-3s', scale: 0.7 },
];

const PARTICLES = [
  { top: '24%', left: '30%', delay: '0s' },
  { top: '38%', left: '66%', delay: '-1.4s' },
  { top: '56%', left: '22%', delay: '-2.6s' },
  { top: '68%', left: '72%', delay: '-0.8s' },
  { top: '14%', left: '44%', delay: '-3.4s' },
  { top: '48%', left: '88%', delay: '-2s' },
];

/**
 * Lazy-loaded CSS-3D hero scene: an amber serum bottle, a cleanser tube and a
 * moisturizer jar float and rotate over a marble podium, surrounded by drifting
 * peony petals and light particles. Drag to spin, move the pointer to tilt.
 * Rendering pauses when off-screen and freezes for reduced motion.
 */
export default function HeroScene({ label }) {
  const wrap = useRef(null);
  const stage = useRef(null);
  const state = useRef({
    auto: -18,
    dragY: 0,
    dragX: 0,
    tiltX: -8,
    tiltY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    visible: true,
    reduce: false,
  });

  useEffect(() => {
    const s = state.current;
    s.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let io;
    if (wrap.current && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([entry]) => {
        s.visible = entry.isIntersecting;
      }, { threshold: 0.05 });
      io.observe(wrap.current);
    }

    let raf = 0;
    const tick = () => {
      if (!s.dragging && !s.reduce && s.visible) s.auto += 0.22;
      const rotY = s.auto + s.dragY + s.tiltY;
      const rotX = s.tiltX + s.dragX;
      if (stage.current) {
        stage.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, []);

  const onDown = (event) => {
    const s = state.current;
    s.dragging = true;
    s.lastX = event.clientX;
    s.lastY = event.clientY;
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      /* synthetic pointer without an active capture */
    }
  };

  const onMove = (event) => {
    const s = state.current;
    if (s.dragging) {
      s.dragY += (event.clientX - s.lastX) * 0.45;
      s.dragX = Math.max(-24, Math.min(24, s.dragX - (event.clientY - s.lastY) * 0.25));
      s.lastX = event.clientX;
      s.lastY = event.clientY;
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    s.tiltY = px * 14;
    s.tiltX = -8 - py * 10;
  };

  const release = () => {
    const s = state.current;
    s.dragging = false;
    s.tiltX = -8;
    s.tiltY = 0;
  };

  return (
    <div
      ref={wrap}
      className="hero-scene"
      role="img"
      aria-label={label}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
    >
      <div className="scene-stage" ref={stage}>
        <div className="scene-floor" />
        <div className="scene-podium" />
        <div className="scene-items">
          <span className="prod prod-tube" />
          <span className="prod prod-jar" />
          <span className="prod prod-bottle" />
        </div>
        <div className="scene-petals" aria-hidden="true">
          {PETALS.map((petal, index) => (
            <span
              key={index}
              className="scene-petal"
              style={{
                top: petal.top,
                left: petal.left,
                animationDelay: petal.delay,
                transform: `scale(${petal.scale})`,
              }}
            />
          ))}
        </div>
        <div className="scene-particles" aria-hidden="true">
          {PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="scene-particle"
              style={{ top: particle.top, left: particle.left, animationDelay: particle.delay }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
