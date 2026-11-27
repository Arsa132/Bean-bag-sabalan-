import { FlaskConical, Globe2, Leaf, Rabbit } from 'lucide-react';

const promises = [
  { Icon: Leaf, title: 'Clean Ingredients', copy: 'Safe & toxin-free' },
  { Icon: FlaskConical, title: 'Clinically Proven', copy: 'Dermatologically tested' },
  { Icon: Rabbit, title: 'Cruelty Free', copy: 'We never test on animals' },
  { Icon: Globe2, title: 'Sustainable Beauty', copy: 'Good for you & the planet' },
];

export default function TrustStrip() {
  return (
    <div className="relative z-20 mx-auto -mt-24 max-w-shell px-4 sm:px-6 lg:-mt-28 lg:px-10">
      <ul className="grid grid-cols-2 gap-y-7 rounded-2xl bg-white px-5 py-7 shadow-lift ring-1 ring-blush-deep/40 sm:gap-y-8 sm:px-8 sm:py-8 md:grid-cols-4 md:divide-x md:divide-blush-deep/70 md:gap-y-0 md:py-9">
        {promises.map(({ Icon, title, copy }, index) => (
          <li
            key={title}
            className={`flex items-center gap-3 sm:gap-3.5 ${
              index % 2 === 1 ? 'pl-4 sm:pl-5' : ''
            } ${index >= 2 ? 'md:pl-0' : ''} md:justify-center md:px-4 md:pl-4`}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-brand sm:h-11 sm:w-11">
              <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase leading-tight tracking-[0.14em] text-plum sm:text-[11px]">
                {title}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">{copy}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
