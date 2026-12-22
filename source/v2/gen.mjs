// Generates the v2 deck slides and canvas mockups around the existing My Home logo.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const deckDir = path.join(root, 'deck', 'project');
const slidesDir = path.join(deckDir, 'slides');
const canvasDir = path.join(root, 'canvas', 'project');
fs.mkdirSync(slidesDir, { recursive: true });
fs.mkdirSync(canvasDir, { recursive: true });

const RED = '#EC1C24';

// ---------- Logo (from the user's Inkscape trace, stray slivers removed) ----------
const P_H = 'm 89.539085,48.298211 c -0.470501,-0.357168 -0.502199,-1.712007 -0.498531,-21.309096 0.0021,-11.510226 0.07769,-21.2026313 0.167895,-21.5386824 0.09018,-0.336062 0.482102,-0.7559629 0.870925,-0.9331255 0.930221,-0.4238402 15.703006,-0.4461401 16.490116,-0.02485 0.52906,0.2831388 0.55535,0.6834853 0.55535,8.4552529 v 8.158037 l 0.96022,0.732394 c 1.28109,0.97714 2.58227,0.966993 3.50375,-0.02735 l 0.70408,-0.759706 v -7.962114 c 0,-7.0560633 0.0541,-8.0069528 0.4748,-8.3561668 0.37872,-0.3143045 2.18461,-0.3940418 8.92368,-0.3940418 8.03211,0 8.469,0.027455 8.85642,0.5573252 0.50184,0.686296 0.61783,41.7757214 0.12161,43.0808594 l -0.28591,0.752002 -8.6864,-0.08736 c -4.77752,-0.04807 -8.84792,-0.191823 -9.0453,-0.319579 -0.27309,-0.17675 -0.35916,-2.167349 -0.35997,-8.326313 -9.8e-4,-7.435097 -0.0454,-8.16659 -0.54458,-8.985329 -0.7142,-1.171241 -2.14946,-1.504178 -3.18186,-0.738113 -1.37603,1.021057 -1.43181,1.402641 -1.43631,9.826521 -0.003,5.764488 -0.0977,8.003447 -0.34877,8.254531 -0.52115,0.521157 -16.549569,0.469905 -17.241215,-0.05513 z';
const P_O = 'm 153.92639,49.901779 c -9.3753,-0.831914 -17.1567,-6.969067 -20.03293,-15.799848 -0.88159,-2.706747 -1.11182,-4.341686 -1.10187,-7.8247 0.007,-2.551386 0.0677,-3.344667 0.35552,-4.677716 2.25065,-10.419796 10.53086,-17.7302412 21.10619,-18.6342954 11.78981,-1.007871 22.41698,6.9931453 24.95983,18.7918494 0.46775,2.170279 0.50719,7.010399 0.0747,9.162469 -0.94017,4.678009 -2.95522,8.552613 -6.18836,11.899103 -4.05643,4.198674 -9.06384,6.560179 -15.02822,7.087348 -1.98443,0.175394 -2.12226,0.175252 -4.14484,-0.0043 z m 16.08088,-23.19257 0.0403,-14.142346 -8.8636,0.04069 -8.86361,0.04069 v 4.096572 4.096561 l 6.34181,0.04123 c 3.48798,0.02268 6.34029,0.09354 6.33843,0.157564 -0.002,0.06402 -1.1607,4.476865 -2.57523,9.806347 -1.41453,5.329472 -2.53947,9.779565 -2.4999,9.88909 0.0564,0.155969 1.1525,0.19013 5.05681,0.157564 l 4.98483,-0.04156 z m -12.72402,13.630274 c -1e-4,-0.15165 0.96432,-4.052178 2.14315,-8.667834 1.17883,-4.615667 2.10286,-8.497551 2.05341,-8.626435 -0.0772,-0.201297 -0.87879,-0.234307 -5.68825,-0.234307 h -5.59835 v -5.041938 -5.041926 h -3.91328 -3.9133 l -0.10428,7.444733 c -0.0574,4.094585 -0.10439,10.369434 -0.10451,13.944078 l -1.8e-4,6.499356 h 7.5629 c 7.09778,0 7.56288,-0.01693 7.5627,-0.275727 z';
const P_M = 'm 181.11399,48.262162 c -0.58149,-0.700631 -0.61612,-42.9482745 -0.0357,-43.5288764 0.39103,-0.3911552 45.61613,-0.747911 48.14917,-0.3798261 2.13998,0.310973 1.97295,-1.6413741 1.89622,22.1619735 -0.0436,13.544297 -0.17322,21.592073 -0.35055,21.773066 -0.16704,0.1705 -3.10196,0.324136 -7.22603,0.378263 -6.84136,0.08974 -6.95227,0.08182 -7.45116,-0.534265 -0.46853,-0.578616 -0.50641,-1.686072 -0.50641,-14.805746 0,-13.73663 -0.0177,-14.198082 -0.56692,-14.747267 -1.17955,-1.179544 -3.27665,-1.018984 -3.95089,0.302486 -0.26706,0.523393 -0.35572,4.179597 -0.35889,14.800331 -0.004,12.758872 -0.0495,14.142826 -0.47837,14.499267 -0.6164,0.512291 -5.57239,0.709387 -7.00966,0.278765 -1.73636,-0.520224 -1.73221,-0.484804 -1.82272,-15.56504 -0.045,-7.482931 -0.17716,-13.825178 -0.2939,-14.093885 -0.45164,-1.039579 -3.5017,-1.353406 -4.10601,-0.422473 -0.12023,0.185247 -0.28322,6.887451 -0.36218,14.893786 -0.11239,11.398031 -0.22444,14.637927 -0.51628,14.929943 -0.64739,0.647783 -14.476,0.702605 -15.00973,0.05946 z';
const P_E = 'M 233.80334,48.399174 l -0.54694,-0.604366 V 26.445192 5.0955866 l 0.51255,-0.5127036 0.51256,-0.5126926 16.64872,-0.078565 16.64871,-0.078565 0.56802,0.3039847 0.56803,0.3039956 v 6.1729633 6.172952 l -0.4637,0.707685 -0.46369,0.707684 h -7.96168 -7.96167 l -0.47517,0.525053 -0.47517,0.525052 v 0.923566 0.923565 l 0.71614,0.716138 0.71613,0.716137 7.25128,-0.03451 7.25129,-0.03451 0.7721,0.296519 c 0.42466,0.163089 0.90917,0.552616 1.07668,0.865629 l 0.30458,0.569088 v 2.481437 2.481426 l -0.83927,0.839259 -0.83925,0.839259 h -7.75788 -7.7579 l -0.44694,0.638115 c -0.24582,0.350961 -0.44696,0.976945 -0.44696,1.391073 v 0.752956 l 0.51012,0.461647 0.51011,0.461647 7.80869,0.0853 7.80868,0.0853 0.62557,0.626048 0.62559,0.626037 0.004,6.03415 0.004,6.03414 -0.37006,0.445891 -0.37005,0.445879 h -16.8595 -16.86008 z';
const P_MY = 'm 19.541016,41.394531 q 0,0.04687 -0.02344,0.08203 -0.02344,0.03516 -0.08203,0.05859 -0.05859,0.01758 -0.152344,0.0293 -0.08789,0.01758 -0.234375,0.01758 -0.134766,0 -0.234375,-0.01758 -0.09375,-0.01172 -0.152344,-0.0293 -0.05273,-0.02344 -0.07617,-0.05859 -0.02344,-0.03516 -0.02344,-0.08203 v -6.603515 h -0.01172 l -2.701172,6.632812 q -0.01758,0.04102 -0.05273,0.07031 -0.0293,0.0293 -0.09375,0.05273 -0.05859,0.01758 -0.146484,0.02344 -0.08203,0.01172 -0.199219,0.01172 -0.123047,0 -0.210938,-0.01172 -0.08789,-0.01172 -0.146484,-0.0293 -0.05859,-0.02344 -0.09375,-0.05273 -0.0293,-0.0293 -0.04102,-0.06445 L 12.28125,34.791016 h -0.0059 v 6.603515 q 0,0.04687 -0.02344,0.08203 -0.02344,0.03516 -0.08203,0.05859 -0.05859,0.01758 -0.152344,0.0293 -0.09375,0.01758 -0.240234,0.01758 -0.140625,0 -0.234375,-0.01758 -0.09375,-0.01172 -0.152344,-0.0293 -0.05273,-0.02344 -0.07617,-0.05859 -0.01758,-0.03516 -0.01758,-0.08203 v -6.972656 q 0,-0.246094 0.128906,-0.351563 0.128907,-0.105468 0.28711,-0.105468 h 0.609375 q 0.1875,0 0.328125,0.03516 0.140625,0.03516 0.246093,0.111328 0.105469,0.07617 0.175782,0.193359 0.07031,0.117188 0.123047,0.275391 l 2.197265,5.490234 h 0.0293 l 2.285156,-5.472656 q 0.06445,-0.175781 0.140625,-0.298828 0.07617,-0.123047 0.164063,-0.193359 0.09375,-0.07617 0.205078,-0.105469 0.111328,-0.03516 0.257812,-0.03516 h 0.638672 q 0.08789,0 0.164063,0.0293 0.08203,0.02344 0.134765,0.08203 0.05859,0.05273 0.09375,0.140625 0.03516,0.08203 0.03516,0.205078 z m 4.435546,-2.794922 v 2.794922 q 0,0.04687 -0.02344,0.08203 -0.02344,0.03516 -0.08203,0.05859 -0.05859,0.01758 -0.158203,0.0293 -0.09961,0.01758 -0.240235,0.01758 -0.146484,0 -0.246094,-0.01758 -0.09375,-0.01172 -0.158203,-0.0293 -0.05859,-0.02344 -0.08203,-0.05859 -0.02344,-0.03516 -0.02344,-0.08203 v -2.794922 l -2.144532,-4.277343 q -0.06445,-0.134766 -0.08203,-0.210938 -0.01172,-0.07617 0.0293,-0.117187 0.04687,-0.04102 0.158203,-0.05273 0.117188,-0.01172 0.310547,-0.01172 0.175781,0 0.28125,0.01172 0.111328,0.01172 0.175781,0.03516 0.06445,0.01758 0.09375,0.05859 0.03516,0.03516 0.06445,0.09375 l 1.048828,2.179688 q 0.146485,0.310547 0.292969,0.65039 0.146485,0.339844 0.298828,0.685547 h 0.01172 q 0.134766,-0.333984 0.275391,-0.662109 0.146484,-0.333985 0.292968,-0.65625 L 25.125,34.134766 q 0.01758,-0.05859 0.04687,-0.09961 0.03516,-0.04102 0.08789,-0.05859 0.05859,-0.02344 0.158203,-0.03516 0.09961,-0.01172 0.251953,-0.01172 0.210937,0 0.328125,0.01758 0.123047,0.01172 0.169922,0.05273 0.04687,0.04102 0.0293,0.117187 -0.01172,0.07617 -0.07617,0.205079 z';
// Symbol: the red circle with the house mark, scaled from the full logo's O.
const P_SYM = 'M 135.6311,298.79025 C 76.128148,293.51032 26.741303,254.55922 8.4865918,198.51216 c -5.59528,-17.17907 -7.056525,-27.55572 -6.993374,-49.66162 0.04626,-16.19303 0.428916,-21.22783 2.256383,-29.68841 C 18.034008,53.030027 70.586636,6.6322198 137.70592,0.89440535 212.53323,-5.5023439 279.98159,45.278389 296.12055,120.16213 c 2.96862,13.77421 3.21895,44.49339 0.47387,58.15213 -5.96702,29.69024 -18.75618,54.28149 -39.27614,75.52093 -25.74532,26.64803 -57.52624,41.63599 -95.38077,44.9818 -12.59483,1.11321 -13.46953,1.11232 -26.30641,-0.0267 z m 102.06176,-147.19804 0.25534,-89.758334 -56.25534,0.258329 -56.25535,0.258328 v 26 26.000007 l 40.25,0.26134 c 22.1375,0.14374 40.2404,0.59374 40.22868,1 -0.0117,0.40626 -7.36672,28.41366 -16.34442,62.23866 -8.9777,33.825 -16.11755,62.06875 -15.86635,62.76389 0.35773,0.98993 7.3147,1.2067 32.09441,1 l 31.63768,-0.26389 z m -80.7565,86.50833 c -6.4e-4,-0.9625 6.12029,-25.71828 13.60206,-55.01284 7.48177,-29.29456 13.34641,-53.93206 13.03254,-54.75 -0.49027,-1.2776 -5.57743,-1.48716 -36.10207,-1.48716 h -35.53138 v -32.000007 -32 H 87.100703 62.263894 l -0.662037,47.250007 c -0.36412,25.9875 -0.662556,65.8125 -0.663191,88.5 l -0.0012,41.25 h 47.999994 c 45.04807,0 47.99994,-0.10762 47.99886,-1.75 z';

// Versions: primary (light backgrounds), reversed (dark), white (on red or photos), black (one colour).
const VERSIONS = {
  primary: { box: '#000000', my: '#FFFFFF', home: RED, house: '#FFFFFF' },
  reversed: { box: '#FFFFFF', my: '#000000', home: RED, house: '#FFFFFF' },
  white: { box: '#FFFFFF', my: RED, home: '#FFFFFF', house: RED },
  black: { box: '#000000', my: '#FFFFFF', home: '#000000', house: '#FFFFFF' },
};
function logo(width, version = 'primary', label = 'My Home logo') {
  const c = VERSIONS[version];
  const h = Math.round(width * 52.916666 / 270.93332);
  return `<svg width="${width}" height="${h}" viewBox="0 0 270.93332 52.916666" role="img" aria-label="${label}"><circle cx="155.85" cy="26.6" r="22.5" fill="${c.house}"/><g fill="${c.home}"><path d="${P_H}"/><path d="${P_O}"/><path d="${P_M}"/><path d="${P_E}"/></g><g transform="matrix(1.0851558,0,0,1.0851558,68.055438,-134.68731)"><rect fill="${c.box}" width="79.299843" height="41.525257" x="-61.956947" y="127.34095"/><path fill="${c.my}" d="${P_MY}" transform="matrix(4.491734,0,0,3.5089151,-106.55337,15.621453)"/></g></svg>`;
}
function symbol(size, fill = RED, label = 'My Home symbol', house = '#FFFFFF') {
  return `<svg width="${size}" height="${size}" viewBox="0 0 300 300" role="img" aria-label="${label}"><circle cx="150" cy="150" r="140" fill="${house}"/><path fill="${fill}" d="${P_SYM}"/></svg>`;
}

// ---------- Directions ----------
const D = [
  {
    n: 1, id: 'gallery', name: 'Gallery', file: 'Gallery',
    head: "'Archivo', Arial, sans-serif", headW: 600, headSpacing: '-1.5px', text: "'Archivo', Arial, sans-serif",
    bg: '#FFFFFF', alt: '#F3F3F1', ink: '#141414', muted: '#5E5E5B', line: '#DEDEDA', logo: 'primary',
    colours: [['White', '#FFFFFF'], ['Paper', '#F3F3F1'], ['Ink', '#141414'], ['Concrete', '#A9A9A4'], ['My Home red', RED]],
    font: 'Archivo for headlines and text',
    idea: 'White space and real rooms, as on vitra.com. Red appears only in the logo, so the logo is always the brightest thing on the page.',
    risk: 'Closest to Vitra and the safest. Risk: without strong photos it can feel empty.',
    short: 'Calm, white, closest to Vitra.',
  },
  {
    n: 2, id: 'redblock', name: 'Red Block', file: 'RedBlock',
    head: "'Barlow Condensed', Arial, sans-serif", headW: 700, headSpacing: '0px', text: "'Barlow', Arial, sans-serif",
    bg: '#FFFFFF', alt: '#EDEDEB', ink: '#141414', muted: '#55554F', line: '#D8D8D4', logo: 'primary',
    colours: [['My Home red', RED], ['Black', '#141414'], ['White', '#FFFFFF'], ['Light grey', '#EDEDEB'], ['Steel', '#6E6E69']],
    font: 'Barlow Condensed bold with Barlow for text',
    idea: 'The red leaves the logo and becomes a surface: full red panels and tall, condensed headlines that echo the heavy letters of HOME.',
    risk: 'Most recognisable from a distance. Risk: red needs discipline or it feels like a sale.',
    short: 'Bold, red surfaces, strong in the street.',
  },
  {
    n: 3, id: 'night', name: 'Night', file: 'Night',
    head: "'Manrope', Arial, sans-serif", headW: 500, headSpacing: '-1.5px', text: "'Manrope', Arial, sans-serif",
    bg: '#141414', alt: '#232323', ink: '#F2F0EC', muted: '#A9A6A0', line: '#3A3A38', logo: 'reversed',
    colours: [['Night', '#141414'], ['Graphite', '#232323'], ['Stone', '#D8D2C8'], ['White', '#F2F0EC'], ['My Home red', RED]],
    font: 'Manrope, light to bold',
    idea: 'A showroom at night: dark walls, products in warm light. The logo turns to a white box so the red HOME glows.',
    risk: 'Most premium and dramatic. Risk: dark sites need very good photos and care with small text.',
    short: 'Dark and dramatic, for hotels and villas.',
  },
  {
    n: 4, id: 'material', name: 'Warm Material', file: 'Material',
    head: "'Instrument Serif', Georgia, serif", headW: 400, headSpacing: '-0.5px', text: "'Instrument Sans', Arial, sans-serif",
    bg: '#F2EDE5', alt: '#E6DDD0', ink: '#262422', muted: '#5F574D', line: '#D3C8B8', logo: 'primary',
    colours: [['Linen', '#F2EDE5'], ['Oak', '#B4865A'], ['Clay', '#E6DDD0'], ['Charcoal', '#262422'], ['My Home red', RED]],
    font: 'Instrument Serif headlines, Instrument Sans text',
    idea: 'Linen, oak and clay around the red and black logo. A soft serif balances the heavy logo and speaks to homes, not shops.',
    risk: 'Warmest and most residential. Risk: the serif and the logo are very different voices.',
    short: 'Warm, natural, residential.',
  },
];

// ---------- Deck slides ----------
const W = (f, html) => fs.writeFileSync(path.join(slidesDir, f + '.html'), html.trim() + '\n');

W('cover', `
<section id="cover" class="dark" style="justify-content: space-between">
<p class="small">My Home shpk · Tirana · December 2026</p>
<div style="display: flex; flex-direction: column; gap: 48px">
${logo(760, 'reversed')}
<h1 style="max-width: 1500px; font-size: 96px">A visual identity around our logo</h1>
<p style="max-width: 1100px">We keep the logo. Four directions for the colours, type and pages around it. We ask you to choose one or two to refine.</p>
</div>
<p class="small">Draft for discussion</p>
<aside>Purpose of today: pick the world around the logo. The logo itself does not change.</aside>
</section>`);

W('today', `
<section id="today">
<h2>My Home today</h2>
<div class="cols3" style="margin-top: 24px">
<div style="display: flex; flex-direction: column; gap: 16px"><p style="font-size: 96px; line-height: 1; color: #1A1A1A; letter-spacing: -3px">1993</p><p>Founded in Tirana as a furniture maker and retailer.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><p style="font-size: 96px; line-height: 1; color: #1A1A1A; letter-spacing: -3px">1,150 m²</p><p>New Outdoor Living showroom, opening in Tirana.</p></div>
<div style="display: flex; flex-direction: column; gap: 16px"><p style="font-size: 96px; line-height: 1; color: #1A1A1A; letter-spacing: -3px">Europe</p><p>Furniture and outdoor products from European makers.</p></div>
</div>
<div style="margin-top: auto; border-top: 1px solid #D9D7D2; padding-top: 40px">
<p style="max-width: 1500px">The logo is known in Tirana and stays. What is missing is a system around it: one set of colours, one typeface and one way of showing products, used the same on the website, the showroom and social media.</p>
</div>
<aside>Facts from myhome.al. The showroom figure is from the Outdoor Living page.</aside>
</section>`);

W('logo', `
<section id="logo">
<h2>The logo we keep</h2>
<div class="row" style="flex: 1; gap: 48px">
<div class="grow" style="display: flex; flex-direction: column; gap: 32px">
<div class="panel" style="flex: 1; background: #FFFFFF; border: 1px solid #E3E1DC">${logo(900, 'primary')}</div>
<p>Black box with white MY, and HOME in red with the house inside the O. Its shapes are heavy and square: everything around it should be calmer.</p>
</div>
<div style="width: 420px; display: flex; flex-direction: column; gap: 32px">
<div class="panel" style="height: 300px; background: #F3F3F1">${symbol(200)}</div>
<p class="small">The house from the O, used alone where space is small: website icon, Instagram, app.</p>
<div class="swatches" style="gap: 16px">
<div class="swatch"><span class="chip" style="width: 64px; height: 64px; background: ${RED}"></span><p>Red #EC1C24</p></div>
<div class="swatch"><span class="chip" style="width: 64px; height: 64px; background: #000000"></span><p>Black #000000</p></div>
</div>
</div>
</div>
<aside>The logo was redrawn as a vector from the current artwork. If the company has the original file, we will use that.</aside>
</section>`);

W('rules', `
<section id="rules">
<h2>Four versions for every background</h2>
<div class="cols4" style="flex: 1">
${[
  ['primary', '#FFFFFF', 'Primary', 'On white and light colours.'],
  ['reversed', '#141414', 'Reversed', 'On black and dark photos.'],
  ['white', RED, 'On red', 'On red surfaces.'],
  ['black', '#FFFFFF', 'One colour', 'Fax, stamps, engraving.'],
].map(([v, bg, t, d]) => `<div style="display: flex; flex-direction: column; gap: 20px"><div class="panel" style="flex: 1; background: ${bg}; ${bg === '#FFFFFF' ? 'border: 1px solid #E3E1DC;' : ''}">${logo(340, v)}</div><h3>${t}</h3><p class="small">${d}</p></div>`).join('\n')}
</div>
<p class="small">Always leave space around the logo equal to the height of the MY box. Never stretch it, outline it or change its colours.</p>
<aside>The on-red and one-colour versions are proposals: the current logo only exists in the primary version.</aside>
</section>`);

W('brief', `
<section id="brief">
<h2>What the identity must say</h2>
<div class="cols4" style="margin-top: 24px">
<div style="display: flex; flex-direction: column; gap: 20px; border-top: 2px solid #1A1A1A; padding-top: 28px"><h3>European</h3><p>We bring Europe’s best makers to Albania.</p></div>
<div style="display: flex; flex-direction: column; gap: 20px; border-top: 2px solid #1A1A1A; padding-top: 28px"><h3>Quiet</h3><p>The logo is loud. Everything around it stays calm.</p></div>
<div style="display: flex; flex-direction: column; gap: 20px; border-top: 2px solid #1A1A1A; padding-top: 28px"><h3>Architectural</h3><p>Precise enough for the architects who order from us.</p></div>
<div style="display: flex; flex-direction: column; gap: 20px; border-top: 2px solid #1A1A1A; padding-top: 28px"><h3>Warm</h3><p>A home, not a gallery. Rooms people want to live in.</p></div>
</div>
<p style="margin-top: auto" class="small">Audience: high-end clients in Albania, and the architects, hotels and developers who buy for them.</p>
<aside>These four words are a proposal. If the board disagrees with one, that changes which direction fits best.</aside>
</section>`);

W('learn', fs.readFileSync(path.join(root, '..', 'deck', 'project', 'slides', 'learn.html'), 'utf8').replace('None of our directions copies its logo or font.', 'None of our directions copies its font or layout.'));

for (const d of D) {
  const dark = d.logo === 'reversed';
  const sw = d.colours.map(([nm, hex]) => `<div class="sw"><span class="c" style="background: ${hex}; ${hex === d.bg || hex === '#FFFFFF' ? `border: 1px solid ${d.line};` : ''}"></span><p>${nm} ${hex}</p></div>`).join('\n');
  W('d' + d.n, `
<section id="d${d.n}" style="background: ${d.bg}; color: ${d.ink}">
<h2 style="font-family: ${d.head}; font-weight: ${d.headW}; letter-spacing: ${d.headSpacing}">Direction ${d.n}: ${d.name}</h2>
<div class="dir-row">
<div class="logo-panel" style="background: ${d.alt}; flex-direction: column; gap: 48px">
${logo(640, d.logo)}
<p style="font-family: ${d.head}; font-weight: ${d.headW}; font-size: 56px; line-height: 1.1; letter-spacing: ${d.headSpacing}; color: ${d.ink}; text-align: center; max-width: 820px">European design, chosen in Tirana.</p>
</div>
<div class="side">
<div style="display: flex; flex-direction: column; gap: 12px">
${sw}
</div>
<div><p style="font-family: ${d.head}; font-weight: ${d.headW}; font-size: 80px; line-height: 1; color: ${d.ink}">Aa</p><p class="small" style="margin-top: 8px; color: ${d.muted}">${d.font}</p></div>
</div>
</div>
<p class="idea" style="font-family: ${d.text}">${d.idea}</p>
<aside>${d.risk}</aside>
</section>`);

  const cardBg = dark ? '#232323' : '#FFFFFF';
  const redBlock = d.id === 'redblock';
  W(`d${d.n}-use`, `
<section id="d${d.n}-use" style="background: ${d.bg}; color: ${d.ink}">
<h2 style="font-family: ${d.head}; font-weight: ${d.headW}; letter-spacing: ${d.headSpacing}">${d.name} in use</h2>
<div class="uses">
<div class="use"><div class="panel" style="background: ${d.alt}"><div class="card-m" style="background: ${cardBg}; ${dark ? '' : `border: 1px solid ${d.line};`}">${logo(190, dark ? 'reversed' : 'primary')}<p class="tiny" style="font-family: ${d.text}; color: ${d.muted}">[Name], architect relations</p></div></div><p class="small" style="color: ${d.muted}">Business card</p></div>
<div class="use"><div class="panel" style="background: ${d.alt}"><div class="bag" style="background: ${redBlock ? RED : dark ? '#141414' : d.id === 'material' ? '#B4865A' : '#FFFFFF'}; border-top-color: ${redBlock ? '#141414' : dark ? RED : d.id === 'material' ? '#262422' : '#141414'}; ${d.id === 'gallery' ? `outline: 1px solid ${d.line};` : ''}">${redBlock ? logo(160, 'white') : d.id === 'material' ? symbol(90, '#F2EDE5', 'House symbol', '#B4865A') : dark ? logo(160, 'reversed') : logo(160, 'primary')}</div></div><p class="small" style="color: ${d.muted}">Shopping bag</p></div>
<div class="use"><div class="panel" style="background: ${dark ? '#0C0C0C' : d.line}"><div class="sign" style="background: ${redBlock ? RED : dark ? '#141414' : d.id === 'material' ? '#F2EDE5' : '#FFFFFF'}">${logo(320, redBlock ? 'white' : d.logo)}</div></div><p class="small" style="color: ${d.muted}">Showroom sign</p></div>
<div class="use"><div class="panel" style="background: ${d.alt}"><div class="ig" style="background: ${redBlock ? RED : dark ? '#141414' : d.id === 'material' ? '#E6DDD0' : '#FFFFFF'}; border-radius: 50%; ${d.id === 'gallery' ? `border: 1px solid ${d.line};` : ''}">${symbol(170, redBlock ? '#FFFFFF' : RED, 'House symbol', redBlock ? RED : '#FFFFFF')}</div></div><p class="small" style="color: ${d.muted}">Instagram profile</p></div>
</div>
<aside>See the website mockup for this direction in the design board.</aside>
</section>`);
}

W('compare', `
<section id="compare">
<h2>The four directions side by side</h2>
<div class="cols4" style="flex: 1">
${D.map((d) => `<div style="display: flex; flex-direction: column; gap: 24px">
<div class="panel" style="height: 240px; background: ${d.id === 'redblock' ? RED : d.alt}; gap: 28px">${logo(300, d.id === 'redblock' ? 'white' : d.logo)}<p style="font-family: ${d.head}; font-weight: ${d.headW}; font-size: 34px; color: ${d.id === 'redblock' ? '#FFFFFF' : d.ink}; line-height: 1">Chosen in Tirana</p></div>
<div style="display: flex; gap: 8px">${d.colours.map(([, hex]) => `<span style="width: 44px; height: 44px; background: ${hex}; border: 1px solid #D9D7D2"></span>`).join('')}</div>
<h3>${d.n} ${d.name}</h3>
<p>${d.short}</p>
</div>`).join('\n')}
</div>
<aside>Ask the room for a first and second choice. Directions can be mixed, for example Gallery pages with Red Block shop windows.</aside>
</section>`);

W('next', `
<section id="next" class="dark">
<h2>What we need from you today</h2>
<ol style="margin: 0; padding-left: 48px; display: flex; flex-direction: column; gap: 28px; font-size: 36px; line-height: 1.35; color: #F2F1EE">
<li>Choose one direction, or two to refine side by side.</li>
<li>Tell us what to keep or change in it: colours, type or layout.</li>
<li>Send us the original logo file, if the company has one.</li>
</ol>
<div style="margin-top: auto; border-top: 1px solid #3A3A3A; padding-top: 40px; display: flex; flex-direction: column; gap: 12px">
<h3>Then</h3>
<p>We design the website in the chosen direction: home page, brand pages, product pages and the architects’ area.</p>
</div>
<aside>Real showroom and product photos will make the next round far more convincing.</aside>
</section>`);

const order = ['cover', 'today', 'logo', 'rules', 'brief', 'learn', ...D.flatMap((d) => ['d' + d.n, `d${d.n}-use`]), 'compare', 'next'];
const faces = {
  inter: ['Inter', 'Inter:wght@400;500;600'],
  archivo: ['Archivo', 'Archivo:wght@400;600'],
  'barlow-condensed': ['Barlow Condensed', 'Barlow+Condensed:wght@600;700'],
  barlow: ['Barlow', 'Barlow:wght@400;500'],
  manrope: ['Manrope', 'Manrope:wght@300;500;700'],
  'instrument-serif': ['Instrument Serif', 'Instrument+Serif'],
  'instrument-sans': ['Instrument Sans', 'Instrument+Sans:wght@400;500'],
};
const old = JSON.parse(fs.readFileSync(path.join(root, '..', 'deck', 'project', 'deck.json'), 'utf8'));
const deckJson = {
  ...old,
  order,
  sections: {
    s1: { description: 'Where My Home stands and the logo we keep', start: 'cover' },
    s2: { description: 'Four directions around the logo: colour, type and applications', start: 'd1' },
    s3: { description: 'Side-by-side comparison and the decision we need', start: 'compare' },
  },
  faces: Object.fromEntries(Object.entries(faces).map(([k, [fam, q]]) => [k, { family: fam, href: `https://fonts.googleapis.com/css2?family=${q}&display=swap` }])),
};
fs.writeFileSync(path.join(deckDir, 'deck.json'), JSON.stringify(deckJson));
fs.copyFileSync(path.join(root, '..', 'deck', 'project', 'deck.css'), path.join(deckDir, 'deck.css'));

// ---------- Canvas mockups ----------
const fontLinks = {
  gallery: 'Archivo:wght@400;500;600',
  redblock: 'Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500',
  night: 'Manrope:wght@300;400;500;700',
  material: 'Instrument+Serif&family=Instrument+Sans:wght@400;500',
};
const ph = (h, bg, fg, label, extra = '') => `<div data-picture-slot style="height: ${h}px; background: ${bg}; display: flex; align-items: center; justify-content: center; color: ${fg}; font-size: 13px; ${extra}">${label}</div>`;

const mock = {
  gallery: (d) => `
<header style="height: 96px; box-sizing: border-box; padding: 0 56px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid ${d.line}">
<a href="#" aria-label="My Home, home page" style="display: flex">${logo(200, 'primary')}</a>
<nav aria-label="Main" style="display: flex; gap: 36px; font-size: 15px"><a href="#">Furniture</a><a href="#">Outdoor Living</a><a href="#">Brands</a><a href="#">Architects</a><a href="#">Showroom</a><a href="#">SQ / EN</a></nav>
</header>
${ph(640, '#E8E8E5', '#5E5E5B', 'Full-width room photo, natural light')}
<section style="padding: 72px 56px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: end">
<h1 style="margin: 0; font-weight: 500; font-size: 64px; line-height: 1.05; letter-spacing: -2px">European design, chosen in Tirana since 1993.</h1>
<div style="display: flex; flex-direction: column; gap: 24px"><p style="margin: 0; font-size: 18px; line-height: 1.6; color: ${d.muted}">Furniture, outdoor living and complete interiors from Europe’s makers, shown in our Tirana showroom.</p><div style="display: flex; gap: 28px; font-size: 16px; font-weight: 600"><a href="#" style="border-bottom: 1px solid ${d.ink}; padding-bottom: 4px">Explore the collection</a><a href="#" style="border-bottom: 1px solid ${d.line}; padding-bottom: 4px">For architects</a></div></div>
</section>
<section style="padding: 72px 56px 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">
${['Living', 'Dining', 'Outdoor', 'Office'].map((x) => `<a href="#" style="display: flex; flex-direction: column; gap: 12px">${ph(300, d.alt, d.muted, x)}<span style="font-size: 17px; font-weight: 500">${x}</span></a>`).join('')}
</section>`,
  redblock: (d) => `
<header style="height: 96px; box-sizing: border-box; padding: 0 56px; display: flex; align-items: center; justify-content: space-between">
<a href="#" aria-label="My Home, home page" style="display: flex">${logo(210, 'primary')}</a>
<nav aria-label="Main" style="display: flex; gap: 32px; font-size: 17px; font-weight: 500"><a href="#">Furniture</a><a href="#">Outdoor Living</a><a href="#">Brands</a><a href="#">Architects</a><a href="#">SQ / EN</a></nav>
</header>
<section style="display: grid; grid-template-columns: 560px 1fr; height: 720px">
<div style="background: ${RED}; color: #FFFFFF; padding: 64px 56px; display: flex; flex-direction: column; justify-content: space-between">
<h1 style="margin: 0; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 104px; line-height: 0.95">Outdoor Living is open.</h1>
<div style="display: flex; flex-direction: column; gap: 24px"><p style="margin: 0; font-size: 19px; line-height: 1.55">1,150 m² of pergolas, outdoor kitchens and furniture from Europe’s makers, in Tirana.</p><a href="#" style="align-self: flex-start; background: #FFFFFF; color: #141414; padding: 15px 28px; font-size: 16px; font-weight: 500">Plan your visit</a></div>
</div>
${ph(720, '#DCDCD8', d.muted, 'Terrace with pergola, summer light')}
</section>
<section style="padding: 72px 56px 0; display: flex; flex-direction: column; gap: 24px">
<h2 style="margin: 0; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 48px">Shop by room</h2>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">
${['Living', 'Dining', 'Outdoor', 'Office'].map((x) => `<a href="#" style="display: flex; flex-direction: column; gap: 12px">${ph(260, d.alt, d.muted, x)}<span style="font-family: 'Barlow Condensed', sans-serif; font-size: 26px; font-weight: 600">${x}</span></a>`).join('')}
</div>
</section>`,
  night: (d) => `
<header style="height: 104px; box-sizing: border-box; padding: 0 56px; display: flex; align-items: center; justify-content: space-between">
<a href="#" aria-label="My Home, home page" style="display: flex">${logo(200, 'reversed')}</a>
<nav aria-label="Main" style="display: flex; gap: 32px; font-size: 15px"><a href="#">Interiors</a><a href="#">Outdoor Living</a><a href="#">Hospitality</a><a href="#">Architects</a><a href="#">SQ / EN</a></nav>
</header>
${ph(640, '#232323', d.muted, 'Living room at night, warm lamps', 'margin: 0 56px')}
<section style="padding: 72px 56px 0; display: grid; grid-template-columns: 1fr 440px; gap: 56px; align-items: end">
<h1 style="margin: 0; font-weight: 300; font-size: 68px; line-height: 1.05; letter-spacing: -2px">Interiors for homes, hotels and villas.</h1>
<div style="display: flex; flex-direction: column; gap: 24px"><p style="margin: 0; font-size: 18px; line-height: 1.6; color: ${d.muted}">From the first drawing to the last installation, with Europe’s finest makers.</p><a href="#" style="align-self: flex-start; border: 1px solid ${d.ink}; padding: 14px 28px; font-size: 15px">Talk to our project team</a></div>
</section>
<section style="padding: 72px 56px 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px">
${['Private villas', 'Hotel suites', 'Bars and restaurants'].map((x) => `<a href="#" style="display: flex; flex-direction: column; gap: 12px">${ph(240, '#232323', d.muted, x)}<span style="font-size: 18px; font-weight: 500">${x}</span></a>`).join('')}
</section>`,
  material: (d) => `
<header style="height: 96px; box-sizing: border-box; padding: 0 56px; display: flex; align-items: center; justify-content: space-between">
<a href="#" aria-label="My Home, home page" style="display: flex">${logo(200, 'primary')}</a>
<nav aria-label="Main" style="display: flex; gap: 32px; font-size: 15px"><a href="#">Living</a><a href="#">Outdoor Living</a><a href="#">Brands</a><a href="#">Architects</a><a href="#">Showroom</a><a href="#">SQ / EN</a></nav>
</header>
<section style="padding: 16px 56px 0; display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px; height: 720px; box-sizing: content-box">
${ph(720, '#DCCFBE', d.muted, 'Dining room in oak and linen')}
<div style="background: #E6DDD0; padding: 56px; display: flex; flex-direction: column; justify-content: flex-end; gap: 24px">
<h1 style="margin: 0; font-family: 'Instrument Serif', serif; font-weight: 400; font-size: 76px; line-height: 1.02">Rooms made to be lived in.</h1>
<p style="margin: 0; font-size: 18px; line-height: 1.6; color: ${d.muted}">Furniture and outdoor living from Europe’s makers, chosen in Tirana since 1993.</p>
<a href="#" style="align-self: flex-start; background: #262422; color: #F2EDE5; padding: 14px 28px; font-size: 15px">Book a showroom visit</a>
</div>
</section>
<section style="padding: 72px 56px 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">
${['Living', 'Dining', 'Garden', 'Sleeping'].map((x) => `<a href="#" style="display: flex; flex-direction: column; gap: 12px">${ph(260, '#E6DDD0', d.muted, x)}<span style="font-family: 'Instrument Serif', serif; font-size: 26px">${x}</span></a>`).join('')}
</section>`,
};

const footer = (d) => {
  const dark = d.logo === 'reversed';
  const fbg = d.id === 'redblock' ? '#141414' : dark ? '#0C0C0C' : d.id === 'material' ? '#262422' : '#141414';
  return `
<section style="margin-top: auto; background: ${fbg}; color: #F2F0EC; padding: 44px 56px; display: flex; gap: 56px; align-items: center">
${logo(260, 'reversed')}
<div style="display: flex; gap: 12px">${d.colours.map(([, hex]) => `<span style="width: 44px; height: 44px; background: ${hex}; border: 1px solid #3A3A38"></span>`).join('')}</div>
<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #BDBAB4; max-width: 380px">${d.font}. ${d.colours.map(([n]) => n).join(', ')}.</p>
</section>`;
};

const boards = {};
D.forEach((d, i) => {
  const file = d.file + '.dc.html';
  fs.writeFileSync(path.join(canvasDir, file), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Direction ${d.n} — ${d.name}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=${fontLinks[d.id]}&display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:inherit;text-decoration:none}a:hover{opacity:.75}
</style>
</helmet>
<div style="width: 1440px; height: 1760px; box-sizing: border-box; background: ${d.bg}; font-family: ${d.text}; color: ${d.ink}; display: flex; flex-direction: column">
${mock[d.id](d).trim()}
${footer(d).trim()}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1440,"height":1760}}'>
class Component extends DCLogic {
renderVals() { return {}; }
}
</script>
</body>
</html>
`);
  boards[file] = { x: i * 1520, y: 0, w: 1440, h: 1760, title: `${d.n} — ${d.name}` };
});
const oldCanvas = JSON.parse(fs.readFileSync(path.join(root, '..', 'canvas', 'project', 'canvas.json'), 'utf8'));
fs.writeFileSync(path.join(canvasDir, 'canvas.json'), JSON.stringify({
  ...oldCanvas,
  title: 'My Home — Identity directions around the logo',
  boards,
  order: Object.keys(boards),
  notes: { title: { x: 0, y: -320, text: 'My Home — four identity directions around the existing logo', kind: 'title1', maxW: 6000 } },
}));

// Clean logo files for reuse.
fs.mkdirSync(path.join(root, 'logo'), { recursive: true });
for (const v of Object.keys(VERSIONS)) fs.writeFileSync(path.join(root, 'logo', `myhome-logo-${v}.svg`), logo(1024, v).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
fs.writeFileSync(path.join(root, 'logo', 'myhome-symbol.svg'), symbol(300).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
console.log('slides:', order.length, 'mockups:', D.length);
