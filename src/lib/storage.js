const STORAGE_PREFIX = 'velvetique';

export function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}:${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStore(key, value) {
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(value));
  } catch {
    /* storage can be unavailable in private mode — the app keeps working in memory */
  }
}

export function removeStore(key) {
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}:${key}`);
  } catch {
    /* ignore */
  }
}

export function makeId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
