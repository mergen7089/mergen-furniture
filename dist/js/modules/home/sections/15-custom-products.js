// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeCustomProducts() {
/* ==========================================================
   SECTION 14 SLIDER 03 / CUSTOM PRODUCTS
   ========================================================== */
try {
$(function(){
    $('#customCarousel').owlCarousel(
        {rtl:true,loop:true,center:true,margin:22,
            nav:true,dots:false,autoplay:true,autoplayTimeout:3200,
            autoplayHoverPause:true,smartSpeed:750,
            responsive:{0:{items:1.1},600:{items:2},900:{items:3}}});
});
} catch (e) { console.error('MERGEN JS [SECTION 14 SLIDER 03 / CUSTOM PRODUCTS]:', e); }
}
