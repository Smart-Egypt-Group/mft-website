// 37. Journal entry testing: criteria, checklist and full-population testing from Odoo
module.exports = {
  en: {
    slug: 'journal-entry-testing-checklist',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where every journal line passes through a row of filters, weekend, round amount, unusual user, late posting, with the few lines that remain glowing cyan for review.' },
    date: '2027-01-19',
    title: 'Journal entry testing: criteria, checklist and full-population testing from Odoo',
    metaTitle: 'Journal Entry Testing Checklist (with Odoo)',
    dek: 'Journal entry testing is how auditors respond to the risk that management overrides controls. Here are the selection criteria auditors use, a checklist for preparing a complete extract from Odoo, and how to test the full population instead of a sample.',
    description: 'Journal entry testing checklist: selection criteria under ISA 240, how to extract and reconcile the full population from Odoo, and how to clear exceptions.',
    keywords: [
      'journal entry testing',
      'journal entry testing checklist',
      'ISA 240 journal entries',
      'management override of controls',
      'full population testing journal entries',
      'Odoo journal items export audit'
    ],
    about: ['Journal entry testing', 'ISA 240 (Revised)', 'Management override of controls', 'Odoo Accounting', 'Full-population testing'],
    answer: 'Journal entry testing is the auditor’s mandatory response to the risk that management overrides controls. Under ISA 240 the auditor tests entries made at the period end and considers entries throughout the period, selecting them with criteria such as unusual users, timing, accounts, descriptions and round amounts. The company’s job is to provide a complete extract, reconciled to the trial balance, with user, date, source and approval fields.',
    takeaways: [
      'Journal entry testing is required by ISA 240 whatever the auditor’s assessment of controls, because management can override them.',
      'The revised ISA 240 has a separate section on management override, and commentators highlight evidence about the completeness of the journal entry population.',
      'The first test is not a criterion but a reconciliation: the extract must agree to the trial balance, opening to closing, before any selection is meaningful.',
      'Common criteria include period-end and post-closing entries, unusual users, weekend or late-night postings, seldom-used accounts, round amounts, missing descriptions and entries that bypass normal approval.',
      'Odoo holds the fields needed for testing; with a full extract, every criterion can be run over the whole population and only the exceptions need explanation.'
    ],
    body: [
      { p: 'Every year, auditors ask finance teams for “the journal entry listing”, and every year a number of companies discover that their extract does not agree to the trial balance, misses the user who posted each entry, or excludes entries from some journals. This article explains why journal entry testing exists, the criteria auditors usually apply, a practical checklist for preparing the extract from Odoo, and how to run the same tests over the full population yourself, as of 8 December 2026.' },
      { p: 'The aim is preparation, not second-guessing your auditor. A company that tests its own journals before the auditor does has the explanations ready, fixes weak controls earlier, and spends less time in audit fieldwork. The context for why auditors will press harder from 2027 is in [[blog/isa-240-revised-fraud-standard/|what the revised ISA 240 changes]].' },
      { h2: 'Why do auditors test journal entries?' },
      { p: 'Because management is in a position to override controls that otherwise appear effective, and the most direct way to do it is to record a journal entry. ISA 240 therefore requires the auditor to design procedures to test the appropriateness of journal entries and other adjustments, whatever the assessed risk. ICAEW’s guidance on journals testing describes this as mandatory irrespective of the risks of management override. The revised ISA 240, effective for periods beginning on or after 15 December 2026, groups this work in a separate section on management override, together with the review of estimates for bias and unpredictability in procedures.' },
      { p: 'The procedure has three parts in practice: inquiries of people involved in financial reporting about inappropriate or unusual activity relating to journal entries; selection of entries made at the end of the period; and consideration of whether entries throughout the period also need testing. The selection is guided by criteria, and those criteria are where a company can prepare.' },
      { h2: 'What criteria do auditors use to select journal entries?' },
      { p: 'Auditor guidance, such as the CPA Canada implementation tool and the ISA application material, describes characteristics that fraudulent entries often have. None of these characteristics means an entry is wrong. They are reasons to look, and most entries selected will have ordinary explanations.' },
      { table: {
        caption: 'Common journal entry selection criteria and what they look for',
        head: ['Criterion', 'What it looks for', 'Typical ordinary explanation'],
        rows: [
          ['Period-end and post-closing entries', 'Entries dated at or after the period end, or posted after the close', 'Accruals, provisions, audit adjustments'],
          ['Unusual or unexpected users', 'Entries posted by people who do not normally post journals, including senior management or IT', 'Cover during leave, system administration'],
          ['Unusual timing', 'Entries posted on weekends, public holidays or late at night', 'Month-end close pressure, scheduled jobs'],
          ['Seldom-used or unrelated accounts', 'Entries to accounts with little activity, or unusual account combinations', 'Annual entries, reclassifications'],
          ['Round amounts or repeated endings', 'Amounts like 100,000.00 or a repeated last digit pattern', 'Estimates, fixed fees, budgets'],
          ['Missing or vague descriptions', 'No reference, no narration, or text like “adjustment”', 'Poor practice rather than intent'],
          ['Manual entries to automated accounts', 'Manual journals to revenue, receivables, inventory, bank or tax accounts normally fed by subledgers', 'Corrections, migrations'],
          ['Bypassed approval', 'Entries posted without the normal review, or created and posted by the same person', 'Small entities with limited staff'],
          ['Reversals and re-postings', 'Entries reversed soon after the period end', 'Accrual reversals, error corrections']
        ]
      } },
      { p: 'The auditor combines criteria with their understanding of the entity: where the fraud risks are, which accounts are subject to estimates, which processes are manual. A retailer and a construction company will not get the same selection.' },
      { h2: 'What makes the extract complete?' },
      { p: 'Completeness comes first. An extract that does not reconcile to the trial balance gives no assurance, however good the criteria. Before testing anything, the auditor will want to show that the population is complete, and commentators on the revised ISA 240 highlight this point. Prepare the reconciliation yourself.' },
      { ol: [
        'Opening balances per account in the extract equal the prior-year closing trial balance.',
        'Opening balance plus the movement in the extract equals the closing trial balance, account by account.',
        'The extract covers every journal: sales, purchases, bank, cash, miscellaneous, inventory valuation, payroll, opening and closing entries.',
        'The extract includes entries in all states that matter: posted entries for the balances, and a separate list of draft or cancelled entries for review.',
        'The record count and total debits and credits are documented, so the auditor can verify the file received is the file produced.'
      ] },
      { h2: 'How do you prepare the extract from Odoo?' },
      { p: 'Odoo stores each line of every journal entry as a journal item, with the fields needed for testing. Exact menu names vary by version and by installed modules, but the approach is the same. Work from the list of journal items, remove default filters, group or filter by date for the period, and export the fields below. For large populations, an export through the API or a read-only database connection is more reliable than the browser.' },
      { table: {
        caption: 'Odoo journal items: fields to include in an audit extract',
        head: ['Field', 'Why it matters'],
        rows: [
          ['Entry number and journal', 'Identifies the entry and its source (sales, purchase, bank, miscellaneous)'],
          ['Accounting date', 'The date that determines the period; used for cut-off and period-end selection'],
          ['Created on and created by', 'When and by whom the entry was created; used for timing and user criteria'],
          ['Last updated on and by', 'Shows changes after creation'],
          ['Status', 'Posted, draft or cancelled'],
          ['Account, partner, analytic', 'For account combination and related-party criteria'],
          ['Debit, credit, currency', 'For amount criteria and reconciliation'],
          ['Reference and label', 'For description criteria'],
          ['Origin document', 'Whether the entry came from an invoice, payment, stock move or was manual']
        ]
      } },
      { p: 'Two Odoo settings strengthen the evidence. Lock dates, under the accounting menu, prevent changes to closed periods; Odoo’s year-end documentation recommends locking the previous year so auditors can review without entries changing, and records exceptions in the company’s chatter. And access rights decide who can post manual entries in the first place, which is the subject of [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
      { h2: 'Journal entry testing checklist' },
      { p: 'Use this checklist before the auditor’s request arrives, ideally at an interim date and again at year end.' },
      { ul: [
        'Extract all journal items for the full period, all journals, with the fields listed above.',
        'Reconcile the extract to the opening and closing trial balance; document record count and totals.',
        'List draft and cancelled entries separately and explain why each exists.',
        'Identify manual entries (no origin document) and confirm each has a description and support.',
        'Run each selection criterion over the full population and record the number of hits.',
        'For each hit, attach the explanation and support, or escalate it as a red flag needing explanation.',
        'Check entries created and posted by the same user, and entries posted by users outside finance.',
        'Review entries posted after the period end but dated within it, and reversals in the first weeks of the new period.',
        'Confirm the prior-year lock date is set and review any exceptions logged.',
        'Summarise results for the CFO and, where there is one, the audit committee.'
      ] },
      { h2: 'Why test the full population instead of a sample?' },
      { p: 'Because with data in an ERP the cost of testing everything is close to the cost of testing a sample, and the result is stronger. A sample tells you about the entries you picked. Running every criterion over every entry tells you exactly how many entries meet each criterion, so the explanation effort goes where it is needed. Auditors still decide their own procedures and may sample from the hits, but your full-population results make their work faster. We compare the approaches in [[blog/full-population-testing-ai-vs-sampling/|full-population testing vs sampling]].' },
      { quote: 'Testing every journal is no longer the expensive option. Explaining the ones you never looked at is.' },
      { h2: 'What do you do with the exceptions?' },
      { p: 'Treat each exception as a question, not a conclusion. Most will be cleared quickly with a document: an accrual schedule, a payroll file, a reclassification approved by the controller. Some will reveal weak practice, such as entries without descriptions, which you fix going forward. A small number may need deeper review. Describe these accurately as red flags needing explanation, escalate them through the normal channel, and avoid any premature label. Patterns are often more informative than single entries: repeated weekend postings by one user, or a recurring manual adjustment to revenue each quarter, deserve a control fix even when each entry is explained. For how AI tools help score patterns, see [[blog/ai-financial-fraud-detection/|AI in financial fraud detection]].' },
      { h2: 'How often should a company test its own journals?' },
      { p: 'Monthly is the practical target for companies with an ERP, as part of the close. A short monthly run of the criteria catches problems while the people who posted the entries still remember why, which is much cheaper than reconstructing explanations twelve months later. The monthly close routine in [[blog/month-end-close-checklist-odoo/|the month-end close checklist for Odoo]] is the natural place to add it.' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT does not sign statutory audit opinions. We prepare and test journal entry populations for companies before their auditors do: complete extracts reconciled to the trial balance, criteria run over every entry, and exceptions documented with support. The SEG platform reads Odoo read-only and checks the full population, not a sample, with each finding kept with its evidence and approved by a named MFT reviewer before release.' }
    ],
    faq: [
      { q: 'Is journal entry testing required in every audit?', a: 'Yes. ISA 240 requires the auditor to test the appropriateness of journal entries and other adjustments in every audit, because management can override controls. The extent and the criteria depend on the auditor’s risk assessment.' },
      { q: 'What is a non-standard journal entry?', a: 'A manual or automated entry used to record non-recurring, unusual transactions or adjustments, as opposed to routine entries generated by subledgers. Non-standard entries may not be subject to the same controls as routine ones, which is why auditors focus on them.' },
      { q: 'Can we give the auditor a PDF of the general ledger?', a: 'It is better not to. Auditors need data they can filter and reconcile, with user and date fields. Provide a structured file, such as CSV or XLSX, with a reconciliation to the trial balance.' },
      { q: 'Does a journal entry flagged by a criterion mean something is wrong?', a: 'No. Criteria identify entries worth looking at. Most have ordinary explanations, such as accruals or reclassifications. Document the explanation; escalate only what cannot be explained, and describe it as a red flag needing explanation.' },
      { q: 'How does the revised ISA 240 affect journal entry testing?', a: 'It places journal entry testing in a separate section on management override, alongside the review of estimates for bias and unpredictability in procedures, and commentators note a focus on the completeness of the population. It applies to audits of periods beginning on or after 15 December 2026.' }
    ],
    sources: [
      { label: 'IAASB, ISA 240 (Revised), The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: 'ICAEW, Journals testing: meeting ISA 240 and the role of automated software tools', url: 'https://www.icaew.com/technical/audit-and-assurance/audit/risk-assessment-internal-control-and-response/journals-testing-meeting-isa-240-and-the-role-of-automated-software-tools' },
      { label: 'ICAEW, Management override (implementing ISAs)', url: 'https://www.icaew.com/technical/audit-and-assurance/faculty-resources/implementing-isas/management-override' },
      { label: 'CPA Canada, Implementation tool for auditors: testing journal entries and responding to the risk of management override of controls', url: 'https://www.cpacanada.ca/business-and-accounting-resources/audit-and-assurance/canadian-auditing-standards-cas/publications/journal-entry-testing-management-override-fraud' },
      { label: 'AUASB, Additional considerations that may inform the auditor when selecting journal entries and other adjustments for testing', url: 'https://standards.auasb.gov.au/node/2059' },
      { label: 'Odoo, Year-end closing (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  },
  ar: {
    slug: 'journal-entry-testing-checklist',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء، يمر فيها كل سطر قيد عبر صف من المرشحات، عطلة نهاية الأسبوع والمبلغ المقرب والمستخدم غير المعتاد والترحيل المتأخر، وتتوهج الأسطر القليلة المتبقية باللون السماوي للمراجعة.' },
    date: '2027-01-19',
    title: 'اختبار القيود اليومية: المعايير وقائمة الفحص واختبار المجتمع كاملًا من {lat}Odoo{/lat}',
    metaTitle: 'قائمة فحص اختبار القيود اليومية من {lat}Odoo{/lat}',
    dek: 'اختبار القيود اليومية هو استجابة المراجع لخطر تجاوز الإدارة للضوابط. إليك معايير الاختيار التي يستخدمها المراجعون، وقائمة فحص لتجهيز ملف كامل من {lat}Odoo{/lat}، وكيف تختبر المجتمع كاملًا بدل العينة.',
    description: 'قائمة فحص اختبار القيود اليومية: معايير الاختيار وفق {lat}ISA 240{/lat}، وكيف تستخرج المجتمع كاملًا من {lat}Odoo{/lat} وتطابقه، وكيف تعالج الاستثناءات.',
    keywords: [
      'اختبار القيود اليومية',
      'قائمة فحص القيود اليومية',
      'تجاوز الإدارة للضوابط',
      'معيار المراجعة 240 القيود',
      'اختبار المجتمع كاملا',
      'تصدير قيود اليومية من أودو'
    ],
    about: ['اختبار القيود اليومية', 'معيار المراجعة {lat}ISA 240{/lat} (المعدل)', 'تجاوز الإدارة للضوابط', 'محاسبة {lat}Odoo{/lat}', 'اختبار المجتمع كاملًا'],
    answer: 'اختبار القيود اليومية استجابة إلزامية من المراجع لخطر تجاوز الإدارة للضوابط. فوفق {lat}ISA 240{/lat} يختبر المراجع القيود المسجلة في نهاية الفترة وينظر في القيود على مدار الفترة، ويختارها بمعايير مثل المستخدم غير المعتاد والتوقيت والحسابات والوصف والمبالغ المقربة. ودور الشركة أن تقدم ملفًا كاملًا مطابقًا لميزان المراجعة، يتضمن المستخدم والتاريخ والمصدر والاعتماد.',
    takeaways: [
      'يشترط {lat}ISA 240{/lat} اختبار القيود اليومية أيًا كان تقييم المراجع للضوابط، لأن الإدارة تستطيع تجاوزها.',
      'يخصص المعيار المعدل قسمًا مستقلًا لتجاوز الإدارة للضوابط، ويبرز المعلقون أدلة اكتمال مجتمع القيود.',
      'الاختبار الأول ليس معيار اختيار بل مطابقة: يجب أن يتطابق الملف مع ميزان المراجعة من الافتتاحي إلى الختامي قبل أن يكون لأي اختيار معنى.',
      'من المعايير الشائعة: قيود نهاية الفترة وما بعد الإقفال، والمستخدمون غير المعتادين، والترحيل في العطلات أو آخر الليل، والحسابات نادرة الاستخدام، والمبالغ المقربة، وغياب الوصف، وتجاوز الاعتماد المعتاد.',
      'يحتفظ {lat}Odoo{/lat} بالحقول اللازمة للاختبار؛ ومع ملف كامل يمكن تشغيل كل معيار على المجتمع كله، فلا يحتاج إلى تفسير إلا الاستثناءات.'
    ],
    body: [
      { p: 'كل عام يطلب المراجعون من الإدارات المالية «كشف القيود اليومية»، وكل عام تكتشف شركات أن ملفها لا يطابق ميزان المراجعة، أو يخلو من اسم المستخدم الذي رحّل كل قيد، أو يستبعد قيود بعض اليوميات. يشرح هذا المقال سبب وجود اختبار القيود اليومية، والمعايير التي يطبقها المراجعون عادة، وقائمة فحص عملية لتجهيز الملف من {lat}Odoo{/lat}، وكيف تشغل الاختبارات نفسها على المجتمع كاملًا بنفسك، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'الغرض هو الاستعداد، لا التشكيك في عمل مراجعك. فالشركة التي تختبر قيودها قبل المراجع تكون تفسيراتها جاهزة، وتصلح ضوابطها الضعيفة مبكرًا، وتقضي وقتًا أقل في العمل الميداني. وسبب ضغط المراجعين الأكبر اعتبارًا من {lat}2027{/lat} تجده في [[blog/isa-240-revised-fraud-standard/|ما الذي يغيره المعيار {lat}ISA 240{/lat} المعدل]].' },
      { h2: 'لماذا يختبر المراجعون القيود اليومية؟' },
      { p: 'لأن الإدارة في موقع يسمح لها بتجاوز ضوابط تبدو فعالة، وأقصر طريق لذلك هو تسجيل قيد يومية. لذلك يشترط {lat}ISA 240{/lat} أن يصمم المراجع إجراءات لاختبار ملاءمة القيود اليومية والتسويات الأخرى أيًا كان الخطر المقدر. ويصف إرشاد معهد المحاسبين القانونيين في إنجلترا وويلز {lat}(ICAEW){/lat} هذا الاختبار بأنه إلزامي بصرف النظر عن تقدير خطر تجاوز الإدارة. ويجمع المعيار المعدل، الساري على الفترات التي تبدأ في {lat}15{/lat} ديسمبر {lat}2026{/lat} أو بعده، هذا العمل في قسم مستقل لتجاوز الإدارة، مع مراجعة التقديرات بحثًا عن التحيز وعنصر عدم التوقع في الإجراءات.' },
      { p: 'وللإجراء عمليًا ثلاثة أجزاء: الاستفسار من العاملين في إعداد التقارير المالية عن أي نشاط غير ملائم أو غير معتاد يتعلق بالقيود، واختيار القيود المسجلة في نهاية الفترة، والنظر فيما إذا كانت القيود على مدار الفترة تحتاج أيضًا إلى اختبار. ويُوجَّه الاختيار بمعايير، وهذه المعايير هي ما تستطيع الشركة الاستعداد له.' },
      { h2: 'ما المعايير التي يختار بها المراجعون القيود؟' },
      { p: 'تصف أدلة المراجعين، مثل أداة التطبيق الصادرة عن {lat}CPA Canada{/lat} والمواد التطبيقية للمعيار، خصائص تتسم بها القيود المغشوشة غالبًا. ولا تعني أي من هذه الخصائص أن القيد خاطئ؛ إنها أسباب للنظر، ومعظم القيود المختارة لها تفسيرات عادية.' },
      { table: {
        caption: 'معايير شائعة لاختيار القيود اليومية وما تبحث عنه',
        head: ['المعيار', 'ما يبحث عنه', 'التفسير العادي المعتاد'],
        rows: [
          ['قيود نهاية الفترة وما بعد الإقفال', 'قيود مؤرخة في نهاية الفترة أو بعدها، أو مرحّلة بعد الإقفال', 'مستحقات، ومخصصات، وتسويات المراجعة'],
          ['مستخدمون غير معتادين', 'قيود رحّلها أشخاص لا يرحّلون قيودًا عادة، ومنهم الإدارة العليا أو تقنية المعلومات', 'تغطية إجازة، أو إدارة النظام'],
          ['توقيت غير معتاد', 'قيود مرحّلة في عطلات نهاية الأسبوع أو العطلات الرسمية أو آخر الليل', 'ضغط الإقفال الشهري، ومهام مجدولة'],
          ['حسابات نادرة الاستخدام أو غير مترابطة', 'قيود على حسابات قليلة الحركة، أو تركيبات حسابات غير معتادة', 'قيود سنوية، وإعادة تبويب'],
          ['مبالغ مقربة أو نهايات متكررة', 'مبالغ مثل {lat}100,000.00{/lat} أو نمط متكرر في آخر رقم', 'تقديرات، وأتعاب ثابتة، وموازنات'],
          ['وصف غائب أو غامض', 'لا مرجع ولا شرح، أو عبارة مثل «تسوية»', 'ضعف ممارسة لا قصد'],
          ['قيود يدوية على حسابات آلية', 'قيود يدوية على الإيرادات أو العملاء أو المخزون أو البنك أو الضرائب التي تغذيها الدفاتر المساعدة عادة', 'تصحيحات، أو ترحيل بيانات'],
          ['تجاوز الاعتماد', 'قيود رُحّلت دون المراجعة المعتادة، أو أنشأها ورحّلها الشخص نفسه', 'منشآت صغيرة بعدد موظفين محدود'],
          ['عكس القيود وإعادة ترحيلها', 'قيود عُكست بعد نهاية الفترة بقليل', 'عكس المستحقات، وتصحيح الأخطاء']
        ]
      } },
      { p: 'ويجمع المراجع بين هذه المعايير وفهمه للمنشأة: أين مخاطر الغش، وأي الحسابات تخضع للتقدير، وأي الدورات يدوية. فلن يحصل تاجر تجزئة وشركة مقاولات على الاختيار نفسه.' },
      { h2: 'ما الذي يجعل الملف كاملًا؟' },
      { p: 'الاكتمال أولًا. فالملف الذي لا يطابق ميزان المراجعة لا يقدم أي تأكيد مهما كانت المعايير جيدة. وقبل اختبار أي شيء سيريد المراجع أن يثبت اكتمال المجتمع، وهي نقطة يبرزها المعلقون على المعيار المعدل. جهز المطابقة بنفسك.' },
      { ol: [
        'الأرصدة الافتتاحية لكل حساب في الملف تساوي ميزان المراجعة الختامي للسنة السابقة.',
        'الرصيد الافتتاحي مضافًا إليه حركة الملف يساوي ميزان المراجعة الختامي، حسابًا بحساب.',
        'يغطي الملف كل اليوميات: المبيعات والمشتريات والبنك والنقدية والمتنوعة وتقييم المخزون والرواتب وقيود الافتتاح والإقفال.',
        'يتضمن الملف القيود بكل الحالات المهمة: المرحّلة للأرصدة، وقائمة مستقلة بالمسودات والملغاة للمراجعة.',
        'يُوثق عدد السجلات وإجمالي المدين والدائن، حتى يتحقق المراجع من أن الملف الذي تسلمه هو الملف الذي أُنتج.'
      ] },
      { h2: 'كيف تجهز الملف من {lat}Odoo{/lat}؟' },
      { p: 'يحفظ {lat}Odoo{/lat} كل سطر من كل قيد بوصفه بند يومية، ومعه الحقول اللازمة للاختبار. وتختلف أسماء القوائم بحسب الإصدار والتطبيقات المثبتة، لكن المنهج واحد: اعمل من قائمة بنود اليومية، وأزل المرشحات الافتراضية، ورشّح بتاريخ الفترة، وصدّر الحقول أدناه. وفي المجتمعات الكبيرة يكون التصدير عبر واجهة البرمجة أو اتصال قراءة فقط بقاعدة البيانات أوثق من المتصفح.' },
      { table: {
        caption: 'بنود اليومية في {lat}Odoo{/lat}: الحقول الواجب تضمينها في ملف المراجعة',
        head: ['الحقل', 'لماذا يهم'],
        rows: [
          ['رقم القيد واليومية', 'يحدد القيد ومصدره (مبيعات، مشتريات، بنك، متنوعة)'],
          ['التاريخ المحاسبي', 'التاريخ الذي يحدد الفترة؛ يُستخدم في القطع واختيار قيود نهاية الفترة'],
          ['تاريخ الإنشاء ومنشئ القيد', 'متى أُنشئ القيد ومن أنشأه؛ يُستخدم في معياري التوقيت والمستخدم'],
          ['آخر تعديل وتاريخه', 'يُظهر التغييرات بعد الإنشاء'],
          ['الحالة', 'مرحّل أو مسودة أو ملغى'],
          ['الحساب والشريك والحساب التحليلي', 'لمعايير تركيبة الحسابات والأطراف ذات العلاقة'],
          ['المدين والدائن والعملة', 'لمعايير المبالغ وللمطابقة'],
          ['المرجع والبيان', 'لمعايير الوصف'],
          ['المستند الأصلي', 'هل جاء القيد من فاتورة أو دفعة أو حركة مخزون أم كان يدويًا']
        ]
      } },
      { p: 'وهناك إعدادان في {lat}Odoo{/lat} يقويان الدليل. الأول تواريخ الإقفال في قائمة المحاسبة، وهي تمنع التعديل في الفترات المقفلة؛ وتوصي وثائق {lat}Odoo{/lat} لإقفال نهاية السنة بقفل السنة السابقة حتى يراجع المراجعون دون أن تتغير القيود، وتُسجل الاستثناءات في سجل محادثة الشركة. والثاني صلاحيات الوصول التي تحدد من يرحّل القيود اليدوية أصلًا، وهو موضوع مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
      { h2: 'قائمة فحص اختبار القيود اليومية' },
      { p: 'استخدم هذه القائمة قبل وصول طلب المراجع، ويفضل في تاريخ مرحلي ثم في نهاية السنة.' },
      { ul: [
        'استخرج كل بنود اليومية عن الفترة كاملة ومن كل اليوميات، بالحقول المذكورة أعلاه.',
        'طابق الملف مع ميزان المراجعة الافتتاحي والختامي، ووثق عدد السجلات والإجماليات.',
        'اعرض المسودات والقيود الملغاة في قائمة مستقلة وفسر سبب وجود كل منها.',
        'حدد القيود اليدوية (بلا مستند أصلي) وتأكد أن لكل منها وصفًا ومستندًا مؤيدًا.',
        'شغّل كل معيار اختيار على المجتمع كاملًا وسجل عدد النتائج.',
        'أرفق لكل نتيجة تفسيرها ومستندها، أو ارفعها مؤشرًا يحتاج إلى تفسير.',
        'افحص القيود التي أنشأها ورحّلها المستخدم نفسه، والقيود التي رحّلها مستخدمون من خارج المالية.',
        'راجع القيود المرحّلة بعد نهاية الفترة والمؤرخة داخلها، والقيود المعكوسة في الأسابيع الأولى من الفترة الجديدة.',
        'تأكد من ضبط تاريخ إقفال السنة السابقة وراجع أي استثناءات مسجلة.',
        'لخص النتائج للمدير المالي، وللجنة المراجعة إن وجدت.'
      ] },
      { h2: 'لماذا تختبر المجتمع كاملًا بدل العينة؟' },
      { p: 'لأن تكلفة اختبار كل شيء حين تكون البيانات في نظام تخطيط موارد تقارب تكلفة اختبار عينة، والنتيجة أقوى. العينة تخبرك عن القيود التي اخترتها، أما تشغيل كل معيار على كل قيد فيخبرك بالضبط كم قيدًا ينطبق عليه كل معيار، فيتجه جهد التفسير إلى حيث يلزم. ويبقى للمراجع أن يحدد إجراءاته وقد يأخذ عينة من النتائج، لكن نتائجك على المجتمع كاملًا تسرّع عمله. ونقارن بين المنهجين في [[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع كاملًا مقابل العينات]].' },
      { quote: 'اختبار كل القيود لم يعد الخيار المكلف؛ المكلف هو تفسير القيود التي لم تنظر فيها أبدًا.' },
      { h2: 'ماذا تفعل بالاستثناءات؟' },
      { p: 'تعامل مع كل استثناء بوصفه سؤالًا لا استنتاجًا. يُغلق معظمها سريعًا بمستند: جدول مستحقات، أو ملف رواتب، أو إعادة تبويب اعتمدها المراقب المالي. وبعضها يكشف ممارسة ضعيفة، كقيود بلا وصف، فتصلحها مستقبلًا. وعدد قليل قد يحتاج إلى مراجعة أعمق؛ صفه بدقة بأنه مؤشر يحتاج إلى تفسير، وارفعه عبر المسار المعتاد، وتجنب أي وصف متسرع. والأنماط غالبًا أبلغ من القيود المفردة: ترحيل متكرر في عطلات نهاية الأسبوع من مستخدم واحد، أو تسوية يدوية متكررة على الإيرادات كل ربع، يستحقان إصلاح الضابط حتى لو فُسر كل قيد على حدة. ولكيف تساعد أدوات الذكاء الاصطناعي في تقييم الأنماط اقرأ [[blog/ai-financial-fraud-detection/|الذكاء الاصطناعي في كشف الاحتيال المالي]].' },
      { h2: 'كم مرة تختبر الشركة قيودها بنفسها؟' },
      { p: 'شهريًا هو الهدف العملي للشركات التي تعمل على نظام تخطيط موارد، ضمن الإقفال. فالتشغيل الشهري القصير للمعايير يلتقط المشكلات بينما لا يزال من رحّل القيود يتذكر سببها، وهذا أرخص كثيرًا من إعادة بناء التفسيرات بعد اثني عشر شهرًا. وروتين الإقفال في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في {lat}Odoo{/lat}]] هو المكان الطبيعي لإضافته.' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'لا توقع {lat}MFT{/lat} تقارير المراجعة القانونية. نجهز مجتمعات القيود ونختبرها للشركات قبل مراجعيها: ملفات كاملة مطابقة لميزان المراجعة، ومعايير تُشغَّل على كل قيد، واستثناءات موثقة بمستنداتها. وتقرأ منصة {lat}SEG{/lat} نظام {lat}Odoo{/lat} للقراءة فقط وتفحص المجتمع كاملًا لا عينة منه، وتُحفظ كل ملاحظة مع دليلها ويعتمدها مراجع مسمّى من {lat}MFT{/lat} قبل إصدارها.' }
    ],
    faq: [
      { q: 'هل اختبار القيود اليومية مطلوب في كل مراجعة؟', a: 'نعم. يشترط {lat}ISA 240{/lat} أن يختبر المراجع ملاءمة القيود اليومية والتسويات الأخرى في كل مراجعة، لأن الإدارة تستطيع تجاوز الضوابط. ويتوقف المدى والمعايير على تقييم المراجع للمخاطر.' },
      { q: 'ما القيد غير النمطي؟', a: 'قيد يدوي أو آلي يُستخدم لتسجيل معاملات أو تسويات غير متكررة أو غير معتادة، بخلاف القيود الروتينية التي تولدها الدفاتر المساعدة. وقد لا تخضع القيود غير النمطية للضوابط نفسها التي تخضع لها الروتينية، ولذلك يركز عليها المراجعون.' },
      { q: 'هل نسلم المراجع ملف {lat}PDF{/lat} لدفتر الأستاذ العام؟', a: 'الأفضل ألا تفعل. يحتاج المراجع إلى بيانات يستطيع ترشيحها ومطابقتها، بحقول المستخدم والتاريخ. قدم ملفًا منظمًا مثل {lat}CSV{/lat} أو {lat}XLSX{/lat} مع مطابقة لميزان المراجعة.' },
      { q: 'هل يعني انطباق معيار على قيد أن فيه خطأ؟', a: 'لا. المعايير تحدد القيود التي تستحق النظر، ومعظمها له تفسيرات عادية كالمستحقات أو إعادة التبويب. وثق التفسير، ولا ترفع إلا ما لا يمكن تفسيره، وصفه بأنه مؤشر يحتاج إلى تفسير.' },
      { q: 'كيف يؤثر المعيار {lat}ISA 240{/lat} المعدل في اختبار القيود؟', a: 'يضع اختبار القيود في قسم مستقل لتجاوز الإدارة، مع مراجعة التقديرات بحثًا عن التحيز وعدم التوقع في الإجراءات، ويشير المعلقون إلى تركيزه على اكتمال المجتمع. ويسري على مراجعة الفترات التي تبدأ في {lat}15{/lat} ديسمبر {lat}2026{/lat} أو بعده.' }
    ],
    sources: [
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، معيار {lat}ISA 240{/lat} المعدل', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: '{lat}ICAEW{/lat}، اختبار القيود: الوفاء بمتطلبات {lat}ISA 240{/lat} ودور الأدوات الآلية', url: 'https://www.icaew.com/technical/audit-and-assurance/audit/risk-assessment-internal-control-and-response/journals-testing-meeting-isa-240-and-the-role-of-automated-software-tools' },
      { label: '{lat}ICAEW{/lat}، تجاوز الإدارة للضوابط (تطبيق المعايير الدولية للمراجعة)', url: 'https://www.icaew.com/technical/audit-and-assurance/faculty-resources/implementing-isas/management-override' },
      { label: '{lat}CPA Canada{/lat}، أداة تطبيق للمراجعين: اختبار القيود اليومية والاستجابة لخطر تجاوز الإدارة للضوابط', url: 'https://www.cpacanada.ca/business-and-accounting-resources/audit-and-assurance/canadian-auditing-standards-cas/publications/journal-entry-testing-management-override-fraud' },
      { label: '{lat}AUASB{/lat}، اعتبارات إضافية عند اختيار القيود اليومية والتسويات الأخرى للاختبار', url: 'https://standards.auasb.gov.au/node/2059' },
      { label: '{lat}Odoo{/lat}، إقفال نهاية السنة (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  }
};
