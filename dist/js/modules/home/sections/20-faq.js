// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeFaq() {
/* ==========================================================
   SECTION 17 FAQ
   ========================================================== */
try {
document.querySelectorAll('.faq-q').
forEach(q=>q.onclick=()=>
{const item=q.parentElement;document.querySelectorAll('.faq-item').
forEach(x=>{if(x!==item)x.classList.remove('open')});
item.classList.toggle('open')});
} catch (e) { console.error('MERGEN JS [SECTION 17 FAQ]:', e); }

}
