import { useState } from 'react';
import { ArrowRight, Facebook, Instagram, Youtube } from 'lucide-react';
import BrandLogo from './BrandLogo';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#categories' },
  { label: 'Collections', href: '#collections' },
  { label: 'About Us', href: '#about' },
  { label: 'Blog', href: '#' },
  { label: 'Contact Us', href: '#contact' },
];

const customerCare = [
  'Track Your Order',
  'Shipping Policy',
  'Return & Refund',
  'Terms & Conditions',
  'Privacy Policy',
  'FAQs',
];

const socials = [
  { label: 'Velvetique Beauty on Facebook', Icon: Facebook },
  { label: 'Velvetique Beauty on Instagram', Icon: Instagram },
  { label: 'Velvetique Beauty on YouTube', Icon: Youtube },
];

const payments = ['Visa', 'Mastercard', 'RuPay', 'UPI'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="scroll-mt-24 bg-plum text-white/65">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.5fr] lg:gap-12">
          <div>
            <BrandLogo tone="light" className="items-start" />
            <p className="mt-5 max-w-[15rem] text-sm leading-relaxed">
              Thoughtful beauty for every skin, every day.
            </p>
            <ul className="mt-6 flex items-center gap-2.5">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-white/80 transition duration-200 hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:ring-offset-plum"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm transition duration-200 hover:text-white focus-visible:ring-offset-plum"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer care">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white">
              Customer Care
            </h2>
            <ul className="mt-5 space-y-2.5">
              {customerCare.map((label) => (
                <li key={label}>
                  <a
                    href="#"
                    className="text-sm transition duration-200 hover:text-white focus-visible:ring-offset-plum"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white">
              Newsletter
            </h2>
            <p className="mt-5 text-sm leading-relaxed">
              Join the list for 10% off your first order, plus early access to new launches.
            </p>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 transition duration-200 focus:border-white/50 focus-visible:ring-offset-plum"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-plum transition duration-200 hover:bg-blush focus-visible:ring-offset-plum"
                >
                  Subscribe
                  <ArrowRight
                    className="h-3.5 w-3.5 transition duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
              <p role="status" className="mt-3 min-h-[1.25rem] text-xs text-blush">
                {subscribed ? 'Thank you — check your inbox for your 10% code.' : ''}
              </p>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-white/15 pt-7 sm:flex-row sm:justify-between">
          <ul aria-label="Accepted payment methods" className="flex flex-wrap items-center gap-2">
            {payments.map((method) => (
              <li
                key={method}
                className="rounded bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-plum"
              >
                {method}
              </li>
            ))}
          </ul>
          <p className="text-[11px] tracking-wide text-white/55">
            © 2026 Velvetique Beauty. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
