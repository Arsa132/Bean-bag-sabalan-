import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Headset,
  LifeBuoy,
  MessageSquareWarning,
  PackageSearch,
  RotateCcw,
  Search,
  Send,
} from 'lucide-react';
import { products } from '../data/products';
import { useAuth } from '../context/AuthContext';
import { useCompliance } from '../context/ComplianceContext';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../i18n/LocaleContext';
import {
  createReturnRequest,
  createTicket,
  findReturn,
  readReturns,
  readTickets,
} from '../lib/compliance';
import { findOrder } from '../lib/orders';
import { sanitizeMultiline, sanitizeText } from '../lib/security';

const TABS = [
  { id: 'contact', label: 'supportPage.tabContact', Icon: Headset },
  { id: 'complaint', label: 'supportPage.tabComplaint', Icon: MessageSquareWarning },
  { id: 'return', label: 'supportPage.tabReturn', Icon: RotateCcw },
  { id: 'package', label: 'supportPage.tabPackage', Icon: PackageSearch },
];

function TicketForm({ kind }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLocale();
  const { settings } = useCompliance();
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.mobile ?? '',
    orderCode: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [ticket, setTicket] = useState(null);

  const set = (field) => (event) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    const name = sanitizeText(form.name, 80);
    const message = sanitizeMultiline(form.message, 2000);
    if (!name || !message || !form.subject.trim()) {
      setError(t('common.requiredField'));
      return;
    }
    const created = createTicket({
      kind,
      name,
      email: sanitizeText(form.email, 120),
      phone: sanitizeText(form.phone, 20),
      orderCode: sanitizeText(form.orderCode, 40),
      subject: sanitizeText(form.subject, 120),
      message,
      userId: user?.id ?? null,
    });
    setTicket(created);
    setError('');
    toast(t('toast.ticket', { number: created.number }));
  };

  if (ticket) {
    return (
      <div className="rounded-xl bg-success/10 p-5 text-center">
        <CheckCircle2 className="mx-auto h-7 w-7 text-success" aria-hidden="true" />
        <p className="mt-2 text-[13px] font-semibold text-success">
          {t('supportPage.ticket', { number: ticket.number })}
        </p>
        <p className="mt-1 text-[11px] text-muted">
          {t('supportPage.responsePromise', { hours: settings.seller.responsePromise })}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor={`${kind}-name`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.name')}
        </label>
        <input id={`${kind}-name`} value={form.name} onChange={set('name')} className="field" />
      </div>
      <div>
        <label htmlFor={`${kind}-phone`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.phone')}
        </label>
        <input
          id={`${kind}-phone`}
          dir="ltr"
          value={form.phone}
          onChange={set('phone')}
          className="field text-start"
        />
      </div>
      <div>
        <label htmlFor={`${kind}-email`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.email')}
        </label>
        <input
          id={`${kind}-email`}
          type="email"
          dir="ltr"
          value={form.email}
          onChange={set('email')}
          className="field text-start"
        />
      </div>
      <div>
        <label htmlFor={`${kind}-order`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.orderCode')}
        </label>
        <input
          id={`${kind}-order`}
          dir="ltr"
          value={form.orderCode}
          onChange={set('orderCode')}
          className="field text-start"
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${kind}-subject`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.subject')}
        </label>
        <input id={`${kind}-subject`} value={form.subject} onChange={set('subject')} className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${kind}-message`} className="mb-1 block text-[11px] text-muted">
          {t('supportPage.message')}
        </label>
        <textarea
          id={`${kind}-message`}
          rows={4}
          value={form.message}
          onChange={set('message')}
          className="field resize-y"
        />
      </div>
      {error ? (
        <p role="alert" className="text-[11px] text-error sm:col-span-2">
          {error}
        </p>
      ) : null}
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden="true" />
          {t('supportPage.send')}
        </button>
      </div>
    </form>
  );
}

function ReturnForm() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, pick } = useLocale();
  const { settings } = useCompliance();
  const [form, setForm] = useState({
    name: user?.name ?? '',
    orderCode: '',
    itemId: products[0].id,
    reason: 'change',
    opened: false,
  });
  const [request, setRequest] = useState(null);
  const [blocked, setBlocked] = useState(false);

  const reasons = [
    { id: 'change', label: t('supportPage.returnReasonChange') },
    { id: 'wrong', label: t('supportPage.returnReasonWrong') },
    { id: 'damaged', label: t('supportPage.returnReasonDamaged') },
    { id: 'allergy', label: t('supportPage.returnReasonAllergy') },
  ];

  const submit = (event) => {
    event.preventDefault();
    if (form.opened) {
      setBlocked(true);
      return;
    }
    const order = findOrder(form.orderCode);
    const product = products.find((item) => item.id === form.itemId);
    const created = createReturnRequest({
      orderCode: sanitizeText(form.orderCode, 40),
      name: sanitizeText(form.name, 80),
      itemId: form.itemId,
      itemName: product?.name ?? { fa: '', en: '' },
      reason: form.reason,
      refundAmount: order?.totals?.total ?? null,
      userId: user?.id ?? null,
    });
    setRequest(created);
    setBlocked(false);
    toast(t('toast.return', { code: created.code }));
  };

  if (request) {
    return (
      <div className="rounded-xl bg-success/10 p-5">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          {t('supportPage.returnCode', { code: request.code })}
        </p>
        <p className="mt-2 text-[11px] text-muted">
          {t('supportPage.refundStatus')}: {t(`supportPage.status${request.status[0].toUpperCase()}${request.status.slice(1)}`)}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <div>
        <label htmlFor="return-name" className="mb-1 block text-[11px] text-muted">
          {t('supportPage.name')}
        </label>
        <input
          id="return-name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="return-order" className="mb-1 block text-[11px] text-muted">
          {t('supportPage.orderCode')}
        </label>
        <input
          id="return-order"
          dir="ltr"
          value={form.orderCode}
          onChange={(event) => setForm((current) => ({ ...current, orderCode: event.target.value }))}
          className="field text-start"
        />
      </div>
      <div>
        <label htmlFor="return-item" className="mb-1 block text-[11px] text-muted">
          {t('supportPage.returnItem')}
        </label>
        <select
          id="return-item"
          value={form.itemId}
          onChange={(event) => setForm((current) => ({ ...current, itemId: event.target.value }))}
          className="field"
        >
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {pick(product.name)}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="return-reason" className="mb-1 block text-[11px] text-muted">
          {t('supportPage.returnReason')}
        </label>
        <select
          id="return-reason"
          value={form.reason}
          onChange={(event) => setForm((current) => ({ ...current, reason: event.target.value }))}
          className="field"
        >
          {reasons.map((reason) => (
            <option key={reason.id} value={reason.id}>
              {reason.label}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-start gap-2 rounded-lg bg-blush/40 p-3 text-[11px] leading-relaxed text-plum sm:col-span-2">
        <input
          type="checkbox"
          checked={form.opened}
          onChange={(event) => {
            setForm((current) => ({ ...current, opened: event.target.checked }));
            setBlocked(false);
          }}
          className="mt-0.5 h-4 w-4 rounded border-blush-deep text-brand focus:ring-brand/30"
        />
        <span>
          {t('supportPage.returnOpened')}
          <span className="mt-0.5 block text-[10px] text-muted">{t('supportPage.returnOpenedNote')}</span>
        </span>
      </label>

      {blocked ? (
        <p role="alert" className="flex items-start gap-1.5 rounded-lg bg-error/10 p-3 text-[11px] text-error sm:col-span-2">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {t('supportPage.returnOpenedNote')}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary w-full sm:w-auto">
          {t('supportPage.returnSubmit')}
        </button>
        <p className="mt-2 text-[10px] text-muted">
          {t('supportPage.returnCopy', { days: settings.commerce.returnDays })}
        </p>
      </div>
    </form>
  );
}

function Lookup() {
  const { t, date } = useLocale();
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const search = (event) => {
    event.preventDefault();
    const needle = code.trim().toUpperCase();
    if (!needle) return;
    const ticket = readTickets().find((item) => item.number?.toUpperCase() === needle);
    const request = findReturn(needle);
    if (ticket) {
      setResult({ kind: 'ticket', item: ticket });
      setNotFound(false);
      return;
    }
    if (request) {
      setResult({ kind: 'return', item: request });
      setNotFound(false);
      return;
    }
    setResult(null);
    setNotFound(true);
  };

  return (
    <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
      <h2 className="flex items-center gap-2 font-serif text-base text-plum">
        <LifeBuoy className="h-4 w-4 text-brand" aria-hidden="true" />
        {t('supportPage.lookup')}
      </h2>
      <form onSubmit={search} className="mt-3 flex gap-2">
        <label htmlFor="support-lookup" className="sr-only">
          {t('supportPage.lookup')}
        </label>
        <input
          id="support-lookup"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={t('supportPage.lookupPlaceholder')}
          dir="ltr"
          className="field text-start"
        />
        <button type="submit" className="btn-ghost shrink-0 px-4">
          <Search className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      {notFound ? (
        <p role="alert" className="mt-3 rounded-lg bg-error/10 p-3 text-[11px] text-error">
          {t('supportPage.notFound')}
        </p>
      ) : null}

      {result ? (
        <div className="mt-3 rounded-xl bg-blush/40 p-4 text-[12px]">
          <p className="font-semibold text-plum" dir="ltr">
            {result.kind === 'ticket' ? result.item.number : result.item.code}
          </p>
          <p className="mt-1 text-muted">
            {result.kind === 'ticket'
              ? result.item.subject
              : `${t('supportPage.returnItem')}: ${result.item.itemName?.fa ?? ''}`}
          </p>
          <p className="mt-1 text-muted">
            {t('supportPage.status')}:{' '}
            <span className="font-medium text-brand">
              {result.kind === 'ticket'
                ? t(`supportPage.status${result.item.status[0].toUpperCase()}${result.item.status.slice(1)}`)
                : t(`supportPage.status${result.item.status[0].toUpperCase()}${result.item.status.slice(1)}`)}
            </span>
          </p>
          <p className="mt-1 text-[10px] text-muted">{date(result.item.createdAt)}</p>
          {result.kind === 'return' ? (
            <p className="mt-1 text-[10px] text-muted">
              {t('supportPage.responsePromise', { hours: 48 })}
            </p>
          ) : null}
        </div>
      ) : null}

      {readReturns().length || readTickets().length ? (
        <p className="mt-3 text-[10px] text-muted">
          {t('supportPage.responsePromise', { hours: 24 })}
        </p>
      ) : null}
    </section>
  );
}

export default function SupportPage() {
  const { t } = useLocale();
  const { settings } = useCompliance();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'contact';
  const email = settings.seller.email || 'support@velvetique.example';

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-8 sm:px-8">
      <header>
        <span className="grid h-12 w-12 place-items-center rounded-full bg-blush text-brand">
          <Headset className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="mt-3 font-serif text-2xl text-plum sm:text-3xl">{t('supportPage.title')}</h1>
        <p className="mt-2 text-sm text-muted">{t('supportPage.subtitle')}</p>
        <p className="mt-1 text-[11px] text-brand">
          {t('supportPage.responsePromise', { hours: settings.seller.responsePromise })}
        </p>
      </header>

      <div
        role="tablist"
        aria-label={t('supportPage.title')}
        className="mt-6 flex gap-1 overflow-x-auto rounded-xl bg-blush/60 p-1 no-scrollbar"
      >
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams({ tab: id }, { replace: true })}
            className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-[11px] font-medium transition ${
              tab === id ? 'bg-white text-plum shadow-card' : 'text-plum/60 hover:text-plum'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {t(label)}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        {tab === 'contact' ? <TicketForm kind="contact" /> : null}
        {tab === 'complaint' ? (
          <div>
            <h2 className="font-serif text-lg text-plum">{t('supportPage.complaintTitle')}</h2>
            <p className="mt-1 mb-4 text-[11px] text-muted">{t('supportPage.complaintCopy')}</p>
            <TicketForm kind="complaint" />
          </div>
        ) : null}
        {tab === 'package' ? (
          <div>
            <h2 className="font-serif text-lg text-plum">{t('supportPage.packageTitle')}</h2>
            <p className="mt-1 mb-4 text-[11px] text-muted">{t('supportPage.packageCopy')}</p>
            <TicketForm kind="package" />
          </div>
        ) : null}
        {tab === 'return' ? (
          <div>
            <h2 className="font-serif text-lg text-plum">{t('supportPage.returnTitle')}</h2>
            <p className="mt-1 mb-4 text-[11px] text-muted">
              {t('supportPage.returnCopy', { days: settings.commerce.returnDays })}{' '}
              <Link to="/legal/returns" className="text-brand hover:underline">
                {t('footer.returns')}
              </Link>
            </p>
            <ReturnForm />
          </div>
        ) : null}
      </div>

      <Lookup />

      <section className="mt-4 rounded-2xl bg-plum p-5 text-white">
        <h2 className="font-serif text-base">{t('supportPage.copyrightTitle')}</h2>
        <p className="mt-1 text-[11px] leading-relaxed text-white/70">
          {t('supportPage.copyrightCopy')}
        </p>
        <a
          href={`mailto:${email}?subject=Copyright%20complaint`}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-[12px] font-medium transition hover:bg-white/10"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {email}
        </a>
      </section>
    </div>
  );
}
