/**
 * Product catalogue. Prices are in Toman.
 * `name`, `desc`, `badge` and `alt` carry both languages; the UI resolves them with `pick()`.
 */
export const products = [
  {
    id: 'oil-control-face-wash',
    name: { fa: 'شست‌وشوی صورت کنترل چربی', en: 'Oil Control Face Wash' },
    catKey: 'cat.skincare',
    price: 499000,
    compareAt: 590000,
    rating: 4.8,
    reviews: 214,
    stock: 42,
    badge: { fa: 'پرفروش', en: 'Bestseller' },
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'تیوب شست‌وشوی صورت روی پارچهٔ کتانی سفید',
      en: 'Face wash tube resting on soft white linen',
    },
    desc: {
      fa: 'پاک‌کنندهٔ ژلی ملایم با روی و عصارهٔ چای سبز که چربی اضافه را می‌گیرد و پوست را بدون خشکی، تازه و مات نگه می‌دارد.',
      en: 'A gentle gel cleanser with zinc and green tea that lifts excess oil and leaves skin fresh and matte — never tight.',
    },
  },
  {
    id: 'niacinamide-face-serum',
    name: { fa: 'سرم صورت نیاسینامید ۱۰٪', en: '10% Niacinamide Face Serum' },
    catKey: 'cat.skincare',
    price: 799000,
    rating: 4.9,
    reviews: 386,
    stock: 3,
    image:
      'https://images.unsplash.com/photo-1607602132700-068258431c6c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1607602132700-068258431c6c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'سه بطری قطره‌چکان شیشه‌ای کهربایی روی سطح سفید',
      en: 'Three amber glass dropper bottles on a white surface',
    },
    desc: {
      fa: 'سرمی سبک با ۱۰٪ نیاسینامید و ۱٪ روی که منافذ را جمع می‌کند، لکه‌های تیره را روشن می‌کند و سد دفاعی پوست را تقویت می‌کند.',
      en: 'A weightless serum with 10% niacinamide and 1% zinc that refines pores, fades dark spots and strengthens the skin barrier.',
    },
  },
  {
    id: 'hydra-intense-gel-moisturizer',
    name: { fa: 'آبرسان ژله‌ای هیدرا', en: 'Hydra Intense Gel Moisturizer' },
    catKey: 'cat.skincare',
    price: 649000,
    rating: 4.7,
    reviews: 178,
    stock: 18,
    image:
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'قوطی باز آبرسان ژله‌ای روی سطح مرمری',
      en: 'Open jar of gel moisturizer on a marble surface',
    },
    desc: {
      fa: 'آبرسانی ۷۲ ساعته با هیالورونیک اسید سه‌وزنی و پپتیدها؛ بافتی ژله‌ای که بی‌درنگ جذب می‌شود و زیر آرایش سنگین نمی‌شود.',
      en: '72-hour hydration with tri-weight hyaluronic acid and peptides. A gel texture that sinks in instantly and never pills under makeup.',
    },
  },
  {
    id: 'velvet-matte-lipstick',
    name: { fa: 'رژ لب مات ولوت', en: 'Velvet Matte Lipstick' },
    catKey: 'cat.makeup',
    price: 349000,
    rating: 4.6,
    reviews: 452,
    stock: 3,
    image:
      'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'رژ لب مات با درپوش برداشته‌شده در سایهٔ رز',
      en: 'Matte lipstick in a rose shade with its cap removed',
    },
    desc: {
      fa: 'رنگدانهٔ پررنگ با پوشش کامل در یک لایه، بافت مخملی و بدون خشکی؛ با روغن جوجوبا و ویتامین E مرطوب می‌ماند.',
      en: 'Full-coverage pigment in a single pass with a velvet finish that never dries you out, cushioned by jojoba oil and vitamin E.',
    },
  },
  {
    id: 'brightening-body-lotion',
    name: { fa: 'لوسیون روشن‌کنندهٔ بدن', en: 'Brightening Body Lotion' },
    catKey: 'cat.bodycare',
    price: 599000,
    rating: 4.7,
    reviews: 132,
    stock: 24,
    image:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'بطری شیشه‌ای کهربایی روی پایهٔ سنگی با سایه‌های برگ',
      en: 'Amber glass bottle on a stone pedestal with leaf shadows',
    },
    desc: {
      fa: 'لوسیونی سبک با ویتامین C پایدار و شی‌باتر که تیرگی آرنج و زانو را روشن می‌کند و پوست را نرم نگه می‌دارد.',
      en: 'A light lotion with stable vitamin C and shea butter that brightens elbows and knees while keeping skin pillow-soft.',
    },
  },
  {
    id: 'gentle-micellar-water',
    name: { fa: 'میسلار واتر ملایم', en: 'Gentle Micellar Water' },
    catKey: 'cat.skincare',
    price: 429000,
    rating: 4.5,
    reviews: 96,
    stock: 31,
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'محصولات مراقبت پوست و غلتک یشم روی سطح روشن',
      en: 'Skincare products and a jade roller on a pale surface',
    },
    desc: {
      fa: 'پاک‌کنندهٔ بدون نیاز به شست‌وشو که آرایش و ضدآفتاب را کامل می‌گیرد و هیچ باقی‌ماندهٔ چربی روی پوست نمی‌گذارد.',
      en: 'A no-rinse cleanser that dissolves makeup and sunscreen completely, leaving zero oily residue behind.',
    },
  },
  {
    id: 'vitamin-c-serum',
    name: { fa: 'سرم ویتامین C', en: 'Vitamin C Serum' },
    catKey: 'cat.skincare',
    price: 899000,
    rating: 4.8,
    reviews: 268,
    stock: 9,
    image:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'بطری قطره‌چکان روی تختهٔ چوبی با شاخه‌های اکالیپتوس',
      en: 'Dropper bottle on a wooden board with eucalyptus sprigs',
    },
    desc: {
      fa: '۱۵٪ ویتامین C پایدار با فرولیک اسید که درخشندگی را برمی‌گرداند و رادیکال‌های آزاد را پیش از آسیب خنثی می‌کند.',
      en: '15% stabilised vitamin C with ferulic acid that restores luminosity and neutralises free radicals before they damage skin.',
    },
  },
  {
    id: 'rose-water-toner',
    name: { fa: 'تونر گل رز', en: 'Rose Water Toner' },
    catKey: 'cat.skincare',
    price: 399000,
    rating: 4.6,
    reviews: 141,
    stock: 12,
    image:
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'ردیفی از سه بطری سفید روی سطح روشن',
      en: 'Row of three white bottles on a pale surface',
    },
    desc: {
      fa: 'عرق گل رز خالص با پانتنول که پوست را پس از پاک‌سازی آرام می‌کند و برای لایه‌گذاری سبک روتین روزانه ایده‌آل است.',
      en: 'Pure rose water with panthenol that calms skin after cleansing and layers beautifully into a light daily ritual.',
    },
  },
  {
    id: 'sunscreen-spf50',
    name: { fa: 'کرم ضدآفتاب SPF ۵۰', en: 'Daily Sunscreen SPF 50' },
    catKey: 'cat.suncare',
    price: 549000,
    rating: 4.9,
    reviews: 305,
    stock: 5,
    image:
      'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'محصولات ضدآفتاب چیده‌شده میان گل‌های صورتی',
      en: 'Sun care products arranged among pink flowers',
    },
    desc: {
      fa: 'ضدآفتاب مینرال با SPF ۵۰ و PA++++ که هیچ ردی از خود باقی نمی‌گذارد و برای پوست‌های حساس و زیر آرایش مناسب است.',
      en: 'A mineral SPF 50 PA++++ that leaves no white cast and sits beautifully under makeup, even on reactive skin.',
    },
  },
  {
    id: 'night-repair-cream',
    name: { fa: 'کرم ترمیم شب', en: 'Night Repair Cream' },
    catKey: 'cat.skincare',
    price: 749000,
    rating: 4.8,
    reviews: 187,
    stock: 6,
    image:
      'https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'دست در حال برداشتن کرم از قوطی باز',
      en: 'Hand reaching for cream from an open jar',
    },
    desc: {
      fa: 'کرم شب غنی با رتینول کپسوله و سرامید که در طول خواب بافت پوست را بازسازی می‌کند و خطوط ریز را نرم می‌کند.',
      en: 'A rich overnight cream with encapsulated retinol and ceramides that rebuilds texture and softens fine lines while you sleep.',
    },
  },
  {
    id: 'ritual-gift-set',
    name: { fa: 'ست هدیهٔ آیین درخشش', en: 'The Glow Ritual Gift Set' },
    catKey: 'cat.gifts',
    price: 1299000,
    compareAt: 1588000,
    rating: 5,
    reviews: 74,
    stock: 8,
    badge: { fa: 'هدیهٔ ویژه', en: 'Gift edit' },
    image:
      'https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'غلتک کوارتز صورتی، سنگ گوآ شا و سرم در یک ست',
      en: 'Rose quartz roller, gua sha stone and serum in one set',
    },
    desc: {
      fa: 'سه‌گانهٔ کامل روتین: سرم نیاسینامید، آبرسان ژله‌ای و غلتک کوارتز صورتی، در جعبهٔ هدیهٔ کتان صورتی.',
      en: 'The complete ritual trio — niacinamide serum, gel moisturiser and a rose quartz roller — in our blush linen gift box.',
    },
  },
  {
    id: 'nourishing-hair-oil',
    name: { fa: 'روغن موی مغذی', en: 'Nourishing Hair Oil' },
    catKey: 'cat.haircare',
    price: 479000,
    rating: 4.5,
    reviews: 88,
    stock: 14,
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=800&q=80',
    ],
    alt: {
      fa: 'زنی با موهای بلند و موج‌دار در نور نرم',
      en: 'Woman with long, glossy waves in soft daylight',
    },
    desc: {
      fa: 'ترکیب سبک آرگان و کاملیا برای درخشش بدون سنگینی؛ چند قطره روی موهای نمناک، تفاوت را از همان روز اول می‌بینید.',
      en: 'A weightless blend of argan and camellia for shine without heaviness — a few drops on damp hair and you will see the difference.',
    },
  },
];

export const bestsellerIds = [
  'oil-control-face-wash',
  'niacinamide-face-serum',
  'hydra-intense-gel-moisturizer',
  'velvet-matte-lipstick',
];

export function getProduct(id) {
  return products.find((product) => product.id === id);
}

export function getSimilar(product, count = 4) {
  if (!product) return [];
  const sameCategory = products.filter(
    (item) => item.id !== product.id && item.catKey === product.catKey,
  );
  const rest = products.filter(
    (item) => item.id !== product.id && item.catKey !== product.catKey,
  );
  return [...sameCategory, ...rest].slice(0, count);
}
