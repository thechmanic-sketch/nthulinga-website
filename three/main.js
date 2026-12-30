gsap.registerPlugin(ScrollTrigger);
const small = matchMedia('(max-width:800px)').matches;

/* Build the scene */
$('#rays').innerHTML = Array.from({ length: 24 }, (_, i) => `<path d="M800 560L${760} -500h80z" fill="#ead9b5" transform="rotate(${i * 15} 800 560)"/>`).join('');
let br = ''; for (let y = 190; y < 420; y += 14) br += `M40 ${y}H600`; for (let y = 190, k = 0; y < 420; y += 14, k++) for (let x = 40 + (k % 2) * 14; x < 600; x += 28) br += `M${x} ${y}v14`;
$('#bricks').innerHTML = `<path d="${br}" stroke="#693d2e" stroke-width="1.6"/>`;
$('#iron').innerHTML = `<path d="${Array.from({ length: 26 }, (_, i) => `M${70 + i * 20} 50L${i * 25.6} 180`).join('')}" stroke="#a3adb0" stroke-width="4"/>`;
$('#trees').innerHTML = [[120, 740, 1.1], [330, 725, .7], [1280, 730, .8], [1480, 735, 1.15]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0h14l-3-120h-8z" fill="#5b3018"/><g class="crown"><ellipse cx="0" cy="-140" rx="105" ry="34" fill="#4c5a47"/><ellipse cx="26" cy="-166" rx="66" ry="24" fill="#66755c"/></g></g>`).join('');

$('.walk').innerHTML = ROOMS.map(o => `<article class="room" style="background:${o.wall}">
  <div class="tx"><h2><b lang="ny">${o.ny}</b><small>${o.en}</small></h2><p>${o.txt}</p><a class="go" href="${o.to}.html">See more</a></div>
  <div class="frame"><button class="zoom"><img src="../img/${o.img}.webp" alt="${o.alt}"></button></div>
  <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMax ${small ? 'meet' : 'slice'}" aria-hidden="true"><rect x="-1200" y="636" width="3600" height="200" fill="${o.floor}"/>${o.art}</svg></article>`).join('');
// These buttons are built here, so they need the large photo view too.
$$('.walk .zoom').forEach(b => b.addEventListener('click', () => { const i = $('img', b), o = $('img', big); o.src = i.src; o.alt = i.alt; $('p', big).textContent = i.alt; big.showModal(); }));

/* Cloth: our own pattern, built from joints a carpenter cuts (dovetails, pegs, finger joints). */
const cloth = $('.chitenge'), T = 150; let tiles = '';
const cols = Math.ceil(innerWidth / T) + 1, rowsN = Math.ceil(innerHeight / T) + 1;
const cell = [
  '<rect width="150" height="150" fill="#3d5561"/><path fill="#d3ad6b" d="M75 75 20 0H130ZM75 75 20 150H130Z"/><path fill="#fff" d="M75 75 0 45V105ZM75 75 150 45V105Z"/><circle cx="75" cy="75" r="16" fill="#97503a"/>',
  '<rect width="150" height="150" fill="#97503a"/><path fill="#d3ad6b" d="M0 0h25v50h25V0h25v50h25V0h25v50h25v25H0z"/><path fill="#4a3a30" d="M0 150h25v-50h25v50h25v-50h25v50h25v-50h25V75H0z"/><path fill="#fff" d="M0 71h150v8H0z"/>',
  '<rect width="150" height="150" fill="#4a3a30"/><circle cx="75" cy="75" r="62" fill="#fff"/><circle cx="75" cy="75" r="48" fill="#97503a"/><circle cx="75" cy="75" r="33" fill="#d3ad6b"/><circle cx="75" cy="75" r="17" fill="#3d5561"/>'];
for (let y = 0; y < rowsN; y++) for (let x = 0; x < cols; x++) tiles += `<g transform="translate(${x * T} ${y * T})"><g class="tile">${cell[(x + y * 2) % 3]}</g></g>`;
cloth.innerHTML = tiles;

if (calm) {
  gsap.set('.door i:first-child', { rotationY: -80 }); gsap.set('.door i:last-child', { rotationY: 80 });
  $('.house').classList.add('still');
} else {
  /* Morning: sun up, sign drops on its chains, trees sway */
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('#sun', { y: 420, duration: 2.2 }).from('#m1', { y: 260, duration: 1.4 }, .1).from('#m2', { y: 220, duration: 1.4 }, .25)
    .from('.home', { yPercent: 110, duration: 1.1 }, .5)
    .from('.sign', { yPercent: -190, duration: 1, ease: 'power3.out' }, .7).from('.sign', { rotation: -5, duration: 2.6, ease: 'elastic.out(1,.55)' }, 1.1)
    .from('.hello .ny', { scale: 0, duration: .7, ease: 'back.out(2)' }, 1.5).from('.enter', { autoAlpha: 0, y: 40, duration: .5 }, 2);
  gsap.to('#rays', { rotation: 360, svgOrigin: '800 560', duration: 160, ease: 'none', repeat: -1 });
  gsap.to('.crown', { rotation: 2.5, transformOrigin: '50% 100%', duration: 2.4, yoyo: true, repeat: -1, stagger: .4, ease: 'sine.inOut' });

  /* Scroll: door opens and you walk through it */
  gsap.timeline({ scrollTrigger: { trigger: '.hill', start: () => 'top ' + $('.top').offsetHeight, end: '+=130%', pin: true, scrub: .5 } })
    .to('.door i:first-child', { rotationY: -100, duration: .5 }, 0).to('.door i:last-child', { rotationY: 100, duration: .5 }, 0)
    .to('.hello', { yPercent: -140, duration: .6, ease: 'power2.in' }, 0).to('.enter', { autoAlpha: 0, duration: .15 }, 0)
    .to('.home', { scale: 14, duration: 1, ease: 'power3.in' }, .15).to('.land', { scale: 1.5, transformOrigin: '50% 80%', duration: 1, ease: 'power2.in' }, .15);

  /* Walk sideways through the rooms. Furniture drops in as each room arrives. */
  const walk = $('.walk'), dist = () => walk.scrollWidth - innerWidth;
  const go = gsap.to(walk, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.house', start: 'top top', end: () => '+=' + dist() * (small ? 1.6 : 1.05), pin: true, scrub: .5, invalidateOnRefresh: true } });
  $$('.room').forEach((rm, i) => {
    const t = gsap.timeline({ scrollTrigger: i ? { trigger: rm, containerAnimation: go, start: 'left 62%', toggleActions: 'play none none reverse' } : { trigger: '.house', start: 'top 45%', toggleActions: 'play none none reverse' } });
    t.from($$('.pc', rm), { y: -760, rotation: k => k % 2 ? 9 : -9, transformOrigin: '50% 100%', duration: .85, stagger: .1, ease: 'power3.out' })
     .from($('.frame', rm), { rotation: 16, opacity: 0, duration: 2, ease: 'elastic.out(1,.55)' }, .15)
     .from($('.tx', rm).children, { x: -60, opacity: 0, duration: .5, stagger: .1 }, .1);
  });

  /* Cloth: tiles turn over in a wave */
  gsap.from('.tile', { scaleX: 0, transformOrigin: '50% 50%', duration: .7, ease: 'back.out(1.4)', stagger: { grid: [rowsN, cols], from: 'start', amount: 1.1 }, scrollTrigger: { trigger: '.cloth', start: 'top 60%', toggleActions: 'play none none reverse' } });
  gsap.to('.tile', { rotation: 90, transformOrigin: '50% 50%', ease: 'none', stagger: { grid: [rowsN, cols], from: 'center', amount: .5 }, scrollTrigger: { trigger: '.cloth', start: 'top top', end: '+=90%', pin: true, scrub: .6 } });
  gsap.from('.cloth blockquote', { scale: .6, rotation: -4, autoAlpha: 0, duration: .8, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.cloth', start: 'top 35%' } });

  /* Photos on a washing line swing with your scroll speed */
  const pegs = $$('.line .zoom'), swing = pegs.map(p => gsap.quickTo(p, 'rotation', { duration: .9, ease: 'elastic.out(1,.35)' }));
  ScrollTrigger.create({ trigger: '.line', start: 'top bottom', end: 'bottom top', onUpdate: s => swing.forEach((q, i) => q(gsap.utils.clamp(-9, 9, s.getVelocity() / 160) * (i % 2 ? 1 : -.7))) });
  ScrollTrigger.addEventListener('scrollEnd', () => swing.forEach(q => q(0)));
  gsap.from('.board', { y: 90, duration: 1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.quote', start: 'top 65%' } });
}
