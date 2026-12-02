import { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

function remaining(target) {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const seconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}

/**
 * Countdown bound to the real end date of the sale. When the date passes the
 * timer disappears entirely — no resetting or invented scarcity.
 */
export default function SaleCountdown({ endsAt, className = '' }) {
  const { t, num } = useLocale();
  const target = endsAt ? new Date(endsAt).getTime() : NaN;
  const [left, setLeft] = useState(() => (Number.isNaN(target) ? null : remaining(target)));

  useEffect(() => {
    if (Number.isNaN(target)) return undefined;
    const timer = window.setInterval(() => setLeft(remaining(target)), 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  if (!left) return null;

  const units = [
    { value: left.days, label: t('countdown.days') },
    { value: left.hours, label: t('countdown.hours') },
    { value: left.minutes, label: t('countdown.minutes') },
    { value: left.seconds, label: t('countdown.seconds') },
  ];

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`} title={t('countdown.real')}>
      <Timer className="h-4 w-4 shrink-0 text-white/80" aria-hidden="true" />
      <span className="text-[10px] font-semibold text-white/80">{t('countdown.label')}</span>
      <span className="flex items-center gap-1" role="timer" aria-live="off">
        {units.map(({ value, label }) => (
          <span
            key={label}
            className="flex min-w-[2.1rem] flex-col items-center rounded-md bg-white/15 px-1.5 py-1 text-white"
          >
            <span className="text-[13px] font-bold leading-none tabular-nums">{num(value)}</span>
            <span className="mt-0.5 text-[8px] leading-none text-white/70">{label}</span>
          </span>
        ))}
      </span>
    </div>
  );
}
