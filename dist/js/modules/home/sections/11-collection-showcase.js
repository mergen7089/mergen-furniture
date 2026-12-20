// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeCollectionShowcase() {
/* SECTION 09 CONTACT / SOCIALS — بدون جاوااسکریپت اختصاصی */

/* ==========================================================
   SECTION 10 COLLECTION SHOWCASE
   ========================================================== */
try {
const vcCollections=[
    {number:'01',title:'کنسول',english:'BEDROOM COLLECTION',description:'طراحی و اجرای انواع کنسول های مدرن و سفارشی با جزئیات دقیق، متناسب با فضای شما.',image:'./img/console.webp'},
    {number:'02',title:'کاور رادیاتور',english:'LIVING COLLECTION',description:'کاور رادیاتوز مدرن و لوکس برای ایجاد فضایی متفاوت، گرم و ماندگار.',image:'./img/coverradiator.webp'},
    {number:'03',title:'میز و صندلی',english:'DINING COLLECTION',description:'میزهای غذاخوری، مدیریتی و سفارشی با تمرکز بر فرم، متریال و جزئیات.',image:'./img/chair.jpg'},
    {number:'04',title:'کمد لباس',english:'CONSOLE COLLECTION',description:'کمد های لباس مینیمال و خاص برای کامل کردن هویت بصری فضای داخلی.',image:'./img/wardrobe.jpeg'},
    {number:'05',title:'کتابخانه',english:'INTERIOR DESIGN',description:'از ایده تا اجرا؛ طراحی فضاهای مسکونی و تجاری با نگاه یکپارچه.',image:'./img/library.jpeg'}
    ];
    let currentIndex=0,changing=false;
    function selectCollection(index){if(index===currentIndex&&!changing)return;currentIndex=index;changing=true;const item=vcCollections[index],content=document.getElementById('heroContent'),image=document.getElementById('heroImage');content.style.opacity='0';content.style.transform='translateY(25px)';image.style.opacity='0';image.style.transform='scale(1.08)';setTimeout(()=>{document.getElementById('title').innerText=item.title;document.getElementById('english').innerText=item.english;document.getElementById('description').innerText=item.description;document.getElementById('largeNumber').innerText=item.number;image.style.backgroundImage=`url("${item.image}")`;document.querySelectorAll('#collection .collection').forEach(btn=>btn.classList.remove('active'));const btn=document.querySelector(`#collection .collection[data-index="${index}"]`);if(btn)btn.classList.add('active');document.getElementById('counter').innerText=`${item.number} / 05`;document.getElementById('imageProgress').style.width=`${((index+1)/vcCollections.length)*100}%`;document.getElementById('verticalProgress').style.height=`${((index+1)/vcCollections.length)*100}%`;setTimeout(()=>{image.style.opacity='1';image.style.transform='scale(1)';content.style.opacity='1';content.style.transform='translateY(0)';changing=false},100)},350)}
    document.getElementById('heroImage').style.backgroundImage=`url("${vcCollections[0].image}")`;
    document.querySelectorAll('#collection .collection').forEach(btn=>{const i=+btn.dataset.index;btn.addEventListener('mouseenter',()=>selectCollection(i));btn.addEventListener('click',()=>selectCollection(i))});
    let autoPlay=setInterval(()=>selectCollection((currentIndex+1)%vcCollections.length),7000);const collectionHero=document.getElementById('hero');collectionHero.addEventListener('mouseenter',()=>clearInterval(autoPlay));collectionHero.addEventListener('mouseleave',()=>{clearInterval(autoPlay);autoPlay=setInterval(()=>selectCollection((currentIndex+1)%vcCollections.length),7000)});
} catch (e) { console.error('MERGEN JS [SECTION 10 COLLECTION SHOWCASE]:', e); }

}
