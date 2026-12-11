// Browser smoke test over the built site (dist/). Serves dist on a local port, opens key pages in
// Arabic and English at phone and desktop widths, and fails on any page error, console error from
// our own files, horizontal scroll on a phone, or a broken blog search / table of contents.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const DIST = path.join(__dirname, '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIST, p);
  if (!f.startsWith(DIST) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

const PAGES = ['', 'blog/', 'blog/risk-register/', 'services/', 'contact/', 'tools/', 'tools/egypt-payroll-tax-calculator/', 'tools/glossary/', 'about/'];

(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const problems = [];
  for (const [w, h] of [[390, 844], [1366, 900]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    page.on('pageerror', (e) => problems.push(`${w}px ${page.url()}: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error' && m.location().url.startsWith(base)) problems.push(`${w}px ${page.url()}: ${m.text()}`); });
    // Blocks third-party hosts (pixels, platform API): the test is about our own code.
    await page.route((u) => !u.href.startsWith(base), (r) => r.abort());
    for (const lang of ['ar', 'en']) {
      for (const p of PAGES) {
        await page.goto(`${base}/${lang}/${p}`, { waitUntil: 'load' });
        if (w < 500 && await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)) problems.push(`${w}px /${lang}/${p}: horizontal scroll`);
      }
      await page.goto(`${base}/${lang}/blog/`);
      const all = await page.$$eval('#post-list > li', (x) => x.length);
      await page.fill('#blog-q', lang === 'ar' ? 'الزكاه' : 'zakat');
      await page.waitForTimeout(400);
      const hits = await page.$$eval('#post-list > li', (x) => x.filter((e) => !e.hidden).length);
      if (!(hits > 0 && hits < all)) problems.push(`/${lang}/blog/ search returned ${hits} of ${all}`);
      await page.goto(`${base}/${lang}/blog/risk-register/`);
      if (!(await page.$('#toc a[href="#s1"]')) || !(await page.$('h2#s1'))) problems.push(`/${lang}/blog/risk-register/: table of contents missing`);
    }
    await page.close();
  }
  await browser.close();
  server.close();
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`smoke test passed: ${PAGES.length * 2 * 2} page loads, search and contents in both languages`);
})();
