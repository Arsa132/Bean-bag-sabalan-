import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';
import { IconMinus, IconPlus } from '../components/icons.jsx';

export default function Cart() {
  const { cart, setQty, removeFromCart, subtotal, count } = useStore();
  const { t, lang, money } = useI18n();

  const itemName = (item) => (lang === 'fa' ? item.name_fa : item.name_en) || item.name_en;

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <p className="eyebrow">{t('cart.eyebrowEmpty')}</p>
          <h1 className="page-title">
            {t('cart.emptyTitle1')} <span className="accent">{t('cart.emptyTitle2')}</span>
          </h1>
          <p className="muted">{t('cart.emptyText')}</p>
          <div className="empty-actions">
            <Link to="/bikes" className="btn btn-primary">
              {t('common.browseBikes')}
            </Link>
            <Link to="/accessories" className="btn btn-ghost">
              {t('common.shopAccessories')}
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
          <p className="eyebrow">{t('cart.eyebrowCount', { count })}</p>
          <h1 className="page-title">
            {t('cart.title1')} <span className="accent">{t('cart.title2')}</span>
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
                    <Link to={`/product/${item.id}`}>{itemName(item)}</Link>
                  </h2>
                  <p className="muted tiny">
                    {item.type === 'bike' ? t('cart.motorcycle') : t('cart.accessory')}
                  </p>
                </div>
                <div className="cart-row-qty">
                  <div className="qty">
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty - 1)}
                      aria-label={`${t('detail.decrease')}: ${itemName(item)}`}
                    >
                      <IconMinus width={14} height={14} />
                    </button>
                    <span aria-live="polite">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.id, item.qty + 1)}
                      aria-label={`${t('detail.increase')}: ${itemName(item)}`}
                    >
                      <IconPlus width={14} height={14} />
                    </button>
                  </div>
                  <button type="button" className="link-danger" onClick={() => removeFromCart(item.id)}>
                    {t('common.remove')}
                  </button>
                </div>
                <div className="cart-row-total">
                  <span className="tiny muted">{t('common.each', { price: money(item.price) })}</span>
                  <strong>{money(item.price * item.qty)}</strong>
                </div>
              </li>
            ))}
          </ul>

          <aside className="summary">
            <h2 className="summary-title">{t('cart.summary')}</h2>
            <div className="row-between">
              <span className="muted">{t('common.subtotal')}</span>
              <span>{money(subtotal)}</span>
            </div>
            <div className="row-between">
              <span className="muted">{t('common.shipping')}</span>
              <span className="accent">{t('common.free')}</span>
            </div>
            <div className="row-between summary-total">
              <span>{t('common.total')}</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <Link to="/checkout" className="btn btn-primary btn-block btn-lg">
              {t('common.checkout')}
            </Link>
            <Link to="/bikes" className="btn btn-ghost btn-block">
              {t('common.continueShopping')}
            </Link>
            <p className="tiny muted">{t('cart.demoNote')}</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
