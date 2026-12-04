import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createOrder, money } from '../api.js';
import { useStore } from '../store.jsx';
import ProductArt from '../components/ProductArt.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function validate(values) {
  const errors = {};
  if (values.customerName.trim().length < 2) errors.customerName = 'Enter your full name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (values.address.trim().length < 8) errors.address = 'Enter a complete delivery address.';
  return errors;
}

export default function Checkout() {
  const { cart, subtotal, clearCart, toast } = useStore();
  const navigate = useNavigate();
  const [values, setValues] = useState({ customerName: '', email: '', address: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  if (cart.length === 0) {
    return (
      <div className="page">
        <div className="shell empty-state">
          <p className="eyebrow">Checkout</p>
          <h1 className="page-title">
            Nothing to <span className="accent">check out</span>
          </h1>
          <p className="muted">Your cart is empty, so there is nothing to simulate paying for.</p>
          <Link to="/bikes" className="btn btn-primary">
            Browse bikes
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
    setTouched((t) => ({ ...t, [field]: true }));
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
      toast('Order placed — demo only, no payment was taken.', 'success');
      navigate(`/order/${order.id}`, { replace: true });
    } catch (err) {
      setSubmitting(false);
      if (err.details) {
        setErrors(err.details);
        setFormError('Please check the highlighted fields.');
      } else {
        setFormError(err.message || 'Could not place the order. Please try again.');
      }
    }
  };

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="eyebrow">Step 2 of 2</p>
          <h1 className="page-title">
            Check<span className="accent">out</span>
          </h1>
        </header>

        <div className="demo-banner" role="note">
          <strong>Demo checkout — no payment processed.</strong> This form only stores a demonstration order record. Do
          not enter real payment details; there is no payment step at all.
        </div>

        <div className="cart-layout">
          <form className="checkout-form" onSubmit={submit} noValidate>
            <h2 className="summary-title">Delivery details</h2>

            <label className={`field${errors.customerName ? ' has-error' : ''}`}>
              <span>Full name</span>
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
              <span>Email</span>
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
              <span>Delivery address</span>
              <textarea
                rows={3}
                value={values.address}
                onChange={update('address')}
                onBlur={blur('address')}
                autoComplete="street-address"
                aria-invalid={Boolean(errors.address)}
                placeholder="Street, city, postcode, country"
              />
              {errors.address && <em className="field-error">{errors.address}</em>}
            </label>

            {formError && <p className="field-error">{formError}</p>}

            <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={submitting}>
              {submitting ? 'Placing demo order…' : `Place demo order · ${money(subtotal)}`}
            </button>
            <p className="tiny muted">
              By placing this demo order you agree to the <Link to="/terms">terms</Link> and{' '}
              <Link to="/privacy">privacy policy</Link>. No payment method is collected.
            </p>
          </form>

          <aside className="summary">
            <h2 className="summary-title">Order summary</h2>
            <ul className="summary-lines">
              {cart.map((item) => (
                <li key={item.id}>
                  <div className="summary-thumb">
                    <ProductArt image={item.image} />
                    <span className="summary-qty">{item.qty}</span>
                  </div>
                  <div className="summary-item">
                    <strong>
                      {item.brand} {item.name}
                    </strong>
                    <span className="tiny muted">{money(item.price)} each</span>
                  </div>
                  <span>{money(item.price * item.qty)}</span>
                </li>
              ))}
            </ul>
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
          </aside>
        </div>
      </div>
    </div>
  );
}
