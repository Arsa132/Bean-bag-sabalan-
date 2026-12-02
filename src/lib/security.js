import { readStore, writeStore } from './storage';

/** Strips markup and control characters from free text before it is stored. */
export function sanitizeText(value, max = 2000) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, max);
}

/** Same as sanitizeText but keeps line breaks (messages, addresses). */
export function sanitizeMultiline(value, max = 4000) {
  return String(value ?? '')
    .replace(/[<>]/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, max);
}

/** 09121234567 -> 0912***4567 */
export function maskPhone(phone) {
  const digits = String(phone ?? '').replace(/\D/g, '');
  if (digits.length < 7) return '•••';
  return `${digits.slice(0, 4)}***${digits.slice(-4)}`;
}

/** Shows just enough of an address to recognise it in a list. */
export function maskAddress(address) {
  const text = String(address ?? '').trim();
  if (!text) return '—';
  return text.length <= 16 ? `${text.slice(0, 6)}…` : `${text.slice(0, 16)}…`;
}

export function maskEmail(email) {
  const [name, domain] = String(email ?? '').split('@');
  if (!domain) return '•••';
  return `${name.slice(0, 2)}***@${domain}`;
}

export const PASSWORD_RULES = [
  { key: 'security.rule.length', test: (value) => value.length >= 8 },
  { key: 'security.rule.letter', test: (value) => /[A-Za-z]/.test(value) },
  { key: 'security.rule.digit', test: (value) => /\d/.test(value) },
];

export function passwordIssues(password) {
  const value = String(password ?? '');
  return PASSWORD_RULES.filter((rule) => !rule.test(value)).map((rule) => rule.key);
}

/* ----------------------------------------------------------- rate limiting */

const THROTTLE_KEY = 'throttle';

function readThrottle() {
  return readStore(THROTTLE_KEY, {});
}

export function throttleStatus(key, { max = 5, windowMs = 15 * 60 * 1000, lockMs = 15 * 60 * 1000 } = {}) {
  const entry = readThrottle()[key];
  const now = Date.now();
  if (!entry) return { blocked: false, remaining: max, retryMs: 0 };
  if (entry.lockedUntil && entry.lockedUntil > now) {
    return { blocked: true, remaining: 0, retryMs: entry.lockedUntil - now };
  }
  const recent = (entry.attempts ?? []).filter((at) => now - at < windowMs);
  return { blocked: false, remaining: Math.max(0, max - recent.length), retryMs: 0 };
}

export function recordFailure(key, { max = 5, windowMs = 15 * 60 * 1000, lockMs = 15 * 60 * 1000 } = {}) {
  const all = readThrottle();
  const now = Date.now();
  const attempts = [...(all[key]?.attempts ?? []).filter((at) => now - at < windowMs), now];
  all[key] = attempts.length >= max ? { attempts, lockedUntil: now + lockMs } : { attempts };
  writeStore(THROTTLE_KEY, all);
  return throttleStatus(key, { max, windowMs, lockMs });
}

export function clearFailures(key) {
  const all = readThrottle();
  delete all[key];
  writeStore(THROTTLE_KEY, all);
}

/* ------------------------------------------------------------- file upload */

export const IMAGE_RULES = {
  types: ['image/jpeg', 'image/png', 'image/webp'],
  maxBytes: 4 * 1024 * 1024,
  maxDim: 1200,
};

export function validateImage(file) {
  if (!file) return { ok: false, error: 'security.upload.required' };
  if (!IMAGE_RULES.types.includes(file.type)) return { ok: false, error: 'security.upload.type' };
  if (file.size > IMAGE_RULES.maxBytes) return { ok: false, error: 'security.upload.size' };
  return { ok: true };
}

/**
 * Re-encodes an uploaded photo through a canvas before it is stored, which
 * removes embedded metadata and any non-image payload from the file.
 */
export function reencodeImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, IMAGE_RULES.maxDim / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.82));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('security.upload.decode'));
    };
    image.src = url;
  });
}

export function isSecureConnection() {
  if (typeof window === 'undefined') return true;
  return window.location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(window.location.hostname);
}
