/**
 * Legal and trust pages, in Persian (default) and English.
 * Every page carries a version, a last-updated date and a table of contents.
 * The Admin panel can override any section text without touching this file.
 */

const d = (fa, en) => ({ fa, en });

export const legalDocs = {
  terms: {
    slug: 'terms',
    version: '2026-11-01',
    updated: '2026-11-20',
    title: d('قوانین و مقررات', 'Terms of Service'),
    summary: d(
      'شرایط استفاده از فروشگاه، ثبت سفارش، پرداخت و تحویل کالا.',
      'The rules for using the store, placing orders, payment and delivery.',
    ),
    intro: d(
      'این قوانین، چارچوب رابطهٔ میان ولوتیک بیوتی (فروشنده) و شما (مشتری) را مشخص می‌کند. با ساخت حساب کاربری یا ثبت سفارش، تأیید می‌کنید که این قوانین و سیاست حریم خصوصی را خوانده‌اید و می‌پذیرید. اگر با هر بخشی موافق نیستید، لطفاً پیش از ثبت سفارش با پشتیبانی گفت‌وگو کنید.',
      'These terms set out the relationship between Velvetique Beauty (the seller) and you (the customer). By creating an account or placing an order you confirm that you have read and accept these terms and the Privacy Policy. If you disagree with any part, please contact support before ordering.',
    ),
    sections: [
      {
        id: 'acceptance',
        title: d('۱. پذیرش قوانین', '1. Acceptance of these terms'),
        body: d(
          [
            'استفاده از وب‌سایت، ثبت سفارش و خرید کالا به معنای پذیرش کامل این قوانین است. این قوانین در کنار سیاست حریم خصوصی، سیاست بازگشت و سیاست ارسال خوانده می‌شود و مجموع آن‌ها رابطهٔ شما با فروشنده را شکل می‌دهد.',
            'فروشنده حق دارد در صورت نقض این قوانین، سفارش یا حساب کاربری را به‌طور موقت محدود کند. در چنین حالتی پیش از هر اقدامی از طریق ایمیل یا پیامک به شما اطلاع داده می‌شود.',
          ],
          [
            'Using this website, placing an order and buying products means you accept these terms in full. They are read together with the Privacy Policy, the Return Policy and the Shipping Policy, and together they form your agreement with the seller.',
            'The seller may temporarily restrict an order or account if these terms are breached. In that case you will be notified by email or SMS before any action is taken.',
          ],
        ),
      },
      {
        id: 'seller',
        title: d('۲. هویت فروشنده', '2. Seller identity'),
        body: d(
          [
            'فروشندهٔ این فروشگاه با نام حقوقی، شمارهٔ ثبت و نشانی کامل در بخش «شناسنامهٔ فروشنده» در انتهای هر صفحه و در صفحهٔ تماس با ما معرفی شده است. همهٔ مکاتبات رسمی باید به نشانی ایمیل ثبت‌شدهٔ فروشنده ارسال شود.',
            'در صورتی که هر یک از اطلاعات شناسنامه‌ای تغییر کند، نسخهٔ به‌روز آن در همین صفحات منتشر می‌شود.',
          ],
          [
            'The seller of this store is identified by its legal name, registration number and full address in the Seller Identity block at the bottom of every page and on the Contact page. All formal correspondence must be sent to the registered email address.',
            'If any registration detail changes, the updated version is published on these pages.',
          ],
        ),
      },
      {
        id: 'account',
        title: d('۳. حساب کاربری و امنیت', '3. Accounts and security'),
        body: d(
          [
            'برای پیگیری سفارش‌ها و ذخیرهٔ آدرس‌ها می‌توانید حساب کاربری بسازید. شما مسئول حفظ محرمانگی رمز عبور خود هستید و باید از رمز عبور یکتا و قوی (حداقل ۸ نویسه شامل حرف و رقم) استفاده کنید.',
            'در صورت مشاهدهٔ ورود مشکوک، فوراً رمز عبور خود را تغییر دهید و با پشتیبانی تماس بگیرید. فروشنده هیچ‌گاه رمز عبور شما را از طریق تلفن یا پیامک درخواست نمی‌کند.',
          ],
          [
            'You may create an account to track orders and save addresses. You are responsible for keeping your password confidential and must use a unique, strong password of at least eight characters including a letter and a number.',
            'If you notice suspicious activity, change your password immediately and contact support. The seller will never ask for your password by phone or SMS.',
          ],
        ),
      },
      {
        id: 'prices',
        title: d('۴. قیمت‌ها و مالیات', '4. Prices and tax'),
        body: d(
          [
            'همهٔ قیمت‌ها به تومان و شامل ۹ درصد مالیات بر ارزش افزوده است. مبلغ مالیات در خلاصهٔ سفارش و فاکتور به‌صورت جداگانه نمایش داده می‌شود تا بدانید چه بخشی از مبلغ، مالیات است.',
            'هزینهٔ ارسال پیش از پرداخت و در صفحهٔ نهایی به‌طور شفاف نمایش داده می‌شود. هیچ هزینهٔ پنهانی به مبلغ سفارش افزوده نمی‌شود. قیمت کالا در لحظهٔ ثبت سفارش قطعی است.',
          ],
          [
            'All prices are in Toman and include 9% VAT. The tax amount is shown separately in the order summary and on the invoice so you can see which part of the total is tax.',
            'Shipping is shown clearly before payment on the final step. No hidden fees are added to your order. The price at the moment of ordering is final.',
          ],
        ),
      },
      {
        id: 'payment',
        title: d('۵. پرداخت', '5. Payment'),
        body: d(
          [
            'پرداخت آنلاین از طریق درگاه بانکی معتبر انجام می‌شود و فروشگاه هیچ‌گاه شمارهٔ کارت، رمز دوم، CVV2 یا تاریخ انقضای کارت شما را دریافت یا ذخیره نمی‌کند. اطلاعات پرداخت مستقیماً در محیط بانک وارد می‌شود.',
            'برای جلوگیری از کسر دوبارهٔ وجه، هر تلاش پرداخت یک شناسهٔ یکتا دارد و سفارش تکراری ثبت نمی‌شود. اگر مبلغی از حساب شما کسر شد ولی سفارش ثبت نشد، حداکثر تا ۷۲ ساعت کاری به‌صورت خودکار بازگردانده می‌شود؛ در صورت تأخیر با پشتیبانی تماس بگیرید.',
          ],
          [
            'Online payment is processed by a licensed bank gateway. The store never receives or stores your card number, PIN, CVV2 or expiry date. Payment details are entered directly in the bank environment.',
            'To prevent double charges, every payment attempt carries a unique idempotency key and duplicate orders are not created. If your account was debited but no order was created, the amount is returned automatically within 72 business hours; contact support if it is delayed.',
          ],
        ),
      },
      {
        id: 'orders',
        title: d('۶. ثبت سفارش و تأیید', '6. Placing and confirming orders'),
        body: d(
          [
            'پس از ثبت سفارش، شمارهٔ سفارش و کد پیگیری برای شما نمایش داده و به ایمیل یا موبایل ثبت‌شده ارسال می‌شود. موجودی کالا در لحظهٔ پرداخت دوباره بررسی می‌شود و در صورت نبود موجودی، سفارش ثبت نمی‌شود و مبلغ بازگردانده می‌شود.',
            'تا پیش از تحویل مرسوله به شرکت حمل، می‌توانید سفارش را از صفحهٔ پیگیری سفارش لغو کنید. پس از ارسال، فرآیند بازگشت طبق سیاست بازگشت انجام می‌شود.',
          ],
          [
            'After you place an order, the order number and tracking code are shown to you and sent to your registered email or mobile. Stock is checked again at the moment of payment; if an item is unavailable the order is not created and any amount is returned.',
            'You can cancel an order from the order tracking page until the parcel is handed to the courier. After dispatch, the Return Policy applies.',
          ],
        ),
      },
      {
        id: 'delivery',
        title: d('۷. ارسال و تحویل', '7. Shipping and delivery'),
        body: d(
          [
            'زمان‌های تحویل اعلام‌شده تخمینی است و به نشانی، روزهای کاری و شرایط شرکت حمل بستگی دارد. جزئیات کامل در سیاست ارسال آمده است.',
            'لطفاً هنگام تحویل، بسته‌بندی را بررسی کنید. در صورت آسیب ظاهری، مرسوله را تحویل نگیرید و موضوع را از طریق فرم «مرسولهٔ آسیب‌دیده» ثبت کنید.',
          ],
          [
            'Delivery times are estimates and depend on the address, working days and the courier. Full details are in the Shipping Policy.',
            'Please inspect the packaging on delivery. If it is visibly damaged, do not accept the parcel and report it through the damaged parcel form.',
          ],
        ),
      },
      {
        id: 'returns',
        title: d('۸. بازگشت و بازپرداخت', '8. Returns and refunds'),
        body: d(
          [
            'مهلت بازگشت کالا ۷ روز از تاریخ تحویل است. کالا باید در بسته‌بندی اصلی و استفاده‌نشده باشد. محصولات آرایشی و بهداشتی که مهر بهداشتی آن‌ها باز شده باشد، به دلیل مسائل بهداشتی قابل بازگشت نیستند.',
            'شرایط کامل، فرم درخواست و مراحل بازپرداخت در صفحهٔ «سیاست بازگشت و مرجوعی» آمده است.',
          ],
          [
            'The return window is 7 days from delivery. Items must be unused and in their original packaging. Cosmetics and personal-care products whose hygiene seal has been opened cannot be returned for hygiene reasons.',
            'The full conditions, request form and refund steps are on the Return and Refund Policy page.',
          ],
        ),
      },
      {
        id: 'claims',
        title: d('۹. اطلاعات محصول و ادعاها', '9. Product information and claims'),
        body: d(
          [
            'اطلاعات محصول، فهرست مواد تشکیل‌دهنده (INCI)، حجم، تاریخ تولید و انقضا و شمارهٔ بچ روی صفحهٔ هر محصول نمایش داده می‌شود. این اطلاعات برای آگاهی شماست و جای مشاورهٔ پزشک یا متخصص پوست را نمی‌گیرد.',
            'فروشگاه فقط ادعاهایی را نمایش می‌دهد که دارای مستندات قابل ارائه باشد. عبارت‌هایی مانند «درمان می‌کند» یا «نتیجهٔ تضمینی» در هیچ‌یک از صفحات استفاده نمی‌شود. برچسب‌هایی مانند «آزمون درماتولوژیک» تنها در صورت وجود گزارش آزمون نمایش داده می‌شوند و منبع آزمون در جزئیات همان برچسب قابل مشاهده است.',
          ],
          [
            'Product information, the INCI ingredient list, volume, production and expiry dates and batch number are shown on each product page. This information is for your awareness and does not replace advice from a doctor or dermatologist.',
            'The store only displays claims that can be substantiated. Phrases such as "cures" or "guaranteed results" are not used anywhere. Labels such as "Dermatologically tested" appear only when a test report exists, and the test source is visible in the label details.',
          ],
        ),
      },
      {
        id: 'reviews',
        title: d('۱۰. نظرات کاربران', '10. Customer reviews'),
        body: d(
          [
            'تنها خریدارانی که سفارش تحویل‌شدهٔ همان محصول را دارند می‌توانند نظر ثبت کنند. نظرات دارای نشان «خرید تأییدشده» هستند و پیش از انتشار بررسی می‌شوند. ثبت نظر جعلی، توهین، اطلاعات شخصی دیگران یا ادعای درمانی ممنوع است.',
            'هر کاربر می‌تواند یک نظر را به دلیل مغایرت با قوانین گزارش کند. تیم پشتیبانی گزارش‌ها را بررسی و در صورت نیاز نظر را حذف یا اصلاح می‌کند.',
          ],
          [
            'Only buyers with a delivered order for that product can post a review. Reviews carry a "verified purchase" badge and are moderated before publication. Fake reviews, insults, other people personal data or medical claims are not allowed.',
            'Any user can report a review that breaks these rules. Support reviews the reports and removes or edits the review if needed.',
          ],
        ),
      },
      {
        id: 'ip',
        title: d('۱۱. مالکیت معنوی و تصاویر', '11. Intellectual property and images'),
        body: d(
          [
            'نام، نشان تجاری، متن‌ها، عکس‌ها و دارایی‌های سه‌بعدی این فروشگاه متعلق به فروشنده یا دارندهٔ مجوز آن است. استفادهٔ مجدد از آن‌ها بدون اجازهٔ کتبی ممنوع است.',
            'فروشگاه فقط از تصاویر و دارایی‌های دارای مجوز یا متعلق به خود استفاده می‌کند و از نام برندهای واقعی یا تصویر افراد مشهور برای معرفی محصولات خود بهره نمی‌برد. تصاویری که ماهیت نمایشی دارند با یادداشت «تصویر جنبهٔ نمایشی دارد» مشخص می‌شوند.',
          ],
          [
            'The name, brand mark, texts, photographs and 3D assets of this store belong to the seller or its licensor. Reuse without written permission is prohibited.',
            'The store uses only licensed or owned images and assets, and does not use real brand names or celebrity images to present its products. Images that are illustrative are marked with an "Images are for illustration" note.',
          ],
        ),
      },
      {
        id: 'liability',
        title: d('۱۲. محدودیت مسئولیت', '12. Limitation of liability'),
        body: d(
          [
            'فروشنده مسئول خسارت‌های غیرمستقیم یا از دست رفتن فرصت نیست. مسئولیت فروشنده در هر حال از مبلغ همان سفارش بیشتر نخواهد بود. این محدودیت، حقوق قانونی مصرف‌کننده را محدود نمی‌کند.',
            'در صورت بروز حساسیت یا واکنش پوستی، مصرف محصول را متوقف کنید و در صورت تداوم علائم با پزشک مشورت کنید.',
          ],
          [
            'The seller is not liable for indirect damages or lost opportunities. The seller liability will not exceed the amount of the relevant order. This limitation does not restrict your statutory consumer rights.',
            'If irritation or an allergic reaction occurs, stop using the product and consult a doctor if symptoms persist.',
          ],
        ),
      },
      {
        id: 'changes',
        title: d('۱۳. تغییر قوانین', '13. Changes to these terms'),
        body: d(
          [
            'فروشنده ممکن است این قوانین را به‌روزرسانی کند. تاریخ «آخرین به‌روزرسانی» در بالای همین صفحه تغییر می‌کند و در صورت تغییر مهم، از طریق ایمیل یا اعلان در سایت اطلاع داده می‌شود. سفارش‌های ثبت‌شده تابع نسخه‌ای هستند که در زمان ثبت پذیرفته شده است.',
          ],
          [
            'The seller may update these terms. The "last updated" date at the top of this page changes accordingly, and material changes are announced by email or on the site. Orders remain governed by the version accepted when they were placed.',
          ],
        ),
      },
      {
        id: 'disputes',
        title: d('۱۴. حل اختلاف و قانون حاکم', '14. Disputes and governing law'),
        body: d(
          [
            'ابتدا تلاش می‌کنیم هر اختلاف را از طریق پشتیبانی حل کنیم. اگر توافق حاصل نشد، موضوع از طریق مراجع قانونی جمهوری اسلامی ایران و بر اساس قوانین حمایت از حقوق مصرف‌کننده پیگیری می‌شود.',
          ],
          [
            'We first try to resolve any dispute through support. If no agreement is reached, the matter is pursued through the competent authorities of the Islamic Republic of Iran under consumer protection law.',
          ],
        ),
      },
    ],
  },

  privacy: {
    slug: 'privacy',
    version: '2026-11-01',
    updated: '2026-11-20',
    title: d('سیاست حریم خصوصی', 'Privacy Policy'),
    summary: d(
      'چه داده‌هایی جمع می‌کنیم، چرا، برای چه مدت و چگونه از حقوق خود استفاده کنید.',
      'What data we collect, why, for how long, and how to exercise your rights.',
    ),
    intro: d(
      'حریم خصوصی شما بخشی از احترام ما به شماست. این سیاست توضیح می‌دهد چه اطلاعاتی جمع‌آوری می‌شود، برای چه هدفی استفاده می‌شود، با چه کسانی به اشتراک گذاشته می‌شود و شما چه حقوقی دارید. این سیاست باید توسط مشاور حقوقی بررسی و تأیید شود.',
      'Your privacy is part of how we respect you. This policy explains what information is collected, what it is used for, who it is shared with and what rights you have. This policy should be reviewed and approved by a legal adviser.',
    ),
    sections: [
      {
        id: 'controller',
        title: d('۱. مسئول حفاظت از داده', '1. Data controller'),
        body: d(
          [
            'مسئول حفاظت از داده‌های شخصی، فروشندهٔ این فروشگاه است که هویت حقوقی آن در بخش «شناسنامهٔ فروشنده» آمده است. برای هر پرسش دربارهٔ داده‌ها می‌توانید به نشانی ایمیل رسمی فروشنده پیام بفرستید.',
          ],
          [
            'The controller of personal data is the seller of this store, identified in the Seller Identity block. For any data question you can email the seller registered address.',
          ],
        ),
      },
      {
        id: 'data',
        title: d('۲. چه داده‌هایی جمع‌آوری می‌کنیم', '2. What data we collect'),
        body: d(
          [
            'هنگام ساخت حساب کاربری، نام، شمارهٔ موبایل، ایمیل و رمز عبور (به‌صورت محافظت‌شده) ثبت می‌شود. هنگام خرید، نشانی تحویل، کد پستی و شمارهٔ تماس دریافت می‌شود.',
            'همچنین اطلاعات سفارش‌ها، درخواست‌های مرجوعی، تیکت‌های پشتیبانی، نظرات و تصاویری که خودتان بارگذاری می‌کنید، و رکورد رضایت‌نامه‌ها (نوع، نسخه و زمان پذیرش) نگهداری می‌شود.',
          ],
          [
            'When you create an account we record your name, mobile number, email and password (stored in a protected form). When you buy, we receive your delivery address, postal code and contact number.',
            'We also keep order details, return requests, support tickets, reviews and images you upload, and consent records (type, version and time of acceptance).',
          ],
        ),
        list: d(
          [
            'داده‌های هویتی: نام و نام خانوادگی',
            'داده‌های تماس: موبایل، ایمیل، نشانی',
            'داده‌های سفارش: اقلام، مبلغ، وضعیت، کد پیگیری',
            'داده‌های رضایت: نوع رضایت، نسخه و زمان',
          ],
          [
            'Identity data: full name',
            'Contact data: mobile, email, address',
            'Order data: items, amount, status, tracking code',
            'Consent data: consent type, version and time',
          ],
        ),
      },
      {
        id: 'why',
        title: d('۳. چرا این داده‌ها را جمع می‌کنیم', '3. Why we collect it'),
        body: d(
          [
            'برای اجرای سفارش (آماده‌سازی، ارسال، فاکتور و پشتیبانی)، احراز هویت حساب، جلوگیری از تقلب و کلاهبرداری، و رعایت الزامات مالیاتی و حسابداری.',
            'ارسال خبرنامه و پیامک بازاریابی فقط با رضایت صریح شما انجام می‌شود و هیچ‌گاه پیش از ثبت رضایت ارسال نمی‌شود. شما می‌توانید هر زمان آن را لغو کنید.',
          ],
          [
            'To fulfil your order (preparation, delivery, invoice and support), authenticate accounts, prevent fraud, and meet tax and accounting obligations.',
            'Newsletter and SMS marketing are sent only with your explicit consent and never before you opt in. You can withdraw consent at any time.',
          ],
        ),
      },
      {
        id: 'cookies',
        title: d('۴. کوکی‌ها و ابزارهای تحلیلی', '4. Cookies and analytics'),
        body: d(
          [
            'کوکی‌های ضروری برای کارکرد سبد خرید، ورود و امنیت استفاده می‌شوند و به رضایت نیاز ندارند. ابزارهای تحلیلی و کوکی‌های بازاریابی تنها پس از انتخاب شما در بنر کوکی بارگذاری می‌شوند؛ اگر «فقط ضروری» را انتخاب کنید، هیچ ابزار تحلیلی اجرا نمی‌شود.',
            'جزئیات بیشتر در صفحهٔ «سیاست کوکی» آمده است و می‌توانید انتخاب خود را هر زمان از همان بنر یا از بخش «مدیریت رضایت‌ها» در حساب کاربری تغییر دهید.',
          ],
          [
            'Essential cookies keep the cart, sign-in and security working and do not need consent. Analytics and marketing cookies load only after you choose them in the cookie banner; choosing "necessary only" means no analytics runs.',
            'The Cookie Policy has the details, and you can change your choice at any time from the banner or from "Manage consents" in your account.',
          ],
        ),
      },
      {
        id: 'sharing',
        title: d('۵. اشتراک‌گذاری با اشخاص ثالث', '5. Sharing with third parties'),
        body: d(
          [
            'داده‌ها فقط تا حد لازم با ارائه‌دهندهٔ درگاه پرداخت (برای تسویه)، شرکت حمل (برای تحویل) و سرویس پیامک (برای اطلاع‌رسانی سفارش) به اشتراک گذاشته می‌شود. این ارائه‌دهندگان تنها به داده‌های لازم دسترسی دارند.',
            'داده‌های شما فروخته نمی‌شود. در صورت درخواست قانونی مراجع صالح، فقط اطلاعاتی که قانون ملزم کرده است ارائه می‌شود.',
          ],
          [
            'Data is shared only as needed with the payment gateway (to settle payment), the courier (to deliver) and the SMS service (for order updates). These providers receive only the data they need.',
            'Your data is not sold. Where a competent authority makes a lawful request, only the information required by law is provided.',
          ],
        ),
      },
      {
        id: 'retention',
        title: d('۶. مدت نگهداری', '6. Retention'),
        body: d(
          [
            'داده‌های حساب تا زمانی که حساب فعال است نگهداری می‌شود. در صورت حذف حساب، اطلاعات هویتی و آدرس‌ها حذف می‌شوند؛ اما سوابق سفارش و فاکتور برای رعایت الزامات مالیاتی و حسابداری تا ۵ سال به‌صورت محدود نگهداری می‌شود.',
            'رکورد رضایت‌نامه‌ها برای اثبات رعایت قانون نگهداری می‌شود. داده‌های تحلیلی حداکثر ۱۴ ماه نگهداری می‌شوند.',
          ],
          [
            'Account data is kept while the account is active. If you delete your account, identity data and addresses are removed; order and invoice records are kept in a restricted form for up to five years to meet tax and accounting requirements.',
            'Consent records are kept to demonstrate compliance. Analytics data is retained for no longer than 14 months.',
          ],
        ),
      },
      {
        id: 'rights',
        title: d('۷. حقوق شما', '7. Your rights'),
        body: d(
          [
            'شما حق دارید نسخه‌ای از داده‌های خود را دریافت کنید، آن‌ها را اصلاح کنید، حذف حساب را درخواست کنید، پردازش را محدود کنید و با بازاریابی مخالفت کنید. این حقوق از بخش «حریم خصوصی و داده‌های من» در حساب کاربری در دسترس است.',
            'درخواست شما حداکثر تا ۳۰ روز کاری پاسخ داده می‌شود. برای اثبات هویت ممکن است تأیید شمارهٔ موبایل لازم باشد.',
          ],
          [
            'You have the right to receive a copy of your data, correct it, request account deletion, restrict processing and object to marketing. These rights are available from "Privacy and my data" in your account.',
            'We respond to requests within 30 business days. Mobile verification may be required to confirm identity.',
          ],
        ),
      },
      {
        id: 'security',
        title: d('۸. امنیت', '8. Security'),
        body: d(
          [
            'دسترسی به داده‌ها محدود به نقش‌های مجاز است. رمز عبور به‌صورت محافظت‌شده نگهداری می‌شود، تلاش‌های ورود ناموفق محدود می‌شوند و اقدام‌های مدیریتی در گزارش ممیزی ثبت می‌شود. ارتباط با سایت روی HTTPS انجام می‌شود.',
            'هیچ‌گاه شمارهٔ کارت بانکی ذخیره نمی‌شود. با این حال، هیچ سامانه‌ای کاملاً مصون نیست؛ در صورت بروز رخداد امنیتی مؤثر، اطلاع‌رسانی طبق قانون انجام می‌شود.',
          ],
          [
            'Access to data is limited to authorised roles. Passwords are protected, failed sign-in attempts are limited and admin actions are recorded in an audit log. Traffic to the site uses HTTPS.',
            'Card numbers are never stored. No system is completely immune, however; if a material security incident occurs, notification follows the law.',
          ],
        ),
      },
      {
        id: 'children',
        title: d('۹. کودکان', '9. Children'),
        body: d(
          [
            'این فروشگاه برای افراد زیر ۱۸ سال طراحی نشده است و آگاهانه از آن‌ها داده جمع‌آوری نمی‌کند. اگر متوجه شوید کودکی داده‌ای ثبت کرده است، با پشتیبانی تماس بگیرید تا حذف شود.',
          ],
          [
            'This store is not intended for people under 18 and does not knowingly collect their data. If you believe a child has registered, contact support so the data can be removed.',
          ],
        ),
      },
      {
        id: 'updates',
        title: d('۱۰. به‌روزرسانی این سیاست', '10. Updates to this policy'),
        body: d(
          [
            'در صورت تغییر این سیاست، نسخهٔ جدید با تاریخ به‌روزرسانی در همین صفحه منتشر می‌شود. در صورت تغییر مهم، از شما خواسته می‌شود مجدداً رضایت خود را ثبت کنید.',
          ],
          [
            'If this policy changes, the new version is published here with an updated date. Where a change is material, you will be asked to record your consent again.',
          ],
        ),
      },
    ],
  },

  returns: {
    slug: 'returns',
    version: '2026-11-01',
    updated: '2026-11-20',
    title: d('سیاست بازگشت و مرجوعی', 'Return & Refund Policy'),
    summary: d(
      'مهلت ۷ روزهٔ بازگشت، اقلام غیرقابل بازگشت و مراحل بازپرداخت.',
      'The 7-day return window, non-returnable items and refund steps.',
    ),
    intro: d(
      'می‌خواهیم از خرید خود راضی باشید. اگر محصولی مناسب پوست یا سلیقهٔ شما نبود، در چارچوب این سیاست می‌توانید آن را بازگردانید. مهلت بازگشت ۷ روز از تاریخ تحویل است.',
      'We want you to be happy with your purchase. If a product does not suit your skin or your taste, you can return it within this policy. The return window is 7 days from delivery.',
    ),
    sections: [
      {
        id: 'window',
        title: d('۱. مهلت بازگشت', '1. Return window'),
        body: d(
          [
            'شما ۷ روز تقویمی از تاریخ تحویل فرصت دارید درخواست بازگشت ثبت کنید. تاریخ تحویل، تاریخی است که در کد رهگیری مرسوله ثبت شده است.',
            'درخواست‌های ثبت‌شده پس از این مهلت بررسی نمی‌شوند، مگر آنکه کالا معیوب باشد یا با سفارش شما مغایرت داشته باشد؛ در این موارد مهلت جداگانه و مطابق قانون اعمال می‌شود.',
          ],
          [
            'You have 7 calendar days from delivery to submit a return request. The delivery date is the date recorded against the parcel tracking code.',
            'Requests after this window are not accepted unless the item is faulty or does not match your order; those cases follow a separate period set by law.',
          ],
        ),
      },
      {
        id: 'conditions',
        title: d('۲. شرایط پذیرش کالا', '2. Condition of returned items'),
        body: d(
          [
            'کالا باید در بسته‌بندی اصلی، همراه با مهر بهداشتی سالم، لوازم جانبی و هدیهٔ همراه باشد. استفاده از محصول، شکستن مهر یا آسیب به جعبه ممکن است درخواست را رد کند.',
            'پیش از ارسال، از وضعیت کالا عکس تهیه کنید. این عکس‌ها در بررسی درخواست به شما کمک می‌کند.',
          ],
          [
            'Items must be in their original packaging with the hygiene seal intact, together with accessories and any gift. Using the product, breaking the seal or damaging the box may lead to rejection.',
            'Photograph the item before sending it back. These photos help us review your request.',
          ],
        ),
      },
      {
        id: 'non-returnable',
        title: d('۳. اقلام غیرقابل بازگشت', '3. Non-returnable items'),
        body: d(
          [
            'به دلیل مسائل بهداشتی، محصولات آرایشی و بهداشتی که مهر بهداشتی آن‌ها باز شده باشد قابل بازگشت نیستند. این قاعده برای رژ لب، سرم، کرم، لوسیون و محصولات مراقبت مو یکسان است.',
            'همچنین کالاهای شخصی‌سازی‌شده، ست‌های هدیهٔ بازشده و اقلامی که به‌طور واضح استفاده شده‌اند قابل بازگشت نیستند.',
          ],
          [
            'For hygiene reasons, cosmetics and personal-care products whose hygiene seal has been opened cannot be returned. This applies equally to lipstick, serum, cream, lotion and hair products.',
            'Personalised items, opened gift sets and items that are clearly used are also non-returnable.',
          ],
        ),
        list: d(
          ['محصولات بازشدهٔ آرایشی و بهداشتی', 'ست هدیهٔ بازشده', 'کالای شخصی‌سازی‌شده', 'نمونه‌ها و اقلام مصرفی'],
          ['Opened cosmetics and personal-care products', 'Opened gift sets', 'Personalised items', 'Samples and consumables'],
        ),
      },
      {
        id: 'request',
        title: d('۴. نحوهٔ ثبت درخواست', '4. How to request a return'),
        body: d(
          [
            'از صفحهٔ «پشتیبانی و شکایت» بخش «درخواست مرجوعی» را باز کنید، شمارهٔ سفارش، کالای موردنظر و دلیل بازگشت را وارد کنید. پس از ثبت، یک کد پیگیری مرجوعی دریافت می‌کنید.',
            'تیم پشتیبانی حداکثر تا ۲ روز کاری درخواست را بررسی می‌کند و نتیجه را با ایمیل یا پیامک اعلام می‌کند. در صورت تأیید، نشانی بازگشت کالا ارسال می‌شود.',
          ],
          [
            'Open "Return request" in the Support & Complaints page, enter your order number, the item and the reason. You will receive a return tracking code.',
            'Support reviews the request within two business days and informs you by email or SMS. If approved, the return address is sent to you.',
          ],
        ),
      },
      {
        id: 'refund',
        title: d('۵. بازپرداخت', '5. Refunds'),
        body: d(
          [
            'پس از دریافت و بررسی کالا، مبلغ حداکثر تا ۷ روز کاری به همان روش پرداخت بازگردانده می‌شود. زمان نشستن مبلغ در حساب شما به بانک مبدأ بستگی دارد و معمولاً بین ۱ تا ۵ روز کاری است.',
            'اگر بخشی از سفارش بازگردانده شود، تخفیف‌ها به نسبت مبلغ باقی‌مانده محاسبه می‌شوند. مالیات بر ارزش افزودهٔ مربوط به کالای بازگشتی نیز بازگردانده می‌شود.',
          ],
          [
            'Once the item is received and checked, the amount is refunded to the original payment method within seven business days. The time for it to appear in your account depends on your bank, usually one to five business days.',
            'If part of an order is returned, discounts are recalculated on the remaining amount. VAT relating to the returned item is also refunded.',
          ],
        ),
      },
      {
        id: 'shipping-cost',
        title: d('۶. هزینهٔ ارسال مرجوعی', '6. Return shipping cost'),
        body: d(
          [
            'اگر بازگشت به دلیل انصراف از خرید باشد، هزینهٔ ارسال مرجوعی بر عهدهٔ مشتری است. اگر کالا معیوب، آسیب‌دیده یا مغایر با سفارش باشد، هزینهٔ ارسال مرجوعی بر عهدهٔ فروشنده است.',
          ],
          [
            'If the return is a change of mind, the customer pays the return shipping. If the item is faulty, damaged or not as ordered, the seller pays the return shipping.',
          ],
        ),
      },
      {
        id: 'damaged',
        title: d('۷. کالای معیوب یا آسیب‌دیده', '7. Faulty or damaged items'),
        body: d(
          [
            'اگر کالا در زمان تحویل آسیب دیده یا معیوب باشد، لطفاً مرسوله را تحویل نگیرید و از طریق فرم «مرسولهٔ آسیب‌دیده» موضوع را همان روز ثبت کنید. عکس بسته‌بندی و کالا را ضمیمه کنید.',
            'در این حالت، جایگزینی کالا یا بازپرداخت کامل بدون هزینه انجام می‌شود.',
          ],
          [
            'If an item arrives damaged or faulty, do not accept the parcel and report it the same day through the "Damaged parcel" form. Attach photos of the packaging and the item.',
            'In that case a replacement or a full refund is provided at no cost.',
          ],
        ),
      },
      {
        id: 'tracking',
        title: d('۸. پیگیری وضعیت بازگشت', '8. Tracking a return'),
        body: d(
          [
            'وضعیت درخواست شما در همان صفحه با کد مرجوعی قابل پیگیری است: ثبت‌شده، تأییدشده، ردشده و بازپرداخت‌شده. در هر مرحله تغییر وضعیت به شما اطلاع داده می‌شود.',
          ],
          [
            'You can track the request on the same page with the return code: submitted, approved, rejected and refunded. You are notified at each change of status.',
          ],
        ),
      },
    ],
  },

  shipping: {
    slug: 'shipping',
    version: '2026-11-01',
    updated: '2026-11-18',
    title: d('سیاست ارسال', 'Shipping Policy'),
    summary: d('روش‌های ارسال، هزینه‌ها، زمان تحویل و رهگیری مرسوله.', 'Methods, costs, delivery estimates and tracking.'),
    intro: d(
      'سفارش شما با بسته‌بندی محافظ و قابل بازیافت ارسال می‌شود. زمان‌های اعلام‌شده تخمینی است و بر اساس روزهای کاری محاسبه می‌شود.',
      'Your order ships in protective, recyclable packaging. Stated times are estimates calculated on working days.',
    ),
    sections: [
      {
        id: 'processing',
        title: d('۱. زمان آماده‌سازی', '1. Processing time'),
        body: d(
          [
            'سفارش‌هایی که تا ساعت ۱۴ در روزهای کاری ثبت شوند، همان روز یا روز کاری بعد آماده‌سازی می‌شوند. سفارش‌های ثبت‌شده در تعطیلات رسمی، اولین روز کاری بعد پردازش می‌شوند.',
          ],
          [
            'Orders placed before 14:00 on working days are prepared the same or the next working day. Orders placed on public holidays are processed on the next working day.',
          ],
        ),
      },
      {
        id: 'methods',
        title: d('۲. روش‌ها و هزینه‌ها', '2. Methods and costs'),
        body: d(
          [
            'ارسال عادی ۳ تا ۵ روز کاری و ارسال سریع ۱ تا ۲ روز کاری زمان می‌برد. هزینهٔ ارسال پیش از پرداخت نمایش داده می‌شود و برای سفارش‌های بالای آستانهٔ تعیین‌شده، ارسال عادی رایگان است.',
            'هزینهٔ دقیق و روش انتخابی در صفحهٔ پرداخت، پیش از نهایی‌شدن سفارش، به شما نشان داده می‌شود.',
          ],
          [
            'Standard delivery takes 3–5 business days and express takes 1–2. Shipping is shown before payment, and standard shipping is free above the threshold shown in the cart.',
            'The exact cost and selected method are shown on the payment step before the order is finalised.',
          ],
        ),
        list: d(
          ['ارسال عادی: ۳ تا ۵ روز کاری', 'ارسال سریع: ۱ تا ۲ روز کاری', 'ارسال رایگان: سفارش‌های بالای آستانهٔ اعلام‌شده'],
          ['Standard: 3–5 business days', 'Express: 1–2 business days', 'Free: orders above the stated threshold'],
        ),
      },
      {
        id: 'estimate',
        title: d('۳. برآورد تحویل', '3. Delivery estimate'),
        body: d(
          [
            'تاریخ تخمینی تحویل در صفحهٔ پرداخت و در صفحهٔ پیگیری سفارش نمایش داده می‌شود. این تاریخ بر اساس روش ارسال و نشانی شما محاسبه می‌شود و ممکن است در شرایط خاص تغییر کند.',
          ],
          [
            'The estimated delivery date is shown at payment and on the order tracking page. It is calculated from your delivery method and address and may change in exceptional circumstances.',
          ],
        ),
      },
      {
        id: 'coverage',
        title: d('۴. محدودهٔ ارسال', '4. Delivery area'),
        body: d(
          [
            'ارسال به تمام شهرهای تحت پوشش شرکت حمل انجام می‌شود. اگر نشانی شما در محدودهٔ سرویس نباشد، پیش از پرداخت به شما اطلاع داده می‌شود.',
          ],
          [
            'We deliver to all cities covered by our courier. If your address is outside the service area you will be told before payment.',
          ],
        ),
      },
      {
        id: 'tracking',
        title: d('۵. رهگیری مرسوله', '5. Tracking'),
        body: d(
          [
            'پس از تحویل مرسوله به شرکت حمل، کد رهگیری در صفحهٔ پیگیری سفارش و پیامک اطلاع‌رسانی نمایش داده می‌شود. با همان کد می‌توانید وضعیت مرسوله را ببینید.',
          ],
          [
            'Once the parcel is handed to the courier, the tracking code appears on the order tracking page and in the SMS notification. Use it to follow the parcel.',
          ],
        ),
      },
      {
        id: 'delays',
        title: d('۶. تأخیرهای احتمالی', '6. Possible delays'),
        body: d(
          [
            'شرایط جوی، تعطیلات، محدودیت‌های شهری یا ازدحام شرکت حمل می‌تواند زمان تحویل را تغییر دهد. در صورت تأخیر بیش از دو روز کاری، از طریق پیامک اطلاع می‌دهیم و امکان لغو سفارش پیش از ارسال وجود دارد.',
          ],
          [
            'Weather, holidays, city restrictions or courier congestion can change delivery times. If a delay exceeds two business days we notify you by SMS, and you may cancel the order before dispatch.',
          ],
        ),
      },
      {
        id: 'lost',
        title: d('۷. مرسولهٔ گم‌شده یا آسیب‌دیده', '7. Lost or damaged parcels'),
        body: d(
          [
            'اگر مرسوله گم شود یا آسیب ببیند، از فرم «مرسولهٔ گم‌شده یا آسیب‌دیده» در صفحهٔ پشتیبانی استفاده کنید. تیم ما با شرکت حمل پیگیری می‌کند و در صورت تأیید، کالا جایگزین یا مبلغ بازپرداخت می‌شود.',
            'در صورت آسیب ظاهری بسته، لطفاً از تحویل خودداری کنید و موضوع را همان روز ثبت کنید.',
          ],
          [
            'If a parcel is lost or damaged, use the "Lost or damaged parcel" form on the support page. We follow up with the courier and, once confirmed, replace the item or refund the amount.',
            'If the packaging is visibly damaged, please refuse delivery and report it the same day.',
          ],
        ),
      },
      {
        id: 'handover',
        title: d('۸. تحویل و مسئولیت گیرنده', '8. Handover and recipient responsibility'),
        body: d(
          [
            'لطفاً هنگام تحویل، نام گیرنده و شمارهٔ تماس را کنترل کنید. اگر شخص دیگری به‌جای شما مرسوله را تحویل بگیرد، مسئولیت تحویل به عهدهٔ گیرنده است. در صورت تغییر نشانی، پیش از ارسال با پشتیبانی تماس بگیرید.',
          ],
          [
            'Please check the recipient name and contact number on delivery. If someone else accepts the parcel on your behalf, responsibility passes to that person. If your address changes, contact support before dispatch.',
          ],
        ),
      },
    ],
  },

  cookies: {
    slug: 'cookies',
    version: '2026-11-01',
    updated: '2026-11-18',
    title: d('سیاست کوکی', 'Cookie Policy'),
    summary: d('کوکی‌های ضروری، تحلیلی و بازاریابی و نحوهٔ مدیریت آن‌ها.', 'Essential, analytics and marketing cookies and how to manage them.'),
    intro: d(
      'این فروشگاه برای کارکرد صحیح سبد خرید و ورود از کوکی‌های ضروری استفاده می‌کند. کوکی‌های تحلیلی و بازاریابی فقط با انتخاب شما فعال می‌شوند.',
      'The store uses essential cookies so the cart and sign-in work. Analytics and marketing cookies are enabled only when you choose them.',
    ),
    sections: [
      {
        id: 'what',
        title: d('۱. کوکی چیست', '1. What cookies are'),
        body: d(
          [
            'کوکی فایل کوچکی است که در مرورگر شما ذخیره می‌شود و به سایت کمک می‌کند وضعیت شما را به یاد بسپارد. این فروشگاه همچنین از حافظهٔ محلی مرورگر برای نگهداری سبد خرید، حساب کاربری و تنظیمات رضایت استفاده می‌کند.',
          ],
          [
            'A cookie is a small file stored in your browser that helps a site remember your state. This store also uses browser local storage for the cart, account and consent preferences.',
          ],
        ),
      },
      {
        id: 'categories',
        title: d('۲. دسته‌های کوکی', '2. Cookie categories'),
        body: d(
          [
            'کوکی‌های ضروری برای امنیت، ورود و سبد خرید لازم‌اند و قابل خاموش‌شدن نیستند. کوکی‌های تحلیلی به ما کمک می‌کنند بفهمیم کدام صفحه‌ها بیشتر دیده می‌شوند. کوکی‌های بازاریابی برای اندازه‌گیری کمپین‌ها استفاده می‌شوند و فقط با رضایت شما فعال می‌شوند.',
          ],
          [
            'Essential cookies are required for security, sign-in and the cart and cannot be turned off. Analytics cookies help us understand which pages are visited. Marketing cookies measure campaigns and activate only with your consent.',
          ],
        ),
        list: d(
          ['ضروری — همیشه فعال', 'تحلیلی — با رضایت شما', 'بازاریابی — با رضایت شما'],
          ['Essential — always on', 'Analytics — with your consent', 'Marketing — with your consent'],
        ),
      },
      {
        id: 'consent',
        title: d('۳. رضایت و کنترل', '3. Consent and control'),
        body: d(
          [
            'در اولین بازدید، بنر کوکی سه انتخاب به شما می‌دهد: پذیرش همه، فقط ضروری و سفارشی‌سازی. تا زمانی که انتخاب نکنید، فقط کوکی‌های ضروری فعال هستند و هیچ ابزار تحلیلی بارگذاری نمی‌شود.',
            'می‌توانید انتخاب خود را هر زمان از طریق بنر کوکی یا بخش «مدیریت رضایت‌ها» در حساب کاربری تغییر دهید. لغو رضایت، داده‌های قبلی را حذف نمی‌کند اما پردازش جدید را متوقف می‌کند.',
          ],
          [
            'On your first visit the cookie banner offers three choices: accept all, necessary only and customise. Until you choose, only essential cookies run and no analytics loads.',
            'You can change your choice at any time from the banner or "Manage consents" in your account. Withdrawing consent does not delete earlier data but stops further processing.',
          ],
        ),
      },
      {
        id: 'duration',
        title: d('۴. مدت نگهداری', '4. Retention'),
        body: d(
          [
            'کوکی‌های ضروری تا پایان نشست یا حداکثر یک سال باقی می‌مانند. داده‌های تحلیلی حداکثر ۱۴ ماه نگهداری می‌شوند و سپس حذف یا بی‌نام‌سازی می‌شوند.',
          ],
          [
            'Essential cookies last until the session ends or at most one year. Analytics data is kept for up to 14 months and then deleted or anonymised.',
          ],
        ),
      },
      {
        id: 'third-party',
        title: d('۵. اشخاص ثالث', '5. Third parties'),
        body: d(
          [
            'درگاه پرداخت ممکن است برای حفظ امنیت تراکنش، کوکی‌های خود را تنظیم کند. این کوکی‌ها فقط در دامنهٔ درگاه فعال‌اند و فروشگاه به محتوای آن‌ها دسترسی ندارد.',
          ],
          [
            'The payment gateway may set its own cookies to secure the transaction. Those cookies live on the gateway domain and the store cannot read them.',
          ],
        ),
      },
      {
        id: 'manage',
        title: d('۶. مدیریت از مرورگر', '6. Managing cookies in your browser'),
        body: d(
          [
            'می‌توانید کوکی‌ها را از تنظیمات مرورگر خود حذف یا مسدود کنید. توجه کنید که مسدودکردن کوکی‌های ضروری ممکن است سبد خرید و ورود به حساب را مختل کند.',
          ],
          [
            'You can delete or block cookies in your browser settings. Note that blocking essential cookies may break the cart and sign-in.',
          ],
        ),
      },
      {
        id: 'changes',
        title: d('۷. تغییرات', '7. Changes'),
        body: d(
          [
            'در صورت تغییر این سیاست، تاریخ به‌روزرسانی همین صفحه تغییر می‌کند و در صورت تغییر مهم، دوباره از شما رضایت گرفته می‌شود.',
          ],
          [
            'If this policy changes, the updated date on this page changes and, for material changes, your consent is requested again.',
          ],
        ),
      },
    ],
  },

  about: {
    slug: 'about',
    version: '2026-11-01',
    updated: '2026-11-10',
    title: d('درباره ما', 'About Us'),
    summary: d('داستان ولوتیک، فلسفهٔ فرمولاسیون و تعهد ما به شفافیت.', 'Our story, formulation philosophy and commitment to transparency.'),
    intro: d(
      'ولوتیک بیوتی با یک پرسش ساده شروع شد: چرا محصولی که پوست را بهتر می‌کند، نباید درست و صادقانه دربارهٔ خودش حرف بزند؟ ما فروشگاهی هستیم که شفافیت را بخشی از فرمول می‌داند.',
      'Velvetique Beauty began with a simple question: why should a product that treats skin well not speak honestly about itself? We are a store that treats transparency as part of the formula.',
    ),
    sections: [
      {
        id: 'story',
        title: d('۱. داستان ما', '1. Our story'),
        body: d(
          [
            'ولوتیک با تمرکز بر پوست واقعی — پوستی که گاهی چرب است، گاهی حساس، و همیشه تغییر می‌کند — شکل گرفت. هدف ما ساختن روتینی است که ساده، قابل‌فهم و قابل‌تکرار باشد.',
          ],
          [
            'Velvetique grew around real skin — skin that is sometimes oily, sometimes sensitive and always changing. Our aim is a routine that is simple, understandable and repeatable.',
          ],
        ),
      },
      {
        id: 'philosophy',
        title: d('۲. فلسفهٔ ما', '2. Our philosophy'),
        body: d(
          [
            'به مواد مؤثری با شواهد قابل بررسی باور داریم. عطر و بسته‌بندی مهم است، اما هرگز جای نتیجه را نمی‌گیرد. هیچ محصولی را با ادعای درمان بیماری معرفی نمی‌کنیم.',
          ],
          [
            'We believe in effective ingredients with evidence you can check. Fragrance and packaging matter, but they never replace results. We do not present any product as a cure for a medical condition.',
          ],
        ),
      },
      {
        id: 'formulation',
        title: d('۳. فرمولاسیون و آزمون', '3. Formulation and testing'),
        body: d(
          [
            'فرمول‌ها با همکاری آزمایشگاه‌های دارای مجوز توسعه می‌یابند. برچسب‌هایی مانند «آزمون درماتولوژیک» یا «اثبات بالینی» تنها زمانی نمایش داده می‌شوند که گزارش آزمون موجود باشد؛ منبع آزمون در جزئیات همان برچسب قابل مشاهده است.',
            'اگر برای یک ادعا مدرکی نداشته باشیم، آن ادعا را حذف می‌کنیم. این انتخاب ممکن است بازاریابی ما را کم‌هیجان‌تر کند، اما اعتماد شما را حفظ می‌کند.',
          ],
          [
            'Formulas are developed with licensed laboratories. Labels such as "Dermatologically tested" or "Clinically proven" appear only when a test report exists; the test source is visible in the label details.',
            'If we do not have evidence for a claim, we remove the claim. It may make our marketing quieter, but it protects your trust.',
          ],
        ),
      },
      {
        id: 'production',
        title: d('۴. تولید و بسته‌بندی', '4. Production and packaging'),
        body: d(
          [
            'هر محصول دارای شمارهٔ بچ، تاریخ تولید و تاریخ انقضاست. بسته‌بندی‌ها برای کاهش ضایعات طراحی شده‌اند و در صورت امکان از مواد بازیافتی استفاده می‌شود.',
          ],
          [
            'Every product carries a batch number, production date and expiry date. Packaging is designed to reduce waste and uses recycled materials where possible.',
          ],
        ),
      },
      {
        id: 'transparency',
        title: d('۵. شفافیت و ادعاها', '5. Transparency and claims'),
        body: d(
          [
            'اطلاعات کامل هر محصول — از فهرست INCI تا هشدارها و توصیهٔ تست حساسیت — در صفحهٔ محصول در دسترس است. اگر ادعایی در صفحه‌ای دیدید که مدرکی برای آن پیدا نکردید، از طریق «گزارش مشکل» به ما اطلاع دهید.',
          ],
          [
            'Full product information — from the INCI list to warnings and patch-test advice — is available on each product page. If you see a claim without evidence, tell us through "Report an issue".',
          ],
        ),
      },
      {
        id: 'sustainability',
        title: d('۶. پایداری و مسئولیت', '6. Sustainability and responsibility'),
        body: d(
          [
            'ما آزمایش روی حیوانات را نمی‌پذیریم، با تأمین‌کنندگانی کار می‌کنیم که تعهد کتبی دارند و بسته‌بندی را تا حد امکان سبک نگه می‌داریم.',
          ],
          [
            'We do not accept animal testing, work with suppliers who provide a written commitment, and keep packaging as light as possible.',
          ],
        ),
      },
      {
        id: 'contact',
        title: d('۷. ارتباط با ما', '7. Talk to us'),
        body: d(
          [
            'پیشنهاد، انتقاد یا پرسشی دارید؟ از صفحهٔ «تماس با ما» یا فرم پشتیبانی استفاده کنید. هر پیام به‌صورت تیکت ثبت می‌شود و شمارهٔ پیگیری دریافت می‌کنید.',
          ],
          [
            'Have a suggestion, complaint or question? Use the Contact page or the support form. Every message becomes a ticket with a tracking number.',
          ],
        ),
      },
    ],
  },

  contact: {
    slug: 'contact',
    version: '2026-11-01',
    updated: '2026-11-10',
    title: d('تماس با ما', 'Contact Us'),
    summary: d('راه‌های ارتباطی، ساعات پاسخگویی و زمان پاسخ به تیکت‌ها.', 'How to reach us, our hours and our response times.'),
    intro: d(
      'تیم پشتیبانی ولوتیک هر روز در کنار شماست. برای پیگیری سفارش، مرجوعی، شکایت یا پرسش دربارهٔ محصول، از فرم پشتیبانی استفاده کنید تا پیام شما با شمارهٔ تیکت ثبت شود.',
      'The Velvetique support team is here every day. For orders, returns, complaints or product questions, use the support form so your message is recorded with a ticket number.',
    ),
    sections: [
      {
        id: 'channels',
        title: d('۱. راه‌های ارتباطی', '1. How to reach us'),
        body: d(
          [
            'فرم پشتیبانی سریع‌ترین راه ثبت درخواست است. برای موضوعات فوری می‌توانید از واتس‌اپ یا تلگرام استفاده کنید. مکاتبات رسمی و حقوقی باید به ایمیل ثبت‌شدهٔ فروشنده ارسال شود.',
          ],
          [
            'The support form is the fastest way to register a request. For urgent matters you can use WhatsApp or Telegram. Formal and legal correspondence must go to the seller registered email.',
          ],
        ),
      },
      {
        id: 'hours',
        title: d('۲. ساعات پاسخگویی', '2. Support hours'),
        body: d(
          [
            'پشتیبانی شنبه تا پنجشنبه، از ساعت ۹ تا ۲۱ فعال است. پیام‌های ثبت‌شده در خارج از این ساعات، اولین ساعت کاری بعد بررسی می‌شوند.',
          ],
          [
            'Support is available Saturday to Thursday, 9:00 to 21:00. Messages received outside these hours are reviewed at the start of the next working day.',
          ],
        ),
      },
      {
        id: 'response',
        title: d('۳. زمان پاسخ', '3. Response time'),
        body: d(
          [
            'به تیکت‌های عادی حداکثر تا ۲۴ ساعت کاری و به شکایت‌ها حداکثر تا ۴۸ ساعت کاری پاسخ می‌دهیم. در صورت نیاز به بررسی بیشتر، زمان تقریبی را به شما اعلام می‌کنیم.',
          ],
          [
            'We answer standard tickets within 24 business hours and complaints within 48 business hours. If more investigation is needed we tell you the expected time.',
          ],
        ),
      },
      {
        id: 'complaint',
        title: d('۴. ثبت شکایت', '4. Filing a complaint'),
        body: d(
          [
            'برای ثبت شکایت از صفحهٔ «پشتیبانی و شکایت» بخش «ثبت شکایت» استفاده کنید. شمارهٔ تیکت، تاریخ ثبت و زمان پاسخ در همان صفحه نمایش داده می‌شود و می‌توانید وضعیت را پیگیری کنید.',
          ],
          [
            'To file a complaint use the "File a complaint" section of the Support & Complaints page. The ticket number, submission date and response deadline are shown there so you can follow it up.',
          ],
        ),
      },
      {
        id: 'address',
        title: d('۵. نشانی و شناسهٔ حقوقی', '5. Address and legal details'),
        body: d(
          [
            'نشانی کامل، شمارهٔ ثبت و تلفن فروشنده در بخش «شناسنامهٔ فروشنده» در انتهای صفحات آمده است. این اطلاعات مبنای مکاتبات رسمی است.',
          ],
          [
            'The full address, registration number and phone of the seller are in the Seller Identity block at the bottom of the pages. These details are the basis for formal correspondence.',
          ],
        ),
      },
      {
        id: 'copyright',
        title: d('۶. گزارش نقض حق نشر', '6. Copyright complaints'),
        body: d(
          [
            'اگر مالک یک تصویر، متن یا نشان تجاری هستید و باور دارید محتوایی در این فروشگاه بدون مجوز استفاده شده است، موضوع را با نشانی ایمیل «گزارش تخلف» مطرح کنید. درخواست شما حداکثر تا ۵ روز کاری بررسی می‌شود.',
          ],
          [
            'If you own an image, text or trademark and believe content here uses it without permission, contact the copyright complaints email. Requests are reviewed within five business days.',
          ],
        ),
      },
      {
        id: 'tracking',
        title: d('۷. پیگیری سفارش و مرجوعی', '7. Order and return tracking'),
        body: d(
          [
            'برای پیگیری سفارش، کد رهگیری خود را در صفحهٔ «پیگیری سفارش» وارد کنید. برای مرجوعی، از کد مرجوعی در صفحهٔ پشتیبانی استفاده کنید.',
          ],
          [
            'To track an order, enter your tracking code on the Order Tracking page. For a return, use the return code on the support page.',
          ],
        ),
      },
    ],
  },
};

export const legalOrder = ['terms', 'privacy', 'returns', 'shipping', 'cookies', 'about', 'contact'];

export function getLegalDoc(slug, overrides = {}) {
  const doc = legalDocs[slug];
  if (!doc) return null;
  const override = overrides?.[slug];
  if (!override) return doc;
  return {
    ...doc,
    intro: override.intro ?? doc.intro,
    sections: doc.sections.map((section) => ({
      ...section,
      body: override.sections?.[section.id] ?? section.body,
    })),
  };
}
