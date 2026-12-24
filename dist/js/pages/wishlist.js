/* ----------------------------------------------------------------------------
   PAGE · WISHLIST  —  فایل: wishlist.html
   ---------------------------------------------------------------------------- */
PAGES['wishlist'] = function () {
try {
/* ---- داده‌ی نمونه: نام، قیمت (تومان)، عکس را با محصولات واقعی عوض کن ---- */
const ITEMS=[
{id:1,cat:'تخت',name:'تخت دونفره آریا',mat:'چوب راش · چرم طبیعی',img:'takht17.jpg',price:48500000,left:3,c:[['#8a6a4a','گردویی'],['#d9cdb8','کرم'],['#2b2b2b','دودی']]},
{id:2,cat:'مبل',name:'مبل راحتی نیلا',mat:'پارچه بوکله · پایه‌ی بلوط',img:'mobl1.jpg',price:62000000,c:[['#c9b79c','شنی'],['#5d6b5a','سبز مات'],['#e9e2d3','عاجی']]},
{id:3,cat:'ناهارخوری',name:'میز ناهارخوری سینا',mat:'چوب گردو · هشت‌نفره',img:'dining1.jpg',price:34900000,c:[['#6b4a32','گردو'],['#b9a182','بلوط']]},
{id:4,cat:'صندلی',name:'صندلی لوسیا',mat:'ام‌دی‌اف روکش‌دار · پارچه',img:'chair.jpg',price:7800000,left:5,c:[['#c2411f','ترنج'],['#2b2b2b','دودی'],['#d9cdb8','کرم']]},
{id:5,cat:'کنسول',name:'کنسول ماهان',mat:'چوب افرا · دستگیره‌ی برنجی',img:'console.webp',price:18200000,c:[['#b9a182','افرا'],['#3a3a36','گرافیت']]},
{id:6,cat:'کمد',name:'کمد دیواری ترنج',mat:'ام‌دی‌اف هایگلاس · سه‌درب',img:'wardrobe.jpeg',price:56400000,c:[['#e9e2d3','عاجی'],['#4a4f4a','سنگی']]},
{id:7,cat:'تخت',name:'تخت یک‌نفره رها',mat:'چوب بلوط · تاج چرمی',img:'takht19.jpg',price:41000000,left:2,c:[['#b9a182','بلوط'],['#6b4a32','گردو']]},
{id:8,cat:'مبل',name:'مبل سه‌نفره دیبا',mat:'مخمل ایتالیایی · فنر زیگزاگ',img:'mobl2.jpg',price:58700000,c:[['#1d4a3d','سبز جنگلی'],['#7a3b3b','عنابی'],['#c9b79c','شنی']]}];
const $=s=>document.querySelector(s),KEY='mergen-wishlist';
const fa=n=>Number(n).toLocaleString('fa-IR'),money=n=>fa(n)+' تومان',mil=n=>(n/1e6).toLocaleString('fa-IR',{maximumFractionDigits:1});
const ls=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let ids=ls(KEY,ITEMS.map(i=>i.id)),cart=new Set(),sel={},filter='all',sort='new',budget=ls('mergen-budget',150);
const heart='<svg width="20" height="20" viewBox="0 0 24 24" fill="var(--acc)" stroke="var(--acc)" stroke-width="1.5"><path d="M12 21s-7-4.6-9.3-9.2C1.200 8.700 3 5 6.500 5c2 0 3.600 1.100 5.500 3 1.900-1.900 3.500-3 5.500-3 3.500 0 5.300 3.700 3.800 6.800C19 16.400 12 21 12 21z"/></svg>';
const list=()=>{let a=ITEMS.filter(i=>ids.includes(i.id));if(filter!=='all')a=a.filter(i=>i.cat===filter);
 if(sort==='new')a.sort((x,y)=>ids.indexOf(y.id)-ids.indexOf(x.id));else a.sort((x,y)=>sort==='lo'?x.price-y.price:y.price-x.price);return a};
function card(i,n){const k=sel[i.id]??0;return `<article class="card group relative overflow-hidden rounded-[26px] border border-line bg-surface rise" style="--i:${n}" data-id="${i.id}">
<div class="relative [background:repeating-linear-gradient(135deg,var(--s2)_0_14px,transparent_14px_28px),var(--surface)] aspect-[4/5] overflow-hidden"><img src="./img/${i.img}" alt="${i.name}" loading="lazy" onerror="this.remove()" class="absolute inset-0 h-full w-full object-cover transition duration-[1200ms] group-hover:scale-[1.07]">
<div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10"></div>
<span class="absolute top-0 start-[22px] z-[5] h-[30px] w-px bg-[linear-gradient(var(--onbtn),transparent)] opacity-50"></span><span class="tag">MG<br>${fa(String(i.id).padStart(3,'0'))}</span>
<button class="heart absolute transition-transform duration-300 hover:scale-[1.12] left-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/35 backdrop-blur-md" data-act="rm" aria-label="حذف ${i.name} از علاقه‌مندی‌ها">${heart}</button>
${i.left?`<span class="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[11px] text-white backdrop-blur-md"><span class="relative flex h-2 w-2"><i class="absolute inset-0 rounded-full" style="background:var(--warn);animation:wishlist-ping2 1.6s infinite"></i><i class="relative h-2 w-2 rounded-full" style="background:var(--warn)"></i></span>فقط ${fa(i.left)} عدد در انبار</span>`:''}</div>
<div class="relative z-[2] p-5"><p class="mb-1 text-[11px] tracking-widest text-at">${i.cat}</p>
<h3 class="text-lg font-medium"><a href="product.html?id=${i.id}" class="transition hover:text-at">${i.name}</a></h3><p class="mt-1 text-xs text-soft">${i.mat}</p>
<div class="mt-4 flex items-center gap-2" data-sw>${i.c.map((c,j)=>`<button class="size-[22px] rounded-full border-2 border-surface transition-all duration-[250ms] hover:scale-[1.15] ${j===k?'shadow-[0_0_0_2px_var(--acc)]':'shadow-[0_0_0_1px_var(--line)]'}" style="background:${c[0]}" data-act="sw" data-j="${j}" aria-label="رنگ ${c[1]}" title="${c[1]}"></button>`).join('')}<span class="mr-1 text-[11px] text-soft">${i.c[k][1]}</span></div>
<div class="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4"><b class="text-[15px] font-semibold">${money(i.price)}</b>
<button data-act="cart" class="rounded-full px-5 py-2.5 text-xs font-medium transition ${cart.has(i.id)?'bg-transparent text-at ring-1 ring-acc':'bg-btn text-onbtn hover:-translate-y-0.5'}">${cart.has(i.id)?'✓ در سبد':'افزودن به سبد'}</button></div></div></article>`}
function render(anim=true){const a=list(),all=ITEMS.filter(i=>ids.includes(i.id));
 const cats=[...new Set(all.map(i=>i.cat))];if(filter!=='all'&&!cats.includes(filter))filter='all';
 $('#chips').innerHTML=['all',...cats].map(c=>{const n=c==='all'?all.length:all.filter(i=>i.cat===c).length,on=c===filter;
  return `<button data-chip="${c}" role="tab" aria-selected="${on}" class="rounded-full border px-4 py-2 text-xs transition ${on?'border-transparent bg-btn font-medium text-onbtn':'border-line text-soft hover:border-acc hover:text-ink'}">${c==='all'?'همه':c} <span class="opacity-60">${fa(n)}</span></button>`}).join('');
 $('#grid').innerHTML=a.map(card).map((h,n)=>anim?h:h.replace(' rise"','"')).join('');
 $('#grid').parentElement.querySelector('#chips').parentElement.style.display=all.length?'':'none';
 $('#empty').classList.toggle('hidden',all.length>0);
 const t=all.reduce((s,i)=>s+i.price,0),b=budget*1e6,p=b?t/b:0;
 $('#bigNum').textContent=fa(all.length);$('#count').textContent=fa(all.length);$('#total').textContent=all.length?money(t):'—';
 $('#inCart').textContent=fa(all.filter(i=>cart.has(i.id)).length);$('#pct').textContent=fa(Math.round(p*100))+'٪';
 const r=$('#ring');r.setAttribute('stroke-dasharray',`${Math.min(p,1)*339.3} 340`);r.style.stroke=p>1?'var(--warn)':'var(--acc)';
 $('#msg').textContent=!all.length?'لیستت خالی است؛ بودجه‌ات دست‌نخورده مانده.':p>1?`${mil(t-b)} میلیون تومان بیشتر از بودجه‌ات است. شاید یکی را برای بعد نگه داری؟`:`${mil(b-t)} میلیون تومان تا سقف بودجه‌ات باقی مانده.`;
 $('#budget').value=budget}
function toast(m,undo){const e=document.createElement('div');e.className='overflow-hidden animate-[wishlist-rise_.5s_cubic-bezier(.16,1,.3,1)_both] rounded-2xl bg-ink text-bg shadow-2xl';
 e.innerHTML=`<div class="flex items-center gap-5 px-5 py-3.5 text-sm"><span>${m}</span>${undo?'<button class="font-semibold underline underline-offset-4" style="color:var(--at-inv,inherit)">بازگردانی</button>':''}</div><i class="block h-[2px] origin-right animate-[wishlist-bar_5s_linear_forwards] bg-acc"></i>`;
 $('#toasts').append(e);const x=setTimeout(()=>e.remove(),5000);if(undo)e.querySelector('button').onclick=()=>{clearTimeout(x);e.remove();undo()}}
$('#grid').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const c=b.closest('.card'),id=+c.dataset.id,it=ITEMS.find(i=>i.id===id),act=b.dataset.act;
 if(act==='sw'){sel[id]=+b.dataset.j;c.querySelector('[data-sw]').outerHTML=card(it,0).match(/<div class="mt-4[\s\S]*?<\/span><\/div>/)[0];}
 if(act==='cart'){cart.has(id)?cart.delete(id):cart.add(id);render(false)}
 if(act==='rm'){b.classList.add('pop');const pos=ids.indexOf(id);c.classList.add('leaving');setTimeout(()=>{ids=ids.filter(x=>x!==id);sv(KEY,ids);render(false);
  toast(`«${it.name}» حذف شد`,()=>{ids.splice(pos,0,id);sv(KEY,ids);render(false)})},420)}});
$('#grid').addEventListener('mousemove',e=>{const c=e.target.closest('.card');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-chip]');if(b){filter=b.dataset.chip;render()}});
$('#sort').onchange=e=>{sort=e.target.value;render()};
$('#budget').oninput=e=>{budget=Math.max(1,+e.target.value||1);sv('mergen-budget',budget);const v=e.target.value;render(false);$('#budget').value=v};
$('#addAll').onclick=()=>{ITEMS.filter(i=>ids.includes(i.id)).forEach(i=>cart.add(i.id));render(false);toast('همه‌ی قطعات به سبد اضافه شد')};
$('#copy').onclick=()=>{const t=ITEMS.filter(i=>ids.includes(i.id)).map(i=>`• ${i.name} — ${money(i.price)}`).join('\n');
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('لیست کپی شد'),()=>toast('کپی انجام نشد'))};
$('#clear').onclick=()=>{const old=ids;if(!old.length)return;ids=[];sv(KEY,ids);render(false);toast('همه‌ی موارد پاک شد',()=>{ids=old;sv(KEY,ids);render(false)})};
render();
} catch (e) { console.error('MERGEN JS [PAGE wishlist]:', e); }
};
