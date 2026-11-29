import { FieldError } from './ui';

/** An opt-in checkbox that is never pre-checked and always explained in text. */
export default function ConsentCheckbox({
  id,
  checked,
  onChange,
  error,
  children,
  className = '',
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-white p-4 text-[12px] leading-relaxed text-plum ring-1 ring-blush-deep/60"
      >
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-blush-deep text-brand focus:ring-brand/30"
        />
        <span>{children}</span>
      </label>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
