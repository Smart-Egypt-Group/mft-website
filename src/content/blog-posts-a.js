// Blog posts batch A: Egyptian VAT and e-receipts, Saudi Zakat versus income tax, and three Odoo finance guides.
// Same rules as blog.en.js / blog.ar.js: no client amounts, no long dashes, methodology or MFT practice only.
module.exports = {
  en: [
    {
      slug: 'egypt-vat-return-odoo',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a tax return form with output and input boxes and the net position highlighted in cyan.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-08-01',
      updated: '2026-12-02',
      title: 'Egypt VAT return from Odoo: a monthly method without the spreadsheet',
      metaTitle: 'Egypt VAT Return from Odoo: Monthly Method',
      dek: 'The return should come out of the ledger, and the ledger should agree with what the Egyptian Tax Authority already holds from your e-invoices and e-receipts.',
      description: 'How to prepare the Egypt VAT return from Odoo each month: due date, tax grid mapping, GL reconciliation, matching ETA e-invoices and the mistakes to avoid.',
      keywords: [
        'Egypt VAT return',
        'Egypt VAT return Odoo',
        'monthly VAT return Egypt deadline',
        'Odoo tax report Egypt',
        'VAT reconciliation general ledger',
        'ETA e-invoice VAT matching'
      ],
      about: ['Value Added Tax Law No. 67 of 2016', 'Unified Tax Procedures Law No. 206 of 2020', 'Egyptian Tax Authority (ETA)', 'Electronic invoicing', 'Odoo'],
      answer: 'Prepare the Egypt VAT return from Odoo’s tax report, not a spreadsheet. Map every tax in use to the correct tax grid, reconcile output and input VAT on the report to the VAT accounts in the general ledger, match sales and purchases to the documents accepted on the ETA portal, file within the month after the tax period, then lock the period in Odoo.',
      takeaways: [
        'The monthly return is due within the month following the end of the tax period, under Law No. 206 of 2020.',
        'Every tax in use must map to the right tax grid, for invoices and for refunds, including the new codes needed since Law No. 149 of 2026 (business leases, 5% medical devices).',
        'The tax report and the VAT account movements must agree before you file.',
        'Output and input tax should match what the ETA already holds from e-invoices and e-receipts.',
        'Lock the declared period in Odoo once the return is filed.'
      ],
      body: [
        { p: 'In many Egyptian companies the Egypt VAT return is still prepared in a spreadsheet that starts from an Odoo export and ends in a figure someone types into the Egyptian Tax Authority portal. The spreadsheet works until the month it does not: a credit note posted after the export, a purchase invoice without a valid tax registration number, an e-invoice that was rejected and never resubmitted. The return should come out of the ledger, and the ledger should agree with what the Authority already holds.' },
        { h2: 'What is the Egypt VAT return?' },
        { p: 'The Egypt VAT return is the monthly declaration in which a registered person reports, for each tax period, the output tax charged on taxable supplies, the input tax deductible on purchases and imports, and the net amount payable or carried forward. It is governed by the Value Added Tax Law No. 67 of 2016 and its Executive Regulations, with filing procedures set by the Unified Tax Procedures Law No. 206 of 2020.' },
        { p: 'The general rate under Law No. 67 of 2016 is 14%. Some supplies are exempt, exports are generally zero-rated, and goods and services listed in the law’s schedule carry schedule (table) tax under their own rules. Each treatment must land on its own line of the return, which means each must be distinguishable in Odoo before the month starts, not reconstructed after it ends.' },
        { h2: 'When is the Egypt VAT return due?' },
        { p: 'The monthly VAT return is due within the month following the end of the tax period. Law No. 206 of 2020 shortened the previous two-month window to one month, and a return is still required for a month with no taxable activity. Payment of the net tax follows the same timetable.' },
        { p: 'Two practical cautions. First, if a deadline falls on an official holiday, confirm the treatment for that month with the ETA rather than assuming. Second, the VAT law was amended by Law No. 157 of 2025, effective 18 July 2025, which changed the treatment of several goods and services, including moving construction and contracting work from the 5% schedule rate to the general rate. If your company supplies anything named in that amendment, review your tax setup and contracts against the current text with your tax adviser. Businesses registered under a simplified regime for small enterprises should also confirm their own filing cycle.' },
        { h2: 'What did Law No. 149 of 2026 change for the VAT return?' },
        { p: 'Since 29 July 2026, Law No. 149 of 2026 has changed several VAT treatments that reach the monthly return. It was published in the Official Gazette on 28 July 2026 as part of Egypt’s second tax facilitation package, summarised in [[blog/egypt-new-tax-laws-2025-2026/|our overview of the new tax laws in Egypt]]. The changes below are as reported by PwC and Deloitte as of 2 December 2026; several depend on executive regulations still being amended, so confirm each code with your tax adviser before you change it.' },
        { table: {
          caption: 'Law No. 149 of 2026: VAT changes that affect the return and the Odoo tax setup (in force since 29 July 2026)',
          head: ['Change', 'What it means on the return', 'What to do in Odoo'],
          rows: [
            ['Leasing of buildings and units used for a business activity becomes taxable, with specified exceptions (PwC: at the standard rate)', 'Rent invoiced by a landlord on such premises now carries output tax; tenants may have input tax to support', 'Create a separate tax for taxable business leases, keep exempt residential rent on its own exempt tax, and review every lease contract for the treatment that applies'],
            ['Medical devices used to produce goods or provide services move to a reduced 5% rate', 'Output tax at 5% on those supplies, on its own line', 'Add a dedicated 5% tax with its own grids; never edit the 14% tax'],
            ['Natural gas loses its exemption; gypsum and household soap and detergents move to the standard rate', 'Supplies previously reported as exempt or at another rate now carry output tax', 'Re-map the tax on the affected products and check open sales orders and price lists'],
            ['Excess input credit refunds: the waiting period falls from more than six to more than four consecutive tax periods, and to more than three months for small enterprises covered by Law No. 6 of 2025', 'A credit carried forward can become refundable sooner', 'Track the credit balance per period so the refund request can be filed as soon as it qualifies']
          ]
        } },
        { p: 'The procedures side changed too. Law No. 150 of 2026 lets the ETA issue a temporary tax card valid for eight months to a new business completing its establishment, and that card cannot be used to issue e-invoices or e-receipts, according to PwC. A newly established supplier may therefore not yet be able to give you an e-invoice; check its registration status before you rely on its documents to support input tax.' },
        { h2: 'Which taxes must be configured in Odoo before the month starts?' },
        { p: 'Every tax in Odoo carries tax grids that tell the system which line of the tax report the base and the tax belong to. The Egyptian localization (the l10n_eg module) provides a starting set. The real work is checking that every tax actually in use, including any created by hand during the first year, maps to the correct grid for both the base and the tax amount, and for both invoices and refunds.' },
        { table: {
          caption: 'Typical Egyptian VAT treatments and what each needs in Odoo',
          head: ['Supply type', 'Treatment on the return', 'What Odoo needs'],
          rows: [
            ['Local taxable sales', 'Output tax at the general rate (14%)', 'A sales tax with base and tax on separate grids, plus its refund mapping'],
            ['Exports', 'Generally zero-rated, reported separately', 'A dedicated 0% export tax and a fiscal position for foreign customers'],
            ['Exempt supplies', 'Reported as exempt, no output tax', 'A distinct exempt tax, never a generic 0% tax'],
            ['Schedule (table) goods and services', 'Schedule tax under its own rules', 'Separate taxes per schedule item, reviewed after each amendment'],
            ['Reduced-rate supplies (5% for medical devices used in production since 29 July 2026)', 'Output tax at the reduced rate, reported separately', 'A distinct 5% tax with its own grids, never a renamed 14% tax'],
            ['Leases of premises used for a business activity (since 29 July 2026)', 'Taxable under Law No. 149 of 2026 unless an exception applies; residential rent stays exempt', 'A dedicated lease tax on the rent product, separate from the exempt rent tax'],
            ['Local purchases', 'Deductible input tax if conditions are met', 'A purchase tax mapped to the input grid, with the supplier’s tax number required'],
            ['Imports', 'VAT paid at customs, deductible with customs documents', 'Import VAT recorded against the customs declaration, not the supplier invoice']
          ]
        } },
        { h2: 'How do you prepare the Egypt VAT return from Odoo, step by step?' },
        { ol: [
          'Confirm that every sales invoice and credit note for the month is posted in Odoo and accepted on the ETA e-invoicing system, and that retail sales are covered by accepted e-receipts.',
          'Confirm that every vendor bill received for the month is posted, with the supplier’s tax registration number and a matching e-invoice where one is required.',
          'Run a duplicate check on vendor reference, supplier and amount, and remove any second posting before it reaches the return.',
          'Run Odoo’s tax report for the period and review each line against the prior month for unusual movements.',
          'Reconcile the tax report to the VAT accounts in the general ledger, as described in the next section.',
          'Compare sales and purchases on the report with the documents accepted on the ETA portal, and clear every difference.',
          'Post the VAT settlement entry that moves output and input VAT to the payable or carry-forward account.',
          'File and pay by the deadline, keep the filed return and the reconciliation together, then set the tax return lock date in Odoo.'
        ] },
        { h2: 'How do you reconcile the VAT report to the general ledger?' },
        { p: 'The VAT report and the VAT accounts must agree because both are computed from the same journal items: the report groups them by tax grid and the ledger groups them by account. If the two disagree, something was posted to a VAT account without a tax grid, usually a manual journal entry, or a tax was configured to post to the wrong account. The reconciliation is short and monthly:' },
        { ul: [
          'The movement on the output VAT account for the period equals the output tax on the report.',
          'The movement on the input VAT account for the period equals the deductible input tax on the report.',
          'Any difference is traced to specific journal items, and every manual entry to a VAT account is reviewed and justified.',
          'The settlement entry clears both accounts to the payable or carry-forward account, so the next period opens clean.'
        ] },
        { p: 'Fix the configuration that caused a difference, not only the entry. A tax that posts to the wrong account will create the same difference next month.' },
        { h2: 'How does the VAT return link to ETA e-invoices and e-receipts?' },
        { p: 'Output tax on the return should agree with the e-invoices and e-receipts your company submitted and the Authority accepted for the period, after credit and debit notes. Since e-invoicing became mandatory, the ETA receives every B2B invoice your company issues, and every one your suppliers issue to you, as structured data. For consumer sales, the [[blog/egypt-e-receipt-b2c/|e-receipt system]] gives the Authority the same visibility at the till.' },
        { p: 'Before filing, compare the Odoo sales journal with the list of accepted documents on the portal and investigate three populations: documents in Odoo that were never accepted, documents accepted by the Authority that are not in Odoo, and documents whose amount or date differs between the two. Most of these trace back to the setup issues covered in [[blog/egypt-eta-einvoicing-odoo-mistakes/|the most common ETA e-invoicing mistakes in Odoo]].' },
        { p: 'Run the same comparison on the purchase side. It catches vendor bills recorded from paper or PDF where no valid e-invoice exists. The conditions for deducting input tax have tightened as e-invoicing has rolled out, so check the current ETA guidance on what supports input tax for the period in question before you claim it.' },
        { h2: 'What are the most common Egypt VAT return mistakes?' },
        { ul: [
          'Timing errors on output tax: an invoice dated in one month and posted in the next, or a credit note issued without reference to the original invoice.',
          'Input tax claimed on a purchase whose supplier document does not meet the deduction conditions, including bills with no matching e-invoice.',
          'The same vendor bill entered twice, so its input tax is claimed twice.',
          'Exports and exempt sales recorded under one generic 0% tax, so they cannot be separated on the return.',
          'Manual journal entries posted directly to VAT accounts without a tax, which break the report to ledger agreement.',
          'Taxes created by any user who needs one in a hurry, with no tax grids and no review.',
          'No lock after filing, so a later posting silently changes a period already declared.'
        ] },
        { p: 'Our practice is to restrict who can create or edit taxes, require the supplier’s tax registration number on any vendor bill that carries input VAT, and treat the duplicate check as a control, not a courtesy. Who can do what in Odoo is covered in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
        { quote: 'If the return cannot be rebuilt from the ledger in ten minutes, it was not prepared from the ledger.' },
        { p: 'At year-end the monthly VAT reconciliations roll up into one annual check against the e-invoices and the ledger, covered in the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]].' },
        { h2: 'Where does the VAT return sit in the monthly close?' },
        { p: 'The VAT work belongs inside the month-end close, after bank reconciliation and before the period is locked. Our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]] puts it in that order for a reason: a VAT figure prepared before the bank and payables are reconciled will move again.' },
        { p: 'Once the return is filed, set the tax return lock date in Odoo so that nothing can be posted into a declared period without a deliberate, logged change. When MFT runs an [[services/odoo-erp/|Odoo implementation]] for Egyptian companies, tax grid mapping and this reconciliation are acceptance tests, not later improvements, and our [[services/tax-solutions/|tax team]] reviews the first returns produced from the new system.' }
      ],
      faq: [
        { q: 'What is the standard VAT rate in Egypt?', a: 'The general rate under Value Added Tax Law No. 67 of 2016 is 14%. Some supplies are exempt, exports are generally zero-rated, and items in the law’s schedule carry schedule tax under their own rules. Since 29 July 2026, Law No. 149 of 2026 has also applied a reduced 5% rate to medical devices used in production, so each treatment needs its own tax in Odoo.' },
        { q: 'Is commercial rent subject to VAT in Egypt?', a: 'Since 29 July 2026, Law No. 149 of 2026 has made the leasing of buildings and units used for a business activity taxable, with specified exceptions; PwC reports the standard rate. Residential rent remains exempt. Because the executive regulations were still being amended, confirm the treatment of each lease with your tax adviser before you invoice.' },
        { q: 'Do I have to file a VAT return in a month with no sales?', a: 'Yes. A registered person files the monthly return even when there was no taxable activity in the period. Filing a nil return on time avoids late filing exposure and keeps the return history complete.' },
        { q: 'Can Odoo produce the Egyptian VAT return automatically?', a: 'Odoo produces a tax report from the tax grids configured in the Egyptian localization. It is only as accurate as the tax mapping and the postings behind it, so reconcile it to the ledger and to the ETA portal before you file.' },
        { q: 'Why does my VAT report not match the general ledger?', a: 'Usually a manual journal entry was posted to a VAT account without a tax, or a tax posts to the wrong account. Trace the difference to individual journal items and fix the configuration as well as the entry, or it will recur.' },
        { q: 'Can I deduct input VAT on a purchase without an e-invoice?', a: 'Check the current ETA guidance for the period, because the conditions for deducting input tax have tightened as e-invoicing has been rolled out. As a working rule, treat a purchase with no valid supplier e-invoice as unsupported until your tax adviser confirms otherwise.' }
      ],
      sources: [
        { label: 'Egyptian Tax Authority, Value Added Tax Law No. 67 of 2016 (English translation)', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
        { label: 'Egyptian Tax Authority, Executive Regulations of the VAT Law (English translation)', url: 'https://eta.gov.eg/sites/default/files/2024-02/VAT-Executive-Regulations-English.pdf' },
        { label: 'PwC Worldwide Tax Summaries, Egypt: tax administration (monthly VAT return deadline)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
        { label: 'EY Global Tax News, "Egypt introduces significant VAT updates on certain goods and services" (Law No. 157 of 2025, 22 July 2025)', url: 'https://taxnews.ey.com/news/2025-1554-egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
        { label: 'PwC Middle East, "Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026" (Big Four alert)', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
        { label: 'Deloitte Middle East, "Key changes to Egypt’s VAT law" (Law No. 149 of 2026, Big Four alert)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/key-changes-to-egypts-vat-law.html' },
        { label: 'Odoo 18.0 documentation, Egypt fiscal localization', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'Odoo 19.0 documentation, Tax return (VAT report)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
      ]
    },
    {
      slug: 'egypt-e-receipt-b2c',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a till receipt with item lines, its total highlighted in cyan and a QR block below.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-08-02',
      updated: '2026-12-02',
      title: 'Egypt e-receipt system: what retailers must do and what Odoo POS needs',
      metaTitle: 'Egypt E-Receipt System: Retail and Odoo POS Guide',
      dek: 'E-invoicing covered sales between businesses. The e-receipt covers sales to consumers, at the till, as they happen, and it is a different project.',
      description: 'What Egypt’s e-receipt system requires from B2C sellers, how it differs from e-invoicing, the Odoo POS setup, daily reconciliation and the go-live steps.',
      keywords: [
        'Egypt e-receipt system',
        'ETA e-receipt B2C',
        'electronic receipt Egypt Odoo POS',
        'e-receipt vs e-invoice Egypt',
        'POS registration Egyptian Tax Authority'
      ],
      about: ['Egyptian Tax Authority (ETA)', 'Electronic receipt (e-receipt)', 'Electronic invoicing', 'Point of sale', 'Odoo'],
      answer: 'Egypt’s e-receipt system requires taxpayers named in ETA obligation resolutions to issue every sale to a final consumer as an electronic receipt and transmit it to the Egyptian Tax Authority. Each receipt carries the seller’s registration number, the registered POS device serial number and a QR code. It runs at the till in high volume, so devices, product data, returns and daily reconciliation must all be ready.',
      takeaways: [
        'E-receipts cover B2C sales at the point of sale; e-invoices cover B2B sales.',
        'The ETA has phased the system in since 2022 through resolutions that name the obliged taxpayers.',
        'Each POS device is part of the compliance setup and must be registered; since 29 July 2026, a temporary tax card cannot be used to issue e-receipts.',
        'Returns must reference the original receipt, never be typed as a negative sale.',
        'Reconcile POS sessions, accepted receipts and bank deposits every day.'
      ],
      body: [
        { p: 'Egyptian companies have spent recent years bringing their B2B invoices onto the Egyptian Tax Authority’s e-invoicing system. For retailers, restaurants, pharmacies and anyone else who sells to individuals, the Egypt e-receipt system is the second half of the same policy: the Authority sees consumer sales as they happen, not when the VAT return is filed.' },
        { h2: 'What is the Egypt e-receipt system?' },
        { p: 'The Egypt e-receipt system is the ETA platform through which a business issues each sale to a final consumer as a structured electronic receipt and transmits it to the Authority, instead of printing a paper slip the Authority never sees. Under the ETA’s published receipt specification, each receipt carries mandatory fields including the issuer’s registration number and the serial number of the POS device that issued it, together with the items, the tax and the totals.' },
        { p: 'The printed or digital receipt also carries a QR code. The ETA’s receipt issuance guidance defines its content as a single line built from the receipt URL, the total and the issuer’s registration number, so a customer or inspector can check the receipt against the Authority’s record. For finance, the practical consequence is that the Authority now holds an independent, receipt-level record of retail sales that can be compared with the VAT return at any time.' },
        { h2: 'Who must issue e-receipts, and from when?' },
        { p: 'The obligation applies to taxpayers named in ETA obligation resolutions, phase by phase. The Ministry of Finance ran a trial from April 2022, and the first mandatory group of large retailers started in July 2022. Further groups followed: KPMG reported a phase effective 15 January 2025 and a further phase under ETA Resolution No. 281 of 2025, effective 15 September 2025, and the ETA has continued to issue resolutions after that.' },
        { p: 'Do not rely on a date heard from a peer or a supplier. Each resolution attaches a list of named taxpayers, and the ETA provides an inquiry service on its website to check whether your registration number is included and from which date. Record the resolution number and effective date in your compliance file.' },
        { h2: 'What changed for B2C sellers in July 2026?' },
        { p: 'Since 29 July 2026, three changes in Egypt’s second tax facilitation package affect businesses that sell to consumers. They come from Laws No. 149 and 150 of 2026, published in the Official Gazette on 28 July 2026 and summarised in [[blog/egypt-new-tax-laws-2025-2026/|our overview of the new tax laws in Egypt]]. The points below are as reported by PwC as of 2 December 2026.' },
        { ul: [
          'Temporary tax card: under Law No. 150 of 2026, the ETA may issue a temporary tax card valid for eight months so a new business can complete its establishment and licensing. The card cannot be used to issue e-invoices or e-receipts, so a new store or brand cannot start issuing e-receipts on it. Plan the opening date around the permanent registration, not the temporary card.',
          'Bookkeeping for all: Law No. 150 of 2026 requires books and records regardless of turnover, taking into account the facilitations for small projects under Law No. 6 of 2025. A small retailer that relied on the till slip alone now needs books that reconcile to its accepted receipts.',
          'Tax per item at the till: under Law No. 149 of 2026, household soap and detergents moved to the standard VAT rate. Supermarkets, grocers and other retailers of these products should check the tax on every affected item in the POS master data, because a wrong tax at the till is repeated on every receipt. The reduced 5% rate for medical devices applies to devices used to produce goods or provide services, so do not apply it to consumer sales without your adviser’s confirmation.'
        ] },
        { h2: 'What is the difference between an e-receipt and an e-invoice in Egypt?' },
        { table: {
          caption: 'Egypt e-invoice and e-receipt compared on the points that change the project',
          head: ['Point', 'E-invoice (B2B)', 'E-receipt (B2C)'],
          rows: [
            ['Buyer', 'A registered business with a tax number', 'Mainly final consumers, usually with no tax number'],
            ['Where it is created', 'Back office, by accounting or sales staff', 'At the till, often by cashiers with no accounting role'],
            ['Volume', 'Tens or hundreds a month for many companies', 'Potentially thousands a day across branches'],
            ['Device', 'No device registration for the document itself', 'Each issuing POS device is registered and its serial number appears on the receipt'],
            ['Failure mode', 'An invoice can wait an hour for a fix', 'A queue at the till cannot wait'],
            ['Main finance control', 'Monthly match of accepted invoices to the sales journal', 'Daily match of POS sessions, accepted receipts and bank deposits']
          ]
        } },
        { h2: 'What does the Odoo POS setup need for e-receipts?' },
        { p: 'Odoo’s official Egyptian localization documents ETA e-invoicing through the l10n_eg_edi_eta module, available from Odoo 15.0. For point of sale e-receipts, the connection may come from a module in your version, a connector on the Odoo Apps store or a certified integrator, so confirm which one before you plan the timeline, and test it against the ETA’s pre-production environment. Whatever the connector, the project has the same parts:' },
        { ul: [
          'Registration of each branch and each POS device with the Authority, mapped one to one to the POS configurations in Odoo.',
          'Product master data with valid item codes (GS1 or EGS) and the correct tax on every item sold at the till, including services, deposits and bundles.',
          'Returns and refunds issued as return receipts that reference the original receipt, never as a negative sale typed by hand.',
          'A tested plan for connectivity loss: how receipts are queued, numbered and transmitted once the line returns, within what the specification allows.',
          'A receipt layout with the QR code and required fields, printed and tested on the actual printers in the stores.',
          'Separate credentials for pre-production and production, switched deliberately at go-live.'
        ] },
        { h2: 'How do you prepare a store for go-live?' },
        { ol: [
          'Confirm the resolution and effective date that apply to your registration number, and list every branch and device that sells to consumers.',
          'Clean the product master: item codes, tax per item, units of measure and any items sold without a code.',
          'Register the devices and branches on the ETA side and configure the matching POS records in Odoo.',
          'Test every receipt type in pre-production: sale, return, exchange, discount, promotion, void and a mixed payment.',
          'Simulate a connection loss and confirm the queued receipts are transmitted and accepted afterwards.',
          'Train cashiers on returns and exchanges, which is where most errors start.',
          'Switch one pilot branch to production, reconcile it daily for a week, then roll out branch by branch.'
        ] },
        { h2: 'How should finance reconcile e-receipts every day?' },
        { p: 'Finance should reconcile three records of every sale each day: the POS session, the receipts accepted by the Authority and the money actually banked. A sound routine compares, per device and per day, the POS session totals, the accepted receipts and the cash and card amounts deposited. Differences fall into a few patterns: receipts stuck in a transmission queue, sessions closed without posting, refunds processed outside the system, and card settlements that arrive net of fees on a different day.' },
        { p: 'Monthly, the output VAT on retail sales in the [[blog/egypt-vat-return-odoo/|Egypt VAT return]] should agree with the accepted receipts after returns. If it does not, either the return is wrong or the receipts are, and the Authority can see both. The bank side of the routine follows the same logic as our note on [[blog/bank-reconciliation-controls/|bank reconciliation controls]].' },
        { quote: 'At the till, compliance is a cashier’s habit. Design the system so the correct habit is the easy one.' },
        { h2: 'Which e-receipt controls should internal audit test?' },
        { p: 'Internal audit should test that every consumer sale reached the Authority, that every return is linked to a real sale, and that the device list is complete. These are tests on the full population, not a sample, because the data already exists in Odoo and on the ETA side:' },
        { ul: [
          'Completeness: every POS session for the period has accepted receipts that add up to its total, with no gaps in receipt numbering per device.',
          'Device coverage: every device that posted sales in Odoo appears on the list registered with the ETA, and no registered device is idle without explanation.',
          'Returns: every return receipt references an original receipt from the same branch, issued before the return, for at least the returned quantity.',
          'Voids and discounts: voids, manual discounts and price overrides are reviewed by user, branch and hour for unusual concentrations.',
          'Cash: cash deposits agree with cash sales per session, and differences are explained the same week.'
        ] },
        { p: 'A finding here is a question to answer, not proof of wrongdoing. Most exceptions turn out to be configuration or training issues, which is exactly why they are worth finding early. The method is the same one described in [[blog/full-population-testing-ai-vs-sampling/|full-population testing instead of sampling]].' },
        { h2: 'Where do e-receipt implementations usually go wrong?' },
        { ul: [
          'A device added at a new branch and never registered, so its sales are issued outside the system.',
          'A promotion configured with a discount the receipt format cannot express.',
          'Cashiers trained on the old register and taught nothing about returns.',
          'Product codes loaded in bulk without checking the tax on each item.',
          'No owner in finance, so queue failures are noticed only at the VAT return.'
        ] },
        { p: 'Many of these problems are in the store, not in the connector. That is why we treat e-receipts as an operations project with an accounting owner. The same discipline appears in [[blog/egypt-eta-einvoicing-odoo-mistakes/|our list of ETA e-invoicing mistakes in Odoo]], and the configuration work sits inside MFT’s [[services/odoo-erp/|Odoo ERP service]], where every receipt type is tested before the first store switches over.' }
      ],
      faq: [
        { q: 'Does the e-receipt replace the e-invoice for sales to companies?', a: 'No. Sales to registered businesses remain on the e-invoicing system. The e-receipt covers sales to final consumers, so a business that sells to both runs the two systems side by side and must classify each sale correctly.' },
        { q: 'Does Odoo support the Egyptian e-receipt?', a: 'Odoo’s official Egyptian localization documents e-invoicing with the ETA. E-receipt support for point of sale depends on your version, your edition and the connector you use, so confirm the connector and test every receipt type, including returns, in pre-production before go-live.' },
        { q: 'How do I know if my company is required to issue e-receipts?', a: 'Check the ETA obligation resolutions and the inquiry service on the ETA website using your tax registration number. Each resolution names the obliged taxpayers and the date from which they must issue e-receipts.' },
        { q: 'Can a new business issue e-receipts with a temporary tax card?', a: 'No. Under Law No. 150 of 2026, in force since 29 July 2026, the temporary tax card is valid for eight months to complete establishment and licensing, and it cannot be used to issue e-invoices or e-receipts, according to PwC. Plan the start of B2C sales around the permanent registration.' },
        { q: 'How should returns be handled under the e-receipt system?', a: 'Issue a return receipt that references the original receipt, through the POS. A negative sale typed by hand breaks the link to the original and leaves the Authority’s record and your ledger out of step.' },
        { q: 'What should we do when the internet connection drops at a branch?', a: 'Follow a tested offline procedure: receipts are queued and numbered locally, then transmitted once the connection returns, within the limits the ETA specification allows. Check the queue every day as part of the reconciliation.' }
      ],
      sources: [
        { label: 'Egyptian Tax Authority SDK, Receipt document specification v1.2', url: 'https://sdk.invoicing.eta.gov.eg/documents/receipt-v1-2/' },
        { label: 'Egyptian Tax Authority SDK, Receipt issuance FAQ (QR code content)', url: 'https://sdk.invoicing.eta.gov.eg/receiptissuancefaq/' },
        { label: 'Egyptian Tax Authority, POS requirements v3.2', url: 'https://www.eta.gov.eg/sites/default/files/2023-02/POS-requirements_v3.2.pdf' },
        { label: 'KPMG TaxNewsFlash, "Egypt: Taxpayers required to comply with mandate to issue electronic receipts for B2C transactions" (January 2025)', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/01/tnf-egypt-taxpayers-required-comply-mandate-electronic-receipts-b2c-transactions.html' },
        { label: 'KPMG TaxNewsFlash, "Egypt: New taxpayers required to comply with mandate to issue electronic receipts for B2C transactions" (July 2025)', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/07/tnf-egypt-new-taxpayers-required-to-comply-with-mandate-to-issue-electronic-receipts-for-b2c-transactions.html' },
        { label: 'Egyptian Tax Authority, text of Law No. 150 of 2026 amending the Unified Tax Procedures Law (Arabic)', url: 'https://eta.gov.eg/sites/default/files/2026-08/law.no_.150.of_.2026.pdf' },
        { label: 'PwC Middle East, "Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026" (Big Four alert)', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
        { label: 'Odoo 18.0 documentation, Egypt fiscal localization', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' }
      ]
    },
    {
      slug: 'zakat-vs-corporate-income-tax-saudi',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a balance weighing two bases, one pan in navy and one in cyan.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-05-01',
      updated: '2026-11-30',
      title: 'Zakat vs corporate income tax in Saudi Arabia: who pays which, and what the ledger must show',
      metaTitle: 'Zakat vs Corporate Income Tax in Saudi Arabia',
      dek: 'Two systems run side by side and start from the same financial statements, but they measure different things and need different information from the books.',
      description: 'Zakat vs corporate income tax in Saudi Arabia: who pays which, the 2.5% and 20% bases, the 120-day deadline, mixed ownership and what the ledger must support.',
      keywords: [
        'zakat vs corporate income tax Saudi Arabia',
        'difference between zakat and income tax',
        'zakat base calculation Saudi',
        'Saudi corporate income tax 20%',
        'zakat return deadline 120 days',
        'mixed ownership zakat and tax'
      ],
      about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Zakat', 'Corporate income tax', 'Saudi Income Tax Law', 'Zakat Implementing Regulations'],
      answer: 'In Saudi Arabia, the share of a company owned by Saudi and GCC nationals is generally subject to zakat at 2.5% of a wealth-based zakat base, while the share owned by non-Saudi shareholders is subject to corporate income tax at 20% of taxable profit. Mixed-ownership companies pay both, split by ownership, and both returns are due within 120 days of year-end.',
      takeaways: [
        'Saudi and GCC ownership is generally subject to zakat; non-Saudi ownership to corporate income tax.',
        'Zakat is 2.5% of the zakat base for a Hijri year, pro-rated by days for other years; income tax is 20% of taxable profit.',
        'Both returns, and payment, are due within 120 days after the end of the financial year.',
        'Account classification often decides whether a balance is added to, deducted from or adjusted in each computation.',
        'Draft both computations at each quarter close, not only at year-end.'
      ],
      body: [
        { p: 'Saudi Arabia runs two systems side by side for companies: zakat and corporate income tax. Both are administered by the Zakat, Tax and Customs Authority (ZATCA), both are filed annually and both start from the financial statements. But zakat vs corporate income tax is not a choice a company makes. Each applies to a different owner, measures something different and needs different information from the ledger. A company that understands only one of them usually discovers the other during an assessment.' },
        { h2: 'What is the difference between zakat and corporate income tax?' },
        { p: 'Zakat is a levy on wealth, charged on the zakat base attributable to Saudi and GCC owners, while corporate income tax is a tax on profit, charged on the taxable income attributable to non-Saudi owners. Zakat asks what the company holds; income tax asks what it earned. That single difference explains why a loss-making company can still owe zakat, and why the same balance can matter for one computation and not the other.' },
        { table: {
          caption: 'Zakat and corporate income tax in Saudi Arabia, compared',
          head: ['Point', 'Zakat', 'Corporate income tax'],
          rows: [
            ['Who it applies to', 'The share owned by Saudi nationals and GCC nationals treated as Saudi', 'The share owned by non-Saudi shareholders'],
            ['What it measures', 'Wealth: the zakat base', 'Profit: taxable income'],
            ['Rate', '2.5% of the zakat base for a Hijri year, pro-rated by days for a Gregorian year', '20% of taxable profit (other rates for oil and hydrocarbon activities)'],
            ['Starting point', 'Sources of funds less deductible assets, plus adjusted net profit', 'Accounting profit adjusted for tax rules'],
            ['Loss year', 'Can still be payable if the base is positive', 'No tax on a tax loss; loss carry-forward rules apply'],
            ['Governing rules', 'Zakat Implementing Regulations (new regulations for years starting on or after 1 January 2024)', 'Income Tax Law and its Implementing Regulations'],
            ['Return and payment', 'Within 120 days after year-end', 'Within 120 days after year-end (Article 60 of the Income Tax Law)']
          ]
        } },
        { h2: 'Who pays zakat and who pays income tax in Saudi Arabia?' },
        { p: 'The dividing line is ownership. As a general rule:' },
        { ul: [
          'The share owned by Saudi nationals, and by GCC nationals treated as Saudi for this purpose, is subject to zakat.',
          'The share owned by non-Saudi shareholders is subject to corporate income tax.',
          'A company with mixed ownership files one combined return: zakat on the Saudi and GCC share, income tax on the foreign share, both computed from the same accounts.',
          'Activities such as oil and hydrocarbon production have their own regimes and rates that this article does not cover.'
        ] },
        { p: 'Where shareholders are themselves companies, or where the register changes during the year, the split needs a careful reading of the regulations. Confirm the treatment of corporate and indirect shareholders with your adviser, and keep evidence of ownership percentages by period.' },
        { h2: 'How is the zakat base calculated?' },
        { p: 'The zakat base is built broadly from the company’s sources of funds, less the assets the regulations allow to be deducted, with adjusted net profit for the year entering the calculation. ZATCA’s guidance states that zakat due equals 2.5% of the zakat base for a Hijri year, and that where the financial year does not match the Hijri year, zakat is calculated on a days basis, which gives a slightly higher effective rate for a Gregorian year.' },
        { ul: [
          'Typical additions: paid-up capital, reserves, retained earnings, certain provisions, and financing that funds deductible assets, subject to the limits in the regulations.',
          'Typical deductions: fixed assets, certain long-term investments and other assets the regulations list, net of the relevant rules.',
          'Adjusted net profit: accounting profit adjusted for items the zakat rules treat differently.'
        ] },
        { p: 'The Minister of Finance approved new Zakat Implementing Regulations that apply to financial years starting on or after 1 January 2024, and they changed how several items are treated. Build your computation on the current ZATCA rules and guidelines, not on a template from before 2024, and treat the lists above as orientation rather than a complete computation.' },
        { h2: 'How is Saudi corporate income tax calculated?' },
        { p: 'Corporate income tax starts from accounting profit and adjusts it for items the tax rules treat differently: expenses that are not deductible, provisions that are deductible only when used, depreciation computed under the tax rules rather than the accounting policy, and payments to related parties that must meet the deduction conditions. The standard rate is 20% of the taxable profit attributable to the non-Saudi share.' },
        { quote: 'Income tax asks what you earned. Zakat asks what you hold. The ledger has to answer both.' },
        { h2: 'How does a mixed-ownership company split zakat and tax?' },
        { p: 'A mixed-ownership company applies its ownership percentages to two separate computations from the same books. As a method, with no amounts:' },
        { ol: [
          'Establish the ownership percentages for the year, by period if the register changed.',
          'Compute the full zakat base and the full adjusted taxable profit from the same audited statements.',
          'Apply the Saudi and GCC percentage to the zakat base and charge zakat at the applicable rate.',
          'Apply the non-Saudi percentage to the taxable profit and charge income tax at 20%.',
          'Reconcile both computations back to the audited financial statements line by line, and file one return.'
        ] },
        { h2: 'When are the zakat and income tax returns due?' },
        { p: 'Both returns, and payment of the amounts due, are due within 120 days after the end of the financial year. For a company with a 31 December year-end, ZATCA’s reminders set the deadline for financial year 2025 at 30 April 2026. ZATCA’s guidance also says that a deadline falling on an official holiday moves to the next working day. The withholding tax and VAT returns run on their own monthly or quarterly cycles and do not replace either annual return.' },
        { h2: 'How do withholding tax and VAT fit alongside zakat and income tax?' },
        { p: 'Withholding tax and VAT are separate obligations that run through the year and do not replace either annual return. Payments to non-resident parties may carry withholding tax, filed monthly, and VAT at the standard rate of 15% is filed on its own monthly or quarterly cycle. All of them draw on the same vendor and customer master data, so a vendor recorded as resident when it is not, or a related party recorded as a third party, tends to appear as an error in more than one return. Reconcile withholding tax paid during the year to the payments ledger before the annual computation starts.' },
        { h2: 'What must the ledger support all year?' },
        { p: 'Neither return can be prepared well from a trial balance alone, because the classification of a balance often decides whether it is added to the zakat base, deducted from it or adjusted for income tax. The chart of accounts should make these distinctions at the point of posting:' },
        { ul: [
          'Long-term separated from short-term financing, and related-party balances separated from third-party ones.',
          'Provisions in their own accounts, with movements that show amounts charged and amounts used.',
          'A fixed asset register that reconciles to the ledger, with additions and disposals traceable to documents.',
          'Investments classified by type and holding, with the evidence the deduction rules require.',
          'Non-deductible expenses, such as fines and costs without adequate support, tagged as they are posted.',
          'A record of ownership percentages by period, kept with the shareholder register.'
        ] },
        { h2: 'What mistakes do we see most often?' },
        { ul: [
          'Using a pre-2024 zakat template after the new regulations took effect.',
          'Netting related-party receivables and payables, which hides balances the zakat rules treat separately.',
          'Leaving provisions in accruals, so their movement cannot be shown.',
          'Computing the ownership split once a year when the register changed mid-year.',
          'Preparing the computation only after the audit, leaving no time to fix classifications before the 120-day deadline.'
        ] },
        { p: 'Both returns start from the closed financial statements, so a clean year-end close is the first zakat and tax control. See the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist for Egypt and Saudi Arabia]].' },
        { h2: 'How should a finance team prepare during the year?' },
        { p: 'Design the chart of accounts and analytic tags with both computations in mind, prepare a draft zakat base and income tax computation at each quarter close, and keep a reconciliation from the audited financial statements to every line of the returns. VAT, which runs alongside at 15%, draws on the same customer and vendor data, so the controls in [[blog/zatca-phase-two-odoo-checklist/|our ZATCA Phase 2 checklist for Odoo]] support this work too. The year-end steps are covered in [[blog/year-end-close-checklist-egypt-saudi/|our year-end close checklist for Egypt and Saudi Arabia]].' },
        { p: 'MFT does this as part of [[services/tax-solutions/|our tax solutions]] and, where we support a client’s reporting through [[services/financial-consulting/|financial consulting]], within the quarterly close described in [[blog/virtual-cfo-vs-full-time-cfo/|Virtual CFO or full-time CFO]]. When ZATCA asks a question during an assessment, the answer should already be in the file.' }
      ],
      faq: [
        { q: 'Do foreign-owned companies in Saudi Arabia pay zakat?', a: 'Generally not on the foreign-owned share, which is subject to corporate income tax instead. A company with both Saudi or GCC and foreign shareholders pays zakat on the Saudi and GCC share and income tax on the foreign share, in one combined return.' },
        { q: 'Can a loss-making company owe zakat?', a: 'Yes. Zakat is calculated on the zakat base, which reflects the company’s funds and assets rather than its profit. A company with a positive zakat base can owe zakat in a year in which it made a loss.' },
        { q: 'What is the zakat rate for a company with a Gregorian financial year?', a: 'ZATCA’s guidance sets zakat at 2.5% of the zakat base for a Hijri year and requires a days-based calculation where the financial year does not match the Hijri year. A Gregorian year has more days than a Hijri year, so the effective rate is slightly above 2.5%; compute it from the actual days.' },
        { q: 'What happens if the zakat return is filed late?', a: 'Late filing and late payment can attract penalties under the applicable regulations, and the deadline is 120 days after year-end. Plan the audit and the computation so that the return is ready well before that date.' },
        { q: 'Are GCC nationals treated like Saudis for zakat?', a: 'Generally yes: the share owned by GCC nationals treated as Saudi for this purpose is subject to zakat rather than income tax. The conditions for that treatment should be confirmed against the current regulations for each shareholder.' }
      ],
      sources: [
        { label: 'ZATCA, news: submit corporate income tax returns for financial year 2025 (120 days, Article 60 of the Income Tax Law)', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Submit-CIT-Return-for-2025.aspx' },
        { label: 'ZATCA, news: VAT, zakat and CIT returns for 2025', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/vat-zakat-cit-returns-2025.aspx' },
        { label: 'ZATCA, Zakat Declaration and Tax Returns Calendar', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20%28EN%29.pdf' },
        { label: 'ZATCA, Frequently asked questions (zakat due as 2.5% of the zakat base)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/FAQ%27s.pdf' },
        { label: 'KPMG Saudi Arabia, tax alert: Minister of Finance approves new Zakat Implementing Regulation (years starting on or after 1 January 2024)', url: 'https://kpmg.com/sa/en/insights/tax-insights/tax-alert-saudi-minister-of-finance-approves-new-zakat-implementing-regulation.html' }
      ]
    },
    {
      slug: 'odoo-accounting-implementation-steps',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an implementation stepper with completed steps ticked and the current step in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-20',
      updated: '2026-11-30',
      title: 'Odoo accounting implementation steps, and the mistakes that cost the most',
      metaTitle: 'Odoo Accounting Implementation Steps and Mistakes',
      dek: 'Installing Odoo takes an afternoon. An implementation an auditor will accept takes phases, and each one ends in a reconciliation.',
      description: 'The Odoo accounting implementation steps that hold up in audit: scoping, chart of accounts, taxes, access rights, opening balances, parallel run and go-live.',
      keywords: [
        'Odoo accounting implementation steps',
        'Odoo implementation phases',
        'Odoo opening balances',
        'ERP parallel run',
        'Odoo go-live checklist',
        'Odoo implementation Egypt Saudi Arabia'
      ],
      about: ['Odoo', 'ERP implementation', 'Chart of accounts', 'Segregation of duties', 'Egyptian Tax Authority (ETA)', 'Zakat, Tax and Customs Authority (ZATCA)'],
      answer: 'A sound Odoo accounting implementation runs in seven steps: scope and clean the data, design the chart of accounts, configure taxes, journals and e-invoicing, set access rights as segregation of duties, load and reconcile opening balances, run Odoo in parallel for at least one closed month, then go live with lock dates set. Skipping the parallel run is the costliest mistake.',
      takeaways: [
        'Every implementation step should end with a reconciliation or a signed acceptance test.',
        'Design the chart of accounts for statutory and tax reporting; use analytics for management views.',
        'Treat access rights as segregation of duties, not as an IT setting.',
        'Load open items individually and reconcile every control account at cut-over.',
        'Run at least one parallel month before go-live, and lock every period before it.'
      ],
      body: [
        { p: 'Odoo can be installed in an afternoon. An accounting implementation that an auditor will accept takes longer, because the hard part is not the software. It is deciding how the business should be recorded, then making the system enforce those decisions. These are the Odoo accounting implementation steps we follow, in the order we follow them, and the mistakes we are most often called in to fix.' },
        { h2: 'What are the Odoo accounting implementation steps?' },
        { p: 'An Odoo accounting implementation is the project of configuring Odoo so that it records a company’s transactions correctly, enforces its controls and produces statutory, tax and management reports that reconcile to source. The steps below apply to Egypt and Saudi Arabia alike; the tax and e-invoicing work differs by country.' },
        { table: {
          caption: 'Odoo accounting implementation steps, with the output and the acceptance test for each',
          head: ['Step', 'Output', 'Acceptance test'],
          rows: [
            ['1. Scope and data', 'Signed scope, version and edition, cleaned master data', 'Every in-scope process has an owner and a data source'],
            ['2. Chart of accounts', 'Approved chart and old to new mapping', 'Old trial balance maps fully to the new chart'],
            ['3. Taxes, journals, e-invoicing', 'Taxes with grids, journals, ETA or ZATCA connection', 'Test documents accepted in the authority’s test environment'],
            ['4. Access rights', 'Role matrix applied to user groups', 'No user can create and pay the same vendor'],
            ['5. Opening balances', 'Opening journal and open items', 'Every control account agrees with its subledger'],
            ['6. Parallel run', 'One month closed in both systems', 'Trial balance, VAT and ageing agree line by line'],
            ['7. Go-live', 'Signed decision, lock dates, hypercare plan', 'First month-end close completed and reviewed']
          ]
        } },
        { h2: 'Step one: what should you decide before configuration starts?' },
        { p: 'Decide the scope, the version and the data before anyone opens the settings. Scope means which companies, branches, currencies and modules go live, and which integrations are needed. Version and edition matter because much of the accounting automation is in Odoo Enterprise, and because a new major version changes features; if you are choosing between versions, read [[blog/odoo-20-upgrade-plan-17-18-19/|our Odoo 20 upgrade plan]] first.' },
        { p: 'Data means cleaning customer, vendor and product masters now, not after the import. Duplicate vendors, missing tax registration numbers and products without codes become duplicate payments, rejected e-invoices and wrong taxes later.' },
        { h2: 'Step two: what should the chart of accounts look like?' },
        { p: 'Start from the Odoo fiscal localization for Egypt or Saudi Arabia, then shape it around how the statutory accounts and the tax returns need to read the numbers. Keep the chart of accounts for the statutory and tax view, and use analytic accounts for branches, projects and cost centres rather than multiplying ledger accounts. In Saudi Arabia, plan for the classifications the zakat computation needs, such as long-term versus short-term financing and related-party balances, from the first day. Agree the mapping from the old chart to the new one in writing, because opening balances and comparative reports both depend on it.' },
        { h2: 'Step three: how should taxes, journals and e-invoicing be configured?' },
        { p: 'Each tax the company actually uses is configured with the correct rate, accounts and tax grids, including refunds. Journals are set up for each bank account, cash box, sales, purchases and miscellaneous entries, with sequences that match the company’s numbering policy. Payment terms, fiscal positions for exports and foreign suppliers, and currency settings belong here too.' },
        { ul: [
          'Egypt: Odoo’s documentation lists the l10n_eg accounting localization and the l10n_eg_edi_eta module for ETA e-invoicing, with separate credentials for pre-production and production, and a sales journal per ETA branch. The pitfalls are in [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes in Odoo]].',
          'Saudi Arabia: Odoo’s documentation lists l10n_sa, l10n_sa_edi for ZATCA e-invoicing and l10n_sa_pos, recommends testing on the Fatoora simulation portal first, and warns that switching the API mode to production is irreversible. Work through [[blog/zatca-phase-two-odoo-checklist/|our ZATCA Phase 2 checklist]] before you switch.'
        ] },
        { h2: 'Step four: who should be able to do what in Odoo?' },
        { p: 'Access rights are an internal control, not an IT task. Odoo assigns an access level per app to each user through user groups, and anything not granted is denied. Decide who can create and post vendor bills, who can register payments, who can create customers and vendors, who can edit taxes and accounts, and who can post manual journal entries.' },
        { p: 'At minimum, separate the person who creates a vendor from the person who pays it, and the person who posts a bill from the person who approves the payment. Document anything that needs Studio or custom development. The full role design is in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
        { h2: 'Step five: how do you load opening balances correctly?' },
        { ol: [
          'Choose a cut-over date at a period end, ideally a closed and reviewed month or year.',
          'Load the trial balance at that date into a dedicated opening journal, through a suspense account that must end at zero.',
          'Load open customer invoices and vendor bills individually, so ageing and payment matching work from day one.',
          'Load inventory quantities and values that agree with the stock count and the ledger, and fixed assets with cost and accumulated depreciation.',
          'Reconcile every control account (bank, receivables, payables, inventory, VAT) to its subledger before anything else is posted.',
          'Have the finance lead sign the opening position, then lock the periods before cut-over.'
        ] },
        { h2: 'Step six: why run Odoo in parallel before go-live?' },
        { p: 'A parallel run proves the configuration on real transactions before the old system is switched off. For at least one month, transactions are recorded in both the old system and Odoo, and the month is closed in both. The two trial balances, the VAT position and the receivable and payable ageing are compared line by line.' },
        { p: 'The differences are almost always configuration: a tax posting to the wrong account, a journal with the wrong default account, a product category with the wrong valuation accounts. Finding them in a parallel month costs days. Finding them after go-live costs a restatement.' },
        { quote: 'The parallel month is the cheapest audit you will ever buy.' },
        { h2: 'Step seven: what does a controlled go-live look like?' },
        { p: 'Go-live is a decision, signed by the finance lead, based on a passed parallel run and a short list of known issues, each with an owner and a date. The old system is set to read-only and kept accessible for the audit. Lock dates are set in Odoo for every period before go-live. Users are trained on their own processes, not on Odoo in general, and the first [[blog/month-end-close-checklist-odoo/|month-end close]] is run with the implementation team present.' },
        { p: 'Plan a hypercare period covering at least the first close. During it, the implementation team reviews the unreconciled bank items, the outstanding receipts and payments accounts, the e-invoice rejections and the suspense account every week, and fixes the configuration behind each issue rather than correcting entries one by one. Hypercare ends when a close is completed and reviewed without the implementation team.' },
        { h2: 'What are the costliest Odoo implementation mistakes?' },
        { ul: [
          'Copying the old chart of accounts line by line, including accounts nobody has used in years.',
          'Loading opening receivables and payables as a single total, so nothing can be matched or aged.',
          'Giving every finance user the administrator role to save time during setup, and never taking it back.',
          'Creating taxes by hand during go-live week without tax grids, so the tax report is wrong from the first month.',
          'Moving e-invoicing to production before every document type has been accepted in the test environment.',
          'Skipping the parallel run because the deadline is close.',
          'Treating inventory as a separate project, when its valuation accounts drive the balance sheet; see [[blog/odoo-inventory-valuation-fifo-avco/|FIFO or average cost in Odoo]].'
        ] },
        { h2: 'How long does an Odoo accounting implementation take?' },
        { p: 'Duration depends on the number of companies, modules and integrations, and on the quality of the existing data, so any fixed figure quoted before scoping is a guess. What can be fixed is the sequence: configuration and testing, then at least one parallel month, then go-live at a period end. A plan that has no room for the parallel month is a plan to skip it.' },
        { p: 'MFT’s [[services/odoo-erp/|Odoo implementations]] are led by accountants for this reason. Every step above ends with a reconciliation or a signed test, and the project is not finished until the numbers agree.' }
      ],
      faq: [
        { q: 'Should opening balances be imported as totals or as open items?', a: 'Load the trial balance as totals, but load open customer invoices and vendor bills individually. Ageing reports, payment matching and dunning then work from the first day, and the subledgers reconcile to the control accounts.' },
        { q: 'What is a parallel run in an ERP implementation?', a: 'It is a period, usually at least one month, in which transactions are recorded in both the old and the new system and both are closed. Comparing the results finds configuration errors before go-live, when they are still cheap to fix.' },
        { q: 'Which Odoo modules do Egyptian and Saudi companies need for accounting?', a: 'Odoo’s documentation lists l10n_eg and l10n_eg_edi_eta for Egypt, and l10n_sa, l10n_sa_edi and l10n_sa_pos for Saudi Arabia. Edition matters too, because much of the accounting automation is in Odoo Enterprise.' },
        { q: 'What is the best date to go live with Odoo?', a: 'The start of a period, after a closed and reviewed month or year, so that opening balances come from a reconciled trial balance. Many companies choose the start of a financial year, which keeps comparatives in one system for the audit.' },
        { q: 'Who should own an Odoo accounting implementation?', a: 'The finance lead should own the decisions and sign each acceptance test, with the implementer configuring and the IT team supporting. When finance does not own it, the system tends to record what was easy to configure rather than what the accounts need.' }
      ],
      sources: [
        { label: 'Odoo 18.0 documentation, Egypt fiscal localization', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'Odoo 18.0 documentation, Saudi Arabia fiscal localization', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
        { label: 'Odoo 18.0 documentation, Access rights', url: 'https://www.odoo.com/documentation/18.0/applications/general/users/access_rights.html' },
        { label: 'Odoo 19.0 documentation, Year-end closing (lock dates)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: 'Odoo, Odoo 20 release notes', url: 'https://www.odoo.com/odoo-20-release-notes' }
      ]
    },
    {
      slug: 'odoo-inventory-valuation-fifo-avco',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing stacked inventory cost layers, with one layer sliding out in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-21',
      updated: '2026-11-30',
      title: 'FIFO vs AVCO in Odoo: choosing an inventory valuation method you can live with',
      metaTitle: 'FIFO vs AVCO in Odoo: Inventory Valuation Guide',
      dek: 'The costing method decides the gross margin the board sees every month. It is easy to choose during setup and expensive to change later.',
      description: 'FIFO vs AVCO in Odoo: how each affects COGS and margin under IAS 2, automated valuation, landed costs, and why changing method mid-year is a policy change.',
      keywords: [
        'FIFO vs AVCO Odoo',
        'Odoo inventory valuation',
        'FIFO vs weighted average cost',
        'IAS 2 cost formulas',
        'Odoo landed costs',
        'Odoo automated inventory valuation'
      ],
      about: ['IAS 2 Inventories', 'IAS 8 Accounting Policies, Changes in Accounting Estimates and Errors', 'First in, first out (FIFO)', 'Weighted average cost (AVCO)', 'Odoo'],
      answer: 'Choose FIFO when purchase costs move and you need cost of goods sold to follow the actual layers consumed; choose average cost (AVCO) when items are interchangeable and you want smoother margins. IAS 2 permits both and prohibits LIFO. In Odoo, set the method and automated valuation per product category before the first receipt, because changing it later revalues stock and is an accounting policy change.',
      takeaways: [
        'IAS 2 allows FIFO or weighted average for interchangeable items, applied consistently to inventories of a similar nature and use; LIFO is not allowed.',
        'FIFO follows actual cost layers; AVCO blends them, so margins move more smoothly.',
        'Automated valuation posts every stock move to the ledger, so category accounts must be right before the first receipt.',
        'Freight, duties and handling belong in inventory cost; in Odoo, landed costs work with FIFO and AVCO.',
        'Changing the method mid-year is a change in accounting policy under IAS 8, not just a setting.'
      ],
      body: [
        { p: 'FIFO vs AVCO is the first inventory decision in an Odoo implementation and one of the hardest to undo. Together with the valuation mode, the costing method decides how stock is valued on the balance sheet, what lands in cost of goods sold, and therefore what gross margin the board sees each month. Both choices are easy to make during setup and expensive to change later.' },
        { h2: 'What is the difference between FIFO and AVCO?' },
        { p: 'FIFO (first in, first out) values each delivery at the cost of the oldest stock layers still on hand, while AVCO (average cost) values each delivery at a weighted average cost that is recalculated whenever new stock is received. FIFO keeps every receipt as its own cost layer; AVCO blends them into one running average per product.' },
        { p: 'IAS 2 Inventories, paragraph 25, measures the cost of interchangeable items using either the first-in, first-out or the weighted average cost formula, and requires the same formula for all inventories of a similar nature and use. LIFO has not been allowed since the 2003 revision of IAS 2. Items that are not interchangeable, such as goods made for a specific project, use specific identification instead. Egypt’s accounting standard on inventories follows the same approach, and Saudi Arabia applies IFRS as endorsed by SOCPA.' },
        { table: {
          caption: 'FIFO, average cost and standard price in Odoo, compared',
          head: ['Point', 'FIFO', 'Average cost (AVCO)', 'Standard price'],
          rows: [
            ['How a delivery is valued', 'At the cost of the oldest remaining layers', 'At the current weighted average', 'At a fixed cost you set'],
            ['Effect when prices rise', 'Lower COGS, higher margin, stock nearer current cost', 'COGS between old and new cost, smoother margin', 'Differences must be analysed separately'],
            ['Allowed under IAS 2', 'Yes', 'Yes', 'Only if results approximate cost'],
            ['Works with Odoo landed costs', 'Yes', 'Yes', 'No'],
            ['Best suited to', 'Batches, expiry dates, volatile purchase prices', 'Interchangeable goods bought continuously', 'Manufacturing with a disciplined costing process']
          ]
        } },
        { h2: 'How do FIFO and AVCO affect COGS and gross margin?' },
        { p: 'When purchase prices are stable, FIFO and AVCO give similar results; when prices move, they diverge. A simple illustration in units, with no currency: receive 100 units at a cost of 10 each, then 100 units at 12 each, then deliver 100 units.' },
        { ul: [
          'Under FIFO, the delivery consumes the first layer: cost of goods sold is 100 × 10 = 1,000, and closing stock is 100 × 12 = 1,200.',
          'Under AVCO, the average after both receipts is 11: cost of goods sold is 100 × 11 = 1,100, and closing stock is 100 × 11 = 1,100.',
          'Total cost is the same 2,200 in both cases. Only its split between the income statement and the balance sheet changes.'
        ] },
        { p: 'In a rising price environment, FIFO charges older, cheaper layers to cost of goods sold, so margins look higher and closing stock sits nearer current prices. AVCO reacts to price changes more slowly. With a volatile currency, as Egyptian importers have experienced, the gap can be large enough to change how management reads a quarter.' },
        { h2: 'Which method should you choose?' },
        { p: 'Neither method is more correct; the right one matches how the business buys and sells. Use these decision rules:' },
        { ul: [
          'Goods with distinct batches, lot or expiry tracking, or margins that are priced off recent cost: FIFO.',
          'Interchangeable goods bought continuously, such as raw materials or commodity stock: AVCO.',
          'Manufacturing with reliable standard costs and a variance review every month: standard price can work, but landed costs will not.',
          'Whatever you choose, apply it consistently to each category of similar items, and record the choice as an accounting policy.'
        ] },
        { h2: 'Why use automated (perpetual) valuation in Odoo?' },
        { p: 'Automated valuation keeps the ledger and the stock valuation report in step every day, because every receipt and delivery posts its own journal entry. With manual (periodic) valuation, Odoo tracks quantities and values, and the accountant posts the stock value in a journal entry at period end.' },
        { p: 'In Odoo 18, the automated option appears once the Accounting app’s automatic accounting setting is enabled, and it is set per product category, together with the stock valuation, stock input and stock output accounts. Configuration errors then reach the ledger immediately, which is why the category accounts must be right before the first receipt. Reconcile the stock valuation report to the inventory accounts at every month end; [[blog/month-end-close-checklist-odoo/|our month-end close checklist]] includes the step.' },
        { h2: 'How do landed costs work in Odoo?' },
        { p: 'Under IAS 2, paragraph 11, the cost of purchase includes import duties, transport, handling and other costs directly attributable to acquiring the goods. In Odoo, the landed costs feature adds these charges to the receipts they relate to. Odoo’s documentation requires the products to sit in a category using FIFO or AVCO, the landed cost to be a service product, and offers allocation by equal split, quantity, current cost, weight or volume.' },
        { p: 'If landed costs are posted as expenses instead, margins on imported goods are overstated in the month of sale and understated in the month of import. Odoo 20 lets landed costs be assigned to individual products of a transfer and updates cost of goods sold retroactively when a cost changes after delivery; the consequences for the close are covered in [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]].' },
        { h2: 'What other valuation rules matter at month end?' },
        { ul: [
          'Net realisable value: IAS 2 measures inventory at the lower of cost and net realisable value, so slow-moving and damaged stock needs a documented review and, where needed, a write-down.',
          'Returns to suppliers under AVCO: Odoo’s documentation notes that the average is not recalculated automatically when goods are returned to the supplier, so review the cost after significant returns.',
          'Negative stock: deliveries validated before receipts create layers at the wrong cost; prevent them through process, not after-the-fact correction.',
          'Manual entries on inventory accounts: under automated valuation they break the agreement with the valuation report and should be prohibited or reviewed.'
        ] },
        { h2: 'How do you test inventory valuation at month end?' },
        { p: 'Test inventory valuation by reconciling, analysing and sampling, in that order. These checks take less than an hour once they are routine:' },
        { ol: [
          'Agree the total of the stock valuation report at month end to the balance of each inventory account in the general ledger.',
          'List manual journal entries posted to inventory and stock interim accounts in the month, and confirm each has an approver and a reason.',
          'Review the stock interim (received not billed, delivered not invoiced) balances for items older than the month.',
          'Compare unit costs with the prior month and flag products whose cost moved by more than your threshold.',
          'Review the slow-moving list for items that need a net realisable value assessment.'
        ] },
        { quote: 'The costing method is an accounting policy. Change it the way you would change any policy: rarely, deliberately and in writing.' },
        { h2: 'What are the risks of changing the costing method mid-year?' },
        { p: 'Odoo allows the costing method on a category to be changed and revalues the stock on hand when you do. That convenience hides several risks:' },
        { ul: [
          'A change of cost formula is a change in accounting policy under IAS 8, permitted only when it gives reliable and more relevant information, applied retrospectively and disclosed.',
          'Comparatives become inconsistent: the months before and after the change are not measured the same way.',
          'The revaluation entry can be large and lands on a single day, distorting that month’s margin.',
          'Open receipts, returns and landed costs that straddle the change are easy to misvalue.'
        ] },
        { p: 'If a change is genuinely needed, make it at a period end after a stock count, document the reason, record the revaluation separately and agree the approach with your external auditor beforehand.' },
        { p: 'Whatever the method, inventory is tested again at year-end against net realisable value; the [[blog/year-end-adjusting-entries-audit-ready/|guide to year-end adjusting entries]] explains the write-down and the evidence the auditor expects.' },
        { h2: 'How does MFT set up inventory valuation in Odoo?' },
        { p: 'In an [[services/odoo-erp/|Odoo implementation]], we decide the method per product category with the finance lead, configure automated valuation with dedicated accounts, and reconcile the stock valuation report to the ledger before go-live and at every month end. The same reconciliation is one of the first checks in our [[services/internal-audit/|internal audit work]], because inventory valuation drift is rarely visible anywhere else; it is also one of the patterns listed in [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing with AI]].' }
      ],
      faq: [
        { q: 'Is FIFO or average cost better in Odoo?', a: 'Neither is better in general. FIFO suits goods with distinct batches or price-sensitive margins, and average cost suits interchangeable goods bought continuously. Choose per product category, apply it consistently to similar items and record it as an accounting policy.' },
        { q: 'Is LIFO allowed in Odoo or under IFRS?', a: 'IAS 2 does not permit LIFO; the allowed cost formulas for interchangeable items are FIFO and weighted average cost. Companies reporting under IFRS or the Egyptian standards should not use LIFO for their financial statements.' },
        { q: 'Can I change the costing method in Odoo after go-live?', a: 'Odoo allows it and revalues stock on hand, but a change of cost formula is a change in accounting policy under IAS 8. Make it at a period end after a stock count, document the reason and agree it with your auditor first.' },
        { q: 'Do landed costs work with standard price in Odoo?', a: 'No. Odoo’s documentation requires products to be in a category using FIFO or average cost for landed costs to apply. Valuation can be manual or automated, but automated valuation is what keeps landed costs and the ledger in step.' },
        { q: 'Why does the stock valuation report not match the inventory account?', a: 'Usually because of a manual journal entry on an inventory account, or a product category configured with the wrong valuation accounts. Under automated valuation the two should agree exactly, so trace every difference to its journal items.' }
      ],
      sources: [
        { label: 'IFRS Foundation, IAS 2 Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
        { label: 'IFRS Foundation, IAS 8 Accounting Policies, Changes in Accounting Estimates and Errors', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-8-accounting-policies-changes-in-accounting-estimates-and-errors/' },
        { label: 'Odoo 18.0 documentation, Automatic inventory valuation', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/inventory_valuation_config.html' },
        { label: 'Odoo 18.0 documentation, Landed costs', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/landed_costs.html' },
        { label: 'Odoo 18.0 documentation, Average price on returned goods', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/get_started/avg_price_valuation.html' },
        { label: 'Odoo, Odoo 20 release notes', url: 'https://www.odoo.com/odoo-20-release-notes' }
      ]
    },
    {
      slug: 'month-end-close-checklist-odoo',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a month calendar with closed days ticked and the close day in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-18',
      updated: '2026-11-30',
      title: 'Month-end close checklist for Odoo that a reviewer can sign',
      metaTitle: 'Month-End Close Checklist for Odoo',
      dek: 'Most of the tools are already in Odoo. What is usually missing is the order, the evidence and the sign-off.',
      description: 'A month-end close checklist for Odoo: cut-off, bank, AR and AP, accruals, inventory, assets, VAT, review and lock dates, and how it differs from year-end.',
      keywords: [
        'month-end close checklist',
        'month-end close in Odoo',
        'Odoo lock dates',
        'month-end closing process',
        'month-end vs year-end close',
        'Odoo accruals and deferrals'
      ],
      about: ['Month-end close', 'Odoo', 'Lock dates', 'Account reconciliation', 'Accruals and deferrals'],
      answer: 'A month-end close in Odoo should confirm cut-off, reconcile every bank and cash journal, agree receivable and payable ageing to the control accounts, post accruals and deferrals, reconcile inventory valuation and fixed assets to the ledger, reconcile VAT, have someone other than the preparer review the results, and only then set the lock dates, so the closed period cannot change without a logged decision.',
      takeaways: [
        'Finish posting, e-invoice submission and stock moves before the close begins.',
        'Every subledger report must agree with its control account, with evidence kept.',
        'Accruals should reverse automatically so they do not double count.',
        'Set the lock dates only after an independent review.',
        'Month-end is about a reliable monthly result; year-end adds statutory, audit and tax work on top.'
      ],
      body: [
        { p: 'A close is finished when someone other than the preparer can review it and sign it. In Odoo, most of the steps are built in: bank reconciliation, ageing reports, asset depreciation, deferrals, lock dates. What is usually missing is the order, the evidence and the sign-off. This month-end close checklist is the one we use, in the order we use it.' },
        { h2: 'What is a month-end close?' },
        { p: 'A month-end close is the set of cut-off, reconciliation, adjustment and review steps that turns a month of postings into a reliable trial balance and management accounts, ending with a lock that stops the period from changing. A good close is predictable: the same steps, in the same order, with evidence for each balance sheet account.' },
        { h2: 'What has to be finished before the close starts?' },
        { ul: [
          'All sales invoices and credit notes for the month are posted and, where required, accepted by the ETA in Egypt or cleared or reported to ZATCA in Saudi Arabia.',
          'All vendor bills received are posted, and goods received without a bill are identified.',
          'POS sessions are closed and posted, and the day’s e-receipts are reconciled.',
          'Stock receipts and deliveries for the month are validated, with no draft moves dated in the period.',
          'Expense claims and petty cash for the month are submitted and posted.'
        ] },
        { h2: 'What does a month-end close timetable look like?' },
        { p: 'A close runs best as a fixed timetable measured in working days after month end. The timing below is an illustration to adapt, not a benchmark:' },
        { table: {
          caption: 'An illustrative month-end close timetable in Odoo',
          head: ['When', 'Work', 'Evidence kept'],
          rows: [
            ['Last days of the month', 'Cut-off: invoices, bills, POS, stock moves', 'List of open drafts cleared'],
            ['Working day 1', 'Bank and cash reconciliation', 'Statement balances agreed, unreconciled items listed'],
            ['Working day 2', 'AR and AP ageing, accruals and deferrals', 'Ageing agreed to control accounts, accrual schedule'],
            ['Working day 3', 'Inventory, fixed assets, VAT and other balances', 'Reconciliations signed by the preparer'],
            ['Working day 4', 'Review of trial balance and management accounts', 'Reviewer’s questions and answers'],
            ['After review', 'Lock dates set', 'Lock date log']
          ]
        } },
        { h2: 'Step one: are the bank and cash journals reconciled?' },
        { p: 'Every bank statement line for the month is reconciled in Odoo, and the statement ending balance agrees with the bank’s own statement. Unreconciled items older than the month are listed with an explanation. Cash boxes are counted and agree with the cash journal. Outstanding receipts and payments accounts are reviewed, since items left there are often the first sign of a duplicate or a misposted payment. The control design is in [[blog/bank-reconciliation-controls/|bank reconciliation controls]].' },
        { h2: 'Step two: does the receivable and payable ageing agree with the ledger?' },
        { p: 'Run the aged receivable and aged payable reports and agree their totals to the control accounts in the trial balance. Review overdue customer balances for collectability and the expected credit loss allowance, and review vendor balances for debit balances, duplicates and unapplied credit notes. Customer advances and vendor prepayments should sit in their own accounts, not netted inside receivables and payables.' },
        { h2: 'Step three: which accruals and deferrals are needed?' },
        { p: 'Post accruals for goods and services received but not yet billed, such as utilities, professional fees and the goods received not invoiced balance, with an automatic reversal on the first day of the next month so they do not double count when the bill arrives. For prepaid expenses and deferred revenue, Odoo’s documentation describes entering a start date and an end date on bill or invoice lines, after which Odoo generates the deferral entries month by month. Check that the deferral entries for the month are posted, not still in draft.' },
        { h2: 'Step four: does inventory agree with the ledger?' },
        { p: 'Compare the stock valuation report with the balances of the inventory accounts. Under automated valuation they should agree exactly; any difference points to a manual entry on an inventory account or a category with the wrong accounts. Review the stock interim accounts for received and delivered goods for balances that should have cleared, post landed costs for the month’s imports and record the results of any cycle counts. The valuation logic is in [[blog/odoo-inventory-valuation-fifo-avco/|FIFO vs AVCO in Odoo]].' },
        { h2: 'Step five: are fixed assets and depreciation up to date?' },
        { p: 'Confirm that the month’s capital purchases are registered as assets, disposals are recorded and depreciation entries for the month are posted. In Odoo Enterprise, the assets feature posts depreciation on its schedule. The asset register should reconcile to the cost and accumulated depreciation accounts.' },
        { h2: 'Step six: are tax and other balance sheet accounts reconciled?' },
        { ul: [
          'VAT accounts agree with the tax report, and the return figures agree with both; in Egypt, see [[blog/egypt-vat-return-odoo/|the Egypt VAT return from Odoo]].',
          'Payroll liabilities, social insurance and withholding tax accounts agree with their supporting schedules.',
          'Intercompany balances agree on both sides.',
          'Foreign currency balances are revalued at the month-end rate where the policy requires it.',
          'Suspense and clearing accounts are at zero or explained.'
        ] },
        { h2: 'Step seven: who reviews, and when do you lock the period in Odoo?' },
        { p: 'The preparer hands over the trial balance, the reconciliations and a short note on unusual movements. The reviewer compares the profit and loss with budget and with prior months, questions the large movements and reads the manual journal entries posted in the last days of the month. Only after review are the lock dates set.' },
        { p: 'Recent Odoo versions offer several lock dates: separate locks for sales and for purchases, a tax return lock, a lock on everything and an irreversible hard lock. For a month-end close, set the lock on everything to the last day of the reviewed month and restrict who can change it. Keep the hard lock for periods that are final, such as an audited year.' },
        { p: 'If something must change after the lock, record it as a documented adjustment in the open period rather than reopening the closed one. Where reopening is unavoidable, log who approved it, what changed and when the lock was restored, and tell whoever has already used the reported numbers.' },
        { quote: 'A close without a lock date is a draft.' },
        { h2: 'How is month-end close different from year-end close?' },
        { p: 'Month-end close produces a reliable monthly result for management; year-end close produces statutory financial statements that an external auditor will test and that the tax returns rely on. Year-end repeats every monthly step and adds work that only happens once a year.' },
        { table: {
          caption: 'Month-end close and year-end close, compared',
          head: ['Point', 'Month-end close', 'Year-end close'],
          rows: [
            ['Purpose', 'Reliable management accounts', 'Statutory financial statements, audit and tax returns'],
            ['Counts', 'Cycle counts and cash counts', 'Full stock count and confirmations'],
            ['Estimates', 'Routine accruals and allowances', 'Full review of provisions, impairment and net realisable value'],
            ['Tax', 'Monthly VAT and withholding returns', 'Annual corporate tax or zakat computation, deferred tax'],
            ['Closing entries', 'None beyond the period lock', 'Current-year earnings closed to retained earnings'],
            ['Lock in Odoo', 'Lock everything to month end', 'Hard lock once the audit is final']
          ]
        } },
        { p: 'If the monthly close is sound, year-end becomes the twelfth close plus a defined set of extras. Those extras are set out in [[blog/year-end-close-checklist-egypt-saudi/|our year-end close checklist for Egypt and Saudi Arabia]], and the adjustments auditors look for are in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries that are audit ready]].' },
        { h2: 'What are the most common month-end close mistakes?' },
        { ul: [
          'Starting reconciliations before cut-off is complete, so every balance moves again.',
          'Accruals posted without automatic reversal, which double count when the bill arrives.',
          'Reconciling subledgers to each other instead of to the control accounts in the general ledger.',
          'Reviewing the profit and loss without reading the late manual journal entries.',
          'Leaving the period open after review, so a later posting changes reported numbers.',
          'The same person preparing and approving the close.'
        ] },
        { p: 'Run consistently, the checklist shortens itself: each month starts from reconciled balances instead of last month’s open questions. Where AI helps with matching and first drafts, keep a person on every approval, as explained in [[blog/ai-month-end-close-financial-reporting/|AI in the month-end close]]. MFT helps clients set up and review this close through our [[services/financial-consulting/|financial consulting service]].' }
      ],
      faq: [
        { q: 'How do I lock a period in Odoo?', a: 'Set the lock dates in Odoo’s accounting settings once the period has been reviewed, and restrict who can change them. Recent versions offer separate sales, purchases, tax return and lock everything dates, plus an irreversible hard lock for periods that are final.' },
        { q: 'How long should a month-end close take?', a: 'It depends on transaction volume, the number of entities and how much is reconciled during the month. The aim is a predictable timetable with review built in, not the shortest possible close; a fast close without review is still a draft.' },
        { q: 'Why does the stock valuation report not match the inventory account?', a: 'Usually because of a manual journal entry on an inventory account, or a product category configured with the wrong valuation accounts. Under automated valuation the two should agree exactly, so trace each difference to its journal items.' },
        { q: 'Should accruals reverse automatically in Odoo?', a: 'Yes. Post month-end accruals with an automatic reversal dated the first day of the next month. When the vendor bill arrives, it replaces the accrual instead of adding to it, so the expense is not counted twice.' },
        { q: 'Who should review the month-end close?', a: 'Someone other than the preparer, with authority to question the numbers, usually the finance manager or CFO. The reviewer should read the reconciliations and the late manual journal entries, not only the profit and loss.' }
      ],
      sources: [
        { label: 'Odoo 19.0 documentation, Year-end closing (lock dates and hard lock)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: 'Odoo 19.0 documentation, Tax return (VAT report)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' },
        { label: 'Odoo 18.0 documentation, Deferred expenses', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/vendor_bills/deferred_expenses.html' },
        { label: 'Odoo 18.0 documentation, Deferred revenues', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/customer_invoices/deferred_revenues.html' },
        { label: 'Odoo 18.0 documentation, Automatic inventory valuation', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/inventory_valuation_config.html' }
      ]
    }
  ],
  ar: [
    {
      slug: 'egypt-vat-return-odoo',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر نموذج إقرار ضريبي بخانات ضريبة المخرجات والمدخلات، مع إبراز صافي الضريبة باللون السماوي.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-08-01',
      updated: '2026-12-02',
      title: 'إقرار ضريبة القيمة المضافة الشهري في مصر من {lat}Odoo{/lat}: طريقة عملية بلا جداول بيانات',
      metaTitle: 'إقرار ضريبة القيمة المضافة الشهري من {lat}Odoo{/lat}',
      dek: 'الإقرار يجب أن يخرج من دفتر الأستاذ، ودفتر الأستاذ يجب أن يتفق مع ما تملكه مصلحة الضرائب المصرية بالفعل من فواتيرك وإيصالاتك الإلكترونية.',
      description: 'كيف تعد إقرار ضريبة القيمة المضافة الشهري في مصر من نظام أودو: الموعد القانوني، وربط الضرائب بشبكات التقرير، والمطابقة مع دفتر الأستاذ والفواتير الإلكترونية، وأشهر الأخطاء.',
      keywords: [
        'إقرار ضريبة القيمة المضافة',
        'إقرار القيمة المضافة الشهري مصر',
        'موعد تقديم إقرار القيمة المضافة',
        'تقرير الضرائب في {lat}Odoo{/lat}',
        'مطابقة ضريبة القيمة المضافة مع دفتر الأستاذ',
        'الفاتورة الإلكترونية وإقرار القيمة المضافة'
      ],
      about: ['قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat}', 'قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}', 'مصلحة الضرائب المصرية', 'الفاتورة الإلكترونية', '{lat}Odoo{/lat}'],
      answer: 'أعدّ إقرار ضريبة القيمة المضافة من تقرير الضرائب في {lat}Odoo{/lat} لا من جدول بيانات: اربط كل ضريبة مستخدمة بالشبكة الضريبية الصحيحة، وطابق ضريبة المخرجات والمدخلات في التقرير مع حسابات الضريبة في دفتر الأستاذ، وقارن المبيعات والمشتريات بالمستندات المقبولة على منظومة المصلحة، ثم قدّم الإقرار خلال الشهر التالي لانتهاء الفترة الضريبية واقفل الفترة في النظام.',
      takeaways: [
        'الإقرار الشهري يُقدَّم خلال الشهر التالي لانتهاء الفترة الضريبية وفق القانون رقم {lat}206{/lat} لسنة {lat}2020{/lat}.',
        'كل ضريبة مستخدمة يجب أن ترتبط بالشبكة الضريبية الصحيحة، للفواتير وللمرتجعات، بما فيها الأكواد الجديدة اللازمة منذ القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} (إيجار المقار التجارية، والأجهزة الطبية بسعر {lat}5%{/lat}).',
        'تقرير الضرائب وحركة حسابات الضريبة يجب أن يتفقا قبل التقديم.',
        'ضريبة المخرجات والمدخلات يجب أن تطابق ما لدى المصلحة من فواتير وإيصالات إلكترونية.',
        'اقفل الفترة المُقرّ عنها في {lat}Odoo{/lat} فور تقديم الإقرار.'
      ],
      body: [
        { p: 'في كثير من الشركات المصرية ما زال إقرار ضريبة القيمة المضافة يُعدّ في جدول بيانات يبدأ بتصدير من {lat}Odoo{/lat} وينتهي برقم يكتبه أحدهم يدويًا على بوابة مصلحة الضرائب المصرية. ينجح الجدول حتى الشهر الذي لا ينجح فيه: إشعار دائن رُحّل بعد التصدير، أو فاتورة شراء بلا رقم تسجيل ضريبي صالح، أو فاتورة إلكترونية رُفضت ولم يُعد إرسالها. الإقرار يجب أن يخرج من دفتر الأستاذ، ودفتر الأستاذ يجب أن يتفق مع ما تملكه المصلحة بالفعل.' },
        { h2: 'ما إقرار ضريبة القيمة المضافة في مصر؟' },
        { p: 'إقرار ضريبة القيمة المضافة هو الإقرار الشهري الذي يعرض فيه المسجّل، عن كل فترة ضريبية، ضريبة المخرجات المستحقة على التوريدات الخاضعة، وضريبة المدخلات القابلة للخصم على المشتريات والواردات، والصافي المستحق أو المرحّل. ويحكمه قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} ولائحته التنفيذية، أما إجراءات التقديم فيحددها قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}.' },
        { p: 'السعر العام وفق القانون رقم {lat}67{/lat} لسنة {lat}2016{/lat} هو {lat}14%{/lat}. وبعض التوريدات معفاة، والصادرات خاضعة عمومًا لسعر صفر، والسلع والخدمات الواردة في الجدول الملحق بالقانون تخضع لضريبة الجدول بقواعدها الخاصة. كل معاملة من هذه يجب أن تقع في سطرها في الإقرار، أي يجب أن تكون مميّزة في {lat}Odoo{/lat} قبل أن يبدأ الشهر، لا أن يُعاد بناؤها بعد أن ينتهي.' },
        { h2: 'ما موعد تقديم إقرار القيمة المضافة الشهري؟' },
        { p: 'يُقدَّم إقرار القيمة المضافة الشهري خلال الشهر التالي لانتهاء الفترة الضريبية. فقد قلّص القانون رقم {lat}206{/lat} لسنة {lat}2020{/lat} المهلة السابقة من شهرين إلى شهر واحد، ويظل تقديم الإقرار واجبًا حتى عن شهر لم يشهد أي نشاط خاضع. ويُسدَّد صافي الضريبة وفق الجدول الزمني نفسه.' },
        { p: 'وهناك تنبيهان عمليان. الأول: إذا وافق الموعد عطلة رسمية فتأكد من المعاملة المطبقة في ذلك الشهر مع المصلحة ولا تفترضها. والثاني: عُدّل قانون القيمة المضافة بالقانون رقم {lat}157{/lat} لسنة {lat}2025{/lat}، الساري من {lat}18{/lat} يوليو {lat}2025{/lat}، فتغيّرت معاملة عدد من السلع والخدمات، ومنها نقل أعمال المقاولات والإنشاءات من سعر الجدول {lat}5%{/lat} إلى السعر العام. فإن كانت شركتك تورّد شيئًا مما ورد في التعديل، فراجع إعداد الضرائب والعقود مقابل النص الحالي مع مستشارك الضريبي. وعلى المنشآت المسجلة في نظام مبسّط للمشروعات الصغيرة أن تتأكد من دورة التقديم الخاصة بها.' },
        { h2: 'ما الذي غيّره القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} في إقرار القيمة المضافة؟' },
        { p: 'منذ {lat}29{/lat} يوليو {lat}2026{/lat} غيّر القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} عدة معاملات في القيمة المضافة تصل مباشرة إلى الإقرار الشهري. وقد نُشر في الجريدة الرسمية في {lat}28{/lat} يوليو {lat}2026{/lat} ضمن حزمة التسهيلات الضريبية الثانية التي لخّصناها في [[blog/egypt-new-tax-laws-2025-2026/|مقالنا عن التعديلات الضريبية الجديدة في مصر]]. والتغييرات التالية وفق ما نشرته {lat}PwC{/lat} و{lat}Deloitte{/lat} حتى {lat}2{/lat} ديسمبر {lat}2026{/lat}؛ وبعضها يتوقف على تعديلات في اللائحة التنفيذية ما زالت تصدر، فتأكد من كل كود مع مستشارك الضريبي قبل تغييره.' },
        { table: {
          caption: 'القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat}: تغييرات القيمة المضافة المؤثرة في الإقرار وإعداد الضرائب في {lat}Odoo{/lat} (سارية منذ {lat}29{/lat} يوليو {lat}2026{/lat})',
          head: ['التغيير', 'أثره في الإقرار', 'ما تفعله في {lat}Odoo{/lat}'],
          rows: [
            ['خضوع تأجير المباني والوحدات المستخدمة في ممارسة نشاط للضريبة، مع استثناءات محددة (وفق {lat}PwC{/lat}: بالسعر العام)', 'الإيجار الذي يفوتره المؤجر عن هذه المقار صار يحمل ضريبة مخرجات، وقد تكون لدى المستأجر ضريبة مدخلات تحتاج إلى مستند', 'أنشئ ضريبة مستقلة لإيجار المقار الخاضع، وأبقِ إيجار السكن المعفى على ضريبة إعفاء مستقلة، وراجع كل عقد إيجار لمعرفة المعاملة المنطبقة'],
            ['انتقال الأجهزة الطبية المستخدمة في إنتاج سلع أو أداء خدمات إلى سعر مخفض قدره {lat}5%{/lat}', 'ضريبة مخرجات بسعر {lat}5%{/lat} على هذه التوريدات في سطرها', 'أضف ضريبة {lat}5%{/lat} مستقلة بشبكاتها، ولا تعدّل ضريبة {lat}14%{/lat}'],
            ['إلغاء إعفاء الغاز الطبيعي، وانتقال الجبس والصابون والمنظفات المنزلية إلى السعر العام', 'توريدات كانت تُعرض معفاة أو بسعر آخر صارت تحمل ضريبة مخرجات', 'أعد ربط الضريبة على الأصناف المتأثرة وراجع أوامر البيع وقوائم الأسعار المفتوحة'],
            ['رد الرصيد الدائن: تنخفض مدة الانتظار من أكثر من ست فترات ضريبية متتالية إلى أكثر من أربع، وإلى أكثر من ثلاثة أشهر للمشروعات الصغيرة المشمولة بالقانون رقم {lat}6{/lat} لسنة {lat}2025{/lat}', 'الرصيد المرحّل قد يصبح قابلًا للرد في وقت أقرب', 'تابع الرصيد الدائن لكل فترة حتى تقدّم طلب الرد فور استيفاء شرطه']
          ]
        } },
        { p: 'وتغيّر جانب الإجراءات أيضًا. فالقانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} يجيز للمصلحة إصدار بطاقة ضريبية مؤقتة صالحة ثمانية أشهر للمشروع الجديد حتى يستكمل التأسيس، ولا يجوز استخدامها في إصدار فواتير أو إيصالات إلكترونية، وفق {lat}PwC{/lat}. لذلك قد لا يستطيع مورد حديث التأسيس أن يصدر لك فاتورة إلكترونية بعد؛ فتحقق من حالة تسجيله قبل أن تعتمد على مستنداته في خصم ضريبة المدخلات.' },
        { h2: 'ما الضرائب التي يجب إعدادها في {lat}Odoo{/lat} قبل بداية الشهر؟' },
        { p: 'كل ضريبة في {lat}Odoo{/lat} تحمل شبكات ضريبية تخبر النظام بأي سطر في تقرير الضرائب ينتمي إليه الوعاء والضريبة. وتوفّر الحزمة المحلية المصرية (وحدة {lat}l10n_eg{/lat}) مجموعة للبداية. والعمل الحقيقي هو التأكد من أن كل ضريبة مستخدمة فعلًا، بما فيها ما أُنشئ يدويًا في السنة الأولى، مربوطة بالشبكة الصحيحة للوعاء وللضريبة معًا، وللفواتير وللمرتجعات معًا.' },
        { table: {
          caption: 'المعاملات الشائعة في ضريبة القيمة المضافة المصرية وما يحتاجه كل منها في {lat}Odoo{/lat}',
          head: ['نوع التوريد', 'المعاملة في الإقرار', 'ما يحتاجه {lat}Odoo{/lat}'],
          rows: [
            ['المبيعات المحلية الخاضعة', 'ضريبة مخرجات بالسعر العام ({lat}14%{/lat})', 'ضريبة مبيعات بوعاء وضريبة على شبكتين منفصلتين، مع ربط المرتجعات'],
            ['الصادرات', 'سعر صفر عمومًا، وتُعرض منفصلة', 'ضريبة صفرية مخصصة للتصدير ووضع مالي للعملاء في الخارج'],
            ['التوريدات المعفاة', 'تُعرض كمعفاة بلا ضريبة مخرجات', 'ضريبة إعفاء مستقلة، لا ضريبة صفرية عامة'],
            ['سلع وخدمات الجدول', 'ضريبة الجدول بقواعدها الخاصة', 'ضرائب مستقلة لكل بند، تُراجع بعد كل تعديل تشريعي'],
            ['التوريدات بالسعر المخفض ({lat}5%{/lat} للأجهزة الطبية المستخدمة في الإنتاج منذ {lat}29{/lat} يوليو {lat}2026{/lat})', 'ضريبة مخرجات بالسعر المخفض، تُعرض منفصلة', 'ضريبة {lat}5%{/lat} مستقلة بشبكاتها، لا ضريبة {lat}14%{/lat} أُعيدت تسميتها'],
            ['تأجير المقار المستخدمة في ممارسة نشاط (منذ {lat}29{/lat} يوليو {lat}2026{/lat})', 'خاضع وفق القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} ما لم ينطبق استثناء، ويبقى إيجار السكن معفى', 'ضريبة إيجار مستقلة على صنف الإيجار، منفصلة عن ضريبة الإيجار المعفى'],
            ['المشتريات المحلية', 'ضريبة مدخلات قابلة للخصم إذا تحققت الشروط', 'ضريبة مشتريات على شبكة المدخلات، مع اشتراط الرقم الضريبي للمورد'],
            ['الواردات', 'ضريبة تُسدَّد في الجمارك وتُخصم بالمستندات الجمركية', 'تسجيل ضريبة الواردات على البيان الجمركي لا على فاتورة المورد']
          ]
        } },
        { h2: 'كيف تعد إقرار القيمة المضافة من {lat}Odoo{/lat} خطوة بخطوة؟' },
        { ol: [
          'تأكد من ترحيل كل فواتير المبيعات والإشعارات الدائنة للشهر في {lat}Odoo{/lat} وقبولها على منظومة الفاتورة الإلكترونية، ومن تغطية مبيعات التجزئة بإيصالات إلكترونية مقبولة.',
          'تأكد من ترحيل كل فواتير الموردين المستلمة عن الشهر، برقم التسجيل الضريبي للمورد وفاتورة إلكترونية مطابقة حيث يلزم.',
          'شغّل فحص التكرار على مرجع المورد والمورد والمبلغ، واحذف أي ترحيل مكرر قبل أن يصل إلى الإقرار.',
          'شغّل تقرير الضرائب في {lat}Odoo{/lat} عن الفترة وراجع كل سطر مقارنة بالشهر السابق بحثًا عن حركات غير مألوفة.',
          'طابق تقرير الضرائب مع حسابات الضريبة في دفتر الأستاذ كما في القسم التالي.',
          'قارن المبيعات والمشتريات في التقرير بالمستندات المقبولة على بوابة المصلحة، وصفِّ كل فرق.',
          'رحّل قيد تسوية الضريبة الذي ينقل ضريبة المخرجات والمدخلات إلى حساب الضريبة المستحقة أو الرصيد المرحّل.',
          'قدّم الإقرار وسدّد في الموعد، واحفظ الإقرار المقدَّم والمطابقة معًا، ثم اضبط تاريخ قفل الإقرار الضريبي في {lat}Odoo{/lat}.'
        ] },
        { h2: 'كيف يُطابق تقرير الضرائب مع دفتر الأستاذ العام؟' },
        { p: 'يجب أن يتفق تقرير الضرائب مع حسابات الضريبة لأن كليهما يُحسب من بنود القيود نفسها: التقرير يجمّعها حسب الشبكة الضريبية، والأستاذ يجمّعها حسب الحساب. فإذا اختلفا، فهناك شيء رُحّل إلى حساب ضريبة دون شبكة، وغالبًا قيد يومية يدوي، أو ضريبة معدّة لترحّل إلى الحساب الخطأ. والمطابقة قصيرة ومكانها كل شهر:' },
        { ul: [
          'حركة حساب ضريبة المخرجات عن الفترة تساوي ضريبة المخرجات في التقرير.',
          'حركة حساب ضريبة المدخلات عن الفترة تساوي ضريبة المدخلات القابلة للخصم في التقرير.',
          'أي فرق يُتتبّع إلى بنود قيود بعينها، وكل قيد يدوي على حساب ضريبة يُراجع ويُبرَّر.',
          'قيد التسوية يصفّي الحسابين إلى حساب الضريبة المستحقة أو الرصيد المرحّل، فتبدأ الفترة التالية نظيفة.'
        ] },
        { p: 'أصلح الإعداد الذي سبّب الفرق، لا القيد وحده. فالضريبة التي ترحّل إلى الحساب الخطأ ستصنع الفرق نفسه في الشهر التالي.' },
        { h2: 'كيف يرتبط الإقرار بالفواتير والإيصالات الإلكترونية؟' },
        { p: 'ضريبة المخرجات في الإقرار يجب أن تتفق مع الفواتير والإيصالات الإلكترونية التي أرسلتها شركتك وقبلتها المصلحة عن الفترة، بعد الإشعارات الدائنة والمدينة. فمنذ أن أصبحت الفاتورة الإلكترونية إلزامية تتلقى المصلحة كل فاتورة {lat}B2B{/lat} تصدرها شركتك، وكل فاتورة يصدرها موردوك لك، في صورة بيانات منظّمة. وفي مبيعات المستهلكين تمنح [[blog/egypt-e-receipt-b2c/|منظومة الإيصال الإلكتروني]] المصلحة الرؤية نفسها عند الكاشير.' },
        { p: 'قبل التقديم قارن دفتر المبيعات في {lat}Odoo{/lat} بقائمة المستندات المقبولة على البوابة، وافحص ثلاث مجموعات: مستندات في {lat}Odoo{/lat} لم تُقبل قط، ومستندات قبلتها المصلحة وليست في {lat}Odoo{/lat}، ومستندات يختلف مبلغها أو تاريخها بين الطرفين. وأغلب هذه الفروق يعود إلى مشكلات الإعداد التي عرضناها في [[blog/egypt-eta-einvoicing-odoo-mistakes/|أشهر أخطاء الفاتورة الإلكترونية في {lat}Odoo{/lat}]].' },
        { p: 'وأجرِ المقارنة نفسها على جانب المشتريات، فهي تكشف فواتير موردين سُجّلت من ورق أو من ملف {lat}PDF{/lat} دون وجود فاتورة إلكترونية صالحة. وقد تشددت شروط خصم ضريبة المدخلات مع توسّع الفاتورة الإلكترونية، فراجع إرشادات المصلحة الحالية بشأن ما يسند ضريبة المدخلات عن الفترة المعنية قبل أن تخصمها.' },
        { h2: 'ما أشهر أخطاء إقرار القيمة المضافة؟' },
        { ul: [
          'أخطاء توقيت في ضريبة المخرجات: فاتورة مؤرخة في شهر ومرحّلة في الشهر التالي، أو إشعار دائن صدر دون إشارة إلى الفاتورة الأصلية.',
          'خصم ضريبة مدخلات على مشتريات لا يستوفي مستند المورد فيها شروط الخصم، ومنها فواتير بلا فاتورة إلكترونية مقابلة.',
          'إدخال فاتورة المورد نفسها مرتين، فتُخصم ضريبتها مرتين.',
          'تسجيل الصادرات والمبيعات المعفاة تحت ضريبة صفرية عامة واحدة، فلا يمكن فصلها في الإقرار.',
          'قيود يومية يدوية على حسابات الضريبة دون ضريبة، تكسر الاتفاق بين التقرير والأستاذ.',
          'ضرائب ينشئها أي مستخدم على عجل، بلا شبكات ضريبية ولا مراجعة.',
          'غياب القفل بعد التقديم، فيغيّر ترحيل لاحق فترة سبق الإقرار عنها دون أن يلاحظ أحد.'
        ] },
        { p: 'ممارستنا أن نقصر صلاحية إنشاء الضرائب وتعديلها على عدد محدود، وأن نشترط رقم التسجيل الضريبي للمورد في كل فاتورة شراء تحمل ضريبة مدخلات، وأن نعامل فحص التكرار كضابط رقابي لا كإجراء اختياري. أما توزيع الصلاحيات في النظام فنشرحه في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
        { quote: 'إذا لم تستطع إعادة بناء الإقرار من دفتر الأستاذ في عشر دقائق، فهو لم يُعدّ من دفتر الأستاذ.' },
        { p: 'في نهاية السنة تتجمع المطابقات الشهرية لضريبة القيمة المضافة في مطابقة سنوية واحدة مع الفواتير الإلكترونية ودفتر الأستاذ، وتجدها في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية]].' },
        { h2: 'أين يقع إقرار القيمة المضافة في الإقفال الشهري؟' },
        { p: 'مكان عمل ضريبة القيمة المضافة داخل الإقفال الشهري، بعد التسوية البنكية وقبل قفل الفترة. وتضعه [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في {lat}Odoo{/lat}]] في هذا الترتيب لسبب واضح: رقم الضريبة الذي يُعدّ قبل تسوية البنوك والموردين سيتحرك مرة أخرى.' },
        { p: 'وبعد التقديم اضبط تاريخ قفل الإقرار الضريبي في {lat}Odoo{/lat} حتى لا يُرحّل شيء في فترة مُقرّ عنها إلا بتغيير متعمد ومسجّل. وعندما تنفّذ {lat}MFT{/lat} مشروع [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]] لشركة مصرية، يكون ربط الشبكات الضريبية وهذه المطابقة جزءًا من اختبارات القبول لا تحسينًا لاحقًا، ويراجع [[services/tax-solutions/|فريق الحلول الضريبية]] لدينا أول إقرارات تخرج من النظام الجديد.' }
      ],
      faq: [
        { q: 'ما السعر العام لضريبة القيمة المضافة في مصر؟', a: 'السعر العام وفق قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} هو {lat}14%{/lat}. وبعض التوريدات معفاة، والصادرات عمومًا بسعر صفر، وبنود الجدول تخضع لضريبة الجدول بقواعدها. ومنذ {lat}29{/lat} يوليو {lat}2026{/lat} طبّق القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} سعرًا مخفضًا قدره {lat}5%{/lat} على الأجهزة الطبية المستخدمة في الإنتاج، لذا يحتاج كل منها ضريبة مستقلة في {lat}Odoo{/lat}.' },
        { q: 'هل يخضع الإيجار التجاري لضريبة القيمة المضافة في مصر؟', a: 'منذ {lat}29{/lat} يوليو {lat}2026{/lat} أخضع القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} تأجير المباني والوحدات المستخدمة في ممارسة نشاط للضريبة، مع استثناءات محددة، وتذكر {lat}PwC{/lat} أنه بالسعر العام. ويبقى إيجار السكن معفى. ولأن اللائحة التنفيذية كانت ما زالت تُعدَّل، فتأكد من معاملة كل عقد إيجار مع مستشارك الضريبي قبل الفوترة.' },
        { q: 'هل يجب تقديم إقرار القيمة المضافة عن شهر بلا مبيعات؟', a: 'نعم. يقدّم المسجّل الإقرار الشهري حتى إن لم يكن هناك نشاط خاضع في الفترة. وتقديم الإقرار الصفري في موعده يجنّب الشركة مخاطر التأخير ويحفظ سجل الإقرارات كاملًا.' },
        { q: 'هل يُخرج {lat}Odoo{/lat} إقرار القيمة المضافة المصري تلقائيًا؟', a: 'يُخرج {lat}Odoo{/lat} تقرير ضرائب من الشبكات المعدّة في الحزمة المحلية المصرية، ودقته بقدر دقة ربط الضرائب والترحيلات التي خلفه. لذا طابقه مع دفتر الأستاذ ومع بوابة المصلحة قبل التقديم.' },
        { q: 'لماذا لا يطابق تقرير الضرائب دفتر الأستاذ العام؟', a: 'غالبًا لأن قيدًا يدويًا رُحّل إلى حساب ضريبة دون ضريبة، أو لأن ضريبة معدّة لترحّل إلى الحساب الخطأ. تتبّع الفرق إلى البنود وأصلح الإعداد مع القيد، وإلا تكرر الفرق.' },
        { q: 'هل يمكن خصم ضريبة المدخلات على مشتريات بلا فاتورة إلكترونية؟', a: 'راجع إرشادات المصلحة الحالية عن الفترة، لأن شروط خصم ضريبة المدخلات تشددت مع تعميم الفاتورة الإلكترونية. وكقاعدة عمل، اعتبر المشتريات التي لا تسندها فاتورة إلكترونية صالحة غير مؤيدة حتى يؤكد مستشارك الضريبي خلاف ذلك.' }
      ],
      sources: [
        { label: 'مصلحة الضرائب المصرية، قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} (ترجمة إنجليزية)', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
        { label: 'مصلحة الضرائب المصرية، اللائحة التنفيذية لقانون الضريبة على القيمة المضافة (ترجمة إنجليزية)', url: 'https://eta.gov.eg/sites/default/files/2024-02/VAT-Executive-Regulations-English.pdf' },
        { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الإدارة الضريبية (موعد الإقرار الشهري)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
        { label: '{lat}EY Global Tax News{/lat}، تعديلات ضريبة القيمة المضافة بالقانون رقم {lat}157{/lat} لسنة {lat}2025{/lat} ({lat}22{/lat} يوليو {lat}2025{/lat})', url: 'https://taxnews.ey.com/news/2025-1554-egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
        { label: '{lat}PwC{/lat} الشرق الأوسط، الحزمة الثانية من التسهيلات الضريبية في مصر: القوانين من {lat}148{/lat} إلى {lat}155{/lat} لسنة {lat}2026{/lat} (تنبيه من إحدى شركات {lat}Big Four{/lat})', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
        { label: '{lat}Deloitte{/lat} الشرق الأوسط، أهم تعديلات قانون القيمة المضافة المصري (القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat}، تنبيه من إحدى شركات {lat}Big Four{/lat})', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/key-changes-to-egypts-vat-law.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، الحزمة المحلية المصرية', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'توثيق {lat}Odoo 19.0{/lat}، الإقرار الضريبي (تقرير القيمة المضافة)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
      ]
    },
    {
      slug: 'egypt-e-receipt-b2c',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر إيصال بيع بسطور الأصناف، مع إبراز الإجمالي باللون السماوي ورمز استجابة سريعة أسفله.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-08-02',
      updated: '2026-12-02',
      title: 'منظومة الإيصال الإلكتروني في مصر: ما المطلوب من تجار التجزئة وما الذي تحتاجه نقاط البيع في {lat}Odoo{/lat}',
      metaTitle: 'منظومة الإيصال الإلكتروني: دليل التجزئة ونقاط البيع',
      dek: 'غطّت الفاتورة الإلكترونية المبيعات بين الشركات. أما الإيصال الإلكتروني فيغطي المبيعات للمستهلك، عند الكاشير، لحظة حدوثها، وهو مشروع مختلف.',
      description: 'ما المطلوب في منظومة الإيصال الإلكتروني المصرية ممن يبيع للمستهلك النهائي، والفرق بينها وبين الفاتورة الإلكترونية، وإعداد نقاط البيع في أودو، والمطابقة اليومية وخطوات التشغيل.',
      keywords: [
        'منظومة الإيصال الإلكتروني',
        'الإيصال الإلكتروني مصلحة الضرائب',
        'الفرق بين الفاتورة الإلكترونية والإيصال الإلكتروني',
        'ربط نقاط البيع بالإيصال الإلكتروني',
        'الإيصال الإلكتروني {lat}Odoo{/lat}'
      ],
      about: ['مصلحة الضرائب المصرية', 'الإيصال الإلكتروني', 'الفاتورة الإلكترونية', 'نقاط البيع', '{lat}Odoo{/lat}'],
      answer: 'تُلزم منظومة الإيصال الإلكتروني الممولين الواردة أسماؤهم في قرارات الإلزام بإصدار كل عملية بيع للمستهلك النهائي في صورة إيصال إلكتروني يُرسل إلى مصلحة الضرائب المصرية، يحمل رقم تسجيل البائع والرقم التسلسلي لجهاز نقطة البيع المسجّل ورمز {lat}QR{/lat}. ولأنها تعمل عند الكاشير وبأحجام كبيرة، يجب تجهيز الأجهزة وبيانات الأصناف والمرتجعات والمطابقة اليومية.',
      takeaways: [
        'الإيصال الإلكتروني يغطي البيع للمستهلك عند نقطة البيع، والفاتورة الإلكترونية تغطي البيع بين الشركات.',
        'طبّقت المصلحة المنظومة على مراحل منذ {lat}2022{/lat} بقرارات تسمّي الممولين الملزمين.',
        'كل جهاز نقطة بيع جزء من إعداد الامتثال ويجب تسجيله؛ ومنذ {lat}29{/lat} يوليو {lat}2026{/lat} لا يجوز إصدار الإيصالات الإلكترونية بالبطاقة الضريبية المؤقتة.',
        'المرتجع يجب أن يشير إلى الإيصال الأصلي، لا أن يُكتب بيعًا سالبًا.',
        'طابق جلسات نقاط البيع والإيصالات المقبولة والإيداعات البنكية كل يوم.'
      ],
      body: [
        { p: 'قضت الشركات المصرية السنوات الأخيرة في نقل فواتيرها بين الشركات إلى منظومة الفاتورة الإلكترونية لدى مصلحة الضرائب. أما متاجر التجزئة والمطاعم والصيدليات وكل من يبيع للأفراد، فمنظومة الإيصال الإلكتروني هي النصف الثاني من السياسة نفسها: المصلحة ترى مبيعات المستهلكين وقت حدوثها، لا عند تقديم إقرار القيمة المضافة.' },
        { h2: 'ما منظومة الإيصال الإلكتروني في مصر؟' },
        { p: 'منظومة الإيصال الإلكتروني هي منصة مصلحة الضرائب التي تصدر من خلالها المنشأة كل عملية بيع للمستهلك النهائي في صورة إيصال إلكتروني منظّم وترسله إلى المصلحة، بدل ورقة تطبعها ماكينة لا تراها المصلحة. ووفق مواصفة الإيصال المنشورة لدى المصلحة، يحمل كل إيصال حقولًا إلزامية منها رقم تسجيل المُصدِر والرقم التسلسلي لجهاز نقطة البيع الذي أصدره، إلى جانب الأصناف والضريبة والإجماليات.' },
        { p: 'ويحمل الإيصال المطبوع أو الرقمي رمز {lat}QR{/lat} تحدد إرشادات إصدار الإيصالات لدى المصلحة محتواه في سطر واحد يتكوّن من رابط الإيصال والإجمالي ورقم تسجيل المُصدِر، ليتمكن العميل أو المفتش من مقارنة الإيصال بسجل المصلحة. والنتيجة العملية للإدارة المالية أن المصلحة صارت تملك سجلًا مستقلًا لمبيعات التجزئة على مستوى كل إيصال، يمكن مقارنته بإقرار القيمة المضافة في أي وقت.' },
        { h2: 'من الملزم بإصدار الإيصال الإلكتروني ومنذ متى؟' },
        { p: 'ينطبق الالتزام على الممولين الواردة أسماؤهم في قرارات الإلزام الصادرة عن المصلحة، مرحلة بعد مرحلة. فقد بدأت وزارة المالية فترة تجريبية في أبريل {lat}2022{/lat}، والتزمت أول مجموعة من كبار تجار التجزئة في يوليو {lat}2022{/lat}. ثم توالت المجموعات: فقد رصدت {lat}KPMG{/lat} مرحلة سارية من {lat}15{/lat} يناير {lat}2025{/lat}، ومرحلة أخرى بموجب قرار المصلحة رقم {lat}281{/lat} لسنة {lat}2025{/lat} سارية من {lat}15{/lat} سبتمبر {lat}2025{/lat}، وواصلت المصلحة إصدار قرارات بعدها.' },
        { p: 'لا تعتمد على موعد سمعته من زميل أو مورّد. فكل قرار تُرفق به قائمة بأسماء الممولين، وتتيح المصلحة على موقعها خدمة استعلام لمعرفة هل رقم تسجيلك مدرج ومن أي تاريخ. سجّل رقم القرار وتاريخ سريانه في ملف الامتثال لديك.' },
        { h2: 'ما الذي تغيّر على البائعين للمستهلك في يوليو {lat}2026{/lat}؟' },
        { p: 'منذ {lat}29{/lat} يوليو {lat}2026{/lat} تؤثر ثلاثة تغييرات من حزمة التسهيلات الضريبية الثانية في المنشآت التي تبيع للمستهلك. وهي من القانونين رقمي {lat}149{/lat} و{lat}150{/lat} لسنة {lat}2026{/lat}، المنشورين في الجريدة الرسمية في {lat}28{/lat} يوليو {lat}2026{/lat}، وقد لخّصناها في [[blog/egypt-new-tax-laws-2025-2026/|مقالنا عن التعديلات الضريبية الجديدة في مصر]]. والنقاط التالية وفق ما نشرته {lat}PwC{/lat} حتى {lat}2{/lat} ديسمبر {lat}2026{/lat}.' },
        { ul: [
          'البطاقة الضريبية المؤقتة: يجيز القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} للمصلحة إصدار بطاقة ضريبية مؤقتة صالحة ثمانية أشهر ليستكمل المشروع الجديد التأسيس والترخيص، ولا يجوز استخدامها في إصدار فواتير أو إيصالات إلكترونية. فالمتجر أو العلامة الجديدة لا تستطيع بدء إصدار الإيصالات بها؛ اربط موعد الافتتاح بالتسجيل الدائم لا بالبطاقة المؤقتة.',
          'الدفاتر للجميع: يوجب القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} إمساك الدفاتر والسجلات أيًا كان حجم الأعمال، مع مراعاة تيسيرات المشروعات الصغيرة في القانون رقم {lat}6{/lat} لسنة {lat}2025{/lat}. فتاجر التجزئة الصغير الذي اكتفى بإيصال الماكينة يحتاج الآن دفاتر تتطابق مع إيصالاته المقبولة.',
          'الضريبة على كل صنف عند الكاشير: بموجب القانون رقم {lat}149{/lat} لسنة {lat}2026{/lat} انتقل الصابون والمنظفات المنزلية إلى السعر العام للقيمة المضافة. فعلى المتاجر الكبرى ومحلات البقالة وغيرها ممن يبيع هذه المنتجات مراجعة الضريبة على كل صنف متأثر في بيانات نقاط البيع، لأن الضريبة الخاطئة عند الكاشير تتكرر في كل إيصال. أما السعر المخفض {lat}5%{/lat} للأجهزة الطبية فيخص الأجهزة المستخدمة في إنتاج سلع أو أداء خدمات، فلا تطبقه على البيع للمستهلك دون تأكيد مستشارك.'
        ] },
        { h2: 'ما الفرق بين الإيصال الإلكتروني والفاتورة الإلكترونية؟' },
        { table: {
          caption: 'الفاتورة الإلكترونية والإيصال الإلكتروني في مصر، على النقاط التي تغيّر المشروع',
          head: ['النقطة', 'الفاتورة الإلكترونية ({lat}B2B{/lat})', 'الإيصال الإلكتروني ({lat}B2C{/lat})'],
          rows: [
            ['المشتري', 'منشأة مسجلة لها رقم ضريبي', 'غالبًا مستهلك نهائي بلا رقم ضريبي'],
            ['مكان الإنشاء', 'المكتب الخلفي، بيد موظفي المحاسبة أو المبيعات', 'عند الكاشير، غالبًا بيد موظفين بلا دور محاسبي'],
            ['الحجم', 'عشرات أو مئات شهريًا لكثير من الشركات', 'قد تبلغ آلافًا يوميًا عبر الفروع'],
            ['الجهاز', 'لا تسجيل لجهاز من أجل المستند نفسه', 'كل جهاز مُصدِر يُسجَّل ويظهر رقمه التسلسلي على الإيصال'],
            ['نمط الفشل', 'الفاتورة تحتمل ساعة انتظار حتى تُصلح', 'طابور الكاشير لا يحتمل الانتظار'],
            ['الضابط المالي الرئيسي', 'مطابقة شهرية للفواتير المقبولة مع دفتر المبيعات', 'مطابقة يومية لجلسات البيع والإيصالات المقبولة والإيداعات']
          ]
        } },
        { h2: 'ما الذي يحتاجه إعداد نقاط البيع في {lat}Odoo{/lat}؟' },
        { p: 'يوثّق {lat}Odoo{/lat} في حزمته المحلية المصرية الرسمية الربط مع الفاتورة الإلكترونية عبر وحدة {lat}l10n_eg_edi_eta{/lat} المتاحة منذ الإصدار {lat}15.0{/lat}. أما إيصالات نقاط البيع فقد يأتي ربطها من وحدة في إصدارك، أو من موصل على متجر تطبيقات {lat}Odoo{/lat}، أو من مُكامل معتمد، فتأكد من ذلك قبل وضع الجدول الزمني واختبره على بيئة ما قبل التشغيل لدى المصلحة. وأيًّا كان الموصل، فللمشروع الأجزاء نفسها:' },
        { ul: [
          'تسجيل كل فرع وكل جهاز نقطة بيع لدى المصلحة، مربوطًا واحدًا بواحد بإعدادات نقاط البيع في {lat}Odoo{/lat}.',
          'بيانات أصناف رئيسية بأكواد صالحة ({lat}GS1{/lat} أو {lat}EGS{/lat}) وضريبة صحيحة على كل صنف يُباع عند الكاشير، بما في ذلك الخدمات والتأمينات والعروض المجمّعة.',
          'إصدار المرتجعات والاستردادات كإيصالات مرتجع تشير إلى الإيصال الأصلي، لا كبيع سالب يُكتب يدويًا.',
          'خطة مختبرة لانقطاع الاتصال: كيف تُحفظ الإيصالات وتُرقّم وتُرسل عند عودة الخط، في حدود ما تسمح به المواصفات.',
          'تصميم إيصال يحمل رمز {lat}QR{/lat} والحقول المطلوبة، مطبوع ومختبر على الطابعات الفعلية في الفروع.',
          'بيانات اعتماد منفصلة لبيئتي ما قبل التشغيل والتشغيل الفعلي، يُنتقل بينهما عمدًا عند الإطلاق.'
        ] },
        { h2: 'كيف تُجهَّز الفروع للتشغيل الفعلي؟' },
        { ol: [
          'تأكد من القرار وتاريخ السريان المنطبقين على رقم تسجيلك، وحصر كل فرع وكل جهاز يبيع للمستهلك.',
          'نظّف بيانات الأصناف: الأكواد، والضريبة لكل صنف، ووحدات القياس، وأي صنف يُباع بلا كود.',
          'سجّل الأجهزة والفروع لدى المصلحة وأعدّ سجلات نقاط البيع المقابلة في {lat}Odoo{/lat}.',
          'اختبر كل نوع إيصال في بيئة ما قبل التشغيل: البيع والمرتجع والاستبدال والخصم والعرض الترويجي والإلغاء والدفع المختلط.',
          'حاكِ انقطاع الاتصال وتأكد من إرسال الإيصالات المحفوظة وقبولها بعد عودته.',
          'درّب موظفي الكاشير على المرتجعات والاستبدال، فمنها تبدأ أغلب الأخطاء.',
          'انقل فرعًا تجريبيًا واحدًا إلى التشغيل الفعلي، وطابقه يوميًا لمدة أسبوع، ثم تابع الفروع واحدًا بعد الآخر.'
        ] },
        { h2: 'كيف تطابق الإدارة المالية الإيصالات الإلكترونية يوميًا؟' },
        { p: 'على الإدارة المالية أن تطابق كل يوم ثلاثة سجلات لكل عملية بيع: جلسة نقطة البيع، والإيصالات التي قبلتها المصلحة، والمبالغ التي أُودعت فعلًا. والروتين السليم يقارن، لكل جهاز ولكل يوم، إجماليات الجلسات والإيصالات المقبولة والمبالغ النقدية ومبالغ البطاقات المودعة. وتقع الفروق في أنماط قليلة: إيصالات عالقة في طابور الإرسال، وجلسات أُغلقت دون ترحيل، واستردادات تمت خارج النظام، وتسويات بطاقات تصل صافية من العمولة في يوم مختلف.' },
        { p: 'وشهريًا، يجب أن تتفق ضريبة المخرجات على مبيعات التجزئة في [[blog/egypt-vat-return-odoo/|إقرار ضريبة القيمة المضافة]] مع الإيصالات المقبولة بعد المرتجعات. فإن لم تتفق، فالخطأ إما في الإقرار وإما في الإيصالات، والمصلحة ترى الاثنين. ويتبع الجانب البنكي من الروتين المنطق نفسه الوارد في مقالنا عن [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
        { quote: 'عند الكاشير، الامتثال عادة يومية للموظف. صمّم النظام بحيث تكون العادة الصحيحة هي الأسهل.' },
        { h2: 'ما ضوابط الإيصال الإلكتروني التي يجب أن تختبرها المراجعة الداخلية؟' },
        { p: 'على المراجعة الداخلية أن تختبر وصول كل عملية بيع للمستهلك إلى المصلحة، وارتباط كل مرتجع بعملية بيع حقيقية، واكتمال قائمة الأجهزة. وهي اختبارات على المجتمع الكامل لا على عينة، لأن البيانات موجودة أصلًا في {lat}Odoo{/lat} ولدى المصلحة:' },
        { ul: [
          'الاكتمال: لكل جلسة بيع في الفترة إيصالات مقبولة يساوي مجموعها إجمالي الجلسة، دون فجوات في ترقيم الإيصالات لكل جهاز.',
          'تغطية الأجهزة: كل جهاز رحّل مبيعات في {lat}Odoo{/lat} موجود في قائمة الأجهزة المسجلة لدى المصلحة، ولا جهاز مسجلًا متوقفًا بلا تفسير.',
          'المرتجعات: كل إيصال مرتجع يشير إلى إيصال أصلي من الفرع نفسه، صادر قبل المرتجع، وبكمية لا تقل عن الكمية المرتجعة.',
          'الإلغاءات والخصومات: تُراجع الإلغاءات والخصومات اليدوية وتعديلات الأسعار حسب المستخدم والفرع والساعة بحثًا عن تركّزات غير مألوفة.',
          'النقدية: الإيداعات النقدية تتفق مع المبيعات النقدية لكل جلسة، وتُفسَّر الفروق في الأسبوع نفسه.'
        ] },
        { p: 'الملاحظة هنا سؤال يحتاج جوابًا، لا دليل على مخالفة. وأغلب الاستثناءات يتبيّن أنها مسائل إعداد أو تدريب، ولهذا بالذات يستحق اكتشافها مبكرًا. والمنهج هو نفسه الموصوف في [[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع الكامل بدل العينة]].' },
        { h2: 'أين تتعثر تطبيقات الإيصال الإلكتروني عادة؟' },
        { ul: [
          'جهاز أُضيف في فرع جديد ولم يُسجَّل، فتصدر مبيعاته خارج المنظومة.',
          'عرض ترويجي مُعدّ بخصم لا يستطيع شكل الإيصال التعبير عنه.',
          'موظفو كاشير دُرّبوا على الماكينة القديمة ولم يتعلموا شيئًا عن المرتجعات.',
          'أكواد أصناف حُمّلت دفعة واحدة دون مراجعة الضريبة على كل صنف.',
          'غياب مالك في الإدارة المالية، فلا تُلاحظ أعطال الطابور إلا عند إعداد الإقرار.'
        ] },
        { p: 'كثير من هذه المشكلات في الفرع لا في الموصل، لذلك نعامل الإيصال الإلكتروني كمشروع تشغيلي له مالك محاسبي. ويظهر الانضباط نفسه في [[blog/egypt-eta-einvoicing-odoo-mistakes/|قائمتنا لأخطاء الفاتورة الإلكترونية في {lat}Odoo{/lat}]]، ويقع عمل الإعداد ضمن [[services/odoo-erp/|خدمة {lat}Odoo ERP{/lat}]] لدى {lat}MFT{/lat}، حيث يُختبر كل نوع إيصال قبل أن ينتقل أول فرع.' }
      ],
      faq: [
        { q: 'هل يحل الإيصال الإلكتروني محل الفاتورة الإلكترونية في البيع للشركات؟', a: 'لا. المبيعات للمنشآت المسجلة تبقى على منظومة الفاتورة الإلكترونية، والإيصال يغطي البيع للمستهلك النهائي. والمنشأة التي تبيع للطرفين تشغّل المنظومتين معًا، ويجب أن تصنّف كل عملية بيع تصنيفًا صحيحًا.' },
        { q: 'هل يدعم {lat}Odoo{/lat} الإيصال الإلكتروني المصري؟', a: 'توثّق الحزمة المحلية المصرية الرسمية في {lat}Odoo{/lat} الربط مع الفاتورة الإلكترونية. أما دعم الإيصال في نقاط البيع فيعتمد على الإصدار والنسخة والموصل المستخدم، فتأكد من الموصل واختبر كل نوع إيصال، بما فيه المرتجعات، في بيئة ما قبل التشغيل قبل الإطلاق.' },
        { q: 'كيف أعرف أن شركتي ملزمة بإصدار الإيصال الإلكتروني؟', a: 'راجع قرارات الإلزام وخدمة الاستعلام على موقع مصلحة الضرائب برقم التسجيل الضريبي. فكل قرار يسمّي الممولين الملزمين والتاريخ الذي يبدأ منه التزامهم.' },
        { q: 'هل يستطيع مشروع جديد إصدار إيصالات إلكترونية بالبطاقة الضريبية المؤقتة؟', a: 'لا. بموجب القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat}، الساري منذ {lat}29{/lat} يوليو {lat}2026{/lat}، تصلح البطاقة المؤقتة ثمانية أشهر لاستكمال التأسيس والترخيص، ولا يجوز استخدامها في إصدار فواتير أو إيصالات إلكترونية، وفق {lat}PwC{/lat}. فخطط لبدء البيع للمستهلك على أساس التسجيل الدائم.' },
        { q: 'كيف تُعالج المرتجعات في منظومة الإيصال الإلكتروني؟', a: 'أصدر إيصال مرتجع يشير إلى الإيصال الأصلي من خلال نقطة البيع. أما البيع السالب المكتوب يدويًا فيقطع الصلة بالأصل ويترك سجل المصلحة ودفاترك غير متطابقين.' },
        { q: 'ماذا نفعل عند انقطاع الإنترنت في أحد الفروع؟', a: 'اتبع إجراءً مختبرًا للعمل دون اتصال: تُحفظ الإيصالات وتُرقّم محليًا ثم تُرسل عند عودة الاتصال، في الحدود التي تسمح بها مواصفات المصلحة. وراجع الطابور يوميًا ضمن المطابقة.' }
      ],
      sources: [
        { label: 'مصلحة الضرائب المصرية، مواصفة مستند الإيصال {lat}v1.2{/lat}', url: 'https://sdk.invoicing.eta.gov.eg/documents/receipt-v1-2/' },
        { label: 'مصلحة الضرائب المصرية، الأسئلة الشائعة عن إصدار الإيصالات (محتوى رمز {lat}QR{/lat})', url: 'https://sdk.invoicing.eta.gov.eg/receiptissuancefaq/' },
        { label: 'مصلحة الضرائب المصرية، متطلبات نقاط البيع {lat}v3.2{/lat}', url: 'https://www.eta.gov.eg/sites/default/files/2023-02/POS-requirements_v3.2.pdf' },
        { label: '{lat}KPMG TaxNewsFlash{/lat}، إلزام ممولين بإصدار الإيصالات الإلكترونية ليناير {lat}2025{/lat}', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/01/tnf-egypt-taxpayers-required-comply-mandate-electronic-receipts-b2c-transactions.html' },
        { label: '{lat}KPMG TaxNewsFlash{/lat}، إلزام ممولين جدد بإصدار الإيصالات الإلكترونية (يوليو {lat}2025{/lat})', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/07/tnf-egypt-new-taxpayers-required-to-comply-with-mandate-to-issue-electronic-receipts-for-b2c-transactions.html' },
        { label: 'مصلحة الضرائب المصرية، نص القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} بتعديل قانون الإجراءات الضريبية الموحد', url: 'https://eta.gov.eg/sites/default/files/2026-08/law.no_.150.of_.2026.pdf' },
        { label: '{lat}PwC{/lat} الشرق الأوسط، الحزمة الثانية من التسهيلات الضريبية في مصر: القوانين من {lat}148{/lat} إلى {lat}155{/lat} لسنة {lat}2026{/lat} (تنبيه من إحدى شركات {lat}Big Four{/lat})', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، الحزمة المحلية المصرية', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' }
      ]
    },
    {
      slug: 'zakat-vs-corporate-income-tax-saudi',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ميزانًا يزن وعاءين، كفة باللون الكحلي وأخرى باللون السماوي.' },
      topic: 'compliance',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-05-01',
      updated: '2026-11-30',
      title: 'الفرق بين الزكاة وضريبة الدخل في السعودية: من يدفع ماذا، وما الذي يجب أن تُظهره الدفاتر',
      metaTitle: 'الفرق بين الزكاة وضريبة الدخل في السعودية',
      dek: 'نظامان يعملان جنبًا إلى جنب ويبدآن من القوائم المالية نفسها، لكنهما يقيسان أشياء مختلفة ويحتاجان معلومات مختلفة من الدفاتر.',
      description: 'الفرق بين الزكاة وضريبة الدخل في السعودية: من يخضع لكل منهما، وكيف يُحسب الوعاء الزكوي والربح الخاضع، وموعد الإقرار، وما يجب أن تدعمه الدفاتر طوال السنة.',
      keywords: [
        'الفرق بين الزكاة وضريبة الدخل',
        'الزكاة وضريبة الدخل في السعودية',
        'حساب الوعاء الزكوي',
        'ضريبة الدخل على الشركات {lat}20%{/lat}',
        'موعد تقديم الإقرار الزكوي',
        'الشركات المختلطة الزكاة والضريبة'
      ],
      about: ['هيئة الزكاة والضريبة والجمارك', 'الزكاة', 'ضريبة الدخل على الشركات', 'نظام ضريبة الدخل السعودي', 'اللائحة التنفيذية لجباية الزكاة'],
      answer: 'في السعودية تخضع حصة السعوديين ومواطني دول مجلس التعاون في الشركة للزكاة عمومًا بنسبة {lat}2.5%{/lat} من الوعاء الزكوي القائم على الثروة، بينما تخضع حصة الشركاء غير السعوديين لضريبة الدخل بنسبة {lat}20%{/lat} من الربح الخاضع. والشركة المختلطة تدفع الاثنين موزّعين حسب الملكية، ويُقدَّم الإقراران خلال {lat}120{/lat} يومًا من نهاية السنة.',
      takeaways: [
        'الملكية السعودية والخليجية تخضع عمومًا للزكاة، والملكية غير السعودية لضريبة الدخل.',
        'الزكاة {lat}2.5%{/lat} من الوعاء للسنة الهجرية وتُحسب بالأيام لغيرها، وضريبة الدخل {lat}20%{/lat} من الربح الخاضع.',
        'الإقراران والسداد مستحقان خلال {lat}120{/lat} يومًا من نهاية السنة المالية.',
        'تصنيف الحساب يقرر غالبًا هل يُضاف الرصيد أو يُحسم أو يُعدّل في كل حساب.',
        'أعدّ مسودة الحسابين عند كل إقفال ربع سنوي، لا في نهاية السنة فقط.'
      ],
      body: [
        { p: 'تطبّق السعودية على الشركات نظامين جنبًا إلى جنب: الزكاة وضريبة الدخل. وكلاهما تديره هيئة الزكاة والضريبة والجمارك، ويُقدَّم سنويًا، ويبدأ من القوائم المالية. لكن الاختيار بين الزكاة وضريبة الدخل ليس قرارًا تتخذه الشركة؛ فكل منهما ينطبق على مالك مختلف، ويقيس شيئًا مختلفًا، ويحتاج معلومات مختلفة من الدفاتر. والشركة التي تفهم أحدهما فقط تكتشف الآخر غالبًا أثناء الربط.' },
        { h2: 'ما الفرق بين الزكاة وضريبة الدخل؟' },
        { p: 'الزكاة فريضة على الثروة تُحسب على الوعاء الزكوي العائد للملاك السعوديين والخليجيين، أما ضريبة الدخل فضريبة على الربح تُحسب على الدخل الخاضع العائد للملاك غير السعوديين. الزكاة تسأل: ماذا تملك الشركة؟ وضريبة الدخل تسأل: ماذا ربحت؟ وهذا الفرق وحده يفسّر لماذا قد تستحق الزكاة على شركة خاسرة، ولماذا قد يهم الرصيد نفسه في حساب ولا يهم في الآخر.' },
        { table: {
          caption: 'الزكاة وضريبة الدخل على الشركات في السعودية، مقارنة',
          head: ['النقطة', 'الزكاة', 'ضريبة الدخل على الشركات'],
          rows: [
            ['على من تنطبق', 'حصة المواطنين السعوديين ومواطني دول المجلس المعاملين معاملة السعوديين', 'حصة الشركاء غير السعوديين'],
            ['ماذا تقيس', 'الثروة: الوعاء الزكوي', 'الربح: الدخل الخاضع'],
            ['النسبة', '{lat}2.5%{/lat} من الوعاء للسنة الهجرية، وتُحسب بعدد الأيام للسنة الميلادية', '{lat}20%{/lat} من الربح الخاضع (نسب أخرى لأنشطة النفط والمواد الهيدروكربونية)'],
            ['نقطة البداية', 'مصادر التمويل ناقص الأصول القابلة للحسم، مع صافي الربح المعدّل', 'الربح المحاسبي معدّلًا وفق قواعد الضريبة'],
            ['سنة الخسارة', 'قد تستحق إذا كان الوعاء موجبًا', 'لا ضريبة على الخسارة الضريبية، مع قواعد ترحيل الخسائر'],
            ['الأحكام الحاكمة', 'اللائحة التنفيذية لجباية الزكاة (لائحة جديدة للسنوات التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده)', 'نظام ضريبة الدخل ولائحته التنفيذية'],
            ['الإقرار والسداد', 'خلال {lat}120{/lat} يومًا من نهاية السنة', 'خلال {lat}120{/lat} يومًا من نهاية السنة (المادة {lat}60{/lat} من نظام ضريبة الدخل)']
          ]
        } },
        { h2: 'من يدفع الزكاة ومن يدفع ضريبة الدخل في السعودية؟' },
        { p: 'الخط الفاصل هو الملكية. وكقاعدة عامة:' },
        { ul: [
          'حصة المواطنين السعوديين، ومواطني دول مجلس التعاون المعاملين معاملة السعوديين لهذا الغرض، تخضع للزكاة.',
          'حصة الشركاء غير السعوديين تخضع لضريبة الدخل على الشركات.',
          'الشركة مختلطة الملكية تقدّم إقرارًا موحدًا: زكاة على الحصة السعودية والخليجية، وضريبة دخل على الحصة الأجنبية، وكلاهما من الحسابات نفسها.',
          'أنشطة مثل إنتاج النفط والمواد الهيدروكربونية لها أنظمة ونسب خاصة لا يغطيها هذا المقال.'
        ] },
        { p: 'وحين يكون الشركاء أنفسهم شركات، أو يتغير سجل الشركاء خلال السنة، يحتاج التقسيم إلى قراءة دقيقة للأحكام. تأكد من معاملة الشركاء الاعتباريين والملكية غير المباشرة مع مستشارك، واحتفظ بدليل نسب الملكية لكل فترة.' },
        { h2: 'كيف يُحسب الوعاء الزكوي؟' },
        { p: 'يُبنى الوعاء الزكوي إجمالًا من مصادر تمويل الشركة، مطروحًا منها الأصول التي تجيز الأحكام حسمها، مع دخول صافي الربح المعدّل للسنة في الحساب. وتنص إرشادات الهيئة على أن الزكاة المستحقة تساوي {lat}2.5%{/lat} من الوعاء الزكوي للسنة الهجرية، وأنه إذا لم تتطابق السنة المالية مع السنة الهجرية تُحسب الزكاة على أساس عدد الأيام، ما ينتج نسبة فعلية أعلى قليلًا للسنة الميلادية.' },
        { ul: [
          'إضافات معتادة: رأس المال المدفوع، والاحتياطيات، والأرباح المبقاة، وبعض المخصصات، والتمويل الذي يموّل أصولًا قابلة للحسم، في الحدود التي تضعها الأحكام.',
          'حسميات معتادة: الأصول الثابتة، وبعض الاستثمارات طويلة الأجل، وأصول أخرى تنص عليها الأحكام، وفق قواعدها.',
          'صافي الربح المعدّل: الربح المحاسبي معدّلًا بالبنود التي تعاملها قواعد الزكاة معاملة مختلفة.'
        ] },
        { p: 'وقد وافق وزير المالية على لائحة تنفيذية جديدة لجباية الزكاة تنطبق على السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده، وغيّرت معاملة عدد من البنود. ابنِ حسابك على أحكام الهيئة وأدلتها الحالية لا على نموذج سابق لعام {lat}2024{/lat}، وتعامل مع القوائم السابقة كإرشاد لا كحساب كامل.' },
        { h2: 'كيف تُحسب ضريبة الدخل على الشركات في السعودية؟' },
        { p: 'تبدأ ضريبة الدخل من الربح المحاسبي وتعدّله بالبنود التي تعاملها قواعد الضريبة معاملة مختلفة: مصروفات غير قابلة للحسم، ومخصصات لا تُحسم إلا عند استخدامها، واستهلاك يُحسب وفق قواعد الضريبة لا وفق السياسة المحاسبية، ومدفوعات لأطراف ذات علاقة يجب أن تستوفي شروط الحسم. والنسبة الأساسية {lat}20%{/lat} من الربح الخاضع العائد للحصة غير السعودية.' },
        { quote: 'ضريبة الدخل تسأل ماذا ربحت، والزكاة تسأل ماذا تملك، والدفاتر يجب أن تجيب عن السؤالين.' },
        { h2: 'كيف تقسّم الشركة المختلطة الزكاة والضريبة؟' },
        { p: 'تطبّق الشركة مختلطة الملكية نسب ملكيتها على حسابين منفصلين من الدفاتر نفسها. وكمنهج، دون مبالغ:' },
        { ol: [
          'حدّد نسب الملكية للسنة، ولكل فترة إن تغيّر سجل الشركاء.',
          'احسب الوعاء الزكوي الكامل والربح الخاضع المعدّل الكامل من القوائم المدققة نفسها.',
          'طبّق النسبة السعودية والخليجية على الوعاء الزكوي واحسب الزكاة بالنسبة المنطبقة.',
          'طبّق النسبة غير السعودية على الربح الخاضع واحسب ضريبة الدخل بنسبة {lat}20%{/lat}.',
          'طابق الحسابين مع القوائم المالية المدققة بندًا بندًا، وقدّم إقرارًا واحدًا.'
        ] },
        { h2: 'ما موعد تقديم الإقرار الزكوي والضريبي؟' },
        { p: 'الإقراران، وسداد المستحق، مطلوبان خلال {lat}120{/lat} يومًا من نهاية السنة المالية. وللشركة التي تنتهي سنتها في {lat}31{/lat} ديسمبر، حددت تذكيرات الهيئة الموعد عن السنة المالية {lat}2025{/lat} بيوم {lat}30{/lat} أبريل {lat}2026{/lat}. وتذكر إرشادات الهيئة أن الموعد الذي يوافق عطلة رسمية ينتقل إلى أول يوم عمل بعدها. أما إقرارات ضريبة الاستقطاع وضريبة القيمة المضافة فلها دوراتها الشهرية أو الربع سنوية ولا تغني عن أي من الإقرارين السنويين.' },
        { h2: 'كيف تتداخل ضريبة الاستقطاع والقيمة المضافة مع الزكاة وضريبة الدخل؟' },
        { p: 'ضريبة الاستقطاع وضريبة القيمة المضافة التزامان منفصلان يجريان طوال السنة ولا يحلان محل أي من الإقرارين السنويين. فالمدفوعات لغير المقيمين قد تخضع لضريبة الاستقطاع التي تُقدَّم شهريًا، وضريبة القيمة المضافة بنسبتها الأساسية {lat}15%{/lat} تُقدَّم على دورتها الشهرية أو الربع سنوية. وكلها تعتمد على بيانات الموردين والعملاء نفسها، فالمورد المسجّل كمقيم وهو ليس كذلك، أو الطرف ذو العلاقة المسجّل كطرف مستقل، يظهر عادة خطأً في أكثر من إقرار. طابق ضريبة الاستقطاع المسددة خلال السنة مع دفتر المدفوعات قبل أن يبدأ الحساب السنوي.' },
        { h2: 'ما الذي يجب أن تدعمه الدفاتر طوال السنة؟' },
        { p: 'لا يمكن إعداد أي من الإقرارين جيدًا من ميزان المراجعة وحده، لأن تصنيف الرصيد يقرر غالبًا هل يُضاف إلى الوعاء الزكوي أو يُحسم منه أو يُعدّل لضريبة الدخل. ويجب أن يصنع دليل الحسابات هذه التفرقة لحظة الترحيل:' },
        { ul: [
          'فصل التمويل طويل الأجل عن قصير الأجل، وأرصدة الأطراف ذات العلاقة عن أرصدة الأطراف المستقلة.',
          'المخصصات في حسابات مستقلة، بحركات تُظهر المكوَّن والمستخدَم.',
          'سجل أصول ثابتة يطابق دفتر الأستاذ، بإضافات واستبعادات يمكن تتبعها إلى المستندات.',
          'استثمارات مصنفة حسب النوع ونسبة الملكية، مع الأدلة التي تتطلبها قواعد الحسم.',
          'مصروفات غير قابلة للحسم، كالغرامات والتكاليف غير المؤيدة، تُوسم عند ترحيلها.',
          'سجل لنسب الملكية لكل فترة، محفوظ مع سجل الشركاء.'
        ] },
        { h2: 'ما أكثر الأخطاء التي نراها؟' },
        { ul: [
          'استخدام نموذج زكاة سابق لعام {lat}2024{/lat} بعد سريان اللائحة الجديدة.',
          'إجراء مقاصة بين مستحقات ومطلوبات الأطراف ذات العلاقة، ما يخفي أرصدة تعاملها قواعد الزكاة منفصلة.',
          'ترك المخصصات داخل المستحقات، فلا يمكن إظهار حركتها.',
          'حساب تقسيم الملكية مرة واحدة في السنة مع أن سجل الشركاء تغيّر في منتصفها.',
          'إعداد الحساب بعد انتهاء المراجعة فقط، فلا يبقى وقت لتصحيح التصنيفات قبل مهلة الـ{lat}120{/lat} يومًا.'
        ] },
        { p: 'يبدأ الإقراران من القوائم المالية بعد الإقفال، فالإقفال السنوي السليم هو أول ضابط للزكاة والضريبة. راجع [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]].' },
        { h2: 'كيف تستعد الإدارة المالية خلال السنة؟' },
        { p: 'صمّم دليل الحسابات والوسوم التحليلية مع وضع الحسابين في الاعتبار، وأعدّ مسودة للوعاء الزكوي ولحساب ضريبة الدخل عند كل إقفال ربع سنوي، واحتفظ بمطابقة من القوائم المالية المدققة إلى كل سطر في الإقرارات. وضريبة القيمة المضافة التي تجري بجانبهما بنسبة {lat}15%{/lat} تعتمد على بيانات العملاء والموردين نفسها، لذا تدعم ضوابط [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من الفوترة الإلكترونية في {lat}Odoo{/lat}]] هذا العمل أيضًا. وخطوات نهاية السنة مفصّلة في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]].' },
        { p: 'تقوم {lat}MFT{/lat} بهذا العمل ضمن [[services/tax-solutions/|الحلول الضريبية]] لدينا، وحين ندعم تقارير العميل عبر [[services/financial-consulting/|الاستشارات المالية]] ضمن الإقفال الربع سنوي الموصوف في [[blog/virtual-cfo-vs-full-time-cfo/|المدير المالي الافتراضي أم المتفرغ]]. وحين تسأل الهيئة سؤالًا أثناء الربط، يجب أن يكون الجواب في الملف بالفعل.' }
      ],
      faq: [
        { q: 'هل تدفع الشركات المملوكة لأجانب في السعودية الزكاة؟', a: 'عمومًا لا على الحصة المملوكة لأجانب، فهي تخضع لضريبة الدخل بدلًا من ذلك. والشركة التي لها شركاء سعوديون أو خليجيون وأجانب تدفع الزكاة على الحصة السعودية والخليجية وضريبة الدخل على الحصة الأجنبية في إقرار موحد.' },
        { q: 'هل يمكن أن تستحق الزكاة على شركة خاسرة؟', a: 'نعم. تُحسب الزكاة على الوعاء الزكوي الذي يعكس أموال الشركة وأصولها لا ربحها. فالشركة ذات الوعاء الموجب قد تستحق عليها الزكاة في سنة حققت فيها خسارة.' },
        { q: 'ما نسبة الزكاة للشركة التي تتبع السنة الميلادية؟', a: 'تحدد إرشادات الهيئة الزكاة بنسبة {lat}2.5%{/lat} من الوعاء للسنة الهجرية، وتطلب الحساب بعدد الأيام إذا لم تتطابق السنة المالية مع الهجرية. والسنة الميلادية أطول أيامًا من الهجرية، فتكون النسبة الفعلية أعلى قليلًا من {lat}2.5%{/lat}؛ احسبها من عدد الأيام الفعلي.' },
        { q: 'ماذا يحدث إذا تأخر تقديم الإقرار الزكوي؟', a: 'قد يترتب على التأخر في التقديم أو السداد غرامات وفق الأحكام المنطبقة، والموعد {lat}120{/lat} يومًا بعد نهاية السنة. خطط للمراجعة وللحساب بحيث يكون الإقرار جاهزًا قبل هذا الموعد بوقت كافٍ.' },
        { q: 'هل يُعامل مواطنو دول مجلس التعاون كالسعوديين في الزكاة؟', a: 'عمومًا نعم: حصة مواطني دول المجلس المعاملين معاملة السعوديين لهذا الغرض تخضع للزكاة لا لضريبة الدخل. وينبغي التحقق من شروط هذه المعاملة لكل شريك مقابل الأحكام الحالية.' }
      ],
      sources: [
        { label: 'هيئة الزكاة والضريبة والجمارك، خبر: تقديم إقرارات ضريبة الدخل عن السنة المالية {lat}2025{/lat} ({lat}120{/lat} يومًا، المادة {lat}60{/lat} من نظام ضريبة الدخل)', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Submit-CIT-Return-for-2025.aspx' },
        { label: 'هيئة الزكاة والضريبة والجمارك، خبر: إقرارات القيمة المضافة والزكاة وضريبة الدخل لعام {lat}2025{/lat}', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/vat-zakat-cit-returns-2025.aspx' },
        { label: 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات الزكوية والضريبية', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20%28EN%29.pdf' },
        { label: 'هيئة الزكاة والضريبة والجمارك، الأسئلة الشائعة (الزكاة المستحقة {lat}2.5%{/lat} من الوعاء الزكوي)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/FAQ%27s.pdf' },
        { label: '{lat}KPMG{/lat} السعودية، تنبيه ضريبي: موافقة وزير المالية على اللائحة التنفيذية الجديدة لجباية الزكاة (للسنوات التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده)', url: 'https://kpmg.com/sa/en/insights/tax-insights/tax-alert-saudi-minister-of-finance-approves-new-zakat-implementing-regulation.html' }
      ]
    },
    {
      slug: 'odoo-accounting-implementation-steps',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مؤشر مراحل تنفيذ بخطوات مكتملة مؤشَّر عليها والخطوة الحالية باللون السماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-20',
      updated: '2026-11-30',
      title: 'مراحل تنفيذ نظام {lat}Odoo{/lat} المحاسبي، والأخطاء الأعلى تكلفة',
      metaTitle: 'مراحل تنفيذ نظام {lat}Odoo{/lat} المحاسبي وأخطاؤه',
      dek: 'تثبيت {lat}Odoo{/lat} يستغرق ظهيرة واحدة. أما التطبيق الذي يقبله المراجع فيمر بمراحل، وكل مرحلة تنتهي بمطابقة.',
      description: 'مراحل تنفيذ نظام أودو المحاسبي التي تصمد أمام المراجعة: تحديد النطاق، ودليل الحسابات، والضرائب، والصلاحيات، والأرصدة الافتتاحية، والتشغيل المتوازي، والإطلاق.',
      keywords: [
        'مراحل تنفيذ نظام أودو المحاسبي',
        'خطوات تطبيق {lat}Odoo{/lat}',
        'الأرصدة الافتتاحية في {lat}Odoo{/lat}',
        'التشغيل المتوازي لنظام {lat}ERP{/lat}',
        'قائمة إطلاق نظام أودو',
        'تطبيق أودو في مصر والسعودية'
      ],
      about: ['{lat}Odoo{/lat}', 'تطبيق نظم تخطيط موارد المؤسسات', 'دليل الحسابات', 'الفصل بين المهام', 'مصلحة الضرائب المصرية', 'هيئة الزكاة والضريبة والجمارك'],
      answer: 'يمر تنفيذ {lat}Odoo{/lat} المحاسبي السليم بسبع مراحل: تحديد النطاق وتنظيف البيانات، وتصميم دليل الحسابات، وإعداد الضرائب واليوميات والفوترة الإلكترونية، وضبط الصلاحيات كفصل بين المهام، وتحميل الأرصدة الافتتاحية ومطابقتها، وتشغيل النظام بالتوازي شهرًا مقفلًا على الأقل، ثم الإطلاق مع ضبط تواريخ القفل. وتجاوز التشغيل المتوازي هو الخطأ الأعلى تكلفة.',
      takeaways: [
        'كل مرحلة في التنفيذ يجب أن تنتهي بمطابقة أو باختبار قبول موقّع.',
        'صمّم دليل الحسابات للتقارير القانونية والضريبية، واستخدم الحسابات التحليلية لرؤية الإدارة.',
        'عامل الصلاحيات كفصل بين المهام، لا كإعداد تقني.',
        'حمّل البنود المفتوحة فرادى وطابق كل حساب رقابي عند الانتقال.',
        'شغّل شهرًا متوازيًا واحدًا على الأقل قبل الإطلاق، واقفل كل الفترات السابقة له.'
      ],
      body: [
        { p: 'يمكن تثبيت {lat}Odoo{/lat} في ظهيرة واحدة. أما التطبيق المحاسبي الذي يقبله المراجع فيستغرق وقتًا أطول، لأن الجزء الصعب ليس البرنامج، بل تقرير كيف يجب أن تُسجَّل أعمال الشركة، ثم جعل النظام يفرض تلك القرارات. هذه مراحل تنفيذ نظام {lat}Odoo{/lat} المحاسبي كما نتبعها، بالترتيب الذي نتبعه، ومعها الأخطاء التي نُستدعى لإصلاحها أكثر من غيرها.' },
        { h2: 'ما مراحل تنفيذ نظام {lat}Odoo{/lat} المحاسبي؟' },
        { p: 'تنفيذ {lat}Odoo{/lat} المحاسبي هو مشروع إعداد النظام بحيث يسجّل معاملات الشركة تسجيلًا صحيحًا، ويفرض ضوابطها الرقابية، ويُخرج تقارير قانونية وضريبية وإدارية تتطابق مع مصادرها. والمراحل التالية تنطبق على مصر والسعودية معًا، ويختلف عمل الضرائب والفوترة الإلكترونية بحسب البلد.' },
        { table: {
          caption: 'مراحل تنفيذ {lat}Odoo{/lat} المحاسبي، ومُخرج كل مرحلة واختبار قبولها',
          head: ['المرحلة', 'المُخرج', 'اختبار القبول'],
          rows: [
            ['{lat}1{/lat}. النطاق والبيانات', 'نطاق موقّع، والإصدار والنسخة، وبيانات رئيسية منظفة', 'لكل عملية في النطاق مالك ومصدر بيانات'],
            ['{lat}2{/lat}. دليل الحسابات', 'دليل معتمد وجدول ربط من القديم إلى الجديد', 'ميزان المراجعة القديم يُربط كاملًا بالدليل الجديد'],
            ['{lat}3{/lat}. الضرائب واليوميات والفوترة', 'ضرائب بشبكاتها، ويوميات، وربط مع المصلحة أو الهيئة', 'قبول مستندات اختبارية في بيئة الاختبار لدى الجهة'],
            ['{lat}4{/lat}. الصلاحيات', 'مصفوفة أدوار مطبقة على مجموعات المستخدمين', 'لا مستخدم يستطيع إنشاء المورد والسداد له معًا'],
            ['{lat}5{/lat}. الأرصدة الافتتاحية', 'يومية افتتاحية وبنود مفتوحة', 'كل حساب رقابي يتفق مع دفتره المساعد'],
            ['{lat}6{/lat}. التشغيل المتوازي', 'شهر مقفل في النظامين', 'ميزان المراجعة والضريبة والأعمار تتفق بندًا بندًا'],
            ['{lat}7{/lat}. الإطلاق', 'قرار موقّع، وتواريخ قفل، وخطة دعم مكثف', 'إقفال أول شهر وإتمام مراجعته']
          ]
        } },
        { h2: 'المرحلة الأولى: ماذا تقرر قبل بدء الإعداد؟' },
        { p: 'قرّر النطاق والإصدار والبيانات قبل أن يفتح أحد الإعدادات. النطاق يعني الشركات والفروع والعملات والتطبيقات التي ستعمل، والتكاملات المطلوبة. والإصدار والنسخة مهمان لأن كثيرًا من الأتمتة المحاسبية موجود في {lat}Odoo Enterprise{/lat}، ولأن كل إصدار رئيسي جديد يغيّر خصائص؛ فإن كنت تختار بين الإصدارات فاقرأ أولًا [[blog/odoo-20-upgrade-plan-17-18-19/|خطة الترقية إلى {lat}Odoo 20{/lat}]].' },
        { p: 'والبيانات تعني تنظيف بيانات العملاء والموردين والأصناف الآن لا بعد الاستيراد. فالموردون المكررون والأرقام الضريبية الناقصة والأصناف بلا أكواد تتحول لاحقًا إلى مدفوعات مكررة وفواتير إلكترونية مرفوضة وضرائب خاطئة.' },
        { h2: 'المرحلة الثانية: كيف يجب أن يبدو دليل الحسابات؟' },
        { p: 'ابدأ من الحزمة المحلية في {lat}Odoo{/lat} لمصر أو للسعودية، ثم شكّله حول الطريقة التي تحتاج بها القوائم القانونية والإقرارات الضريبية أن تقرأ الأرقام. أبقِ دليل الحسابات للرؤية القانونية والضريبية، واستخدم الحسابات التحليلية للفروع والمشروعات ومراكز التكلفة بدل مضاعفة حسابات الأستاذ. وفي السعودية خطط منذ اليوم الأول للتصنيفات التي يحتاجها الحساب الزكوي، كفصل التمويل طويل الأجل عن قصير الأجل وأرصدة الأطراف ذات العلاقة. واتفق كتابةً على ربط الدليل القديم بالجديد، فالأرصدة الافتتاحية وتقارير المقارنة تعتمد عليه.' },
        { h2: 'المرحلة الثالثة: كيف تُعدّ الضرائب واليوميات والفوترة الإلكترونية؟' },
        { p: 'كل ضريبة تستخدمها الشركة فعلًا تُعدّ بالسعر والحسابات والشبكات الضريبية الصحيحة، بما فيها المرتجعات. وتُنشأ يوميات لكل حساب بنكي وصندوق نقدية وللمبيعات والمشتريات والقيود المتنوعة، بتسلسلات تطابق سياسة الترقيم في الشركة. وشروط السداد والأوضاع المالية للتصدير والموردين الأجانب وإعدادات العملات مكانها هنا أيضًا.' },
        { ul: [
          'مصر: يذكر توثيق {lat}Odoo{/lat} حزمة {lat}l10n_eg{/lat} المحاسبية ووحدة {lat}l10n_eg_edi_eta{/lat} للفاتورة الإلكترونية، ببيانات اعتماد منفصلة لبيئتي ما قبل التشغيل والتشغيل الفعلي، ويومية مبيعات لكل فرع مسجل لدى المصلحة. والمزالق مفصّلة في [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية في {lat}Odoo{/lat}]].',
          'السعودية: يذكر توثيق {lat}Odoo{/lat} وحدات {lat}l10n_sa{/lat} و{lat}l10n_sa_edi{/lat} للفوترة الإلكترونية و{lat}l10n_sa_pos{/lat}، ويوصي بالاختبار على بوابة محاكاة فاتورة أولًا، وينبّه إلى أن تحويل وضع الربط إلى التشغيل الفعلي لا رجعة فيه. راجع [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من الفوترة الإلكترونية]] قبل التحويل.'
        ] },
        { h2: 'المرحلة الرابعة: من يستطيع أن يفعل ماذا في {lat}Odoo{/lat}؟' },
        { p: 'الصلاحيات ضابط رقابي داخلي لا مهمة تقنية. يمنح {lat}Odoo{/lat} كل مستخدم مستوى وصول لكل تطبيق عبر مجموعات المستخدمين، وما لم يُمنح يُمنع. قرّر من ينشئ فواتير الموردين ويرحّلها، ومن يسجّل المدفوعات، ومن ينشئ العملاء والموردين، ومن يعدّل الضرائب والحسابات، ومن يرحّل القيود اليدوية.' },
        { p: 'وكحد أدنى افصل بين من ينشئ المورد ومن يسدد له، وبين من يرحّل الفاتورة ومن يعتمد السداد. ووثّق كل ما يحتاج {lat}Studio{/lat} أو تطويرًا خاصًا. والتصميم الكامل للأدوار في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
        { h2: 'المرحلة الخامسة: كيف تُحمَّل الأرصدة الافتتاحية بشكل صحيح؟' },
        { ol: [
          'اختر تاريخ انتقال في نهاية فترة، ويُفضَّل شهر أو سنة مقفلة ومراجَعة.',
          'حمّل ميزان المراجعة في ذلك التاريخ في يومية افتتاحية مخصصة، عبر حساب وسيط يجب أن ينتهي بصفر.',
          'حمّل فواتير العملاء والموردين المفتوحة فرادى، لتعمل أعمار الديون ومطابقة المدفوعات من اليوم الأول.',
          'حمّل كميات المخزون وقيمه متفقة مع الجرد والأستاذ، والأصول الثابتة بتكلفتها ومجمع إهلاكها.',
          'طابق كل حساب رقابي (البنوك والعملاء والموردين والمخزون والضريبة) مع دفتره المساعد قبل ترحيل أي شيء آخر.',
          'اجعل المسؤول المالي يوقّع المركز الافتتاحي، ثم اقفل الفترات السابقة للانتقال.'
        ] },
        { h2: 'المرحلة السادسة: لماذا يُشغَّل {lat}Odoo{/lat} بالتوازي قبل الإطلاق؟' },
        { p: 'التشغيل المتوازي يثبت صحة الإعداد على معاملات حقيقية قبل إيقاف النظام القديم. فلمدة شهر على الأقل تُسجَّل المعاملات في النظامين ويُقفل الشهر في كليهما، ثم يُقارن ميزانا المراجعة والمركز الضريبي وأعمار الذمم المدينة والدائنة بندًا بندًا.' },
        { p: 'والفروق تكاد تكون دائمًا في الإعداد: ضريبة ترحّل إلى الحساب الخطأ، أو يومية بحساب افتراضي خاطئ، أو فئة أصناف بحسابات تقييم خاطئة. اكتشافها في شهر متوازٍ يكلّف أيامًا، واكتشافها بعد الإطلاق يكلّف إعادة إصدار قوائم.' },
        { quote: 'الشهر المتوازي أرخص مراجعة ستشتريها في حياتك.' },
        { h2: 'المرحلة السابعة: كيف يبدو الإطلاق المنضبط؟' },
        { p: 'الإطلاق قرار يوقّعه المسؤول المالي بناءً على تشغيل متوازٍ ناجح وقائمة قصيرة بالمشكلات المعروفة، لكل منها مالك وموعد. ويُجعل النظام القديم للقراءة فقط ويبقى متاحًا للمراجعة. وتُضبط تواريخ القفل في {lat}Odoo{/lat} لكل فترة سابقة للإطلاق. ويُدرَّب المستخدمون على عملياتهم هم لا على {lat}Odoo{/lat} بوجه عام، ويُنفَّذ أول [[blog/month-end-close-checklist-odoo/|إقفال شهري]] بحضور فريق التنفيذ.' },
        { p: 'وخطّط لفترة دعم مكثف تغطي أول إقفال على الأقل. يراجع فيها فريق التنفيذ أسبوعيًا البنود البنكية غير المسواة، وحسابات المقبوضات والمدفوعات المعلقة، ورفض الفواتير الإلكترونية، والحساب الوسيط، ويصلح الإعداد الذي خلف كل مشكلة بدل تصحيح القيود واحدًا واحدًا. وتنتهي الفترة حين يُنجز إقفال ويُراجع دون فريق التنفيذ.' },
        { h2: 'ما أعلى أخطاء تنفيذ {lat}Odoo{/lat} تكلفة؟' },
        { ul: [
          'نسخ دليل الحسابات القديم سطرًا بسطر، بما فيه حسابات لم يستخدمها أحد منذ سنوات.',
          'تحميل الذمم المدينة والدائنة الافتتاحية كرقم إجمالي واحد، فلا يمكن مطابقة شيء ولا حساب أعماره.',
          'منح كل مستخدمي المالية دور المدير لتوفير الوقت أثناء الإعداد، ثم عدم سحبه أبدًا.',
          'إنشاء ضرائب يدويًا في أسبوع الإطلاق دون شبكات ضريبية، فيخطئ تقرير الضرائب من الشهر الأول.',
          'نقل الفوترة الإلكترونية إلى التشغيل الفعلي قبل قبول كل نوع مستند في بيئة الاختبار.',
          'تجاوز التشغيل المتوازي لأن الموعد قريب.',
          'معاملة المخزون كمشروع منفصل، مع أن حسابات تقييمه تحرّك الميزانية؛ راجع [[blog/odoo-inventory-valuation-fifo-avco/|طرق تقييم المخزون في {lat}Odoo{/lat}]].'
        ] },
        { h2: 'كم يستغرق تنفيذ {lat}Odoo{/lat} المحاسبي؟' },
        { p: 'المدة تعتمد على عدد الشركات والتطبيقات والتكاملات وعلى جودة البيانات القائمة، فأي رقم ثابت يُذكر قبل تحديد النطاق تخمين. أما ما يمكن تثبيته فهو التسلسل: إعداد واختبار، ثم شهر متوازٍ على الأقل، ثم إطلاق في بداية فترة. والخطة التي لا تتسع للشهر المتوازي خطة لتجاوزه.' },
        { p: 'لهذا يقود محاسبون مشروعات [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]] لدى {lat}MFT{/lat}. فكل مرحلة مما سبق تنتهي بمطابقة أو باختبار موقّع، ولا ينتهي المشروع حتى تتفق الأرقام.' }
      ],
      faq: [
        { q: 'هل تُستورد الأرصدة الافتتاحية كإجماليات أم كبنود مفتوحة؟', a: 'حمّل ميزان المراجعة كإجماليات، لكن حمّل فواتير العملاء والموردين المفتوحة فرادى. عندها تعمل تقارير الأعمار ومطابقة المدفوعات والمطالبات من اليوم الأول، وتتطابق الدفاتر المساعدة مع الحسابات الرقابية.' },
        { q: 'ما التشغيل المتوازي في تنفيذ أنظمة {lat}ERP{/lat}؟', a: 'هو فترة، عادة شهر على الأقل، تُسجَّل فيها المعاملات في النظامين القديم والجديد ويُقفل كلاهما. ومقارنة النتائج تكشف أخطاء الإعداد قبل الإطلاق، حين يكون إصلاحها رخيصًا.' },
        { q: 'ما وحدات {lat}Odoo{/lat} التي تحتاجها الشركات المصرية والسعودية للمحاسبة؟', a: 'يذكر توثيق {lat}Odoo{/lat} وحدتي {lat}l10n_eg{/lat} و{lat}l10n_eg_edi_eta{/lat} لمصر، ووحدات {lat}l10n_sa{/lat} و{lat}l10n_sa_edi{/lat} و{lat}l10n_sa_pos{/lat} للسعودية. والنسخة مهمة أيضًا، لأن كثيرًا من الأتمتة المحاسبية في {lat}Odoo Enterprise{/lat}.' },
        { q: 'ما أفضل تاريخ لإطلاق {lat}Odoo{/lat}؟', a: 'بداية فترة بعد شهر أو سنة مقفلة ومراجَعة، لتأتي الأرصدة الافتتاحية من ميزان مراجعة مطابق. وتختار شركات كثيرة بداية السنة المالية، فتبقى أرقام المقارنة في نظام واحد أمام المراجع.' },
        { q: 'من يجب أن يملك مشروع تنفيذ {lat}Odoo{/lat} المحاسبي؟', a: 'المسؤول المالي يملك القرارات ويوقّع كل اختبار قبول، والمنفّذ يُعدّ النظام، وفريق تقنية المعلومات يدعم. وحين لا تملك الإدارة المالية المشروع، يميل النظام إلى تسجيل ما كان إعداده سهلًا لا ما تحتاجه الحسابات.' }
      ],
      sources: [
        { label: 'توثيق {lat}Odoo 18.0{/lat}، الحزمة المحلية المصرية', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، الحزمة المحلية السعودية', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، صلاحيات الوصول', url: 'https://www.odoo.com/documentation/18.0/applications/general/users/access_rights.html' },
        { label: 'توثيق {lat}Odoo 19.0{/lat}، إقفال نهاية السنة (تواريخ القفل)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: '{lat}Odoo{/lat}، ملاحظات إصدار {lat}Odoo 20{/lat}', url: 'https://www.odoo.com/odoo-20-release-notes' }
      ]
    },
    {
      slug: 'odoo-inventory-valuation-fifo-avco',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر طبقات تكلفة مخزون مكدّسة، تنزلق إحداها خارجًا باللون السماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-21',
      updated: '2026-11-30',
      title: 'الوارد أولًا صادر أولًا أم المتوسط المرجح في {lat}Odoo{/lat}: اختيار طريقة تقييم المخزون',
      metaTitle: 'تقييم المخزون في {lat}Odoo{/lat}: {lat}FIFO{/lat} أم المتوسط المرجح',
      dek: 'طريقة التكلفة تحدد مجمل الربح الذي يراه مجلس الإدارة كل شهر. اختيارها سهل أثناء الإعداد، وتغييرها لاحقًا مكلف.',
      description: 'الفرق بين طريقة الوارد أولًا صادر أولًا والمتوسط المرجح في أودو: أثر كل منهما على تكلفة المبيعات والهامش وفق معيار المخزون، والتقييم الآلي، وتكاليف الشحن، ومخاطر تغيير الطريقة.',
      keywords: [
        'طرق تقييم المخزون',
        'الفرق بين الوارد أولًا صادر أولًا والمتوسط المرجح',
        'تقييم المخزون في {lat}Odoo{/lat}',
        'معيار المحاسبة الدولي {lat}IAS 2{/lat}',
        'التكاليف الإضافية للمشتريات في {lat}Odoo{/lat}',
        'التقييم الآلي للمخزون'
      ],
      about: ['معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'معيار المحاسبة الدولي {lat}IAS 8{/lat}', 'الوارد أولًا صادر أولًا ({lat}FIFO{/lat})', 'المتوسط المرجح للتكلفة ({lat}AVCO{/lat})', '{lat}Odoo{/lat}'],
      answer: 'اختر الوارد أولًا صادر أولًا ({lat}FIFO{/lat}) حين تتحرك تكاليف الشراء وتحتاج أن تتبع تكلفة المبيعات الطبقات المستهلكة فعلًا، واختر المتوسط المرجح ({lat}AVCO{/lat}) حين تكون الأصناف متماثلة وتريد هامشًا أكثر استقرارًا. ويجيز {lat}IAS 2{/lat} الطريقتين ويمنع {lat}LIFO{/lat}. وفي {lat}Odoo{/lat} اضبط الطريقة والتقييم الآلي لكل فئة أصناف قبل أول استلام، لأن تغييرها لاحقًا يعيد تقييم المخزون ويُعد تغييرًا في السياسة المحاسبية.',
      takeaways: [
        'يجيز {lat}IAS 2{/lat} الوارد أولًا صادر أولًا أو المتوسط المرجح للأصناف المتماثلة، بتطبيق ثابت على المخزون المتشابه في طبيعته واستخدامه، ولا يجيز {lat}LIFO{/lat}.',
        'الوارد أولًا يتبع طبقات التكلفة الفعلية، والمتوسط يمزجها فيتحرك الهامش بهدوء أكبر.',
        'التقييم الآلي يرحّل كل حركة مخزون إلى الأستاذ، فيجب ضبط حسابات الفئة قبل أول استلام.',
        'الشحن والرسوم والمناولة جزء من تكلفة المخزون، والتكاليف الإضافية في {lat}Odoo{/lat} تعمل مع الطريقتين.',
        'تغيير الطريقة في منتصف السنة تغيير في السياسة المحاسبية وفق {lat}IAS 8{/lat}، لا مجرد إعداد.'
      ],
      body: [
        { p: 'الاختيار بين الوارد أولًا صادر أولًا والمتوسط المرجح هو أول قرار في المخزون عند تطبيق {lat}Odoo{/lat}، ومن أصعبها تراجعًا. فطريقة التكلفة مع نمط التقييم تحددان كيف يُقيَّم المخزون في الميزانية، وما يذهب إلى تكلفة المبيعات، وبالتالي مجمل الربح الذي يراه مجلس الإدارة كل شهر. والاختياران سهلان أثناء الإعداد ومكلفان إذا تغيّرا لاحقًا.' },
        { h2: 'ما الفرق بين الوارد أولًا صادر أولًا والمتوسط المرجح؟' },
        { p: 'طريقة الوارد أولًا صادر أولًا ({lat}FIFO{/lat}) تقيّم كل صرف بتكلفة أقدم طبقات المخزون الباقية، أما المتوسط المرجح ({lat}AVCO{/lat}) فيقيّم كل صرف بمتوسط مرجح يُعاد حسابه كلما استُلم مخزون جديد. الأولى تحفظ كل استلام كطبقة تكلفة مستقلة، والثانية تمزجها في متوسط جارٍ واحد لكل صنف.' },
        { p: 'ويقيس معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون، في الفقرة {lat}25{/lat}، تكلفة الأصناف المتماثلة بصيغة الوارد أولًا صادر أولًا أو صيغة المتوسط المرجح، ويشترط الصيغة نفسها لكل المخزون المتشابه في طبيعته واستخدامه. ولم تعد طريقة {lat}LIFO{/lat} مسموحة منذ تعديل المعيار عام {lat}2003{/lat}. أما الأصناف غير المتماثلة، كالبضائع المصنوعة لمشروع بعينه، فتُقاس بالتحديد المعيّن. ويتبع معيار المحاسبة المصري الخاص بالمخزون النهج نفسه، وتطبّق السعودية المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين.' },
        { table: {
          caption: 'الوارد أولًا صادر أولًا والمتوسط المرجح والتكلفة المعيارية في {lat}Odoo{/lat}، مقارنة',
          head: ['النقطة', 'الوارد أولًا صادر أولًا', 'المتوسط المرجح', 'التكلفة المعيارية'],
          rows: [
            ['كيف يُقيَّم الصرف', 'بتكلفة أقدم الطبقات الباقية', 'بالمتوسط المرجح الحالي', 'بتكلفة ثابتة تحددها'],
            ['الأثر عند ارتفاع الأسعار', 'تكلفة مبيعات أقل وهامش أعلى ومخزون أقرب للتكلفة الحالية', 'تكلفة مبيعات بين القديم والجديد وهامش أهدأ', 'تُحلَّل الفروق منفصلة'],
            ['مسموحة وفق {lat}IAS 2{/lat}', 'نعم', 'نعم', 'فقط إن قاربت نتائجها التكلفة'],
            ['تعمل مع التكاليف الإضافية في {lat}Odoo{/lat}', 'نعم', 'نعم', 'لا'],
            ['الأنسب لـ', 'الدفعات وتواريخ الصلاحية وأسعار الشراء المتقلبة', 'الأصناف المتماثلة المشتراة باستمرار', 'التصنيع مع عملية تكاليف منضبطة']
          ]
        } },
        { h2: 'كيف تؤثر كل طريقة على تكلفة المبيعات ومجمل الربح؟' },
        { p: 'حين تستقر أسعار الشراء تعطي الطريقتان نتائج متقاربة، وحين تتحرك الأسعار تتباعدان. ومثال مبسّط بالوحدات دون عملة: استلام {lat}100{/lat} وحدة بتكلفة {lat}10{/lat} للوحدة، ثم {lat}100{/lat} وحدة بتكلفة {lat}12{/lat}، ثم صرف {lat}100{/lat} وحدة.' },
        { ul: [
          'وفق الوارد أولًا يستهلك الصرف الطبقة الأولى: تكلفة المبيعات {lat}100 × 10 = 1,000{/lat}، والمخزون الختامي {lat}100 × 12 = 1,200{/lat}.',
          'وفق المتوسط المرجح يصبح المتوسط بعد الاستلامين {lat}11{/lat}: تكلفة المبيعات {lat}100 × 11 = 1,100{/lat}، والمخزون الختامي {lat}100 × 11 = 1,100{/lat}.',
          'إجمالي التكلفة {lat}2,200{/lat} في الحالتين، والذي يتغير هو توزيعها بين قائمة الدخل والميزانية.'
        ] },
        { p: 'في بيئة أسعار صاعدة تحمّل طريقة الوارد أولًا تكلفة المبيعات بالطبقات الأقدم والأرخص، فيبدو الهامش أعلى ويقترب المخزون الختامي من الأسعار الحالية، بينما يستجيب المتوسط المرجح لتغير الأسعار ببطء أكبر. ومع عملة متقلبة، كما عرف المستوردون في مصر، قد يكبر الفارق حتى يغيّر قراءة الإدارة لربع كامل.' },
        { h2: 'أي طريقة تختار؟' },
        { p: 'لا طريقة أصح من الأخرى؛ الطريقة الصحيحة هي التي تطابق كيف تشتري الشركة وتبيع. واستخدم قواعد القرار التالية:' },
        { ul: [
          'أصناف بدفعات مميزة، أو تتبع للتشغيلات وتواريخ الصلاحية، أو هامش يُسعَّر على أحدث تكلفة: الوارد أولًا صادر أولًا.',
          'أصناف متماثلة تُشترى باستمرار، كالمواد الخام أو السلع النمطية: المتوسط المرجح.',
          'تصنيع بتكاليف معيارية موثوقة ومراجعة شهرية للانحرافات: قد تصلح التكلفة المعيارية، لكن التكاليف الإضافية لن تعمل معها.',
          'وأيًّا كان اختيارك، طبّقه بثبات على كل فئة من الأصناف المتشابهة، وسجّله كسياسة محاسبية.'
        ] },
        { h2: 'لماذا يُستخدم التقييم الآلي (المستمر) في {lat}Odoo{/lat}؟' },
        { p: 'التقييم الآلي يبقي دفتر الأستاذ وتقرير تقييم المخزون متطابقين يوميًا، لأن كل استلام وصرف يرحّل قيده الخاص. أما في التقييم اليدوي (الدوري) فيتتبع {lat}Odoo{/lat} الكميات والقيم، ويرحّل المحاسب قيمة المخزون بقيد يومية في نهاية الفترة.' },
        { p: 'وفي {lat}Odoo 18{/lat} يظهر خيار التقييم الآلي بعد تفعيل إعداد المحاسبة الآلية في تطبيق المحاسبة، ويُضبط لكل فئة أصناف مع حسابات تقييم المخزون ومدخلات المخزون ومخرجاته. عندها تصل أخطاء الإعداد إلى الأستاذ فورًا، ولهذا يجب أن تكون حسابات الفئة صحيحة قبل أول استلام. وطابق تقرير تقييم المخزون مع حسابات المخزون في نهاية كل شهر؛ وهذه الخطوة ضمن [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري]] لدينا.' },
        { h2: 'كيف تعمل التكاليف الإضافية للمشتريات في {lat}Odoo{/lat}؟' },
        { p: 'وفق الفقرة {lat}11{/lat} من {lat}IAS 2{/lat} تشمل تكلفة الشراء الرسوم الجمركية والنقل والمناولة والتكاليف الأخرى المنسوبة مباشرة إلى اقتناء البضاعة. وفي {lat}Odoo{/lat} تضيف خاصية التكاليف الإضافية ({lat}Landed costs{/lat}) هذه الأعباء إلى الاستلامات المرتبطة بها. ويشترط توثيق {lat}Odoo{/lat} أن تكون الأصناف في فئة تستخدم الوارد أولًا أو المتوسط المرجح، وأن يكون صنف التكلفة الإضافية خدمة، ويتيح التوزيع بالتساوي أو بالكمية أو بالتكلفة الحالية أو بالوزن أو بالحجم.' },
        { p: 'وإذا رُحّلت هذه التكاليف كمصروفات، يتضخم هامش البضاعة المستوردة في شهر البيع وينخفض في شهر الاستيراد. ويتيح {lat}Odoo 20{/lat} تخصيص التكاليف الإضافية لأصناف بعينها في التحويل، ويحدّث تكلفة المبيعات بأثر رجعي إذا تغيّرت التكلفة بعد الصرف؛ وأثر ذلك على الإقفال مشروح في [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]].' },
        { h2: 'ما قواعد التقييم الأخرى المهمة في نهاية الشهر؟' },
        { ul: [
          'صافي القيمة القابلة للتحقق: يقيس {lat}IAS 2{/lat} المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل، فالمخزون الراكد والتالف يحتاج مراجعة موثقة وتخفيضًا عند الحاجة.',
          'المرتجعات للموردين وفق المتوسط المرجح: يذكر توثيق {lat}Odoo{/lat} أن المتوسط لا يُعاد حسابه تلقائيًا عند إرجاع البضاعة للمورد، فراجع التكلفة بعد المرتجعات الكبيرة.',
          'المخزون السالب: الصرف المعتمد قبل الاستلام ينشئ طبقات بتكلفة خاطئة؛ امنعه بالإجراءات لا بالتصحيح اللاحق.',
          'القيود اليدوية على حسابات المخزون: في التقييم الآلي تكسر التطابق مع تقرير التقييم، فيجب منعها أو مراجعتها.'
        ] },
        { h2: 'كيف تختبر تقييم المخزون في نهاية الشهر؟' },
        { p: 'اختبر تقييم المخزون بالمطابقة ثم التحليل ثم الفحص، بهذا الترتيب. وتستغرق هذه الفحوص أقل من ساعة حين تصبح روتينًا:' },
        { ol: [
          'طابق إجمالي تقرير تقييم المخزون في نهاية الشهر مع رصيد كل حساب مخزون في دفتر الأستاذ.',
          'استخرج القيود اليدوية المرحّلة على حسابات المخزون والحسابات الوسيطة خلال الشهر، وتأكد أن لكل منها معتمِدًا وسببًا.',
          'راجع أرصدة الحسابات الوسيطة (مستلم غير مفوتر، ومصروف غير مفوتر) بحثًا عن بنود أقدم من الشهر.',
          'قارن تكاليف الوحدات بالشهر السابق، وحدّد الأصناف التي تحركت تكلفتها بأكثر من الحد الذي تضعه.',
          'راجع قائمة الأصناف الراكدة لتحديد ما يحتاج تقييمًا لصافي القيمة القابلة للتحقق.'
        ] },
        { quote: 'طريقة التكلفة سياسة محاسبية، فغيّرها كما تغيّر أي سياسة: نادرًا، وعن قصد، وكتابةً.' },
        { h2: 'ما مخاطر تغيير طريقة التكلفة في منتصف السنة؟' },
        { p: 'يسمح {lat}Odoo{/lat} بتغيير طريقة التكلفة على الفئة ويعيد تقييم المخزون القائم عند التغيير. وهذه السهولة تخفي عدة مخاطر:' },
        { ul: [
          'تغيير صيغة التكلفة تغيير في السياسة المحاسبية وفق {lat}IAS 8{/lat}، لا يُسمح به إلا إذا أعطى معلومات موثوقة وأكثر ملاءمة، ويُطبَّق بأثر رجعي ويُفصح عنه.',
          'أرقام المقارنة تفقد اتساقها: فالشهور قبل التغيير وبعده لا تُقاس بالطريقة نفسها.',
          'قيد إعادة التقييم قد يكون كبيرًا ويقع في يوم واحد، فيشوّه هامش ذلك الشهر.',
          'الاستلامات المفتوحة والمرتجعات والتكاليف الإضافية التي تمتد عبر تاريخ التغيير يسهل تقييمها خطأً.'
        ] },
        { p: 'وإن كان التغيير ضروريًا فعلًا، فنفّذه في نهاية فترة بعد جرد، ووثّق السبب، وسجّل إعادة التقييم منفصلة، واتفق على المعالجة مع المراجع الخارجي مسبقًا.' },
        { p: 'أيًّا كانت الطريقة، يُختبر المخزون مرة أخرى في نهاية السنة مقابل صافي القيمة القابلة للتحقق؛ ويشرح [[blog/year-end-adjusting-entries-audit-ready/|دليل قيود التسوية الجردية]] التخفيض والأدلة التي يطلبها المراجع.' },
        { h2: 'كيف تضبط {lat}MFT{/lat} تقييم المخزون في {lat}Odoo{/lat}؟' },
        { p: 'في مشروع [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]] نقرر الطريقة لكل فئة أصناف مع المسؤول المالي، ونضبط التقييم الآلي بحسابات مخصصة، ونطابق تقرير تقييم المخزون مع الأستاذ قبل الإطلاق وفي نهاية كل شهر. والمطابقة نفسها من أوائل فحوصنا في [[services/internal-audit/|المراجعة الداخلية]]، لأن انحراف تقييم المخزون نادرًا ما يظهر في مكان آخر؛ وهو أيضًا من الأنماط المذكورة في [[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة بالذكاء الاصطناعي]].' }
      ],
      faq: [
        { q: 'أيهما أفضل في {lat}Odoo{/lat}: الوارد أولًا صادر أولًا أم المتوسط المرجح؟', a: 'لا أفضلية عامة لأي منهما. الوارد أولًا يناسب الأصناف ذات الدفعات المميزة أو الهوامش الحساسة للسعر، والمتوسط يناسب الأصناف المتماثلة المشتراة باستمرار. اختر لكل فئة أصناف، وطبّق الاختيار بثبات، وسجّله كسياسة محاسبية.' },
        { q: 'هل طريقة {lat}LIFO{/lat} مسموحة وفق المعايير الدولية؟', a: 'لا يسمح {lat}IAS 2{/lat} بطريقة {lat}LIFO{/lat}، والصيغ المسموحة للأصناف المتماثلة هي الوارد أولًا صادر أولًا والمتوسط المرجح. فالشركات التي تعدّ قوائمها وفق المعايير الدولية أو المصرية لا تستخدم {lat}LIFO{/lat} في قوائمها المالية.' },
        { q: 'هل يمكن تغيير طريقة التكلفة في {lat}Odoo{/lat} بعد الإطلاق؟', a: 'يسمح {lat}Odoo{/lat} بذلك ويعيد تقييم المخزون القائم، لكن تغيير صيغة التكلفة تغيير في السياسة المحاسبية وفق {lat}IAS 8{/lat}. نفّذه في نهاية فترة بعد جرد، ووثّق السبب، واتفق عليه مع مراجعك أولًا.' },
        { q: 'هل تعمل التكاليف الإضافية مع التكلفة المعيارية في {lat}Odoo{/lat}؟', a: 'لا. يشترط توثيق {lat}Odoo{/lat} أن تكون الأصناف في فئة تستخدم الوارد أولًا أو المتوسط المرجح لتطبيق التكاليف الإضافية. ويمكن أن يكون التقييم يدويًا أو آليًا، لكن التقييم الآلي هو ما يبقي التكاليف الإضافية والأستاذ متطابقين.' },
        { q: 'لماذا لا يطابق تقرير تقييم المخزون حساب المخزون؟', a: 'غالبًا بسبب قيد يدوي على حساب مخزون، أو فئة أصناف مُعدّة بحسابات تقييم خاطئة. وفي التقييم الآلي يجب أن يتفقا تمامًا، فتتبّع كل فرق إلى بنود قيوده.' }
      ],
      sources: [
        { label: 'مؤسسة المعايير الدولية للتقرير المالي، معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
        { label: 'مؤسسة المعايير الدولية للتقرير المالي، معيار المحاسبة الدولي {lat}IAS 8{/lat} السياسات المحاسبية والتغيرات في التقديرات والأخطاء', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-8-accounting-policies-changes-in-accounting-estimates-and-errors/' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، التقييم الآلي للمخزون', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/inventory_valuation_config.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، التكاليف الإضافية', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/landed_costs.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، متوسط السعر عند إرجاع البضاعة', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/get_started/avg_price_valuation.html' },
        { label: '{lat}Odoo{/lat}، ملاحظات إصدار {lat}Odoo 20{/lat}', url: 'https://www.odoo.com/odoo-20-release-notes' }
      ]
    },
    {
      slug: 'month-end-close-checklist-odoo',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر تقويم شهر بأيام مقفلة مؤشَّر عليها ويوم الإقفال باللون السماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-18',
      updated: '2026-11-30',
      title: 'قائمة الإقفال الشهري في {lat}Odoo{/lat} يستطيع المراجع أن يوقّعها',
      metaTitle: 'قائمة الإقفال الشهري في {lat}Odoo{/lat}',
      dek: 'أغلب الأدوات موجودة بالفعل في {lat}Odoo{/lat}. أما ما ينقص عادة فهو الترتيب والدليل والتوقيع.',
      description: 'قائمة عملية لإقفال الشهر في نظام أودو: الفصل الزمني، والبنوك، والعملاء والموردين، والمستحقات، والمخزون، والأصول، والضريبة، والمراجعة وتواريخ القفل، والفرق بين الإقفال الشهري والسنوي.',
      keywords: [
        'قائمة الإقفال الشهري',
        'إقفال الشهر في {lat}Odoo{/lat}',
        'تواريخ القفل في {lat}Odoo{/lat}',
        'خطوات الإقفال المحاسبي الشهري',
        'الفرق بين الإقفال الشهري والسنوي',
        'المستحقات والمؤجلات في {lat}Odoo{/lat}'
      ],
      about: ['الإقفال الشهري', '{lat}Odoo{/lat}', 'تواريخ القفل', 'مطابقة الحسابات', 'المستحقات والمؤجلات'],
      answer: 'يجب أن يبدأ الإقفال الشهري في {lat}Odoo{/lat} بتأكيد الفصل الزمني، ثم تسوية كل يوميات البنوك والنقدية، ومطابقة أعمار العملاء والموردين مع الحسابات الرقابية، وترحيل المستحقات والمؤجلات، ومطابقة تقييم المخزون والأصول الثابتة مع الأستاذ، وتسوية الضريبة، ثم مراجعة شخص غير المُعِد للنتائج، وبعدها فقط تُضبط تواريخ القفل حتى لا تتغير الفترة المقفلة إلا بقرار مسجّل.',
      takeaways: [
        'أنهِ الترحيل وإرسال الفواتير الإلكترونية وحركات المخزون قبل بدء الإقفال.',
        'كل تقرير دفتر مساعد يجب أن يتفق مع حسابه الرقابي، مع حفظ الدليل.',
        'المستحقات يجب أن تُعكس تلقائيًا حتى لا تُحتسب مرتين.',
        'اضبط تواريخ القفل بعد مراجعة مستقلة فقط.',
        'الإقفال الشهري غايته نتيجة شهرية موثوقة، والإقفال السنوي يضيف فوقها عمل القوائم القانونية والمراجعة والضريبة.'
      ],
      body: [
        { p: 'ينتهي الإقفال حين يستطيع شخص غير المُعِد أن يراجعه ويوقّعه. وفي {lat}Odoo{/lat} أغلب الخطوات مدمجة: التسوية البنكية، وتقارير الأعمار، وإهلاك الأصول، والمؤجلات، وتواريخ القفل. أما ما ينقص عادة فهو الترتيب والدليل والتوقيع. وقائمة الإقفال الشهري هذه هي التي نستخدمها، بالترتيب الذي نستخدمها به.' },
        { h2: 'ما الإقفال الشهري؟' },
        { p: 'الإقفال الشهري هو مجموعة خطوات الفصل الزمني والمطابقة والتسوية والمراجعة التي تحوّل ترحيلات شهر كامل إلى ميزان مراجعة وحسابات إدارية موثوقة، وتنتهي بقفل يمنع الفترة من التغير. والإقفال الجيد قابل للتوقع: الخطوات نفسها، بالترتيب نفسه، مع دليل لكل حساب في الميزانية.' },
        { h2: 'ما الذي يجب إنهاؤه قبل بدء الإقفال؟' },
        { ul: [
          'كل فواتير المبيعات والإشعارات الدائنة للشهر مرحّلة، ومقبولة حيث يلزم لدى مصلحة الضرائب في مصر أو معتمدة أو مُبلَّغ عنها لدى هيئة الزكاة والضريبة والجمارك في السعودية.',
          'كل فواتير الموردين المستلمة مرحّلة، والبضائع المستلمة دون فاتورة محددة.',
          'جلسات نقاط البيع مغلقة ومرحّلة، وإيصالات اليوم الإلكترونية مطابقة.',
          'استلامات المخزون وصرفه عن الشهر معتمدة، دون حركات مسودة مؤرخة في الفترة.',
          'مطالبات المصروفات والعهد النقدية عن الشهر مقدمة ومرحّلة.'
        ] },
        { h2: 'كيف يبدو الجدول الزمني للإقفال الشهري؟' },
        { p: 'يعمل الإقفال أفضل كجدول ثابت يُقاس بأيام العمل بعد نهاية الشهر. والتوقيت التالي مثال للتكييف لا معيار مقارنة:' },
        { table: {
          caption: 'جدول زمني توضيحي للإقفال الشهري في {lat}Odoo{/lat}',
          head: ['متى', 'العمل', 'الدليل المحفوظ'],
          rows: [
            ['آخر أيام الشهر', 'الفصل الزمني: الفواتير والموردون ونقاط البيع وحركات المخزون', 'قائمة المسودات المفتوحة بعد تصفيتها'],
            ['يوم العمل الأول', 'تسوية البنوك والنقدية', 'أرصدة الكشوف مطابقة والبنود غير المسواة مدرجة'],
            ['يوم العمل الثاني', 'أعمار العملاء والموردين، والمستحقات والمؤجلات', 'الأعمار مطابقة للحسابات الرقابية، وجدول المستحقات'],
            ['يوم العمل الثالث', 'المخزون والأصول الثابتة والضريبة والأرصدة الأخرى', 'مطابقات موقّعة من المُعِد'],
            ['يوم العمل الرابع', 'مراجعة ميزان المراجعة والحسابات الإدارية', 'أسئلة المراجع وأجوبتها'],
            ['بعد المراجعة', 'ضبط تواريخ القفل', 'سجل تواريخ القفل']
          ]
        } },
        { h2: 'الخطوة الأولى: هل يوميات البنوك والنقدية مسواة؟' },
        { p: 'كل سطر في كشف البنك عن الشهر مسوّى في {lat}Odoo{/lat}، والرصيد الختامي للكشف يتفق مع كشف البنك نفسه. والبنود غير المسواة الأقدم من الشهر مدرجة مع تفسيرها. والصناديق النقدية مجرودة ومتفقة مع يومية النقدية. وتُراجع حسابات المقبوضات والمدفوعات المعلقة، لأن البنود المتروكة فيها غالبًا أول علامة على دفعة مكررة أو مرحّلة خطأً. وتصميم الضوابط في [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
        { h2: 'الخطوة الثانية: هل تتفق أعمار العملاء والموردين مع الأستاذ؟' },
        { p: 'شغّل تقريري أعمار الذمم المدينة والدائنة وطابق إجمالييهما مع الحسابات الرقابية في ميزان المراجعة. وراجع أرصدة العملاء المتأخرة من حيث قابلية التحصيل ومخصص الخسائر الائتمانية المتوقعة، وأرصدة الموردين بحثًا عن أرصدة مدينة وتكرار وإشعارات دائنة غير مطبقة. ودفعات العملاء المقدمة ودفعات الموردين المقدمة يجب أن تكون في حسابات مستقلة لا مُقاصّة داخل الذمم.' },
        { h2: 'الخطوة الثالثة: ما المستحقات والمؤجلات المطلوبة؟' },
        { p: 'رحّل المستحقات عن البضائع والخدمات المستلمة التي لم تصل فواتيرها، كالمرافق والأتعاب المهنية ورصيد البضاعة المستلمة غير المفوترة، مع عكس تلقائي في أول يوم من الشهر التالي حتى لا تُحتسب مرتين عند وصول الفاتورة. وللمصروفات المدفوعة مقدمًا والإيرادات المؤجلة، يصف توثيق {lat}Odoo{/lat} إدخال تاريخ بداية وتاريخ نهاية على سطور الفاتورة، ثم يُنشئ النظام قيود التأجيل شهرًا بعد شهر. تأكد أن قيود تأجيل الشهر مرحّلة لا مسودة.' },
        { h2: 'الخطوة الرابعة: هل يتفق المخزون مع الأستاذ؟' },
        { p: 'قارن تقرير تقييم المخزون بأرصدة حسابات المخزون. ففي التقييم الآلي يجب أن يتفقا تمامًا، وأي فرق يشير إلى قيد يدوي على حساب مخزون أو فئة بحسابات خاطئة. وراجع الحسابات الوسيطة للبضاعة المستلمة والمصروفة بحثًا عن أرصدة كان يجب أن تُصفّى، ورحّل التكاليف الإضافية لواردات الشهر، وسجّل نتائج الجرد الدوري. ومنطق التقييم مشروح في [[blog/odoo-inventory-valuation-fifo-avco/|طرق تقييم المخزون في {lat}Odoo{/lat}]].' },
        { h2: 'الخطوة الخامسة: هل الأصول الثابتة والإهلاك محدّثة؟' },
        { p: 'تأكد من تسجيل مشتريات الشهر الرأسمالية كأصول، وتسجيل الاستبعادات، وترحيل قيود إهلاك الشهر. وفي {lat}Odoo Enterprise{/lat} ترحّل خاصية الأصول الإهلاك وفق جدوله. ويجب أن يتطابق سجل الأصول مع حسابات التكلفة ومجمع الإهلاك.' },
        { h2: 'الخطوة السادسة: هل حسابات الضريبة وبقية حسابات الميزانية مطابقة؟' },
        { ul: [
          'حسابات ضريبة القيمة المضافة تتفق مع تقرير الضرائب، وأرقام الإقرار تتفق مع الاثنين؛ وفي مصر راجع [[blog/egypt-vat-return-odoo/|إقرار القيمة المضافة من {lat}Odoo{/lat}]].',
          'التزامات الرواتب والتأمينات الاجتماعية وضريبة الاستقطاع تتفق مع جداولها المؤيدة.',
          'الأرصدة بين شركات المجموعة متفقة من الطرفين.',
          'أرصدة العملات الأجنبية معاد تقييمها بسعر نهاية الشهر حيث تتطلب السياسة ذلك.',
          'الحسابات الوسيطة وحسابات التسوية صفرية أو مفسَّرة.'
        ] },
        { h2: 'الخطوة السابعة: من يراجع، ومتى تُقفل الفترة في {lat}Odoo{/lat}؟' },
        { p: 'يسلّم المُعِد ميزان المراجعة والمطابقات وملاحظة قصيرة عن الحركات غير المألوفة. ويقارن المراجع قائمة الدخل بالموازنة وبالشهور السابقة، ويسأل عن الحركات الكبيرة، ويقرأ القيود اليدوية المرحّلة في آخر أيام الشهر. وبعد المراجعة فقط تُضبط تواريخ القفل.' },
        { p: 'وتتيح إصدارات {lat}Odoo{/lat} الحديثة عدة تواريخ قفل: قفل منفصل للمبيعات وآخر للمشتريات، وقفل للإقرار الضريبي، وقفل لكل شيء، وقفل نهائي لا رجعة فيه. وفي الإقفال الشهري اضبط قفل كل شيء على آخر يوم من الشهر المراجَع وقصر صلاحية تغييره، واحتفظ بالقفل النهائي للفترات الختامية كالسنة المدققة.' },
        { p: 'وإن احتاج شيء إلى تغيير بعد القفل، فسجّله كتسوية موثقة في الفترة المفتوحة بدل إعادة فتح الفترة المقفلة. وإن لم يكن من إعادة الفتح بد، فسجّل من اعتمدها وما الذي تغيّر ومتى أُعيد القفل، وأبلغ من استخدم الأرقام المعلنة.' },
        { quote: 'الإقفال بلا تاريخ قفل مجرد مسودة.' },
        { h2: 'ما الفرق بين الإقفال الشهري والإقفال السنوي؟' },
        { p: 'الإقفال الشهري يُخرج نتيجة شهرية موثوقة للإدارة، أما الإقفال السنوي فيُخرج قوائم مالية قانونية يختبرها المراجع الخارجي وتعتمد عليها الإقرارات الضريبية. والإقفال السنوي يكرر كل خطوة شهرية ويضيف عملًا لا يحدث إلا مرة في السنة.' },
        { table: {
          caption: 'الإقفال الشهري والإقفال السنوي، مقارنة',
          head: ['النقطة', 'الإقفال الشهري', 'الإقفال السنوي'],
          rows: [
            ['الغرض', 'حسابات إدارية موثوقة', 'قوائم مالية قانونية ومراجعة وإقرارات ضريبية'],
            ['الجرد', 'جرد دوري للمخزون وجرد للنقدية', 'جرد كامل للمخزون ومصادقات'],
            ['التقديرات', 'مستحقات ومخصصات روتينية', 'مراجعة كاملة للمخصصات والاضمحلال وصافي القيمة القابلة للتحقق'],
            ['الضريبة', 'إقرارات القيمة المضافة والاستقطاع الشهرية', 'حساب ضريبة الدخل أو الزكاة السنوي، والضريبة المؤجلة'],
            ['قيود الإقفال', 'لا شيء غير قفل الفترة', 'إقفال أرباح السنة الجارية في الأرباح المبقاة'],
            ['القفل في {lat}Odoo{/lat}', 'قفل كل شيء حتى نهاية الشهر', 'قفل نهائي بعد اكتمال المراجعة']
          ]
        } },
        { p: 'إذا كان الإقفال الشهري سليمًا، يصبح الإقفال السنوي هو الإقفال الثاني عشر مضافًا إليه مجموعة محددة من الأعمال. وهذه الأعمال مفصّلة في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]]، والتسويات التي يبحث عنها المراجعون في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية الجاهزة للمراجعة]].' },
        { h2: 'ما أشهر أخطاء الإقفال الشهري؟' },
        { ul: [
          'بدء المطابقات قبل اكتمال الفصل الزمني، فيتحرك كل رصيد من جديد.',
          'ترحيل المستحقات دون عكس تلقائي، فتُحتسب مرتين عند وصول الفاتورة.',
          'مطابقة الدفاتر المساعدة بعضها ببعض بدل مطابقتها مع الحسابات الرقابية في الأستاذ العام.',
          'مراجعة قائمة الدخل دون قراءة القيود اليدوية المتأخرة.',
          'ترك الفترة مفتوحة بعد المراجعة، فيغيّر ترحيل لاحق الأرقام المعلنة.',
          'أن يُعدّ الشخص نفسه الإقفال ويعتمده.'
        ] },
        { p: 'ومع الانتظام تختصر القائمة نفسها: كل شهر يبدأ من أرصدة مطابقة لا من أسئلة الشهر الماضي المفتوحة. وحين يساعد الذكاء الاصطناعي في المطابقة والمسودات الأولى، أبقِ إنسانًا على كل اعتماد، كما نشرح في [[blog/ai-month-end-close-financial-reporting/|الذكاء الاصطناعي في الإقفال الشهري]]. وتساعد {lat}MFT{/lat} عملاءها في إعداد هذا الإقفال ومراجعته عبر [[services/financial-consulting/|خدمة الاستشارات المالية]].' }
      ],
      faq: [
        { q: 'كيف أقفل فترة في {lat}Odoo{/lat}؟', a: 'اضبط تواريخ القفل في إعدادات المحاسبة بعد مراجعة الفترة، وقصر صلاحية تغييرها. وتتيح الإصدارات الحديثة تواريخ منفصلة للمبيعات والمشتريات والإقرار الضريبي ولكل شيء، إضافة إلى قفل نهائي لا رجعة فيه للفترات الختامية.' },
        { q: 'كم يجب أن يستغرق الإقفال الشهري؟', a: 'يعتمد ذلك على حجم المعاملات وعدد الكيانات ومقدار ما يُطابق خلال الشهر. والهدف جدول زمني قابل للتوقع تدخل فيه المراجعة، لا أقصر إقفال ممكن؛ فالإقفال السريع بلا مراجعة ما زال مسودة.' },
        { q: 'لماذا لا يطابق تقرير تقييم المخزون حساب المخزون؟', a: 'غالبًا بسبب قيد يدوي على حساب مخزون، أو فئة أصناف مُعدّة بحسابات تقييم خاطئة. وفي التقييم الآلي يجب أن يتفقا تمامًا، فتتبّع كل فرق إلى بنود قيوده.' },
        { q: 'هل يجب أن تُعكس المستحقات تلقائيًا في {lat}Odoo{/lat}؟', a: 'نعم. رحّل مستحقات نهاية الشهر مع عكس تلقائي مؤرخ بأول يوم في الشهر التالي. وعند وصول فاتورة المورد تحل محل المستحق بدل أن تُضاف إليه، فلا يُحتسب المصروف مرتين.' },
        { q: 'من يجب أن يراجع الإقفال الشهري؟', a: 'شخص غير المُعِد يملك صلاحية مساءلة الأرقام، عادة المدير المالي أو رئيس الحسابات الأعلى. ويجب أن يقرأ المطابقات والقيود اليدوية المتأخرة، لا قائمة الدخل وحدها.' }
      ],
      sources: [
        { label: 'توثيق {lat}Odoo 19.0{/lat}، إقفال نهاية السنة (تواريخ القفل والقفل النهائي)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: 'توثيق {lat}Odoo 19.0{/lat}، الإقرار الضريبي (تقرير القيمة المضافة)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، المصروفات المؤجلة', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/vendor_bills/deferred_expenses.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، الإيرادات المؤجلة', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/customer_invoices/deferred_revenues.html' },
        { label: 'توثيق {lat}Odoo 18.0{/lat}، التقييم الآلي للمخزون', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/inventory_valuation_config.html' }
      ]
    }
  ]
};
