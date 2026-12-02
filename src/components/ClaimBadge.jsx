import { BadgeCheck, Info } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

/** A substantiated claim label whose test source is available on focus/hover. */
export default function ClaimBadge({ label, source }) {
  const { t, pick } = useLocale();
  if (!source) return null;
  const text = typeof source === 'string' ? source : pick(source);

  return (
    <span className="group relative inline-flex">
      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 py-1 pe-1 ps-2.5 text-[11px] font-medium text-success ring-1 ring-success/20">
        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {label}
        <button
          type="button"
          aria-label={t('product.claimDetails')}
          className="grid h-5 w-5 place-items-center rounded-full text-success/80 transition hover:bg-success/15 focus-visible:ring-offset-0"
        >
          <Info className="h-3 w-3" aria-hidden="true" />
        </button>
      </span>
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full start-0 z-20 mb-2 hidden w-64 rounded-lg bg-plum px-3 py-2 text-[10px] leading-relaxed text-white shadow-lift group-hover:block group-focus-within:block"
      >
        {t('product.claimSource', { source: text })}
      </span>
    </span>
  );
}
