const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Replaces every Latin digit with its Persian counterpart. */
export function toFaDigits(value) {
  return String(value).replace(/\d/g, (digit) => FA_DIGITS[Number(digit)]);
}

/** Turns Persian/Arabic-Indic digits typed by the user back into Latin ones. */
export function toEnDigits(value) {
  return String(value)
    .replace(/[۰-۹]/g, (digit) => String(FA_DIGITS.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

/** 499000 -> "۴۹۹,۰۰۰" (fa) / "499,000" (en) */
export function formatNumber(value, lang = 'fa') {
  const grouped = new Intl.NumberFormat('en-US').format(Math.round(Number(value) || 0));
  return lang === 'fa' ? toFaDigits(grouped) : grouped;
}

/** 499000 -> "۴۹۹,۰۰۰ تومان" (fa) / "499,000 Toman" (en) */
export function formatMoney(value, lang = 'fa') {
  return lang === 'fa'
    ? `${formatNumber(value, 'fa')} تومان`
    : `${formatNumber(value, 'en')} Toman`;
}

/** Jalali date for fa, Gregorian for en. */
export function formatDate(date, lang = 'fa') {
  const value = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(value.getTime())) return '';
  return new Intl.DateTimeFormat(lang === 'fa' ? 'fa-IR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(value);
}

/** Adds days and formats as a date. */
export function formatDateAfter(days, lang = 'fa') {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDate(date, lang);
}
