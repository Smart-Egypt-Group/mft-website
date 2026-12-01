// Blog posts batch Academy: SEG Academy, 22 articles, one per report on the platform
// (REPORTS in seg-audit audit-engine/app/reports/catalog.py @649e283f, the same commit as platform-facts.js).
// One file per article in ./academy-articles, each exporting { ar, en } with the same slug.
// Arabic written for Egyptian owners and finance teams (colloquial, as published since Nov 2026);
// English is a full native version (Dec 2026). Rules: marketing/content/academy/_writer-brief.md
// (evidence or silence, no client figures, illustrative examples labelled, no long dashes).
//
// Artwork: one image per language, because the hook is set on the image. Arabic: <slug>-*.{webp,jpg}
// with the hook from academy-hooks.js; English: <slug>-en-*.{webp,jpg} with `imageHook` from the
// article's `en` object (scripts/article-images.js renders both).
//
// Scheduling: a post dated after today (Cairo) is not built. The site is static, so a post goes live
// on the first deploy on or after its date. ACADEMY_ALL=1 builds them all (local preview only).
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'academy-articles');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^\d{2}-.+\.js$/.test(f)).sort() : [];
const today = new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 10); // Cairo (UTC+2)
const hooks = require('./academy-hooks.js');
const art = (base) => fs.existsSync(path.join(__dirname, '..', 'assets', 'img', 'blog', `${base}-og.jpg`));
const pairs = files.map((f) => require(path.join(dir, f)));

const ar = pairs.map((x) => x.ar).filter(Boolean)
  .map((p) => (!p.image && hooks[p.slug] && art(p.slug) ? { ...p, image: { alt: `أكاديمية SEG: ${hooks[p.slug].hook.join('، ')}` } } : p));
const en = pairs.map((x) => x.en).filter(Boolean)
  .map((p) => {
    const { imageHook, ...post } = p;
    const base = `${p.slug}-en`;
    return !post.image && imageHook && art(base) ? { ...post, imageSlug: base, image: { alt: `SEG Academy: ${imageHook.join(' ')}` } } : post;
  });
const live = (list) => (process.env.ACADEMY_ALL === '1' ? list : list.filter((p) => p.date <= today));

module.exports = { ar: live(ar), en: live(en), all: ar };
