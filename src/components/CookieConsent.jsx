import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';
import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';

/**
 * Consent banner with three explicit choices. No analytics is loaded until the
 * visitor picks "accept all" or enables analytics in the customise panel.
 */
export default function CookieConsent() {
  const { cookiePrefs, cookieBannerOpen, saveCookies, closeCookieBanner } = useCompliance();
  const { t } = useLocale();
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(Boolean(cookiePrefs?.analytics));
  const [marketing, setMarketing] = useState(Boolean(cookiePrefs?.marketing));

  // Reopening the settings always starts from the three main choices.
  useEffect(() => {
    if (!cookieBannerOpen) return;
    setCustom(false);
    setAnalytics(Boolean(cookiePrefs?.analytics));
    setMarketing(Boolean(cookiePrefs?.marketing));
  }, [cookieBannerOpen, cookiePrefs]);

  if (!cookieBannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-copy"
      className="fixed inset-x-3 bottom-20 z-[60] mx-auto max-w-xl rounded-2xl border border-blush-deep/70 bg-white p-4 shadow-lift sm:bottom-6 sm:p-5 lg:bottom-6"
    >
      <div className="flex items-start gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush text-brand">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="cookie-title" className="text-[13px] font-semibold text-plum">
            {t('cookie.title')}
          </h2>
          <p id="cookie-copy" className="mt-1 text-[11px] leading-relaxed text-muted">
            {t('cookie.copy')}{' '}
            <Link to="/legal/cookies" className="text-brand underline underline-offset-2">
              {t('cookie.policy')}
            </Link>
          </p>
        </div>
        {cookiePrefs ? (
          <button
            type="button"
            onClick={closeCookieBanner}
            aria-label={t('common.close')}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted transition hover:bg-blush"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {custom ? (
        <div className="mt-3 space-y-2 rounded-xl bg-blush/40 p-3">
          <p className="flex items-center justify-between gap-2 text-[11px] text-plum">
            <span>{t('cookie.necessaryAlways')}</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-muted">✓</span>
          </p>
          <label className="flex items-start gap-2 text-[11px] leading-relaxed text-plum">
            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
            />
            <span>
              <span className="block font-medium">{t('cookie.analytics')}</span>
              <span className="text-muted">{t('cookie.analyticsCopy')}</span>
            </span>
          </label>
          <label className="flex items-start gap-2 text-[11px] leading-relaxed text-plum">
            <input
              type="checkbox"
              checked={marketing}
              onChange={(event) => setMarketing(event.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
            />
            <span>
              <span className="block font-medium">{t('cookie.marketing')}</span>
              <span className="text-muted">{t('cookie.marketingCopy')}</span>
            </span>
          </label>
          <button
            type="button"
            onClick={() => saveCookies({ analytics, marketing })}
            className="btn-primary w-full py-2.5 text-[12px]"
          >
            {t('cookie.save')}
          </button>
        </div>
      ) : (
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => saveCookies({ analytics: true, marketing: true })}
            className="btn-primary py-2.5 text-[12px]"
          >
            {t('cookie.acceptAll')}
          </button>
          <button
            type="button"
            onClick={() => saveCookies({ analytics: false, marketing: false })}
            className="btn-ghost py-2.5 text-[12px]"
          >
            {t('cookie.necessary')}
          </button>
          <button
            type="button"
            onClick={() => setCustom(true)}
            className="btn-ghost py-2.5 text-[12px]"
          >
            {t('cookie.customize')}
          </button>
        </div>
      )}
    </div>
  );
}
