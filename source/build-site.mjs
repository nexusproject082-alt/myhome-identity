// Builds a static site from the local deck and canvas copies.
// Usage: node build-site.mjs <scratchpad dir> <output dir>
import fs from 'node:fs';
import path from 'node:path';

const [src, out] = process.argv.slice(2);
const deckDir = path.join(src, 'deck', 'project');
const canvasDir = path.join(src, 'canvas', 'project');
fs.mkdirSync(path.join(out, 'mockups'), { recursive: true });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const baseCss = `body{margin:0;font-family:'Inter',Arial,sans-serif;color:#1A1A1A;background:#FAFAF8}
a{color:inherit}
.top{display:flex;justify-content:space-between;align-items:center;padding:20px 32px;font-size:15px}
.top nav{display:flex;gap:24px}
:focus-visible{outline:2px solid #1F4E6B;outline-offset:3px}`;
const inter = '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">';

// ---------- Deck ----------
const deck = JSON.parse(fs.readFileSync(path.join(deckDir, 'deck.json'), 'utf8'));
const deckCss = fs.readFileSync(path.join(deckDir, 'deck.css'), 'utf8');
const faces = Object.values(deck.faces).map((f) => `<link href="${f.href}" rel="stylesheet">`).join('\n');
const slides = deck.order.map((id) => {
  const html = fs.readFileSync(path.join(deckDir, 'slides', id + '.html'), 'utf8');
  return `<div class="slide" data-id="${id}">${html.replace(/<aside>[\s\S]*?<\/aside>/g, '')}</div>`;
}).join('\n');

fs.writeFileSync(path.join(out, 'presentation.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My Home — New brand identity</title>
${faces}
<style>
${deckCss}
html,body{margin:0;height:100%;background:#2B2B2A;overflow:hidden}
.stage{position:fixed;inset:0 0 56px 0;overflow:hidden}
.frame{width:1920px;height:1080px;position:absolute;left:50%;top:50%;transform-origin:center}
.slide{position:absolute;inset:0;display:none}.slide.on{display:block}
.slide>section{width:1920px;height:1080px}
.bar{position:fixed;left:0;right:0;bottom:0;height:56px;display:flex;align-items:center;justify-content:center;gap:20px;color:#EDEDEA;font:15px Inter,Arial,sans-serif}
.bar button{background:none;border:1px solid #6A6A66;color:#EDEDEA;padding:8px 16px;font:inherit;cursor:pointer}
.bar a{color:#EDEDEA;position:absolute;left:24px}
.bar button:focus-visible,.bar a:focus-visible{outline:2px solid #EDEDEA;outline-offset:2px}
</style></head><body>
<div class="stage"><div class="frame" id="frame">
${slides}
</div></div>
<div class="bar"><a href="./">All files</a><button id="nav-prev" aria-label="Previous slide">Previous</button><span id="nav-count" aria-live="polite"></span><button id="nav-next" aria-label="Next slide">Next</button></div>
<script>
const list=[...document.querySelectorAll('.slide')];const frame=document.getElementById('frame');
let i=Math.max(0,Math.min(list.length-1,(parseInt(location.hash.slice(1))||1)-1));
function fit(){const s=Math.min(innerWidth/1920,(innerHeight-56)/1080);frame.style.transform='translate(-50%,-50%) scale('+s+')';}
function show(n){i=Math.max(0,Math.min(list.length-1,n));list.forEach((el,k)=>el.classList.toggle('on',k===i));document.getElementById('nav-count').textContent=(i+1)+' / '+list.length;history.replaceState(null,'','#'+(i+1));}
document.getElementById('nav-prev').onclick=()=>show(i-1);document.getElementById('nav-next').onclick=()=>show(i+1);
addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(i+1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(i-1)}});
addEventListener('resize',fit);fit();show(i);
</script></body></html>
`);

// ---------- Mockups ----------
const canvas = JSON.parse(fs.readFileSync(path.join(canvasDir, 'canvas.json'), 'utf8'));
const cards = [];
for (const file of canvas.order) {
  if (file.startsWith('SQ-')) continue; // Albanian boards are canvas-only; the site gets mockups/sq from translate-sq.mjs
  const raw = fs.readFileSync(path.join(canvasDir, file), 'utf8');
  const helmet = raw.match(/<helmet>([\s\S]*?)<\/helmet>/)[1];
  let body = raw.match(/<x-dc>[\s\S]*?<\/helmet>([\s\S]*?)<\/x-dc>/)[1];
  const propsMatch = raw.match(/data-props='([^']*)'/);
  const props = propsMatch ? JSON.parse(propsMatch[1]) : {};
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith('$')) continue;
    body = body.split('{{' + k + '}}').join(v.default);
  }
  if (/\{\{/.test(body)) throw new Error('Unfilled placeholder in ' + file);
  // Link the page mockups to each other, keeping desktop with desktop and mobile with mobile.
  const pageMatch = file.replace('.dc.html', '').match(/^(Home|Outdoor|About|Nexus|Showroom|Contact)-(Desktop|Mobile)$/);
  if (pageMatch) {
    const size = pageMatch[2];
    body = body.replace(/<a href="#"([^>]*)>((?:Discover )?Outdoor Living(?: &amp; Nexus)?)<\/a>/g, `<a href="Outdoor-${size}.html"$1>$2</a>`);
    body = body.replace(/<a href="#"([^>]*)>(About us|About My Home)<\/a>/g, `<a href="About-${size}.html"$1>$2</a>`);
    body = body.replace(/<a href="#"([^>]*)>(Nexus|Nexus platform)<\/a>/g, `<a href="Outdoor-${size}.html#nexus"$1>$2</a>`);
    body = body.replace(/<a href="#"([^>]*)>(Showroom)<\/a>/g, `<a href="Showroom-${size}.html"$1>$2</a>`);
    body = body.replace(/<a href="#" data-to="(\w+)"/g, (m, to) => to === 'Nexus' ? `<a href="Outdoor-${size}.html#nexus"` : `<a href="${to}-${size}.html"`);
    body = body.replace(/<a href="#"([^>]*)>(Contact|Contact us)<\/a>/g, `<a href="Contact-${size}.html"$1>$2</a>`);
    body = body.replace(/<a href="#" aria-label="My Home, home page"/g, `<a href="Home-${size}.html" aria-label="My Home, home page"`);
    // Button to the Nexus demo (nexus/, built from the private nexus repository).
    const nexus = (label, style) => `<a href="../nexus/login/?lang=en" class="nexus-link" style="border: 1px solid currentColor; font-weight: 500; white-space: nowrap; ${style}">${label}</a>`;
    if (size === 'Desktop') body = body.replace('</nav>', `${nexus('Enter Nexus', 'padding: 10px 18px; margin: -11px 0')}</nav>`);
    else body = body.replace('<a href="#" aria-label="Search">', (m) => nexus('Nexus', 'font-size: 14px; padding: 9px 12px') + m);
  }
  const name = file.replace('.dc.html', '');
  const title = canvas.boards[file].title;
  fs.writeFileSync(path.join(out, 'mockups', name + '.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=${canvas.boards[file].w}">
<title>My Home — ${esc(title)}</title>
${helmet.trim()}
</head><body>
${body.trim()}
${/^(Home|Outdoor|About|Nexus|Showroom|Contact)-/.test(name) ? `<script>
(function(){
  var W = ${canvas.boards[file].w};
  var h = document.querySelector('.site-header'); if (!h) return;
  var page = document.body.firstElementChild;
  page.style.height = 'auto';
  function fit(){
    var z = W >= 1000 ? innerWidth / W : 1;
    document.body.style.zoom = z;
    if (h.parentElement.querySelector('.hero-img')) h.parentElement.style.height = Math.max(560, Math.round(innerHeight / z)) + 'px';
  }
  fit(); addEventListener('resize', fit);
  var bar = h.cloneNode(true);
  bar.style.cssText += ';position:fixed;top:0;left:0;right:auto;width:' + W + 'px;box-sizing:border-box;font-family:Archivo,Arial,sans-serif;background:#FFFFFF;color:#141414;border-bottom:1px solid #DEDEDA;transform:translateY(-100%);transition:transform .35s ease';
  bar.querySelector('.logo-light').style.display = 'none';
  bar.querySelector('.logo-dark').style.display = 'flex';
  document.body.appendChild(bar);
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }
  var hero = h.parentElement;
  addEventListener('scroll', function(){ bar.style.transform = scrollY > hero.offsetHeight * 0.6 ? 'none' : 'translateY(-100%)'; });
})();
</script>` : ''}
</body></html>
`);
  cards.push({ name, title });
}

fs.writeFileSync(path.join(out, 'mockups.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My Home — Website mockups</title>
${inter}
<style>
${baseCss}
h1{font-size:40px;font-weight:500;letter-spacing:-1px;margin:24px 32px 8px}
.intro{margin:0 32px 32px;color:#4A4A4A;font-size:17px;max-width:680px;line-height:1.5}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:32px;padding:0 32px 64px}
.card{display:flex;flex-direction:column;gap:10px;text-decoration:none}
.thumb{width:100%;aspect-ratio:1440/1760;overflow:hidden;position:relative;background:#EEE;border:1px solid #E3E1DC}
.thumb iframe{position:absolute;top:0;left:0;width:1440px;height:1760px;border:0;transform-origin:0 0;pointer-events:none}
.card span{font-size:17px;font-weight:500}
</style></head><body>
<div class="top"><a href="./">My Home — brand identity</a><nav><a href="presentation.html?v=4">Presentation</a><a href="mockups.html" aria-current="page">Website mockups</a></nav></div>
<h1>Website mockups</h1>
<p class="intro">One home page per identity direction. Grey boxes are places for photos. Select a mockup to see it at full size.</p>
<div class="grid">
${cards.filter((c) => !/^(Home|Outdoor|About|Nexus|Showroom|Contact)-/.test(c.name)).map((c) => `<a class="card" href="mockups/${c.name}.html"><div class="thumb"><iframe src="mockups/${c.name}.html" title="${esc(c.title)} mockup" loading="lazy" tabindex="-1"></iframe></div><span>${esc(c.title)}</span></a>`).join('\n')}
</div>
<script>
function fit(){document.querySelectorAll('.thumb').forEach(t=>{t.querySelector('iframe').style.transform='scale('+(t.clientWidth/1440)+')'})}
addEventListener('resize',fit);fit();
</script></body></html>
`);

// ---------- Index ----------
fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>My Home — New brand identity</title>
${inter}
<style>
${baseCss}
main{max-width:880px;padding:96px 32px}
h1{font-size:56px;font-weight:500;letter-spacing:-1.5px;line-height:1.05;margin:0 0 20px}
p{font-size:19px;line-height:1.55;color:#4A4A4A;margin:0 0 48px}
.links{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
.links a{display:block;padding:32px;border:1px solid #1A1A1A;text-decoration:none}
.links a:hover{background:#1A1A1A;color:#FAFAF8}
.links strong{display:block;font-size:24px;font-weight:500;margin-bottom:8px}
small{display:block;margin-top:64px;color:#6A6A6A;font-size:14px}
</style></head><body><main>
<h1>A visual identity around our logo</h1>
<p>We keep the My Home logo. Four directions for the colours, type and pages around it, with a website home page for each one. Draft for discussion.</p>
<div class="links">
<a href="presentation.html?v=4"><strong>Presentation</strong>${deck.order.length} slides. Use the arrow keys to move.</a>
<a href="mockups.html"><strong>Website mockups</strong>${cards.filter((c) => !/^(Home|Outdoor|About|Nexus|Showroom|Contact)-/.test(c.name)).length} home pages, one per direction.</a>
<a href="mockups/Home-Desktop.html"><strong>Home page layout</strong>Gallery direction, desktop version.</a>
<a href="mockups/Home-Mobile.html"><strong>Home page, mobile</strong>Gallery direction, phone version.</a>
<a href="mockups/Outdoor-Desktop.html"><strong>Outdoor Living page</strong>Desktop version.</a>
<a href="mockups/Outdoor-Mobile.html"><strong>Outdoor Living, mobile</strong>Phone version.</a>
<a href="mockups/About-Desktop.html"><strong>About us page</strong>Desktop version.</a>
<a href="mockups/About-Mobile.html"><strong>About us, mobile</strong>Phone version.</a>
<a href="mockups/Showroom-Desktop.html"><strong>Showroom page</strong>Desktop version.</a>
<a href="mockups/Showroom-Mobile.html"><strong>Showroom, mobile</strong>Phone version.</a>
<a href="mockups/Contact-Desktop.html"><strong>Contact page</strong>Desktop version.</a>
<a href="mockups/Contact-Mobile.html"><strong>Contact, mobile</strong>Phone version.</a>
<a href="mockups/sq/Home-Desktop.html"><strong>Albanian version</strong>Faqja kryesore në shqip, desktop.</a>
<a href="mockups/sq/Home-Mobile.html"><strong>Albanian version, mobile</strong>Faqja kryesore në shqip, celular.</a>
</div>
<small>Concepts only. The chosen direction will be refined.</small>
</main></body></html>
`);

fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'README.md'), `# My Home — brand identity drafts

Static site with the identity presentation and website mockups for My Home shpk.
Draft for discussion; not the live website.

- \`index.html\`: start page
- \`presentation.html\`: the slide deck (arrow keys to move)
- \`mockups.html\` and \`mockups/\`: one home page mockup per direction
`);
console.log('Built', deck.order.length, 'slides and', cards.length, 'mockups');
