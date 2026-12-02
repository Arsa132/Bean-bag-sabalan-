import { ShieldCheck } from 'lucide-react';
import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';

const BADGES = [
  { key: 'enamad', label: { fa: 'اینماد', en: 'E-namad' } },
  { key: 'samandehi', label: { fa: 'ساماندهی', en: 'Samandehi' } },
  { key: 'zarinpal', label: { fa: 'زرین‌پال', en: 'Zarinpal' } },
];

/** Trust marks the owner fills with real verification codes in Admin settings. */
export default function TrustBadges({ tone = 'dark', className = '' }) {
  const { settings } = useCompliance();
  const { t, pick } = useLocale();
  const dark = tone === 'dark';

  return (
    <ul className={`flex flex-wrap items-stretch gap-2 ${className}`} aria-label={t('legal.trustTitle')}>
      {BADGES.map(({ key, label }) => {
        const code = settings.trust[key];
        return (
          <li key={key}>
            {code ? (
              <span
                title={code}
                className={`flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-lg text-center text-[9px] font-semibold ${
                  dark ? 'bg-white/95 text-plum' : 'bg-white text-plum ring-1 ring-blush-deep/70'
                }`}
              >
                {code.startsWith('http') ? (
                  <img src={code} alt={pick(label)} className="h-9 w-9 object-contain" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-brand" aria-hidden="true" />
                )}
                {pick(label)}
              </span>
            ) : (
              <span
                className={`flex h-16 w-16 flex-col items-center justify-center gap-1 rounded-lg border border-dashed px-1 text-center text-[9px] leading-tight ${
                  dark ? 'border-white/30 text-white/50' : 'border-blush-deep text-muted'
                }`}
                title={t('legal.trustMissing')}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {pick(label)}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
