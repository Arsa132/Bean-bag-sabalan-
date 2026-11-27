import { Leaf } from 'lucide-react';

export default function BrandLogo({ tone = 'dark', className = '' }) {
  const light = tone === 'light';

  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <Leaf
        className={`h-3.5 w-3.5 ${light ? 'text-blush' : 'text-brand'}`}
        aria-hidden="true"
      />
      <span
        className={`mt-1.5 font-serif text-[13px] tracking-[0.24em] sm:text-[15px] ${
          light ? 'text-white' : 'text-plum'
        }`}
      >
        VELVETIQUE
      </span>
      <span
        className={`mt-1 text-[7px] font-medium uppercase tracking-[0.48em] sm:text-[8px] ${
          light ? 'text-blush' : 'text-brand'
        }`}
      >
        Beauty
      </span>
    </span>
  );
}
