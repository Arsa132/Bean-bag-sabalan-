import { useEffect, useState } from 'react';
import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import { IconClose } from './icons.jsx';

const MODELS = ['VORTEX VX-R1', 'NOVA ZR-10', 'APEX S-1000', 'RIFT ST-9', 'TERRA AX-800', 'PULSE SR-600'];

export default function TestRideDialog({ open, onClose }) {
  const { t } = useI18n();
  const { toast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState(MODELS[0]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError(t('testRide.errName'));
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return setError(t('testRide.errEmail'));
    setError('');
    toast(t('testRide.success', { model }), 'success');
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="test-ride-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label={t('common.close')}>
          <IconClose />
        </button>
        <p className="eyebrow">{t('testRide.eyebrow')}</p>
        <h2 id="test-ride-title" className="modal-title">
          {t('testRide.title')}
        </h2>
        <p className="muted">{t('testRide.text')}</p>
        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            <span>{t('testRide.name')}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('testRide.email')}</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('testRide.model')}</span>
            <select value={model} onChange={(e) => setModel(e.target.value)}>
              {MODELS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
          {error && <p className="field-error">{error}</p>}
          <button type="submit" className="btn btn-primary btn-block">
            {t('testRide.submit')}
          </button>
        </form>
      </div>
    </div>
  );
}
