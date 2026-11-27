import { Check } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleContext';

export default function CheckoutStepper({ current }) {
  const { t, num } = useLocale();
  const steps = [t('checkout.step.cart'), t('checkout.step.address'), t('checkout.step.payment')];

  return (
    <ol className="flex items-center justify-center gap-1 sm:gap-3" aria-label={t('checkout.step.address')}>
      {steps.map((label, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={label} className="flex items-center gap-1 sm:gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition ${
                  done
                    ? 'bg-success text-white'
                    : active
                      ? 'bg-brand text-white'
                      : 'bg-blush text-plum/60'
                }`}
                aria-hidden="true"
              >
                {done ? <Check className="h-3.5 w-3.5" /> : num(index + 1)}
              </span>
              <span
                className={`text-[11px] font-medium sm:text-[12px] ${
                  active ? 'text-plum' : done ? 'text-success' : 'text-muted'
                }`}
                aria-current={active ? 'step' : undefined}
              >
                {label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className={`h-px w-5 sm:w-10 ${done ? 'bg-success/50' : 'bg-blush-deep'}`}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
