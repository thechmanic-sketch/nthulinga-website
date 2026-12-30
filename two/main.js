gsap.registerPlugin(ScrollTrigger);
const NS = 'http://www.w3.org/2000/svg';

/* 1. Venetian blinds: they are one of his services, so they open the site. */
const slats = $('.slats'), cord = $('.cord'), N = 15;
slats.style.gridTemplateRows = `repeat(${N},1fr)`; slats.innerHTML = '<i></i>'.repeat(N);
const S = $$('i', slats); let shut = false;
function blinds(close, dur = 1.3) {
  shut = close; cord.textContent = close ? 'Open the blinds' : 'Close the blinds'; cord.setAttribute('aria-pressed', close);
  if (calm) dur = 0;
  // Tilt first, then pull up, the way a real blind works.
  const t = gsap.timeline({ defaults: { overwrite: 'auto' } });
  const up = i => -(slats.clientHeight / N) * i - slats.clientHeight / N;
  if (close) t.to(S, { y: 0, duration: dur * .7, ease: 'power2.out' }).to(S, { rotationX: 0, duration: dur * .6, stagger: dur * .015, ease: 'power2.inOut' });
  else t.to(S, { rotationX: 80, duration: dur * .8, stagger: dur * .025, ease: 'power2.inOut' }).to(S, { y: up, duration: dur * 1.1, ease: 'power3.inOut' }, '+=' + dur * .35);
}
gsap.delayedCall(calm ? 0 : .5, () => blinds(false, 1.5));
cord.addEventListener('click', () => blinds(!shut));

/* 2. Statement reads itself in, word by word */
if (!calm) {
  const l = $('.lead'); l.innerHTML = l.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  gsap.from('.lead span', { opacity: .18, stagger: .05, scrollTrigger: { trigger: l, start: 'top 80%', end: 'bottom 50%', scrub: true } });
}

/* 3. Service list drives one picture, wiped in like a sliding panel */
const show = $('.show'), links = $$('.services a[data-pic]'); let cur, z = 1;
function pic(a) {
  if (cur === a) return; cur = a; links.forEach(l => l.classList.toggle('on', l === a));
  const im = new Image(); im.src = `../img/${a.dataset.pic}.webp`; im.alt = ''; im.style.zIndex = ++z; show.append(im);
  if (!calm) gsap.fromTo(im, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .8, ease: 'power3.inOut' });
  while (show.children.length > 3) show.firstChild.remove();
}
if (matchMedia('(min-width:901px)').matches) { pic(links[0]); links.forEach(a => ['pointerenter', 'focus'].forEach(e => a.addEventListener(e, () => pic(a)))); }
$$('[data-job]').forEach(a => a.addEventListener('click', () => { $('[name=job]').value = a.dataset.job; }));

/* 4. Office plan draws itself */
let g = ''; for (let x = 60; x < 740; x += 40) g += `M${x} 24V536`; for (let y = 60; y < 540; y += 40) g += `M24 ${y}H736`;
const gp = document.createElementNS(NS, 'path'); gp.setAttribute('d', g); $('#plan .grid').append(gp);
const lis = $$('.office li'), step = i => lis.forEach((l, k) => l.classList.toggle('on', k === i));
if (!calm) {
  const pen = $$('#plan .shell path, #plan .walls path'); pen.forEach(p => { const L = p.getTotalLength(); gsap.set(p, { strokeDasharray: L, strokeDashoffset: L }); });
  const t = gsap.timeline({ scrollTrigger: { trigger: '.office', start: 'top top', end: '+=260%', pin: true, scrub: .5, onUpdate: s => step(Math.min(3, Math.floor(s.progress * 4.05))) } });
  gsap.to('#plan .shell path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.office', start: 'top 75%', end: 'top top', scrub: .5 } });
  t.to({}, { duration: 1 })
   .to('#plan .walls path', { strokeDashoffset: 0, duration: .8, stagger: .06, ease: 'none' }, 1.05)
   .from('#plan .names text', { opacity: 0, stagger: .06, duration: .2 }, 1.7)
   .from('#plan .furn rect', { scale: 0, transformOrigin: '50% 50%', stagger: .045, duration: .3, ease: 'back.out(1.6)' }, 2.05)
   .from('#plan .grid', { opacity: 0, duration: .5 }, 3.05)
   .from('#plan .blinds path', { opacity: 0, duration: .4 }, 3.4).to({}, { duration: .3 });
} else lis.forEach(l => l.classList.add('on')), $('.office ol').classList.add('all');

/* 5. Projects open like sliding doors, alternating sides */
if (!calm) $$('.wall figure').forEach((f, i) => gsap.fromTo($('.zoom', f), { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: f, start: 'top 82%' } }));
if (!calm) gsap.from('.process li', { x: 80, opacity: 0, stagger: .14, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.process ol', start: 'top 80%' } });
