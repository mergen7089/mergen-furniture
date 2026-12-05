(() => {
  const KEY='mergen-favorites';
  const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY));return new Set(Array.isArray(x)?x:[])}catch{return new Set()}};
  const write=(s)=>{try{localStorage.setItem(KEY,JSON.stringify([...s]))}catch{}};
  const button=document.querySelector('[data-wishlist-toggle]');
  if(!button)return;
  const idNow=()=>{const go=document.querySelector('#go');if(go){const href=go.getAttribute('href')||'';return new URL(href,location.href).searchParams.get('id')}return new URLSearchParams(location.search).get('id')};
  const paint=()=>{const id=idNow(),on=!!id&&read().has(id);button.classList.toggle('is-active',on);button.setAttribute('aria-pressed',String(on));button.setAttribute('aria-label',on?'حذف از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها');const label=button.querySelector('[data-wishlist-label]');if(label)label.textContent=on?'ذخیره شده':'افزودن به علاقه‌مندی‌ها'};
  button.addEventListener('click',()=>{const id=idNow();if(!id)return;const s=read();s.has(id)?s.delete(id):s.add(id);write(s);paint()});
  addEventListener('storage',(e)=>{if(e.key===KEY)paint()});
  const go=document.querySelector('#go');if(go)new MutationObserver(paint).observe(go,{attributes:true,attributeFilter:['href']});
  paint();
})();