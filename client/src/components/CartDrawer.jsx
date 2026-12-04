import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from './ProductArt.jsx';
import { IconClose, IconMinus, IconPlus } from './icons.jsx';

export default function CartDrawer() {
  const { cart, drawerOpen, closeDrawer, setQty, removeFromCart, subtotal, count } = useStore();

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeDrawer();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen, closeDrawer]);

  return (
    <>
      <div className={`drawer-backdrop${drawerOpen ? ' is-open' : ''}`} onClick={closeDrawer} role="presentation" />
      <aside className={`drawer${drawerOpen ? ' is-open' : ''}`} aria-hidden={!drawerOpen} aria-label="Shopping cart">
        <header className="drawer-head">
          <h2>
            Your cart <span className="count-pill">{count}</span>
          </h2>
          <button type="button" className="icon-btn" onClick={closeDrawer} aria-label="Close cart">
            <IconClose />
          </button>
        </header>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <p className="muted">Nothing in the garage yet.</p>
              <Link to="/bikes" className="btn btn-primary btn-sm" onClick={closeDrawer}>
                Browse bikes
              </Link>
            </div>
          ) : (
            <ul className="cart-lines">
              {cart.map((item) => (
                <li key={item.id} className="cart-line">
                  <div className="cart-line-art">
                    <ProductArt image={item.image} />
                  </div>
                  <div className="cart-line-info">
                    <p className="cart-line-brand">{item.brand}</p>
                    <Link to={`/product/${item.id}`} className="cart-line-name" onClick={closeDrawer}>
                      {item.name}
                    </Link>
                    <p className="cart-line-price">{money(item.price)}</p>
                    <div className="qty">
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <IconMinus width={14} height={14} />
                      </button>
                      <span aria-live="polite">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(item.id, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <IconPlus width={14} height={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="link-danger"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <footer className="drawer-foot">
            <div className="row-between">
              <span className="muted">Subtotal</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <p className="tiny muted">Shipping and taxes calculated at checkout. Demo store — no payment is taken.</p>
            <Link to="/checkout" className="btn btn-primary btn-block" onClick={closeDrawer}>
              Checkout
            </Link>
            <Link to="/cart" className="btn btn-ghost btn-block" onClick={closeDrawer}>
              View cart
            </Link>
          </footer>
        )}
      </aside>
    </>
  );
}
