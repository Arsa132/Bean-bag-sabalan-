import { FlaskConical, Globe2, Leaf, Rabbit } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

const promises = [
  { key: 'clean', Icon: Leaf },
  { key: 'clinical', Icon: FlaskConical },
  { key: 'cruelty', Icon: Rabbit },
  { key: 'sustain', Icon: Globe2 },
];

export default function TrustStrip() {
  const { t } = useLocale();

  return (
    <div className="relative z-20 mx-auto -mt-24 max-w-shell px-4 sm:px-6 lg:px-10">
      <ul className="grid grid-cols-2 gap-y-6 rounded-2xl bg-white px-4 py-6 shadow-lift ring-1 ring-blush-deep/40 sm:gap-y-7 sm:px-6 sm:py-7 md:grid-cols-4 md:divide-x md:gap-y-0 md:py-8 md:rtl:divide-x-reverse">
        {promises.map(({ key, Icon }, index) => (
          <li
            key={key}
            className={`flex items-center gap-2.5 sm:gap-3.5 ${
              index % 2 === 1 ? 'ps-3 sm:ps-4' : ''
            } ${index >= 2 ? 'md:ps-0' : ''} md:justify-center md:px-3`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-brand sm:h-11 sm:w-11">
              <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold leading-tight text-plum sm:text-[12px]">
                {t(`trust.${key}.title`)}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted">{t(`trust.${key}.copy`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
