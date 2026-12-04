import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api.js';
import { useI18n } from '../i18n.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CardSkeletonGrid } from '../components/Skeletons.jsx';
import { IconSearch } from '../components/icons.jsx';

export const BIKE_CATEGORIES = [
  'All',
  'Supersport',
  'Naked Bikes',
  'Hypersport',
  'Sport Tourer',
  'Adventure',
  'Street Bikes',
];

export default function Bikes() {
  const { t, categoryLabel } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState(params.get('q') || '');
  const [debounced, setDebounced] = useState(query);
  const [bikes, setBikes] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);

  useEffect(() => {
    let alive = true;
    setBikes(null);
    setError(false);
    fetchProducts({ type: 'bike', category, sort, q: debounced })
      .then((rows) => alive && setBikes(rows))
      .catch(() => {
        if (!alive) return;
        setBikes([]);
        setError(true);
      });
    return () => {
      alive = false;
    };
  }, [category, sort, debounced]);

  const selectCategory = (name) => {
    const next = new URLSearchParams(params);
    if (name === 'All') next.delete('category');
    else next.set('category', name);
    setParams(next, { replace: true });
  };

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">{t('bikes.eyebrow')}</p>
          <h1 className="page-title">
            {t('bikes.title1')} <span className="accent">{t('bikes.title2')}</span>
          </h1>
          <p className="page-lede">{t('bikes.lede')}</p>
        </header>

        <div className="toolbar">
          <div className="chip-row" role="group" aria-label={t('common.filterCategory')}>
            {BIKE_CATEGORIES.map((name) => (
              <button
                key={name}
                type="button"
                className={`chip${category === name ? ' is-active' : ''}`}
                onClick={() => selectCategory(name)}
                aria-pressed={category === name}
              >
                {name === 'All' ? t('common.all') : categoryLabel(name)}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <div className="search">
              <IconSearch width={17} height={17} />
              <label className="sr-only" htmlFor="bike-search">
                {t('common.searchBikes')}
              </label>
              <input
                id="bike-search"
                type="search"
                placeholder={t('common.searchBikes')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <label className="select">
              <span className="sr-only">{t('common.sort')}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{t('common.featured')}</option>
                <option value="price-asc">{t('common.sortPriceAsc')}</option>
                <option value="price-desc">{t('common.sortPriceDesc')}</option>
                <option value="name">{t('common.sortBrand')}</option>
              </select>
            </label>
          </div>
        </div>

        {bikes !== null && !error && (
          <p className="result-count" aria-live="polite">
            {t(bikes.length === 1 ? 'bikes.resultOne' : 'bikes.results', { count: bikes.length })}
            {category !== 'All' ? t('bikes.inCategory', { category: categoryLabel(category) }) : ''}
            {debounced ? t('bikes.matching', { q: debounced }) : ''}
          </p>
        )}

        {error && <p className="field-error">{t('bikes.error')}</p>}

        {bikes === null ? (
          <CardSkeletonGrid count={6} />
        ) : bikes.length === 0 ? (
          <div className="empty-state">
            <h2>{t('bikes.empty')}</h2>
            <p className="muted">{t('bikes.emptyText')}</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setQuery('');
                selectCategory('All');
              }}
            >
              {t('common.clearFilters')}
            </button>
          </div>
        ) : (
          <div className="card-grid">
            {bikes.map((bike) => (
              <ProductCard key={bike.id} product={bike} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
