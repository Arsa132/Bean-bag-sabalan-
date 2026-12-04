import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api.js';
import { productDescription, productName, useI18n } from '../i18n.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { CardSkeletonGrid } from '../components/Skeletons.jsx';
import { IconSearch } from '../components/icons.jsx';

const CATEGORIES = ['All', 'Exhaust', 'Bodywork', 'Braking'];

export default function Accessories() {
  const { t, lang, categoryLabel } = useI18n();
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const [query, setQuery] = useState('');
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    setItems(null);
    setError(false);
    fetchProducts({ type: 'accessory', category })
      .then((rows) => alive && setItems(rows))
      .catch(() => {
        if (!alive) return;
        setItems([]);
        setError(true);
      });
    return () => {
      alive = false;
    };
  }, [category]);

  const selectCategory = (name) => {
    const next = new URLSearchParams(params);
    if (name === 'All') next.delete('category');
    else next.set('category', name);
    setParams(next, { replace: true });
  };

  const visible = (items || []).filter((item) => {
    if (!query.trim()) return true;
    const q = query.trim().toLowerCase();
    return (
      productName(item, lang).toLowerCase().includes(q) ||
      productName(item, 'en').toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      productDescription(item, lang).toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">{t('acc.eyebrow')}</p>
          <h1 className="page-title">
            {t('acc.title1')} <span className="accent">{t('acc.title2')}</span>
          </h1>
          <p className="page-lede">{t('acc.lede')}</p>
        </header>

        <div className="toolbar">
          <div className="chip-row" role="group" aria-label={t('common.filterCategory')}>
            {CATEGORIES.map((name) => (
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
              <label className="sr-only" htmlFor="accessory-search">
                {t('common.searchAccessories')}
              </label>
              <input
                id="accessory-search"
                type="search"
                placeholder={t('common.searchAccessories')}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {error && <p className="field-error">{t('acc.error')}</p>}

        {items === null ? (
          <CardSkeletonGrid count={3} />
        ) : visible.length === 0 ? (
          <div className="empty-state">
            <h2>{t('acc.empty')}</h2>
            <p className="muted">{t('acc.emptyText')}</p>
          </div>
        ) : (
          <div className="card-grid">
            {visible.map((item) => (
              <ProductCard key={item.id} product={item} showSpecs={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
