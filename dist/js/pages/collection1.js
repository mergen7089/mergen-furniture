/* JavaScript اختصاصی صفحه collection1؛ از HTML جدا شده تا ساختار صفحه سبک بماند. */
const c=document.querySelector('.cursor');addEventListener('mousemove',e=>{c.style.left=e.clientX+'px';c.style.top=e.clientY+'px'});
document.querySelectorAll('.swatch').forEach((s,i)=>s.addEventListener('click',()=>{document.querySelector('.materialVisual .label').textContent=['Forest / Velvet / Brushed Brass','Walnut / Leather / Smoked Metal','Stone / Linen / Champagne','Black / Bouclé / Graphite'][i]}));
