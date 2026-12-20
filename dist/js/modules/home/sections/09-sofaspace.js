// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeSofaspace() {
/* ==========================================================
   SECTION 07 SOFASPACE
   ========================================================== */
try {
  const ms=document.querySelector('#material-space');
  const msStages=ms?[...ms.querySelectorAll('.mg-ms-stage')]:[];
  const msImage=ms?.querySelector('.mg-ms-image');
  const msProgress=ms?.querySelector('.mg-ms-progress i');
  const msImages=['./img/mobl7.png','./img/mobl8.png','./img/mobl9.png','./img/mobl10.png','./img/mobl11.png','./img/mobl12.png'];
  if(ms&&msStages.length){
    const updateMS=()=>{
      const rect=ms.getBoundingClientRect();
      const max=Math.max(ms.offsetHeight-innerHeight,1);
      const pct=Math.max(0,Math.min(1,(-rect.top)/max));
      const idx=Math.min(msStages.length-1,Math.floor(pct*msStages.length));
      msStages.forEach((el,i)=>el.classList.toggle('is-active',i===idx));
      if(msImage){msImage.style.backgroundImage='url("'+msImages[idx]+'")';msImage.style.transform='scale('+(1.02+pct*.06)+')';}
      if(msProgress)msProgress.style.width=(pct*100)+'%';
    };
    addEventListener('scroll',updateMS,{passive:true});addEventListener('resize',updateMS);
    updateMS();
  }
} catch (e) { console.error('MERGEN JS [SECTION 07 SOFASPACE]:', e); }

}
