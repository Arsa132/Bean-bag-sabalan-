import { useEffect, useRef, useState } from 'react';
import { Check, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const STARS = [0, 1, 2, 3, 4];

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-xl bg-blush ring-1 ring-blush-deep/50">
        <img
          src={product.image}
          alt={product.alt}
          width={600}
          height={750}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
        />

        {product.badge ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-brand sm:left-3 sm:top-3">
            {product.badge}
          </span>
        ) : null}

        <button
          type="button"
          onClick={() => setWished((value) => !value)}
          aria-pressed={wished}
          aria-label={`${wished ? 'Remove' : 'Add'} ${product.name} ${
            wished ? 'from' : 'to'
          } wishlist`}
          className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-plum shadow-card backdrop-blur transition duration-200 hover:bg-white hover:text-brand sm:right-3 sm:top-3"
        >
          <Heart
            className={`h-4 w-4 transition duration-200 ${wished ? 'fill-brand text-brand' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-muted sm:text-[10px]">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-serif text-[15px] leading-snug text-ink transition duration-200 group-hover:text-brand-dark sm:text-lg">
          {product.name}
        </h3>

        <div className="mt-2 flex items-center gap-1.5">
          <span className="flex gap-0.5" aria-hidden="true">
            {STARS.map((star) => (
              <Star key={star} className="h-3 w-3 fill-brand text-brand" />
            ))}
          </span>
          <span className="text-[11px] text-muted">({product.reviews})</span>
          <span className="sr-only">
            Rated {product.rating} out of 5 from {product.reviews} reviews
          </span>
        </div>

        <p className="mt-2 text-sm font-semibold text-ink sm:text-base">
          ₹{product.price.toLocaleString('en-IN')}
        </p>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition duration-200 hover:bg-brand-dark active:scale-[0.985] sm:py-3 sm:text-[11px]"
          >
            {added ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Added
              </>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>

      <span className="sr-only" role="status">
        {added ? `${product.name} added to bag` : ''}
      </span>
    </article>
  );
}
