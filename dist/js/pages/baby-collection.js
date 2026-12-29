/* ----------------------------------------------------------------------------
   PAGE · BABY COLLECTION  —  فایل: baby-collection.html
   ---------------------------------------------------------------------------- */
PAGES['baby-collection'] = function () {
try {
const stages=[
{age:'۰ — ۲ سال',title:'اولین پناه',tag:'امنیت / آرامش / نظم',counter:'۰۱ / ۰۴',image:'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1800&q=85',description:'اولین اتاق باید آرام، امن و منظم باشد. همه‌چیز در دسترس والدین قرار می‌گیرد و فضای کودک برای استراحت و رشد آزاد می‌ماند.',pieces:['تخت نوزاد','کمد','دراور','میز تعویض']},
{age:'۲ — ۵ سال',title:'دنیای بازی',tag:'بازی / کشف / استقلال',counter:'۰۲ / ۰۴',image:'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=1800&q=85',description:'کودک حالا بیشتر حرکت می‌کند و دنیا را کشف می‌کند. فضای بازی، ذخیره‌سازی بیشتر و مبلمان در اندازه مناسب او به اتاق اضافه می‌شود.',pieces:['تخت کودک','کمد','دراور','میز کودک','صندلی کودک','شلف']},
{age:'۵ — ۸ سال',title:'دنیای یادگیری',tag:'تمرکز / خلاقیت / رشد',counter:'۰۳ / ۰۴',image:'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=1800&q=85',description:'وقت آن است که اتاق یک فضای واقعی برای یادگیری هم داشته باشد. میز مطالعه، کتابخانه و فضاهای سازمان‌یافته وارد سیستم می‌شوند.',pieces:['تخت','کمد','دراور','میز مطالعه','کتابخانه','شلف']},
{age:'۸ — ۱۲ سال',title:'اتاق خودش',tag:'شخصیت / انتخاب / هویت',counter:'۰۴ / ۰۴',image:'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85',description:'در این مرحله کودک دیگر فقط به یک اتاق نیاز ندارد؛ به یک فضای شخصی نیاز دارد. طراحی می‌تواند کاملاً با سلیقه، شخصیت و سبک زندگی او هماهنگ شود.',pieces:['تخت بزرگ‌تر','کمد','دراور','میز مطالعه','کتابخانه','فضای شخصی']}
];
const PIECE={'تخت نوزاد':'baby','تخت کودک':'kidbed','تخت':'kidbed','تخت بزرگ‌تر':'teen','کمد':'kidwardrobe','دراور':'kidchest','میز تعویض':'kidextra','میز کودک':'kidstudy','صندلی کودک':'kidextra','میز مطالعه':'kidstudy','شلف':'kidbookcase','کتابخانه':'kidbookcase','فضای شخصی':'kidextra'};
const buttons=document.querySelectorAll('[data-stage]'),roomImage=document.getElementById('roomImage'),roomAge=document.getElementById('roomAge'),roomTitle=document.getElementById('roomTitle'),roomTag=document.getElementById('roomTag'),roomDescription=document.getElementById('roomDescription'),roomPieces=document.getElementById('roomPieces'),stageCounter=document.getElementById('stageCounter'),heroImage=document.getElementById('heroImage'),heroCounter=document.getElementById('heroCounter'),heroAge=document.getElementById('heroAge'),heroStage=document.getElementById('heroStage');
let currentStage=0,autoTimer=null,heroTimer=null;
function renderStage(i,restart=true){currentStage=i;const s=stages[i];buttons.forEach((b,n)=>b.classList.toggle('active',n===i));roomImage.classList.add('switching');setTimeout(()=>{roomImage.src=s.image;roomAge.textContent=s.age;roomTitle.textContent=s.title;roomTag.textContent=s.tag;roomDescription.textContent=s.description;stageCounter.textContent=s.counter;roomPieces.innerHTML=s.pieces.map(p=>`<a class="baby-piece" href="${mgUrl('catalog.html?cat='+PIECE[p])}">${p}</a>`).join('');roomImage.classList.remove('switching')},300);if(restart)startAuto();}
function startAuto(){clearInterval(autoTimer);autoTimer=setInterval(()=>renderStage((currentStage+1)%stages.length,false),7000)}
function renderHero(i){const s=stages[i];heroImage.style.opacity='0';heroImage.style.filter='blur(4px)';setTimeout(()=>{heroImage.src=s.image;heroCounter.textContent='ROOM 0'+(i+1)+' / 04';heroAge.textContent=s.age;heroStage.textContent=s.title;heroImage.style.opacity='1';heroImage.style.filter='blur(0)'},350)}
function startHero(){let i=0;clearInterval(heroTimer);heroTimer=setInterval(()=>{i=(i+1)%stages.length;renderHero(i)},6000)}
buttons.forEach(b=>b.addEventListener('click',()=>renderStage(Number(b.dataset.stage))));
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
HOME_SECTIONS.forEach(run=>run());
/* ۶ مدل هر قطعه */
const models=document.getElementById('babyModels');
document.querySelectorAll('[data-models]').forEach(b=>b.addEventListener('click',()=>{
  const open=b.getAttribute('aria-pressed')!=='true';
  document.querySelectorAll('[data-models]').forEach(x=>x.setAttribute('aria-pressed',x===b&&open));
  if(!open){models.innerHTML='';return}
  const cat=b.dataset.models;
  models.innerHTML='<div class="baby-row">'+CATALOG.products.filter(p=>p.cat===cat).map((p,i)=>`<a class="baby-model" style="--i:${i}" href="${mgUrl('catalog-product.html?id='+p.id)}"><img src="img/${p.img[0]}" alt="${mgStore.title(p)}"><b>${mgStore.title(p)}</b><span>${mgStore.money(mgStore.price(p))}</span></a>`).join('')+'</div>';
  models.scrollIntoView({behavior:'smooth',block:'nearest'});
}));
/* کارت‌های کارگاه */
const CRAFT={
  mdf:['انتخاب متریال','بسته به محل استفاده، MDF روکش چوب، ملامینه یا های‌گلاس انتخاب می‌شود. برای اتاق کودک، لبه‌ها نوارکاری و گوشه‌ها گرد می‌شوند تا سطح صاف و بی‌خطر بماند.'],
  cnc:['دقت در جزئیات','قطعه‌ها با دستگاه CNC از روی نقشه برش و سوراخ‌کاری می‌شوند؛ اتصال‌ها دقیق جا می‌افتند و طرح‌های دلخواه روی درها و تاج تخت تکرارپذیرند.'],
  color:['رنگ و شخصیت','رنگ بدنه و پرداخت مات، نیمه‌مات یا براق را خودتان انتخاب می‌کنید. می‌شود با بزرگ‌تر شدن کودک، رنگ درها و دستگیره‌ها را عوض کرد.'],
  custom:['طراحی اختصاصی','ابعاد اتاق، جای پنجره و در، تعداد وسایل و سلیقه‌ی شما را می‌گیریم و قطعه‌ها را برای همان فضا طراحی می‌کنیم.']};
const box=document.getElementById('craftBox');
let opener=null;
const closeBox=()=>{box.hidden=true;opener&&opener.focus()};
document.querySelectorAll('[data-craft]').forEach(b=>b.addEventListener('click',()=>{
  const [t,p]=CRAFT[b.dataset.craft];opener=b;
  document.getElementById('craftTitle').textContent=t;document.getElementById('craftText').textContent=p;
  box.hidden=false;box.querySelector('[data-close]').focus();
}));
box.addEventListener('click',e=>{if(e.target===box||e.target.closest('[data-close]'))closeBox()});
addEventListener('keydown',e=>e.key==='Escape'&&!box.hidden&&closeBox());
renderStage(0,false);startAuto();startHero();
} catch (e) { console.error('MERGEN JS [PAGE baby-collection]:', e); }
};
