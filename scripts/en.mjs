// dist/*.html → dist/en/*.html با ترجمه‌های dist/js/core/en.js ( npm run en )
import fs from 'node:fs';
import vm from 'node:vm';

const dist = new URL('../dist/', import.meta.url);
const window = { alert() {}, confirm() {} };
vm.runInNewContext(fs.readFileSync(new URL('js/core/en.js', dist), 'utf8'),
  { window, console, document: { documentElement: {} }, MutationObserver: class { observe() {} } });
const t = window.mgT;

// جمله‌هایی که تگ وسطشان است و ترتیب کلمات در انگلیسی فرق دارد
const ORDER = [
  ["ما فضا را<br><span class=\"mg-hl\">از نو</span> تعریف می‌کنیم.", "We define space<br><span class=\"mg-hl\">anew</span>."],
  ["جزئیات، <span class=\"mg-hl\">هویت</span> می‌سازند.", "Details make <span class=\"mg-hl\">identity</span>."],
  ["<span class=\"mg-hl\">فرم</span>، برای زندگی.", "<span class=\"mg-hl\">Form</span>, for living."],
  ["راه‌های <span\n                                class=\"mg-hl\">ارتباط</span> با مرگن.", "Ways to <span class=\"mg-hl\">connect</span> with Mergen."],
  ["هر نگاه، یک <span class=\"mg-hl\">زبان</span>.", "Every view, a <span class=\"mg-hl\">language</span>."],
  ["از ایده تا <span class=\"mg-hl\">تحویل</span>،<br>قدم‌به‌قدم.", "From idea to <span class=\"mg-hl\">delivery</span>,<br>step by step."],
  ["سرویس <b class=\"mg-hl\">ناهارخوری</b>", "<span class=\"mg-hl\">Dining</span> sets"],
  ["سرویس <span class=\"mg-hl\">خواب</span>", "<span class=\"mg-hl\">Bedroom</span> set"],
  ["شش روایت از خواب <span class=\"mg-hl\">چوبی</span>", "Six takes on the <span class=\"mg-hl\">wooden</span> bedroom"],
  ["<span class=\"mg-hl\">متریال</span> را لمس کن.", "Touch the <span class=\"mg-hl\">material</span>."],
  ["مدل های <span class=\"mg-hl\">میز</span>", "<span class=\"mg-hl\">Table</span> models"],
  ["اتاق او،\n                            <span class=\"block font-medium\"><span class=\"mg-hl\">همراه</span> با او</span>\n                            بزرگ می‌شود.", "Their room grows up <span class=\"block font-medium\"><span class=\"mg-hl\">alongside</span> them.</span>"],
  ["کنسول‌هایی که ورودی خانه را <span class=\"mg-hl\">قاب</span> می‌گیرند", "Consoles that <span class=\"mg-hl\">frame</span> your entrance"],
  ["<span class=\"mg-hl\">کاتالوگ</span> مرگن را ورق بزنید", "Leaf through the Mergen <span class=\"mg-hl\">catalogue</span>"],
  ["سؤالات <span class=\"mg-hl\">متداول</span>", "<span class=\"mg-hl\">Frequently</span> asked questions"],
  ["همه‌ی <span class=\"mg-hl\">کالکشن‌ها</span>", "All <span class=\"mg-hl\">collections</span>"],
  ["اتاق را ببین، <span class=\"mg-hl\">تکه‌هایش</span> را بخر.", "See the room, shop <span class=\"mg-hl\">its pieces</span>."],
  ["طرح <span class=\"mg-hl\">خودتان</span> را بسازیم؟", "Shall we build <span class=\"mg-hl\">your</span> design?"],
];
const PARTS = /(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<(?:"[^"]*"|'[^']*'|[^'">])*>)/;
const tag = s => /^<(script|style|!)/.test(s) ? s : s
  .replace(/(\s(?:placeholder|title|aria-label|alt|content|data-label)=")([^"]*)"/g, (m, a, v) => a + t(v) + '"')
  .replace(/(\s(?:href|data-href)=")(?:\.\/)?([\w-]+\.html)/g, '$1en/$2')
  .replace(/\sdir="rtl"/, ' dir="ltr"');

fs.mkdirSync(new URL('en/', dist), { recursive: true });
const missing = new Set();
for (const name of fs.readdirSync(dist).filter(f => f.endsWith('.html'))) {
  const html = ORDER.reduce((h, [fa, en]) => h.replace(fa, en), fs.readFileSync(new URL(name, dist), 'utf8')).split(PARTS)
    .map((p, i) => i % 2 ? tag(p) : t(p)).join('')
    .replace(/(<html\b[^>]*?)lang="fa"/, '$1lang="en"')
    .replace('<script src="./js/core/i18n.js"></script>',
      '<base href="../">\n<script src="./js/core/i18n.js"></script>\n<script src="./js/core/en.js"></script>');
  if (!html.includes('<base href="../">')) throw new Error(`${name}: i18n.js script tag not found in <head>`);
  for (const [, text] of html.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g, '').matchAll(/>([^<>]*[\u0621-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC][^<>]*)</g)) missing.add(`${name}: ${text.trim()}`);
  fs.writeFileSync(new URL('en/' + name, dist), html);
}
if (missing.size) console.log('بدون ترجمه:\n' + [...missing].join('\n'));
console.log('dist/en ساخته شد');
