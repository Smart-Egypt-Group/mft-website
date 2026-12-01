// Blog posts batch "guides": year-end close and internal audit (Nov 2026), AR/EN.
// One file per article in ./articles, each exporting { en, ar } with the same slug.
// Same rules as blog.en.js / blog.ar.js: no client amounts, no long dashes, methodology or MFT practice
// only; every legal, tax or standards claim carries its official source in `sources`.
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'articles');
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort() : [];
const pairs = files.map((f) => require(path.join(dir, f)));

module.exports = { en: pairs.map((x) => x.en), ar: pairs.map((x) => x.ar) };
