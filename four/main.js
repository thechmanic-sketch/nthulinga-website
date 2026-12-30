gsap.registerPlugin(ScrollTrigger);
const small = matchMedia('(max-width:820px)').matches;

/* 1. Hero */
const JOBS = [['kitchen-black', 'Matte black kitchen'], ['kitchen-island', 'Kitchen with island'], ['wardrobe-desk', 'Fitted wardrobe with dressing table'], ['kitchen-white', 'White kitchen, granite tops']];
const cap = $('.ctl p'), hold = $('.hold'), pin = $('.pin'); cap.textContent = JOBS[0][1];
let wall = null, job = 0, paused = false, busy = true, timer;
if (!calm) wall = blockWall($('.pin canvas'), JOBS.map(j => `../img/${j[0]}.webp`), { small });
if (wall) {
  pin.classList.add('live');
  const wait = () => { timer?.kill(); if (!paused) timer = gsap.delayedCall(4.6, () => scrollY < innerHeight * .4 ? next() : wait()); };
  function next() {
    if (busy) return; busy = true; job++;
    // Every wave starts from a different corner.
    [wall.fx, wall.fy] = [[1, -1], [0, 0], [-1, -1], [1, 1]][job % 4]; cap.textContent = JOBS[job % 4][1];
    gsap.to(wall, { turn: job, duration: 2.6, ease: 'none', onComplete() { if (job % 4 === 0) wall.turn = job = 0; busy = false; wait(); } });
  }
  wall.first.then(() => gsap.to(wall, { enter: 1, duration: 3.4, ease: 'power1.inOut' }));
  Promise.all([wall.all, new Promise(r => setTimeout(r, 3600))]).then(() => { busy = false; wait(); });
  $('.next').addEventListener('click', next);
  hold.addEventListener('click', () => { paused = !paused; hold.textContent = paused ? 'Play' : 'Pause'; hold.setAttribute('aria-pressed', paused); wait(); });
  if (small || !matchMedia('(hover:hover)').matches) { wall.mz = .8; gsap.to(wall, { mx: .75, duration: 3.1, yoyo: true, repeat: -1, ease: 'sine.inOut' }); gsap.to(wall, { my: -.7, duration: 4.3, yoyo: true, repeat: -1, ease: 'sine.inOut' }); }
  else { const X = gsap.quickTo(wall, 'mx', { duration: .7 }), Y = gsap.quickTo(wall, 'my', { duration: .7 }), Z = gsap.quickTo(wall, 'mz', { duration: .9 });
    pin.addEventListener('pointermove', e => { X(e.clientX / innerWidth * 2 - 1); Y(e.clientY / innerHeight * 2 - 1); Z(1); }); pin.addEventListener('pointerleave', () => Z(0)); }
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: .4, onToggle: s => { wall.on = s.isActive || scrollY < innerHeight; } } })
    .to(wall, { leave: 1, duration: 1, ease: 'none' }, 0).to('.say', { yPercent: 110, duration: .3, ease: 'power2.in' }, 0).to('.ctl', { autoAlpha: 0, duration: .12 }, 0)
    .fromTo('.behind p', { scale: .55 }, { scale: 1, duration: 1, ease: 'power2.out' }, 0).to({}, { duration: .15 });
} else {
  $('.hero').style.height = '100svh'; $('.behind').hidden = true; $('.behind').style.display = 'none'; hold.remove();
  $('.next').addEventListener('click', () => { job = (job + 1) % 4; const i = $('.still'); i.src = `../img/${JOBS[job][0]}.webp`; i.alt = cap.textContent = JOBS[job][1]; });
}

if (!calm) {
  /* 2. Each problem hangs from one screw, then the screw turns and it swings level */
  $$('.pains article').forEach((a, i) => {
    const h = $('h3', a);
    gsap.timeline({ scrollTrigger: { trigger: a, start: 'top 92%', end: 'top 42%', scrub: .7 } })
      .fromTo(h, { rotation: i % 2 ? 5 : 3.5, '--rot': '-300deg' }, { rotation: 0, '--rot': '0deg', ease: 'power3.out', duration: 1 }, 0)
      .from($('p', a), { x: 90, opacity: 0, duration: .45 }, .5);
  });

  /* 3. Fly through the rooms: each photo comes from far away and passes you */
  const figs = $$('.deep figure'), side = small ? 0 : 24;
  gsap.set(figs, { xPercent: -50, yPercent: -46 });
  const f = gsap.timeline({ scrollTrigger: { trigger: '.fly', start: 'top top', end: '+=520%', pin: '.deep', scrub: .5 } });
  f.fromTo('.deep h2', { scale: 1 }, { scale: 5, opacity: 0, duration: 1, ease: 'power2.in' }, 0);
  figs.forEach((g, i) => {
    const t = .55 + i, s = i % 2 ? 1 : -1, last = i === figs.length - 1; gsap.set(g, { zIndex: 20 - i });
    f.fromTo(g, { z: -5200, x: () => -s * innerWidth * .5, rotationY: s * 50, opacity: 0 }, { z: -60, x: () => s * innerWidth * side / 200, rotationY: -s * 7, duration: 1.15, ease: 'power2.out' }, t).to(g, { opacity: 1, duration: .25 }, t);
    if (!last) f.to(g, { z: 860, x: () => s * innerWidth * .55, rotationY: -s * 35, duration: .75, ease: 'power2.in' }, t + 1.15).to(g, { opacity: 0, duration: .15 }, t + 1.7);
  });
  f.to({}, { duration: .5 });

  /* 5. Shop answers get crossed out, row by row */
  gsap.to('.why td:nth-child(2)', { textDecorationColor: '#fff', stagger: .25, duration: .4, scrollTrigger: { trigger: '.why table', start: 'top 65%' } });
  gsap.from('.why tbody td:nth-child(3)', { scaleX: 0, transformOrigin: '0 50%', stagger: .25, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: '.why table', start: 'top 65%' } });
  gsap.fromTo('.biz>img', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: { trigger: '.biz', start: 'top 85%', end: 'top 20%', scrub: .4 } });

  /* 6. The tape pulls out as you scroll */
  gsap.fromTo('.strip', { clipPath: small ? 'inset(0 0 96% 0)' : 'inset(0 96% 0 0)' }, { clipPath: 'inset(0 0% 0% 0)', ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top 85%', end: small ? 'bottom 75%' : 'top 30%', scrub: .4 } });
} else $('.fly').classList.add('still-fly');

/* 4. Kitchen planner: boxes drawn at an angle, back ones first */
const kit = $('#kit'), svg = $('.plan svg'), C = { 'matte black': '#30363a', 'gloss white': '#f6f6f2', 'wood grain': '#b98a5a', 'lime green': '#a7b860', 'black granite': '#23272a', 'grey granite': '#8c9294', 'wood top': '#c99a62' };
const shade = (h, k) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('');
const P = (x, y, z) => [450 + (x - y) * 96, 190 + (x + y) * 50 - z * 104].map(n => n.toFixed(1)).join(' ');
const poly = (c, ...p) => `<path d="M${p.join('L')}Z" fill="${c}" stroke="#4a3f38" stroke-width="1.6" stroke-linejoin="round"/>`;
const cube = (x, y, z, w, d, h, c) => poly(shade(c, .72), P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)) + poly(shade(c, .9), P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)) + poly(shade(c, 1.08), P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h));
function kitchen(move) {
  const { s, d, t } = Object.fromEntries(new FormData(kit)), D = C[d], T = C[t], U = [];
  const base = (x, y, w, dd) => U.push([x + y, cube(x, y, 0, w, dd, .8, D) + cube(x, y, .8, w, dd, .07, T)]), top = (x, y, w, dd) => U.push([x + y + .01, cube(x, y, 1.42, w, dd, .62, D)]);
  U.push([0, cube(0, 0, 0, .7, .7, 2.04, '#dfe3e2')]);
  for (let i = 0; i < 4; i++) { base(.7 + i * .8, 0, .8, .65); if (i !== 1) top(.7 + i * .8, 0, .8, .36); }
  U.push([1.52, cube(1.65, 0, 1.35, .5, .3, .7, '#c3c9ca')]);
  if (s !== 'one wall' && s !== 'island') for (let i = 0; i < 3; i++) { base(0, .7 + i * .8, .65, .8); if (i < 2) top(0, .7 + i * .8, .36, .8); }
  if (s === 'U shape') for (let i = 0; i < 3; i++) base(3.25, .65 + i * .8, .65, .8);
  if (s === 'island') for (let i = 0; i < 2; i++) base(1.3 + i * .9, 1.9, .9, .85);
  U.sort((a, b) => a[0] - b[0]);
  svg.innerHTML = poly('#e6d2b3', P(0, 0, 0), P(4.1, 0, 0), P(4.1, 3.6, 0), P(0, 3.6, 0)) + poly('#f7f3ea', P(0, 0, 0), P(4.1, 0, 0), P(4.1, 0, 2.3), P(0, 0, 2.3)) + poly('#e9e2d3', P(0, 0, 0), P(0, 3.6, 0), P(0, 3.6, 2.3), P(0, 0, 2.3)) + U.map(u => `<g class="u">${u[1]}</g>`).join('');
  if (move && !calm) gsap.from('.plan .u', { y: -260, opacity: 0, duration: .55, stagger: .035, ease: 'back.out(1.5)' });
  $('#kitsend').href = waLink(`Hello ${CLIENT.name}, I planned a kitchen on your website and would like a free quote.\nShape: ${s}\nDoors: ${d}\nTop: ${t}`);
}
kit.addEventListener('change', e => kitchen(e.target.name === 's')); kitchen();
if (!calm) ScrollTrigger.create({ trigger: '.plan', start: 'top 55%', once: true, onEnter: () => kitchen(true) });
$$('[data-job]').forEach(a => a.addEventListener('click', () => { $('[name=job]').value = a.dataset.job; }));
