import { useEffect, useMemo, useState } from 'react';
import { Flag, ShieldCheck } from 'lucide-react';
import { reviewsFor } from '../data/reviews';
import { reportReview, visibleUserReviews } from '../lib/compliance';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import { Skeleton, StarRating } from './ui';

const REASONS = [
  { id: 'fake', key: 'product.reviewReasonFake' },
  { id: 'abuse', key: 'product.reviewReasonAbuse' },
  { id: 'privacy', key: 'product.reviewReasonPrivacy' },
  { id: 'claim', key: 'product.reviewReasonClaim' },
];

function ReportBox({ review, productId, onDone }) {
  const { t } = useLocale();
  const { toast } = useToast();
  const [reason, setReason] = useState('fake');

  return (
    <div className="mt-2 rounded-lg bg-blush/50 p-2.5">
      <label htmlFor={`report-${review.id}`} className="block text-[10px] text-muted">
        {t('product.reviewReportReason')}
      </label>
      <div className="mt-1 flex flex-wrap items-center gap-1.5">
        <select
          id={`report-${review.id}`}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="rounded-md border border-blush-deep bg-white px-2 py-1 text-[10px] text-plum"
        >
          {REASONS.map((item) => (
            <option key={item.id} value={item.id}>
              {t(item.key)}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            reportReview({ reviewId: review.id, productId, reason: t(REASONS.find((item) => item.id === reason).key) });
            toast(t('product.reviewReportSent'));
            onDone();
          }}
          className="rounded-md bg-brand px-2.5 py-1 text-[10px] font-medium text-white transition hover:bg-brand-dark"
        >
          {t('product.reviewReportSend')}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="rounded-md px-2 py-1 text-[10px] text-muted transition hover:text-plum"
        >
          {t('product.reviewCancel')}
        </button>
      </div>
    </div>
  );
}

export default function ReviewsList({ productId }) {
  const { t, pick, num, date } = useLocale();
  const [loading, setLoading] = useState(true);
  const [reporting, setReporting] = useState(null);

  const list = useMemo(
    () => [...visibleUserReviews(productId), ...reviewsFor(productId)],
    [productId],
  );

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, [productId]);

  const average = list.length
    ? list.reduce((total, review) => total + review.rating, 0) / list.length
    : 0;

  return (
    <section aria-labelledby="reviews-heading" className="scroll-mt-24" id="reviews">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="reviews-heading" className="font-serif text-xl text-plum sm:text-2xl">
          {t('product.reviewsTitle')}
        </h2>
        {list.length ? (
          <div className="flex items-center gap-3 rounded-xl bg-blush/60 px-4 py-2">
            <span className="font-serif text-2xl font-bold text-plum">{num(average.toFixed(1))}</span>
            <div>
              <StarRating rating={average} size="h-3.5 w-3.5" />
              <p className="mt-0.5 text-[11px] text-muted">
                {t('product.reviewsCount', { count: num(list.length) })}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {loading ? (
        <ul className="mt-6 space-y-4" aria-hidden="true">
          {[0, 1].map((index) => (
            <li key={index} className="rounded-xl border border-blush-deep/60 bg-white p-4">
              <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-2.5 w-16" />
                </div>
              </div>
              <div className="mt-3 space-y-2">
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            </li>
          ))}
        </ul>
      ) : list.length === 0 ? (
        <p className="mt-6 rounded-xl border border-blush-deep/60 bg-white p-6 text-center text-sm text-muted">
          {t('product.reviewsEmpty')}
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {list.map((review) => (
            <li
              key={review.id}
              className="rounded-xl border border-blush-deep/60 bg-white p-4 shadow-card/50"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blush text-sm font-bold text-brand">
                  {pick(review.author)?.[0] ?? 'و'}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[13px] font-semibold text-plum">{pick(review.author)}</p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[9px] font-medium text-success">
                        <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                        {t('product.reviewVerified')}
                      </span>
                    </div>
                    <time className="text-[11px] text-muted" dateTime={review.date ?? review.createdAt}>
                      {date(review.date ?? review.createdAt)}
                    </time>
                  </div>
                  <StarRating rating={review.rating} size="h-3 w-3" className="mt-1" />
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/80">
                    {pick(review.text)}
                  </p>

                  {review.photos?.length ? (
                    <ul className="mt-3 flex gap-2">
                      {review.photos.map((photo, index) => (
                        <li key={`${review.id}-${index}`}>
                          <img
                            src={photo}
                            alt={pick({
                              fa: 'تصویر ارسالی مشتری از محصول',
                              en: 'Customer photo of the product',
                            })}
                            loading="lazy"
                            decoding="async"
                            className="h-16 w-16 rounded-lg object-cover ring-1 ring-blush-deep"
                          />
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {reporting === review.id ? (
                    <ReportBox
                      review={review}
                      productId={productId}
                      onDone={() => setReporting(null)}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReporting(review.id)}
                      className="mt-2 inline-flex items-center gap-1 text-[10px] text-muted transition hover:text-error"
                    >
                      <Flag className="h-3 w-3" aria-hidden="true" />
                      {t('product.reviewReport')}
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
