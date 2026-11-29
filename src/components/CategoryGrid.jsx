import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { useLocale } from '../i18n/LocaleContext';
import { accentFor } from '../lib/accents';
import SectionHeading from './SectionHeading';

function Leaf({ className, color }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={{ color }} aria-hidden="true" fill="currentColor">
      <path d="M12 2C7.6 6 4.5 9.8 4.5 14a7.5 7.5 0 0 0 15 0C19.5 9.8 16.4 6 12 2Z" opacity="0.9" />
    </svg>
  );
}

export default function CategoryGrid() {
  const { t, pick } = useLocale();

  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10 lg:pt-24"
    >
      <SectionHeading
        id="categories-heading"
        eyebrow={t('categories.eyebrow')}
        title={t('categories.title')}
        align="center"
        description={t('categories.desc')}
      />

      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 no-scrollbar sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
        {categories.map((category, index) => {
          const accent = accentFor(category.key);
          return (
            <li
              key={category.id}
              data-reveal
              style={{ '--reveal-delay': `${index * 60}ms` }}
              className="w-[42%] shrink-0 snap-start sm:w-auto"
            >
              <Link to={category.href} className="group block text-center">
                <div
                  className="cat-tile relative mx-auto aspect-square w-full overflow-hidden rounded-full bg-blush ring-1 ring-blush-deep/60"
                  style={{ '--accent': accent.hex }}
                >
                  <img
                    src={category.image}
                    alt={pick(category.alt)}
                    width={500}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="cat-bg absolute inset-0 h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(circle at 50% 62%, ${accent.soft}, transparent 66%)`,
                    }}
                  />
                  <Leaf className="cat-leaf cat-leaf-1" color={accent.hex} />
                  <Leaf className="cat-leaf cat-leaf-2" color={accent.hex} />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
                  />
                </div>
                <p className="mt-4 text-[11px] font-semibold text-plum transition duration-200 group-hover:text-brand sm:text-[12px]">
                  {t(category.key)}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
