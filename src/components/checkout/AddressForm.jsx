import { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { provinces, findProvince } from '../../data/provinces';
import { useLocale } from '../../i18n/LocaleContext';
import { isValidMobile } from '../../context/AuthContext';
import { toEnDigits } from '../../i18n/format';
import { FieldError } from '../ui';
import MapPicker from './MapPicker';

const blank = {
  recipient: '',
  mobile: '',
  provinceId: '',
  cityId: '',
  full: '',
  postal: '',
  unit: '',
  note: '',
  lat: null,
  lng: null,
  isDefault: false,
};

export default function AddressForm({ initial, onSubmit, onCancel }) {
  const { t, pick } = useLocale();
  const [form, setForm] = useState({ ...blank, ...initial });
  const [errors, setErrors] = useState({});
  const [mapOpen, setMapOpen] = useState(false);

  const cities = useMemo(() => findProvince(form.provinceId)?.cities ?? [], [form.provinceId]);

  const set = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === 'provinceId' ? { cityId: '' } : {}),
    }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.recipient.trim()) next.recipient = 'address.err.recipient';
    if (!isValidMobile(form.mobile)) next.mobile = 'address.err.mobile';
    if (!form.provinceId) next.province = 'address.err.province';
    if (!form.cityId) next.city = 'address.err.city';
    if (form.full.trim().length < 8) next.full = 'address.err.full';
    if (!/^\d{10}$/.test(toEnDigits(form.postal))) next.postal = 'address.err.postal';
    return next;
  };

  const submit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    onSubmit({
      ...form,
      mobile: toEnDigits(form.mobile).trim(),
      postal: toEnDigits(form.postal).trim(),
    });
  };

  const errorFor = (field) => (errors[field] ? t(errors[field]) : '');
  const fieldClass = (field) => `field ${errors[field] ? 'field-invalid' : ''}`;

  return (
    <form onSubmit={submit} noValidate className="space-y-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="addr-recipient" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.recipient')}
          </label>
          <input
            id="addr-recipient"
            type="text"
            autoComplete="name"
            value={form.recipient}
            onChange={set('recipient')}
            placeholder={t('address.recipientPlaceholder')}
            aria-invalid={Boolean(errors.recipient)}
            aria-describedby={errors.recipient ? 'addr-recipient-error' : undefined}
            className={fieldClass('recipient')}
          />
          <FieldError id="addr-recipient-error" message={errorFor('recipient')} />
        </div>

        <div>
          <label htmlFor="addr-mobile" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.mobile')}
          </label>
          <input
            id="addr-mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            value={form.mobile}
            onChange={set('mobile')}
            placeholder={t('auth.mobilePlaceholder')}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'addr-mobile-error' : undefined}
            className={`${fieldClass('mobile')} text-start`}
          />
          <FieldError id="addr-mobile-error" message={errorFor('mobile')} />
        </div>

        <div>
          <label htmlFor="addr-province" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.province')}
          </label>
          <select
            id="addr-province"
            value={form.provinceId}
            onChange={set('provinceId')}
            aria-invalid={Boolean(errors.province)}
            className={fieldClass('province')}
          >
            <option value="">{t('address.provincePlaceholder')}</option>
            {provinces.map((province) => (
              <option key={province.id} value={province.id}>
                {pick(province.name)}
              </option>
            ))}
          </select>
          <FieldError id="addr-province-error" message={errorFor('province')} />
        </div>

        <div>
          <label htmlFor="addr-city" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.city')}
          </label>
          <select
            id="addr-city"
            value={form.cityId}
            onChange={set('cityId')}
            disabled={!form.provinceId}
            aria-invalid={Boolean(errors.city)}
            className={`${fieldClass('city')} disabled:bg-blush/40`}
          >
            <option value="">{form.provinceId ? t('address.cityPlaceholder') : t('address.cityFirst')}</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {pick(city.name)}
              </option>
            ))}
          </select>
          <FieldError id="addr-city-error" message={errorFor('city')} />
        </div>
      </div>

      <div>
        <label htmlFor="addr-full" className="mb-1.5 block text-[12px] font-medium text-plum">
          {t('address.full')}
        </label>
        <textarea
          id="addr-full"
          rows={2}
          value={form.full}
          onChange={set('full')}
          placeholder={t('address.fullPlaceholder')}
          aria-invalid={Boolean(errors.full)}
          aria-describedby={errors.full ? 'addr-full-error' : undefined}
          className={`${fieldClass('full')} resize-none`}
        />
        <FieldError id="addr-full-error" message={errorFor('full')} />
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="addr-postal" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.postal')}
          </label>
          <input
            id="addr-postal"
            type="text"
            inputMode="numeric"
            dir="ltr"
            maxLength={10}
            value={form.postal}
            onChange={set('postal')}
            placeholder={t('address.postalPlaceholder')}
            aria-invalid={Boolean(errors.postal)}
            aria-describedby={errors.postal ? 'addr-postal-error' : undefined}
            className={`${fieldClass('postal')} text-start`}
          />
          <FieldError id="addr-postal-error" message={errorFor('postal')} />
        </div>

        <div>
          <label htmlFor="addr-unit" className="mb-1.5 block text-[12px] font-medium text-plum">
            {t('address.unit')}{' '}
            <span className="font-normal text-muted">({t('common.optional')})</span>
          </label>
          <input
            id="addr-unit"
            type="text"
            value={form.unit}
            onChange={set('unit')}
            placeholder={t('address.unitPlaceholder')}
            className="field"
          />
        </div>
      </div>

      <div>
        <label htmlFor="addr-note" className="mb-1.5 block text-[12px] font-medium text-plum">
          {t('address.note')}
        </label>
        <input
          id="addr-note"
          type="text"
          value={form.note}
          onChange={set('note')}
          placeholder={t('address.notePlaceholder')}
          className="field"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMapOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blush-deep bg-white px-3 py-2 text-[12px] text-plum transition hover:bg-blush"
        >
          <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
          {form.lat ? t('address.mapPicked', { lat: form.lat, lng: form.lng }) : t('address.map')}
        </button>

        <label className="flex cursor-pointer items-center gap-2 text-[12px] text-plum">
          <input
            type="checkbox"
            checked={form.isDefault}
            onChange={set('isDefault')}
            className="h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
          />
          {t('address.setDefault')}
        </label>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        {onCancel ? (
          <button type="button" onClick={onCancel} className="btn-ghost py-2.5 text-[12px]">
            {t('address.cancel')}
          </button>
        ) : null}
        <button type="submit" className="btn-primary py-2.5 text-[12px]">
          {t('address.saveAddress')}
        </button>
      </div>

      <MapPicker
        open={mapOpen}
        initial={form.lat ? { lat: form.lat, lng: form.lng } : null}
        onClose={() => setMapOpen(false)}
        onPick={(pin) => setForm((current) => ({ ...current, ...pin }))}
      />
    </form>
  );
}
