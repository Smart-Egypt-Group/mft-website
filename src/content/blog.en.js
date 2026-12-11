// English blog content. Articles are authored in the founder's voice. Rules: no client financial
// amounts, no long dashes, every claim either methodology (ISA, ZATCA, ETA) or MFT's own practice.
// Body blocks: { h2 }, { h3 }, { p }, { ul: [] }, { ol: [] }, { quote }, { table: { caption, head, rows } }.
// Links: [[blog/<slug>/|anchor]]. AEO fields (answer, takeaways, faq) for these posts live in
// blog-aeo-existing.js. Slugs are shared with blog.ar.js.

module.exports = {
  title: 'Insights | Modern Financial Technology',
  description: 'Practical writing from MFT on internal audit, materiality, Saudi ZATCA and Egyptian e-invoicing compliance, and running Odoo as a finance system.',
  page: {
    eyebrow: 'Insights',
    title: 'Notes from the ledger.',
    intro: 'Short, practical articles from MFT’s accountants on audit, compliance in Egypt and Saudi Arabia, and Odoo, written for owners and finance teams, not for other consultants.'
  },
  labels: { readingTime: 'min read', readingTimeOne: '{lat}1{/lat} min read', readingTimeTwo: '{lat}2{/lat} min read', by: 'By', published: 'Published', updated: 'Updated', topic: 'Topic', related: 'Related articles', all: 'All articles', author: 'About the author', latest: 'Latest insights', rss: 'RSS feed', answer: 'Short answer', takeaways: 'Key takeaways', faq: 'Questions people ask', cta: 'Talk to MFT about this', sources: 'Sources', reviewedBy: 'Reviewed by', lastReviewed: 'last reviewed', freeCheckNote: 'Or start on your own: a free check of your trial balance on the SEG platform (free account, upload a CSV or XLSX file).', freeCheck: 'Check your trial balance free', search: 'Search articles', searchPlaceholder: 'Search by topic, e.g. e-invoicing', filterBy: 'Filter by topic', allTopics: 'All', countOne: '{lat}1{/lat} article', countMany: '{n} articles', noResults: 'No articles match. Try a shorter word or another topic.', toc: 'On this page', older: 'Previous article', newer: 'Next article', postNav: 'More articles', note: 'Note', backToTop: 'Back to top' },
  topics: { audit: 'Internal audit', compliance: 'Compliance', odoo: 'Odoo', intelligence: 'MFT Intelligence', ai: 'AI in accounting', tax: 'Tax and legislation' },
  reviewers: {
    practice: { name: 'MFT audit and Odoo practice', role: 'Audit and Odoo implementation team, Modern Financial Technology' }
  },
  authors: {
    ahmed: {
      name: 'Ahmed Ashraf Mostafa Ahmed',
      role: 'Founder and CEO, Modern Financial Technology',
      bio: 'Licensed auditor and the founder of MFT. Ahmed built the firm from a financial audit practice into an Odoo implementation and Virtual CFO business serving Egypt and Saudi Arabia, and still leads client engagements. He writes about what the ledger actually shows.',
      url: 'https://www.linkedin.com/company/92779112'
    }
  },
  posts: [
    {
      slug: 'materiality-isa-320-threshold',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing misstatement bars measured against a materiality threshold, with the one bar that crosses it highlighted in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-04',
      updated: '2026-11-30',
      title: 'Materiality threshold under ISA 320: a method, not a round number',
      metaTitle: 'Materiality Threshold under ISA 320: How to Set It',
      dek: 'How ISA 320 turns “what matters” into a threshold your team can apply every day, and why a fixed round figure is the wrong answer for every company at once.',
      description: 'How to set a materiality threshold under ISA 320: benchmarks, percentages, performance materiality, the clearly trivial line, and how internal audit applies it.',
      keywords: [
        'materiality threshold ISA 320',
        'how to calculate materiality in audit',
        'performance materiality',
        'materiality benchmarks profit before tax revenue',
        'clearly trivial threshold ISA 450',
        'materiality in internal audit'
      ],
      about: ['ISA 320', 'ISA 450', 'Materiality (auditing)', 'Performance materiality', 'International Auditing and Assurance Standards Board (IAASB)', 'Internal audit'],
      body: [
        { p: 'Ask most finance teams what counts as a significant error and you get a number somebody chose years ago. It is usually round, it is rarely written down, and it is the same for a trading company with thin margins as for a manufacturer with thick ones. That is not materiality. It is a habit.' },
        { p: 'A materiality threshold under ISA 320 is the documented amount above which a misstatement, alone or together with others, could reasonably be expected to influence the economic decisions of the people who read the financial statements. This article shows how to set one, how to split it into the working thresholds your team actually uses, and the mistakes we see most often when companies borrow the idea without the method.' },
        { h2: 'What is materiality under ISA 320?' },
        { p: 'Materiality under ISA 320 is a judgement about size and nature: a misstatement is material if it could reasonably be expected to influence the decisions of users taken on the basis of the financial statements. The standard, issued by the International Auditing and Assurance Standards Board (IAASB), does not give a number. It gives a discipline: pick a benchmark that reflects how the business is judged, apply a percentage that reflects its risk, and revisit the result when the business changes.' },
        { p: 'ISA 320’s application material offers two illustrations, not rules: five percent of profit before tax from continuing operations may be appropriate for a profit-oriented manufacturer, and one percent of total revenue or total expenses may be appropriate for a not-for-profit entity. Practitioners also commonly use a percentage of revenue for companies judged on scale or in a loss year, and of total assets or equity for asset-heavy or investment entities. The percentage is always professional judgement.' },
        { p: 'ISA 320 also requires the auditor to document the amounts and the factors considered in setting them, and to revise materiality when information emerges that would have led to a different figure at the start. A threshold nobody wrote down fails both tests.' },
        { h2: 'How do you calculate a materiality threshold?' },
        { p: 'You calculate a materiality threshold in a fixed sequence: users, benchmark, normalisation, percentage, then the lower working thresholds. The order matters, because each step depends on the one before.' },
        { ol: [
          'Name the users and what they judge. A bank lending against assets reads the balance sheet; an owner or investor reads profit; a regulator may read revenue or capital.',
          'Choose the benchmark that matches that judgement: profit before tax, revenue, total expenses, total assets or equity.',
          'Normalise the benchmark. Use the current year’s figures annualised if the year is not closed, and strip one-off gains or losses that would distort it. If profit is volatile or close to zero, move to a more stable benchmark rather than forcing a tiny threshold.',
          'Choose the percentage. Higher risk (first audit, weak controls, covenant pressure, an upcoming financing or sale) argues for the lower end of your range.',
          'Set performance materiality below overall materiality, so that several small errors cannot add up unnoticed.',
          'Set the clearly trivial line beneath which misstatements are not accumulated, in the spirit of ISA 450.',
          'Consider a lower, specific materiality for sensitive items where users care about small amounts, such as related-party transactions or directors’ remuneration.',
          'Write it down: benchmark, figures used, percentage, reasons, who approved it and when it will be recomputed.'
        ] },
        { table: {
          caption: 'Choosing a materiality benchmark: typical choices and what to watch',
          head: ['Entity profile', 'Typical benchmark', 'Why', 'Watch out for'],
          rows: [
            ['Stable, profitable trading or manufacturing company', 'Profit before tax from continuing operations', 'Owners and lenders judge it on earnings', 'One-off gains or losses that inflate or depress the base'],
            ['Growing company, thin margins or a loss year', 'Revenue or total expenses', 'Profit is too small or volatile to anchor a threshold', 'A threshold that rises with sales while control risk also rises'],
            ['Asset-heavy, holding or real estate entity', 'Total assets or equity', 'Users judge it on what it owns', 'Valuation estimates that move the base itself'],
            ['Not-for-profit or grant-funded entity', 'Total expenses or revenue', 'ISA 320 itself illustrates this case', 'Restricted funds that need specific materiality']
          ]
        } },
        { h3: 'Worked logic, without the numbers' },
        { p: 'Take a distributor whose profit before tax swung sharply in each of the last three years. Five percent of this year’s profit would give a threshold that halves or doubles every year, which tells the board nothing. The better choice is a small percentage of revenue, checked against what five percent of an average multi-year profit would give. If the two land close together, you have a defensible figure. If they are far apart, the gap itself is a finding about earnings quality worth a sentence in the memo.' },
        { h2: 'What is the difference between overall materiality, performance materiality and the clearly trivial threshold?' },
        { p: 'Overall materiality judges the financial statements as a whole; performance materiality is the lower working figure used to plan and test; the clearly trivial threshold is the line below which differences are not even collected. Confusing them is the most common reason a team either drowns in exceptions or misses an aggregate problem.' },
        { table: {
          caption: 'The three thresholds and how each one is used',
          head: ['Threshold', 'Standard', 'What it is', 'How a finance or audit team uses it'],
          rows: [
            ['Overall materiality', 'ISA 320', 'The level at which misstatements could influence users of the statements as a whole', 'Final evaluation: are uncorrected errors, in total, acceptable?'],
            ['Performance materiality', 'ISA 320', 'An amount set below overall materiality to cover the risk that undetected and uncorrected errors add up', 'Scoping tests, setting review triggers, deciding which entries need a second approver'],
            ['Clearly trivial', 'ISA 450', 'A small amount below which misstatements are not accumulated', 'Keeping the exception list readable without ignoring patterns']
          ]
        } },
        { p: 'A clearly trivial difference is still worth noticing when it repeats. Fifty identical small differences from the same user or the same vendor are a control finding even if each one is trivial.' },
        { h2: 'Why does one materiality figure for every company fail?' },
        { p: 'A threshold that is right for one entity is wrong for the next. Set it high and a growing company reviews too little: duplicate payments, near-duplicate vendors and cut-off errors slip under the line month after month. Set it low and the team drowns in exceptions and stops reading them. Both failures look like diligence from the outside.' },
        { h2: 'How does internal audit use ISA 320 materiality?' },
        { p: 'Internal audit uses ISA 320 materiality as a borrowed, documented yardstick for ranking findings and scoping work, not as a legal obligation. ISA 320 is written for the external auditor’s opinion, but the IIA’s Global Internal Audit Standards, effective 9 January 2025, require internal auditors to evaluate the significance of each finding. A threshold derived the ISA 320 way gives that evaluation a number the board already understands, which is why we use it in [[blog/continuous-audit-eleven-months/|continuous review throughout the year]] and in [[blog/full-population-testing-ai-vs-sampling/|full-population testing]].' },
        { p: 'Two adjustments make it work for internal audit. First, combine size with nature: a small payment to a related party, or a manual entry by a user who should not post, can matter more than a large routine accrual. Second, use performance materiality, not overall materiality, as the trigger for review, because internal audit is trying to catch problems before they add up.' },
        { h2: 'How do we calibrate it in practice?' },
        { p: 'At onboarding we compute the threshold from the client’s own ledger, annualised when the year is not yet closed: the benchmark, the percentage, and a performance materiality below it. We write the calculation down, and we recompute it at each year-end or when the basis changes, for example after an acquisition, a large change in revenue or a move from profit to loss. The Auditor agent in MFT Intelligence carries exactly this number, so the entries it tests are tested against your threshold, not a default.' },
        { p: 'In Odoo the inputs are already there: the profit and loss and the balance sheet give the benchmark, and the trial balance export gives the figures to annualise. The point is not the software. It is that the figure is reproducible: anyone can take the memo, rerun the arithmetic and get the same threshold.' },
        { h2: 'What mistakes should you avoid when setting materiality?' },
        { ul: [
          'Using last year’s threshold unchanged after the business has grown, shrunk or swung into a loss.',
          'Applying overall materiality as the review trigger, so that several errors just under it pass together.',
          'Ignoring nature: treating a small related-party or management-override item as immaterial because of its size.',
          'Choosing the benchmark that produces the most convenient number, instead of the one users actually read.',
          'Leaving the calculation in someone’s head, so it cannot be explained to the board or the external auditor.',
          'Never revisiting it during the year when a major event changes the base.'
        ] },
        { quote: 'A threshold you cannot explain to your board in one sentence is not a threshold. It is a guess with a decimal point.' },
        { p: 'Materiality matters most at year-end, when it decides which adjustments are booked and which are left. The [[blog/year-end-adjusting-entries-audit-ready/|guide to year-end adjusting entries]] and the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]] show where the threshold is applied.' },
        { h2: 'What changes for your team once materiality is documented?' },
        { p: 'Two things. First, the review becomes explainable: this entry was flagged because it exceeds a documented threshold derived from your own numbers. Second, approvals become proportionate: below the line one registered approver, at or above it a second person. That is the same logic MFT applies when an agent drafts a correcting entry and a person approves it, described in [[blog/agents-draft-people-approve/|why our agents draft and people approve]].' },
        { p: 'If you want the threshold set, documented and used in a running review rather than in a binder, our [[services/internal-audit/|internal audit service]] starts every engagement with exactly this calculation, and our guide to [[blog/what-is-internal-audit/|what internal audit is and what it is not]] explains where it fits.' }
      ],
      sources: [
        { label: 'IAASB, ISA 320 “Materiality in Planning and Performing an Audit” (IAASB Handbook text, hosted by IFAC)', url: 'https://www.ifac.org/_flysystem/azure-private/publications/files/A019%202012%20IAASB%20Handbook%20ISA%20320.pdf' },
        { label: 'IAASB, project page: Materiality in Planning and Performing an Audit and Evaluation of Misstatements (ISA 320 and ISA 450)', url: 'https://www.iaasb.org/consultations-projects/materiality-planning-and-performing-audit-and-evaluation-misstatements-identified-during-audit-isa' },
        { label: 'The IIA, Global Internal Audit Standards (issued 9 January 2024, effective 9 January 2025)', url: 'https://www.theiia.org/en/standards/' }
      ]
    },
    {
      slug: 'zatca-phase-two-odoo-checklist',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an e-invoice with a QR block and a compliance checklist, one item being cleared in cyan.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-08',
      updated: '2026-11-30',
      title: 'ZATCA Phase 2 in Odoo: the go-live checklist for e-invoicing integration',
      metaTitle: 'ZATCA Phase 2 in Odoo: Go-Live Checklist',
      dek: 'Integration, clearance and reporting are configuration decisions, not a button. The checklist we run before any Saudi Odoo implementation goes live, and the monthly check after it.',
      description: 'ZATCA Phase 2 e-invoicing in Odoo: who must integrate, clearance versus reporting, journal onboarding, the checks before go-live and the rejections to avoid.',
      keywords: [
        'ZATCA Phase 2 Odoo',
        'ZATCA e-invoicing integration phase',
        'ZATCA clearance and reporting',
        'Odoo ZATCA onboarding CSID',
        'Fatoora portal integration wave',
        'Saudi e-invoicing checklist'
      ],
      about: ['Zakat, Tax and Customs Authority (ZATCA)', 'FATOORA e-invoicing', 'Odoo', 'Saudi Personal Data Protection Law', 'Value added tax (Saudi Arabia)'],
      body: [
        { p: 'ZATCA Phase 2, the integration phase of Saudi e-invoicing, requires taxpayers to connect their invoicing system to ZATCA’s FATOORA platform: standard tax invoices are cleared before they reach the buyer, simplified invoices are reported within 24 hours, and every document carries a cryptographic stamp and a QR code. Odoo supports this. Whether your implementation does depends on decisions made weeks before go-live.' },
        { p: 'This checklist covers who must integrate and when, the difference between clearance and reporting, how Odoo is onboarded, the checks we never skip, and the monthly reconciliation that keeps a compliant setup compliant.' },
        { h2: 'What is ZATCA Phase 2 and who must comply?' },
        { p: 'ZATCA Phase 2 applies to VAT-registered taxpayers in Saudi Arabia once ZATCA selects them for an integration wave. The integration phase began on 1 January 2023 and has been rolled out in waves, each defined by VAT-taxable revenue above a threshold in specified years. ZATCA notifies the taxpayers in each wave directly and sets their integration deadline.' },
        { p: 'The waves now reach small businesses. ZATCA announced the 25th wave in 2026: it covers taxpayers whose VAT-taxable revenue exceeded the wave threshold in any of 2022, 2023, 2024 or 2025, with integration due by 1 February 2027. Check the exact threshold and deadline in your own notification, and do not wait for it to start the work: a clean implementation takes longer than the notice period feels.' },
        { h2: 'What is the difference between clearance and reporting?' },
        { p: 'Clearance means ZATCA validates and stamps a standard tax invoice before you share it with the buyer; reporting means you send a simplified invoice to ZATCA within 24 hours of issuing it. The two flows fail in different ways, so they need different tests.' },
        { table: {
          caption: 'Clearance and reporting under ZATCA Phase 2',
          head: ['', 'Standard tax invoice (clearance)', 'Simplified tax invoice (reporting)'],
          rows: [
            ['Typical use', 'Business to business and business to government', 'Business to consumer, retail and point of sale'],
            ['When ZATCA sees it', 'Before the invoice is shared with the buyer', 'Within 24 hours of issue, before or after sharing'],
            ['What ZATCA returns', 'A cleared XML with ZATCA’s cryptographic stamp and QR code', 'An acceptance or rejection of the reported document'],
            ['Effect of a rejection', 'The invoice is not valid to issue; fix and resubmit', 'The document must be corrected and the report repeated'],
            ['Credit and debit notes', 'Follow the clearance flow of the original type', 'Follow the reporting flow of the original type']
          ]
        } },
        { h2: 'How do you onboard Odoo for ZATCA Phase 2?' },
        { p: 'You onboard Odoo by configuring the company, testing every sales journal in ZATCA’s simulation environment, then onboarding each journal again in production. Odoo’s official Saudi Arabia documentation describes the flow; the order below is how we run it.' },
        { ol: [
          'Complete the company record: legal name, VAT number, commercial registration and the full national address exactly as registered with ZATCA, for each branch that issues invoices.',
          'Install the Saudi localisation and its e-invoicing module, and set the ZATCA API mode to Simulation (pre-production). Odoo recommends testing on a duplicate of the production database.',
          'For each sales journal that issues invoices, generate an OTP in the FATOORA simulation portal and onboard the journal in Odoo. OTPs are short-lived, so generate them only when you are ready.',
          'Issue and process every document type you use: standard and simplified invoices, credit and debit notes, foreign-currency and zero-rated or exempt lines. Read every warning, not only the rejections.',
          'Fix master data at the source until a full test cycle passes clean, then record who signed off the test results.',
          'Switch the API mode to Production. Odoo notes this is irreversible, so do it once and on purpose.',
          'Onboard each sales journal again against the production FATOORA portal with a new OTP, then issue a first live invoice of each type and confirm the result.',
          'Revoke in FATOORA any journal or device you no longer use as an invoicing unit, so the list of active units matches reality.'
        ] },
        { h2: 'What are the six checks we never skip before go-live?' },
        { ul: [
          'Entity and branch setup: the commercial registration, VAT number and address on every invoice match the ZATCA records exactly, per branch.',
          'Device onboarding: each invoicing unit is onboarded with a production certificate (CSID), and the renewal date is in a named person’s calendar.',
          'Clearance versus reporting: B2B standard invoices clear before they reach the customer; B2C simplified invoices are reported inside the 24-hour window, including from point of sale.',
          'Invoice content: line-level VAT categories, exemption and zero-rating reasons, and the buyer details a standard invoice requires.',
          'Credit and debit notes: each one references the original invoice and states the reason for the adjustment. In our implementations this is the most frequent source of rejections.',
          'Simulation first: every invoice type is tested in the simulation environment, and the rejection and warning log is reviewed, before the production switch.'
        ] },
        { h2: 'Which mistakes cause ZATCA rejections, and how do you avoid them?' },
        { p: 'Most ZATCA rejections we investigate come from data that was wrong before the invoice was created, not from the integration itself. These are the patterns to design out.' },
        { ul: [
          'Customer VAT numbers typed by hand with a missing digit, so a B2B invoice fails validation. Control: make the field mandatory and format-checked for business customers.',
          'Credit notes raised as free-standing documents with no link to the original invoice. Control: issue them only from the original invoice in Odoo, with a mandatory reason.',
          'Exempt or zero-rated lines without the reason code. Control: map each tax in Odoo to its ZATCA category and reason once, and forbid ad hoc taxes.',
          'Point-of-sale devices that go offline and stop reporting. Control: a daily check of unreported simplified invoices, not a monthly one.',
          'Journals onboarded in simulation and used in production without re-onboarding. Control: a go-live sign-off line that lists each production journal and its onboarding date.',
          'Trying to edit an accepted invoice. Odoo allows resetting a submitted invoice to draft only in sandbox or simulation modes. Control: correct with a credit or debit note, never by editing.'
        ] },
        { h2: 'Where does the e-invoicing and AI data live?' },
        { p: 'Saudi clients ask this before anything else, and they are right to. The Personal Data Protection Law restricts transferring personal data outside the Kingdom, and SDAIA’s regulation on transfers requires, among other things, that only the minimum data needed is transferred and that appropriate safeguards and a risk assessment are in place where they apply. The question needs an answer before go-live.' },
        { p: 'Our Odoo implementations keep the ledger on the client’s own instance, and we design to minimise what leaves it: our agents read only the records a run needs, not the whole ledger. During the current phase those runs are processed by a cloud AI model provider, so any AI service that reads the books, ours included, should state where each run is processed, and your legal adviser should review it.' },
        { h2: 'What should you check every month after go-live?' },
        { p: 'After go-live, compliance is a monthly check, not a state. Run this reconciliation before the VAT return, as part of the [[blog/month-end-close-checklist-odoo/|month-end close in Odoo]].' },
        { ul: [
          'Every posted customer invoice and credit note in Odoo has a cleared or reported status; none is pending or rejected.',
          'The count and value of documents in FATOORA agree with the sales ledger for the month.',
          'Rejected documents are corrected and resubmitted, with the cause fixed in master data, not just in the document.',
          'Certificate (CSID) renewal dates for each invoicing unit are more than a month away, or renewal is under way.',
          'New branches, journals or point-of-sale devices added during the month were onboarded before their first invoice.'
        ] },
        { p: 'The Tax and compliance agent in internal validation at MFT flags e-invoices that were rejected or are still pending, so a gap shows up before the Authority finds it. Until it is promoted, our accountants run the same reconciliation by hand as part of the monthly review.' },
        { p: 'If you run in both countries, the Egyptian side has its own failure patterns, covered in [[blog/egypt-eta-einvoicing-odoo-mistakes/|Egyptian e-invoicing mistakes in Odoo]]. If Phase 2 coincides with an Odoo upgrade, read [[blog/odoo-20-upgrade-plan-17-18-19/|our Odoo upgrade plan]] first and test both together. For the wider implementation sequence see [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]], and for the tax side of Saudi compliance, [[blog/zakat-vs-corporate-income-tax-saudi/|zakat versus corporate income tax]]. Our [[services/tax-solutions/|tax solutions team]] runs Phase 2 readiness reviews on existing Odoo setups.' }
      ],
      sources: [
        { label: 'ZATCA, news: e-invoicing integration phase, 25th wave', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
        { label: 'ZATCA, E-Invoicing Implementation Resolution (English translation)', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf' },
        { label: 'ZATCA, FAQ: Should a taxpayer share e-invoices with ZATCA before or after sharing with the buyer?', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/FAQ/Pages/FAQ_053.aspx' },
        { label: 'Odoo 19.0 documentation, Saudi Arabia fiscal localisation (ZATCA e-invoicing)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
        { label: 'SDAIA, Regulation on Personal Data Transfer outside the Kingdom', url: 'https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf' }
      ]
    },
    {
      slug: 'egypt-eta-einvoicing-odoo-mistakes',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an e-invoice whose fields are being validated, one field flagged in cyan, with an electronic seal below.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-07-31',
      updated: '2026-12-02',
      title: 'ETA e-invoice rejected in Odoo? Seven configuration mistakes and how to fix them',
      metaTitle: 'ETA E-Invoice Rejected in Odoo: 7 Mistakes to Fix',
      dek: 'Many Egyptian Tax Authority rejections are not tax problems. They are master-data problems that were visible in Odoo weeks earlier, and each one can be blocked at the point of entry.',
      description: 'Why the Egyptian Tax Authority rejects e-invoices from Odoo: seven master-data mistakes, the credit note rules, a setup procedure and a monthly reconciliation.',
      keywords: [
        'ETA e-invoice rejected Odoo',
        'Egypt e-invoicing Odoo',
        'Egyptian Tax Authority e-invoice errors',
        'EGS and GS1 item codes',
        'ETA credit note rules',
        'Egypt e-receipt Odoo'
      ],
      about: ['Egyptian Tax Authority (ETA)', 'Egyptian e-invoicing system', 'Odoo', 'GS1 and EGS item codes', 'Egyptian e-receipt system'],
      body: [
        { p: 'When an e-invoice is rejected by the Egyptian Tax Authority, the finance team reads it as a tax issue. The cause is often upstream: a product without a GS1 or EGS code, a customer without a valid tax id, an address missing a field the portal requires. The fix is in master data, not in the tax return.' },
        { p: 'Egypt’s e-invoicing system is the Egyptian Tax Authority platform through which taxpayers register each issued invoice, credit note and debit note, electronically signed, and receive a validation result for every document. This guide lists the seven Odoo mistakes we see most often behind an ETA e-invoice rejection, the rules for credit notes, a setup procedure and the monthly check that catches what slips through.' },
        { h2: 'Why does the ETA reject e-invoices sent from Odoo?' },
        { p: 'The ETA rejects an e-invoice when the document fails a structural or business validation: a code it does not recognise, an identifier in the wrong format, a total that does not reconcile, a missing or invalid signature, or a reference that breaks the rules. Odoo sends what is in its records, so almost every rejection traces back to a record that was wrong before the invoice was created.' },
        { h2: 'What are the seven most common configuration mistakes?' },
        { table: {
          caption: 'Seven Odoo configuration mistakes behind ETA e-invoice rejections, and the fix for each',
          head: ['Mistake', 'What the ETA sees', 'Fix at the source in Odoo'],
          rows: [
            ['Product without an approved item code, or with a code of the wrong type', 'An item code that is not registered for your company, or a GS1 code where EGS is expected', 'Register the code, set the barcode and, where it differs, the ETA item code on the product; block saving sellable products without one'],
            ['Customer identification of the wrong type', 'A national id where a tax registration number is required, or the reverse for individuals', 'Make the identification type follow the customer type, and require a tax number for business customers'],
            ['Branch data that does not match the registration', 'An issuer branch, address or activity code that differs from the ETA record, down to the governorate', 'Set the branch ID (0 if you have one branch) and the activity code exactly as registered'],
            ['Unit of measure not in the ETA list', 'An unknown unit code, usually a local unit typed by hand', 'Map every unit used on sales to an ETA unit code and remove unmapped units from sale'],
            ['Discount at the wrong level', 'Line and document totals that do not reconcile with the discounts applied', 'Agree one discount policy (per line or per document) and configure it consistently'],
            ['Foreign-currency invoice without rate', 'Empty currency or exchange-rate fields', 'Keep daily rates updated and make the rate mandatory on every foreign-currency invoice'],
            ['Credit note without a valid reference', 'No reference to the original document’s UUID, or a reference that breaks the credit note rules', 'Raise credit notes only from the original posted invoice']
          ]
        } },
        { p: 'Tax codes deserve a line of their own. Odoo ships most ETA tax codes preconfigured on each tax, and its documentation advises checking that they match your company’s taxes. A tax created later by copying an old one, without its ETA code, is a quiet source of rejections months after go-live.' },
        { p: 'This matters more since 29 July 2026. Law No. 149 of 2026 made the leasing of premises used for a business activity taxable (with specified exceptions), applied a reduced 5% rate to medical devices used in production, and moved gypsum and household soap and detergents to the standard rate, according to PwC. Each new or changed tax in Odoo needs its ETA tax type and subtype checked against the current ETA code list before the first invoice, not after the first rejection. The full list of changes is in [[blog/egypt-new-tax-laws-2025-2026/|our overview of the new tax laws in Egypt]].' },
        { h2: 'What rules apply to ETA credit notes?' },
        { p: 'An ETA credit note must reference the invoices it corrects and stay inside them. The ETA SDK’s credit note specification sets the rules, and each one maps to a control in Odoo.' },
        { ul: [
          'The credit note carries the UUIDs of the invoices it corrects.',
          'The amounts in the credit note cannot exceed the totals of the referenced invoices.',
          'No new invoice lines can be added: a credit note reduces what was invoiced, it does not invoice something else.',
          'The referenced invoices must have been issued before the credit note date, by the same issuer and to the same recipient.'
        ] },
        { p: 'If a customer rejects an invoice in the portal while a credit note already references it, the SDK requires the referencing credit note to be rejected first. Settle disputes with one route, rejection or credit note, not both.' },
        { h2: 'How do you set up Odoo for ETA e-invoicing correctly?' },
        { p: 'You set up Odoo for ETA e-invoicing by registering the ERP with the portal, entering the credentials, completing company and branch codes, and testing every document type in the pre-production environment before going live. Odoo’s Egypt documentation covers the screens; this is the sequence we follow.' },
        { ol: [
          'Register Odoo as an ERP system in the ETA portal’s representatives section to obtain the client ID and client secrets.',
          'Enter the credentials in Odoo’s accounting settings for ETA e-invoicing and point the connection at the pre-production environment first.',
          'Complete the company tax ID, then for each issuing branch the branch ID, address and ETA activity code.',
          'Register item codes with the ETA (GS1 for goods with a global barcode, EGS for internal goods and services codes) and set them on every sellable product.',
          'Check the ETA code on every tax, and map every sales unit of measure to the ETA list.',
          'Prepare the electronic signature: the SDK requires a signature from a certificate issued to the taxpayer or to its active representative, valid on the date of submission.',
          'Submit each document type in pre-production: local and export invoices, credit and debit notes, foreign-currency and exempt lines. Fix every rejection at its source.',
          'Switch to production, submit a first live document of each type, and confirm each returns as valid.'
        ] },
        { p: 'For a new company, check which registration you are configuring. Since 29 July 2026, Law No. 150 of 2026 lets the ETA issue a temporary tax card, valid for eight months, so a new business can complete establishment and licensing, and that card cannot be used to issue e-invoices or e-receipts, according to PwC. Plan the production switch around the permanent registration, and do not schedule the first customer invoice for a date when only the temporary card exists.' },
        { h2: 'How do you stop errors at the point of entry?' },
        { p: 'Each of the seven mistakes is a validation rule that Odoo can enforce at the point of entry: a product cannot be saved without an item code, a customer cannot be set to B2B without a tax number, an invoice cannot be confirmed with an unmapped unit. We configure those rules during implementation. That is what we mean when we say the implementation is led by accountants: the system refuses the error instead of recording it.' },
        { p: 'Ownership matters as much as the rule. Product codes belong to whoever creates products, customer identification to whoever opens accounts, and tax mapping to the finance team. When a rejection appears, the fix goes back to the record’s owner, so the same error does not return next week.' },
        { h2: 'Does the e-receipt mandate apply alongside e-invoicing?' },
        { p: 'Yes, for businesses that sell to consumers and have been brought into it. The ETA’s e-receipt system covers business-to-consumer sales and has been rolled out in phases since 2022, with each group of taxpayers brought in by an ETA decision. It runs on its own API, with point-of-sale device registration and receipt-level validation, separate from the invoice flow.' },
        { p: 'For retail and food and beverage clients it is part of the standard implementation, and it is tested in the pre-production environment with the same rigour as invoices. Whether and when your entity is included depends on the decision that names it, so confirm it with your tax adviser. Our guide to [[blog/egypt-e-receipt-b2c/|the Egyptian B2C e-receipt]] covers that stream in detail.' },
        { h2: 'What should you reconcile every month?' },
        { p: 'Every month, reconcile the documents in the ETA portal with the Odoo sales ledger before you prepare the VAT return. The VAT return should be built from documents the portal accepted, a link explained in [[blog/egypt-vat-return-odoo/|preparing the Egyptian VAT return from Odoo]].' },
        { ul: [
          'Every posted invoice, credit note and debit note in Odoo has a valid status in the portal; none is invalid or still submitted.',
          'Documents rejected or cancelled in the portal are reflected in Odoo with the matching credit note or reversal.',
          'Totals by tax code agree between the portal and the ledger.',
          'New products, customers and branches created during the month have complete ETA data.',
          'The signing certificate is valid well beyond the next filing date.'
        ] },
        { quote: 'A rejected e-invoice is the Authority telling you what your master data looked like a month ago.' },
        { p: 'If you also operate in Saudi Arabia, compare this with [[blog/zatca-phase-two-odoo-checklist/|the ZATCA Phase 2 checklist in Odoo]]: the logic of fixing master data first is the same. For the full build sequence see [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]], and add these checks to your [[blog/month-end-close-checklist-odoo/|month-end close checklist]]. Our [[services/odoo-erp/|Odoo ERP team]] reviews existing ETA setups and closes the gaps at the source.' }
      ],
      sources: [
        { label: 'Egyptian Tax Authority, Egyptian eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' },
        { label: 'Egyptian Tax Authority SDK, Credit Note v1.0 document specification', url: 'https://sdk.invoicing.eta.gov.eg/documents/credit-note-v1-0/' },
        { label: 'Egyptian Tax Authority SDK, Reject Document (e-invoicing API)', url: 'https://sdk.invoicing.eta.gov.eg/einvoicingapi/03-reject-document/' },
        { label: 'Egyptian Tax Authority SDK, Receipt Issuance FAQ', url: 'https://sdk.invoicing.eta.gov.eg/receiptissuancefaq/' },
        { label: 'Egyptian Tax Authority, text of Law No. 150 of 2026 amending the Unified Tax Procedures Law (Arabic)', url: 'https://eta.gov.eg/sites/default/files/2026-08/law.no_.150.of_.2026.pdf' },
        { label: 'PwC Middle East, "Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026" (Big Four alert)', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
        { label: 'Odoo 19.0 documentation, Egypt fiscal localisation (ETA e-invoicing)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' }
      ]
    },
    {
      slug: 'continuous-audit-eleven-months',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing monthly activity tested along one continuous line through the year, against a single year-end point.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-05-20',
      updated: '2026-11-30',
      title: 'Continuous auditing: the eleven months your annual audit does not see',
      metaTitle: 'Continuous Auditing: What Your Annual Audit Misses',
      dek: 'Sampling once a year is a design choice from a paper era. What continuous internal audit finds, how to set it up in a quarter, and how it changes the relationship with your external auditor.',
      description: 'Continuous auditing: what it finds that annual audits miss (duplicate payments, cut-off, approvals), how to set it up and how it fits the external audit.',
      keywords: [
        'continuous auditing',
        'continuous internal audit',
        'what is continuous auditing',
        'annual audit vs continuous audit',
        'duplicate payments audit test',
        'continuous audit Odoo'
      ],
      about: ['Continuous auditing', 'Internal audit', 'External audit', 'ISA 240', 'Association of Certified Fraud Examiners (ACFE)', 'Odoo'],
      body: [
        { p: 'An annual audit does exactly what it says: once a year, a sample of transactions is examined, and an opinion is formed on the statements as a whole. It is essential, and it is not designed to catch what happens in the other eleven months. Nothing in it is meant to notice a supplier registered twice under two codes and paid twice for months.' },
        { p: 'Continuous auditing is internal audit that tests the whole population of transactions against defined rules throughout the year, shortly after they are posted, and routes each exception to a named reviewer. The ACFE’s 2026 Report to the Nations found that the median occupational fraud lasts 12 months before detection, and that tips, not audits, were the leading detection method in 43% of cases. A year-end sample arrives after most of that damage is done.' },
        { h2: 'What is continuous auditing?' },
        { p: 'Continuous auditing is the practice of running audit tests on every relevant transaction as the year unfolds, instead of on a sample after the year closes. It changes two things: coverage becomes the full population, and the time between an error and its detection shrinks from months to days. Accountability does not change: a person still reviews each exception and decides.' },
        { p: 'It is different from continuous monitoring. Monitoring is owned by management as part of a control, for example a payables supervisor reviewing a daily duplicate report. Auditing is owned by an independent function that tests whether those controls work. The AI side of the comparison is covered in [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing with AI versus the traditional audit]].' },
        { h2: 'What does an annual audit not see?' },
        { p: 'An annual audit does not see errors that are individually small, spread across the year or corrected before year-end, because it is designed to give reasonable assurance on the financial statements as a whole, not to examine every transaction. A sample can be perfectly drawn and still contain none of the forty duplicate payments that never reached materiality one by one.' },
        { p: 'Timing is the second gap. A management letter in the spring describes a payment approved the previous spring. By then the approver may have moved on, the vendor may have closed, and recovering the money is a negotiation rather than a phone call.' },
        { h2: 'What does continuous review find in practice?' },
        { p: 'Continuous review finds a short list of recurring patterns. None of these are exotic. All of them were visible in the ledger long before year-end.' },
        { table: {
          caption: 'What continuous internal audit finds, and the test behind each finding',
          head: ['Pattern', 'The test', 'Data needed from Odoo'],
          rows: [
            ['Duplicate and near-duplicate payments', 'Same vendor, amount and date window, or same bank account and tax id under two vendor codes', 'Vendor bills, payments, vendor master with bank accounts'],
            ['Approvals outside the matrix', 'Requester equals approver, or approval above the approver’s limit', 'Purchase orders and bills with approval history, user limits'],
            ['Cut-off errors', 'Document date and posting period disagree around month-end', 'Journal items with document and accounting dates'],
            ['Inventory valuation drift', 'Valuation report differs from the stock account balance, or unit cost moves without a supplier change', 'Stock valuation layers, stock accounts'],
            ['Late manual journal entries', 'Manual entries posted on the last day or after close, in round amounts, with thin descriptions', 'Journal entries with creator, posting time and description'],
            ['Vendor master changes', 'Bank details changed shortly before a payment', 'Vendor change log, payment run']
          ]
        } },
        { p: 'Late manual journal entries deserve special attention because external auditors already must test them. ISA 240 requires auditors to test the appropriateness of journal entries, and the revised ISA 240, issued by the IAASB in 2025, applies to audits of periods beginning on or after 15 December 2026. Internal testing of the same population all year gives management the answer before the auditor asks the question.' },
        { h2: 'How does coverage change the review?' },
        { p: 'With checks run on the whole population, the question changes from “which sample do we look at” to “which findings matter this week”. The Auditor agent in MFT Intelligence classifies each finding by severity, tests journal entries against your [[blog/materiality-isa-320-threshold/|ISA 320-based materiality threshold]] and cites the exact records. A licensed auditor reviews the list and signs the report. That is the division of labour: the machine covers, the accountant judges.' },
        { p: 'The reasoning behind moving from samples to populations, and where sampling still has a place, is set out in our guide to full-population testing versus sampling.' },
        { h2: 'How do you set up continuous internal audit in one quarter?' },
        { p: 'You set up continuous internal audit by starting narrow: one process, a handful of tests, a named reviewer and a fixed cadence, then widening once the first exception queue is cleared on time.' },
        { ol: [
          'Choose one process with high volume and clear rules, usually purchase to pay.',
          'Give the audit a dedicated read-only user in Odoo, so extracts are complete and nobody edits data while testing it, as described in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo for continuous audit]].',
          'Pick three to five tests from the table above and write each one down: rule, population, threshold, owner.',
          'Run them backwards on the last closed quarter and compare the results with what your last audit sample found. This calibrates thresholds and shows which tests produce noise.',
          'Reconcile every extract to the trial balance before testing, and stop the run if it does not agree.',
          'Run weekly. Assign each exception to a named reviewer, who checks it against the source document and either closes it with evidence or raises a finding with an owner and a due date.',
          'Report monthly to management and the audit committee: open findings, ageing, repeat findings, and tests that returned nothing (which may mean the test is broken).',
          'Add the next process only when the first queue is cleared on time for two months running.'
        ] },
        { h2: 'What mistakes make continuous auditing fail?' },
        { ul: [
          'Starting with every test at once, so the exception queue is unreadable from week one.',
          'Thresholds unrelated to materiality, which produce either noise or silence.',
          'No named reviewer: exceptions are “for the team”, so nobody closes them.',
          'Letting the process owner edit the tests, which removes the independence the exercise depends on.',
          'Testing transactions while ignoring access rights. A clean ledger posted by users with excessive rights is not clean; see [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
          'Fixing the transaction but not the cause, so the same duplicate appears next month. Pair each finding with a control fix, such as [[blog/three-way-match-purchase-controls/|three-way match on purchases]].'
        ] },
        { quote: 'A finding that arrives eleven months late is a history lesson, not a control.' },
        { h2: 'Who should own continuous auditing in a mid-sized company?' },
        { p: 'Continuous auditing should be owned by someone independent of the processes being tested: the internal audit function where one exists, or an outsourced provider reporting to the audit committee or the owner. The finance team owns the fixes, not the tests.' },
        { p: 'In owner-managed companies in Egypt and Saudi Arabia we often see the chief accountant asked to “audit” the payables team that reports to them. That is monitoring, and useful, but it is not independent. A simple split works: finance runs daily monitoring reports as part of its controls, and an independent reviewer runs the audit tests weekly, reviews the exceptions and reports to the board. Where there is no internal audit function, an outsourced internal audit function can provide that independence from the first month.' },
        { p: 'Continuous audit is an internal audit method, not a replacement for the statutory audit. For the full comparison of the two roles, see [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]], and for the business case, [[blog/why-internal-audit-matters/|why internal audit matters]].' },
        { h2: 'Does continuous auditing replace your external auditor?' },
        { p: 'No. Continuous auditing complements the external audit; it does not replace the auditor’s independent opinion. Under ISA 610 (Revised 2013) the external auditor decides whether and how far to use the internal audit function’s work, so better internal evidence can make the annual audit smoother, but reliance is never automatic.' },
        { p: 'What helps is evidence the auditor can follow. Findings are classified against ISA, the evidence trail is already there, and the AI run log is retained for seven years by default. Offer your external auditor the run log on day one, and agree early which tests they would find useful.' },
        { p: 'If you do not have reviewers in-house, our [[services/internal-audit/|internal audit service]] provides licensed auditors who run and sign the continuous review, with the Auditor agent doing the coverage.' }
      ],
      sources: [
        { label: 'ACFE, “Occupational Fraud 2026: A Report to the Nations” (press release, 19 May 2026)', url: 'https://www.acfe.com/about-the-acfe/newsroom-for-media/press-releases/press-release-detail?s=report-to-the-' },
        { label: 'IAASB, ISA 240 (Revised), The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
        { label: 'IAASB, “IAASB Revises Fraud Standard to Enhance Public Trust” (July 2025)', url: 'https://www.iaasb.org/news-events/2025-07/iaasb-revises-fraud-standard-enhance-public-trust' },
        { label: 'The IIA, Global Internal Audit Standards (effective 9 January 2025)', url: 'https://www.theiia.org/en/standards/' }
      ]
    },
    {
      slug: 'agents-draft-people-approve',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a stack of dashed draft documents and one approved document outlined and sealed in cyan.' },
      topic: 'intelligence',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-16',
      updated: '2026-11-30',
      title: 'Agents draft, people approve: human approval controls for AI in accounting',
      metaTitle: 'AI in Accounting: Agents Draft, People Approve',
      dek: 'The one rule in MFT Intelligence that is not negotiable, how it turns AI from a report generator into a controlled part of the close, and the questions to ask any AI tool that touches your ledger.',
      description: 'Human approval controls for AI in accounting: why AI agents should only draft entries, how materiality-tiered approval works, and what to ask any AI tool.',
      keywords: [
        'human approval AI accounting',
        'human in the loop AI finance',
        'AI agents journal entries approval',
        'AI governance accounting controls',
        'AI audit trail',
        'MFT Intelligence'
      ],
      about: ['Artificial intelligence in accounting', 'Internal control', 'Audit trail', 'ISA 320', 'MFT Intelligence', 'Odoo'],
      body: [
        { p: 'The obvious way to build an AI accountant is to let it post. It is also the fastest way to lose the trust of an audit committee. When we designed execution into MFT Intelligence, we started from the opposite end: what would a careful reviewer need to see before letting a machine touch the ledger at all?' },
        { p: 'Human approval for AI in accounting means that an AI agent may prepare a journal entry, adjustment or finding, but only a named, authorised person can turn it into a posting, and every step is logged. This article explains the rules we enforce, why each exists, how materiality-tiered approval works, and the questions any finance team should ask before connecting an AI tool to its books.' },
        { h2: 'Why should AI agents draft entries instead of posting them?' },
        { p: 'AI agents should draft rather than post because accountability for the ledger cannot be delegated to software. A model can be right ninety-nine times and confidently wrong the hundredth, and an entry posted without a person’s decision leaves nobody who can explain it to an auditor, a tax authority or a board.' },
        { p: 'Drafting keeps the benefit and removes the risk. The agent does the reading, matching and preparation that take an accountant hours; the person spends minutes checking the evidence and deciding. The decision, and the responsibility for it, stay where internal control frameworks have always put them: with an identified individual who has the authority to make it.' },
        { h2: 'What are the three rules, and how are they enforced in code?' },
        { ul: [
          'Agents only draft. A correcting journal entry or a stock adjustment is a proposal with its evidence attached, never a posting.',
          'Approval is by name and by tier. A registered person approves below your ISA 320 materiality threshold; at or above it, a second registered reviewer or manager must approve too. Unregistered names are refused.',
          'Nothing is deleted. A wrong entry is corrected by a new reversing entry that references the original, approved by the same tiers.'
        ] },
        { p: 'Each rule closes a specific failure. Drafting prevents an unreviewed posting. Named, tiered approval prevents both rubber-stamping and one person approving something large alone. Reversal instead of deletion keeps the history intact, so the ledger always shows what happened and who corrected it.' },
        { h2: 'How does materiality-tiered approval work?' },
        { p: 'Materiality-tiered approval sets the number of approvers by the size of the draft relative to a documented threshold: one registered approver below it, two at or above it. The threshold is the one calculated for your business under the method in [[blog/materiality-isa-320-threshold/|our guide to the ISA 320 materiality threshold]], not a round number chosen by the software.' },
        { table: {
          caption: 'Materiality-tiered approval for AI-drafted entries',
          head: ['Draft compared with your threshold', 'Who must approve', 'What the approver checks'],
          rows: [
            ['Below the threshold', 'One registered approver', 'The cited records support the entry, the accounts and period are right'],
            ['At or above the threshold', 'A registered approver and a second registered reviewer or manager', 'The same checks, plus whether the size and nature of the correction should be escalated or disclosed'],
            ['A reversal of an earlier entry', 'The same tier as the entry being reversed', 'That the reversal references the original and explains why it was wrong'],
            ['Any draft from an unregistered or self-approving user', 'Refused', 'Nothing: the system does not accept the approval']
          ]
        } },
        { p: 'The logic works without any amounts in this article: if a draft correction is smaller than your documented threshold, one person signs; if it is equal or larger, two people sign. Several small drafts that relate to the same cause should be read together, because splitting a correction to stay under a line is exactly the pattern a reviewer must notice.' },
        { h2: 'What does “evidence or silence” mean?' },
        { p: 'Every finding an agent produces must cite the record ids it actually retrieved in that run. A finding that cites nothing, or quotes a number that is not in the cited records, is rejected by the evidence gate and shown to the reviewer struck through, never as a fact. The agent is allowed to say it found nothing. It is not allowed to guess.' },
        { p: 'This is the control that makes AI output usable as a working paper. A reviewer can open each cited record and check it, which is how evidence has always been reviewed. Why language models need this gate, and how it relates to the audit trail, is explained in [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].' },
        { h2: 'What should the AI run log record?' },
        { p: 'Every run records which model processed the data and whether it ran in the cloud, the tokens used, the client and the task, and every approval, execution and reversal with the resulting entry id. The log is kept for seven years by default, in line with working-paper conventions. When a client’s auditor asks how a number got there, the answer is a line in a file, not a meeting.' },
        { p: 'Auditing standards are moving towards technology-generated evidence. In August 2026 the IAASB issued exposure drafts revising ISA 500, ISA 330 and ISA 520 to address the increased use of technology, with comments due by 15 December 2026. They are drafts, but the direction is clear: evidence produced with technology will be judged on whether its source and processing can be traced. A run log is how you show that.' },
        { quote: 'Governance that lives in a document gets waived. Governance that lives in code gets a pull request.' },
        { h2: 'What should you ask before connecting any AI tool to your ledger?' },
        { p: 'Before you connect an AI tool to your books, ask questions whose answers you can verify, not ones that invite a sales pitch. These are the questions we would ask of any provider, ourselves included.' },
        { ol: [
          'Can the tool post, pay or delete on its own? If yes, under which user, and who approved that access?',
          'Is approval tied to named, registered people, and does the number of approvers depend on a documented threshold?',
          'Can a requester approve their own draft? The answer should be no, as in any [[blog/ai-segregation-of-duties-internal-controls/|segregation of duties design that includes AI agents]].',
          'Does every finding cite the records it came from, and what happens to a finding that cites nothing?',
          'How are mistakes corrected: by reversal with a reference, or by editing and deleting?',
          'What does the run log record, who can read it, and how long is it kept?',
          'Which model provider processes the data, where, and which records leave your system for each run?',
          'Will your external auditor be able to follow the trail without the vendor in the room?'
        ] },
        { h2: 'What mistakes do finance teams make with AI approvals?' },
        { ul: [
          'Approving in bulk: a queue of drafts accepted with one click is an approval in name only.',
          'Giving the AI service account posting rights “for convenience”, which bypasses every rule above.',
          'Letting the person who configured a rule also approve the entries it produces.',
          'Treating an AI flag as a conclusion. A flag is a question for a person to answer, never proof of error or fraud.',
          'Keeping logs only as long as the vendor contract, instead of as long as the working papers.'
        ] },
        { p: 'The same principles apply to AI built into the ERP. If you are evaluating Odoo’s native agents, our notes on [[blog/odoo-20-ai-agents-finance-controls/|Odoo 20 AI agents and finance controls]] map these questions onto Odoo’s own settings.' },
        { h2: 'Where is MFT Intelligence today?' },
        { p: 'The Auditor and Virtual CFO agents are available as a managed service, delivered today from a ledger export, with MFT accountants reviewing every output. The execution path is built and tested; live write-back to Odoo is configured per client once their connector is in place, and until then approved drafts are handed to the team as ready-to-post entries. The same two agents are being built into the SEG report pipeline so that, once switched on, each report gets an AI review before a person reviews it. That integration switches on only after the AI-processing disclosure is published in the platform’s terms.' },
        { p: 'You can see what the [[intelligence/auditor/|Auditor agent]] delivers, or talk to us through our [[services/internal-audit/|internal audit service]] if you want the reviewers as well as the coverage.' }
      ],
      sources: [
        { label: 'IAASB, “Project update: ISA 500, Audit Evidence” (exposure drafts on ISA 500, ISA 330 and ISA 520, August 2026)', url: 'https://www.iaasb.org/publications/project-update-isa-500-audit-evidence' },
        { label: 'IAASB, ISA 320 “Materiality in Planning and Performing an Audit” (IAASB Handbook text, hosted by IFAC)', url: 'https://www.ifac.org/_flysystem/azure-private/publications/files/A019%202012%20IAASB%20Handbook%20ISA%20320.pdf' },
        { label: 'The IIA, Global Internal Audit Standards (effective 9 January 2025)', url: 'https://www.theiia.org/en/standards/' }
      ]
    }
  ]
};
