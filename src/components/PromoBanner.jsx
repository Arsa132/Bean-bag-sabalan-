import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useCompliance } from '../context/ComplianceContext';
import MeshBackdrop from './effects/MeshBackdrop';
import SaleCountdown from './SaleCountdown';
import { useMagnetic } from './effects/useMagnetic';

export default function PromoBanner() {
  const { t, pick } = useLocale();
  const { settings } = useCompliance();
  const magnetic = useMagnetic(10);

  return (
    <section
      id="collections"
      aria-labelledby="promo-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16 lg:px-10"
    >
      <div
        data-reveal
        className="grid overflow-hidden rounded-2xl bg-brand-dark shadow-soft lg:grid-cols-2"
      >
        <div className="relative flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16 lg:px-14 lg:py-20">
          <MeshBackdrop variant="promo" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-plum/70 via-brand-dark/55 to-brand-dark/20"
          />
          <div className="relative text-start">
            <p className="text-[10px] font-semibold text-white/85 sm:text-[11px]">
              {t('promo.eyebrow')}
            </p>
            <h2
              id="promo-heading"
              className="mt-4 max-w-md text-balance font-serif text-3xl leading-[1.3] text-white sm:text-4xl lg:text-[2.6rem]"
            >
              {t('promo.title')}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85 sm:text-base">
              {t('promo.copy1')}
              <br />
              {t('promo.copy2')}
            </p>
            <SaleCountdown endsAt={settings.commerce.saleEndsAt} className="mt-6" />
            <Link
              ref={magnetic.ref}
              onPointerMove={magnetic.onPointerMove}
              onPointerLeave={magnetic.onPointerLeave}
              to="/shop?collection=bestsellers"
              className="group mt-8 inline-flex items-center gap-2.5 rounded-lg bg-white px-7 py-3.5 text-[12px] font-semibold text-plum shadow-card transition duration-200 hover:bg-blush focus-visible:ring-offset-brand-dark"
            >
              {t('promo.cta')}
              <ArrowRight
                className="h-4 w-4 transition duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="relative min-h-[240px] sm:min-h-[300px] lg:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80"
            alt={pick({
              fa: 'لوسیون روشن‌کنندهٔ بدن روی میز چوبی با شاخه‌های اکالیپتوس',
              en: 'Brightening body lotion styled on a wooden table with eucalyptus sprigs',
            })}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
