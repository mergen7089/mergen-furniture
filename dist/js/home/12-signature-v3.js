HOME_SECTIONS.push(function () {
/* ==========================================================
   SECTION 11 SIGNATURE V3 — کاروسل کارتی
   ========================================================== */
try {
const v3Products=[
    {title:'مدل اول',desc:'آرامش در جزئیات',img:'./img/dining1.jpg'},
    {title:'مدل دوم',desc:'راحتی در کنار زیبایی',img:'./img/dining2.jpg'},
    {title:'مدل سوم',desc:'ترکیب زیبایی و کارایی',img:'./img/dining3.jpg'},
    {title:'مدل چهارم',desc:'نظم با طراحی اختصاصی',img:'./img/dining4.jpg'},
    {title:'مدل پنجم',desc:'طراحی مدرن و ماندگار',img:'./img/dining5.jpg'},
    {title:'مدل ششم',desc:'فضایی که شبیه شماست',img:'./img/dining6.jpg'}

    ];
    const v3Carousel=document.getElementById('carousel'),v3Thumbs=document.getElementById('v3Thumbs');
    let v3Current=0,v3Animating=false,v3StartX=0,v3Dragging=false;const v3Cards=[];
    v3Products.forEach((p,i)=>{const c=document.createElement('article');
    c.className='card';c.innerHTML=`<img loading="lazy" decoding="async" src="${p.img}" alt="${p.title}">
    <div class="meta"><small>MERGEN /
    ${String(i+1).padStart(2,'0')}</small><strong>${p.title}</strong><span>${p.desc}</span></div>`;
    c.addEventListener('click',()=>{if(!v3Animating){const d=(i-v3Current+v3Products.length)%v3Products.length;
        if(d===0)return;if(d<=3)v3Go(d);else v3Go(d-v3Products.length)}});
        v3Carousel.appendChild(c);v3Cards.push(c);
        const t=document.createElement('button');
        t.className='thumb';t.innerHTML=`<img loading="lazy" decoding="async" src="${p.img}" alt="">`;
        t.addEventListener('click',()=>v3Select(i));v3Thumbs.appendChild(t)});
    function v3Wrap(n){return(n+v3Products.length)%v3Products.length}
    function v3Position(step){v3Cards.forEach((c,i)=>{const n=v3Products.length,d=(i-v3Current+n+3)%n-3;
        const wrap=c.dataset.d!==undefined&&d-c.dataset.d!==-step;   // از این سر به آن سر: بی‌حرکت جابه‌جا و بعد محو-به-پیدا
        if(wrap){c.style.transition='none';c.style.opacity='0'}
        c.dataset.d=d;
        c.className='card '+(d===0?'pos0':d===1?'pos1':d===2?'pos2':d===-1?'pos-1':d===-2?'pos-2':'posm3')+(d===0?' active':'');
        if(wrap){void c.offsetWidth;c.style.transition='';c.style.opacity=''}});
        const v3name=v3Products[v3Current].title;   // کلمه‌ی آخر رنگی
        document.getElementById('v3title').innerHTML=(mgEN?mgT(v3name):v3name).replace(/\S+$/,'<span class="mg-hl">$&</span>');
        document.getElementById('v3desc').textContent=v3Products[v3Current].desc;
        document.getElementById('v3counter').textContent=String(v3Current+1).padStart(2,'0');
        document.getElementById('v3progress').style.width=((v3Current+1)/v3Products.length*100)+'%';
        [...v3Thumbs.children].forEach((t,i)=>t.classList.toggle('active',i===v3Current))}
    function v3Select(i){let d=i-v3Current;if(d>v3Products.length/2)d-=v3Products.length;
    if(d<-v3Products.length/2)d+=v3Products.length;v3Go(d)}
    function v3Go(step){if(v3Animating||step===0)return;
        v3Animating=true;v3Current=v3Wrap(v3Current+step);
        v3Position(step);setTimeout(()=>v3Animating=false,1500)}
    document.getElementById('next').onclick=()=>v3Go(1);
    document.getElementById('prev').onclick=()=>v3Go(-1);window.addEventListener('keydown',
    e=>{if(e.key==='ArrowRight')v3Go(1);if(e.key==='ArrowLeft')v3Go(-1)});
    v3Carousel.addEventListener('pointerdown',e=>{v3Dragging=true;v3StartX=e.clientX;
        v3Carousel.setPointerCapture(e.pointerId);clearInterval(v3Timer)});v3Carousel.addEventListener('pointerup',
        e=>{if(!v3Dragging)return;v3Dragging=false;
            const dx=e.clientX-v3StartX;if(Math.abs(dx)>55)v3Go(dx<0?1:-1);
            restartV3Timer()});v3Carousel.addEventListener('pointercancel',()=>{v3Dragging=false;
                restartV3Timer()});v3Position();let v3Timer=setInterval(()=>v3Go(1),6500);
                function restartV3Timer(){clearInterval(v3Timer);
                    v3Timer=setInterval(()=>v3Go(1),6500)}['mouseenter','touchstart'].
                    forEach(ev=>v3Carousel.addEventListener(ev,()=>clearInterval(v3Timer)));
                    ['mouseleave','touchend'].forEach(ev=>v3Carousel.addEventListener(ev,restartV3Timer));
} catch (e) { console.error('MERGEN JS [SECTION 11 SIGNATURE V3 — کاروسل کارتی]:', e); }
});
