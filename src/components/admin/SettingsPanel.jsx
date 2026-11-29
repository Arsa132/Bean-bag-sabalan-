import { useState } from 'react';
import { Save } from 'lucide-react';
import { useCompliance } from '../../context/ComplianceContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';

const textField =
  'mt-1 w-full rounded-lg border border-blush-deep bg-white px-3 py-2 text-[12px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25';

export default function SettingsPanel() {
  const { settings, updateSettings } = useCompliance();
  const { toast } = useToast();
  const { t } = useLocale();
  const [form, setForm] = useState(() => ({
    ...settings,
    seller: { ...settings.seller, supportHours: { ...settings.seller.supportHours } },
    commerce: { ...settings.commerce, shippingEstimate: { ...settings.commerce.shippingEstimate } },
  }));

  const setSeller = (field) => (event) =>
    setForm((current) => ({
      ...current,
      seller: { ...current.seller, [field]: event.target.value },
    }));

  const setCommerce = (field) => (event) =>
    setForm((current) => ({
      ...current,
      commerce: { ...current.commerce, [field]: event.target.value },
    }));

  const setTrust = (field) => (event) =>
    setForm((current) => ({
      ...current,
      trust: { ...current.trust, [field]: event.target.value },
    }));

  const setHours = (lang) => (event) =>
    setForm((current) => ({
      ...current,
      seller: {
        ...current.seller,
        supportHours: { ...current.seller.supportHours, [lang]: event.target.value },
      },
    }));

  const save = (event) => {
    event.preventDefault();
    updateSettings(
      {
        seller: {
          ...form.seller,
          responsePromise: Number(form.seller.responsePromise) || 24,
        },
        commerce: {
          ...form.commerce,
          returnDays: Number(form.commerce.returnDays) || 7,
          vatRate: Number(form.commerce.vatRate) || 0,
        },
        trust: form.trust,
      },
      'seller, commerce, trust',
    );
    toast(t('admin.saved'));
  };

  const fields = [
    { key: 'legalName', label: t('seller.legalName') },
    { key: 'registrationNumber', label: t('seller.registrationNumber'), ltr: true },
    { key: 'nationalId', label: t('seller.nationalId'), ltr: true },
    { key: 'economicCode', label: t('seller.economicCode'), ltr: true },
    { key: 'phone', label: t('seller.phone'), ltr: true },
    { key: 'email', label: t('seller.email'), ltr: true },
    { key: 'postalCode', label: t('seller.postalCode'), ltr: true },
  ];

  return (
    <form onSubmit={save} className="space-y-4">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.sellerSection')}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.key}>
              <label htmlFor={`seller-${field.key}`} className="text-[11px] text-muted">
                {field.label}
              </label>
              <input
                id={`seller-${field.key}`}
                value={form.seller[field.key] ?? ''}
                onChange={setSeller(field.key)}
                dir={field.ltr ? 'ltr' : undefined}
                className={textField}
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label htmlFor="seller-address" className="text-[11px] text-muted">
              {t('seller.address')}
            </label>
            <input
              id="seller-address"
              value={form.seller.address ?? ''}
              onChange={setSeller('address')}
              className={textField}
            />
          </div>
          <div>
            <label htmlFor="seller-hours-fa" className="text-[11px] text-muted">
              {t('seller.supportHours')} (FA)
            </label>
            <input
              id="seller-hours-fa"
              value={form.seller.supportHours?.fa ?? ''}
              onChange={setHours('fa')}
              className={textField}
            />
          </div>
          <div>
            <label htmlFor="seller-hours-en" className="text-[11px] text-muted">
              {t('seller.supportHours')} (EN)
            </label>
            <input
              id="seller-hours-en"
              value={form.seller.supportHours?.en ?? ''}
              onChange={setHours('en')}
              className={textField}
              dir="ltr"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.commerceSection')}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="commerce-return" className="text-[11px] text-muted">
              {t('admin.returnDays')}
            </label>
            <input
              id="commerce-return"
              type="number"
              min="1"
              value={form.commerce.returnDays}
              onChange={setCommerce('returnDays')}
              className={textField}
              dir="ltr"
            />
          </div>
          <div>
            <label htmlFor="commerce-vat" className="text-[11px] text-muted">
              {t('admin.vatRate')}
            </label>
            <input
              id="commerce-vat"
              type="number"
              min="0"
              max="30"
              value={form.commerce.vatRate}
              onChange={setCommerce('vatRate')}
              className={textField}
              dir="ltr"
            />
          </div>
          <div>
            <label htmlFor="commerce-sale" className="text-[11px] text-muted">
              {t('admin.saleEndsAt')}
            </label>
            <input
              id="commerce-sale"
              type="datetime-local"
              value={String(form.commerce.saleEndsAt ?? '').slice(0, 16)}
              onChange={setCommerce('saleEndsAt')}
              className={textField}
              dir="ltr"
            />
          </div>
          <div>
            <label htmlFor="commerce-promise" className="text-[11px] text-muted">
              {t('admin.responsePromise')}
            </label>
            <input
              id="commerce-promise"
              type="number"
              min="1"
              value={form.seller.responsePromise}
              onChange={setSeller('responsePromise')}
              className={textField}
              dir="ltr"
            />
          </div>
          <div>
            <label htmlFor="commerce-ship-fa" className="text-[11px] text-muted">
              {t('delivery.title')} (FA)
            </label>
            <input
              id="commerce-ship-fa"
              value={form.commerce.shippingEstimate?.fa ?? ''}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  commerce: {
                    ...current.commerce,
                    shippingEstimate: { ...current.commerce.shippingEstimate, fa: event.target.value },
                  },
                }))
              }
              className={textField}
            />
          </div>
          <div>
            <label htmlFor="commerce-ship-en" className="text-[11px] text-muted">
              {t('delivery.title')} (EN)
            </label>
            <input
              id="commerce-ship-en"
              value={form.commerce.shippingEstimate?.en ?? ''}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  commerce: {
                    ...current.commerce,
                    shippingEstimate: { ...current.commerce.shippingEstimate, en: event.target.value },
                  },
                }))
              }
              className={textField}
              dir="ltr"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.trustSection')}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            { key: 'enamad', label: t('admin.enamad') },
            { key: 'samandehi', label: t('admin.samandehi') },
            { key: 'zarinpal', label: t('admin.zarinpal') },
          ].map((field) => (
            <div key={field.key}>
              <label htmlFor={`trust-${field.key}`} className="text-[11px] text-muted">
                {field.label}
              </label>
              <input
                id={`trust-${field.key}`}
                value={form.trust[field.key] ?? ''}
                onChange={setTrust(field.key)}
                dir="ltr"
                className={textField}
              />
            </div>
          ))}
        </div>
      </section>

      <button type="submit" className="btn-primary">
        <Save className="h-4 w-4" aria-hidden="true" />
        {t('admin.save')}
      </button>
    </form>
  );
}
