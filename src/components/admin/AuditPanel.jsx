import { readAudit } from '../../lib/compliance';
import { useLocale } from '../../i18n/LocaleContext';

export default function AuditPanel() {
  const { t, date } = useLocale();
  const entries = readAudit();

  if (!entries.length) {
    return (
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.tabAudit')}</h2>
        <p className="mt-2 text-[12px] text-muted">{t('admin.auditEmpty')}</p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
      <h2 className="font-serif text-base text-plum">{t('admin.tabAudit')}</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-start text-[11px]">
          <thead>
            <tr className="border-b border-blush-deep/70 text-muted">
              <th scope="col" className="py-2 pe-3 text-start font-medium">{t('admin.when')}</th>
              <th scope="col" className="py-2 pe-3 text-start font-medium">{t('admin.actor')}</th>
              <th scope="col" className="py-2 pe-3 text-start font-medium">{t('admin.action')}</th>
              <th scope="col" className="py-2 text-start font-medium">{t('admin.detail')}</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="border-b border-blush-deep/40">
                <td className="py-2 pe-3 text-muted">{date(entry.at)}</td>
                <td className="py-2 pe-3 text-ink" dir="ltr">{entry.actor}</td>
                <td className="py-2 pe-3 font-medium text-plum" dir="ltr">{entry.action}</td>
                <td className="py-2 text-muted" dir="ltr">{entry.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
