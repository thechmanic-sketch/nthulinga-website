gsap.registerPlugin(ScrollTrigger);
if (calm) gsap.set('.slide i', { display: 'none' });
else {
  gsap.from('.i-hero h1', { fontStretch: '50%', duration: 1.5, ease: 'power3.out' });
  gsap.to('.slide i:nth-of-type(1)', { xPercent: -94, duration: 1.5, delay: .35, ease: 'power3.inOut' }); gsap.to('.slide i:nth-of-type(2)', { xPercent: 94, duration: 1.5, delay: .35, ease: 'power3.inOut' });
  $$('.i-pain li').forEach(l => { gsap.fromTo($('h3', l), { fontStretch: '50%' }, { fontStretch: '120%', ease: 'none', scrollTrigger: { trigger: l, start: 'top 95%', end: 'top 45%', scrub: .5 } }); gsap.from($('p', l), { x: 70, opacity: 0, duration: .7, scrollTrigger: { trigger: l, start: 'top 75%' } }); });
  gsap.from('.i-opts dl div', { yPercent: 105, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.i-opts dl', start: 'top 85%' } });
  $$('.i-pics .zoom, .i-work .zoom').forEach((z, i) => gsap.from(z, { clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', duration: 1, ease: 'power3.inOut', scrollTrigger: { trigger: z, start: 'top 90%' } }));
  gsap.fromTo('.i-quote h2', { fontStretch: '50%' }, { fontStretch: '125%', ease: 'none', scrollTrigger: { trigger: '.i-quote', start: 'top 90%', end: 'top 25%', scrub: true } });
}
