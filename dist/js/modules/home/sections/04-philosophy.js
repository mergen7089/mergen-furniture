// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomePhilosophy() {
   SECTION 02 PHILOSOPHY
   ========================================================== */
try {
const phil=document.querySelector('.mg-philosophy');
if(phil){const io=new IntersectionObserver(es=>es.forEach(e=>phil.classList.toggle('is-active',e.isIntersecting)),
{threshold:.28});io.observe(phil);}
} catch (e) { console.error('MERGEN JS [SECTION 02 PHILOSOPHY]:', e); }

/* ==========================================================
}
