import { PRODUCTS, CATEGORIES } from './luxe-src/data.js';
import { $, $$, ls, sv, FAV_KEY, CART_KEY, favs, toggleFav, addToCart, updateBadge, toast } from './luxe-src/shared.js';
import { initSiteChrome } from './luxe-src/chrome.js';

const T = {
  fa: {
    title:'علاقه‌مندی‌های من', home:'خانه', collection:'کالکشن', customOrder:'سفارش سفارشی', summaryEyebrow:'بودجه‌ی فضای شما', eyebrow:'MY SPACE / WISHLIST',
    lead:'قطعه‌هایی که', accent:'انتخاب کرده‌اید.', intro:'انتخاب‌هایتان را کنار هم ببینید، بودجه را بسنجید و هر زمان آماده بودید به سبد خرید اضافه کنید.',
    all:'همه', sort:'مرتب‌سازی', newest:'آخرین انتخاب', low:'قیمت: کم به زیاد', high:'قیمت: زیاد به کم',
    emptyTitle:'هنوز محصولی انتخاب نکرده‌اید', emptyText:'در کالکشن یا صفحه‌ی هر محصول، قلب را بزنید تا انتخابتان اینجا ذخیره شود.',
    browse:'رفتن به کالکشن', budget:'بودجه‌ی شما', total:'ارزش انتخاب‌ها', count:'تعداد محصولات', inCart:'تعداد در سبد',
    addAll:'افزودن همه به سبد', copy:'کپی فهرست', clear:'پاک کردن فهرست', add:'افزودن به سبد', added:'در سبد خرید',
    remove:'حذف از علاقه‌مندی‌ها', remaining:'تا سقف بودجه باقی مانده', over:'بیشتر از بودجه‌ی تعیین‌شده',
    empty:'فهرست خالی است؛ از کالکشن محصولی انتخاب کنید.', removed:'از فهرست حذف شد', cleared:'فهرست پاک شد',
    copied:'فهرست کپی شد', copyFailed:'کپی انجام نشد', allAdded:'محصولات به سبد خرید اضافه شدند',
    footerTitle:'انتخاب خوب، از شناخت درست شروع می‌شود.', footerText:'برای انتخاب متریال، ابعاد و جزئیات ساخت با مرگن در ارتباط باشید.',
    contact:'تماس با مرگن', rights:'تمام حقوق برای مرگن محفوظ است.', lang:'EN', million:'میلیون تومان'
  },
  en: {
    title:'My Wishlist', home:'Home', collection:'Collection', customOrder:'Custom order', summaryEyebrow:'YOUR ROOM / BUDGET', eyebrow:'MY SPACE / WISHLIST',
    lead:'Pieces you', accent:'have chosen.', intro:'Review your selection, check the budget, and add your pieces to the cart whenever you are ready.',
    all:'All', sort:'Sort by', newest:'Recently added', low:'Price: low to high', high:'Price: high to low',
    emptyTitle:'Your wishlist is waiting', emptyText:'Tap the heart on any product or collection item to save it here.',
    browse:'Explore collection', budget:'Your budget', total:'Selection value', count:'Products', inCart:'In cart',
    addAll:'Add all to cart', copy:'Copy list', clear:'Clear list', add:'Add to cart', added:'In your cart',
    remove:'Remove from wishlist', remaining:'remaining in your budget', over:'over your selected budget',
    empty:'Your list is empty. Explore the collection to choose a piece.', removed:'Removed from wishlist',
    cleared:'Wishlist cleared', copied:'List copied', copyFailed:'Could not copy the list', allAdded:'Products added to your cart',
    footerTitle:'A considered choice starts with the right details.', footerText:'Talk to MERGEN about materials, dimensions and custom production.',
    contact:'Contact MERGEN', rights:'All rights reserved by MERGEN.', lang:'FA', million:'Million toman'
  }
};
let lang = ls('mergen-lang', 'fa') === 'en' ? 'en' : 'fa';
const num = (n) => Number(n).toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US');
const price = (n) => num(n) + (lang === 'fa' ? ' تومان' : ' Toman');
const catName = (id) => {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? (lang === 'fa' ? c.fa : c.en) : id;
};
let filter = 'all', sort = 'new';
let budget = Math.max(1, Number(ls('mergen-budget', 150)) || 150);
let finishChoice = {};
const legacyMap = {1:'aria-bed',3:'sina-dining',4:'lucia-armchair',5:'mahan-console',8:'diba-sofa'};

function migrate() {
  if (Array.isArray(ls(FAV_KEY, null))) return;
  const old = ls('mergen-wishlist', null);
  if (!Array.isArray(old)) return;
  const ids = [...new Set(old.map((n) => legacyMap[n]).filter((id) => PRODUCTS.some((p) => p.id === id)))];
  sv(FAV_KEY, ids);
}
function favoriteIds() { return [...favs()].filter((id) => PRODUCTS.some((p) => p.id === id)); }
function cartHas(id) {
  const cart = ls(CART_KEY, []);
  return Array.isArray(cart) && cart.some((x) => String(x.id || '').startsWith(id + ':') && Number(x.qty) > 0);
}
function list() {
  const ids = favoriteIds();
  let items = PRODUCTS.filter((p) => ids.includes(p.id));
  if (filter !== 'all') items = items.filter((p) => p.cat === filter);
  if (sort === 'new') items.sort((a,b) => ids.indexOf(b.id)-ids.indexOf(a.id));
  if (sort === 'low') items.sort((a,b) => a.price-b.price);
  if (sort === 'high') items.sort((a,b) => b.price-a.price);
  return items;
}
function card(p, i) {
  const f = p.finishes[Math.min(finishChoice[p.id] || 0, p.finishes.length - 1)];
  const name = lang === 'fa' ? p.name : p.en;
  const photo = p.photos[0];
  const materials = lang === 'fa' ? p.materials.slice(0,2).join(' · ') : p.tag;
  const finishLabel = lang === 'fa' ? f.fa : f.id;
  const swatches = p.finishes.map((x,n) => '<button type="button" class="wl-swatch '+(x.id===f.id?'selected':'')+'" data-act="finish" data-index="'+n+'" style="--swatch:'+x.swatch+'" aria-label="'+(lang === 'fa' ? x.fa : x.id)+'" title="'+(lang === 'fa' ? x.fa : x.id)+'"></button>').join('');
  return '<article class="wl-card" data-id="'+p.id+'" style="--i:'+i+'">'+
    '<div class="wl-photo"><a href="product-3d.html?id='+p.id+'"><img src="./img/'+photo.src+'" alt="'+name+'" loading="lazy" class="'+(photo.studio?'studio':'')+'"></a>'+
    '<span class="wl-index">MERGEN / '+num(i+1).padStart(2, lang === 'fa' ? '۰' : '0')+'</span>'+
    '<button class="wl-heart" type="button" data-act="remove" aria-label="'+T[lang].remove+'"><svg viewBox="0 0 24 24"><path d="M20.8 4.8a5.4 5.4 0 0 0-7.6 0L12 6l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6l1.2 1.2L12 21l7.6-7.4 1.2-1.2a5.4 5.4 0 0 0 0-7.6Z"/></svg></button>'+
    '<span class="wl-category">'+catName(p.cat)+'</span></div>'+
    '<div class="wl-card-content"><p class="wl-kicker">'+p.en+'</p><div class="wl-name-price"><h2><a href="product-3d.html?id='+p.id+'">'+name+'</a></h2><b>'+price(p.price)+'</b></div>'+
    '<p class="wl-materials">'+materials+'</p><div class="wl-swatches">'+swatches+'<span>'+finishLabel+'</span></div>'+
    '<div class="wl-actions"><a href="product-3d.html?id='+p.id+'">'+(lang==='fa'?'جزئیات محصول':'View details')+' ↗</a>'+
    '<button type="button" data-act="cart" class="'+(cartHas(p.id)?'added':'')+'">'+(cartHas(p.id)?T[lang].added:T[lang].add)+'</button></div></div></article>';
}
function render() {
  const t=T[lang], all=PRODUCTS.filter((p)=>favoriteIds().includes(p.id)), items=list();
  $('#wlGrid').innerHTML=items.map(card).join('');
  $('#wlCount').textContent=num(all.length);$('#wlBudget').value=budget;
  $('#wlTotal').textContent=all.length?price(all.reduce((s,p)=>s+p.price,0)):'—';
  $('#wlInCart').textContent=num(all.filter((p)=>cartHas(p.id)).length);
  const total=all.reduce((s,p)=>s+p.price,0), cap=budget*1000000, ratio=cap?total/cap:0;
  $('#wlPercent').textContent=num(Math.round(ratio*100))+(lang === 'fa' ? '٪' : '%');
  $('#wlRing').style.strokeDasharray=(Math.min(ratio,1)*326)+' 327';
  $('#wlRing').classList.toggle('over',ratio>1);
  $('#wlBudgetMessage').textContent=!all.length?t.empty:(ratio>1?price(total-cap)+' '+t.over:price(cap-total)+' '+t.remaining);
  const cats=[...new Set(all.map((p)=>p.cat))];
  $('#wlFilters').innerHTML='<button data-filter="all" class="'+(filter==='all'?'active':'')+'">'+t.all+' <small>'+num(all.length)+'</small></button>'+
    cats.map((c)=>'<button data-filter="'+c+'" class="'+(filter===c?'active':'')+'">'+catName(c)+' <small>'+num(all.filter((p)=>p.cat===c).length)+'</small></button>').join('');
  $('#wlEmpty').hidden=all.length>0; $('#wlGrid').hidden=all.length===0;
  $('#wlFilters').hidden=all.length===0; $('#wlSortWrap').hidden=all.length===0;
  $('#wlClear').disabled=!all.length; $('#wlAddAll').disabled=!all.length;
  $$('[data-i18n]').forEach((el)=>{const v=t[el.dataset.i18n];if(v)el.textContent=v;});
  $('#wlSort').value=sort; $('#wlLang').textContent=t.lang;
  const summaryTitle = document.querySelector('[data-summary-eyebrow]'); if (summaryTitle) summaryTitle.textContent = t.summaryEyebrow;

  const budgetUnit = document.querySelector('[data-budget-unit]'); if (budgetUnit) budgetUnit.textContent = t.million;
  const budgetUsage = document.querySelector('[data-budget-usage]'); if (budgetUsage) budgetUsage.textContent = lang === 'fa' ? 'از بودجه' : 'of budget';
  document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';
  document.title=t.title+' | MERGEN';updateBadge();
}
function add(p) { addToCart(p,p.finishes[Math.min(finishChoice[p.id]||0,p.finishes.length-1)]); }
function bind() {
  $('#wlGrid').addEventListener('click',(e)=>{
    const b=e.target.closest('[data-act]');if(!b)return;
    const p=PRODUCTS.find((x)=>x.id===b.closest('[data-id]')?.dataset.id);if(!p)return;
    if(b.dataset.act==='remove'){toggleFav(p.id);render();toast(T[lang].removed);}
    if(b.dataset.act==='finish'){finishChoice[p.id]=Number(b.dataset.index);render();}
    if(b.dataset.act==='cart'){add(p);render();toast(T[lang].added);}
  });
  $('#wlFilters').addEventListener('click',(e)=>{const b=e.target.closest('[data-filter]');if(b){filter=b.dataset.filter;render();}});
  $('#wlSort').addEventListener('change',(e)=>{sort=e.target.value;render();});
  $('#wlBudget').addEventListener('change',(e)=>{budget=Math.max(1,Number(e.target.value)||1);sv('mergen-budget',budget);render();});
  $('#wlAddAll').addEventListener('click',()=>{favoriteIds().map((id)=>PRODUCTS.find((p)=>p.id===id)).filter(Boolean).forEach(add);render();toast(T[lang].allAdded);});
  $('#wlClear').addEventListener('click',()=>{favoriteIds().forEach(toggleFav);render();toast(T[lang].cleared);});
  $('#wlCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(favoriteIds().map((id)=>{const p=PRODUCTS.find((x)=>x.id===id);return (lang==='fa'?p.name:p.en)+' — '+price(p.price);}).join('\n'));toast(T[lang].copied);}catch{toast(T[lang].copyFailed);}});
  $('#wlLang').addEventListener('click',()=>{lang=lang==='fa'?'en':'fa';sv('mergen-lang',lang);render();});
  addEventListener('storage',(e)=>{if(e.key===FAV_KEY||e.key===CART_KEY)render();});
}
function initFavoriteSync() {
  const buttons = $('[data-wishlist-toggle]');
  if (!buttons.length) return;
  const currentId = () => {
    const go = $('#go');
    if (go) {
      const href = go.getAttribute('href') || '';
      return new URL(href, location.href).searchParams.get('id');
    }
    return new URLSearchParams(location.search).get('id');
  };
  const paint = () => {
    const id = currentId();
    const active = !!id && favs().has(id);
    buttons.forEach((button) => {
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', active ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها');
      const label = button.querySelector('[data-wishlist-label]');
      if (label) label.textContent = active ? 'ذخیره شده' : 'افزودن به علاقه‌مندی‌ها';
    });
  };
  buttons.forEach((button) => button.addEventListener('click', () => {
    const id = currentId();
    if (!id) return;
    toggleFav(id);
    paint();
  }));
  addEventListener('storage', (event) => { if (event.key === FAV_KEY) paint(); });
  const go = $('#go');
  if (go) new MutationObserver(paint).observe(go, { attributes: true, attributeFilter: ['href'] });
  paint();
}
function init() {
  if (document.body.classList.contains('wl-page')) {
    migrate();
    initSiteChrome();
    bind();
    render();
  }
  initFavoriteSync();
}
document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', init, { once: true })
  : init();
