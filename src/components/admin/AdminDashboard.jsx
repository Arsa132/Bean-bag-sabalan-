import { AlertTriangle, CheckCircle2, DatabaseBackup, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { useCompliance } from '../../context/ComplianceContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import { readOrders } from '../../lib/orders';
import { readReturns, readTickets, readUserReviews } from '../../lib/compliance';
import { isSecureConnection } from '../../lib/security';

export default function AdminDashboard() {
  const { checklist, settings, backup } = useCompliance();
  const { toast } = useToast();
  const { t, date, num } = useLocale();

  const missing = checklist.filter((item) => !item.ok);
  const stats = [
    { label: t('admin.statOrders'), value: readOrders().length },
    { label: t('admin.statReturns'), value: readReturns().length },
    { label: t('admin.statTickets'), value: readTickets().length },
    {
      label: t('admin.statReviews'),
      value: readUserReviews().filter((review) => review.status === 'pending').length,
    },
  ];

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-serif text-lg text-plum">
            <ShieldCheck className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('admin.checklist')}
          </h2>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
              missing.length ? 'bg-gold/20 text-plum' : 'bg-success/10 text-success'
            }`}
          >
            {missing.length
              ? t('admin.checklistMissing', { count: num(missing.length) })
              : t('admin.checklistOk')}
          </span>
        </div>
        <p className="mt-1 text-[11px] text-muted">{t('admin.checklistCopy')}</p>

        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {checklist.map((item) => (
            <li
              key={item.id}
              className={`flex items-start gap-2 rounded-lg p-2.5 text-[11px] leading-relaxed ${
                item.ok ? 'bg-success/5 text-muted' : 'bg-gold/15 text-plum'
              }`}
            >
              {item.ok ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
              ) : (
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              )}
              <span className="flex-1">{t(item.labelKey)}</span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-medium ${
                  item.ok ? 'bg-success/10 text-success' : 'bg-white text-plum'
                }`}
              >
                {item.ok ? t('admin.present') : t('admin.missing')}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
          <h2 className="flex items-center gap-2 font-serif text-base text-plum">
            <DatabaseBackup className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('admin.backup')}
          </h2>
          <p className="mt-1.5 text-[11px] text-muted">
            {settings.backup.lastAt
              ? t('admin.backupCopy', { date: date(settings.backup.lastAt) })
              : t('admin.backupNever')}
          </p>
          <button
            type="button"
            onClick={() => {
              backup();
              toast(t('toast.backup'));
            }}
            className="btn-ghost mt-3 py-2 text-[11px]"
          >
            {t('admin.backupNow')}
          </button>
        </section>

        <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
          <h2 className="flex items-center gap-2 font-serif text-base text-plum">
            <ImageIcon className="h-4 w-4 text-brand" aria-hidden="true" />
            {t('admin.imagePolicy')}
          </h2>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            {t('admin.imagePolicyCopy')}
          </p>
        </section>
      </div>

      <section
        className={`rounded-2xl p-4 text-[11px] leading-relaxed ring-1 ${
          isSecureConnection()
            ? 'bg-success/10 text-success ring-success/20'
            : 'bg-error/10 text-error ring-error/20'
        }`}
      >
        {isSecureConnection() ? t('security.https') : t('security.httpWarning')}
      </section>

      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.stats')}</h2>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-blush/40 p-3">
              <dt className="text-[10px] text-muted">{stat.label}</dt>
              <dd className="mt-1 font-serif text-lg font-bold text-plum">{num(stat.value)}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
