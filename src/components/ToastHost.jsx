import { Check, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';

export default function ToastHost() {
  const { toasts, dismiss } = useToast();
  const { t } = useLocale();
  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-4 top-20 z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:start-1/2 sm:top-24 sm:-translate-x-1/2 sm:rtl:translate-x-1/2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`animate-pop-in pointer-events-auto flex w-full max-w-sm items-center gap-2.5 rounded-xl px-4 py-3 text-sm shadow-lift ring-1 ${
            toast.tone === 'error'
              ? 'bg-white text-error ring-error/30'
              : 'bg-gradient-to-r from-plum via-plum to-orchid-dark text-white ring-white/15'
          }`}
        >
          <span
            className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              toast.tone === 'error' ? 'bg-error/10 text-error' : 'bg-white/15 text-white'
            }`}
          >
            {toast.tone === 'error' ? (
              <X className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Check className="h-3 w-3" aria-hidden="true" />
            )}
          </span>
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            aria-label={t('common.close')}
            className="shrink-0 opacity-60 transition hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
