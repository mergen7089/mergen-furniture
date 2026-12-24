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
    document.querySelectorAll('[data-theme-set]').forEach(btn=>btn.addEventListener('click',()=>setTheme(btn.dataset.themeSet)));
    const sticky=document.getElementById('sticky');
    window.addEventListener('scroll',()=>{sticky.classList.toggle('show',scrollY>150);
    document.getElementById('backTop').classList.toggle('show',scrollY>650)},{passive:true});
    const mega=document.getElementById('megaMenu'),
    overlay=document.getElementById('megaOverlay'),
    megaButtons=[...document.querySelectorAll('.mega-nav')];
    const megaData={
    products:['MERGEN INTERIOR / COLLECTION','طراحی برای<br>زندگی متفاوت',
    ['مبلمان','مبل راحتی','مبل مدرن','صندلی','میز جلو مبلی'],
    ['اتاق خواب','سرویس خواب','تخت و دراور','کمد دیواری','کلوزت روم'],
    ['دکوراسیون','کابینت','TV Wall','دکور فروشگاه','طراحی داخلی']]
    ,living:['COLLECTION / 01','Living<br>Collection',
    ['مجموعه‌ها','مبل مدرن','مبل مینیمال','مبل راحتی'],
    ['تکمیل فضا','میز جلو مبلی','کنسول','میز عسلی'],
    ['خدمات','طراحی سفارشی','اجرای پروژه','مشاوره']]
    ,bedroom:['COLLECTION / 02','Bedroom<br>Collection',
    ['محصولات','تخت خواب','سرویس کامل','میز آرایش'],
    ['فضا','کمد دیواری','کلوزت روم','دراور'],
    ['سفارش','طراحی اختصاصی','مشاوره','اندازه‌گیری']]
    ,tables:['COLLECTION / 03','Tables<br>& Chairs',
    ['میزها','میز ناهارخوری','میز مدیریت','میز کامپیوتر'],
    ['میزهای کوچک','جلو مبلی','میز عسلی','کنسول'],
    ['صندلی','صندلی ناهارخوری','صندلی اداری','صندلی سفارشی']]
    ,interior:['INTERIOR DESIGN','Architecture<br>of Living',
    ['فضای داخلی','کابینت','TV Wall','دکور فروشگاه'],
    ['چوب و کف','درب چوبی','پارکت','قرنیز و روکوب'],
    ['پروژه','طراحی داخلی','اجرای کامل','پروژه تجاری']]
    };function renderMega(key){const d=megaData[key]||megaData.products;document.getElementById('megaKicker').innerHTML=d[0];
    document.getElementById('megaTitle').innerHTML=d[1];
    ['megaCol1','megaCol2','megaCol3','megaCol4'].forEach((id,n)=>{const col=document.getElementById(id).parentElement;if(!d[n+2]){col.style.display='none';return}col.style.display='';document.getElementById(id+'Title').textContent=d[n+2][0];
    document.getElementById(id).innerHTML=d[n+2].slice(1).map(x=>`<a href="${HOME_URL}#${key==='bedroom'?'layers':key==='interior'?'slider02':'slider01'}">${x}</a>`).join('')})}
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
        clearTimeout(megaTimer);mega.classList.remove('open','swapping');overlay.classList.remove('open');
        megaKey=null;setActive(null);
    }
    const scheduleOpen=key=>{clearTimeout(megaTimer);megaTimer=setTimeout(()=>openMega(key),mega.classList.contains('open')?0:80)};
    const scheduleClose=()=>{clearTimeout(megaTimer);megaTimer=setTimeout(closeMega,200)};
    megaButtons.forEach(b=>{
        b.addEventListener('mouseenter',()=>scheduleOpen(b.dataset.mega));
        b.addEventListener('mouseleave',scheduleClose);
        b.addEventListener('click',e=>{e.stopPropagation();openMega(b.dataset.mega)});
    });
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

    /* ---- دکمه‌ی زبان FA / EN (فعلاً فقط وضعیت را نگه می‌دارد؛ ترجمه بعداً اضافه می‌شود) ---- */
    const langBtns=[...document.querySelectorAll('.lang-toggle')];
    let lang='fa';try{lang=localStorage.getItem('mergen-lang')||'fa'}catch(e){}
    const applyLang=l=>{html.dataset.lang=l;langBtns.forEach(b=>{const t=b.querySelector('.lang-label');if(t)t.textContent=l==='fa'?'EN':'FA';b.title=l==='fa'?'English':'فارسی'})};
    applyLang(lang);
    langBtns.forEach(b=>b.addEventListener('click',()=>{lang=lang==='fa'?'en':'fa';try{localStorage.setItem('mergen-lang',lang)}catch(e){};applyLang(lang)}));

    /* بازگشت به بالا (backTop) */
    document.getElementById('backTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});

    /* هایلایت لینک فعال در section-nav هنگام اسکرول */
    const links=[...document.querySelectorAll('.section-nav a')],targets=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55%'});targets.forEach(x=>io.observe(x));
} catch (e) { console.error('MERGEN JS [SECTION 01 HEADER — دارک‌مود، هدر استیکی، مگامنو، ناوبری بخش‌ها، بازگشت به بالا]:', e); }
});
