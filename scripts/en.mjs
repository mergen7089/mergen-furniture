// dist/*.html → dist/en/*.html با ترجمه‌های dist/js/core/en.js ( npm run en )
import fs from 'node:fs';
import vm from 'node:vm';

const dist = new URL('../dist/', import.meta.url);
const window = { alert() {}, confirm() {} };
vm.runInNewContext(fs.readFileSync(new URL('js/core/en.js', dist), 'utf8'),
  { window, console, document: { documentElement: {} }, MutationObserver: class { observe() {} } });
const t = window.mgT;

// جمله‌هایی که تگ وسطشان است و ترتیب کلمات در انگلیسی فرق دارد
const ORDER = [['سرویس <b>ناهارخوری</b>', 'Dining <b>sets</b>']];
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
