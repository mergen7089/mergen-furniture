// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeConsoleSlider() {
/* ==========================================================
   SECTION 16B CONSOLE SLIDER — استوانه‌ی سه‌بعدی (درگ، کیبورد، پخش خودکار)
   ========================================================== */
try {
  const ring = document.getElementById('mgcRing');
  if (ring) {
    const items = [
      { en: 'AURA CONSOLE', t: 'کنسول آورا', d: 'خطوط مینیمال و تناسبات ظریف؛ نقطه‌ی کانونی ورودی خانه.', m: ['بلوط طبیعی', '۱۶۰ × ۴۰ × ۸۵', '۳ کشو'], img: './img/console1.jpg' },
      { en: 'NOVA CONSOLE', t: 'کنسول نوا', d: 'لبه‌های نرم و پایه‌های شناور برای فضاهای باز.', m: ['گردوی آمریکایی', '۱۴۰ × ۳۵ × ۸۰', '۲ درِ ریلی'], img: './img/console2.jpg' },
      { en: 'ARCO CONSOLE', t: 'کنسول آرکو', d: 'قوس‌های معماری با سطح سنگ و ساختار چوبی.', m: ['چوب + سنگ', '۱۸۰ × ۴۰ × ۸۵', '۴ کشو'], img: './img/console3.jpg' },
      { en: 'LINEA CONSOLE', t: 'کنسول لینیا', d: 'خطی، سبک و دقیق؛ مناسب راهروهای باریک.', m: ['MDF لاک', '۱۲۰ × ۳۰ × ۸۰', '۱ کشو'], img: './img/console4.jpg' },
      { en: 'ONYX SHOE CABINET', t: 'جاکفشی اونیکس', d: 'جاکفشی ریلی با سطح مات و دستگیره‌ی پنهان.', m: ['مات', '۹۰ × ۳۵ × ۱۱۰', '۶ جفت'], img: './img/console5.jpg' },
      { en: 'ATLAS CONSOLE', t: 'کنسول اطلس', d: 'سطح فلزی ساتن با بدنه‌ی چوب طبیعی.', m: ['فلز + چوب', '۱۵۰ × ۴۰ × ۸۵', '۲ طبقه'], img: './img/console6.jpg' }
    ];
    const N = items.length, step = 360 / N;
    let cur = 0, timer = null, sx = null;
    ring.innerHTML = items.map((it, i) => `<article class="mgc-card" data-i="${i}" style="--a:${i * step}deg"><div class="mgc-art" style="${it.img ? "background-image:url('" + it.img + "')" : ''}"></div><span class="mgc-no">${String(i + 1).padStart(2, '0')}</span><b>${it.en}</b></article>`).join('');
    const cards = [...ring.children], $ = id => document.getElementById(id), bar = $('mgcBar');
    const pad = n => String(n).padStart(2, '0');
    function render() {
      const idx = ((cur % N) + N) % N;
      ring.style.setProperty('--rot', (-cur * step) + 'deg');
      cards.forEach((c, i) => { const df = Math.abs(i - idx); c.dataset.d = Math.min(df, N - df); });
      const it = items[idx];
      $('mgcTitle').textContent = it.t; $('mgcDesc').textContent = it.d; $('mgcBig').textContent = pad(idx + 1);
      $('mgcMeta').innerHTML = it.m.map(x => `<span>${x}</span>`).join('');
      $('mgcCount').textContent = pad(idx + 1) + ' / ' + pad(N);
      bar.style.transition = 'none'; bar.style.width = '0%';
      requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = 'width 5.2s linear'; bar.style.width = '100%'; }));
    }
    const go = d => { cur += d; render(); restart(); };
    const restart = () => { clearInterval(timer); timer = setInterval(() => go(1), 5200); };
    $('mgcNext').addEventListener('click', () => go(1)); $('mgcPrev').addEventListener('click', () => go(-1));
    cards.forEach(c => c.addEventListener('click', () => { const i = +c.dataset.i, idx = ((cur % N) + N) % N; let d = i - idx; if (d > N / 2) d -= N; if (d < -N / 2) d += N; if (d) go(d); }));
    const stage = $('mgcStage');
    stage.addEventListener('pointerdown', e => { sx = e.clientX; });
    window.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
    stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); ring.style.setProperty('--tilt', (-5 + ((e.clientY - r.top) / r.height - .5) * -6) + 'deg'); });
    document.addEventListener('keydown', e => { const r = stage.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) { if (e.key === 'ArrowRight') go(-1); if (e.key === 'ArrowLeft') go(1); } });
    render(); restart();
  }
} catch (e) { console.error('MERGEN JS [SECTION 16B CONSOLE SLIDER]:', e); }

}
