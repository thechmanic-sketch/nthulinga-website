gsap.registerPlugin(ScrollTrigger);

/* 1. Hero: solve the font width so word + photo always fill the row. */
const rows = $$('.hero .row').map((el, i) => ({ el, b: $('b', el), i, s: [.42, .3, .55][i] }));
function measure() {
  for (const r of rows) {
    const W = r.el.clientWidth, H = r.el.clientHeight, b = r.b;
    b.style.fontSize = '100px'; b.style.fontStretch = '50%'; const n = b.offsetWidth / 100;
    b.style.fontStretch = '150%'; const w = b.offsetWidth / 100;
    const fs = Math.min(H * 1.02, W * .8 / n);
    b.style.fontSize = fs + 'px'; Object.assign(r, { W, min: n * fs, max: w * fs });
  }
  draw();
}
function draw() {
  for (const r of rows) {
    const want = r.min + (Math.min(r.max, r.W * .97) - r.min) * r.s;
    r.b.style.fontStretch = 50 + 100 * (want - r.min) / (r.max - r.min) + '%';
  }
}
document.fonts.load('850 100px Anybody').then(measure);
addEventListener('resize', measure);
if (!calm) {
  const seen = { on: true };
  const loop = gsap.timeline({ repeat: -1, yoyo: true, onUpdate: draw, defaults: { duration: 3.4, ease: 'power2.inOut' } });
  loop.to(rows[0], { s: .95 }, 0).to(rows[1], { s: .92 }, .5).to(rows[2], { s: .1 }, 1)
      .to(rows[0], { s: .08 }, 4).to(rows[1], { s: .35 }, 4.5).to(rows[2], { s: .9 }, 5);
  ScrollTrigger.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: t => loop.paused(!t.isActive) });
}

/* 2. A cabinet made of real boxes in CSS 3D. No 3D library, so it costs almost no data. */
const FIN = { walnut: ['#8b5e3c', '#6f4a2e', '#a4734b'], 'pale oak': ['#d9bd95', '#bd9f75', '#e6cfab'], 'gloss white': ['#fbfcfb', '#d5dbd7', '#fff'], 'matte black': ['#2b2f31', '#1b1e1f', '#3b4042'], 'lime green': ['#a7b860', '#8a9a4b', '#bac978'] };
const IN = ['#f3ead9', '#dccfb6', '#fbf5e8'];
function box(w, h, d, x, y, z, [front, side, top]) {
  const e = document.createElement('div'); e.className = 'bx';
  const f = (fw, fh, t, c) => `<div class="fc" style="width:${fw}px;height:${fh}px;margin:${-fh / 2}px 0 0 ${-fw / 2}px;background:${c};transform:${t}"></div>`;
  e.innerHTML = f(w, h, `translateZ(${d / 2}px)`, front) + f(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, side)
    + f(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, side) + f(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, side)
    + f(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, top) + f(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, side);
  gsap.set(e, { x, y, z }); e.home = { x, y, z }; return e;
}
function cabinet(root, W, H, fin, unit) {
  root.innerHTML = '';
  const w = W * unit, h = H * unit, d = 60 * unit, t = 4 * unit + 2, c = FIN[fin], parts = [], doors = [];
  const add = (...a) => { const b = box(...a); root.append(b); parts.push(b); return b; };
  add(w, h, 2, 0, 0, -d / 2, IN);
  add(t, h, d, -w / 2 + t / 2, 0, 0, c); add(t, h, d, w / 2 - t / 2, 0, 0, c);
  add(w, t, d, 0, -h / 2 + t / 2, 0, c); add(w, t, d, 0, h / 2 - t / 2, 0, c);
  const n = Math.max(2, Math.round(W / 55)), bays = Math.ceil(n / 2), bw = (w - t) / bays;
  for (let i = 0; i < bays; i++) {
    const cx = -w / 2 + t / 2 + bw * (i + .5);
    if (i) add(t, h - 2 * t, d * .95, cx - bw / 2, 0, -1, IN);
    add(bw - t, t * .8, d * .9, cx, -h * .3, -1, IN);
    if (i % 2) for (const k of [-.08, .12, .3]) add(bw - t, t * .8, d * .9, cx, h * k, -1, IN);
    else for (const k of [.24, .38]) { const dr = add(bw - t * 1.6, h * .125, d * .85, cx, h * k, 0, c); dr.drawer = 1; }
  }
  const dw = w / n;
  for (let i = 0; i < n; i++) {
    const left = i % 2 === 0, hg = document.createElement('div'); hg.className = 'hinge';
    const slab = box(dw - 2, h - 2, t * .8, left ? dw / 2 : -dw / 2, 0, 0, c);
    const knob = box(3 + unit, h * .16, 5, left ? dw - 9 - unit * 3 : -dw + 9 + unit * 3, 0, t, ['#c9ced0', '#8d9496', '#e8ecee']);
    hg.append(slab, knob); hg.swing = left ? -1 : 1;
    hg.home = { x: -w / 2 + dw * (left ? i : i + 1), y: 0, z: d / 2 + t * .5 };
    gsap.set(hg, hg.home); root.append(hg); doors.push(hg);
  }
  return { parts, doors };
}
const unitFor = (el, W, H) => Math.min(el.clientWidth * .62 / W, el.clientHeight * .66 / H);

const demo = $('#demo'), small = matchMedia('(max-width:800px)').matches;
const D = cabinet(demo, 220, 240, 'walnut', unitFor($('.build .stage'), 220, 240));
gsap.set(demo, { rotationX: -10, rotationY: -28 });
const lis = $$('.steps li');
if (calm) {
  $('.build').style.height = 'auto'; $('.build .stage').style.minHeight = '70vh';
  $('.steps').style.display = 'block'; lis.forEach(l => l.style.margin = '2rem 0');
  D.doors.forEach(d => gsap.set(d, { rotationY: d.swing * 70 }));
} else {
  const far = gsap.utils.random(0, 1, .01, true), tl = gsap.timeline({ scrollTrigger: { trigger: '.build', start: 'top top', end: '+=320%', pin: true, scrub: .6 } });
  gsap.set(lis.slice(1), { autoAlpha: 0, y: 60 });
  const all = [...D.parts, ...D.doors], R = small ? 200 : 360;
  // Boards start as a loose cloud, line up as a cut stack, then slot home.
  all.forEach((p, i) => {
    const a = i / all.length * 6.28;
    tl.fromTo(p, { x: Math.cos(a) * R, y: Math.sin(a) * R * .75, z: -200 + far() * 500, rotationX: far() * 200 - 100, rotationY: far() * 200 - 100, rotationZ: far() * 120 - 60 },
      { x: (i - all.length / 2) * (small ? 11 : 20), y: 0, z: 0, rotationX: 0, rotationY: 62, rotationZ: 0, duration: 1.4, ease: 'power2.inOut' }, .1 + i * .012);
  });
  D.parts.forEach((p, i) => tl.to(p, { ...p.home, rotationY: 0, duration: .8, ease: 'power3.inOut' }, 1.9 + i * .07));
  D.doors.forEach((p, i) => tl.to(p, { ...p.home, rotationY: p.swing * 95, duration: .8, ease: 'power3.inOut' }, 3 + i * .1));
  tl.to(demo, { rotationY: 24, duration: 3.2, ease: 'none' }, .8);
  D.doors.forEach(d => tl.to(d, { rotationY: 0, duration: .7, ease: 'power2.in' }, 4.1));
  tl.to(demo, { rotationY: -14, rotationX: -5, scale: 1.08, duration: .9, ease: 'power2.out' }, 4.3).to({}, { duration: .4 });
  [1.2, 2.3, 3.8].forEach((t, i) => tl.to(lis[i], { autoAlpha: 0, y: -60, duration: .25 }, t).to(lis[i + 1], { autoAlpha: 1, y: 0, duration: .3 }, t + .2));
}

/* 3. Sliding doors menu */
const arts = $$('.doors article');
arts.forEach(a => {
  const go = () => arts.forEach(o => { o.classList.toggle('on', o === a); $('button', o).setAttribute('aria-expanded', o === a); });
  $('button', a).addEventListener('click', go);
  if (matchMedia('(hover:hover) and (min-width:801px)').matches) a.addEventListener('pointerenter', go);
});

/* 4. Sizer */
const sz = $('#sizer'), tool = $('#tool'), st = tool.parentElement; let T, open = false;
gsap.set(tool, { rotationX: -8, rotationY: -24 });
function size() {
  const { w, h, f } = Object.fromEntries(new FormData(sz));
  // One fixed scale for all sizes, so a bigger wall really looks bigger.
  T = cabinet(tool, +w, +h, f, Math.min(st.clientWidth * .74 / 420, st.clientHeight * .76 / 300));
  T.doors.forEach(d => gsap.set(d, { rotationY: open ? d.swing * 100 : 0 }));
  $('#wo').textContent = (w / 100).toFixed(1) + ' m'; $('#ho').textContent = (h / 100).toFixed(1) + ' m';
  $('#send').href = waLink(`Hello ${CLIENT.name}, I would like a price for a fitted wardrobe.\nWidth: ${w / 100} m\nHeight: ${h / 100} m\nFinish: ${f}`);
}
sz.addEventListener('input', size); addEventListener('resize', size); size();
$('#open').addEventListener('click', e => {
  open = !open; e.target.textContent = open ? 'Close the doors' : 'Open the doors';
  T.doors.forEach((d, i) => gsap.to(d, { rotationY: open ? d.swing * 100 : 0, duration: calm ? 0 : .9, delay: calm ? 0 : i * .06, ease: 'power2.inOut' }));
});
if (!calm) st.parentElement.addEventListener('pointermove', e => gsap.to(tool, { rotationY: -30 + 50 * e.clientX / innerWidth, duration: .8 }));

/* 5. Work rail slides along its skirting board while you scroll */
const rail = $('.rail');
if (!small && !calm) {
  const dist = () => rail.scrollWidth - innerWidth;
  gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.work', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .5, invalidateOnRefresh: true } });
} else if (!small) { rail.style.width = 'auto'; rail.style.overflowX = 'auto'; }

/* 6. Last headline stretches to fit as it arrives */
if (!calm) gsap.fromTo('.fit', { fontStretch: '50%' }, { fontStretch: '130%', ease: 'none', scrollTrigger: { trigger: '.quote', start: 'top 90%', end: 'top 15%', scrub: true } });
