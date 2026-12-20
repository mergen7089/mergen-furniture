// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeOrbitSlider() {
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

  const MOVE = 9600;       // حرکت کامل هر جفت
  const GAP = 1400;        // فاصله کوتاه بین جفت‌ها
  const PAIR = MOVE + GAP; // زمان هر جفت
  const TOTAL = PAIR * 6;

  const EASE = 'cubic-bezier(.45,0,.25,1)';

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
     * POSITION
     * ============================
     *
     * دو نقطه اصلی حرکت:
     *
     * LEFT  = حدود 12٪
     * RIGHT = حدود 64٪
     *
     * بنابراین مرکز کلی حرکت
     * تقریباً وسط مانیتور قرار می‌گیرد.
     */

    const leftX = Math.round(S * .10);

    const rightX = Math.round(
      S - cw - S * .10
    );

    /*
     * فاصله عمودی بیشتر
     */

    const topY = Math.max(
      0,
      Math.round(H * .015)
    );

    const bottomY = Math.min(
      H - ch,
      Math.round(H - ch - H * .015)
    );

    /*
     * ورود و خروج
     */

    const enterRight = S + 80;
    const enterLeft = -cw - 80;

    /*
     * ============================
     * PATH A
     * کارت اول
     * ============================
     */

    function pathA(start, end) {

      const o = v => start + v * (end - start);

      return [

        /*
         * ورود از راست بالا
         */

        {
          offset: o(0) / TOTAL,
          opacity: 0,
          transform:
            `translate3d(${enterRight}px,${topY}px,0) scale(.94)`,
          filter: 'blur(22px)'
        },

        {
          offset: o(.14) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث بالا چپ
         */

        {
          offset: o(.24) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * پایین
         */

        {
          offset: o(.38) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * حرکت پایین به راست
         */

        {
          offset: o(.56) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث پایین راست
         */

        {
          offset: o(.64) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * بالا
         */

        {
          offset: o(.77) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث بالا راست
         */

        {
          offset: o(.83) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * خروج مستقیم به چپ
         * بدون برگشت به راست
         */

        {
          offset: o(.94) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${topY}px,0) scale(.98)`,
          filter: 'blur(0)'
        },

        {
          offset: o(.975) / TOTAL,
          opacity: .55,
          transform:
            `translate3d(${Math.round((leftX + enterLeft) / 2)}px,${topY}px,0) scale(.96)`,
          filter: 'blur(9px)'
        },

        {
          offset: o(1) / TOTAL,
          opacity: 0,
          transform:
            `translate3d(${enterLeft}px,${topY}px,0) scale(.92)`,
          filter: 'blur(22px)'
        }
      ];
    }

    /*
     * ============================
     * PATH B
     * کارت دوم - کاملاً معکوس
     * ============================
     */

    function pathB(start, end) {

      const o = v => start + v * (end - start);

      return [

        /*
         * ورود از چپ پایین
         */

        {
          offset: o(0) / TOTAL,
          opacity: 0,
          transform:
            `translate3d(${enterLeft}px,${bottomY}px,0) scale(.94)`,
          filter: 'blur(22px)'
        },

        {
          offset: o(.14) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث پایین راست
         */

        {
          offset: o(.24) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * بالا راست
         */

        {
          offset: o(.38) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * بالا به چپ
         */

        {
          offset: o(.56) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث بالا چپ
         */

        {
          offset: o(.64) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${topY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * پایین چپ
         */

        {
          offset: o(.77) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * مکث پایین چپ
         */

        {
          offset: o(.83) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${leftX}px,${bottomY}px,0) scale(1)`,
          filter: 'blur(0)'
        },

        /*
         * خروج مستقیم به راست
         */

        {
          offset: o(.94) / TOTAL,
          opacity: 1,
          transform:
            `translate3d(${rightX}px,${bottomY}px,0) scale(.98)`,
          filter: 'blur(0)'
        },

        {
          offset: o(.975) / TOTAL,
          opacity: .55,
          transform:
            `translate3d(${Math.round((rightX + enterRight) / 2)}px,${bottomY}px,0) scale(.96)`,
          filter: 'blur(9px)'
        },

        {
          offset: o(1) / TOTAL,
          opacity: 0,
          transform:
            `translate3d(${enterRight}px,${bottomY}px,0) scale(.92)`,
          filter: 'blur(22px)'
        }
      ];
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
        pathA(pairStart, pairStart + MOVE),
        {
          duration: TOTAL,
          iterations: Infinity,
          fill: 'both',
          easing: 'linear'
        }
      );

      const b = cards[second].animate(
        pathB(pairStart, pairStart + MOVE),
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

}
