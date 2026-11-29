import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Ban, Check, FileText, MessageSquareWarning, Package, Search } from 'lucide-react';
import { findOrder, statusIndex, updateOrder } from '../lib/orders';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import { Skeleton } from '../components/ui';

const STEPS = [
  { key: 'placed', label: 'track.placed' },
  { key: 'paid', label: 'track.paid' },
  { key: 'processing', label: 'track.processing' },
  { key: 'shipped', label: 'track.shipped' },
  { key: 'delivered', label: 'track.delivered' },
];

export default function TrackOrderPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { t, money, pick, num, date } = useLocale();
  const { toast } = useToast();

  const [input, setInput] = useState(code ?? '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(code));
  const [notFound, setNotFound] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);

  useEffect(() => {
    if (!code) {
      setOrder(null);
      setLoading(false);
      return undefined;
    }
    setLoading(true);
    setNotFound(false);
    const timer = window.setTimeout(() => {
      const found = findOrder(code);
      setOrder(found);
      setNotFound(!found);
      setLoading(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [code]);

  const current = order ? statusIndex(order.status) : -1;
  const canCancel =
    order && !['shipped', 'delivered', 'cancelled'].includes(order.status);

  const cancelOrder = () => {
    updateOrder(order.code, { status: 'cancelled' });
    setOrder({ ...order, status: 'cancelled' });
    setConfirmCancel(false);
    toast(t('track.cancelDone'));
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pb-20 pt-8 sm:px-8">
      <header className="text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blush text-brand">
          <Package className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-3 font-serif text-2xl text-plum sm:text-3xl">{t('track.title')}</h1>
        <p className="mt-2 text-sm text-muted">{t('track.subtitle')}</p>
      </header>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (input.trim()) navigate(`/order/${input.trim()}`);
        }}
        className="mt-6 flex gap-2"
      >
        <label htmlFor="track-code" className="sr-only">
          {t('track.placeholder')}
        </label>
        <input
          id="track-code"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t('track.placeholder')}
          dir="ltr"
          className="field text-start"
        />
        <button type="submit" className="btn-primary shrink-0 px-5">
          <Search className="h-4 w-4" aria-hidden="true" />
          {t('track.submit')}
        </button>
      </form>

      {loading ? (
        <div className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
          <Skeleton className="h-4 w-32" />
          <div className="mt-5 flex gap-2">
            {[0, 1, 2, 3, 4].map((index) => (
              <Skeleton key={index} className="h-2 flex-1" />
            ))}
          </div>
          <Skeleton className="mt-6 h-24 w-full" />
        </div>
      ) : null}

      {notFound && !loading ? (
        <p role="alert" className="mt-6 rounded-xl bg-error/10 px-4 py-3 text-center text-[13px] text-error">
          {t('track.notFound')}
        </p>
      ) : null}

      {order && !loading ? (
        <>
          <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] text-muted">{t('track.orderNumber')}</p>
                <p className="font-semibold text-plum" dir="ltr">
                  {order.number}
                </p>
              </div>
              <div className="text-end">
                <p className="text-[11px] text-muted">{t('success.trackingCode')}</p>
                <p className="text-[13px] font-semibold text-plum" dir="ltr">
                  {order.code}
                </p>
                <p className="mt-1 text-[11px] text-muted">{t('success.eta')}</p>
                <p className="text-[13px] font-semibold text-success">
                  {date(order.delivery?.eta ?? order.createdAt)}
                </p>
              </div>
            </div>

            <ol className="mt-6">
              {STEPS.map((step, index) => {
                const done = index <= current;
                const active = index === current;
                return (
                  <li key={step.key} className="relative flex gap-3 pb-6 last:pb-0">
                    {index < STEPS.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className={`absolute start-[11px] top-6 h-full w-0.5 ${
                          index < current ? 'bg-brand' : 'bg-blush-deep'
                        }`}
                      />
                    ) : null}
                    <span
                      className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                        done ? 'bg-brand text-white' : 'bg-blush text-plum/50'
                      }`}
                      aria-hidden="true"
                    >
                      {done ? <Check className="h-3 w-3" /> : num(index + 1)}
                    </span>
                    <div>
                      <p
                        className={`text-[13px] font-medium ${
                          active ? 'text-plum' : done ? 'text-plum/80' : 'text-muted'
                        }`}
                      >
                        {t(step.label)}
                      </p>
                      {active ? (
                        <p className="mt-0.5 text-[11px] text-brand">{t('track.current')}</p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="mt-4 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
            <h2 className="text-[12px] font-semibold text-plum">{t('track.items')}</h2>
            <ul className="mt-3 divide-y divide-blush-deep/60">
              {order.items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-2.5">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-12 w-10 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] text-ink">{pick(item.name)}</p>
                    <p className="text-[11px] text-muted">{num(item.qty)}</p>
                  </div>
                  <span className="text-[12px] font-semibold text-ink">
                    {money(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-1.5 border-t border-blush-deep/70 pt-3 text-[12px]">
              <p className="text-muted">
                <span className="font-medium text-plum">{t('track.address')}: </span>
                {[
                  order.address.recipient,
                  pick(order.address.province),
                  pick(order.address.city),
                  order.address.full,
                ]
                  .filter(Boolean)
                  .join('، ')}
              </p>
              <div className="flex items-baseline justify-between pt-1">
                <span className="text-plum">{t('track.total')}</span>
                <span className="font-serif text-base font-bold text-ink">
                  {money(order.totals.total)}
                </span>
              </div>
              <p className="text-[10px] text-muted">{t('track.taxNote')}</p>
            </div>

            {order.status === 'cancelled' ? (
              <p className="mt-3 rounded-lg bg-error/10 px-3 py-2 text-[11px] text-error">
                {t('track.cancelled')}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2 border-t border-blush-deep/70 pt-3">
              <Link
                to={`/invoice/${order.code}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blush-deep px-3 py-2 text-[11px] font-medium text-plum transition hover:bg-blush"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                {t('track.invoice')}
              </Link>
              <Link
                to="/support?tab=complaint"
                className="inline-flex items-center gap-1.5 rounded-lg border border-blush-deep px-3 py-2 text-[11px] font-medium text-plum transition hover:bg-blush"
              >
                <MessageSquareWarning className="h-3.5 w-3.5" aria-hidden="true" />
                {t('track.complaint')}
              </Link>
              {canCancel && !confirmCancel ? (
                <button
                  type="button"
                  onClick={() => setConfirmCancel(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-error/40 px-3 py-2 text-[11px] font-medium text-error transition hover:bg-error/10"
                >
                  <Ban className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('track.cancel')}
                </button>
              ) : null}
              {canCancel && confirmCancel ? (
                <span className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-error/5 px-3 py-2">
                  <span className="text-[11px] text-error">{t('track.cancelConfirm')}</span>
                  <button
                    type="button"
                    onClick={cancelOrder}
                    className="rounded-md bg-error px-2.5 py-1 text-[10px] font-semibold text-white transition hover:bg-error/90"
                  >
                    {t('track.cancelYes')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCancel(false)}
                    className="rounded-md border border-blush-deep px-2.5 py-1 text-[10px] text-plum transition hover:bg-blush"
                  >
                    {t('account.deleteCancel')}
                  </button>
                </span>
              ) : null}
            </div>
          </section>

          <p className="mt-4 text-center text-[11px] text-muted">{t('track.help')}</p>
        </>
      ) : null}

      {!code && !order ? (
        <p className="mt-6 text-center text-[11px] text-muted">
          <Link to="/account?tab=orders" className="text-brand hover:underline">
            {t('user.orders')}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
