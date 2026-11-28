import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { useAurel } from '../../store';
import { num } from '../../i18n';
import Device from '../../components/Device';
import { PearlButton } from '../../components/ui';

export default function Verify({ onNext }) {
  const { t, lang, draft, toast } = useAurel();
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(30);
  const inputs = useRef([]);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const focus = (index) => inputs.current[index]?.focus();

  const write = (index, value) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    setDigits((current) => {
      const next = [...current];
      next[index] = clean;
      return next;
    });
    setError('');
    if (clean && index < 5) focus(index + 1);
  };

  const onKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault();
      focus(index - 1);
    }
    if (event.key === 'ArrowLeft' && index > 0) focus(index - 1);
    if (event.key === 'ArrowRight' && index < 5) focus(index + 1);
  };

  const onPaste = (event) => {
    const text = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!text) return;
    event.preventDefault();
    const next = ['', '', '', '', '', ''];
    text.split('').forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    setError('');
    focus(Math.min(5, text.length));
  };

  const complete = digits.every(Boolean);

  const submit = () => {
    if (!complete) {
      setError(t('verify.err'));
      return;
    }
    setStatus('checking');
    setTimeout(() => {
      setStatus('done');
      setTimeout(onNext, 1100);
    }, 650);
  };

  const resend = () => {
    setSeconds(30);
    setDigits(['', '', '', '', '', '']);
    setStatus('idle');
    setError('');
    toast(t('verify.resent'));
    focus(0);
  };

  return (
    <div className="step">
      <div className="step-scroll">
        <div className="verify-device">
          <Device color={draft.order.color} size={0.5} pulse={status === 'done'} parallax={false} />
        </div>

        <div className="step-head">
          <p className="eyebrow">{t('steps.verify')}</p>
          <h1 className="title">{t('verify.title')}</h1>
          <p className="sub">{t('verify.sub', { email: draft.account.email })}</p>
        </div>

        <div className="code-row" role="group" aria-label={t('verify.codeGroup')} dir="ltr">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(node) => {
                inputs.current[index] = node;
              }}
              className="code-box"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              value={digit}
              disabled={status !== 'idle'}
              onChange={(event) => write(index, event.target.value)}
              onKeyDown={(event) => onKeyDown(index, event)}
              onPaste={index === 0 ? onPaste : undefined}
              aria-label={t('verify.codeAria', { n: num(index + 1, lang) })}
            />
          ))}
        </div>

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        {status === 'done' && (
          <p className="verified" role="status">
            <Check size={16} strokeWidth={2.6} aria-hidden="true" />
            {t('verify.done')}
          </p>
        )}

        <div className="resend">
          {seconds > 0 ? (
            <p className="muted small">{t('verify.resendIn', { s: num(seconds, lang) })}</p>
          ) : (
            <button type="button" className="text-link press" onClick={resend}>
              {t('verify.resend')}
            </button>
          )}
        </div>
      </div>

      <div className="step-footer">
        <PearlButton
          onClick={submit}
          loading={status === 'checking'}
          disabled={!complete || status !== 'idle'}
        >
          {status === 'checking' ? t('verify.checking') : t('verify.submit')}
        </PearlButton>
      </div>
    </div>
  );
}
