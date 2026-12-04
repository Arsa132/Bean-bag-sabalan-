import { useStore } from '../store.jsx';
import { IconCheck, IconClose } from './icons.jsx';

export default function Toasts() {
  const { toasts, dismissToast } = useStore();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className={`toast${t.tone === 'success' ? ' toast--success' : ''}`} role="status">
          <span className="toast-icon">{t.tone === 'success' ? <IconCheck width={16} height={16} /> : null}</span>
          <span className="toast-text">{t.message}</span>
          <button type="button" className="toast-close" onClick={() => dismissToast(t.id)} aria-label="Dismiss">
            <IconClose width={14} height={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
