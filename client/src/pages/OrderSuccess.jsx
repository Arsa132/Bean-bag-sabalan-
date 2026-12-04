import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchOrder, money } from '../api.js';
import ProductArt from '../components/ProductArt.jsx';
import { IconCheck } from '../components/icons.jsx';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let alive = true;
    fetchOrder(id)
      .then((data) => alive && setOrder(data))
      .catch(() => alive && setError('We could not find that order.'));
    return () => {
      alive = false;
    };
  }, [id]);

  if (error) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <h1>Order not found</h1>
          <p className="muted">{error}</p>
          <Link to="/bikes" className="btn btn-primary">
            Back to bikes
          </Link>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="page">
        <div className="shell">
          <div className="skeleton skeleton-line w-40" />
          <div className="skeleton skeleton-line w-80" style={{ height: 46 }} />
          <div className="skeleton skeleton-line w-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="shell success-wrap">
        <div className="success-mark" aria-hidden="true">
          <IconCheck width={34} height={34} />
        </div>
        <p className="eyebrow">Order {order.id}</p>
        <h1 className="page-title">
          You&apos;re on the <span className="accent">grid</span>
        </h1>
        <p className="page-lede">
          Thanks {order.customerName.split(' ')[0]} — your demonstration order has been recorded. A confirmation would
          normally land in {order.email}, but this is a demo: no email is sent and no payment was processed.
        </p>

        <div className="success-grid">
          <div className="panel">
            <h2 className="summary-title">Order details</h2>
            <ul className="summary-lines">
              {order.items.map((item) => (
                <li key={item.id}>
                  <div className="summary-thumb">
                    <ProductArt image={item.image} />
                    <span className="summary-qty">{item.qty}</span>
                  </div>
                  <div className="summary-item">
                    <strong>
                      {item.brand} {item.name}
                    </strong>
                    <span className="tiny muted">
                      {item.qty} × {money(item.price)}
                    </span>
                  </div>
                  <span>{money(item.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="row-between summary-total">
              <span>Total</span>
              <strong>{money(order.total)}</strong>
            </div>
          </div>

          <div className="panel">
            <h2 className="summary-title">Delivery</h2>
            <p className="muted tiny">Shipping to</p>
            <p>{order.address}</p>
            <p className="muted tiny" style={{ marginTop: 16 }}>
              Status
            </p>
            <p className="status-pill">{order.status}</p>
            <p className="tiny muted" style={{ marginTop: 16 }}>
              This record exists only in the demo database. No goods will ship and no charge was made.
            </p>
          </div>
        </div>

        <div className="empty-actions">
          <Link to="/bikes" className="btn btn-primary">
            Keep browsing
          </Link>
          <Link to="/" className="btn btn-ghost">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
