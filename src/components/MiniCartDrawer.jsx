import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLocale } from '../i18n/LocaleContext';
import { QuantityStepper } from './ui';

export default function MiniCartDrawer() {
  const { isOpen, closeCart, items, subtotal, count, setQty, remove } = useCart();
  const { t, money, pick, num } = useLocale();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeCart]);

  return (
    <div
      className={`fixed inset-0 z-[60] ${isOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label={t('miniCart.close')}
        onClick={closeCart}
        className={`absolute inset-0 bg-plum/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t('miniCart.title')}
        className={`absolute inset-y-0 end-0 flex w-full max-w-sm flex-col bg-cream shadow-lift transition-[transform,visibility] duration-300 ease-out ${
          isOpen
            ? 'visible translate-x-0'
            : 'invisible ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-blush-deep/70 px-5 py-4">
          <h2 className="flex items-center gap-2 font-serif text-lg text-plum">
            <ShoppingBag className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('miniCart.title')}
            <span className="text-sm font-normal text-muted">({num(count)})</span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label={t('miniCart.close')}
            className="grid h-9 w-9 place-items-center rounded-full text-plum transition hover:bg-blush"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-blush text-brand">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="text-sm text-muted">{t('miniCart.empty')}</p>
              <Link to="/shop" onClick={closeCart} className="btn-ghost mt-1">
                {t('cart.continue')}
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={closeCart}
                    className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-blush"
                  >
                    <img
                      src={item.image}
                      alt={pick(item.alt)}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={closeCart}
                        className="line-clamp-2 text-[13px] font-medium text-ink hover:text-brand"
                      >
                        {pick(item.name)}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label={`${t('cart.remove')} ${pick(item.name)}`}
                        className="shrink-0 rounded p-1 text-muted transition hover:text-error"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1 text-[12px] text-muted">{money(item.price)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <QuantityStepper
                        value={item.qty}
                        max={item.stock ?? 99}
                        onChange={(next) => setQty(item.id, next)}
                        className="scale-90"
                      />
                      <span className="text-[13px] font-semibold text-ink">
                        {money(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-blush-deep/70 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">{t('miniCart.subtotal')}</span>
              <span className="font-semibold text-ink">{money(subtotal)}</span>
            </div>
            <div className="mt-3 grid gap-2">
              <Link to="/checkout" onClick={closeCart} className="btn-primary w-full">
                {t('miniCart.checkout')}
              </Link>
              <Link to="/cart" onClick={closeCart} className="btn-ghost w-full">
                {t('miniCart.viewCart')}
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
