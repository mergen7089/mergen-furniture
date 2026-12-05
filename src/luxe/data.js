/* ============================================================================
   MERGEN — کاتالوگ صفحه‌های کالکشن و محصول
   • قیمت‌ها (price) نمونه‌اند؛ با قیمت واقعی عوض کن.
   • photos: عکس‌های واقعی داخل dist/img. اگر studio:true باشد (پس‌زمینه‌ی سفید)،
     عکس روی یک پنل روشن و با object-fit:contain نشان داده می‌شود.
   • model: نوع مدل سه‌بعدی (console | coffee | side | sofa | armchair | bed | dining)
   • finishes: هر گزینه‌ی متریال/رنگ. primary/secondary/accent/soft نقش قطعه‌ها در مدل هستند.
   ============================================================================ */

export const CATEGORIES = [
  { id: 'all', fa: 'همه‌ی محصولات', en: 'All' },
  { id: 'living', fa: 'مبلمان', en: 'Living' },
  { id: 'bedroom', fa: 'سرویس خواب', en: 'Bedroom' },
  { id: 'dining', fa: 'ناهارخوری', en: 'Dining' },
  { id: 'tables', fa: 'انواع میز', en: 'Tables' },
  { id: 'console', fa: 'کنسول و استند', en: 'Console' },
];

/* پالت‌های آماده‌ی متریال */
const BRASS = 'brass';
const WALNUT = { wood: 'walnut' };
const OAK = { wood: 'oak' };
const EBONY = { wood: 'ebony' };
const ASH = { wood: 'ash' };

export const PRODUCTS = [
  {
    id: 'mahan-console', cat: 'console', model: 'console',
    name: 'کنسول ماهان', en: 'MAHAN Console', tag: 'Sideboard',
    tagline: 'رویه‌ی گردو، قاب برنجی، چهار درِ همراستا.',
    desc: 'کنسول ماهان با رویه‌ی چوب گردوی براق و قاب‌های برنجی طراحی شده است. درهای چهارگانه با نقش قرینه‌ی چوب کنار هم نشسته‌اند. این کنسول می‌تواند نقطه‌ی کانونی ورودی یا نشیمن باشد.',
    dims: { w: 180, d: 42, h: 85 },
    price: 18200000,
    materials: ['چوب گردو با روکش براق', 'برنج ریخته‌گری', 'دستگیره‌ی برنجی'],
    features: ['طراحی اختصاصی مرگن', 'ساخت سفارشی در ابعاد دلخواه', 'قابلیت انتخاب رنگ و متریال', 'اجرای دقیق جزئیات'],
    finishes: [
      { id: 'walnut', fa: 'گردوی طبیعی', swatch: '#5b2f1c', primary: WALNUT, secondary: WALNUT, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'ebony', fa: 'آبنوس و برنج', swatch: '#24160f', primary: EBONY, secondary: EBONY, accent: BRASS, soft: { fabric: '#7a3b3b' } },
      { id: 'oak', fa: 'بلوط روشن', swatch: '#b88e5d', primary: OAK, secondary: OAK, accent: 'champagne', soft: { fabric: '#5d6b5a' } },
    ],
    photos: [
      { src: 'console1.jpg' }, { src: 'console4.jpg' }, { src: 'console5.jpg' },
    ],
  },
  {
    id: 'mahan-tv', cat: 'console', model: 'console', modelOpts: { tv: true },
    name: 'یونیت تلویزیون ماهان', en: 'MAHAN Media Unit', tag: 'Media Unit',
    tagline: 'بلند، کم‌ارتفاع، با خطوط برنجی.',
    desc: 'یونیت تلویزیون ماهان هم‌خانواده‌ی کنسول ماهان است؛ کم‌ارتفاع‌تر و بلندتر، برای دیوارهای تلویزیون و پانل‌های دکور. درهای دوتایی فضای ذخیره‌سازی پنهان می‌سازند.',
    dims: { w: 220, d: 42, h: 55 },
    price: 24600000,
    materials: ['چوب گردو با روکش براق', 'برنج', 'ام‌دی‌اف با روکش طبیعی'],
    features: ['طراحی اختصاصی مرگن', 'ساخت سفارشی در ابعاد دلخواه', 'قابلیت انتخاب رنگ'],
    finishes: [
      { id: 'walnut', fa: 'گردوی طبیعی', swatch: '#5b2f1c', primary: WALNUT, secondary: WALNUT, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'ebony', fa: 'آبنوس', swatch: '#24160f', primary: EBONY, secondary: EBONY, accent: BRASS, soft: { fabric: '#3a3a36' } },
    ],
    photos: [{ src: 'tvtable.jpg' }, { src: 'console3.jpg' }],
  },
  {
    id: 'avora-coffee', cat: 'tables', model: 'coffee', modelOpts: { shape: 'rect' },
    name: 'میز جلومبلی آورا', en: 'AVORA Coffee Table', tag: 'Coffee Table',
    tagline: 'یک مستطیل گردویی با کمربند برنجی.',
    desc: 'میز جلومبلی آورا با بدنه‌ی گرد‌گوشه و کمربند برنجی دور پایه ساخته شده؛ رویه‌ی آن از چوب گردو است و لبه‌ها گرد شده‌اند.',
    dims: { w: 130, d: 70, h: 40 },
    price: 14800000,
    materials: ['چوب گردو', 'برنج', 'پایه‌ی چوبی'],
    features: ['طراحی اختصاصی مرگن', 'ابعاد سفارشی', 'قابلیت انتخاب رنگ'],
    finishes: [
      { id: 'walnut', fa: 'گردوی طبیعی', swatch: '#5b2f1c', primary: WALNUT, secondary: WALNUT, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'ebony', fa: 'آبنوس', swatch: '#24160f', primary: EBONY, secondary: EBONY, accent: BRASS, soft: { fabric: '#1d4a3d' } },
    ],
    photos: [{ src: 'sofatable.jpg' }, { src: 'livingroom.jpg' }],
  },
  {
    id: 'parnian-side', cat: 'tables', model: 'side',
    name: 'میز عسلی پرنیان', en: 'PARNIAN Nesting Tables', tag: 'Nesting Tables',
    tagline: 'دو میز تودرتو؛ مرمر و برنج.',
    desc: 'میز عسلی پرنیان از دو میز تودرتو ساخته شده است. رویه‌ی هر دو از مرمر صیقلی و قاب آن‌ها از برنج است؛ هر کدام را می‌توان جدا کنار مبل یا تخت گذاشت.',
    dims: { w: 50, d: 50, h: 55 },
    price: 9800000,
    materials: ['مرمر', 'برنج', 'پایه‌ی چوبی'],
    features: ['دو قطعه‌ی تودرتو', 'ساخت سفارشی', 'قابلیت انتخاب رنگ'],
    finishes: [
      { id: 'white', fa: 'مرمر سفید', swatch: '#ece7de', primary: WALNUT, secondary: { marble: 'white' }, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'nero', fa: 'مرمر مشکی', swatch: '#1a1a1a', primary: EBONY, secondary: { marble: 'nero' }, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'verde', fa: 'مرمر سبز', swatch: '#2f5a49', primary: WALNUT, secondary: { marble: 'verde' }, accent: 'champagne', soft: { fabric: '#1d4a3d' } },
    ],
    photos: [{ src: 'sidetable.jpg' }, { src: 'livingroom.jpg' }],
  },
  {
    id: 'diba-sofa', cat: 'living', model: 'sofa', modelOpts: { seats: 3 },
    name: 'مبل سه‌نفره دیبا', en: 'DIBA Three-Seater', tag: 'Sofa',
    tagline: 'مخمل عمیق، پایه‌های برنجی.',
    desc: 'مبل دیبا با دسته‌های بلند و کوسن‌های نرم، نشیمنی راحت و رسمی می‌سازد. پارچه‌ی مخمل در چند رنگ و پایه‌ها از برنج هستند. می‌توان آن را به‌صورت ست کامل (دو تک‌نفره و یک سه‌نفره) سفارش داد.',
    dims: { w: 230, d: 95, h: 85 },
    price: 58700000,
    materials: ['مخمل', 'اسکلت چوب راش', 'پایه‌ی برنجی'],
    features: ['طراحی اختصاصی مرگن', 'ساخت ست کامل', 'انتخاب پارچه و رنگ'],
    finishes: [
      { id: 'forest', fa: 'سبز جنگلی', swatch: '#1d4a3d', primary: { fabric: '#1d4a3d' }, secondary: WALNUT, accent: BRASS, soft: { fabric: '#c9a15a' } },
      { id: 'wine', fa: 'عنابی', swatch: '#6e2230', primary: { fabric: '#6e2230' }, secondary: WALNUT, accent: BRASS, soft: { fabric: '#d9cdb8' } },
      { id: 'sand', fa: 'شنی', swatch: '#c9b79c', primary: { fabric: '#c9b79c' }, secondary: OAK, accent: 'champagne', soft: { fabric: '#5d6b5a' } },
      { id: 'navy', fa: 'سرمه‌ای', swatch: '#1c2a4a', primary: { fabric: '#1c2a4a' }, secondary: EBONY, accent: BRASS, soft: { fabric: '#d9cdb8' } },
    ],
    photos: [{ src: 'mobl6.jpg', studio: true }, { src: 'mobl2.jpg', studio: true }, { src: 'livingroom.jpg' }],
  },
  {
    id: 'lucia-armchair', cat: 'living', model: 'armchair',
    name: 'مبل تک‌نفره لوسیا', en: 'LUCIA Armchair', tag: 'Armchair',
    tagline: 'یک تک‌نفره برای گوشه‌ی بهترین کتاب‌ها.',
    desc: 'لوسیا با پشتی بلند و دسته‌های گرد، تک‌نفره‌ای است که هم به‌تنهایی و هم کنار مبل دیبا جا می‌افتد.',
    dims: { w: 88, d: 90, h: 85 },
    price: 16500000,
    materials: ['مخمل', 'اسکلت چوب راش', 'پایه‌ی برنجی'],
    features: ['هم‌خانواده‌ی مبل دیبا', 'انتخاب پارچه و رنگ', 'ساخت سفارشی'],
    finishes: [
      { id: 'forest', fa: 'سبز جنگلی', swatch: '#1d4a3d', primary: { fabric: '#1d4a3d' }, secondary: WALNUT, accent: BRASS, soft: { fabric: '#c9a15a' } },
      { id: 'mustard', fa: 'خردلی', swatch: '#b8861f', primary: { fabric: '#b8861f' }, secondary: WALNUT, accent: BRASS, soft: { fabric: '#1c2a4a' } },
      { id: 'navy', fa: 'سرمه‌ای', swatch: '#1c2a4a', primary: { fabric: '#1c2a4a' }, secondary: EBONY, accent: BRASS, soft: { fabric: '#d9cdb8' } },
    ],
    photos: [{ src: 'mobl5.jpg', studio: true }, { src: 'mobl4.jpg', studio: true }, { src: 'chair.jpg' }],
  },
  {
    id: 'aria-bed', cat: 'bedroom', model: 'bed', modelOpts: { style: 'channel' },
    name: 'تخت دونفره آریا', en: 'ARIA Bed', tag: 'Bed',
    tagline: 'تاج کانالی، دو پاتختی هم‌رنگ.',
    desc: 'تخت آریا با تاج بلند و شیارهای عمودی ساخته شده است. پارچه یا چرم، چوب و رنگ را خودتان انتخاب می‌کنید و دو پاتختی هم‌رنگ هم همراه آن ساخته می‌شود.',
    dims: { w: 200, d: 215, h: 125 },
    price: 48500000,
    materials: ['پارچه‌ی مخمل یا چرم', 'اسکلت چوب راش', 'قاب برنجی'],
    features: ['ساخت در سایزهای رایج', 'پاتختی هم‌رنگ', 'انتخاب رنگ و متریال'],
    finishes: [
      { id: 'ivory', fa: 'عاجی', swatch: '#d9cdb8', primary: { fabric: '#d9cdb8' }, secondary: WALNUT, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'olive', fa: 'زیتونی', swatch: '#5c6a36', primary: { fabric: '#5c6a36' }, secondary: OAK, accent: BRASS, soft: { fabric: '#d9cdb8' } },
      { id: 'graphite', fa: 'گرافیت', swatch: '#33383a', primary: { fabric: '#33383a' }, secondary: EBONY, accent: 'champagne', soft: { fabric: '#c9a15a' } },
    ],
    photos: [{ src: 'takht17.jpg' }, { src: 'bed12.jpg', studio: true }, { src: 'takht26.jpg' }],
  },
  {
    id: 'nila-bed', cat: 'bedroom', model: 'bed', modelOpts: { style: 'classic' },
    name: 'سرویس خواب کلاسیک نیلا', en: 'NILA Classic Bedroom', tag: 'Bedroom Set',
    tagline: 'تاج قوسی؛ ست کامل با آینه و دراور.',
    desc: 'نیلا یک سرویس خواب کلاسیک است: تخت، دو پاتختی، دراور و میز آرایش با آینه‌ی هم‌خانواده. چوب و رنگ قابل انتخاب است.',
    dims: { w: 180, d: 210, h: 130 },
    price: 76000000,
    materials: ['چوب راش', 'رنگ پلی‌اورتان', 'دستگیره‌ی برنجی'],
    features: ['ست کامل پنج‌تکه', 'انتخاب رنگ', 'ساخت سفارشی'],
    finishes: [
      { id: 'ivory', fa: 'عاجی', swatch: '#e8dfcf', primary: { lacquer: '#e8dfcf' }, secondary: { lacquer: '#d9cdb8' }, accent: 'champagne', soft: { fabric: '#9aa79a' } },
      { id: 'walnut', fa: 'گردوی طبیعی', swatch: '#5b2f1c', primary: WALNUT, secondary: WALNUT, accent: BRASS, soft: { fabric: '#d9cdb8' } },
      { id: 'grey', fa: 'طوسی', swatch: '#8d8f8f', primary: { lacquer: '#8d8f8f' }, secondary: { lacquer: '#7a7c7c' }, accent: 'champagne', soft: { fabric: '#d9cdb8' } },
    ],
    photos: [{ src: 'bed3.jpg', studio: true }, { src: 'bed1.jpg', studio: true }, { src: 'takht19.jpg' }],
  },
  {
    id: 'sina-dining', cat: 'dining', model: 'dining', modelOpts: { seats: 8 },
    name: 'میز ناهارخوری سینا', en: 'SINA Dining Table', tag: 'Dining · 8 Seats',
    tagline: 'هشت‌نفره، گردوی تیره، پایه‌ی ستونی.',
    desc: 'سینا یک میز هشت‌نفره با رویه‌ی گردو و دو پایه‌ی ستونی است. صندلی‌ها با روکش پارچه یا چرم ساخته می‌شوند و ابعاد میز بنا به اتاق شما تنظیم می‌شود.',
    dims: { w: 240, d: 110, h: 76 },
    price: 34900000,
    materials: ['چوب گردو', 'پایه‌ی ستونی', 'صندلی با روکش پارچه'],
    features: ['صندلی‌ها جدا قابل انتخاب‌اند', 'ابعاد سفارشی', 'ساخت ست کامل'],
    finishes: [
      { id: 'walnut', fa: 'گردوی طبیعی', swatch: '#5b2f1c', primary: WALNUT, secondary: WALNUT, accent: BRASS, soft: { fabric: '#d9cdb8' } },
      { id: 'ebony', fa: 'آبنوس', swatch: '#24160f', primary: EBONY, secondary: EBONY, accent: BRASS, soft: { fabric: '#1d4a3d' } },
      { id: 'oak', fa: 'بلوط', swatch: '#b88e5d', primary: OAK, secondary: OAK, accent: 'champagne', soft: { fabric: '#5d6b5a' } },
    ],
    photos: [{ src: 'dining1.jpg', studio: true }, { src: 'dining2.jpg', studio: true }, { src: 'dining3.jpg', studio: true }],
  },
  {
    id: 'anil-dining', cat: 'dining', model: 'dining', modelOpts: { seats: 6, oval: true },
    name: 'میز بیضی آنیل', en: 'ANIL Oval Table', tag: 'Dining · Marble',
    tagline: 'مرمر سفید، لبه‌ی برنجی، شش‌نفره.',
    desc: 'آنیل یک میز بیضی با رویه‌ی مرمر و لبه‌ی برنجی است. شش صندلی همراه آن هستند و پایه‌ی ستونی در جای کم فضا هم راحت‌تر می‌نشیند.',
    dims: { w: 220, d: 110, h: 76 },
    price: 52400000,
    materials: ['مرمر', 'برنج', 'پایه‌ی چوبی'],
    features: ['رویه‌ی مرمر طبیعی', 'لبه‌ی برنجی', 'ابعاد سفارشی'],
    finishes: [
      { id: 'white', fa: 'مرمر سفید', swatch: '#ece7de', primary: { fabric: '#e8dfcf' }, secondary: { marble: 'white' }, accent: BRASS, soft: { fabric: '#e8dfcf' } },
      { id: 'nero', fa: 'مرمر مشکی', swatch: '#1a1a1a', primary: { fabric: '#2b2b2b' }, secondary: { marble: 'nero' }, accent: BRASS, soft: { fabric: '#2b2b2b' } },
    ],
    photos: [{ src: 'dining5.jpg', studio: true }, { src: 'dining6.jpg', studio: true }],
  },
];

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const catFa = (id) => (CATEGORIES.find((c) => c.id === id) || {}).fa || '';
export const FEATURED = ['mahan-console', 'diba-sofa', 'aria-bed', 'sina-dining', 'avora-coffee'];
export const PHONE = '989119725419';
export const PHONE_DISPLAY = '۰۹۱۱ ۹۷۲ ۵۴۱۹';

/* کالکشن‌ها — تقسیم قطعه‌ها نمونه است؛ فقط id قطعه‌ها را جابه‌جا کنید. wall/floor/rug رنگ خانه‌ی سه‌بعدی‌اند. */
export const COLLECTIONS = [
  { id: 'mehrana', fa: 'مهرانا', en: 'Mehrana', pieces: ['diba-sofa', 'avora-coffee', 'mahan-tv', 'sina-dining', 'aria-bed'], wall: '#8d7b62', floor: '#6b4a33', rug: '#2f3b36' },
  { id: 'maysa', fa: 'مایسا', en: 'Maysa', pieces: ['lucia-armchair', 'parnian-side', 'mahan-console', 'anil-dining', 'nila-bed'], wall: '#4f6a5d', floor: '#8a7358', rug: '#d8cdb5' },
];
