import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Lock, Mail, MessageSquare, ShieldCheck, Trash2, Wind } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCompliance } from '../../context/ComplianceContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import { readReturns, readTickets } from '../../lib/compliance';
import { readOrders } from '../../lib/orders';

export default function AccountPrivacy() {
  const { user, addresses, deleteAccount } = useAuth();
  const {
    consents,
    marketing,
    setMarketing,
    cookiePrefs,
    saveCookies,
    reduceMotion,
    setReduceMotion,
  } = useCompliance();
  const { toast } = useToast();
  const { t, date, isFa } = useLocale();
  const navigate = useNavigate();

  const [confirm, setConfirm] = useState('');
  const [deleting, setDeleting] = useState(false);

  const myOrders = readOrders().filter(
    (order) => order.userId === user.id || order.userEmail === user.email,
  );

  const download = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: user,
      orders: myOrders,
      addresses,
      consents,
      marketing,
      cookiePrefs,
      preferences: { reduceMotion },
      tickets: readTickets().filter((ticket) => ticket.userId === user.id),
      returns: readReturns().filter((request) => request.userId === user.id),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `velvetique-data-${user.id}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast(t('account.downloaded'));
  };

  const latest = (type) => consents.find((entry) => entry.type === type);

  const consentRows = [
    { type: 'terms', label: t('consent.termsAccepted') },
    { type: 'privacy', label: t('consent.privacyAccepted') },
  ];

  const toggles = [
    {
      id: 'marketing-email',
      Icon: Mail,
      label: t('consent.emailMarketing'),
      checked: marketing.email,
      onChange: (value) => setMarketing('marketing.email', value),
      saved: latest('marketing.email'),
    },
    {
      id: 'marketing-sms',
      Icon: MessageSquare,
      label: t('consent.smsMarketing'),
      checked: marketing.sms,
      onChange: (value) => setMarketing('marketing.sms', value),
      saved: latest('marketing.sms'),
    },
    {
      id: 'analytics',
      Icon: ShieldCheck,
      label: t('consent.analytics'),
      checked: Boolean(cookiePrefs?.analytics),
      onChange: (value) =>
        saveCookies({ analytics: value, marketing: Boolean(cookiePrefs?.marketing) }),
      saved: cookiePrefs,
    },
    {
      id: 'motion',
      Icon: Wind,
      label: t('consent.motion'),
      checked: reduceMotion,
      onChange: (value) => setReduceMotion(value),
      saved: null,
    },
  ];

  const keyword = t('account.deleteKeyword');

  return (
    <div className="space-y-4">
      <section className="rounded-xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="text-[12px] font-semibold text-plum">{t('account.dataTitle')}</h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{t('account.downloadCopy')}</p>
        <button type="button" onClick={download} className="btn-ghost mt-3 py-2.5 text-[12px]">
          <Download className="h-4 w-4" aria-hidden="true" />
          {t('account.download')}
        </button>
        <p className="mt-2 text-[10px] text-muted">{t('account.ordersMine')}</p>
      </section>

      <section className="rounded-xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="text-[12px] font-semibold text-plum">{t('account.consentsTitle')}</h2>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{t('consent.manageCopy')}</p>

        <ul className="mt-3 divide-y divide-blush-deep/60">
          {consentRows.map(({ type, label }) => {
            const entry = latest(type);
            return (
              <li key={type} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[12px]">
                <span className="text-plum">{label}</span>
                <span className="text-[11px] text-muted">
                  {entry ? t('consent.savedAt', { date: date(entry.at) }) : t('consent.notGiven')}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-3 space-y-2">
          {toggles.map(({ id, Icon, label, checked, onChange, saved }) => (
            <div key={id} className="rounded-lg bg-blush/40 p-3">
              <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-[12px] text-plum">
                <input
                  id={id}
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => onChange(event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
                />
                <span className="flex-1">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Icon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                    {label}
                  </span>
                  {saved?.savedAt || saved?.at ? (
                    <span className="mt-0.5 block text-[10px] text-muted">
                      {t('consent.savedAt', { date: date(saved.savedAt ?? saved.at) })}
                    </span>
                  ) : null}
                </span>
              </label>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-error/30 bg-error/5 p-5">
        <h2 className="flex items-center gap-1.5 text-[12px] font-semibold text-error">
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t('account.delete')}
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{t('account.deleteCopy')}</p>
        <p className="mt-1.5 rounded-lg bg-white/70 p-2.5 text-[11px] leading-relaxed text-plum">
          {t('account.deleteRetention')}
        </p>

        {deleting ? (
          <div className="mt-3 space-y-2">
            <label htmlFor="delete-confirm" className="block text-[11px] text-plum">
              {t('account.deleteConfirm')}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="delete-confirm"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                className="field py-2 text-[12px]"
                autoComplete="off"
              />
              <button
                type="button"
                disabled={confirm.trim() !== keyword}
                onClick={() => {
                  deleteAccount();
                  toast(t('account.deleteDone'));
                  navigate('/');
                }}
                className="shrink-0 rounded-lg bg-error px-4 py-2 text-[12px] font-semibold text-white transition hover:bg-error/90 disabled:opacity-40"
              >
                {t('account.delete')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeleting(false);
                  setConfirm('');
                }}
                className="btn-ghost shrink-0 py-2 text-[12px]"
              >
                {t('account.deleteCancel')}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setDeleting(true)}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-error/40 px-3.5 py-2 text-[12px] font-medium text-error transition hover:bg-error/10"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            {t('account.delete')}
          </button>
        )}
        <p className="mt-3 text-[10px] text-muted">{isFa ? 'درخواست حذف بلافاصله اجرا می‌شود.' : 'Deletion runs immediately.'}</p>
      </section>
    </div>
  );
}
