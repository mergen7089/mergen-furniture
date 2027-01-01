HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 04 SLIDER 01 — کاروسل مبلمان
   ========================================================== */
try {
$(function(){
    /* کلاس «وسط» روی همه‌ی کپی‌های همان کارت می‌نشیند؛ وقتی loop از ۶ به ۱ جابه‌جا می‌شود، کپی از قبل بزرگ است و پرش دیده نمی‌شود */
    const mark=e=>{const all=$('#furnitureCarousel .owl-item'),name=all.eq(e.item.index).find('h3').text();all.each(function(){this.classList.toggle('mg-on',$(this).find('h3').text()===name)})};
    $('#furnitureCarousel').on('initialized.owl.carousel changed.owl.carousel',e=>{if(e.item&&e.item.index!=null)mark(e.property&&e.property.name==='position'?{item:{index:e.property.value}}:e)}).owlCarousel({rtl:document.documentElement.dir==='rtl',loop:true,center:true,margin:20,nav:true,dots:false,autoplay:true,autoplayTimeout:5000,autoplayHoverPause:true,smartSpeed:1800,dragEndSpeed:1200,responsive:{0:{items:1},600:{items:2},900:{items:3}}});
});
} catch (e) { console.error('MERGEN JS [SECTION 04 SLIDER 01 — کاروسل مبلمان]:', e); }
});
