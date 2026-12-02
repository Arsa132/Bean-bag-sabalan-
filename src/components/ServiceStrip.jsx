import { Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../context/CartContext';
import { useLocale } from '../i18n/LocaleContext';

export default function ServiceStrip() {
  const { t, money } = useLocale();

  const services = [
    {
      key: 'shipping',
      Icon: Truck,
      copy: t('service.shipping.copy', { amount: money(FREE_SHIPPING_THRESHOLD) }),
    },
    { key: 'returns', Icon: RotateCcw, copy: t('service.returns.copy') },
    { key: 'secure', Icon: ShieldCheck, copy: t('service.secure.copy') },
    { key: 'support', Icon: Headset, copy: t('service.support.copy') },
  ];

  return (
    <section
      data-reveal
      aria-label={t('service.shipping.title')}
      className="border-y border-blush-deep/70 bg-white"
    >
      <ul className="mx-auto grid max-w-shell grid-cols-2 gap-x-5 gap-y-7 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4 lg:px-10">
        {services.map(({ key, Icon, copy }) => (
          <li key={key} className="flex items-center gap-3 sm:gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blush text-brand">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-plum sm:text-[12px]">
                {t(`service.${key}.title`)}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-muted sm:text-[12px]">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
