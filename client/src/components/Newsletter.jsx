import { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribe } from '../api.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('loading');
    try {
      await subscribe(email.trim());
      setStatus('done');
      setEmail('');
    } catch (err) {
      setStatus('idle');
      setError((err.details && err.details.email) || 'Could not sign you up. Please try again.');
    }
  };

  return (
    <div className={`newsletter${compact ? ' newsletter--compact' : ''}`}>
      <form className="newsletter-form" onSubmit={submit} noValidate>
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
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
          placeholder="your@email.com"
          aria-invalid={Boolean(error)}
          aria-describedby="newsletter-note"
        />
        <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
          {status === 'loading' ? 'Signing up…' : 'Subscribe'}
        </button>
      </form>

      {error && <p className="field-error">{error}</p>}
      {status === 'done' && <p className="field-ok">You&apos;re on the list. Welcome to the grid.</p>}

      <p className="tiny muted" id="newsletter-note">
        We store your email only to send RIDEX news and you can unsubscribe at any time. No sharing, no spam. See our{' '}
        <Link to="/privacy">privacy policy</Link>.
      </p>
    </div>
  );
}
