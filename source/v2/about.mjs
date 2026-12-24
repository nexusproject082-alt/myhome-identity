// Generates the About us page layout (desktop and mobile) as canvas artboards.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const canvasDir = path.join(root, 'canvas', 'project');
const logoDir = path.join(root, 'logo');
const svg = (file, w, label) => {
  const raw = fs.readFileSync(path.join(logoDir, file), 'utf8');
  const [, vw, vh] = raw.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const h = Math.round(w * vh / vw);
  return raw.replace(/ xmlns="[^"]*"/, '').replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`).replace(/aria-label="[^"]*"/, `aria-label="${label}"`);
};
const logo = (w, v = 'primary') => svg(`myhome-logo-${v}.svg`, w, 'My Home');

const C = { bg: '#FFFFFF', alt: '#F3F3F1', ink: '#141414', muted: '#5E5E5B', line: '#DEDEDA', photo: '#E6E6E2', photoText: '#6B6B67' };
// Example photos from Unsplash (free licence), for visualisation only.
const U = (id) => `https://images.unsplash.com/photo-${id}?w=1600&q=75&auto=format&fit=crop`;
const IMG = {
  hero: [U('1762608675427-09ac2dbd1540'), 'Terrace with pergola and outdoor sofas'],
  Interiors: [U('1724582586529-62622e50c0b3'), 'Living room with large windows'],
  'Outdoor Living': [U('1762117360871-f11fbad00ee1'), 'Outdoor kitchen under a pergola by a pool'],
  Projects: [U('1758448500688-3ababa93fd67'), 'Hotel lobby in wood and marble'],
  feature: ['https://nexusproject082-alt.github.io/myhome-identity/img/outdoor-pergola-vertical.jpg', 'Terrace with an anthracite louvred pergola, outdoor kitchen and lounge at sunset'],
  project: [[U('1757924461488-ef9ad0670978'), 'Villa living room'], [U('1758193783649-13371d7fb8dd'), 'Hotel lobby']],
};
const LABEL_KEY = {
  'Hero photo: the Outdoor Living showroom, natural light, full width': 'hero',
  'Hero photo: Outdoor Living showroom': 'hero',
  'Outdoor Living showroom: pergola and outdoor kitchen': 'feature',
  'Outdoor Living showroom': 'feature',
};
const HERO = ['https://nexusproject082-alt.github.io/myhome-identity/img/hero-canyon-sofa.jpg', 'Woman sitting on a curved modular outdoor sofa in a rocky river canyon'];
let projectIdx = 0;
const photo = (style, label) => {
  let img = label === 'Project photo' ? IMG.project[projectIdx++ % 2] : IMG[LABEL_KEY[label] || label];
  if (img) return `<div data-picture-slot style="background: ${C.photo}; overflow: hidden; ${style}"><img src="${img[0]}" alt="${img[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>`;
  return `<div data-picture-slot style="background: ${C.photo}; display: flex; align-items: center; justify-content: center; color: ${C.photoText}; font-size: 13px; text-align: center; padding: 12px; box-sizing: border-box; ${style}">${label}</div>`;
};
const link = (t, strong = true) => `<a href="#" style="align-self: flex-start; font-size: 16px; font-weight: ${strong ? 600 : 500}; padding-bottom: 4px; border-bottom: 1px solid ${strong ? C.ink : C.line}">${t}</a>`;
const brands = ['[BRAND 1]', '[BRAND 2]', '[BRAND 3]', '[BRAND 4]', '[BRAND 5]', '[BRAND 6]', '[BRAND 7]', '[BRAND 8]'];
const icon = {
  search: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>',
  heart: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 17s-7-4.3-7-9.2A3.8 3.8 0 0 1 10 5.6a3.8 3.8 0 0 1 7 2.2C17 12.7 10 17 10 17z"/></svg>',
  menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
};

function page(title, width, height, body) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:inherit;text-decoration:none}a:hover{opacity:.7}
h1,h2,h3,p{margin:0}
@keyframes slowzoom{from{transform:scale(1)}to{transform:scale(1.08)}}
.hero-img{animation:slowzoom 24s ease-out forwards}
.zoom img{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}.zoom:hover img{transform:scale(1.05)}a.zoom:hover,a.btn:hover{opacity:1}.btn{transition:background .3s,color .3s}.btn:hover{background:#141414;color:#fff!important}.brand{transition:color .3s}.brand:hover{color:#141414!important;opacity:1}
.js-reveal .reveal{opacity:0;transition:opacity 1.4s ease}.js-reveal .reveal.in{opacity:1}
@media (prefers-reduced-motion: reduce){.hero-img{animation:none}.zoom img{transition:none}.js-reveal .reveal{opacity:1}}
</style>
</helmet>
<div style="width: ${width}px; height: ${height}px; box-sizing: border-box; background: ${C.bg}; font-family: 'Archivo', Arial, sans-serif; color: ${C.ink}; display: flex; flex-direction: column; overflow: hidden">
${body.trim()}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${width},"height":${height}}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
`;
}

// ---------------- Desktop (1440) ----------------

// Business areas taken from myhome.al (Outdoor Living, Construction, Energy).
const AREAS = [
  { t: 'Outdoor Living Center', tag: 'Opening soon in Tirana', img: [U('1762117361035-5cd4f9c24795'), 'Outdoor kitchen with island and bar stools'],
    d: 'A new showroom for European outdoor brands: pergolas, outdoor kitchens, furniture, decking, shading, lighting and heating.',
    list: ['Project advice', 'Installation coordination', 'After-sales service'], cta: 'Discover Outdoor Living' },
  { t: 'Construction', tag: 'Homes, hotels and offices', img: ['https://nexusproject082-alt.github.io/myhome-identity/img/construction-building.jpg', 'New white residential building with glass balconies and oak soffits'],
    d: 'With leading design studios we plan and build residential neighbourhoods, urban buildings and tourism projects.',
    list: ['Residential buildings', 'Renovations', 'Commercial buildings'], cta: 'See construction' },
  { t: 'Renewable energy', tag: 'Projects in development', img: ['https://nexusproject082-alt.github.io/myhome-identity/img/energy-solar-park.jpg', 'Solar park on a hillside with green mountains'],
    d: 'Albania is rich in sun and water. We are developing projects for clean electricity, with licensed studies and strong partners.',
    list: ['Solar power', 'Hydropower', 'Partnerships'], cta: 'About our energy projects' },
];
const areaImg = (a, h) => `<div style="height: ${h}px; overflow: hidden; background: ${C.photo}"><img src="${a.img[0]}" alt="${a.img[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>`;
const areaList = (a, fs) => `<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid ${C.line}">${a.list.map((x) => `<li style="padding: 12px 0; border-bottom: 1px solid ${C.line}; font-size: ${fs}px">${x}</li>`).join('')}</ul>`;

// Premium system shared by every section: thin large headings, outlined buttons, photo tiles with text on the image.
const H2 = 'font-weight: 300; font-size: 64px; line-height: 1.05; letter-spacing: -2.2px';
// Google Maps listing of the My Home showroom (same place as the map on myhome.al).
const BTN_LINK = { 'Get directions': 'href="https://www.google.com/maps/dir/?api=1&amp;destination=My+Home%2C+Rruga+e+Kavaj%C3%ABs%2C+Tirana&amp;destination_place_id=ChIJwyykC1wxUBMRY3CozQ5wRBg" target="_blank" rel="noopener"' };
const btn = (t, light = false) => `<a ${BTN_LINK[t] || 'href="#"'} class="btn" style="display: inline-block; border: 1px solid ${light ? '#FFFFFF' : C.ink}; color: ${light ? '#FFFFFF' : C.ink}; padding: 16px 30px; font-size: 15px; font-weight: 500; white-space: nowrap">${t}</a>`;
const tile = (t, d, style, key, img) => {
  const im = img || IMG[key];
  return `<a href="#" class="zoom reveal" style="position: relative; display: block; overflow: hidden; background: ${C.photo}; color: #FFFFFF; ${style}">
<img src="${im[0]}" alt="${im[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(0,0,0,0.55) 100%)"></div>
<div style="position: absolute; left: 32px; right: 32px; bottom: 28px; display: flex; flex-direction: column; gap: 6px"><h2 style="font-weight: 300; font-size: 40px; letter-spacing: -1.2px; line-height: 1.05">${t}</h2><p style="font-size: 15px; opacity: 0.85">${d}</p></div>
</a>`;
};
// Placeholder brand marks: invented names, to be replaced with the real brand logos.
const BRANDS = [['Nordvik', 'font-weight: 600; letter-spacing: 4px'], ['Vetro Lino', "font-family: Georgia, serif; font-style: italic"], ['OAK & FOLD', 'font-weight: 500; letter-spacing: 2px'], ['marrà', 'font-weight: 300; font-size: 34px'], ['Solenne', "font-family: Georgia, serif; letter-spacing: 1px"], ['KALDA', 'font-weight: 600; letter-spacing: 8px'], ['ferro nove', 'font-weight: 400; letter-spacing: -1px'], ['Lumo', "font-family: Georgia, serif; font-weight: 700"]];
const brandMark = ([n, s]) => `<li><a href="#" class="brand" style="font-size: 26px; color: #9A9A96; ${s}">${n}</a></li>`;
const VISIT = ['https://nexusproject082-alt.github.io/myhome-identity/img/showroom-dining.jpg', 'Showroom with an oak dining table, black chairs and a linen pendant lamp'];
const MH2 = 'font-weight: 300; font-size: 38px; line-height: 1.05; letter-spacing: -1.2px';
const mtile = (t, d, style, im) => tile(t, d, style, null, im).replace('left: 32px; right: 32px; bottom: 28px', 'left: 20px; right: 20px; bottom: 20px').replace('font-size: 40px', 'font-size: 30px');
// Outdoor Living feature tile: the only clickable area tile; carries the showroom and Nexus news.
const outdoorTile = (style, pad, h) => `<div class="zoom reveal" style="position: relative; overflow: hidden; background: #2A2723; color: #FFFFFF; ${style}">
<img src="${IMG.feature[0]}" alt="${IMG.feature[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.05) 25%, rgba(0,0,0,0.72) 100%)"></div>
<a href="#" data-to="Outdoor" aria-label="Discover Outdoor Living" style="position: absolute; inset: 0; z-index: 1"></a>
<div style="position: absolute; z-index: 2; pointer-events: none; left: ${pad}px; right: ${pad}px; bottom: ${pad}px; display: flex; flex-direction: column; gap: ${pad > 30 ? 20 : 14}px">
<div style="display: flex; gap: 10px; flex-wrap: wrap; font-size: ${pad > 30 ? 14 : 12}px">
<a href="#" data-to="Showroom" style="pointer-events: auto; border: 1px solid rgba(255,255,255,0.7); padding: 6px 12px">New 1,500 m² showroom</a>
<a href="#" data-to="Nexus" style="pointer-events: auto; border: 1px solid rgba(255,255,255,0.7); padding: 6px 12px">Nexus platform, coming soon</a>
</div>
<h2 style="font-weight: 300; font-size: ${h}px; letter-spacing: ${-h / 28}px; line-height: 1">Outdoor Living</h2>
<p style="font-size: ${pad > 30 ? 18 : 15}px; line-height: 1.55; opacity: 0.9; max-width: 620px">Pergolas, outdoor kitchens, furniture, decking, shading, lighting and heating from European makers. With project advice, installation coordination and after-sales service.</p>
<div style="margin-top: 8px; pointer-events: auto">${btn('Discover Outdoor Living', true)}</div>
</div>
</div>`;
// Construction and energy: information only, no link.
const infoTile = (a, d, small = false) => `<div style="position: relative; overflow: hidden; background: ${C.photo}; color: #FFFFFF; ${small ? 'height: 300px' : ''}">
<img src="${a.img[0]}" alt="${a.img[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(0,0,0,0.65) 100%)"></div>
<div style="position: absolute; left: ${small ? 20 : 32}px; right: ${small ? 20 : 32}px; bottom: ${small ? 20 : 28}px; display: flex; flex-direction: column; gap: 6px">
<p style="font-size: ${small ? 12 : 14}px; opacity: 0.85">${a.tag}</p>
<h2 style="font-weight: 300; font-size: ${small ? 30 : 40}px; letter-spacing: -1.2px; line-height: 1.05">${a.t}</h2>
<p style="font-size: ${small ? 14 : 15}px; line-height: 1.5; opacity: 0.85">${d}</p>
</div>
</div>`;

// ---------------- About us page ----------------
// Text translated and condensed from myhome.al/index.php/rreth-nesh (Albanian), read on 2026-12-22.
const ABOUT_HERO = ['https://nexusproject082-alt.github.io/myhome-identity/img/showroom-dining.jpg', 'Showroom with an oak dining table, black chairs and a linen pendant lamp'];
const FIELDS = [
  ['Furniture', 'Where we started in 1993: production and trade of furniture for homes, hotels and offices.'],
  ['Outdoor Living', 'A new 1,500 m² showroom in Tirana for European pergolas, outdoor kitchens, furniture and lighting.'],
  ['Construction', 'Residential, urban and tourism projects, prepared with well-known design studios.'],
  ['Renewable energy', 'Solar and hydropower projects in development, with licensed studies and international partners.'],
];
const WHY = [
  ['Always available', 'We are always ready to be a reliable partner for your work, and to make your goals easier to reach.'],
  ['Qualified team', 'Our staff and partners bring the knowledge each field needs.'],
  ['Experience', 'Three decades in different fields have taught us what the Albanian market needs.'],
];
const headerFor = (current, pad, w, desktopNav) => `<header class="site-header" style="position: absolute; top: 0; left: 0; right: 0; z-index: 2; height: ${desktopNav ? 96 : 64}px; padding: 0 ${pad}px; display: flex; align-items: center; justify-content: space-between; color: #FFFFFF">
<a href="#" aria-label="My Home, home page" style="display: flex"><span class="logo-light" style="display: flex">${logo(w, 'reversed')}</span><span class="logo-dark" style="display: none">${logo(w)}</span></a>
${desktopNav ? `<nav aria-label="Main" style="display: flex; gap: 40px; font-size: 15px; font-weight: 500; letter-spacing: 0.2px">${['Outdoor Living &amp; Nexus', 'Showroom', 'About us', 'Contact'].map((t) => t === current ? `<a href="#" aria-current="page" style="border-bottom: 1px solid currentColor; padding-bottom: 4px">${t}</a>` : `<a href="#">${t}</a>`).join('')}</nav>
<div style="display: flex; gap: 28px; align-items: center; font-size: 15px"><a href="#">EN</a><a href="#" aria-label="Search">${icon.search}</a><a href="#" aria-label="Selection, 0 products">${icon.heart}</a></div>` : `<div style="display: flex; gap: 20px; align-items: center"><a href="#" aria-label="Search">${icon.search}</a><a href="#" aria-label="Selection, 0 products">${icon.heart}</a><a href="#" aria-label="Open menu">${icon.menu}</a></div>`}
</header>`;

const X = 56;
const desktop = `
<section style="position: relative; height: 900px; overflow: hidden; background: #2A2723; color: #FFFFFF">
<img class="hero-img" src="${ABOUT_HERO[0]}" alt="${ABOUT_HERO[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.7) 100%)"></div>
${headerFor('About us', X, 180, true)}
<div style="position: absolute; left: ${X}px; right: ${X}px; bottom: 72px; display: flex; flex-direction: column; gap: 24px">
<p style="font-size: 15px; opacity: 0.85">About My Home</p>
<h1 style="font-weight: 300; font-size: 96px; line-height: 1; letter-spacing: -3.5px; max-width: 1000px">In Tirana since 1993.</h1>
</div>
</section>

<section style="padding: 200px ${X}px; display: grid; grid-template-columns: 1fr 1fr; gap: 96px">
<h2 style="${H2}">Our story</h2>
<div style="display: flex; flex-direction: column; gap: 28px; font-size: 20px; line-height: 1.65; color: ${C.muted}">
<p style="font-weight: 300; font-size: 32px; line-height: 1.35; letter-spacing: -0.6px; color: ${C.ink}">My Home shpk was founded in Tirana in 1993 as a production and trading company.</p>
<p>In our first years our motto was “Our strength is the price”. Since then we have grown with the fast pace of the Albanian market, and moved into new fields.</p>
<p>Serious, strategic partners from across Europe have helped us widen and refine our work, from furniture to construction, energy and, now, outdoor living.</p>
</div>
</section>

<section style="padding: 0 ${X}px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px">
${FIELDS.map(([t, d]) => `<div style="background: ${C.alt}; padding: 40px 32px 48px; display: flex; flex-direction: column; gap: 16px; min-height: 280px"><h3 style="font-weight: 300; font-size: 34px; letter-spacing: -1px; line-height: 1.05">${t}</h3><p style="font-size: 16px; line-height: 1.6; color: ${C.muted}">${d}</p></div>`).join('')}
</section>

<section style="margin-top: 200px; display: grid; grid-template-columns: 1fr 1fr">
<div class="reveal" style="height: 760px; overflow: hidden; background: ${C.photo}"><img src="${AREAS[1].img[0]}" alt="${AREAS[1].img[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>
<div style="background: ${C.ink}; color: #FFFFFF; padding: 96px 80px; display: flex; flex-direction: column; justify-content: center; gap: 48px">
<div style="display: flex; flex-direction: column; gap: 20px"><p style="font-size: 15px; color: #A9A9A4">Our mission</p><p style="font-weight: 300; font-size: 34px; line-height: 1.3; letter-spacing: -0.6px">To use our decades of experience, and that of our partners across Europe, to take this cooperation to its highest level.</p></div>
<div style="display: flex; flex-direction: column; gap: 20px"><p style="font-size: 15px; color: #A9A9A4">Our projects</p><p style="font-size: 18px; line-height: 1.65; color: #C9C9C4">With foundations, associations and international companies we have built serious cooperation in the Albanian furniture and construction sectors. Today our projects focus on construction and energy, combining local firms with international partners interested in our market.</p></div>
</div>
</section>

<section style="padding: 200px ${X}px; display: flex; flex-direction: column; gap: 64px">
<h2 style="${H2}; text-align: center">Why work with us</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px">
${WHY.map(([t, d]) => `<div style="border-top: 1px solid ${C.ink}; padding-top: 28px; display: flex; flex-direction: column; gap: 14px"><h3 style="font-weight: 300; font-size: 32px; letter-spacing: -0.8px">${t}</h3><p style="font-size: 17px; line-height: 1.65; color: ${C.muted}">${d}</p></div>`).join('')}
</div>
</section>

<section style="background: ${C.alt}; padding: 160px ${X}px; display: flex; flex-direction: column; align-items: center; gap: 36px; text-align: center">
<h2 style="${H2}">Let’s work together</h2>
<p style="font-size: 18px; line-height: 1.6; color: ${C.muted}; max-width: 560px">Rruga e Kavajës, ish Kombinati “Misto Mame”, Tirana</p>
<p style="font-size: 22px; line-height: 1.7">info@myhome.al<br>+355 68 20 77 400</p>
<div style="display: flex; gap: 16px">${btn('Contact us')}${btn('Discover Outdoor Living')}</div>
</section>

<footer style="margin-top: auto; background: ${C.ink}; color: #EDEDEA; padding: 80px ${X}px 40px; display: flex; flex-direction: column; gap: 72px">
<div style="display: grid; grid-template-columns: 1.6fr repeat(3, minmax(0, 1fr)); gap: 48px; font-size: 15px">
<div style="display: flex; flex-direction: column; gap: 28px">${logo(300, 'reversed')}<p style="color: #A9A9A4; font-size: 17px; line-height: 1.6; max-width: 360px">European design in Tirana since 1993.</p></div>
${[['Shop', ['Outdoor Living', 'Brands']], ['Professionals', ['Architect access', 'Nexus platform']], ['Company', ['About My Home', 'Showroom', 'Contact', 'Careers']]].map(([h, items]) => `<div style="display: flex; flex-direction: column; gap: 14px"><h3 style="font-size: 14px; font-weight: 500; color: #8A8A86">${h}</h3>${items.map((i) => `<a href="#" style="color: #EDEDEA">${i}</a>`).join('')}</div>`).join('')}
</div>
<div style="display: flex; justify-content: space-between; border-top: 1px solid #333331; padding-top: 28px; font-size: 13px; color: #8A8A86"><span>© 2026 My Home shpk</span><div style="display: flex; gap: 28px"><a href="#">SQ / EN</a><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">Privacy</a></div></div>
</footer>`;

const M = 20;
const mobile = `
<section style="position: relative; height: 680px; overflow: hidden; background: #2A2723; color: #FFFFFF">
<img class="hero-img" src="${ABOUT_HERO[0]}" alt="${ABOUT_HERO[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.7) 100%)"></div>
${headerFor('About us', M, 128, false)}
<div style="position: absolute; left: ${M}px; right: ${M}px; bottom: 40px; display: flex; flex-direction: column; gap: 14px">
<p style="font-size: 13px; opacity: 0.85">About My Home</p>
<h1 style="font-weight: 300; font-size: 48px; line-height: 1.02; letter-spacing: -1.6px">In Tirana since 1993.</h1>
</div>
</section>

<section style="padding: 96px ${M}px 72px; display: flex; flex-direction: column; gap: 20px; font-size: 16px; line-height: 1.65; color: ${C.muted}">
<h2 style="${MH2}; color: ${C.ink}">Our story</h2>
<p style="font-weight: 300; font-size: 24px; line-height: 1.35; color: ${C.ink}">My Home shpk was founded in Tirana in 1993 as a production and trading company.</p>
<p>In our first years our motto was “Our strength is the price”. Since then we have grown with the Albanian market and moved into new fields.</p>
<p>Partners from across Europe have helped us widen our work, from furniture to construction, energy and outdoor living.</p>
</section>

<section style="padding: 0 ${M}px; display: grid; grid-template-columns: 1fr; gap: 12px">
${FIELDS.map(([t, d]) => `<div style="background: ${C.alt}; padding: 28px 22px; display: flex; flex-direction: column; gap: 10px"><h3 style="font-weight: 300; font-size: 28px; letter-spacing: -0.8px">${t}</h3><p style="font-size: 15px; line-height: 1.55; color: ${C.muted}">${d}</p></div>`).join('')}
</section>

<section style="margin-top: 112px">
<div class="reveal" style="height: 420px; overflow: hidden; background: ${C.photo}"><img src="${AREAS[1].img[0]}" alt="${AREAS[1].img[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>
<div style="background: ${C.ink}; color: #FFFFFF; padding: 64px ${M}px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 14px"><p style="font-size: 13px; color: #A9A9A4">Our mission</p><p style="font-weight: 300; font-size: 24px; line-height: 1.35">To use our experience, and that of our partners across Europe, to take this cooperation to its highest level.</p></div>
<div style="display: flex; flex-direction: column; gap: 14px"><p style="font-size: 13px; color: #A9A9A4">Our projects</p><p style="font-size: 16px; line-height: 1.6; color: #C9C9C4">Today our projects focus on construction and energy, combining local firms with international partners.</p></div>
</div>
</section>

<section style="padding: 112px ${M}px; display: flex; flex-direction: column; gap: 32px">
<h2 style="${MH2}">Why work with us</h2>
${WHY.map(([t, d]) => `<div style="border-top: 1px solid ${C.ink}; padding-top: 18px; display: flex; flex-direction: column; gap: 8px"><h3 style="font-weight: 300; font-size: 26px">${t}</h3><p style="font-size: 15px; line-height: 1.6; color: ${C.muted}">${d}</p></div>`).join('')}
</section>

<section style="background: ${C.alt}; padding: 96px ${M}px; display: flex; flex-direction: column; gap: 22px">
<h2 style="${MH2}">Let’s work together</h2>
<p style="font-size: 15px; line-height: 1.6; color: ${C.muted}">Rruga e Kavajës, ish Kombinati “Misto Mame”, Tirana</p>
<p style="font-size: 18px; line-height: 1.7">info@myhome.al<br>+355 68 20 77 400</p>
<div style="display: flex; gap: 12px; flex-wrap: wrap">${btn('Contact us')}</div>
</section>

<footer style="margin-top: auto; background: ${C.ink}; color: #EDEDEA; padding: 56px ${M}px 32px; display: flex; flex-direction: column; gap: 40px; font-size: 16px">
${logo(220, 'reversed')}
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px">${['Outdoor Living', 'Nexus platform', 'Showroom', 'Architects', 'About us', 'Contact'].map((i) => `<a href="#">${i}</a>`).join('')}</div>
<div style="display: flex; justify-content: space-between; border-top: 1px solid #333331; padding-top: 20px; font-size: 13px; color: #8A8A86"><span>© 2026 My Home shpk</span><a href="#">SQ / EN</a></div>
</footer>`;

const [dh, mh] = process.argv.slice(2).map(Number);
fs.writeFileSync(path.join(canvasDir, 'About-Desktop.dc.html'), page('About us — Gallery, desktop', 1440, dh || 8000, desktop));
fs.writeFileSync(path.join(canvasDir, 'About-Mobile.dc.html'), page('About us — Gallery, mobile', 390, mh || 8000, mobile));
console.log('written', dh || 8000, mh || 8000);
