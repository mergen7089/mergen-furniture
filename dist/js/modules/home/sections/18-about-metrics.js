// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeAboutMetrics() {
/* ==========================================================
   SECTION 16 ABOUT / BRAND STORY — animated metrics
   ========================================================== */
try {
(function(){
    const metrics=document.querySelector('#brandMetrics');
    if(!metrics)return;
    const counters=[...metrics.querySelectorAll('.about-metric')];
    let started=false;
    function animateMetrics(){
        if(started)return;
        started=true;
        counters.forEach(item=>{
            const target=Number(item.dataset.target||0);
            const suffix=item.dataset.suffix||'';
            const number=item.querySelector('.metric-number');
            const duration=1500;
            const start=performance.now();
            function frame(now){
                const p=Math.min((now-start)/duration,1);
                const eased=1-Math.pow(1-p,3);
                number.textContent=Math.floor(target*eased).toLocaleString('fa-IR')+suffix;
                if(p<1)requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
        });
    }
    const observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){
            animateMetrics();
            observer.disconnect();
        }
    },{threshold:.25});
    observer.observe(metrics);
})();
} catch (e) { console.error('MERGEN JS [SECTION 16 ABOUT / BRAND STORY — animated metrics]:', e); }

/* ==========================================================
}
