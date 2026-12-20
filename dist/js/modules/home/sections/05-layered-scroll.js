// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeLayeredScroll() {
   SECTION 03 LAYERED SCROLL
   ========================================================== */
try {
const layers=[...document.querySelectorAll('[data-layer]')];
function updateLayers(){const vh=innerHeight;
    layers.forEach((s,i)=>{const next=layers[i+1];
        const r=s.getBoundingClientRect();
        let p=next?Math.max(0,Math.min(1,(vh-next.getBoundingClientRect().top)/vh)):0;
        let outgoing=p>0&&p<1;s.style.transform=`scale(${1-p*.055})`;
        s.style.opacity=1-p*.88;
        s.style.filter=`blur(${p*2.8}px)`;
        s.classList.toggle('outgoing',outgoing);
        s.classList.toggle('is-current',p<.05);
        const bg=s.querySelector('.layer-bg');
        if(bg)bg.style.transform=`scale(${1.04+p*.08}) translateY(${-p*2}%)`})}
        addEventListener('scroll',updateLayers,{passive:true});
        addEventListener('resize',updateLayers);updateLayers();
{
  const layers=document.querySelectorAll('#layers .layer-section');
if(layers.length){
  const updateLayers=()=>{
    const center=innerHeight*.5;
    layers.forEach(el=>{
      const r=el.getBoundingClientRect();
      const active=r.top<=center && r.bottom>=center;
      el.classList.toggle('is-active',active);
    });
  };
  addEventListener('scroll',updateLayers,{passive:true});
  addEventListener('resize',updateLayers);
  updateLayers();
}
}
} catch (e) { console.error('MERGEN JS [SECTION 03 LAYERED SCROLL]:', e); }

/* ==========================================================
}
