// "Practical guides" block on service, location and industry pages: hand-picked posts per page, so
// every money page links into its cluster and the Academy posts are no longer orphans (content audit,
// 2 Dec 2026). Posts that do not exist in this language (or are date-gated) are skipped.
const { t, url } = require('./html');

const GUIDES = {
  'internal-audit': ['what-is-internal-audit', 'why-internal-audit-matters', 'internal-audit-vs-external-audit', 'materiality-isa-320-threshold', 'continuous-audit-eleven-months', 'segregation-of-duties-odoo', 'three-way-match-purchase-controls', 'ai-internal-audit-risk-assessment-planning', 'academy-procure-to-pay', 'academy-order-to-cash'],
  'odoo-erp': ['odoo-accounting-implementation-steps', 'month-end-close-checklist-odoo', 'odoo-inventory-valuation-fifo-avco', 'odoo-20-upgrade-plan-17-18-19', 'odoo-20-whats-new-for-finance-teams', 'erp-data-readiness-for-ai', 'academy-odoo-configuration', 'academy-odoo-adoption', 'academy-odoo-best-practice'],
  'tax-solutions': ['egypt-vat-return-odoo', 'egypt-eta-einvoicing-odoo-mistakes', 'egypt-e-receipt-b2c', 'egypt-tax-inspection-readiness', 'zatca-phase-two-odoo-checklist', 'saudi-zatca-penalties-audit-readiness', 'zakat-vs-corporate-income-tax-saudi', 'academy-zakat', 'academy-egypt-tax-compliance', 'academy-saudi-tax-compliance'],
  'virtual-cfo': ['virtual-cfo-vs-full-time-cfo', 'thirteen-week-cash-flow-forecast', 'ai-cash-flow-forecasting-treasury', 'ai-roadmap-finance-function-cfo', 'year-end-close-checklist-egypt-saudi', 'academy-liquidity-going-concern', 'academy-aging-analysis'],
  'financial-consulting': ['year-end-adjusting-entries-audit-ready', 'academy-financial-statements-review', 'academy-related-parties', 'academy-accounting-treatment-fixed-assets'],
  'business-analysis': ['process-mining-audit-p2p-o2c', 'academy-inventory-valuation', 'ai-inventory-demand-forecasting-erp', 'academy-period-cut-off'],
  'claude-team': ['ai-prompts-for-accountants-auditors', 'ai-financial-data-privacy-egypt-saudi', 'ai-roadmap-finance-function-cfo', 'auditing-ai-systems-governance-frameworks', 'ai-in-accounting-guide-2026'],
  egypt: ['egypt-tax-problems-legal-solutions', 'egypt-new-tax-laws-2025-2026', 'egypt-tax-disputes-objection-appeal', 'egypt-tax-inspection-readiness', 'egypt-vat-return-odoo', 'egypt-eta-einvoicing-odoo-mistakes', 'egypt-e-receipt-b2c', 'academy-egypt-tax-compliance', 'academy-tax-file-readiness'],
  'saudi-arabia': ['saudi-zakat-tax-problems-legal-solutions', 'saudi-new-laws-2025-2026-companies', 'saudi-zatca-objection-appeal-gstc', 'saudi-zatca-penalties-audit-readiness', 'zatca-phase-two-odoo-checklist', 'zakat-vs-corporate-income-tax-saudi', 'academy-zakat', 'academy-local-content', 'academy-saudi-tax-compliance'],
  industries: ['academy-manufacturing-quality', 'academy-pos-sales', 'academy-inventory-valuation', 'ai-inventory-demand-forecasting-erp', 'academy-odoo-best-practice'],
  intelligence: ['agents-draft-people-approve', 'continuous-auditing-ai-vs-traditional-audit', 'full-population-testing-ai-vs-sampling', 'ai-audit-trail-zero-hallucination', 'connect-ai-to-odoo-continuous-audit', 'auditing-ai-systems-governance-frameworks']
};

function guidesBlock(ctx, key) {
  const posts = (ctx.c.blog && ctx.c.blog.posts) || [];
  const items = (GUIDES[key] || []).map((slug) => posts.find((p) => p.slug === slug)).filter(Boolean);
  if (!items.length) return '';
  return `<section class="section" aria-labelledby="guides-title">
  <div class="container">
    <div class="section-head"><h2 id="guides-title">${t(ctx.c.ui.guidesTitle)}</h2></div>
    <ul class="grid grid-3 guide-links">${items.map((p) => `<li><a href="${url(ctx, `blog/${p.slug}/`)}">${t(p.title)}</a></li>`).join('')}</ul>
  </div>
</section>`;
}

module.exports = { guidesBlock, GUIDES };
