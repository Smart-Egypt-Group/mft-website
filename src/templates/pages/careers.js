// Careers page: open positions are read live from Odoo (mft_web_forms GET /mft/jobs) and the
// application posts to /mft/form/job, so roles are opened, closed and edited in Odoo
// (Recruitment → Job Positions → "الموقع" tab), not here. Script: scripts/careers.js.
const fs = require('fs');
const path = require('path');

const read = (f) => fs.readFileSync(path.join(__dirname, 'careers', f), 'utf8');

const META = {
  ar: {
    title: 'الوظائف | Modern Financial Technology',
    description: 'الوظائف المتاحة في Modern Financial Technology (MFT): المحاسبة والمراجعة وتنفيذ Odoo وهندسة البرمجيات والذكاء الاصطناعي في القاهرة.'
  },
  en: {
    title: 'Careers | Modern Financial Technology',
    description: 'Open positions at Modern Financial Technology (MFT): accounting, audit, Odoo implementation, software engineering and AI, in Cairo.'
  }
};

module.exports = function careers(ctx) {
  const m = META[ctx.lang];
  return {
    title: m.title,
    description: m.description,
    body: read(`${ctx.lang}.html`),
    bodyClass: 'page-careers',
    motion: false,
    styles: ['training.css', 'careers.css'],
    scripts: ['careers.js']
  };
};
