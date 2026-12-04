import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ACCENT_KEY = 'samanboy.accent.v1';
const DEFAULT_ACCENT = '#ff1f2d';

export const PRESETS = [
  { key: 'red', color: '#ff1f2d' },
  { key: 'orange', color: '#ff7a1a' },
  { key: 'yellow', color: '#ffd21f' },
  { key: 'green', color: '#22c55e' },
  { key: 'cyan', color: '#22d3ee' },
  { key: 'purple', color: '#a855f7' },
  { key: 'pink', color: '#ff3d9a' },
];

const ThemeContext = createContext(null);

export function hexToRgb(hex) {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const int = Number.parseInt(full, 16);
  if (!Number.isFinite(int) || full.length !== 6) return '255 31 45';
  return `${(int >> 16) & 255} ${(int >> 8) & 255} ${int & 255}`;
}

// Pick black or white text for content placed on the accent colour, so a
// yellow or cyan accent still keeps buttons readable.
export function accentInk(hex) {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const int = Number.parseInt(full, 16);
  if (!Number.isFinite(int)) return '#ffffff';
  const channel = (value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance =
    0.2126 * channel((int >> 16) & 255) +
    0.7152 * channel((int >> 8) & 255) +
    0.0722 * channel(int & 255);
  // Keep white labels on deep accents (red, purple, pink) and switch to dark
  // labels only on genuinely bright accents (yellow, green, cyan, orange).
  return luminance > 0.3 ? '#0a0a0f' : '#ffffff';
}

function readStoredAccent() {
  try {
    const saved = localStorage.getItem(ACCENT_KEY);
    return /^#[0-9a-f]{6}$/i.test(saved || '') ? saved : DEFAULT_ACCENT;
  } catch {
    return DEFAULT_ACCENT;
  }
}

export function ThemeProvider({ children }) {
  const [accent, setAccentState] = useState(readStoredAccent);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-rgb', hexToRgb(accent));
    root.style.setProperty('--accent-ink', accentInk(accent));
    root.style.setProperty('--accent-soft-ink', `color-mix(in srgb, ${accent} 55%, #ffffff)`);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', accent);
  }, [accent]);

  const setAccent = useCallback((next) => {
    if (!/^#[0-9a-f]{6}$/i.test(next || '')) return;
    setAccentState(next.toLowerCase());
    try {
      localStorage.setItem(ACCENT_KEY, next.toLowerCase());
    } catch {
      /* storage may be unavailable */
    }
  }, []);

  const value = useMemo(() => ({ accent, setAccent, presets: PRESETS }), [accent, setAccent]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
