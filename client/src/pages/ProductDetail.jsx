import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct, fetchRelated, money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { IconHeart, IconMinus, IconPlus } from '../components/icons.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let alive = true;
    setProduct(null);
    setNotFound(false);
    setQty(1);
    window.scrollTo({ top: 0 });

    fetchProduct(id)
      .then((p) => {
        if (!alive) return;
        setProduct(p);
        return fetchRelated(id).then((rows) => alive && setRelated(rows));
      })
      .catch(() => alive && setNotFound(true));

    return () => {
      alive = false;
    };
  }, [id]);

  if (notFound) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <h1>Machine not found</h1>
          <p className="muted">That product is not in the catalogue.</p>
          <Link to="/bikes" className="btn btn-primary">
            Back to bikes
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page">
        <div className="shell detail-grid">
          <div className="skeleton skeleton-detail" />
          <div>
            <div className="skeleton skeleton-line w-30" />
            <div className="skeleton skeleton-line w-80" style={{ height: 42 }} />
            <div className="skeleton skeleton-line w-40" />
            <div className="skeleton skeleton-line w-100" />
            <div className="skeleton skeleton-line w-100" />
          </div>
        </div>
      </div>
    );
  }

  const saved = wishlist.includes(product.id);
  const specs = [
    { label: 'Horsepower', value: product.hp ? `${product.hp} hp` : '—' },
    { label: 'Displacement', value: product.cc ? `${product.cc} cc` : '—' },
    { label: 'Weight', value: product.weight ? `${product.weight} kg` : '—' },
    { label: 'Category', value: product.category },
  ];

  return (
    <div className="page">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={product.type === 'bike' ? '/bikes' : '/accessories'}>
            {product.type === 'bike' ? 'Bikes' : 'Accessories'}
          </Link>
          <span>/</span>
          <span aria-current="page">{product.brand} {product.name}</span>
        </nav>

        <div className="detail-grid">
          <div className="detail-art">
            {product.type === 'bike' && <span className="tag tag--model">2026 MODEL</span>}
            <ProductArt image={product.image} hero />
          </div>

          <div className="detail-info">
            <p className="eyebrow">{product.brand}</p>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-price">{money(product.price)}</p>
            <p className="detail-desc">{product.description}</p>

            <dl className="spec-grid">
              {specs.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="detail-buy">
              <div className="qty qty--lg">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  <IconMinus width={15} height={15} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Increase quantity">
                  <IconPlus width={15} height={15} />
                </button>
              </div>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => addToCart(product, qty)}>
                Add to cart
              </button>
              <button
                type="button"
                className={`btn btn-ghost btn-lg${saved ? ' is-saved' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-pressed={saved}
              >
                <IconHeart width={18} height={18} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            <ul className="detail-notes">
              <li>Demo checkout — no payment is processed and no order is shipped.</li>
              <li>Fictional product: brand, model and specifications are invented for this demonstration.</li>
              <li>Always wear protective gear and follow local road laws.</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section section--tight">
            <div className="section-head">
              <h2 className="section-title">
                You might also <span className="accent">like</span>
              </h2>
            </div>
            <div className="card-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} showSpecs={item.type === 'bike'} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
