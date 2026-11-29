import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { bestsellerIds, products } from '../data/products';
import { useLocale } from '../i18n/LocaleContext';
import ProductCard from './ProductCard';
import SectionHeading from './SectionHeading';

export default function BestSellers() {
  const { t } = useLocale();
  const list = bestsellerIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section
      id="best-sellers"
      data-reveal
      aria-labelledby="best-sellers-heading"
      className="mx-auto max-w-shell scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10"
    >
      <SectionHeading
        id="best-sellers-heading"
        eyebrow={t('bestsellers.eyebrow')}
        title={t('bestsellers.title')}
        action={
          <Link
            to="/shop?collection=bestsellers"
            className="group inline-flex items-center gap-1.5 border-b border-plum/20 pb-1 text-[11px] font-semibold text-plum transition duration-200 hover:border-brand hover:text-brand sm:text-[12px]"
          >
            {t('bestsellers.viewAll')}
            <ArrowUpRight
              className="h-4 w-4 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        }
      />

      <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-4">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
