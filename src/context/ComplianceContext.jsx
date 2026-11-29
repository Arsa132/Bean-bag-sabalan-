import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAuth } from './AuthContext';
import {
  COOKIE_POLICY_VERSION,
  complianceChecklist,
  consentsFor,
  disableAnalytics,
  enableAnalytics,
  logAudit,
  marketingState,
  readCookiePrefs,
  readPrefs,
  readSettings,
  recordConsent,
  recordBackup,
  saveCookiePrefs,
  setMarketingConsent,
  writePrefs,
  writeSettings,
} from '../lib/compliance';

const ComplianceContext = createContext(null);

export function ComplianceProvider({ children }) {
  const { user } = useAuth();
  const ownerKey = user?.id ?? 'guest';

  const [settings, setSettings] = useState(readSettings);
  const [cookiePrefs, setCookiePrefs] = useState(readCookiePrefs);
  const [prefs, setPrefsState] = useState(readPrefs);
  const [bannerOpen, setBannerOpen] = useState(() => !readCookiePrefs());
  const [tick, setTick] = useState(0);

  // A user-chosen "reduce motion" preference mirrors the OS setting.
  useEffect(() => {
    document.documentElement.dataset.motion = prefs.reduceMotion ? 'reduced' : 'full';
    writePrefs(prefs);
  }, [prefs]);

  // Analytics is initialised only after consent, and torn down when withdrawn.
  useEffect(() => {
    if (!cookiePrefs) return;
    if (cookiePrefs.analytics) enableAnalytics('cookie-prefs');
    else disableAnalytics();
  }, [cookiePrefs]);

  const updateSettings = useCallback(
    (patch, detail) => {
      const next = writeSettings(patch);
      setSettings(next);
      logAudit({
        actor: user,
        action: 'settings.update',
        detail: detail ?? Object.keys(patch).join(', '),
      });
      return next;
    },
    [user],
  );

  const accept = useCallback(
    (entry) => {
      const record = recordConsent(ownerKey, entry);
      setTick((value) => value + 1);
      return record;
    },
    [ownerKey],
  );

  const consents = useMemo(() => consentsFor(ownerKey), [ownerKey, tick]);
  const marketing = useMemo(() => marketingState(ownerKey), [ownerKey, tick]);

  const setMarketing = useCallback(
    (channel, granted) => {
      setMarketingConsent(ownerKey, channel, granted);
      setTick((value) => value + 1);
    },
    [ownerKey],
  );

  const saveCookies = useCallback(
    (choice) => {
      const next = saveCookiePrefs(choice);
      setCookiePrefs(next);
      setBannerOpen(false);
      accept({
        type: 'cookies',
        version: COOKIE_POLICY_VERSION,
        granted: true,
        source: 'cookie-banner',
        detail: { analytics: Boolean(choice.analytics), marketing: Boolean(choice.marketing) },
      });
      return next;
    },
    [accept],
  );

  const setReduceMotion = useCallback((value) => {
    setPrefsState((current) => ({ ...current, reduceMotion: Boolean(value) }));
  }, []);

  const backup = useCallback(() => {
    const next = recordBackup(user);
    setSettings(next);
    return next;
  }, [user]);

  const checklist = useMemo(() => complianceChecklist(settings), [settings]);

  const value = useMemo(
    () => ({
      settings,
      updateSettings,
      checklist,
      backup,
      cookiePrefs,
      cookieBannerOpen: bannerOpen,
      openCookieSettings: () => setBannerOpen(true),
      closeCookieBanner: () => setBannerOpen(false),
      saveCookies,
      consents,
      acceptConsent: accept,
      marketing,
      setMarketing,
      reduceMotion: prefs.reduceMotion,
      setReduceMotion,
    }),
    [
      settings,
      updateSettings,
      checklist,
      backup,
      cookiePrefs,
      bannerOpen,
      saveCookies,
      consents,
      accept,
      marketing,
      setMarketing,
      prefs.reduceMotion,
      setReduceMotion,
    ],
  );

  return <ComplianceContext.Provider value={value}>{children}</ComplianceContext.Provider>;
}

export function useCompliance() {
  const context = useContext(ComplianceContext);
  if (!context) throw new Error('useCompliance must be used inside a ComplianceProvider');
  return context;
}
