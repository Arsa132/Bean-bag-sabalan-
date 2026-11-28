import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/hooks';

export default function Device({
  color = 'sage',
  size = 1,
  glow = 1,
  pulse = false,
  parallax = true,
  className = '',
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const canTilt = parallax && !reduce;

  useEffect(() => {
    if (!canTilt) return;
    const onOrient = (event) => {
      if (event.gamma == null || event.beta == null) return;
      const ry = Math.max(-14, Math.min(14, event.gamma)) * 0.35;
      const rx = Math.max(-14, Math.min(14, event.beta - 45)) * 0.22;
      setTilt({ rx: -rx, ry });
    };
    window.addEventListener('deviceorientation', onOrient);
    return () => window.removeEventListener('deviceorientation', onOrient);
  }, [canTilt]);

  const onPointerMove = (event) => {
    if (!canTilt || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 9 });
  };

  return (
    <div
      ref={ref}
      className={`dev-scene dev-color-${color} ${pulse ? 'is-pulsing' : ''} ${className}`}
      style={{ '--dev-scale': size, '--dev-glow': glow }}
      onPointerMove={onPointerMove}
      onPointerLeave={() => canTilt && setTilt({ rx: 0, ry: 0 })}
      aria-hidden="true"
    >
      <div className="dev-stage">
        <span className="dev-halo" />
        <span className="dev-pulse" />
        <span className="dev-horizon" />
        <div className="dev-tilt" style={{ '--rx': `${tilt.rx}deg`, '--ry': `${tilt.ry}deg` }}>
          <div className="dev-dome">
            <span className="dev-rim" />
            <span className="dev-sheen" />
            <span className="dev-band" />
            <span className="dev-led" />
          </div>
          <div className="dev-foot" />
        </div>
        <span className="dev-reflect" />
      </div>
    </div>
  );
}
