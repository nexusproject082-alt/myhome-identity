// Writes Albanian copies of the page boards for the design canvas (SQ-<Page>-<Size>.dc.html),
// using the texts in sq.json, and places them to the right of the English boards in canvas.json.
// Usage: node source/canvas-sq.mjs [desktopHeights.json]
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const dir = path.join(here, 'v2', 'canvas', 'project');
const dict = JSON.parse(fs.readFileSync(path.join(here, 'sq.json'), 'utf8'));
const attrDict = dict['@attr'];
const PAGES = { Home: 'Faqja kryesore', Outdoor: 'Outdoor Living', About: 'Rreth nesh', Nexus: 'Nexus', Showroom: 'Showroom', Contact: 'Kontakt' };
const OFFSET_X = 6600;
const heights = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : {};

const tr = (raw) => {
  const t = raw.replace(/\s+/g, ' ').trim();
  return dict[t] !== undefined && typeof dict[t] === 'string' ? raw.match(/^\s*/)[0] + dict[t] + raw.match(/\s*$/)[0] : raw;
};
const canvas = JSON.parse(fs.readFileSync(path.join(dir, 'canvas.json'), 'utf8'));
for (const [p, name] of Object.entries(PAGES)) for (const s of ['Desktop', 'Mobile']) {
  const en = `${p}-${s}.dc.html`, sq = `SQ-${p}-${s}.dc.html`;
  const parts = fs.readFileSync(path.join(dir, en), 'utf8').split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>)/);
  const html = parts.map((part, i) => i % 2 ? part : part
    .replace(/(alt|aria-label|title)="([^"]+)"/g, (m, a, v) => attrDict[v] ? `${a}="${attrDict[v]}"` : m)
    .replace(/>([^<>]+)</g, (m, t) => '>' + tr(t) + '<')).join('')
    .replace('<html lang="en">', '<html lang="sq">')
    .replace(/>EN</g, '>SQ<');
  fs.writeFileSync(path.join(dir, sq), html);
  const b = canvas.boards[en];
  canvas.boards[sq] = { x: b.x + OFFSET_X, y: b.y, w: b.w, h: heights[sq] || b.h, title: `${name} — shqip, ${s === 'Desktop' ? 'desktop' : 'celular'}` };
  if (!canvas.order.includes(sq)) canvas.order.push(sq);
}
canvas.notes.sq = { x: OFFSET_X, y: 1880, text: 'Albanian version (shqip)', kind: 'title2', maxW: 3000 };
fs.writeFileSync(path.join(dir, 'canvas.json'), JSON.stringify(canvas));
console.log('Albanian boards written');
