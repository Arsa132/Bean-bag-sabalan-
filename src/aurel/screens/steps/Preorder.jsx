import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useAurel } from '../../store';
import { PRICE, dateRange, money, num } from '../../i18n';
import Device from '../../components/Device';
import { Field, PearlButton, Skeleton } from '../../components/ui';

const COLORS = ['sage', 'pearl', 'graphite'];

const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
};

export default function Preorder({ onConfirm }) {
  const { t, lang, draft, patchSection, confirmOrder } = useAurel();
  const [order, setOrder] = useState(() => ({
    ...draft.order,
    address: { ...draft.order.address, name: draft.order.address.name || draft.account.name },
  }));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [estimating, setEstimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setEstimating(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const set = (key, value) => setOrder((current) => ({ ...current, [key]: value }));
  const setAddress = (key, value) => {
    setOrder((current) => ({ ...current, address: { ...current.address, [key]: value } }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = () => {
    const address = order.address;
    const next = {};
    if (!address.name.trim()) next.name = t('err.name');
    if (!address.street.trim()) next.street = t('err.street');
    if (!address.city.trim()) next.city = t('err.city');
    if (!address.postal.trim()) next.postal = t('err.postal');
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById('addr-name')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }

    patchSection('order', order);
    setBusy(true);
    setTimeout(() => {
      const result = confirmOrder({ ...draft, order });
      setBusy(false);
      if (result) onConfirm(result);
    }, 1400);
  };

  const from = addDays(21);
  const to = addDays(27);

  return (
    <div className="step">
      <div className="step-scroll">
        <div className="step-head">
          <p className="eyebrow">{t('steps.order')}</p>
          <h1 className="title">{t('order.title')}</h1>
          <p className="sub">{t('order.sub')}</p>
        </div>

        <div className="device-card">
          <Device color={order.color} size={0.62} parallax={false} />
          <div className="swatches" role="radiogroup" aria-label={t('order.color')}>
            {COLORS.map((color) => (
              <button
                key={color}
                type="button"
                role="radio"
                aria-checked={order.color === color}
                className={`swatch swatch-${color} press ${order.color === color ? 'is-on' : ''}`}
                onClick={() => set('color', color)}
              >
                <span className="swatch-dot" aria-hidden="true" />
                <span>{t(`color.${color}`)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="card summary-card">
          <div className="summary-row">
            <div>
              <p className="summary-name">Aurel</p>
              <p className="muted small">{t(`color.${order.color}`)}</p>
            </div>
            <div className="stepper">
              <button
                type="button"
                aria-label={t('order.qtyDec')}
                className="press"
                onClick={() => set('quantity', Math.max(1, order.quantity - 1))}
              >
                <Minus size={16} aria-hidden="true" />
              </button>
              <span aria-live="polite" aria-label={`${t('order.qty')}: ${num(order.quantity, lang)}`}>
                {num(order.quantity, lang)}
              </span>
              <button
                type="button"
                aria-label={t('order.qtyInc')}
                className="press"
                onClick={() => set('quantity', Math.min(5, order.quantity + 1))}
              >
                <Plus size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="summary-divider" />

          <div className="summary-row">
            <span className="muted">{t('order.shipping')}</span>
            <span>{estimating ? <Skeleton /> : t('order.shippingFree')}</span>
          </div>
          <div className="summary-row">
            <span className="muted">{t('order.estimate')}</span>
            <span className="estimate">
              {estimating ? <Skeleton className="skeleton-wide" /> : dateRange(from, to, lang)}
            </span>
          </div>
          <div className="summary-row total-row">
            <span>{t('order.total')}</span>
            <span className="summary-total">{money(PRICE * order.quantity, lang)}</span>
          </div>
        </div>

        <h2 className="section-title">{t('order.address')}</h2>
        <div className="form">
          <Field
            id="addr-name"
            label={t('field.name')}
            autoComplete="name"
            value={order.address.name}
            onChange={(event) => setAddress('name', event.target.value)}
            error={errors.name}
          />
          <Field
            label={t('field.street')}
            placeholder={t('field.street.ph')}
            autoComplete="street-address"
            value={order.address.street}
            onChange={(event) => setAddress('street', event.target.value)}
            error={errors.street}
          />
          <div className="grid-2">
            <Field
              label={t('field.city')}
              placeholder={t('field.city.ph')}
              autoComplete="address-level2"
              value={order.address.city}
              onChange={(event) => setAddress('city', event.target.value)}
              error={errors.city}
            />
            <Field
              label={t('field.postal')}
              placeholder={t('field.postal.ph')}
              autoComplete="postal-code"
              value={order.address.postal}
              onChange={(event) => setAddress('postal', event.target.value)}
              error={errors.postal}
            />
          </div>
          <Field
            label={t('field.country')}
            placeholder={t('field.country.ph')}
            autoComplete="country-name"
            value={order.address.country}
            onChange={(event) => setAddress('country', event.target.value)}
          />
        </div>

        <h2 className="section-title">{t('order.payment')}</h2>
        <div className="pay-list" role="radiogroup" aria-label={t('order.payment')}>
          {[
            { id: 'card', title: t('pay.card'), sub: t('pay.cardSub') },
            { id: 'cod', title: t('pay.cod'), sub: t('pay.codSub') },
          ].map((method) => (
            <button
              key={method.id}
              type="button"
              role="radio"
              aria-checked={order.payment === method.id}
              className="pay-card press"
              onClick={() => set('payment', method.id)}
            >
              <span className="radio-dot" aria-hidden="true" />
              <span className="pay-copy">
                <span className="pay-title">{method.title}</span>
                <span className="muted small">{method.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="step-footer">
        <PearlButton onClick={submit} loading={busy} disabled={busy}>
          {busy ? t('order.confirming') : t('order.submit')}
        </PearlButton>
      </div>
    </div>
  );
}
