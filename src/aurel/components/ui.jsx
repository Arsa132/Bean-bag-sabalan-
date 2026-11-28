import { useId } from 'react';
import { ArrowLeft, Check, Loader2 } from 'lucide-react';
import { useAurel } from '../store';

export function PearlButton({ children, className = '', loading = false, ...rest }) {
  return (
    <button type="button" className={`btn-pearl press ${className}`} {...rest}>
      {loading && <Loader2 size={17} className="spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
}

export function GhostButton({ children, className = '', ...rest }) {
  return (
    <button type="button" className={`btn-ghost press ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Field({
  label,
  error,
  hint,
  id,
  trailing,
  className = '',
  onFocus,
  ...rest
}) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errorId = `${fieldId}-error`;

  return (
    <div className={`field-wrap ${className}`}>
      {label && (
        <label className="field-label" htmlFor={fieldId}>
          {label}
        </label>
      )}
      <div className={`field-box ${trailing ? 'has-trailing' : ''}`}>
        <input
          id={fieldId}
          className={`field-input ${error ? 'has-error' : ''}`}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? errorId : undefined}
          onFocus={(event) => {
            const node = event.target;
            setTimeout(() => node.scrollIntoView({ block: 'center', behavior: 'smooth' }), 260);
            onFocus?.(event);
          }}
          {...rest}
        />
        {trailing}
      </div>
      {error && (
        <p className="field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
      {hint && !error && <p className="field-hint">{hint}</p>}
    </div>
  );
}

export function Chip({ selected, children, ...rest }) {
  return (
    <button type="button" className={`chip press ${selected ? 'is-on' : ''}`} aria-pressed={selected} {...rest}>
      {children}
    </button>
  );
}

export function Segmented({ value, onChange, options, label }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          className="press"
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="switch press"
      onClick={() => onChange(!checked)}
    >
      <span className="switch-thumb" />
    </button>
  );
}

export function CheckRow({ checked, onChange, children, id }) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <label className="check-row" htmlFor={inputId}>
      <input id={inputId} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="check-box" aria-hidden="true">
        <Check size={14} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </label>
  );
}

export function ProgressLine({ step, total = 4 }) {
  const { t } = useAurel();
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={step}
      aria-label={t('step.aria', { n: step, total })}
    >
      {Array.from({ length: total }).map((_, index) => (
        <span key={index} className={`progress-seg ${index < step ? 'is-on' : ''}`} />
      ))}
    </div>
  );
}

export function LangSwitch() {
  const { state, setLang, t } = useAurel();
  const next = state.lang === 'en' ? 'fa' : 'en';
  return (
    <button type="button" className="lang-btn press" onClick={() => setLang(next)} aria-label={t('lang.aria')}>
      {t('lang.switch')}
    </button>
  );
}

export function BackButton({ onClick }) {
  const { t } = useAurel();
  return (
    <button type="button" className="icon-btn press" onClick={onClick} aria-label={t('common.back')}>
      <ArrowLeft size={20} className="flip-rtl" aria-hidden="true" />
    </button>
  );
}

export function Skeleton({ className = '' }) {
  return <span className={`skeleton ${className}`} aria-hidden="true" />;
}

export function ToastHost() {
  const { toasts } = useAurel();
  return (
    <div className="toast-host" aria-live="polite" aria-atomic="false">
      {toasts.map((item) => (
        <div key={item.id} className="toast" dir="auto">
          {item.message}
        </div>
      ))}
    </div>
  );
}
