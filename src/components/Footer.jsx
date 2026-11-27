import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { useToast } from '../context/ToastContext';
import BrandLogo from './BrandLogo';

const socials = [
  { label: 'Instagram', Icon: Instagram },
  { label: 'Facebook', Icon: Facebook },
  { label: 'YouTube', Icon: Youtube },
];

const payments = ['Visa', 'Mastercard', 'RuPay', 'UPI'];

export default function Footer() {
  const { t } = useLocale();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const quickLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.shop'), to: '/shop' },
    { label: t('nav.collections'), to: '/shop?collection=bestsellers' },
    { label: t('nav.about'), to: '/#about' },
    { label: t('nav.blog'), to: '/#faq' },
    { label: t('nav.contact'), to: '/#contact' },
  ];

  const careLinks = [
    { label: t('footer.trackOrder'), to: '/order' },
    { label: t('footer.shippingPolicy'), to: '/#faq' },
    { label: t('footer.returns'), to: '/#faq' },
    { label: t('footer.terms'), to: '/#faq' },
    { label: t('footer.privacy'), to: '/#faq' },
    { label: t('footer.faq'), to: '/#faq' },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    toast(t('toast.subscribed'));
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-plum text-white/65">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.5fr] lg:gap-12">
          <div>
            <BrandLogo tone="light" className="items-start" />
            <p className="mt-5 max-w-[16rem] text-sm leading-relaxed">{t('footer.tagline')}</p>
            <ul className="mt-6 flex items-center gap-2.5">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#"
                    aria-label={`Velvetique Beauty on ${label}`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/80 transition duration-200 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:ring-offset-plum"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={t('footer.quickLinks')}>
            <h2 className="text-[12px] font-semibold text-white">{t('footer.quickLinks')}</h2>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition duration-200 hover:text-white focus-visible:ring-offset-plum"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t('footer.customerCare')}>
            <h2 className="text-[12px] font-semibold text-white">{t('footer.customerCare')}</h2>
            <ul className="mt-5 space-y-2.5">
              {careLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition duration-200 hover:text-white focus-visible:ring-offset-plum"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[12px] font-semibold text-white">{t('footer.newsletter')}</h2>
            <p className="mt-5 text-sm leading-relaxed">{t('footer.newsletterCopy')}</p>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor="newsletter-email" className="sr-only">
                {t('footer.emailLabel')}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  dir="ltr"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={t('footer.emailPlaceholder')}
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 transition duration-200 focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 focus-visible:ring-offset-plum"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-5 py-3 text-[12px] font-semibold text-plum transition duration-200 hover:bg-blush focus-visible:ring-offset-plum"
                >
                  {t('footer.subscribe')}
                </button>
              </div>
              <p role="status" className="mt-3 min-h-[1.25rem] text-xs text-blush">
                {subscribed ? t('footer.subscribed') : ''}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-white/15 pt-7 sm:flex-row sm:justify-between">
          <ul aria-label={t('footer.payments')} className="flex flex-wrap items-center gap-2">
            {payments.map((method) => (
              <li
                key={method}
                className="rounded bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-plum"
              >
                {method}
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-white/55">{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
