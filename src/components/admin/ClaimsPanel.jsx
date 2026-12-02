import { useState } from 'react';
import { Save } from 'lucide-react';
import { useCompliance } from '../../context/ComplianceContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import { logAudit } from '../../lib/compliance';

const CLAIMS = [
  { key: 'dermTested', labelKey: 'product.claimDerm' },
  { key: 'clinicallyProven', labelKey: 'product.claimClinical' },
  { key: 'crueltyFree', labelKey: 'product.claimCruelty' },
];

export default function ClaimsPanel() {
  const { settings, updateSettings } = useCompliance();
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, pick } = useLocale();
  const [form, setForm] = useState(settings.claims);

  const setClaim = (key, patch) =>
    setForm((current) => ({ ...current, [key]: { ...current[key], ...patch } }));

  const save = (event) => {
    event.preventDefault();
    updateSettings({ claims: form }, 'claims');
    logAudit({ actor: user, action: 'claims.updated', detail: 'claim labels' });
    toast(t('admin.saved'));
  };

  return (
    <form onSubmit={save} className="space-y-4">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.tabClaims')}</h2>
        <p className="mt-1 text-[11px] leading-relaxed text-muted">{t('admin.claimsCopy')}</p>
        <p className="mt-2 rounded-lg bg-gold/15 p-2.5 text-[10px] leading-relaxed text-plum">
          {t('admin.claimsReminder')}
        </p>

        <div className="mt-4 space-y-4">
          {CLAIMS.map(({ key, labelKey }) => (
            <div key={key} className="rounded-xl bg-blush/30 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[12px] font-semibold text-plum">{t(labelKey)}</h3>
                <label className="flex items-center gap-2 text-[11px] text-plum">
                  <input
                    type="checkbox"
                    checked={Boolean(form[key]?.enabled)}
                    onChange={(event) => setClaim(key, { enabled: event.target.checked })}
                    className="h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
                  />
                  {t('admin.claimEnabled')}
                </label>
              </div>
              <label htmlFor={`claim-${key}`} className="mt-2 block text-[10px] text-muted">
                {t('admin.claimSource')}
              </label>
              <textarea
                id={`claim-${key}`}
                rows={2}
                value={pick(form[key]?.source)}
                onChange={(event) =>
                  setClaim(key, {
                    source: { ...form[key]?.source, fa: event.target.value, en: event.target.value },
                  })
                }
                className="mt-1 w-full rounded-lg border border-blush-deep bg-white px-3 py-2 text-[11px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
              {form[key]?.enabled && !form[key]?.source?.fa ? (
                <p className="mt-1 text-[10px] text-error">{t('admin.check.claimsSource')}</p>
              ) : null}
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
