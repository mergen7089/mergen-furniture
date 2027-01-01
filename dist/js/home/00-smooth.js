/* اسکرول نرم صفحه‌ی اصلی (کتابخانه‌ی کوچک Lenis). چرخ ماوس پله‌پله است؛ این آن را روان می‌کند
   و بخش‌های اسکرولی (لایه‌ها، ردیف افقی، …) هم همراهش نرم می‌شوند. لمس موبایل دست‌نخورده می‌ماند. */
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.mgLenis = new Lenis({ autoRaf: true, lerp: .09, allowNestedScroll: true, autoToggle: true });
}
