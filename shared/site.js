// Client details live here once. All three designs read them.
const CLIENT = {
  name: 'Nthulinga General Services',
  phone: '+265 88 1985 201',
  whatsapp: '265881985201', // TO CONFIRM: is this number on WhatsApp?
  draft: true,
};
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = text => `https://wa.me/${CLIENT.whatsapp}?text=${encodeURIComponent(text)}`;

if (CLIENT.draft) {
  const here = location.pathname.match(/\/(one|two|three|four)\//)?.[1];
  document.body.insertAdjacentHTML('afterbegin', `<div class="draft"><span>Draft website. Not live yet.</span><nav aria-label="Choose a design">${
    ['one', 'two', 'three', 'four'].map((d, i) => `<a href="../${d}/${location.pathname.split('/').pop() || 'index.html'}"${d === here ? ' aria-current="page"' : ''}>Design ${i + 1}</a>`).join('')}</nav></div>`);
}

$$('form[data-quote]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  window.open(waLink([`Hello ${CLIENT.name}, I would like a quote.`, `Name: ${d.name}`, `Job: ${d.job}`, `Area: ${d.area}`, d.note && `Details: ${d.note}`].filter(Boolean).join('\n')), '_blank', 'noopener');
}));

// WhatsApp chat on every design. The visitor picks a question, then WhatsApp opens with it typed.
const ASK = ['How much would my kitchen cost?', 'Can you build a wardrobe for my wall?', 'Can you come and measure?', 'I need a quote for an office'];
document.body.insertAdjacentHTML('beforeend', `<div class="chat"><div class="chat-box" id="chat-box" hidden><h2>Chat with us on WhatsApp</h2><p>Pick a question or write your own. It opens in WhatsApp, ready to send.</p>
  <ul>${ASK.map(q => `<li><a href="${waLink(`Hello ${CLIENT.name}. ${q}`)}" target="_blank" rel="noopener">${q}</a></li>`).join('')}</ul>
  <form><label><span class="sr">Your message</span><input name="m" placeholder="Write your message" required autocomplete="off"></label><button>Open</button></form></div>
  <button class="chat-btn" aria-expanded="false" aria-controls="chat-box" aria-label="Chat on WhatsApp"><svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" d="M4.5 27.5l1.7-6.1A11.6 11.6 0 1 1 10.7 26z"/><path fill="#fff" d="M12.1 9.6c-.5 0-1.5.7-1.5 2.4 0 4 5.3 8.9 9 8.9 1.700 0 2.700-1 2.800-2.200.1-.5-.1-.6-.5-.800l-2.300-1.100c-.4-.2-.6-.1-.9.2l-.9 1.100c-.2.2-.4.200-.8.100-1.600-.7-3-1.900-3.900-3.500-.2-.3 0-.5.2-.7l.7-.9c.2-.2.2-.4.1-.7l-1-2.300c-.2-.4-.5-.500-1-.500z"/></svg></button></div>`);
{
  const btn = $('.chat-btn'), box = $('.chat-box'), show = on => { box.hidden = !on; btn.setAttribute('aria-expanded', on); };
  btn.addEventListener('click', () => { show(box.hidden); if (!box.hidden) $('a', box).focus({ preventScroll: true }); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) { show(false); btn.focus(); } });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.chat')) show(false); });
  $('form', box).addEventListener('submit', e => { e.preventDefault(); window.open(waLink(new FormData(e.target).get('m')), '_blank', 'noopener'); });
}

// Menu with every page
{
  const m = $('.menu');
  $('.menu-btn').addEventListener('click', () => m.showModal()); $('.menu-x').addEventListener('click', () => m.close());
  $$('a', m).forEach((a, i) => { a.style.animationDelay = .2 + i * .03 + 's'; });
}
// Photo filter on the Our work page
$$('.filter button').forEach(b => b.addEventListener('click', () => {
  const go = () => { $$('.filter button').forEach(o => o.setAttribute('aria-pressed', o === b)); $$('.grid figure').forEach(f => { f.hidden = b.dataset.f !== 'all' && f.dataset.k !== b.dataset.f; }); window.ScrollTrigger?.refresh(); };
  document.startViewTransition && !calm ? document.startViewTransition(go) : go();
}));

// Tap any photo to see it large.
const big = document.createElement('dialog');
big.className = 'big';
big.innerHTML = '<img alt=""><p></p><button>Close photo</button>';
document.body.append(big);
big.addEventListener('click', e => { if (e.target.tagName !== 'IMG') big.close(); });
$$('.zoom').forEach(b => b.addEventListener('click', () => {
  const i = $('img', b), o = $('img', big);
  o.src = i.src; o.alt = i.alt; $('p', big).textContent = i.alt; big.showModal();
}));
addEventListener('load', () => window.ScrollTrigger?.refresh());
document.fonts?.ready.then(() => window.ScrollTrigger?.refresh());
