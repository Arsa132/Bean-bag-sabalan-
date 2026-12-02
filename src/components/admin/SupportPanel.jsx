import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useLocale } from '../../i18n/LocaleContext';
import {
  logAudit,
  readReturns,
  readTickets,
  RETURN_STATUSES,
  updateReturn,
  updateTicket,
} from '../../lib/compliance';

const STATUS_KEYS = {
  submitted: 'supportPage.statusSubmitted',
  approved: 'supportPage.statusApproved',
  rejected: 'supportPage.statusRejected',
  refunded: 'supportPage.statusRefunded',
  open: 'supportPage.statusOpen',
  answered: 'supportPage.statusAnswered',
  closed: 'supportPage.statusClosed',
};

export default function SupportPanel({ view = 'all' }) {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, date, num } = useLocale();
  const [tick, setTick] = useState(0);

  const tickets = readTickets();
  const returns = readReturns();

  const setTicket = (ticket, status) => {
    updateTicket(ticket.id, { status });
    logAudit({ actor: user, action: 'ticket.status', detail: `${ticket.number}:${status}` });
    setTick((value) => value + 1);
    toast(t('admin.saved'));
  };

  const setReturn = (request, status) => {
    updateReturn(request.id, { status });
    logAudit({ actor: user, action: 'return.status', detail: `${request.code}:${status}` });
    setTick((value) => value + 1);
    toast(t('admin.saved'));
  };

  const showReturns = view !== 'tickets';
  const showTickets = view !== 'returns';

  return (
    <div className="space-y-4" data-tick={tick}>
      {showReturns ? (
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.tabReturns')}</h2>
        {returns.length ? (
          <ul className="mt-3 space-y-2.5">
            {returns.map((request) => (
              <li key={request.id} className="rounded-xl bg-blush/30 p-3 text-[11px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-plum" dir="ltr">
                    {request.code}
                  </p>
                  <span className="text-muted">{date(request.createdAt)}</span>
                </div>
                <p className="mt-1 text-muted">
                  {request.itemName?.fa ?? request.itemId} · {request.orderCode || '—'} ·{' '}
                  {request.name}
                </p>
                <p className="mt-1 text-muted">
                  {t('supportPage.status')}: {t(STATUS_KEYS[request.status] ?? 'supportPage.statusOpen')}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {RETURN_STATUSES.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setReturn(request, status)}
                      aria-pressed={request.status === status}
                      className={`rounded-full px-2.5 py-1 text-[10px] transition ${
                        request.status === status
                          ? 'bg-brand text-white'
                          : 'bg-white text-plum ring-1 ring-blush-deep hover:bg-blush'
                      }`}
                    >
                      {t(STATUS_KEYS[status])}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12px] text-muted">{t('admin.returnsEmpty')}</p>
        )}
      </section>
      ) : null}

      {showTickets ? (
      <section className="rounded-2xl bg-white p-5 ring-1 ring-blush-deep/60">
        <h2 className="font-serif text-base text-plum">{t('admin.tabTickets')}</h2>
        {tickets.length ? (
          <ul className="mt-3 space-y-2.5">
            {tickets.map((ticket) => (
              <li key={ticket.id} className="rounded-xl bg-blush/30 p-3 text-[11px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-plum" dir="ltr">
                    {ticket.number}
                  </p>
                  <span className="text-muted">
                    {date(ticket.createdAt)} · {t(STATUS_KEYS[ticket.status] ?? 'supportPage.statusOpen')}
                  </span>
                </div>
                <p className="mt-1 font-medium text-ink">{ticket.subject}</p>
                <p className="mt-1 line-clamp-2 text-muted">{ticket.message}</p>
                <p className="mt-1 text-muted">
                  {ticket.name} · <span dir="ltr">{ticket.phone || ticket.email}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTicket(ticket, 'answered')}
                    className="rounded-lg border border-blush-deep px-2.5 py-1 text-[10px] text-plum transition hover:bg-blush"
                  >
                    {t('admin.markAnswered')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTicket(ticket, 'closed')}
                    className="rounded-lg border border-blush-deep px-2.5 py-1 text-[10px] text-plum transition hover:bg-blush"
                  >
                    {t('admin.markClosed')}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[12px] text-muted">{t('admin.ticketsEmpty')}</p>
        )}
      </section>
      ) : null}
      <p className="text-[10px] text-muted">{num(returns.length + tickets.length)} · {t('admin.onlyAdmins')}</p>
    </div>
  );
}
