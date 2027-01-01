HOME_SECTIONS.push(function () {
/* SECTION 09 CONTACT / SOCIALS — بدون جاوااسکریپت اختصاصی */

/* ==========================================================
   SECTION 10 COLLECTION SHOWCASE
   ========================================================== */
try {
const vcCollections=[
    {number:'01',title:'جاکفشی',english:'ENTRYWAY COLLECTION',description:'جاکفشی‌های مدرن و سفارشی برای ورودی مرتب و چشم‌نواز، متناسب با فضای شما.',image:'./img/console.webp'},
    {number:'02',title:'کاور رادیاتور',english:'LIVING COLLECTION',description:'کاور رادیاتوز مدرن و لوکس برای ایجاد فضایی متفاوت، گرم و ماندگار.',image:'./img/coverradiator.webp'},
    {number:'03',title:'میز و صندلی',english:'DINING COLLECTION',description:'میزهای غذاخوری، مدیریتی و سفارشی با تمرکز بر فرم، متریال و جزئیات.',image:'./img/chair.jpg'},
    {number:'04',title:'کمد لباس',english:'CONSOLE COLLECTION',description:'کمد های لباس مینیمال و خاص برای کامل کردن هویت بصری فضای داخلی.',image:'./img/wardrobe.jpeg'},
    {number:'05',title:'کتابخانه',english:'INTERIOR DESIGN',description:'از ایده تا اجرا؛ طراحی فضاهای مسکونی و تجاری با نگاه یکپارچه.',image:'./img/library.jpeg'},
    {number:'06',title:'استند',english:'STAND COLLECTION',description:'استندهای سفارشی برای چیدن دکور، گلدان و وسایل دوست‌داشتنی شما.',image:'./img/sidetable.jpg'}
    ];
    let currentIndex=0;
    const hero=document.getElementById('heroImage'),ghost=document.createElement('div');
    ghost.className='absolute inset-0 bg-cover bg-center pointer-events-none';ghost.style.opacity='0';hero.after(ghost);
    const loaded=vcCollections.map((c)=>{const i=new Image();i.src=c.image;return i.decode().catch(()=>{})});
    function selectCollection(index){if(index===currentIndex)return;currentIndex=index;const item=vcCollections[index],content=document.getElementById('heroContent');
    content.style.opacity='0';content.style.transform='translateY(25px)';
    Promise.all([loaded[index],new Promise((r)=>setTimeout(r,300))]).then(()=>{if(currentIndex!==index)return;
        ghost.style.transition='none';ghost.style.backgroundImage=hero.style.backgroundImage;ghost.style.opacity='1';
        hero.style.backgroundImage=`url("${item.image}")`;
        requestAnimationFrame(()=>requestAnimationFrame(()=>{ghost.style.transition='opacity .8s ease';ghost.style.opacity='0'}));
        document.getElementById('title').innerText=item.title;document.getElementById('english').innerText=item.english;document.getElementById('description').innerText=item.description;document.getElementById('largeNumber').innerText=item.number;
        document.querySelectorAll('#collection .collection').forEach(btn=>btn.classList.toggle('active',+btn.dataset.index===index));
        document.getElementById('counter').innerText=`${item.number} / 0${vcCollections.length}`;document.getElementById('imageProgress').style.width=`${((index+1)/vcCollections.length)*100}%`;document.getElementById('verticalProgress').style.height=`${((index+1)/vcCollections.length)*100}%`;
        content.style.opacity='1';content.style.transform='translateY(0)'})}
    document.getElementById('heroImage').style.backgroundImage=`url("${vcCollections[0].image}")`;
    document.querySelectorAll('#collection .collection').forEach(btn=>{const i=+btn.dataset.index;btn.addEventListener('mouseenter',()=>selectCollection(i));btn.addEventListener('click',()=>selectCollection(i))});
    let autoPlay=setInterval(()=>selectCollection((currentIndex+1)%vcCollections.length),7000);const collectionHero=document.getElementById('hero');collectionHero.addEventListener('mouseenter',()=>clearInterval(autoPlay));collectionHero.addEventListener('mouseleave',()=>{clearInterval(autoPlay);autoPlay=setInterval(()=>selectCollection((currentIndex+1)%vcCollections.length),7000)});
} catch (e) { console.error('MERGEN JS [SECTION 10 COLLECTION SHOWCASE]:', e); }
});
