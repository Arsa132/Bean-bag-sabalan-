import { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribe } from '../api.js';
import { useI18n } from '../i18n.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default function Newsletter({ compact = false }) {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(t('newsletter.errEmail'));
      return;
    }
    setError('');
    setStatus('loading');
    try {
      await subscribe(email.trim());
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('idle');
      setError(t('newsletter.errGeneric'));
    }
  };

  return (
    <div className={`newsletter${compact ? ' newsletter--compact' : ''}`}>
      <form className="newsletter-form" onSubmit={submit} noValidate>
        <label className="sr-only" htmlFor="newsletter-email">
          {t('checkout.email')}
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError('');
            if (status === 'done') setStatus('idle');
          }}
          placeholder={t('newsletter.placeholder')}
          aria-invalid={Boolean(error)}
          aria-describedby="newsletter-note"
        />
        <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
          {status === 'loading' ? t('newsletter.signing') : t('newsletter.subscribe')}
        </button>
      </form>

      {error && <p className="field-error">{error}</p>}
      {status === 'done' && <p className="field-ok">{t('newsletter.done')}</p>}

      <p className="tiny muted" id="newsletter-note">
        {t('newsletter.note')}
        <Link to="/privacy">{t('newsletter.privacyLink')}</Link>.
      </p>
    </div>
  );
}
