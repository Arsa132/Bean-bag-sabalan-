import { Facebook, Instagram, Youtube } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { FREE_SHIPPING_THRESHOLD, COUPON_CODE } from '../context/CartContext';

const socials = [
  { label: 'Instagram', href: '#', Icon: Instagram },
  { label: 'Facebook', href: '#', Icon: Facebook },
  { label: 'YouTube', href: '#', Icon: Youtube },
];

export default function AnnouncementBar() {
  const { t, money } = useLocale();

  return (
    <div className="bg-brand text-white">
      <div className="relative mx-auto flex max-w-shell items-center justify-center px-4 py-2 sm:px-8 lg:px-10">
        <p className="text-center text-[10px] font-medium leading-relaxed sm:text-[11px]">
          {t('announce.shipping', { amount: money(FREE_SHIPPING_THRESHOLD) })}
          <span aria-hidden="true" className="mx-2 text-white/50">
            |
          </span>
          {t('announce.code', { code: COUPON_CODE })}
        </p>

        <ul className="absolute end-3 hidden items-center gap-3 sm:end-8 sm:flex lg:end-10">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={`Velvetique Beauty on ${label}`}
                className="block text-white/80 transition duration-200 hover:text-white focus-visible:ring-offset-brand"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
