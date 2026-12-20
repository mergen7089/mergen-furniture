// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeExperience() {
   SECTION 13 MERGEN EXPERIENCE
   ========================================================== */
try {
(function(){const root=document.querySelector('.mergen-experience');
if(!root)return;const items=[...root.querySelectorAll('.me-item')],
image=root.querySelector('#meImage'),
index=root.querySelector('#meVisualIndex'),
label=root.querySelector('#meVisualLabel'),
title=root.querySelector('#meVisualTitle'),
desc=root.querySelector('#meVisualDesc');
const data=[{label:'EXHIBITION',title:'فضا را قبل از انتخاب لمس کن.',
desc:'نمونه‌کارها، متریال و جزئیات را در فضایی واقعی ببینید و انتخاب دقیق‌تری داشته باشید.',
image:'./img/exhibition.webp'},
{label:'SHOWROOM',title:'محصول را از نزدیک ببین.',
desc:'در فروشگاه مرگن، فرم، متریال، رنگ و جزئیات را از نزدیک مقایسه و انتخاب کنید.',
image:'./img/showroom.webp'},
{label:'3D DESIGN',
title:'قبل از ساخت، نتیجه را ببین.',
desc:'تناسبات، رنگ، چیدمان و نورپردازی را پیش از تولید بررسی کنید تا تصمیم نهایی دقیق‌تر باشد.',
image:'./img/designing.webp'},
{label:'SERVICES',title:'از ایده تا اجرای نهایی، کنار شما.',
desc:'طراحی، CNC، ساخت سفارشی و اجرای پروژه در یک مسیر منسجم و دقیق انجام می‌شود.',
image:'./img/workshop.webp'}];
let active=-1,timer=null;
function activate(i){if(i===active)return;
    active=i;items.forEach((e,n)=>e.classList.toggle('active',n===i));
    const d=data[i];
    image.style.opacity='0';
    image.style.transform='scale(1.035)';
    setTimeout(()=>{image.src=d.image;
        label.textContent=d.label;
        title.textContent=d.title;
        desc.textContent=d.desc;index.textContent=String(i+1).padStart(2,'0')+' / 04';
        requestAnimationFrame(()=>{image.style.opacity='1';
        image.style.transform='scale(1)'})},
        220)}function start(){clearInterval(timer);
            timer=setInterval(()=>activate((active+1)%data.length),
            5200)}items.forEach((e,i)=>{['mouseenter',
            'focus','click'].forEach(ev=>e.addEventListener(ev,
                ()=>{activate(i);start()}))});
                root.addEventListener('mouseenter',()=>clearInterval(timer));
                root.addEventListener('mouseleave',start);activate(0);start()})();
} catch (e) { console.error('MERGEN JS [SECTION 13 MERGEN EXPERIENCE]:', e); }

/* ==========================================================
}
