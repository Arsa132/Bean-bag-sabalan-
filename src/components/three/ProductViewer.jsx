import { useRef, useState } from 'react';
import { useLocale } from '../../i18n/LocaleContext';

const FINISHES = [
  { id: 'rose', label: 'viewer.rose', swatch: '#C98B98', filter: 'none' },
  { id: 'gold', label: 'viewer.gold', swatch: '#F5C26B', filter: 'sepia(0.32) saturate(1.25) hue-rotate(-8deg)' },
  { id: 'ivory', label: 'viewer.ivory', swatch: '#F3E7D8', filter: 'saturate(0.45) brightness(1.08)' },
];

const touchDistance = (touches) =>
  Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);

/**
 * Interactive 360° turntable for the product hero: drag to rotate, wheel or
 * pinch to zoom, arrow keys rotate and +/- zoom for keyboard users, plus a
 * colour/finish switcher.
 */
export default function ProductViewer({ image, alt, label }) {
  const { t } = useLocale();
  const [finish, setFinish] = useState(FINISHES[0]);
  const [angle, setAngle] = useState(-16);
  const [zoom, setZoom] = useState(1);
  const drag = useRef({ active: false, x: 0 });
  const pinch = useRef({ dist: 0, zoom: 1 });

  const onDown = (event) => {
    drag.current = { active: true, x: event.clientX };
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      /* synthetic pointer without an active capture */
    }
  };
  const onMove = (event) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.x;
    drag.current.x = event.clientX;
    setAngle((current) => current + dx * 0.6);
  };
  const onUp = () => {
    drag.current.active = false;
  };
  const onWheel = (event) => {
    event.preventDefault();
    setZoom((current) => Math.max(1, Math.min(2.2, current - event.deltaY * 0.001)));
  };
  const onTouchStart = (event) => {
    if (event.touches.length === 2) {
      pinch.current = { dist: touchDistance(event.touches), zoom };
    }
  };
  const onTouchMove = (event) => {
    if (event.touches.length === 2 && pinch.current.dist > 0) {
      const ratio = touchDistance(event.touches) / pinch.current.dist;
      setZoom(Math.max(1, Math.min(2.2, pinch.current.zoom * ratio)));
    }
  };
  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setAngle((current) => current - 12);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setAngle((current) => current + 12);
    } else if (event.key === '+' || event.key === '=') {
      setZoom((current) => Math.min(2.2, current + 0.1));
    } else if (event.key === '-') {
      setZoom((current) => Math.max(1, current - 0.1));
    }
  };

  return (
    <div className="product-viewer">
      <div
        className="viewer-stage"
        tabIndex={0}
        role="group"
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={onUp}
        onWheel={onWheel}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onKeyDown={onKeyDown}
      >
        <div
          className="viewer-turntable"
          style={{ transform: `rotateY(${angle}deg) scale(${zoom})` }}
        >
          <img
            className="viewer-face front"
            src={image}
            alt={alt}
            draggable="false"
            style={{ filter: finish.filter }}
          />
          <img
            className="viewer-face back"
            src={image}
            alt=""
            aria-hidden="true"
            draggable="false"
            style={{ filter: finish.filter }}
          />
        </div>
      </div>

      <div className="viewer-controls">
        <div role="group" aria-label={t('viewer.finish')} className="flex items-center gap-2">
          {FINISHES.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFinish(option)}
              aria-pressed={finish.id === option.id}
              aria-label={t(option.label)}
              className="finish-swatch"
              style={{ background: option.swatch }}
            />
          ))}
        </div>
        <p className="viewer-hint">{t('viewer.rotateHint')}</p>
      </div>
    </div>
  );
}
