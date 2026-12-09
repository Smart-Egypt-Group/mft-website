// 20. Tax inspection readiness in Egypt: open years, the inspection notice, reconciliations, responding to findings and a checklist
module.exports = {
  en: {
    slug: 'egypt-tax-inspection-readiness',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a tabbed inspection file beside three reconciled columns, with the matched reconciliation row highlighted in cyan.' },
    date: '2026-08-03',
    updated: '2026-11-30',
    title: 'Tax inspection in Egypt: how to prepare, what to reconcile and how to respond to findings',
    metaTitle: 'Tax Inspection in Egypt: Readiness Checklist',
    dek: 'A tax inspection is won or lost in the reconciliations you prepared before the notice arrived. Which years are open, what to have ready, how to answer findings and how to keep the file.',
    description: 'Tax inspection in Egypt: open years, the inspection notice, VAT, e-invoice, payroll and withholding reconciliations, responding to findings, and a checklist.',
    keywords: [
      'tax inspection in Egypt',
      'how to prepare for a tax inspection in Egypt',
      'Egypt tax audit documents checklist',
      'statute of limitations tax Egypt',
      'VAT return e-invoice reconciliation Egypt',
      'tax inspection findings response'
    ],
    about: ['Egyptian Tax Authority (ETA)', 'Unified Tax Procedures Law No. 206 of 2020', 'Income Tax Law No. 91 of 2005', 'Egyptian e-invoicing and e-receipt system', 'Tax inspection (tax audit)'],
    answer: 'Preparing for a tax inspection in Egypt means knowing which years are still open (generally five, six in cases of evasion), keeping books and records for at least five years after each return, and having four reconciliations ready for every year: VAT returns to e-invoices to the ledger, payroll to payroll tax to insured wages, withholding to forms, and the income tax return to the financial statements.',
    takeaways: [
      'PwC reports a five-year limitation period under the income tax law, six in cases of evasion: list your open years by tax and keep a file for each.',
      'EY reports that Law No. 206 of 2020 requires books and records, including invoices, to be kept for five years after the return is filed.',
      'The core of every inspection file is four reconciliations: VAT and e-invoices, payroll and insurance, withholding, and the income tax return to the accounts.',
      'Answer findings point by point, in writing, with evidence; an assessment not objected to in time becomes final.',
      'Keep one findings register across years so a fixed issue does not reappear and a disputed one is argued consistently.'
    ],
    body: [
      { p: 'A tax inspection notice rarely creates a problem; it reveals one that has been sitting in the books for years. The companies that come through inspections well are not the ones with the best arguments, but the ones that can hand the inspector a reconciliation that ties the return to the ledger and to what the Authority already holds. This guide covers how to prepare for a tax inspection in Egypt, which years are open, what to reconcile, how to respond to findings, and a readiness checklist.' },
      { p: 'A tax inspection (often called a tax audit or examination) is the Egyptian Tax Authority’s review of a taxpayer’s returns, books and documents for one or more periods, ending in a notice of its results. It is a normal part of tax administration and says nothing, by itself, about the company’s compliance.' },
      { h2: 'Which years can the Egyptian Tax Authority inspect?' },
      { p: 'The Egyptian Tax Authority can generally inspect years still within the limitation period, which PwC reports as five years under the income tax law, extended to six years in cases of evasion. How the period is counted for each tax, and what interrupts or suspends it, is set by law, so compute the open years for each tax with your adviser.' },
      { p: 'Retention follows the same logic. EY reports that the Unified Tax Procedures Law No. 206 of 2020 requires taxpayers to keep books and records, including invoices, for five years following the submission of the tax return. Law No. 150 of 2026 now requires books to be kept regardless of turnover, according to PwC. Keep the inspection file for each open year until it is closed by a final assessment.' },
      { h2: 'What happens when an inspection notice arrives?' },
      { p: 'When an inspection notice arrives, the competent tax office sets the period and the documents it wants, and the company assembles them for the inspector. Treat the notice as the start of a project, with one owner, a document log and a deadline for every request.' },
      { ol: [
        'Log the date of receipt and the scope: which tax, which years, which branches.',
        'Appoint one coordinator in finance and one reviewer (the finance manager or tax adviser).',
        'Open a request log: every document requested, the date given, and who prepared it.',
        'Review each reconciliation before it leaves the company; a reconciliation you cannot explain is worse than none.',
        'Keep copies of everything given to the inspector, in the same order and numbering.'
      ] },
      { h2: 'Which reconciliations should be ready for a tax inspection in Egypt?' },
      { p: 'Four reconciliations should be ready for every open year, because they answer most inspection questions before they are asked. Each ties three sources together: what the company filed, what the ledger shows, and what the Authority already holds or will compare against.' },
      { table: {
        caption: 'Tax inspection readiness in Egypt: the core reconciliations',
        head: ['Reconciliation', 'What it compares', 'What a difference usually means', 'How often'],
        rows: [
          ['VAT returns, e-invoices and e-receipts, ledger', 'Output and input tax per return; documents accepted on the ETA portal; VAT accounts in the ledger', 'Rejected or missing documents, late credit notes, input VAT on bills without an accepted e-invoice', 'Monthly, before filing'],
          ['Payroll, payroll tax, insured wages', 'Payroll register; payroll tax filings and settlements; wages reported for social insurance', 'Allowances or benefits treated differently, joiners and leavers, unregistered staff', 'Monthly, with an annual settlement'],
          ['Withholding', 'Withholding payable in the ledger; quarterly withholding forms; the ETA’s statement of amounts withheld', 'Payments without withholding, wrong categories, forms filed late or not at all', 'Quarterly'],
          ['Income tax return to financial statements', 'Accounting profit; tax adjustments; taxable profit per return', 'Non-deductible costs, provisions, depreciation differences, related-party items', 'Annually, with the return']
        ]
      } },
      { h3: 'VAT, e-invoices and e-receipts' },
      { p: 'The VAT reconciliation matters most because the Authority already holds every accepted e-invoice and e-receipt. Compare three populations each month: documents in the ledger that were never accepted, documents accepted but not recorded, and documents whose amount or date differs. The method is in [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]], the usual setup causes are in [[blog/egypt-eta-einvoicing-odoo-mistakes/|common ETA e-invoicing mistakes in Odoo]], and the retail side is in [[blog/egypt-e-receipt-b2c/|our guide to the B2C e-receipt]].' },
      { p: 'Input VAT and costs need an accepted e-invoice: according to EY’s summary of Law No. 30 of 2023, costs must be supported by e-invoices from July 2023 and e-receipts from January 2025, or they are disallowed for income tax and input VAT purposes, subject to exemptions the Minister of Finance may grant.' },
      { h3: 'Payroll and social insurance' },
      { p: 'Payroll tax is withheld by the employer and paid monthly, within 15 days after the month of payment, according to KPMG. The inspector will compare the payroll register with the payroll tax filings and with the wages reported for social insurance; prepare that three-way tie-out for each year, and document how each allowance and benefit is treated.' },
      { h3: 'Withholding forms' },
      { p: 'Entities that withhold tax file a quarterly withholding form within one month after the quarter ends and remit the tax with it, according to KPMG. Reconcile the ledger balance to the forms and to the Authority’s statement, and keep the list of suppliers exempted or under a different category, with the reason.' },
      { h2: 'How should a company respond to tax inspection findings?' },
      { p: 'A company should respond to inspection findings point by point, in writing, with evidence, and decide quickly which points to accept and which to dispute. Discuss draft findings with the inspector before the results are issued where possible, because a misunderstanding corrected at this stage costs nothing.' },
      { ul: [
        'Accept what is right, and fix the cause so it does not recur in the next open year.',
        'Dispute what is wrong with documents, not opinions: the reconciliation, the contract, the accepted e-invoice, the payroll record.',
        'When the results are notified, the objection clock starts: generally 30 days under Law No. 206 of 2020, according to Andersen. An assessment not objected to in time becomes final.',
        'Keep your position consistent across years; accepting a point in one year and disputing it in another weakens both.'
      ] },
      { p: 'The full path after the notice is in our guide to [[blog/egypt-tax-disputes-objection-appeal/|tax disputes, objections and appeals in Egypt]].' },
      { h2: 'How do you keep the tax file between inspections?' },
      { p: 'Keep the tax file as a living archive per tax and per year, built during the close rather than reconstructed when the notice arrives. The year-end close is the natural moment to lock it, as described in our [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist for Egypt and Saudi Arabia]].' },
      { ul: [
        'For each year: the filed returns and payment proofs, the four reconciliations, the audited financial statements and the tax computation.',
        'Supporting documents indexed by the reconciliation line they support.',
        'Correspondence with the Authority, notices received and the date each was received.',
        'A findings register: finding, year, decision (accept or dispute), status and the control that prevents recurrence.'
      ] },
      { h2: 'What is on a tax inspection readiness checklist?' },
      { p: 'A tax inspection readiness checklist confirms, for each open year, that the returns, the reconciliations and the evidence exist and agree. Use it quarterly, not only when a notice arrives.' },
      { ul: [
        'Open years listed by tax, with the file location for each.',
        'All returns filed, including nil returns, with payment proofs.',
        'Monthly VAT reconciliation to accepted e-invoices and e-receipts, with every difference explained.',
        'Monthly payroll to payroll tax to insured wages tie-out.',
        'Quarterly withholding reconciliation to forms and the Authority’s statement.',
        'Annual reconciliation of the income tax return to the financial statements.',
        'Related-party transactions listed and disclosed, with transfer pricing documentation where required.',
        'Contracts register with stamp duty treatment.',
        'Findings register from previous inspections, with the fix applied.',
        'Registered address and electronic contact details at the Authority current, so notices reach the right person.'
      ] },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] runs inspection readiness reviews from the ledger, the returns and the ETA portal data, and supports clients through the inspection. This guide is general information as of 30 November 2026, not legal or tax advice for a specific case; limitation periods and deadlines depend on your facts, so confirm them with your tax adviser.' }
    ],
    faq: [
      { q: 'How long should a company keep its tax records in Egypt?', a: 'EY reports that Law No. 206 of 2020 requires books and records, including invoices, to be kept for five years after the return is filed. In practice, keep each year’s file until that year is closed by a final assessment, which can be later.' },
      { q: 'Can the tax inspector ask for documents from a year that is already closed?', a: 'A year closed by a final assessment is generally not re-examined, but its documents can still be relevant, for example to support opening balances or a recurring position in an open year. Keep the file until all related years are closed.' },
      { q: 'What is the most common finding in Egyptian tax inspections?', a: 'In our experience, differences between the VAT return, the documents accepted on the e-invoicing portal and the ledger are among the most frequent, followed by payroll differences and withholding gaps. All three can be found and fixed monthly before any inspection.' },
      { q: 'Should we accept the inspector’s findings to close the inspection faster?', a: 'Only the findings that are right. Accepting a wrong finding creates a precedent for every other open year. Decide point by point, with evidence, and object in time to what you dispute.' },
      { q: 'Does an inspection mean the company is suspected of evasion?', a: 'No. Inspections are a routine part of tax administration, and most findings are differences of evidence, timing or interpretation. Responding with organised reconciliations is the fastest way to close them.' }
    ],
    sources: [
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate tax administration (limitation period)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'EY Global Tax News, "Egypt introduces Unified Tax Procedures Law" (22 October 2020, record retention)', url: 'https://globaltaxnews.ey.com/news/2020-6376-egypt-introduces-unified-tax-procedures-law' },
      { label: 'KPMG Egypt, Business taxation (payroll tax and withholding filing)', url: 'https://kpmg.com/eg/en/home/services/invest-in-egypt/business-taxation.html' },
      { label: 'EY Global Tax News, "Egypt introduces amendments to the Income Tax Law" (Law No. 30 of 2023)', url: 'https://globaltaxnews.ey.com/news/2023-1290-egypt-introduces-amendments-to-the-income-tax-law' },
      { label: 'PwC Middle East, "Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026" (Law No. 150 of 2026, bookkeeping)', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: 'Andersen in Egypt, "Effective Tax Appeals Under the Unified Tax Procedure Law in Egypt"', url: 'https://eg.andersen.com/unified-tax/' }
    ]
  },
  ar: {
    slug: 'egypt-tax-inspection-readiness',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ملف فحص بفواصل مبوبة بجانب ثلاثة أعمدة متطابقة، مع صف المطابقة المتطابق مميزًا باللون السماوي.' },
    date: '2026-08-03',
    updated: '2026-11-30',
    title: 'الفحص الضريبي في مصر: كيف تستعد، وماذا تطابق، وكيف ترد على نتائج الفحص',
    metaTitle: 'الفحص الضريبي في مصر: قائمة الاستعداد الكاملة',
    dek: 'الفحص الضريبي يُكسب أو يُخسر في المطابقات التي أعددتها قبل وصول الإخطار. أي السنوات مفتوحة، وماذا تجهّز، وكيف ترد على الملاحظات، وكيف تحتفظ بالملف.',
    description: 'الاستعداد للفحص الضريبي في مصر: السنوات المفتوحة والتقادم، وإخطار الفحص، ومطابقة إقرارات القيمة المضافة بالفواتير الإلكترونية والدفاتر، والمرتبات بالتأمينات، ونماذج الخصم، والرد على نتائج الفحص، وقائمة مراجعة.',
    keywords: [
      'الفحص الضريبي في مصر',
      'الاستعداد للفحص الضريبي',
      'مستندات الفحص الضريبي',
      'التقادم الضريبي في مصر',
      'مطابقة إقرار القيمة المضافة مع الفواتير الإلكترونية',
      'الرد على نموذج الفحص الضريبي'
    ],
    about: ['مصلحة الضرائب المصرية {lat}(ETA){/lat}', 'قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat}', 'قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}', 'منظومة الفاتورة الإلكترونية والإيصال الإلكتروني', 'الفحص الضريبي'],
    answer: 'الاستعداد للفحص الضريبي في مصر يعني أن تعرف أي السنوات ما زالت مفتوحة (خمس سنوات عادةً، وست في حالات التهرب)، وأن تحتفظ بالدفاتر والسجلات خمس سنوات على الأقل بعد كل إقرار، وأن تكون لديك لكل سنة أربع مطابقات جاهزة: إقرارات القيمة المضافة بالفواتير الإلكترونية والدفاتر، والمرتبات بضريبة كسب العمل والأجور التأمينية، والخصم بالنماذج، وإقرار الضريبة على الدخل بالقوائم المالية.',
    takeaways: [
      'تذكر {lat}PwC{/lat} أن مدة التقادم في قانون الضريبة على الدخل خمس سنوات، وست في حالات التهرب: احصر سنواتك المفتوحة لكل ضريبة واحتفظ بملف لكل منها.',
      'تذكر {lat}EY{/lat} أن القانون رقم {lat}206{/lat} لسنة {lat}2020{/lat} يُلزم بالاحتفاظ بالدفاتر والسجلات، ومنها الفواتير، خمس سنوات بعد تقديم الإقرار.',
      'قلب كل ملف فحص أربع مطابقات: القيمة المضافة والفواتير الإلكترونية، والمرتبات والتأمينات، والخصم تحت حساب الضريبة، وإقرار الدخل بالقوائم المالية.',
      'رُد على الملاحظات بندًا بندًا، كتابةً، وبالأدلة؛ والربط الذي لا يُطعن عليه في الميعاد يصبح نهائيًا.',
      'احتفظ بسجل واحد للملاحظات عبر السنوات حتى لا تعود مشكلة عولجت، وحتى تُنازع المسألة المختلف عليها باتساق.'
    ],
    body: [
      { p: 'نادرًا ما يصنع إخطار الفحص الضريبي مشكلة؛ إنه يكشف مشكلة ظلت في الدفاتر سنوات. والشركات التي تخرج من الفحص بسلام ليست صاحبة أقوى الحجج، بل التي تستطيع أن تسلّم الفاحص مطابقة تربط الإقرار بالدفاتر وبما تملكه المصلحة بالفعل. يشرح هذا الدليل الاستعداد للفحص الضريبي في مصر: أي السنوات مفتوحة، وماذا تطابق، وكيف ترد على نتائج الفحص، مع قائمة مراجعة جاهزة.' },
      { p: 'الفحص الضريبي هو مراجعة مصلحة الضرائب المصرية لإقرارات الممول ودفاتره ومستنداته عن فترة أو أكثر، تنتهي بإخطار بنتيجته. وهو جزء طبيعي من الإدارة الضريبية، ولا يقول شيئًا بذاته عن مدى التزام الشركة.' },
      { h2: 'ما السنوات التي يجوز لمصلحة الضرائب فحصها؟' },
      { p: 'يجوز لمصلحة الضرائب المصرية عادةً فحص السنوات التي لم تمضِ عليها مدة التقادم، وتذكر {lat}PwC{/lat} أنها خمس سنوات في قانون الضريبة على الدخل، تمتد إلى ست سنوات في حالات التهرب. أما طريقة حساب المدة لكل ضريبة، وما يقطعها أو يوقفها، فيحدده القانون، فاحسب السنوات المفتوحة لكل ضريبة مع مستشارك.' },
      { p: 'والاحتفاظ بالمستندات يتبع المنطق نفسه. فتذكر {lat}EY{/lat} أن قانون الإجراءات الضريبية الموحد رقم {lat}206{/lat} لسنة {lat}2020{/lat} يُلزم الممولين بالاحتفاظ بالدفاتر والسجلات، ومنها الفواتير، خمس سنوات تالية لتقديم الإقرار. كما أصبح القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} يوجب إمساك الدفاتر أيًا كان حجم الأعمال، وفق {lat}PwC{/lat}. واحتفظ بملف الفحص لكل سنة مفتوحة حتى تُغلق بربط نهائي.' },
      { h2: 'ماذا يحدث عند وصول إخطار الفحص؟' },
      { p: 'عند وصول إخطار الفحص تحدد المأمورية المختصة الفترة والمستندات المطلوبة، وتجهّزها الشركة للفاحص. تعامل مع الإخطار كبداية مشروع: مسؤول واحد، وسجل للمستندات، وميعاد لكل طلب.' },
      { ol: [
        'سجّل تاريخ الاستلام والنطاق: أي ضريبة، وأي سنوات، وأي فروع.',
        'عيّن منسقًا واحدًا في الإدارة المالية ومراجعًا واحدًا (المدير المالي أو المستشار الضريبي).',
        'افتح سجل طلبات: كل مستند مطلوب، وتاريخ تسليمه، ومن أعدّه.',
        'راجع كل مطابقة قبل أن تخرج من الشركة؛ فالمطابقة التي لا تستطيع شرحها أسوأ من عدمها.',
        'احتفظ بنسخة من كل ما سُلّم للفاحص، بالترتيب والترقيم نفسيهما.'
      ] },
      { h2: 'ما المطابقات التي يجب تجهيزها للفحص الضريبي في مصر؟' },
      { p: 'يجب تجهيز أربع مطابقات لكل سنة مفتوحة، لأنها تجيب عن معظم أسئلة الفحص قبل أن تُطرح. وكل منها تربط ثلاثة مصادر: ما أقرّت به الشركة، وما تُظهره الدفاتر، وما تملكه المصلحة أو ستقارن به.' },
      { table: {
        caption: 'الاستعداد للفحص الضريبي في مصر: المطابقات الأساسية',
        head: ['المطابقة', 'ما تقارنه', 'ما يعنيه الفرق عادةً', 'التكرار'],
        rows: [
          ['إقرارات القيمة المضافة والفواتير والإيصالات الإلكترونية والدفاتر', 'ضريبة المخرجات والمدخلات في الإقرار، والمستندات المقبولة على منظومة المصلحة، وحسابات القيمة المضافة في الدفاتر', 'مستندات مرفوضة أو ناقصة، وإشعارات دائنة متأخرة، وضريبة مدخلات على فواتير بلا فاتورة إلكترونية مقبولة', 'شهريًا، قبل تقديم الإقرار'],
          ['المرتبات وضريبة كسب العمل والأجور التأمينية', 'كشف المرتبات، وإقرارات وتسويات ضريبة المرتبات، والأجور المبلّغ عنها للتأمينات الاجتماعية', 'بدلات أو مزايا تُعالج بطرق مختلفة، والمعيّنون والمستقيلون، وعاملون غير مؤمّن عليهم', 'شهريًا، مع تسوية سنوية'],
          ['الخصم تحت حساب الضريبة', 'رصيد الخصم الدائن في الدفاتر، والنماذج الربع سنوية، وكشف المصلحة بالمبالغ المخصومة', 'مدفوعات بلا خصم، وتصنيفات خاطئة، ونماذج متأخرة أو غير مقدمة', 'ربع سنوي'],
          ['إقرار الضريبة على الدخل والقوائم المالية', 'الربح المحاسبي، والتسويات الضريبية، والربح الضريبي في الإقرار', 'تكاليف غير واجبة الخصم، ومخصصات، وفروق إهلاك، وبنود الأطراف المرتبطة', 'سنويًا، مع الإقرار']
        ]
      } },
      { h3: 'القيمة المضافة والفواتير والإيصالات الإلكترونية' },
      { p: 'مطابقة القيمة المضافة هي الأهم، لأن المصلحة تملك بالفعل كل فاتورة وإيصال إلكتروني مقبول. قارن كل شهر ثلاث مجموعات: مستندات في الدفاتر لم تُقبل، ومستندات مقبولة غير مسجلة، ومستندات تختلف قيمتها أو تاريخها. الطريقة في مقال [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]]، وأسباب الإعداد المعتادة في [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية الشائعة في {lat}Odoo{/lat}]]، وجانب البيع للمستهلك في [[blog/egypt-e-receipt-b2c/|دليلنا عن الإيصال الإلكتروني]].' },
      { p: 'وضريبة المدخلات والتكاليف تحتاج إلى فاتورة إلكترونية مقبولة: فوفق ملخص {lat}EY{/lat} لتعديلات القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat}، يلزم إثبات التكاليف بفواتير إلكترونية اعتبارًا من يوليو {lat}2023{/lat} وبإيصالات إلكترونية اعتبارًا من يناير {lat}2025{/lat}، وإلا لا تُقبل لأغراض الضريبة على الدخل وضريبة المدخلات، مع استثناءات يجوز لوزير المالية تقريرها.' },
      { h3: 'المرتبات والتأمينات الاجتماعية' },
      { p: 'يخصم صاحب العمل ضريبة المرتبات ويوردها شهريًا، خلال {lat}15{/lat} يومًا من نهاية الشهر الذي صُرفت فيه، وفق {lat}KPMG{/lat}. وسيقارن الفاحص كشف المرتبات بإقرارات ضريبة كسب العمل وبالأجور المبلّغ عنها للتأمينات الاجتماعية؛ فجهّز هذه المطابقة الثلاثية لكل سنة، ووثّق معالجة كل بدل وميزة.' },
      { h3: 'نماذج الخصم والإضافة' },
      { p: 'الجهات التي تخصم الضريبة تقدّم نموذج الخصم ربع السنوي (المعروف بين المحاسبين بنموذج {lat}41{/lat}) خلال شهر من نهاية الربع وتورّد الضريبة معه، وفق {lat}KPMG{/lat}. طابق رصيد الدفاتر بالنماذج وبكشف المصلحة، واحتفظ بقائمة الموردين المعفين أو ذوي التصنيف المختلف مع السبب.' },
      { h2: 'كيف ترد الشركة على نتائج الفحص الضريبي؟' },
      { p: 'ترد الشركة على نتائج الفحص بندًا بندًا، كتابةً، وبالأدلة، وتقرر سريعًا ما تقبله وما تنازع فيه. وناقش مسودة الملاحظات مع الفاحص قبل صدور النتيجة متى أمكن، فسوء الفهم الذي يُصحَّح في هذه المرحلة لا يكلف شيئًا.' },
      { ul: [
        'اقبل الصحيح، وعالج سببه حتى لا يتكرر في السنة المفتوحة التالية.',
        'نازع في الخطأ بالمستندات لا بالآراء: المطابقة، والعقد، والفاتورة الإلكترونية المقبولة، وسجل المرتبات.',
        'عند الإخطار بالنتيجة يبدأ ميعاد الطعن: {lat}30{/lat} يومًا عادةً وفق القانون رقم {lat}206{/lat} لسنة {lat}2020{/lat}، بحسب {lat}Andersen{/lat}. والربط الذي لا يُطعن عليه في الميعاد يصبح نهائيًا.',
        'حافظ على اتساق موقفك عبر السنوات؛ فقبول بند في سنة والمنازعة فيه في أخرى يضعف الموقفين.'
      ] },
      { p: 'والمسار الكامل بعد الإخطار في دليلنا عن [[blog/egypt-tax-disputes-objection-appeal/|الطعن الضريبي ولجان الطعن في مصر]].' },
      { h2: 'كيف تحتفظ بالملف الضريبي بين فحص وآخر؟' },
      { p: 'احتفظ بالملف الضريبي أرشيفًا حيًا لكل ضريبة ولكل سنة، يُبنى أثناء الإقفال لا يُعاد تركيبه عند وصول الإخطار. والإقفال السنوي هو اللحظة الطبيعية لتثبيته، كما في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]].' },
      { ul: [
        'لكل سنة: الإقرارات المقدمة وإثباتات السداد، والمطابقات الأربع، والقوائم المالية المعتمدة، والحسابات الضريبية.',
        'المستندات المؤيدة مفهرسة بحسب بند المطابقة الذي تؤيده.',
        'المراسلات مع المصلحة، والنماذج الواردة، وتاريخ استلام كل منها.',
        'سجل الملاحظات: الملاحظة، والسنة، والقرار (قبول أو منازعة)، والحالة، والضابط الذي يمنع التكرار.'
      ] },
      { h2: 'ما بنود قائمة الاستعداد للفحص الضريبي؟' },
      { p: 'تؤكد قائمة الاستعداد للفحص الضريبي، لكل سنة مفتوحة، أن الإقرارات والمطابقات والأدلة موجودة ومتسقة. استخدمها كل ربع سنة، لا عند وصول الإخطار فقط.' },
      { ul: [
        'حصر السنوات المفتوحة لكل ضريبة، ومكان ملف كل منها.',
        'تقديم كل الإقرارات، ومنها الصفرية، مع إثباتات السداد.',
        'مطابقة شهرية للقيمة المضافة بالفواتير والإيصالات الإلكترونية المقبولة، مع تفسير كل فرق.',
        'مطابقة شهرية للمرتبات بضريبة كسب العمل وبالأجور التأمينية.',
        'مطابقة ربع سنوية للخصم تحت حساب الضريبة بالنماذج وبكشف المصلحة.',
        'مطابقة سنوية لإقرار الضريبة على الدخل بالقوائم المالية.',
        'حصر المعاملات مع الأطراف المرتبطة والإفصاح عنها، مع مستندات تسعير المعاملات حيث تلزم.',
        'سجل العقود ومعالجة ضريبة الدمغة لكل منها.',
        'سجل ملاحظات الفحوص السابقة، مع ما طُبّق من علاج.',
        'تحديث العنوان المسجل وبيانات التواصل الإلكتروني لدى المصلحة، حتى تصل الإخطارات إلى الشخص الصحيح.'
      ] },
      { p: 'ينفّذ [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] مراجعات الاستعداد للفحص انطلاقًا من الدفاتر والإقرارات وبيانات منظومة المصلحة، ويرافق العملاء خلال الفحص. هذا الدليل معلومات عامة حتى {lat}30{/lat} نوفمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ فمدد التقادم والمواعيد تتوقف على وقائع حالتك، فأكّدها مع مستشارك الضريبي.' }
    ],
    faq: [
      { q: 'كم سنة تحتفظ الشركة بمستنداتها الضريبية في مصر؟', a: 'تذكر {lat}EY{/lat} أن القانون رقم {lat}206{/lat} لسنة {lat}2020{/lat} يُلزم بالاحتفاظ بالدفاتر والسجلات، ومنها الفواتير، خمس سنوات بعد تقديم الإقرار. وعمليًا احتفظ بملف كل سنة حتى تُغلق بربط نهائي، وقد يتأخر ذلك.' },
      { q: 'هل يجوز للفاحص طلب مستندات سنة أُغلقت بالفعل؟', a: 'السنة المغلقة بربط نهائي لا يُعاد فحصها عادةً، لكن مستنداتها قد تظل مهمة، مثلًا لتأييد أرصدة افتتاحية أو موقف متكرر في سنة مفتوحة. احتفظ بالملف حتى تُغلق كل السنوات المرتبطة.' },
      { q: 'ما أكثر ملاحظة تتكرر في الفحص الضريبي في مصر؟', a: 'من خبرتنا، الفروق بين إقرار القيمة المضافة والمستندات المقبولة على منظومة الفاتورة الإلكترونية والدفاتر من أكثرها تكرارًا، تليها فروق المرتبات وثغرات الخصم تحت حساب الضريبة. والثلاث يمكن اكتشافها ومعالجتها شهريًا قبل أي فحص.' },
      { q: 'هل نقبل ملاحظات الفاحص لننهي الفحص أسرع؟', a: 'اقبل الصحيح منها فقط. فقبول ملاحظة خاطئة يصنع سابقة لكل سنة مفتوحة أخرى. قرر بندًا بندًا وبالأدلة، واطعن في الميعاد على ما تختلف فيه.' },
      { q: 'هل يعني الفحص أن الشركة مشتبه في تهربها؟', a: 'لا. الفحص جزء روتيني من الإدارة الضريبية، ومعظم الملاحظات فروق في الإثبات أو التوقيت أو التفسير. والرد بمطابقات منظمة هو أسرع طريق لإغلاقها.' }
    ],
    sources: [
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الإدارة الضريبية للشركات (مدة التقادم)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: '{lat}EY Global Tax News{/lat}، صدور قانون الإجراءات الضريبية الموحد في مصر ({lat}22{/lat} أكتوبر {lat}2020{/lat}، الاحتفاظ بالسجلات)', url: 'https://globaltaxnews.ey.com/news/2020-6376-egypt-introduces-unified-tax-procedures-law' },
      { label: '{lat}KPMG{/lat} مصر، الضرائب على الأعمال (ضريبة المرتبات ونماذج الخصم)', url: 'https://kpmg.com/eg/en/home/services/invest-in-egypt/business-taxation.html' },
      { label: '{lat}EY Global Tax News{/lat}، تعديلات قانون الضريبة على الدخل بالقانون رقم {lat}30{/lat} لسنة {lat}2023{/lat}', url: 'https://globaltaxnews.ey.com/news/2023-1290-egypt-introduces-amendments-to-the-income-tax-law' },
      { label: '{lat}PwC{/lat} الشرق الأوسط، الحزمة الثانية من التسهيلات الضريبية في مصر (القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat}، إمساك الدفاتر)', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: '{lat}Andersen{/lat} في مصر، الطعن الضريبي الفعّال وفق قانون الإجراءات الضريبية الموحد', url: 'https://eg.andersen.com/unified-tax/' }
    ]
  }
};
