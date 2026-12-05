// هدر، منوی کناری و فوتر را از dist/index.html می‌خواند و بین نشانه‌های <!--chrome:...--> سه صفحه‌ی جدید می‌گذارد.
// shortcut: تا زمانی که Laravel (Blade partial) نیامده؛ بعد از هر تغییر در هدر/فوتر ایندکس دوباره اجرا کن: npm run chrome
import fs from 'node:fs';

const idx = fs.readFileSync('dist/index.html', 'utf8');
const cut = (a, b) => { const i = idx.indexOf(a); if (i < 0) throw new Error('not found: ' + a); return idx.slice(i, idx.indexOf(b, i) + b.length); };
const fixLinks = (s) => s.replace(/href="#top"/g, 'href="index.html"').replace(/href="#/g, 'href="index.html#');

let header = cut('<header class="h-[94px]', '</header>') + '\n' + cut('<div id="sideOverlay"', '</aside>');
header = header
  .replace(/<button class="mega-nav c-mega-nav" data-mega="[a-z]+">([^<]*)<\/button>/g, '<a class="mega-nav c-mega-nav flex items-center" href="collection-3d.html">$1</a>')
  .replace('href="#collection" class="c-a">محصولات سفارشی', 'href="custom-order-3d.html" class="c-a">محصولات سفارشی')
  .replace('<a href="#slider03" class="c-side-link">', '<a href="custom-order-3d.html" class="c-side-link">')
  .replace(/<a href="#(slider01|layers|mergen-v3|slider02|collection)" class="c-side-link">/g, '<a href="collection-3d.html" class="c-side-link">')
  .replace('<span class="absolute right-[-9px]', '<span data-cart-badge class="absolute right-[-9px]');
header = fixLinks(header);
const footer = fixLinks(cut('<footer class="mergen-footer', '</footer>'));

const put = (html, name, body) => html.replace(new RegExp(`<!--chrome:${name}-->[\\s\\S]*?<!--/chrome:${name}-->`), () => `<!--chrome:${name}-->\n${body}\n<!--/chrome:${name}-->`);
for (const f of ['collection-3d', 'product-3d', 'custom-order-3d']) {
  const p = `dist/${f}.html`;
  fs.writeFileSync(p, put(put(fs.readFileSync(p, 'utf8'), 'header', header), 'footer', footer));
}
console.log('chrome injected');
