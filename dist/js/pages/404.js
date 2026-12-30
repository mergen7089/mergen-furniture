/* MERGEN — 404: تیغه‌ی CNC عدد را روی تخته حک می‌کند */
PAGES['404'] = function () {
  const cuts = [...document.querySelectorAll('.nf-cut path')], bit = document.getElementById('nfBit'), dust = document.getElementById('nfDust');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cuts.forEach((c) => { c.style.strokeDasharray = c.style.strokeDashoffset = c.getTotalLength(); c.style.visibility = 'hidden'; });
  bit.removeAttribute('hidden');
  let i = 0, done = 0, last, frame = 0;
  const step = (now) => {
    const path = cuts[i], length = path.getTotalLength();
    done = Math.min(length, done + Math.min(40, now - (last ?? now)) * 0.34);
    last = now;
    path.style.visibility = '';
    path.style.strokeDashoffset = length - done;
    const at = path.getPointAtLength(done);
    bit.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${(now * 1.4) % 360})`);
    if (++frame % 3 === 0) {
      const chip = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      chip.setAttribute('cx', at.x); chip.setAttribute('cy', at.y); chip.setAttribute('r', 1.5 + Math.random() * 2.5);
      chip.style.setProperty('--x', `${Math.random() * 90 - 45}px`);
      chip.addEventListener('animationend', () => chip.remove());
      dust.append(chip);
    }
    if (done >= length) { i++; done = 0; }
    if (i < cuts.length) requestAnimationFrame(step); else bit.setAttribute('hidden', '');
  };
  setTimeout(() => requestAnimationFrame(step), 500);
};
