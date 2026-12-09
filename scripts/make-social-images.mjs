// Generates 1200x630 link-preview cards for every article and case study into public/images/social/<id>.webp.
// Run: node scripts/make-social-images.mjs  (needs Playwright's Chromium; re-run after adding or retitling a piece)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public/images/social');
fs.mkdirSync(out, { recursive: true });
const font = (w) => fs.readFileSync(path.join(root, `node_modules/@fontsource/dm-sans/files/dm-sans-latin-${w}-normal.woff2`)).toString('base64');
const fonts = [400, 600, 700].map((w) => `@font-face{font-family:'DM Sans';font-weight:${w};src:url(data:font/woff2;base64,${font(w)}) format('woff2')}`).join('');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const field = (fm, key) => { const m = fm.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, 'm')); return m ? m[1].replace(/\\"/g, '"') : ''; };

const entries = ['writing', 'work'].flatMap((dir) => fs.readdirSync(path.join(root, 'src/content', dir)).filter((f) => f.endsWith('.md')).map((f) => {
  const fm = fs.readFileSync(path.join(root, 'src/content', dir, f), 'utf8').split('---')[1];
  const topics = (fm.match(/^topics:\s*\[(.*)\]/m)?.[1] || '').split(',').map((t) => t.trim().replace(/"/g, '')).filter(Boolean);
  return { id: f.replace(/\.md$/, ''), type: dir === 'work' ? 'CASE STUDY' : 'ARTICLE', title: field(fm, 'title'), kind: field(fm, 'kind'), topics };
}));

const html = (e) => `<!doctype html><html><head><style>${fonts}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;font-family:'DM Sans',sans-serif;background:#f5f8fd;color:#11141b;padding:64px 72px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.orb{position:absolute;right:-140px;top:-160px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e7edff,#d4ddff 60%,#c3cfff);opacity:.9}
.eyebrow{font-size:20px;font-weight:700;letter-spacing:.17em;position:relative}.eyebrow b{color:#2949ff}
h1{font-size:${e.title.length > 70 ? 58 : 66}px;line-height:1.08;letter-spacing:-.045em;font-weight:600;margin-top:34px;max-width:960px;position:relative}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;position:relative}
.tags{display:flex;gap:10px;flex-wrap:wrap}.tags span{background:#e7edff;color:#1f37c4;border-radius:30px;padding:8px 18px;font-size:20px;font-weight:600}
.mark{font-size:40px;font-weight:700;letter-spacing:-2px}.mark i{font-style:normal;color:#2949ff}
</style></head><body><div class="orb"></div><p class="eyebrow"><b>${e.type}</b> · ${esc(e.kind.toUpperCase())}</p><h1>${esc(e.title)}</h1>
<div class="foot"><div class="tags">${e.topics.map((t) => `<span>${esc(t)}</span>`).join('')}</div><div class="mark">zayeem<i>.</i></div></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const e of entries) {
  await page.setContent(html(e), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).webp({ quality: 82 }).toFile(path.join(out, `${e.id}.webp`));
}

// Homepage / site-wide card: the positioning line and the two approved proof points.
const homeCard = `<!doctype html><html><head><style>${fonts}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;font-family:'DM Sans',sans-serif;background:#f5f8fd;color:#11141b;padding:64px 72px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.orb{position:absolute;right:-140px;top:-160px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e7edff,#d4ddff 60%,#c3cfff);opacity:.9}
.eyebrow{font-size:19px;font-weight:700;letter-spacing:.17em;position:relative}.eyebrow b{color:#2949ff}
h1{font-size:92px;line-height:.98;letter-spacing:-.06em;font-weight:700;margin-top:30px;position:relative}
.proof{display:flex;gap:18px;margin-top:auto;position:relative}.proof div{display:flex;align-items:baseline;gap:16px;background:#fff;border:1px solid #d8deea;border-radius:22px;padding:20px 26px}
.proof strong{font-size:52px;font-weight:700;letter-spacing:-.05em;color:#2949ff;line-height:1}.proof span{font-size:21px;line-height:1.3;max-width:200px}
.mark{position:absolute;right:72px;bottom:72px;font-size:40px;font-weight:700;letter-spacing:-2px}.mark i{font-style:normal;color:#2949ff}
</style></head><body><div class="orb"></div><p class="eyebrow">MOHTTASHIM ZAYEEM CHEKAN · <b>AD OPERATIONS &amp; YIELD</b></p><h1>I grow publisher<br>ad revenue.</h1>
<div class="proof"><div><strong>20%+</strong><span>enterprise publisher revenue growth</span></div><div><strong>~30%</strong><span>less task time with AI workflows</span></div></div><div class="mark">zayeem<i>.</i></div></body></html>`;
await page.setContent(homeCard, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await sharp(await page.screenshot({ type: 'png' })).webp({ quality: 85 }).toFile(path.join(out, 'home.webp'));
await browser.close();
console.log(`Wrote ${entries.length} cards to public/images/social/`);
