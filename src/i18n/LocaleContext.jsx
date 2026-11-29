import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { messages } from './messages';
import { complianceMessages } from './complianceMessages';
import { formatDate, formatMoney, formatNumber } from './format';
import { readStore, writeStore } from '../lib/storage';

const allMessages = {
  fa: { ...messages.fa, ...complianceMessages.fa },
  en: { ...messages.en, ...complianceMessages.en },
};

const LocaleContext = createContext(null);

const TITLES = {
  fa: 'ولوتیک بیوتی — زیبایی پاک و اثبات‌شده',
  en: 'Velvetique Beauty — Clean, Clinically Proven Skincare',
};

export function LocaleProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const stored = readStore('lang', null);
    return stored === 'en' || stored === 'fa' ? stored : 'fa';
  });

  const dir = lang === 'fa' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = TITLES[lang];
    writeStore('lang', lang);
  }, [lang, dir]);

  const t = useCallback(
    (key, vars) => {
      const template = allMessages[lang]?.[key] ?? allMessages.fa[key] ?? key;
      if (!vars) return template;
      return template.replace(/\{(\w+)\}/g, (_, name) => (vars[name] ?? ''));
    },
    [lang],
  );

  /** Resolves a `{ fa, en }` value from the data files. */
  const pick = useCallback(
    (value) => {
      if (value == null) return '';
      if (typeof value === 'string') return value;
      return value[lang] ?? value.fa ?? '';
    },
    [lang],
  );

  const money = useCallback((amount) => formatMoney(amount, lang), [lang]);
  const num = useCallback((amount) => formatNumber(amount, lang), [lang]);
  const date = useCallback((value) => formatDate(value, lang), [lang]);

  const value = useMemo(
    () => ({
      lang,
      dir,
      isFa: lang === 'fa',
      setLang,
      toggleLang: () => setLang((current) => (current === 'fa' ? 'en' : 'fa')),
      t,
      pick,
      money,
      num,
      date,
    }),
    [lang, dir, t, pick, money, num, date],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside a LocaleProvider');
  return context;
}
