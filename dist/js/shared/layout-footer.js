/* فوتر مشترک + دکمه‌ی بازگشت به بالا و پشتیبانی — فقط همین فایل را ویرایش کنید؛ همه‌ی صفحه‌ها از آن استفاده می‌کنند. بعد از تغییر کلاس‌ها: npm run dev */
(() => {
  const H = (document.documentElement.dataset.page || 'home') === 'home' ? '' : 'index.html';
  document.currentScript.insertAdjacentHTML('beforebegin', `
        <footer class="mergen-footer group/footer px-[5%] overflow-hidden bg-[#050806] bg-none text-[#eaf0ed] relative leading-[1.5] font-[family-name:Vazirmatn,Arial,sans-serif] pt-[44px] pb-[84px] light:bg-transparent light:bg-[image:radial-gradient(ellipse_at_50%_32%,#FFEAD0_0%,#FFF3DE_30%,var(--bg)_66%,#FFFCF4_100%)] light:text-(color:--ink) mx900:px-[24px] mx900:pt-[36px] mx900:pb-[90px] mx550:px-[16px] mx550:pt-[28px] mx550:pb-[86px]" id="footer">
            <div class="m-auto box-border max-w-[1400px] relative">
                <div class="box-border text-[9px] tracking-[5px] text-[#3d9276] light:text-[#5a3b24]!">THE LAST ROOM / 01</div>
                <div class="mx-0 gap-[40px] box-border flex justify-between [align-items:end] mt-[8px] mb-[20px] mx900:items-start mx900:mb-[16px] mx900:flex-col">
                    <h2 class="m-0 box-border text-[length:clamp(24px,2.6vw,38px)] font-light leading-[1.4] light:text-(color:--ink)">
                        فضای بعدی شما از اینجا شروع می‌شود.</h2>
                    <p class="m-0 box-border max-w-[310px] text-[#718078] text-[12px] leading-[2] mx900:max-w-[500px] light:text-(color:--ink-soft)">
                        ما فضا را فقط طراحی نمی‌کنیم؛ آن را برای زندگی شما می‌سازیم.</p>
                </div>
                <div class="plan border border-[rgba(255,255,255,.1)] border-solid overflow-hidden box-border h-[clamp(340px,52vh,440px)] relative bg-[image:linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px)] bg-[length:65px_65px] grid grid-cols-[repeat(3,1fr)] grid-rows-[repeat(2,1fr)] [perspective:1000px] mx900:h-[400px] mx550:h-auto mx550:bg-[length:45px_45px] mx550:grid-cols-[1fr_1fr] mx550:grid-rows-[repeat(3,158px)] light:border-(color:--line) light:bg-[image:linear-gradient(90deg,rgba(36,28,21,.05)_1px,transparent_1px),linear-gradient(rgba(36,28,21,.05)_1px,transparent_1px)] before:inset-0 before:content-[''] before:absolute before:pointer-events-none before:bg-[image:radial-gradient(circle_at_50%_50%,rgba(32,217,154,.08),transparent_32%)] light:before:bg-[image:radial-gradient(circle_at_50%_50%,rgba(255,106,77,.1),transparent_32%)] after:inset-y-0 after:content-[''] after:absolute after:pointer-events-none after:left-1/2 after:w-[1px] after:bg-[rgba(255,255,255,.07)] light:after:bg-(color:--line) mx550:after:hidden">
                    <a class="room group/room c-room" href="${H}#layers">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/bed1.jpg" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">01 BEDROOM</span>
                            <h3 class="c-h3-2">سرویس خواب</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="${H}#slider01">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/mobl1.jpg" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">02 LIVING</span>
                            <h3 class="c-h3-2">مبلمان</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="${H}#slider02">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/kitchen.webp" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">03 KITCHEN</span>
                            <h3 class="c-h3-2">کابینت و کمد دیواری</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="baby-collection.html">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/babyroom.webp" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">04 KIDS</span>
                            <h3 class="c-h3-2">اتاق کودک</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="${H}#collection">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/workshop.webp" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">05 INTERIOR</span>
                            <h3 class="c-h3-2">دکوراسیون داخلی</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="${H}#collection">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/exhibition.webp" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">06 PROJECT</span>
                            <h3 class="c-h3-2">پروژه‌های مرگن</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <div
                        class="border border-[rgba(32,217,154,.35)] border-solid overflow-hidden box-border absolute left-1/2 top-1/2 [transform:translate(-50%,-50%)] w-[110px] h-[110px] rounded-[50%] flex flex-col items-center justify-center bg-[rgba(2,7,5,.78)] z-[5] shadow-[0_0_50px_rgba(32,217,154,.08)] mx550:hidden light:border-[rgba(14,168,147,.4)] light:bg-[rgba(255,255,255,.85)] light:shadow-[0_0_40px_rgba(14,168,147,.12)]">
                        <img loading="lazy" decoding="async" alt="MERGEN" src="img/mergen.JPG" class="size-full rounded-full object-cover object-[50%_30%]">
                    </div>
                    <span
                        class="box-border absolute text-[7px] tracking-[3px] text-[rgba(255,255,255,.25)] z-[6] left-[18px] top-[15px] light:text-[rgba(36,28,21,.35)] mx550:hidden">MERGEN
                        / PLAN 01</span>
                    <span
                        class="box-border absolute text-[7px] tracking-[3px] text-[rgba(255,255,255,.25)] z-[6] right-[18px] top-[15px] light:text-[rgba(36,28,21,.35)] mx550:hidden">SCALE
                        1:100</span>
                    <span
                        class="box-border absolute text-[7px] tracking-[3px] text-[rgba(255,255,255,.25)] z-[6] right-[18px] bottom-[15px] light:text-[rgba(36,28,21,.35)] mx550:hidden">INTERIOR
                        / ARCHITECTURE</span>
                    <span
                        class="box-border absolute w-[22px] h-[22px] z-[6] left-1/2 top-[8px] before:content-[''] before:absolute before:bg-[rgba(32,217,154,.35)] before:w-[22px] before:h-[1px] before:top-[11px] light:before:bg-[rgba(14,168,147,.4)] after:content-[''] after:absolute after:bg-[rgba(32,217,154,.35)] after:h-[22px] after:w-[1px] after:left-[11px] light:after:bg-[rgba(14,168,147,.4)]"></span>
                    <span
                        class="box-border absolute w-[22px] h-[22px] z-[6] left-1/2 bottom-[8px] before:content-[''] before:absolute before:bg-[rgba(32,217,154,.35)] before:w-[22px] before:h-[1px] before:top-[11px] light:before:bg-[rgba(14,168,147,.4)] after:content-[''] after:absolute after:bg-[rgba(32,217,154,.35)] after:h-[22px] after:w-[1px] after:left-[11px] light:after:bg-[rgba(14,168,147,.4)]"></span>
                </div>
                <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-[18px]">
                    <h3 class="m-0 text-[17px] font-light light:text-(color:--ink)">یک پروژه جدید در ذهن دارید؟</h3>
                    <a href="custom-order.html" class="text-[13px] text-(color:--accent) no-underline">شروع یک پروژه <b>↙</b></a>
                </div>
                <div class="border-t border-(color:--line) pt-[30px]">
                    <!-- نقشه + کارت‌های تماس -->
                    <div id="find-us" class="scroll-mt-[100px] grid grid-cols-[1.7fr_1fr] gap-4 mx900:grid-cols-1">
                        <!-- نقشه -->
                        <div class="rounded-md border border-(color:--line) bg-white/[.035] p-4 light:bg-white/55">
                            <div class="mb-3 text-right text-[10px] tracking-[3px] text-(color:--accent) [direction:ltr]">FIND US / PLAN 01</div>
                            <div class="mb-3 flex flex-wrap gap-2">
                                <button type="button" aria-selected="true" data-map-tab data-q="Gonbad Kavus" data-t="دفتر مرکزی · ساعت کاری ۹ تا ۱۸"
                                    class="cursor-pointer rounded border border-(color:--line) px-[18px] py-2 text-[13px] text-(color:--ink-soft) transition hover:text-(color:--ink) aria-selected:border-(color:--accent) aria-selected:bg-(color:--accent) aria-selected:text-[#07100d] light:aria-selected:text-white">دفتر</button>
                                <button type="button" aria-selected="false" data-map-tab data-q="Gonbad Kavus" data-t="فروشگاه · ساعت کاری ۱۰ تا ۲۱"
                                    class="cursor-pointer rounded border border-(color:--line) px-[18px] py-2 text-[13px] text-(color:--ink-soft) transition hover:text-(color:--ink) aria-selected:border-(color:--accent) aria-selected:bg-(color:--accent) aria-selected:text-[#07100d] light:aria-selected:text-white">فروشگاه</button>
                                <button type="button" aria-selected="false" data-map-tab data-q="Gonbad Kavus" data-t="کارگاه · با هماهنگی قبلی"
                                    class="cursor-pointer rounded border border-(color:--line) px-[18px] py-2 text-[13px] text-(color:--ink-soft) transition hover:text-(color:--ink) aria-selected:border-(color:--accent) aria-selected:bg-(color:--accent) aria-selected:text-[#07100d] light:aria-selected:text-white">کارگاه</button>
                            </div>
                            <div class="relative h-[300px] overflow-hidden rounded border border-(color:--line) mx900:h-[240px]">
                                <iframe data-map loading="lazy" title="نقشه مرگن" src="https://maps.google.com/maps?q=Gonbad%20Kavus&output=embed"
                                    class="block size-full border-0"></iframe>
                                <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:34px_34px] opacity-50"></div>
                            </div>
                            <div class="mt-3 flex items-center justify-between gap-[10px] text-[13px] leading-[1.9] text-(color:--ink-soft)">
                                <span data-map-addr>دفتر مرکزی · ساعت کاری ۹ تا ۱۸</span>
                                <a data-map-go target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Gonbad%20Kavus"
                                    class="whitespace-nowrap rounded-full border border-(color:--line) px-[14px] py-[7px] text-[12px] text-(color:--ink) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">مسیریابی</a>
                            </div>
                        </div>
                        <div class="grid auto-rows-fr gap-3">
                            <a href="https://wa.me/989119725419" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-md border border-(color:--line) bg-white/[.035] px-4 py-3 text-(color:--ink) no-underline light:bg-white/55 contact-card">
                                <span class="grid size-[42px] shrink-0 place-items-center rounded-full border border-(color:--line) text-[19px] text-(color:--accent)"><i class="fa-brands fa-whatsapp"></i></span>
                                <span class="block"><strong class="block text-[14px] font-medium">مشاوره در واتساپ</strong><span class="block text-[12px] text-(color:--ink-soft)">عکس یا ابعاد را بفرستید</span></span>
                            </a>
                            <a href="https://t.me/+989119725419" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-md border border-(color:--line) bg-white/[.035] px-4 py-3 text-(color:--ink) no-underline light:bg-white/55 contact-card">
                                <span class="grid size-[42px] shrink-0 place-items-center rounded-full border border-(color:--line) text-[19px] text-(color:--accent)"><i class="fa-brands fa-telegram"></i></span>
                                <span class="block"><strong class="block text-[14px] font-medium">مشاوره در تلگرام</strong><span class="block text-[12px] text-(color:--ink-soft)">پیام مستقیم به کارگاه</span></span>
                            </a>
                            <a href="tel:+989119725419" class="flex items-center gap-4 rounded-md border border-(color:--line) bg-white/[.035] px-4 py-3 text-(color:--ink) no-underline light:bg-white/55 contact-card">
                                <span class="grid size-[42px] shrink-0 place-items-center rounded-full border border-(color:--line) text-[19px] text-(color:--accent)"><i class="fa-solid fa-phone"></i></span>
                                <span class="block"><strong class="block text-[14px] font-medium">تماس تلفنی</strong><span class="block text-[12px] text-(color:--ink-soft)"><bdi dir="ltr">0911 972 5419</bdi></span></span>
                            </a>
                            <a href="footer-links.html#dealers" class="flex items-center gap-4 rounded-md border border-(color:--line) bg-white/[.035] px-4 py-3 text-(color:--ink) no-underline light:bg-white/55 contact-card">
                                <span class="grid size-[42px] shrink-0 place-items-center rounded-full border border-(color:--line) text-[19px] text-(color:--accent)"><i class="fa-solid fa-store"></i></span>
                                <span class="block"><strong class="block text-[14px] font-medium">نمایندگی‌ها</strong><span class="block text-[12px] text-(color:--ink-soft)">فهرست و درخواست نمایندگی</span></span>
                            </a>
                        </div>
                    </div>
                    <!-- ستون‌های لینک -->
                    <div class="mt-8 grid grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-8 border-t border-(color:--line) pt-[30px] mx900:grid-cols-2 mx900:gap-6">
                        <div class="mx900:col-span-2">
                            <strong class="block text-[20px] tracking-[2px] text-(color:--ink)">MERGEN</strong>
                            <p class="m-0 mt-2 mb-4 text-[13px] leading-[2.1] text-(color:--ink-soft)">طراحی، ساخت و اجرای فضاهایی که برای ماندن ساخته شده‌اند.</p>
                            <img src="./img/logo.jpg" alt="MERGEN" loading="lazy" class="h-[84px] w-[84px] rounded-full border border-(color:--line) object-cover">
                        </div>
                        <div>
                            <strong class="mb-2 block text-[14px] text-(color:--ink)">با مرگن</strong>
                            <a href="footer-links.html#survey" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">فرم نظرسنجی</a>
                            <a href="footer-links.html#careers" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">همکاری با ما</a>
                            <a href="footer-links.html#festival" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">جشنواره فروش</a>
                            <a href="footer-links.html#b2b" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">فروش سازمانی و پروژه‌ای</a>
                            <a href="footer-links.html#visit" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">بازدید از کارگاه</a>
                        </div>
                        <div>
                            <strong class="mb-2 block text-[14px] text-(color:--ink)">راهنما</strong>
                            <a href="footer-links.html#ordertracking" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">رهگیری سفارش</a>
                            <a href="footer-links.html#shipping" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">ارسال و تحویل</a>
                            <a href="footer-links.html#returns" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">مرجوعی</a>
                            <a href="footer-links.html#terms" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">شرایط استفاده</a>
                            <a href="footer-links.html#privacy" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">حریم خصوصی</a>
                        </div>
                        <div class="mx900:col-span-2">
                            <strong class="mb-2 block text-[14px] text-(color:--ink)">ساعت کاری</strong>
                            <p class="m-0 text-[13px] leading-[2.3] text-(color:--ink-soft)">دفتر مرکزی: ۹ تا ۱۸<br>فروشگاه: ۱۰ تا ۲۱<br>کارگاه: با هماهنگی قبلی</p>
                            <a href="catalog.html" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">محصولات و کالکشن‌ها</a>
                            <a href="footer-links.html#about" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">درباره ما</a>
                            <a href="${H}#faq" class="block text-[13px] leading-[2.3] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent)">سؤالات متداول</a>
                        </div>
                    </div>
                    <!-- عضویت -->
                    <div class="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-(color:--line) py-5">
                        <div>
                            <h4 class="m-0 text-[14px] font-medium text-(color:--ink)">دریافت کاتالوگ</h4>
                            <p class="m-0 text-[12px] leading-[1.9] text-(color:--ink-soft)">شماره و ایمیل‌تان را ثبت کنید تا کاتالوگ را برایتان بفرستیم.</p>
                        </div>
                        <form data-join class="flex flex-wrap gap-2 mx550:w-full mx550:flex-col">
                            <input type="tel" inputmode="tel" name="phone" required autocomplete="tel" placeholder="09123456789" class="h-11 min-w-0 rounded border border-(color:--line) bg-transparent px-3 text-left text-[13px] text-(color:--ink) [direction:ltr] focus:border-(color:--accent) focus:outline-none">
                            <input type="email" name="email" required autocomplete="email" placeholder="name@email.com" class="h-11 min-w-0 rounded border border-(color:--line) bg-transparent px-3 text-left text-[13px] text-(color:--ink) [direction:ltr] focus:border-(color:--accent) focus:outline-none">
                            <button type="submit" class="h-11 cursor-pointer rounded border-0 bg-(color:--accent) px-6 text-[13px] font-medium text-[#07100d] transition hover:opacity-90 light:text-white">دریافت کاتالوگ</button>
                        </form>
                    </div>
                </div>
                <div class="flex justify-between gap-2 border-t border-(color:--line) pt-4 text-[11px] text-(color:--ink-soft)">
                    <span>© 2026 مرگن</span>
                    <span dir="ltr">MERGEN FURNITURE</span>
                </div>
            </div>
        </footer>
  `);
  document.body.insertAdjacentHTML('beforeend', `
<button aria-label="بازگشت به بالا" id="backTop" class="border-2 border-[color-mix(in_srgb,var(--accent)_33%,transparent)] border-solid fixed bottom-[22px] left-[22px] w-[48px] h-[48px] rounded-[50%] bg-[#0a1713e8] text-(color:--accent) z-[1700] opacity-0 pointer-events-none [transition:.3s] light:border-[rgba(255,106,77,.35)] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:text-[#fff]! light:shadow-[0_10px_30px_rgba(255,138,120,.3)]! [&.show]:opacity-100 [&.show]:pointer-events-auto"><i class="fa-solid fa-angles-up text-[19px]"></i></button>
<button aria-label="پیام به پشتیبان" class="py-0 px-[18px] border border-[color-mix(in_srgb,var(--accent)_38%,transparent)] border-solid gap-[9px] will-change-[transform] right-[24px] bottom-[24px] min-w-[58px] h-[58px] fixed z-[9990] flex items-center justify-center rounded-[999px] bg-[image:linear-gradient(145deg,var(--brand-green),#0a1712)] text-[#fff] shadow-[0_14px_40px_rgba(0,0,0,.35),0_0_25px_color-mix(in_srgb,var(--accent)_8%,transparent)] font-[family-name:inherit] cursor-pointer [transition:transform_.65s_cubic-bezier(.2,.8,.2,1),box-shadow_.6s_ease,border-color_.5s_ease,background_.5s_ease] hover:border-[color-mix(in_srgb,var(--accent)_65%,transparent)] hover:shadow-[0_22px_55px_rgba(0,0,0,.42),0_0_35px_color-mix(in_srgb,var(--accent)_14%,transparent)] hover:[transform:translateY(-5px)_scale(1.02)] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:bg-none! light:text-[#fff]! light:shadow-[0_10px_30px_rgba(255,138,120,.3)]! light:hover:border-(color:--btn-red-hover)! light:hover:bg-(color:--btn-red-hover)! light:hover:bg-none! hover:light:border-(color:--btn-red)! hover:light:shadow-[0_10px_30px_rgba(255,138,120,.3)]!" id="supportButton"><span class="inset-[-4px] border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] border-solid absolute rounded-[inherit] [animation:supportPulse_2.8s_ease-out_infinite] pointer-events-none"></span><i class="fa-solid fa-headset text-(color:--mint2)! text-[19px]! relative! z-[2]! light:text-[#fff]!"></i></button><div aria-hidden="true" class="[&.open]:opacity-100 [&.open]:visible [&.open]:[transform:translateY(0)_scale(1)] [&.open]:[transition-delay:0s] p-[22px] border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] border-solid opacity-0 invisible [transform:translateY(18px)_scale(.97)] right-[24px] bottom-[94px] fixed z-[9989] w-[min(360px,calc(100vw_-_32px))] rounded-[22px] bg-[image:linear-gradient(160deg,#0b1511,#050907)] shadow-[0_25px_80px_rgba(0,0,0,.48)] origin-[bottom_right] [transition:opacity_.45s_ease,transform_.65s_cubic-bezier(.16,1,.3,1),visibility_0s_linear_.65s] light:border-(color:--line) light:bg-[image:linear-gradient(160deg,#fff,var(--surface-2))] light:shadow-[0_22px_60px_rgba(36,28,21,.16)]" id="supportPanel"><div class="gap-[15px] flex justify-between items-start mb-[18px]"><div><small class="text-[8px] tracking-[.2em] text-(color:--emerald) light:text-(color:--accent2)">MERGEN / SUPPORT</small><h3 class="text-[17px] font-normal mt-[7px] light:text-(color:--ink)">چطور می‌توانیم کمک کنیم؟</h3></div><button id="supportClose" class="border-0 border-none bg-transparent text-[#aaa] text-[24px] cursor-pointer [transition:transform_.4s_ease,color_.4s_ease] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:text-[#fff]! hover:text-[#fff] hover:[transform:rotate(90deg)]">×</button></div><form class="sup-form" id="supportForm"><textarea name="message" required maxlength="1000" rows="3" placeholder="پیام شما…" aria-label="پیام شما"></textarea><input name="phone" required inputmode="numeric" autocomplete="tel" placeholder="شماره موبایل" aria-label="شماره موبایل"><button type="submit">ارسال پیام</button><p role="status"></p></form><div class="gap-[8px] grid"><a class="group/support-option c-a-7" href="https://wa.me/989119725419" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">واتساپ</b><small class="c-small-4">پیام سریع به پشتیبان</small></span><em class="c-em">←</em></a><a class="group/support-option c-a-7" href="https://t.me/+989119725419" target="_blank" rel="noopener"><i class="fa-brands fa-telegram c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">تلگرام</b><small class="c-small-4">گفت‌وگوی مستقیم</small></span><em class="c-em">←</em></a><a class="group/support-option c-a-7" href="#" data-call="+989119725419"><i class="fa-solid fa-phone c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">تماس با ما</b><small class="c-small-4">پاسخ‌گویی در ساعات کاری</small></span><em class="c-em">←</em></a></div></div>
  `);
  document.currentScript.remove();
})();
