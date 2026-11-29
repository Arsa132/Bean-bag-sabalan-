import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';

/** Public seller identity block. Empty fields are clearly marked, never invented. */
export default function SellerIdentity({ tone = 'dark', className = '' }) {
  const { settings } = useCompliance();
  const { t, pick } = useLocale();
  const dark = tone === 'dark';
  const seller = settings.seller;

  const rows = [
    { label: t('seller.legalName'), value: seller.legalName },
    { label: t('seller.registrationNumber'), value: seller.registrationNumber },
    { label: t('seller.address'), value: seller.address },
    { label: t('seller.phone'), value: seller.phone, ltr: true },
    { label: t('seller.email'), value: seller.email, ltr: true },
  ];

  return (
    <dl className={`grid gap-x-6 gap-y-2 text-[11px] sm:grid-cols-2 ${className}`}>
      {rows.map(({ label, value, ltr }) => (
        <div key={label} className="min-w-0">
          <dt className={dark ? 'text-white/50' : 'text-muted'}>{label}</dt>
          <dd
            className={`mt-0.5 break-words ${
              value
                ? dark
                  ? 'text-white/90'
                  : 'text-plum'
                : dark
                  ? 'text-white/40 italic'
                  : 'text-muted italic'
            }`}
            dir={ltr ? 'ltr' : undefined}
          >
            {value || t('legal.notSet')}
          </dd>
        </div>
      ))}
    </dl>
  );
}
