import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n.jsx';
import { useTheme } from '../theme.jsx';

export default function AccentPicker() {
  const { t } = useI18n();
  const { accent, setAccent, presets } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    const onDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <div className="accent-picker" ref={rootRef}>
      <button
        type="button"
        className="icon-btn accent-btn"
        onClick={() => setOpen((value) => !value)}
        aria-label={t('header.palette')}
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <span aria-hidden="true">🎨</span>
      </button>

      {open && (
        <div className="palette-pop" role="dialog" aria-label={t('theme.title')}>
          <p className="palette-title">{t('theme.title')}</p>
          <div className="swatches">
            {presets.map((preset) => (
              <button
                key={preset.key}
                type="button"
                className={`swatch${accent === preset.color ? ' is-active' : ''}`}
                style={{ '--swatch': preset.color }}
                onClick={() => setAccent(preset.color)}
                aria-label={t(`theme.${preset.key}`)}
                aria-pressed={accent === preset.color}
              />
            ))}
          </div>
          <label className="custom-color">
            <span>{t('theme.custom')}</span>
            <input
              type="color"
              value={accent}
              onChange={(event) => setAccent(event.target.value)}
              aria-label={t('theme.custom')}
            />
          </label>
        </div>
      )}
    </div>
  );
}
