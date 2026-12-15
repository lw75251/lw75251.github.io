// Regenerates public/og.png (the link-preview image).
// Usage: node scripts/make-og.cjs   (needs Playwright + Chromium installed)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const font = (p) => 'file://' + path.join(root, 'node_modules/@fontsource-variable', p);

const html = `<!doctype html><html><head><style>
@font-face { font-family: P; font-weight: 100 700; src: url(${font('ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2')}); }
body { margin: 0; width: 1200px; height: 630px; background: #fff; color: #16181d; font-family: P; }
.c { padding: 80px 90px; box-sizing: border-box; height: 100%; display: flex; flex-direction: column; }
.n { font-weight: 600; font-size: 44px; }
.k { color: #5b616e; font-size: 28px; margin-top: 8px; }
.l { margin-top: auto; font-size: 54px; font-weight: 500; line-height: 1.2; max-width: 980px; }
</style></head><body><div class="c">
<div class="n">Leon Wu</div><div class="k">Staff Data Scientist at Replit</div>
<div class="l">I rebuilt and scaled Oracle, Replit's internal analytics agent, to over half the company.</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const tmp = path.join(root, 'node_modules/.og-card.html');
  fs.writeFileSync(tmp, html);
  await p.goto('file://' + tmp, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, 'public/og.png') });
  fs.unlinkSync(tmp);
  await b.close();
  console.log('wrote public/og.png');
})();
