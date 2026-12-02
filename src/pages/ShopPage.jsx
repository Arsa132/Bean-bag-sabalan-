import { useSearchParams } from 'react-router-dom';
import { bestsellerIds, products } from '../data/products';
import { categories } from '../data/categories';
import { useLocale } from '../i18n/LocaleContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const cat = params.get('cat');
  const collection = params.get('collection');

  let list = products;
  if (collection === 'bestsellers') {
    list = products.filter((product) => bestsellerIds.includes(product.id));
  }
  if (cat) list = list.filter((product) => product.catKey === `cat.${cat}`);

  const activeKey = cat ? `cat.${cat}` : null;

  const chips = [
    { id: null, label: t('bestsellers.viewAll') },
    ...categories.map((category) => ({ id: category.id, label: t(category.key) })),
  ];

  const select = (id) => {
    const next = new URLSearchParams(params);
    if (id) next.set('cat', id);
    else next.delete('cat');
    next.delete('collection');
    setParams(next, { replace: true });
  };

  return (
    <div className="mx-auto max-w-shell px-5 pb-16 pt-8 sm:px-8 sm:pt-10 lg:px-10">
      <header className="text-center">
        <p className="text-[10px] font-semibold text-brand sm:text-[11px]">
          {collection === 'bestsellers' ? t('bestsellers.eyebrow') : t('categories.eyebrow')}
        </p>
        <h1 className="mt-2 font-serif text-2xl uppercase tracking-[0.1em] text-plum sm:text-3xl">
          {collection === 'bestsellers' ? t('bestsellers.title') : t('categories.title')}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">
          {t('categories.desc')}
        </p>
      </header>

      <div
        className="-mx-5 mt-7 flex gap-2 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        role="group"
        aria-label={t('categories.title')}
      >
        {chips.map((chip) => {
          const active = chip.id ? activeKey === `cat.${chip.id}` : !activeKey;
          return (
            <button
              key={chip.id ?? 'all'}
              type="button"
              onClick={() => select(chip.id)}
              aria-pressed={active}
              className={`shrink-0 rounded-full border px-4 py-2 text-[12px] font-medium transition duration-200 ${
                active
                  ? 'border-brand bg-brand text-white shadow-card'
                  : 'border-blush-deep bg-white text-plum/75 hover:border-brand/40 hover:text-plum'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">{t('product.reviewsEmpty')}</p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
