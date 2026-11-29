import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Heart, ShieldCheck, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCompliance } from '../context/ComplianceContext';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import { vatBreakdown } from '../lib/compliance';
import { QuantityStepper } from '../components/ui';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

function EmptyCart() {
  const { t } = useLocale();
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-0 -m-6 rounded-full bg-blush/60 blur-xl"
        />
        <span className="relative grid h-24 w-24 place-items-center rounded-full bg-white text-brand shadow-soft ring-1 ring-blush-deep">
          <ShoppingBag className="h-9 w-9" aria-hidden="true" />
        </span>
      </div>
      <h2 className="mt-6 font-serif text-xl text-plum">{t('cart.empty.title')}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{t('cart.empty.copy')}</p>
      <Link to="/shop" className="btn-primary mt-6">
        {t('cart.empty.cta')}
      </Link>
    </div>
  );
}

export default function CartPage() {
  const {
    items,
    count,
    subtotal,
    discount,
    shipping,
    total,
    coupon,
    applyCoupon,
    removeCoupon,
    setQty,
    remove,
    saveForLater,
    savedProducts,
    moveToCart,
    removeSaved,
    freeShippingRemaining,
    freeShippingProgress,
    freeGift,
    freeGiftRemaining,
  } = useCart();
  const { t, money, pick, num } = useLocale();
  const { settings } = useCompliance();
  const { toast } = useToast();
  const vat = vatBreakdown(total, settings);

  const [code, setCode] = useState('');
  const [couponError, setCouponError] = useState(false);

  const submitCoupon = (event) => {
    event.preventDefault();
    if (!code.trim()) return;
    if (applyCoupon(code)) {
      setCode('');
      setCouponError(false);
      toast(t('toast.couponApplied'));
    } else {
      setCouponError(true);
      window.setTimeout(() => setCouponError(false), 600);
    }
  };

  const inCart = new Set(items.map((item) => item.id));
  const suggestions = products
    .filter((product) => !inCart.has(product.id))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-shell px-5 pb-44 pt-6 sm:px-8 sm:pt-8 lg:px-10 lg:pb-16">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="font-serif text-2xl text-plum sm:text-3xl">{t('cart.title')}</h1>
        {items.length ? (
          <p className="text-[12px] text-muted">{t('cart.itemsCount', { count: num(count) })}</p>
        ) : null}
      </header>

      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <div className="space-y-5">
            {/* Free-shipping progress */}
            <div className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60">
              <div className="flex items-center gap-2 text-[12px] text-plum">
                <Truck className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <p>
                  {freeShippingRemaining > 0
                    ? t('cart.freeShipRemaining', { amount: money(freeShippingRemaining) })
                    : t('cart.freeShipDone')}
                </p>
              </div>
              <div
                className="mt-2.5 h-2 overflow-hidden rounded-full bg-blush"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(freeShippingProgress * 100)}
              >
                <div
                  className="h-full rounded-full bg-brand transition-all duration-500"
                  style={{ width: `${Math.round(freeShippingProgress * 100)}%` }}
                />
              </div>
            </div>

            {/* Free gift */}
            <div
              className={`flex items-start gap-2.5 rounded-xl p-4 text-[12px] ring-1 ${
                freeGift
                  ? 'bg-success/5 text-success ring-success/20'
                  : 'bg-blush/50 text-plum ring-blush-deep/60'
              }`}
            >
              <Gift className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <p>
                {freeGift
                  ? t('cart.freeGift')
                  : t('cart.freeGiftRemaining', { amount: money(freeGiftRemaining) })}
              </p>
            </div>

            <ul className="divide-y divide-blush-deep/60 overflow-hidden rounded-xl bg-white ring-1 ring-blush-deep/60">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 p-3.5 sm:gap-4 sm:p-4">
                  <Link
                    to={`/product/${item.id}`}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-blush"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.alt)}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${item.id}`}
                          className="text-[13px] font-medium leading-snug text-ink hover:text-brand sm:text-sm"
                        >
                          {pick(item.name)}
                        </Link>
                        <p className="mt-0.5 text-[11px] text-muted">{t(item.catKey)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          remove(item.id);
                          toast(t('toast.removed', { name: pick(item.name) }), 'default');
                        }}
                        aria-label={`${t('cart.remove')} ${pick(item.name)}`}
                        className="shrink-0 rounded-lg p-1.5 text-muted transition hover:bg-error/10 hover:text-error"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <p className="mt-1 text-[12px] text-muted">{money(item.price)}</p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                      <QuantityStepper
                        value={item.qty}
                        max={item.stock ?? 99}
                        onChange={(next) => setQty(item.id, next)}
                      />
                      <span className="text-[13px] font-semibold text-ink sm:text-sm">
                        {money(item.price * item.qty)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        saveForLater(item.id);
                        toast(t('toast.saved', { name: pick(item.name) }), 'default');
                      }}
                      className="mt-2 inline-flex w-fit items-center gap-1 text-[11px] text-brand transition hover:underline"
                    >
                      <Heart className="h-3 w-3" aria-hidden="true" />
                      {t('cart.saveForLater')}
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            {savedProducts.length ? (
              <div className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60">
                <h2 className="text-[13px] font-semibold text-plum">{t('cart.savedForLater')}</h2>
                <ul className="mt-3 space-y-3">
                  {savedProducts.map((item) => (
                    <li key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={pick(item.alt)}
                        loading="lazy"
                        className="h-14 w-11 rounded-md object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] text-ink">{pick(item.name)}</p>
                        <p className="text-[11px] text-muted">{money(item.price)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => moveToCart(item.id)}
                        className="rounded-lg border border-blush-deep px-2.5 py-1.5 text-[11px] text-plum transition hover:bg-blush"
                      >
                        {t('cart.moveToCart')}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSaved(item.id)}
                        aria-label={`${t('cart.remove')} ${pick(item.name)}`}
                        className="rounded-lg p-1.5 text-muted transition hover:text-error"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {suggestions.length ? (
              <section aria-labelledby="routine-heading" className="pt-2">
                <h2 id="routine-heading" className="font-serif text-lg text-plum">
                  {t('cart.completeRoutine')}
                </h2>
                <p className="mt-1 text-[12px] text-muted">{t('cart.completeRoutineCopy')}</p>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {suggestions.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="rounded-xl bg-white p-5 ring-1 ring-blush-deep/60 lg:sticky lg:top-24">
            <h2 className="font-serif text-lg text-plum">{t('cart.summary')}</h2>

            <dl className="mt-4 space-y-2.5 text-[13px]">
              <div className="flex items-center justify-between">
                <dt className="text-muted">{t('cart.subtotal')}</dt>
                <dd className="font-medium text-ink">{money(subtotal)}</dd>
              </div>
              {discount > 0 ? (
                <div className="flex items-center justify-between text-success">
                  <dt>{t('cart.discount')}</dt>
                  <dd className="font-medium">−{money(discount)}</dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between">
                <dt className="text-muted">{t('cart.shipping')}</dt>
                <dd className="font-medium text-ink">
                  {shipping === 0 ? t('cart.shippingFree') : money(shipping)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted">{t('vat.line', { rate: num(vat.rate) })}</dt>
                <dd className="font-medium text-ink">{money(vat.vat)}</dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-blush-deep/70 pt-4">
              <form onSubmit={submitCoupon} className="space-y-2">
                <label htmlFor="coupon" className="flex items-center gap-1.5 text-[12px] text-plum">
                  <Tag className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {t('cart.coupon')}
                </label>
                {coupon ? (
                  <div className="flex items-center justify-between rounded-lg bg-success/10 px-3 py-2 text-[12px] text-success">
                    <span>{t('cart.couponSuccess', { code: coupon })}</span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      aria-label={t('cart.couponRemove')}
                      className="rounded p-0.5 hover:bg-success/15"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className={`flex gap-2 ${couponError ? 'animate-shake' : ''}`}>
                    <input
                      id="coupon"
                      type="text"
                      value={code}
                      onChange={(event) => setCode(event.target.value)}
                      placeholder={t('cart.couponPlaceholder')}
                      dir="ltr"
                      aria-invalid={couponError}
                      aria-describedby={couponError ? 'coupon-error' : undefined}
                      className={`field py-2.5 text-[12px] ${couponError ? 'field-invalid' : ''}`}
                    />
                    <button type="submit" className="btn-ghost shrink-0 px-4 py-2.5 text-[12px]">
                      {t('cart.couponApply')}
                    </button>
                  </div>
                )}
                {couponError ? (
                  <p id="coupon-error" role="alert" className="text-[11px] text-error">
                    {t('cart.couponInvalid')}
                  </p>
                ) : null}
              </form>
            </div>

            <div className="mt-4 flex items-baseline justify-between border-t border-blush-deep/70 pt-4">
              <span className="text-sm text-plum">{t('cart.total')}</span>
              <span className="font-serif text-lg font-bold text-ink">{money(total)}</span>
            </div>
            <p className="mt-1 text-[10px] text-muted">
              {t('vat.included', { rate: num(vat.rate) })}
            </p>

            <Link to="/checkout" className="btn-primary mt-4 w-full">
              {t('cart.checkout')}
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {t('cart.secure')}
            </p>

            <Link
              to="/shop"
              className="mt-3 block text-center text-[12px] text-brand hover:underline"
            >
              {t('cart.continue')}
            </Link>
          </aside>
        </div>
      )}

      {items.length ? (
        <div className="fixed inset-x-0 bottom-14 z-30 flex items-center justify-between gap-3 border-t border-blush-deep/70 bg-cream/95 px-4 py-3 backdrop-blur-md lg:hidden">
          <div>
            <p className="text-[10px] text-muted">{t('cart.total')}</p>
            <p className="text-sm font-bold text-ink">{money(total)}</p>
          </div>
          <Link to="/checkout" className="btn-primary flex-1 max-w-[14rem] py-3">
            {t('cart.checkout')}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
