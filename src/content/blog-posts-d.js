// Blog posts batch D: Odoo 20 upgrade planning (from 17, 18 and 19) and Odoo 20 inventory valuation changes.
// Odoo 20 claims come only from Odoo's official Odoo 20 release notes and the Odoo 20.0 documentation on odoo.com;
// support and upgrade policy statements come from the Odoo 20.0 documentation (see each post's sources). Updated 2026-11-30.
// Same rules as blog.en.js / blog.ar.js: no client amounts, no long dashes, methodology or MFT practice only.
module.exports = {
  en: [
    {
      slug: 'odoo-20-upgrade-plan-17-18-19',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing version steps rising to the target release, marked with a flag in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-11-14',
      updated: '2026-11-30',
      title: 'Should you upgrade to Odoo 20? A plan for companies on 17, 18 and 19',
      metaTitle: 'Upgrade to Odoo 20 from 17, 18 or 19: A Finance Plan',
      dek: 'The right timing depends on the version you run today. The right test plan depends on the finance team, not the release notes.',
      description: 'When to upgrade to Odoo 20 from 17, 18 or 19: support dates, what changes, a finance-first checklist with tie-outs, e-invoicing tests and a parallel close.',
      keywords: [
        'upgrade to Odoo 20',
        'Odoo 20 upgrade plan',
        'Odoo 17 end of support',
        'Odoo upgrade checklist finance',
        'Odoo 17 to Odoo 20 upgrade',
        'Odoo supported versions'
      ],
      about: ['Odoo 20', 'Odoo upgrade', 'Odoo support policy', 'Trial balance', 'ZATCA e-invoicing', 'Egyptian Tax Authority (ETA)'],
      answer: 'Whether to upgrade to Odoo 20 depends on your version. Odoo’s documentation lists end of standard support for 17.0 in September 2026, so companies on 17 should plan now; 18.0 is planned to September 2027, so upgrade within the next year; 19.0 runs to September 2028, so upgrade when an Odoo 20 change pays for itself. In every case, tie out the ledger, taxes and e-invoicing before go-live.',
      takeaways: [
        'Odoo 17.0 reached its end of standard support in September 2026, and security updates are provided only during standard support.',
        'Odoo’s policy allows an upgrade from any version to a major version still in standard support, so 17 to 20 in one step is permitted; it raises the testing burden.',
        'Custom modules block an upgrade until they are ported to the target version, so start code work in parallel with the first test database.',
        'Tie out the trial balance, open items and tax reports before and after, and close one month in parallel.',
        'Re-test ETA or ZATCA e-invoicing in the authority’s sandbox or pre-production environment before go-live.'
      ],
      body: [
        { p: 'Should you upgrade to Odoo 20? Odoo 20 was released in September 2026, and the first question finance teams ask is not about features but about timing: do we have to move, and when? The honest answer depends on which version you run today, how much custom code sits on top of it, and whether your e-invoicing integration is stable. This article sets out the decision and the finance-first test plan we use, written for the finance lead who will sign off the result.' },
        { p: 'An Odoo upgrade is the migration of a database and its custom modules from one major version to a later one, carried out on a test copy first and then on production. Support dates and upgrade rules below come from Odoo’s Odoo 20.0 documentation; feature changes come from the official Odoo 20 release notes.' },
        { h2: 'How long is each Odoo version supported?' },
        { p: 'Odoo supports each major version with standard support for three years after release. Odoo’s 20.0 documentation on standard and extended support lists the dates below and adds that security updates are provided only during standard support.' },
        { table: {
          caption: 'End of standard support by Odoo version and the decision it implies (support dates from Odoo’s 20.0 documentation, November 2026)',
          head: ['Current version', 'End of standard support', 'Recommended decision'],
          rows: [
            ['17.0', 'September 2026 (ended)', 'Plan the upgrade now; target Odoo 20 for the longest support horizon'],
            ['18.0', 'September 2027 (planned)', 'Upgrade within the next twelve months, outside the year-end close'],
            ['19.0', 'September 2028 (planned)', 'Upgrade when a specific Odoo 20 change pays for itself'],
            ['20.0', 'September 2029 (planned)', 'Target version']
          ]
        } },
        { p: 'After standard support, Odoo offers paid extended support only on Odoo.sh (for a limited number of versions) and on-premise, with fixes only where technically feasible. Odoo Online databases follow their own upgrade cycle, so check the rules on the same page for your hosting type.' },
        { h2: 'What should a company on Odoo 17 do?' },
        { p: 'A company on Odoo 17 should plan the upgrade now. Running a finance system outside standard support means security updates and standard fixes are no longer something you can count on. That does not mean upgrading next week. It means choosing a target version, booking a test window away from the year-end close, and freezing non-essential customisation so the scope stops moving.' },
        { p: 'For most companies on 17, the target will be Odoo 20 rather than 18 or 19, because it buys support to September 2029 and avoids a second project within a year. If your financial year ends in December, a cut-over before the year-end close is rarely wise; a cut-over after the audit of the closed year usually is.' },
        { h2: 'What about Odoo 18 and Odoo 19?' },
        { p: 'On 18, aim to upgrade within the next twelve months. Standard support is planned to September 2027, which leaves time for a calm project but not for a delay that pushes the work into the next year-end. On 19, there is no deadline pressure until 2028. Upgrade when a specific Odoo 20 change pays for itself, such as the inventory valuation closing accruals or the bank transaction rule, not because a new number exists.' },
        { p: 'One detail matters on 19. The Odoo 20 release notes tag some items as already available in intermediate online releases such as 19.2 or 19.3. A 19.0 database on Odoo.sh or on-premise receives those with 20, so include them in your test list.' },
        { h2: 'Can you upgrade from Odoo 17 directly to Odoo 20?' },
        { p: 'Yes. Odoo’s support documentation says you can upgrade from any version to any major version still under standard support, or to one that reached the end of standard support less than six months ago. A 17 to 20 jump is therefore within policy. It saves calendar time, but it raises testing risk: data passes through several migration steps at once, and any difference you find is harder to attribute to a single change. If you skip versions, budget more testing, not less.' },
        { p: 'Custom modules are the main constraint. Odoo’s upgrade documentation says a database with custom modules cannot be upgraded until a version of those modules is available for the target version, and recommends requesting an upgraded test database while porting the code in parallel.' },
        { h2: 'What changes between Odoo 17, 18, 19 and 20 that affects finance?' },
        { p: 'For a company coming from 17, 18 or 19.0, the following Odoo 20 changes alter how numbers are produced or controlled. Each one needs a test, not only a training note.' },
        { table: {
          caption: 'Odoo 20 changes that affect finance when upgrading from 17, 18 or 19.0 (from Odoo’s release notes and 20.0 documentation)',
          head: ['Area', 'Change in Odoo 20', 'What to do in the upgrade'],
          rows: [
            ['Bank', 'Journal entries impacting bank accounts must originate from bank transactions', 'Map every manual bank entry type and agree its new route before cut-over'],
            ['Payables', 'Red and yellow duplicate warnings; bill payment through a PISP interface', 'Test warnings on known duplicates; decide who may initiate payments'],
            ['Inventory valuation', 'Accruals from the valuation closing report; retroactive delivery value when cost changes after delivery', 'Compare COGS for a closed month before and after'],
            ['Access rights', 'Odoo 20.0 security documentation describes access rights (ir.access) carrying their own domain, replacing separate record rules (introduced in online release 19.4)', 'Re-test segregation of duties and any custom security rules'],
            ['AI', 'All AI features need IAP credits; topics renamed skills', 'Decide which AI features are switched on and who approves output'],
            ['Localization', 'ZATCA flow inside the Send wizard and document-level rounding; ETA unit codes, VAT return and withholding reports updated', 'Re-test e-invoicing and rebuild the last filed tax return']
          ]
        } },
        { p: 'The finance detail behind each row is in [[blog/odoo-20-whats-new-for-finance-teams/|what’s new in Odoo 20 for finance teams]] and [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]].' },
        { h2: 'What is the Odoo 20 upgrade checklist for finance?' },
        { p: 'Most upgrade tests check that screens open and buttons work. A finance-first upgrade checklist checks that the numbers did not move. We run it on an upgraded test database in this order:' },
        { ol: [
          'Freeze scope: list custom modules and decide for each to migrate, replace with a standard feature, or retire. Odoo’s guide to upgrading a customised database starts with the same step.',
          'Request an upgraded test database; Odoo’s documentation says there is no limit to the number of test databases you can request.',
          'Trial balance tie-out: print the trial balance at the same date before and after, by account, and explain every difference to zero.',
          'Open items tie-out: compare open receivables, open payables and unreconciled bank lines, by partner and document.',
          'Taxes: confirm every tax, tax grid and fiscal position survived, then rebuild the last filed VAT return from the upgraded database and compare, as in [[blog/egypt-vat-return-odoo/|preparing the Egyptian VAT return in Odoo]].',
          'E-invoicing: re-test ETA or ZATCA in the authority’s sandbox or pre-production environment, including credit notes and rejected documents; see the [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist]].',
          'Bank: re-run the processes that used manual bank entries and prove the replacement route works.',
          'Access rights: compare roles, approval limits and [[blog/segregation-of-duties-odoo/|segregation of duties]] before and after.',
          'Parallel close: close one recent month in the test database and compare the statements with the approved ones.',
          'Request a fresh test database shortly before production if the project ran for weeks, so production uses current upgrade scripts.'
        ] },
        { quote: 'An upgrade is finished when the trial balance agrees, not when the login screen loads.' },
        { h2: 'Why run a parallel close of one month?' },
        { p: 'A parallel close exercises everything at once: reconciliations, accruals, depreciation, inventory valuation, tax and reporting. We close one recent month in the upgraded test database, following the same [[blog/month-end-close-checklist-odoo/|month-end close checklist]] the team uses in production, and compare the financial statements with the ones already approved. Differences found here cost an afternoon. Differences found after go-live cost a restatement.' },
        { h2: 'How should cut-over and rollback work?' },
        { p: 'Pick a cut-over date right after a month is closed and locked, never in the middle of a period. Freeze posting, take a final backup, run the production upgrade, then repeat the trial balance and open items tie-out on the live result before users return. On Odoo.sh, Odoo’s documentation describes testing the upgrade on a staging branch before production; on-premise, the upgrade can be requested through the command line or the upgrade.odoo.com form.' },
        { p: 'Agree the rollback rule in advance: who decides, by when, and what triggers it. If the tie-out fails and cannot be explained within the agreed window, restore the backup and try again rather than fixing the ledger by hand under pressure.' },
        { h2: 'What mistakes do we see in Odoo upgrades?' },
        { ul: [
          'Treating the upgrade as an IT task, so finance sees the result only on the first day of live posting.',
          'Testing on an old test database and going live weeks later without a fresh one.',
          'Porting every custom module by default instead of retiring those that Odoo 20 now covers.',
          'Cutting over in the middle of a period, which makes the before and after tie-out impossible.',
          'Forgetting that changed access-rights logic can silently widen or narrow what users see.'
        ] },
        { h2: 'Who should own the Odoo 20 upgrade decision?' },
        { p: 'The finance lead, with IT and the implementation partner in support. The people who will defend the numbers to auditors should be the ones who accept them. Our [[services/odoo-erp/|Odoo ERP team]] starts every upgrade with the tie-out templates above.' }
      ],
      faq: [
        { q: 'Is Odoo 17 still supported after September 2026?', a: 'Odoo’s 20.0 documentation lists the end of standard support for 17.0 as September 2026. Paid extended support may be available on Odoo.sh for some versions and on-premise, but security updates are provided only during standard support, so companies on 17 should plan their upgrade now.' },
        { q: 'Can we upgrade from Odoo 17 directly to Odoo 20?', a: 'Yes. Odoo’s policy allows an upgrade from any version to a major version still under standard support. Skipping versions raises testing risk, so plan more testing of the ledger, taxes, access rights and custom modules.' },
        { q: 'How long does an Odoo upgrade take?', a: 'It depends mainly on custom modules, data volume and how many test cycles are needed before the tie-outs agree. Plan at least one full test cycle and one parallel month-end close before production, and avoid the year-end close window.' },
        { q: 'Do we need to re-test ETA or ZATCA e-invoicing after upgrading?', a: 'Yes. Odoo 20 changes both localizations, including the ZATCA Send wizard flow, document-level rounding and ETA unit codes. Re-test in the authority’s sandbox or pre-production environment, including credit notes and rejections, before going live.' },
        { q: 'What happens to custom modules when upgrading to Odoo 20?', a: 'Odoo’s documentation says a database with custom modules cannot be upgraded until those modules are available for the target version. Review each module first: many can be retired if Odoo 20 now covers the need, which reduces both cost and risk.' }
      ],
      sources: [
        { label: 'Odoo 20.0 documentation, "Standard and extended support"', url: 'https://www.odoo.com/documentation/20.0/administration/supported_versions.html' },
        { label: 'Odoo 20.0 documentation, "Upgrade"', url: 'https://www.odoo.com/documentation/20.0/administration/upgrade.html' },
        { label: 'Odoo 20.0 documentation, "Upgrade a customized database"', url: 'https://www.odoo.com/documentation/20.0/developer/howtos/upgrade_custom_db.html' },
        { label: 'Odoo, "Odoo 20 Release Notes" (official release notes, September 2026)', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'Odoo 20.0 documentation, "Security in Odoo" (access rights)', url: 'https://www.odoo.com/documentation/20.0/developer/reference/backend/security.html' }
      ]
    },
    {
      slug: 'odoo-20-inventory-valuation-changes',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing stock on warehouse racks with one item revalued in cyan and a valuation trend above.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-22',
      updated: '2026-11-30',
      title: 'Odoo 20 inventory valuation changes: what they mean for COGS and margin',
      metaTitle: 'Odoo 20 Inventory Valuation Changes: COGS and Margin',
      dek: 'Several Odoo 20 changes touch the line between inventory and cost of goods sold. Each one helps, and each one needs a control around it.',
      description: 'Odoo 20 inventory valuation changes and their effect on COGS and margin: closing accruals, retroactive costs, landed costs, aging, past-date stock and controls.',
      keywords: [
        'Odoo 20 inventory valuation',
        'Odoo inventory valuation closing report',
        'Odoo retroactive COGS landed cost',
        'Odoo stock aging report',
        'inventory valuation month-end controls',
        'stock valuation to general ledger reconciliation'
      ],
      about: ['Odoo 20', 'Inventory valuation', 'Cost of goods sold', 'Landed costs', 'IAS 2 Inventories'],
      answer: 'According to Odoo’s official Odoo 20 release notes, inventory valuation accruals can be made from the valuation closing report and post directly to the inventory valuation account, a delivery’s value updates retroactively when cost changes after delivery, landed costs can target individual products, and stock can be reported at a past date with a new aging report. Margins become more accurate, so cost changes and period locks need tighter control.',
      takeaways: [
        'Under perpetual valuation, closing accruals now post to the inventory valuation account rather than through the stock variation account.',
        'A cost change after delivery, such as a landed cost, now flows retroactively to the delivery value, so a late change can move margin on goods already sold.',
        'Landed costs per product, inventory at a past date and the stock aging report shorten month-end and audit evidence work.',
        'Lock reported periods, restrict who changes costs, and reconcile the valuation report to the general ledger every month.'
      ],
      body: [
        { p: 'Odoo 20 inventory valuation changes sit exactly on the line between inventory and cost of goods sold, which is where gross margin is won or lost on paper. Inventory valuation is the process of assigning a cost to the stock you hold and to the stock you sell, so that the balance sheet and COGS are both measured correctly. The selling price is rarely in dispute; the cost behind it often is.' },
        { p: 'This article goes through the valuation changes in Odoo’s official Odoo 20 release notes from a finance point of view, then sets out the controls we put around them. It assumes you know the costing methods themselves; if not, start with [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO valuation in Odoo]].' },
        { h2: 'What changed in Odoo 20 inventory valuation?' },
        { p: 'Odoo 20 changes inventory valuation in six ways that matter to finance. The table pairs each with its effect on the statements and the control it needs.' },
        { table: {
          caption: 'Odoo 20 inventory valuation changes from the official release notes, their effect, and the control each needs',
          head: ['Odoo 20 change', 'Effect on the statements', 'Control'],
          rows: [
            ['Accruals from the inventory valuation closing report post to the inventory valuation account, not the stock variation account', 'Shorter path from closing adjustment to the balance sheet line; fewer intermediate balances', 'Closing accruals reviewed and approved before the period lock'],
            ['Delivery value (and invoice cost under perpetual accounting) updated retroactively when cost changes after delivery', 'COGS on goods already delivered follows the corrected cost', 'Period lock; cost changes after the lock go through the open period'],
            ['Landed costs on individual products of a transfer', 'More precise unit cost and product margin on mixed receipts', 'Documented allocation basis and approver'],
            ['Valuation Adjustments menu (debug mode) listing product cost adjustments and their valuation impact', 'A single list of cost adjustments for review', 'Monthly review of the list by someone who did not post the adjustments'],
            ['Inventory at a past date through a date picker in the stock report; a stock aging report from the Moves Analysis pivot', 'Faster evidence for balance sheet date quantities and slow-moving stock', 'Report saved in the month-end and year-end file'],
            ['Stock on hand and accounting valuation managed without the Inventory app', 'Valuation possible for companies without warehouse operations', 'Same reconciliation to the ledger as full inventory users']
          ]
        } },
        { h2: 'How does the Odoo 20 valuation closing report change month end?' },
        { p: 'The closing report becomes the place where valuation accruals are made. According to the release notes, accrual entries that impact inventory valuation can be made directly from the inventory valuation closing report, covering bills to receive, billed not received, invoices to be issued and invoiced not delivered, and the entry hits the inventory valuation account rather than passing through the stock variation account.' },
        { p: 'In practice this shortens the path from a closing adjustment to the balance sheet line it affects and leaves fewer intermediate balances to clear. It works only if the team knows the new route and stops reaching for the old one, so update the inventory section of your [[blog/month-end-close-checklist-odoo/|month-end close checklist]] before the first close on Odoo 20.' },
        { h2: 'How does retroactive costing in Odoo 20 affect COGS and margin?' },
        { p: 'Retroactive costing means a cost change after delivery now reaches goods already sold. The release notes say that when a product’s cost changes after delivery, for example through a landed cost, the delivery’s value, and under perpetual accounting the invoice cost, is updated retroactively. Think of a receipt valued at a provisional cost, goods delivered to a customer, and the freight or customs invoice arriving later.' },
        { p: 'For margin reporting this is better: margin reflects what the goods actually cost. For the close it is a new risk: a cost change made after a month is reported can move COGS for goods that left the warehouse in that month. That is why the period lock matters more, not less. Test the exact journal entries on a copy of your data before relying on them, because the behaviour depends on your valuation settings.' },
        { h2: 'What is new for landed costs in Odoo 20?' },
        { p: 'Landed costs can now be added to individual products of a transfer. When one container holds several products and the freight or customs relates only to some of them, you no longer have to spread the charge across everything received. Unit costs, and therefore margins by product, become more precise. The control question is who decides the allocation and where the supporting document is kept; pair it with [[blog/three-way-match-purchase-controls/|three-way match purchase controls]] so the landed cost bill is matched like any other.' },
        { h2: 'Which Odoo 20 reports help at month end and in the audit?' },
        { p: 'Two reports shorten the evidence work. The release notes add a date picker to the stock report that keeps your filters and accepts a precise timestamp, so you can show inventory at a past date, and a stock aging report accessed from the Moves Analysis pivot view.' },
        { p: 'Inventory at a past date answers the question auditors ask every year: what did you hold at the balance sheet date? Stock aging shows which items have not moved, the starting point for a slow-moving and obsolete stock review. IAS 2 Inventories requires inventories to be measured at the lower of cost and net realisable value, so aging is evidence for that judgement, not the judgement itself. The year-end entries that follow are covered in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries that are audit-ready]].' },
        { h2: 'What else changed for stock and valuation?' },
        { ul: [
          'Stock on hand and accounting valuation can be managed without the Inventory app, which suits companies that hold some stock but do not run full warehouse operations.',
          'Suggested reordering rules propose minimum and maximum quantities from demand history, desired minimum days of coverage and order frequency. They affect how much cash sits in stock, so treat suggestions as proposals to approve.',
          'In intercompany flows, the release notes say valuation costs of transferred products are properly transferred between companies, which matters for groups moving stock between legal entities.',
          'The Valuation Adjustments menu, available in debug mode, lists product cost adjustments and their impact on valuation.'
        ] },
        { p: 'The release notes do not set out edition availability feature by feature, so confirm what your edition and hosting include before you design a process around a specific report.' },
        { quote: 'A more accurate cost is only useful if nobody can change it after the month is reported.' },
        { h2: 'How do you close inventory valuation in Odoo 20 each month?' },
        { ol: [
          'Confirm all receipts and deliveries up to the period end date are validated.',
          'Post landed cost bills received for the period and allocate them to the right products, with the allocation basis attached.',
          'Run the inventory valuation closing report and post the accruals for bills to receive, billed not received, invoices to be issued and invoiced not delivered.',
          'Review the Valuation Adjustments list for cost changes in the period and confirm each has an approver.',
          'Reconcile the stock valuation report to the inventory valuation account in the general ledger and explain every difference.',
          'Save inventory at the period end date and the aging report to the month-end file.',
          'Lock the period; any later cost change goes through a documented adjustment in the open period.'
        ] },
        { h2: 'Which controls should go around these changes?' },
        { ul: [
          'Period lock: lock each period once reported, so a retroactive cost change cannot silently alter COGS in a closed month.',
          'Who can change costs: restrict product cost changes, landed cost allocations and valuation accruals to named roles, separate from the people who receive goods, in line with [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
          'Valuation to ledger reconciliation: reconcile the valuation report to the general ledger every month before the lock, not only at year end.'
        ] },
        { h2: 'What mistakes do we see in inventory valuation?' },
        { ul: [
          'Posting late freight or customs bills into a closed month and discovering the margin change in the audit.',
          'Spreading a landed cost across a whole receipt when it relates to one product.',
          'Reconciling valuation to the ledger only at year end, when differences are months old.',
          'Accepting suggested reordering quantities without a cash or obsolescence review.'
        ] },
        { h2: 'Should these changes drive your upgrade?' },
        { p: 'If inventory is material to your balance sheet and margin is a board-level number, they are a fair reason to plan the move, as set out in [[blog/odoo-20-upgrade-plan-17-18-19/|our Odoo 20 upgrade plan]]. Test them on a copy of your own data first and compare COGS for a closed month before and after. When our [[services/financial-consulting/|financial consulting team]] reviews a client’s margins, that comparison is the evidence we want before any margin report is trusted.' }
      ],
      faq: [
        { q: 'Does Odoo 20 change COGS on goods already delivered?', a: 'According to the Odoo 20 release notes, when a product’s cost changes after delivery, for example through a landed cost, the delivery’s value and, under perpetual accounting, the invoice cost are updated retroactively. Lock reported periods so such changes do not alter closed months without a documented adjustment.' },
        { q: 'Can landed costs be assigned to only some products in a receipt?', a: 'Yes. The Odoo 20 release notes add landed costs on individual products of a transfer, instead of spreading the charge across everything received. Keep the allocation basis and the approval with the landed cost record.' },
        { q: 'How do I see inventory value at a past date in Odoo 20?', a: 'The release notes add a date picker in the stock report that keeps your filters and accepts a precise timestamp. Save the result at each period end date in the close file so it is available for the auditor.' },
        { q: 'How do we confirm inventory valuation is correct at month end?', a: 'Reconcile the stock valuation report to the inventory valuation account in the general ledger, explain every difference, review the cost adjustments for the period, and only then lock the period.' },
        { q: 'Does the stock aging report decide inventory write-downs?', a: 'No. The aging report shows which items have not moved, but IAS 2 requires inventory at the lower of cost and net realisable value, which needs judgement on expected selling prices and costs to sell. Use aging as evidence for that review, then record the conclusion.' }
      ],
      sources: [
        { label: 'Odoo, "Odoo 20 Release Notes" (official release notes, September 2026)', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'Odoo 20.0 documentation, "Inventory valuation" (Accounting)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/inventory_valuation.html' },
        { label: 'Odoo 20.0 documentation, "Landed costs"', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
        { label: 'IFRS Foundation, "IAS 2 Inventories"', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' }
      ]
    }
  ],
  ar: [
    {
      slug: 'odoo-20-upgrade-plan-17-18-19',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر درجات إصدارات تصعد نحو الإصدار المستهدف، وعليه علم باللون السماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-11-14',
      updated: '2026-11-30',
      title: 'هل ترقّي إلى {lat}Odoo 20{/lat}؟ خطة للشركات على الإصدارات {lat}17{/lat} و{lat}18{/lat} و{lat}19{/lat}',
      metaTitle: 'الترقية إلى Odoo 20 من 17 و18 و19: خطة الإدارة المالية',
      dek: 'التوقيت الصحيح يعتمد على الإصدار الذي تعمل عليه اليوم. وخطة الاختبار الصحيحة يحددها الفريق المالي، لا ملاحظات الإصدار.',
      description: 'متى تكون الترقية إلى Odoo 20 من الإصدار 17 أو 18 أو 19: مواعيد الدعم، وما الذي يتغير، وقائمة ترقية تبدأ بالمالية: مطابقة الأرصدة واختبار الفوترة الإلكترونية وإقفال موازٍ.',
      keywords: [
        'الترقية إلى أودو 20',
        'ترقية Odoo 17 إلى Odoo 20',
        'انتهاء دعم أودو 17',
        'خطة ترقية أودو',
        'قائمة فحص ترقية Odoo',
        'الإصدارات المدعومة من أودو'
      ],
      about: ['{lat}Odoo 20{/lat}', 'ترقية {lat}Odoo{/lat}', 'سياسة الدعم في {lat}Odoo{/lat}', 'ميزان المراجعة', 'الفوترة الإلكترونية لدى {lat}ZATCA{/lat}', 'مصلحة الضرائب المصرية ({lat}ETA{/lat})'],
      answer: 'قرار الترقية إلى {lat}Odoo 20{/lat} يعتمد على إصدارك. فوثائق {lat}Odoo{/lat} تذكر انتهاء الدعم القياسي للإصدار {lat}17.0{/lat} في سبتمبر {lat}2026{/lat}، فخطط الآن؛ والإصدار {lat}18.0{/lat} مخطط حتى سبتمبر {lat}2027{/lat}، فرقِّ خلال العام المقبل؛ و{lat}19.0{/lat} حتى سبتمبر {lat}2028{/lat}، فرقِّ حين يغطي تغيير محدد تكلفته. وفي كل الحالات طابق الدفاتر والضرائب والفوترة الإلكترونية قبل التشغيل.',
      takeaways: [
        'انتهى الدعم القياسي لـ{lat}Odoo 17.0{/lat} في سبتمبر {lat}2026{/lat}، والتحديثات الأمنية لا تُقدَّم إلا خلال الدعم القياسي.',
        'تسمح سياسة {lat}Odoo{/lat} بالترقية من أي إصدار إلى إصدار رئيسي ما زال في الدعم القياسي، فالانتقال من {lat}17{/lat} إلى {lat}20{/lat} مسموح، لكنه يرفع عبء الاختبار.',
        'الحزم المخصصة تمنع الترقية حتى تُنقل إلى الإصدار المستهدف، فابدأ العمل البرمجي بالتوازي مع أول قاعدة اختبار.',
        'طابق ميزان المراجعة والأرصدة المفتوحة والتقارير الضريبية قبل الترقية وبعدها، وأقفل شهرًا واحدًا بالتوازي.',
        'أعد اختبار الفوترة الإلكترونية لدى {lat}ETA{/lat} أو {lat}ZATCA{/lat} في البيئة التجريبية للجهة قبل التشغيل.'
      ],
      body: [
        { p: 'هل ترقّي إلى {lat}Odoo 20{/lat}؟ صدر {lat}Odoo 20{/lat} في سبتمبر {lat}2026{/lat}، وأول سؤال تطرحه الفرق المالية ليس عن الميزات بل عن التوقيت: هل يجب أن ننتقل، ومتى؟ والإجابة الأمينة تعتمد على الإصدار الذي تعمل عليه اليوم، وحجم الشيفرة المخصصة فوقه، واستقرار ربط الفوترة الإلكترونية. يعرض هذا المقال القرار وخطة الاختبار التي نستخدمها، مكتوبة للمدير المالي الذي سيوقّع على النتيجة.' },
        { p: 'ترقية {lat}Odoo{/lat} هي نقل قاعدة البيانات وحزمها المخصصة من إصدار رئيسي إلى إصدار أحدث، على نسخة اختبار أولًا ثم على الإنتاج. مواعيد الدعم وقواعد الترقية هنا من وثائق {lat}Odoo 20.0{/lat}، وتغييرات الميزات من ملاحظات إصدار {lat}Odoo 20{/lat} الرسمية.' },
        { h2: 'كم مدة دعم كل إصدار من {lat}Odoo{/lat}؟' },
        { p: 'تدعم {lat}Odoo{/lat} كل إصدار رئيسي دعمًا قياسيًا لثلاث سنوات بعد صدوره. وتذكر وثائق {lat}Odoo 20.0{/lat} عن الدعم القياسي والممتد المواعيد التالية، وتضيف أن التحديثات الأمنية لا تُقدَّم إلا خلال الدعم القياسي.' },
        { table: {
          caption: 'انتهاء الدعم القياسي حسب إصدار {lat}Odoo{/lat} والقرار المترتب عليه (المواعيد من وثائق {lat}Odoo 20.0{/lat}، نوفمبر {lat}2026{/lat})',
          head: ['الإصدار الحالي', 'انتهاء الدعم القياسي', 'القرار المقترح'],
          rows: [
            ['{lat}17.0{/lat}', 'سبتمبر {lat}2026{/lat} (انتهى)', 'خطط للترقية الآن، واستهدف {lat}Odoo 20{/lat} لأطول أفق دعم'],
            ['{lat}18.0{/lat}', 'سبتمبر {lat}2027{/lat} (مخطط)', 'رقِّ خلال الاثني عشر شهرًا المقبلة، بعيدًا عن إقفال نهاية السنة'],
            ['{lat}19.0{/lat}', 'سبتمبر {lat}2028{/lat} (مخطط)', 'رقِّ حين يغطي تغيير محدد في {lat}Odoo 20{/lat} تكلفته'],
            ['{lat}20.0{/lat}', 'سبتمبر {lat}2029{/lat} (مخطط)', 'الإصدار المستهدف']
          ]
        } },
        { p: 'بعد الدعم القياسي تعرض {lat}Odoo{/lat} دعمًا ممتدًا مدفوعًا على {lat}Odoo.sh{/lat} (لعدد محدود من الإصدارات) وعلى الخوادم الخاصة فقط، مع إصلاحات حيث يكون ذلك ممكنًا فنيًا. أما قواعد بيانات {lat}Odoo Online{/lat} فلها دورة ترقية خاصة، فراجع القواعد في الصفحة نفسها لنوع استضافتك.' },
        { h2: 'ماذا تفعل شركة تعمل على {lat}Odoo 17{/lat}؟' },
        { p: 'الشركة على {lat}Odoo 17{/lat} يجب أن تخطط للترقية الآن. فتشغيل نظام مالي خارج الدعم القياسي يعني أن التحديثات الأمنية والإصلاحات القياسية لم تعد مضمونة. وهذا لا يعني الترقية الأسبوع المقبل، بل اختيار الإصدار المستهدف، وحجز نافذة اختبار بعيدًا عن إقفال نهاية السنة، وتجميد التخصيصات غير الضرورية حتى يتوقف النطاق عن الحركة.' },
        { p: 'ولأغلب الشركات على {lat}17{/lat} سيكون الهدف {lat}Odoo 20{/lat} لا {lat}18{/lat} أو {lat}19{/lat}، لأنه يمنح دعمًا حتى سبتمبر {lat}2029{/lat} ويجنّب مشروعًا ثانيًا خلال عام. وإن كانت سنتك المالية تنتهي في ديسمبر، فالتحويل قبل إقفال نهاية السنة نادرًا ما يكون حكيمًا، أما التحويل بعد مراجعة السنة المقفلة فغالبًا ما يكون كذلك.' },
        { h2: 'وماذا عن {lat}Odoo 18{/lat} و{lat}Odoo 19{/lat}؟' },
        { p: 'على {lat}18{/lat}، استهدف الترقية خلال الاثني عشر شهرًا المقبلة. الدعم القياسي مخطط حتى سبتمبر {lat}2027{/lat}، ما يترك وقتًا لمشروع هادئ لا لتأجيل يدفع العمل إلى نهاية السنة التالية. وعلى {lat}19{/lat} لا ضغط زمني قبل {lat}2028{/lat}. رقِّ حين يغطي تغيير محدد في {lat}Odoo 20{/lat} تكلفته، مثل قيود استحقاق إقفال التقييم أو قاعدة معاملات البنك، لا لمجرد وجود رقم جديد.' },
        { p: 'وتفصيل يهم على {lat}19{/lat}: تعلِّم ملاحظات إصدار {lat}Odoo 20{/lat} بعض البنود بأنها متاحة منذ إصدارات وسيطة على الإنترنت مثل {lat}19.2{/lat} أو {lat}19.3{/lat}. وقاعدة بيانات على {lat}19.0{/lat} مستضافة على {lat}Odoo.sh{/lat} أو خادم خاص تصلها هذه البنود مع {lat}20{/lat}، فأدرجها في قائمة الاختبار.' },
        { h2: 'هل يمكن الترقية من {lat}Odoo 17{/lat} مباشرة إلى {lat}Odoo 20{/lat}؟' },
        { p: 'نعم. تقول وثائق الدعم في {lat}Odoo{/lat} إنك تستطيع الترقية من أي إصدار إلى أي إصدار رئيسي ما زال في الدعم القياسي، أو انتهى دعمه القياسي منذ أقل من ستة أشهر. فالانتقال من {lat}17{/lat} إلى {lat}20{/lat} ضمن السياسة. وهو يوفر وقتًا، لكنه يرفع خطر الاختبار: تمر البيانات بعدة خطوات ترحيل دفعة واحدة، ويصعب ردّ أي فرق إلى تغيير بعينه. فإن تخطيت إصدارات، فخصص اختبارًا أكثر لا أقل.' },
        { p: 'والحزم المخصصة هي القيد الأكبر. تقول وثائق الترقية إن قاعدة بيانات فيها حزم مخصصة لا يمكن ترقيتها حتى تتوفر نسخة من هذه الحزم للإصدار المستهدف، وتوصي بطلب قاعدة اختبار مرقّاة مع نقل الشيفرة بالتوازي.' },
        { h2: 'ما الذي يتغير بين {lat}Odoo 17{/lat} و{lat}18{/lat} و{lat}19{/lat} و{lat}20{/lat} ويمس المالية؟' },
        { p: 'للشركة القادمة من {lat}17{/lat} أو {lat}18{/lat} أو {lat}19.0{/lat}، تغيّر تغييرات {lat}Odoo 20{/lat} التالية طريقة إنتاج الأرقام أو ضبطها. وكل منها يحتاج اختبارًا لا ملاحظة تدريب فقط.' },
        { table: {
          caption: 'تغييرات {lat}Odoo 20{/lat} التي تمس المالية عند الترقية من {lat}17{/lat} أو {lat}18{/lat} أو {lat}19.0{/lat} (من ملاحظات الإصدار ووثائق {lat}Odoo 20.0{/lat})',
          head: ['المنطقة', 'التغيير في {lat}Odoo 20{/lat}', 'ما تفعله في الترقية'],
          rows: [
            ['البنك', 'قيود حسابات البنك يجب أن تنشأ من معاملات بنكية', 'حصر كل نوع من القيود البنكية اليدوية والاتفاق على مساره الجديد قبل التحويل'],
            ['الموردون', 'تحذيرات تكرار حمراء وصفراء؛ وسداد الفواتير عبر واجهة {lat}PISP{/lat}', 'اختبار التحذيرات على فواتير مكررة معروفة، وتحديد من يطلق المدفوعات'],
            ['تقييم المخزون', 'قيود استحقاق من تقرير إقفال التقييم؛ وتحديث قيمة التسليم بأثر رجعي إذا تغيّرت التكلفة بعده', 'مقارنة تكلفة المبيعات لشهر مقفل قبل الترقية وبعدها'],
            ['الصلاحيات', 'تصف وثائق الأمان في {lat}Odoo 20.0{/lat} حقوق وصول ({lat}ir.access{/lat}) تحمل نطاقها الخاص بدل قواعد السجلات المنفصلة (بدأ ذلك في الإصدار الإلكتروني {lat}19.4{/lat})', 'إعادة اختبار الفصل بين المهام وأي قواعد أمان مخصصة'],
            ['الذكاء الاصطناعي', 'كل الميزات تحتاج رصيد {lat}IAP{/lat}؛ وتغيّر اسم المواضيع إلى مهارات', 'تحديد الميزات المفعّلة ومن يعتمد المخرجات'],
            ['التوطين', 'مسار {lat}ZATCA{/lat} داخل معالج الإرسال والتقريب على مستوى المستند؛ وتحديث رموز وحدات {lat}ETA{/lat} وإقرار القيمة المضافة وتقارير الخصم', 'إعادة اختبار الفوترة الإلكترونية وإعادة بناء آخر إقرار ضريبي مقدَّم']
          ]
        } },
        { p: 'التفاصيل المالية خلف كل صف في [[blog/odoo-20-whats-new-for-finance-teams/|مميزات {lat}Odoo 20{/lat} لفرق المالية]] و[[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]].' },
        { h2: 'ما قائمة فحص الترقية إلى {lat}Odoo 20{/lat} للإدارة المالية؟' },
        { p: 'أغلب اختبارات الترقية تتحقق من أن الشاشات تفتح والأزرار تعمل. أما القائمة التي تبدأ بالمالية فتتحقق من أن الأرقام لم تتحرك. ننفّذها على قاعدة اختبار مرقّاة بهذا الترتيب:' },
        { ol: [
          'تجميد النطاق: حصر الحزم المخصصة وتقرير مصير كل منها: نقلها، أو استبدالها بميزة قياسية، أو إيقافها. ودليل {lat}Odoo{/lat} لترقية قاعدة مخصصة يبدأ بالخطوة نفسها.',
          'طلب قاعدة اختبار مرقّاة؛ وتقول وثائق {lat}Odoo{/lat} إنه لا حد لعدد قواعد الاختبار التي يمكن طلبها.',
          'مطابقة ميزان المراجعة: طباعته في التاريخ نفسه قبل الترقية وبعدها، حسابًا بحساب، وتفسير كل فرق حتى الصفر.',
          'مطابقة الأرصدة المفتوحة: مقارنة الذمم المدينة والدائنة المفتوحة وحركات البنك غير المسوّاة، حسب الشريك والمستند.',
          'الضرائب: التأكد من بقاء كل ضريبة وشبكة ضريبية ووضع ضريبي، ثم إعادة بناء آخر إقرار قيمة مضافة مقدَّم من القاعدة المرقّاة ومقارنته، كما في [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة المصري على {lat}Odoo{/lat}]].',
          'الفوترة الإلكترونية: إعادة اختبار {lat}ETA{/lat} أو {lat}ZATCA{/lat} في البيئة التجريبية للجهة، بما فيها الإشعارات الدائنة والمستندات المرفوضة؛ انظر [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من {lat}ZATCA{/lat}]].',
          'البنك: إعادة تشغيل العمليات التي كانت تستخدم قيودًا بنكية يدوية وإثبات أن المسار البديل يعمل.',
          'الصلاحيات: مقارنة الأدوار وحدود الاعتماد و[[blog/segregation-of-duties-odoo/|الفصل بين المهام]] قبل الترقية وبعدها.',
          'الإقفال الموازي: إقفال شهر حديث في قاعدة الاختبار ومقارنة القوائم المالية بالمعتمدة.',
          'طلب قاعدة اختبار حديثة قبيل الإنتاج إن طال المشروع أسابيع، حتى يعمل الإنتاج بأحدث سكربتات الترقية.'
        ] },
        { quote: 'تنتهي الترقية حين يتطابق ميزان المراجعة، لا حين تظهر شاشة الدخول.' },
        { h2: 'لماذا نُقفل شهرًا واحدًا بالتوازي؟' },
        { p: 'لأن الإقفال يختبر كل شيء دفعة واحدة: التسويات والمستحقات والإهلاك وتقييم المخزون والضرائب والتقارير. نُقفل شهرًا حديثًا في قاعدة الاختبار المرقّاة وفق [[blog/month-end-close-checklist-odoo/|قائمة إقفال نهاية الشهر]] نفسها التي يستخدمها الفريق في الإنتاج، ونقارن القوائم المالية بالمعتمدة. الفروق المكتشفة هنا تكلّف ساعات، والفروق المكتشفة بعد التشغيل تكلّف إعادة عرض.' },
        { h2: 'كيف يتم التحويل وخطة التراجع؟' },
        { p: 'اختر تاريخ التحويل بعد إقفال شهر وقفله مباشرة، لا في منتصف فترة. جمّد الترحيل، وخذ نسخة احتياطية أخيرة، وشغّل ترقية الإنتاج، ثم كرر مطابقة ميزان المراجعة والأرصدة المفتوحة على النتيجة الحية قبل عودة المستخدمين. وعلى {lat}Odoo.sh{/lat} تصف الوثائق اختبار الترقية على فرع {lat}staging{/lat} قبل الإنتاج، وعلى الخوادم الخاصة يمكن طلب الترقية عبر سطر الأوامر أو نموذج {lat}upgrade.odoo.com{/lat}.' },
        { p: 'واتفقوا مسبقًا على قاعدة التراجع: من يقرر، وبحلول متى، وما الذي يطلقها. فإن فشلت المطابقة ولم يمكن تفسيرها في النافذة المتفق عليها، تُستعاد النسخة الاحتياطية وتُعاد المحاولة، بدل إصلاح الدفاتر يدويًا تحت الضغط.' },
        { h2: 'ما الأخطاء التي نراها في ترقيات {lat}Odoo{/lat}؟' },
        { ul: [
          'معاملة الترقية كمهمة تقنية، فلا يرى الفريق المالي النتيجة إلا في أول يوم ترحيل حي.',
          'الاختبار على قاعدة اختبار قديمة ثم التشغيل بعد أسابيع دون قاعدة حديثة.',
          'نقل كل حزمة مخصصة تلقائيًا بدل إيقاف ما صار {lat}Odoo 20{/lat} يغطيه.',
          'التحويل في منتصف فترة، ما يجعل المطابقة قبل الترقية وبعدها مستحيلة.',
          'نسيان أن تغيّر منطق الصلاحيات قد يوسّع أو يضيّق بصمت ما يراه المستخدمون.'
        ] },
        { h2: 'من يملك قرار الترقية إلى {lat}Odoo 20{/lat}؟' },
        { p: 'المدير المالي، بدعم من تقنية المعلومات وشريك التنفيذ. فمن سيدافع عن الأرقام أمام المراجعين يجب أن يكون من يقبلها. ويبدأ [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]] لدينا كل ترقية بنماذج المطابقة أعلاه.' }
      ],
      faq: [
        { q: 'هل ما زال {lat}Odoo 17{/lat} مدعومًا بعد سبتمبر {lat}2026{/lat}؟', a: 'تذكر وثائق {lat}Odoo 20.0{/lat} انتهاء الدعم القياسي للإصدار {lat}17.0{/lat} في سبتمبر {lat}2026{/lat}. وقد يتاح دعم ممتد مدفوع على {lat}Odoo.sh{/lat} لبعض الإصدارات وعلى الخوادم الخاصة، لكن التحديثات الأمنية لا تُقدَّم إلا خلال الدعم القياسي، فعلى شركات {lat}17{/lat} أن تخطط للترقية الآن.' },
        { q: 'هل يمكن الترقية من {lat}Odoo 17{/lat} مباشرة إلى {lat}Odoo 20{/lat}؟', a: 'نعم. تسمح سياسة {lat}Odoo{/lat} بالترقية من أي إصدار إلى إصدار رئيسي ما زال في الدعم القياسي. لكن تخطي الإصدارات يرفع خطر الاختبار، فخطط لاختبار أكبر للدفاتر والضرائب والصلاحيات والحزم المخصصة.' },
        { q: 'كم تستغرق ترقية {lat}Odoo{/lat}؟', a: 'تعتمد المدة أساسًا على الحزم المخصصة وحجم البيانات وعدد دورات الاختبار اللازمة حتى تتطابق الأرصدة. خطط لدورة اختبار كاملة واحدة على الأقل وإقفال شهري موازٍ قبل الإنتاج، وتجنب نافذة إقفال نهاية السنة.' },
        { q: 'هل نحتاج إعادة اختبار الفوترة الإلكترونية لدى {lat}ETA{/lat} أو {lat}ZATCA{/lat} بعد الترقية؟', a: 'نعم. يغيّر {lat}Odoo 20{/lat} التوطينين كليهما، ومن ذلك مسار معالج الإرسال لـ{lat}ZATCA{/lat} والتقريب على مستوى المستند ورموز وحدات {lat}ETA{/lat}. أعد الاختبار في البيئة التجريبية للجهة، بما فيها الإشعارات الدائنة والرفض، قبل التشغيل.' },
        { q: 'ماذا يحدث للحزم المخصصة عند الترقية إلى {lat}Odoo 20{/lat}؟', a: 'تقول وثائق {lat}Odoo{/lat} إن قاعدة بيانات فيها حزم مخصصة لا يمكن ترقيتها حتى تتوفر هذه الحزم للإصدار المستهدف. راجع كل حزمة أولًا، فكثير منها يمكن إيقافه إن صار {lat}Odoo 20{/lat} يغطي الحاجة، ما يقلل التكلفة والخطر معًا.' }
      ],
      sources: [
        { label: 'وثائق {lat}Odoo 20.0{/lat}: الدعم القياسي والممتد {lat}("Standard and extended support"){/lat}', url: 'https://www.odoo.com/documentation/20.0/administration/supported_versions.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: الترقية {lat}("Upgrade"){/lat}', url: 'https://www.odoo.com/documentation/20.0/administration/upgrade.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: ترقية قاعدة بيانات مخصصة {lat}("Upgrade a customized database"){/lat}', url: 'https://www.odoo.com/documentation/20.0/developer/howtos/upgrade_custom_db.html' },
        { label: '{lat}Odoo{/lat}، ملاحظات الإصدار الرسمية {lat}"Odoo 20 Release Notes"{/lat} (سبتمبر {lat}2026{/lat})', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: الأمان وحقوق الوصول {lat}("Security in Odoo"){/lat}', url: 'https://www.odoo.com/documentation/20.0/developer/reference/backend/security.html' }
      ]
    },
    {
      slug: 'odoo-20-inventory-valuation-changes',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مخزونًا على رفوف مستودع مع إعادة تقييم صنف واحد باللون السماوي ومنحنى تقييم فوقه.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-22',
      updated: '2026-11-30',
      title: 'تغييرات تقييم المخزون في {lat}Odoo 20{/lat}: ماذا تعني لتكلفة البضاعة المباعة وهامش الربح',
      metaTitle: 'تقييم المخزون في Odoo 20: أثره على تكلفة المبيعات والهامش',
      dek: 'عدة تغييرات في {lat}Odoo 20{/lat} تمس الحد الفاصل بين المخزون وتكلفة البضاعة المباعة. كل منها مفيد، وكل منها يحتاج ضابطًا رقابيًا حوله.',
      description: 'تغييرات تقييم المخزون في Odoo 20 وأثرها على تكلفة البضاعة المباعة والهامش: قيود استحقاق الإقفال، والتكلفة بأثر رجعي، والتكاليف الإضافية، وأعمار المخزون، والضوابط.',
      keywords: [
        'تقييم المخزون في أودو 20',
        'تقرير إقفال تقييم المخزون Odoo',
        'تكلفة البضاعة المباعة في أودو',
        'التكاليف الإضافية Landed Costs في أودو',
        'تقرير أعمار المخزون',
        'مطابقة تقييم المخزون مع دفتر الأستاذ'
      ],
      about: ['{lat}Odoo 20{/lat}', 'تقييم المخزون', 'تكلفة البضاعة المباعة', 'التكاليف الإضافية ({lat}Landed costs{/lat})', 'معيار {lat}IAS 2{/lat} المخزون'],
      answer: 'بحسب ملاحظات إصدار {lat}Odoo 20{/lat} الرسمية، يمكن إنشاء قيود استحقاق تقييم المخزون من تقرير إقفال التقييم فتُرحّل مباشرة إلى حساب تقييم المخزون، وتُحدَّث قيمة التسليم بأثر رجعي إذا تغيّرت التكلفة بعده، وتُحمَّل التكاليف الإضافية على منتجات بعينها، ويمكن عرض المخزون في تاريخ سابق مع تقرير جديد لأعمار المخزون. الهوامش تصبح أدق، فيحتاج تغيير التكلفة وقفل الفترات ضبطًا أشد.',
      takeaways: [
        'في التقييم المستمر صارت قيود استحقاق الإقفال تُرحّل إلى حساب تقييم المخزون لا عبر حساب تغيّر المخزون.',
        'تغيّر التكلفة بعد التسليم، كالتكاليف الإضافية، يصل الآن بأثر رجعي إلى قيمة التسليم، فقد يحرّك تغيير متأخر هامش بضاعة بيعت فعلًا.',
        'التكاليف الإضافية لكل منتج، والمخزون في تاريخ سابق، وتقرير أعمار المخزون تختصر عمل أدلة الإقفال والمراجعة.',
        'اقفل الفترات بعد إصدار تقاريرها، وقيّد من يغيّر التكلفة، وطابق تقرير التقييم مع دفتر الأستاذ كل شهر.'
      ],
      body: [
        { p: 'تغييرات تقييم المخزون في {lat}Odoo 20{/lat} تقع تمامًا على الحد بين المخزون وتكلفة البضاعة المباعة، وهو المكان الذي يُكسب فيه هامش الربح أو يُخسر على الورق. وتقييم المخزون هو تحديد تكلفة ما تحتفظ به من مخزون وما تبيعه منه، حتى تُقاس الميزانية وتكلفة المبيعات كلتاهما قياسًا صحيحًا. سعر البيع نادرًا ما يكون محل خلاف؛ أما التكلفة خلفه فكثيرًا ما تكون.' },
        { p: 'يستعرض هذا المقال تغييرات التقييم في ملاحظات إصدار {lat}Odoo 20{/lat} الرسمية من زاوية المالية، ثم يعرض الضوابط التي نضعها حولها. ويفترض أنك تعرف طرق التكلفة نفسها؛ وإن لم تكن كذلك فابدأ بـ[[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون بطريقتي {lat}FIFO{/lat} و{lat}AVCO{/lat} في {lat}Odoo{/lat}]].' },
        { h2: 'ما الذي تغيّر في تقييم المخزون في {lat}Odoo 20{/lat}؟' },
        { p: 'يغيّر {lat}Odoo 20{/lat} تقييم المخزون في ستة أمور تهم المالية. يقرن الجدول كلًّا منها بأثره على القوائم والضابط الذي يحتاجه.' },
        { table: {
          caption: 'تغييرات تقييم المخزون في {lat}Odoo 20{/lat} من ملاحظات الإصدار الرسمية، وأثرها، والضابط المطلوب لكل منها',
          head: ['التغيير في {lat}Odoo 20{/lat}', 'الأثر على القوائم', 'الضابط'],
          rows: [
            ['قيود استحقاق من تقرير إقفال تقييم المخزون تُرحّل إلى حساب تقييم المخزون لا حساب تغيّر المخزون', 'مسار أقصر من قيد الإقفال إلى بند الميزانية، وأرصدة وسيطة أقل', 'مراجعة قيود الإقفال واعتمادها قبل قفل الفترة'],
            ['تحديث قيمة التسليم (وتكلفة الفاتورة في المحاسبة المستمرة) بأثر رجعي إذا تغيّرت التكلفة بعد التسليم', 'تكلفة البضاعة المسلّمة تتبع التكلفة المصححة', 'قفل الفترة، وأي تغيير بعد القفل يمر عبر الفترة المفتوحة'],
            ['التكاليف الإضافية على منتجات بعينها داخل عملية النقل', 'تكلفة وحدة وهامش منتج أدق في الشحنات المختلطة', 'أساس توزيع موثق ومعتمِد'],
            ['قائمة تعديلات التقييم ({lat}Valuation Adjustments{/lat}) في وضع المطوّر تسرد تعديلات تكلفة المنتجات وأثرها', 'قائمة واحدة لتعديلات التكلفة للمراجعة', 'مراجعة شهرية للقائمة من شخص لم يرحّل التعديلات'],
            ['المخزون في تاريخ سابق عبر منتقي تاريخ في تقرير المخزون؛ وتقرير أعمار المخزون من عرض تحليل الحركات', 'دليل أسرع لكميات تاريخ الميزانية والمخزون الراكد', 'حفظ التقرير في ملف الإقفال الشهري والسنوي'],
            ['إدارة الكميات والتقييم المحاسبي دون تطبيق المخزون', 'تقييم ممكن لشركات بلا عمليات مستودعات', 'المطابقة نفسها مع الدفاتر كمستخدمي المخزون الكامل']
          ]
        } },
        { h2: 'كيف يغيّر تقرير إقفال التقييم في {lat}Odoo 20{/lat} نهاية الشهر؟' },
        { p: 'يصبح تقرير الإقفال هو المكان الذي تُنشأ فيه قيود استحقاق التقييم. فبحسب ملاحظات الإصدار، يمكن إنشاء قيود الاستحقاق المؤثرة في تقييم المخزون مباشرة من تقرير إقفال تقييم المخزون، وتشمل فواتير الموردين المنتظرة، والمفوتر غير المستلم، وفواتير العملاء المطلوب إصدارها، والمفوتر غير المسلَّم، ويُرحّل القيد إلى حساب تقييم المخزون بدل المرور بحساب تغيّر المخزون.' },
        { p: 'عمليًا يقصّر هذا المسار من قيد الإقفال إلى بند الميزانية الذي يؤثر فيه، ويترك أرصدة وسيطة أقل للتصفية. لكنه لا ينجح إلا إذا عرف الفريق المسار الجديد وتوقف عن المسار القديم، فحدّث قسم المخزون في [[blog/month-end-close-checklist-odoo/|قائمة إقفال نهاية الشهر]] قبل أول إقفال على {lat}Odoo 20{/lat}.' },
        { h2: 'كيف تؤثر التكلفة بأثر رجعي في {lat}Odoo 20{/lat} على تكلفة المبيعات والهامش؟' },
        { p: 'التكلفة بأثر رجعي تعني أن تغيّر التكلفة بعد التسليم يصل الآن إلى بضاعة بيعت فعلًا. تقول ملاحظات الإصدار إنه إذا تغيّرت تكلفة منتج بعد تسليمه، بسبب تكاليف إضافية مثلًا، تُحدَّث قيمة التسليم بأثر رجعي، ومعها تكلفة الفاتورة في المحاسبة المستمرة. تخيّل استلامًا مقيّمًا بتكلفة مؤقتة، ثم تسليم البضاعة لعميل، ثم وصول فاتورة الشحن أو الجمارك لاحقًا.' },
        { p: 'لتقارير الهامش هذا أفضل: فالهامش يعكس ما كلّفته البضاعة فعلًا. أما للإقفال فهو خطر جديد: تغيير تكلفة بعد إصدار تقارير شهر قد يحرّك تكلفة بضاعة خرجت من المستودع في ذلك الشهر. ولهذا يصبح قفل الفترة أهم لا أقل. واختبر القيود الفعلية على نسخة من بياناتك قبل الاعتماد عليها، لأن السلوك يعتمد على إعدادات التقييم لديك.' },
        { h2: 'ما الجديد في التكاليف الإضافية في {lat}Odoo 20{/lat}؟' },
        { p: 'صار ممكنًا إضافة التكاليف الإضافية ({lat}Landed costs{/lat}) إلى منتجات بعينها داخل عملية النقل. فحين تحمل حاوية واحدة عدة منتجات ويتعلق الشحن أو الجمارك ببعضها فقط، لم تعد مضطرًا لتوزيع التكلفة على كل ما استُلم. فتصبح تكلفة الوحدة، ومن ثم هامش كل منتج، أدق. والسؤال الرقابي: من يقرر التوزيع، وأين يُحفظ المستند الداعم؛ واقرنه بـ[[blog/three-way-match-purchase-controls/|المطابقة الثلاثية في المشتريات]] حتى تُطابق فاتورة التكاليف الإضافية كأي فاتورة أخرى.' },
        { h2: 'أي تقارير {lat}Odoo 20{/lat} تساعد في نهاية الشهر وفي المراجعة؟' },
        { p: 'تقريران يختصران عمل الأدلة. تضيف ملاحظات الإصدار منتقي تاريخ في تقرير المخزون يحتفظ بالفلاتر ويقبل توقيتًا دقيقًا، فتعرض المخزون في تاريخ سابق، وتقرير أعمار المخزون من عرض الجدول المحوري لتحليل الحركات.' },
        { p: 'المخزون في تاريخ سابق يجيب عن السؤال الذي يطرحه المراجع كل عام: ماذا كنت تملك في تاريخ الميزانية؟ وأعمار المخزون تبيّن الأصناف التي لم تتحرك، وهي نقطة البداية لمراجعة المخزون الراكد والمتقادم. ويشترط معيار {lat}IAS 2{/lat} المخزون قياس المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل، فالأعمار دليل لهذا الحكم لا الحكم نفسه. والقيود السنوية التي تليه في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية الجاهزة للمراجعة]].' },
        { h2: 'ما الذي تغيّر أيضًا في المخزون والتقييم؟' },
        { ul: [
          'يمكن إدارة الكميات والتقييم المحاسبي دون تطبيق المخزون، وهذا يناسب شركات تحتفظ ببعض المخزون دون عمليات مستودعات كاملة.',
          'قواعد إعادة الطلب المقترحة تقترح حدًا أدنى وأقصى من تاريخ الطلب والحد الأدنى المرغوب لأيام التغطية وتكرار الطلب. وهي تؤثر في حجم النقد المحبوس في المخزون، فتعامل معها كمقترحات تُعتمد.',
          'في التدفقات بين الشركات الشقيقة، تقول ملاحظات الإصدار إن تكاليف تقييم المنتجات المنقولة تنتقل بين الشركات انتقالًا صحيحًا، وهذا يهم المجموعات التي تنقل المخزون بين كيانات قانونية.',
          'قائمة تعديلات التقييم، المتاحة في وضع المطوّر، تسرد تعديلات تكلفة المنتجات وأثرها في التقييم.'
        ] },
        { p: 'ولا تفصّل ملاحظات الإصدار إتاحة كل ميزة حسب النسخة، فتأكد مما تتضمنه نسختك واستضافتك قبل أن تبني إجراءً على تقرير بعينه.' },
        { quote: 'التكلفة الأدق لا تفيد إلا إذا لم يستطع أحد تغييرها بعد إصدار تقارير الشهر.' },
        { h2: 'كيف تُقفل تقييم المخزون شهريًا في {lat}Odoo 20{/lat}؟' },
        { ol: [
          'التأكد من اعتماد كل عمليات الاستلام والتسليم حتى تاريخ نهاية الفترة.',
          'ترحيل فواتير التكاليف الإضافية الواردة عن الفترة وتوزيعها على المنتجات الصحيحة، مع إرفاق أساس التوزيع.',
          'تشغيل تقرير إقفال تقييم المخزون وترحيل قيود الاستحقاق للفواتير المنتظرة والمفوتر غير المستلم وفواتير العملاء المطلوب إصدارها والمفوتر غير المسلَّم.',
          'مراجعة قائمة تعديلات التقييم عن الفترة والتأكد أن لكل تعديل معتمِدًا.',
          'مطابقة تقرير تقييم المخزون مع حساب تقييم المخزون في دفتر الأستاذ العام وتفسير كل فرق.',
          'حفظ المخزون في تاريخ نهاية الفترة وتقرير الأعمار في ملف الإقفال.',
          'قفل الفترة؛ وأي تغيير لاحق في التكلفة يمر بتسوية موثقة في الفترة المفتوحة.'
        ] },
        { h2: 'أي الضوابط يجب أن تحيط بهذه التغييرات؟' },
        { ul: [
          'قفل الفترة: اقفل كل فترة بعد إصدار تقاريرها، حتى لا يغيّر تعديل تكلفة بأثر رجعي تكلفةَ المبيعات في شهر مقفل بصمت.',
          'من يغيّر التكلفة: قصر تغيير تكلفة المنتجات وتوزيع التكاليف الإضافية وقيود استحقاق التقييم على أدوار مسمّاة، منفصلة عمن يستلم البضاعة، اتساقًا مع [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].',
          'مطابقة التقييم مع الدفاتر: طابق تقرير التقييم مع دفتر الأستاذ العام كل شهر قبل القفل، لا في نهاية السنة فقط.'
        ] },
        { h2: 'ما الأخطاء التي نراها في تقييم المخزون؟' },
        { ul: [
          'ترحيل فواتير شحن أو جمارك متأخرة في شهر مقفل، ثم اكتشاف تغيّر الهامش أثناء المراجعة.',
          'توزيع تكلفة إضافية على شحنة كاملة وهي تخص منتجًا واحدًا.',
          'مطابقة التقييم مع الدفاتر في نهاية السنة فقط، حين تكون الفروق قد تقادمت شهورًا.',
          'قبول كميات إعادة الطلب المقترحة دون مراجعة للنقد أو للتقادم.'
        ] },
        { h2: 'هل يجب أن تقود هذه التغييرات قرار الترقية؟' },
        { p: 'إن كان المخزون جوهريًا في ميزانيتك والهامش رقمًا يُناقش على مستوى مجلس الإدارة، فهي سبب وجيه للتخطيط للانتقال، كما في [[blog/odoo-20-upgrade-plan-17-18-19/|خطتنا للترقية إلى {lat}Odoo 20{/lat}]]. اختبرها أولًا على نسخة من بياناتك وقارن تكلفة المبيعات لشهر مقفل قبل الترقية وبعدها. وحين يراجع [[services/financial-consulting/|فريق الاستشارات المالية لدينا]] هوامش العميل، تكون هذه المقارنة هي الدليل الذي نطلبه قبل الوثوق بأي تقرير هامش.' }
      ],
      faq: [
        { q: 'هل يغيّر {lat}Odoo 20{/lat} تكلفة بضاعة سُلّمت بالفعل؟', a: 'بحسب ملاحظات إصدار {lat}Odoo 20{/lat}، إذا تغيّرت تكلفة منتج بعد تسليمه، بسبب تكاليف إضافية مثلًا، تُحدَّث قيمة التسليم بأثر رجعي، ومعها تكلفة الفاتورة في المحاسبة المستمرة. اقفل الفترات بعد إصدار تقاريرها حتى لا تغيّر هذه التعديلات الأشهر المقفلة دون تسوية موثقة.' },
        { q: 'هل يمكن تحميل التكاليف الإضافية على بعض المنتجات فقط في الاستلام؟', a: 'نعم. تضيف ملاحظات إصدار {lat}Odoo 20{/lat} تحميل التكاليف الإضافية على منتجات بعينها داخل عملية النقل، بدل توزيعها على كل ما استُلم. احتفظ بأساس التوزيع والاعتماد مع سجل التكلفة الإضافية.' },
        { q: 'كيف أعرض قيمة المخزون في تاريخ سابق في {lat}Odoo 20{/lat}؟', a: 'تضيف ملاحظات الإصدار منتقي تاريخ في تقرير المخزون يحتفظ بالفلاتر ويقبل توقيتًا دقيقًا. احفظ النتيجة في تاريخ نهاية كل فترة في ملف الإقفال لتكون متاحة للمراجع.' },
        { q: 'كيف نتأكد من صحة تقييم المخزون في نهاية الشهر؟', a: 'طابق تقرير تقييم المخزون مع حساب تقييم المخزون في دفتر الأستاذ العام، وفسّر كل فرق، وراجع تعديلات التكلفة عن الفترة، ثم اقفل الفترة بعد ذلك فقط.' },
        { q: 'هل يحدد تقرير أعمار المخزون قيمة التخفيض؟', a: 'لا. يبيّن التقرير الأصناف التي لم تتحرك، لكن معيار {lat}IAS 2{/lat} يشترط قياس المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل، وهذا يحتاج حكمًا على أسعار البيع المتوقعة وتكاليف البيع. استخدم الأعمار دليلًا لهذه المراجعة، ثم وثّق النتيجة.' }
      ],
      sources: [
        { label: '{lat}Odoo{/lat}، ملاحظات الإصدار الرسمية {lat}"Odoo 20 Release Notes"{/lat} (سبتمبر {lat}2026{/lat})', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: تقييم المخزون في المحاسبة {lat}("Inventory valuation"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/inventory_valuation.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: التكاليف الإضافية {lat}("Landed costs"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
        { label: 'مؤسسة {lat}IFRS{/lat}: معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' }
      ]
    }
  ]
};
