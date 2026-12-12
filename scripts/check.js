#!/usr/bin/env node
// Quality gate. Fails the build on:
//   - any text/background token pair below WCAG AA (4.5:1 normal, 3:1 large)
//   - HTML: missing lang/dir, ≠1 <h1>, <img> without alt, form controls without a label,
//     leaked {lat}/{accent} tokens, broken internal links, letter-spacing on Arabic
// Run after `node build.js`.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const CSS = fs.readFileSync(path.join(ROOT, 'src/styles/main.css'), 'utf8');
let failures = 0;
const fail = (msg) => { failures++; console.error('  ✗ ' + msg); };
const ok = (msg) => console.log('  ✓ ' + msg);

/* ---------- 1. Contrast ---------- */
function token(name) {
  const m = CSS.match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6}|rgba?\\([^)]*\\)|var\\(--[\\w-]+\\))`));
  if (!m) throw new Error('token not found: ' + name);
  const alias = m[1].match(/^var\(--([\w-]+)\)$/);
  return alias ? token(alias[1]) : m[1];
}
function toRGB(v, bg) {
  if (v.startsWith('#')) return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
  const [r, g, b, a = 1] = v.match(/[\d.]+/g).map(Number);
  return [r, g, b].map((ch, i) => Math.round(ch * a + bg[i] * (1 - a))); // composite over bg
}
function lum([r, g, b]) {
  const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(fg, bg) {
  const b = toRGB(bg, [255, 255, 255]);
  const f = toRGB(fg, b);
  const [l1, l2] = [lum(f), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
// [foreground token, background token, minimum, where it is used]
const PAIRS = [
  ['ink', 'white', 4.5, 'body text'],
  ['ink-2', 'white', 4.5, 'secondary text, nav links, subhead'],
  ['ink-3', 'white', 4.5, 'hints, captions, footer-size text'],
  ['ink-2', 'mist', 4.5, 'card text on mist sections'],
  ['ink-3', 'mist', 4.5, 'hints on mist'],
  ['cyan-text', 'white', 4.5, 'eyebrow, accent word, links on white'],
  ['cyan-text', 'mist', 4.5, 'eyebrow on mist'],
  ['cyan', 'navy', 4.5, 'eyebrow / numbers on navy sections'],
  ['navy', 'cyan', 4.5, 'cyan band text'],
  ['white', 'accent', 4.5, 'primary CTA label (brand accent #0F7C91)'],
  ['accent', 'white', 4.5, 'links / accent text on white'],
  ['accent', 'mist', 4.5, 'links / accent text on mist'],
  ['sev-critical', 'navy', 4.5, 'risk panel: critical count'],
  ['sev-critical-text', 'navy', 4.5, 'risk panel: critical label'],
  ['sev-high', 'navy', 4.5, 'risk panel: high count'],
  ['sev-high-text', 'navy', 4.5, 'risk panel: high label'],
  ['sev-medium', 'navy', 4.5, 'risk panel: medium count'],
  ['sev-medium-text', 'navy', 4.5, 'risk panel: medium label'],
  ['white', 'navy', 4.5, 'navy sections, footer'],
  ['on-navy-2', 'navy', 4.5, 'secondary text on navy'],
  ['on-navy-3', 'navy', 4.5, 'tertiary text on navy'],
  ['on-navy-4', 'navy', 4.5, 'hero B trust line (reference: white at 50%)'],
  ['line-strong', 'white', 3, 'input borders (non-text 3:1)'],
  // Guard rails — these MUST stay out of text use. Documented, not asserted:
  // cyan on white ≈ 2.4:1.
];
console.log('Contrast (WCAG AA):');
for (const [fg, bg, min, where] of PAIRS) {
  const r = ratio(token(fg), token(bg));
  const line = `${fg} on ${bg} = ${r.toFixed(2)}:1 (min ${min}) — ${where}`;
  r >= min ? ok(line) : fail(line);
}
const cyanOnWhite = ratio(token('cyan'), token('white'));
console.log(`  · reference: brand cyan on white = ${cyanOnWhite.toFixed(2)}:1: never used for text on light backgrounds`);
// Brand rule (CEO): no gold anywhere in the palette.
if (/--gold\b|#C9A227/i.test(CSS)) fail('CSS uses gold (brand: navy, cyan, white only)');
else ok('no gold in the CSS');
// Brand rule (palette.json): mark-cyan #1BB7CD is never a button fill.
if (/\.btn[\w-]*\s*\{[^}]*background:\s*var\(--cyan\)/.test(CSS)) fail('a button uses --cyan as its fill (brand: accent only)');
else ok('no button is filled with mark-cyan');

/* ---------- 2. HTML ---------- */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    e.isDirectory() ? walk(p, out) : e.name.endsWith('.html') && out.push(p);
  }
  return out;
}
const files = walk(DIST);
console.log(`\nHTML (${files.length} files):`);
let htmlIssues = 0;
for (const file of files) {
  const rel = path.relative(DIST, file);
  const html = fs.readFileSync(file, 'utf8');
  const problems = [];
  if (rel === 'index.html') continue; // root redirect stub
  if (!/<html[^>]*\slang="/.test(html)) problems.push('missing lang');
  if (!/<html[^>]*\sdir="/.test(html)) problems.push('missing dir');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${h1s} <h1>`);
  for (const img of html.match(/<img[^>]*>/g) || []) if (!/\salt="/.test(img)) problems.push('img without alt');
  if (/\{\/?(lat|accent)\}|\[\[[^\]]*\|/.test(html)) problems.push('leaked content token');
  if (/\bundefined\b|\[object Object\]/.test(html)) problems.push('"undefined" or [object Object] in output');
  // form controls need a <label for>
  for (const ctl of html.match(/<(input|select|textarea)[^>]*>/g) || []) {
    const id = (ctl.match(/\sid="([^"]+)"/) || [])[1];
    if (/type="hidden"/.test(ctl)) continue;
    if (!id || !html.includes(`for="${id}"`)) problems.push(`control without label: ${ctl.slice(0, 60)}`);
  }
  // internal links resolve
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    if (target.startsWith('//')) continue;
    const candidates = [path.join(DIST, target), path.join(DIST, target, 'index.html')];
    if (!candidates.some((c) => fs.existsSync(c))) problems.push(`broken link ${target}`);
  }
  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const cand of m[1].split(',').map((x) => x.trim().split(/\s+/)[0])) if (cand.startsWith('/assets/') && !fs.existsSync(path.join(DIST, cand))) problems.push(`missing srcset asset ${cand}`);
  }
  for (const m of html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)/g)) {
    if (!fs.existsSync(path.join(DIST, m[1]))) problems.push(`missing asset ${m[1]}`);
  }
  // Lead forms must be wired: never ship a form with an empty endpoint (dead CTA)
  for (const f of html.match(/<form[^>]*id="lead-form"[^>]*>/g) || []) {
    const ep = (f.match(/data-endpoint="([^"]*)"/) || [])[1];
    if (!ep) problems.push('lead form has an EMPTY data-endpoint (form would show "not available")');
    else if (!/^https:\/\/erp\.seg-audit\.com\/website\/form\/crm\.lead$|^\/\.netlify\/functions\/lead$|^https?:\/\//.test(ep)) problems.push(`lead form endpoint looks wrong: ${ep}`);
  }
  // JSON-LD must parse and carry a @type
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const o = JSON.parse(m[1]); if (!o['@type'] && !o['@graph']) problems.push('JSON-LD without @type'); } catch { problems.push('invalid JSON-LD'); }
  }
  // RTL: no letter-spacing anywhere except inside .lat / reset rules
  if (/dir="rtl"/.test(html) && /style="[^"]*letter-spacing/.test(html)) problems.push('inline letter-spacing on RTL page');
  // Copy rule (Ahmed, 14 Sep 2026): no em/en dash in any user-facing text. Check rendered text,
  // attributes (title, alt, aria-label) and JSON-LD alike: everything a visitor or crawler reads.
  const visible = html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
  const dashes = visible.match(/[\u2013\u2014\u2015]/g) || [];
  if (dashes.length) problems.push(`${dashes.length} long dash(es) in user-facing text`);
  if (problems.length) { htmlIssues++; fail(`${rel}: ${problems.join('; ')}`); }
}
if (!htmlIssues) ok('lang/dir, single h1, alt text, labels, tokens, links, assets, no long dashes');

/* ---------- 3. Content is final ---------- */
console.log('\nContent:');
// Every content source: base files, blog batches and the one-file-per-article series in ai-articles/.
const CONTENT_FILES = ['en', 'ar', 'blog.en', 'blog.ar']
  .concat(fs.readdirSync(path.join(ROOT, 'src/content')).filter((f) => /^blog-posts-.*\.js$/.test(f)).map((f) => f.replace(/\.js$/, '')))
  .concat(fs.existsSync(path.join(ROOT, 'src/content/ai-articles')) ? fs.readdirSync(path.join(ROOT, 'src/content/ai-articles')).filter((f) => f.endsWith('.js')).map((f) => `ai-articles/${f.replace(/\.js$/, '')}`) : [])
  .concat(fs.existsSync(path.join(ROOT, 'src/content/articles')) ? fs.readdirSync(path.join(ROOT, 'src/content/articles')).filter((f) => f.endsWith('.js')).map((f) => `articles/${f.replace(/\.js$/, '')}`) : []);
let todo = 0;
for (const lang of CONTENT_FILES) {
  const src = fs.readFileSync(path.join(ROOT, `src/content/${lang}.js`), 'utf8');
  const hits = src.match(/TODO\(|lorem ipsum|placeholder text/gi) || [];
  if (hits.length) { todo += hits.length; fail(`${lang}.js still has ${hits.length} TODO/placeholder marker(s)`); }
}
if (!todo) ok('no TODO or placeholder markers in content files');
// Client confidentiality (Ahmed, 11 Sep 2026): no real financial amount of any client on the
// site. The only allowed currency figures are the illustrative dashboard KPIs in heroB.dashboard.
let money = 0;
const statutory = [];
for (const lang of CONTENT_FILES) {
  const src = fs.readFileSync(path.join(ROOT, `src/content/${lang}.js`), 'utf8').replace(/dashboard:\s*\{[\s\S]*?bars:/g, '')
    // Owner decision (Ahmed, 12 Dec 2026): the hero results strip shows firm-wide aggregate totals
    // (all clients together, no client named), so amounts inside heroRisk.stats are allowed.
    .replace(/stats:\s*\[[\s\S]*?\n\s*\]/g, '');
  const hits = src.match(/\b(EGP|SAR|USD|AED)\b|\$\s?\d|\d\s?(million|billion)|جنيه|ريال|مليون|مليار|دولار/g) || [];
  if (!hits.length) continue;
  // Owner decision (Ahmed, 8 Dec 2026): regulatory guides in articles/ may quote statutory thresholds,
  // fines and rates (e.g. the ZATCA wave threshold) when the file carries `sources`. They are listed,
  // not failed. Client figures stay banned; illustrative examples must be labelled hypothetical.
  if (/^articles\//.test(lang) && /sources:\s*\[/.test(src)) { statutory.push(lang.replace('articles/', '')); continue; }
  money += hits.length; fail(`${lang}.js contains currency amounts: ${[...new Set(hits)].join(', ')}`);
}
if (statutory.length) console.log(`  ! ${statutory.length} regulatory guide(s) quote statutory amounts (sourced; owner-approved exemption): ${statutory.join(', ')}`);
if (!money) ok('no client financial amounts in content (dashboard sample excluded)');
const cfg = fs.readFileSync(path.join(ROOT, 'src/site.config.js'), 'utf8');
if (/PENDING-DOMAIN/.test(cfg)) console.log('  ! siteUrl still PENDING (decision with Ahmed) — set it before production deploy');
// A production build (SITE_URL set, as the deploy does) must not ship the placeholder domain anywhere:
// the careers pages once went live with it in canonical, hreflang, og:url and JSON-LD.
if (process.env.SITE_URL) {
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const leaked = walk(DIST).filter((f) => /\.(html|xml|txt)$/.test(f) && fs.readFileSync(f, 'utf8').includes('PENDING-DOMAIN'));
  if (leaked.length) fail(`PENDING-DOMAIN in a production build (SITE_URL set): ${leaked.slice(0, 3).map((f) => path.relative(DIST, f)).join(', ')}${leaked.length > 3 ? '…' : ''}`);
  else ok('no placeholder domain in the production build');
}
else ok('siteUrl set');
const siteCfg = require(path.join(ROOT, 'src/site.config.js'));
const noSocial = Object.entries(siteCfg.contact.social || {}).filter(([, v]) => !v).map(([k]) => k);
if (noSocial.length) console.log(`  ! social profile URL not set (not rendered): ${noSocial.join(', ')}`);
const fm = siteCfg.founding;
if (fm && fm.enabled) {
  // Applications close at a deadline (8 Nov 2026): a valid close date with its own offset, and no seat count.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?[+-]\d{2}:\d{2}$/.test(fm.closesAt || '') || isNaN(Date.parse(fm.closesAt))) fail(`founding.closesAt is not an ISO date with an offset: ${fm.closesAt}`);
  else ok(`founding: applications close ${fm.closesAt}`);
  if ('total' in fm || 'showCount' in fm) fail('founding: seat cap/counter settings are withdrawn (8 Nov 2026)');
  for (const l of siteCfg.languages) if (!fs.existsSync(path.join(DIST, 'assets/img/launch', `founding-og-${l}.jpg`))) fail(`founding og:image missing for ${l} (run scripts/launch-images.js)`);
}

/* ---------- 3b. Page weight and copy habits (warnings, never a failure) ---------- */
console.log('\nBudgets and copy habits:');
{
  const zlib = require('zlib');
  const gz = (rel) => zlib.gzipSync(fs.readFileSync(path.join(DIST, rel))).length;
  // Gzip budget per asset (bytes). Raising one is a decision, not a fix.
  const BUDGET = { 'assets/css/main.css': 16000, 'assets/js/main.js': 9000, 'assets/js/blog.js': 3000, 'assets/js/tools.js': 5000, 'assets/js/motion.js': 3000 };
  const over = Object.entries(BUDGET).filter(([f, max]) => fs.existsSync(path.join(DIST, f)) && gz(f) > max).map(([f, max]) => `${f} ${gz(f)} > ${max}`);
  if (over.length) fail(`over the gzip budget: ${over.join('; ')}`); else ok('CSS/JS within gzip budgets');
  // Search-snippet lengths: metaTitle 60, description 160 (Arabic counted without {lat} tokens).
  const long = [];
  const plainLen = (x) => String(x || '').replace(/\{\/?lat\}/g, '').length;
  for (const lang of ['en', 'ar']) {
    for (const f of ['articles', 'ai-articles', 'academy-articles']) {
      const dir = path.join(ROOT, 'src/content', f);
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
        const m = require(path.join(dir, file))[lang];
        if (!m) continue;
        if (plainLen(m.metaTitle) > 60) long.push(`${lang}/${m.slug} metaTitle ${plainLen(m.metaTitle)}`);
        if (plainLen(m.description) > 160) long.push(`${lang}/${m.slug} description ${plainLen(m.description)}`);
      }
    }
  }
  console.log(long.length ? `  ! ${long.length} title/description over length: ${long.slice(0, 8).join(', ')}${long.length > 8 ? ' …' : ''}` : '  ✓ article titles and descriptions within length');
  // Template tics: the roadmap opener and the ", not X." closer, counted across article bodies.
  let roadmap = 0, contrast = 0;
  for (const file of fs.readdirSync(path.join(ROOT, 'src/content/articles')).filter((x) => x.endsWith('.js'))) {
    const m = require(path.join(ROOT, 'src/content/articles', file)).en;
    if (!m) continue;
    const text = m.body.filter((b) => b.p).map((b) => b.p);
    if (text.slice(0, 3).some((p) => /\bThis (guide|article) (sets out|shows|explains|walks|covers|gives)/.test(p))) roadmap++;
    contrast += text.join(' ').split(/, not [^.,;]{1,40}\./).length - 1;
  }
  console.log(`  i guides opening on a "This guide sets out…" line: ${roadmap}; ", not X." closers: ${contrast}`);
}

/* ---------- 4. CSS sanity ---------- */
console.log('\nCSS:');
if (/\[dir="rtl"\][^{]*\{[^}]*letter-spacing:\s*0/.test(CSS)) ok('RTL resets letter-spacing');
else fail('RTL letter-spacing reset missing');
if (/linear-gradient|radial-gradient/.test(CSS)) fail('gradient found (brand rule: no gradients)');
else ok('no gradients');

console.log(failures ? `\n${failures} problem(s)` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
