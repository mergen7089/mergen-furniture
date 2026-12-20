// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeMaterialLibrary() {
/* ==========================================================
   SECTION 15 MATERIAL LIBRARY / OFF-CANVAS / SUPPORT
   ========================================================== */
try {
(function(){const materials=document.getElementById('materialsCanvas'),
open=document.getElementById('materialsOpen'),
close=document.getElementById('materialsClose'),
grid=document.getElementById('materialGrid');
if(materials&&open&&close){open.addEventListener('click',
()=>{materials.classList.add('open');
materials.setAttribute('aria-hidden','false');
document.body.classList.add('canvas-open')});
close.addEventListener('click',
()=>{materials.classList.remove('open');
materials.setAttribute('aria-hidden','true');
document.body.classList.remove('canvas-open')});
materials.addEventListener('click',
e=>{if(e.target===materials)close.click()})}
const materialData={wood:[['بلوط طبیعی','./img/placeholders/ph-3.svg'],
['گردو','./img/placeholders/ph-2.svg'],
['راش','./img/placeholders/ph-6.svg'],
['ونگه','./img/placeholders/ph-5.svg']],
color:[['سبز مرگن','#173b32'],
['سبز تیره','#0b1713'],
['زغالی','#171b19'],
['کرم گرم','#c9bca7'],
['سفید گرم','#eee9df'],
['قهوه‌ای گردویی','#4b3628']],
vacuum:[['روکش چوب','./img/placeholders/ph-1.svg'],
['مات سنگ','./img/placeholders/ph-2.svg'],
['طرح مرمر','./img/placeholders/ph-2.svg'],
['طرح بتن','./img/placeholders/ph-1.svg']],
fabric:[['Linen 01','./img/placeholders/ph-5.svg'],
['Boucle 02','./img/placeholders/ph-1.svg'],
['Velvet 03','./img/placeholders/ph-1.svg'],
['Texture 04','./img/placeholders/ph-6.svg']]};
function renderMaterial(type){if(!grid)return;
    grid.innerHTML=materialData[type].map(x=>type==='color'?
    `<button class="mm-swatch">
    <span style="background:${x[1]}"></span>
    <b>${x[0]}</b></button>`:
    `<button class="mm-sample">
    <img src="${x[1]}" alt="${x[0]}">
    <b>${x[0]}</b></button>`)
    .join('')}document.querySelectorAll('.mm-tab').
    forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('.mm-tab').
    forEach(x=>x.classList.remove('active'));t.classList.add('active');
    renderMaterial(t.dataset.material)}));renderMaterial('wood');
    const support=document.getElementById('supportButton'),
    panel=document.getElementById('supportPanel'),
    sc=document.getElementById('supportClose');
    function toggleSupport(v){panel.classList.toggle('open',v);
    panel.setAttribute('aria-hidden',String(!v))}
    support&&support.addEventListener('click',()=>toggleSupport(!panel.classList.contains('open')));
    sc&&sc.addEventListener('click',()=>toggleSupport(false));
    document.addEventListener('click',e=>{if(panel&&panel.classList.contains('open')&&!
    panel.contains(e.target)&&!support.contains(e.target))toggleSupport(false)});
    document.addEventListener('keydown',
    e=>{if(e.key==='Escape'){if(materials&&materials.classList.contains('open'))
    close.click();if(panel&&panel.classList.contains('open'))toggleSupport(false)}})})();
} catch (e) { console.error('MERGEN JS [SECTION 15 MATERIAL LIBRARY / OFF-CANVAS / SUPPORT]:', e); }

}
