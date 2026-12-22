const fs = require('fs');
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const data = `
// Business areas taken from myhome.al (Outdoor Living, Construction, Energy).
const AREAS = [
  { t: 'Outdoor Living Center', tag: 'Opening soon in Tirana', img: [U('1783125126725-d91c486fe6a3'), 'Modern patio with a built-in outdoor kitchen'],
    d: 'A new showroom for European outdoor brands: pergolas, outdoor kitchens, furniture, decking, shading, lighting and heating.',
    list: ['Project advice', 'Installation coordination', 'After-sales service'], cta: 'Discover Outdoor Living' },
  { t: 'Construction', tag: 'Since 1993', img: [U('1628012209120-d9db7abf7eab'), 'White modern residential building'],
    d: 'With leading design studios we plan and build residential neighbourhoods, urban buildings and tourism projects.',
    list: ['Residential buildings', 'Renovations', 'Commercial buildings'], cta: 'See construction' },
  { t: 'Renewable energy', tag: 'Projects in development', img: [U('1508514177221-188b1cf16e9d'), 'Solar panels under a blue sky'],
    d: 'Albania is rich in sun and water. We are developing projects for clean electricity, with licensed studies and strong partners.',
    list: ['Solar power', 'Hydropower', 'Partnerships'], cta: 'About our energy projects' },
];
const areaImg = (a, h) => \`<div style="height: \${h}px; overflow: hidden; background: \${C.photo}"><img src="\${a.img[0]}" alt="\${a.img[1]}" style="width: 100%; height: 100%; object-fit: cover; display: block"></div>\`;
const areaList = (a, fs) => \`<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid \${C.line}">\${a.list.map((x) => \`<li style="padding: 12px 0; border-bottom: 1px solid \${C.line}; font-size: \${fs}px">\${x}</li>\`).join('')}</ul>\`;
`;
s = s.replace('const X = 56;', data + 'const X = 56;');
const desk = `
<section style="margin-top: 120px; background: \${C.alt}; padding: 112px \${X}px">
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: end; margin-bottom: 64px">
<h2 style="font-weight: 300; font-size: 56px; line-height: 1.05; letter-spacing: -2px">More than furniture</h2>
<p style="font-size: 18px; line-height: 1.6; color: \${C.muted}">Next to our furniture showrooms, My Home works in three more fields, all with the same care for quality and European partners.</p>
</div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px">
\${AREAS.map((a) => \`<article style="display: flex; flex-direction: column; gap: 24px">\${areaImg(a, 360)}<div style="display: flex; flex-direction: column; gap: 10px"><p style="font-size: 14px; color: \${C.muted}">\${a.tag}</p><h3 style="font-size: 30px; font-weight: 500; letter-spacing: -0.6px">\${a.t}</h3><p style="font-size: 16px; line-height: 1.6; color: \${C.muted}">\${a.d}</p></div>\${areaList(a, 15)}\${link(a.cta)}</article>\`).join('\\n')}
</div>
</section>
`;
const mob = `
<section style="margin-top: 72px; background: \${C.alt}; padding: 56px \${M}px; display: flex; flex-direction: column; gap: 40px">
<div style="display: flex; flex-direction: column; gap: 14px"><h2 style="font-weight: 300; font-size: 36px; line-height: 1.05; letter-spacing: -1px">More than furniture</h2><p style="font-size: 16px; line-height: 1.6; color: \${C.muted}">My Home works in three more fields, with the same care for quality.</p></div>
\${AREAS.map((a) => \`<article style="display: flex; flex-direction: column; gap: 16px">\${areaImg(a, 230)}<p style="font-size: 13px; color: \${C.muted}">\${a.tag}</p><h3 style="font-size: 24px; font-weight: 500">\${a.t}</h3><p style="font-size: 15px; line-height: 1.55; color: \${C.muted}">\${a.d}</p>\${areaList(a, 14)}\${link(a.cta)}</article>\`).join('\\n')}
</section>
`;
// insert after each categories section (the first section containing 'Interiors' tiles)
let n = 0;
s = s.replace(/(<section[^\n]*\n\$\{\[\['Interiors'[^\n]*\n<\/section>\n)/g, (m) => m + (n++ === 0 ? desk : mob));
if (n !== 2) throw new Error('expected 2 insert points, got ' + n);
fs.writeFileSync(f, s);
console.log('ok');
