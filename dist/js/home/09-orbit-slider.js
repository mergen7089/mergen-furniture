HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 08 ORBIT SLIDER
   ========================================================== */
try {
(() => {

  const section = document.getElementById('orbit-slider');
  if (!section) return;

  const stage = section.querySelector('.mg-orbit-stage');
  const cards = [...section.querySelectorAll('.mg-orbit-card')];

  if (!stage || cards.length !== 12 || !cards[0].animate) return;

  let animations = [];
  let visible = false;

  /*
   * ============================
   * TIMING
   * ============================
   */

  const MOVE = 11000;      // حرکت کامل هر جفت
  const GAP = 0;           // جفت بعدی بلافاصله وارد می‌شود
  const PAIR = MOVE + GAP; // زمان هر جفت
  const TOTAL = PAIR * 6;

  /*
   * ============================
   * BUILD
   * ============================
   */

  function build() {

    const oldTime =
      animations.length
        ? animations[0].currentTime || 0
        : 0;

    animations.forEach(a => a.cancel());
    animations = [];

    const S = stage.clientWidth;
    const H = stage.clientHeight;

    const small = S < 700;

    /*
     * اندازه کارت
     */

    const cw = small
      ? Math.round(S * .58)
      : Math.min(
          Math.max(Math.round(S * .24), 280),
          420
        );

    const ch = Math.min(
      Math.round(cw * (small ? 1.05 : .80)),
      Math.round(H * .52)
    );

    stage.style.setProperty('--ocw', cw + 'px');
    stage.style.setProperty('--och', ch + 'px');

    /*
     * ============================
     * PATH
     * ============================
     * یک مسیر پیوسته (منحنی Catmull-Rom) با سرعت ثابت؛ کارت سر هیچ گوشه‌ای مکث نمی‌کند.
     * کارت دوم همین مسیر، آینه‌ی نقطه‌ای است. تاری و تغییر اندازه حذف شده چون باعث لرزش بود.
     */

    const leftX = S * .10, rightX = S - cw - S * .10;
    const topY = H * .015, bottomY = H - ch - H * .015;

    const pts = [
      [S + 80, topY], [leftX, topY], [leftX, bottomY], [rightX, bottomY],
      [rightX, topY], [leftX, topY], [-cw - 80, topY]
    ];

    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const line = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let k = i ? 1 : 0; k <= 24; k++) {
        const t = k / 24;
        const at = n => .5 * (2 * p1[n] + (p2[n] - p0[n]) * t
          + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * t * t
          + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * t * t * t);
        line.push([at(0), clamp(at(1), topY, bottomY)]);
      }
    }
    const len = [0];
    for (let i = 1; i < line.length; i++) {
      len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
    }
    const full = len[len.length - 1];

    function path(start, mirror) {
      return line.map(([x, y], i) => {
        const p = len[i] / full;
        return {
          offset: Math.min(1, (start + p * MOVE) / TOTAL),
          opacity: Math.max(0, Math.min(1, p / .1, (1 - p) / .07)),
          transform: `translate3d(${mirror ? S - cw - x : x}px,${mirror ? H - ch - y : y}px,0)`
        };
      });
    }

    /*
     * ============================
     * CREATE 12 ANIMATIONS
     * ============================
     *
     * 01 + 02
     * 03 + 04
     * ...
     * 11 + 12
     *
     * فقط یک بار در هر TOTAL اجرا می‌شوند.
     */

    for (let pair = 0; pair < 6; pair++) {

      const first = pair * 2;
      const second = first + 1;

      const pairStart = pair * PAIR;

      const a = cards[first].animate(
        path(pairStart, false),
        {
          duration: TOTAL,
          iterations: Infinity,
          fill: 'both',
          easing: 'linear'
        }
      );

      const b = cards[second].animate(
        path(pairStart, true),
        {
          duration: TOTAL,
          iterations: Infinity,
          fill: 'both',
          easing: 'linear'
        }
      );

      animations.push(a, b);
    }

    /*
     * حفظ زمان قبلی هنگام resize
     */

    animations.forEach(a => {

      a.currentTime =
        oldTime % TOTAL;

      if (!visible) {
        a.pause();
      }

    });
  }

  /*
   * Reduced motion
   */

  if (
    window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  ) {

    cards.forEach(card => {
      card.style.opacity = 0;
    });

    cards[0].style.opacity = 1;

    return;
  }

  build();

  /*
   * فقط وقتی Section دیده می‌شود اجرا شود
   */

  new IntersectionObserver(
    entries => {

      visible = entries[0].isIntersecting;

      animations.forEach(a => {

        if (visible) {
          a.play();
        } else {
          a.pause();
        }

      });

    },
    {
      threshold: .15
    }
  ).observe(section);

  /*
   * Resize
   */

  let resizeTimer;

  window.addEventListener('resize', () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
      build();
    }, 150);

  });

})();
} catch (e) {

  console.error(
    'MERGEN JS [SECTION 08 ORBIT SLIDER]:',
    e
  );

}
});
