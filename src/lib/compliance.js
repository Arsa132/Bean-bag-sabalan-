import { makeId, readStore, writeStore } from './storage';

/**
 * Compliance, consent and back-office data for the store.
 *
 * This storefront has no server: every record below lives in the browser's
 * localStorage under the `velvetique:` prefix, exactly like carts, orders and
 * accounts. The shapes mirror what a real backend would store, so the same UI
 * can be wired to an API later without changing the screens.
 */

export const TERMS_VERSION = '2026-11-01';
export const PRIVACY_VERSION = '2026-11-01';
export const COOKIE_POLICY_VERSION = '2026-11-01';

export const defaultSettings = {
  seller: {
    legalName: '',
    brandName: 'ولوتیک بیوتی',
    registrationNumber: '',
    nationalId: '',
    economicCode: '',
    address: '',
    postalCode: '',
    phone: '',
    email: '',
    supportHours: { fa: 'شنبه تا پنجشنبه، ۹ تا ۲۱', en: 'Saturday–Thursday, 9am–9pm' },
    responsePromise: 24,
  },
  commerce: {
    returnDays: 7,
    vatRate: 9,
    vatIncluded: true,
    shippingEstimate: { fa: '۳ تا ۵ روز کاری', en: '3–5 business days' },
    saleEndsAt: '2026-12-05T23:59:00+03:30',
  },
  trust: {
    enamad: '',
    samandehi: '',
    zarinpal: '',
  },
  claims: {
    dermTested: {
      enabled: true,
      source: {
        fa: 'آزمون درماتولوژیک روی ۳۰ داوطلب، آزمایشگاه همکار، گزارش شمارهٔ D-1404-118',
        en: 'Dermatological test on 30 volunteers, partner laboratory, report D-1404-118',
      },
    },
    clinicallyProven: {
      enabled: false,
      source: {
        fa: 'در صورت وجود گزارش بالینی، منبع و شمارهٔ آن را اینجا وارد کنید.',
        en: 'Add the clinical report reference here once it exists.',
      },
    },
    crueltyFree: {
      enabled: true,
      source: {
        fa: 'تعهد کتبی تأمین‌کننده مبنی بر عدم آزمایش روی حیوانات، ۱۴۰۴',
        en: 'Written supplier commitment against animal testing, 2025',
      },
    },
  },
  legal: {
    reviewedByLawyer: false,
    reviewedAt: null,
    overrides: {},
  },
  backup: {
    lastAt: null,
    reminderDays: 7,
  },
};

function isPlainObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value);
}

function merge(base, patch) {
  const out = { ...base };
  Object.entries(patch || {}).forEach(([key, value]) => {
    out[key] = isPlainObject(value) && isPlainObject(base?.[key]) ? merge(base[key], value) : value;
  });
  return out;
}

export function readSettings() {
  return merge(defaultSettings, readStore('settings', {}) || {});
}

export function writeSettings(patch) {
  const next = merge(readSettings(), patch);
  writeStore('settings', next);
  return next;
}

export function resetSettings() {
  writeStore('settings', defaultSettings);
  return defaultSettings;
}

/* ---------------------------------------------------------------- consents */

function allConsents() {
  return readStore('consents', {});
}

export function consentsFor(ownerKey = 'guest') {
  return allConsents()[ownerKey] ?? [];
}

export function recordConsent(ownerKey, entry) {
  const all = allConsents();
  const record = {
    id: makeId('cns'),
    at: new Date().toISOString(),
    granted: true,
    ...entry,
  };
  all[ownerKey] = [record, ...(all[ownerKey] ?? [])].slice(0, 80);
  writeStore('consents', all);
  return record;
}

export function latestConsent(ownerKey, type) {
  return consentsFor(ownerKey).find((item) => item.type === type) ?? null;
}

export function marketingState(ownerKey) {
  const email = latestConsent(ownerKey, 'marketing.email');
  const sms = latestConsent(ownerKey, 'marketing.sms');
  return {
    email: Boolean(email?.granted),
    sms: Boolean(sms?.granted),
  };
}

export function setMarketingConsent(ownerKey, channel, granted, source = 'preferences') {
  return recordConsent(ownerKey, {
    type: channel,
    version: PRIVACY_VERSION,
    granted,
    source,
  });
}

/* ------------------------------------------------------------ cookie prefs */

export function readCookiePrefs() {
  return readStore('cookiePrefs', null);
}

export function saveCookiePrefs({ analytics = false, marketing = false }) {
  const prefs = {
    necessary: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    savedAt: new Date().toISOString(),
    version: COOKIE_POLICY_VERSION,
  };
  writeStore('cookiePrefs', prefs);
  return prefs;
}

export function analyticsState() {
  return readStore('analytics', { enabled: false, loadedAt: null });
}

/**
 * Analytics is loaded only after the visitor grants consent. In this store the
 * "analytics module" is a consent-gated local session counter — no third-party
 * script is fetched until this runs.
 */
export function enableAnalytics(source = 'cookie-banner') {
  const sessions = readStore('analyticsSessions', []);
  const now = new Date().toISOString();
  writeStore('analytics', { enabled: true, loadedAt: now, source });
  writeStore('analyticsSessions', [{ id: makeId('sess'), at: now, path: window.location.pathname }, ...sessions].slice(0, 100));
  window.dispatchEvent(new CustomEvent('velvetique:analytics', { detail: { source } }));
}

export function disableAnalytics() {
  writeStore('analytics', { enabled: false, loadedAt: null });
}

/* ------------------------------------------------------------- preferences */

export function readPrefs() {
  return readStore('prefs', { reduceMotion: false });
}

export function writePrefs(patch) {
  const next = { ...readPrefs(), ...patch };
  writeStore('prefs', next);
  return next;
}

/* --------------------------------------------------------------- audit log */

export function readAudit() {
  return readStore('audit', []);
}

export function logAudit({ actor, action, detail }) {
  const entry = {
    id: makeId('log'),
    at: new Date().toISOString(),
    actor: actor?.email || actor?.name || 'system',
    action,
    detail: detail ?? '',
  };
  writeStore('audit', [entry, ...readAudit()].slice(0, 300));
  return entry;
}

/* ----------------------------------------------------------------- tickets */

export const TICKET_KINDS = ['contact', 'complaint', 'package', 'copyright'];

export function readTickets() {
  return readStore('tickets', []);
}

export function createTicket(data) {
  const ticket = {
    id: makeId('tkt'),
    number: `TK-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'open',
    createdAt: new Date().toISOString(),
    ...data,
  };
  writeStore('tickets', [ticket, ...readTickets()]);
  return ticket;
}

export function updateTicket(id, patch) {
  const next = readTickets().map((ticket) => (ticket.id === id ? { ...ticket, ...patch } : ticket));
  writeStore('tickets', next);
  return next;
}

/* --------------------------------------------------------- return requests */

export const RETURN_STATUSES = ['submitted', 'approved', 'rejected', 'refunded'];

export function readReturns() {
  return readStore('returns', []);
}

export function createReturnRequest(data) {
  const request = {
    id: makeId('ret'),
    code: `RT-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'submitted',
    createdAt: new Date().toISOString(),
    ...data,
  };
  writeStore('returns', [request, ...readReturns()]);
  return request;
}

export function updateReturn(id, patch) {
  const next = readReturns().map((item) => (item.id === id ? { ...item, ...patch } : item));
  writeStore('returns', next);
  return next;
}

export function findReturn(code) {
  const needle = String(code || '').trim().toUpperCase();
  if (!needle) return null;
  return readReturns().find((item) => item.code === needle || item.orderCode === needle) ?? null;
}

/* ----------------------------------------------------------------- reviews */

export function readUserReviews() {
  return readStore('userReviews', []);
}

export function addUserReview(review) {
  const entry = {
    id: makeId('rev'),
    createdAt: new Date().toISOString(),
    status: 'pending',
    ...review,
  };
  writeStore('userReviews', [entry, ...readUserReviews()]);
  return entry;
}

export function setReviewStatus(id, status) {
  writeStore(
    'userReviews',
    readUserReviews().map((review) => (review.id === id ? { ...review, status } : review)),
  );
  return readUserReviews();
}

export function visibleUserReviews(productId) {
  return readUserReviews().filter(
    (review) => review.productId === productId && review.status === 'approved',
  );
}

export function readReviewReports() {
  return readStore('reviewReports', []);
}

export function reportReview(data) {
  const entry = {
    id: makeId('rep'),
    status: 'open',
    createdAt: new Date().toISOString(),
    ...data,
  };
  writeStore('reviewReports', [entry, ...readReviewReports()]);
  return entry;
}

export function resolveReviewReport(id, status = 'resolved') {
  writeStore(
    'reviewReports',
    readReviewReports().map((item) => (item.id === id ? { ...item, status } : item)),
  );
  return readReviewReports();
}

/* -------------------------------------------------------- VAT / tax helper */

export function vatBreakdown(amount, settings = readSettings()) {
  const rate = Number(settings.commerce.vatRate) || 0;
  const total = Math.round(Number(amount) || 0);
  const net = Math.round((total * 100) / (100 + rate));
  return { rate, total, net, vat: total - net };
}

/* ------------------------------------------------------------- checklist */

export function complianceChecklist(settings = readSettings()) {
  const seller = settings.seller;
  return [
    { id: 'seller.legalName', ok: Boolean(seller.legalName), labelKey: 'admin.check.legalName' },
    {
      id: 'seller.registrationNumber',
      ok: Boolean(seller.registrationNumber),
      labelKey: 'admin.check.registration',
    },
    { id: 'seller.address', ok: Boolean(seller.address), labelKey: 'admin.check.address' },
    { id: 'seller.phone', ok: Boolean(seller.phone), labelKey: 'admin.check.phone' },
    { id: 'seller.email', ok: Boolean(seller.email), labelKey: 'admin.check.email' },
    { id: 'trust.enamad', ok: Boolean(settings.trust.enamad), labelKey: 'admin.check.enamad' },
    { id: 'trust.samandehi', ok: Boolean(settings.trust.samandehi), labelKey: 'admin.check.samandehi' },
    { id: 'legal.reviewed', ok: Boolean(settings.legal.reviewedByLawyer), labelKey: 'admin.check.legalReviewed' },
    {
      id: 'claims.clinical',
      ok: !settings.claims.clinicallyProven.enabled || Boolean(settings.claims.clinicallyProven.source?.fa),
      labelKey: 'admin.check.claimsSource',
    },
    { id: 'commerce.returnDays', ok: Number(settings.commerce.returnDays) > 0, labelKey: 'admin.check.returnDays' },
    { id: 'commerce.vat', ok: Number(settings.commerce.vatRate) > 0, labelKey: 'admin.check.vat' },
    { id: 'backup', ok: Boolean(settings.backup.lastAt), labelKey: 'admin.check.backup' },
  ];
}

export function recordBackup(actor) {
  const at = new Date().toISOString();
  const next = writeSettings({ backup: { lastAt: at } });
  logAudit({ actor, action: 'backup.recorded', detail: at });
  return next;
}
