// Tools hub, calculators/checkers, tax calendar, templates library and glossary.
// Content: src/content/tools.js. Client logic: src/scripts/tools.js (CSP: script-src 'self').
const { t, esc, plain, url, btn } = require('../html');
const { pageHeader, seeAlso } = require('./services');
const T = require('../../content/tools');

const L = (ctx) => T[ctx.lang];
const crumbs = (ctx, label) => (label
  ? [{ label: ctx.c.ui.breadcrumbHome, href: '' }, { label: L(ctx).ui.toolsCrumb, href: 'tools/' }, { label }]
  : [{ label: ctx.c.ui.breadcrumbHome, href: '' }, { label: L(ctx).ui.toolsCrumb }]);

function fmtDate(ctx, iso) {
  const d = new Date(iso + 'T00:00:00Z');
  return new Intl.DateTimeFormat(ctx.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
}
const dateHtml = (ctx, iso) => `<time datetime="${esc(iso)}">${ctx.lang === 'ar' ? esc(fmtDate(ctx, iso)) : `<span class="lat">${esc(fmtDate(ctx, iso))}</span>`}</time>`;

function verified(ctx) {
  return `<p class="tool-verified muted small">${t(L(ctx).ui.verified)} ${dateHtml(ctx, T.VERIFIED)}</p>`;
}
function sourcesList(ctx, keys) {
  if (!keys || !keys.length) return '';
  return `<section class="sources" aria-labelledby="tool-sources"><h2 id="tool-sources">${t(L(ctx).ui.sources)}</h2><ol>${keys
    .map((k) => T.SOURCES[k]).filter(Boolean)
    .map((s) => `<li><a href="${esc(s.url)}" rel="noopener" target="_blank">${t(s.label)}</a></li>`).join('')}</ol></section>`;
}
function relatedPosts(ctx, slugs) {
  const posts = (slugs || []).map((s) => ctx.c.blog.posts.find((p) => p.slug === s)).filter(Boolean);
  if (!posts.length) return '';
  return `<section class="tool-related"><h2>${t(L(ctx).ui.related)}</h2><ul class="guide-links">${posts
    .map((p) => `<li><a href="${url(ctx, `blog/${p.slug}/`)}">${t(p.title)}</a></li>`).join('')}</ul></section>`;
}
function talk(ctx, service) {
  return `<p class="cta-row">${btn(ctx, { label: L(ctx).ui.talk, href: `contact/?service=${service}#lead-form` }, 'btn btn-primary')}</p>`;
}
function shell(ctx, slug, inner, extra = {}) {
  const tool = L(ctx).tools[slug];
  const body = `${pageHeader(ctx, { eyebrow: L(ctx).ui.toolsCrumb, title: tool.name, intro: tool.intro }, crumbs(ctx, tool.name))}
<section class="section">
  <div class="container narrow prose tool-page">
    ${verified(ctx)}
    ${inner}
    ${relatedPosts(ctx, tool.related)}
    ${sourcesList(ctx, extra.sources || tool.sources)}
    ${talk(ctx, tool.service)}
  </div>
</section>
${seeAlso(ctx, [{ label: L(ctx).hub.page.title, href: 'tools/' }, { label: ctx.c.blog.page.eyebrow, href: 'blog/' }])}`;
  return {
    title: tool.metaTitle,
    description: tool.description,
    body,
    bodyClass: 'page-tool',
    motion: false,
    scripts: extra.scripts || (extra.script === false ? [] : ['tools.js']),
    jsonld: extra.jsonld || [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: plain(tool.name), description: plain(tool.description), applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: ctx.lang === 'ar' ? 'EGP' : 'USD' }, inLanguage: ctx.lang, url: `${ctx.config.siteUrl}/${ctx.lang}/tools/${slug}/` }]
  };
}

const num = (id, label, hint) => `<div class="field"><label for="${id}">${t(label)}</label><input id="${id}" name="${id}" type="text" inputmode="decimal" autocomplete="off" dir="ltr" class="lat">${hint ? `<span class="field-hint">${t(hint)}</span>` : ''}</div>`;
const radios = (name, label, opts) => `<fieldset class="field-group"><legend>${t(label)}</legend><div class="radio-row">${opts
  .map(([v, l], i) => `<span class="radio"><input type="radio" id="${name}-${esc(v)}" name="${name}" value="${esc(v)}"${i === opts.length - 1 && opts.length === 2 ? ' checked' : ''}> <label for="${name}-${esc(v)}">${t(l)}</label></span>`).join('')}</div></fieldset>`;
const resultBox = (ctx) => `<div class="tool-result" role="status" aria-live="polite" hidden><p class="eyebrow">${t(L(ctx).ui.result)}</p><p class="tool-result-text"></p><p class="muted small">${t(L(ctx).ui.disclaimer)}</p></div>`;
const buttons = (ctx) => `<div class="cta-row"><button class="btn btn-primary" type="submit">${t(L(ctx).ui.check)}</button> <button class="btn btn-link" type="reset">${t(L(ctx).ui.reset)}</button></div>`;

function index(ctx) {
  const H = L(ctx).hub;
  const tools = L(ctx).tools;
  const groups = H.groups.map((g) => `<h2>${t(g.title)}</h2><ul class="grid tool-cards">${g.items
    .map((s) => `<li class="card"><h3><a href="${url(ctx, `tools/${s}/`)}">${t(tools[s].name)}</a></h3><p>${t(tools[s].short)}</p><p class="card-more"><a class="btn-link" href="${url(ctx, `tools/${s}/`)}">${t(L(ctx).ui.open)}</a></p></li>`).join('')}</ul>`).join('');
  const body = `${pageHeader(ctx, H.page, crumbs(ctx))}
<section class="section"><div class="container">${groups}</div></section>
${seeAlso(ctx, [{ label: ctx.c.blog.page.eyebrow, href: 'blog/' }, { label: ctx.c.contact.page.eyebrow, href: 'contact/' }])}`;
  return { title: H.metaTitle, description: H.description, body, bodyClass: 'page-tools', motion: false };
}

function wave(ctx) {
  const W = L(ctx).tools['zatca-wave-checker'];
  const F = W.fields;
  const inner = `<form class="tool-form card" data-tool="wave" data-threshold="187500" novalidate
    data-r-done="${esc(plain(W.results.done))}" data-r-in="${esc(plain(W.results.inScope))}" data-r-out="${esc(plain(W.results.outScope))}" data-r-empty="${esc(plain(W.results.empty))}">
    <div class="field-row">${num('y2022', F.y2022)}${num('y2023', F.y2023)}</div>
    <div class="field-row">${num('y2024', F.y2024)}${num('y2025', F.y2025)}</div>
    <p class="field-hint">${t(W.hint)}</p>
    ${radios('earlier', F.earlier, [['yes', F.yes], ['no', F.no]])}
    ${buttons(ctx)}
    ${resultBox(ctx)}
  </form>
  <h2>${t(W.steps.title)}</h2><ol>${W.steps.items.map((x) => `<li>${t(x)}</li>`).join('')}</ol>`;
  return shell(ctx, 'zatca-wave-checker', inner);
}

function simplified(ctx) {
  const S = L(ctx).tools['egypt-simplified-regime-checker'];
  const F = S.fields;
  const yn = [['yes', F.yes], ['no', F.no], ['unsure', F.unsure]];
  const inner = `<form class="tool-form card" data-tool="simplified" data-cap="20000000" data-bands="500000:0.004,2000000:0.005,3000000:0.0075,10000000:0.01,20000000:0.015" data-r-estimate="${esc(plain(S.results.estimate))}" novalidate
    data-r-over="${esc(plain(S.results.over))}" data-r-excluded="${esc(plain(S.results.excluded))}" data-r-eligible="${esc(plain(S.results.eligible))}" data-r-conditions="${esc(plain(S.results.conditions))}" data-r-empty="${esc(plain(S.results.empty))}">
    ${num('turnover', F.turnover)}
    ${radios('einvoice', F.einvoice, yn)}
    ${radios('lockin', F.lockin, yn)}
    ${radios('group', F.group, yn)}
    ${buttons(ctx)}
    ${resultBox(ctx)}
  </form>
  <h2>${t(S.keep.title)}</h2><ul>${S.keep.items.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`;
  return shell(ctx, 'egypt-simplified-regime-checker', inner);
}

function odoo(ctx) {
  const O = L(ctx).tools['odoo-scope-estimator'];
  const qs = Object.entries(O.q).map(([k, q]) => q.multi
    ? `<fieldset class="field-group"><legend>${t(q.label)}</legend><div class="check-grid">${q.options.map(([v, l]) => `<span class="radio"><input type="checkbox" id="o-${k}-${esc(v)}" name="${k}" value="${esc(v)}"${v === 'accounting' ? ' checked' : ''}> <label for="o-${k}-${esc(v)}">${t(l)}</label></span>`).join('')}</div></fieldset>`
    : `<div class="field"><label for="o-${k}">${t(q.label)}</label><select id="o-${k}" name="${k}">${q.options.map(([v, l]) => `<option value="${esc(v)}">${esc(plain(l))}</option>`).join('')}</select></div>`).join('');
  const labels = {};
  for (const [k, q] of Object.entries(O.q)) { labels[k] = { label: plain(q.label), options: Object.fromEntries(q.options.map(([v, l]) => [v, plain(l)])) }; }
  const out = { ...O.out, labels, contact: url(ctx, 'contact/') };
  const inner = `<form class="tool-form card" data-tool="odoo" novalidate>
    ${qs}
    <div class="cta-row"><button class="btn btn-primary" type="submit">${t(L(ctx).ui.check)}</button></div>
    <div class="tool-result" role="status" aria-live="polite" hidden><p class="eyebrow">${t(L(ctx).ui.result)}</p><div class="tool-result-text"></div>
      <div class="cta-row"><button class="btn btn-navy btn-sm" type="button" data-copy>${t(O.out.copy)}</button> <a class="btn btn-primary btn-sm" data-send href="${url(ctx, 'contact/')}?service=odoo-erp#lead-form">${t(O.out.send)}</a></div>
      <p class="muted small">${t(L(ctx).ui.disclaimer)}</p></div>
    <script type="application/json" data-odoo-text>${JSON.stringify(out).replace(/</g, '\\u003c')}</script>
  </form>`;
  return shell(ctx, 'odoo-scope-estimator', inner);
}

function payroll(ctx) {
  const P = L(ctx).tools['egypt-payroll-tax-calculator'];
  const F = P.fields, O = P.out;
  const inner = `<form class="tool-form card" data-tool="payroll" novalidate data-lang="${ctx.lang}"
    data-exemption="20000" data-si-rate="0.11" data-si-min="2700" data-si-max="16700"
    data-o-si="${esc(plain(O.si))}" data-o-taxable="${esc(plain(O.taxable))}" data-o-annual="${esc(plain(O.annualTax))}" data-o-monthly="${esc(plain(O.monthlyTax))}" data-o-net="${esc(plain(O.net))}" data-o-rule="${esc(plain(O.rule))}" data-o-empty="${esc(plain(O.empty))}">
    ${num('gross', F.gross)}
    ${num('insured', F.insured, F.insuredHint)}
    ${num('other', F.other)}
    ${buttons(ctx)}
    <div class="tool-result" role="status" aria-live="polite" hidden><p class="eyebrow">${t(L(ctx).ui.result)}</p><div class="tool-result-text"></div><p class="muted small">${t(L(ctx).ui.disclaimer)}</p></div>
  </form>
  <h2>${t(P.table.title)}</h2>
  <div class="table-wrap"><table><thead><tr>${P.table.head.map((h) => `<th scope="col">${t(h)}</th>`).join('')}</tr></thead><tbody>${P.table.rows.map((r) => `<tr><th scope="row">${t(r[0])}</th><td>${t(r[1])}</td></tr>`).join('')}</tbody></table></div>`;
  return shell(ctx, 'egypt-payroll-tax-calculator', inner);
}

function zakat(ctx) {
  const Z = L(ctx).tools['zakat-base-worksheet'];
  const F = Z.fields, O = Z.out;
  const inner = `<form class="tool-form card" data-tool="zakat" novalidate
    data-o-base="${esc(plain(O.base))}" data-o-rate="${esc(plain(O.rate))}" data-o-zakat="${esc(plain(O.zakat))}" data-o-flat="${esc(plain(O.flat))}" data-o-min="${esc(plain(O.min))}" data-o-max="${esc(plain(O.max))}" data-o-empty="${esc(plain(O.empty))}">
    ${num('z-equity', F.equity)}
    <div class="field-row">${num('z-additions', F.additions)}${num('z-deductions', F.deductions)}</div>
    <div class="field-row">${num('z-adjnp', F.adjnp)}${num('z-booknp', F.booknp)}</div>
    <div class="field-row">${num('z-nondeducted', F.nondeducted)}${num('z-days', F.days, F.daysHint)}</div>
    ${buttons(ctx)}
    <div class="tool-result" role="status" aria-live="polite" hidden><p class="eyebrow">${t(L(ctx).ui.result)}</p><div class="tool-result-text"></div><p class="muted small">${t(L(ctx).ui.disclaimer)}</p></div>
  </form>`;
  return shell(ctx, 'zakat-base-worksheet', inner);
}

// Expand calendar rules into dated events for 2027.
function calendarEvents(lang) {
  const events = [];
  const pad = (n) => String(n).padStart(2, '0');
  const lastDay = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate(); // m: 1-12
  for (const country of Object.keys(T.CALENDAR)) {
    for (const e of T.CALENDAR[country]) {
      const base = { country, id: e.id, title: e.title[lang], note: e.note ? e.note[lang] : '', source: e.source };
      if (e.rule === 'fixed') events.push({ ...base, date: e.date });
      if (e.rule === 'monthlyEnd') for (let m = 1; m <= 12; m++) events.push({ ...base, date: `2027-${pad(m)}-${pad(lastDay(2027, m))}` });
      if (e.rule === 'monthlyDay') for (let m = 1; m <= 12; m++) events.push({ ...base, date: `2027-${pad(m)}-${pad(e.day)}` });
      if (e.rule === 'quarterlyEnd') for (const m of [1, 4, 7, 10]) events.push({ ...base, date: `2027-${pad(m)}-${pad(lastDay(2027, m))}` });
    }
  }
  return events.sort((a, b) => a.date.localeCompare(b.date) || a.country.localeCompare(b.country));
}

function ics(lang, country) {
  const esc2 = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const fold = (line) => { const out = []; let s = line; while (Buffer.byteLength(s) > 74) { let i = 74; while (Buffer.byteLength(s.slice(0, i)) > 74) i--; out.push(s.slice(0, i)); s = ' ' + s.slice(i); } out.push(s); return out.join('\r\n'); };
  const ev = calendarEvents(lang).filter((e) => e.country === country);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//MFT//Tax calendar 2027//' + lang.toUpperCase(), 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${esc2(T[lang].tools['tax-calendar-2027'].name + ' · ' + T[lang].tools['tax-calendar-2027'].countries[country])}`];
  for (const e of ev) {
    const d = e.date.replace(/-/g, '');
    const next = new Date(Date.UTC(+e.date.slice(0, 4), +e.date.slice(5, 7) - 1, +e.date.slice(8, 10) + 1)).toISOString().slice(0, 10).replace(/-/g, '');
    lines.push('BEGIN:VEVENT', `UID:${e.id}-${d}@seg-audit.com`, `DTSTAMP:${T.VERIFIED.replace(/-/g, '')}T000000Z`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`, `SUMMARY:${esc2(e.title)}`, `DESCRIPTION:${esc2((e.note ? e.note + '\n' : '') + T.SOURCES[e.source].label + ' ' + T.SOURCES[e.source].url)}`, 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', `DESCRIPTION:${esc2(e.title)}`, 'END:VALARM', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}

function calendar(ctx) {
  const C = L(ctx).tools['tax-calendar-2027'];
  const ev = calendarEvents(ctx.lang);
  const monthName = (m) => new Intl.DateTimeFormat(ctx.lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, m - 1, 1)));
  const sections = Object.keys(C.countries).map((country) => {
    const rows = ev.filter((e) => e.country === country);
    const byMonth = {};
    for (const e of rows) (byMonth[+e.date.slice(5, 7)] = byMonth[+e.date.slice(5, 7)] || []).push(e);
    return `<h2 id="${country}">${t(C.countries[country])}</h2>
    <p><a class="btn btn-navy btn-sm" href="/assets/files/tax-calendar-2027-${country}-${ctx.lang}.ics" download>${t(C.ics)}</a></p>
    <div class="table-wrap"><table class="cal-table"><thead><tr><th scope="col">${t(C.month)}</th><th scope="col">${ctx.lang === 'ar' ? 'التاريخ' : 'Date'}</th><th scope="col">${ctx.lang === 'ar' ? 'الالتزام' : 'Obligation'}</th></tr></thead><tbody>${Object.keys(byMonth).map((m) => byMonth[m]
      .map((e, i) => `<tr>${i === 0 ? `<th scope="rowgroup" rowspan="${byMonth[m].length}">${esc(monthName(+m))}</th>` : ''}<td>${dateHtml(ctx, e.date)}</td><td>${t(e.title)}${e.note ? `<br><span class="muted small">${t(e.note)}</span>` : ''}</td></tr>`).join('')).join('')}</tbody></table></div>`;
  }).join('');
  const keys = [...new Set(ev.map((e) => e.source))];
  const jsonld = [{ '@context': 'https://schema.org', '@type': 'ItemList', name: plain(C.name), itemListElement: ev.filter((e) => !/monthly|quarterly/.test(e.id)).slice(0, 30).map((e, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Event', name: plain(e.title), startDate: e.date, eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode', location: { '@type': 'VirtualLocation', url: T.SOURCES[e.source].url } } })) }];
  const inner = `<p class="muted">${t(C.sourcesNote)}</p>${sections}`;
  return shell(ctx, 'tax-calendar-2027', inner, { sources: keys, script: false, jsonld });
}

function templates(ctx) {
  const P = L(ctx).tools.templates;
  const inner = `<ul class="grid tool-cards">${P.items.map((it) => {
    const post = ctx.c.blog.posts.find((p) => p.slug === it.post);
    return `<li class="card"><h2 class="h3">${t(it.title)}</h2><p>${t(it.body)}</p>
      <p class="cta-row">${['ar', 'en'].map((l) => `<a class="btn btn-navy btn-sm" href="/assets/templates/${it.file}-${l}.${it.ext}" download>${t(L(ctx).ui.download)} · ${t(P.lang[l])} (.${it.ext})</a>`).join(' ')}</p>
      ${post ? `<p class="small"><a href="${url(ctx, `blog/${post.slug}/`)}">${t(post.title)}</a></p>` : ''}</li>`;
  }).join('')}</ul>`;
  return shell(ctx, 'templates', inner, { script: false, jsonld: [] });
}

function glossary(ctx) {
  const G = L(ctx).tools.glossary;
  const ar = ctx.lang === 'ar';
  const rows = T.GLOSSARY.slice().sort((a, b) => (ar ? a[1].localeCompare(b[1], 'ar') : a[0].localeCompare(b[0], 'en')));
  const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const inner = `<dl class="glossary">${rows.map(([en, arT, defEn, defAr, post]) => {
    const p = post && ctx.c.blog.posts.find((x) => x.slug === post);
    return `<div class="glossary-item" id="${slugOf(en)}"><dt>${ar ? `${t(arT)} <span class="lat muted" lang="en" dir="ltr">${esc(en)}</span>` : `${esc(en)} <span class="muted" lang="ar" dir="rtl">${esc(arT)}</span>`}</dt><dd>${t(ar ? defAr : defEn)}${p ? ` <a href="${url(ctx, `blog/${p.slug}/`)}">${t(p.title)}</a>` : ''}</dd></div>`;
  }).join('')}</dl>`;
  const base = `${ctx.config.siteUrl}/${ctx.lang}/tools/glossary/`;
  const jsonld = [{ '@context': 'https://schema.org', '@type': 'DefinedTermSet', '@id': base, name: plain(G.name), inLanguage: ctx.lang, hasDefinedTerm: rows.map(([en, arT, defEn, defAr]) => ({ '@type': 'DefinedTerm', name: ar ? arT : en, alternateName: ar ? en : arT, description: ar ? defAr : defEn, url: `${base}#${slugOf(en)}`, inDefinedTermSet: base })) }];
  return shell(ctx, 'glossary', inner, { scripts: ['blog.js'], jsonld });
}

const SLUGS = ['zatca-wave-checker', 'egypt-simplified-regime-checker', 'egypt-payroll-tax-calculator', 'zakat-base-worksheet', 'odoo-scope-estimator', 'tax-calendar-2027', 'templates', 'glossary'];
const RENDER = { 'zatca-wave-checker': wave, 'egypt-simplified-regime-checker': simplified, 'egypt-payroll-tax-calculator': payroll, 'zakat-base-worksheet': zakat, 'odoo-scope-estimator': odoo, 'tax-calendar-2027': calendar, templates, glossary };

module.exports = { index, SLUGS, RENDER, ics, calendarEvents };
