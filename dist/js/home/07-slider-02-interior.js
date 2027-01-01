HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 06 SLIDER 02 / INTERIOR DETAILS
   ========================================================== */
try {
(() => {
        const scene = document.querySelector('#slider02 .ms-scene');
        if (!scene) return;

        const row1Items = [
            { title:"سرویس مدل اول", desc:"طراحی مینیمال با درب‌های بدون دستگیره", img:"./img/bed1.jpg" },
            { title:"سرویس مدل دوم", desc:"ترکیب چوب و نور مخفی پشت پنل", img:"./img/bed2.jpg" },
            { title:"سرویس مدل سوم", desc:"قفسه‌بندی باز با نورپردازی نقطه‌ای", img:"./img/bed3.jpg" },
            { title:"سرویس مدل چهارم", desc:"درب‌های براق با هندل مخفی", img:"./img/bed4.jpg" },
            { title:"سرویس مدل پنجم", desc:"رنگ‌بندی خنثی و خطوط ساده", img:"./img/bed5.jpg" },
            { title:"سرویس مدل ششم", desc:"جداکننده فضا با طرح هندسی", img:"./img/bed6.jpg" },
            { title:"سرویس مدل هفتم", desc:"ترکیب سنگ و فلز در طراحی نشیمن", img:"./img/bed7.jpg" },
            { title:"سرویس مدل هشتم", desc:"نورپردازی غیرمستقیم دور سقف", img:"./img/bed8.jpg" }
        ];

        const row2Items = [
            { title:"سرویس مدل نهم", desc:"طراحی با قاب‌های برجسته و رنگ گرم", img:"./img/bed9.jpg" },
            { title:"سرویس مدل دهم", desc:"بافت سنگ طبیعی در دیوار پذیرایی", img:"./img/bed10.jpg" },
            { title:"سرویس مدل یازدهم", desc:"نمایش دکوری اشیا در طبقات باز", img:"./img/bed11.jpg" },
            { title:"سرویس مدل دوازدهم", desc:"طراحی جزیره‌ای با روشنایی آویز", img:"./img/bed12.jpg" },
            { title:"سرویس مدل سیزدهم", desc:"بافت گرم چوب در فضای خواب", img:"./img/bed13.jpg" },
            { title:"سرویس مدل چهاردهم", desc:"طرح مشبک فلزی برای تفکیک فضا", img:"./img/bed14.jpg" },
            { title:"سرویس مدل پانزدهم", desc:"طراحی ساده با صندلی‌های هماهنگ", img:"./img/bed15.jpg" },
            { title:"سرویس مدل شانزدهم", desc:"خطوط نوری کم‌مصرف در طراحی سقف", img:"./img/bed16.jpg" }
        ];

        const track1 = document.getElementById('msTrack1');
        const track2 = document.getElementById('msTrack2');
        const row1El = document.querySelector('#slider02 .ms-row-1');
        const row2El = document.querySelector('#slider02 .ms-row-2');
        const title1 = document.getElementById('msTitle1');
        const title2 = document.getElementById('msTitle2');
        const LEN = row1Items.length;

        const tripled = items => [...items, ...items, ...items];

        function buildTrack(trackEl, items) {
            trackEl.innerHTML = tripled(items).map((it, i) => `
                <article class="ms-card" data-i="${i}">
                    <img src="${it.img}" alt="${it.title}" loading="eager" decoding="sync">
                    <div class="ms-info">
                        <h3>${it.title}</h3>
                        <p>${it.desc}</p>
                    </div>
                </article>
            `).join('');
        }

        buildTrack(track1, row1Items);
        buildTrack(track2, row2Items);

        function metrics() {
            const mobile = window.innerWidth <= 600;
            return {
                width: mobile ? 180 : 220,
                gap: mobile ? 14 : 20
            };
        }

        function offsetFor(rowEl, idx) {
            const {width, gap} = metrics();
            const step = width + gap;
            return rowEl.clientWidth / 2 - width / 2 - idx * step;
        }

        function render(trackEl, rowEl, idx, skipAnim = false) {
            if (skipAnim) trackEl.classList.add('ms-no-anim');

            const focused = trackEl.querySelector('.ms-focused');
            if (skipAnim && focused) focused.classList.remove('ms-focused');

            trackEl.querySelectorAll('.ms-card').forEach((card, i) => {
                if (skipAnim && focused && i === idx) card.classList.add('ms-focused');
                card.classList.remove('ms-center', 'ms-neighbor');
                if (i === idx) card.classList.add('ms-center');
                else if (i === idx - 1 || i === idx + 1) card.classList.add('ms-neighbor');
            });

            trackEl.style.transform = `translateX(${offsetFor(rowEl, idx)}px)`;

            if (skipAnim) {
                void trackEl.offsetWidth;
                trackEl.classList.remove('ms-no-anim');
            }
        }

        const state = {
            row1: {idx: LEN, dir: 1, track: track1, el: row1El},
            row2: {idx: LEN * 2 - 1, dir: -1, track: track2, el: row2El}
        };

        render(track1, row1El, state.row1.idx, true);
        render(track2, row2El, state.row2.idx, true);

        let focusedRow = 'row1';
        let paused = false;
        let timer;

        function setFocus(rowKey) {
            title1.classList.toggle('focused', rowKey === 'row1');
            title2.classList.toggle('focused', rowKey === 'row2');

            scene.querySelectorAll('.ms-card.ms-focused').forEach(c => c.classList.remove('ms-focused'));
            const s = state[rowKey];
            const center = s.track.querySelector(`.ms-card[data-i="${s.idx}"]`);
            if (center) center.classList.add('ms-focused');
        }

        function advance(rowKey) {
            const s = state[rowKey];
            s.idx += s.dir;
            render(s.track, s.el, s.idx);

            setTimeout(() => {
                if (s.idx >= LEN * 2) {
                    s.idx -= LEN;
                    render(s.track, s.el, s.idx, true);
                } else if (s.idx < LEN) {
                    s.idx += LEN;
                    render(s.track, s.el, s.idx, true);
                }
                /* بعد از پرش به کپی دیگر، کلاس فوکوس باید روی کارت وسط جدید هم بنشیند (علت چشمک زدن) */
                if (focusedRow === rowKey) setFocus(rowKey);
            }, 1600);
        }

        function tick() {
            if (paused) return;
            const next = focusedRow === 'row1' ? 'row2' : 'row1';
            advance(next);

            setTimeout(() => {
                if (paused) return;
                focusedRow = next;
                setFocus(next);
            }, 1500);
        }

        function start() {
            clearInterval(timer);
            timer = setInterval(tick, 3600);
        }

        scene.querySelectorAll('.ms-row').forEach(row => {
            row.addEventListener('mouseenter', () => paused = true);
            row.addEventListener('mouseleave', () => paused = false);
        });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                render(track1, row1El, state.row1.idx, true);
                render(track2, row2El, state.row2.idx, true);
            }, 120);
        });

        setFocus('row1');
        start();
    })();
} catch (e) { console.error('MERGEN JS [SECTION 06 SLIDER 02 / INTERIOR DETAILS]:', e); }
});
