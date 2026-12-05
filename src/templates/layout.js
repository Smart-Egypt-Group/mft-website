// Page shell: <head>, header, footer. Every page template returns { title,
// description, body } and this wraps it.
const { esc, t, plain, url, link, btn, fmh, MONTHS, closedAtBuild } = require('./html');

// Founding applications state (main.js): the platform endpoint, the close date from site.config
// (used when the platform gives none) and the month names to write a platform deadline in this language.
function seatsAttrs(ctx) {
  const F = ctx.config.founding;
  if (!F || !F.enabled || !F.api || !F.api.seats) return '';
  const months = (MONTHS[ctx.lang] || MONTHS.en).join('|');
  return ` data-seats-api="${esc(F.api.seats)}" data-founding-deadline="${esc(F.closesAt || '')}" data-founding-months="${esc(months)}"`;
}

function head(ctx, page) {
  const { c, config } = ctx;
  const canonical = `${config.siteUrl}/${ctx.lang}/${ctx.path}`;
  const alternates = config.languages
    .filter((l) => ctx.altPaths[l] != null)
    .map((l) => `<link rel="alternate" hreflang="${l}" href="${config.siteUrl}/${l}/${ctx.altPaths[l]}">`)
    .join('\n  ');
  const title = plain(page.title || c.meta.siteName);
  const desc = plain(page.description || c.meta.description);
  const ogImage = page.ogImage ? `${config.siteUrl}${page.ogImage.url}` : `${config.siteUrl}/assets/img/og-${ctx.lang}.png`;
  const analytics = config.analytics.plausibleDomain
    ? `<script defer data-domain="${esc(config.analytics.plausibleDomain)}" src="https://plausible.io/js/script.js"></script>`
    : '';
  const A = config.analytics;
  const pixels = A.metaPixelId || A.tiktokPixelId || A.linkedinPartnerId
    ? `<script src="/assets/js/pixel.js?v=${ctx.buildId}" async data-meta-pixel="${esc(A.metaPixelId)}" data-tiktok-pixel="${esc(A.tiktokPixelId)}" data-linkedin-partner="${esc(A.linkedinPartnerId || '')}" data-linkedin-lead="${esc(A.linkedinLeadConversionId || '')}" data-hosts="${esc(A.pixelHosts.join(' '))}"></script>`
    : '';
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${canonical}">
  ${alternates}
  ${ctx.altPaths[config.defaultLang] == null ? '' : `<link rel="alternate" hreflang="x-default" href="${config.siteUrl}/${config.defaultLang}/${ctx.altPaths[config.defaultLang]}">`}
  <meta property="og:type" content="${page.ogType || 'website'}">
  <meta property="og:site_name" content="${esc(c.meta.siteName)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${c.ogLocale}">
  <meta property="og:image" content="${ogImage}">
  ${page.ogImage ? `<meta property="og:image:width" content="${page.ogImage.width}">
  <meta property="og:image:height" content="${page.ogImage.height}">
  <meta property="og:image:alt" content="${esc(page.ogImage.alt)}">` : ''}
  ${page.published ? `<meta property="article:published_time" content="${esc(page.published)}">
  <meta property="article:modified_time" content="${esc(page.modified)}">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${ogImage}">
  ${page.ogImage ? `<meta name="twitter:image:alt" content="${esc(page.ogImage.alt)}">` : ''}
  <meta name="theme-color" content="#0D1B3E">
  <link rel="alternate" type="application/rss+xml" title="${esc(plain(c.blog ? c.blog.title : c.meta.siteName))}" href="${config.siteUrl}/${ctx.lang}/blog/feed.xml">
  <link rel="icon" href="/assets/logo/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="icon" href="/assets/logo/favicon-192.png" sizes="192x192" type="image/png">
  <link rel="icon" href="/assets/logo/favicon-512.png" sizes="512x512" type="image/png">
  <link rel="apple-touch-icon" href="/assets/logo/apple-touch-icon.png" sizes="180x180">
  <link rel="preload" href="/assets/fonts/inter-latin-var.woff2" as="font" type="font/woff2" crossorigin>
  ${ctx.lang === 'ar' ? '<link rel="preload" href="/assets/fonts/cairo-arabic-var.woff2" as="font" type="font/woff2" crossorigin>' : ''}
  <link rel="stylesheet" href="/assets/css/main.css?v=${ctx.buildId}">
  ${(page.styles || []).map((f) => `<link rel="stylesheet" href="/assets/css/${f}?v=${ctx.buildId}">`).join('\n  ')}
  ${page.motion === false ? '' : `<script src="/assets/js/pre.js?v=${ctx.buildId}"></script>`}
  ${analytics}
  ${pixels}
  <script type="application/ld+json">${JSON.stringify(siteGraph(ctx, page))}</script>
  ${(page.jsonld || []).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ')}`;
}

function siteGraph(ctx, page) {
  const { c, config } = ctx;
  const org = orgSchema(ctx);
  org['@id'] = `${config.siteUrl}/#organization`;
  const crumbs = [{ name: c.ui.breadcrumbHome, item: `${config.siteUrl}/${ctx.lang}/` }];
  const parts = ctx.path.replace(/\/$/, '').split('/').filter(Boolean);
  let acc = '';
  for (const part of parts) { acc += part + '/'; crumbs.push({ name: part, item: `${config.siteUrl}/${ctx.lang}/${acc}` }); }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      org,
      { '@type': 'WebSite', '@id': `${config.siteUrl}/#website`, url: config.siteUrl, name: c.meta.siteName, inLanguage: ['ar', 'en'], publisher: { '@id': org['@id'] } },
      { '@type': 'WebPage', url: `${config.siteUrl}/${ctx.lang}/${ctx.path}`, name: plain(page.title || c.meta.siteName), description: plain(page.description || c.meta.description), inLanguage: ctx.lang, isPartOf: { '@id': `${config.siteUrl}/#website` } },
      ...(crumbs.length > 1 ? [{ '@type': 'BreadcrumbList', itemListElement: crumbs.map((cr, i) => ({ '@type': 'ListItem', position: i + 1, name: cr.name, item: cr.item })) }] : [])
    ]
  };
}

function orgSchema(ctx) {
  const { c, config } = ctx;
  return {
    '@type': ['ProfessionalService', 'LocalBusiness', 'Organization'],
    name: c.meta.siteName,
    alternateName: c.meta.shortName,
    url: config.siteUrl,
    logo: `${config.siteUrl}/assets/logo/mft-lockup-navy.png`,
    email: config.contact.email,
    telephone: config.contact.phones[0] && config.contact.phones[0].tel,
    areaServed: [
      { '@type': 'Country', name: 'Egypt', identifier: 'EG' },
      { '@type': 'Country', name: 'Saudi Arabia', identifier: 'SA' }
    ],
    knowsLanguage: ['ar', 'en'],
    address: { '@type': 'PostalAddress', streetAddress: 'Dr. Sayed Abdel Wahed Street, Korba, Heliopolis', addressLocality: 'Cairo', addressRegion: 'Cairo Governorate', addressCountry: 'EG' },
    geo: { '@type': 'GeoCoordinates', latitude: 30.0879, longitude: 31.3241 },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', telephone: config.contact.phones[0] && config.contact.phones[0].tel, email: config.contact.email, availableLanguage: ['ar', 'en'], areaServed: ['EG', 'SA'] }
    ],
    sameAs: Object.values(config.contact.social || {}).filter(Boolean),
    knowsAbout: ['Odoo ERP implementation', 'Internal audit', 'Virtual CFO', 'ISA 320 materiality', 'ZATCA e-invoicing', 'Egyptian e-invoicing (ETA)', 'AI agents for finance']
  };
}

function header(ctx) {
  const { c } = ctx;
  const items = c.nav.items
    .map((it) => {
      const active = ctx.path.startsWith(it.href.replace(/#.*$/, ''));
      return `<li><a href="${url(ctx, it.href)}"${active ? ' aria-current="page"' : ''}>${t(it.label)}</a></li>`;
    })
    .join('');
  const alt = c.switchLang;
  // Founding Members bar: one line above the header on every page except the launch page itself.
  const F = ctx.config.founding;
  const bar = F && F.enabled && c.founding && !/^founding-members\//.test(ctx.path)
    ? `<p class="launch-bar" data-seats-hide="off closed"><a href="/${ctx.lang}/founding-members/"><span class="live-dot" aria-hidden="true"></span><span>${fmh(ctx, 'bar')}</span></a></p>`
    : '';
  return `<a class="skip-link" href="#main">${t(c.ui.skip)}</a>
${bar}
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/${ctx.lang}/" aria-label="${esc(c.meta.siteName)}: ${esc(c.ui.home)}">
      <img src="/assets/logo/mft-lockup-white.png" alt="${esc(c.meta.siteName)}" width="2000" height="682" decoding="async" fetchpriority="high">
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
      <span class="nav-toggle-bars" aria-hidden="true"></span><span class="nav-toggle-label">${t(c.ui.menu)}</span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="${esc(c.ui.menu)}">
      <ul>${items}</ul>
      <div class="nav-actions">
        <a class="lang-switch" href="/${alt}/${ctx.altPaths[alt] == null ? 'blog/' : ctx.altPaths[alt]}" lang="${alt}" hreflang="${alt}" dir="${alt === 'ar' ? 'rtl' : 'ltr'}">${esc(c.switchLabel)}</a>
        ${btn(ctx, c.nav.cta, 'btn btn-primary btn-sm')}
      </div>
    </nav>
  </div>
</header>`;
}

function footer(ctx) {
  const { c, config } = ctx;
  // No link to the founding-members/ pages while the offer is off (those URLs only redirect then).
  const foundingOn = !!(config.founding && config.founding.enabled);
  const cols = c.footer.columns
    .map(
      (col) => `<div class="footer-col">
        <h2 class="footer-title">${t(col.title)}</h2>
        <ul>${col.links
          .filter((l) => foundingOn || !/^founding-members\//.test(l.href))
          .map(
            (l) =>
              `<li><a href="${url(ctx, l.href)}"${l.external ? ' rel="noopener" target="_blank"' : ''}>${t(l.label)}</a></li>`
          )
          .join('')}</ul>
      </div>`
    )
    .join('');
  const phones = config.contact.phones
    .map((p) => `<li><a href="tel:${esc(p.tel)}" class="lat">${esc(p.display)}</a></li>`)
    .join('');
  const offices = config.contact.offices
    .map((o) => {
      const line = ctx.lang === 'ar' ? o.lineAr : o.line;
      return `<li>${t(c.footer.offices[o.key])}${line ? `: <span class="muted">${t(line)}</span>` : ''}</li>`;
    })
    .join('') + (c.footer.markets ? `<li class="muted">${t(c.footer.markets)}</li>` : '');
  const socialNames = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube', tiktok: 'TikTok', x: 'X' };
  const social = Object.entries(config.contact.social || {})
    .filter(([, href]) => href)
    .map(([k, href]) => `<li><a href="${esc(href)}" rel="noopener" target="_blank" class="lat">${esc(socialNames[k] || k)}</a></li>`)
    .join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="/assets/logo/mft-lockup-white.png" alt="${esc(c.meta.siteName)}" width="2000" height="683" loading="lazy" decoding="async">
        <p>${t(c.footer.blurb)}</p>
      </div>
      ${cols}
      <div class="footer-col">
        <h2 class="footer-title">${t(c.footer.contactTitle)}</h2>
        <ul>
          <li><a href="mailto:${esc(config.contact.email)}" class="lat">${esc(config.contact.email)}</a></li>
          ${phones}
        </ul>
        <h2 class="footer-title">${t(c.footer.officesTitle)}</h2>
        <ul>${offices}</ul>
        ${social ? `<h2 class="footer-title">${t(c.footer.socialTitle)}</h2><ul>${social}</ul>` : ''}
      </div>
    </div>
    <div class="footer-bottom">
      <p>${t(c.footer.legal.replace('{year}', String(new Date().getFullYear())))}</p>
    </div>
  </div>
</footer>`;
}

function ctaBand(ctx) {
  const { c } = ctx;
  return `<section class="cta-band" aria-labelledby="cta-band-title">
  <div class="container cta-band-inner">
    <div>
      <h2 id="cta-band-title">${t(c.ctaBand.title)}</h2>
      <p>${t(c.ctaBand.body)}</p>
    </div>
    ${btn(ctx, c.ctaBand.button, 'btn btn-primary btn-lg')}
  </div>
</section>`;
}

// Founding applications closed at build time (site.config → founding.closesAt is in the past): render
// the closed state in the HTML itself, so the launch bar, home band and apply CTAs never flash before
// main.js runs, and the page reads right without JS. main.js still re-checks the platform's answer.
function renderClosed(html) {
  return html.replace(/<[a-z][a-z0-9]*\b[^>]*\sdata-seats-(hide|show)="([^"]*)"[^>]*>/g, (tag, kind, states) => {
    if (!states.split(' ').includes('closed')) return tag;
    const hidden = /\shidden(?=[\s>/])/.test(tag);
    if (kind === 'hide') return hidden ? tag : tag.replace(/>$/, ' hidden>');
    return hidden ? tag.replace(/\shidden(?=[\s>/])/, '') : tag;
  });
}

function layout(ctx, page) {
  const closed = closedAtBuild(ctx);
  const html = layoutHtml(ctx, page, closed);
  return closed ? renderClosed(html) : html;
}

function layoutHtml(ctx, page, closed) {
  return `<!DOCTYPE html>
<html lang="${ctx.c.htmlLang}" dir="${ctx.c.dir}"${closed ? ' data-seats-state="closed"' : ''}>
<head>
  ${head(ctx, page)}
</head>
<body class="${esc(page.bodyClass || '')}">
${header(ctx)}
<main id="main" tabindex="-1">
${page.body}
</main>
${footer(ctx)}
${page.motion === false ? '' : `<script src="/assets/js/vendor/gsap.min.js?v=${ctx.gsapVersion}" defer></script>
<script src="/assets/js/vendor/ScrollTrigger.min.js?v=${ctx.gsapVersion}" defer></script>
<script src="/assets/js/motion.js?v=${ctx.buildId}" defer></script>`}
<script src="/assets/js/main.js?v=${ctx.buildId}" defer${seatsAttrs(ctx)}></script>
${(page.scripts || []).map((f) => `<script src="/assets/js/${f}?v=${ctx.buildId}" defer></script>`).join('\n')}
</body>
</html>
`;
}

module.exports = { layout, ctaBand, link };
