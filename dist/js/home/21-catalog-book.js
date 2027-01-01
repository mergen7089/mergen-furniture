HOME_SECTIONS.push(function () {
/* کتاب کاتالوگ: ۱۲ برگ با کشیدن ورق می‌خورد و بعد از آخری بسته می‌شود و جلد دیده می‌شود.
   عکس‌ها را همین‌جا عوض کن. فایل dist/files/mergen-catalog.pdf را که بگذاری، دکمه خودش فعال می‌شود. */
const PHOTOS = ['interior.webp', 'dining1.jpg', 'console1.jpg', 'livingroom.jpg', 'sofatable.jpg', 'bedroom.webp', 'dining6.jpg', 'console5.jpg', 'showroom.webp', 'dressingtable.jpg', 'kitchen.webp', 'desk.jpg'];
const book = document.getElementById('book');
if (!book) return;
const pdf = 'files/mergen-catalog.pdf';
fetch(pdf, { method: 'HEAD' }).then(r => {
    if (!r.ok) return;
    const a = document.getElementById('bookLink');
    a.href = pdf; a.setAttribute('download', ''); a.removeAttribute('aria-disabled');
}).catch(() => {});

const N = PHOTOS.length, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const page = { l: book.querySelector('.mg-page-l'), r: book.querySelector('.mg-page-r') };
const leaf = book.querySelector('.mg-leaf'), [front, back] = leaf.children;
const other = (s) => (s === 'l' ? 'r' : 'l');
/* هر عکس روی دو صفحه پخش است: نیمه‌ی چپ و نیمه‌ی راست */
const paint = (el, i, side) => { el.style.backgroundImage = `url("img/${PHOTOS[i]}")`; el.style.backgroundPosition = side === 'l' ? 'left center' : 'right center'; };
/* i: ‎-1 جلد رو (پیش‌فرض) · 0…N-1 صفحه‌ها · N جلد پشت. هر جلد روی همان نیمه‌ای می‌ماند که ورق رویش می‌نشیند */
let i = -1, turn = null;
const front1 = mgEN ? 'r' : 'l', isCover = (k) => k < 0 || k >= N;
const covers = [book.querySelector('.mg-cover-front'), book.querySelector('.mg-cover-back')];
/* محتوای یک نیمه برای وضعیت k؛ اگر کتاب بسته است و این نیمه خالی، false */
const fill = (el, k, side) => {
    const cover = isCover(k) ? covers[k < 0 ? 0 : 1] : null;
    el.innerHTML = cover ? cover.innerHTML : '';
    el.classList.toggle('mg-face-cover', !!cover);
    el.classList.toggle('mg-face-end', k >= N);
    if (cover) el.style.backgroundImage = ''; else paint(el, k, side);
};
const has = (k, side) => !isCover(k) || side === (k < 0 ? front1 : other(front1));
const half = (k, side) => { page[side].style.visibility = has(k, side) && !isCover(k) ? '' : 'hidden'; if (!isCover(k)) paint(page[side], k, side); };
/* کتاب بسته وسط قاب می‌نشیند */
const center = (k) => { book.style.transform = isCover(k) ? `translateX(${(k < 0 ? front1 : other(front1)) === 'l' ? 25 : -25}%)` : ''; };

const show = () => {
    book.classList.toggle('closed', isCover(i));
    leaf.hidden = true;
    half(i, 'l'); half(i, 'r'); center(i);
    covers.forEach((c, n) => { c.style.left = (n ? other(front1) : front1) === 'l' ? '0' : '50%'; c.classList.toggle('on', i === (n ? N : -1)); });
    if (i < N) new Image().src = 'img/' + PHOTOS[(i + 1) % N];
    document.getElementById('bookNo').textContent = i < 0 ? (mgEN ? 'Cover' : 'جلد') : i === N ? (mgEN ? 'Back cover' : 'پشت جلد') : `${i + 1} / ${N}`;
};
/* کتاب فارسی: برگ بعد با کشیدن صفحه‌ی چپ به راست (در انگلیسی برعکس) */
const start = (dir) => {
    const to = i + dir;
    if (to < -1 || to > N) return null;
    const side = (dir > 0) !== mgEN ? 'l' : 'r';
    fill(front, i, side); fill(back, to, other(side)); half(to, side); half(i, other(side));
    covers.forEach((c) => c.classList.remove('on'));
    center(to);
    leaf.className = 'mg-leaf ' + side; leaf.hidden = false;
    return { to, sign: side === 'l' ? 1 : -1, p: 0 };
};
const set = (t, p, smooth) => { t.p = p; leaf.style.transition = smooth && !calm ? 'transform .7s cubic-bezier(.22,1,.36,1)' : 'none'; leaf.style.transform = `rotateY(${t.sign * 180 * p}deg)`; };
const finish = (t, ok) => {
    if (turn !== t) return;
    set(t, ok ? 1 : 0, true);
    t.done = setTimeout(() => { turn = null; if (ok) i = t.to; show(); }, calm ? 0 : 700);
};
const flip = (dir) => {
    if (turn) return;
    const t = start(dir);
    if (!t) return;
    turn = t; set(t, 0); void leaf.offsetWidth; finish(t, true);
};

let drag = null;
book.addEventListener('pointerdown', (e) => {
    if (turn || e.button) return;
    const r = book.getBoundingClientRect();
    drag = { x: e.clientX, w: r.width / 2, side: e.clientX < r.left + r.width / 2 ? 'l' : 'r' };
    book.setPointerCapture(e.pointerId);
});
book.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!turn) {
        if (Math.abs(dx) < 8) return;
        const dir = (dx > 0) !== mgEN ? 1 : -1;
        turn = start(dir);
        if (!turn) { drag = null; return; }
    }
    set(turn, Math.min(1, Math.max(0, dx * turn.sign / (drag.w * 1.4))));
});
const up = (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (turn) finish(turn, turn.p > .2);
    else if (e.type === 'pointerup') flip(i < 0 ? 1 : i === N ? -1 : (d.side === 'l') !== mgEN ? 1 : -1);   // کلیک ساده هم ورق می‌زند
};
book.addEventListener('pointerup', up);
book.addEventListener('pointercancel', up);
book.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); flip((e.key === 'ArrowLeft') !== mgEN ? 1 : -1); }
});
document.querySelectorAll('[data-turn]').forEach((b) => b.addEventListener('click', () => flip(+b.dataset.turn)));
show();
});
