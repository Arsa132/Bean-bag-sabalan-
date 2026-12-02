/** Customer reviews. Some carry photos, as shown on the product page. */
export const reviews = [
  {
    id: 'r1',
    productId: 'niacinamide-face-serum',
    author: { fa: 'نگار ا.', en: 'Negar A.' },
    rating: 5,
    date: '2026-10-02',
    text: {
      fa: 'بعد از سه هفته، منافذ بینی‌ام واقعاً کوچک‌تر شده و پوستم یکدست‌تر است. بافتش سبک است و زیر کرم‌پودر هیچ‌وقت غلت نمی‌زند.',
      en: 'Three weeks in, the pores around my nose are visibly tighter and my tone is more even. It is so light it never pills under makeup.',
    },
    photos: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=300&q=70',
    ],
  },
  {
    id: 'r2',
    productId: 'niacinamide-face-serum',
    author: { fa: 'سارا م.', en: 'Sara M.' },
    rating: 5,
    date: '2026-09-18',
    text: {
      fa: 'برای پوست مختلط من عالی بود. جای لک‌های قدیمی روی گونه‌ام کمرنگ‌تر شد و هیچ سوزشی حس نکردم.',
      en: 'Perfect for my combination skin. Old marks on my cheek have faded and I felt zero stinging.',
    },
    photos: [],
  },
  {
    id: 'r3',
    productId: 'niacinamide-face-serum',
    author: { fa: 'مریم ر.', en: 'Maryam R.' },
    rating: 4,
    date: '2026-08-30',
    text: {
      fa: 'خیلی دوستش دارم، فقط کاش بسته‌بندی بزرگ‌تری هم داشت. قطره‌چکانش دقیق است و هدر نمی‌رود.',
      en: 'I love it — I only wish it came in a bigger size. The dropper is precise and nothing goes to waste.',
    },
    photos: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=300&q=70',
      'https://images.unsplash.com/photo-1607602132700-068258431c6c?auto=format&fit=crop&w=300&q=70',
    ],
  },
  {
    id: 'r4',
    productId: 'oil-control-face-wash',
    author: { fa: 'الهام ک.', en: 'Elham K.' },
    rating: 5,
    date: '2026-09-05',
    text: {
      fa: 'پوستم چرب است و تا عصر برق می‌زد. با این شست‌وشو تا شب مات می‌مانم و اصلاً خشک نمی‌شود.',
      en: 'My skin is oily and used to shine by noon. With this cleanser I stay matte until night and it never feels tight.',
    },
    photos: [],
  },
  {
    id: 'r5',
    productId: 'hydra-intense-gel-moisturizer',
    author: { fa: 'پریسا ن.', en: 'Parisa N.' },
    rating: 5,
    date: '2026-09-22',
    text: {
      fa: 'بافت ژله‌ای‌اش خنک و سبک است. برای تابستان تهران دقیقاً همان چیزی بود که می‌خواستم.',
      en: 'The gel texture is cooling and light. For a Tehran summer it was exactly what I needed.',
    },
    photos: [
      'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=300&q=70',
    ],
  },
  {
    id: 'r6',
    productId: 'velvet-matte-lipstick',
    author: { fa: 'آیدا ب.', en: 'Aida B.' },
    rating: 5,
    date: '2026-10-11',
    text: {
      fa: 'رنگش دقیقاً مثل عکس است و تمام روز می‌ماند. لب‌ها را خشک نمی‌کند، که برای رژ مات نادر است.',
      en: 'The shade matches the photo exactly and it lasts all day. It does not dry my lips out, which is rare for a matte.',
    },
    photos: [
      'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=300&q=70',
    ],
  },
  {
    id: 'r7',
    productId: 'sunscreen-spf50',
    author: { fa: 'شیدا ف.', en: 'Sheida F.' },
    rating: 5,
    date: '2026-07-14',
    text: {
      fa: 'هیچ ردی روی پوست نمی‌گذارد و زیر آرایش عالی است. برای پوست حساس من هیچ حساسیتی ایجاد نکرد.',
      en: 'No white cast at all and it layers perfectly under makeup. My sensitive skin had zero reaction.',
    },
    photos: [],
  },
  {
    id: 'r8',
    productId: 'night-repair-cream',
    author: { fa: 'لیلا ص.', en: 'Leila S.' },
    rating: 4,
    date: '2026-06-28',
    text: {
      fa: 'بعد از یک ماه، خط‌های ریز دور چشمم نرم‌تر شده. بوی ملایمی دارد و صبح‌ها پوستم شاداب است.',
      en: 'After a month the fine lines around my eyes look softer. It smells gentle and my skin is plump in the morning.',
    },
    photos: [],
  },
];

export function reviewsFor(productId) {
  return reviews.filter((review) => review.productId === productId);
}
