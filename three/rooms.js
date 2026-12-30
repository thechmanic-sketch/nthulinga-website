/* Furniture drawn as flat shapes. Each .pc drops into its room as you walk in.
   Chichewa room names: TO CONFIRM with the client before going live. */
const K = '#2c2420', W = '#fff', O = '#c98f55', D = '#6d3a1c', G = '#66755c', R = '#97503a', Y = '#d3ad6b', I = '#3d5561', S = '#cfd6d8';
const r = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${K}" stroke-width="4" ${e}/>`;
const pc = (...s) => `<g class="pc">${s.join('')}</g>`;
const hd = (x, y, h = 40) => `<path d="M${x} ${y}v${h}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
const hh = (x, y, w = 40) => `<path d="M${x} ${y}h${w}" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
// Floor line sits at y=640 in a 1200x760 box.
const ROOMS = [
  { to: 'living-rooms', ny: 'Pabalaza', en: 'Living room', wall: '#ead9b5', floor: '#7c4a38', img: 'tv', alt: 'White TV unit with lights', txt: 'TV units with lights and hidden wires, and coffee tables with space to store things.',
    art: pc(r(70, 520, 330, 90, R, 'rx="16"'), r(90, 440, 290, 100, R, 'rx="16"'), r(50, 490, 56, 130, '#7a3f2d', 'rx="16"'), r(364, 490, 56, 130, '#7a3f2d', 'rx="16"'))
      + pc(r(150, 470, 70, 64, Y, 'transform="rotate(-8 185 500)"'), r(262, 470, 70, 64, G, 'transform="rotate(7 297 500)"'))
      + pc(r(470, 590, 220, 20, O), r(490, 610, 60, 40, W), r(630, 610, 40, 40, W))
      + pc(r(760, 560, 390, 70, W), r(890, 572, 130, 46, K))
      + pc(r(800, 440, 0, 0, W), r(850, 430, 210, 122, K), `<path d="M862 540 930 470 980 510 1010 480 1048 540Z" fill="${G}"/><circle cx="1010" cy="458" r="13" fill="${Y}"/>`) },
  { to: 'kitchens', ny: 'Khitchini', en: 'Kitchen', wall: '#b4c8cb', floor: '#f3efe6', img: 'kitchen-island', alt: 'Family kitchen with island', txt: 'Cabinets in any colour, with granite tops we cut and fit ourselves.',
    art: pc(r(60, 400, 150, 240, W), hd(192, 440), hd(192, 540, 60), `<path d="M60 500h150" stroke="${K}" stroke-width="4"/>`)
      + pc(...[0, 1, 2, 3, 4].map(i => r(240 + i * 120, 500, 120, 140, i % 2 ? W : '#8b9a72') + hd(i % 2 ? 258 + i * 120 : 342 + i * 120, 530)))
      + pc(r(228, 478, 626, 24, '#2b2f31'))
      + pc(r(480, 510, 120, 118, '#4a4f52'), r(496, 545, 88, 62, K), hh(500, 528, 80))
      + pc(`<path d="M505 478v-26h70v26z" fill="${R}" stroke="${K}" stroke-width="4"/><path d="M488 462h104" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`, `<path d="M700 478v-40q0-24 26-24t26 24" fill="none" stroke="${K}" stroke-width="9"/>`)
      + pc(r(910, 540, 240, 100, '#c98f55'), r(890, 516, 280, 24, '#2b2f31'), hd(1030, 565, 50)) },
  { to: 'bedrooms', ny: 'Kuchipinda', en: 'Bedroom', wall: '#dfc3b4', floor: '#5b3018', img: 'wardrobe-desk', alt: 'Wardrobe with dressing table', txt: 'Beds with matching pedestals, and wardrobes that go right up to the ceiling.',
    art: pc(r(60, 420, 24, 220, D), r(60, 420, 360, 120, O), r(72, 540, 340, 80, D))
      + pc(`<path d="M80 540q0-50 50-50h230q50 0 50 50v36H80z" fill="${W}" stroke="${K}" stroke-width="4"/>`, `<path d="M80 556h330v44H80z" fill="${I}" stroke="${K}" stroke-width="4"/>`, ...[0, 1, 2, 3, 4, 5].map(i => `<path d="M${95 + i * 54} 578l20-14 20 14-20 14z" fill="${i % 2 ? Y : R}"/>`))
      + pc(r(440, 550, 90, 90, O), hh(465, 575), hh(465, 612), `<path d="M485 550v-46" stroke="${K}" stroke-width="7"/><path d="M455 506l12-44h36l12 44z" fill="${Y}" stroke="${K}" stroke-width="4"/>`)
      + pc(...[0, 1, 2, 3].map(i => r(640 + i * 128, 430, 128, 210, i % 2 ? '#d9bd95' : O) + hd(i % 2 ? 660 + i * 128 : 748 + i * 128, 510, 60))) },
  { to: 'childrens-furniture', ny: 'Kwa ana', en: "Children's room", wall: '#cdd3bd', floor: '#3d5561', img: 'bunk', alt: 'Pink and white bunk bed with steps', txt: 'Bunk beds with safe steps, and cots with drawers and a place to change the baby.',
    art: pc(r(80, 380, 18, 260, W), r(400, 380, 18, 260, W))
      + pc(r(80, 560, 338, 30, W), r(98, 530, 302, 32, Y), r(110, 510, 70, 28, W, 'rx="12"'))
      + pc(r(80, 440, 338, 30, W), r(98, 412, 302, 30, '#d0a79b'), r(110, 392, 70, 28, W, 'rx="12"'))
      + pc(r(418, 480, 50, 160, '#d0a79b'), r(468, 535, 50, 105, '#d0a79b'), r(518, 590, 50, 50, '#d0a79b'))
      + pc(r(690, 500, 130, 140, W), hh(730, 530, 50), hh(730, 570, 50), hh(730, 610, 50), r(820, 600, 250, 40, W), ...[0, 1, 2, 3, 4, 5, 6].map(i => r(834 + i * 34, 510, 9, 92, W)), r(820, 498, 250, 16, Y))
      + pc(`<circle cx="620" cy="616" r="24" fill="${R}" stroke="${K}" stroke-width="4"/><path d="M597 616h46" stroke="${W}" stroke-width="6"/>`) },
  { to: 'offices', ny: 'Ofesi', en: 'Office', wall: '#e3e8ea', floor: '#4a3a30', img: 'desk', alt: 'Office desk in wood grain', txt: 'Desks, partitions, ceilings and blinds. We can finish the whole office.',
    art: pc(...[0, 1, 2].map(i => r(60 + i * 130, 400, 130, 240, W) + r(74 + i * 130, 414, 102, 90, '#b4c8cb')), r(320, 400, 130, 240, D), hd(436, 510, 30))
      + pc(r(540, 510, 350, 24, O), r(556, 534, 100, 106, D), r(850, 534, 24, 106, D), hh(580, 562, 50), hh(580, 602, 50))
      + pc(r(690, 434, 120, 70, K), `<path d="M750 504v8M725 510h50" stroke="${K}" stroke-width="8"/>`)
      + pc(r(930, 520, 90, 24, R, 'rx="10"'), r(1006, 440, 24, 100, R, 'rx="10"'), `<path d="M975 544v60M945 636l30-32 30 32" fill="none" stroke="${K}" stroke-width="8"/>`) },
];
