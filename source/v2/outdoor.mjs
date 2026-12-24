// Generates the Outdoor Living page layout (desktop and mobile) as canvas artboards.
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

// ---------------- Outdoor Living page ----------------
// Partner facts come from public sources (company sites, Architonic, ArchiExpo), checked on 2026-12-22.
// Logos are linked from each brand's own website; Pratic and Tribù are set as text until official files are supplied.
const PARTNERS = [
  { n: 'Renson', cat: 'Pergolas', where: 'Belgium', logo: 'https://renson-co-prd-kentico-website-live-cdnep.azureedge.net/getmedia/91efe835-be92-4964-a7df-eca6376470d2/logo-renson-23.svg?ext=.svg', d: 'Louvred pergolas such as Camargue and Algarve, with motorised louvres that manage sun, air and rain.' },
  { n: 'Pratic', cat: 'Pergolas', where: 'Italy, since 1960', mark: 'font-weight: 700; letter-spacing: -0.5px; text-transform: lowercase', d: 'Bioclimatic pergolas and awnings designed and made in Fagagna, Italy, with adjustable aluminium blades.' },
  { n: 'Tribù', cat: 'Outdoor furniture', where: 'Belgium, since the 1960s', mark: 'font-weight: 500; letter-spacing: 6px; text-transform: uppercase', d: 'A Belgian family company designing timeless outdoor furniture, sold in more than 60 countries.' },
  { n: 'EMU', cat: 'Outdoor furniture', where: 'Italy, since 1951', logo: 'https://www.emu.it/wp-content/uploads/2026/12/logo-emu-dark-scaled.png', d: 'Metal outdoor furniture made in Marsciano, Umbria, from iconic chairs to complete terraces.' },
  { n: 'Gandia Blasco', cat: 'Outdoor furniture', where: 'Spain, since 1941', logo: 'https://www.gandiablasco.com/wp-content/themes/gandiablasco/assets/logotipo-marca-gandiablasco-gris-oscuro.svg', d: 'Mediterranean outdoor furniture, rugs and modular outdoor spaces from Ontinyent, Valencia.' },
  { n: 'in-lite', cat: 'Lighting', where: 'Netherlands, since 1999', logo: 'https://cdn.in-lite.com/logo/logo-in-lite-dark.svg', d: 'Safe 12-volt LED garden lighting: spots, wall lights, bollards and ground lights, with app control.' },
];
const partnerLogo = (p, h) => p.logo
  ? `<img src="${p.logo}" alt="${p.n} logo" style="height: ${h}px; max-width: 70%; object-fit: contain; filter: grayscale(1)">`
  : `<span style="font-size: ${Math.round(h * 0.9)}px; line-height: 1; color: ${C.ink}; ${p.mark}">${p.n}</span>`;
const CATS = ['Pergolas', 'Outdoor kitchens', 'Outdoor furniture', 'Decking', 'Shading systems', 'Lighting', 'Heating', 'Accessories'];
const AUDIENCE = ['Architects', 'Builders and developers', 'Hotels and resorts', 'Restaurants', 'Private villas', 'Premium residential projects'];
const SERVICES = [['Showroom', 'Complete terraces installed by category, to see and touch before you choose.'], ['Project advice', 'Help choosing the right system and finishes for each space.'], ['Local sales support', 'One team in Tirana for quotes, orders and delivery.'], ['Installation coordination', 'We coordinate installation on site with the makers’ standards.'], ['After-sales service', 'Support and spare parts after the project is finished.']];
const OUT_HERO = ['https://nexusproject082-alt.github.io/myhome-identity/img/outdoor-pergola.jpg', 'Terrace with an anthracite louvred pergola, outdoor kitchen and lounge at sunset'];

const headerBar = (pad, w, desktopNav) => `<header class="site-header" style="position: absolute; top: 0; left: 0; right: 0; z-index: 2; height: ${desktopNav ? 96 : 64}px; padding: 0 ${pad}px; display: flex; align-items: center; justify-content: space-between; color: #FFFFFF">
<a href="#" aria-label="My Home, home page" style="display: flex"><span class="logo-light" style="display: flex">${logo(w, 'reversed')}</span><span class="logo-dark" style="display: none">${logo(w)}</span></a>
${desktopNav ? `<nav aria-label="Main" style="display: flex; gap: 40px; font-size: 15px; font-weight: 500; letter-spacing: 0.2px"><a href="#" aria-current="page" style="border-bottom: 1px solid currentColor; padding-bottom: 4px">Outdoor Living &amp; Nexus</a><a href="#">Showroom</a><a href="#">About us</a><a href="#">Contact</a></nav>
<div style="display: flex; gap: 28px; align-items: center; font-size: 15px"><a href="#">EN</a><a href="#" aria-label="Search">${icon.search}</a><a href="#" aria-label="Selection, 0 products">${icon.heart}</a></div>` : `<div style="display: flex; gap: 20px; align-items: center"><a href="#" aria-label="Search">${icon.search}</a><a href="#" aria-label="Selection, 0 products">${icon.heart}</a><a href="#" aria-label="Open menu">${icon.menu}</a></div>`}
</header>`;
const tag = (t) => `<span style="border: 1px solid rgba(255,255,255,0.7); padding: 6px 12px">${t}</span>`;

const NEXUS_STEPS = [['Request access', 'Studios and professionals apply once. Our team approves each account.'], ['Build your project', 'Choose products, variants, finishes and quantities, room by room.'], ['Send for review', 'Our technical team checks the project and suggests changes if needed.'], ['Receive the item list', 'Get the final list of items, ready for a quote and an order.']];
const X = 56;
const desktop = `
<section style="position: relative; height: 900px; overflow: hidden; background: #2A2723; color: #FFFFFF">
<img class="hero-img" src="${OUT_HERO[0]}" alt="${OUT_HERO[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 60%">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.65) 100%)"></div>
${headerBar(X, 180, true)}
<div style="position: absolute; left: ${X}px; right: ${X}px; bottom: 72px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; gap: 10px; font-size: 14px">${tag('New 1,500 m² showroom')}${tag('Opening soon in Tirana')}</div>
<h1 style="font-weight: 300; font-size: 96px; line-height: 1; letter-spacing: -3.5px">Outdoor Living Center</h1>
<p style="font-size: 20px; line-height: 1.5; opacity: 0.9; max-width: 640px">Selected European makers of pergolas, outdoor kitchens, furniture and lighting, shown together in one showroom in Tirana.</p>
</div>
</section>

<section style="padding: 200px ${X}px; display: flex; flex-direction: column; align-items: center; gap: 32px; text-align: center">
<p style="font-weight: 300; font-size: 48px; line-height: 1.22; letter-spacing: -1.5px; max-width: 1080px">We are bringing Europe’s best outdoor brands to Albania, one maker per category, so every terrace can be planned as one complete project.</p>
<p style="font-size: 18px; line-height: 1.6; color: ${C.muted}; max-width: 620px">A reference point for architects, builders, hotels, restaurants and private villas.</p>
</section>

<section style="padding: 0 ${X}px; display: flex; flex-direction: column; gap: 64px">
<div style="display: flex; justify-content: space-between; align-items: end; gap: 64px"><h2 style="${H2}">Our partners</h2><p style="font-size: 18px; line-height: 1.6; color: ${C.muted}; max-width: 420px">Each brand was chosen for its category, without overlap, to build one complete outdoor offer.</p></div>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px">
${PARTNERS.map((p) => `<article style="border: 1px solid ${C.line}; display: flex; flex-direction: column">
<div style="height: 150px; padding: 0 20px; background: ${C.alt}; display: flex; align-items: center; justify-content: center">${partnerLogo(p, 30)}</div>
<div style="padding: 24px 20px; display: flex; flex-direction: column; gap: 10px">
<p style="font-size: 13px; line-height: 1.4; color: ${C.muted}">${p.cat}, ${p.where}</p>
<h3 style="font-weight: 300; font-size: 24px; letter-spacing: -0.5px; line-height: 1.1">${p.n}</h3>
<p style="font-size: 14px; line-height: 1.55; color: ${C.muted}">${p.d}</p>
</div>
</article>`).join('\n')}
</div>
</section>

<section style="margin-top: 200px; display: grid; grid-template-columns: 1fr 1fr">
<div class="reveal" style="height: 820px; overflow: hidden; background: ${C.photo}"><img src="${IMG.feature[0]}" alt="${IMG.feature[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>
<div style="background: ${C.alt}; padding: 96px 80px; display: flex; flex-direction: column; justify-content: center; gap: 40px">
<h2 style="${H2}">Everything for the outdoors</h2>
<ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px">
${CATS.map((c) => `<li style="border-top: 1px solid ${C.line}; padding: 18px 0; font-size: 20px; font-weight: 300">${c}</li>`).join('')}
</ul>
</div>
</section>

<section style="padding: 200px ${X}px 0; display: flex; flex-direction: column; gap: 64px">
<h2 style="${H2}; text-align: center">From the first idea to after-sales</h2>
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 32px">
${SERVICES.map(([t, d]) => `<div style="border-top: 1px solid ${C.ink}; padding-top: 24px; display: flex; flex-direction: column; gap: 12px"><h3 style="font-size: 20px; font-weight: 500">${t}</h3><p style="font-size: 15px; line-height: 1.6; color: ${C.muted}">${d}</p></div>`).join('')}
</div>
</section>

<section id="nexus" style="margin-top: 200px; background: ${C.ink}; color: #FFFFFF; padding: 160px ${X}px; display: grid; grid-template-columns: 1fr 1fr; gap: 96px; align-items: start">
<div style="display: flex; flex-direction: column; gap: 28px">
<p style="font-size: 15px; color: #A9A9A4">Coming soon</p>
<h2 style="font-weight: 300; font-size: 72px; line-height: 1.02; letter-spacing: -2.5px">Nexus, our platform for outdoor projects</h2>
<p style="font-size: 18px; line-height: 1.65; color: #C9C9C4; max-width: 520px">Architects and studios will find every product, finish and technical file in one place, prepare a project and send it to our team for review.</p>
<ul style="list-style: none; margin: 8px 0 0; padding: 0">
${['Catalogue with photos, sizes and technical files', 'Projects with items, variants and quantities', 'Technical review by our team', 'Item lists exported for quotes'].map((t) => `<li style="border-top: 1px solid #333331; padding: 16px 0; font-size: 17px; font-weight: 300">${t}</li>`).join('')}
</ul>
</div>
<form id="nexus-access" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px" onsubmit="return false">
<h3 style="grid-column: 1 / -1; font-weight: 300; font-size: 36px; letter-spacing: -1px">Request early access</h3>
<p style="grid-column: 1 / -1; font-size: 16px; line-height: 1.6; color: #C9C9C4">Leave your details and we will invite you when Nexus opens. No payment, no commitment.</p>
${['Full name', 'Studio or company', 'City', 'Email'].map((l) => `<label style="display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #A9A9A4">${l}<span style="display: block; height: 52px; border: 1px solid #4A4A47"></span></label>`).join('')}
<div style="grid-column: 1 / -1; margin-top: 8px">${btn('Request access', true)}</div>
</form>
<div style="grid-column: 1 / -1; border-top: 1px solid #333331; padding-top: 64px; display: flex; flex-direction: column; gap: 40px">
<h3 style="font-weight: 300; font-size: 36px; letter-spacing: -1px">How it will work</h3>
<ol style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px">
${NEXUS_STEPS.map(([t, d], i) => `<li style="display: flex; flex-direction: column; gap: 14px"><span style="font-weight: 300; font-size: 64px; line-height: 1; letter-spacing: -2px">${i + 1}</span><h4 style="margin: 0; font-size: 20px; font-weight: 500; border-top: 1px solid #4A4A47; padding-top: 18px">${t}</h4><p style="margin: 0; font-size: 15px; line-height: 1.6; color: #C9C9C4">${d}</p></li>`).join('')}
</ol>
</div>
</section>

<section style="padding: 200px ${X}px; display: flex; flex-direction: column; align-items: center; gap: 40px; text-align: center">
<h2 style="${H2}">Let’s work together</h2>
<p style="font-size: 18px; line-height: 1.6; color: ${C.muted}; max-width: 640px">We welcome European makers, architects, builders, hotels, restaurants, developers and investors interested in the Outdoor Living Center Tirana.</p>
<p style="font-size: 22px; line-height: 1.7">info@myhome.al<br>+355 68 20 77 400</p>
<div style="display: flex; gap: 16px">${btn('Contact us')}${btn('Plan your visit')}</div>
</section>

<footer style="margin-top: auto; background: ${C.ink}; color: #EDEDEA; padding: 80px ${X}px 40px; display: flex; flex-direction: column; gap: 72px">
<div style="display: grid; grid-template-columns: 1.6fr repeat(3, minmax(0, 1fr)); gap: 48px; font-size: 15px">
<div style="display: flex; flex-direction: column; gap: 28px">${logo(300, 'reversed')}<p style="color: #A9A9A4; font-size: 17px; line-height: 1.6; max-width: 360px">European design in Tirana since 1993.</p></div>
${[['Outdoor Living', ['Pergolas', 'Outdoor furniture', 'Lighting']], ['Professionals', ['Architect access', 'Nexus platform']], ['Company', ['About My Home', 'Showroom', 'Contact', 'Careers']]].map(([h, items]) => `<div style="display: flex; flex-direction: column; gap: 14px"><h3 style="font-size: 14px; font-weight: 500; color: #8A8A86">${h}</h3>${items.map((i) => `<a href="#" style="color: #EDEDEA">${i}</a>`).join('')}</div>`).join('')}
</div>
<div style="display: flex; justify-content: space-between; border-top: 1px solid #333331; padding-top: 28px; font-size: 13px; color: #8A8A86"><span>© 2026 My Home shpk</span><div style="display: flex; gap: 28px"><a href="#">SQ / EN</a><a href="#">Instagram</a><a href="#">Facebook</a><a href="#">Privacy</a></div></div>
</footer>`;

const M = 20;
const mobile = `
<section style="position: relative; height: 720px; overflow: hidden; background: #2A2723; color: #FFFFFF">
<img class="hero-img" src="${OUT_HERO[0]}" alt="${OUT_HERO[1]}" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 55% 50%">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)"></div>
${headerBar(M, 128, false)}
<div style="position: absolute; left: ${M}px; right: ${M}px; bottom: 40px; display: flex; flex-direction: column; gap: 18px">
<div style="display: flex; gap: 8px; flex-wrap: wrap; font-size: 12px">${tag('New 1,500 m² showroom')}${tag('Opening soon')}</div>
<h1 style="font-weight: 300; font-size: 46px; line-height: 1.02; letter-spacing: -1.5px">Outdoor Living Center</h1>
<p style="font-size: 16px; line-height: 1.5; opacity: 0.9">European pergolas, outdoor kitchens, furniture and lighting in one showroom in Tirana.</p>
</div>
</section>

<section style="padding: 96px ${M}px; text-align: center">
<p style="font-weight: 300; font-size: 27px; line-height: 1.3; letter-spacing: -0.6px">Europe’s best outdoor brands, one maker per category, for complete terraces.</p>
</section>

<section style="padding: 0 ${M}px; display: flex; flex-direction: column; gap: 24px">
<h2 style="${MH2}">Our partners</h2>
${PARTNERS.map((p) => `<article style="border: 1px solid ${C.line}">
<div style="height: 140px; background: ${C.alt}; display: flex; align-items: center; justify-content: center">${partnerLogo(p, 34)}</div>
<div style="padding: 22px; display: flex; flex-direction: column; gap: 8px"><p style="font-size: 13px; color: ${C.muted}">${p.cat}, ${p.where}</p><h3 style="font-weight: 300; font-size: 28px; letter-spacing: -0.8px">${p.n}</h3><p style="font-size: 15px; line-height: 1.55; color: ${C.muted}">${p.d}</p></div>
</article>`).join('\n')}
</section>

<section style="margin-top: 112px">
<div class="reveal" style="height: 420px; overflow: hidden; background: ${C.photo}"><img src="${IMG.feature[0]}" alt="${IMG.feature[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>
<div style="background: ${C.alt}; padding: 56px ${M}px; display: flex; flex-direction: column; gap: 28px">
<h2 style="${MH2}">Everything for the outdoors</h2>
<ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: 16px">${CATS.map((c) => `<li style="border-top: 1px solid ${C.line}; padding: 14px 0; font-size: 16px">${c}</li>`).join('')}</ul>
</div>
</section>

<section style="padding: 112px ${M}px 0; display: flex; flex-direction: column; gap: 32px">
<h2 style="${MH2}">From the first idea to after-sales</h2>
${SERVICES.map(([t, d]) => `<div style="border-top: 1px solid ${C.ink}; padding-top: 18px; display: flex; flex-direction: column; gap: 8px"><h3 style="font-size: 18px; font-weight: 500">${t}</h3><p style="font-size: 15px; line-height: 1.55; color: ${C.muted}">${d}</p></div>`).join('')}
</section>

<section id="nexus" style="margin-top: 112px; background: ${C.ink}; color: #FFFFFF; padding: 96px ${M}px; display: flex; flex-direction: column; gap: 24px">
<p style="font-size: 14px; color: #A9A9A4">Coming soon</p>
<h2 style="font-weight: 300; font-size: 38px; line-height: 1.05; letter-spacing: -1.2px">Nexus, our platform for outdoor projects</h2>
<p style="font-size: 16px; line-height: 1.6; color: #C9C9C4">Every product, finish and technical file in one place, for architects and studios.</p>
<h3 style="font-weight: 300; font-size: 26px; margin-top: 12px">How it will work</h3>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 24px">
${NEXUS_STEPS.map(([t, d], i) => `<li style="display: grid; grid-template-columns: 44px 1fr; gap: 12px"><span style="font-weight: 300; font-size: 36px; line-height: 1">${i + 1}</span><div style="display: flex; flex-direction: column; gap: 6px"><h4 style="margin: 0; font-size: 17px; font-weight: 500">${t}</h4><p style="margin: 0; font-size: 15px; line-height: 1.55; color: #C9C9C4">${d}</p></div></li>`).join('')}
</ol>
<h3 style="font-weight: 300; font-size: 26px; margin-top: 12px">Request early access</h3>
${['Full name', 'Studio or company', 'Email'].map((l) => `<label style="display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #A9A9A4">${l}<span style="display: block; height: 48px; border: 1px solid #4A4A47"></span></label>`).join('')}
<div>${btn('Request access', true)}</div>
</section>

<section style="padding: 112px ${M}px; display: flex; flex-direction: column; gap: 24px">
<h2 style="${MH2}">Let’s work together</h2>
<p style="font-size: 16px; line-height: 1.6; color: ${C.muted}">For European makers, architects, builders, hotels, restaurants and investors.</p>
<p style="font-size: 18px; line-height: 1.7">info@myhome.al<br>+355 68 20 77 400</p>
<div style="display: flex; gap: 12px; flex-wrap: wrap">${btn('Contact us')}${btn('Plan your visit')}</div>
</section>

<footer style="margin-top: auto; background: ${C.ink}; color: #EDEDEA; padding: 56px ${M}px 32px; display: flex; flex-direction: column; gap: 40px; font-size: 16px">
${logo(220, 'reversed')}
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px">${['Outdoor Living', 'Nexus platform', 'Showroom', 'Architects', 'About us', 'Contact'].map((i) => `<a href="#">${i}</a>`).join('')}</div>
<div style="display: flex; justify-content: space-between; border-top: 1px solid #333331; padding-top: 20px; font-size: 13px; color: #8A8A86"><span>© 2026 My Home shpk</span><a href="#">SQ / EN</a></div>
</footer>`;

const [dh, mh] = process.argv.slice(2).map(Number);
fs.writeFileSync(path.join(canvasDir, 'Outdoor-Desktop.dc.html'), page('Outdoor Living — Gallery, desktop', 1440, dh || 8000, desktop));
fs.writeFileSync(path.join(canvasDir, 'Outdoor-Mobile.dc.html'), page('Outdoor Living — Gallery, mobile', 390, mh || 8000, mobile));
console.log('written', dh || 8000, mh || 8000);
