import { ArrowUpRight } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';

export default function BestSellers() {
  return (
    <section
      id="best-sellers"
      aria-labelledby="best-sellers-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10"
    >
      <div id="best-sellers-heading">
        <SectionHeading
          eyebrow="Loved by 40,000+ rituals"
          title="Best Sellers"
          action={
            <a
              href="#categories"
              className="group inline-flex items-center gap-1.5 border-b border-plum/20 pb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-plum transition duration-200 hover:border-brand hover:text-brand sm:text-[11px]"
            >
              View All
              <ArrowUpRight
                className="h-4 w-4 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          }
        />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
