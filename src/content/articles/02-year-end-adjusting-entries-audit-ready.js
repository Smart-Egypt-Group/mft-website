// 02. Year-end adjusting entries and getting audit-ready: what each adjustment is, the evidence, the common mistake, and closing in Odoo
module.exports = {
  en: {
    slug: 'year-end-adjusting-entries-audit-ready',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a trial balance with a column of adjusting entries beside it, with the adjustments column highlighted in cyan.' },
    date: '2026-11-30',
    title: 'Year-end adjusting entries: a practical guide to getting audit-ready',
    metaTitle: 'Year-End Adjusting Entries: Get Audit-Ready',
    dek: 'Most audit adjustments are not errors in posting. They are year-end estimates that were made late, without evidence, or not at all. Here is each adjustment, its standard, the evidence and the usual mistake.',
    description: 'Year-end adjusting entries explained: accruals, cut-off, inventory, credit losses, provisions, end of service, tax and FX, with the evidence, PBC list and Odoo steps.',
    keywords: [
      'year-end adjusting entries',
      'adjusting entries examples',
      'audit-ready financial statements',
      'PBC list for external audit',
      'expected credit loss simplified approach',
      'year-end closing in Odoo'
    ],
    about: ['Adjusting entries', 'IFRS 9 Financial Instruments', 'IAS 37 Provisions, Contingent Liabilities and Contingent Assets', 'Egyptian Accounting Standards', 'Odoo'],
    answer: 'Year-end adjusting entries are the journal entries posted after the books are closed for normal transactions, so that the financial statements reflect the accrual basis and the required estimates: accruals and prepayments, revenue cut-off, inventory write-downs, expected credit losses, depreciation and impairment, provisions, end-of-service obligations, current and deferred tax, and foreign currency revaluation. Each needs a calculation and evidence the auditor can test.',
    takeaways: [
      'Every adjusting entry needs three things: a method, a calculation and evidence.',
      'Estimates (credit losses, inventory write-downs, provisions, end of service) cause most audit adjustments.',
      'Prepare the PBC list before fieldwork, not in response to it.',
      'Odoo needs no entry to close income and expense accounts; only the appropriation of the year’s result, which depends on the version.',
      'Post audit adjustments before the hard lock, never in the following year.'
    ],
    body: [
      { p: 'When we review audit adjustment schedules, the pattern is consistent. Very few adjustments come from wrong postings. Most come from estimates: a credit loss allowance that was never recalculated, obsolete stock still at cost, an end-of-service liability rolled forward from last year, a lawsuit nobody told finance about. Each of them was predictable.' },
      { p: 'This guide covers year-end adjusting entries one by one: what each is, the standard behind it, the evidence the auditor expects and the mistake we see most. The timeline, counts, confirmations and filing deadlines are in the companion [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist for Egypt and Saudi Arabia]].' },
      { h2: 'What are year-end adjusting entries?' },
      { p: 'Year-end adjusting entries are journal entries posted at the end of the fiscal year to record revenue and expenses in the period they belong to and to bring assets and liabilities to the amounts the accounting framework requires. They do not record new transactions; they correct timing and apply estimates.' },
      { p: 'In Egypt, companies apply the Egyptian Accounting Standards (EAS), issued by ministerial decision and close to IFRS but not identical. In Saudi Arabia, the Companies Law requires financial statements prepared under the accounting standards adopted in the Kingdom. Where we cite an IFRS below, check the corresponding EAS for local differences.' },
      { h2: 'How does the year-end adjustment process differ from month-end?' },
      { p: 'At month-end you post routine accruals, deferrals and depreciation, as in our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]]. At year-end you also revisit every estimate with fresh data, document the method for the auditor, and consider events after the reporting date. If AI tools already draft parts of your monthly entries, [[blog/ai-month-end-close-financial-reporting/|our guide to AI in the month-end close]] explains why the year-end estimates still need a named human approver.' },
      { h2: 'Which adjusting entries are needed at year-end?' },
      { p: 'The adjusting entries needed at year-end fall into ten groups. The table gives the standard, the evidence the auditor expects and the mistake we see most often.' },
      { table: {
        caption: 'Year-end adjusting entries: standard, evidence and common mistake',
        head: ['Adjustment', 'Standard', 'Evidence the auditor expects', 'Common mistake'],
        rows: [
          ['Accruals and prepayments', 'Accrual basis (IAS 1 and the corresponding EAS)', 'Contracts, invoices received after year-end, goods received not invoiced report, prepayment schedule', 'Accruing from budget instead of actual services received; prepayments never released'],
          ['Revenue cut-off', 'IFRS 15 / EAS 48', 'Delivery notes and acceptance around year-end, credit notes issued after year-end', 'Invoices dated December for goods delivered in January; returns after year-end ignored'],
          ['Inventory at net realisable value', 'IAS 2 and the corresponding EAS', 'Count notes on damaged and slow items, selling prices after year-end, ageing report', 'Slow-moving stock left at cost because nobody ran the ageing'],
          ['Expected credit loss on receivables', 'IFRS 9 / EAS 47', 'Ageing, historical loss rates, forward-looking adjustment, receipts after year-end', 'A fixed percentage carried from last year with no data behind it'],
          ['Depreciation and impairment', 'IAS 16, IAS 36 and the corresponding EAS', 'Asset register, useful life review, impairment indicators assessment', 'Fully depreciated assets still in use with no useful life review; idle assets ignored'],
          ['Provisions and contingencies', 'IAS 37 and the corresponding EAS', 'Lawyers’ confirmations, claims, warranty history, board minutes', 'Provisions without a present obligation, or disclosed contingencies that should be provided'],
          ['End-of-service and employee benefits', 'IAS 19; Saudi Labour Law', 'Employee data, actuarial report or documented calculation, reconciliation of movements', 'Liability rolled forward without updated salaries and service years'],
          ['Current and deferred tax', 'IAS 12 and the corresponding EAS', 'Tax computation, prior assessments, temporary differences schedule', 'Current tax booked as last year’s amount; no deferred tax review'],
          ['Foreign currency revaluation', 'IAS 21 and the corresponding EAS', 'Closing rates from an official source, list of monetary items', 'Revaluing non-monetary items such as inventory or advances for goods'],
          ['Events after the reporting date', 'IAS 10 and the corresponding EAS', 'Minutes, post year-end receipts and payments, legal updates to the signing date', 'Ignoring a major customer default or settlement known before signing']
        ]
      } },
      { h3: 'Accruals, prepayments and revenue cut-off' },
      { p: 'Accrue expenses for goods and services received by year-end and not yet billed, using the invoices received in the first weeks of the new year as evidence. Release prepayments for the part consumed. For revenue, test the last deliveries before year-end and the first after it against the date of transfer of control, and record credit notes issued after year-end that relate to the old year.' },
      { h3: 'Inventory write-down to net realisable value' },
      { p: 'Inventory is measured at the lower of cost and net realisable value, so items that will sell below cost, or not at all, must be written down. Use the damaged and slow-moving notes from the count, recent selling prices and the ageing report, and document the rule you applied by category. Valuation method issues in Odoo are covered in [[blog/odoo-inventory-valuation-fifo-avco/|our article on FIFO and AVCO in Odoo]].' },
      { h3: 'Expected credit loss on receivables' },
      { p: 'Under IFRS 9 paragraph 5.5.15, an entity must measure the loss allowance at lifetime expected credit losses for trade receivables and contract assets without a significant financing component: the simplified approach. A provision matrix, with loss rates by ageing band based on historical experience and adjusted for forward-looking information, is a permitted practical expedient.' },
      { p: 'In Egypt, EAS 47 Financial Instruments is the corresponding standard, and the Financial Regulatory Authority lists an amendment issued by Prime Ministerial Decision 4575 of 2023 adding optional exceptions on credit risk and expected credit loss measurement. Check whether it applies to your instruments.' },
      { h3: 'Depreciation and impairment review' },
      { p: 'Confirm depreciation is posted to year-end, then review useful lives and residual values, which must be reviewed at least at each year-end. Look for impairment indicators: idle assets, damage, a loss-making cash-generating unit, a market value well below carrying amount. Document the assessment even when the answer is no impairment.' },
      { h3: 'Provisions and contingencies' },
      { p: 'IAS 37 requires a provision when there is a present obligation from a past event, an outflow is probable and the amount can be estimated reliably. If the outflow is only possible, disclose a contingent liability; if remote, do nothing. The evidence is the lawyers’ confirmation letters, claims correspondence and board minutes, so ask legal and management for a written list of disputes before year-end.' },
      { h3: 'End-of-service and employee benefits' },
      { p: 'In Saudi Arabia, Article 84 of the Labour Law sets the end-of-service award at half a month’s wage for each of the first five years and one month’s wage for each following year, based on the last wage, with part years pro rata; entitlement on resignation is reduced. Under IAS 19 this is a defined benefit obligation, measured with the projected unit credit method, often by an actuary. Update salaries, service years and leavers before you calculate.' },
      { h3: 'Current and deferred tax, and foreign currency revaluation' },
      { p: 'Book current tax or zakat from the year’s computation, not last year’s figure, and review temporary differences for deferred tax. Zakat and income tax follow different bases; see [[blog/zakat-vs-corporate-income-tax-saudi/|zakat vs corporate income tax in Saudi Arabia]]. Under IAS 21, retranslate foreign currency monetary items (cash, receivables, payables, loans) at the closing rate; non-monetary items such as inventory and advances for goods stay at historical rates.' },
      { h2: 'What is a PBC list and what does it contain?' },
      { p: 'A PBC (prepared by client) list is the auditor’s list of schedules and documents the company must prepare before fieldwork. Build it at T-60 from last year’s request and this year’s changes, assign each item an owner and a date, and track it like a project.' },
      { ul: [
        'Final trial balance and lead schedules mapped to the financial statement lines.',
        'Bank reconciliations with statements and confirmation status.',
        'Receivable and payable ageing agreed to the ledger, with the credit loss calculation.',
        'Inventory count sheets, valuation report, slow-moving and net realisable value analysis.',
        'Fixed asset register with additions, disposals, depreciation and impairment assessment.',
        'Accruals, prepayments and provisions schedules with supporting documents.',
        'End-of-service calculation or actuarial report, payroll reconciliation.',
        'Tax and zakat computations, VAT reconciliation, e-invoice reconciliation.',
        'Intercompany confirmations, related party list, board and shareholder minutes, new contracts.',
        'List of all adjusting entries with preparer, reviewer and evidence reference.'
      ] },
      { p: 'Auditors scale their work to [[blog/materiality-isa-320-threshold/|materiality under ISA 320]], so put the most effort into the schedules behind the material balances.' },
      { h2: 'How do you do the year-end closing in Odoo?' },
      { p: 'Year-end closing in Odoo does not need a closing entry to transfer income and expense accounts to equity. Odoo computes the profit or loss of each fiscal year from the accounts’ types, and the following year starts with income and expense at zero automatically. What remains is posting the adjustments, appropriating the result and locking the year.' },
      { ol: [
        'Post all adjusting entries dated on the last day of the fiscal year, with the evidence attached to each entry.',
        'Reconcile the trial balance to the PBC schedules and review the balance sheet and profit and loss.',
        'Appropriate the year’s result as your version requires. Odoo’s 17.0 and 18.0 year-end documentation allocates current year earnings to an equity account with a miscellaneous entry dated at year-end. The 19.0 documentation shows the year’s result as a dynamic Result Brought Forward line in the next year, cleared by a manual entry in the closed year using a Current Year Earnings type account. Check the year-end page for your version, including Odoo 20.',
        'Set the lock date after management review, so the year cannot change by mistake.',
        'Post the audit adjustments, then set the hard lock date, which Odoo documents as irreversible.'
      ] },
      { h2: 'What are the most common year-end adjustment mistakes?' },
      { p: 'The most common year-end adjustment mistakes are estimates made without data and adjustments made without evidence. The ones we see most:' },
      { ul: [
        'Copying last year’s percentages for credit losses or obsolescence without recalculating.',
        'Posting adjustments as one combined journal entry, so the auditor cannot trace each one.',
        'Reversing accruals twice, once automatically and once manually.',
        'Recording audit adjustments in the next year because the year was already hard locked.',
        'Ignoring post year-end receipts, payments and legal news up to the signing date.'
      ] },
      { p: 'At MFT, our [[services/internal-audit/|internal audit team]] reviews the adjusting entries and the PBC file before the external auditor arrives, so the questions are answered while the year is still open.' }
    ],
    faq: [
      { q: 'What is the difference between adjusting entries and closing entries?', a: 'Adjusting entries correct timing and apply estimates so that the statements follow the accrual basis. Closing entries transfer income and expense balances to equity at year-end. In Odoo, closing entries are not needed because the system computes each year’s result automatically; only the appropriation of the result is posted.' },
      { q: 'Who prepares the PBC list?', a: 'The auditor issues the request list, and the company prepares the schedules and documents on it. The finance manager should assign an owner and a due date to each item and review the file before it is handed over. Incomplete PBC items are the most common cause of delayed fieldwork.' },
      { q: 'Is the IFRS 9 simplified approach mandatory for trade receivables?', a: 'Under IFRS 9 paragraph 5.5.15 it is required for trade receivables and contract assets that do not contain a significant financing component. For those that do, and for lease receivables, it is an accounting policy choice. Companies in Egypt should confirm the treatment under EAS 47.' },
      { q: 'Does end of service in Saudi Arabia need an actuarial valuation?', a: 'IAS 19 treats the end-of-service award as a defined benefit obligation measured with the projected unit credit method, which in practice usually means an actuarial valuation. Smaller companies sometimes use a simpler calculation; agree the approach with the auditor and test whether the difference is material.' },
      { q: 'Can audit adjustments be posted after the year is locked in Odoo?', a: 'After a normal lock date, an authorised user can move the date or allow an exception, so the adjustment can still be posted in the correct year. After the hard lock date it cannot, because Odoo documents the hard lock as irreversible. Set the hard lock only once the audit is signed.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IFRS 9 Financial Instruments (paragraph 5.5.15, simplified approach)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs9.html' },
      { label: 'IFRS Foundation, IAS 37 Provisions, Contingent Liabilities and Contingent Assets', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/' },
      { label: 'Financial Regulatory Authority (Egypt), Decisions Made in 2024 (EAS 47 amendment and EAS 48)', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'Ministry of Human Resources and Social Development (Saudi Arabia), end-of-service award', url: 'https://hrsd.gov.sa/en/knowledge-centre/articles/317' },
      { label: 'Odoo 19.0 documentation, Year-end closing', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
      { label: 'Odoo 18.0 documentation, Year-end closing', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  },
  ar: {
    slug: 'year-end-adjusting-entries-audit-ready',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ميزان مراجعة بجانبه عمود لقيود التسوية، مع إبراز عمود التسويات باللون السماوي.' },
    date: '2026-11-30',
    title: 'قيود التسوية الجردية في نهاية السنة: دليل عملي للاستعداد للمراجعة',
    metaTitle: 'قيود التسوية الجردية: كيف تستعد للمراجعة',
    dek: 'معظم تسويات المراجع ليست أخطاء ترحيل، بل تقديرات نهاية سنة جاءت متأخرة أو بلا دليل أو لم تُعمل أصلًا. إليك كل تسوية ومعيارها والدليل المطلوب والخطأ المعتاد.',
    description: 'شرح قيود التسوية الجردية في نهاية السنة: المستحقات والفصل الدوري وصافي القيمة البيعية والخسائر الائتمانية والمخصصات ونهاية الخدمة والضريبة والعملات، مع قائمة {lat}PBC{/lat} وخطوات {lat}Odoo{/lat}.',
    keywords: [
      'قيود التسوية الجردية',
      'أمثلة على قيود التسوية في نهاية السنة',
      'الاستعداد للمراجعة الخارجية',
      'قائمة طلبات المراجع {lat}PBC{/lat}',
      'الخسائر الائتمانية المتوقعة المنهج المبسط',
      'إقفال السنة في {lat}Odoo{/lat}'
    ],
    about: ['قيود التسوية', 'معيار {lat}IFRS 9{/lat} الأدوات المالية', 'معيار {lat}IAS 37{/lat} المخصصات والالتزامات والأصول المحتملة', 'معايير المحاسبة المصرية', '{lat}Odoo{/lat}'],
    answer: 'قيود التسوية الجردية هي قيود يومية تُرحَّل في نهاية السنة المالية بعد انتهاء المعاملات العادية، حتى تعكس القوائم أساس الاستحقاق والتقديرات المطلوبة: المستحقات والمدفوعات المقدمة، والفصل الدوري للإيرادات، وتخفيض المخزون، والخسائر الائتمانية المتوقعة، والإهلاك والاضمحلال، والمخصصات، ومكافأة نهاية الخدمة، والضريبة الجارية والمؤجلة، وإعادة تقييم العملات. وكل قيد يحتاج إلى حساب ودليل يختبره المراجع.',
    takeaways: [
      'كل قيد تسوية يحتاج إلى ثلاثة أشياء: طريقة، وحساب، ودليل.',
      'التقديرات (الخسائر الائتمانية، وتخفيض المخزون، والمخصصات، ونهاية الخدمة) مصدر معظم تسويات المراجع.',
      'جهّز قائمة {lat}PBC{/lat} قبل العمل الميداني، لا ردًا عليه.',
      'لا يحتاج {lat}Odoo{/lat} إلى قيد لإقفال حسابات الإيرادات والمصروفات، بل فقط إلى توزيع نتيجة السنة، وتختلف طريقته حسب الإصدار.',
      'رحّل تسويات المراجع قبل القفل النهائي، لا في السنة التالية.'
    ],
    body: [
      { p: 'عندما نراجع جداول تسويات المراجع الخارجي نرى النمط نفسه. قليل جدًا من التسويات سببه ترحيل خاطئ، ومعظمها سببه التقديرات: مخصص خسائر ائتمانية لم يُعَد حسابه، ومخزون متقادم ما زال بالتكلفة، والتزام نهاية خدمة منقول من العام الماضي، وقضية لم يُبلَّغ بها القسم المالي. وكلها كان يمكن توقعها.' },
      { p: 'يتناول هذا الدليل قيود التسوية الجردية واحدًا واحدًا: ما هو القيد، والمعيار الذي يحكمه، والدليل الذي يتوقعه المراجع، والخطأ الذي نراه أكثر من غيره. أما الجدول الزمني والجرد والمصادقات ومواعيد التقديم فهي في المقال المكمّل [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]].' },
      { h2: 'ما قيود التسوية الجردية؟' },
      { p: 'قيود التسوية الجردية هي قيود يومية تُرحَّل في نهاية السنة المالية لتسجيل الإيرادات والمصروفات في الفترة التي تخصها، ولإظهار الأصول والالتزامات بالمبالغ التي يتطلبها الإطار المحاسبي. فهي لا تسجل معاملات جديدة، بل تصحح التوقيت وتطبق التقديرات.' },
      { p: 'في مصر تطبق الشركات معايير المحاسبة المصرية الصادرة بقرار وزاري، وهي قريبة من المعايير الدولية {lat}IFRS{/lat} لكنها ليست مطابقة لها. وفي السعودية يشترط نظام الشركات إعداد القوائم المالية وفق المعايير المحاسبية المعتمدة في المملكة. وحيث نذكر معيارًا دوليًا فيما يلي، راجع المعيار المصري المقابل للفروق المحلية.' },
      { h2: 'كيف تختلف تسويات نهاية السنة عن الإقفال الشهري؟' },
      { p: 'في نهاية الشهر تُرحَّل المستحقات والمؤجلات والإهلاك الروتينية، كما في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في {lat}Odoo{/lat}]]. أما في نهاية السنة فتعيد أيضًا تقدير كل تقدير ببيانات جديدة، وتوثّق الطريقة للمراجع، وتنظر في الأحداث اللاحقة لتاريخ القوائم. وإذا كانت أدوات الذكاء الاصطناعي تُعد بعض قيودك الشهرية، فإن [[blog/ai-month-end-close-financial-reporting/|دليلنا للذكاء الاصطناعي في الإقفال الشهري]] يشرح لماذا تبقى تقديرات نهاية السنة بحاجة إلى معتمِد بشري مسمّى.' },
      { h2: 'ما قيود التسوية المطلوبة في نهاية السنة؟' },
      { p: 'قيود التسوية المطلوبة في نهاية السنة تنقسم إلى عشر مجموعات. يعرض الجدول المعيار، والدليل الذي يتوقعه المراجع، والخطأ الأكثر تكرارًا.' },
      { table: {
        caption: 'قيود التسوية الجردية: المعيار والدليل والخطأ الشائع',
        head: ['التسوية', 'المعيار', 'الدليل الذي يتوقعه المراجع', 'الخطأ الشائع'],
        rows: [
          ['المستحقات والمدفوعات المقدمة', 'أساس الاستحقاق ({lat}IAS 1{/lat} والمعيار المصري المقابل)', 'العقود، والفواتير الواردة بعد نهاية السنة، وتقرير البضاعة المستلمة غير المفوترة، وجدول المقدمات', 'الاستحقاق من الموازنة لا من الخدمة الفعلية؛ مقدمات لا تُستهلك أبدًا'],
          ['الفصل الدوري للإيرادات', '{lat}IFRS 15{/lat} / معيار المحاسبة المصري {lat}48{/lat}', 'أذون التسليم والقبول حول نهاية السنة، والإشعارات الدائنة الصادرة بعدها', 'فواتير بتاريخ ديسمبر لبضاعة سُلّمت في يناير؛ تجاهل المرتجعات بعد نهاية السنة'],
          ['المخزون بصافي القيمة البيعية', '{lat}IAS 2{/lat} والمعيار المصري المقابل', 'ملاحظات الجرد عن التالف والراكد، وأسعار البيع بعد نهاية السنة، وتقرير الأعمار', 'ترك المخزون الراكد بالتكلفة لأن أحدًا لم يشغّل تقرير الأعمار'],
          ['الخسائر الائتمانية المتوقعة للمدينين', '{lat}IFRS 9{/lat} / معيار المحاسبة المصري {lat}47{/lat}', 'أعمار الديون، ومعدلات الخسارة التاريخية، والتعديل المستقبلي، والمتحصلات بعد نهاية السنة', 'نسبة ثابتة منقولة من العام الماضي بلا بيانات'],
          ['الإهلاك والاضمحلال', '{lat}IAS 16{/lat} و{lat}IAS 36{/lat} والمعايير المصرية المقابلة', 'سجل الأصول، ومراجعة الأعمار الإنتاجية، وتقييم مؤشرات الاضمحلال', 'أصول مهلكة بالكامل ما زالت مستخدمة دون مراجعة أعمارها؛ تجاهل الأصول المعطلة'],
          ['المخصصات والالتزامات المحتملة', '{lat}IAS 37{/lat} والمعيار المصري المقابل', 'مصادقات المحامين، والمطالبات، وتاريخ الضمانات، ومحاضر مجلس الإدارة', 'مخصصات بلا التزام حالي، أو التزامات محتملة مُفصَح عنها كان يجب تكوين مخصص لها'],
          ['مكافأة نهاية الخدمة ومزايا العاملين', '{lat}IAS 19{/lat}؛ نظام العمل السعودي', 'بيانات الموظفين، وتقرير اكتواري أو حساب موثق، وتسوية الحركة', 'ترحيل الالتزام من العام الماضي دون تحديث الرواتب وسنوات الخدمة'],
          ['الضريبة الجارية والمؤجلة', '{lat}IAS 12{/lat} والمعيار المصري المقابل', 'الحساب الضريبي، والربوط السابقة، وجدول الفروق المؤقتة', 'قيد ضريبة العام الماضي نفسها؛ عدم مراجعة الضريبة المؤجلة'],
          ['إعادة تقييم العملات الأجنبية', '{lat}IAS 21{/lat} والمعيار المصري المقابل', 'أسعار الإقفال من مصدر رسمي، وقائمة البنود النقدية', 'إعادة تقييم بنود غير نقدية كالمخزون أو الدفعات المقدمة لشراء بضاعة'],
          ['الأحداث اللاحقة لتاريخ القوائم', '{lat}IAS 10{/lat} والمعيار المصري المقابل', 'المحاضر، والمتحصلات والمدفوعات بعد نهاية السنة، والمستجدات القانونية حتى تاريخ التوقيع', 'تجاهل تعثر عميل كبير أو تسوية نزاع عُلم بها قبل التوقيع']
        ]
      } },
      { h3: 'المستحقات والمدفوعات المقدمة والفصل الدوري للإيرادات' },
      { p: 'كوّن استحقاقًا للسلع والخدمات المستلمة حتى نهاية السنة ولم تصل فواتيرها، واستخدم الفواتير الواردة في الأسابيع الأولى من السنة الجديدة دليلًا. واستهلك من المدفوعات المقدمة الجزء الذي انتهت منفعته. وللإيرادات، اختبر آخر عمليات التسليم قبل نهاية السنة وأولها بعدها مقابل تاريخ انتقال السيطرة، وسجّل الإشعارات الدائنة الصادرة بعد نهاية السنة إذا كانت تخص السنة المنتهية.' },
      { h3: 'تخفيض المخزون إلى صافي القيمة البيعية' },
      { p: 'يُقاس المخزون بالتكلفة أو صافي القيمة البيعية أيهما أقل، فالأصناف التي ستُباع بأقل من تكلفتها، أو لن تُباع، يجب تخفيضها. استخدم ملاحظات الجرد عن التالف والراكد وأسعار البيع الحديثة وتقرير الأعمار، ووثّق القاعدة التي طبقتها لكل فئة. ومسائل طرق التقييم في {lat}Odoo{/lat} نشرحها في [[blog/odoo-inventory-valuation-fifo-avco/|مقالنا عن {lat}FIFO{/lat} و{lat}AVCO{/lat} في {lat}Odoo{/lat}]].' },
      { h3: 'الخسائر الائتمانية المتوقعة للمدينين' },
      { p: 'وفق الفقرة {lat}5.5.15{/lat} من معيار {lat}IFRS 9{/lat}، يجب قياس مخصص الخسارة بالخسائر الائتمانية المتوقعة على مدى العمر للمدينين التجاريين وأصول العقود التي لا تتضمن مكوّن تمويل جوهريًا، وهذا هو المنهج المبسط. ومصفوفة المخصص، بمعدلات خسارة لكل شريحة عمرية مبنية على الخبرة التاريخية ومعدّلة بمعلومات مستقبلية، وسيلة عملية مسموح بها.' },
      { p: 'وفي مصر، المعيار المقابل هو معيار المحاسبة المصري {lat}47{/lat} «الأدوات المالية»، وتذكر الهيئة العامة للرقابة المالية تعديلًا صدر بقرار رئيس مجلس الوزراء رقم {lat}4575{/lat} لسنة {lat}2023{/lat} يضيف استثناءات اختيارية في تطبيق مخاطر الائتمان وقياس الخسائر الائتمانية المتوقعة. تحقق مما إذا كان ينطبق على أدواتك.' },
      { h3: 'مراجعة الإهلاك والاضمحلال' },
      { p: 'تأكد من ترحيل الإهلاك حتى نهاية السنة، ثم راجع الأعمار الإنتاجية والقيم المتبقية، وهي واجبة المراجعة في نهاية كل سنة على الأقل. وابحث عن مؤشرات الاضمحلال: أصول معطلة، أو تلف، أو وحدة توليد نقد خاسرة، أو قيمة سوقية أقل كثيرًا من القيمة الدفترية. ووثّق التقييم حتى لو كانت النتيجة عدم وجود اضمحلال.' },
      { h3: 'المخصصات والالتزامات المحتملة' },
      { p: 'يتطلب معيار {lat}IAS 37{/lat} تكوين مخصص عند وجود التزام حالي ناشئ عن حدث سابق، مع احتمال مرجّح لتدفق موارد خارجة، وإمكانية تقدير المبلغ بدرجة موثوقة. فإذا كان التدفق ممكنًا فقط، يُفصح عن التزام محتمل، وإذا كان مستبعدًا فلا شيء. والدليل هو مصادقات المحامين ومراسلات المطالبات ومحاضر المجلس، فاطلب من الإدارة القانونية والإدارة العليا قائمة مكتوبة بالنزاعات قبل نهاية السنة.' },
      { h3: 'مكافأة نهاية الخدمة ومزايا العاملين' },
      { p: 'في السعودية تحدد المادة {lat}84{/lat} من نظام العمل مكافأة نهاية الخدمة بأجر نصف شهر عن كل سنة من السنوات الخمس الأولى، وأجر شهر عن كل سنة بعدها، على أساس الأجر الأخير، مع احتساب أجزاء السنة نسبيًا، وتنخفض المكافأة في حالة الاستقالة. ووفق معيار {lat}IAS 19{/lat} تُعد التزام منافع محددة يُقاس بطريقة وحدة الائتمان المتوقعة، وغالبًا بواسطة خبير اكتواري. حدّث الرواتب وسنوات الخدمة والمغادرين قبل الحساب.' },
      { h3: 'الضريبة الجارية والمؤجلة وإعادة تقييم العملات' },
      { p: 'سجّل الضريبة الجارية أو الزكاة من حساب السنة نفسها لا من رقم العام الماضي، وراجع الفروق المؤقتة للضريبة المؤجلة. والزكاة وضريبة الدخل تقومان على أساسين مختلفين، كما نشرح في [[blog/zakat-vs-corporate-income-tax-saudi/|الزكاة وضريبة الدخل على الشركات في السعودية]]. ووفق معيار {lat}IAS 21{/lat} تُعاد ترجمة البنود النقدية بالعملة الأجنبية (النقدية والمدينون والدائنون والقروض) بسعر الإقفال، أما البنود غير النقدية كالمخزون والدفعات المقدمة لشراء بضاعة فتبقى بالسعر التاريخي.' },
      { h2: 'ما قائمة {lat}PBC{/lat} وماذا تتضمن؟' },
      { p: 'قائمة {lat}PBC{/lat} (المُعدّة بواسطة العميل) هي قائمة المراجع بالكشوف والمستندات التي يجب أن تجهزها الشركة قبل العمل الميداني. ابنِها عند {lat}T-60{/lat} من طلبات العام الماضي وتغيرات هذا العام، وحدد لكل بند مسؤولًا وموعدًا، وتابعها كمشروع.' },
      { ul: [
        'ميزان المراجعة النهائي والكشوف الرئيسية مربوطة ببنود القوائم المالية.',
        'التسويات البنكية مع الكشوف وحالة المصادقات.',
        'أعمار المدينين والدائنين مطابقة للأستاذ العام، مع حساب الخسائر الائتمانية.',
        'محاضر الجرد وتقرير التقييم وتحليل الراكد وصافي القيمة البيعية.',
        'سجل الأصول الثابتة بالإضافات والاستبعادات والإهلاك وتقييم الاضمحلال.',
        'كشوف المستحقات والمقدمات والمخصصات بمستنداتها.',
        'حساب نهاية الخدمة أو التقرير الاكتواري، ومطابقة الرواتب.',
        'حسابات الضريبة والزكاة، ومطابقة ضريبة القيمة المضافة، ومطابقة الفواتير الإلكترونية.',
        'مصادقات الشركات الشقيقة، وقائمة الأطراف ذات العلاقة، ومحاضر المجلس والجمعية، والعقود الجديدة.',
        'قائمة بكل قيود التسوية مع المعِد والمراجِع ومرجع الدليل.'
      ] },
      { p: 'والمراجع يحدد حجم عمله وفق [[blog/materiality-isa-320-threshold/|الأهمية النسبية بمعيار {lat}ISA 320{/lat}]]، فاجعل أكبر جهدك في الكشوف التي تقف خلف الأرصدة الجوهرية.' },
      { h2: 'كيف يتم إقفال السنة في {lat}Odoo{/lat}؟' },
      { p: 'إقفال السنة في {lat}Odoo{/lat} لا يحتاج إلى قيد إقفال لنقل حسابات الإيرادات والمصروفات إلى حقوق الملكية. فالنظام يحسب ربح كل سنة مالية أو خسارتها من أنواع الحسابات، وتبدأ السنة التالية بإيرادات ومصروفات صفرية تلقائيًا. ويبقى ترحيل التسويات، وتوزيع نتيجة السنة، وقفل السنة.' },
      { ol: [
        'رحّل كل قيود التسوية بتاريخ آخر يوم في السنة المالية، مع إرفاق الدليل بكل قيد.',
        'طابق ميزان المراجعة مع كشوف {lat}PBC{/lat} وراجع الميزانية وقائمة الدخل.',
        'وزّع نتيجة السنة حسب إصدارك. فوثائق إقفال السنة في {lat}Odoo 17.0{/lat} و{lat}18.0{/lat} توزّع أرباح السنة الحالية على حساب حقوق ملكية بقيد متنوع بتاريخ نهاية السنة. أما وثائق {lat}19.0{/lat} فتعرض نتيجة السنة سطرًا ديناميكيًا باسم {lat}Result Brought Forward{/lat} في السنة التالية، يُصفّى بقيد يدوي في السنة المقفلة على حساب من نوع {lat}Current Year Earnings{/lat}. راجع صفحة إقفال السنة الخاصة بإصدارك، بما في ذلك {lat}Odoo 20{/lat}.',
        'اضبط تاريخ القفل بعد مراجعة الإدارة، حتى لا تتغير السنة بالخطأ.',
        'رحّل تسويات المراجع، ثم اضبط تاريخ القفل النهائي، الذي توثّقه {lat}Odoo{/lat} بأنه غير قابل للتراجع.'
      ] },
      { h2: 'ما أكثر أخطاء قيود التسوية شيوعًا؟' },
      { p: 'أكثر أخطاء قيود التسوية شيوعًا تقديرات بلا بيانات وتسويات بلا أدلة. وأكثر ما نراه:' },
      { ul: [
        'نسخ نسب العام الماضي للخسائر الائتمانية أو التقادم دون إعادة حساب.',
        'ترحيل التسويات في قيد واحد مجمّع، فلا يستطيع المراجع تتبع كل تسوية.',
        'عكس المستحقات مرتين، مرة تلقائيًا ومرة يدويًا.',
        'تسجيل تسويات المراجع في السنة التالية لأن السنة قُفلت نهائيًا.',
        'تجاهل المتحصلات والمدفوعات والمستجدات القانونية بعد نهاية السنة حتى تاريخ التوقيع.'
      ] },
      { p: 'في {lat}MFT{/lat} يراجع [[services/internal-audit/|فريق المراجعة الداخلية]] لدينا قيود التسوية وملف {lat}PBC{/lat} قبل وصول المراجع الخارجي، فتُحسم الأسئلة والسنة ما زالت مفتوحة.' }
    ],
    faq: [
      { q: 'ما الفرق بين قيود التسوية وقيود الإقفال؟', a: 'قيود التسوية تصحح التوقيت وتطبق التقديرات حتى تتبع القوائم أساس الاستحقاق. أما قيود الإقفال فتنقل أرصدة الإيرادات والمصروفات إلى حقوق الملكية في نهاية السنة. وفي {lat}Odoo{/lat} لا حاجة إلى قيود إقفال لأن النظام يحسب نتيجة كل سنة تلقائيًا، ولا يُرحَّل إلا توزيع النتيجة.' },
      { q: 'من يُعد قائمة {lat}PBC{/lat}؟', a: 'يصدر المراجع قائمة الطلبات، وتُعد الشركة الكشوف والمستندات الواردة فيها. وعلى المدير المالي أن يحدد لكل بند مسؤولًا وموعدًا وأن يراجع الملف قبل تسليمه. والبنود الناقصة هي أكثر أسباب تأخر العمل الميداني.' },
      { q: 'هل المنهج المبسط في {lat}IFRS 9{/lat} إلزامي للمدينين التجاريين؟', a: 'وفق الفقرة {lat}5.5.15{/lat} من المعيار هو إلزامي للمدينين التجاريين وأصول العقود التي لا تتضمن مكوّن تمويل جوهريًا. أما ما يتضمن هذا المكوّن، ومدينو الإيجار، فهو خيار سياسة محاسبية. وعلى الشركات في مصر التأكد من المعالجة وفق معيار المحاسبة المصري {lat}47{/lat}.' },
      { q: 'هل تحتاج مكافأة نهاية الخدمة في السعودية إلى تقييم اكتواري؟', a: 'يعامل معيار {lat}IAS 19{/lat} مكافأة نهاية الخدمة كالتزام منافع محددة يُقاس بطريقة وحدة الائتمان المتوقعة، وهذا يعني عمليًا تقييمًا اكتواريًا في الغالب. وبعض الشركات الصغيرة تستخدم حسابًا أبسط، فاتفق على الطريقة مع المراجع واختبر ما إذا كان الفرق جوهريًا.' },
      { q: 'هل يمكن ترحيل تسويات المراجع بعد قفل السنة في {lat}Odoo{/lat}؟', a: 'بعد تاريخ القفل العادي يمكن لمستخدم مخوَّل تحريك التاريخ أو السماح باستثناء، فيُرحَّل القيد في سنته الصحيحة. أما بعد تاريخ القفل النهائي فلا يمكن، لأن {lat}Odoo{/lat} توثّقه بأنه غير قابل للتراجع. لذا لا تضبطه إلا بعد توقيع تقرير المراجعة.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، معيار {lat}IFRS 9{/lat} الأدوات المالية (الفقرة {lat}5.5.15{/lat}، المنهج المبسط)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs9.html' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، معيار {lat}IAS 37{/lat} المخصصات والالتزامات المحتملة والأصول المحتملة', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/' },
      { label: 'الهيئة العامة للرقابة المالية (مصر)، قرارات عام {lat}2024{/lat} (تعديل معيار {lat}47{/lat} ومعيار {lat}48{/lat})', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'وزارة الموارد البشرية والتنمية الاجتماعية (السعودية)، مكافأة نهاية الخدمة', url: 'https://hrsd.gov.sa/en/knowledge-centre/articles/317' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، إقفال نهاية السنة {lat}(Year-end closing){/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
      { label: 'وثائق {lat}Odoo 18.0{/lat}، إقفال نهاية السنة {lat}(Year-end closing){/lat}', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  }
};
