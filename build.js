#!/usr/bin/env node
// Static site build. Zero dependencies.
//   node build.js                     → dist/ (production)
//   node build.js --mark-placeholders → dist/ with visible "placeholder" tags on pending slots
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const config = require('./src/site.config.js');
// Preview/CI overrides (never edit site.config.js for a temporary deploy):
//   SITE_URL       canonical origin, e.g. https://smart-egypt-group.github.io/mft-website-preview
//   BASE_PATH      sub-path the site is served from, e.g. /mft-website-preview  (default: none)
//   FORM_ENDPOINT  override the function endpoint (formMode=function only). An empty value is REFUSED.
if (process.env.SITE_URL) config.siteUrl = process.env.SITE_URL.replace(/\/$/, '');
if (process.env.FORM_ENDPOINT !== undefined) {
  if (!process.env.FORM_ENDPOINT.trim()) { console.error('FORM_ENDPOINT is empty: the lead form would be disabled. Refusing to build.'); process.exit(2); }
  config.formEndpoint = process.env.FORM_ENDPOINT;
}
//   FORM_MODE      'odoo-direct' (default, works on any host) or 'function' (Netlify function)
if (process.env.FORM_MODE) config.formMode = process.env.FORM_MODE;
if (config.formMode === 'odoo-direct') config.formEndpoint = config.odooFormUrl;
if (!config.formEndpoint) { console.error('formEndpoint is empty: refusing to build a site with a dead lead form.'); process.exit(2); }
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
// Rewrite root-absolute URLs (href="/…", src="/…", url('/…'), content="…/assets") to the base path.
function rebase(text) {
  if (!BASE) return text;
  return text
    .replace(/(href|src|action|data-endpoint)="\/(?!\/)/g, `$1="${BASE}/`)
    .replace(/url\('\/(?!\/)/g, `url('${BASE}/`)
    .replace(/location\.replace\('\//g, `location.replace('${BASE}/`)
    .replace(/url=\/(?!\/)/g, `url=${BASE}/`);
}
const { layout } = require('./src/templates/layout');
const home = require('./src/templates/pages/home');
const services = require('./src/templates/pages/services');
const industries = require('./src/templates/pages/industries');
const about = require('./src/templates/pages/about');
const contact = require('./src/templates/pages/contact');
const support = require('./src/templates/pages/support');
const notFound = require('./src/templates/pages/notfound');
const privacy = require('./src/templates/pages/privacy');
const trust = require('./src/templates/pages/trust');
const partners = require('./src/templates/pages/partners');
const founding = require('./src/templates/pages/founding');
const foundingApply = require('./src/templates/pages/founding-apply');
const intelligence = require('./src/templates/pages/intelligence');
const agentPage = require('./src/templates/pages/agent');
const quote = require('./src/templates/pages/quote');
const locationPage = require('./src/templates/pages/locations');
const blog = require('./src/templates/pages/blog');
const tools = require('./src/templates/pages/tools');
const training = require('./src/templates/pages/training');
const careers = require('./src/templates/pages/careers');
// Blog = base file + extra post batches + AEO fields (short answer, takeaways, FAQ) for the original posts.
function loadBlog(lang) {
  const b = require(`./src/content/blog.${lang}.js`);
  const opt = (f) => (fs.existsSync(path.join(ROOT, 'src', 'content', f)) ? require(`./src/content/${f}`) : null);
  for (const f of ['blog-posts-a.js', 'blog-posts-b.js', 'blog-posts-c.js', 'blog-posts-d.js', 'blog-posts-ai.js', 'blog-posts-guides.js', 'blog-posts-academy.js']) { const m = opt(f); if (m) b.posts = b.posts.concat(m[lang]); }
  const aeo = opt('blog-aeo-existing.js');
  if (aeo) b.posts = b.posts.map((p) => (aeo[lang][p.slug] ? { ...aeo[lang][p.slug], ...p } : p));
  const seen = new Set();
  for (const p of b.posts) { if (seen.has(p.slug)) throw new Error(`duplicate blog slug: ${p.slug}`); seen.add(p.slug); }
  return b;
}

const markPlaceholders = process.argv.includes('--mark-placeholders') || process.env.MARK_PLACEHOLDERS === '1';
const buildId = Date.now().toString(36);

function rmrf(p) { fs.rmSync(p, { recursive: true, force: true }); }
function mkdirp(p) { fs.mkdirSync(p, { recursive: true }); }
function write(rel, content) {
  const out = path.join(DIST, rel);
  mkdirp(path.dirname(out));
  fs.writeFileSync(out, /\.(html|css|js|xml|txt)$/.test(rel) ? rebase(content) : content);
}
function copyDir(from, to) {
  mkdirp(to);
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const s = path.join(from, entry.name), d = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else if (!entry.name.startsWith('.')) fs.copyFileSync(s, d);
  }
}

// Page list. `path` is the URL path relative to /<lang>/ and is identical in
// both languages (slugs are stable), which is what makes hreflang trivial.
function pageList(c) {
  const pages = [
    { path: '', render: (ctx) => home(ctx) },
    { path: 'services/', render: (ctx) => services.index(ctx) },
    ...c.services.items.map((item) => ({ path: `services/${item.slug}/`, render: (ctx) => services.detail(ctx, ctx.c.services.items.find((s) => s.slug === item.slug)) })),
    // Merged services: old URLs redirect to the new anchor (noindex, out of the sitemap).
    ...(c.services.legacy || []).map((old) => ({ path: `services/${old.slug}/`, render: (ctx) => services.moved(ctx, ctx.c.services.legacy.find((x) => x.slug === old.slug)), noindex: true, redirect: old.to })),
    { path: 'industries/', render: (ctx) => industries(ctx) },
    { path: 'intelligence/', render: (ctx) => intelligence(ctx) },
    ...c.agentPages.items.map((a) => ({ path: `intelligence/${a.slug}/`, render: (ctx) => agentPage(ctx, ctx.c.agentPages.items.find((x) => x.slug === a.slug)) })),
    { path: 'request-quote/', render: (ctx) => quote(ctx) },
    { path: 'blog/', render: (ctx) => blog.index(ctx) },
    ...c.blog.posts.map((post) => ({ path: `blog/${post.slug}/`, render: (ctx) => blog.article(ctx, ctx.c.blog.posts.find((x) => x.slug === post.slug)) })),
    ...c.locations.items.map((l) => ({ path: `${l.slug}/`, render: (ctx) => locationPage(ctx, ctx.c.locations.items.find((x) => x.slug === l.slug)) })),
    { path: 'tools/', render: (ctx) => tools.index(ctx) },
    ...tools.SLUGS.map((slug) => ({ path: `tools/${slug}/`, render: (ctx) => tools.RENDER[slug](ctx) })),
    { path: 'about/', render: (ctx) => about(ctx) },
    { path: 'contact/', render: (ctx) => contact(ctx) },
    // Support portal for contracted Odoo clients: reached by a per-client link, not from the nav.
    { path: 'support/', render: (ctx) => support(ctx), noindex: true },
    { path: 'privacy/', render: (ctx) => privacy(ctx) },
    { path: 'trust/', render: (ctx) => trust(ctx) },
    { path: 'partners/', render: (ctx) => partners(ctx) },
    // Graduate program: landing + admission test (raw = full document, no site header/footer; noindex in its own head).
    { path: 'careers/', render: (ctx) => careers(ctx) },
    { path: 'training/', render: (ctx) => training.landing(ctx) },
    { path: 'training/test/', render: (ctx) => training.test(ctx), raw: true, noindex: true },
    ...(config.founding && config.founding.enabled
      ? [{ path: 'founding-members/', render: (ctx) => founding(ctx) }, { path: 'founding-members/apply/', render: (ctx) => foundingApply(ctx) }]
      // Offer off: the old URLs still answer, with an "offer ended" note that forwards to the home page.
      : ['founding-members/', 'founding-members/apply/'].map((p) => ({ path: p, render: (ctx) => founding.ended(ctx), noindex: true, redirect: '' }))),
    { path: '404.html', render: (ctx) => notFound(ctx), file: true, noindex: true },
    // Review-only preview of the alternative hero. Excluded from sitemap, disallowed in robots.
    { path: '_preview/hero-b/', render: (ctx) => home(ctx, { heroVariant: 'B' }), noindex: true },
    { path: '_preview/hero-a/', render: (ctx) => home(ctx, { heroVariant: 'A' }), noindex: true }
  ];
  return pages;
}

function build() {
  const started = Date.now();
  rmrf(DIST);
  mkdirp(DIST);

  // Assets
  copyDir(path.join(SRC, 'assets'), path.join(DIST, 'assets'));
  // GSAP + ScrollTrigger (npm dependency, self-hosted so the CSP stays script-src 'self').
  mkdirp(path.join(DIST, 'assets', 'js', 'vendor'));
  for (const f of ['gsap.min.js', 'ScrollTrigger.min.js']) fs.copyFileSync(path.join(ROOT, 'node_modules', 'gsap', 'dist', f), path.join(DIST, 'assets', 'js', 'vendor', f));
  const gsapVersion = require('./node_modules/gsap/package.json').version;
  // CSS and JS are minified (esbuild, whitespace and syntax only: no renaming of anything a page or
  // another script refers to) and each file gets its own content hash for the ?v= cache key, so a
  // deploy that does not touch a file leaves the visitor's cached copy valid.
  const esbuild = require('esbuild');
  const crypto = require('crypto');
  const assetHash = {};
  const emit = (rel, src, loader) => {
    const out = rebase(esbuild.transformSync(src, { loader, minifyWhitespace: true, minifySyntax: true, legalComments: 'none', charset: 'utf8', target: 'es2017' }).code);
    assetHash[`/${rel}`] = crypto.createHash('sha256').update(out).digest('hex').slice(0, 10);
    write(rel, out);
  };
  for (const f of fs.readdirSync(path.join(SRC, 'styles'))) emit(`assets/css/${f}`, fs.readFileSync(path.join(SRC, 'styles', f), 'utf8'), 'css');
  for (const f of fs.readdirSync(path.join(SRC, 'scripts'))) emit(`assets/js/${f}`, fs.readFileSync(path.join(SRC, 'scripts', f), 'utf8'), 'js');
  const versioned = (html) => html.replace(/(\/assets\/(?:css|js)\/[\w.-]+\.(?:css|js))\?v=[\w.]+/g, (m, file) => (assetHash[file] ? `${file}?v=${assetHash[file]}` : m));

  const contents = {};
  for (const lang of config.languages) { contents[lang] = require(`./src/content/${lang}.js`); contents[lang].blog = loadBlog(lang); }

  const urls = [];
  let count = 0;
  for (const lang of config.languages) {
    const c = contents[lang];
    for (const page of pageList(c)) {
      const altPaths = {};
      for (const l of config.languages) altPaths[l] = page.path;
      // A blog post that exists in one language only: no hreflang to a missing page, and the language
      // switch goes to the other language's blog index.
      const slug = (page.path.match(/^blog\/([^/]+)\/$/) || [])[1];
      if (slug) for (const l of config.languages) if (!contents[l].blog.posts.some((x) => x.slug === slug)) altPaths[l] = null;
      const ctx = { lang, c, config, path: page.path, altPaths, buildId, gsapVersion, markPlaceholders };
      const rendered = page.render(ctx);
      // raw = the page is a whole document already (the admission test), so no site layout.
      let html = page.raw ? rendered : layout(ctx, rendered);
      if (page.noindex && !page.raw) html = html.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n  <meta name="viewport"');
      // redirect '' = the language home page.
      if (page.redirect != null) {
        const to = `/${lang}/${page.redirect}`;
        html = html
          .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${config.siteUrl}/${lang}/${page.redirect.split('#')[0]}">`)
          .replace('<meta name="viewport"', `<meta http-equiv="refresh" content="0; url=${to}">\n  <meta name="viewport"`);
      }
      const rel = page.file ? `${lang}/${page.path}` : `${lang}/${page.path}index.html`;
      write(rel, versioned(html));
      count++;
      if (!page.noindex) urls.push(`${config.siteUrl}/${lang}/${page.path}`);
    }
  }

  // Tax calendar 2027 as .ics, per country and language (tools/tax-calendar-2027/).
  for (const lang of config.languages) for (const country of ['egypt', 'saudi']) write(`assets/files/tax-calendar-2027-${country}-${lang}.ics`, tools.ics(lang, country));

  // Blog search text per language (blog index: keywords and section headings, fetched on first search).
  for (const lang of config.languages) write(`${lang}/blog/search.json`, blog.searchIndex({ lang, c: contents[lang], config }));

  // RSS feed per language
  for (const lang of config.languages) {
    const c = contents[lang];
    const ctx = { lang, c, config, path: 'blog/', altPaths: {}, buildId, gsapVersion, markPlaceholders };
    write(`${lang}/blog/feed.xml`, blog.feed(ctx));
  }

  // Root: language chooser / redirect. Server-side rules (see _redirects) take
  // precedence on Netlify; this file is the universal fallback.
  const d = config.defaultLang;
  const other = config.languages.filter((l) => l !== d);
  write(
    'index.html',
    `<!DOCTYPE html><html lang="${d}"><head><meta charset="utf-8">
<link rel="canonical" href="${config.siteUrl}/${d}/">
${config.languages.map((l) => `<link rel="alternate" hreflang="${l}" href="${config.siteUrl}/${l}/">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${config.siteUrl}/${d}/">
<meta http-equiv="refresh" content="0; url=/${d}/"><title>Modern Financial Technology</title>
<script>(function(){var l=(navigator.languages||[navigator.language||'']).map(function(x){return String(x).slice(0,2).toLowerCase()});var langs=${JSON.stringify(config.languages)};for(var i=0;i<l.length;i++){if(langs.indexOf(l[i])>-1){location.replace('/'+l[i]+'/');return}}location.replace('/${d}/')})();</script>
</head><body style="font-family:Inter,Cairo,system-ui,sans-serif;padding:40px;color:#101B3A">
<p><a href="/${d}/">${contents[d].meta.siteName}</a>${other.map((l) => ` · <a href="/${l}/" lang="${l}">${contents[l].switchLabel === contents[d].switchLabel ? l : contents[d].switchLabel}</a>`).join('')}</p>
</body></html>\n`
  );
  // Root 404 (Netlify/Cloudflare/GitHub Pages serve /404.html)
  fs.copyFileSync(path.join(DIST, d, '404.html'), path.join(DIST, '404.html'));
  if (BASE) write('.nojekyll', '');

  // Netlify-style redirects: language-aware root, legacy paths, 404s.
  write(
    '_redirects',
    [
      ...config.languages.filter((l) => l !== d).map((l) => `/  /${l}/  302  Language=${l}`),
      `/  /${d}/  302`,
      ...config.languages.flatMap((l) => (contents[l].services.legacy || []).map((x) => `/${l}/services/${x.slug}/  /${l}/${x.to.split('#')[0]}  301`)),
      ...config.languages.map((l) => `/${l}/*  /${l}/404.html  404`),
      ''
    ].join('\n')
  );

  // llms.txt — plain-text summary for generative engines (GEO)
  const en = contents.en;
  const facts = require('./src/content/platform-facts.js');
  const clean = (x) => String(x || '').replace(/\{\/?(lat|accent)\}/g, '');
  write('llms.txt', [
    `# ${en.meta.siteName} (MFT)`,
    '',
    `> ${en.meta.description}`,
    '',
    'MFT (Modern Financial Technology) is an accounting, internal audit, Odoo ERP and Virtual CFO firm serving companies in Egypt and Saudi Arabia, led by a registered chartered accountant. It also builds Standard Enterprise Governance (SEG), a governance platform whose continuous audit product is SEG Audit (app.seg-audit.com). This site (seg-audit.com) is the company site of MFT.',
    `Last updated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    '## Platform: Standard Enterprise Governance (SEG) and SEG Audit',
    `- SEG Audit reads an Odoo ledger read-only (Odoo 17, 18, 19) and runs ${facts.checks} checks across ${facts.reports} reports; every finding cites the records it is based on, and an MFT reviewer signs off each report. Reports are decision support, not an audit opinion.`,
    '- Free trial-balance check: create a free account at https://app.seg-audit.com and upload a trial balance (CSV or XLSX) to get imbalance, wrong-side balances, equity erosion and concentration; connecting Odoo read-only adds suspense balances, backdated and manual entries.',
    `- SEG Academy: one explainer per report, in Arabic and English: ${config.siteUrl}/en/blog/ (posts starting "academy-").`,
    '',
    '## Company',
    `- [${clean(en.about.page.eyebrow)}](${config.siteUrl}/en/about/): ${clean(en.about.description)}`,
    `- [${clean(en.trustCenter.page.eyebrow)}](${config.siteUrl}/en/trust/): ${clean(en.trustCenter.description)}`,
    `- [${clean(en.partners.page.eyebrow)}](${config.siteUrl}/en/partners/): ${clean(en.partners.description)}`,
    `- [${clean(en.industries.page.eyebrow)}](${config.siteUrl}/en/industries/): ${clean(en.industries.description)}`,
    '',
    '## Arabic pages (primary market)',
    `- ${config.siteUrl}/ar/ (home) · ${config.siteUrl}/ar/services/ · ${config.siteUrl}/ar/blog/ · ${config.siteUrl}/ar/contact/`,
    ...contents.ar.services.items.map((sv) => `- ${clean(sv.name)}: ${config.siteUrl}/ar/services/${sv.slug}/`),
    ...contents.ar.locations.items.map((l) => `- ${clean(l.name)}: ${config.siteUrl}/ar/${l.slug}/`),
    '',
    '## Services',
    ...en.services.items.map((sv) => `- [${sv.name}](${config.siteUrl}/en/services/${sv.slug}/): ${sv.definition || sv.short}`),
    '',
    '## MFT Intelligence AI agents',
    `- ${en.intelligence.definition}`,
    ...en.intelligence.agents.map((a) => `- ${a.name} (${en.intelligence.statusLabels[a.status]}): ${a.does[0]}. ${a.benefit}`),
    `- Pricing: ${en.intelligence.plans.note} Request a quote: ${config.siteUrl}/en/request-quote/`,
    '',
    '## Where we work',
    ...en.locations.items.map((l) => `- [${l.name}](${config.siteUrl}/en/${l.slug}/): ${l.definition}`),
    '',
    '## Free tools and templates',
    ...(() => { const T = require('./src/content/tools.js'); return Object.entries(T.en.tools).map(([k, v]) => `- [${clean(v.name)}](${config.siteUrl}/en/tools/${k}/): ${clean(v.short)} (Arabic: ${config.siteUrl}/ar/tools/${k}/)`); })(),
    '',
    '## Insights (blog)',
    ...en.blog.posts.map((p) => `- [${p.title}](${config.siteUrl}/en/blog/${p.slug}/): ${p.answer || p.description}`),
    `- Full text of every article with short answers and FAQs: ${config.siteUrl}/llms-full.txt`,
    '',
    '## Facts',
    '- Led by a registered chartered accountant (registration no. 57986); Odoo implementation experts led by accountants; Egypt and Saudi Arabia, expanding to the US.',
    '- Agents draft only; every action needs a named human approval (two above ISA 320 materiality); corrections by reversal, never deletion.',
    '- AI governance policy enforced in code; AI run log retained 7 years by default; agents read only the records a run needs, and the run log records the model provider of each run.',
    '',
    '## Contact',
    `- ${config.contact.email} · ${config.contact.phones.map((p) => p.display).join(' · ')} · ${config.siteUrl}/en/contact/`,
    `- Arabic site: ${config.siteUrl}/ar/`,
    ''
  ].join('\n'));

  // robots.txt: everything public is open to search and to AI answer engines (GEO/AEO). The AI
  // crawlers are named explicitly so the intent is unambiguous; previews stay closed to all.
  const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
  write('robots.txt', [
    'User-agent: *', 'Allow: /', 'Disallow: /*/_preview/', '',
    ...aiBots.map((b) => `User-agent: ${b}`), 'Allow: /', 'Disallow: /*/_preview/', '',
    `Sitemap: ${config.siteUrl}/sitemap.xml`, ''
  ].join('\n'));

  // llms-full.txt: every article's short answer, takeaways and FAQ in plain text, both languages,
  // so answer engines can quote MFT accurately without parsing HTML.
  const stripLat = (x) => blog.unlink(String(x).replace(/\{\/?lat\}/g, ''));
  const full = [`# ${en.meta.siteName} (MFT): full insights`, '', `> ${en.meta.description}`, ''];
  for (const lang of config.languages) {
    const B = contents[lang].blog;
    full.push(`## ${lang === 'ar' ? 'Arabic insights' : 'English insights'}`, '');
    for (const p of B.posts) {
      full.push(`### ${stripLat(p.title)}`, `URL: ${config.siteUrl}/${lang}/blog/${p.slug}/`, `Published: ${p.updated || p.date}`, '');
      if (p.answer) full.push(stripLat(p.answer), '');
      if (p.takeaways) full.push(...p.takeaways.map((k) => `- ${stripLat(k)}`), '');
      for (const blk of p.body) {
        if (blk.h2) full.push(`#### ${stripLat(blk.h2)}`);
        else if (blk.h3) full.push(`##### ${stripLat(blk.h3)}`);
        else if (blk.ol) full.push(...blk.ol.map((li, i) => `${i + 1}. ${stripLat(li)}`));
        else if (blk.table) full.push(`| ${blk.table.head.map(stripLat).join(' | ')} |`, ...blk.table.rows.map((r) => `| ${r.map(stripLat).join(' | ')} |`));
        else if (blk.p) full.push(stripLat(blk.p));
        else if (blk.quote) full.push(`> ${stripLat(blk.quote)}`);
        else if (blk.ul) full.push(...blk.ul.map((li) => `- ${stripLat(li)}`));
        full.push('');
      }
      if (p.faq) for (const f of p.faq) full.push(`Q: ${stripLat(f.q)}`, `A: ${stripLat(f.a)}`, '');
      if (p.sources) full.push('Sources:', ...p.sources.map((x) => `- ${stripLat(x.label)}: ${x.url}`), '');
    }
  }
  write('llms-full.txt', full.join('\n'));
  write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
      urls
        .map((u) => {
          const m = u.match(/\/(\w\w)\/(.*)$/);
          const alts = config.languages.filter((l) => urls.includes(`${config.siteUrl}/${l}/${m[2]}`)).map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${config.siteUrl}/${l}/${m[2]}"/>`).join('\n');
          return `  <url>\n    <loc>${u}</loc>\n${alts}\n  </url>`;
        })
        .join('\n') +
      '\n</urlset>\n'
  );

  console.log(`built ${count} pages (${config.languages.join(', ')}) → dist/ in ${Date.now() - started}ms${markPlaceholders ? ' [placeholders marked]' : ''}${BASE ? ` [base ${BASE}]` : ''}${process.env.SITE_URL ? ` [siteUrl ${config.siteUrl}]` : ''}`);
}

if (require.main === module) build();
module.exports = { build };
