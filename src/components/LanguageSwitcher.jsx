import { useLocale } from '../i18n/LocaleContext';

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLocale();

  const option = (code, label, aria) => (
    <button
      key={code}
      type="button"
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
      aria-label={aria}
      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition duration-200 ${
        lang === code ? 'bg-brand text-white shadow-sm' : 'text-plum/70 hover:bg-blush hover:text-plum'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div
      role="group"
      aria-label={t('header.language')}
      className={`flex items-center gap-0.5 rounded-full border border-blush-deep bg-white p-0.5 ${className}`}
    >
      {option('fa', 'فا', 'نمایش سایت به فارسی')}
      {option('en', 'EN', 'Show the site in English')}
    </div>
  );
}
