import { Link } from 'react-router-dom';
import { productName, useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import { useTilt } from '../useTilt.js';
import ProductArt from './ProductArt.jsx';
import { IconHeart } from './icons.jsx';

export default function ProductCard({ product, showSpecs = true }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const { t, lang, money } = useI18n();
  const tiltRef = useTilt();
  const saved = wishlist.includes(product.id);
  const name = productName(product, lang);

  return (
    <article className="product-card tilt" ref={tiltRef}>
      <div className="card-art">
        {product.type === 'bike' && <span className="tag tag--model">{t('common.model2026')}</span>}
        <button
          type="button"
          className={`heart${saved ? ' is-saved' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? `${t('common.remove')} ${name}` : `${t('common.wishlist')}: ${name}`}
        >
          <IconHeart width={17} height={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <ProductArt image={product.image} />
      </div>

      <div className="card-body">
        <p className="card-brand">{product.brand}</p>
        <h3 className="card-title">
          <Link to={`/product/${product.id}`}>{name}</Link>
        </h3>
        <p className="card-price">{money(product.price)}</p>

        {showSpecs && (
          <dl className="spec-row">
            {product.hp ? (
              <div>
                <dt>{t('common.hp')}</dt>
                <dd>{product.hp}</dd>
              </div>
            ) : null}
            {product.cc ? (
              <div>
                <dt>{t('common.cc')}</dt>
                <dd>{product.cc}</dd>
              </div>
            ) : null}
            {product.weight ? (
              <div>
                <dt>{t('common.kg')}</dt>
                <dd>{product.weight}</dd>
              </div>
            ) : null}
          </dl>
        )}

        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-ghost btn-sm">
            {t('common.view')}
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            {t('common.addToCart')}
          </button>
        </div>
      </div>
    </article>
  );
}
