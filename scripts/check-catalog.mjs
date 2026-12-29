// بررسی داده‌های کاتالوگ (npm run check): شناسه‌ی تکراری، عکس یا ارجاع اشتباه
import fs from 'node:fs';
import vm from 'node:vm';

const dist = new URL('../dist/', import.meta.url);
const C = vm.runInNewContext(fs.readFileSync(new URL('js/catalog/data.js', dist), 'utf8') + ';CATALOG');
const bad = [];
const ids = new Set();
const cols = new Set(C.collections.map((c) => c.id));
for (const p of C.products) {
  if (ids.has(p.id)) bad.push(`${p.id}: شناسه تکراری است`);
  ids.add(p.id);
  if (!C.categories[p.cat]) bad.push(`${p.id}: دسته‌ی «${p.cat}» وجود ندارد`);
  if (!cols.has(p.col)) bad.push(`${p.id}: کالکشن «${p.col}» وجود ندارد`);
  if (!p.fa || !p.en) bad.push(`${p.id}: اسم فارسی و انگلیسی لازم است`);
  if (!(p.img?.length >= 3)) bad.push(`${p.id}: حداقل سه عکس لازم است`);
  for (const f of p.img || []) if (!fs.existsSync(new URL('img/' + f, dist))) bad.push(`${p.id}: عکس ${f} در dist/img نیست`);
}
const groups = new Set(C.groups.map((g) => g[0]));
for (const [key, k] of Object.entries(C.categories)) {
  if (!groups.has(k.group)) bad.push(`${key}: گروه «${k.group}» وجود ندارد`);
  for (const o of k.options || []) if (!C.options[o]) bad.push(`${key}: گزینه‌ی «${o}» وجود ندارد`);
  if (k.match?.length !== 3 || k.match.some((m) => !C.categories[m])) bad.push(`${key}: match باید سه دسته‌ی موجود باشد`);
  const parts = [...(k.parts || []), ...C.products.filter((p) => p.cat === key).flatMap((p) => p.parts || [])];
  for (const [id] of parts) if (id !== 'self' && !C.parts[id]) bad.push(`${key}: قطعه‌ی «${id}» وجود ندارد`);
  if (!C.products.some((p) => p.cat === key)) bad.push(`${key}: هیچ محصولی ندارد`);
}
for (const [id, part] of Object.entries(C.parts)) if (part.ref && !C.products.some((p) => p.cat === part.ref)) bad.push(`${id}: ref «${part.ref}» محصولی ندارد`);

if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`کاتالوگ سالم است: ${C.products.length} محصول، ${C.collections.length} کالکشن`);
