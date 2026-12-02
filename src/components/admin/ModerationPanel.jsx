import { useState } from 'react';
import { Check, Flag, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import {
  logAudit,
  readReviewReports,
  readUserReviews,
  resolveReviewReport,
  setReviewStatus,
} from '../../lib/compliance';
import { StarRating } from '../ui';

export default function ModerationPanel() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, pick, date } = useLocale();
  const [tick, setTick] = useState(0);

  const pending = readUserReviews().filter((review) => review.status === 'pending');
  const reports = readReviewReports().filter((report) => report.status === 'open');

  const decide = (review, status) => {
    setReviewStatus(review.id, status);
    logAudit({ actor: user, action: 'review.moderated', detail: `${review.id}:${status}` });
    setTick((value) => value + 1);
    toast(t('admin.saved'));
  };

  const resolve = (report) => {
    resolveReviewReport(report.id);
    logAudit({ actor: user, action: 'review.report.resolved', detail: report.id });
    setTick((value) => value + 1);
    toast(t('admin.saved'));
  };

  return (
    <div className="space-y-4" data-tick={tick}>
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.reviewsPending')}</h2>
        {pending.length ? (
          <ul className="mt-3 space-y-3">
            {pending.map((review) => (
              <li key={review.id} className="rounded-xl bg-blush/30 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-plum">{pick(review.author)}</p>
                  <StarRating rating={review.rating} size="h-3 w-3" />
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/80">{pick(review.text)}</p>
                {review.photos?.length ? (
                  <p className="mt-1 text-[10px] text-muted">
                    {review.photos.length} photo(s)
                  </p>
                ) : null}
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => decide(review, 'approved')}
                    className="inline-flex items-center gap-1 rounded-lg bg-success px-3 py-1.5 text-[11px] font-medium text-white transition hover:bg-success/90"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('admin.approve')}
                  </button>
                  <button
                    type="button"
                    onClick={() => decide(review, 'rejected')}
                    className="inline-flex items-center gap-1 rounded-lg border border-blush-deep px-3 py-1.5 text-[11px] text-plum transition hover:bg-blush"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    {t('admin.reject')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12px] text-muted">{t('admin.noPending')}</p>
        )}
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.reviewsReports')}</h2>
        {reports.length ? (
          <ul className="mt-3 space-y-2.5">
            {reports.map((report) => (
              <li key={report.id} className="rounded-xl bg-blush/30 p-3 text-[11px]">
                <p className="flex items-center gap-1.5 font-medium text-plum">
                  <Flag className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {report.reason}
                </p>
                <p className="mt-1 text-muted">
                  {report.productId} · {date(report.createdAt)}
                </p>
                {report.note ? <p className="mt-1 text-ink/75">{report.note}</p> : null}
                <button
                  type="button"
                  onClick={() => resolve(report)}
                  className="mt-2 rounded-lg border border-blush-deep px-2.5 py-1 text-[10px] text-plum transition hover:bg-blush"
                >
                  {t('admin.resolve')}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12px] text-muted">{t('admin.noReports')}</p>
        )}
      </section>
    </div>
  );
}
