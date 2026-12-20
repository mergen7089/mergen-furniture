import { PAGES } from '../core/registry.js';

   PAGE · FOOTER LINKS (قوانین · مرجوعی · ارسال · حریم خصوصی · درباره ما · رهگیری سفارش)  —  فایل: footer-links.html
   ---------------------------------------------------------------------------- */
PAGES['footer-links'] = function () {
try {
/* ===== helpers & theme ===== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],fa=n=>n.toLocaleString('fa'),root=document.documentElement;
root.dataset.theme=root.classList.contains('dark')?'dark':'light'; /* هم‌گام با تم کل سایت */
$('#th').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;root.classList.toggle('dark',t==='dark');try{localStorage.setItem('mergen-theme',t)}catch(e){}};

/* ===== content (متن‌ها نمونه‌اند؛ با قوانین واقعی خودت جایگزین کن) ===== */
const TERMS=[["مقدمه و پذیرش شرایط","استفاده از وب‌سایت و ثبت سفارش به معنی پذیرش این شرایط است. مرگن می‌تواند در صورت نیاز شرایط را به‌روزرسانی کند و نسخه جدید در همین صفحه منتشر می‌شود."],["حساب کاربری","نگهداری اطلاعات ورود بر عهده کاربر است. اطلاعات واردشده باید صحیح باشد تا هماهنگی ارسال و پشتیبانی بدون مشکل انجام شود."],["سفارش‌ها و قیمت‌ها","سفارش پس از تأیید نهایی و دریافت پیش‌پرداخت وارد تولید می‌شود. قیمت‌ها ممکن است بسته به تغییر متریال به‌روز شوند، اما قیمت سفارش تأییدشده تغییر نمی‌کند."],["پرداخت","پرداخت از طریق درگاه امن بانکی انجام می‌شود. جزئیات اقساط یا پیش‌پرداخت در مرحله ثبت سفارش نمایش داده می‌شود."],["مالکیت محتوا","تصاویر، طرح‌ها، لوگو و متن‌های سایت متعلق به مرگن است و استفاده از آن‌ها بدون مجوز کتبی ممنوع است."],["مسئولیت‌ها","مرگن در قبال کیفیت ساخت و ارسال مسئول است و کاربر موظف است محصول را مطابق راهنمای نگهداری استفاده کند."]];
const RET=[["مهلت مرجوعی","۷ روز پس از تحویل","در صورت مغایرت محصول با سفارش یا وجود ایراد ساخت، تا ۷ روز پس از تحویل می‌توانید درخواست مرجوعی ثبت کنید."],["کالای آسیب‌دیده","جبران سریع","اگر محصول هنگام حمل آسیب دیده باشد، با ارسال عکس، تعویض یا تعمیر رایگان انجام می‌شود."],["محصولات سفارشی","شرایط ویژه","محصولات با ابعاد یا رنگ سفارشی مرجوع نمی‌شوند، مگر اینکه با سفارش ثبت‌شده مغایرت داشته باشند."],["بازپرداخت وجه","۵ تا ۷ روز کاری","پس از تأیید کارشناس، مبلغ به همان روش پرداخت برگردانده می‌شود."],["ضمانت ساخت","گارانتی کتبی","هر محصول با ضمانت‌نامه کتبی تحویل داده می‌شود و ایرادهای ساخت در دوره ضمانت رایگان رفع می‌شود."],["ثبت درخواست","۳ مرحله ساده","۱) ورود به حساب  ۲) ثبت درخواست همراه عکس  ۳) هماهنگی کارشناس برای بازدید یا جمع‌آوری."]];
const SHIP=[["ارسال تهران","به‌صورت اختصاصی و با خودروی مبلمان‌بر انجام می‌شود، همراه با تیم چیدمان.","۲ تا ۴ روز کاری"],["ارسال شهرستان‌ها","با حمل بیمه‌شده و بسته‌بندی چندلایه به سراسر کشور ارسال می‌شود.","۴ تا ۹ روز کاری"],["نصب و چیدمان","تیم مرگن محصول را در محل نصب و تراز می‌کند و بسته‌بندی را جمع می‌برد.","رایگان در تهران"],["بسته‌بندی ویژه","قطعات با فوم، گوشه‌گیر و کارتن تقویت‌شده بسته‌بندی می‌شوند تا بی‌نقص برسند.","شامل همه سفارش‌ها"]];
const PRIV=[["جمع‌آوری حداقلی","فقط اطلاعات لازم برای ارسال و پشتیبانی دریافت می‌شود."],["عدم فروش اطلاعات","اطلاعات شما هرگز به اشخاص ثالث فروخته نمی‌شود."],["پرداخت امن","اطلاعات کارت در درگاه بانکی ثبت می‌شود و در اختیار ما نیست."],["کنترل با شما","هر زمان بخواهید می‌توانید حذف یا ویرایش اطلاعات را درخواست کنید."]];
const STEPS=[["ثبت سفارش",0],["تأیید و پرداخت",0],["ساخت در کارگاه",0],["کنترل کیفیت",2],["آماده‌سازی و ارسال",4],["تحویل و نصب",6]],CUR=3,PCT=58;

/* ===== render ===== */
$('#tq').innerHTML=TERMS.map((x,i)=>`<div class="q"><button><i>${fa(i+1).padStart(2,'۰')}</i>${x[0]}</button><div><p>${x[1]}</p></div></div>`).join('');
$$('.q button').forEach(b=>b.onclick=()=>{const q=b.parentElement,o=q.classList.contains('open');$$('.q').forEach(e=>e.classList.remove('open'));if(!o)q.classList.add('open')});
$('#rt').innerHTML=RET.map((x,i)=>`<button class="cd" data-i="${i}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('');
const md=$('#md'),close=()=>md.classList.remove('on');
$$('#rt .cd').forEach(b=>b.onclick=()=>{const x=RET[b.dataset.i];$('#mt').textContent=x[0];$('#mp').textContent=x[2];md.classList.add('on')});
md.onclick=e=>{if(e.target===md)close()};$('#mc').onclick=close;addEventListener('keydown',e=>e.key==='Escape'&&close());
$('#sl').innerHTML=SHIP.map((x,i)=>`<button class="cd" data-i="${i}"><b>${x[0]}</b><small>${x[2]}</small></button>`).join('');
$$('#sl .cd').forEach(b=>b.onclick=()=>{$$('#sl .cd').forEach(e=>e.classList.remove('on'));b.classList.add('on');const x=SHIP[b.dataset.i];$('#sg').innerHTML=`<div class="drop"><h3>${x[0]}</h3><p>${x[1]}</p><b>${x[2]}</b></div>`});
$('#pv').innerHTML=PRIV.map((x,i)=>`<button class="flip" type="button" aria-pressed="false"><span class="flip-inner"><span class="flip-face flip-front"><span class="accent">${fa(i+1)}</span><b>${x[0]}</b><span class="hint">برای دیدن توضیحات ← کلیک کنید</span></span><span class="flip-face flip-back"><small>PRIVACY / ${String(i+1).padStart(2,'0')}</small><p>${x[1]}</p><span style="font-size:9px;opacity:.72;position:relative;z-index:1">برای بازگشت دوباره کلیک کنید</span></span></span></button>`).join('');
$$('#pv .flip').forEach(b=>b.addEventListener('click',()=>{const inner=$('.flip-inner',b);const on=b.classList.toggle('on');b.setAttribute('aria-pressed',on?'true':'false');inner.style.transform=on?'rotateY(180deg)':'rotateY(0deg)';inner.style.webkitTransform=on?'rotateY(180deg)':'rotateY(0deg)';inner.setAttribute('data-flipped',on?'true':'false')}));
$('#stp').innerHTML=STEPS.map((s,i)=>`<div class="s ${i<CUR?'d':i==CUR?'c':''}" data-tip="${i<CUR?'تکمیل شد ✓':i==CUR?'در حال انجام · حدود '+fa(s[1])+' روز تا پایان این مرحله':'حدود '+fa(s[1])+' روز تا این مرحله'}">${s[0]}</div>`).join('');

/* ===== tracker animation ===== */
function run(){const pb=$('#pb'),pt=$('#pt');pb.style.transition='none';pb.style.width='0';pt.textContent='۰٪ انجام شده';requestAnimationFrame(()=>requestAnimationFrame(()=>{pb.style.transition='';pb.style.width=PCT+'%';let n=0;const t=setInterval(()=>{n+=2;if(n>=PCT){n=PCT;clearInterval(t)}pt.textContent=fa(n)+'٪ انجام شده'},30)}))}
$('#tf').onsubmit=e=>{e.preventDefault();$('#cd').textContent=$('#tc').value.trim()||'MG-1405-2048';run()};
$('#in2').onmousemove=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',e.clientX-r.left+'px');e.currentTarget.style.setProperty('--my',e.clientY-r.top+'px')};

/* ===== nav, reveal, counters, deep links ===== */
let ran=0;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));
 if(e.target.id==='ordertracking'&&!ran){ran=1;run()}
 if(e.target.id==='about')$$('[data-n]',e.target).forEach(b=>{if(b.done)return;b.done=1;const N=+b.dataset.n;let n=0;const t=setInterval(()=>{n+=Math.ceil(N/40);if(n>=N){n=N;clearInterval(t)}b.textContent=fa(n)},35)})}),{threshold:.35});
$$('section').forEach(s=>io.observe(s));
addEventListener('load',()=>{const e=location.hash&&document.getElementById(location.hash.slice(1));if(e)setTimeout(()=>e.scrollIntoView({behavior:'smooth',block:'start'}),60)});
/* ===== رفتن دقیق به بخش (footer-links.html#about و ...) — بعد از رندر و بعد از لود کامل ===== */
const goHash=()=>{try{if(location.hash){const el=document.querySelector(location.hash);if(el)el.scrollIntoView({block:'start'})}}catch(e){}};
goHash(); window.addEventListener('load',goHash); window.addEventListener('hashchange',goHash);
} catch (e) { console.error('MERGEN JS [PAGE footer-links]:', e); }
};

/* ----------------------------------------------------------------------------
