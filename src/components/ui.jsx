import { Loader2, Minus, Plus, Star } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import CountUp from './effects/CountUp';

export function Skeleton({ className = '' }) {
  return <span aria-hidden="true" className={`skeleton block rounded-md ${className}`} />;
}

export function Spinner({ className = 'h-4 w-4' }) {
  return <Loader2 className={`${className} animate-spin`} aria-hidden="true" />;
}

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-error">
      {message}
    </p>
  );
}

export function StarRating({ rating, count, size = 'h-3 w-3', className = '' }) {
  const { t, num } = useLocale();
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="flex gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((index) => (
          <Star
            key={index}
            className={`${size} ${
              index < Math.round(rating)
                ? 'fill-brand text-brand'
                : 'fill-blush-deep text-blush-deep'
            }`}
          />
        ))}
      </span>
      {count != null ? (
        <span className="text-[11px] text-muted">
          (<CountUp value={count} />)
        </span>
      ) : null}
      <span className="sr-only">
        {t('product.ratingLabel', { rating: num(rating), count: num(count ?? 0) })}
      </span>
    </span>
  );
}

export function QuantityStepper({ value, onChange, max = 99, label, className = '' }) {
  const { t, num } = useLocale();
  const button =
    'grid h-9 w-9 place-items-center rounded-lg text-plum transition duration-200 hover:bg-blush disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-lg border border-blush-deep bg-white p-0.5 ${className}`}
      role="group"
      aria-label={label || t('product.quantity')}
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
        aria-label={t('product.decrease')}
        className={button}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span className="grid min-w-[2rem] place-items-center overflow-hidden text-sm font-semibold tabular-nums text-ink">
        <span key={value} className="animate-roll">
          {num(value)}
        </span>
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label={t('product.increase')}
        className={button}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
