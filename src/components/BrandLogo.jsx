import { Leaf } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';

export default function BrandLogo({ tone = 'dark', className = '' }) {
  const { t, isFa } = useLocale();
  const light = tone === 'light';

  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <Leaf
        className={`h-3.5 w-3.5 ${light ? 'text-blush' : 'text-brand'}`}
        aria-hidden="true"
      />
      <span
        className={`mt-1.5 font-serif leading-none ${light ? 'text-white' : 'text-plum'} ${
          isFa
            ? 'text-[15px] font-bold sm:text-[17px]'
            : 'text-[13px] tracking-[0.24em] sm:text-[15px]'
        }`}
      >
        {t('brand.first')}
      </span>
      <span
        className={`mt-1 text-[8px] font-medium uppercase ${
          light ? 'text-blush' : 'text-brand'
        } ${isFa ? 'text-[9px]' : 'tracking-[0.48em]'}`}
      >
        {t('brand.second')}
      </span>
    </span>
  );
}
