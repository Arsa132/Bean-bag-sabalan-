/**
 * All 31 Iranian provinces with their main cities, for the dependent
 * province → city selects at checkout.
 */
const RAW = [
  ['tehran', 'تهران', 'Tehran', [['تهران', 'Tehran'], ['اسلامشهر', 'Eslamshahr'], ['شهریار', 'Shahriar'], ['ورامین', 'Varamin'], ['پاکدشت', 'Pakdasht'], ['رباط‌کریم', 'Robat Karim']]],
  ['alborz', 'البرز', 'Alborz', [['کرج', 'Karaj'], ['فردیس', 'Fardis'], ['هشتگرد', 'Hashtgerd'], ['نظرآباد', 'Nazarabad'], ['اشتهارد', 'Eshtehard']]],
  ['isfahan', 'اصفهان', 'Isfahan', [['اصفهان', 'Isfahan'], ['کاشان', 'Kashan'], ['خمینی‌شهر', 'Khomeyni Shahr'], ['نجف‌آباد', 'Najafabad'], ['شهرضا', 'Shahreza'], ['شاهین‌شهر', 'Shahin Shahr']]],
  ['fars', 'فارس', 'Fars', [['شیراز', 'Shiraz'], ['مرودشت', 'Marvdasht'], ['جهرم', 'Jahrom'], ['فسا', 'Fasa'], ['کازرون', 'Kazerun'], ['لار', 'Lar']]],
  ['khorasan-razavi', 'خراسان رضوی', 'Razavi Khorasan', [['مشهد', 'Mashhad'], ['نیشابور', 'Neyshabur'], ['سبزوار', 'Sabzevar'], ['تربت حیدریه', 'Torbat Heydariyeh'], ['قوچان', 'Quchan']]],
  ['azerbaijan-east', 'آذربایجان شرقی', 'East Azerbaijan', [['تبریز', 'Tabriz'], ['مراغه', 'Maragheh'], ['مرند', 'Marand'], ['اهر', 'Ahar'], ['میانه', 'Mianeh']]],
  ['azerbaijan-west', 'آذربایجان غربی', 'West Azerbaijan', [['ارومیه', 'Urmia'], ['خوی', 'Khoy'], ['میاندوآب', 'Miandoab'], ['بوکان', 'Bukan'], ['مهاباد', 'Mahabad']]],
  ['khuzestan', 'خوزستان', 'Khuzestan', [['اهواز', 'Ahvaz'], ['آبادان', 'Abadan'], ['خرمشهر', 'Khorramshahr'], ['دزفول', 'Dezful'], ['بهبهان', 'Behbahan']]],
  ['gilan', 'گیلان', 'Gilan', [['رشت', 'Rasht'], ['بندر انزلی', 'Bandar Anzali'], ['لاهیجان', 'Lahijan'], ['آستارا', 'Astara'], ['فومن', 'Fuman']]],
  ['mazandaran', 'مازندران', 'Mazandaran', [['ساری', 'Sari'], ['بابل', 'Babol'], ['آمل', 'Amol'], ['نوشهر', 'Nowshahr'], ['چالوس', 'Chalus'], ['رامسر', 'Ramsar']]],
  ['kerman', 'کرمان', 'Kerman', [['کرمان', 'Kerman'], ['رفسنجان', 'Rafsanjan'], ['سیرجان', 'Sirjan'], ['بم', 'Bam'], ['جیرفت', 'Jiroft']]],
  ['kermanshah', 'کرمانشاه', 'Kermanshah', [['کرمانشاه', 'Kermanshah'], ['اسلام‌آباد غرب', 'Eslamabad-e Gharb'], ['هرسین', 'Harsin'], ['کنگاور', 'Kangavar']]],
  ['qom', 'قم', 'Qom', [['قم', 'Qom']]],
  ['yazd', 'یزد', 'Yazd', [['یزد', 'Yazd'], ['میبد', 'Meybod'], ['اردکان', 'Ardakan'], ['بافق', 'Bafq']]],
  ['hamadan', 'همدان', 'Hamadan', [['همدان', 'Hamadan'], ['ملایر', 'Malayer'], ['نهاوند', 'Nahavand'], ['تویسرکان', 'Tuyserkan']]],
  ['lorestan', 'لرستان', 'Lorestan', [['خرم‌آباد', 'Khorramabad'], ['بروجرد', 'Borujerd'], ['دورود', 'Dorud'], ['الیگودرز', 'Aligudarz']]],
  ['sistan-baluchestan', 'سیستان و بلوچستان', 'Sistan and Baluchestan', [['زاهدان', 'Zahedan'], ['زابل', 'Zabol'], ['چابهار', 'Chabahar'], ['ایرانشهر', 'Iranshahr']]],
  ['hormozgan', 'هرمزگان', 'Hormozgan', [['بندرعباس', 'Bandar Abbas'], ['قشم', 'Qeshm'], ['میناب', 'Minab'], ['بندر لنگه', 'Bandar Lengeh']]],
  ['kurdistan', 'کردستان', 'Kurdistan', [['سنندج', 'Sanandaj'], ['سقز', 'Saqqez'], ['مریوان', 'Marivan'], ['بانه', 'Baneh']]],
  ['ardabil', 'اردبیل', 'Ardabil', [['اردبیل', 'Ardabil'], ['پارس‌آباد', 'Parsabad'], ['مشگین‌شهر', 'Meshgin Shahr'], ['خلخال', 'Khalkhal']]],
  ['markazi', 'مرکزی', 'Markazi', [['اراک', 'Arak'], ['ساوه', 'Saveh'], ['خمین', 'Khomeyn'], ['محلات', 'Mahallat']]],
  ['qazvin', 'قزوین', 'Qazvin', [['قزوین', 'Qazvin'], ['تاکستان', 'Takestan'], ['آبیک', 'Abyek'], ['بوئین‌زهرا', 'Buin Zahra']]],
  ['zanjan', 'زنجان', 'Zanjan', [['زنجان', 'Zanjan'], ['ابهر', 'Abhar'], ['خرمدره', 'Khorramdarreh'], ['قیدار', 'Qeydar']]],
  ['bushehr', 'بوشهر', 'Bushehr', [['بوشهر', 'Bushehr'], ['برازجان', 'Borazjan'], ['گناوه', 'Ganaveh'], ['کنگان', 'Kangan']]],
  ['golestan', 'گلستان', 'Golestan', [['گرگان', 'Gorgan'], ['گنبد کاووس', 'Gonbad Kavus'], ['علی‌آباد', 'Aliabad'], ['بندر ترکمن', 'Bandar Torkaman']]],
  ['semnan', 'سمنان', 'Semnan', [['سمنان', 'Semnan'], ['شاهرود', 'Shahroud'], ['دامغان', 'Damghan'], ['گرمسار', 'Garmsar']]],
  ['chaharmahal', 'چهارمحال و بختیاری', 'Chaharmahal and Bakhtiari', [['شهرکرد', 'Shahrekord'], ['بروجن', 'Borujen'], ['فارسان', 'Farsan'], ['لردگان', 'Lordegan']]],
  ['khorasan-north', 'خراسان شمالی', 'North Khorasan', [['بجنورد', 'Bojnord'], ['شیروان', 'Shirvan'], ['اسفراین', 'Esfarayen'], ['آشخانه', 'Ashkhaneh']]],
  ['khorasan-south', 'خراسان جنوبی', 'South Khorasan', [['بیرجند', 'Birjand'], ['قائن', 'Qaen'], ['طبس', 'Tabas'], ['فردوس', 'Ferdows']]],
  ['ilam', 'ایلام', 'Ilam', [['ایلام', 'Ilam'], ['ایوان', 'Eyvan'], ['دهلران', 'Dehloran'], ['آبدانان', 'Abdanan']]],
  ['kohgiluyeh', 'کهگیلویه و بویراحمد', 'Kohgiluyeh and Boyer-Ahmad', [['یاسوج', 'Yasuj'], ['دوگنبدان', 'Dogonbadan'], ['دهدشت', 'Dehdasht'], ['لیکک', 'Likak']]],
];

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const provinces = RAW.map(([id, fa, en, cities]) => ({
  id,
  name: { fa, en },
  cities: cities.map(([cityFa, cityEn]) => ({
    id: slug(cityEn),
    name: { fa: cityFa, en: cityEn },
  })),
}));

export function findProvince(id) {
  return provinces.find((province) => province.id === id);
}

export function findCity(provinceId, cityId) {
  return findProvince(provinceId)?.cities.find((city) => city.id === cityId);
}
