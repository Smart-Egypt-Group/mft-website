// Blog posts batch "guides": year-end close and internal audit (Nov 2026), AR/EN.
// One file per article in ./articles, each exporting { en, ar } with the same slug.
// Same rules as blog.en.js / blog.ar.js: no client amounts, no long dashes, methodology or MFT practice
// only; every legal, tax or standards claim carries its official source in `sources`.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'articles');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort() : [];
const pairs = files.map((f) => require(path.join(dir, f)));

// Scheduling: a post dated after today (Cairo) is not built, like the Academy posts. The site is static,
// so a post goes live on the first deploy on or after its date. GUIDES_ALL=1 builds them all (preview only).
const today = new Date(Date.now() + 2 * 3600 * 1000).toISOString().slice(0, 10);
const live = (list) => (process.env.GUIDES_ALL === '1' ? list : list.filter((p) => p.date <= today));

module.exports = { en: live(pairs.map((x) => x.en)), ar: live(pairs.map((x) => x.ar)) };
