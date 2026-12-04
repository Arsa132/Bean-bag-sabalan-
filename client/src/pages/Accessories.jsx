import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../api.js';
import ProductCard from '../components/ProductCard.jsx';
import { CardSkeletonGrid } from '../components/Skeletons.jsx';
import { IconSearch } from '../components/icons.jsx';

const CATEGORIES = ['All', 'Exhaust', 'Bodywork', 'Braking'];

export default function Accessories() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const [query, setQuery] = useState('');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    setItems(null);
    setError('');
    fetchProducts({ type: 'accessory', category })
      .then((rows) => alive && setItems(rows))
      .catch(() => {
        if (!alive) return;
        setItems([]);
        setError('Could not load accessories. Please refresh and try again.');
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
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">Parts, bodywork and brakes</p>
          <h1 className="page-title">
            Rider <span className="accent">Gear</span>
          </h1>
          <p className="page-lede">
            Fictional bolt-on upgrades that sharpen the machine without touching its character. Every price is
            demonstration data only.
          </p>
        </header>

        <div className="toolbar">
          <div className="chip-row" role="group" aria-label="Filter by category">
            {CATEGORIES.map((name) => (
              <button
                key={name}
                type="button"
                className={`chip${category === name ? ' is-active' : ''}`}
                onClick={() => selectCategory(name)}
                aria-pressed={category === name}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="toolbar-right">
            <div className="search">
              <IconSearch width={17} height={17} />
              <label className="sr-only" htmlFor="accessory-search">
                Search accessories
              </label>
              <input
                id="accessory-search"
                type="search"
                placeholder="Search accessories"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {error && <p className="field-error">{error}</p>}

        {items === null ? (
          <CardSkeletonGrid count={3} />
        ) : visible.length === 0 ? (
          <div className="empty-state">
            <h2>Nothing here yet</h2>
            <p className="muted">No accessories match that filter.</p>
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
