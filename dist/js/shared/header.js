SHARED.push(function () {
/* ==========================================================
   SECTION 01 HEADER — دارک‌مود، هدر استیکی، مگامنو، ناوبری بخش‌ها، بازگشت به بالا
   ========================================================== */
try {
/* کلاس dark همین الان توسط اسکریپت داخل <head> تنظیم شده (برای جلوگیری از فلش رنگی).
       پیش‌فرض سایت تم تاریکه؛ فقط وقتی کاربر قبلاً «روشن» رو انتخاب کرده، تاریک نیست. */
    const html=document.documentElement;
    /* دکمه‌ی تم: دو آیکون ماه (تاریک) و خورشید (روشن) — هر کدام مستقیم همان تم را ست می‌کند */
    /* بعضی صفحه‌ها (footer-links) تم را با data-theme هم می‌خوانند؛ هم‌گامش نگه می‌داریم */
    const setTheme=t=>{html.classList.toggle('dark',t==='dark');
     if(html.hasAttribute('data-theme'))html.dataset.theme=t;
     try{localStorage.setItem('mergen-theme',t);}catch(e){}};
    if(html.hasAttribute('data-theme'))html.dataset.theme=html.classList.contains('dark')?'dark':'light';
    /* دکمه‌ی پشتیبانی (روی همه‌ی صفحه‌ها): باز و بسته شدن پنل */
    const supBtn=document.getElementById('supportButton'),supPanel=document.getElementById('supportPanel'),supClose=document.getElementById('supportClose');
    const supToggle=v=>{if(!supPanel)return;supPanel.classList.toggle('open',v);supPanel.setAttribute('aria-hidden',String(!v));};
    if(supBtn&&supPanel&&!document.getElementById('materialsClose')){
     supBtn.addEventListener('click',()=>supToggle(!supPanel.classList.contains('open')));
     supClose&&supClose.addEventListener('click',()=>supToggle(false));
     document.addEventListener('click',e=>{if(supPanel.classList.contains('open')&&!supPanel.contains(e.target)&&!supBtn.contains(e.target))supToggle(false);});}
    document.getElementById('supportForm')?.addEventListener('submit',async e=>{
     e.preventDefault();const f=e.target,b=f.querySelector('button'),out=f.querySelector('p');b.disabled=true;out.textContent='';
     try{await mgApi('message',{phone:f.phone.value,message:f.message.value});f.reset();out.textContent=mgEN?'Sent — we will call you.':'پیام رسید؛ با شما تماس می‌گیریم.';}
     catch(err){out.textContent=err.message;}
     b.disabled=false;});
    document.querySelectorAll('[data-theme-set]').forEach(btn=>btn.addEventListener('click',()=>setTheme(btn.dataset.themeSet)));
    const sticky=document.getElementById('sticky');
    /* هدر چسبان: موقع اسکرول همراه صفحه بیرون می‌رود و وقتی ایستادی نرم از بالا برمی‌گردد */
    let hdrFrom=null,hdrTimer,lastY=scrollY;
    const hide=()=>{sticky.style.transition='none';sticky.classList.remove('show');sticky.style.transform='';hdrFrom=null;};
    window.addEventListener('scroll',()=>{
        document.getElementById('backTop').classList.toggle('show',scrollY>650);
        if(sticky.classList.contains('show')){
            if(scrollY<=2)hide();                                   /* رسیدیم بالای صفحه: هدر اصلی همان‌جاست */
            else if(scrollY>lastY){                                 /* فقط اسکرول رو به پایین هدر را با خودش می‌برد */
                if(hdrFrom===null)hdrFrom=lastY;
                const h=sticky.offsetHeight,d=Math.min(h,scrollY-hdrFrom);
                sticky.style.transition='none';sticky.style.transform=`translateY(${-d}px)`;
                if(d>=h)hide();
            }else if(hdrFrom!==null){                               /* برگشت رو به بالا: کامل و ثابت */
                hdrFrom=null;sticky.style.transition='transform .6s cubic-bezier(.22,1,.36,1)';sticky.style.transform='none';
            }
        }
        lastY=scrollY;
        clearTimeout(hdrTimer);
        hdrTimer=setTimeout(()=>{
            hdrFrom=null;if(scrollY<=150)return;
            sticky.style.transition='transform 1.2s cubic-bezier(.22,1,.36,1)';
            sticky.classList.add('show');sticky.style.transform='none';
        },350);
    },{passive:true});
    const mega=document.getElementById('megaMenu'),
    overlay=document.getElementById('megaOverlay'),
    megaButtons=[...document.querySelectorAll('.mega-nav')];
    /* هر گزینه: 'عنوان|آدرس'. بدون آدرس یعنی کار سفارشی (custom-order.html) */
    const megaData={
    products:['COLLECTION / DINING','Dining<br>Collection',
    ['مدل','مدرن|cat=dining&style=modern','مینیمال|cat=dining&style=minimal','کلاسیک|cat=dining&style=classic'],
    ['میز','میز ۴ نفره|cat=dining','میز ۶ نفره|cat=dining','میز ۸ نفره|cat=dining','میز ۱۰ نفره|cat=dining','میز ۱۲ نفره|cat=dining'],
    ['صندلی','صندلی ناهارخوری|cat=chair']]
    ,living:['COLLECTION / 01','Living<br>Collection',
    ['مدل','مدرن|cat=sofa&style=modern','مینیمال|cat=sofa&style=minimal','کلاسیک|cat=sofa&style=classic'],
    ['مبل','مبل ۳ نفره|cat=sofa','مبل ۲ نفره|cat=sofa','مبل ۱ نفره|cat=sofa'],
    ['میز','میز جلومبلی|cat=coffee','میز عسلی|cat=side']]
    ,bedroom:['COLLECTION / 02','Bedroom<br>Collection',
    ['دونفره','تخت ۱۶۰|cat=bedroom','تخت ۱۸۰|cat=bedroom','تخت ۲۰۰|cat=bedroom'],
    ['نوجوان','تخت ۹۰|cat=teen','تخت ۱۲۰|cat=teen'],
    ['قطعات سرویس','میز آرایش|cat=bedroom','صندلی|cat=bedroom','پاتختی|cat=bedroom','پاف|cat=bedroom','قاب آینه|cat=bedroom','آینه قدی|cat=bedroom','دراور|cat=bedroom','تشک طبی فنری|cat=bedroom','تشک فنری|cat=bedroom']]
    ,baby:['COLLECTION / NURSERY','Baby<br>Collection',
    ['سرویس نوزاد','کمد|cat=baby','کمد ویترین|cat=baby','دراور|cat=baby','تخت|cat=baby','شلف|cat=baby'],
    ['بیشتر','اتاق کودک|baby-collection.html']]
    ,tables:['COLLECTION / 03','Tables',
    ['انواع میز','میز ال‌سی‌دی|cat=tv','میز جلومبلی|cat=coffee','میز آرایش|cat=vanity','میز مدیریت|cat=manager','میز تحریر|cat=writing','میز کامپیوتر|cat=computer'],
    ['میزهای دیگر','میز پیشخوان|cat=counter','میز لپ‌تاپ|cat=laptop','میز تلفن|cat=phone','میز عسلی|cat=side','میز بار|cat=bar']]
    ,interior:['MORE PRODUCTS','Architecture<br>of Living',
    ['کنسول و استند','کنسول|cat=console','جاکفشی|cat=shoe','دراور','کمد لباس|cat=wardrobe','کاور رادیاتور|cat=radiator','استند','صندلی چوبی|cat=woodchair','کتابخانه|cat=bookcase'],
    ['دکور و روشنایی','شلف','ساعت','آباژور'],
    ['چوب و دیوار','کتیبه','روکوب','قرنیز','درب چوبی','پارکت'],
    ['ظروف و پروژه','ظروف چوبی','طراحی داخلی','اجرای کامل','پروژه تجاری']]
    };function renderMega(key){const d=megaData[key]||megaData.products;document.getElementById('megaKicker').innerHTML=d[0];
    document.getElementById('megaTitle').innerHTML=d[1];
    ['megaCol1','megaCol2','megaCol3','megaCol4'].forEach((id,n)=>{const col=document.getElementById(id).parentElement;if(!d[n+2]){col.style.display='none';return}col.style.display='';document.getElementById(id+'Title').textContent=d[n+2][0];
    document.getElementById(id).innerHTML=d[n+2].slice(1).map(x=>{const[t,q]=x.split('|');return `<a href="${!q?'custom-order.html':q.endsWith('.html')?q:'catalog.html?'+q}">${t}</a>`}).join('')})}
    /* ---- مگامنو: هاور روان (تأخیر کوتاه برای جلوگیری از پرش) + تعویض نرم محتوا ---- */
    let megaTimer=null,megaKey=null;
    const setActive=k=>megaButtons.forEach(b=>b.classList.toggle('active',b.dataset.mega===k));
    function openMega(key){
        clearTimeout(megaTimer);
        if(mega.classList.contains('open')){
            if(megaKey===key)return;
            mega.classList.add('swapping');                       /* ستون‌ها نرم محو می‌شوند */
            setTimeout(()=>{renderMega(key);mega.classList.remove('swapping')},150);
        }else{
            renderMega(key);mega.classList.add('open');overlay.classList.add('open');
        }
        megaKey=key;setActive(key);
    }
    function closeMega(){
        clearTimeout(megaTimer);mega.classList.remove('open','swapping','from-sticky');overlay.classList.remove('open');
        megaKey=null;setActive(null);
    }
    const scheduleOpen=key=>{clearTimeout(megaTimer);megaTimer=setTimeout(()=>openMega(key),mega.classList.contains('open')?0:80)};
    const scheduleClose=()=>{clearTimeout(megaTimer);megaTimer=setTimeout(closeMega,200)};
    megaButtons.forEach(b=>{
        b.addEventListener('mouseenter',()=>scheduleOpen(b.dataset.mega));
        b.addEventListener('mouseleave',scheduleClose);
        b.addEventListener('click',e=>{e.stopPropagation();openMega(b.dataset.mega)});
    });
    /* هدر چسبان هم همان مگامنو را زیر خودش باز می‌کند (کلیک روی لینک مثل قبل به کاتالوگ می‌رود) */
    sticky.querySelectorAll('[data-mega]').forEach(a=>{
        a.addEventListener('mouseenter',()=>{mega.classList.add('from-sticky');scheduleOpen(a.dataset.mega)});
        a.addEventListener('mouseleave',scheduleClose);
    });
    megaButtons.forEach(b=>b.addEventListener('mouseenter',()=>mega.classList.remove('from-sticky')));
    addEventListener('scroll',()=>{if(mega.classList.contains('from-sticky'))closeMega()},{passive:true});
    mega.addEventListener('mouseenter',()=>clearTimeout(megaTimer));
    mega.addEventListener('mouseleave',scheduleClose);
    overlay.addEventListener('click',closeMega);

    /* ---- منوی کناری (دکمه‌ی همبرگری سه‌خطی هدر؛ در موبایل هم دکمه‌ی mobileToggle) ---- */
    const side=document.getElementById('sideMenu'),sideOv=document.getElementById('sideOverlay');
    function openSide(){closeMega();side.classList.add('open');sideOv.classList.add('open');side.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden'}
    function closeSide(){side.classList.remove('open');sideOv.classList.remove('open');side.setAttribute('aria-hidden','true');document.documentElement.style.overflow=''}
    const toggleSide=()=>side.classList.contains('open')?closeSide():openSide();
    document.getElementById('menuButton').addEventListener('click',toggleSide);
    document.getElementById('mobileToggle').addEventListener('click',toggleSide);
    document.getElementById('sideClose').addEventListener('click',closeSide);
    sideOv.addEventListener('click',closeSide);
    side.querySelectorAll('nav a, .side-cta').forEach(a=>a.addEventListener('click',closeSide));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();closeSide()}});

    /* ---- دکمه‌ی زبان: همین صفحه در زبان دیگر ( cart.html ↔ en/cart.html ) ---- */
    const file=location.pathname.split('/').pop();
    const other=()=>(mgEN?'':'en/')+(file.includes('.')?file:'index.html')+location.search+location.hash;
    document.querySelectorAll('.lang-toggle').forEach(b=>{b.title=mgEN?'فارسی':'English';b.addEventListener('click',()=>{location.href=other()})});

    /* بازگشت به بالا (backTop) */
    document.getElementById('backTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});

    /* هایلایت لینک فعال در section-nav هنگام اسکرول */
    const links=[...document.querySelectorAll('.section-nav a')],targets=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55%'});targets.forEach(x=>io.observe(x));
} catch (e) { console.error('MERGEN JS [SECTION 01 HEADER — دارک‌مود، هدر استیکی، مگامنو، ناوبری بخش‌ها، بازگشت به بالا]:', e); }
});

/* ---- توقف اسکرول رو به پایین: اگر بیشتر صفحه هنوز همان سکشن است، انتهایش به پایین صفحه می‌چسبد ---- */
SHARED.push(function () {
    if (!matchMedia('(min-width:1024px) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    let last = scrollY, down = false, held = false, timer, done;
    /* در صفحه‌ی اصلی همان موتور اسکرول نرم حرکت می‌دهد تا دو حرکت با هم نجنگند */
    const move = (d) => window.mgLenis ? mgLenis.scrollTo(scrollY + d, { duration: .9 }) : scrollBy({ top: d, behavior: 'smooth' });
    const snap = () => {
        if (!byUser || held || !down || document.documentElement.style.overflow === 'hidden') return;
        // اگر از سکشنِ چسبیده باز رو به پایین برود، سکشن بعدی زیر هدر می‌آید؛ پس گیر نمی‌کند
        if (done && done.getBoundingClientRect().bottom > innerHeight + 2) done = null;
        for (const s of document.querySelectorAll('section')) {
            const r = s.getBoundingClientRect(), gap = innerHeight - r.bottom;
            if (r.height >= innerHeight * (window.mgLenis ? .45 : .7) && gap > 2 && gap < innerHeight / 2) { const again = s === done; done = s; move(again ? r.bottom - document.getElementById('sticky').offsetHeight : -gap); return; }
        }
    };
    /* فقط بعد از اسکرول خود کاربر؛ تا حرکت دکمه‌ها (مثلاً رفتن به نقشه) وسط راه قطع نشود */
    let byUser = false;
    for (const e of ['wheel', 'keydown']) addEventListener(e, () => { byUser = true; }, { passive: true });
    addEventListener('click', () => { byUser = false; });
    const later = () => { clearTimeout(timer); timer = setTimeout(snap, 220); };
    addEventListener('scroll', () => { if (scrollY !== last) down = scrollY > last; last = scrollY; later(); }, { passive: true });
    addEventListener('pointerdown', () => { held = true; });
    addEventListener('pointerup', () => { held = false; later(); });
});

/* ---- ماوس با خودش کمی نور دارد (همه‌ی صفحه‌ها) ---- */
SHARED.push(function () {
    if (!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    const glow = document.body.appendChild(Object.assign(document.createElement('i'), { className: 'mg-glow' }));
    glow.setAttribute('aria-hidden', 'true');
    addEventListener('pointermove', (e) => { glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; glow.style.opacity = 1; }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { glow.style.opacity = 0; });
});
