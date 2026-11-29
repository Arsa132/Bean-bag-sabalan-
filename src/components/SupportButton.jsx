import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Headset, Send, X } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

export default function SupportButton() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // The cart and checkout pages carry a sticky mobile action bar — lift the button above it.
  const lifted = pathname === '/cart' || pathname === '/checkout';

  return (
    <div
      className={`fixed end-4 z-40 flex flex-col items-end gap-2.5 lg:bottom-6 lg:end-6 ${
        lifted ? 'bottom-40' : 'bottom-20'
      }`}
    >
      {open ? (
        <div
          role="dialog"
          aria-label={t('support.title')}
          className="w-64 animate-pop-in rounded-2xl border border-blush-deep/60 bg-white p-4 shadow-lift"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-plum">{t('support.title')}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('support.copy')}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('support.close')}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted transition hover:bg-blush"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 grid gap-2">
            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-plum px-3 py-2.5 text-[12px] font-medium text-white transition hover:bg-plum-dark"
            >
              <Headset className="h-4 w-4" aria-hidden="true" />
              {t('supportPage.title')}
            </Link>
            <a
              href="https://wa.me/989120000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#25D366]/10 px-3 py-2.5 text-[12px] font-medium text-[#128C4A] transition hover:bg-[#25D366]/20"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.3-1.5 8.7 8.7 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.5-.6.3-.5v-.5l-1-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.4-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.6 4.9 3.3 1.2 3.3.8 3.9.8.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.5-.3Z" />
                <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
              </svg>
              {t('support.whatsapp')}
            </a>
            <a
              href="https://t.me/velvetique"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-[#229ED9]/10 px-3 py-2.5 text-[12px] font-medium text-[#1B7FAF] transition hover:bg-[#229ED9]/20"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {t('support.telegram')}
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? t('support.close') : t('support.open')}
        className="grid h-12 w-12 place-items-center rounded-full bg-plum text-white shadow-lift transition duration-200 hover:bg-plum-dark active:scale-95"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Headset className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
