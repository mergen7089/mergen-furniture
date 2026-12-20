// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeSliderOne() {
   SECTION 04 SLIDER 01 — کاروسل مبلمان
   ========================================================== */
try {
$(function(){
    $('#furnitureCarousel').owlCarousel({rtl:true,loop:true,center:true,margin:20,nav:true,dots:false,autoplay:true,autoplayTimeout:3000,autoplayHoverPause:true,smartSpeed:700,responsive:{0:{items:1},600:{items:2},900:{items:3}}});
});
} catch (e) { console.error('MERGEN JS [SECTION 04 SLIDER 01 — کاروسل مبلمان]:', e); }

/* ==========================================================
}
