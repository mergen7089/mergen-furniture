HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 14 SLIDER 03 / CUSTOM PRODUCTS
   ========================================================== */
try {
$(function(){
    $('#customCarousel').owlCarousel(
        {rtl:document.documentElement.dir==='rtl',loop:true,center:true,margin:22,
            nav:true,dots:false,autoplay:true,autoplayTimeout:4500,
            autoplayHoverPause:true,smartSpeed:1700,dragEndSpeed:1200,
            responsive:{0:{items:1.1},600:{items:2},900:{items:3}}});
    /* عکس‌ها از قبل بارگذاری و آماده‌ی رسم شوند؛ decoding=async کارت تازه‌وارد را یک لحظه خالی نشان می‌داد */
    const box = document.getElementById('customCarousel');
    new IntersectionObserver((e, o) => {
        if (!e[0].isIntersecting) return;
        box.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; img.decoding = 'sync'; img.decode().catch(() => {}); });
        o.disconnect();
    }, { rootMargin: '1200px' }).observe(box);
});
} catch (e) { console.error('MERGEN JS [SECTION 14 SLIDER 03 / CUSTOM PRODUCTS]:', e); }
});
