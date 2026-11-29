import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { useLocale } from '../i18n/LocaleContext';
import { accentFor } from '../lib/accents';
import { honestCompareAt } from '../data/priceHistory';
import { useTilt } from './effects/useTilt';
import { StarRating } from './ui';

const BURST_DOTS = [0, 1, 2, 3, 4, 5];

export default function ProductCard({ product }) {
  const { t, money, pick, num } = useLocale();
  const { add } = useCart();
  const { toast } = useToast();
  const { has, toggle } = useWishlist();
  const [added, setAdded] = useState(false);
  const [burst, setBurst] = useState(0);
  const timer = useRef(null);
  const tilt = useTilt(10);
  const accent = accentFor(product.catKey);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wished = has(product.id);
  const soldOut = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const name = pick(product.name);

  const handleAdd = (event) => {
    if (soldOut) return;
    add(product, 1, event.currentTarget);
    toast(t('toast.added', { name }));
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1400);
  };

  const handleWish = () => {
    const next = !wished;
    toggle(product.id);
    if (next) setBurst((value) => value + 1);
    toast(
      t(next ? 'toast.wishlistAdded' : 'toast.wishlistRemoved', { name }),
      next ? 'success' : 'default',
    );
  };

  return (
    <article className="group flex h-full flex-col">
      <div
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className="gradient-border relative overflow-hidden rounded-xl bg-blush ring-1 ring-blush-deep/50 transition-[box-shadow,transform] duration-300 hover:shadow-[0_24px_46px_-20px_var(--accent)]"
        style={{ '--accent': accent.hex }}
      >
        <Link to={`/product/${product.id}`} className="block" tabIndex={-1} aria-hidden="true">
          <img
            src={product.image}
            alt={pick(product.alt)}
            width={600}
            height={750}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.08]"
          />
        </Link>

        <span aria-hidden="true" className="tilt-gloss" />

        {product.badge ? (
          <span
            className="absolute start-2.5 top-2.5 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold sm:start-3 sm:top-3"
            style={{ color: accent.hex }}
          >
            {pick(product.badge)}
          </span>
        ) : null}

        <button
          type="button"
          onClick={handleWish}
          aria-pressed={wished}
          aria-label={t(wished ? 'product.wishlistRemove' : 'product.wishlistAdd', { name })}
          className="absolute end-2.5 top-2.5 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand sm:end-3 sm:top-3"
        >
          <Heart
            className={`h-4 w-4 transition duration-200 ${wished ? 'fill-brand text-brand' : ''}`}
            aria-hidden="true"
          />
          {burst ? (
            <span key={burst} aria-hidden="true" className="heart-burst">
              {BURST_DOTS.map((dot) => (
                <i key={dot} style={{ '--a': `${dot * 60}deg` }} />
              ))}
            </span>
          ) : null}
        </button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[10px] font-medium text-muted">{t(product.catKey)}</p>
        <h3 className="mt-1 font-serif text-[14px] leading-snug text-ink transition duration-200 group-hover:text-brand-dark sm:text-[16px]">
          <Link to={`/product/${product.id}`}>{name}</Link>
        </h3>

        <div className="mt-1.5">
          <StarRating rating={product.rating} count={product.reviews} />
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-sm font-semibold text-ink sm:text-base">{money(product.price)}</p>
          {honestCompareAt(product) ? (
            <p className="text-[11px] text-muted line-through" title={t('product.compareAtNote')}>
              {money(honestCompareAt(product))}
            </p>
          ) : null}
        </div>

        {lowStock ? (
          <p className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-medium text-brand-dark">
            {t('product.lowStock', { count: num(product.stock) })}
          </p>
        ) : null}

        <div className="mt-auto pt-3.5">
          <button
            type="button"
            onClick={handleAdd}
            disabled={soldOut}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2.5 text-[11px] font-semibold text-white transition duration-200 hover:bg-brand-dark active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-muted/40 sm:py-3 sm:text-[12px]"
          >
            {soldOut ? (
              t('product.outOfStock')
            ) : added ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {t('product.added')}
              </>
            ) : (
              t('product.addToCart')
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
