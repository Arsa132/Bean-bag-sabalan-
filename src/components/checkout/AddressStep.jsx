import { useState } from 'react';
import { Check, Pencil, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DELIVERY_METHODS, useCart } from '../../context/CartContext';
import { useLocale } from '../../i18n/LocaleContext';
import { findCity, findProvince } from '../../data/provinces';
import { formatDateAfter } from '../../i18n/format';
import AddressForm from './AddressForm';

export default function AddressStep({ onNext }) {
  const { addresses, defaultAddress, saveAddress, deleteAddress } = useAuth();
  const { deliveryMethod, setDeliveryMethod, shippingFor } = useCart();
  const { t, pick, money, lang } = useLocale();

  const [selectedId, setSelectedId] = useState(defaultAddress?.id ?? null);
  const [editing, setEditing] = useState(addresses.length ? null : {});
  const [error, setError] = useState('');

  const handleSave = (address) => {
    const saved = saveAddress(address);
    setSelectedId(saved.id);
    setEditing(null);
    setError('');
  };

  const proceed = () => {
    const chosen = addresses.find((address) => address.id === selectedId);
    if (!chosen) {
      setError(t('address.selectFirst'));
      return;
    }
    setError('');
    onNext(chosen);
  };

  return (
    <div className="space-y-6">
      <section aria-labelledby="address-heading" className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="address-heading" className="font-serif text-lg text-plum">
              {t('address.title')}
            </h2>
            <p className="mt-1 text-[12px] text-muted">{t('address.subtitle')}</p>
          </div>
          {editing === null ? (
            <button
              type="button"
              onClick={() => setEditing({})}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blush-deep px-2.5 py-1.5 text-[11px] text-plum transition hover:bg-blush"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {t('address.new')}
            </button>
          ) : null}
        </div>

        {editing !== null ? (
          <div className="mt-4">
            <AddressForm
              initial={editing}
              onSubmit={handleSave}
              onCancel={addresses.length ? () => setEditing(null) : undefined}
            />
          </div>
        ) : (
          <ul className="mt-4 grid gap-2.5">
            {addresses.map((address) => {
              const province = findProvince(address.provinceId);
              const city = findCity(address.provinceId, address.cityId);
              const active = address.id === selectedId;
              return (
                <li key={address.id}>
                  <div
                    className={`rounded-xl border p-3.5 transition ${
                      active ? 'border-brand bg-blush/40' : 'border-blush-deep/70 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(address.id);
                          setError('');
                        }}
                        aria-pressed={active}
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition"
                        style={{
                          borderColor: active ? '#B5707F' : '#EBD2D6',
                          background: active ? '#B5707F' : 'transparent',
                        }}
                      >
                        {active ? <Check className="h-3 w-3 text-white" aria-hidden="true" /> : null}
                        <span className="sr-only">{address.recipient}</span>
                      </button>

                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-plum">
                          {address.recipient}
                          <span className="text-[11px] font-normal text-muted" dir="ltr">
                            {address.mobile}
                          </span>
                          {address.isDefault ? (
                            <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-medium text-brand-dark">
                              {t('address.isDefault')}
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-1 text-[12px] leading-relaxed text-muted">
                          {[pick(province?.name), pick(city?.name), address.full, address.unit]
                            .filter(Boolean)
                            .join('، ')}
                        </p>
                        <p className="mt-1 text-[11px] text-muted" dir="ltr">
                          {address.postal}
                        </p>
                      </div>

                      <div className="flex shrink-0 gap-1">
                        <button
                          type="button"
                          onClick={() => setEditing(address)}
                          aria-label={`${t('address.edit')} ${address.recipient}`}
                          className="rounded-lg p-1.5 text-muted transition hover:bg-blush hover:text-plum"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteAddress(address.id)}
                          aria-label={`${t('address.delete')} ${address.recipient}`}
                          className="rounded-lg p-1.5 text-muted transition hover:bg-error/10 hover:text-error"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {error ? (
          <p role="alert" className="mt-3 rounded-lg bg-error/10 px-3 py-2 text-[12px] text-error">
            {error}
          </p>
        ) : null}
      </section>

      <section aria-labelledby="delivery-heading" className="rounded-xl bg-white p-4 ring-1 ring-blush-deep/60 sm:p-5">
        <h2 id="delivery-heading" className="font-serif text-lg text-plum">
          {t('delivery.title')}
        </h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {Object.values(DELIVERY_METHODS).map((method) => {
            const active = deliveryMethod === method.id;
            const price = shippingFor(method.id);
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => setDeliveryMethod(method.id)}
                aria-pressed={active}
                className={`rounded-xl border p-3.5 text-start transition ${
                  active ? 'border-brand bg-blush/40' : 'border-blush-deep/70 hover:border-brand/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-plum">
                    {t(`delivery.${method.id}`)}
                  </span>
                  <span className="text-[12px] font-semibold text-brand-dark">
                    {price === 0 ? t('delivery.free') : money(price)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted">
                  {t(`delivery.${method.id}Time`)}
                </p>
                <p className="mt-1 text-[11px] text-success">
                  {t('delivery.eta', {
                    date: formatDateAfter(method.maxDays, lang),
                  })}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <div className="flex justify-end">
        <button type="button" onClick={proceed} className="btn-primary w-full sm:w-auto">
          {t('address.toPayment')}
        </button>
      </div>
    </div>
  );
}
