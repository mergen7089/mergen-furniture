// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeShoppingGuide() {
   SECTION 12 SHOPPING GUIDE — پنل راهنما
   ========================================================== */
try {
const guide=document.getElementById('guide');
    document.getElementById('guideOpen').onclick=()=>guide.classList.add('open');
    document.getElementById('guideClose').onclick=()=>guide.classList.remove('open');
    guide.addEventListener('click',e=>{if(e.target===guide)guide.classList.remove('open')});
} catch (e) { console.error('MERGEN JS [SECTION 12 SHOPPING GUIDE — پنل راهنما]:', e); }

/* ==========================================================
}
