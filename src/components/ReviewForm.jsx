import { useState } from 'react';
import { Camera, CheckCircle2, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import { addUserReview } from '../lib/compliance';
import { readOrders } from '../lib/orders';
import { reencodeImage, sanitizeMultiline, validateImage } from '../lib/security';
import { Spinner } from './ui';

/** Reviews are limited to verified buyers and photos are re-encoded before storage. */
export default function ReviewForm({ productId, onSubmitted }) {
  const { user, openLogin } = useAuth();
  const { toast } = useToast();
  const { t, num } = useLocale();

  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const verified = Boolean(
    user &&
      readOrders().some(
        (order) =>
          order.status !== 'cancelled' &&
          (order.userId === user.id || order.userEmail === user.email) &&
          order.items?.some((item) => item.id === productId),
      ),
  );

  if (!user) {
    return (
      <div className="mt-6 rounded-xl border border-blush-deep/60 bg-white p-4 text-center text-[12px] text-muted">
        {t('product.reviewLogin')}{' '}
        <button
          type="button"
          onClick={() => openLogin('signin')}
          className="font-medium text-brand hover:underline"
        >
          {t('auth.signIn')}
        </button>
      </div>
    );
  }

  if (!verified) {
    return (
      <p className="mt-6 rounded-xl border border-blush-deep/60 bg-white p-4 text-center text-[12px] text-muted">
        {t('product.reviewOnlyBuyers')}
      </p>
    );
  }

  if (done) {
    return (
      <p className="mt-6 flex items-center gap-2 rounded-xl bg-success/10 p-4 text-[12px] text-success">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {t('product.reviewPending')}
      </p>
    );
  }

  const pickPhoto = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const check = validateImage(file);
    if (!check.ok) {
      setError(t(check.error));
      return;
    }
    try {
      setBusy(true);
      const encoded = await reencodeImage(file);
      setPhoto(encoded);
      setError('');
    } catch {
      setError(t('security.upload.decode'));
    } finally {
      setBusy(false);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const clean = sanitizeMultiline(text, 1200);
    if (clean.length < 10) {
      setError(t('common.requiredField'));
      return;
    }
    addUserReview({
      productId,
      userId: user.id,
      author: { fa: user.name, en: user.name },
      rating,
      text: { fa: clean, en: clean },
      photos: photo ? [photo] : [],
      verified: true,
    });
    setDone(true);
    toast(t('product.reviewSuccess'));
    onSubmitted?.();
  };

  return (
    <form
      onSubmit={submit}
      className="mt-6 rounded-xl border border-blush-deep/60 bg-white p-4 sm:p-5"
      noValidate
    >
      <h3 className="font-serif text-base text-plum">{t('product.reviewWrite')}</h3>

      <fieldset className="mt-3">
        <legend className="text-[11px] text-muted">{t('product.reviewRating')}</legend>
        <div className="mt-1 flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${num(value)} / ${num(5)}`}
              aria-pressed={rating === value}
              className="grid h-9 w-9 place-items-center rounded-lg transition hover:bg-blush"
            >
              <Star
                className={`h-5 w-5 ${value <= rating ? 'fill-brand text-brand' : 'text-blush-deep'}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </fieldset>

      <label htmlFor="review-text" className="mt-3 block text-[11px] text-muted">
        {t('product.reviewText')}
      </label>
      <textarea
        id="review-text"
        rows={4}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setError('');
        }}
        className="field mt-1 resize-y"
        aria-invalid={Boolean(error)}
      />

      <div className="mt-3">
        <label
          htmlFor="review-photo"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-blush-deep px-3 py-2 text-[11px] text-plum transition hover:bg-blush"
        >
          {busy ? <Spinner className="h-3.5 w-3.5" /> : <Camera className="h-3.5 w-3.5" aria-hidden="true" />}
          {t('product.reviewPhoto')}
        </label>
        <input
          id="review-photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={pickPhoto}
          className="sr-only"
        />
        <p className="mt-1 text-[10px] leading-relaxed text-muted">{t('product.reviewPhotoHint')}</p>
        {photo ? (
          <img
            src={photo}
            alt={t('product.reviewPhoto')}
            className="mt-2 h-16 w-16 rounded-lg object-cover ring-1 ring-blush-deep"
          />
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="mt-2 text-[11px] text-error">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={busy} className="btn-primary mt-4 w-full sm:w-auto">
        {t('product.reviewSubmit')}
      </button>
    </form>
  );
}
