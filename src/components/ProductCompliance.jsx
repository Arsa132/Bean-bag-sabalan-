import { AlertTriangle, BadgeCheck, CalendarDays, FlaskConical, Leaf, Package } from 'lucide-react';
import { getProductDetails } from '../data/productDetails';
import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';
import ClaimBadge from './ClaimBadge';

/** Full label, ingredient and safety information for a product. */
export default function ProductCompliance({ product }) {
  const { settings } = useCompliance();
  const { t, pick, date } = useLocale();
  const details = getProductDetails(product);
  if (!details) return null;

  const claims = [
    { key: 'dermTested', label: t('product.claimDerm') },
    { key: 'clinicallyProven', label: t('product.claimClinical') },
    { key: 'crueltyFree', label: t('product.claimCruelty') },
  ].filter(({ key }) => settings.claims[key]?.enabled && settings.claims[key]?.source);

  const facts = [
    { Icon: FlaskConical, label: t('product.volume'), value: details.volume },
    { Icon: CalendarDays, label: t('product.producedAt'), value: date(details.producedAt) },
    { Icon: CalendarDays, label: t('product.expiresAt'), value: date(details.expiresAt) },
    { Icon: Package, label: t('product.batch'), value: details.batch, ltr: true },
    { Icon: Leaf, label: t('product.origin'), value: pick(details.origin) },
  ];

  return (
    <section
      id="product-info"
      aria-labelledby="product-info-heading"
      className="mt-10 scroll-mt-24 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="product-info-heading" className="font-serif text-xl text-plum">
          {t('product.labelInfo')}
        </h2>
        {claims.length ? (
          <div className="flex flex-wrap gap-2">
            {claims.map(({ key, label }) => (
              <ClaimBadge key={key} label={label} source={settings.claims[key].source} />
            ))}
          </div>
        ) : null}
      </div>

      <dl className="mt-5 grid gap-3 text-[12px] sm:grid-cols-2 lg:grid-cols-5">
        {facts.map(({ Icon, label, value, ltr }) => (
          <div key={label} className="rounded-xl bg-blush/40 p-3">
            <dt className="flex items-center gap-1.5 text-[11px] text-muted">
              <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-1 font-medium text-plum" dir={ltr ? 'ltr' : undefined}>
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div>
          <h3 className="text-[12px] font-semibold text-plum">{t('product.ingredients')}</h3>
          <p className="mt-2 rounded-xl bg-blush/30 p-3 text-[11px] leading-relaxed text-ink/75" dir="ltr">
            {details.ingredients.join(', ')}
          </p>
        </div>
        <div>
          <h3 className="text-[12px] font-semibold text-plum">{t('product.usage')}</h3>
          <p className="mt-2 text-[12px] leading-relaxed text-ink/75">{pick(details.usage)}</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-gold/50 bg-gold/10 p-4">
        <h3 className="flex items-center gap-1.5 text-[12px] font-semibold text-plum">
          <AlertTriangle className="h-4 w-4 text-gold" aria-hidden="true" />
          {t('product.warnings')}
        </h3>
        <p className="mt-1.5 text-[12px] leading-relaxed text-ink/80">{pick(details.warnings)}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-blush/40 p-4">
          <h3 className="text-[12px] font-semibold text-plum">{t('product.patchTest')}</h3>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{t('product.patchTestCopy')}</p>
        </div>
        <div className="rounded-xl bg-blush/40 p-4">
          <h3 className="text-[12px] font-semibold text-plum">{t('product.claimDetails')}</h3>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{t('product.allergy')}</p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-success/10 p-4">
        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
        <div>
          <p className="text-[12px] font-semibold text-success">{t('product.authentic')}</p>
          <p className="mt-0.5 text-[11px] leading-relaxed text-ink/75">
            {t('product.authenticCopy')}
          </p>
        </div>
      </div>
    </section>
  );
}
