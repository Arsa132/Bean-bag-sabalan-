import { Link } from 'react-router-dom';
import { money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from './ProductArt.jsx';
import { IconHeart } from './icons.jsx';

export default function ProductCard({ product, showSpecs = true }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="card-art">
        {product.type === 'bike' && <span className="tag tag--model">2026 MODEL</span>}
        <button
          type="button"
          className={`heart${saved ? ' is-saved' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <IconHeart width={17} height={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <ProductArt image={product.image} />
      </div>

      <div className="card-body">
        <p className="card-brand">{product.brand}</p>
        <h3 className="card-title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="card-price">{money(product.price)}</p>

        {showSpecs && (
          <dl className="spec-row">
            {product.hp ? (
              <div>
                <dt>HP</dt>
                <dd>{product.hp}</dd>
              </div>
            ) : null}
            {product.cc ? (
              <div>
                <dt>CC</dt>
                <dd>{product.cc}</dd>
              </div>
            ) : null}
            {product.weight ? (
              <div>
                <dt>KG</dt>
                <dd>{product.weight}</dd>
              </div>
            ) : null}
          </dl>
        )}

        <div className="card-actions">
          <Link to={`/product/${product.id}`} className="btn btn-ghost btn-sm">
            View
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
