gsap.registerPlugin(ScrollTrigger);
if (!calm) {
  gsap.timeline().from('.i-hero .sign', { yPercent: -260, duration: .9, ease: 'power3.out' }).from('.i-hero .sign', { rotation: -6, duration: 2.4, ease: 'elastic.out(1,.55)' }, .4).from('.i-hero .tx>p', { x: -60, opacity: 0, duration: .6 }, .5);
  if ($('.i-hero .frame')) gsap.from('.i-hero .frame', { rotation: 18, opacity: 0, duration: 2.4, ease: 'elastic.out(1,.55)' }, .2);
  $$('.i-pics .zoom, .i-opts dl div').forEach((z, i) => gsap.from(z, { rotation: i % 2 ? 14 : -14, transformOrigin: '50% -2rem', opacity: 0, duration: 2, delay: i % 4 * .08, ease: 'elastic.out(1,.55)', scrollTrigger: { trigger: z, start: 'top 88%' } }));
  $$('.i-pain li').forEach((l, i) => gsap.from(l, { xPercent: i % 2 ? 110 : -110, rotation: i % 2 ? 5 : -5, duration: .9, ease: 'back.out(1.2)', scrollTrigger: { trigger: '.i-pain ul', start: 'top 80%' }, delay: i * .14 }));
  $$('.i-work figure').forEach((f, i) => gsap.from(f, { y: 140, rotation: i % 2 ? 7 : -7, opacity: 0, duration: .8, ease: 'back.out(1.5)', scrollTrigger: { trigger: f, start: 'top 95%' } }));
  gsap.from('.i-quote form', { y: 90, duration: .9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.i-quote', start: 'top 70%' } });
}
document.querySelector('.i-pain')?.parentElement.style.setProperty('overflow-x', 'clip');
