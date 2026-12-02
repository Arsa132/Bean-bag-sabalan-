import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Printer } from 'lucide-react';
import { findOrder } from '../lib/orders';
import { vatBreakdown } from '../lib/compliance';
import { useCompliance } from '../context/ComplianceContext';
import { useLocale } from '../i18n/LocaleContext';

export default function InvoicePage() {
  const { code } = useParams();
  const { settings } = useCompliance();
  const { t, pick, money, num, date } = useLocale();
  const order = findOrder(code);

  if (!order) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <h1 className="font-serif text-2xl text-plum">{t('invoice.notFound')}</h1>
        <Link to="/order" className="btn-primary mt-6">
          {t('track.title')}
        </Link>
      </div>
    );
  }

  const vat = vatBreakdown(order.totals.total, settings);
  const seller = settings.seller;
  const invoiceNumber = `INV-${order.number?.replace(/[^0-9A-Z-]/gi, '') ?? order.code}`;

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-6 sm:px-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/order/${order.code}`}
          className="inline-flex items-center gap-1.5 text-[12px] text-brand hover:underline"
        >
          <ArrowRight className="h-3.5 w-3.5 rotate-180 rtl:rotate-0" aria-hidden="true" />
          {t('invoice.back')}
        </Link>
        <button type="button" onClick={() => window.print()} className="btn-primary py-2.5 text-[12px]">
          <Printer className="h-4 w-4" aria-hidden="true" />
          {t('invoice.print')}
        </button>
      </div>

      <article
        id="invoice-sheet"
        className="mt-4 rounded-2xl bg-white p-6 ring-1 ring-blush-deep/60 sm:p-8"
      >
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-blush-deep/70 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {t('brand.full')}
            </p>
            <h1 className="mt-1 font-serif text-2xl text-plum">{t('invoice.title')}</h1>
            <p className="mt-1 text-[11px] text-muted">
              {t('invoice.number')}: <span dir="ltr">{invoiceNumber}</span>
            </p>
            <p className="text-[11px] text-muted">
              {t('invoice.date')}: {date(order.createdAt)}
            </p>
            <p className="text-[11px] text-muted">
              {t('invoice.order')}: <span dir="ltr">{order.number}</span>
            </p>
          </div>
          <div className="text-[11px] leading-relaxed text-muted">
            <p className="font-semibold text-plum">{t('invoice.seller')}</p>
            <p>{seller.legalName || t('legal.notSet')}</p>
            {seller.registrationNumber ? (
              <p>
                {t('invoice.registration')}: <span dir="ltr">{seller.registrationNumber}</span>
              </p>
            ) : null}
            {seller.economicCode ? (
              <p>
                {t('invoice.economicCode')}: <span dir="ltr">{seller.economicCode}</span>
              </p>
            ) : null}
            {seller.address ? <p className="max-w-[16rem]">{seller.address}</p> : null}
            {seller.phone ? (
              <p dir="ltr">
                {t('invoice.phone')}: {seller.phone}
              </p>
            ) : null}
          </div>
        </header>

        <section className="mt-5">
          <h2 className="text-[11px] font-semibold text-plum">{t('invoice.buyer')}</h2>
          <p className="mt-1 text-[12px] leading-relaxed text-ink/80">
            {order.address.recipient}
            <br />
            {[pick(order.address.province), pick(order.address.city), order.address.full, order.address.unit]
              .filter(Boolean)
              .join('، ')}
            <br />
            <span dir="ltr">{order.address.mobile}</span>
            {order.address.postal ? (
              <>
                {' '}
                · <span dir="ltr">{order.address.postal}</span>
              </>
            ) : null}
          </p>
        </section>

        <table className="mt-6 w-full text-start text-[12px]">
          <thead>
            <tr className="border-y border-blush-deep/70 text-[11px] text-muted">
              <th scope="col" className="py-2 text-start font-medium">
                {t('invoice.item')}
              </th>
              <th scope="col" className="py-2 text-center font-medium">
                {t('invoice.qty')}
              </th>
              <th scope="col" className="py-2 text-end font-medium">
                {t('invoice.unitPrice')}
              </th>
              <th scope="col" className="py-2 text-end font-medium">
                {t('invoice.lineTotal')}
              </th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-blush-deep/40">
                <td className="py-2.5 pe-2 text-ink">{pick(item.name)}</td>
                <td className="py-2.5 text-center text-muted">{num(item.qty)}</td>
                <td className="py-2.5 text-end text-muted">{money(item.price)}</td>
                <td className="py-2.5 text-end font-medium text-ink">
                  {money(item.price * item.qty)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="mt-4 ms-auto max-w-xs space-y-1.5 text-[12px]">
          <div className="flex justify-between">
            <dt className="text-muted">{t('invoice.subtotal')}</dt>
            <dd className="text-ink">{money(order.totals.subtotal)}</dd>
          </div>
          {order.totals.discount > 0 ? (
            <div className="flex justify-between text-success">
              <dt>{t('invoice.discount')}</dt>
              <dd>−{money(order.totals.discount)}</dd>
            </div>
          ) : null}
          <div className="flex justify-between">
            <dt className="text-muted">{t('invoice.shipping')}</dt>
            <dd className="text-ink">
              {order.totals.shipping === 0 ? t('cart.shippingFree') : money(order.totals.shipping)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-blush-deep/70 pt-1.5">
            <dt className="text-muted">{t('vat.line', { rate: num(vat.rate) })}</dt>
            <dd className="text-ink">{money(vat.vat)}</dd>
          </div>
          <div className="flex items-baseline justify-between border-t border-blush-deep/70 pt-2">
            <dt className="text-sm text-plum">{t('invoice.total')}</dt>
            <dd className="font-serif text-lg font-bold text-ink">{money(order.totals.total)}</dd>
          </div>
        </dl>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-blush-deep/70 pt-4 text-[10px] text-muted">
          <span>{t('invoice.thanks')}</span>
          <span>
            {t('invoice.status')}: {t(`track.${order.status === 'pending' ? 'placed' : order.status}`)}
          </span>
        </footer>
      </article>
    </div>
  );
}
