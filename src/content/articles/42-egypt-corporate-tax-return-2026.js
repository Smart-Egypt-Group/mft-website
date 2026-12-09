// 42. Egypt corporate income tax return for FY2026 (due 30 April 2027): from trial balance to filed return (as of 8 Dec 2026)
module.exports = {
  en: {
    slug: 'egypt-corporate-tax-return-2026',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a tax return form with output and input boxes and the net position highlighted in cyan.' },
    date: '2026-09-03',
    updated: '2026-12-08',
    title: 'Egypt corporate tax return for 2026: from trial balance to filed return by 30 April 2027',
    metaTitle: 'Egypt Corporate Tax Return 2026: Step-by-Step Guide',
    dek: 'Calendar-year companies file their 2026 corporate income tax return electronically by 30 April 2027. A working sequence from the closed trial balance to the submitted return, the changes that affect 2026, and the file to keep behind it.',
    description: 'Egypt corporate tax return for FY2026, due 30 April 2027: e-filing, 22.5% rate, the 2026 law changes, attachments, and a step-by-step path from trial balance.',
    keywords: [
      'Egypt corporate tax return 2026',
      'corporate income tax return deadline Egypt 30 April 2027',
      'how to file corporate tax return Egypt',
      'Egypt e-filing tax return companies',
      'trial balance to tax return Egypt',
      'Egypt corporate tax rate 22.5%'
    ],
    about: ['Corporate income tax in Egypt', 'Income Tax Law No. 91 of 2005', 'Unified Tax Procedures Law No. 206 of 2020', 'Egyptian Tax Authority (ETA) e-filing', 'Egyptian transfer pricing documentation'],
    answer: 'A company with a 31 December 2026 year end files its corporate income tax return electronically on the ETA portal by 30 April 2027, four months after year end, and pays the balance of tax on submission after deducting advance payments and withholding credits. The return starts from the closed trial balance and audited statements, applies the book-tax adjustments, and is signed off by the company and its tax adviser.',
    takeaways: [
      'The return is due four months after year end: 30 April 2027 for calendar-year 2026, following the pattern the ETA announced for 2025 returns (30 April 2026).',
      'E-filing on the ETA website is mandatory, and the taxpayer and the tax adviser both sign off before submission, according to PwC.',
      'The standard corporate rate is 22.5% of taxable profit; the balance is payable with the return after advance payments and withholding credits.',
      'Changes affecting 2026: the shorter bad-debt period and the new debt-to-equity ratio under Law No. 151 of 2026, and deductibility of the health insurance contribution under Law No. 155 of 2026.',
      'Transfer pricing documentation follows the return: the local file is generally due two months after the return deadline, according to Andersen.',
      'Work backwards from 30 April: close by mid-February, audit by end of March, compute and review in April.'
    ],
    body: [
      { p: 'The corporate income tax return is the one document that brings the whole year together: the closed ledger, the audit adjustments, the payroll, the VAT, the withholding credits and the book-tax adjustments. Most problems found later in an inspection were visible, and fixable, in the weeks before filing. This guide gives a working sequence from the trial balance to the filed return for the 2026 financial year, the changes that affect 2026, and the file to keep, as of 8 December 2026.' },
      { p: 'The corporate income tax return, in Egypt, is the annual return a legal person files with the Egyptian Tax Authority declaring its taxable profit and the tax due under Income Tax Law No. 91 of 2005, under the procedures of the Unified Tax Procedures Law No. 206 of 2020. Filing the return is also the taxpayer’s first statement of position if the year is later inspected.' },
      { h2: 'When is the 2026 corporate tax return due in Egypt?' },
      { p: 'For a company whose financial year ends on 31 December 2026, the return is due by 30 April 2027, four months after year end. The ETA announced 30 April 2026 as the deadline for 2025 returns of legal persons, as reported by the Egyptian press in April 2026, and professional summaries describe the same four-month rule. Companies with a different year end file within four months of their own year end.' },
      { p: 'Confirm the date on the ETA portal in April 2027, including any announced extension and how a deadline falling on a weekend or holiday is treated. Do not plan to file on the last day: portal load and signature issues are common in the final week.' },
      { table: {
        caption: 'Working backwards from the deadline (calendar-year company, illustrative plan)',
        head: ['By', 'Milestone', 'Owner'],
        rows: [
          ['31 January 2027', 'Payroll annual settlement filed; December VAT return filed; ledger closed for December', 'Chief accountant'],
          ['15 February 2027', 'Trial balance closed, reconciliations signed, draft financial statements', 'Finance manager'],
          ['31 March 2027', 'External audit completed; audit adjustments posted', 'CFO with external auditor'],
          ['15 April 2027', 'Book-tax bridge, tax depreciation and credits schedule reviewed', 'Tax adviser'],
          ['25 April 2027', 'Return reviewed, signed off by company and adviser, submitted and tax paid', 'CFO and tax adviser'],
          ['30 April 2027', 'Statutory deadline (confirm on the ETA portal)', '']
        ]
      } },
      { h2: 'What changed for the 2026 return?' },
      { p: 'Three 2026 changes affect most corporate computations for the 2026 year. Check the effective dates against your year, because the second facilitation package took effect mid-year, on 29 July 2026 for most laws, according to KPMG and PwC.' },
      { ul: [
        'Bad debts: Law No. 151 of 2026 reduced the legal recovery period needed before deducting a bad debt from 18 to 12 months from maturity, according to EY and PwC.',
        'Interest: according to PwC, Law No. 151 of 2026 introduced a general debt-to-equity ratio of 2:1 for interest deductibility, with a higher ratio for certain national infrastructure projects; confirm how it applies to your 2026 year.',
        'Health insurance contribution: Law No. 155 of 2026 made the comprehensive health insurance contribution of 0.25% of revenues a deductible cost, effective 3 August 2026, according to KPMG and PwC.',
        'Estimated assessment: the repeal of Article 18 by Law No. 151 of 2026 does not change the 2026 return for companies with books, and the old rules continue for tax periods up to 2027; see [[blog/egypt-law-151-2026-end-of-estimated-assessment/|our guide to Law 151 of 2026]].'
      ] },
      { h2: 'How do you get from the trial balance to the corporate tax return?' },
      { p: 'You get there in a fixed sequence, where each step is reconciled before the next starts. Skipping a reconciliation usually means the return is filed on figures that cannot be defended.' },
      { ol: [
        'Close the ledger: post accruals, prepayments, inventory, depreciation and provisions, and reconcile every bank account, as in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]].',
        'Reconcile the subsidiary ledgers: receivables, payables, inventory and fixed assets agree with the general ledger.',
        'Reconcile the tax accounts: VAT payable to the monthly returns, salary tax to the payroll filings and the annual settlement, withholding tax to the quarterly forms.',
        'Reconcile revenue to the e-invoice and e-receipt portals, and list expenses without an accepted e-document.',
        'Finalise the audited financial statements and post the audit adjustments; the profit before tax in the return must match the audited figure.',
        'Prepare the book-tax bridge: tax depreciation, provisions, non-deductible items, donations, bad debts and interest, as explained in [[blog/egypt-book-tax-adjustments/|book-tax adjustments in Egypt]].',
        'Apply losses carried forward (up to five years, according to PwC and Deloitte) and compute tax at 22.5%.',
        'Deduct credits: advance payments made and amounts withheld from the company under the withholding system, supported by the withholding certificates or portal statements.',
        'Review, sign off with the tax adviser, submit on the ETA portal and pay the balance.'
      ] },
      { h2: 'Which reconciliations does the ETA expect to tie?' },
      { p: 'The ETA now holds electronic data on most of a company’s transactions, so the return is read against that data. These are the reconciliations that should tie before filing:' },
      { table: {
        caption: 'Pre-filing reconciliations for the 2026 corporate return',
        head: ['Return figure', 'Must agree with', 'Common break'],
        rows: [
          ['Revenue', 'Accepted e-invoices and e-receipts for the year, net of credit notes', 'Cancelled or rejected documents still in the ledger; December cut-off'],
          ['Revenue and purchases', 'The twelve monthly VAT returns', 'Late-posted invoices; exempt and zero-rated sales coded wrongly'],
          ['Salaries', 'Payroll system and the annual payroll settlement (form 6)', 'Bonuses paid outside payroll'],
          ['Withholding credits', 'Withholding statements from customers and the ETA portal', 'Credits claimed without supporting forms'],
          ['Deductible costs', 'Supplier e-invoices accepted on the portal', 'Costs from suppliers who did not issue e-invoices']
        ]
      } },
      { p: 'The VAT reconciliation is set out in [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]], the payroll side in [[blog/egypt-payroll-tax-2026/|Egypt payroll tax 2026]], and the e-invoice breaks in [[blog/egypt-eta-einvoicing-odoo-mistakes/|common ETA e-invoicing mistakes in Odoo]].' },
      { h2: 'What should accompany the return?' },
      { p: 'The return is submitted electronically on the ETA portal, and the portal sets out the attachments required for each type of taxpayer. In practice a company should have ready, and normally attach or upload, the following; confirm the current list on the portal:' },
      { ul: [
        'The financial statements for the year and, where the company is subject to audit, the auditor’s report.',
        'The book-tax reconciliation and its supporting schedules.',
        'The schedule of tax depreciation and the fixed asset movements.',
        'The schedule of advance payments and withholding credits claimed.',
        'Related-party transaction information where applicable; Andersen reports that the transfer pricing local file is generally due two months after the return deadline, which would be 30 June 2027 for a calendar-year company.'
      ] },
      { p: 'PwC reports that e-filing is mandatory and that both the taxpayer and the tax adviser must sign off before submission, and that the tax balance is payable on the date the return is submitted after deducting advance payments. Keep the submission receipt and the payment confirmation in the tax file.' },
      { h2: 'What happens if the return is late or wrong?' },
      { p: 'A late or incorrect return exposes the company to penalties under the Unified Tax Procedures Law No. 206 of 2020 and to delay charges on unpaid tax. Since Law No. 7 of 2025, delay charges and additional tax are capped at 100% of the original tax, according to KPMG and EY. More important in practice, a weak return invites inspection and makes the defence harder, because the company’s own figures are the starting point. If an assessment does follow, the objection route is in [[blog/egypt-tax-disputes-objection-appeal/|tax disputes and appeals in Egypt]].' },
      { h2: 'How do you keep the return defensible for an inspection?' },
      { p: 'Keep one indexed tax file for the year, built while preparing the return, not after a notice arrives. The structure in [[blog/egypt-tax-inspection-readiness/|our tax inspection readiness guide]] works for this: trial balance, audited statements, the bridge, each reconciliation above, and the evidence behind each adjustment. A company that can produce this file in a day usually has a short inspection.' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] prepares the reconciliations, the book-tax bridge and the return file with the company and its tax adviser, and our [[services/odoo-erp/|Odoo team]] sets up the ledger so that VAT, payroll and e-invoice reconciliations come out of the system. Statutory audit opinions remain with the company’s licensed external auditor. This guide is general information as of 8 December 2026, not legal or tax advice for a specific case; confirm the deadline, forms and attachments on the ETA portal with your adviser.' }
    ],
    faq: [
      { q: 'When is the 2026 corporate tax return due in Egypt?', a: 'For a 31 December 2026 year end, by 30 April 2027, four months after year end. Companies with other year ends file within four months of their own year end. Confirm on the ETA portal in case of an extension.' },
      { q: 'Can the corporate tax return be filed on paper?', a: 'No. PwC reports that e-filing on the ETA website is mandatory, with sign-off by both the taxpayer and the tax adviser before submission.' },
      { q: 'What is the corporate tax rate in Egypt for 2026?', a: 'The standard rate is 22.5% of taxable profit, according to Deloitte’s 2026 highlights. Certain sectors have different rates, and qualifying small businesses may opt into the simplified regime instead.' },
      { q: 'When is the tax on the return paid?', a: 'The balance, after deducting advance payments and withholding credits, is payable when the return is submitted, according to PwC.' },
      { q: 'When is the transfer pricing local file due?', a: 'Andersen reports that the local file is generally due two months after the corporate return deadline, which would be 30 June 2027 for a calendar-year company with related-party transactions. Confirm the thresholds that apply to you.' }
    ],
    sources: [
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate tax administration (e-filing, sign-off and payment)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'Hapi Journal, ETA: 30 April 2026 is the last date for legal persons’ 2025 returns (22 April 2026)', url: 'https://hapijournal.com/2026/04/22/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%A3%D8%AE%D8%B1-%D9%85%D9%88%D8%B9%D8%AF-%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D9%85-%D8%A7%D9%84%D8%A5%D9%82%D8%B1%D8%A7%D8%B1%D8%A7%D8%AA-%D9%84%D9%84%D8%A3/' },
      { label: 'Andersen in Egypt, “Transfer pricing deadlines in Egypt 2026”', url: 'https://eg.andersen.com/transfer-pricing-deadlines-2026/' },
      { label: 'Deloitte, Egypt Highlights 2026 (PDF)', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate deductions (Law No. 151 of 2026)', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: 'PwC Middle East, “Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026”', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: 'KPMG TaxNewsFlash, “Egypt: New tax laws introduce VAT, income tax, dispute resolution, stamp tax changes” (September 2026)', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/09/egypt-new-tax-laws-introduce-vat-income-tax-dispute-resolution-stamp-tax-changes.html' }
    ]
  },
  ar: {
    slug: 'egypt-corporate-tax-return-2026',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر نموذج إقرار ضريبي بخانات ضريبة المخرجات والمدخلات، مع إبراز صافي الضريبة باللون السماوي.' },
    date: '2026-09-03',
    updated: '2026-12-08',
    title: 'الإقرار الضريبي للشركات عن {lat}2026{/lat}: من ميزان المراجعة إلى الإقرار المقدَّم قبل {lat}30{/lat} أبريل {lat}2027{/lat}',
    metaTitle: 'الإقرار الضريبي للشركات عن {lat}2026{/lat} خطوة بخطوة',
    dek: 'تقدم الشركات ذات السنة المالية التقويمية إقرار ضريبة الدخل عن {lat}2026{/lat} إلكترونيًا حتى {lat}30{/lat} أبريل {lat}2027{/lat}. تسلسل عملي من ميزان المراجعة المقفل إلى الإقرار المقدَّم، والتعديلات التي تمس {lat}2026{/lat}، والملف الذي تحتفظ به خلفه.',
    description: 'إقرار ضريبة الأشخاص الاعتبارية عن {lat}2026{/lat} المستحق في {lat}30{/lat} أبريل {lat}2027{/lat}: التقديم الإلكتروني، وسعر {lat}22.5%{/lat}، وتعديلات {lat}2026{/lat}، والمرفقات، والخطوات من ميزان المراجعة.',
    keywords: [
      'الإقرار الضريبي للشركات 2026',
      'موعد تقديم الإقرار الضريبي 2027',
      'كيفية تقديم إقرار ضريبة الأشخاص الاعتبارية',
      'تقديم الإقرار الضريبي إلكترونيا',
      'من ميزان المراجعة إلى الإقرار الضريبي',
      'سعر ضريبة الشركات 22.5%'
    ],
    about: ['ضريبة الأشخاص الاعتبارية في مصر', 'قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}', 'قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}', 'التقديم الإلكتروني لدى مصلحة الضرائب المصرية {lat}(ETA){/lat}', 'مستندات أسعار التحويل في مصر'],
    answer: 'تقدم الشركة التي تنتهي سنتها المالية في {lat}31{/lat} ديسمبر {lat}2026{/lat} إقرار ضريبة الدخل إلكترونيًا على بوابة مصلحة الضرائب حتى {lat}30{/lat} أبريل {lat}2027{/lat}، أي خلال أربعة أشهر من نهاية السنة، وتسدد رصيد الضريبة عند التقديم بعد خصم الدفعات المقدمة وأرصدة الخصم تحت حساب الضريبة. ويبدأ الإقرار من ميزان المراجعة المقفل والقوائم المراجعة، وتُطبق عليه التسويات الضريبية، ويعتمده كل من الشركة ومستشارها الضريبي.',
    takeaways: [
      'الإقرار مستحق خلال أربعة أشهر من نهاية السنة: {lat}30{/lat} أبريل {lat}2027{/lat} لسنة {lat}2026{/lat} التقويمية، على نمط ما أعلنته المصلحة لإقرارات {lat}2025{/lat} ({lat}30{/lat} أبريل {lat}2026{/lat}).',
      'التقديم الإلكتروني على موقع المصلحة إلزامي، ويعتمد الممول والمستشار الضريبي الإقرار قبل التقديم، وفق {lat}PwC{/lat}.',
      'السعر العام لضريبة الشركات {lat}22.5%{/lat} من الربح الخاضع، ويُسدد الرصيد مع الإقرار بعد الدفعات المقدمة وأرصدة الخصم.',
      'تعديلات تمس {lat}2026{/lat}: مدة الديون المعدومة الأقصر ونسبة القروض إلى حقوق الملكية الجديدة وفق القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat}، وخصم مساهمة التأمين الصحي وفق القانون رقم {lat}155{/lat} لسنة {lat}2026{/lat}.',
      'تأتي مستندات أسعار التحويل بعد الإقرار: الملف المحلي مستحق عادةً بعد شهرين من ميعاد الإقرار، وفق {lat}Andersen{/lat}.',
      'اعمل بالعكس من {lat}30{/lat} أبريل: إقفال بحلول منتصف فبراير، ومراجعة بنهاية مارس، وحساب ومراجعة ضريبية في أبريل.'
    ],
    body: [
      { p: 'إقرار ضريبة الشركات هو المستند الوحيد الذي يجمع السنة كلها: الدفاتر المقفلة، وتسويات المراجعة، والمرتبات، والقيمة المضافة، وأرصدة الخصم تحت حساب الضريبة، والتسويات الضريبية. ومعظم ما يُكتشف لاحقًا في الفحص كان ظاهرًا، وقابلًا للإصلاح، في الأسابيع السابقة على التقديم. يقدم هذا الدليل تسلسلًا عمليًا من ميزان المراجعة إلى الإقرار المقدَّم عن سنة {lat}2026{/lat}، والتعديلات التي تمسها، والملف الواجب الاحتفاظ به، وذلك حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'إقرار ضريبة الأشخاص الاعتبارية في مصر هو الإقرار السنوي الذي يقدمه الشخص الاعتباري لمصلحة الضرائب بالربح الخاضع والضريبة المستحقة وفق قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}، وبإجراءات قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}. وتقديم الإقرار هو كذلك أول بيان لموقف الممول إن فُحصت السنة لاحقًا.' },
      { h2: 'متى يُستحق إقرار ضريبة الشركات عن {lat}2026{/lat} في مصر؟' },
      { p: 'للشركة التي تنتهي سنتها المالية في {lat}31{/lat} ديسمبر {lat}2026{/lat}، يُستحق الإقرار حتى {lat}30{/lat} أبريل {lat}2027{/lat}، أي خلال أربعة أشهر من نهاية السنة. وقد أعلنت المصلحة {lat}30{/lat} أبريل {lat}2026{/lat} موعدًا نهائيًا لإقرارات الأشخاص الاعتبارية عن {lat}2025{/lat}، كما نشرت الصحافة المصرية في أبريل {lat}2026{/lat}، وتصف الملخصات المهنية قاعدة الأشهر الأربعة نفسها. أما الشركات ذات السنة المالية المختلفة فتقدم خلال أربعة أشهر من نهاية سنتها.' },
      { p: 'تأكد من التاريخ على بوابة المصلحة في أبريل {lat}2027{/lat}، بما في ذلك أي مد معلن ومعاملة الميعاد إذا وافق عطلة. ولا تخطط للتقديم في اليوم الأخير: فضغط البوابة ومشكلات التوقيع شائعة في الأسبوع الأخير.' },
      { table: {
        caption: 'العمل بالعكس من الميعاد (شركة سنتها تقويمية، خطة توضيحية)',
        head: ['بحلول', 'المرحلة', 'المسؤول'],
        rows: [
          ['{lat}31{/lat} يناير {lat}2027{/lat}', 'تقديم التسوية السنوية للمرتبات، وإقرار القيمة المضافة لديسمبر، وإقفال دفاتر ديسمبر', 'رئيس الحسابات'],
          ['{lat}15{/lat} فبراير {lat}2027{/lat}', 'إقفال ميزان المراجعة، واعتماد المطابقات، ومسودة القوائم المالية', 'المدير المالي'],
          ['{lat}31{/lat} مارس {lat}2027{/lat}', 'انتهاء المراجعة الخارجية وترحيل تسويات المراجعة', 'المدير المالي مع مراقب الحسابات'],
          ['{lat}15{/lat} أبريل {lat}2027{/lat}', 'مراجعة جسر التسوية الضريبية والإهلاك الضريبي وكشف الأرصدة الدائنة', 'المستشار الضريبي'],
          ['{lat}25{/lat} أبريل {lat}2027{/lat}', 'مراجعة الإقرار واعتماده من الشركة والمستشار، وتقديمه، وسداد الضريبة', 'المدير المالي والمستشار الضريبي'],
          ['{lat}30{/lat} أبريل {lat}2027{/lat}', 'الميعاد القانوني (تأكد على بوابة المصلحة)', '']
        ]
      } },
      { h2: 'ما الذي تغيّر في إقرار {lat}2026{/lat}؟' },
      { p: 'تمس ثلاثة تعديلات في {lat}2026{/lat} معظم حسابات ضريبة الشركات لهذه السنة. راجع تواريخ السريان على سنتك، لأن حزمة التسهيلات الثانية سرت في منتصف السنة، في {lat}29{/lat} يوليو {lat}2026{/lat} لمعظم القوانين، وفق {lat}KPMG{/lat} و{lat}PwC{/lat}.' },
      { ul: [
        'الديون المعدومة: خفّض القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} مدة إجراءات التحصيل القانونية اللازمة قبل خصم الدين المعدوم من {lat}18{/lat} إلى {lat}12{/lat} شهرًا من الاستحقاق، وفق {lat}EY{/lat} و{lat}PwC{/lat}.',
        'الفوائد: وفق {lat}PwC{/lat}، أدخل القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} نسبة عامة للقروض إلى حقوق الملكية قدرها {lat}2{/lat} إلى {lat}1{/lat} لخصم الفوائد، مع نسبة أعلى لبعض مشروعات البنية التحتية القومية؛ تأكد من انطباقها على سنة {lat}2026{/lat} لديك.',
        'مساهمة التأمين الصحي: جعل القانون رقم {lat}155{/lat} لسنة {lat}2026{/lat} مساهمة التأمين الصحي الشامل بنسبة {lat}0.25%{/lat} من الإيرادات تكلفة واجبة الخصم اعتبارًا من {lat}3{/lat} أغسطس {lat}2026{/lat}، وفق {lat}KPMG{/lat} و{lat}PwC{/lat}.',
        'المحاسبة التقديرية: إلغاء المادة {lat}18{/lat} بالقانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} لا يغير إقرار {lat}2026{/lat} للشركات التي تمسك دفاتر، وتستمر القواعد القديمة حتى الفترة الضريبية {lat}2027{/lat}؛ راجع [[blog/egypt-law-151-2026-end-of-estimated-assessment/|دليلنا عن القانون {lat}151{/lat} لسنة {lat}2026{/lat}]].'
      ] },
      { h2: 'كيف تنتقل من ميزان المراجعة إلى إقرار ضريبة الشركات؟' },
      { p: 'تنتقل بتسلسل ثابت، تُطابَق فيه كل خطوة قبل أن تبدأ التالية. وتخطي المطابقة يعني عادةً تقديم الإقرار على أرقام لا يمكن الدفاع عنها.' },
      { ol: [
        'إقفال الدفاتر: ترحيل المستحقات والمقدمات والمخزون والإهلاك والمخصصات، ومطابقة كل حساب بنكي، كما في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]].',
        'مطابقة الدفاتر المساعدة: العملاء والموردون والمخزون والأصول الثابتة مع دفتر الأستاذ العام.',
        'مطابقة الحسابات الضريبية: القيمة المضافة المستحقة مع الإقرارات الشهرية، وضريبة المرتبات مع نماذجها والتسوية السنوية، والخصم تحت حساب الضريبة مع النماذج الربع سنوية.',
        'مطابقة الإيرادات مع بوابتي الفاتورة والإيصال الإلكتروني، وحصر المصروفات التي بلا مستند إلكتروني مقبول.',
        'اعتماد القوائم المالية المراجعة وترحيل تسويات المراجعة؛ فالربح قبل الضريبة في الإقرار يجب أن يطابق الرقم المراجع.',
        'إعداد جسر التسوية الضريبية: الإهلاك الضريبي، والمخصصات، والبنود غير واجبة الخصم، والتبرعات، والديون المعدومة، والفوائد، كما نشرح في [[blog/egypt-book-tax-adjustments/|التسويات الضريبية في مصر]].',
        'استنزال الخسائر المرحلة (لمدة أقصاها خمس سنوات، وفق {lat}PwC{/lat} و{lat}Deloitte{/lat}) وحساب الضريبة بسعر {lat}22.5%{/lat}.',
        'خصم الأرصدة الدائنة: الدفعات المقدمة المسددة، والمبالغ المخصومة من الشركة وفق نظام الخصم تحت حساب الضريبة، مؤيدة بالنماذج أو كشوف البوابة.',
        'المراجعة والاعتماد مع المستشار الضريبي، والتقديم على بوابة المصلحة، وسداد الرصيد.'
      ] },
      { h2: 'ما المطابقات التي تتوقع المصلحة أن تتطابق؟' },
      { p: 'تملك المصلحة الآن بيانات إلكترونية عن معظم معاملات الشركة، فيُقرأ الإقرار في ضوئها. وهذه المطابقات التي يجب أن تتطابق قبل التقديم:' },
      { table: {
        caption: 'مطابقات ما قبل تقديم إقرار الشركات عن {lat}2026{/lat}',
        head: ['رقم الإقرار', 'يجب أن يطابق', 'الخلل الشائع'],
        rows: [
          ['الإيرادات', 'الفواتير والإيصالات الإلكترونية المقبولة عن السنة، بعد الإشعارات الدائنة', 'مستندات ملغاة أو مرفوضة ما زالت في الدفاتر؛ فصل ديسمبر'],
          ['الإيرادات والمشتريات', 'إقرارات القيمة المضافة الاثنا عشر', 'فواتير مُرحَّلة متأخرة؛ مبيعات معفاة أو بسعر صفر مكوّدة خطأً'],
          ['الأجور', 'نظام المرتبات والتسوية السنوية (النموذج {lat}6{/lat})', 'مكافآت صُرفت خارج كشف المرتبات'],
          ['أرصدة الخصم تحت حساب الضريبة', 'كشوف الخصم من العملاء وبوابة المصلحة', 'أرصدة مطالب بها بلا نماذج مؤيدة'],
          ['التكاليف واجبة الخصم', 'فواتير الموردين الإلكترونية المقبولة على البوابة', 'تكاليف من موردين لم يصدروا فواتير إلكترونية']
        ]
      } },
      { p: 'تجد مطابقة القيمة المضافة في [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]]، وجانب المرتبات في [[blog/egypt-payroll-tax-2026/|ضريبة المرتبات في مصر {lat}2026{/lat}]]، وأخطاء الفاتورة الإلكترونية في [[blog/egypt-eta-einvoicing-odoo-mistakes/|الأخطاء الشائعة في ربط {lat}Odoo{/lat} بمنظومة الفاتورة الإلكترونية]].' },
      { h2: 'ما الذي يرافق الإقرار؟' },
      { p: 'يُقدَّم الإقرار إلكترونيًا على بوابة المصلحة، وتحدد البوابة المرفقات المطلوبة لكل نوع من الممولين. وعمليًا ينبغي أن تُعدّ الشركة ما يلي وترفقه أو ترفعه عادةً؛ تأكد من القائمة السارية على البوابة:' },
      { ul: [
        'القوائم المالية للسنة، وتقرير مراقب الحسابات إذا كانت الشركة خاضعة للمراجعة.',
        'جسر التسوية الضريبية وكشوفه المؤيدة.',
        'كشف الإهلاك الضريبي وحركة الأصول الثابتة.',
        'كشف الدفعات المقدمة وأرصدة الخصم المطالب بها.',
        'بيانات معاملات الأطراف ذات العلاقة عند الانطباق؛ وتذكر {lat}Andersen{/lat} أن الملف المحلي لأسعار التحويل مستحق عادةً بعد شهرين من ميعاد الإقرار، أي {lat}30{/lat} يونيو {lat}2027{/lat} للشركة ذات السنة التقويمية.'
      ] },
      { p: 'وتذكر {lat}PwC{/lat} أن التقديم الإلكتروني إلزامي، وأن الممول والمستشار الضريبي يعتمدان الإقرار قبل تقديمه، وأن رصيد الضريبة يُسدَّد في تاريخ تقديم الإقرار بعد خصم الدفعات المقدمة. احتفظ بإيصال التقديم وتأكيد السداد في الملف الضريبي.' },
      { h2: 'ماذا يحدث إذا تأخر الإقرار أو كان خاطئًا؟' },
      { p: 'يعرّض الإقرار المتأخر أو غير الصحيح الشركةَ للعقوبات الواردة في قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}، ولمقابل التأخير على الضريبة غير المسددة. ومنذ القانون رقم {lat}7{/lat} لسنة {lat}2025{/lat} أصبح لمقابل التأخير والضريبة الإضافية حد أقصى قدره {lat}100%{/lat} من أصل الضريبة، وفق {lat}KPMG{/lat} و{lat}EY{/lat}. والأهم عمليًا أن الإقرار الضعيف يستدعي الفحص ويصعّب الدفاع، لأن أرقام الشركة نفسها هي نقطة البداية. وإن صدر نموذج ربط، فمسار الطعن في [[blog/egypt-tax-disputes-objection-appeal/|الطعن الضريبي في مصر]].' },
      { h2: 'كيف تحافظ على قابلية الإقرار للدفاع أمام الفحص؟' },
      { p: 'احتفظ بملف ضريبي واحد مفهرس للسنة، يُبنى أثناء إعداد الإقرار لا بعد وصول الإخطار. والهيكل الوارد في [[blog/egypt-tax-inspection-readiness/|دليل الاستعداد للفحص الضريبي]] يصلح لذلك: ميزان المراجعة، والقوائم المراجعة، والجسر، وكل مطابقة مما سبق، والدليل وراء كل تسوية. والشركة التي تستطيع تقديم هذا الملف في يوم واحد يكون فحصها قصيرًا في الغالب.' },
      { p: 'يعدّ [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] المطابقات وجسر التسوية وملف الإقرار مع الشركة ومستشارها الضريبي، ويضبط [[services/odoo-erp/|فريق {lat}Odoo{/lat} لدينا]] الدفاتر بحيث تخرج مطابقات القيمة المضافة والمرتبات والفاتورة الإلكترونية من النظام. أما رأي المراجعة القانونية فيبقى لمراقب حسابات الشركة المرخّص. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ فتأكد من الميعاد والنماذج والمرفقات على بوابة المصلحة مع مستشارك.' }
    ],
    faq: [
      { q: 'متى يُستحق إقرار ضريبة الشركات عن {lat}2026{/lat} في مصر؟', a: 'للسنة المنتهية في {lat}31{/lat} ديسمبر {lat}2026{/lat}، حتى {lat}30{/lat} أبريل {lat}2027{/lat}، أي خلال أربعة أشهر من نهاية السنة. والشركات ذات السنوات المالية الأخرى تقدم خلال أربعة أشهر من نهاية سنتها. تأكد على بوابة المصلحة تحسبًا لأي مد.' },
      { q: 'هل يمكن تقديم إقرار ضريبة الشركات ورقيًا؟', a: 'لا. تذكر {lat}PwC{/lat} أن التقديم الإلكتروني على موقع المصلحة إلزامي، مع اعتماد الممول والمستشار الضريبي قبل التقديم.' },
      { q: 'ما سعر ضريبة الشركات في مصر لعام {lat}2026{/lat}؟', a: 'السعر العام {lat}22.5%{/lat} من الربح الخاضع، وفق ملخص {lat}Deloitte{/lat} لعام {lat}2026{/lat}. ولبعض القطاعات أسعار مختلفة، ويجوز للمشروعات الصغيرة المستوفية للشروط اختيار النظام المبسط بدلًا من ذلك.' },
      { q: 'متى تُسدَّد الضريبة الواردة في الإقرار؟', a: 'يُسدَّد الرصيد، بعد خصم الدفعات المقدمة وأرصدة الخصم تحت حساب الضريبة، عند تقديم الإقرار، وفق {lat}PwC{/lat}.' },
      { q: 'متى يُستحق الملف المحلي لأسعار التحويل؟', a: 'تذكر {lat}Andersen{/lat} أن الملف المحلي مستحق عادةً بعد شهرين من ميعاد إقرار الشركات، أي {lat}30{/lat} يونيو {lat}2027{/lat} للشركة ذات السنة التقويمية التي لها معاملات مع أطراف ذات علاقة. تأكد من الحدود المنطبقة عليك.' }
    ],
    sources: [
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الإدارة الضريبية للشركات (التقديم الإلكتروني والاعتماد والسداد)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'حابي، الضرائب: {lat}30{/lat} أبريل {lat}2026{/lat} آخر موعد لإقرارات الأشخاص الاعتبارية عن {lat}2025{/lat} ({lat}22{/lat} أبريل {lat}2026{/lat})', url: 'https://hapijournal.com/2026/04/22/%D8%A7%D9%84%D8%B6%D8%B1%D8%A7%D8%A6%D8%A8-%D8%A3%D8%AE%D8%B1-%D9%85%D9%88%D8%B9%D8%AF-%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D9%85-%D8%A7%D9%84%D8%A5%D9%82%D8%B1%D8%A7%D8%B1%D8%A7%D8%AA-%D9%84%D9%84%D8%A3/' },
      { label: '{lat}Andersen{/lat} في مصر، مواعيد أسعار التحويل في مصر {lat}2026{/lat}', url: 'https://eg.andersen.com/transfer-pricing-deadlines-2026/' },
      { label: '{lat}Deloitte{/lat}، ملخص مصر الضريبي {lat}2026{/lat} ({lat}PDF{/lat})', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الخصومات للشركات (القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat})', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: '{lat}PwC{/lat} الشرق الأوسط، الحزمة الثانية من التسهيلات الضريبية في مصر: القوانين من {lat}148{/lat} إلى {lat}155{/lat} لسنة {lat}2026{/lat}', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: '{lat}KPMG TaxNewsFlash{/lat}، قوانين ضريبية جديدة في مصر للقيمة المضافة والدخل وإنهاء المنازعات والدمغة (سبتمبر {lat}2026{/lat})', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/09/egypt-new-tax-laws-introduce-vat-income-tax-dispute-resolution-stamp-tax-changes.html' }
    ]
  }
};
