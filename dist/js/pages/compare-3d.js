/* ----------------------------------------------------------------------------
   PAGE · COMPARE  —  فایل: compare-3d.html
   ---------------------------------------------------------------------------- */
PAGES['compare-3d'] = function () {
try {
/* ---- داده‌ی نمونه: با محصولات واقعی عوض کن. ابعاد به سانتی‌متر ---- */
const ITEMS=[
{id:1,pid:'bedroom-sepideh-1',cat:'تخت',name:'تخت دونفره آریا',img:'takht9.jpg',price:48500000,w:190,h:105,d:220,mat:'چوب راش · چرم',war:3,del:14,col:3},
{id:2,pid:'sofa-nila',cat:'مبل',name:'مبل راحتی نیلا',img:'mobl1.jpg',price:62000000,w:230,h:85,d:95,mat:'پارچه بوکله',war:2,del:21,col:3},
{id:3,pid:'dining-shamshad',cat:'ناهارخوری',name:'میز سینا',img:'dining1.jpg',price:34900000,w:220,h:76,d:100,mat:'چوب گردو',war:5,del:10,col:2},
{id:4,pid:'chair-saman',cat:'صندلی',name:'صندلی لوسیا',img:'chair.jpg',price:7800000,w:48,h:90,d:52,mat:'ام‌دی‌اف · پارچه',war:2,del:7,col:3},
{id:5,pid:'console-mahoor',cat:'کنسول',name:'کنسول ماهان',img:'console.webp',price:18200000,w:140,h:82,d:38,mat:'چوب افرا · برنج',war:3,del:12,col:2},
{id:6,pid:'wardrobe-avin',cat:'کمد',name:'کمد دیواری ترنج',img:'wardrobe.jpeg',price:56400000,w:240,h:230,d:60,mat:'ام‌دی‌اف هایگلاس',war:3,del:25,col:2},
{id:7,pid:'teen-nila',cat:'تخت',name:'تخت یک‌نفره رها',img:'takht11.jpg',price:41000000,w:110,h:100,d:215,mat:'چوب بلوط · چرم',war:3,del:14,col:2},
{id:8,pid:'sofa-shamshad',cat:'مبل',name:'مبل سه‌نفره دیبا',img:'mobl2.jpg',price:58700000,w:215,h:82,d:92,mat:'مخمل ایتالیایی',war:4,del:18,col:3}];
/* نام، قیمت و عکس از کاتالوگ؛ ابعاد هنوز نمونه است */
ITEMS.forEach(i=>{const p=mgStore.byId.get(i.pid);Object.assign(i,{name:mgStore.title(p),price:mgStore.price(p),img:p.img[0]})});
const inCart=id=>mgStore.read('mergen-cart').some(x=>x.id===get(id).pid);
const ROWS=[['قیمت',i=>i.price,v=>fa(v)+' تومان','min'],['عرض',i=>i.w,v=>fa(v)+' سانتی‌متر'],['ارتفاع',i=>i.h,v=>fa(v)+' سانتی‌متر'],['عمق',i=>i.d,v=>fa(v)+' سانتی‌متر'],['متریال',i=>i.mat,v=>v],['گارانتی',i=>i.war,v=>fa(v)+' سال','max'],['زمان تحویل',i=>i.del,v=>fa(v)+' روز','min'],['رنگ‌های سفارشی',i=>i.col,v=>fa(v)+' رنگ','max']];
const $=s=>document.querySelector(s),fa=n=>Number(n).toLocaleString('fa-IR'),KEY='mergen-compare';
const ls=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let sel=ls(KEY,[2,8,3]),t=0;const get=id=>ITEMS.find(i=>i.id===id);
function toast(m){const e=document.createElement('div');e.className='animate-[compare-rise_.5s_cubic-bezier(.16,1,.3,1)_both] rounded-2xl bg-ink px-5 py-3.5 text-sm text-bg shadow-2xl';e.textContent=m;$('#toasts').append(e);setTimeout(()=>e.remove(),3200)}

/* ---- صحنه ---- */
let topI=null,see=false;
const WOMAN=`<svg viewBox="0 0 60 170" width="100%" height="100%" preserveAspectRatio="xMidYMax meet"><path d="M30 0C19 0 13 8 14 20c0 10-3 18-1 27h34c2-9-1-17-1-27C47 8 41 0 30 0z" fill="#2a1a16"/><rect x="26" y="25" width="8" height="10" fill="#f1c7a5"/><path d="M21 34h18l3 25 11 51H7l11-51z" fill="var(--acc)"/><path d="M18 59h24" stroke="#fff" stroke-opacity=".4" stroke-width="2"/><path d="M20.500 37L14 80M39.500 37L46 80" stroke="#f1c7a5" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="81" r="2.800" fill="#f1c7a5"/><circle cx="46" cy="81" r="2.800" fill="#f1c7a5"/><rect x="23" y="108" width="5.500" height="57" rx="2.500" fill="#f1c7a5"/><rect x="31.500" y="108" width="5.500" height="57" rx="2.500" fill="#f1c7a5"/><ellipse cx="25.500" cy="166.500" rx="6" ry="3.500" fill="#2a1a16"/><ellipse cx="34.500" cy="166.500" rx="6" ry="3.500" fill="#2a1a16"/><ellipse cx="30" cy="16" rx="9.500" ry="11" fill="#f1c7a5"/><path d="M20.500 14C22 5.500 28 3.500 32 4.500c5 1 8 5 8 9.500-4-4-9-6-14-5-3 1-5 3-5.500 5.500z" fill="#2a1a16"/><circle cx="26" cy="18" r="1.200" fill="#2a1a16"/><circle cx="34" cy="18" r="1.200" fill="#2a1a16"/><circle cx="23.500" cy="21.500" r="2" fill="#ff7a7a" opacity=".35"/><circle cx="36.500" cy="21.500" r="2" fill="#ff7a7a" opacity=".35"/><path d="M27.500 23q2.500 2.200 5 0" stroke="#a5503f" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;
function build(){const it=sel.map(get);let h='';
 for(let c=0;c<=250;c+=50)h+=`<div class="tick absolute left-0 w-3.5 border-t border-soft opacity-60" data-cm="${c}"><span class="absolute top-[-8px] left-[18px] text-[9px] text-soft">${fa(c)}</span></div>`;
 h+=`<div id="floor" class="absolute left-0 right-0 h-px" style="background:linear-gradient(90deg,transparent,var(--soft),transparent)"></div>
 <div id="human" class="absolute">${WOMAN}<b class="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-normal text-soft">قد ۱۷۰</b></div>`;
 it.forEach((p,i)=>{h+=`<div class="hl" data-i="${i}" style="opacity:0"><b style="border:1px solid">${fa(i+1)} · ${fa(p.h)} سانتی‌متر</b></div>
 <div class="pb ph" data-i="${i}" style="background-image:url('./img/${p.img}')" title="${p.name} — ${fa(p.w)}×${fa(p.h)}×${fa(p.d)}"></div>
 <div class="ol" data-i="${i}" style="border-style:${['solid','dashed','dotted'][i]}"><b>${fa(i+1)}</b></div>`});
 $('#layer').innerHTML=h;layout()}
function layout(){const st=$('#stage'),W=st.clientWidth,H=st.clientHeight,fl=62,top0=44,gap=24,hum=60,it=sel.map(get);
 const tot=hum+it.reduce((a,b)=>a+b.w,0)+gap*it.length||1;
 const s=Math.min((W-150)/tot,(H-fl-top0)/Math.max(170,...it.map(i=>i.h)));
 $('#floor').style.bottom=fl+'px';Object.assign($('#human').style,{left:'80px',bottom:fl+'px',width:60*s+'px',height:170*s+'px'});
 document.querySelectorAll('.tick').forEach(e=>{e.style.bottom=fl+e.dataset.cm*s+'px'});
 let x=80+(hum+gap)*s;const ov=W*.6;
 it.forEach((p,i)=>{const side=x,mid=ov-p.w*s/2;x+=(p.w+gap)*s;
  const g={left:side*(1-t)+mid*t+'px',bottom:fl+'px',width:p.w*s+'px',height:p.h*s+'px'},q=a=>document.querySelector(`.${a}[data-i="${i}"]`);
  Object.assign(q('pb').style,g,{opacity:(topI===i&&!see)?1:1-.5*t,zIndex:topI===i?1500:1000-p.w});Object.assign(q('ol').style,g);
  Object.assign(q('hl').style,{bottom:fl+p.h*s+'px',opacity:t})})}
function setT(v){t=v;$('#morph').value=v*100;layout()}
function tween(to,ms=900){const from=t,t0=performance.now();return new Promise(r=>{(function f(n){const k=Math.min((n-t0)/ms,1),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;setT(from+(to-from)*e);k<1?requestAnimationFrame(f):r()})(t0)})}

/* ---- جدول ---- */
function table(){const it=sel.map(get),n=it.length;
 if(n<2){$('#table').innerHTML='<p class="px-6 py-16 text-center text-sm text-soft">برای مقایسه حداقل دو محصول انتخاب کن.</p>';return}
 const cols=`grid-template-columns:150px repeat(${n},minmax(190px,1fr))`,wins=it.map(()=>0);let rows='';
 ROWS.forEach(([lab,f,fmt,rule],r)=>{const vals=it.map(f),same=vals.every(v=>v===vals[0]);if($('#only').checked&&same)return;
  const best=rule&&!same?(rule==='min'?Math.min:Math.max)(...vals):null;
  rows+=`<div class="grid items-center border-t border-line" style="${cols}"><div class="px-5 py-4 text-xs text-soft">${lab}</div>${vals.map((v,i)=>{const w=best!==null&&v===best;if(w)wins[i]++;
  return `<div class="cell px-5 py-4 text-sm ${w?'bg-[color-mix(in_srgb,var(--acc)_16%,transparent)] font-semibold text-at':''}" style="--i:${r*n+i}">${fmt(v)}${w?' <span class="mr-1 text-[10px]">✓ بهترین</span>':''}</div>`}).join('')}</div>`});
 const head=`<div class="grid" style="${cols}"><div></div>${it.map((p,i)=>`<div class="relative p-5" style="border-top:3px solid var(--acc)"><button data-rm="${p.id}" class="fill absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full" aria-label="حذف ${p.name}">✕</button>
 <div class="ph mb-3 h-20 w-20 rounded-2xl bg-cover bg-center" style="background-image:url('./img/${p.img}')"></div><p class="text-[11px] tracking-widest text-at">${p.cat}</p><h3 class="text-base font-medium">${p.name}</h3>
 <p class="mt-1 text-[11px] text-soft">${fa(wins[i])} برتری</p>
 <button data-cart="${p.id}" class="fill relative mt-4 w-full rounded-full px-4 py-2.5 text-xs font-medium ${inCart(p.id)?'on':''}">${inCart(p.id)?'✓ در سبد':'افزودن به سبد'}</button></div>`).join('')}</div>`;
 $('#table').innerHTML=`<div style="min-width:${150+n*190}px">${head}${rows}</div>`;
}
function legend(){$('#legend').innerHTML=sel.map(get).map((p,i)=>`<span class="flex items-center gap-2"><i class="grid h-5 w-5 place-items-center rounded-full bg-btn text-[10px] font-bold not-italic text-onbtn">${fa(i+1)}</i><b class="font-medium">${p.name}</b><span class="text-soft">${fa(p.w)} × ${fa(p.h)} × ${fa(p.d)} سانتی‌متر</span></span>`).join('')||'<span class="text-soft">محصولی انتخاب نشده.</span>'}
function picker(){$('#picker').innerHTML=ITEMS.map(p=>{const i=sel.indexOf(p.id),on=i>-1;return `<button data-pick="${p.id}" aria-pressed="${on}" class="fill relative flex items-center gap-2 rounded-full px-4 py-2 text-xs ${on?'on':''}">${on?`<b class="grid h-4 w-4 place-items-center rounded-full bg-onbtn text-[9px] text-btn">${fa(i+1)}</b>`:''}${p.name}</button>`}).join('')}
function topPick(){$('#topPick').innerHTML=`<button data-top="auto" class="fill relative rounded-full px-4 py-2 ${topI===null?'on':''}">خودکار</button>`+sel.map(get).map((p,i)=>`<button data-top="${i}" class="fill relative rounded-full px-4 py-2 ${topI===i?'on':''}">${fa(i+1)} · ${p.name}</button>`).join('')+`<button data-see class="fill relative rounded-full px-4 py-2 ${see?'on':''}">بالایی شفاف باشد</button>`}
function all(rebuild=true){sv(KEY,sel);if(topI!==null&&topI>=sel.length)topI=null;$('#bigNum').textContent=fa(sel.length);picker();topPick();legend();table();if(rebuild)build()}
$('#topPick').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.see!==undefined)see=!see;else topI=b.dataset.top==='auto'?null:+b.dataset.top;topPick();layout()};
$('#layer').onclick=e=>{const b=e.target.closest('.pb');if(b&&t>.05){topI=+b.dataset.i;topPick();layout()}};
$('#picker').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;const id=+b.dataset.pick;
 if(sel.includes(id))sel=sel.filter(x=>x!==id);else if(sel.length>=3)return toast('حداکثر سه محصول را می‌شود مقایسه کرد');else sel.push(id);all()};
$('#table').onclick=e=>{const r=e.target.closest('[data-rm]'),c=e.target.closest('[data-cart]');
 if(r){sel=sel.filter(x=>x!==+r.dataset.rm);all()}if(c){const id=+c.dataset.cart;if(inCart(id))location.href=mgUrl('cart.html');else{const p=mgStore.byId.get(get(id).pid);mgStore.addCart(p);table();toast('به سبد خرید اضافه شد')}}};
$('#morph').oninput=e=>setT(e.target.value/100);$('#toSide').onclick=()=>tween(0);$('#toOver').onclick=()=>tween(1);
$('#only').onchange=table;addEventListener('resize',layout);
all();
/* حرکت معرفی: یک‌بار صحنه خودش روی هم می‌افتد و برمی‌گردد */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(async()=>{await tween(1,1400);await new Promise(r=>setTimeout(r,500));await tween(0,1100)},700);
} catch (e) { console.error('MERGEN JS [PAGE compare]:', e); }
};
