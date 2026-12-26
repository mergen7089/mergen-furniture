/* فوتر مشترک + دکمه‌ی بازگشت به بالا و پشتیبانی — فقط همین فایل را ویرایش کنید؛ همه‌ی صفحه‌ها از آن استفاده می‌کنند. بعد از تغییر کلاس‌ها: npm run dev */
(() => {
  const H = (document.documentElement.dataset.page || 'home') === 'home' ? '' : 'index.html';
  document.currentScript.insertAdjacentHTML('beforebegin', `
        <footer class="mergen-footer group/footer px-[5%] overflow-hidden bg-[#050806] bg-none text-[#eaf0ed] relative min-h-screen leading-[1.5] font-[family-name:Vazirmatn,Arial,sans-serif] pt-[110px] pb-[25px] light:bg-transparent light:bg-[image:radial-gradient(ellipse_at_50%_32%,#FFEAD0_0%,#FFF3DE_30%,var(--bg)_66%,#FFFCF4_100%)] light:text-(color:--ink) mx900:px-[24px] mx900:pt-[80px] mx900:pb-[20px] mx550:px-[16px] mx550:pt-[65px] mx550:pb-[15px]" id="footer">
            <div class="m-auto box-border max-w-[1400px] relative">
                <div class="box-border text-[9px] tracking-[5px] text-[#3d9276] light:text-[#5a3b24]!">THE LAST ROOM / 01</div>
                <div class="mx-0 gap-[40px] box-border flex justify-between [align-items:end] mt-[18px] mb-[65px] mx900:items-start mx900:mb-[45px] mx900:flex-col">
                    <h2 class="m-0 box-border text-[length:clamp(38px,5vw,76px)] font-light leading-[1.15] max-w-[800px] mx550:text-[38px] light:text-(color:--ink)">
                        فضای بعدی شما از اینجا شروع می‌شود.</h2>
                    <p class="m-0 box-border max-w-[310px] text-[#718078] text-[12px] leading-[2] mx900:max-w-[500px] light:text-(color:--ink-soft)">
                        ما فضا را فقط طراحی نمی‌کنیم؛ آن را برای زندگی شما می‌سازیم.</p>
                </div>
                <div class="plan border border-[rgba(255,255,255,.1)] border-solid overflow-hidden box-border h-[650px] relative bg-[image:linear-gradient(90deg,rgba(255,255,255,.025)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.025)_1px,transparent_1px)] bg-[length:65px_65px] grid grid-cols-[repeat(3,1fr)] grid-rows-[repeat(2,1fr)] [perspective:1000px] mx900:h-[560px] mx550:h-auto mx550:bg-[length:45px_45px] mx550:grid-cols-[1fr_1fr] mx550:grid-rows-[repeat(3,170px)] light:border-(color:--line) light:bg-[image:linear-gradient(90deg,rgba(36,28,21,.05)_1px,transparent_1px),linear-gradient(rgba(36,28,21,.05)_1px,transparent_1px)] before:inset-0 before:content-[''] before:absolute before:pointer-events-none before:bg-[image:radial-gradient(circle_at_50%_50%,rgba(32,217,154,.08),transparent_32%)] light:before:bg-[image:radial-gradient(circle_at_50%_50%,rgba(255,106,77,.1),transparent_32%)] after:inset-y-0 after:content-[''] after:absolute after:pointer-events-none after:left-1/2 after:w-[1px] after:bg-[rgba(255,255,255,.07)] light:after:bg-(color:--line) mx550:after:hidden">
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
                            <h3 class="c-h3-2">کابینت</h3>
                            <b class="c-b-3">↙</b>
                        </div>
                    </a>
                    <a class="room group/room c-room" href="${H}#slider03">
                        <i class="c-i-2"></i><img class="room-thumb" src="./img/bosstable.jpg" alt="" loading="lazy">
                        <div class="c-div-4">
                            <span class="c-span-9">04 OFFICE</span>
                            <h3 class="c-h3-2">میز اداری</h3>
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
                        class="border border-[rgba(32,217,154,.35)] border-solid overflow-hidden box-border absolute left-1/2 top-1/2 [transform:translate(-50%,-50%)] w-[145px] h-[145px] rounded-[50%] flex flex-col items-center justify-center bg-[rgba(2,7,5,.78)] z-[5] shadow-[0_0_50px_rgba(32,217,154,.08)] mx550:w-[95px] mx550:h-[95px] light:border-[rgba(14,168,147,.4)] light:bg-[rgba(255,255,255,.85)] light:shadow-[0_0_40px_rgba(14,168,147,.12)]">
                        <img alt="" src="img/mergen.JPG" class="box-border">
                        <strong
                            class="box-border text-[16px] tracking-[4px] mx550:text-[11px] light:text-(color:--ink)">MERGEN</strong>
                        <span
                            class="box-border text-[7px] tracking-[3px] text-[#678077] mt-[5px] light:text-(color:--ink-soft)">INTERIOR</span>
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
                <div class="px-0 box-border text-center pt-[80px] pb-[75px] mx550:py-[60px] mx550:px-0">
                    <span class="box-border text-[8px] tracking-[5px] text-[#3d9276] light:text-(color:--accent2)">YOUR NEXT
                        SPACE</span>
                    <h3
                        class="mx-0 box-border text-[28px] font-light mt-[14px] mb-[22px] mx550:text-[23px] light:text-(color:--ink)">
                        یک پروژه جدید در ذهن دارید؟</h3>
                    <a href="${H}#guide"
                        class="gap-[18px] box-border inline-flex items-center text-[#70d5ae] no-underline text-[11px] border-b-[1px] [border-bottom-style:solid] border-b-[rgba(112,213,174,.35)] pb-[8px] light:text-(color:--accent-deep) light:border-b-[rgba(214,67,31,.4)]">شروع
                        یک پروژه <b class="box-border">↙</b></a>
                </div>
                <div class="gap-[20px] flex items-center [direction:ltr] box-border mx900:hidden">
                    <button data-search class="c-button-2"><i class="fa-solid fa-magnifying-glass box-border!"></i></button>
                    <button data-href="wishlist.html" class="c-button-2"><i class="fa-regular fa-heart box-border!"></i></button>
                    <button data-href="login.html" class="c-button-2"><i class="fa-regular fa-user box-border!"></i></button>
                    <button data-href="https://www.google.com/maps/search/?api=1&amp;query=Gonbad%20Kavus" data-blank class="c-button-2"><i class="fa-solid fa-location-dot box-border!"></i></button>
                    <button data-call="+989119725419" class="c-button-2"><i class="fa-solid fa-phone box-border!"></i></button>
                    <button data-href="cart.html" class="c-button-2"><i class="fa-solid fa-bag-shopping box-border!"></i>
                        <span
                            class="absolute right-[-9px] top-[-8px] w-[15px] h-[15px] rounded-[50%] bg-(color:--brand-green) text-[#fff] not-italic font-normal text-[9px] leading-[normal] font-[family-name:Arial] grid place-items-center box-border">0</span>
                    </button>
                </div>
                <div class="mt-[10px] border-t border-(color:--line) pt-[45px] pb-[10px]">
                    <!-- ردیف بالا: نقشه + شبکه‌ها و عضویت -->
                    <div class="grid grid-cols-[1.7fr_1fr] gap-6 mx900:grid-cols-1">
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
                        <div class="flex flex-col gap-6">
                            <!-- شبکه‌های اجتماعی -->
                            <div class="rounded-md border border-(color:--line) bg-white/[.035] p-4 light:bg-white/55">
                                <div class="mb-3 text-right text-[10px] tracking-[3px] text-(color:--accent) [direction:ltr]">SOCIAL</div>
                                <div class="flex flex-wrap gap-[10px]">
                                    <a href="#" aria-label="Instagram" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-instagram"></i></a>
                                    <a href="#" aria-label="Pinterest" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-pinterest-p"></i></a>
                                    <a href="#" aria-label="YouTube" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-youtube"></i></a>
                                    <a href="#" aria-label="LinkedIn" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-linkedin-in"></i></a>
                                    <a href="#" aria-label="Telegram" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-telegram"></i></a>
                                    <a href="https://wa.me/989119725419" aria-label="WhatsApp" class="grid size-[46px] place-items-center rounded-full border border-(color:--line) text-[18px] text-(color:--ink) no-underline transition hover:-translate-y-[3px] hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-whatsapp"></i></a>
                                    <button type="button" data-social-btn aria-expanded="false" aria-label="شبکه‌های بیشتر"
                                        class="grid h-[46px] min-w-[58px] cursor-pointer place-items-center rounded-full border border-(color:--line) bg-transparent px-3 text-[13px] text-(color:--ink) transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">+۱۲</button>
                                </div>
                                <div data-social-more data-open="false"
                                    class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 data-[open=true]:grid-rows-[1fr]">
                                    <div class="flex flex-wrap gap-2 overflow-hidden">
                                        <div class="w-full pt-3"></div>
                                        <a href="#" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">آپارات</a>
                                        <a href="#" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">روبیکا</a>
                                        <a href="#" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">ایتا</a>
                                        <a href="#" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white">بله</a>
                                        <a href="#" aria-label="X" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-x-twitter"></i></a>
                                        <a href="#" aria-label="Facebook" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-facebook-f"></i></a>
                                        <a href="#" aria-label="TikTok" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-tiktok"></i></a>
                                        <a href="#" aria-label="Behance" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-behance"></i></a>
                                        <a href="#" aria-label="Dribbble" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-dribbble"></i></a>
                                        <a href="#" aria-label="Discord" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-discord"></i></a>
                                        <a href="#" aria-label="Threads" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-threads"></i></a>
                                        <a href="#" aria-label="Snapchat" class="rounded-full border border-(color:--line) px-[13px] py-2 text-[12px] text-(color:--ink-soft) no-underline transition hover:bg-(color:--accent) hover:text-[#07100d] light:hover:text-white"><i class="fa-brands fa-snapchat"></i></a>
                                    </div>
                                </div>
                            </div>
                            <!-- عضویت -->
                            <div class="rounded-md border border-(color:--line) bg-white/[.035] p-4 light:bg-white/55">
                                <h4 class="m-0 mb-1 text-[15px] font-medium text-(color:--ink)">مشاوره رایگان طراحی</h4>
                                <p class="m-0 mb-3 text-[12px] leading-[1.9] text-(color:--ink-soft)">شماره و ایمیل‌تان را بگذارید؛ کالکشن‌های جدید را اول شما ببینید.</p>
                                <form data-join class="grid gap-2">
                                    <input type="tel" inputmode="tel" name="phone" required autocomplete="tel" placeholder="09123456789"
                                        class="h-11 w-full rounded border border-(color:--line) bg-transparent px-3 text-left text-[13px] text-(color:--ink) [direction:ltr] focus:border-(color:--accent) focus:outline-none">
                                    <input type="email" name="email" required autocomplete="email" placeholder="name@email.com"
                                        class="h-11 w-full rounded border border-(color:--line) bg-transparent px-3 text-left text-[13px] text-(color:--ink) [direction:ltr] focus:border-(color:--accent) focus:outline-none">
                                    <button type="submit"
                                        class="h-[46px] cursor-pointer rounded border-0 bg-(color:--accent) text-[14px] font-medium text-[#07100d] transition hover:opacity-90 light:text-white">عضویت و دریافت مشاوره</button>
                                </form>
                            </div>
                        </div>
                    </div>
                    <!-- ستون‌های لینک (دسکتاپ: ستونی؛ موبایل: آکاردئون) -->
                    <div class="mt-10 grid grid-cols-[1.4fr_1.7fr_1.1fr] gap-10 border-t border-(color:--line) pt-[34px] mx900:mt-7 mx900:grid-cols-1 mx900:gap-0 mx900:pt-0">
                        <div>
                            <strong class="block text-[10px] tracking-[3px] text-(color:--ink)">MERGEN</strong>
                            <p class="m-0 mt-[10px] text-[12px] leading-[2.1] text-(color:--ink-soft)">طراحی، ساخت و اجرای فضاهایی که برای ماندن ساخته شده‌اند.</p>
                        </div>
                        <div data-acc data-open="false" class="group/acc mx900:border-b mx900:border-(color:--line)">
                            <button type="button" class="flex w-full cursor-default items-center justify-between border-0 bg-transparent p-0 text-right text-[10px] tracking-[3px] text-(color:--ink) mx900:cursor-pointer mx900:py-4 mx900:text-[11px]">
                                <span>دسترسی سریع</span><i class="fa-solid fa-plus hidden text-[11px] transition group-data-[open=true]/acc:rotate-45 mx900:block"></i></button>
                            <div data-cols2 class="mx900:max-h-0 mx900:overflow-hidden mx900:transition-[max-height] mx900:duration-500 mx900:group-data-[open=true]/acc:max-h-64 mx900:group-data-[open=true]/acc:pb-3">
                                <a href="${H}#collection" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">پروژه‌ها</a>
                                <a href="footer-links.html#about" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">درباره ما</a>
                                <a href="${H}#faq" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">سؤالات متداول</a>
                                <a href="${H}#contact" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">ارتباط با ما</a>
                                <a href="footer-links.html#terms" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">شرایط استفاده</a>
                                <a href="footer-links.html#returns" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">مرجوعی</a>
                                <a href="footer-links.html#shipping" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">ارسال و تحویل</a>
                                <a href="footer-links.html#privacy" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">حریم خصوصی</a>
                                <a href="footer-links.html#ordertracking" class="mt-[10px] block text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:-translate-x-1 hover:text-(color:--accent)">رهگیری سفارش</a>
                            </div>
                        </div>
                                                <div data-acc data-open="false" class="group/acc mx900:border-b mx900:border-(color:--line)">
                            <button type="button" class="flex w-full cursor-default items-center justify-between border-0 bg-transparent p-0 text-right text-[10px] tracking-[3px] text-(color:--ink) mx900:cursor-pointer mx900:py-4 mx900:text-[11px]">
                                <span>تماس</span><i class="fa-solid fa-plus hidden text-[11px] transition group-data-[open=true]/acc:rotate-45 mx900:block"></i></button>
                            <div class="mx900:max-h-0 mx900:overflow-hidden mx900:transition-[max-height] mx900:duration-500 mx900:group-data-[open=true]/acc:max-h-64 mx900:group-data-[open=true]/acc:pb-3">
                                <a href="tel:+989119725419" class="mt-[10px] block text-right text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent) [direction:ltr]">+98 911 972 5419</a>
                                <a href="mailto:mergen@mergen.com" class="mt-[10px] block text-right text-[12px] leading-[2.1] text-(color:--ink-soft) no-underline transition hover:text-(color:--accent) [direction:ltr]">mergen@mergen.com</a>
                                <span class="mt-[10px] block text-right text-[12px] leading-[2.1] text-(color:--ink-soft) [direction:ltr]">Gonbad Kavus / Iran</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    class="mx600:gap-[8px] mx600:flex-col mx550:gap-[9px] mx550:flex-col px-0 border-t-[1px] [border-top-style:solid] border-t-[rgba(255,255,255,.08)] pt-[20px] pb-[5px] flex justify-between text-[rgba(255,255,255,.25)] text-[8px] box-border tracking-[2px] light:border-t-(color:--line) light:text-[rgba(36,28,21,.4)]">
                    <span class="box-border">© 2026 MERGEN FURNITURE</span>
                    <span class="box-border">DESIGNED FOR SPACES THAT MATTER</span>
                </div>
                <div class="not-italic font-bold text-[length:clamp(90px,19vw,280px)] leading-[.72] font-[family-name:Arial,sans-serif] text-[rgba(255,255,255,.025)] tracking-[-.08em] whitespace-nowrap mt-[65px] pointer-events-none box-border text-center light:text-[rgba(36,28,21,.035)] mx550:mt-[45px]">
                    MERGEN</div>
            </div>
        </footer>
  `);
  document.body.insertAdjacentHTML('beforeend', `
<button aria-label="بازگشت به بالا" id="backTop" class="border-2 border-[color-mix(in_srgb,var(--accent)_33%,transparent)] border-solid fixed bottom-[22px] left-[22px] w-[48px] h-[48px] rounded-[50%] bg-[#0a1713e8] text-(color:--accent) z-[1700] opacity-0 pointer-events-none [transition:.3s] light:border-[rgba(255,106,77,.35)] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:text-[#fff]! light:shadow-[0_10px_30px_rgba(255,138,120,.3)]! [&.show]:opacity-100 [&.show]:pointer-events-auto"><i class="fa-solid fa-angles-up text-[19px]"></i></button>
<button aria-label="پیام به پشتیبان" class="py-0 px-[18px] border border-[color-mix(in_srgb,var(--accent)_38%,transparent)] border-solid gap-[9px] will-change-[transform] right-[24px] bottom-[24px] min-w-[58px] h-[58px] fixed z-[9990] flex items-center justify-center rounded-[999px] bg-[image:linear-gradient(145deg,var(--brand-green),#0a1712)] text-[#fff] shadow-[0_14px_40px_rgba(0,0,0,.35),0_0_25px_color-mix(in_srgb,var(--accent)_8%,transparent)] font-[family-name:inherit] cursor-pointer [transition:transform_.65s_cubic-bezier(.2,.8,.2,1),box-shadow_.6s_ease,border-color_.5s_ease,background_.5s_ease] hover:border-[color-mix(in_srgb,var(--accent)_65%,transparent)] hover:shadow-[0_22px_55px_rgba(0,0,0,.42),0_0_35px_color-mix(in_srgb,var(--accent)_14%,transparent)] hover:[transform:translateY(-5px)_scale(1.02)] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:bg-none! light:text-[#fff]! light:shadow-[0_10px_30px_rgba(255,138,120,.3)]! light:hover:border-(color:--btn-red-hover)! light:hover:bg-(color:--btn-red-hover)! light:hover:bg-none! hover:light:border-(color:--btn-red)! hover:light:shadow-[0_10px_30px_rgba(255,138,120,.3)]!" id="supportButton"><span class="inset-[-4px] border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] border-solid absolute rounded-[inherit] [animation:supportPulse_2.8s_ease-out_infinite] pointer-events-none"></span><i class="fa-solid fa-headset text-(color:--mint2)! text-[19px]! relative! z-[2]! light:text-[#fff]!"></i></button><div aria-hidden="true" class="[&.open]:opacity-100 [&.open]:visible [&.open]:[transform:translateY(0)_scale(1)] [&.open]:[transition-delay:0s] p-[22px] border border-[color-mix(in_srgb,var(--accent)_18%,transparent)] border-solid opacity-0 invisible [transform:translateY(18px)_scale(.97)] right-[24px] bottom-[94px] fixed z-[9989] w-[min(360px,calc(100vw_-_32px))] rounded-[22px] bg-[image:linear-gradient(160deg,#0b1511,#050907)] shadow-[0_25px_80px_rgba(0,0,0,.48)] origin-[bottom_right] [transition:opacity_.45s_ease,transform_.65s_cubic-bezier(.16,1,.3,1),visibility_0s_linear_.65s] light:border-(color:--line) light:bg-[image:linear-gradient(160deg,#fff,var(--surface-2))] light:shadow-[0_22px_60px_rgba(36,28,21,.16)]" id="supportPanel"><div class="gap-[15px] flex justify-between items-start mb-[18px]"><div><small class="text-[8px] tracking-[.2em] text-(color:--emerald) light:text-(color:--accent2)">MERGEN / SUPPORT</small><h3 class="text-[17px] font-normal mt-[7px] light:text-(color:--ink)">چطور می‌توانیم کمک کنیم؟</h3></div><button id="supportClose" class="border-0 border-none bg-transparent text-[#aaa] text-[24px] cursor-pointer [transition:transform_.4s_ease,color_.4s_ease] light:border-(color:--btn-red)! light:bg-(color:--btn-red)! light:text-[#fff]! hover:text-[#fff] hover:[transform:rotate(90deg)]">×</button></div><div class="gap-[8px] grid"><a class="group/support-option c-a-7" href="#"><i class="fa-brands fa-whatsapp c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">واتساپ</b><small class="c-small-4">پیام سریع به پشتیبان</small></span><em class="c-em">←</em></a><a class="group/support-option c-a-7" href="#"><i class="fa-brands fa-telegram c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">تلگرام</b><small class="c-small-4">گفت‌وگوی مستقیم</small></span><em class="c-em">←</em></a><a class="group/support-option c-a-7" href="#"><i class="fa-solid fa-phone c-fa-brands-2"></i><span class="c-span-11"><b class="text-[11px] font-medium">تماس با ما</b><small class="c-small-4">پاسخ‌گویی در ساعات کاری</small></span><em class="c-em">←</em></a></div></div>
  `);
  document.currentScript.remove();
})();
