import { Link } from 'react-router-dom';
import { useI18n } from '../i18n.jsx';

const DOCS = {
  en: {
    privacy: {
      eyebrow: 'Legal',
      title: 'Privacy',
      accent: 'Policy',
      intro:
        'SAMANBOY is a demonstration storefront. This policy explains what the demo actually stores and what it does not.',
      sections: [
        {
          heading: 'What we store',
          body: 'The storefront keeps your cart and wishlist in your browser\u2019s local storage so they survive a page reload. We also store an email address in our demonstration database when you subscribe to the newsletter, and the name, email, address and cart contents of a demonstration order when you complete the demo checkout.',
        },
        {
          heading: 'What we do not do',
          body: 'We do not collect payment details, run advertising or analytics trackers, or sell data to anyone. There is no account system, so no password is ever stored.',
        },
        {
          heading: 'Cookies and storage',
          body: 'Only local storage is used, for your cart, wishlist, accent colour and language choice. No advertising or third-party tracking cookies are set. Clearing your browser storage removes all of it.',
        },
        {
          heading: 'Your choices',
          body: 'You can clear your cart and wishlist at any time by emptying them or clearing browser storage. Newsletter and order records are demonstration data; do not submit information you would not want stored in a demo database.',
        },
        {
          heading: 'Contact',
          body: 'This is a fictional project with no real company behind it. Questions about this demo can go to the person who built it.',
        },
      ],
    },
    terms: {
      eyebrow: 'Legal',
      title: 'Terms &',
      accent: 'Conditions',
      intro:
        'By using this demonstration storefront you accept the following terms. It exists to show a design, not to sell motorcycles.',
      sections: [
        {
          heading: 'Demonstration only',
          body: 'All products, brands, models, prices and specifications are fictional and provided for demonstration purposes. Nothing on this site is an offer for sale, and no order placed here creates a contract.',
        },
        {
          heading: 'No payment',
          body: 'The checkout is simulated. No payment method is requested, no card is charged and no order is fulfilled or shipped. Do not enter real payment details anywhere on this site.',
        },
        {
          heading: 'Intellectual property',
          body: 'All brand names, model names and artwork on this site are original to this project or generated for it. No real manufacturer, product or trademark is represented.',
        },
        {
          heading: 'Riding safety',
          body: 'Motorcycling is dangerous. Always wear protective gear, ride within your ability and follow local laws. Specifications shown are indicative and may not reflect any real machine.',
        },
        {
          heading: 'Liability',
          body: 'This site is provided as-is, without warranties of any kind. The authors are not liable for any loss arising from use of the demonstration or reliance on its content.',
        },
      ],
    },
    shipping: {
      eyebrow: 'Support',
      title: 'Shipping &',
      accent: 'Returns',
      intro:
        'This is a demo store, so nothing ships and nothing can be returned. Here is how it would work in a real store.',
      sections: [
        {
          heading: 'Shipping',
          body: 'In a live store, in-stock accessories would dispatch within two working days and motorcycles would be delivered to a partner workshop for a pre-delivery inspection. Shipping shown at checkout in this demo is always free.',
        },
        {
          heading: 'Delivery times',
          body: 'Indicative only: accessories 3–7 working days, motorcycles 10–21 working days depending on region. No delivery is attempted for demonstration orders.',
        },
        {
          heading: 'Returns',
          body: 'A live store would accept unused accessories within 30 days in original packaging, and would handle motorcycle returns under consumer distance-selling rules. No returns are possible here because no goods are sold.',
        },
        {
          heading: 'Damaged or missing items',
          body: 'In a real order you would contact support with your order number within 48 hours of delivery. In this demo, the order number on your confirmation page is the only record that exists.',
        },
        {
          heading: 'Need help?',
          body: 'Use the demo order number from your confirmation page if you want to talk through the flow with whoever built this project.',
        },
      ],
    },
  },

  fa: {
    privacy: {
      eyebrow: 'حقوقی',
      title: 'سیاست',
      accent: 'حریم خصوصی',
      intro:
        'ثمن‌بوی یک فروشگاه نمایشی است. این سیاست توضیح می‌دهد که این دمو واقعاً چه چیزی ذخیره می‌کند و چه چیزی را نه.',
      sections: [
        {
          heading: 'چه چیزی ذخیره می‌کنیم',
          body: 'فروشگاه سبد خرید و علاقه‌مندی‌های شما را در حافظه محلی مرورگر نگه می‌دارد تا با تازه‌سازی صفحه از بین نروند. هنگام عضویت در خبرنامه، ایمیل شما در پایگاه داده نمایشی ذخیره می‌شود و هنگام تکمیل تسویه حساب نمایشی، نام، ایمیل، آدرس و محتوای سبد در قالب یک سفارش نمایشی ذخیره می‌شود.',
        },
        {
          heading: 'چه کاری انجام نمی‌دهیم',
          body: 'اطلاعات پرداخت جمع نمی‌کنیم، از ردیاب تبلیغاتی یا تحلیلی استفاده نمی‌کنیم و داده‌ها را به کسی نمی‌فروشیم. سامانه حساب کاربری وجود ندارد، پس هیچ رمز عبوری ذخیره نمی‌شود.',
        },
        {
          heading: 'کوکی‌ها و حافظه',
          body: 'فقط از حافظه محلی برای سبد خرید، علاقه‌مندی‌ها، رنگ اصلی و انتخاب زبان استفاده می‌شود. هیچ کوکی تبلیغاتی یا ردیابی شخص ثالث تنظیم نمی‌شود. با پاک کردن حافظه مرورگر همه این‌ها حذف می‌شوند.',
        },
        {
          heading: 'انتخاب‌های شما',
          body: 'هر زمان می‌توانید سبد و علاقه‌مندی‌ها را خالی کنید یا حافظه مرورگر را پاک کنید. رکوردهای خبرنامه و سفارش داده نمایشی هستند؛ اطلاعاتی ارسال نکنید که نمی‌خواهید در یک پایگاه داده نمایشی بماند.',
        },
        {
          heading: 'تماس',
          body: 'این یک پروژه خیالی است و شرکت واقعی پشت آن نیست. پرسش‌های مربوط به این دمو را می‌توانید از سازنده پروژه بپرسید.',
        },
      ],
    },
    terms: {
      eyebrow: 'حقوقی',
      title: 'قوانین',
      accent: 'و شرایط',
      intro:
        'با استفاده از این فروشگاه نمایشی، شرایط زیر را می‌پذیرید. این سایت برای نمایش یک طراحی است، نه برای فروش موتورسیکلت.',
      sections: [
        {
          heading: 'فقط نمایشی',
          body: 'همه محصولات، برندها، مدل‌ها، قیمت‌ها و مشخصات خیالی و برای نمایش ارائه شده‌اند. هیچ چیزی در این سایت پیشنهاد فروش نیست و هیچ سفارشی در اینجا قرارداد ایجاد نمی‌کند.',
        },
        {
          heading: 'بدون پرداخت',
          body: 'تسویه حساب شبیه‌سازی شده است. هیچ روش پرداختی درخواست نمی‌شود، هیچ کارتی شارژ نمی‌شود و هیچ سفارشی تکمیل یا ارسال نمی‌شود. هیچ‌جا اطلاعات پرداخت واقعی وارد نکنید.',
        },
        {
          heading: 'مالکیت معنوی',
          body: 'همه نام‌های تجاری، نام مدل‌ها و تصاویر این سایت اصیل و متعلق به این پروژه هستند یا برای آن ساخته شده‌اند. هیچ سازنده، محصول یا علامت تجاری واقعی نمایش داده نمی‌شود.',
        },
        {
          heading: 'ایمنی سواری',
          body: 'موتورسواری خطرناک است. همیشه تجهیزات محافظ بپوشید، در حد توان خود برانید و قوانین محلی را رعایت کنید. مشخصات نمایش‌داده‌شده تقریبی‌اند و ممکن است با هیچ ماشین واقعی مطابقت نداشته باشند.',
        },
        {
          heading: 'مسئولیت',
          body: 'این سایت «همان‌گونه که هست» و بدون هیچ ضمانتی ارائه می‌شود. نویسندگان در قبال هیچ خسارتی ناشی از استفاده از این نمایش یا اتکا به محتوای آن مسئول نیستند.',
        },
      ],
    },
    shipping: {
      eyebrow: 'پشتیبانی',
      title: 'ارسال و',
      accent: 'مرجوعی',
      intro:
        'این یک فروشگاه نمایشی است، پس چیزی ارسال نمی‌شود و چیزی قابل مرجوع کردن نیست. این‌طور در یک فروشگاه واقعی کار می‌کرد.',
      sections: [
        {
          heading: 'ارسال',
          body: 'در یک فروشگاه واقعی، لوازم جانبی موجود ظرف دو روز کاری ارسال می‌شد و موتورسیکلت‌ها برای بازرسی پیش از تحویل به کارگاه همکار می‌رفتند. هزینه ارسال در این دمو همیشه رایگان است.',
        },
        {
          heading: 'زمان تحویل',
          body: 'فقط تقریبی: لوازم جانبی ۳ تا ۷ روز کاری، موتورسیکلت ۱۰ تا ۲۱ روز کاری بسته به منطقه. برای سفارش‌های نمایشی هیچ تحویلی انجام نمی‌شود.',
        },
        {
          heading: 'مرجوعی',
          body: 'یک فروشگاه واقعی لوازم جانبی استفاده‌نشده را تا ۳۰ روز با بسته‌بندی اصلی می‌پذیرفت و مرجوعی موتورسیکلت را طبق قوانین فروش از راه دور انجام می‌داد. اینجا مرجوعی ممکن نیست چون کالایی فروخته نمی‌شود.',
        },
        {
          heading: 'کالای آسیب‌دیده یا گم‌شده',
          body: 'در یک سفارش واقعی، ظرف ۴۸ ساعت پس از تحویل با شماره سفارش با پشتیبانی تماس می‌گرفتید. در این دمو، شماره سفارش صفحه تأیید تنها رکورد موجود است.',
        },
        {
          heading: 'کمک لازم دارید؟',
          body: 'اگر می‌خواهید درباره این روند با سازنده پروژه صحبت کنید، از شماره سفارش نمایشی صفحه تأیید استفاده کنید.',
        },
      ],
    },
  },
};

export default function Legal({ doc }) {
  const { t, lang } = useI18n();
  const content = DOCS[lang][doc] || DOCS[lang].privacy;

  return (
    <div className="page">
      <div className="shell prose">
        <p className="eyebrow">{content.eyebrow}</p>
        <h1 className="page-title">
          {content.title} <span className="accent">{content.accent}</span>
        </h1>
        <p className="page-lede">{content.intro}</p>

        <div className="demo-banner" role="note">
          <strong>{t('legal.demoStrong')}</strong>
          {t('legal.demoText')}
        </div>

        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <p className="tiny muted">{t('legal.lastUpdated')}</p>
        <Link to="/" className="link-arrow">
          {t('legal.backHome')}
        </Link>
      </div>
    </div>
  );
}
