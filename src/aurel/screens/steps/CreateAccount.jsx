import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useAurel } from '../../store';
import { CheckRow, Field, GhostButton, PearlButton } from '../../components/ui';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function strengthOf(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12 || /[^A-Za-z0-9]/.test(password)) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password)) score += 1;
  return Math.max(1, Math.min(3, score));
}

export default function CreateAccount({ onNext, onSignedIn }) {
  const { t, draft, patchSection, patchDraft, startCreate, toast, signIn } = useAurel();
  const signInMode = draft.mode === 'signin';

  const [form, setForm] = useState(draft.account);
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (key) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const strength = strengthOf(form.password);
  const strengthLabel = ['', t('strength.weak'), t('strength.fair'), t('strength.strong')][strength];

  const submit = (event) => {
    event.preventDefault();
    const next = {};

    if (!signInMode && form.name.trim().length < 2) next.name = t('err.name');
    if (!EMAIL.test(form.email.trim())) next.email = t('err.email');
    if (form.password.length < 8) next.password = t('err.password');
    if (!signInMode && !terms) next.terms = t('err.terms');

    setErrors(next);
    if (Object.keys(next).length) return;

    if (signInMode) {
      setBusy(true);
      setTimeout(() => {
        const result = signIn(form.email);
        setBusy(false);
        if (!result) {
          setErrors({ email: t('signin.notFound') });
          return;
        }
        onSignedIn(result);
      }, 700);
      return;
    }

    patchSection('account', form);
    onNext();
  };

  return (
    <div className="step">
      <div className="step-scroll">
        <div className="step-head">
          <p className="eyebrow">{t('steps.account')}</p>
          <h1 className="title">{signInMode ? t('signin.title') : t('account.title')}</h1>
          <p className="sub">{signInMode ? t('signin.sub') : t('account.sub')}</p>
        </div>

        <form id="account-form" className="form" onSubmit={submit} noValidate>
          {!signInMode && (
            <Field
              label={t('field.name')}
              placeholder={t('field.name.ph')}
              autoComplete="name"
              value={form.name}
              onChange={set('name')}
              error={errors.name}
            />
          )}

          <Field
            label={t('field.email')}
            placeholder={t('field.email.ph')}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            value={form.email}
            onChange={set('email')}
            error={errors.email}
          />

          <Field
            label={t('field.password')}
            placeholder={t('field.password.ph')}
            type={showPassword ? 'text' : 'password'}
            autoComplete={signInMode ? 'current-password' : 'new-password'}
            dir="ltr"
            value={form.password}
            onChange={set('password')}
            error={errors.password}
            trailing={
              <button
                type="button"
                className="field-eye press"
                onClick={() => setShowPassword((current) => !current)}
                aria-label={showPassword ? t('field.hide') : t('field.show')}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />

          {!signInMode && form.password && (
            <div className="strength">
              <div className="strength-bars" aria-hidden="true">
                {[1, 2, 3].map((bar) => (
                  <span key={bar} className={`strength-bar ${bar <= strength ? 'is-on' : ''}`} />
                ))}
              </div>
              <span className="strength-label" aria-live="polite">
                {strengthLabel}
              </span>
            </div>
          )}

          {!signInMode && (
            <>
              <CheckRow checked={terms} onChange={setTerms}>
                {t('account.terms')}
              </CheckRow>
              {errors.terms && (
                <p className="field-error" role="alert">
                  {errors.terms}
                </p>
              )}

              <div className="or">
                <span>{t('account.or')}</span>
              </div>

              <div className="social-row">
                <GhostButton onClick={() => toast(t('toast.social'))}>{t('account.google')}</GhostButton>
                <GhostButton onClick={() => toast(t('toast.social'))}>{t('account.apple')}</GhostButton>
              </div>
            </>
          )}
        </form>
      </div>

      <div className="step-footer">
        <PearlButton type="submit" form="account-form" loading={busy} disabled={busy}>
          {signInMode ? t('signin') : t('account.submit')}
        </PearlButton>
        {signInMode ? (
          <button type="button" className="text-link press" onClick={startCreate}>
            {t('signin.switch')}
          </button>
        ) : (
          <button
            type="button"
            className="text-link press"
            onClick={() => patchDraft({ mode: 'signin' })}
          >
            {t('signin.prompt')}
          </button>
        )}
      </div>
    </div>
  );
}
