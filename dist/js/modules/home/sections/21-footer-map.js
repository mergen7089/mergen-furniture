// راه‌انداز مستقل این بخش از صفحه اصلی مرگن.
export function initHomeFooterMap() {
/* ==========================================================
   SECTION 18 FOOTER — افکت هاور نقشه اتاق‌ها
   ========================================================== */
try {
(()=>{const f=document.querySelector('.mergen-footer');
if(!f)return;const plan=f.querySelector('.plan');
const rooms=[...f.querySelectorAll('.room')];
rooms.forEach(r=>{r.addEventListener('mouseenter',()=>{f.classList.add('room-focus');
rooms.forEach(x=>x.classList.toggle('is-hovered',x===r))});
r.addEventListener('mouseleave',()=>{f.classList.remove('room-focus');
rooms.forEach(x=>x.classList.remove('is-hovered'))})});
plan.addEventListener('mousemove',e=>{const b=plan.getBoundingClientRect();
    const x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    rooms.forEach((r,i)=>{const dx=x*(i%3-1)*10,dy=y*(i%2-.5)*8;
        r.style.transform=`translate3d(${dx}px,${dy}px,0)`})});
        plan.addEventListener('mouseleave',()=>rooms.forEach(r=>r.style.transform=''));
    })();
} catch (e) { console.error('MERGEN JS [SECTION 18 FOOTER — افکت هاور نقشه اتاق‌ها]:', e); }

}
