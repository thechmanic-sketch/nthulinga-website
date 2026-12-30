gsap.registerPlugin(ScrollTrigger);
const sl = $('.slats');
if (sl) {
  sl.style.gridTemplateRows = 'repeat(13,1fr)'; sl.innerHTML = '<i></i>'.repeat(13); const S = $$('i', sl);
  if (calm) sl.remove(); else gsap.timeline({ delay: .3 }).to(S, { rotationX: 80, duration: 1, stagger: .03, ease: 'power2.inOut' }).to(S, { y: i => -(sl.clientHeight / 13) * (i + 1), duration: 1.4, ease: 'power3.inOut' }, '+=.3');
}
if (!calm) {
  gsap.from('.i-hero h1, .i-hero p, .i-hero .btn', { x: -50, opacity: 0, stagger: .1, duration: .8, ease: 'power3.out' });
  $$('.i-opts dl div').forEach(d => gsap.from(d, { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power3.inOut', scrollTrigger: { trigger: d, start: 'top 88%' } }));
  gsap.from('.i-pain li', { rotationX: 75, transformOrigin: '50% 0', transformPerspective: 900, opacity: 0, stagger: .16, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.i-pain ul', start: 'top 80%' } });
  $$('.i-pics .zoom, .i-work .zoom').forEach((z, i) => gsap.fromTo(z, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.inOut', delay: i % 3 * .08, scrollTrigger: { trigger: z, start: 'top 88%' } }));
}
