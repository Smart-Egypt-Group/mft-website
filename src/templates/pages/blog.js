const { t, esc, plain, url, btn } = require('../html');
const { ctaBand } = require('../layout');
const { pageHeader, seeAlso, faqSchema, faqBlock } = require('./services');

const WORDS_PER_MIN = { en: 220, ar: 180 };

// In-text links inside body copy: [[href|label]], href as in url() ('blog/slug/', 'intelligence/').
// Callout to the free tool that matches this article (tools.js: related + PROMOTE).
function toolCallout(ctx, post) {
  const T = require('../../content/tools');
  const L = T[ctx.lang];
  const key = T.TOOL_ORDER.find((k) => L.tools[k] && [...(L.tools[k].related || []), ...(T.PROMOTE[k] || [])].includes(post.slug));
  if (!key) return '';
  const tool = L.tools[key];
  return `<aside class="tool-callout" aria-labelledby="tool-callout-title"><p class="eyebrow" id="tool-callout-title">${t(L.ui.tryTool)}</p><p class="tool-callout-name">${t(tool.name)}</p><p>${t(tool.short)}</p><p class="cta-row">${btn(ctx, { label: L.ui.open, href: `tools/${key}/` }, 'btn btn-ghost btn-sm')}</p></aside>`;
}

const LINK = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
// The service a post sells: its own `service` field, else CFO / cash posts → Virtual CFO, else by topic
// (tax and compliance → tax solutions, Odoo → Odoo ERP, audit → internal audit). AI and Intelligence
// posts have none: their article button goes to the plain contact form.
const CFO_SLUG = /(cfo|cash-flow|liquidity|going-concern|aging)/;
const postService = (post) => post.service || (CFO_SLUG.test(post.slug) ? 'virtual-cfo'
  : { tax: 'tax-solutions', compliance: 'tax-solutions', odoo: 'odoo-erp', audit: 'internal-audit' }[post.topic] || '');
const unlink = (s) => String(s == null ? '' : s).replace(LINK, '$2');
// t() has already escaped the text, so the href is unescaped once before esc() (else & in a query
// string reaches the page as &amp;amp; and every UTM after the first is lost).
// A link to a blog post that is not live yet (scheduled, or missing in this language) renders as plain text.
const liveTarget = (ctx, href) => { const m = href.match(/^blog\/([^/#?]+)\//); return !m || ctx.c.blog.posts.some((p) => p.slug === m[1]); };
const rich = (ctx, s) => t(s).replace(LINK, (m, href, label) => (liveTarget(ctx, href.replace(/&amp;/g, '&')) ? `<a href="${esc(url(ctx, href.replace(/&amp;/g, '&')))}">${label}</a>` : label));

// Plain text of one body block (for word count and llms-full.txt).
function blockText(b) {
  if (b.table) return [...(b.table.head || []), ...b.table.rows.flat()].join(' ');
  return b.p || b.h2 || b.h3 || b.quote || (b.ul || b.ol || []).join(' ');
}
function wordCount(post) {
  const text = post.body.map(blockText).join(' ');
  return plain(unlink(text)).split(/\s+/).filter(Boolean).length;
}
function readingTime(ctx, post) { return Math.max(1, Math.round(wordCount(post) / WORDS_PER_MIN[ctx.lang])); }
function fmtDate(ctx, iso) {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString(ctx.lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function postMeta(ctx, post) {
  const B = ctx.c.blog;
  const a = B.authors[post.author];
  // Dates: English dates are Latin text (LTR isolate); Arabic dates read correctly in the RTL paragraph, so no wrapper.
  const date = ctx.lang === 'ar' ? esc(fmtDate(ctx, post.date)) : `<span class="lat">${esc(fmtDate(ctx, post.date))}</span>`;
  const mins = readingTime(ctx, post);
  const minsLabel = mins === 1 && B.labels.readingTimeOne ? t(B.labels.readingTimeOne) : mins === 2 && B.labels.readingTimeTwo ? t(B.labels.readingTimeTwo) : `<span class="lat">${mins}</span> ${t(B.labels.readingTime)}`;
  return `<p class="post-meta"><span class="topic-tag">${t(B.topics[post.topic])}</span><span>${t(B.labels.by)} ${t(a.name)}</span><time datetime="${esc(post.date)}">${date}</time><span>${minsLabel}</span></p>`;
}

// Card thumbnail: the article's own artwork (800w WebP), decorative here because the title says it all.
function postThumb(post) {
  if (!post.image) return '';
  const b = `/assets/img/blog/${post.imageSlug || post.slug}`;
  return `<picture class="post-thumb" aria-hidden="true"><source type="image/webp" srcset="${b}-800.webp"><img src="${b}-1600.jpg" alt="" width="800" height="450" loading="lazy" decoding="async"></picture>`;
}
function postCard(ctx, post) {
  return `<li class="post-card${post.image ? ' has-thumb' : ''}" data-topic="${esc(post.topic)}" data-slug="${esc(post.slug)}">
    ${postThumb(post)}
    <div class="post-card-body">
    ${postMeta(ctx, post)}
    <h2><a href="${url(ctx, `blog/${post.slug}/`)}">${t(post.title)}</a></h2>
    <p>${t(post.dek)}</p>
    </div>
  </li>`;
}

// Search box and topic filter for the index. Rendered hidden: blog.js shows it, so without JavaScript
// the page is the plain full list. State lives in the query string (?q=, ?topic=) so a view can be shared.
function blogTools(ctx, posts) {
  const B = ctx.c.blog, L = B.labels;
  const topics = Object.keys(B.topics).filter((k) => posts.some((p) => p.topic === k));
  const chip = (key, label, on) => `<button type="button" class="chip-btn" data-topic="${esc(key)}" aria-pressed="${on ? 'true' : 'false'}">${label}</button>`;
  return `<form class="blog-tools" id="blog-tools" role="search" hidden data-index="${url(ctx, 'blog/search.json')}" data-count-one="${esc(plain(L.countOne))}" data-count-many="${esc(plain(L.countMany))}">
      <div class="field blog-search"><label for="blog-q">${t(L.search)}</label><input type="search" id="blog-q" name="q" dir="auto" autocomplete="off" enterkeyhint="search" placeholder="${esc(plain(L.searchPlaceholder))}"></div>
      <fieldset class="topic-filter"><legend>${t(L.filterBy)}</legend><div class="chip-btns">${chip('', t(L.allTopics), true)}${topics.map((k) => chip(k, t(B.topics[k]), false)).join('')}</div></fieldset>
      <p class="blog-count" id="blog-count" role="status"></p>
    </form>`;
}

// Extra search text per post (keywords, section headings), fetched by blog.js on first use of the search box.
function searchIndex(ctx) {
  return JSON.stringify(ctx.c.blog.posts.map((p) => ({ s: p.slug, k: plain(unlink([...(p.keywords || []), ...p.body.filter((b) => b.h2 || b.h3).map((b) => b.h2 || b.h3)].join(' | '))) })));
}

function index(ctx) {
  const B = ctx.c.blog;
  const posts = [...B.posts].sort((a, b) => b.date.localeCompare(a.date));
  const body = `${pageHeader(ctx, B.page, [{ label: ctx.c.ui.breadcrumbHome, href: '' }, { label: B.page.eyebrow }])}
<section class="section">
  <div class="container narrow">
    ${blogTools(ctx, posts)}
    <ol class="post-list" id="post-list">${posts.map((p) => postCard(ctx, p)).join('')}</ol>
    <p class="blog-empty" id="blog-empty" hidden>${t(B.labels.noResults)}</p>
  </div>
</section>
${seeAlso(ctx, [{ label: ctx.c.services.page.eyebrow, href: 'services/' }, { label: ctx.c.intelligence.page.eyebrow, href: 'intelligence/' }, { label: ctx.c.about.page.eyebrow, href: 'about/' }])}
${ctaBand(ctx)}`;
  const jsonld = [{
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: plain(B.page.eyebrow),
    url: `${ctx.config.siteUrl}/${ctx.lang}/blog/`,
    inLanguage: ctx.lang,
    publisher: { '@id': `${ctx.config.siteUrl}/#organization` },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: plain(p.title), url: `${ctx.config.siteUrl}/${ctx.lang}/blog/${p.slug}/`, datePublished: p.date }))
  }];
  return { title: B.title, description: B.description, body, bodyClass: 'page-blog', jsonld, scripts: ['blog.js'], motion: false };
}

// The dated "general information" paragraph that closes most guides: shown as a labelled note.
const DISCLAIMER = /^(This (article|guide) is general information|هذا (المقال|الدليل) معلومات عامة)/;
const sectionId = (blocks, b) => `s${blocks.filter((x) => x.h2).indexOf(b) + 1}`;
function tocBlock(ctx, blocks) {
  const heads = blocks.filter((b) => b.h2);
  if (heads.length < 3) return '';
  return `<details class="toc" id="toc"><summary>${t(ctx.c.blog.labels.toc)}</summary><nav aria-label="${esc(plain(ctx.c.blog.labels.toc))}"><ol>${heads.map((b) => `<li><a href="#${sectionId(blocks, b)}">${t(unlink(b.h2))}</a></li>`).join('')}</ol></nav></details>`;
}
function renderBody(ctx, blocks) {
  return blocks.map((b, i) => {
    if (b.h2) return `<h2 id="${sectionId(blocks, b)}">${t(b.h2)}</h2>`;
    if (b.p && i === blocks.length - 1 && DISCLAIMER.test(b.p)) return `<aside class="article-note" aria-label="${esc(plain(ctx.c.blog.labels.note))}"><p>${rich(ctx, b.p)}</p></aside>`;
    if (b.h3) return `<h3>${t(b.h3)}</h3>`;
    if (b.p) return `<p>${rich(ctx, b.p)}</p>`;
    if (b.ul) return `<ul class="check-list">${b.ul.map((li) => `<li>${rich(ctx, li)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol class="steps-list">${b.ol.map((li) => `<li>${rich(ctx, li)}</li>`).join('')}</ol>`;
    if (b.quote) return `<blockquote class="pull"><p>${t(b.quote)}</p></blockquote>`;
    if (b.table) {
      const T = b.table;
      return `<div class="table-wrap" role="region" aria-label="${esc(plain(T.caption))}" tabindex="0"><table class="data-table">
  <caption>${t(T.caption)}</caption>
  <thead><tr>${T.head.map((h) => `<th scope="col">${t(h)}</th>`).join('')}</tr></thead>
  <tbody>${T.rows.map((r) => `<tr>${r.map((cell, i) => (i === 0 ? `<th scope="row">${rich(ctx, cell)}</th>` : `<td>${rich(ctx, cell)}</td>`)).join('')}</tr>`).join('')}</tbody>
</table></div>`;
    }
    return '';
  }).join('\n');
}

// Article artwork (scripts/article-images.js): 16:9 hero as WebP (800/1600) with a JPEG fallback,
// and a 1200x630 JPEG for og:image / twitter:image. One file set per slug serves both languages.
const imgBase = (post) => `/assets/img/blog/${post.imageSlug || post.slug}`;
function heroFigure(post) {
  if (!post.image) return '';
  const b = imgBase(post);
  return `<figure class="article-hero">
      <picture>
        <source type="image/webp" srcset="${b}-800.webp 800w, ${b}-1600.webp 1600w" sizes="(max-width: 860px) calc(100vw - 32px), 820px">
        <img src="${b}-1600.jpg" width="1600" height="900" alt="${esc(plain(post.image.alt))}" fetchpriority="high" decoding="async">
      </picture>
    </figure>`;
}

function sourcesBlock(ctx, post) {
  if (!post.sources || !post.sources.length) return '';
  return `<section class="sources" aria-labelledby="sources-title"><h2 id="sources-title">${t(ctx.c.blog.labels.sources)}</h2><ol>${post.sources
    .map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${t(s.label)}</a></li>`).join('')}</ol></section>`;
}

// Previous / next by publication date, so a reader can walk the archive without going back to the index.
function postNav(ctx, post) {
  const B = ctx.c.blog;
  const sorted = [...B.posts].sort((a, b) => a.date.localeCompare(b.date) || a.slug.localeCompare(b.slug));
  const i = sorted.findIndex((p) => p.slug === post.slug);
  const older = sorted[i - 1], newer = sorted[i + 1];
  const item = (p, label, cls) => (p ? `<a class="post-nav-link ${cls}" href="${url(ctx, `blog/${p.slug}/`)}"><span class="post-nav-label">${t(label)}</span><span class="post-nav-title">${t(p.title)}</span></a>` : '<span></span>');
  if (!older && !newer) return '';
  return `<nav class="section post-nav" aria-label="${esc(plain(B.labels.postNav))}"><div class="container narrow post-nav-inner">${item(older, B.labels.older, 'is-older')}${item(newer, B.labels.newer, 'is-newer')}</div></nav>`;
}

function article(ctx, post) {
  const B = ctx.c.blog;
  const a = B.authors[post.author];
  const related = B.posts.filter((p) => p.slug !== post.slug).filter((p) => p.topic === post.topic).concat(B.posts.filter((p) => p.slug !== post.slug && p.topic !== post.topic)).slice(0, 3);
  const body = `<article class="article">
  <header class="page-header">
    <div class="container narrow">
      <nav class="breadcrumb" aria-label="Breadcrumb"><ol><li><a href="${url(ctx, '')}">${t(ctx.c.ui.breadcrumbHome)}</a></li><li><a href="${url(ctx, 'blog/')}">${t(B.page.eyebrow)}</a></li><li aria-current="page">${t(B.topics[post.topic])}</li></ol></nav>
      <p class="eyebrow">${t(B.topics[post.topic])}</p>
      <h1>${t(post.title)}</h1>
      <p class="lead">${t(post.dek)}</p>
      ${postMeta(ctx, post)}
      ${post.reviewer ? `<p class="post-meta reviewed-by"><span>${t(B.labels.reviewedBy)} ${t(B.reviewers[post.reviewer].name)}</span><span>${t(B.labels.lastReviewed)} <time datetime="${esc(post.updated || post.date)}">${ctx.lang === 'ar' ? esc(fmtDate(ctx, post.updated || post.date)) : `<span class="lat">${esc(fmtDate(ctx, post.updated || post.date))}</span>`}</time></span></p>` : ''}
      ${heroFigure(post)}
    </div>
  </header>
  <section class="section">
    <div class="container narrow prose article-body">
      ${post.answer ? `<aside class="answer-box" aria-labelledby="answer-title"><p class="eyebrow" id="answer-title">${t(B.labels.answer)}</p><p class="answer-text">${t(post.answer)}</p>${post.takeaways && post.takeaways.length ? `<p class="takeaways-title">${t(B.labels.takeaways)}</p><ul class="check-list">${post.takeaways.map((k) => `<li>${t(k)}</li>`).join('')}</ul>` : ''}</aside>` : ''}
      ${tocBlock(ctx, post.body)}
      ${renderBody(ctx, post.body)}
      ${toolCallout(ctx, post)}
      ${sourcesBlock(ctx, post)}
      <p class="cta-row article-cta">${btn(ctx, { label: B.labels.cta, href: postService(post) ? `contact/?service=${postService(post)}#lead-form` : 'contact/#lead-form' }, 'btn btn-primary')}</p>
      ${/^academy-/.test(post.slug) || !B.labels.freeCheck ? '' : `<p class="article-freecheck">${t(B.labels.freeCheckNote)} ${btn(ctx, { label: B.labels.freeCheck, href: ctx.config.founding.signup[ctx.lang] }, 'btn btn-ghost btn-sm')}</p>`}
    </div>
  </section>
  ${faqBlock(ctx, B.labels.faq, post.faq)}
  <section class="section" aria-labelledby="author-title">
    <div class="container narrow">
      <div class="author-box">
        <p class="eyebrow" id="author-title">${t(B.labels.author)}</p>
        <h2>${t(a.name)}</h2>
        <p class="author-role">${t(a.role)}</p>
        <p>${t(a.bio)}</p>
        <p><a class="btn btn-link" href="${esc(a.url)}" rel="noopener" target="_blank">LinkedIn</a></p>
      </div>
    </div>
  </section>
</article>
${postNav(ctx, post)}
<section class="section related-posts" aria-labelledby="related-posts-title">
  <div class="container narrow">
    <h2 id="related-posts-title" class="footer-title">${t(B.labels.related)}</h2>
    <ol class="post-list compact">${related.map((p) => postCard(ctx, p)).join('')}</ol>
    <p class="section-foot"><a class="btn btn-link" href="${url(ctx, 'blog/')}">${t(B.labels.all)}</a></p>
  </div>
</section>
${seeAlso(ctx, [
    { label: ctx.c.services.page.eyebrow, href: postService(post) ? `services/${postService(post)}/` : 'intelligence/' },
    { label: ctx.c.intelligence.page.eyebrow, href: 'intelligence/' },
    ...ctx.c.locations.items.map((x) => ({ label: x.name, href: `${x.slug}/` }))
  ])}
${ctaBand(ctx)}`;
  const pageUrl = `${ctx.config.siteUrl}/${ctx.lang}/blog/${post.slug}/`;
  const jsonld = [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: plain(post.title),
    description: plain(post.description),
    inLanguage: ctx.lang,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    wordCount: wordCount(post),
    articleSection: plain(B.topics[post.topic]),
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    author: { '@type': 'Person', name: plain(a.name), jobTitle: plain(a.role), url: a.url, worksFor: { '@id': `${ctx.config.siteUrl}/#organization` } },
    publisher: { '@type': 'Organization', '@id': `${ctx.config.siteUrl}/#organization`, name: ctx.c.meta.siteName, logo: { '@type': 'ImageObject', url: `${ctx.config.siteUrl}/assets/logo/mft-lockup-navy.png` } },
    image: post.image
      ? [
          { '@type': 'ImageObject', url: `${ctx.config.siteUrl}${imgBase(post)}-og.jpg`, width: 1200, height: 630, caption: plain(post.image.alt) },
          { '@type': 'ImageObject', url: `${ctx.config.siteUrl}${imgBase(post)}-1600.jpg`, width: 1600, height: 900, caption: plain(post.image.alt) }
        ]
      : `${ctx.config.siteUrl}/assets/img/og-${ctx.lang}.png`,
    ...(post.answer ? { abstract: plain(post.answer), speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.answer-text', 'h1'] } } : {}),
    ...(post.keywords ? { keywords: post.keywords.map(plain).join(', ') } : {}),
    ...(post.about ? { about: post.about.map((name) => ({ '@type': 'Thing', name: plain(name) })) } : {}),
    ...(post.sources ? { citation: post.sources.map((x) => ({ '@type': 'CreativeWork', name: plain(x.label), url: x.url })) } : {})
  }];
  if (post.reviewer) {
    const r = B.reviewers[post.reviewer];
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': pageUrl,
      url: pageUrl,
      name: plain(post.title),
      inLanguage: ctx.lang,
      lastReviewed: post.updated || post.date,
      reviewedBy: { '@type': 'Organization', name: plain(r.name), description: plain(r.role), parentOrganization: { '@id': `${ctx.config.siteUrl}/#organization` } }
    });
  }
  if (post.faq && post.faq.length) jsonld.push(faqSchema(post.faq));
  return { title: `${plain(post.metaTitle || post.title)} | ${ctx.c.meta.shortName}`, description: post.description,
    ...(post.image ? { ogImage: { url: `${imgBase(post)}-og.jpg`, width: 1200, height: 630, alt: plain(post.image.alt) }, ogType: 'article', published: post.date, modified: post.updated || post.date } : {}), body, bodyClass: 'page-article', jsonld, scripts: ['blog.js'], motion: false };
}

// RSS 2.0 feed per language.
function feed(ctx) {
  const B = ctx.c.blog;
  const base = `${ctx.config.siteUrl}/${ctx.lang}/`;
  const posts = [...B.posts].sort((a, b) => b.date.localeCompare(a.date));
  const items = posts.map((p) => `    <item>
      <title>${esc(plain(p.title))}</title>
      <link>${base}blog/${p.slug}/</link>
      <guid isPermaLink="true">${base}blog/${p.slug}/</guid>
      <pubDate>${new Date(p.date + 'T09:00:00Z').toUTCString()}</pubDate>
      <description>${esc(plain(p.description))}</description>
      <category>${esc(plain(B.topics[p.topic]))}</category>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(plain(B.title))}</title>
    <link>${base}blog/</link>
    <atom:link href="${base}blog/feed.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(plain(B.description))}</description>
    <language>${ctx.lang}</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

// Compact "latest insights" block for the home page.
function latestBlock(ctx, n = 3) {
  const B = ctx.c.blog;
  const posts = [...B.posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
  return `<section class="section" aria-labelledby="latest-posts-title">
  <div class="container">
    <div class="section-head"><p class="eyebrow">${t(B.page.eyebrow)}</p><h2 id="latest-posts-title">${t(B.labels.latest)}</h2></div>
    <ol class="post-list columns">${posts.map((p) => postCard(ctx, p)).join('')}</ol>
    <p class="section-foot"><a class="btn btn-link" href="${url(ctx, 'blog/')}">${t(B.labels.all)}</a></p>
  </div>
</section>`;
}

module.exports = { index, article, feed, latestBlock, blockText, unlink, searchIndex };
