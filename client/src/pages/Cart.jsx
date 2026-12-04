import { Link } from 'react-router-dom';
import { money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';
import { IconMinus, IconPlus } from '../components/icons.jsx';

export default function Cart() {
  const { cart, setQty, removeFromCart, subtotal, count } = useStore();

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <p className="eyebrow">Your garage</p>
          <h1 className="page-title">
            Your cart is <span className="accent">empty</span>
          </h1>
          <p className="muted">Nothing parked in here yet. Go find something fast.</p>
          <div className="empty-actions">
            <Link to="/bikes" className="btn btn-primary">
              Browse bikes
            </Link>
            <Link to="/accessories" className="btn btn-ghost">
              Shop accessories
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">{count} {count === 1 ? 'item' : 'items'}</p>
          <h1 className="page-title">
            Your <span className="accent">Cart</span>
          </h1>
        </header>

        <div className="cart-layout">
          <ul className="cart-table">
            {cart.map((item) => (
              <li key={item.id} className="cart-row">
                <Link to={`/product/${item.id}`} className="cart-row-art">
                  <ProductArt image={item.image} />
                </Link>
                <div className="cart-row-main">
                  <p className="card-brand">{item.brand}</p>
                  <h2>
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                  </h2>
                  <p className="muted tiny">{item.type === 'bike' ? 'Motorcycle' : 'Accessory'}</p>
                </div>
                <div className="cart-row-qty">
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
                  <button type="button" className="link-danger" onClick={() => removeFromCart(item.id)}>
                    Remove
                  </button>
                </div>
                <div className="cart-row-total">
                  <span className="tiny muted">{money(item.price)} each</span>
                  <strong>{money(item.price * item.qty)}</strong>
                </div>
              </li>
            ))}
          </ul>

          <aside className="summary">
            <h2 className="summary-title">Order summary</h2>
            <div className="row-between">
              <span className="muted">Subtotal</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="row-between">
              <span className="muted">Shipping</span>
              <span className="accent">Free</span>
            </div>
            <div className="row-between summary-total">
              <span>Total</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-block btn-lg">
              Checkout
            </Link>
            <Link to="/bikes" className="btn btn-ghost btn-block">
              Continue shopping
            </Link>
            <p className="tiny muted">
              Demo store — the checkout is a simulation. No payment is processed and nothing is shipped.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
