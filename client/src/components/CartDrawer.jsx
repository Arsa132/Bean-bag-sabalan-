import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import ProductArt from './ProductArt.jsx';
import { IconClose, IconMinus, IconPlus } from './icons.jsx';

export default function CartDrawer() {
  const { cart, drawerOpen, closeDrawer, setQty, removeFromCart, subtotal, count } = useStore();
  const { t, lang, money } = useI18n();

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeDrawer();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen, closeDrawer]);

  const itemName = (item) => (lang === 'fa' ? item.name_fa : item.name_en) || item.name_en;

  return (
    <>
      <div className={`drawer-backdrop${drawerOpen ? ' is-open' : ''}`} onClick={closeDrawer} role="presentation" />
      <aside
        className={`drawer${drawerOpen ? ' is-open' : ''}`}
        aria-hidden={!drawerOpen}
        aria-label={t('drawer.title')}
      >
        <header className="drawer-head">
          <h2>
            {t('drawer.title')} <span className="count-pill">{count}</span>
          </h2>
          <button type="button" className="icon-btn" onClick={closeDrawer} aria-label={t('common.close')}>
            <IconClose />
          </button>
        </header>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <p className="muted">{t('drawer.empty')}</p>
              <Link to="/bikes" className="btn btn-primary btn-sm" onClick={closeDrawer}>
                {t('common.browseBikes')}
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
                      {itemName(item)}
                    </Link>
                    <p className="cart-line-price">{money(item.price)}</p>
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
                  </div>
                  <button
                    type="button"
                    className="link-danger"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`${t('common.remove')} ${itemName(item)}`}
                  >
                    {t('common.remove')}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <footer className="drawer-foot">
            <div className="row-between">
              <span className="muted">{t('common.subtotal')}</span>
              <strong>{money(subtotal)}</strong>
            </div>
            <p className="tiny muted">{t('drawer.shippingNote')}</p>
            <Link to="/checkout" className="btn btn-primary btn-block" onClick={closeDrawer}>
              {t('common.checkout')}
            </Link>
            <Link to="/cart" className="btn btn-ghost btn-block" onClick={closeDrawer}>
              {t('drawer.viewCart')}
            </Link>
          </footer>
        )}
      </aside>
    </>
  );
}
