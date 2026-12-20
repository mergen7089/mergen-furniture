import { PAGES } from '../core/registry.js';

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
const buttons=document.querySelectorAll('[data-stage]'),roomImage=document.getElementById('roomImage'),roomAge=document.getElementById('roomAge'),roomTitle=document.getElementById('roomTitle'),roomTag=document.getElementById('roomTag'),roomDescription=document.getElementById('roomDescription'),roomPieces=document.getElementById('roomPieces'),stageCounter=document.getElementById('stageCounter'),heroImage=document.getElementById('heroImage'),heroCounter=document.getElementById('heroCounter'),heroAge=document.getElementById('heroAge'),heroStage=document.getElementById('heroStage');
let currentStage=0,autoTimer=null,heroTimer=null;
function renderStage(i,restart=true){currentStage=i;const s=stages[i];buttons.forEach((b,n)=>b.classList.toggle('active',n===i));roomImage.classList.add('switching');setTimeout(()=>{roomImage.src=s.image;roomAge.textContent=s.age;roomTitle.textContent=s.title;roomTag.textContent=s.tag;roomDescription.textContent=s.description;stageCounter.textContent=s.counter;roomPieces.innerHTML=s.pieces.map(p=>'<span class="rounded-full border border-white/[.09] px-3 py-2 text-[10px] text-[#aab6af]">'+p+'</span>').join('');roomImage.classList.remove('switching')},300);if(restart)startAuto();}
function startAuto(){clearInterval(autoTimer);autoTimer=setInterval(()=>renderStage((currentStage+1)%stages.length,false),7000)}
function renderHero(i){const s=stages[i];heroImage.style.opacity='0';heroImage.style.filter='blur(4px)';setTimeout(()=>{heroImage.src=s.image;heroCounter.textContent='ROOM 0'+(i+1)+' / 04';heroAge.textContent=s.age;heroStage.textContent=s.title;heroImage.style.opacity='1';heroImage.style.filter='blur(0)'},350)}
function startHero(){let i=0;clearInterval(heroTimer);heroTimer=setInterval(()=>{i=(i+1)%stages.length;renderHero(i)},6000)}
buttons.forEach(b=>b.addEventListener('click',()=>renderStage(Number(b.dataset.stage))));
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
renderStage(0,false);startAuto();startHero();
} catch (e) { console.error('MERGEN JS [PAGE baby-collection]:', e); }
};
