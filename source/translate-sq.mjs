// Builds the Albanian pages from the English pages in mockups/, using sq.json.
// Run after build-site.mjs:  node source/translate-sq.mjs <repository root>
// Writes mockups/sq/<Page>-<Size>.html and points the language links of both versions at each other.
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2] || '.';
const dir = path.join(root, 'mockups');
const dict = JSON.parse(fs.readFileSync(new URL('./sq.json', import.meta.url), 'utf8'));
const attrDict = dict['@attr'];
const PAGES = ['Home', 'Outdoor', 'About', 'Showroom', 'Contact'];
const missing = new Set();

const translateText = (raw) => {
  const t = raw.replace(/\s+/g, ' ').trim();
  if (!t || !/[A-Za-z]/.test(t)) return raw;
  if (dict[t] !== undefined) return raw.match(/^\s*/)[0] + dict[t] + raw.match(/\s*$/)[0];
  missing.add(t);
  return raw;
};

fs.mkdirSync(path.join(dir, 'sq'), { recursive: true });
for (const p of PAGES) for (const s of ['Desktop', 'Mobile']) {
  const file = `${p}-${s}.html`;
  let en = fs.readFileSync(path.join(dir, file), 'utf8');
  // Language links on the English page: header "EN" becomes "SQ", footer "SQ / EN" opens the Albanian page.
  en = en.replace(/<a href="[^"]*"( lang="sq")?>(EN|SQ)<\/a>/g, `<a href="sq/${file}" lang="sq">SQ</a>`)
         .replace(/<a href="[^"]*"( lang="sq")?>SQ \/ EN<\/a>/g, `<a href="sq/${file}" lang="sq">SQ / EN</a>`);
  fs.writeFileSync(path.join(dir, file), en);

  const parts = en.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>)/);
  let sq = parts.map((part, i) => {
    if (i % 2 === 1) return part;
    return part
      .replace(/(alt|aria-label|title)="([^"]+)"/g, (m, a, v) => { if (attrDict[v]) return `${a}="${attrDict[v]}"`; if (/[A-Za-z]/.test(v) && !/ logo$/.test(v)) missing.add('@' + v); return m; })
      .replace(/>([^<>]+)</g, (m, t) => '>' + translateText(t) + '<');
  }).join('');
  sq = sq.replace('<html lang="en">', '<html lang="sq">')
    .replace(/(google\.com\/maps\?cid=\d+&amp;hl=)en/g, '$1sq') // Google Maps embed language
    .replace(/<a href="sq\/[^"]*" lang="sq">SQ<\/a>/g, `<a href="../${file}" lang="en">EN</a>`)
    .replace(/<a href="sq\/[^"]*" lang="sq">SQ \/ EN<\/a>/g, `<a href="../${file}" lang="en">SQ / EN</a>`)
    .replace(/href="\.\.\/(?!(Home|Outdoor|About|Nexus|Showroom|Contact)-)/g, 'href="../../')
    .replace(/src="(?!https?:|data:|\/)/g, 'src="../');
  sq = sq.replace('nexus/login/?lang=en', 'nexus/login/?lang=sq');
  fs.writeFileSync(path.join(dir, 'sq', file), sq);
}
if (missing.size) console.log('Not translated:\n' + [...missing].join('\n'));
console.log('Albanian pages written');
