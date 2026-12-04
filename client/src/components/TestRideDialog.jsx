import { useEffect, useState } from 'react';
import { useStore } from '../store.jsx';
import { IconClose } from './icons.jsx';

const MODELS = [
  'VORTEX VX-R1',
  'NOVA ZR-10',
  'APEX S-1000',
  'RIFT ST-9',
  'TERRA AX-800',
  'PULSE SR-600',
];

export default function TestRideDialog({ open, onClose }) {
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
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return setError('Please enter a valid email address.');
    setError('');
    toast(`Test ride request received for the ${model} — demo only, no booking was made.`, 'success');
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
        <button type="button" className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <IconClose />
        </button>
        <p className="eyebrow">Demo booking</p>
        <h2 id="test-ride-title" className="modal-title">
          Book a test ride
        </h2>
        <p className="muted">
          Pick a model and we will pretend to call you. This form is a demonstration and does not create a real booking.
        </p>
        <form className="form" onSubmit={submit} noValidate>
          <label className="field">
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Rider" />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
            />
          </label>
          <label className="field">
            <span>Model</span>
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
            Request test ride
          </button>
        </form>
      </div>
    </div>
  );
}
