// 88. Stamp duty in Egypt for companies: Stamp Duty Law 111 of 1980 and amendments, nominal and proportional tax, bank facilities, advertising (repealed 2022), listed securities (Law 153 of 2026), Investment Law exemption (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'egypt-stamp-duty',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a fanned stack of official gazette sheets with a seal, with one amended line on the front sheet highlighted in cyan.' },
    date: '2026-08-09',
    updated: '2026-12-09',
    title: 'Stamp duty in Egypt for companies: what is taxed in 2026 and how to control it',
    metaTitle: 'Stamp Duty in Egypt 2026: A Guide for Companies',
    dek: 'Stamp duty in Egypt is an old law with recent changes: advertising left it in 2022, listed share trades joined it in 2026, and bank facilities still carry a quarterly charge. This guide sets out what applies to a company as of 9 December 2026.',
    description: 'Stamp duty in Egypt for companies: Law 111 of 1980, bank facility stamp tax, the 2022 advertising repeal and listed share trades under Law 153 of 2026.',
    keywords: [
      'stamp duty in Egypt',
      'Egypt stamp tax law 111 of 1980',
      'stamp tax on bank credit facilities Egypt',
      'stamp duty on contracts Egypt',
      'stamp tax on listed securities Egypt 2026',
      'is advertising subject to stamp tax in Egypt',
      'proportional stamp tax Egypt'
    ],
    about: ['Stamp Duty Law No. 111 of 1980 (Egypt)', 'Law No. 153 of 2026 amending the Stamp Duty Law', 'Law No. 3 of 2022 (advertising and stamp duty)', 'Egyptian Tax Authority (ETA)', 'Investment Law No. 72 of 2017'],
    answer: 'Stamp duty in Egypt is governed by Stamp Duty Law No. 111 of 1980 and its amendments. It has two parts: a nominal (fixed) tax on documents such as contracts, and a proportional tax on items such as bank credit facilities (0.4% a year, charged quarterly and shared with the bank) and, since Law No. 153 of 2026, listed share trades. Advertising left stamp duty in 2022.',
    takeaways: [
      'Stamp Duty Law No. 111 of 1980 imposes a nominal (fixed) tax on documents and a proportional tax on specific transactions; most of a company’s exposure sits in the proportional part.',
      'Bank credit facilities, loans and advances from Egyptian banks carry a proportional tax of 0.4% a year, computed quarterly and split equally between the bank and the customer, according to PwC.',
      'Advertising is no longer subject to the 20% stamp duty: the ETA states that it was exempted and moved to the general VAT rate of 14%, after Law No. 3 of 2022 repealed Articles 60 and 64.',
      'Law No. 153 of 2026 imposes stamp tax on sales of listed securities at 0.5 per thousand on each of the buyer and the seller, replacing capital gains tax on listed shares, according to PwC and Deloitte.',
      'Companies under the Investment Law can benefit from a five-year exemption from stamp tax on incorporation, credit facility and mortgage contracts, according to the Egyptian investment authority.',
      'The control that prevents most findings is simple: a register of contracts, facilities and bank statements, reviewed by tax before signature and reconciled every quarter.'
    ],
    body: [
      { p: 'Stamp duty is the tax most Egyptian finance teams think about least, until an inspector asks for the contracts register. It is an old law, Stamp Duty Law No. 111 of 1980, but it has changed more in the last five years than in the previous twenty: advertising left it in 2022, and listed share trades joined it in 2026. This guide explains what stamp duty in Egypt applies to a company as of 9 December 2026, what the books should show, and where the common findings come from.' },
      { p: 'If you are reviewing your tax position more broadly, our hub on [[blog/egypt-tax-problems-legal-solutions/|the most common tax problems in Egypt and their legal solutions]] places stamp duty among the recurring issues, and [[blog/egypt-new-tax-laws-2025-2026/|new tax laws in Egypt for 2025 and 2026]] summarises the second facilitation package in which the 2026 stamp tax change was issued.' },
      { h2: 'What is stamp duty in Egypt and which law governs it?' },
      { p: 'Stamp duty in Egypt is a tax on documents and on specific financial transactions, imposed by Stamp Duty Law No. 111 of 1980 as amended, and administered by the Egyptian Tax Authority (ETA). The law has two types of tax:' },
      { ul: [
        'Nominal (fixed) stamp tax: a fixed amount per document or per sheet, on items such as contracts, receipts and certain certificates. PwC describes it as a fixed amount for each paper or copy; the amounts are set in the schedules of the law and have been revised by amendments, so check the current schedule rather than an old table.',
        'Proportional stamp tax: a percentage of a value, on specific transactions listed in the law, including bank credit facilities and, since July 2026, sales of listed securities.'
      ] },
      { p: 'For most companies the fixed tax is small per document but frequent, while the proportional tax is less frequent but larger. Both are assessed in a tax inspection, and both can carry delay charges under the Unified Tax Procedures Law if they were due and not paid.' },
      { h2: 'What stamp duty applies to companies in 2026?' },
      { p: 'The table summarises the main items a company meets, with the position we could verify as of 9 December 2026. It is a working map, not the full schedule of the law.' },
      { table: {
        caption: 'Stamp duty in Egypt: main items for companies (as of 9 December 2026)',
        head: ['Item', 'Type', 'Position as verified', 'Who handles it'],
        rows: [
          ['Bank credit facilities, loans and advances', 'Proportional', '0.4% a year, charged quarterly on the opening balance plus amounts used during the quarter, shared 50/50 between bank and customer (PwC)', 'The bank calculates and remits; the company records its share'],
          ['Loans from parties other than banks', 'Proportional', 'Not subject to the facilities tax, according to PwC', 'Document the lender and the nature of the loan'],
          ['Advertising', 'None (repealed)', 'Exempted from the former 20% stamp duty and moved to VAT at 14% (ETA, Law No. 3 of 2022)', 'VAT on the advertising invoice'],
          ['Sales of securities listed on the Egyptian Exchange', 'Proportional', '0.5 per thousand on each of buyer and seller; 0.25 per thousand for same-day purchase and sale (PwC, Deloitte)', 'Collected on the trade; the company reconciles broker statements'],
          ['Contracts, receipts and similar documents', 'Nominal', 'Fixed amount per sheet or copy under the law’s schedules (PwC)', 'The company, at signature or issue']
        ]
      } },
      { h2: 'How is stamp tax on bank credit facilities calculated?' },
      { p: 'The proportional stamp tax on bank credit facilities is 0.4% a year, calculated each quarter on the balance at the beginning of the quarter plus the amounts used during the quarter, according to PwC’s summary of Egyptian taxes. It applies to credit facilities, loans and advances provided by Egyptian banks and branches of foreign banks, and the bank and the customer bear it equally. Loans from other lenders are not subject to this tax, according to the same summary.' },
      { p: 'In practice the bank calculates the charge and debits the customer’s share to the account. The finance team’s job is to make sure that charge is visible and correct:' },
      { ol: [
        'Map every facility to a ledger account, with the limit, the drawn balance and the quarter-start balance.',
        'Request the bank’s quarterly stamp tax statement and recompute the customer share from the facility balances.',
        'Post the charge to a dedicated stamp duty expense account, not to bank charges, so it can be reconciled and reported.',
        'Keep the statements with the facility agreement; an inspector will ask for both.'
      ] },
      { p: 'If you are preparing for a new facility or a renewal, our guide to [[blog/financing-readiness-bank-kafalah/|financing readiness for bank facilities]] covers the documents banks ask for; the stamp tax schedule belongs in the same file.' },
      { h2: 'Is advertising still subject to stamp duty in Egypt?' },
      { p: 'No. The Egyptian Tax Authority states that advertising was exempted from the 20% stamp duty it was previously subject to, and made subject to the general VAT rate of 14%. Egyptian press reports describe the legal basis as Law No. 3 of 2022, which repealed Articles 60 and 64 of the Stamp Duty Law to avoid double taxation.' },
      { p: 'Two consequences matter for the books. First, an advertising invoice issued today should carry VAT, not stamp duty; if a supplier still adds a stamp duty line, query it. Second, if your open tax years include periods before the change, the inspector may still review stamp duty on advertising for those years, so keep the old contracts and payments in the file.' },
      { h2: 'What changed for stamp tax on listed shares in 2026?' },
      { p: 'Law No. 153 of 2026, part of the second tax facilitation package published in July 2026, imposes stamp tax on the total value of sales of securities listed on the Egyptian Exchange, excluding listed investment certificates, without deducting any costs. PwC and Deloitte report the rate as 0.5 per thousand on each of the buyer and the seller, and 0.25 per thousand on each side for a purchase and sale on the same day. Transactions by licensed market makers are excluded, subject to conditions.' },
      { p: 'This stamp tax replaces capital gains tax on listed shares. The Financial Regulatory Authority chairman described the change, reported by Ahram Online, as abolishing the capital gains tax and replacing it with a stamp duty on securities transactions. The income tax side of the change, including the treatment of unlisted shares and dividends, is covered in our guide to [[blog/egypt-dividends-capital-gains-tax/|capital gains and dividend tax in Egypt]].' },
      { p: 'Sources differ on the effective date: PwC uses 29 July 2026, while a Deloitte note refers to a later publication date. Confirm the date in the Official Gazette text if a trade near the end of July 2026 matters to your computation. For a company that holds a trading portfolio, the practical step is to reconcile the stamp tax shown on broker statements to the trade values each month.' },
      { h2: 'Are companies under the Investment Law exempt from stamp duty?' },
      { p: 'Partly, and for a limited time. Among the general incentives of Investment Law No. 72 of 2017, the Egyptian investment authority lists an exemption from stamp tax and from notarisation and registration fees for company incorporation contracts and for credit facility and mortgage contracts related to the company’s business, for five years from the date of registration in the commercial register.' },
      { p: 'The exemption is not automatic in the books. Keep the commercial register extract that proves the start date, flag the expiry date in the tax calendar, and tell your bank when the five years end so that the facility stamp tax is charged from the right quarter. The wider incentives regime is explained in our guide to [[blog/egypt-investment-law-incentives-golden-license/|investment incentives and the Golden License]].' },
      { h2: 'What stamp duty mistakes do tax inspectors find?' },
      { p: 'Most stamp duty findings come from missing documents and process gaps, not from disputes about the law. These are the patterns to look for in your own files:' },
      { ol: [
        'No contracts register, so nobody can show which contracts were signed in the year and how stamp duty was treated.',
        'Facility stamp tax buried in bank charges, so it cannot be reconciled to the bank’s statement.',
        'Old advertising contracts with stamp duty assumptions carried into periods after 2022, or the reverse for open years before the change.',
        'Investment Law exemptions applied after the five-year period ended.',
        'Securities trades recorded net, without the stamp tax shown separately, after the July 2026 change.'
      ] },
      { p: 'Prepare a stamp duty file for each open year as part of your [[blog/egypt-tax-inspection-readiness/|tax inspection readiness]] work: the contracts register with the treatment of each contract, the bank stamp tax statements reconciled to the ledger, and the broker statements for any listed securities.' },
      { h2: 'Is there a new stamp duty amendment coming?' },
      { p: 'The Ministry of Finance has said it is preparing a third tax facilitation package, and the ETA head referred in August 2026 to further amendments to the income tax and stamp duty laws to remove double taxation, according to Egyptian press. As of 9 December 2026 we have not seen a published text of a further stamp duty amendment beyond Law No. 153 of 2026. Treat any announced change as a proposal until it appears in the Official Gazette.' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] builds contracts registers, reconciles facility stamp tax and prepares stamp duty files for inspection. This guide is general information as of 9 December 2026, not legal or tax advice for a specific case; confirm rates and schedules in the current text of the law and with your tax adviser.' }
    ],
    faq: [
      { q: 'What is the stamp duty rate on bank loans in Egypt?', a: 'Bank credit facilities, loans and advances from Egyptian banks carry a proportional stamp tax of 0.4% a year, charged quarterly on the opening balance plus amounts used during the quarter. The bank and the customer bear it equally, according to PwC. Loans from non-bank lenders are not subject to this tax.' },
      { q: 'Is advertising subject to stamp tax in Egypt?', a: 'Not anymore. The ETA states that advertising was exempted from the 20% stamp duty and moved to the general VAT rate of 14%, after Law No. 3 of 2022 repealed the relevant articles. Open tax years before the change may still be reviewed under the old rules.' },
      { q: 'Do I pay stamp tax when I sell listed shares in Egypt?', a: 'Yes. Under Law No. 153 of 2026, sales of securities listed on the Egyptian Exchange carry stamp tax of 0.5 per thousand on each of the buyer and the seller, and 0.25 per thousand for same-day trades, according to PwC and Deloitte. It replaced capital gains tax on listed shares.' },
      { q: 'Who pays the stamp duty on a contract?', a: 'The law sets who bears the tax for each type of document. In practice, companies agree in the contract which party bears it, but the tax position does not change because of that clause. Record the treatment in your contracts register and let tax review it before signature.' },
      { q: 'Are new companies exempt from stamp duty in Egypt?', a: 'Companies under Investment Law No. 72 of 2017 can benefit from a five-year exemption from stamp tax on incorporation contracts and on credit facility and mortgage contracts related to their business, counted from commercial registration, according to the Egyptian investment authority. Track the end date.' },
      { q: 'Is stamp duty a deductible cost for corporate income tax?', a: 'Stamp duty borne by the company on its business transactions is generally treated as a business cost, but deductibility depends on the transaction and the Income Tax Law’s conditions. Confirm the treatment for your case with your tax adviser and document it in the tax computation.' }
    ],
    sources: [
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate other taxes (stamp tax on credit facilities, nominal stamp tax, listed securities)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' },
      { label: 'Egyptian Tax Authority, news: advertising exempted from the 20% stamp duty and made subject to VAT at 14%', url: 'https://www.eta.gov.eg/ar/news/afa-alalanat-mn-drybt-aldmght-albalght-20-alty-kant-tkhd-lha-sabqana-wakhdaha-llsr-alam-ldrybt' },
      { label: 'Masrawy, ETA: advertising exempted from stamp duty and subjected to VAT (13 March 2022)', url: 'https://www.masrawy.com/news/news_economy/details/2022/3/13/2190244/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%A5%D8%B9%D9%81%D8%A7%D8%A1-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA-%D9%85%D9%86-%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%A7%D9%84%D8%AF%D9%85%D8%BA%D8%A9-%D9%88%D8%A5%D8%AE%D8%B6%D8%A7%D8%B9%D9%87%D8%A7-%D9%84%D9%84%D9%82%D9%8A%D9%85%D8%A9-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D9%81%D8%A9' },
      { label: 'Egyptian Tax Authority, Law No. 153 of 2026 amending the Stamp Duty Law (PDF)', url: 'https://portal.eta.gov.eg/sites/default/files/2026-08/law.no_.153.of_.2026.pdf' },
      { label: 'PwC Middle East, "Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026" (PDF)', url: 'https://www.pwc.com/m1/en/tax/documents/2026/egypt-second-tax-facilitation-package.pdf' },
      { label: 'Deloitte Middle East, "Capital Gains on Listed Shares in Egypt"', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/capital-gains-on-listed-shares-in-egypt.html' },
      { label: 'Ahram Online, Egypt replaces capital gains tax on listed shares with unified stamp duty', url: 'https://english.ahram.org.eg/NewsContentP/3/571437/Business/Egypt-replaces-capital-gains-tax-on-listed-shares-.aspx' },
      { label: 'Invest in Egypt (GAFI), investment incentives under Investment Law No. 72 of 2017 (PDF, Arabic)', url: 'https://www.investinegypt.gov.eg/PublishingImages/Lists/ContentPageDetails/AllItems/%D8%AD%D9%88%D8%A7%D9%81%D8%B2%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1.pdf' },
      { label: 'Maspero (Egyptian state media), ETA: new legislative amendments to the income tax and stamp duty laws (3 August 2026)', url: 'https://www.maspero.eg/economy/2026/08/03/977154/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84%D8%A7%D8%AA-%D8%AA%D8%B4%D8%B1%D9%8A%D8%B9%D9%8A%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9-%D8%B9%D9%84%D9%89-%D9%82%D8%A7%D9%86%D9%88%D9%86%D9%8A-%D8%A7%D9%84%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%AF%D8%AE%D9%84-%D9%88%D8%A7%D9%84%D8%AF%D9%85%D8%BA%D8%A9' }
    ]
  },
  ar: {
    slug: 'egypt-stamp-duty',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر رزمة متتالية من صفحات الجريدة الرسمية يعلوها ختم، مع سطر مُعدَّل في الصفحة الأمامية مميز باللون السماوي.' },
    date: '2026-08-09',
    updated: '2026-12-09',
    title: 'ضريبة الدمغة في مصر للشركات: ما الذي يخضع لها في {lat}2026{/lat} وكيف تضبطها',
    metaTitle: 'ضريبة الدمغة في مصر {lat}2026{/lat}: دليل الشركات',
    dek: 'ضريبة الدمغة في مصر قانون قديم بتعديلات حديثة: خرجت منها الإعلانات في {lat}2022{/lat}، ودخلها تداول الأسهم المقيدة في {lat}2026{/lat}، وما زالت التسهيلات البنكية تتحمل ضريبة ربع سنوية. يعرض هذا الدليل ما ينطبق على الشركة حتى {lat}9{/lat} ديسمبر {lat}2026{/lat}.',
    description: 'ضريبة الدمغة في مصر للشركات: القانون {lat}111{/lat} لسنة {lat}1980{/lat}، ودمغة التسهيلات الائتمانية، وإلغاء دمغة الإعلانات، والأسهم المقيدة وفق القانون {lat}153{/lat} لسنة {lat}2026{/lat}.',
    keywords: [
      'ضريبة الدمغة في مصر',
      'قانون ضريبة الدمغة 111 لسنة 1980',
      'ضريبة الدمغة على التسهيلات الائتمانية',
      'ضريبة الدمغة على العقود',
      'ضريبة الدمغة على تعاملات البورصة 2026',
      'هل الإعلانات خاضعة لضريبة الدمغة',
      'الضريبة النسبية والضريبة النوعية للدمغة'
    ],
    about: ['قانون ضريبة الدمغة رقم {lat}111{/lat} لسنة {lat}1980{/lat}', 'القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat} بتعديل قانون ضريبة الدمغة', 'القانون رقم {lat}3{/lat} لسنة {lat}2022{/lat} (الإعلانات وضريبة الدمغة)', 'مصلحة الضرائب المصرية', 'قانون الاستثمار رقم {lat}72{/lat} لسنة {lat}2017{/lat}'],
    answer: 'ينظم ضريبة الدمغة في مصر قانون ضريبة الدمغة رقم {lat}111{/lat} لسنة {lat}1980{/lat} وتعديلاته، وهي نوعان: ضريبة نوعية بمبلغ ثابت على المحررات كالعقود، وضريبة نسبية على معاملات محددة، أهمها للشركات التسهيلات الائتمانية البنكية ({lat}0.4%{/lat} سنويًا تُحسب كل ربع سنة ويتحملها البنك والعميل مناصفة)، ومنذ القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat} بيع الأوراق المالية المقيدة. أما الإعلانات فخرجت من الدمغة منذ {lat}2022{/lat}.',
    takeaways: [
      'يفرض القانون رقم {lat}111{/lat} لسنة {lat}1980{/lat} ضريبة نوعية ثابتة على المحررات وضريبة نسبية على معاملات بعينها، ومعظم تعرض الشركة يقع في الشق النسبي.',
      'تخضع التسهيلات الائتمانية والقروض والسلف التي تقدمها البنوك المصرية لضريبة نسبية قدرها {lat}0.4%{/lat} سنويًا، تُحسب كل ربع سنة ويتحملها البنك والعميل مناصفة، وفق {lat}PwC{/lat}.',
      'لم تعد الإعلانات خاضعة لضريبة الدمغة البالغة {lat}20%{/lat}: تقول مصلحة الضرائب إنها أُعفيت وأُخضعت للسعر العام للقيمة المضافة {lat}14%{/lat}، بعد أن ألغى القانون رقم {lat}3{/lat} لسنة {lat}2022{/lat} المادتين {lat}60{/lat} و{lat}64{/lat}.',
      'فرض القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat} ضريبة دمغة على بيع الأوراق المالية المقيدة بواقع {lat}0.5{/lat} في الألف على كل من المشتري والبائع، بدلًا من ضريبة الأرباح الرأسمالية على الأسهم المقيدة، وفق {lat}PwC{/lat} و{lat}Deloitte{/lat}.',
      'تستفيد الشركات الخاضعة لقانون الاستثمار من إعفاء لمدة خمس سنوات من ضريبة الدمغة على عقود التأسيس وعقود التسهيلات الائتمانية والرهن، وفق الهيئة العامة للاستثمار.',
      'الضابط الذي يمنع معظم الملاحظات بسيط: سجل للعقود والتسهيلات وكشوف البنك، يراجعه المختص الضريبي قبل التوقيع ويُطابَق كل ربع سنة.'
    ],
    body: [
      { p: 'ضريبة الدمغة هي الضريبة التي تفكر فيها الإدارات المالية في مصر أقل من غيرها، إلى أن يطلب الفاحص سجل العقود. والقانون قديم، فهو قانون ضريبة الدمغة رقم {lat}111{/lat} لسنة {lat}1980{/lat}، لكنه تغيّر في السنوات الخمس الأخيرة أكثر مما تغيّر في العشرين التي سبقتها: خرجت منه الإعلانات في {lat}2022{/lat}، ودخله تداول الأسهم المقيدة في {lat}2026{/lat}. يشرح هذا الدليل ما ينطبق على الشركة من ضريبة الدمغة في مصر حتى {lat}9{/lat} ديسمبر {lat}2026{/lat}، وما يجب أن تُظهره الدفاتر، ومن أين تأتي الملاحظات المعتادة.' },
      { p: 'وإن كنت تراجع موقفك الضريبي بصورة أشمل، فمقالنا المحوري عن [[blog/egypt-tax-problems-legal-solutions/|المشاكل الضريبية للشركات في مصر وحلولها القانونية]] يضع الدمغة بين المشكلات المتكررة، ويلخص مقال [[blog/egypt-new-tax-laws-2025-2026/|القوانين الضريبية الجديدة في مصر {lat}2025{/lat} و{lat}2026{/lat}]] حزمة التسهيلات الثانية التي صدر ضمنها تعديل الدمغة في {lat}2026{/lat}.' },
      { h2: 'ما ضريبة الدمغة في مصر وما القانون الذي ينظمها؟' },
      { p: 'ضريبة الدمغة في مصر ضريبة على المحررات وعلى معاملات مالية محددة، يفرضها قانون ضريبة الدمغة رقم {lat}111{/lat} لسنة {lat}1980{/lat} وتعديلاته، وتديرها مصلحة الضرائب المصرية. ويقسمها القانون إلى نوعين:' },
      { ul: [
        'الضريبة النوعية: مبلغ ثابت عن كل محرر أو كل ورقة، على بنود مثل العقود والمخالصات وبعض الشهادات. وتصفها {lat}PwC{/lat} بأنها مبلغ ثابت عن كل ورقة أو نسخة، والمبالغ محددة في جداول القانون وعُدّلت أكثر من مرة، فارجع إلى الجدول الساري لا إلى جدول قديم.',
        'الضريبة النسبية: نسبة من قيمة، على معاملات يحددها القانون، منها التسهيلات الائتمانية البنكية، ومنذ يوليو {lat}2026{/lat} بيع الأوراق المالية المقيدة.'
      ] },
      { p: 'الضريبة النوعية صغيرة في المحرر الواحد لكنها متكررة، والنسبية أقل تكرارًا وأكبر قيمة. وكلتاهما تُفحص في الفحص الضريبي، وقد يترتب على أي منهما مقابل تأخير وفق قانون الإجراءات الضريبية الموحد إذا استحقت ولم تُسدد.' },
      { h2: 'ما بنود ضريبة الدمغة التي تخص الشركات في {lat}2026{/lat}؟' },
      { p: 'يلخص الجدول أهم البنود التي تقابلها الشركة، بالموقف الذي تحققنا منه حتى {lat}9{/lat} ديسمبر {lat}2026{/lat}. وهو خريطة عمل، لا جدول القانون الكامل.' },
      { table: {
        caption: 'ضريبة الدمغة في مصر: أهم البنود للشركات (حتى {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['البند', 'النوع', 'الموقف كما تحققنا منه', 'من يتولاه'],
        rows: [
          ['التسهيلات الائتمانية والقروض والسلف البنكية', 'نسبية', '{lat}0.4%{/lat} سنويًا تُحسب كل ربع سنة على رصيد أول الربع مضافًا إليه ما استُخدم خلاله، مناصفة بين البنك والعميل {lat}(PwC){/lat}', 'البنك يحسب ويورّد، والشركة تقيد حصتها'],
          ['القروض من غير البنوك', 'نسبية', 'لا تخضع لضريبة التسهيلات، وفق {lat}PwC{/lat}', 'وثّق جهة الإقراض وطبيعة القرض'],
          ['الإعلانات', 'لا ضريبة (أُلغيت)', 'أُعفيت من دمغة {lat}20%{/lat} وأُخضعت للقيمة المضافة {lat}14%{/lat} (مصلحة الضرائب، القانون رقم {lat}3{/lat} لسنة {lat}2022{/lat})', 'القيمة المضافة على فاتورة الإعلان'],
          ['بيع الأوراق المالية المقيدة في البورصة المصرية', 'نسبية', '{lat}0.5{/lat} في الألف على كل من المشتري والبائع، و{lat}0.25{/lat} في الألف للشراء والبيع في اليوم نفسه ({lat}PwC{/lat} و{lat}Deloitte{/lat})', 'تُحصّل على العملية، والشركة تطابق كشوف السمسرة'],
          ['العقود والمخالصات والمحررات المماثلة', 'نوعية', 'مبلغ ثابت عن كل ورقة أو نسخة وفق جداول القانون {lat}(PwC){/lat}', 'الشركة عند التوقيع أو الإصدار']
        ]
      } },
      { h2: 'كيف تُحسب ضريبة الدمغة على التسهيلات الائتمانية؟' },
      { p: 'الضريبة النسبية على التسهيلات الائتمانية البنكية {lat}0.4%{/lat} سنويًا، تُحسب كل ربع سنة على الرصيد في أول الربع مضافًا إليه ما استُخدم خلاله، وفق ملخص {lat}PwC{/lat} للضرائب المصرية. وتسري على التسهيلات الائتمانية والقروض والسلف التي تقدمها البنوك المصرية وفروع البنوك الأجنبية، ويتحملها البنك والعميل مناصفة. أما القروض من جهات أخرى فلا تخضع لهذه الضريبة، وفق الملخص نفسه.' },
      { p: 'عمليًا يحسب البنك الضريبة ويخصم حصة العميل من حسابه. ومهمة الإدارة المالية أن تكون هذه الضريبة ظاهرة وصحيحة:' },
      { ol: [
        'اربط كل تسهيل بحساب في دفتر الأستاذ، مع الحد الممنوح والرصيد المستخدم ورصيد أول كل ربع.',
        'اطلب من البنك كشف ضريبة الدمغة ربع السنوي، وأعد حساب حصة العميل من أرصدة التسهيلات.',
        'قيّد الضريبة في حساب مصروف مستقل لضريبة الدمغة، لا ضمن المصروفات البنكية، حتى يمكن مطابقتها والإفصاح عنها.',
        'احفظ الكشوف مع عقد التسهيل، فالفاحص سيطلب الاثنين معًا.'
      ] },
      { p: 'وإن كنت تستعد لتسهيل جديد أو تجديد، فدليلنا عن [[blog/financing-readiness-bank-kafalah/|الاستعداد للتمويل البنكي]] يعرض المستندات التي تطلبها البنوك، ومكان جدول ضريبة الدمغة في الملف نفسه.' },
      { h2: 'هل ما زالت الإعلانات خاضعة لضريبة الدمغة في مصر؟' },
      { p: 'لا. تقول مصلحة الضرائب المصرية إن الإعلانات أُعفيت من ضريبة الدمغة البالغة {lat}20%{/lat} التي كانت تخضع لها، وأُخضعت للسعر العام لضريبة القيمة المضافة بفئة {lat}14%{/lat}. وتذكر الصحافة المصرية أن السند القانوني هو القانون رقم {lat}3{/lat} لسنة {lat}2022{/lat}، الذي ألغى المادتين {lat}60{/lat} و{lat}64{/lat} من قانون ضريبة الدمغة منعًا للازدواج الضريبي.' },
      { p: 'ولذلك أثران في الدفاتر. الأول أن فاتورة الإعلان اليوم تحمل القيمة المضافة لا الدمغة، فإن أضاف المورد بندًا للدمغة فاستفسر عنه. والثاني أن السنوات المفتوحة السابقة على التعديل قد تُراجع فيها دمغة الإعلانات وفق النص القديم، فاحتفظ بالعقود والمدفوعات القديمة في الملف.' },
      { h2: 'ما الذي تغيّر في ضريبة الدمغة على الأسهم المقيدة في {lat}2026{/lat}؟' },
      { p: 'فرض القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat}، وهو جزء من حزمة التسهيلات الضريبية الثانية المنشورة في يوليو {lat}2026{/lat}، ضريبة دمغة على إجمالي قيمة عمليات بيع الأوراق المالية المقيدة في البورصة المصرية، عدا شهادات الاستثمار المقيدة، دون خصم أي تكاليف. وتذكر {lat}PwC{/lat} و{lat}Deloitte{/lat} أن السعر {lat}0.5{/lat} في الألف على كل من المشتري والبائع، و{lat}0.25{/lat} في الألف على كل طرف في عمليات الشراء والبيع في اليوم نفسه، مع استثناء عمليات صانع السوق المرخص وفق الضوابط المقررة.' },
      { p: 'وتحل هذه الضريبة محل ضريبة الأرباح الرأسمالية على الأسهم المقيدة؛ فقد وصف رئيس الهيئة العامة للرقابة المالية التعديل، كما نشرت الأهرام أونلاين، بأنه ألغى ضريبة الأرباح الرأسمالية واستبدل بها ضريبة دمغة على تعاملات الأوراق المالية. أما الجانب الخاص بضريبة الدخل، ومنه معاملة الأسهم غير المقيدة وتوزيعات الأرباح، فيعرضه دليلنا عن [[blog/egypt-dividends-capital-gains-tax/|ضريبة الأرباح الرأسمالية وتوزيعات الأرباح في مصر]].' },
      { p: 'وتختلف المصادر في تاريخ السريان: تعتمد {lat}PwC{/lat} تاريخ {lat}29{/lat} يوليو {lat}2026{/lat}، بينما تشير مذكرة من {lat}Deloitte{/lat} إلى تاريخ نشر لاحق. فتأكد من التاريخ في نص الجريدة الرسمية إن كانت عملية في أواخر يوليو {lat}2026{/lat} تؤثر في حسابك. وللشركة التي تملك محفظة تداول، الخطوة العملية هي مطابقة ضريبة الدمغة الظاهرة في كشوف السمسرة بقيم العمليات كل شهر.' },
      { h2: 'هل الشركات الخاضعة لقانون الاستثمار معفاة من ضريبة الدمغة؟' },
      { p: 'جزئيًا، ولمدة محددة. فمن الحوافز العامة في قانون الاستثمار رقم {lat}72{/lat} لسنة {lat}2017{/lat}، تذكر الهيئة العامة للاستثمار الإعفاء من ضريبة الدمغة ومن رسوم التوثيق والشهر لعقود تأسيس الشركات وعقود التسهيلات الائتمانية والرهن المرتبطة بأعمالها، لمدة خمس سنوات من تاريخ القيد في السجل التجاري.' },
      { p: 'والإعفاء لا يطبّق نفسه في الدفاتر. احتفظ بمستخرج السجل التجاري الذي يثبت تاريخ البداية، وضع تاريخ الانتهاء في التقويم الضريبي، وأبلغ البنك بانتهاء السنوات الخمس حتى تُحتسب دمغة التسهيلات من الربع الصحيح. ويشرح دليلنا عن [[blog/egypt-investment-law-incentives-golden-license/|حوافز الاستثمار والرخصة الذهبية]] منظومة الحوافز كاملة.' },
      { h2: 'ما أخطاء ضريبة الدمغة التي يجدها الفاحص؟' },
      { p: 'معظم ملاحظات الدمغة تأتي من مستندات ناقصة وثغرات في الإجراءات، لا من خلاف على تفسير القانون. وهذه الأنماط التي تبحث عنها في ملفاتك:' },
      { ol: [
        'لا يوجد سجل للعقود، فلا أحد يستطيع أن يبيّن العقود الموقعة خلال السنة ومعالجة الدمغة لكل منها.',
        'دمغة التسهيلات مدفونة في المصروفات البنكية، فلا يمكن مطابقتها بكشف البنك.',
        'افتراضات دمغة الإعلانات القديمة مستمرة في فترات ما بعد {lat}2022{/lat}، أو العكس في السنوات المفتوحة السابقة على التعديل.',
        'إعفاءات قانون الاستثمار مطبقة بعد انتهاء السنوات الخمس.',
        'عمليات الأوراق المالية مقيدة بالصافي دون إظهار ضريبة الدمغة مستقلة بعد تعديل يوليو {lat}2026{/lat}.'
      ] },
      { p: 'جهّز ملفًا للدمغة لكل سنة مفتوحة ضمن عمل [[blog/egypt-tax-inspection-readiness/|الاستعداد للفحص الضريبي]]: سجل العقود بمعالجة كل عقد، وكشوف دمغة البنك مطابقة بدفتر الأستاذ، وكشوف السمسرة لأي أوراق مالية مقيدة.' },
      { h2: 'هل هناك تعديل جديد لقانون ضريبة الدمغة؟' },
      { p: 'أعلنت وزارة المالية أنها تُعد الحزمة الثالثة من التسهيلات الضريبية، وأشار رئيس مصلحة الضرائب في أغسطس {lat}2026{/lat} إلى تعديلات تشريعية جديدة على قانوني الضريبة على الدخل والدمغة للقضاء على الازدواج الضريبي، وفق الصحافة المصرية. وحتى {lat}9{/lat} ديسمبر {lat}2026{/lat} لم نطلع على نص منشور لتعديل جديد للدمغة بعد القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat}. فتعامل مع أي تعديل معلن باعتباره مقترحًا حتى يُنشر في الجريدة الرسمية.' },
      { p: 'يبني [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] سجلات العقود، ويطابق دمغة التسهيلات، ويُعد ملفات الدمغة للفحص. هذا الدليل معلومات عامة حتى {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ تأكد من الأسعار والجداول في النص الساري للقانون ومع مستشارك الضريبي.' }
    ],
    faq: [
      { q: 'كم ضريبة الدمغة على القروض البنكية في مصر؟', a: 'تخضع التسهيلات الائتمانية والقروض والسلف من البنوك المصرية لضريبة دمغة نسبية قدرها {lat}0.4%{/lat} سنويًا، تُحسب كل ربع سنة على رصيد أول الربع وما استُخدم خلاله، ويتحملها البنك والعميل مناصفة وفق {lat}PwC{/lat}. ولا تخضع لها القروض من غير البنوك.' },
      { q: 'هل الإعلانات خاضعة لضريبة الدمغة في مصر؟', a: 'لم تعد كذلك. تقول مصلحة الضرائب إن الإعلانات أُعفيت من دمغة {lat}20%{/lat} وأُخضعت للسعر العام للقيمة المضافة {lat}14%{/lat}، بعد أن ألغى القانون رقم {lat}3{/lat} لسنة {lat}2022{/lat} المواد المعنية. وقد تُراجع السنوات المفتوحة السابقة وفق النص القديم.' },
      { q: 'هل أدفع ضريبة دمغة عند بيع أسهم مقيدة في البورصة؟', a: 'نعم. وفق القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat} تخضع عمليات بيع الأوراق المالية المقيدة لضريبة دمغة {lat}0.5{/lat} في الألف على كل من المشتري والبائع، و{lat}0.25{/lat} في الألف لعمليات اليوم نفسه، وفق {lat}PwC{/lat} و{lat}Deloitte{/lat}. وقد حلت محل ضريبة الأرباح الرأسمالية على الأسهم المقيدة.' },
      { q: 'من يتحمل ضريبة الدمغة على العقد؟', a: 'يحدد القانون من يتحمل الضريبة لكل نوع من المحررات. وعمليًا تتفق الشركات في العقد على الطرف الذي يتحملها، لكن هذا الشرط لا يغير الموقف الضريبي. سجّل المعالجة في سجل العقود ودع المختص الضريبي يراجعها قبل التوقيع.' },
      { q: 'هل الشركات الجديدة معفاة من ضريبة الدمغة؟', a: 'تستفيد الشركات الخاضعة لقانون الاستثمار رقم {lat}72{/lat} لسنة {lat}2017{/lat} من إعفاء لمدة خمس سنوات من ضريبة الدمغة على عقود التأسيس وعقود التسهيلات الائتمانية والرهن المرتبطة بأعمالها، من تاريخ القيد في السجل التجاري، وفق الهيئة العامة للاستثمار. تابع تاريخ الانتهاء.' },
      { q: 'هل ضريبة الدمغة تكلفة واجبة الخصم في ضريبة الدخل؟', a: 'ضريبة الدمغة التي تتحملها الشركة على معاملات نشاطها تُعامل عادة باعتبارها تكلفة نشاط، لكن الخصم يتوقف على المعاملة وشروط قانون الضريبة على الدخل. تأكد من المعالجة لحالتك مع مستشارك الضريبي ووثقها في الحساب الضريبي.' }
    ],
    sources: [
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: ضرائب أخرى على الشركات (دمغة التسهيلات الائتمانية، الدمغة النوعية، الأوراق المالية المقيدة)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' },
      { label: 'مصلحة الضرائب المصرية، خبر: إعفاء الإعلانات من ضريبة الدمغة البالغة {lat}20%{/lat} وإخضاعها للقيمة المضافة بفئة {lat}14%{/lat}', url: 'https://www.eta.gov.eg/ar/news/afa-alalanat-mn-drybt-aldmght-albalght-20-alty-kant-tkhd-lha-sabqana-wakhdaha-llsr-alam-ldrybt' },
      { label: 'مصراوي، الضرائب: إعفاء الإعلانات من ضريبة الدمغة وإخضاعها للقيمة المضافة ({lat}13{/lat} مارس {lat}2022{/lat})', url: 'https://www.masrawy.com/news/news_economy/details/2022/3/13/2190244/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%A5%D8%B9%D9%81%D8%A7%D8%A1-%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%86%D8%A7%D8%AA-%D9%85%D9%86-%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%A7%D9%84%D8%AF%D9%85%D8%BA%D8%A9-%D9%88%D8%A5%D8%AE%D8%B6%D8%A7%D8%B9%D9%87%D8%A7-%D9%84%D9%84%D9%82%D9%8A%D9%85%D8%A9-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D9%81%D8%A9' },
      { label: 'مصلحة الضرائب المصرية، القانون رقم {lat}153{/lat} لسنة {lat}2026{/lat} بتعديل قانون ضريبة الدمغة {lat}(PDF){/lat}', url: 'https://portal.eta.gov.eg/sites/default/files/2026-08/law.no_.153.of_.2026.pdf' },
      { label: '{lat}PwC{/lat} الشرق الأوسط، حزمة التسهيلات الضريبية الثانية في مصر: القوانين من {lat}148{/lat} إلى {lat}155{/lat} لسنة {lat}2026{/lat} ({lat}PDF{/lat})', url: 'https://www.pwc.com/m1/en/tax/documents/2026/egypt-second-tax-facilitation-package.pdf' },
      { label: '{lat}Deloitte{/lat} الشرق الأوسط، الأرباح الرأسمالية على الأسهم المقيدة في مصر', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/capital-gains-on-listed-shares-in-egypt.html' },
      { label: 'الأهرام أونلاين، مصر تستبدل بضريبة الأرباح الرأسمالية على الأسهم المقيدة ضريبة دمغة موحدة', url: 'https://english.ahram.org.eg/NewsContentP/3/571437/Business/Egypt-replaces-capital-gains-tax-on-listed-shares-.aspx' },
      { label: 'الهيئة العامة للاستثمار {lat}(Invest in Egypt){/lat}، حوافز الاستثمار وفق القانون رقم {lat}72{/lat} لسنة {lat}2017{/lat} ({lat}PDF{/lat})', url: 'https://www.investinegypt.gov.eg/PublishingImages/Lists/ContentPageDetails/AllItems/%D8%AD%D9%88%D8%A7%D9%81%D8%B2%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1.pdf' },
      { label: 'ماسبيرو، الضرائب: تعديلات تشريعية جديدة على قانوني الضريبة على الدخل والدمغة ({lat}3{/lat} أغسطس {lat}2026{/lat})', url: 'https://www.maspero.eg/economy/2026/08/03/977154/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84%D8%A7%D8%AA-%D8%AA%D8%B4%D8%B1%D9%8A%D8%B9%D9%8A%D8%A9-%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9-%D8%B9%D9%84%D9%89-%D9%82%D8%A7%D9%86%D9%88%D9%86%D9%8A-%D8%A7%D9%84%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D8%AF%D8%AE%D9%84-%D9%88%D8%A7%D9%84%D8%AF%D9%85%D8%BA%D8%A9' }
    ]
  }
};
