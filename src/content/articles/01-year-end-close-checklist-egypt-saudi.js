// 01. Year-end close checklist for companies in Egypt and Saudi Arabia: timeline, owners, counts, confirmations, e-invoicing, filing
module.exports = {
  en: {
    slug: 'year-end-close-checklist-egypt-saudi',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a twelve-month timeline closing into a single year-end date, with the year-end date and its filing deadline highlighted in cyan.' },
    date: '2026-11-30',
    title: 'Year-end close checklist for Egypt and Saudi Arabia: from T-60 to filing',
    metaTitle: 'Year-End Close Checklist: Egypt and Saudi Arabia',
    dek: 'A year-end close is not twelve month-end closes in a row. It adds counts, confirmations, e-invoice reconciliations, the auditor and statutory deadlines. Here is the timeline, task by task.',
    description: 'A year-end close checklist for Egypt and Saudi Arabia: a T-60 to filing timeline, owners, stock and cash counts, confirmations, e-invoicing and deadlines.',
    keywords: [
      'year-end close checklist',
      'fiscal year-end closing procedures',
      'year-end closing Egypt',
      'year-end closing Saudi Arabia zakat',
      'year-end close Odoo lock dates',
      'physical inventory count year-end'
    ],
    about: ['Year-end close', 'Zakat, Tax and Customs Authority (ZATCA)', 'Egyptian Tax Authority (ETA)', 'ISA 501 and ISA 505', 'Odoo'],
    answer: 'A year-end close checklist sequences the work from about 60 days before year-end to the filing of the audited accounts and tax returns: plan with the auditor, clean master data, count stock and cash on the year-end date, send confirmations, reconcile every subledger, e-invoice portal and VAT account to the ledger, post adjustments, lock the year in the ERP, then hand a complete file to the auditor.',
    takeaways: [
      'Start at T-60: most year-end problems are visible in October and November, not in January.',
      'The stock count and cash count happen on the year-end date and cannot be redone later.',
      'Reconcile ETA and ZATCA e-invoice data to the ledger for the full year, not only December.',
      'Use a soft lock after your own review and a hard lock only after the auditor signs.',
      'In Saudi Arabia, the zakat or income tax return is due within 120 days of year-end; plan backwards from it.'
    ],
    body: [
      { p: 'Every January we meet the same finance team twice. Once on the first working day, confident that the year is nearly closed, and again in the third week, chasing a stock difference, a bank confirmation that never arrived and an e-invoice total that does not match revenue. None of these problems started in January. They were all visible in the ledger in October.' },
      { p: 'This year-end close checklist is the timeline we use for companies in Egypt and Saudi Arabia, from 60 days before year-end to filing. It covers who does what, when, and what the auditor will look for. The accounting adjustments themselves (accruals, expected credit losses, provisions, end of service) are covered in the companion article on [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries and getting audit-ready]].' },
      { h2: 'What is a year-end close?' },
      { p: 'A year-end close is the set of procedures that finalises a company’s accounting records for a full fiscal year, so that statutory financial statements can be prepared, audited, filed and used as the basis for the corporate income tax or zakat return. It ends with the year locked in the ERP and the auditor’s report signed.' },
      { h2: 'How is a year-end close different from a month-end close?' },
      { p: 'A year-end close repeats the month-end routine and adds work that only happens once a year, with an external party watching. A good [[blog/month-end-close-checklist-odoo/|month-end close checklist in Odoo]] is the foundation: if the first eleven months were closed properly, December is a normal month plus the items below.' },
      { table: {
        caption: 'Month-end close compared with year-end close',
        head: ['Area', 'Month-end close', 'Year-end close'],
        rows: [
          ['Purpose', 'Management accounts and early warning', 'Statutory financial statements, audit opinion, tax or zakat return'],
          ['Physical verification', 'Cash box counts, cycle counts', 'Full stock count and cash count on the year-end date, often observed by the auditor'],
          ['Third-party evidence', 'Bank statements', 'Bank, customer, supplier and legal confirmations requested by the auditor'],
          ['Estimates', 'Routine accruals and depreciation', 'Expected credit losses, inventory write-downs, provisions, end of service, tax'],
          ['Reviewer', 'Finance manager or CFO', 'CFO, board or audit committee, external auditor'],
          ['Lock in Odoo', 'Lock date after review', 'Soft lock after review, hard lock after the audit is signed'],
          ['Deadline', 'Internal (for example working day 5)', 'Statutory filing and tax deadlines']
        ]
      } },
      { p: 'Teams that already automate parts of the monthly routine can see where AI fits, and where it does not, in [[blog/ai-month-end-close-financial-reporting/|our guide to AI in the month-end close and financial reporting]]. The year-end items in the third column still need people on site and professional judgement.' },
      { h2: 'What is the year-end close timeline from T-60 to filing?' },
      { p: 'The year-end close timeline starts about 60 days before year-end and ends when the last statutory return is filed. T is the year-end date. The dates are a planning frame, not a rule; shorten them if your audit is earlier.' },
      { table: {
        caption: 'Year-end close timeline (T = fiscal year-end date)',
        head: ['When', 'Main tasks', 'Owner'],
        rows: [
          ['T-60', 'Agree the close calendar and audit timetable with the auditor; receive the auditor’s request list; issue stock count instructions; clean customer, supplier and product master data; start intercompany balance agreement', 'CFO or finance manager'],
          ['T-45', 'Reconcile e-invoice portal data (ETA or ZATCA) to the ledger year to date; review the fixed asset register physically; clear old goods received not invoiced and open purchase orders', 'Chief accountant'],
          ['T-30', 'Prepare confirmation lists (banks, customers, suppliers, lawyers) for the auditor to send; run a trial count in high-risk locations; review receivables ageing and slow-moving stock', 'Chief accountant, warehouse manager'],
          ['Closing week (T-3 to T+3)', 'Freeze stock movements; full physical count and cash count on the year-end date; record the last delivery note, goods receipt, invoice and cheque numbers for cut-off; obtain year-end bank statements', 'Warehouse manager, treasurer, finance team, auditor observing'],
          ['T+15', 'Post count results; reconcile banks, receivables, payables, inventory and intercompany to the ledger; reconcile e-invoices and VAT for the full year; file the last periodic VAT return', 'Finance team'],
          ['T+30', 'Post year-end adjustments; draft trial balance and financial statements; management review; set the soft lock date', 'Chief accountant, CFO'],
          ['T+45 to T+60', 'Audit fieldwork; answer queries; agree and post audit adjustments; finalise the statements and notes', 'CFO, auditor'],
          ['Filing', 'Approve and sign the statements; file the tax or zakat return and the financial statements by the statutory deadlines; set the hard lock date', 'Board, CFO, tax adviser']
        ]
      } },
      { h2: 'Who owns what in a year-end close?' },
      { p: 'Every year-end task needs one named owner and one named reviewer, written on the close calendar. Shared ownership is how confirmations go unanswered and reconciliations go unsigned.' },
      { ul: [
        'CFO or finance manager: the calendar, the auditor relationship, estimates and the final sign-off.',
        'Chief accountant: reconciliations, adjustments, the trial balance and the supporting schedules.',
        'Warehouse and operations: count preparation, the count itself, cut-off documents and explanations of differences.',
        'Treasury: cash counts, bank confirmations, signatory lists and the bank reconciliations.',
        'Sales and procurement: answers on disputed customer balances, credit notes, supplier statements and contracts.',
        'Tax adviser: the corporate income tax or zakat computation and the filing.',
        'Internal audit, where it exists: independent review of the counts, cut-off testing and the close itself.'
      ] },
      { h2: 'How do you run the physical inventory count and cash count?' },
      { p: 'The stock count and cash count are performed on the year-end date, or as close to it as possible with a documented roll-forward, because they cannot be repeated later. When inventory is material, ISA 501 requires the external auditor to attend the physical count unless that is impracticable, so agree the date and locations with the auditor at T-60.' },
      { ol: [
        'Issue written count instructions: teams of two, counters independent of the storekeeper, pre-numbered count sheets or scanner sessions, and how to treat damaged, consigned and third-party stock.',
        'Stop receipts and deliveries during the count, or segregate them physically and in Odoo.',
        'Count blind (without the system quantity), then recount every difference above a threshold you set in advance.',
        'Record damaged, expired and slow-moving items separately; they feed the net realisable value review.',
        'Count cash in every cash box and safe in the presence of the custodian and a second person; both sign the count sheet.',
        'Post the count adjustments in Odoo with a reference to the signed sheets, and keep the sheets for the auditor.'
      ] },
      { h2: 'Which confirmations and reconciliations does the auditor expect?' },
      { p: 'The auditor expects third-party confirmations for banks and significant balances, and a reconciliation of every subledger to the general ledger at the year-end date. Under ISA 505 the auditor controls the confirmation requests, so your job is to provide accurate lists and addresses early and to chase the counterparties.' },
      { ul: [
        'Banks: every account, including dormant and closed accounts, loans, guarantees and letters of credit.',
        'Customers and suppliers: balances selected by the auditor, with a reconciliation of each reply that does not agree.',
        'Fixed asset register: additions supported by invoices, disposals approved, assets physically verified, the register agreed to cost and accumulated depreciation.',
        'Intercompany: balances and transactions agreed in writing with each related company before T, with differences explained, not netted.',
        'Cut-off: the last goods receipt, delivery note and invoice numbers before and after T, tested against the period in which they were posted.',
        'Payroll, social insurance and withholding tax accounts reconciled to the filed returns.'
      ] },
      { h2: 'How do you reconcile ETA and ZATCA e-invoices and VAT at year-end?' },
      { p: 'At year-end, reconcile the e-invoice data held by the tax authority to the revenue, purchases and VAT accounts in your ledger for the full year. In Egypt, compare the documents on the ETA portal (issued and received, valid, cancelled and rejected) with posted invoices and credit notes. In Saudi Arabia, compare the standard tax invoices cleared and the simplified invoices reported through ZATCA’s FATOORA platform with the ledger.' },
      { p: 'The usual differences are invoices cancelled or rejected on the portal but still posted in the ledger, credit notes issued in the ERP but not submitted, and December invoices submitted in January. Then reconcile the VAT returns filed for the year to the VAT accounts in the general ledger, and explain every difference before the auditor asks. The common configuration errors behind these differences are described in [[blog/egypt-eta-einvoicing-odoo-mistakes/|our article on Egypt ETA e-invoicing mistakes in Odoo]].' },
      { h2: 'How do you lock the fiscal year in Odoo?' },
      { p: 'Lock the year in two steps. After your own review, set the lock date so that no entry can be posted into the closed year by mistake. After the audit is signed and the audit adjustments are posted, set the hard lock date, which Odoo documents as irreversible: it cannot be changed or overridden, regardless of access rights.' },
      { p: 'Restrict who can change lock dates to one or two people, and record every change. The Odoo-specific steps for the earnings of the year, and why no manual entry is needed to close income and expense accounts, are explained in the companion article on [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]].' },
      { h2: 'What are the statutory year-end deadlines in Egypt and Saudi Arabia?' },
      { p: 'The statutory year-end deadlines are the tax or zakat return and, where required, the filing of the financial statements. The table lists only what we verified on an official source; for anything else, confirm the date in force for your fiscal year with your tax adviser.' },
      { table: {
        caption: 'Year-end filing obligations (verified November 2026)',
        head: ['Obligation', 'Country', 'Deadline', 'Source'],
        rows: [
          ['Zakat return and payment', 'Saudi Arabia', 'Within 120 days of the end of the zakat year; if the last day is an official holiday, the next working day', 'ZATCA, Implementing Regulations for Zakat Collection (1445 H), and ZATCA returns calendar'],
          ['Corporate income tax return', 'Saudi Arabia', 'Within 120 days of the end of the tax year', 'ZATCA returns calendar'],
          ['Financial statements filed through the Qawaem platform', 'Saudi Arabia', 'Within six months of the end of the financial year, for all company types', 'Ministry of Commerce'],
          ['Annual corporate income tax return', 'Egypt', 'Within the statutory period after year-end under the Income Tax Law and the Unified Tax Procedures Law; filed electronically', 'Confirm the date announced by the ETA for your fiscal year']
        ]
      } },
      { p: 'For a December year-end in Saudi Arabia, 120 days lands at the end of April, which means the audited statements, or at least a reliable zakat base, must be ready by early April. Plan the audit backwards from that date, not forwards from January. The difference between the two regimes is explained in [[blog/zakat-vs-corporate-income-tax-saudi/|zakat vs corporate income tax in Saudi Arabia]].' },
      { h2: 'What are the most common year-end close mistakes?' },
      { p: 'The most common year-end close mistakes are timing mistakes: work that should have started in October is done in January under pressure. The patterns we see most often:' },
      { ul: [
        'Counting stock a week after year-end with no roll-forward of the movements in between.',
        'Sending confirmation lists late, so replies arrive after the audit opinion is due.',
        'Reconciling e-invoices only for December, leaving earlier cancelled or rejected documents in revenue.',
        'Netting intercompany differences into an expense account instead of explaining them.',
        'Leaving the year open for months, so entries keep arriving after the statements are drafted.',
        'Setting the hard lock before audit adjustments are posted, then having to book them in the next year.',
        'Giving the auditor a trial balance without supporting schedules, which turns fieldwork into a reconstruction exercise.'
      ] },
      { h2: 'What should the auditor receive on day one?' },
      { p: 'The auditor should receive a complete, indexed file on the first day of fieldwork: the final trial balance, a lead schedule for each balance, every reconciliation signed by its preparer and reviewer, the count sheets, confirmation status and the list of adjustments with their support. Auditors scale their testing to [[blog/materiality-isa-320-threshold/|materiality under ISA 320]], so a clean file on the material balances shortens fieldwork the most.' },
      { p: 'At MFT we run this calendar with our clients from T-60, and our [[services/internal-audit/|internal audit service]] tests the count, the cut-off and the reconciliations before the external auditor arrives, so findings are fixed while the year is still open.' }
    ],
    faq: [
      { q: 'When should a company start preparing for year-end close?', a: 'About 60 days before the fiscal year-end. That leaves time to agree the audit timetable, clean master data, reconcile e-invoices year to date and plan the stock count. Starting after year-end turns preventable issues into audit findings.' },
      { q: 'Can the stock count be done before or after the year-end date?', a: 'It can, if the company keeps reliable stock records and documents a roll-forward or roll-back of all movements between the count date and the year-end date. The auditor must agree the approach in advance. A count far from year-end with weak movement records will not give the auditor enough evidence.' },
      { q: 'What is the zakat return deadline in Saudi Arabia?', a: 'ZATCA’s implementing regulations require the zakat return and payment within 120 days of the end of the zakat year, moving to the next working day if the last day is an official holiday. Corporate income tax returns follow the same 120-day period. Check ZATCA’s calendar for the exact date for your fiscal year.' },
      { q: 'What is the difference between a lock date and a hard lock date in Odoo?', a: 'A lock date stops posting into a closed period, but an authorised user can change it or allow an exception. Odoo documents the hard lock date as irreversible, so it should be set only after the audit is signed and all audit adjustments are posted.' },
      { q: 'Do I need to reconcile e-invoices if the ERP sends them automatically?', a: 'Yes. Automatic submission does not guarantee that every document was accepted, that cancellations and rejections were reflected in the ledger, or that credit notes were submitted. A full-year reconciliation between the authority’s data and the ledger is the only way to prove that revenue and VAT agree.' }
    ],
    sources: [
      { label: 'ZATCA, Zakat Declaration and Tax Returns Calendar', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'ZATCA, Implementing Regulations for Zakat Collection 1445 H (2024)', url: 'https://zatca.gov.sa/en/RulesRegulations/Documents/ZAKAT%20COLLECTION.pdf' },
      { label: 'Saudi Ministry of Commerce, news release on filing financial statements through Qawaem', url: 'https://mc.gov.sa/en/mediacenter/News/Pages/16-12-25-01.aspx' },
      { label: 'IAASB, ISA 501, Audit Evidence: Specific Considerations for Selected Items', url: 'https://www.iaasb.org/_flysystem/azure-private/publications/files/A023%202013%20IAASB%20Handbook%20ISA%20501.pdf' },
      { label: 'IAASB, ISA 505, External Confirmations', url: 'https://www.ifac.org/_flysystem/azure-private/publications/files/A024%202013%20IAASB%20Handbook%20ISA%20505.pdf' },
      { label: 'Odoo 18.0 documentation, Year-end closing', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  },
  ar: {
    slug: 'year-end-close-checklist-egypt-saudi',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خطًا زمنيًا لاثني عشر شهرًا ينتهي بتاريخ إقفال واحد، مع إبراز تاريخ نهاية السنة وموعد التقديم باللون السماوي.' },
    date: '2026-11-30',
    title: 'قائمة إقفال السنة المالية في مصر والسعودية: من {lat}T-60{/lat} حتى تقديم الإقرارات',
    metaTitle: 'إقفال السنة المالية: قائمة مراجعة لمصر والسعودية',
    dek: 'إقفال السنة المالية ليس اثني عشر إقفالًا شهريًا متتاليًا. فهو يضيف الجرد الفعلي والمصادقات ومطابقة الفواتير الإلكترونية والمراجع الخارجي والمواعيد النظامية. إليك الجدول الزمني مهمة بمهمة.',
    description: 'قائمة عملية لإقفال السنة المالية في مصر والسعودية: جدول زمني من {lat}T-60{/lat} حتى التقديم، والمسؤوليات، وجرد المخزون والنقدية، والمصادقات، والفاتورة الإلكترونية، والمواعيد النظامية.',
    keywords: [
      'إقفال السنة المالية',
      'خطوات إقفال السنة المالية',
      'قائمة مراجعة الإقفال السنوي',
      'الجرد الفعلي للمخزون في نهاية السنة',
      'موعد تقديم الإقرار الزكوي',
      'إقفال السنة المالية في {lat}Odoo{/lat}'
    ],
    about: ['إقفال السنة المالية', 'هيئة الزكاة والضريبة والجمارك', 'مصلحة الضرائب المصرية', 'معياري المراجعة {lat}ISA 501{/lat} و{lat}ISA 505{/lat}', '{lat}Odoo{/lat}'],
    answer: 'قائمة إقفال السنة المالية ترتّب العمل من نحو {lat}60{/lat} يومًا قبل نهاية السنة حتى تقديم القوائم المراجَعة والإقرارات: التخطيط مع المراجع الخارجي، وتنظيف البيانات الأساسية، وجرد المخزون والنقدية في تاريخ نهاية السنة، وإرسال المصادقات، ومطابقة كل دفتر مساعد وبوابة فواتير إلكترونية وحساب ضريبة قيمة مضافة مع الأستاذ العام، ثم قيود التسوية، وقفل السنة في النظام، وتسليم ملف مكتمل للمراجع.',
    takeaways: [
      'ابدأ عند {lat}T-60{/lat}: معظم مشكلات نهاية السنة تظهر في أكتوبر ونوفمبر، لا في يناير.',
      'جرد المخزون وجرد النقدية يتمّان في تاريخ نهاية السنة ولا يمكن إعادتهما لاحقًا.',
      'طابق بيانات الفواتير الإلكترونية لدى مصلحة الضرائب أو هيئة الزكاة مع الدفاتر عن السنة كاملة، لا عن ديسمبر وحده.',
      'استخدم تاريخ القفل بعد مراجعتك الداخلية، والقفل النهائي فقط بعد توقيع المراجع.',
      'في السعودية يُقدَّم الإقرار الزكوي أو الضريبي خلال {lat}120{/lat} يومًا من نهاية السنة، فخطّط بالعكس من هذا الموعد.'
    ],
    body: [
      { p: 'في كل يناير نلتقي بالفريق المالي نفسه مرتين. الأولى في أول يوم عمل، والجميع واثق أن السنة أوشكت على الإقفال. والثانية في الأسبوع الثالث، والفريق يطارد فرق جرد، ومصادقة بنكية لم تصل، وإجمالي فواتير إلكترونية لا يطابق الإيرادات. لم تبدأ أي من هذه المشكلات في يناير، فقد كانت كلها ظاهرة في الدفاتر منذ أكتوبر.' },
      { p: 'هذه قائمة إقفال السنة المالية التي نعمل بها مع الشركات في مصر والسعودية، من {lat}60{/lat} يومًا قبل نهاية السنة حتى تقديم الإقرارات: من يفعل ماذا، ومتى، وما الذي سيبحث عنه المراجع الخارجي. أما قيود التسوية نفسها (المستحقات، والخسائر الائتمانية المتوقعة، والمخصصات، ومكافأة نهاية الخدمة) فنتناولها في المقال المكمّل عن [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية والاستعداد للمراجعة]].' },
      { h2: 'ما المقصود بإقفال السنة المالية؟' },
      { p: 'إقفال السنة المالية هو مجموعة الإجراءات التي تُنهي السجلات المحاسبية للشركة عن سنة مالية كاملة، حتى يمكن إعداد القوائم المالية النظامية ومراجعتها وإيداعها، واستخدامها أساسًا لإقرار ضريبة الدخل أو الإقرار الزكوي. وينتهي الإقفال بقفل السنة في نظام تخطيط الموارد وتوقيع تقرير المراجع.' },
      { h2: 'ما الفرق بين إقفال السنة المالية والإقفال الشهري؟' },
      { p: 'إقفال السنة المالية يكرر روتين الإقفال الشهري ويضيف إليه أعمالًا لا تحدث إلا مرة في السنة، وبحضور طرف خارجي. وأساس ذلك [[blog/month-end-close-checklist-odoo/|قائمة إقفال شهري منضبطة في {lat}Odoo{/lat}]]: فإذا أُقفلت الأشهر الأحد عشر الأولى كما يجب، يصبح ديسمبر شهرًا عاديًا مضافًا إليه البنود التالية.' },
      { table: {
        caption: 'الإقفال الشهري مقارنة بإقفال السنة المالية',
        head: ['المجال', 'الإقفال الشهري', 'إقفال السنة المالية'],
        rows: [
          ['الغرض', 'تقارير إدارية وإنذار مبكر', 'قوائم مالية نظامية، ورأي المراجع، والإقرار الضريبي أو الزكوي'],
          ['التحقق الفعلي', 'جرد الخزائن والجرد الدوري', 'جرد كامل للمخزون والنقدية في تاريخ نهاية السنة، غالبًا بحضور المراجع'],
          ['أدلة من الغير', 'كشوف الحسابات البنكية', 'مصادقات البنوك والعملاء والموردين والمستشار القانوني بطلب من المراجع'],
          ['التقديرات', 'مستحقات وإهلاك روتيني', 'الخسائر الائتمانية المتوقعة، وتخفيض المخزون، والمخصصات، ونهاية الخدمة، والضريبة'],
          ['المراجِع', 'المدير المالي', 'المدير المالي، ومجلس الإدارة أو لجنة المراجعة، والمراجع الخارجي'],
          ['القفل في {lat}Odoo{/lat}', 'تاريخ قفل بعد المراجعة', 'قفل مبدئي بعد المراجعة، وقفل نهائي بعد توقيع تقرير المراجعة'],
          ['الموعد', 'داخلي (مثل يوم العمل الخامس)', 'مواعيد الإيداع والإقرارات النظامية']
        ]
      } },
      { p: 'والفرق التي بدأت أتمتة أجزاء من الروتين الشهري يمكنها أن ترى أين يفيد الذكاء الاصطناعي وأين لا يفيد في [[blog/ai-month-end-close-financial-reporting/|دليلنا للذكاء الاصطناعي في الإقفال الشهري والتقارير المالية]]. أما بنود العمود الثالث فما زالت تحتاج إلى حضور ميداني وحكم مهني.' },
      { h2: 'ما الجدول الزمني لإقفال السنة المالية من {lat}T-60{/lat} حتى التقديم؟' },
      { p: 'يبدأ الجدول الزمني لإقفال السنة المالية قبل نهاية السنة بنحو {lat}60{/lat} يومًا وينتهي بتقديم آخر إقرار نظامي. الرمز {lat}T{/lat} هو تاريخ نهاية السنة. التواريخ إطار للتخطيط لا قاعدة ملزمة، فاختصرها إذا كانت مراجعتك أبكر.' },
      { table: {
        caption: 'الجدول الزمني لإقفال السنة المالية ({lat}T{/lat} = تاريخ نهاية السنة)',
        head: ['التوقيت', 'المهام الرئيسية', 'المسؤول'],
        rows: [
          ['{lat}T-60{/lat}', 'الاتفاق مع المراجع على جدول الإقفال والمراجعة؛ استلام قائمة طلباته؛ إصدار تعليمات الجرد؛ تنظيف بيانات العملاء والموردين والأصناف؛ بدء مطابقة أرصدة الشركات الشقيقة', 'المدير المالي'],
          ['{lat}T-45{/lat}', 'مطابقة بيانات بوابة الفواتير الإلكترونية مع الدفاتر منذ بداية السنة؛ الفحص الفعلي لسجل الأصول الثابتة؛ تصفية البضاعة المستلمة غير المفوترة وأوامر الشراء المفتوحة القديمة', 'رئيس الحسابات'],
          ['{lat}T-30{/lat}', 'إعداد قوائم المصادقات (البنوك والعملاء والموردون والمحامون) ليرسلها المراجع؛ جرد تجريبي في المواقع عالية المخاطر؛ مراجعة أعمار المدينين والمخزون الراكد', 'رئيس الحسابات ومدير المخازن'],
          ['أسبوع الإقفال ({lat}T-3{/lat} إلى {lat}T+3{/lat})', 'تجميد حركة المخزون؛ جرد كامل للمخزون والنقدية في تاريخ نهاية السنة؛ تسجيل أرقام آخر إذن صرف وإذن استلام وفاتورة وشيك لاختبار الفصل الدوري؛ الحصول على كشوف البنوك في نهاية السنة', 'مدير المخازن وأمين الخزينة والفريق المالي، بحضور المراجع'],
          ['{lat}T+15{/lat}', 'ترحيل نتائج الجرد؛ مطابقة البنوك والمدينين والدائنين والمخزون والشركات الشقيقة مع الأستاذ العام؛ مطابقة الفواتير الإلكترونية وضريبة القيمة المضافة عن السنة كاملة؛ تقديم آخر إقرار دوري للقيمة المضافة', 'الفريق المالي'],
          ['{lat}T+30{/lat}', 'ترحيل قيود التسوية؛ إعداد ميزان المراجعة ومسودة القوائم المالية؛ مراجعة الإدارة؛ ضبط تاريخ القفل المبدئي', 'رئيس الحسابات والمدير المالي'],
          ['{lat}T+45{/lat} إلى {lat}T+60{/lat}', 'العمل الميداني للمراجعة؛ الرد على الاستفسارات؛ الاتفاق على تسويات المراجع وترحيلها؛ اعتماد القوائم والإيضاحات', 'المدير المالي والمراجع الخارجي'],
          ['التقديم', 'اعتماد القوائم وتوقيعها؛ تقديم الإقرار الضريبي أو الزكوي وإيداع القوائم في المواعيد النظامية؛ ضبط تاريخ القفل النهائي', 'مجلس الإدارة والمدير المالي والمستشار الضريبي']
        ]
      } },
      { h2: 'من المسؤول عن كل مهمة في إقفال السنة؟' },
      { p: 'كل مهمة في إقفال السنة تحتاج إلى مسؤول واحد مسمّى ومراجِع واحد مسمّى، مكتوبين في جدول الإقفال. فالمسؤولية المشتركة هي الطريق المعتاد إلى مصادقات بلا رد ومطابقات بلا توقيع.' },
      { ul: [
        'المدير المالي: جدول الإقفال، والعلاقة مع المراجع، والتقديرات، والاعتماد النهائي.',
        'رئيس الحسابات: المطابقات، وقيود التسوية، وميزان المراجعة، والكشوف المؤيدة.',
        'المخازن والعمليات: التحضير للجرد، والجرد نفسه، ومستندات الفصل الدوري، وتفسير الفروق.',
        'الخزينة: جرد النقدية، ومصادقات البنوك، وقوائم المفوضين بالتوقيع، والتسويات البنكية.',
        'المبيعات والمشتريات: الردود على أرصدة العملاء المتنازع عليها، والإشعارات الدائنة، وكشوف الموردين، والعقود.',
        'المستشار الضريبي: حساب ضريبة الدخل أو الوعاء الزكوي والتقديم.',
        'المراجعة الداخلية إن وجدت: فحص مستقل للجرد واختبار الفصل الدوري ومراجعة الإقفال نفسه.'
      ] },
      { h2: 'كيف يُنفَّذ الجرد الفعلي للمخزون وجرد النقدية؟' },
      { p: 'يُنفَّذ جرد المخزون وجرد النقدية في تاريخ نهاية السنة، أو في أقرب تاريخ ممكن مع تسوية موثقة للحركات بينهما، لأنهما لا يمكن تكرارهما لاحقًا. وعندما يكون المخزون جوهريًا، يُلزم معيار المراجعة {lat}ISA 501{/lat} المراجع الخارجي بحضور الجرد الفعلي ما لم يكن ذلك غير عملي، فاتفق معه على التاريخ والمواقع عند {lat}T-60{/lat}.' },
      { ol: [
        'أصدر تعليمات جرد مكتوبة: فرق من شخصين، وعدّادون مستقلون عن أمين المخزن، وقوائم جرد مرقمة مسبقًا أو جلسات مسح ضوئي، وطريقة معالجة التالف والبضاعة لدى الغير أو للغير.',
        'أوقف الاستلام والصرف أثناء الجرد، أو افصلهما فعليًا وفي {lat}Odoo{/lat}.',
        'اجرد دون معرفة الكمية الدفترية، ثم أعد عدّ كل فرق يتجاوز حدًا تحدده مسبقًا.',
        'سجّل الأصناف التالفة والمنتهية والراكدة منفصلة، فهي مدخل لمراجعة صافي القيمة البيعية.',
        'اجرد النقدية في كل خزينة بحضور أمينها وشخص ثانٍ، ويوقّع الاثنان محضر الجرد.',
        'رحّل تسويات الجرد في {lat}Odoo{/lat} مع الإشارة إلى المحاضر الموقعة، واحتفظ بها للمراجع.'
      ] },
      { h2: 'ما المصادقات والمطابقات التي يتوقعها المراجع الخارجي؟' },
      { p: 'يتوقع المراجع مصادقات من الغير للبنوك والأرصدة المهمة، ومطابقة كل دفتر مساعد مع الأستاذ العام في تاريخ نهاية السنة. ووفق معيار {lat}ISA 505{/lat} يتحكم المراجع في إرسال طلبات المصادقة، فمهمتك تقديم قوائم وعناوين دقيقة مبكرًا ومتابعة الأطراف حتى ترد.' },
      { ul: [
        'البنوك: كل الحسابات بما فيها الخاملة والمغلقة، والقروض، وخطابات الضمان، والاعتمادات المستندية.',
        'العملاء والموردون: الأرصدة التي يختارها المراجع، مع تسوية كل رد لا يتطابق.',
        'سجل الأصول الثابتة: إضافات مؤيدة بفواتير، واستبعادات معتمدة، وأصول مفحوصة فعليًا، والسجل مطابق للتكلفة ومجمع الإهلاك.',
        'الشركات الشقيقة: أرصدة ومعاملات متفق عليها كتابيًا مع كل شركة قبل نهاية السنة، والفروق مفسَّرة لا مُقاصّة.',
        'الفصل الدوري: آخر أرقام أذون الاستلام والصرف والفواتير قبل نهاية السنة وبعدها، مختبرة مقابل الفترة التي رُحّلت فيها.',
        'حسابات الرواتب والتأمينات الاجتماعية وضريبة الخصم مطابقة مع الإقرارات المقدمة.'
      ] },
      { h2: 'كيف تطابق الفواتير الإلكترونية وضريبة القيمة المضافة في نهاية السنة؟' },
      { p: 'في نهاية السنة طابق بيانات الفواتير الإلكترونية المسجلة لدى الجهة الضريبية مع حسابات الإيرادات والمشتريات وضريبة القيمة المضافة في دفاترك عن السنة كاملة. في مصر، قارن المستندات على منظومة مصلحة الضرائب (الصادرة والواردة، والصحيحة والملغاة والمرفوضة) بالفواتير والإشعارات المرحّلة. وفي السعودية، قارن الفواتير الضريبية المعتمدة والفواتير المبسطة المبلَّغ عنها عبر منصة {lat}FATOORA{/lat} لدى هيئة الزكاة والضريبة والجمارك بالدفاتر.' },
      { p: 'وأكثر الفروق شيوعًا: فواتير ملغاة أو مرفوضة على المنظومة ما زالت مرحّلة في الدفاتر، وإشعارات دائنة صدرت في النظام ولم تُرسل، وفواتير ديسمبر التي أُرسلت في يناير. بعد ذلك طابق إقرارات القيمة المضافة المقدمة عن السنة مع حسابات الضريبة في الأستاذ العام، وفسّر كل فرق قبل أن يسأل المراجع. والأخطاء الإعدادية التي تقف وراء هذه الفروق شرحناها في [[blog/egypt-eta-einvoicing-odoo-mistakes/|مقالنا عن أخطاء الفاتورة الإلكترونية المصرية في {lat}Odoo{/lat}]].' },
      { h2: 'كيف تقفل السنة المالية في {lat}Odoo{/lat}؟' },
      { p: 'اقفل السنة على خطوتين. بعد مراجعتك الداخلية اضبط تاريخ القفل حتى لا يُرحَّل أي قيد إلى السنة المقفلة بالخطأ. وبعد توقيع تقرير المراجعة وترحيل تسويات المراجع اضبط تاريخ القفل النهائي ({lat}Hard lock date{/lat})، الذي توثّقه {lat}Odoo{/lat} بأنه نهائي لا يمكن تغييره أو تجاوزه أيًا كانت الصلاحيات.' },
      { p: 'اقصر صلاحية تغيير تواريخ القفل على شخص أو اثنين، وسجّل كل تغيير. أما معالجة أرباح السنة في {lat}Odoo{/lat}، ولماذا لا تحتاج إلى قيد يدوي لإقفال حسابات الإيرادات والمصروفات، فنشرحها في المقال المكمّل عن [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية]].' },
      { h2: 'ما المواعيد النظامية لنهاية السنة في مصر والسعودية؟' },
      { p: 'المواعيد النظامية لنهاية السنة هي موعد الإقرار الضريبي أو الزكوي، وموعد إيداع القوائم المالية حيث يكون مطلوبًا. لا يعرض الجدول إلا ما تحققنا منه من مصدر رسمي، وما عداه تأكد من الموعد الساري لسنتك المالية مع مستشارك الضريبي.' },
      { table: {
        caption: 'التزامات التقديم في نهاية السنة (تم التحقق في نوفمبر {lat}2026{/lat})',
        head: ['الالتزام', 'الدولة', 'الموعد', 'المصدر'],
        rows: [
          ['تقديم الإقرار الزكوي وسداد الزكاة', 'السعودية', 'خلال {lat}120{/lat} يومًا من نهاية السنة الزكوية، وإذا وافق آخر يوم عطلة رسمية فأول يوم عمل بعدها', 'هيئة الزكاة والضريبة والجمارك، اللائحة التنفيذية لجباية الزكاة ({lat}1445{/lat} هـ)، وتقويم الإقرارات'],
          ['إقرار ضريبة الدخل على الشركات', 'السعودية', 'خلال {lat}120{/lat} يومًا من نهاية السنة الضريبية', 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات'],
          ['إيداع القوائم المالية عبر منصة «قوائم»', 'السعودية', 'خلال ستة أشهر من نهاية السنة المالية، لجميع أنواع الشركات', 'وزارة التجارة'],
          ['الإقرار السنوي لضريبة الدخل على الأشخاص الاعتبارية', 'مصر', 'خلال المدة النظامية بعد نهاية السنة وفق قانون الضريبة على الدخل وقانون الإجراءات الضريبية الموحد، إلكترونيًا', 'تأكد من الموعد الذي تعلنه مصلحة الضرائب لسنتك المالية']
        ]
      } },
      { p: 'لشركة سعودية تنتهي سنتها في ديسمبر، تنتهي مهلة {lat}120{/lat} يومًا في أواخر أبريل، أي أن القوائم المراجَعة، أو على الأقل وعاءً زكويًا موثوقًا، يجب أن تكون جاهزة في أوائل أبريل. خطّط للمراجعة بالعكس من هذا الموعد، لا إلى الأمام من يناير. والفرق بين النظامين نشرحه في [[blog/zakat-vs-corporate-income-tax-saudi/|الزكاة وضريبة الدخل على الشركات في السعودية]].' },
      { h2: 'ما أكثر أخطاء إقفال السنة المالية شيوعًا؟' },
      { p: 'أكثر أخطاء إقفال السنة المالية شيوعًا أخطاء توقيت: عمل كان يجب أن يبدأ في أكتوبر يُنجز في يناير تحت الضغط. والأنماط التي نراها أكثر من غيرها:' },
      { ul: [
        'جرد المخزون بعد نهاية السنة بأسبوع دون تسوية الحركات التي وقعت بينهما.',
        'إرسال قوائم المصادقات متأخرة، فتصل الردود بعد موعد رأي المراجع.',
        'مطابقة الفواتير الإلكترونية عن ديسمبر وحده، فتبقى مستندات ملغاة أو مرفوضة من أشهر سابقة ضمن الإيرادات.',
        'تحميل فروق الشركات الشقيقة على حساب مصروفات بدلًا من تفسيرها.',
        'ترك السنة مفتوحة شهورًا، فتستمر القيود في الوصول بعد إعداد مسودة القوائم.',
        'ضبط القفل النهائي قبل ترحيل تسويات المراجع، ثم الاضطرار إلى قيدها في السنة التالية.',
        'تسليم المراجع ميزان مراجعة بلا كشوف مؤيدة، فيتحول العمل الميداني إلى إعادة بناء للحسابات.'
      ] },
      { h2: 'ماذا يجب أن يستلم المراجع في اليوم الأول؟' },
      { p: 'يجب أن يستلم المراجع في أول يوم من العمل الميداني ملفًا مكتملًا ومفهرسًا: ميزان المراجعة النهائي، وكشفًا رئيسيًا لكل رصيد، وكل مطابقة موقعة من معدّها ومراجعها، ومحاضر الجرد، وحالة المصادقات، وقائمة قيود التسوية بمستنداتها. والمراجع يحدد حجم اختباراته وفق [[blog/materiality-isa-320-threshold/|الأهمية النسبية بمعيار {lat}ISA 320{/lat}]]، لذا فإن ملفًا نظيفًا للأرصدة الجوهرية هو أكثر ما يختصر العمل الميداني.' },
      { p: 'في {lat}MFT{/lat} نبدأ هذا الجدول مع عملائنا من {lat}T-60{/lat}، وتختبر [[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا الجرد والفصل الدوري والمطابقات قبل وصول المراجع الخارجي، فتُعالَج الملاحظات والسنة ما زالت مفتوحة.' }
    ],
    faq: [
      { q: 'متى تبدأ الشركة الاستعداد لإقفال السنة المالية؟', a: 'قبل نهاية السنة المالية بنحو {lat}60{/lat} يومًا. هذا يترك وقتًا للاتفاق على جدول المراجعة، وتنظيف البيانات الأساسية، ومطابقة الفواتير الإلكترونية منذ بداية السنة، والتخطيط للجرد. أما البدء بعد نهاية السنة فيحوّل مشكلات كان يمكن تفاديها إلى ملاحظات مراجعة.' },
      { q: 'هل يجوز إجراء الجرد قبل تاريخ نهاية السنة أو بعده؟', a: 'يجوز إذا كانت سجلات المخزون موثوقة ووُثّقت تسوية كل الحركات بين تاريخ الجرد وتاريخ نهاية السنة. ويجب أن يوافق المراجع على الطريقة مسبقًا. أما جرد بعيد عن نهاية السنة مع سجلات حركة ضعيفة فلن يمنح المراجع أدلة كافية.' },
      { q: 'ما آخر موعد لتقديم الإقرار الزكوي في السعودية؟', a: 'تشترط اللائحة التنفيذية لجباية الزكاة تقديم الإقرار وسداد الزكاة خلال {lat}120{/lat} يومًا من نهاية السنة الزكوية، وينتقل الموعد إلى أول يوم عمل إذا وافق آخر يوم عطلة رسمية. وتتبع إقرارات ضريبة الدخل على الشركات المهلة نفسها. راجع تقويم الهيئة للتاريخ الدقيق لسنتك المالية.' },
      { q: 'ما الفرق بين تاريخ القفل وتاريخ القفل النهائي في {lat}Odoo{/lat}؟', a: 'تاريخ القفل يمنع الترحيل إلى فترة مقفلة، لكن يمكن لمستخدم مخوَّل تغييره أو السماح باستثناء. أما تاريخ القفل النهائي فتوثّقه {lat}Odoo{/lat} بأنه غير قابل للتراجع، لذا لا يُضبط إلا بعد توقيع تقرير المراجعة وترحيل كل تسويات المراجع.' },
      { q: 'هل أحتاج إلى مطابقة الفواتير الإلكترونية إذا كان النظام يرسلها تلقائيًا؟', a: 'نعم. الإرسال التلقائي لا يضمن قبول كل مستند، ولا انعكاس الإلغاء والرفض في الدفاتر، ولا إرسال الإشعارات الدائنة. والمطابقة السنوية الكاملة بين بيانات الجهة الضريبية والدفاتر هي الطريقة الوحيدة لإثبات اتفاق الإيرادات وضريبة القيمة المضافة.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات الزكوية والضريبية {lat}(Zakat Declaration and Tax Returns Calendar){/lat}', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، اللائحة التنفيذية لجباية الزكاة {lat}1445{/lat} هـ ({lat}2024{/lat})', url: 'https://zatca.gov.sa/en/RulesRegulations/Documents/ZAKAT%20COLLECTION.pdf' },
      { label: 'وزارة التجارة السعودية، خبر عن إيداع القوائم المالية عبر منصة «قوائم»', url: 'https://mc.gov.sa/en/mediacenter/News/Pages/16-12-25-01.aspx' },
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، معيار {lat}ISA 501{/lat}', url: 'https://www.iaasb.org/_flysystem/azure-private/publications/files/A023%202013%20IAASB%20Handbook%20ISA%20501.pdf' },
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، معيار {lat}ISA 505{/lat} للمصادقات الخارجية', url: 'https://www.ifac.org/_flysystem/azure-private/publications/files/A024%202013%20IAASB%20Handbook%20ISA%20505.pdf' },
      { label: 'وثائق {lat}Odoo 18.0{/lat}، إقفال نهاية السنة {lat}(Year-end closing){/lat}', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  }
};
