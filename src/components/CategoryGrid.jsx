import { categories } from '../data/categories';
import SectionHeading from './SectionHeading';

export default function CategoryGrid() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10 lg:pt-24"
    >
      <div id="categories-heading">
        <SectionHeading
          eyebrow="Find your ritual"
          title="Shop by Category"
          align="center"
          description="Six edits, one philosophy — formulas that respect your skin and the planet."
        />
      </div>

      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 no-scrollbar sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
        {categories.map((category) => (
          <li key={category.name} className="w-[42%] shrink-0 snap-start sm:w-auto">
            <a href={category.href} className="group block text-center">
              <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full bg-blush ring-1 ring-blush-deep/60 transition duration-300 group-hover:shadow-soft group-hover:ring-brand/40">
                <img
                  src={category.image}
                  alt={category.alt}
                  width={500}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-plum/30 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
                />
              </div>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-plum transition duration-200 group-hover:text-brand sm:text-[11px]">
                {category.name}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
