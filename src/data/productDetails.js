import { formatDate } from '../i18n/format';

/**
 * Label information for the product page. Values are derived deterministically
 * from the product so every item carries a consistent batch, dates and INCI
 * list without touching the existing catalogue data.
 */

const CATEGORY_DETAILS = {
  'cat.skincare': {
    volume: '50 ml',
    shelfLifeMonths: 30,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Aqua',
      'Glycerin',
      'Niacinamide',
      'Zinc PCA',
      'Camellia Sinensis Leaf Extract',
      'Sodium Hyaluronate',
      'Panthenol',
      'Allantoin',
      'Xanthan Gum',
      'Phenoxyethanol',
      'Ethylhexylglycerin',
      'Citric Acid',
    ],
    usage: {
      fa: 'روی پوست تمیز و خشک، صبح و شب مقدار کافی (به اندازهٔ یک نخود) را با حرکات ملایم رو به بالا ماساژ دهید. برای نتیجهٔ بهتر، پس از آن از مرطوب‌کننده و ضدآفتاب استفاده کنید.',
      en: 'Apply a pea-sized amount to clean, dry skin morning and night, massaging gently upwards. Follow with moisturiser and sunscreen for best results.',
    },
    warnings: {
      fa: 'فقط برای مصرف خارجی. از تماس با چشم و مخاط پرهیز کنید. در صورت تماس با چشم، با آب فراوان بشویید. در جای خشک و خنک، دور از نور مستقیم خورشید نگهداری شود. دور از دسترس کودکان باشد.',
      en: 'For external use only. Avoid contact with eyes and mucous membranes; rinse thoroughly with water if contact occurs. Store in a cool, dry place away from direct sunlight. Keep out of reach of children.',
    },
  },
  'cat.makeup': {
    volume: '3.5 g',
    shelfLifeMonths: 36,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Ricinus Communis Seed Oil',
      'Simmondsia Chinensis Seed Oil',
      'Euphorbia Cerifera Wax',
      'Candelilla Wax',
      'Tocopheryl Acetate',
      'Mica',
      'Silica',
      'CI 77491',
      'CI 15850',
      'Parfum',
    ],
    usage: {
      fa: 'با کمک نوک رژ لب، رنگ را از مرکز لب به سمت گوشه‌ها بکشید. برای پوشش کامل‌تر، لایهٔ دوم را پس از چند ثانیه اضافه کنید.',
      en: 'Draw colour from the centre of the lips outwards using the lipstick tip. Add a second layer after a few seconds for fuller coverage.',
    },
    warnings: {
      fa: 'فقط برای مصرف خارجی. روی لب آسیب‌دیده استفاده نکنید. در دمای زیر ۲۵ درجه نگهداری شود. در صورت بروز حساسیت، مصرف را متوقف کنید.',
      en: 'For external use only. Do not apply to damaged lips. Store below 25°C. Discontinue use if irritation occurs.',
    },
  },
  'cat.bodycare': {
    volume: '250 ml',
    shelfLifeMonths: 30,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Aqua',
      'Butyrospermum Parkii Butter',
      'Glycerin',
      'Sodium Ascorbyl Phosphate',
      'Cetearyl Alcohol',
      'Tocopherol',
      'Panthenol',
      'Xanthan Gum',
      'Phenoxyethanol',
    ],
    usage: {
      fa: 'پس از حمام روی پوست نیمه‌مرطوب بدن ماساژ دهید تا کامل جذب شود. برای نواحی تیره‌تر مانند آرنج و زانو می‌توانید روزی دو بار استفاده کنید.',
      en: 'Massage onto damp skin after showering until absorbed. Use twice daily on areas such as elbows and knees if desired.',
    },
    warnings: {
      fa: 'فقط برای مصرف خارجی. روی پوست زخم یا تحریک‌شده استفاده نکنید. حاوی ویتامین C است؛ در صورت استفادهٔ هم‌زمان با محصولات لایه‌بردار، فاصلهٔ زمانی را رعایت کنید.',
      en: 'For external use only. Do not apply to broken or irritated skin. Contains vitamin C; space it out from exfoliating products.',
    },
  },
  'cat.haircare': {
    volume: '50 ml',
    shelfLifeMonths: 24,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Caprylic/Capric Triglyceride',
      'Argania Spinosa Kernel Oil',
      'Camellia Japonica Seed Oil',
      'Simmondsia Chinensis Seed Oil',
      'Tocopherol',
      'Parfum',
    ],
    usage: {
      fa: 'چند قطره روی موهای نمناک یا خشک، از میانه تا نوک موها بمالید. از ریشه استفاده نکنید. برای موهای ضخیم‌تر مقدار بیشتری لازم است.',
      en: 'Warm a few drops between palms and apply to damp or dry hair from mid-length to ends. Avoid the scalp. Use more for thicker hair.',
    },
    warnings: {
      fa: 'فقط برای مصرف خارجی. روی پوست سر آسیب‌دیده استفاده نکنید. در صورت ریختن روی زمین، سطح لغزنده می‌شود؛ بلافاصله پاک کنید.',
      en: 'For external use only. Do not apply to a damaged scalp. Spills make floors slippery — clean immediately.',
    },
  },
  'cat.suncare': {
    volume: '50 ml',
    shelfLifeMonths: 24,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Aqua',
      'Homosalate',
      'Octocrylene',
      'Butyl Methoxydibenzoylmethane',
      'Glycerin',
      'Tocopherol',
      'Panthenol',
      'Acrylates/C10-30 Alkyl Acrylate Crosspolymer',
    ],
    usage: {
      fa: '۱۵ تا ۳۰ دقیقه پیش از قرار گرفتن در معرض آفتاب، مقدار کافی روی پوست بمالید و هر دو ساعت یک‌بار تجدید کنید.',
      en: 'Apply generously 15–30 minutes before sun exposure and reapply every two hours.',
    },
    warnings: {
      fa: 'از قرار گرفتن طولانی در آفتاب پرهیز کنید. برای کودکان زیر شش ماه استفاده نشود. در صورت تماس با چشم، با آب فراوان بشویید.',
      en: 'Avoid prolonged sun exposure. Not for children under six months. Rinse eyes thoroughly with water if contact occurs.',
    },
  },
  'cat.gifts': {
    volume: '—',
    shelfLifeMonths: 24,
    origin: { fa: 'ایران', en: 'Iran' },
    ingredients: [
      'Aqua',
      'Glycerin',
      'Niacinamide',
      'Sodium Hyaluronate',
      'Panthenol',
      'Phenoxyethanol',
    ],
    usage: {
      fa: 'هر جزء ست را طبق دستور روی بسته‌بندی خودش استفاده کنید. سرم پیش از آبرسان و غلتک کوارتز پس از جذب کامل مرطوب‌کننده به‌کار می‌رود.',
      en: 'Use each piece of the set as directed on its own packaging. Apply the serum before the moisturiser and use the quartz roller once the cream has absorbed.',
    },
    warnings: {
      fa: 'پیش از استفاده، برچسب هر محصول را جداگانه بخوانید. در صورت حساسیت به هر یک از اجزا، آن محصول را استفاده نکنید.',
      en: 'Read each product label before use. Do not use any piece you are sensitive to.',
    },
  },
};

const PRODUCT_OVERRIDES = {
  'niacinamide-face-serum': {
    volume: '30 ml',
    ingredients: [
      'Aqua',
      'Niacinamide (10%)',
      'Zinc PCA (1%)',
      'Glycerin',
      'Sodium Hyaluronate',
      'Panthenol',
      'Allantoin',
      'Xanthan Gum',
      'Phenoxyethanol',
      'Ethylhexylglycerin',
      'Citric Acid',
    ],
  },
  'velvet-matte-lipstick': { volume: '3.5 g' },
  'ritual-gift-set': { volume: '3 pieces' },
};

function hash(text) {
  let value = 0;
  for (let index = 0; index < text.length; index += 1) {
    value = (value * 31 + text.charCodeAt(index)) % 100000;
  }
  return value;
}

export function getProductDetails(product) {
  if (!product) return null;
  const base = CATEGORY_DETAILS[product.catKey] ?? CATEGORY_DETAILS['cat.skincare'];
  const override = PRODUCT_OVERRIDES[product.id] ?? {};
  const seed = hash(product.id);
  const produced = new Date(2026, seed % 8, (seed % 27) + 1);
  const expires = new Date(produced);
  expires.setMonth(expires.getMonth() + base.shelfLifeMonths);

  return {
    volume: override.volume ?? base.volume,
    ingredients: override.ingredients ?? base.ingredients,
    usage: base.usage,
    warnings: base.warnings,
    origin: base.origin,
    batch: `VT-${String(seed).padStart(4, '0')}-${String((seed % 90) + 10)}`,
    producedAt: produced.toISOString(),
    expiresAt: expires.toISOString(),
    shelfLifeMonths: base.shelfLifeMonths,
  };
}

export function formatProductionDate(iso, lang) {
  return formatDate(iso, lang);
}
