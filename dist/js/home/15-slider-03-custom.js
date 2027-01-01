HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 14 SLIDER 03 / CUSTOM PRODUCTS
   ========================================================== */
try {
$(function(){
    $('#customCarousel').owlCarousel(
        {rtl:document.documentElement.dir==='rtl',loop:true,center:true,margin:22,
            nav:true,dots:false,autoplay:true,autoplayTimeout:3200,
            autoplayHoverPause:true,smartSpeed:1100,dragEndSpeed:900,
            responsive:{0:{items:1.1},600:{items:2},900:{items:3}}});
});
} catch (e) { console.error('MERGEN JS [SECTION 14 SLIDER 03 / CUSTOM PRODUCTS]:', e); }
});
