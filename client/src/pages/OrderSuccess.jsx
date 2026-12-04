import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchOrder } from '../api.js';
import { useI18n } from '../i18n.jsx';
import ProductArt from '../components/ProductArt.jsx';
import { IconCheck } from '../components/icons.jsx';

export default function OrderSuccess() {
  const { id } = useParams();
  const { t, lang, money } = useI18n();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    fetchOrder(id)
      .then((data) => alive && setOrder(data))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [id]);

  if (error) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <h1>{t('success.notFound')}</h1>
          <p className="muted">{t('success.notFoundText')}</p>
          <Link to="/bikes" className="btn btn-primary">
            {t('detail.backToBikes')}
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

  const itemName = (item) => (lang === 'fa' ? item.name_fa : item.name_en) || item.name_en || item.name;

  return (
    <div className="page">
      <div className="shell success-wrap">
        <div className="success-mark" aria-hidden="true">
          <IconCheck width={34} height={34} />
        </div>
        <p className="eyebrow">{t('success.order', { id: order.id })}</p>
        <h1 className="page-title">
          {t('success.title1')} <span className="accent">{t('success.title2')}</span>
        </h1>
        <p className="page-lede">
          {t('success.text', {
            name: order.customerName.split(' ')[0],
            email: order.email,
          })}
        </p>

        <div className="success-grid">
          <div className="panel">
            <h2 className="summary-title">{t('success.details')}</h2>
            <ul className="summary-lines">
              {order.items.map((item) => (
                <li key={item.id}>
                  <div className="summary-thumb">
                    <ProductArt image={item.image} />
                    <span className="summary-qty">{item.qty}</span>
                  </div>
                  <div className="summary-item">
                    <strong>
                      {item.brand} {itemName(item)}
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
              <span>{t('common.total')}</span>
              <strong>{money(order.total)}</strong>
            </div>
          </div>

          <div className="panel">
            <h2 className="summary-title">{t('success.delivery')}</h2>
            <p className="muted tiny">{t('success.shippingTo')}</p>
            <p>{order.address}</p>
            <p className="muted tiny" style={{ marginTop: 16 }}>
              {t('success.status')}
            </p>
            <p className="status-pill">
              {order.status === 'demo-pending' ? t('success.statusPending') : order.status}
            </p>
            <p className="tiny muted" style={{ marginTop: 16 }}>
              {t('success.note')}
            </p>
          </div>
        </div>

        <div className="empty-actions">
          <Link to="/bikes" className="btn btn-primary">
            {t('success.keep')}
          </Link>
          <Link to="/" className="btn btn-ghost">
            {t('common.backHome')}
          </Link>
        </div>
      </div>
    </div>
  );
}
