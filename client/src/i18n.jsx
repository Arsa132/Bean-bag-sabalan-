import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const LANG_KEY = 'samanboy.lang.v1';

const DICT = {
  en: {
    'meta.title': 'SAMANBOY — Built for Speed',
    'brand.home': 'SAMANBOY home',
    'brand.first': 'SAMAN',
    'brand.last': 'BOY',

    'nav.home': 'Home',
    'nav.bikes': 'Bikes',
    'nav.accessories': 'Accessories',
    'nav.gear': 'Gear',
    'nav.community': 'Community',
    'nav.about': 'About',
    'nav.testRide': 'Book a test ride',
    'header.openCart': 'Open cart, {count} items',
    'header.openMenu': 'Open menu',
    'header.closeMenu': 'Close menu',
    'header.lang': 'Switch language',
    'header.palette': 'Choose accent color',
    'header.skip': 'Skip to content',

    'common.addToCart': 'Add to cart',
    'common.view': 'View',
    'common.remove': 'Remove',
    'common.subtotal': 'Subtotal',
    'common.shipping': 'Shipping',
    'common.free': 'Free',
    'common.total': 'Total',
    'common.checkout': 'Checkout',
    'common.continueShopping': 'Continue shopping',
    'common.wishlist': 'Wishlist',
    'common.saved': 'Saved',
    'common.model2026': '2026 MODEL',
    'common.hp': 'HP',
    'common.cc': 'CC',
    'common.kg': 'KG',
    'common.each': '{price} each',
    'common.close': 'Close',
    'common.dismiss': 'Dismiss',
    'common.featured': 'Featured',
    'common.all': 'All',
    'common.sortPriceAsc': 'Price: low to high',
    'common.sortPriceDesc': 'Price: high to low',
    'common.sortBrand': 'Brand A–Z',
    'common.searchBikes': 'Search model or brand',
    'common.searchAccessories': 'Search accessories',
    'common.filterCategory': 'Filter by category',
    'common.sort': 'Sort',
    'common.clearFilters': 'Clear filters',
    'common.backHome': 'Back home',
    'common.browseBikes': 'Browse bikes',
    'common.shopAccessories': 'Shop accessories',
    'common.home': 'Home',

    'home.tag': 'Power. Control. Freedom.',
    'home.title1': 'Built for',
    'home.title2': 'Speed',
    'home.text':
      'Premium sport motorcycles and rider equipment for people who measure a weekend in corners, not kilometres. Fictional machines, real adrenaline.',
    'home.explore': 'Explore bikes',
    'home.collection': 'View collection',
    'home.badgeLabel': '0–100 km/h',
    'home.caption': 'VORTEX VX-R1 · 214 hp · 999 cc',
    'home.drag': 'Drag to rotate',
    'home.statModels': 'Bike Models',
    'home.statBrands': 'Top Brands',
    'home.statRiders': 'Happy Riders',
    'home.statCountries': 'Countries',
    'home.featuredEyebrow': 'The 2026 line-up',
    'home.featuredTitle': 'Featured',
    'home.featuredAccent': 'Bikes',
    'home.allBikes': 'All bikes',
    'home.noBikes': 'No bikes available right now.',
    'home.catEyebrow': 'Find your discipline',
    'home.catTitle': 'Bike',
    'home.catAccent': 'Categories',
    'home.whyEyebrow': 'Why sport bikes',
    'home.whyTitle': 'Engineered for the',
    'home.whyAccent': 'Rush',
    'home.rushEyebrow': 'The feeling',
    'home.rushTitle1': 'Feel the rush,',
    'home.rushTitle2': 'live the',
    'home.rushAccent': 'speed',
    'home.rushText':
      'Nothing else in the world compresses a corner like a sport bike. The noise, the lean, the way the road narrows to a single line — that is what we sell. The hardware is just the invitation.',
    'home.rushBtn': 'Take the first ride',
    'home.accEyebrow': 'Upgrade the machine',
    'home.accTitle': 'Top',
    'home.accAccent': 'Accessories',
    'home.allAcc': 'All accessories',
    'home.communityEyebrow': 'Rider community',
    'home.communityCount': '15K+',
    'home.communityLabel': 'riders in the SAMANBOY community',
    'home.communityText':
      'Ride-outs, track days, tyre talk and the occasional argument about which colour is fastest. Join the grid — it is a demo, so nobody will actually call you at 6am.',
    'home.joinNow': 'Join now',
    'home.testimonialQuote':
      'I have ridden everything this store lists and the VX-R1 is the one that still makes me take the long way home. The front end talks to you, the electronics stay quiet, and the thing just keeps pulling.',
    'home.testimonialName': 'Mara Okonkwo',
    'home.testimonialRole': 'Supersport class rider, fictional',
    'home.newsEyebrow': 'Stay on the grid',
    'home.newsTitle1': 'Get the drop on new',
    'home.newsAccent': 'machines',
    'home.newsText': 'One email a month. New models, rider stories, zero noise.',

    'feature.performance.title': 'High Performance',
    'feature.performance.text':
      'Engines built to chase the redline, with power delivery you can feel in your chest from the first throttle turn.',
    'feature.tech.title': 'Advanced Technology',
    'feature.tech.text':
      'Six-axis IMUs, cornering ABS, launch control and quick shifters keep the electronics working while you focus on the road.',
    'feature.aero.title': 'Aerodynamic Design',
    'feature.aero.text':
      'Winglets, a tucked riding position and a wind-tunnel-honed fairing slice through air instead of fighting it.',
    'feature.safety.title': 'Premium Safety',
    'feature.safety.text':
      'Radial brakes, traction control and multi-level engine maps mean the fastest way is also the safest way.',

    'cat.Supersport': 'Supersport',
    'cat.Supersport.blurb': 'Track-bred, road-legal',
    'cat.Naked Bikes': 'Naked Bikes',
    'cat.Naked Bikes.blurb': 'Stripped back and raw',
    'cat.Hypersport': 'Hypersport',
    'cat.Hypersport.blurb': 'Beyond 200 horsepower',
    'cat.Sport Tourer': 'Sport Tourer',
    'cat.Sport Tourer.blurb': 'Distance without compromise',
    'cat.Adventure': 'Adventure',
    'cat.Adventure.blurb': 'Where the tarmac ends',
    'cat.Street Bikes': 'Street Bikes',
    'cat.Street Bikes.blurb': 'Everyday aggression',
    'cat.Exhaust': 'Exhaust',
    'cat.Bodywork': 'Bodywork',
    'cat.Braking': 'Braking',

    'bikes.eyebrow': 'The full line-up',
    'bikes.title1': 'Sport',
    'bikes.title2': 'Bikes',
    'bikes.lede':
      'Six fictional machines across six disciplines. Every specification is indicative and every brand is invented for this demonstration.',
    'bikes.results': '{count} results',
    'bikes.resultOne': '{count} result',
    'bikes.inCategory': ' in {category}',
    'bikes.matching': ' matching “{q}”',
    'bikes.empty': 'No bikes match that search',
    'bikes.emptyText': 'Try another category or clear the search box.',
    'bikes.error': 'Could not load the bikes. Please refresh and try again.',

    'acc.eyebrow': 'Parts, bodywork and brakes',
    'acc.title1': 'Rider',
    'acc.title2': 'Gear',
    'acc.lede':
      'Fictional bolt-on upgrades that sharpen the machine without touching its character. Every price is demonstration data only.',
    'acc.empty': 'Nothing here yet',
    'acc.emptyText': 'No accessories match that filter.',
    'acc.error': 'Could not load accessories. Please refresh and try again.',

    'detail.horsepower': 'Horsepower',
    'detail.displacement': 'Displacement',
    'detail.weight': 'Weight',
    'detail.category': 'Category',
    'detail.decrease': 'Decrease quantity',
    'detail.increase': 'Increase quantity',
    'detail.note1': 'Demo checkout — no payment is processed and no order is shipped.',
    'detail.note2': 'Fictional product: brand, model and specifications are invented for this demonstration.',
    'detail.note3': 'Always wear protective gear and follow local road laws.',
    'detail.related1': 'You might also',
    'detail.related2': 'like',
    'detail.notFound': 'Machine not found',
    'detail.notFoundText': 'That product is not in the catalogue.',
    'detail.backToBikes': 'Back to bikes',

    'cart.eyebrowEmpty': 'Your garage',
    'cart.emptyTitle1': 'Your cart is',
    'cart.emptyTitle2': 'empty',
    'cart.emptyText': 'Nothing parked in here yet. Go find something fast.',
    'cart.eyebrowCount': '{count} items',
    'cart.title1': 'Your',
    'cart.title2': 'Cart',
    'cart.motorcycle': 'Motorcycle',
    'cart.accessory': 'Accessory',
    'cart.summary': 'Order summary',
    'cart.demoNote':
      'Demo store — the checkout is a simulation. No payment is processed and nothing is shipped.',

    'drawer.title': 'Your cart',
    'drawer.empty': 'Nothing in the garage yet.',
    'drawer.shippingNote':
      'Shipping and taxes calculated at checkout. Demo store — no payment is taken.',
    'drawer.viewCart': 'View cart',

    'checkout.eyebrow': 'Step 2 of 2',
    'checkout.title1': 'Check',
    'checkout.title2': 'out',
    'checkout.emptyTitle': 'Nothing to check out',
    'checkout.emptyText': 'Your cart is empty, so there is nothing to simulate paying for.',
    'checkout.bannerStrong': 'Demo checkout — no payment processed.',
    'checkout.bannerText':
      ' This form only stores a demonstration order record. Do not enter real payment details; there is no payment step at all.',
    'checkout.delivery': 'Delivery details',
    'checkout.fullName': 'Full name',
    'checkout.email': 'Email',
    'checkout.address': 'Delivery address',
    'checkout.addressPlaceholder': 'Street, city, postcode, country',
    'checkout.place': 'Place demo order · {total}',
    'checkout.placing': 'Placing demo order…',
    'checkout.termsPrefix': 'By placing this demo order you agree to the',
    'checkout.terms': 'terms',
    'checkout.and': 'and',
    'checkout.privacy': 'privacy policy',
    'checkout.termsSuffix': '. No payment method is collected.',
    'checkout.errName': 'Enter your full name.',
    'checkout.errEmail': 'Enter a valid email address.',
    'checkout.errAddress': 'Enter a complete delivery address.',
    'checkout.formError': 'Please check the highlighted fields.',
    'checkout.genericError': 'Could not place the order. Please try again.',
    'checkout.toast': 'Order placed — demo only, no payment was taken.',

    'success.order': 'Order {id}',
    'success.title1': "You're on the",
    'success.title2': 'grid',
    'success.text':
      'Thanks {name} — your demonstration order has been recorded. A confirmation would normally land in {email}, but this is a demo: no email is sent and no payment was processed.',
    'success.details': 'Order details',
    'success.delivery': 'Delivery',
    'success.shippingTo': 'Shipping to',
    'success.status': 'Status',
    'success.statusPending': 'Demo pending',
    'success.note':
      'This record exists only in the demo database. No goods will ship and no charge was made.',
    'success.keep': 'Keep browsing',
    'success.notFound': 'Order not found',
    'success.notFoundText': 'We could not find that order.',

    'newsletter.placeholder': 'your@email.com',
    'newsletter.subscribe': 'Subscribe',
    'newsletter.signing': 'Signing up…',
    'newsletter.done': "You're on the list. Welcome to the grid.",
    'newsletter.errEmail': 'Please enter a valid email address.',
    'newsletter.errGeneric': 'Could not sign you up. Please try again.',
    'newsletter.note':
      'We store your email only to send SAMANBOY news and you can unsubscribe at any time. No sharing, no spam. See our ',
    'newsletter.privacyLink': 'privacy policy',

    'cookie.text':
      "This demo store uses your browser's local storage to remember your cart and wishlist. No advertising or tracking cookies are set. Read the ",
    'cookie.privacyLink': 'privacy policy',
    'cookie.btn': 'Got it',

    'testRide.eyebrow': 'Demo booking',
    'testRide.title': 'Book a test ride',
    'testRide.text':
      'Pick a model and we will pretend to call you. This form is a demonstration and does not create a real booking.',
    'testRide.name': 'Your name',
    'testRide.email': 'Email',
    'testRide.model': 'Model',
    'testRide.submit': 'Request test ride',
    'testRide.errName': 'Please enter your name.',
    'testRide.errEmail': 'Please enter a valid email address.',
    'testRide.success':
      'Test ride request received for the {model} — demo only, no booking was made.',

    'toast.added': '{name} added to cart',
    'toast.removed': 'Removed from cart',
    'toast.wishSaved': '{name} saved to wishlist',
    'toast.wishRemoved': '{name} removed from wishlist',

    'footer.blurb':
      'A demonstration storefront for fictional sport motorcycles, parts and rider gear. Built for speed, not for your money.',
    'footer.demo': 'Demo checkout — no payment is ever processed.',
    'footer.quick': 'Quick Links',
    'footer.company': 'Company',
    'footer.support': 'Support',
    'footer.follow': 'Follow Us',
    'footer.about': 'About SAMANBOY',
    'footer.community': 'Rider Community',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.cart': 'Your cart',
    'footer.shipping': 'Shipping & Returns',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.checkoutHelp': 'Checkout help',
    'footer.privacyShort': 'Privacy',
    'footer.termsShort': 'Terms',
    'footer.disclaimer':
      'Brands, models and products shown are fictional and for demonstration only. Specifications are indicative. Riding is dangerous: always wear protective gear and follow local laws.',
    'footer.copyright': '© {year} SAMANBOY. A demonstration project.',

    'legal.lastUpdated': 'Last updated: demonstration content, no legal effect.',
    'legal.backHome': 'Back to home',
    'legal.demoStrong': 'Demo notice.',
    'legal.demoText':
      ' Brands, models and products shown are fictional and for demonstration only. Specifications are indicative. Riding is dangerous: always wear protective gear and follow local laws.',

    'notfound.eyebrow': '404',
    'notfound.title1': 'Off the',
    'notfound.title2': 'track',
    'notfound.text': "That page does not exist. Let's get you back on the road.",

    'theme.title': 'Accent color',
    'theme.custom': 'Custom color',
    'theme.red': 'Red',
    'theme.orange': 'Orange',
    'theme.yellow': 'Yellow',
    'theme.green': 'Green',
    'theme.cyan': 'Cyan',
    'theme.purple': 'Purple',
    'theme.pink': 'Pink',
  },

  fa: {
    'meta.title': 'ثمن‌بوی — ساخته‌شده برای سرعت',
    'brand.home': 'خانه ثمن‌بوی',
    'brand.first': 'ثمن',
    'brand.last': 'بوی',

    'nav.home': 'خانه',
    'nav.bikes': 'موتورها',
    'nav.accessories': 'لوازم جانبی',
    'nav.gear': 'تجهیزات',
    'nav.community': 'کامیونیتی',
    'nav.about': 'درباره ما',
    'nav.testRide': 'رزرو تست راید',
    'header.openCart': 'باز کردن سبد خرید، {count} مورد',
    'header.openMenu': 'باز کردن منو',
    'header.closeMenu': 'بستن منو',
    'header.lang': 'تغییر زبان',
    'header.palette': 'انتخاب رنگ اصلی',
    'header.skip': 'رفتن به محتوای اصلی',

    'common.addToCart': 'افزودن به سبد',
    'common.view': 'مشاهده',
    'common.remove': 'حذف',
    'common.subtotal': 'جمع جزء',
    'common.shipping': 'ارسال',
    'common.free': 'رایگان',
    'common.total': 'مجموع',
    'common.checkout': 'تسویه حساب',
    'common.continueShopping': 'ادامه خرید',
    'common.wishlist': 'علاقه‌مندی‌ها',
    'common.saved': 'ذخیره شد',
    'common.model2026': 'مدل ۲۰۲۶',
    'common.hp': 'اسب بخار',
    'common.cc': 'سی‌سی',
    'common.kg': 'کیلوگرم',
    'common.each': '{price} برای هر عدد',
    'common.close': 'بستن',
    'common.dismiss': 'بستن',
    'common.featured': 'ویژه',
    'common.all': 'همه',
    'common.sortPriceAsc': 'قیمت: کم به زیاد',
    'common.sortPriceDesc': 'قیمت: زیاد به کم',
    'common.sortBrand': 'برند: الف تا ی',
    'common.searchBikes': 'جستجوی مدل یا برند',
    'common.searchAccessories': 'جستجوی لوازم جانبی',
    'common.filterCategory': 'فیلتر بر اساس دسته',
    'common.sort': 'مرتب‌سازی',
    'common.clearFilters': 'پاک کردن فیلترها',
    'common.backHome': 'بازگشت به خانه',
    'common.browseBikes': 'دیدن موتورها',
    'common.shopAccessories': 'خرید لوازم جانبی',
    'common.home': 'خانه',

    'home.tag': 'قدرت. کنترل. آزادی.',
    'home.title1': 'ساخته‌شده برای',
    'home.title2': 'سرعت',
    'home.text':
      'موتورهای اسپرت و تجهیزات سواری حرفه‌ای برای کسانی که آخر هفته را با پیچ‌ها می‌سنجند، نه با کیلومترها. ماشین‌های خیالی، آدرنالین واقعی.',
    'home.explore': 'دیدن موتورها',
    'home.collection': 'مشاهده کالکشن',
    'home.badgeLabel': '۰ تا ۱۰۰ کیلومتر بر ساعت',
    'home.caption': 'ورتکس وی‌ایکس-آر۱ · ۲۱۴ اسب بخار · ۹۹۹ سی‌سی',
    'home.drag': 'برای چرخش بکشید',
    'home.statModels': 'مدل موتور',
    'home.statBrands': 'برند برتر',
    'home.statRiders': 'سوار راضی',
    'home.statCountries': 'کشور',
    'home.featuredEyebrow': 'کالکشن ۲۰۲۶',
    'home.featuredTitle': 'موتورهای',
    'home.featuredAccent': 'ویژه',
    'home.allBikes': 'همه موتورها',
    'home.noBikes': 'در حال حاضر موتوری موجود نیست.',
    'home.catEyebrow': 'رشته خود را پیدا کنید',
    'home.catTitle': 'دسته‌های',
    'home.catAccent': 'موتور',
    'home.whyEyebrow': 'چرا موتور اسپرت',
    'home.whyTitle': 'مهندسی‌شده برای',
    'home.whyAccent': 'هیجان',
    'home.rushEyebrow': 'حس آن',
    'home.rushTitle1': 'هیجان را حس کن،',
    'home.rushTitle2': 'زندگی کن با',
    'home.rushAccent': 'سرعت',
    'home.rushText':
      'هیچ چیز در دنیا مثل یک موتور اسپرت پیچ را فشرده نمی‌کند. صدا، خم شدن، و راهی که به یک خط باریک تبدیل می‌شود — ما همین را می‌فروشیم. سخت‌افزار فقط دعوت‌نامه است.',
    'home.rushBtn': 'اولین سواری را تجربه کن',
    'home.accEyebrow': 'ماشین را ارتقا بده',
    'home.accTitle': 'لوازم جانبی',
    'home.accAccent': 'برتر',
    'home.allAcc': 'همه لوازم جانبی',
    'home.communityEyebrow': 'کامیونیتی سواران',
    'home.communityCount': '+۱۵ هزار',
    'home.communityLabel': 'سوار در کامیونیتی ثمن‌بوی',
    'home.communityText':
      'سواری‌های گروهی، روزهای پیست، گپ درباره لاستیک و گاهی بحث درباره اینکه کدام رنگ سریع‌تر است. به جمع بپیوند — این یک دموست، پس کسی ساعت ۶ صبح به تو زنگ نمی‌زند.',
    'home.joinNow': 'همین حالا عضو شو',
    'home.testimonialQuote':
      'همه موتورهای این فروشگاه را رانده‌ام و وی‌ایکس-آر۱ همانی است که هنوز باعث می‌شود راه طولانی‌تر را برای برگشتن به خانه انتخاب کنم. جلوبندی با تو حرف می‌زند، الکترونیک ساکت می‌ماند و موتور فقط می‌کشد.',
    'home.testimonialName': 'مارا اوکونکو',
    'home.testimonialRole': 'سوار کلاس سوپراسپرت، خیالی',
    'home.newsEyebrow': 'روی شبکه بمان',
    'home.newsTitle1': 'از ماشین‌های جدید',
    'home.newsAccent': 'باخبر شو',
    'home.newsText': 'ماهی یک ایمیل. مدل‌های جدید، داستان سواران، بدون شلوغی.',

    'feature.performance.title': 'عملکرد بالا',
    'feature.performance.text':
      'موتورهایی که برای رسیدن به خط سرخ ساخته شده‌اند، با تحویل قدرتی که از اولین چرخش گاز در سینه حس می‌کنید.',
    'feature.tech.title': 'فناوری پیشرفته',
    'feature.tech.text':
      'IMU شش‌محوره، ABS پیچ، کنترل پرتاب و شیفتر سریع، الکترونیک را مشغول نگه می‌دارند تا شما روی جاده تمرکز کنید.',
    'feature.aero.title': 'طراحی آیرودینامیک',
    'feature.aero.text':
      'باله‌ها، موقعیت جمع‌شده و فیرینگ تونل‌باد، هوا را می‌شکافند نه اینکه با آن بجنگند.',
    'feature.safety.title': 'ایمنی حرفه‌ای',
    'feature.safety.text':
      'ترمزهای رادیال، کنترل کشش و نقشه‌های چندسطحی موتور یعنی سریع‌ترین راه، امن‌ترین راه هم هست.',

    'cat.Supersport': 'سوپراسپرت',
    'cat.Supersport.blurb': 'زاده پیست، قانونی برای جاده',
    'cat.Naked Bikes': 'نیکد',
    'cat.Naked Bikes.blurb': 'برهنه و خام',
    'cat.Hypersport': 'هایپراسپرت',
    'cat.Hypersport.blurb': 'بیش از ۲۰۰ اسب بخار',
    'cat.Sport Tourer': 'اسپرت تورر',
    'cat.Sport Tourer.blurb': 'مسافت بدون مصالحه',
    'cat.Adventure': 'ادونچر',
    'cat.Adventure.blurb': 'جایی که آسفالت تمام می‌شود',
    'cat.Street Bikes': 'خیابانی',
    'cat.Street Bikes.blurb': 'تهاجم هر روزه',
    'cat.Exhaust': 'اگزوز',
    'cat.Bodywork': 'بدنه',
    'cat.Braking': 'ترمز',

    'bikes.eyebrow': 'تمام کالکشن',
    'bikes.title1': 'موتورهای',
    'bikes.title2': 'اسپرت',
    'bikes.lede':
      'شش ماشین خیالی در شش رشته. همه مشخصات تقریبی‌اند و همه برندها برای این نمایش ساخته شده‌اند.',
    'bikes.results': '{count} نتیجه',
    'bikes.resultOne': '{count} نتیجه',
    'bikes.inCategory': ' در {category}',
    'bikes.matching': ' مطابق «{q}»',
    'bikes.empty': 'هیچ موتوری با این جستجو پیدا نشد',
    'bikes.emptyText': 'دسته دیگری را امتحان کنید یا جستجو را پاک کنید.',
    'bikes.error': 'بارگذاری موتورها ممکن نشد. صفحه را تازه کنید و دوباره تلاش کنید.',

    'acc.eyebrow': 'قطعات، بدنه و ترمز',
    'acc.title1': 'تجهیزات',
    'acc.title2': 'سوار',
    'acc.lede':
      'ارتقاهای خیالی که ماشین را تیزتر می‌کنند بدون اینکه شخصیتش را عوض کنند. همه قیمت‌ها فقط داده نمایشی‌اند.',
    'acc.empty': 'هنوز چیزی اینجا نیست',
    'acc.emptyText': 'هیچ لوازم جانبی با این فیلتر پیدا نشد.',
    'acc.error': 'بارگذاری لوازم جانبی ممکن نشد. صفحه را تازه کنید و دوباره تلاش کنید.',

    'detail.horsepower': 'قدرت',
    'detail.displacement': 'حجم موتور',
    'detail.weight': 'وزن',
    'detail.category': 'دسته',
    'detail.decrease': 'کاهش تعداد',
    'detail.increase': 'افزایش تعداد',
    'detail.note1': 'تسویه حساب نمایشی — هیچ پرداختی انجام نمی‌شود و سفارشی ارسال نمی‌شود.',
    'detail.note2': 'محصول خیالی: برند، مدل و مشخصات برای این نمایش ساخته شده‌اند.',
    'detail.note3': 'همیشه تجهیزات محافظ بپوشید و قوانین محلی را رعایت کنید.',
    'detail.related1': 'شاید این‌ها را هم',
    'detail.related2': 'دوست داشته باشید',
    'detail.notFound': 'ماشین پیدا نشد',
    'detail.notFoundText': 'این محصول در کاتالوگ نیست.',
    'detail.backToBikes': 'بازگشت به موتورها',

    'cart.eyebrowEmpty': 'گاراژ شما',
    'cart.emptyTitle1': 'سبد خرید شما',
    'cart.emptyTitle2': 'خالی است',
    'cart.emptyText': 'هنوز چیزی اینجا پارک نشده. برو یک چیز سریع پیدا کن.',
    'cart.eyebrowCount': '{count} مورد',
    'cart.title1': 'سبد',
    'cart.title2': 'خرید شما',
    'cart.motorcycle': 'موتورسیکلت',
    'cart.accessory': 'لوازم جانبی',
    'cart.summary': 'خلاصه سفارش',
    'cart.demoNote':
      'فروشگاه نمایشی — تسویه حساب شبیه‌سازی است. هیچ پرداختی انجام نمی‌شود و چیزی ارسال نمی‌شود.',

    'drawer.title': 'سبد خرید شما',
    'drawer.empty': 'هنوز چیزی در گاراژ نیست.',
    'drawer.shippingNote':
      'هزینه ارسال و مالیات در تسویه حساب محاسبه می‌شود. فروشگاه نمایشی — پرداختی گرفته نمی‌شود.',
    'drawer.viewCart': 'مشاهده سبد',

    'checkout.eyebrow': 'گام ۲ از ۲',
    'checkout.title1': 'تسویه',
    'checkout.title2': 'حساب',
    'checkout.emptyTitle': 'چیزی برای تسویه نیست',
    'checkout.emptyText': 'سبد شما خالی است، پس چیزی برای پرداخت شبیه‌سازی‌شده وجود ندارد.',
    'checkout.bannerStrong': 'تسویه حساب نمایشی — هیچ پرداختی انجام نمی‌شود.',
    'checkout.bannerText':
      ' این فرم فقط یک سفارش نمایشی ذخیره می‌کند. اطلاعات پرداخت واقعی وارد نکنید؛ هیچ مرحله پرداختی وجود ندارد.',
    'checkout.delivery': 'اطلاعات تحویل',
    'checkout.fullName': 'نام کامل',
    'checkout.email': 'ایمیل',
    'checkout.address': 'آدرس تحویل',
    'checkout.addressPlaceholder': 'خیابان، شهر، کد پستی، کشور',
    'checkout.place': 'ثبت سفارش نمایشی · {total}',
    'checkout.placing': 'در حال ثبت سفارش نمایشی…',
    'checkout.termsPrefix': 'با ثبت این سفارش نمایشی موافقت می‌کنید با',
    'checkout.terms': 'قوانین',
    'checkout.and': 'و',
    'checkout.privacy': 'سیاست حریم خصوصی',
    'checkout.termsSuffix': '. هیچ روش پرداختی دریافت نمی‌شود.',
    'checkout.errName': 'نام کامل خود را وارد کنید.',
    'checkout.errEmail': 'یک ایمیل معتبر وارد کنید.',
    'checkout.errAddress': 'آدرس تحویل کامل را وارد کنید.',
    'checkout.formError': 'لطفاً فیلدهای مشخص‌شده را بررسی کنید.',
    'checkout.genericError': 'ثبت سفارش ممکن نشد. دوباره تلاش کنید.',
    'checkout.toast': 'سفارش ثبت شد — فقط نمایشی، هیچ پرداختی انجام نشد.',

    'success.order': 'سفارش {id}',
    'success.title1': 'تو روی',
    'success.title2': 'شبکه‌ای',
    'success.text':
      'ممنون {name} — سفارش نمایشی شما ثبت شد. معمولاً تأییدیه به {email} می‌رسد، اما این یک دموست: ایمیلی ارسال نمی‌شود و پرداختی انجام نشده.',
    'success.details': 'جزئیات سفارش',
    'success.delivery': 'تحویل',
    'success.shippingTo': 'ارسال به',
    'success.status': 'وضعیت',
    'success.statusPending': 'در انتظار (نمایشی)',
    'success.note':
      'این رکورد فقط در پایگاه داده نمایشی وجود دارد. کالایی ارسال نمی‌شود و هزینه‌ای دریافت نشده.',
    'success.keep': 'ادامه گشت',
    'success.notFound': 'سفارش پیدا نشد',
    'success.notFoundText': 'این سفارش پیدا نشد.',

    'newsletter.placeholder': 'ایمیل شما',
    'newsletter.subscribe': 'عضویت',
    'newsletter.signing': 'در حال ثبت…',
    'newsletter.done': 'در فهرست هستید. به شبکه خوش آمدید.',
    'newsletter.errEmail': 'لطفاً یک ایمیل معتبر وارد کنید.',
    'newsletter.errGeneric': 'ثبت‌نام ممکن نشد. دوباره تلاش کنید.',
    'newsletter.note':
      'ایمیل شما را فقط برای ارسال اخبار ثمن‌بوی ذخیره می‌کنیم و هر زمان می‌توانید لغو کنید. بدون اشتراک‌گذاری، بدون هرزنامه. ',
    'newsletter.privacyLink': 'سیاست حریم خصوصی',

    'cookie.text':
      'این فروشگاه نمایشی از حافظه محلی مرورگر شما برای نگه‌داشتن سبد خرید و علاقه‌مندی‌ها استفاده می‌کند. هیچ کوکی تبلیغاتی یا ردیابی تنظیم نمی‌شود. ',
    'cookie.privacyLink': 'سیاست حریم خصوصی',
    'cookie.btn': 'متوجه شدم',

    'testRide.eyebrow': 'رزرو نمایشی',
    'testRide.title': 'رزرو تست راید',
    'testRide.text':
      'یک مدل انتخاب کنید تا ادای تماس با شما را دربیاوریم. این فرم نمایشی است و رزرو واقعی ایجاد نمی‌کند.',
    'testRide.name': 'نام شما',
    'testRide.email': 'ایمیل',
    'testRide.model': 'مدل',
    'testRide.submit': 'درخواست تست راید',
    'testRide.errName': 'لطفاً نام خود را وارد کنید.',
    'testRide.errEmail': 'لطفاً یک ایمیل معتبر وارد کنید.',
    'testRide.success': 'درخواست تست راید برای {model} دریافت شد — فقط نمایشی، هیچ رزروی انجام نشد.',

    'toast.added': '{name} به سبد اضافه شد',
    'toast.removed': 'از سبد حذف شد',
    'toast.wishSaved': '{name} به علاقه‌مندی‌ها اضافه شد',
    'toast.wishRemoved': '{name} از علاقه‌مندی‌ها حذف شد',

    'footer.blurb':
      'فروشگاه نمایشی موتورهای اسپرت، قطعات و تجهیزات خیالی. ساخته‌شده برای سرعت، نه برای پول شما.',
    'footer.demo': 'تسویه حساب نمایشی — هیچ پرداختی انجام نمی‌شود.',
    'footer.quick': 'دسترسی سریع',
    'footer.company': 'شرکت',
    'footer.support': 'پشتیبانی',
    'footer.follow': 'ما را دنبال کنید',
    'footer.about': 'درباره ثمن‌بوی',
    'footer.community': 'کامیونیتی سواران',
    'footer.careers': 'فرصت‌های شغلی',
    'footer.contact': 'تماس',
    'footer.cart': 'سبد خرید',
    'footer.shipping': 'ارسال و مرجوعی',
    'footer.privacy': 'سیاست حریم خصوصی',
    'footer.terms': 'قوانین و شرایط',
    'footer.checkoutHelp': 'راهنمای تسویه حساب',
    'footer.privacyShort': 'حریم خصوصی',
    'footer.termsShort': 'قوانین',
    'footer.disclaimer':
      'برندها، مدل‌ها و محصولات نمایش‌داده‌شده خیالی و فقط برای نمایش هستند. مشخصات تقریبی است. سواری خطرناک است: همیشه تجهیزات محافظ بپوشید و قوانین محلی را رعایت کنید.',
    'footer.copyright': '© {year} ثمن‌بوی. یک پروژه نمایشی.',

    'legal.lastUpdated': 'آخرین به‌روزرسانی: محتوای نمایشی، بدون اثر حقوقی.',
    'legal.backHome': 'بازگشت به خانه',
    'legal.demoStrong': 'توجه نمایشی.',
    'legal.demoText':
      ' برندها، مدل‌ها و محصولات نمایش‌داده‌شده خیالی و فقط برای نمایش هستند. مشخصات تقریبی است. سواری خطرناک است: همیشه تجهیزات محافظ بپوشید و قوانین محلی را رعایت کنید.',

    'notfound.eyebrow': '۴۰۴',
    'notfound.title1': 'از',
    'notfound.title2': 'مسیر خارج شدی',
    'notfound.text': 'این صفحه وجود ندارد. بیا تو را به جاده برگردانیم.',

    'theme.title': 'رنگ اصلی',
    'theme.custom': 'رنگ دلخواه',
    'theme.red': 'قرمز',
    'theme.orange': 'نارنجی',
    'theme.yellow': 'زرد',
    'theme.green': 'سبز',
    'theme.cyan': 'فیروزه‌ای',
    'theme.purple': 'بنفش',
    'theme.pink': 'صورتی',
  },
};

const LanguageContext = createContext(null);

function interpolate(template, vars) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    vars[key] === undefined || vars[key] === null ? match : String(vars[key]),
  );
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'fa' ? 'fa' : 'en';
    } catch {
      return 'en';
    }
  });

  const t = useCallback(
    (key, vars, fallback) => {
      const value = DICT[lang][key] ?? DICT.en[key] ?? fallback ?? key;
      return interpolate(value, vars);
    },
    [lang],
  );

  const setLang = useCallback((next) => {
    const value = next === 'fa' ? 'fa' : 'en';
    setLangState(value);
    try {
      localStorage.setItem(LANG_KEY, value);
    } catch {
      /* storage may be unavailable */
    }
  }, []);

  const money = useCallback(
    (value) =>
      new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
      }).format(Number(value) || 0),
    [lang],
  );

  const categoryLabel = useCallback((name) => t(`cat.${name}`, undefined, name), [t]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = t('meta.title');
  }, [lang, t]);

  const value = useMemo(
    () => ({ lang, setLang, t, money, categoryLabel, dir: lang === 'fa' ? 'rtl' : 'ltr' }),
    [lang, setLang, t, money, categoryLabel],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}

export function productName(product, lang) {
  if (!product) return '';
  return (lang === 'fa' ? product.name_fa : product.name_en) || product.name_en || product.name || '';
}

export function productDescription(product, lang) {
  if (!product) return '';
  return (
    (lang === 'fa' ? product.description_fa : product.description_en) ||
    product.description_en ||
    product.description ||
    ''
  );
}
