// 13. ERP data readiness for AI: master data, chart of accounts, taxes, analytics and a data-quality scorecard
module.exports = {
  en: {
    slug: 'erp-data-readiness-for-ai',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a master-data table with two duplicate records merging into one and a missing field, the cleaned record highlighted in cyan.' },
    date: '2026-11-30',
    title: 'ERP data readiness for AI: clean the master data before the models',
    metaTitle: 'ERP Data Readiness for AI: Master Data Checklist',
    dek: 'AI reads your ledger exactly as it is. Duplicate vendors, vague accounts and missing tax codes become confident wrong answers. Here is how to get ERP data ready, test by test.',
    description: 'ERP data readiness for AI: chart of accounts, vendor, customer and product master data, tax codes, analytics, attachments, data ownership and a scorecard.',
    keywords: [
      'ERP data readiness for AI',
      'data quality for AI in ERP',
      'master data cleanup Odoo',
      'duplicate vendors and customers',
      'chart of accounts design for AI',
      'data quality scorecard'
    ],
    about: ['Data quality', 'Master data management', 'Chart of accounts', 'Artificial intelligence', 'Odoo'],
    answer: 'ERP data readiness for AI means the ledger and its master data are complete, consistent, unique and owned before any AI tool reads them. In practice that is a chart of accounts with one meaning per account, one record per vendor, customer and product, correct tax codes, mandatory analytics, source documents attached, and a named owner for each data set, measured on a scorecard every month.',
    takeaways: [
      'AI does not fix bad data; it repeats it faster and explains it more convincingly.',
      'Start with uniqueness and completeness of vendors, customers and products, then the chart of accounts, then tax codes and analytics.',
      'Every data set needs a named owner who approves changes, not only a team that enters them.',
      'A monthly scorecard with a dimension, a test and an owner turns data quality from a project into a control.',
      'Clean in sequence and freeze the fixed areas, or the old errors come back through new entries.'
    ],
    body: [
      { p: 'A finance manager switches on an AI assistant and asks a simple question: who are our ten largest suppliers this year? The answer is wrong, and nobody notices for a week. One supplier is set up three times under slightly different names, so its spend is split and it drops off the list, while a generic “sundry suppliers” card climbs to the top. The model did exactly what it was asked. The data was not ready.' },
      { p: 'That is the whole argument of this guide. ERP data readiness for AI is not an IT project and not a one-off migration task; it is the work of making the ledger say one clear thing about each account, partner and product, and keeping it that way. Our [[blog/ai-in-accounting-guide-2026/|practical guide to AI in accounting]] maps where AI helps. This article covers what has to be true about the data before any of it is safe to switch on.' },
      { h2: 'What does ERP data readiness for AI mean?' },
      { p: 'ERP data readiness for AI is the state in which the chart of accounts, the master data and the transaction history are complete, accurate, consistent, unique and owned well enough that an automated tool can read them without a person correcting every answer. It is measured, not assumed: each dimension has a test, a threshold and a named owner.' },
      { p: 'Five dimensions matter most for finance data:' },
      { ul: [
        'Completeness: every mandatory field is filled, for example tax ID, payment terms, analytic account.',
        'Uniqueness: one real-world vendor, customer or product has one record.',
        'Consistency: the same thing is coded the same way every time, for example the same expense always hits the same account.',
        'Validity: values follow the rules, such as a correctly formatted tax registration number or a tax code that exists in the current tax law.',
        'Traceability: every posted entry can be followed to its source document and to the user who created and approved it.'
      ] },
      { h2: 'Why does AI make data quality more urgent, not less?' },
      { p: 'AI makes data quality more urgent because it turns errors into fluent conclusions. A person reading a messy report sees the mess; a summary written by a model hides it inside a confident sentence. A matching model trained on past bank reconciliations also learns past mistakes as if they were rules.' },
      { p: 'The NIST AI Risk Management Framework (AI RMF 1.0, released January 2023) treats the data an AI system relies on as part of the risk to be mapped and measured, not as a given. In our close and audit work the pattern is consistent: the first month of any AI pilot is spent finding data problems that were always there. Better to find them on purpose, before the pilot, with the tests below.' },
      { h2: 'How should the chart of accounts be designed for AI?' },
      { p: 'A chart of accounts is ready for AI when each account has one meaning, a correct account type and a clear owner. Odoo’s documentation explains that the account type drives the reports and the year-end closing treatment, so a wrong type misleads every report built on it, human or automated.' },
      { ul: [
        'One meaning per account. “Other expenses” and “miscellaneous” accounts are where classification goes to die; cap their use and review them monthly.',
        'Correct account type for every account, checked against how the balance is used in the statements.',
        'Allow reconciliation only where items are matched, such as receivables, payables and clearing accounts. Odoo’s documentation notes that only journal items on accounts with this option appear as matching candidates in bank reconciliation.',
        'Archive duplicate or obsolete accounts instead of leaving two accounts that mean the same thing.',
        'Document a short description of what belongs in each account; that description is what a person, or an AI agent, uses to decide where an entry goes.'
      ] },
      { p: 'If the chart is being redesigned, do it at a period boundary and map old to new accounts so trends stay comparable. Our [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]] covers the setup sequence.' },
      { h2: 'How do you clean vendor, customer and product master data?' },
      { p: 'You clean master data by removing duplicates, filling mandatory fields and then locking who may create or change a record. Duplicates come first because every other test is distorted while one vendor is split across three records.' },
      { h3: 'Vendors and customers' },
      { ul: [
        'Find duplicates by tax ID, bank account, email, phone and a normalised name (remove “Co.”, “LLC”, spaces and punctuation before comparing).',
        'Odoo can merge selected contacts from the list view; its documentation warns that merging is irreversible and that it can look for other duplicates by email, name, company flag, VAT and parent company. Odoo’s Data Cleaning app adds rule-based deduplication on Enterprise. Review every merge pair before confirming.',
        'Make tax ID, address, payment terms and the default payable or receivable account mandatory in your onboarding procedure.',
        'Change bank details only through a controlled request, with a call-back to a known contact and a second approver. A changed bank account is the master-data edit with the highest fraud risk, as explained in [[blog/ai-financial-fraud-detection/|AI financial fraud detection]].'
      ] },
      { h3: 'Products' },
      { ul: [
        'One product per real item, with a consistent internal reference and unit of measure.',
        'A product category that carries the right income, expense and stock valuation accounts, because the category decides the posting. See [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo, FIFO and AVCO]].',
        'The correct default sales and purchase taxes on each product.',
        'Archive products that are no longer sold instead of renaming them for a new item; renaming rewrites history.'
      ] },
      { h2: 'What about tax codes, analytic accounts and attachments?' },
      { p: 'Tax codes, analytics and attachments are the three areas where missing data most often surfaces as an external finding. Each needs a rule, a test and an owner.' },
      { p: 'Tax codes. Every taxable line needs a tax that exists in the current law and maps to the right box of the return. Odoo uses fiscal positions to adapt taxes and accounts automatically by partner or transaction type, so a wrong fiscal position on a partner silently applies the wrong tax to every document. Test monthly that each tax used maps to a return line, as described in [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]].' },
      { p: 'Analytic accounts. If management reports by branch, project or cost centre, analytics are not optional. Odoo’s documentation explains that an analytic plan set as Mandatory blocks confirmation of an entry with no analytic account selected, and that percentages apply per plan. Use that setting rather than relying on reminders.' },
      { p: 'Attachments. An AI tool that explains an entry needs the source document. In Odoo, attachments can be centralised in the Documents app, which creates a folder per journal type; a bill without its PDF is an entry that no reviewer, human or AI, can verify. Test the share of vendor bills posted without an attachment.' },
      { h2: 'Who owns the data? Ownership and stewardship' },
      { p: 'Data ownership means one named manager is accountable for the quality of a data set and approves changes to it; stewardship means the people who maintain it day to day follow the rules that owner sets. Without an owner, data quality belongs to everyone and therefore to no one.' },
      { table: {
        caption: 'A simple data ownership map for a mid-size finance function',
        head: ['Data set', 'Owner (approves rules and changes)', 'Steward (maintains daily)'],
        rows: [
          ['Chart of accounts', 'Finance manager or CFO', 'Chief accountant'],
          ['Vendor master and bank details', 'Finance manager', 'Payables accountant, with purchasing'],
          ['Customer master and credit limits', 'Finance manager with sales head', 'Receivables accountant'],
          ['Product master and categories', 'Operations or supply chain head', 'Inventory controller, with accounting for categories'],
          ['Taxes and fiscal positions', 'Finance manager, with tax adviser', 'Tax accountant'],
          ['User access rights', 'General manager', 'System administrator']
        ]
      } },
      { p: 'Keep the creator of a record separate from its approver, especially for vendors and bank details. Our note on [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] shows how.' },
      { h2: 'What does a data-quality scorecard look like?' },
      { p: 'A data-quality scorecard is a short monthly table of tests, each with a dimension, a pass threshold and an owner, reviewed at the close like any other control. Start with eight to ten tests; more than that and nobody reads it.' },
      { table: {
        caption: 'Starter data-quality scorecard for ERP data before AI (thresholds set by the owner)',
        head: ['Dimension', 'Test', 'Owner'],
        rows: [
          ['Uniqueness', 'Vendors sharing a tax ID, bank account or normalised name', 'Finance manager'],
          ['Uniqueness', 'Customers sharing a tax ID or email', 'Finance manager'],
          ['Completeness', 'Active vendors and customers missing tax ID or payment terms', 'Payables and receivables leads'],
          ['Completeness', 'Expense and revenue lines posted without an analytic account', 'Chief accountant'],
          ['Validity', 'Taxable lines with no tax or a tax not mapped to a return line', 'Tax accountant'],
          ['Consistency', 'Share of expenses posted to “other” or “miscellaneous” accounts', 'Chief accountant'],
          ['Traceability', 'Vendor bills posted without an attached source document', 'Payables lead'],
          ['Traceability', 'Bank detail changes without a second approver', 'Finance manager'],
          ['Validity', 'Products with no category or a category with wrong accounts', 'Inventory controller']
        ]
      } },
      { p: 'Report the trend, not only the count. A test that drops to zero and stays there may mean the problem is fixed, or that the test is broken; check it once a quarter.' },
      { h2: 'In what order should you clean ERP data?' },
      { ol: [
        'Freeze: agree who may create vendors, customers, products and accounts during the cleanup, and stop free creation.',
        'Measure: run the scorecard once to get a baseline. Keep it; it is the evidence that the cleanup worked.',
        'Deduplicate partners: vendors first (cash goes out there), then customers. Review every merge pair.',
        'Complete mandatory fields on active partners only; archive inactive ones rather than fixing them.',
        'Fix the chart of accounts: types, reconciliation flags, duplicate accounts, descriptions.',
        'Fix product categories and default taxes, then fiscal positions on partners.',
        'Switch on enforcement: mandatory analytic plans, attachment rules, approval for bank detail changes.',
        'Re-run the scorecard, sign it off, and repeat it every month at the close, alongside the [[blog/month-end-close-checklist-odoo/|month-end close checklist]].'
      ] },
      { p: 'Do not clean history by editing posted entries. Correct going forward, and document the known historical issues so the AI tool, and the auditor, can be told which periods to read with care.' },
      { h2: 'What goes wrong most often?' },
      { ul: [
        'Cleaning without freezing: the duplicates come back within weeks through new entries.',
        'Merging in bulk without review: two genuinely different companies with similar names become one, and their balances mix.',
        'Fixing data in a spreadsheet export and never in the system, so the next report starts from the old errors.',
        'No owner: the scorecard is produced but nobody is accountable for the red lines.',
        'Treating readiness as a gate passed once, instead of a monthly control.'
      ] },
      { p: 'Once the scorecard is green for two or three closes, the data is ready for the next step: [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo read-only for continuous auditing]] and the features mapped in [[blog/odoo-20-ai-features-accounting/|Odoo 20’s AI features for accounting]]. At MFT we run this cleanup as the first phase of every [[services/odoo-erp/|Odoo engagement]], because every later control depends on it.' }
    ],
    faq: [
      { q: 'How long does an ERP data cleanup take before using AI?', a: 'It depends on the number of active partners and products and on how long free creation has been allowed. What matters more than speed is sequence: freeze creation, measure, deduplicate, complete, then enforce. A cleanup without enforcement has to be repeated.' },
      { q: 'Can AI itself be used to clean master data?', a: 'Yes, for finding candidates: near-duplicate names, inconsistent coding and missing fields are good tasks for automated matching. The decision to merge, archive or recode should stay with the data owner, because a wrong merge is irreversible in Odoo and mixes balances.' },
      { q: 'Should we clean historical transactions as well?', a: 'Generally no. Correcting posted entries in closed periods creates more risk than it removes. Fix master data and rules going forward, and document known historical issues so readers of past periods, including AI tools and auditors, know where to be careful.' },
      { q: 'What is the difference between a data owner and a data steward?', a: 'The owner is the manager accountable for a data set: they set the rules and approve changes. The steward maintains the data day to day under those rules. Separating the two also supports segregation of duties for sensitive records such as vendor bank details.' },
      { q: 'Which data problem should be fixed first?', a: 'Duplicate vendors, because they distort spend analysis, enable duplicate payments and hide bank detail changes. Duplicate customers come next, because they distort credit limits and receivable ageing.' }
    ],
    sources: [
      { label: 'Odoo 19.0 documentation, "Chart of accounts"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'Odoo 18.0 documentation, "Merge contacts"', url: 'https://www.odoo.com/documentation/18.0/applications/essentials/contacts/merge.html' },
      { label: 'Odoo 19.0 documentation, "Data Cleaning"', url: 'https://www.odoo.com/documentation/19.0/applications/productivity/data_cleaning.html' },
      { label: 'Odoo 20.0 documentation, "Analytic accounting"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo 19.0 documentation, "Fiscal positions (tax and account mapping)"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/taxes/fiscal_positions.html' },
      { label: 'NIST, "Artificial Intelligence Risk Management Framework (AI RMF 1.0)", NIST AI 100-1, January 2023', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' }
    ]
  },
  ar: {
    slug: 'erp-data-readiness-for-ai',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر جدول بيانات أساسية فيه سجلان مكرران يندمجان في سجل واحد وحقل ناقص، والسجل بعد تنظيفه مُبرز باللون السماوي.' },
    date: '2026-11-30',
    title: 'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي: نظّف البيانات الأساسية قبل النماذج',
    metaTitle: 'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي: قائمة فحص عملية',
    dek: 'الذكاء الاصطناعي يقرأ دفاترك كما هي. الموردون المكررون والحسابات المبهمة وأكواد الضريبة الناقصة تتحول إلى إجابات واثقة وخاطئة. هكذا تجهّز بيانات النظام، اختبارًا اختبارًا.',
    description: 'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي: تصميم دليل الحسابات، وتنظيف بيانات الموردين والعملاء والأصناف، وأكواد الضريبة، ومراكز التكلفة، والمرفقات، وملكية البيانات، وبطاقة قياس الجودة.',
    keywords: [
      'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي',
      'جودة البيانات في نظام {lat}ERP{/lat}',
      'تنظيف البيانات الأساسية في أودو',
      'تكرار العملاء والموردين',
      'تصميم دليل الحسابات',
      'بطاقة قياس جودة البيانات'
    ],
    about: ['جودة البيانات', 'إدارة البيانات الأساسية', 'دليل الحسابات', 'الذكاء الاصطناعي', '{lat}Odoo{/lat}'],
    answer: 'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي تعني أن الدفاتر وبياناتها الأساسية مكتملة ومتسقة وغير مكررة ولها مالك واضح قبل أن تقرأها أي أداة ذكية. عمليًا: دليل حسابات لكل حساب فيه معنى واحد، وسجل واحد لكل مورد وعميل وصنف، وأكواد ضريبة صحيحة، ومراكز تكلفة إلزامية، ومستندات مرفقة، ومالك مسمّى لكل مجموعة بيانات، مع بطاقة قياس شهرية.',
    takeaways: [
      'الذكاء الاصطناعي لا يصلح البيانات السيئة، بل يكررها أسرع ويشرحها بإقناع أكبر.',
      'ابدأ بعدم تكرار الموردين والعملاء والأصناف واكتمال بياناتهم، ثم دليل الحسابات، ثم الضرائب ومراكز التكلفة.',
      'كل مجموعة بيانات تحتاج مالكًا مسمّى يعتمد التعديلات، لا فريقًا يُدخلها فقط.',
      'بطاقة قياس شهرية فيها البُعد والاختبار والمالك تحوّل جودة البيانات من مشروع إلى ضابط رقابي.',
      'نظّف بترتيب، وأغلق باب الإنشاء الحر، وإلا عادت الأخطاء القديمة مع القيود الجديدة.'
    ],
    body: [
      { p: 'يشغّل مدير مالي مساعدًا ذكيًا ويسأله سؤالًا بسيطًا: من أكبر عشرة موردين لدينا هذا العام؟ تأتي الإجابة خاطئة، ولا ينتبه أحد لأسبوع كامل. فأحد الموردين مسجّل ثلاث مرات بأسماء متقاربة، فتوزّعت مشترياته وسقط من القائمة، بينما صعد إلى القمة حساب عام اسمه «موردون متنوعون». النموذج نفّذ المطلوب بدقة، لكن البيانات لم تكن جاهزة.' },
      { p: 'هذه هي فكرة المقال كلها. جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي ليست مشروع تقنية معلومات ولا مهمة ترحيل لمرة واحدة، بل هي العمل الذي يجعل الدفاتر تقول شيئًا واحدًا واضحًا عن كل حساب وكل طرف وكل صنف، وتبقى كذلك. يرسم [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]] أين يفيد الذكاء الاصطناعي، أما هنا فنشرح ما يجب أن يكون صحيحًا في البيانات قبل تشغيل أي من ذلك بأمان.' },
      { h2: 'ما معنى جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي؟' },
      { p: 'جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي هي الحالة التي يكون فيها دليل الحسابات والبيانات الأساسية وتاريخ المعاملات مكتملًا ودقيقًا ومتسقًا وغير مكرر وله مالك، بدرجة تسمح لأداة آلية بقراءته دون أن يصحح شخص كل إجابة. وهي تُقاس ولا تُفترض: لكل بُعد اختبار وحد قبول ومالك مسمّى.' },
      { p: 'خمسة أبعاد هي الأهم في البيانات المالية:' },
      { ul: [
        'الاكتمال: كل حقل إلزامي مملوء، كالرقم الضريبي وشروط السداد ومركز التكلفة.',
        'عدم التكرار: لكل مورد أو عميل أو صنف حقيقي سجل واحد فقط.',
        'الاتساق: الشيء نفسه يُكوَّد بالطريقة نفسها كل مرة، فالمصروف نفسه يذهب دائمًا إلى الحساب نفسه.',
        'الصلاحية: القيم تتبع القواعد، كرقم تسجيل ضريبي بصيغة صحيحة أو كود ضريبة موجود في القانون الساري.',
        'التتبع: كل قيد مرحّل يمكن تتبعه إلى مستنده الأصلي وإلى من أنشأه ومن اعتمده.'
      ] },
      { h2: 'لماذا يجعل الذكاء الاصطناعي جودة البيانات أكثر إلحاحًا؟' },
      { p: 'لأنه يحوّل الأخطاء إلى استنتاجات سلسة. فمن يقرأ تقريرًا مضطربًا يرى الاضطراب، أما الملخص الذي يكتبه نموذج فيخفيه داخل جملة واثقة. ونموذج المطابقة الذي يتعلم من تسويات بنكية سابقة يتعلم أخطاءها أيضًا كأنها قواعد.' },
      { p: 'ويعامل إطار {lat}NIST{/lat} لإدارة مخاطر الذكاء الاصطناعي ({lat}AI RMF 1.0{/lat} الصادر في يناير {lat}2023{/lat}) البيانات التي يعتمد عليها النظام جزءًا من المخاطر التي يجب تحديدها وقياسها، لا أمرًا مسلّمًا به. وفي أعمال الإقفال والمراجعة التي نقوم بها يتكرر النمط نفسه: الشهر الأول من أي تجربة ذكاء اصطناعي يذهب في اكتشاف مشكلات بيانات كانت موجودة دائمًا. والأفضل أن تكتشفها عمدًا قبل التجربة، بالاختبارات التالية.' },
      { h2: 'كيف يُصمَّم دليل الحسابات ليكون جاهزًا للذكاء الاصطناعي؟' },
      { p: 'يكون دليل الحسابات جاهزًا حين يكون لكل حساب معنى واحد ونوع صحيح ومالك واضح. وتوضح وثائق {lat}Odoo{/lat} أن نوع الحساب يحدد التقارير ومعالجة إقفال السنة، فالنوع الخاطئ يضلل كل تقرير مبني عليه، بشريًا كان أو آليًا.' },
      { ul: [
        'معنى واحد لكل حساب. حسابات «مصروفات أخرى» و«متنوعة» هي حيث يضيع التبويب؛ ضع سقفًا لاستخدامها وراجعها شهريًا.',
        'نوع صحيح لكل حساب، يُفحص مقابل طريقة استخدام رصيده في القوائم المالية.',
        'خيار السماح بالتسوية فقط حيث تُطابَق البنود، كالعملاء والموردين والحسابات الوسيطة. وتذكر وثائق {lat}Odoo{/lat} أن بنود الحسابات التي فُعّل فيها هذا الخيار وحدها تظهر كمرشحات للمطابقة في التسوية البنكية.',
        'أرشفة الحسابات المكررة أو المهجورة بدل ترك حسابين بالمعنى نفسه.',
        'وصف قصير لما يدخل في كل حساب؛ هذا الوصف هو ما يعتمد عليه الموظف، أو وكيل الذكاء الاصطناعي، لتحديد أين يذهب القيد.'
      ] },
      { p: 'وإن كنت ستعيد تصميم الدليل، فافعل ذلك عند حد فترة، واربط الحسابات القديمة بالجديدة لتبقى الاتجاهات قابلة للمقارنة. ويشرح مقال [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق محاسبة {lat}Odoo{/lat}]] تسلسل الإعداد.' },
      { h2: 'كيف تنظّف بيانات الموردين والعملاء والأصناف؟' },
      { p: 'تنظّفها بإزالة التكرار، ثم استكمال الحقول الإلزامية، ثم تقييد من يحق له إنشاء السجل أو تعديله. والتكرار أولًا، لأن كل اختبار آخر يتشوّه ما دام مورد واحد موزعًا على ثلاثة سجلات.' },
      { h3: 'الموردون والعملاء' },
      { ul: [
        'ابحث عن التكرار بالرقم الضريبي والحساب البنكي والبريد الإلكتروني والهاتف والاسم بعد توحيده (احذف «شركة» و«ش.م.م» والمسافات وعلامات الترقيم قبل المقارنة).',
        'يتيح {lat}Odoo{/lat} دمج جهات اتصال مختارة من شاشة القائمة، وتحذّر وثائقه من أن الدمج لا يمكن التراجع عنه، وأنه يمكن البحث عن تكرارات أخرى بالبريد والاسم وصفة الشركة والرقم الضريبي والشركة الأم. ويضيف تطبيق تنظيف البيانات ({lat}Data Cleaning{/lat}) في نسخة {lat}Enterprise{/lat} قواعد آلية لإزالة التكرار. راجع كل زوج قبل تأكيد دمجه.',
        'اجعل الرقم الضريبي والعنوان وشروط السداد وحساب الموردين أو العملاء الافتراضي إلزامية في إجراء فتح الحساب.',
        'لا تُغيَّر البيانات البنكية إلا بطلب مضبوط، مع اتصال تأكيدي بجهة معروفة ومعتمِد ثانٍ. فتغيير الحساب البنكي هو أخطر تعديل في البيانات الأساسية من حيث الاحتيال، كما في مقال [[blog/ai-financial-fraud-detection/|كشف الاحتيال المالي بالذكاء الاصطناعي]].'
      ] },
      { h3: 'الأصناف' },
      { ul: [
        'صنف واحد لكل بند حقيقي، بمرجع داخلي ووحدة قياس ثابتين.',
        'فئة صنف تحمل حسابات الإيراد والمصروف وتقييم المخزون الصحيحة، لأن الفئة هي التي تحدد الترحيل. انظر [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat} بطريقتي {lat}FIFO{/lat} والمتوسط المرجح]].',
        'ضرائب البيع والشراء الافتراضية الصحيحة على كل صنف.',
        'أرشفة الأصناف المتوقفة بدل إعادة تسميتها لبند جديد؛ فإعادة التسمية تعيد كتابة التاريخ.'
      ] },
      { h2: 'ماذا عن أكواد الضريبة ومراكز التكلفة والمرفقات؟' },
      { p: 'هذه هي المناطق الثلاث التي تظهر فيها البيانات الناقصة غالبًا كملاحظة خارجية، ولكل منها قاعدة واختبار ومالك.' },
      { p: 'أكواد الضريبة. كل سطر خاضع يحتاج ضريبة موجودة في القانون الساري ومربوطة بالبند الصحيح في الإقرار. ويستخدم {lat}Odoo{/lat} المراكز الضريبية ({lat}Fiscal positions{/lat}) لتعديل الضرائب والحسابات آليًا حسب الطرف أو نوع المعاملة، فالمركز الخاطئ على طرف يطبّق الضريبة الخطأ على كل مستنداته بصمت. افحص شهريًا أن كل ضريبة مستخدمة مربوطة ببند في الإقرار، كما في [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة في مصر من {lat}Odoo{/lat}]].' },
      { p: 'مراكز التكلفة (الحسابات التحليلية). إن كانت الإدارة تقيس الأداء حسب الفرع أو المشروع أو مركز التكلفة، فالتحليل ليس اختياريًا. وتوضح وثائق {lat}Odoo{/lat} أن الخطة التحليلية المضبوطة على «إلزامي» تمنع تأكيد قيد بلا حساب تحليلي، وأن النسب تُحتسب لكل خطة على حدة. استخدم هذا الإعداد بدل الاعتماد على التذكير.' },
      { p: 'المرفقات. الأداة الذكية التي تشرح قيدًا تحتاج مستنده الأصلي. وفي {lat}Odoo{/lat} يمكن تجميع المرفقات في تطبيق المستندات ({lat}Documents{/lat}) الذي ينشئ مجلدًا لكل نوع يومية؛ وفاتورة المورد بلا ملفها قيد لا يستطيع أي مراجع، بشريًا أو آليًا، التحقق منه. اختبر نسبة فواتير الموردين المرحّلة بلا مرفق.' },
      { h2: 'من يملك البيانات؟ الملكية والإشراف' },
      { p: 'ملكية البيانات تعني أن مديرًا مسمّى مسؤول عن جودة مجموعة بيانات ويعتمد التعديلات عليها، والإشراف يعني أن من يحدّثونها يوميًا يتبعون القواعد التي يضعها المالك. وبلا مالك تصبح جودة البيانات مسؤولية الجميع، أي مسؤولية لا أحد.' },
      { table: {
        caption: 'خريطة مبسطة لملكية البيانات في إدارة مالية متوسطة الحجم',
        head: ['مجموعة البيانات', 'المالك (يعتمد القواعد والتعديلات)', 'المشرف (يحدّث يوميًا)'],
        rows: [
          ['دليل الحسابات', 'المدير المالي', 'رئيس الحسابات'],
          ['بيانات الموردين وحساباتهم البنكية', 'المدير المالي', 'محاسب الموردين، مع المشتريات'],
          ['بيانات العملاء وحدود الائتمان', 'المدير المالي مع مدير المبيعات', 'محاسب العملاء'],
          ['بيانات الأصناف وفئاتها', 'مدير العمليات أو سلسلة الإمداد', 'مراقب المخزون، مع المحاسبة للفئات'],
          ['الضرائب والمراكز الضريبية', 'المدير المالي، مع المستشار الضريبي', 'محاسب الضرائب'],
          ['صلاحيات المستخدمين', 'المدير العام', 'مسؤول النظام']
        ]
      } },
      { p: 'افصل منشئ السجل عن معتمِده، خصوصًا للموردين والبيانات البنكية. ويشرح مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]] كيف تفعل ذلك.' },
      { h2: 'كيف تبدو بطاقة قياس جودة البيانات؟' },
      { p: 'بطاقة قياس جودة البيانات جدول شهري قصير من الاختبارات، لكل اختبار بُعد وحد قبول ومالك، يُراجع عند الإقفال كأي ضابط رقابي آخر. ابدأ بثمانية إلى عشرة اختبارات؛ فما يزيد على ذلك لا يقرؤه أحد.' },
      { table: {
        caption: 'بطاقة قياس أولية لجودة بيانات {lat}ERP{/lat} قبل الذكاء الاصطناعي (حدود القبول يحددها المالك)',
        head: ['البُعد', 'الاختبار', 'المالك'],
        rows: [
          ['عدم التكرار', 'موردون يشتركون في رقم ضريبي أو حساب بنكي أو اسم موحّد', 'المدير المالي'],
          ['عدم التكرار', 'عملاء يشتركون في رقم ضريبي أو بريد إلكتروني', 'المدير المالي'],
          ['الاكتمال', 'موردون وعملاء نشطون بلا رقم ضريبي أو شروط سداد', 'مسؤولا الموردين والعملاء'],
          ['الاكتمال', 'بنود مصروفات وإيرادات مرحّلة بلا حساب تحليلي', 'رئيس الحسابات'],
          ['الصلاحية', 'بنود خاضعة بلا ضريبة أو بضريبة غير مربوطة ببند في الإقرار', 'محاسب الضرائب'],
          ['الاتساق', 'نسبة المصروفات المرحّلة إلى حسابات «أخرى» أو «متنوعة»', 'رئيس الحسابات'],
          ['التتبع', 'فواتير موردين مرحّلة بلا مستند أصلي مرفق', 'مسؤول الموردين'],
          ['التتبع', 'تعديلات بيانات بنكية بلا معتمِد ثانٍ', 'المدير المالي'],
          ['الصلاحية', 'أصناف بلا فئة أو بفئة حساباتها خاطئة', 'مراقب المخزون']
        ]
      } },
      { p: 'اعرض الاتجاه لا العدد فقط. والاختبار الذي ينزل إلى الصفر ويبقى هناك قد يعني أن المشكلة حُلّت، أو أن الاختبار معطّل؛ افحصه مرة كل ربع سنة.' },
      { h2: 'بأي ترتيب تنظّف بيانات {lat}ERP{/lat}؟' },
      { ol: [
        'التجميد: اتفق على من يحق له إنشاء الموردين والعملاء والأصناف والحسابات أثناء التنظيف، وأوقف الإنشاء الحر.',
        'القياس: شغّل بطاقة القياس مرة لتحصل على خط أساس واحتفظ به؛ فهو دليل نجاح التنظيف.',
        'إزالة تكرار الأطراف: الموردون أولًا (فمنهم يخرج النقد)، ثم العملاء، مع مراجعة كل زوج.',
        'استكمال الحقول الإلزامية للأطراف النشطة فقط، وأرشفة غير النشطة بدل إصلاحها.',
        'إصلاح دليل الحسابات: الأنواع، وخيار التسوية، والحسابات المكررة، والأوصاف.',
        'إصلاح فئات الأصناف والضرائب الافتراضية، ثم المراكز الضريبية على الأطراف.',
        'تفعيل الإلزام: الخطط التحليلية الإلزامية، وقواعد المرفقات، واعتماد تعديل البيانات البنكية.',
        'إعادة تشغيل البطاقة واعتمادها، وتكرارها كل شهر عند الإقفال مع [[blog/month-end-close-checklist-odoo/|قائمة فحص الإقفال الشهري]].'
      ] },
      { p: 'لا تنظّف التاريخ بتعديل قيود مرحّلة. صحّح من الآن فصاعدًا، ووثّق المشكلات التاريخية المعروفة حتى تُبلَّغ الأداة الذكية، والمراجع، بالفترات التي تُقرأ بحذر.' },
      { h2: 'ما الأخطاء الأكثر تكرارًا؟' },
      { ul: [
        'التنظيف دون تجميد: يعود التكرار خلال أسابيع مع القيود الجديدة.',
        'الدمج الجماعي دون مراجعة: شركتان مختلفتان فعلًا بأسماء متقاربة تصبحان واحدة وتختلط أرصدتهما.',
        'إصلاح البيانات في ملف مُصدَّر وعدم إصلاحها في النظام، فيبدأ التقرير التالي من الأخطاء القديمة.',
        'غياب المالك: تُنتج البطاقة ولا يُسأل أحد عن الخانات الحمراء.',
        'اعتبار الجاهزية بوابة تُعبر مرة واحدة، لا ضابطًا شهريًا.'
      ] },
      { p: 'وحين تبقى البطاقة خضراء لإقفالين أو ثلاثة، تصبح البيانات جاهزة للخطوة التالية: [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} قراءةً فقط للمراجعة المستمرة]]، والخصائص المشروحة في [[blog/odoo-20-ai-features-accounting/|خصائص الذكاء الاصطناعي في {lat}Odoo 20{/lat} للمحاسبة]]. وفي {lat}MFT{/lat} نجعل هذا التنظيف المرحلة الأولى في كل [[services/odoo-erp/|مشروع {lat}Odoo{/lat}]]، لأن كل ضابط لاحق يعتمد عليه.' }
    ],
    faq: [
      { q: 'كم يستغرق تنظيف بيانات {lat}ERP{/lat} قبل استخدام الذكاء الاصطناعي؟', a: 'يتوقف ذلك على عدد الأطراف والأصناف النشطة وعلى مدة السماح بالإنشاء الحر. والأهم من السرعة هو الترتيب: تجميد الإنشاء، ثم القياس، ثم إزالة التكرار، ثم الاستكمال، ثم الإلزام. والتنظيف بلا إلزام يجب تكراره.' },
      { q: 'هل يمكن استخدام الذكاء الاصطناعي نفسه في تنظيف البيانات الأساسية؟', a: 'نعم، لاكتشاف المرشحين: الأسماء المتقاربة والتكويد غير المتسق والحقول الناقصة مهام مناسبة للمطابقة الآلية. أما قرار الدمج أو الأرشفة أو إعادة التكويد فيبقى عند مالك البيانات، لأن الدمج الخاطئ في {lat}Odoo{/lat} لا رجعة فيه ويخلط الأرصدة.' },
      { q: 'هل ننظّف المعاملات التاريخية أيضًا؟', a: 'غالبًا لا. فتصحيح قيود مرحّلة في فترات مقفلة يخلق مخاطر أكثر مما يزيل. أصلح البيانات الأساسية والقواعد من الآن، ووثّق المشكلات التاريخية المعروفة ليعرف قارئ الفترات السابقة، ومنهم الأدوات الذكية والمراجعون، أين يحتاط.' },
      { q: 'ما الفرق بين مالك البيانات والمشرف عليها؟', a: 'المالك هو المدير المسؤول عن مجموعة البيانات: يضع القواعد ويعتمد التعديلات. والمشرف يحدّث البيانات يوميًا وفق تلك القواعد. والفصل بينهما يدعم أيضًا الفصل بين المهام في السجلات الحساسة كالحسابات البنكية للموردين.' },
      { q: 'ما أول مشكلة بيانات يجب إصلاحها؟', a: 'تكرار الموردين، لأنه يشوّه تحليل المشتريات ويفتح الباب للصرف المكرر ويخفي تعديلات الحسابات البنكية. ويليه تكرار العملاء، لأنه يشوّه حدود الائتمان وأعمار الديون.' }
    ],
    sources: [
      { label: 'وثائق {lat}Odoo 19.0{/lat}، دليل الحسابات {lat}"Chart of accounts"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'وثائق {lat}Odoo 18.0{/lat}، دمج جهات الاتصال {lat}"Merge contacts"{/lat}', url: 'https://www.odoo.com/documentation/18.0/applications/essentials/contacts/merge.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، تنظيف البيانات {lat}"Data Cleaning"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/productivity/data_cleaning.html' },
      { label: 'وثائق {lat}Odoo 20.0{/lat}، المحاسبة التحليلية {lat}"Analytic accounting"{/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، المراكز الضريبية {lat}"Fiscal positions"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/taxes/fiscal_positions.html' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، إطار إدارة مخاطر الذكاء الاصطناعي {lat}(AI RMF 1.0, NIST AI 100-1){/lat}، يناير {lat}2023{/lat}', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' }
    ]
  }
};
