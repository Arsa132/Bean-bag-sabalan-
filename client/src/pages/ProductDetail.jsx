import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct, fetchRelated } from '../api.js';
import { productDescription, productName, useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { IconHeart, IconMinus, IconPlus } from '../components/icons.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const { t, lang, money, categoryLabel } = useI18n();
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
          <h1>{t('detail.notFound')}</h1>
          <p className="muted">{t('detail.notFoundText')}</p>
          <Link to="/bikes" className="btn btn-primary">
            {t('detail.backToBikes')}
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
  const name = productName(product, lang);
  const specs = [
    { label: t('detail.horsepower'), value: product.hp ? `${product.hp} hp` : '—' },
    { label: t('detail.displacement'), value: product.cc ? `${product.cc} cc` : '—' },
    { label: t('detail.weight'), value: product.weight ? `${product.weight} kg` : '—' },
    { label: t('detail.category'), value: categoryLabel(product.category) },
  ];

  return (
    <div className="page">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">{t('common.home')}</Link>
          <span>/</span>
          <Link to={product.type === 'bike' ? '/bikes' : '/accessories'}>
            {product.type === 'bike' ? t('nav.bikes') : t('nav.accessories')}
          </Link>
          <span>/</span>
          <span aria-current="page">
            {product.brand} {name}
          </span>
        </nav>

        <div className="detail-grid">
          <div className="detail-art">
            {product.type === 'bike' && <span className="tag tag--model">{t('common.model2026')}</span>}
            <ProductArt image={product.image} hero />
          </div>

          <div className="detail-info">
            <p className="eyebrow">{product.brand}</p>
            <h1 className="detail-title">{name}</h1>
            <p className="detail-price">{money(product.price)}</p>
            <p className="detail-desc">{productDescription(product, lang)}</p>

            <dl className="spec-grid">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="detail-buy">
              <div className="qty qty--lg">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label={t('detail.decrease')}
                >
                  <IconMinus width={15} height={15} />
                </button>
                <span aria-live="polite">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(20, value + 1))}
                  aria-label={t('detail.increase')}
                >
                  <IconPlus width={15} height={15} />
                </button>
              </div>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => addToCart(product, qty)}>
                {t('common.addToCart')}
              </button>
              <button
                type="button"
                className={`btn btn-ghost btn-lg${saved ? ' is-saved' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-pressed={saved}
              >
                <IconHeart width={18} height={18} fill={saved ? 'currentColor' : 'none'} />
                {saved ? t('common.saved') : t('common.wishlist')}
              </button>
            </div>

            <ul className="detail-notes">
              <li>{t('detail.note1')}</li>
              <li>{t('detail.note2')}</li>
              <li>{t('detail.note3')}</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section section--tight">
            <div className="section-head">
              <h2 className="section-title">
                {t('detail.related1')} <span className="accent">{t('detail.related2')}</span>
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
