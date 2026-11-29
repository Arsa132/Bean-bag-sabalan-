import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Leaf, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import ConsentCheckbox from './ConsentCheckbox';
import { FieldError, Spinner } from './ui';

const emptyForm = { name: '', mobile: '', email: '', password: '', identifier: '' };

export default function LoginModal() {
  const { loginOpen, loginTab, setLoginTab, closeLogin, signIn, signUp, signInWithGoogle } =
    useAuth();
  const { toast } = useToast();
  const { t } = useLocale();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [lockMinutes, setLockMinutes] = useState(0);
  const firstField = useRef(null);

  useEffect(() => {
    if (!loginOpen) return undefined;
    setErrors({});
    setLoading(false);
    setShowPassword(false);
    setAccepted(false);
    setLockMinutes(0);
    const timer = window.setTimeout(() => firstField.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [loginOpen, loginTab]);

  useEffect(() => {
    if (!loginOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') closeLogin();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [loginOpen, closeLogin]);

  if (!loginOpen) return null;

  const set = (field) => (event) => {
    const { value } = event.target;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  };

  const finish = (result) => {
    if (!result.ok) {
      setErrors(result.errors ?? { form: 'auth.err.credentials' });
      setLockMinutes(result.retryMs ? Math.ceil(result.retryMs / 60000) : 0);
      return;
    }
    toast(t('toast.loggedIn', { name: result.user.name }));
  };

  const withLoading = async (action) => {
    setLoading(true);
    setErrors({});
    await new Promise((resolve) => window.setTimeout(resolve, 550));
    const result = action();
    setLoading(false);
    finish(result);
  };

  const submit = (event) => {
    event.preventDefault();
    if (loading) return;
    if (loginTab === 'signin') {
      withLoading(() => signIn({ identifier: form.identifier, password: form.password }));
    } else {
      withLoading(() =>
        signUp({
          name: form.name,
          mobile: form.mobile,
          email: form.email,
          password: form.password,
          acceptedTerms: accepted,
        }),
      );
    }
  };

  const google = async () => {
    if (loading) return;
    setLoading(true);
    const result = await signInWithGoogle();
    setLoading(false);
    if (result.ok) toast(t('toast.loggedIn', { name: result.user.name }));
  };

  const fieldClass = (field) => `field ${errors[field] ? 'field-invalid' : ''}`;
  const errorFor = (field) => (errors[field] ? t(errors[field]) : '');

  return (
    <div className="fixed inset-0 z-[65] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label={t('auth.close')}
        onClick={closeLogin}
        className="absolute inset-0 bg-plum/45 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="relative z-10 max-h-[92vh] w-full max-w-md animate-pop-in overflow-y-auto rounded-t-2xl bg-cream p-6 shadow-lift sm:rounded-2xl sm:p-7"
      >
        <button
          type="button"
          onClick={closeLogin}
          aria-label={t('auth.close')}
          className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full text-plum transition hover:bg-blush"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-blush text-brand">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2 id="auth-title" className="mt-3 font-serif text-xl text-plum">
            {t('auth.title')}
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{t('auth.subtitle')}</p>
        </div>

        <div
          role="tablist"
          aria-label={t('auth.signIn')}
          className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-blush/70 p-1"
        >
          {[
            { id: 'signin', label: t('auth.signIn') },
            { id: 'signup', label: t('auth.signUp') },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={loginTab === tab.id}
              onClick={() => setLoginTab(tab.id)}
              className={`rounded-lg py-2.5 text-[13px] font-semibold transition duration-200 ${
                loginTab === tab.id
                  ? 'bg-white text-plum shadow-card'
                  : 'text-plum/60 hover:text-plum'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3.5" noValidate>
          {errors.form ? (
            <p role="alert" className="rounded-lg bg-error/10 px-3 py-2 text-xs text-error">
              {t(errors.form)}
              {lockMinutes ? ` ${t('security.lockedFor', { minutes: lockMinutes })}` : ''}
            </p>
          ) : null}

          {loginTab === 'signup' ? (
            <div>
              <label htmlFor="auth-name" className="mb-1.5 block text-[12px] font-medium text-plum">
                {t('auth.name')}
              </label>
              <input
                ref={firstField}
                id="auth-name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={set('name')}
                placeholder={t('auth.namePlaceholder')}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'auth-name-error' : undefined}
                className={fieldClass('name')}
              />
              <FieldError id="auth-name-error" message={errorFor('name')} />
            </div>
          ) : null}

          {loginTab === 'signup' ? (
            <div>
              <label
                htmlFor="auth-mobile"
                className="mb-1.5 block text-[12px] font-medium text-plum"
              >
                {t('auth.mobile')}
              </label>
              <input
                id="auth-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                dir="ltr"
                value={form.mobile}
                onChange={set('mobile')}
                placeholder={t('auth.mobilePlaceholder')}
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? 'auth-mobile-error' : undefined}
                className={`${fieldClass('mobile')} text-start`}
              />
              <FieldError id="auth-mobile-error" message={errorFor('mobile')} />
            </div>
          ) : (
            <div>
              <label
                htmlFor="auth-identifier"
                className="mb-1.5 block text-[12px] font-medium text-plum"
              >
                {t('auth.identifier')}
              </label>
              <input
                ref={firstField}
                id="auth-identifier"
                type="text"
                autoComplete="username"
                value={form.identifier}
                onChange={set('identifier')}
                placeholder={t('auth.identifierPlaceholder')}
                aria-invalid={Boolean(errors.identifier)}
                aria-describedby={errors.identifier ? 'auth-identifier-error' : undefined}
                className={fieldClass('identifier')}
              />
              <FieldError id="auth-identifier-error" message={errorFor('identifier')} />
            </div>
          )}

          {loginTab === 'signup' ? (
            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-[12px] font-medium text-plum">
                {t('auth.email')}
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                dir="ltr"
                value={form.email}
                onChange={set('email')}
                placeholder={t('auth.emailPlaceholder')}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'auth-email-error' : undefined}
                className={`${fieldClass('email')} text-start`}
              />
              <FieldError id="auth-email-error" message={errorFor('email')} />
            </div>
          ) : null}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="auth-password" className="block text-[12px] font-medium text-plum">
                {t('auth.password')}
              </label>
              {loginTab === 'signin' ? (
                <button
                  type="button"
                  onClick={() => toast(t('auth.forgotToast'))}
                  className="text-[11px] text-brand hover:underline"
                >
                  {t('auth.forgot')}
                </button>
              ) : null}
            </div>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={loginTab === 'signin' ? 'current-password' : 'new-password'}
                dir="ltr"
                value={form.password}
                onChange={set('password')}
                placeholder={t('auth.passwordPlaceholder')}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'auth-password-error' : undefined}
                className={`${fieldClass('password')} pe-11 text-start`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}
                aria-pressed={showPassword}
                className="absolute end-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:text-plum"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <FieldError id="auth-password-error" message={errorFor('password')} />
            {loginTab === 'signup' ? (
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                {t('security.passwordRules')}
              </p>
            ) : null}
          </div>

          {loginTab === 'signup' ? (
            <ConsentCheckbox
              id="auth-consent"
              checked={accepted}
              onChange={(value) => {
                setAccepted(value);
                if (value) setErrors((current) => ({ ...current, consent: undefined }));
              }}
              error={errors.consent ? t(errors.consent) : ''}
            >
              {t('consent.acceptPrefix')}{' '}
              <Link
                to="/legal/terms"
                target="_blank"
                onClick={(event) => event.stopPropagation()}
                className="text-brand underline underline-offset-2"
              >
                {t('consent.terms')}
              </Link>{' '}
              {t('consent.and')}{' '}
              <Link
                to="/legal/privacy"
                target="_blank"
                onClick={(event) => event.stopPropagation()}
                className="text-brand underline underline-offset-2"
              >
                {t('consent.privacy')}
              </Link>{' '}
              {t('consent.acceptSuffix')}
            </ConsentCheckbox>
          ) : null}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? (
              <>
                <Spinner /> {t('auth.loading')}
              </>
            ) : loginTab === 'signin' ? (
              t('auth.submitSignIn')
            ) : (
              t('auth.submitSignUp')
            )}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-blush-deep" />
          <span className="text-[11px] text-muted">{t('auth.or')}</span>
          <span className="h-px flex-1 bg-blush-deep" />
        </div>

        <button
          type="button"
          onClick={google}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-blush-deep bg-white py-3 text-[13px] font-medium text-ink transition hover:bg-blush disabled:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.9-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2a7 7 0 0 1-6.6-4.8H1.4v3.1A12 12 0 0 0 12 24Z"
            />
            <path fill="#FBBC05" d="M5.4 14.5a7.2 7.2 0 0 1 0-4.6V6.8H1.4a12 12 0 0 0 0 10.8l4-3.1Z" />
            <path
              fill="#EA4335"
              d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.8l4 3.1A7 7 0 0 1 12 4.8Z"
            />
          </svg>
          {t('auth.google')}
        </button>

        <button
          type="button"
          onClick={() => setLoginTab(loginTab === 'signin' ? 'signup' : 'signin')}
          className="mt-4 w-full text-center text-[12px] text-brand hover:underline"
        >
          {loginTab === 'signin' ? t('auth.switchToSignUp') : t('auth.switchToSignIn')}
        </button>

        <p className="mt-3 text-center text-[10px] leading-relaxed text-muted/80">
          {t('auth.demoNote')}
        </p>
      </div>
    </div>
  );
}
