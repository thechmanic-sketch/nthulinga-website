gsap.registerPlugin(ScrollTrigger);
const small = matchMedia('(max-width:820px)').matches, hero = $('.i-hero');
if (!calm && hero.dataset.pics) {
  const pics = hero.dataset.pics.split(','), w = blockWall($('canvas', hero), [0, 1, 2, 3].map(i => `../img/${pics[i % pics.length]}.webp`), { small });
  if (w) {
    $('.still', hero).style.display = 'none'; let turn = 0, stop = false;
    w.first.then(() => gsap.to(w, { enter: 1, duration: 2.3, ease: 'power1.inOut' }));
    // Turns through this page's jobs once, then rests: nothing moves for ever.
    if (pics.length > 1) w.all.then(() => { const go = () => { if (stop || ++turn > 4) return; [w.fx, w.fy] = [[1, -1], [0, 0], [-1, -1], [1, 1]][turn % 4]; gsap.to(w, { turn, duration: 2.4, ease: 'none', onComplete: () => gsap.delayedCall(2.8, go) }); }; gsap.delayedCall(4.6, go); });
    if (matchMedia('(hover:hover)').matches) { const X = gsap.quickTo(w, 'mx', { duration: .7 }), Y = gsap.quickTo(w, 'my', { duration: .7 }), Z = gsap.quickTo(w, 'mz', { duration: .9 }); hero.addEventListener('pointermove', e => { X(e.clientX / innerWidth * 2 - 1); Y(e.clientY / hero.clientHeight * 2 - 1); Z(1); }); hero.addEventListener('pointerleave', () => Z(0)); }
    gsap.to(w, { leave: .75, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .3, onToggle: s => { w.on = s.isActive || scrollY < hero.clientHeight; } } });
  }
}
$$('.i-pain h3').forEach(h => h.insertAdjacentHTML('beforeend', '<i aria-hidden="true"></i>'));
if (!calm) {
  // The problem is crossed out, then the answer arrives
  $$('.i-pain li').forEach(l => gsap.timeline({ scrollTrigger: { trigger: l, start: 'top 72%' } }).from($('i', l), { scaleX: 0, duration: .55, ease: 'power3.inOut' }).from($('p', l), { x: 80, opacity: 0, duration: .5 }, .35));
  $$('.i-pics .zoom').forEach((z, i) => gsap.fromTo(z, { z: -900, rotationY: i % 2 ? 45 : -45, opacity: 0 }, { z: 0, rotationY: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: z, start: 'top 100%', end: 'top 45%', scrub: .5 } }));
  $$('.i-opts dl div').forEach(d => gsap.from($('dt', d), { xPercent: -60, opacity: 0, ease: 'power3.out', scrollTrigger: { trigger: d, start: 'top 95%', end: 'top 60%', scrub: .5 } }));
  $$('.i-work figure').forEach((f, i) => gsap.from(f, { rotationX: -90, transformPerspective: 900, transformOrigin: '50% 100%', opacity: 0, duration: .8, delay: i % 4 * .07, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 92%' } }));
}
