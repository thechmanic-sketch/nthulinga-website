// node build/build.mjs   writes every inner page, and the menu and footer of the home pages
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { PAGES, PIC } from './content.mjs';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), by = Object.fromEntries(PAGES.map(p => [p.f, p]));
const JOBS = ['Kitchen', 'Granite tops', 'Wardrobe', 'Bedroom furniture', 'TV unit or coffee table', "Children's furniture", 'Office partitions or desks', 'Ceiling', 'Window blinds', 'Something else'];
const img = (n, x = '') => `<img src="../img/${n}.webp" width="${PIC[n][0]}" height="${PIC[n][1]}" alt="${PIC[n][2]}" ${x || 'loading="lazy"'}>`;
const zoom = n => `<button class="zoom" data-k="${PIC[n][3]}">${img(n)}</button>`;
const D = {
  one: { name: 'Nthulinga<br>General Services', cta: 'Get a quote', ask: 'Tell us about your space', send: 'Send on WhatsApp', tool: { wardrobes: ['index.html#size', 'Size your wardrobe in 3D'] }, theme: '#2f4d3e' },
  two: { name: 'Nthulinga General Services', cta: 'Request a quotation', ask: 'Request a quotation', send: 'Send on WhatsApp', tool: { offices: ['index.html#office', 'See an office plan take shape'] }, theme: '#28343d' },
  three: { name: 'Nthulinga', cta: 'Ask for a price', ask: 'Ask for a quote', send: 'Send on WhatsApp', tool: {}, theme: '#97503a' },
  four: { name: 'Nthulinga General Services', cta: 'Free quote', ask: 'Get it made for you', send: 'Get my free quote on WhatsApp', tool: { kitchens: ['index.html#plan', 'Plan your kitchen in three taps'] }, theme: '#3a2c25' },
};
const link = (p, on) => `<a href="${p.f}.html"${p.f === on ? ' aria-current="page"' : ''}>${p.n}</a>`;
const top = (d, on) => `<!--top--><header class="top"><a class="brand" href="index.html"><img src="../img/logo.svg" alt="" width="54" height="50"><span>${D[d].name}</span></a>
<nav aria-label="Main">${['kitchens', 'wardrobes', 'offices', 'our-work', 'about'].map(f => link(by[f], on)).join('')}<button class="menu-btn" aria-haspopup="dialog">Menu</button><a class="call" href="contact.html">${D[d].cta}</a></nav></header>
<dialog class="menu" aria-label="All pages"><button class="menu-x">Close</button><div>${[['home', 'For your home'], ['business', 'For your business'], ['company', 'Nthulinga']].map(([g, h]) => `<section><h2>${h}</h2>${g === 'company' ? `<a href="index.html"${on === 'index' ? ' aria-current="page"' : ''}>Home</a>` : ''}${PAGES.filter(p => p.g === g).map(p => link(p, on)).join('')}</section>`).join('')}</div></dialog><!--/top-->`;
const foot = () => `<!--foot--><footer><p>Nthulinga General Services, Chiwembe, Limbe. Since 2018.</p><p><a href="tel:+265881985201">+265 88 1985 201</a></p><nav aria-label="Footer">${['our-work', 'about', 'contact', 'privacy'].map(f => link(by[f])).join(' ')}</nav></footer><!--/foot-->`;
const form = (d, job) => `<form data-quote><div class="two"><label>Your name<input name="name" required autocomplete="name"></label><label>Your area<input name="area" required placeholder="For example Limbe"></label></div>
<label>What do you need?<select name="job">${JOBS.map(j => `<option${j === job ? ' selected' : ''}>${j}</option>`).join('')}</select></label><label>Sizes or details, if you have them<textarea name="note" rows="3"></textarea></label><button class="btn">${D[d].send}</button></form>`;
const ways = `<p class="lines"><a href="tel:+265881985201">+265 88 1985 201</a><a href="mailto:jnthnbnd1@gmail.com">jnthnbnd1@gmail.com</a><span>Chiwembe, Limbe<br>P/Bag 277, Blantyre</span><a href="https://www.google.com/maps/search/?api=1&amp;query=Chiwembe%2C+Limbe%2C+Blantyre%2C+Malawi" target="_blank" rel="noopener">Find Chiwembe on the map</a></p>`;
const S = { // the parts; CSS and inner.js of each design give them their own look
  hero: (d, p) => ({
    one: `<section class="i-hero"><h1>${p.h}</h1><div class="slide">${p.p[0] ? img(p.p[0], 'fetchpriority="high"') : ''}<i></i><i></i></div><p>${p.l}</p></section>`,
    two: `<section class="i-hero"><div><nav class="crumb" aria-label="You are here"><a href="index.html">Home</a> / ${p.n}</nav><h1>${p.h}</h1><p>${p.l}</p><a class="btn" href="${p.kind === 'contact' ? '#quote' : 'contact.html'}">Request a quotation</a></div>${p.p[0] ? `<div class="window">${img(p.p[0], 'fetchpriority="high"')}<div class="slats" aria-hidden="true"></div></div>` : ''}</section>`,
    three: `<section class="i-hero wall-${PAGES.indexOf(p) % 5}"><div class="tx"><h1 class="sign">${p.h}</h1><p>${p.l}</p></div>${p.p[0] ? `<div class="frame">${zoom(p.p[0]).replace('loading="lazy"', 'fetchpriority="high"')}</div>` : ''}<div class="floor" aria-hidden="true"></div></section>`,
    four: `<section class="i-hero"${p.p.length ? ` data-pics="${p.p.join(',')}"` : ''}>${p.p[0] ? img(p.p[0], 'class="still" fetchpriority="high"') + '<canvas aria-hidden="true"></canvas>' : ''}<div class="say"><h1>${p.h}</h1><p>${p.l}</p></div></section>`,
  })[d],
  pains: (d, p) => p.w ? `<section class="i-pain"><h2>${p.kind === 'about' ? 'How we work with you' : { one: 'Problems we solve', two: 'Common problems, solved', three: 'Problems we solve', four: 'Problems we take off your hands' }[d]}</h2><ul>${p.w.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></section>` : '',
  opts: (d, p) => p.o ? `<section class="i-opts"><h2>${p.o[0]}</h2><dl>${p.o[1].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${D[d].tool[p.f] ? `<a class="btn" href="${D[d].tool[p.f][0]}">${D[d].tool[p.f][1]}</a>` : ''}</section>` : '',
  pics: (d, p) => !p.kind && p.p.length > 1 ? `<section class="i-pics n${p.p.length}"><h2>${{ one: 'Made and fitted', two: 'Completed work', three: 'See it on the wall', four: 'Completed work' }[d]}</h2><div>${p.p.slice(p.p.length > 2 ? 0 : 1).map(zoom).join('')}</div></section>` : '',
  faq: p => p.q ? `<section class="faq"><h2>Good questions</h2>${p.q.map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${a}</summary><p>${b}</p></details>`).join('')}</section>` : '',
  quote: (d, p) => `<section class="i-quote" id="quote"><div><h2>${p.kind === 'contact' ? 'Write to us' : D[d].ask}</h2><p>The quote is free. Your message opens in WhatsApp, ready to send.</p>${ways}</div>${form(d, p.job)}</section>`,
  next: p => p.r ? `<section class="i-next"><h2>See also</h2><div>${p.r.map(f => `<a href="${f}.html">${by[f].p[0] ? img(by[f].p[by[f].p.length > 1 ? 1 : 0]).replace(/alt="[^"]*"/, 'alt=""') : ''}<b>${by[f].n}</b></a>`).join('')}</div></section>` : '',
  work: () => `<section class="i-work"><div class="filter" role="group" aria-label="Choose what to see">${[['all', 'All'], ['kitchens', 'Kitchens'], ['wardrobes', 'Wardrobes'], ['rooms', 'Bedrooms and living rooms'], ['offices', 'Offices, ceilings, blinds']].map(([k, n], i) => `<button data-f="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="grid">${Object.keys(PIC).map(n => `<figure data-k="${PIC[n][3]}">${zoom(n)}<figcaption>${PIC[n][2]}</figcaption></figure>`).join('')}</div></section>`,
  privacy: () => `<section class="i-text"><h2>What happens when you ask for a quote</h2><p>When you fill in a form, WhatsApp opens on your phone with your words typed in. Nothing is sent until you press send. After that, Nthulinga General Services uses your details only to answer you and to do your job.</p><h2>Your rights</h2><p>Malawi's Data Protection Act 2024 protects your personal details. You can ask us what we have about you, ask us to correct it, or ask us to delete it. Write to <a href="mailto:jnthnbnd1@gmail.com">jnthnbnd1@gmail.com</a>.</p><h2>Links</h2><p>WhatsApp and Google Maps are run by other companies and have their own privacy rules.</p></section>`,
};
const order = { // each design also tells the story in its own order
  one: ['pains', 'opts', 'pics', 'faq', 'next', 'quote'], two: ['opts', 'pains', 'pics', 'faq', 'quote', 'next'], three: ['pics', 'pains', 'opts', 'faq', 'quote', 'next'], four: ['pains', 'pics', 'opts', 'next', 'faq', 'quote'] };
const body = (d, p) => p.kind === 'work' ? [S.work(), S.quote(d, p)] : p.kind === 'contact' ? [S.quote(d, p)] : p.kind === 'privacy' ? [S.privacy()] : order[d].map(k => S[k].length === 1 ? S[k](p) : S[k](d, p));
const css = d => fs.readFileSync(path.join(root, d, 'index.html'), 'utf8').match(/<link rel="preload"[^>]*font[^>]*>/)[0];
let n = 0;
for (const d of Object.keys(D)) {
  const home = path.join(root, d, 'index.html'); let h = fs.readFileSync(home, 'utf8');
  const put = (re, v) => { if (!re.test(h)) throw Error(d + ' home: cannot find ' + re); h = h.replace(re, () => v); };
  put(/<!--top-->[\s\S]*?<!--\/top-->|<header class="top">[\s\S]*?<\/header>/, top(d, 'index')); put(/<!--foot-->[\s\S]*?<!--\/foot-->|<footer>[\s\S]*?<\/footer>/, foot());
  if (!h.includes('data-d=')) h = h.replace('<body>', `<body data-d="${d}">`); fs.writeFileSync(home, h);
  for (const p of PAGES) {
    const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home' }, { '@type': 'ListItem', position: 2, name: p.n }] }, ...(p.job ? [{ '@type': 'Service', name: p.n, description: p.d, areaServed: ['Blantyre', 'Limbe'], provider: { '@type': 'HomeAndConstructionBusiness', name: 'Nthulinga General Services', telephone: '+265881985201' } }] : [])] };
    fs.writeFileSync(path.join(root, d, p.f + '.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="${D[d].theme}">
<title>${p.t}</title><meta name="description" content="${p.d}"><link rel="icon" href="../img/logo.svg">${css(d)}
<link rel="stylesheet" href="../shared/fonts.css"><link rel="stylesheet" href="../shared/base.css"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="inner.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body data-d="${d}" class="inner k-${p.kind || 'service'}">
<a class="skip" href="#main">Skip to content</a>${top(d, p.f)}
<main id="main">${S.hero(d, p)}${body(d, p).join('\n')}</main>${foot()}
<script src="../lib/gsap.min.js"></script><script src="../lib/ScrollTrigger.min.js"></script><script src="../shared/site.js"></script>${d === 'four' ? '<script src="blocks.js"></script>' : ''}<script src="inner.js"></script></body></html>`); n++;
  }
}
console.log(n, 'pages written');
