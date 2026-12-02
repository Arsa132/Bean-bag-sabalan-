import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Copy, Mail, MessageSquare } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleContext';
import { useToast } from '../../context/ToastContext';
import PetalBurst from '../effects/PetalBurst';

export default function OrderSuccess({ order }) {
  const { t, money, pick, num, date, isFa } = useLocale();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const eta = date(order.delivery.eta);
  const paymentLabel =
    order.payment === 'online' ? t('payment.online') : t('payment.cod');

  const itemLines = order.items
    .map(
      (item) =>
        `• ${pick(item.name)} × ${num(item.qty)} — ${money(item.price * item.qty)}`,
    )
    .join('\n');

  const emailBody = isFa
    ? [
        t('success.emailSubject', { number: order.number }),
        '',
        `${order.address.recipient} عزیز، سلام`,
        'سفارش شما با موفقیت ثبت شد و به‌زودی آماده‌سازی می‌شود.',
        '',
        'کالاها:',
        itemLines,
        '',
        `مبلغ قابل پرداخت: ${money(order.totals.total)}`,
        `روش پرداخت: ${paymentLabel}`,
        `آدرس: ${[pick(order.address.province), pick(order.address.city), order.address.full].join('، ')}`,
        `کد پیگیری: ${order.code}`,
        `تحویل تخمینی: ${eta}`,
        '',
        'با سپاس، ولوتیک بیوتی',
      ].join('\n')
    : [
        t('success.emailSubject', { number: order.number }),
        '',
        `Dear ${order.address.recipient},`,
        'Your order has been placed and will be prepared shortly.',
        '',
        'Items:',
        itemLines,
        '',
        `Total: ${money(order.totals.total)}`,
        `Payment: ${paymentLabel}`,
        `Tracking code: ${order.code}`,
        `Estimated delivery: ${eta}`,
        '',
        'With love, Velvetique Beauty',
      ].join('\n');

  const smsBody = isFa
    ? `ولوتیک بیوتی: سفارش ${order.number} ثبت شد. کد پیگیری ${order.code}. تحویل تا ${eta}.`
    : `Velvetique: order ${order.number} is confirmed. Tracking ${order.code}. Arrives by ${eta}.`;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(order.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast(order.code, 'default');
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pb-16 pt-8 sm:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-white p-6 text-center shadow-soft ring-1 ring-blush-deep/60 sm:p-9">
        <PetalBurst />

        <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>

        <h1 className="relative mt-4 font-serif text-2xl text-plum sm:text-3xl">
          {t('success.title')}
        </h1>
        <p className="relative mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          {t('success.copy')}
        </p>

        <dl className="relative mt-6 grid gap-3 text-start sm:grid-cols-3">
          <div className="rounded-xl bg-blush/50 p-3">
            <dt className="text-[11px] text-muted">{t('success.orderNumber')}</dt>
            <dd className="mt-0.5 font-semibold text-plum" dir="ltr">
              {order.number}
            </dd>
          </div>
          <div className="rounded-xl bg-blush/50 p-3">
            <dt className="text-[11px] text-muted">{t('success.trackingCode')}</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-plum" dir="ltr">
              {order.code}
              <button
                type="button"
                onClick={copyCode}
                aria-label={t('success.trackingCode')}
                className="rounded p-0.5 text-muted transition hover:text-brand"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
              </button>
              {copied ? <span className="text-[10px] text-success">✓</span> : null}
            </dd>
          </div>
          <div className="rounded-xl bg-blush/50 p-3">
            <dt className="text-[11px] text-muted">{t('success.eta')}</dt>
            <dd className="mt-0.5 font-semibold text-plum">{eta}</dd>
          </div>
        </dl>

        <div className="relative mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link to={`/order/${order.code}`} className="btn-primary">
            {t('success.track')}
          </Link>
          <Link to={`/invoice/${order.code}`} className="btn-ghost">
            {t('track.invoice')}
          </Link>
          <Link to="/shop" className="btn-ghost">
            {t('success.continue')}
          </Link>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <ul className="divide-y divide-blush-deep/60">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-2.5">
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="h-12 w-10 rounded-md object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12px] font-medium text-ink">{pick(item.name)}</p>
                <p className="text-[11px] text-muted">{num(item.qty)}</p>
              </div>
              <span className="text-[12px] font-semibold text-ink">
                {money(item.price * item.qty)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-baseline justify-between border-t border-blush-deep/70 pt-3">
          <span className="text-[12px] text-plum">
            {t('cart.total')} · {paymentLabel}
          </span>
          <span className="font-serif text-lg font-bold text-ink">{money(order.totals.total)}</span>
        </div>
        <p className="mt-1 text-[10px] text-muted">{t('track.taxNote')}</p>
      </div>

      <details className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <summary className="cursor-pointer text-[12px] font-semibold text-plum">
          {t('success.preview')}
        </summary>

        <div className="mt-4 space-y-4">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-brand">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {t('success.emailPreview')}
            </p>
            <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap rounded-lg bg-blush/40 p-3 text-[11px] leading-relaxed text-ink/80">
              {emailBody}
            </pre>
          </div>
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-brand">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              {t('success.smsPreview')}
            </p>
            <p className="mt-2 rounded-lg bg-blush/40 p-3 text-[11px] leading-relaxed text-ink/80">
              {smsBody}
            </p>
          </div>
        </div>
      </details>
    </div>
  );
}
