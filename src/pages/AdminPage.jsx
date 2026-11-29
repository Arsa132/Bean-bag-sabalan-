import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BadgeCheck,
  FileText,
  LayoutDashboard,
  LifeBuoy,
  RotateCcw,
  ScrollText,
  Settings,
  ShieldAlert,
  Star,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../i18n/LocaleContext';
import { logAudit } from '../lib/compliance';
import AdminDashboard from '../components/admin/AdminDashboard';
import SettingsPanel from '../components/admin/SettingsPanel';
import LegalEditor from '../components/admin/LegalEditor';
import ClaimsPanel from '../components/admin/ClaimsPanel';
import ModerationPanel from '../components/admin/ModerationPanel';
import SupportPanel from '../components/admin/SupportPanel';
import AuditPanel from '../components/admin/AuditPanel';

const TABS = [
  { id: 'dashboard', label: 'admin.tabDashboard', Icon: LayoutDashboard },
  { id: 'settings', label: 'admin.tabSettings', Icon: Settings },
  { id: 'legal', label: 'admin.tabLegal', Icon: FileText },
  { id: 'claims', label: 'admin.tabClaims', Icon: BadgeCheck },
  { id: 'reviews', label: 'admin.tabReviews', Icon: Star },
  { id: 'returns', label: 'admin.tabReturns', Icon: RotateCcw },
  { id: 'tickets', label: 'admin.tabTickets', Icon: LifeBuoy },
  { id: 'audit', label: 'admin.tabAudit', Icon: ScrollText },
];

export default function AdminPage() {
  const { user, openLogin } = useAuth();
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'dashboard';

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    if (user && !isAdmin) {
      logAudit({ actor: user, action: 'admin.denied', detail: 'role check failed' });
    }
  }, [user, isAdmin]);

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-brand">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-serif text-xl text-plum">{t('admin.title')}</h1>
        <p className="mt-2 text-sm text-muted">{t('admin.loginRequired')}</p>
        <button type="button" onClick={() => openLogin('signin')} className="btn-primary mt-6">
          <User className="h-4 w-4" aria-hidden="true" />
          {t('auth.signIn')}
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-error/10 text-error">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-serif text-xl text-plum">{t('admin.forbidden')}</h1>
        <p className="mt-2 text-sm text-muted">{t('admin.forbiddenCopy')}</p>
        <Link to="/" className="btn-ghost mt-6">
          {t('common.backHome')}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-8 sm:px-8">
      <header>
        <h1 className="font-serif text-2xl text-plum sm:text-3xl">{t('admin.title')}</h1>
        <p className="mt-1.5 text-sm text-muted">{t('admin.subtitle')}</p>
        <p className="mt-1 text-[10px] text-muted">{t('admin.onlyAdmins')}</p>
      </header>

      <div
        role="tablist"
        aria-label={t('admin.title')}
        className="mt-5 flex gap-1 overflow-x-auto rounded-xl bg-blush/60 p-1 no-scrollbar"
      >
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams({ tab: id }, { replace: true })}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-[11px] font-medium transition ${
              tab === id ? 'bg-white text-plum shadow-card' : 'text-plum/60 hover:text-plum'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {t(label)}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {tab === 'dashboard' ? <AdminDashboard /> : null}
        {tab === 'settings' ? <SettingsPanel /> : null}
        {tab === 'legal' ? <LegalEditor /> : null}
        {tab === 'claims' ? <ClaimsPanel /> : null}
        {tab === 'reviews' ? <ModerationPanel /> : null}
        {tab === 'returns' ? <SupportPanel view="returns" /> : null}
        {tab === 'tickets' ? <SupportPanel view="tickets" /> : null}
        {tab === 'audit' ? <AuditPanel /> : null}
      </div>
    </div>
  );
}
