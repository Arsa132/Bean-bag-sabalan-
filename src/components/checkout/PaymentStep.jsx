import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Banknote, CreditCard, Lock, RotateCcw, ShieldCheck, Timer } from 'lucide-react';
import { DELIVERY_METHODS, useCart } from '../../context/CartContext';
import { useCompliance } from '../../context/ComplianceContext';
import { useLocale } from '../../i18n/LocaleContext';
import { findCity, findProvince } from '../../data/provinces';
import { formatDateAfter } from '../../i18n/format';
import { vatBreakdown } from '../../lib/compliance';
import { readReservation } from '../../lib/inventory';
import { Spinner } from '../ui';

export default function PaymentStep({ address, onBack, onPlace, submitting }) {
  const { items, subtotal, discount, shipping, total, coupon, deliveryMethod } = useCart();
  const { settings } = useCompliance();
  const { t, pick, money, num, lang } = useLocale();
  const [method, setMethod] = useState('online');
  const [terms, setTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [reservation, setReservation] = useState(() => readReservation());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      setReservation(readReservation());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const vat = vatBreakdown(total, settings);
  const reserveLeft =
    reservation && !reservation.expired
      ? Math.max(0, new Date(reservation.expiresAt).getTime() - now)
      : 0;
  const reserveLabel = `${String(Math.floor(reserveLeft / 60000)).padStart(2, '0')}:${String(
    Math.floor((reserveLeft % 60000) / 1000),
  ).padStart(2, '0')}`;

  const delivery = DELIVERY_METHODS[deliveryMethod];
  const province = findProvince(address?.provinceId);
  const city = findCity(address?.provinceId, address?.cityId);

  const submit = (event) => {
    event.preventDefault();
    if (submitting) return;
    if (!terms) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    onPlace({ method, termsAccepted: true });
  };

  const methods = [
    {
      id: 'online',
      Icon: CreditCard,
      title: t('payment.online'),
      copy: t('payment.onlineCopy'),
    },
    { id: 'cod', Icon: Banknote, title: t('payment.cod'), copy: t('payment.codCopy') },
  ];

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <section aria-labelledby="payment-heading" className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60 sm:p-5">
        <h2 id="payment-heading" className="font-serif text-lg text-plum">
          {t('payment.title')}
        </h2>
        <p className="mt-1 text-[12px] text-muted">{t('payment.subtitle')}</p>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {methods.map(({ id, Icon, title, copy }) => {
            const active = method === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setMethod(id)}
                aria-pressed={active}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-start transition ${
                  active ? 'border-brand bg-blush/40' : 'border-blush-deep/70 hover:border-brand/40'
                }`}
              >
                <span
                  className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                    active ? 'bg-brand text-white' : 'bg-blush text-brand'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[13px] font-semibold text-plum">{title}</span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-muted">{copy}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="review-heading" className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60 sm:p-5">
        <h2 id="review-heading" className="font-serif text-lg text-plum">
          {t('payment.review')}
        </h2>

        <ul className="mt-3 divide-y divide-blush-deep/60">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-2.5">
              <img
                src={item.image}
                alt={pick(item.alt)}
                loading="lazy"
                className="h-14 w-11 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-ink">{pick(item.name)}</p>
                <p className="text-[11px] text-muted">
                  {num(item.qty)} × {money(item.price)}
                </p>
              </div>
              <span className="text-[12px] font-semibold text-ink">
                {money(item.price * item.qty)}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 grid gap-3 border-t border-blush-deep/70 pt-4 text-[12px] sm:grid-cols-2">
          <div>
            <p className="font-semibold text-plum">{t('payment.address')}</p>
            <p className="mt-1 leading-relaxed text-muted">
              {address?.recipient}
              <br />
              {[pick(province?.name), pick(city?.name), address?.full, address?.unit]
                .filter(Boolean)
                .join('، ')}
              <br />
              <span dir="ltr">{address?.mobile}</span>
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-1.5 text-[11px] text-brand hover:underline"
            >
              {t('payment.editAddress')}
            </button>
          </div>
          <div>
            <p className="font-semibold text-plum">{t('payment.method')}</p>
            <p className="mt-1 text-muted">
              {t(`delivery.${delivery.id}`)} — {t(`delivery.${delivery.id}Time`)}
            </p>
            <p className="mt-1 text-success">
              {t('delivery.eta', { date: formatDateAfter(delivery.maxDays, lang) })}
            </p>
          </div>
        </div>

        <dl className="mt-4 space-y-2 border-t border-blush-deep/70 pt-4 text-[12px]">
          <div className="flex justify-between">
            <dt className="text-muted">{t('cart.subtotal')}</dt>
            <dd className="font-medium text-ink">{money(subtotal)}</dd>
          </div>
          {discount > 0 ? (
            <div className="flex justify-between text-success">
              <dt>
                {t('cart.discount')}
                {coupon ? ` (${coupon})` : ''}
              </dt>
              <dd className="font-medium">−{money(discount)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between">
            <dt className="text-muted">{t('cart.shipping')}</dt>
            <dd className="font-medium text-ink">
              {shipping === 0 ? t('cart.shippingFree') : money(shipping)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">{t('vat.line', { rate: num(vat.rate) })}</dt>
            <dd className="font-medium text-ink">{money(vat.vat)}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-blush-deep/70 pt-2">
            <dt className="text-sm text-plum">{t('cart.total')}</dt>
            <dd className="font-serif text-lg font-bold text-ink">{money(total)}</dd>
          </div>
          <p className="pt-1 text-[10px] text-muted">
            {t('vat.included', { rate: num(vat.rate) })}
          </p>
        </dl>

        {reserveLeft > 0 ? (
          <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-success/10 px-3 py-2 text-[11px] text-success">
            <Timer className="h-3.5 w-3.5" aria-hidden="true" />
            {t('checkout.reserved', { time: reserveLabel })}
          </p>
        ) : reservation ? (
          <p className="mt-3 rounded-lg bg-error/10 px-3 py-2 text-[11px] text-error">
            {t('checkout.reservationExpired')}
          </p>
        ) : null}

        <p className="mt-3 flex items-start gap-1.5 text-[10px] leading-relaxed text-muted">
          <Lock className="mt-0.5 h-3 w-3 shrink-0 text-brand" aria-hidden="true" />
          <span>
            {t('checkout.securePayment')} {t('checkout.doubleCharge')}
          </span>
        </p>
      </section>

      <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white p-4 text-[12px] leading-relaxed text-plum ring-1 ring-blush-deep/60">
        <input
          id="checkout-consent"
          type="checkbox"
          checked={terms}
          onChange={(event) => {
            setTerms(event.target.checked);
            if (event.target.checked) setTermsError(false);
          }}
          aria-invalid={termsError}
          aria-describedby={termsError ? 'terms-error' : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-blush-deep text-brand focus:ring-brand/30"
        />
        <span>
          {t('consent.acceptPrefix')}{' '}
          <Link
            to="/legal/terms"
            target="_blank"
            onClick={(event) => event.stopPropagation()}
            className="text-brand underline underline-offset-2"
          >
            {t('consent.terms')}
          </Link>{' '}
          {t('consent.and')}{' '}
          <Link
            to="/legal/privacy"
            target="_blank"
            onClick={(event) => event.stopPropagation()}
            className="text-brand underline underline-offset-2"
          >
            {t('consent.privacy')}
          </Link>{' '}
          {t('consent.acceptSuffix')}
          {termsError ? (
            <span id="terms-error" role="alert" className="mt-1 block text-[11px] text-error">
              {t('consent.required')}
            </span>
          ) : null}
          <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10px]">
            <Link to="/legal/returns" target="_blank" className="text-brand hover:underline">
              {t('footer.returns')}
            </Link>
            <Link to="/legal/shipping" target="_blank" className="text-brand hover:underline">
              {t('footer.shippingPolicy')}
            </Link>
            <Link to="/legal/cookies" target="_blank" className="text-brand hover:underline">
              {t('footer.cookies')}
            </Link>
          </span>
        </span>
      </label>

      <div className="flex flex-col-reverse items-stretch gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onBack} className="btn-ghost">
          {t('checkout.back')}
        </button>
        <button type="submit" disabled={submitting} className="btn-primary sm:min-w-[16rem]">
          {submitting ? (
            <>
              <Spinner /> {t('payment.processing')}
            </>
          ) : (
            t('payment.submit')
          )}
        </button>
      </div>

      <ul className="flex flex-wrap items-center justify-center gap-4 border-t border-blush-deep/70 pt-4 text-[11px] text-muted">
        <li className="flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          {t('payment.trust1')}
        </li>
        <li className="flex items-center gap-1.5">
          <RotateCcw className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          {t('payment.trust2')}
        </li>
        <li className="flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          {t('payment.trust3')}
        </li>
      </ul>
    </form>
  );
}
