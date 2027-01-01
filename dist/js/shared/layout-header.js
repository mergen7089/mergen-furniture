/* هدر مشترک (هدر اصلی، مگامنو، منوی کناری، هدر استیکی) — فقط همین فایل را ویرایش کنید؛ همه‌ی صفحه‌ها از آن استفاده می‌کنند. بعد از تغییر کلاس‌ها: npm run dev */
(() => {
  const H = (document.documentElement.dataset.page || 'home') === 'home' ? '' : 'index.html';
  document.currentScript.insertAdjacentHTML('beforebegin', `
        <header class="h-[94px] bg-(color:--surface) border-b-[2px] [border-bottom-style:solid] border-b-(color:--line) relative z-[1000] text-(color:--ink) font-[Vazirmatn,Tahoma,sans-serif]">
            <div class="hdr-inner m-auto gap-[35px] h-full w-[min(1400px,calc(100%_-_70px))] flex items-center mx900:w-[calc(100%_-_28px)] mx900:justify-between">
                <button aria-label="menu"
                    class="border-0 border-none w-[48px] h-[48px] rounded-[50%] bg-[#050505] text-[#fff] grid place-items-center cursor-pointer [transition:.3s] hover:bg-(color:--brand-green) hover:[transform:rotate(90deg)]"
                    id="menuButton">
                    <span class="gap-[5px] w-[20px] flex flex-col"><i class="c-i"></i><i class="c-i"></i><i
                            class="c-i"></i></span>
                </button>
                <a class="hdr-logo w-[165px] [flex:none] text-center [direction:ltr] leading-[.9] mx900:w-auto" href="${H}#top">
                    <b
                        class="not-italic font-bold text-[29px] leading-[normal] font-[family-name:Arial] tracking-[-1.8px] mx900:text-[24px]">MERGEN</b>
                    <small
                        class="block not-italic font-normal text-[14px] leading-[normal] font-[family-name:Arial] tracking-[2px] mt-[5px] mx900:text-[10px]">Furniture</small>
                </a>
                <nav class="hdr-nav gap-[27px] [flex:1] flex justify-center mx900:gap-[12px] mx900:hidden">
                    <a href="catalog.html" class="c-mega-nav">محصولات</a>
                    <button class="mega-nav c-mega-nav" data-mega="living">مبلمان</button>
                    <button class="mega-nav c-mega-nav" data-mega="bedroom">سرویس خواب</button>
                    <button class="mega-nav c-mega-nav" data-mega="baby">سرویس نوزاد</button>
                    <button class="mega-nav c-mega-nav" data-mega="products">سرویس ناهارخوری</button>
                    <button class="mega-nav c-mega-nav" data-mega="tables">انواع میز</button>
                    <button class="mega-nav c-mega-nav" data-mega="interior">دیگر محصولات</button>
                </nav>
                <div class="hdr-icons gap-[20px] flex items-center [direction:ltr] mx900:hidden">
                    <button data-search class="c-button"><i class="fa-solid fa-magnifying-glass"></i></button>
                    <button class="lang-toggle c-lang" aria-label="Language" title="English">
                        <i class="fa-solid fa-earth-americas"></i><span class="lang-label">EN</span>
                    </button>
                    <div class="theme-seg" role="group" aria-label="تم سایت"><button type="button" data-theme-set="dark" aria-label="تم تاریک"><i class="fa-regular fa-moon"></i></button><button type="button" data-theme-set="light" aria-label="تم روشن"><i class="fa-solid fa-circle-half-stroke"></i></button></div>
                    <button data-href="wishlist.html" class="c-button hdr-opt"><i class="fa-regular fa-heart"></i></button>
                    <button data-href="login.html" class="c-button hdr-opt"><i class="fa-regular fa-user"></i></button>
                    <button data-href="#find-us" aria-label="مسیریابی و نقشه" class="c-button hdr-opt"><i class="fa-solid fa-location-dot"></i></button>
                    <button data-call="+989119725419" class="c-button"><i class="fa-solid fa-phone"></i></button>
                    <button data-href="cart.html" class="c-button"><i class="fa-solid fa-bag-shopping"></i>
                        <span class="absolute right-[-9px] top-[-8px] w-[15px] h-[15px] rounded-[50%] bg-(color:--brand-green) text-[#fff] not-italic font-normal text-[9px] leading-[normal] font-[family-name:Arial] grid place-items-center">0</span>
                    </button>
                </div>
                <button
                    class="hidden mx900:border-0 mx900:border-none mx900:place-items-center mx900:w-[43px] mx900:h-[43px] mx900:rounded-[50%] mx900:bg-[#111] mx900:text-[#fff]"
                    id="mobileToggle">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>
        </header>
        <div class="[&.open]:opacity-100 [&.open]:visible inset-0 opacity-0 invisible fixed bg-[#0007] z-[900] [transition:.3s]" id="megaOverlay">
        </div>
        <div id="sideOverlay" class="fixed inset-0 z-[4990] bg-black/65 opacity-0 invisible [transition:opacity_.35s_ease,visibility_0s_linear_.35s] [&.open]:opacity-100 [&.open]:visible [&.open]:[transition:opacity_.35s_ease,visibility_0s]">
        </div>
        <aside id="sideMenu" aria-hidden="true" aria-label="منوی اصلی"
            class="fixed top-0 right-0 z-[5000] font-[Vazirmatn,Tahoma,sans-serif] h-full w-[min(410px,88vw)] flex flex-col overflow-y-auto bg-(color:--surface) text-(color:--ink) border-l border-(color:--line) shadow-[-30px_0_80px_rgba(0,0,0,.35)] translate-x-full invisible [transition:translate_.55s_cubic-bezier(.2,.8,.2,1),visibility_0s_linear_.55s] [&.open]:translate-x-0 [&.open]:visible [&.open]:[transition:translate_.55s_cubic-bezier(.2,.8,.2,1),visibility_0s]">
            <div class="flex items-center justify-between h-[94px] shrink-0 px-[28px] border-b border-(color:--line)">
                <div class="flex items-center gap-[12px]"><a href="${H}#top" class="[direction:ltr] text-center leading-[.9]"><b
                        class="block text-[26px] font-bold tracking-[-1.5px] font-[family-name:Arial]">MERGEN</b><small
                        class="block mt-[4px] text-[12px] tracking-[2px] font-[family-name:Arial]">Furniture</small></a><img src="./img/logo.jpg" alt="MERGEN" class="h-[44px] w-[44px] rounded-full object-cover"></div><button id="sideClose" aria-label="بستن منو" class="c-side-close"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <nav class="flex flex-col flex-1 min-h-0 overflow-y-auto overscroll-contain scroll-smooth px-[28px] py-[10px]">
                <a href="${H}#top" class="c-side-link"><span class="c-side-num">01</span><span>خانه</span></a>
                <a href="catalog.html?group=seating" class="c-side-link"><span class="c-side-num">02</span><span>مبلمان</span></a>
                <a href="catalog.html?group=sleep" class="c-side-link"><span class="c-side-num">03</span><span>سرویس خواب</span></a>
                <a href="catalog.html?cat=baby" class="c-side-link"><span class="c-side-num">04</span><span>سرویس نوزاد</span></a>
                <a href="catalog.html?group=dining" class="c-side-link"><span class="c-side-num">05</span><span>سرویس ناهارخوری</span></a>
                <a href="catalog.html?group=tables" class="c-side-link"><span class="c-side-num">06</span><span>انواع میز</span></a>
                <a href="catalog.html?group=storage" class="c-side-link"><span class="c-side-num">07</span><span>دیگر محصولات</span></a>
                <a href="custom-order.html" class="c-side-link"><span class="c-side-num">08</span><span>محصولات سفارشی</span></a>
                <a href="footer-links.html#about" class="c-side-link"><span class="c-side-num">09</span><span>درباره‌ی مرگن</span></a>
                <a href="${H}#faq" class="c-side-link"><span class="c-side-num">10</span><span>سوالات متداول</span></a>
                <a href="${H}#contact" class="c-side-link"><span class="c-side-num">11</span><span>تماس با ما</span></a>
                <a href="catalog.html" class="c-side-link"><span class="c-side-num">12</span><span>محصولات و کالکشن‌ها</span></a>
                <a href="collection.html#shop-room" class="c-side-link"><span class="c-side-num">13</span><span>خرید از روی اتاق</span></a>
            </nav>
            <div class="shrink-0 flex flex-col gap-[16px] p-[28px] border-t border-(color:--line) pb-[40px]!">
                <a href="${H}#contact" class="side-cta c-side-cta">ارتباط با مدیریت</a>
                <div class="flex items-center justify-end">
                    <div class="hdr-icons flex items-center gap-[10px] [direction:ltr]">
                        <button class="lang-toggle c-lang" aria-label="Language" title="English"><i
                                class="fa-solid fa-earth-americas"></i></button>
                        <div class="theme-seg" role="group" aria-label="تم سایت"><button type="button" data-theme-set="dark" aria-label="تم تاریک"><i class="fa-regular fa-moon"></i></button><button type="button" data-theme-set="light" aria-label="تم روشن"><i class="fa-solid fa-circle-half-stroke"></i></button></div>
                    </div>
                </div>
            </div>
        </aside>
        <div class="[&.open]:opacity-100 [&.open]:visible [&.open]:[transform:none] opacity-0 invisible [transform:translateY(-12px)] top-[94px] absolute left-0 w-full bg-[#f8f5ed] border-b-[1px] [border-bottom-style:solid] border-b-[#111] shadow-[0_20px_50px_#0002] z-[950] [transition:.3s] mx900:top-[94px] dark:border-[#52625a] dark:bg-[#0b1713] dark:text-[#f5f7f5]" id="megaMenu">
            <div class="mega-inner m-auto px-0 gap-[50px] grid-cols-[1.2fr_1fr_1fr_1fr] w-[min(1400px,calc(100%_-_100px))] pt-[45px] pb-[50px] grid mx900:py-[25px] mx900:px-0 mx900:gap-[25px] mx900:grid-cols-[1fr_1fr] mx900:w-[calc(100%_-_40px)]">
                <div class="mx900:[grid-column:1/-1] p-[30px] min-h-[235px] text-[#fff] bg-[image:linear-gradient(135deg,#143b32df,#0005),url('../img/placeholders/ph-6.svg')] bg-[position:0%_0%,center] bg-[length:auto,cover] flex flex-col justify-end light:bg-[image:linear-gradient(135deg,rgba(255,106,77,.86),rgba(20,15,10,.35)),url('../img/placeholders/ph-6.svg')] light:bg-[position:0%_0%,center] light:bg-[length:auto,cover]">
                    <small id="megaKicker">Mergen Furniture / COLLECTION</small>
                    <h3 id="megaTitle" class="my-[8px] mx-0 not-italic font-normal text-[29px] leading-[1.25] font-[family-name:Georgia]">طراحی
                        برای<br>زندگی متفاوت
                    </h3>
                </div>
                <div class="mega-col">
                    <h4 id="megaCol1Title" class="c-h4">مبلمان</h4>
                    <div id="megaCol1"></div>
                </div>
                <div class="mega-col">
                    <h4 id="megaCol2Title" class="c-h4">سرویس خواب</h4>
                    <div id="megaCol2"></div>
                </div>
                <div class="mega-col">
                    <h4 id="megaCol3Title" class="c-h4">سرویس ناهارخوری</h4>
                    <div id="megaCol3"></div>
                </div>
                <div class="mega-col">
                    <h4 id="megaCol4Title" class="c-h4">انواع میز</h4>
                    <div id="megaCol4"></div>
                </div>
            </div>
        </div>
        <header class="fixed top-0 left-0 w-full h-[68px] bg-[color-mix(in_srgb,var(--surface)_96%,transparent)] [backdrop-filter:blur(14px)] border-b-[1px] [border-bottom-style:solid] border-b-(color:--line) z-[1500] [transform:translateY(-110%)] opacity-0 pointer-events-none [transition:.4s] text-(color:--ink) [&.show]:[transform:none] [&.show]:opacity-100 [&.show]:pointer-events-auto" id="sticky">
            <div class="m-auto gap-[30px] w-[min(1400px,calc(100%_-_70px))] h-full flex items-center mx1050:justify-between">
                <a class="not-italic font-bold text-[23px] leading-[normal] font-[family-name:Arial] tracking-[-1px] [direction:ltr] w-auto flex items-center gap-[10px]"
                    href="${H}#top">MERGEN<img src="img/logo.jpg" alt="" class="h-[36px] w-[36px] rounded-full object-cover"></a>
                <nav class="gap-[28px] [flex:1] flex justify-center mx1050:hidden">
                    <a href="catalog.html" class="c-sticky-link">محصولات</a>
                    <a href="catalog.html?group=seating" data-mega="living" class="c-sticky-link">مبلمان</a>
                    <a href="catalog.html?group=sleep" data-mega="bedroom" class="c-sticky-link">سرویس خواب</a>
                    <a href="catalog.html?cat=baby" data-mega="baby" class="c-sticky-link">سرویس نوزاد</a>
                    <a href="catalog.html?group=dining" data-mega="products" class="c-sticky-link">سرویس ناهارخوری</a>
                    <a href="catalog.html?group=tables" data-mega="tables" class="c-sticky-link">انواع میز</a>
                    <a href="catalog.html?group=storage" data-mega="interior" class="c-sticky-link">دیگر محصولات</a>
                </nav>
                <div class="hdr-icons gap-[20px] flex items-center [direction:ltr]">
                    <button data-search class="c-button"><i class="fa-solid fa-magnifying-glass"></i></button>
                    <button class="lang-toggle c-lang" aria-label="Language" title="English">
                        <i class="fa-solid fa-earth-americas"></i><span class="lang-label">EN</span>
                    </button>
                    <div class="theme-seg" role="group" aria-label="تم سایت"><button type="button" data-theme-set="dark" aria-label="تم تاریک"><i class="fa-regular fa-moon"></i></button><button type="button" data-theme-set="light" aria-label="تم روشن"><i class="fa-solid fa-circle-half-stroke"></i></button></div>
                    <button data-href="wishlist.html" class="c-button hdr-opt"><i class="fa-regular fa-heart"></i></button>
                    <button data-href="login.html" class="c-button hdr-opt"><i class="fa-regular fa-user"></i></button>
                    <button data-href="#find-us" aria-label="مسیریابی و نقشه" class="c-button hdr-opt"><i class="fa-solid fa-location-dot"></i></button>
                    <button data-call="+989119725419" class="c-button"><i class="fa-solid fa-phone"></i></button>
                    <button data-href="cart.html" class="c-button"><i class="fa-solid fa-bag-shopping"></i>
                        <span class="absolute right-[-9px] top-[-8px] w-[15px] h-[15px] rounded-[50%] bg-(color:--brand-green) text-[#fff] not-italic font-normal text-[9px] leading-[normal] font-[family-name:Arial] grid place-items-center">0</span>
                    </button>
                </div>
            </div>
        </header>
  `);
  document.currentScript.remove();
})();
