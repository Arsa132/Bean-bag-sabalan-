import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createOrder } from '../api.js';
import { useI18n } from '../i18n.jsx';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

export default function Checkout() {
  const { cart, subtotal, clearCart, toast } = useStore();
  const { t, lang, money } = useI18n();
  const navigate = useNavigate();
  const [values, setValues] = useState({ customerName: '', email: '', address: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const itemName = (item) => (lang === 'fa' ? item.name_fa : item.name_en) || item.name_en;

  const validate = (input) => {
    const found = {};
    if (input.customerName.trim().length < 2) found.customerName = t('checkout.errName');
    if (!EMAIL_RE.test(input.email.trim())) found.email = t('checkout.errEmail');
    if (input.address.trim().length < 8) found.address = t('checkout.errAddress');
    return found;
  };

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <p className="eyebrow">{t('common.checkout')}</p>
          <h1 className="page-title">{t('checkout.emptyTitle')}</h1>
          <p className="muted">{t('checkout.emptyText')}</p>
          <Link to="/bikes" className="btn btn-primary">
            {t('common.browseBikes')}
          </Link>
        </div>
      </div>
    );
  }

  const update = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validate(next));
  };

  const blur = (field) => () => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validate(values));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setTouched({ customerName: true, email: true, address: true });
    setErrors(found);
    if (Object.keys(found).length) return;

    setSubmitting(true);
    setFormError('');
    try {
      const order = await createOrder({
        ...values,
        items: cart.map((item) => ({ id: item.id, qty: item.qty })),
      });
      clearCart();
      toast(t('checkout.toast'), 'success');
      navigate(`/order/${order.id}`, { replace: true });
    } catch (err) {
      setSubmitting(false);
      if (err.details) {
        setErrors({
          customerName: err.details.customerName ? t('checkout.errName') : undefined,
          email: err.details.email ? t('checkout.errEmail') : undefined,
          address: err.details.address ? t('checkout.errAddress') : undefined,
        });
        setFormError(t('checkout.formError'));
      } else {
        setFormError(t('checkout.genericError'));
      }
    }
  };

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">{t('checkout.eyebrow')}</p>
          <h1 className="page-title">
            {t('checkout.title1')}
            <span className="accent">{t('checkout.title2')}</span>
          </h1>
        </header>

        <div className="demo-banner" role="note">
          <strong>{t('checkout.bannerStrong')}</strong>
          {t('checkout.bannerText')}
        </div>

        <div className="cart-layout">
          <form className="checkout-form" onSubmit={submit} noValidate>
            <h2 className="summary-title">{t('checkout.delivery')}</h2>

            <label className={`field${errors.customerName ? ' has-error' : ''}`}>
              <span>{t('checkout.fullName')}</span>
              <input
                value={values.customerName}
                onChange={update('customerName')}
                onBlur={blur('customerName')}
                autoComplete="name"
                aria-invalid={Boolean(errors.customerName)}
              />
              {errors.customerName && <em className="field-error">{errors.customerName}</em>}
            </label>

            <label className={`field${errors.email ? ' has-error' : ''}`}>
              <span>{t('checkout.email')}</span>
              <input
                type="email"
                value={values.email}
                onChange={update('email')}
                onBlur={blur('email')}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <em className="field-error">{errors.email}</em>}
            </label>

            <label className={`field${errors.address ? ' has-error' : ''}`}>
              <span>{t('checkout.address')}</span>
              <textarea
                rows={3}
                value={values.address}
                onChange={update('address')}
                onBlur={blur('address')}
                autoComplete="street-address"
                aria-invalid={Boolean(errors.address)}
                placeholder={t('checkout.addressPlaceholder')}
              />
              {errors.address && <em className="field-error">{errors.address}</em>}
            </label>

            {formError && <p className="field-error">{formError}</p>}

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
              {submitting ? t('checkout.placing') : t('checkout.place', { total: money(subtotal) })}
            </button>
            <p className="tiny muted">
              {t('checkout.termsPrefix')} <Link to="/terms">{t('checkout.terms')}</Link>{' '}
              {t('checkout.and')} <Link to="/privacy">{t('checkout.privacy')}</Link>
              {t('checkout.termsSuffix')}
            </p>
          </form>

          <aside className="summary">
            <h2 className="summary-title">{t('cart.summary')}</h2>
            <ul className="summary-lines">
              {cart.map((item) => (
                <li key={item.id}>
                  <div className="summary-thumb">
                    <ProductArt image={item.image} />
                    <span className="summary-qty">{item.qty}</span>
                  </div>
                  <div className="summary-item">
                    <strong>
                      {item.brand} {itemName(item)}
                    </strong>
                    <span className="tiny muted">{t('common.each', { price: money(item.price) })}</span>
                  </div>
                  <span>{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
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
          </aside>
        </div>
      </div>
    </div>
  );
}
