import { useState } from 'react';
import { MapPin, X } from 'lucide-react';
import { useLocale } from '../../i18n/LocaleContext';

export default function MapPicker({ open, initial, onClose, onPick }) {
  const { t } = useLocale();
  const [pin, setPin] = useState(initial ?? null);

  if (!open) return null;

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    setPin({
      lat: (35.78 - y * 0.12).toFixed(5),
      lng: (51.3 + x * 0.14).toFixed(5),
      x: x * 100,
      y: y * 100,
    });
  };

  return (
    <div className="fixed inset-0 z-[66] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label={t('address.mapClose')}
        onClick={onClose}
        className="absolute inset-0 bg-plum/45 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t('address.map')}
        className="relative z-10 w-full max-w-lg animate-pop-in overflow-hidden rounded-2xl bg-cream shadow-lift"
      >
        <div className="flex items-center justify-between border-b border-blush-deep/70 px-4 py-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-plum">
            <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('address.map')}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('address.mapClose')}
            className="grid h-8 w-8 place-items-center rounded-full text-plum transition hover:bg-blush"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4">
          <p className="mb-2 text-[11px] text-muted">{t('address.mapHint')}</p>
          <button
            type="button"
            onClick={handleClick}
            aria-label={t('address.mapHint')}
            className="relative block h-64 w-full overflow-hidden rounded-xl bg-[#EDE7E3] ring-1 ring-blush-deep"
          >
            <svg
              viewBox="0 0 400 260"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <rect width="400" height="260" fill="#EFE9E5" />
              <g fill="#E2D8D3">
                <rect x="18" y="16" width="86" height="58" rx="6" />
                <rect x="128" y="16" width="104" height="58" rx="6" />
                <rect x="256" y="16" width="120" height="58" rx="6" />
                <rect x="18" y="96" width="86" height="72" rx="6" />
                <rect x="256" y="96" width="120" height="72" rx="6" />
                <rect x="18" y="192" width="86" height="52" rx="6" />
                <rect x="128" y="192" width="104" height="52" rx="6" />
                <rect x="256" y="192" width="120" height="52" rx="6" />
              </g>
              <g stroke="#F8F4F1" strokeWidth="14" fill="none">
                <path d="M0 86 H400" />
                <path d="M0 180 H400" />
                <path d="M114 0 V260" />
                <path d="M244 0 V260" />
              </g>
              <path d="M0 130 Q120 118 200 150 T400 128" stroke="#D9C7BF" strokeWidth="3" fill="none" strokeDasharray="6 6" />
            </svg>

            {pin ? (
              <span
                className="absolute -translate-x-1/2 -translate-y-full"
                style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              >
                <MapPin className="h-7 w-7 fill-brand text-brand drop-shadow" aria-hidden="true" />
              </span>
            ) : null}
          </button>

          {pin ? (
            <p className="mt-2 text-[11px] text-success">
              {t('address.mapPicked', { lat: pin.lat, lng: pin.lng })}
            </p>
          ) : null}
        </div>

        <div className="flex justify-end gap-2 border-t border-blush-deep/70 px-4 py-3">
          <button type="button" onClick={onClose} className="btn-ghost py-2.5 text-[12px]">
            {t('address.cancel')}
          </button>
          <button
            type="button"
            disabled={!pin}
            onClick={() => {
              onPick(pin);
              onClose();
            }}
            className="btn-primary py-2.5 text-[12px]"
          >
            {t('address.saveAddress')}
          </button>
        </div>
      </div>
    </div>
  );
}
