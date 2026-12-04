import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import { IconCheck, IconClose } from './icons.jsx';

export default function Toasts() {
  const { toasts, dismissToast } = useStore();
  const { t } = useI18n();

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast${toast.tone === 'success' ? ' toast--success' : ''}`}
          role="status"
        >
          <span className="toast-icon">
            {toast.tone === 'success' ? <IconCheck width={16} height={16} /> : null}
          </span>
          <span className="toast-text">{toast.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label={t('common.dismiss')}
          >
            <IconClose width={14} height={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
