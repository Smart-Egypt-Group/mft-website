// 99. Multi-company in Odoo and consolidated financial statements: inter-company transactions, clearing, account mapping, multi-ledgers, eliminations, and what still needs a consolidation process (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-multi-company-consolidation',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a grid of app tiles with new modules marked, one tile lit in cyan.' },
    date: '2026-11-16',
    updated: '2026-12-09',
    title: 'Odoo multi-company consolidation: inter-company transactions, eliminations and consolidated statements',
    metaTitle: 'Odoo Multi-Company Consolidation: A Practical Guide',
    dek: 'Odoo can run a whole group in one database, mirror inter-company invoices and show a combined balance sheet. It does not decide what to eliminate. Here is what Odoo does natively, what stays a consolidation process, and the monthly routine that makes group statements reliable.',
    description: 'Odoo multi-company consolidation: inter-company transactions, clearing, account mapping, multi-ledgers, currency translation, eliminations and the group close.',
    keywords: [
      'Odoo multi-company consolidation',
      'Odoo consolidated financial statements',
      'Odoo inter-company transactions',
      'intercompany eliminations in Odoo',
      'Odoo multi-ledger consolidation',
      'Odoo multi-company setup',
      'IFRS 10 consolidation Odoo'
    ],
    about: ['Odoo multi-company', 'Odoo consolidation (multi-ledgers, account mapping, horizontal groups)', 'Inter-company transactions', 'IFRS 10 Consolidated Financial Statements', 'Egyptian Accounting Standard No. 42 (consolidated financial statements)'],
    answer: 'Odoo multi-company consolidation combines several legal entities in one database: inter-company invoices and orders can be mirrored automatically, accounts mapped across charts, consolidation adjustments kept in a separate ledger, and a combined balance sheet and P&L shown with each company’s contribution. Eliminations, unrealised profit, non-controlling interests and the investment entries remain a consolidation process you design and post.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, inter-company transactions can automatically create the counterpart vendor bill, sales order or purchase order in the other company, as draft or validated.',
      'Odoo’s consolidation tools are account mapping, multi-ledgers, the multi-company selector, horizontal groups and currency translation at historical, average and closing rates.',
      'The documentation does not describe automatic elimination of inter-company balances; you post eliminations in a consolidation adjustments journal that only the consolidation ledger includes.',
      'Use separate inter-company receivable and payable accounts per counterparty, and reconcile them every month before anyone looks at the consolidated figures.',
      'Odoo notes that enabling multi-company on a Standard plan moves the subscription to the Custom plan; check this before you design the group structure.',
      'Consolidated statements follow IFRS 10 in Saudi Arabia (IFRS as endorsed by SOCPA) and Egyptian Accounting Standard No. 42 in Egypt; Odoo produces the numbers, the standard decides the treatment.'
    ],
    body: [
      { p: 'Groups in Egypt and Saudi Arabia often grow by adding a company at a time: a trading company, then a factory, then a Saudi branch or subsidiary, then a holding company above them. Each has its own books, tax registration and auditor, and the owner wants one set of figures for the group. This guide explains what Odoo multi-company consolidation does natively, as documented in Odoo 19 and 20 documentation as of 9 December 2026, what remains a consolidation process outside the software’s automation, and the routine we use for a monthly group close.' },
      { h2: 'What is multi-company in Odoo, and when do you need it?' },
      { p: 'Multi-company in Odoo means several companies configured in one database, each with its own journals, taxes, fiscal localisation and documents, while some data, such as products and contacts, can be shared. Users can be given access to one or more companies and switch between them with the company selector.' },
      { p: 'Use separate companies for separate legal entities. Odoo’s documentation distinguishes them from branches, which are subdivisions of one legal entity sharing its journals, taxes and accounts, and which are not consolidated in the same way. A new product line or a department that is not a legal entity is usually better handled with analytic accounting; our guide to [[blog/odoo-analytic-accounting-budgets/|analytic accounting and budgets in Odoo]] covers that route.' },
      { p: 'Two design points matter from day one. Products are shared by default but their cost is company-specific, so the same item can carry a different cost in the factory and in the trading company. And Odoo’s documentation warns that enabling multi-company on a Standard plan triggers a move to the Custom plan; check the current terms on Odoo’s pricing page before you commit to the structure. The [[tools/odoo-scope-estimator/|Odoo scope estimator]] treats each extra entity as a cost driver.' },
      { h2: 'How do inter-company transactions work in Odoo?' },
      { p: 'Inter-company transactions in Odoo let one company in the database sell to or buy from another, with the counterpart document created automatically. You enable Inter-Company Transactions per company in the settings and choose which counterparts Odoo creates.' },
      { table: {
        caption: 'Odoo inter-company options, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Option', 'What Odoo does', 'Control to add'],
        rows: [
          ['Create Vendor Bills', 'When company A posts an invoice or credit note to company B, a bill or refund is created in B’s chosen purchase journal', 'B reviews the bill against the goods or service received before posting, if created as draft'],
          ['Create Sales Orders', 'When A confirms a purchase order with B, a sales order is created in B', 'Transfer pricing policy loaded as a price list, not typed per order'],
          ['Create Purchase Orders', 'When A confirms a sales order with B, a purchase order is created in B', 'Same price list on both sides, so margins eliminate cleanly'],
          ['Create as: Draft or Validated', 'Counterpart documents are created as drafts or validated automatically', 'Draft for the first months; validated only once matching is clean'],
          ['Synchronize transfers (developer mode)', 'Links one company’s delivery to the other’s receipt', 'Cut-off check at month end for goods in transit'],
          ['Intercompany clearing (Odoo 20)', 'When one company receives a payment for another company’s invoice, Odoo settles the customer and books balancing inter-company claims', 'Dedicated non-trade clearing accounts, reconciled monthly']
        ]
      } },
      { p: 'Fiscal positions and taxes must be right in both companies, as Odoo’s documentation stresses. An Egyptian company invoicing its Saudi affiliate is an export for VAT purposes on one side and an import on the other; the automation creates the documents, it does not decide the tax. Cross-border inter-company charges may also fall under transfer pricing rules, which MFT documents for review but does not certify.' },
      { h2: 'How does Odoo prepare consolidated financial statements?' },
      { p: 'Odoo prepares consolidated financial statements by combining five tools that its documentation describes, rather than through a separate consolidation module.' },
      { ol: [
        'Account mapping: accounts in one company are mapped to codes in another, so that, for example, five revenue accounts in a subsidiary report on one revenue line of the parent when the report is grouped by account code.',
        'Multi-ledgers: each company keeps a regular ledger that excludes its consolidation adjustment journals, while the consolidating company has a multi-ledger that includes all of them.',
        'Multi-company selector: selecting the consolidating company and making the others visible shows all journal items from the parent’s perspective.',
        'Horizontal groups: reports such as the balance sheet and P&L can show each company’s contribution side by side next to the total.',
        'Currency translation: equity at historical rates, P&L at the weighted average rate and other balance sheet accounts at the closing rate, using the rates of the company selected.'
      ] },
      { p: 'Odoo also offers a merge tool to turn similar accounts in several companies into one shared account. It is optional, and merged history cannot be fully unmerged, so decide deliberately. Our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|the Odoo chart of accounts for Egypt and Saudi Arabia]] explains how to design one group chart that maps cleanly to both localisations.' },
      { h2: 'What does Odoo not do for consolidation?' },
      { p: 'Odoo’s documentation describes where consolidation adjustments live, but not automatic rules that generate them. In practice, the following remain your consolidation process, posted as entries in the consolidation adjustments journal:' },
      { ul: [
        'Eliminating inter-company receivables and payables, and inter-company revenue and cost of sales.',
        'Eliminating unrealised profit in inventory still held by the buying company at the reporting date.',
        'Eliminating the parent’s investment against the subsidiary’s equity at acquisition, and recognising goodwill or a bargain purchase.',
        'Measuring non-controlling interests in profit and equity.',
        'Eliminating inter-company dividends and loans, and their interest.',
        'Aligning accounting policies across the group where subsidiaries differ, as IFRS 10 requires uniform policies.',
        'Disclosures: segment information, related parties and the notes the standard requires.'
      ] },
      { p: 'The standard sets the treatment. Saudi companies apply IFRS as endorsed by SOCPA, including IFRS 10 on consolidated financial statements; Egyptian companies apply Egyptian Accounting Standard No. 42, published by the Financial Regulatory Authority; check the FRA site for the current amended text. Saudi groups preparing for IFRS 18 should also read [[blog/ifrs-18-saudi-companies-odoo/|IFRS 18 for Saudi companies on Odoo]], because the new income statement categories affect how the consolidated P&L is presented.' },
      { quote: 'Odoo can add three companies together in a second. Whether the total means anything depends on the eliminations you post.' },
      { h2: 'What does a monthly group close in Odoo look like?' },
      { p: 'A group close in Odoo is the single-company close, done in every entity, followed by an inter-company step and a consolidation step. Our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]] covers the entity part; this is the group layer we add.' },
      { ol: [
        'Set a common cut-off date and a rule that inter-company invoices dated in the month are posted on both sides by day two of the next month.',
        'Run the inter-company reconciliation: for every pair of companies, receivable equals payable, revenue equals cost or asset, loan equals loan. Investigate every difference above an agreed threshold.',
        'Clear goods in transit and unmatched payments, using the clearing accounts.',
        'Update exchange rates and confirm the rates used for translation.',
        'Post the elimination and other consolidation entries in the consolidation adjustments journal, each with a schedule that shows how it was computed.',
        'Open the balance sheet and P&L on the consolidation multi-ledger with horizontal groups, and review each company’s contribution against budget and last month.',
        'Archive the reconciliation, the elimination schedules and the reviewed reports as the evidence pack for the auditor.'
      ] },
      { h3: 'Controls that save the most time' },
      { ul: [
        'One inter-company receivable and one payable account per counterparty, so the reconciliation is account-to-account rather than a search.',
        'Inter-company partners flagged in the contact master, so reports can filter them.',
        'A transfer price list maintained centrally and used by both sides.',
        'Access rights that stop a user in one company from posting in another without approval.',
        'A monthly sign-off on the inter-company reconciliation by both finance leads.'
      ] },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] designs multi-company structures, inter-company flows and consolidation workpapers for groups in Egypt, and supports Saudi groups with Odoo configuration and readiness reviews. We prepare the reconciliations and the elimination schedules; the group’s statutory auditor signs the opinion.' },
      { p: 'This article is general information as of 9 December 2026. Odoo features vary by version and edition, and accounting treatment depends on the facts; confirm both with your partner and your auditor.' }
    ],
    faq: [
      { q: 'Does Odoo support consolidated financial statements?', a: 'Yes, through account mapping, multi-ledgers, the multi-company selector, horizontal groups and currency translation, as documented in Odoo 19 and 20 documentation. Elimination entries, unrealised profit and non-controlling interests still need to be computed and posted as consolidation adjustments.' },
      { q: 'Does Odoo eliminate inter-company transactions automatically?', a: 'The documentation does not describe automatic eliminations. Odoo keeps consolidation adjustment journals out of each company’s regular ledger and includes them in the consolidation multi-ledger, so you post the elimination entries there, supported by a reconciliation of inter-company balances.' },
      { q: 'What is the difference between a branch and a company in Odoo?', a: 'A company is a separate legal entity with its own books; a branch is a subdivision of one legal entity that shares its journals, taxes and accounts. Companies are consolidated; branches are part of the same entity’s statements.' },
      { q: 'Can Odoo create the vendor bill in the other company automatically?', a: 'Yes. With Inter-Company Transactions enabled and Create Vendor Bills selected, posting an invoice from one company to another creates the matching bill in the receiving company’s purchase journal, as a draft or validated, depending on the setting.' },
      { q: 'How does Odoo translate a subsidiary in another currency?', a: 'Odoo’s documentation states that equity accounts use the historical rate, profit and loss accounts the weighted average rate, and other balance sheet accounts the closing rate, using the rates of the company currently selected.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Multi-company (inter-company transactions, inter-company clearing, plan note)', url: 'https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html' },
      { label: 'Odoo documentation 20.0, Consolidation (account mapping, multi-ledgers, horizontal groups, currency translation)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/consolidation.html' },
      { label: 'Odoo documentation 19.0, Consolidation', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/consolidation.html' },
      { label: 'IFRS Foundation, IFRS 10 Consolidated Financial Statements', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/' },
      { label: 'IFRS Foundation, Use of IFRS Standards by jurisdiction: Saudi Arabia', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/saudi-arabia/' },
      { label: 'IFRS Foundation, Use of IFRS Standards by jurisdiction: Egypt', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: 'Financial Regulatory Authority (Egypt), Egyptian Accounting Standard No. 42, Consolidated Financial Statements (PDF, Arabic)', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/معيار-المحاسبة-المصري-رقم-42-القوائم-المالية-المجمعة.pdf' },
      { label: 'Odoo, Pricing', url: 'https://www.odoo.com/pricing' }
    ]
  },
  ar: {
    slug: 'odoo-multi-company-consolidation',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شبكة تطبيقات عليها علامات للوحدات الجديدة، مع إضاءة وحدة واحدة باللون السماوي.' },
    date: '2026-11-16',
    updated: '2026-12-09',
    title: 'القوائم المالية الموحدة في أودو: تعدد الشركات والمعاملات البينية وقيود الاستبعاد',
    metaTitle: 'القوائم المالية الموحدة في أودو وتعدد الشركات',
    dek: 'يستطيع {lat}Odoo{/lat} إدارة مجموعة كاملة في قاعدة بيانات واحدة، وإنشاء الفاتورة المقابلة بين الشركات تلقائيًا، وعرض ميزانية مجمعة. لكنه لا يقرر ما يُستبعد. نشرح ما يفعله النظام مباشرة، وما يبقى إجراء تجميع عليك تصميمه، والروتين الشهري الذي يجعل قوائم المجموعة موثوقة.',
    description: 'القوائم المالية الموحدة في أودو: تعدد الشركات، والمعاملات البينية، وربط الحسابات، والدفاتر المتعددة، وترجمة العملات، وقيود الاستبعاد، وإقفال المجموعة.',
    keywords: [
      'القوائم المالية الموحدة في أودو',
      'تعدد الشركات في أودو',
      'القوائم المالية المجمعة أودو',
      'المعاملات بين الشركات الشقيقة في أودو',
      'قيود الاستبعاد في القوائم الموحدة',
      'توحيد القوائم المالية للمجموعة',
      'المعيار الدولي 10 القوائم الموحدة'
    ],
    about: ['تعدد الشركات في {lat}Odoo{/lat}', 'أدوات التجميع في {lat}Odoo{/lat} (الدفاتر المتعددة وربط الحسابات والمجموعات الأفقية)', 'المعاملات بين الشركات', 'المعيار الدولي للتقرير المالي {lat}10{/lat}: القوائم المالية الموحدة', 'معيار المحاسبة المصري رقم {lat}42{/lat}: القوائم المالية المجمعة'],
    answer: 'تجمع القوائم المالية الموحدة في أودو عدة كيانات قانونية في قاعدة بيانات واحدة: تُنشأ الفواتير والأوامر المقابلة بين الشركات تلقائيًا، وتُربط الحسابات عبر الأدلة، وتُحفظ تسويات التجميع في دفتر مستقل، وتظهر ميزانية وقائمة دخل مجمعتان مع مساهمة كل شركة. أما الاستبعادات والأرباح غير المحققة وحقوق الأقلية وقيود الاستثمار فتبقى إجراءً تصممه وترحّله بنفسك.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، تنشئ خاصية المعاملات بين الشركات فاتورة المورد أو أمر البيع أو أمر الشراء المقابل في الشركة الأخرى تلقائيًا، كمسودة أو معتمدًا.',
      'أدوات التجميع في {lat}Odoo{/lat} هي ربط الحسابات، والدفاتر المتعددة، ومحدد الشركات، والمجموعات الأفقية، وترجمة العملات بالأسعار التاريخية والمتوسطة وسعر الإقفال.',
      'لا يصف التوثيق استبعادًا تلقائيًا للأرصدة البينية؛ فقيود الاستبعاد تُرحّل في يومية تسويات تجميع لا يضمها إلا دفتر التجميع.',
      'استخدم حسابات مدينة ودائنة بينية مستقلة لكل شركة مقابلة، وطابقها كل شهر قبل أن ينظر أحد إلى الأرقام الموحدة.',
      'يذكر {lat}Odoo{/lat} أن تفعيل تعدد الشركات في الخطة القياسية {lat}(Standard){/lat} ينقل الاشتراك إلى الخطة المخصصة {lat}(Custom){/lat}؛ تحقق من ذلك قبل تصميم هيكل المجموعة.',
      'تُعد القوائم الموحدة في السعودية وفق المعيار الدولي {lat}10{/lat} كما اعتمدته الهيئة السعودية للمراجعين والمحاسبين، وفي مصر وفق معيار المحاسبة المصري رقم {lat}42{/lat}؛ النظام يُخرج الأرقام والمعيار يحدد المعالجة.'
    ],
    body: [
      { p: 'تنمو المجموعات في مصر والسعودية غالبًا بإضافة شركة تلو أخرى: شركة تجارية، ثم مصنع، ثم فرع أو شركة تابعة في السعودية، ثم شركة قابضة فوقها. لكل منها دفاترها وتسجيلها الضريبي ومراجع حساباتها، والمالك يريد مجموعة أرقام واحدة للمجموعة. يشرح هذا الدليل ما تفعله القوائم المالية الموحدة في أودو مباشرة وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وما يبقى إجراء تجميع خارج الأتمتة، والروتين الذي نستخدمه للإقفال الشهري للمجموعة.' },
      { h2: 'ما تعدد الشركات في أودو ومتى تحتاجه؟' },
      { p: 'تعدد الشركات في {lat}Odoo{/lat} يعني إعداد عدة شركات في قاعدة بيانات واحدة، لكل منها يومياتها وضرائبها وحزمتها المحلية ومستنداتها، مع إمكانية مشاركة بعض البيانات مثل الأصناف وجهات الاتصال. ويمكن منح المستخدم صلاحية على شركة أو أكثر والتنقل بينها من محدد الشركات.' },
      { p: 'خصص شركة مستقلة لكل كيان قانوني مستقل. ويميز التوثيق بين الشركات والفروع، فالفرع جزء من كيان قانوني واحد يشاركه اليوميات والضرائب والحسابات، ولا يُجمع بالطريقة نفسها. أما خط إنتاج جديد أو إدارة لا تمثل كيانًا قانونيًا فالأنسب لها غالبًا المحاسبة التحليلية، ويشرح دليل [[blog/odoo-analytic-accounting-budgets/|المحاسبة التحليلية والموازنات في أودو]] هذا الطريق.' },
      { p: 'وتهم نقطتا تصميم من اليوم الأول. الأصناف مشتركة افتراضيًا لكن تكلفتها خاصة بكل شركة، فقد يحمل الصنف نفسه تكلفة مختلفة في المصنع وفي الشركة التجارية. ويحذر التوثيق من أن تفعيل تعدد الشركات في الخطة القياسية ينقل الاشتراك إلى الخطة المخصصة؛ فراجع الشروط الحالية في صفحة أسعار {lat}Odoo{/lat} قبل اعتماد الهيكل. وتعامل [[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] كل كيان إضافي كمحرك للتكلفة.' },
      { h2: 'كيف تعمل المعاملات بين الشركات في أودو؟' },
      { p: 'تتيح المعاملات بين الشركات في {lat}Odoo{/lat} لشركة في قاعدة البيانات أن تبيع لشركة أخرى أو تشتري منها، مع إنشاء المستند المقابل تلقائيًا. تُفعَّل الخاصية لكل شركة من الإعدادات، وتختار المستندات المقابلة التي ينشئها النظام.' },
      { table: {
        caption: 'خيارات المعاملات بين الشركات في {lat}Odoo{/lat}، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['الخيار', 'ما يفعله النظام', 'الضابط الواجب إضافته'],
        rows: [
          ['إنشاء فواتير الموردين', 'عندما ترحّل الشركة أ فاتورة أو إشعارًا دائنًا للشركة ب، تُنشأ فاتورة مورد أو مرتجع في يومية المشتريات المختارة لدى ب', 'تراجع ب الفاتورة مقابل ما استلمته قبل الترحيل إن أُنشئت مسودة'],
          ['إنشاء أوامر البيع', 'عندما تعتمد أ أمر شراء من ب، يُنشأ أمر بيع لدى ب', 'سياسة أسعار التحويل في قائمة أسعار، لا تُكتب يدويًا لكل أمر'],
          ['إنشاء أوامر الشراء', 'عندما تعتمد أ أمر بيع للشركة ب، يُنشأ أمر شراء لدى ب', 'قائمة الأسعار نفسها في الطرفين ليُستبعد الهامش بدقة'],
          ['الإنشاء كمسودة أو معتمد', 'تُنشأ المستندات المقابلة كمسودات أو تُعتمد تلقائيًا', 'مسودة في الأشهر الأولى، ومعتمد فقط بعد انضباط المطابقة'],
          ['مزامنة التحويلات (وضع المطور)', 'يربط تسليم شركة باستلام الأخرى', 'فحص القطع في نهاية الشهر للبضاعة في الطريق'],
          ['المقاصة بين الشركات ({lat}Odoo 20{/lat})', 'عندما تتحصل شركة دفعة عن فاتورة شركة أخرى، يسوّي النظام حساب العميل ويثبت مطالبات متقابلة بين الشركتين', 'حسابات مقاصة غير تجارية مخصصة تُطابق شهريًا']
        ]
      } },
      { p: 'ويؤكد التوثيق ضرورة ضبط المراكز الضريبية والضرائب في الشركتين. فالشركة المصرية التي تصدر فاتورة لشقيقتها السعودية تسجل تصديرًا لأغراض ضريبة القيمة المضافة، والطرف الآخر يسجل استيرادًا؛ الأتمتة تنشئ المستندات ولا تقرر الضريبة. وقد تخضع الرسوم البينية العابرة للحدود لقواعد أسعار التحويل، وMFT تعد مستنداتها للمراجعة ولا تعتمدها.' },
      { h2: 'كيف يعد أودو القوائم المالية الموحدة؟' },
      { p: 'يعد {lat}Odoo{/lat} القوائم المالية الموحدة بالجمع بين خمس أدوات يصفها التوثيق، لا من خلال وحدة تجميع مستقلة.' },
      { ol: [
        'ربط الحسابات: تُربط حسابات شركة بأكواد في شركة أخرى، فتظهر مثلًا خمسة حسابات إيراد في الشركة التابعة في سطر إيراد واحد لدى الشركة الأم عند تجميع التقرير حسب كود الحساب.',
        'الدفاتر المتعددة: لكل شركة دفتر عادي يستبعد يوميات تسويات التجميع الخاصة بها، وللشركة القائمة بالتجميع دفتر متعدد يضمها جميعًا.',
        'محدد الشركات: اختيار الشركة الأم مع إظهار الشركات الأخرى يعرض كل بنود اليومية من منظور الشركة الأم.',
        'المجموعات الأفقية: تعرض تقارير مثل الميزانية وقائمة الدخل مساهمة كل شركة جنبًا إلى جنب مع الإجمالي.',
        'ترجمة العملات: حقوق الملكية بالأسعار التاريخية، وقائمة الدخل بالسعر المتوسط المرجح، وبقية بنود الميزانية بسعر الإقفال، بأسعار الشركة المختارة.'
      ] },
      { p: 'ويوفر النظام أداة دمج تحول الحسابات المتشابهة في عدة شركات إلى حساب مشترك واحد. وهي اختيارية، وسجل التغييرات بعد الدمج لا يُفصل بالكامل، فقرر عن وعي. ويشرح دليل [[blog/odoo-chart-of-accounts-egypt-saudi/|شجرة الحسابات في أودو لمصر والسعودية]] كيف تصمم دليلًا موحدًا للمجموعة يرتبط بالحزمتين المحليتين بسلاسة.' },
      { h2: 'ما الذي لا يفعله أودو في التجميع؟' },
      { p: 'يصف التوثيق أين تُحفظ تسويات التجميع، لكنه لا يصف قواعد تلقائية تولّدها. وعمليًا تبقى البنود التالية إجراء تجميع عليك، تُرحّل كقيود في يومية تسويات التجميع:' },
      { ul: [
        'استبعاد الأرصدة المدينة والدائنة البينية، والإيرادات وتكلفة المبيعات البينية.',
        'استبعاد الأرباح غير المحققة في المخزون الذي ما زال لدى الشركة المشترية في تاريخ التقرير.',
        'استبعاد استثمار الشركة الأم مقابل حقوق ملكية التابعة عند الاقتناء، وإثبات الشهرة أو مكسب الشراء.',
        'قياس حقوق الأقلية في الربح وحقوق الملكية.',
        'استبعاد التوزيعات والقروض البينية وفوائدها.',
        'توحيد السياسات المحاسبية حين تختلف بين الشركات التابعة، إذ يشترط المعيار الدولي {lat}10{/lat} سياسات موحدة.',
        'الإفصاحات: القطاعات والأطراف ذات العلاقة والإيضاحات التي يتطلبها المعيار.'
      ] },
      { p: 'والمعيار هو الذي يحدد المعالجة. فالمنشآت السعودية تطبق المعايير الدولية كما اعتمدتها الهيئة السعودية للمراجعين والمحاسبين، ومنها المعيار الدولي {lat}10{/lat} للقوائم الموحدة، والشركات المصرية تطبق معيار المحاسبة المصري رقم {lat}42{/lat} الذي تنشره الهيئة العامة للرقابة المالية؛ وراجع موقع الهيئة للاطلاع على النص المعدل الساري. وعلى المجموعات السعودية التي تستعد للمعيار الدولي {lat}18{/lat} قراءة مقال [[blog/ifrs-18-saudi-companies-odoo/|المعيار الدولي 18 للمنشآت السعودية على أودو]]، لأن فئات قائمة الدخل الجديدة تؤثر في عرض قائمة الدخل الموحدة.' },
      { quote: 'يجمع {lat}Odoo{/lat} ثلاث شركات في ثانية. أما أن يكون للإجمالي معنى فيتوقف على قيود الاستبعاد التي ترحّلها.' },
      { h2: 'كيف يبدو الإقفال الشهري للمجموعة على أودو؟' },
      { p: 'إقفال المجموعة على {lat}Odoo{/lat} هو إقفال الشركة الواحدة منفذًا في كل كيان، تتبعه خطوة للمعاملات البينية وخطوة للتجميع. وتغطي [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في أودو]] جزء الكيان، وهذه طبقة المجموعة التي نضيفها:' },
      { ol: [
        'حدد تاريخ قطع موحدًا وقاعدة تقضي بترحيل الفواتير البينية المؤرخة في الشهر في الطرفين بحلول اليوم الثاني من الشهر التالي.',
        'نفّذ مطابقة المعاملات البينية: لكل زوج من الشركات، المدين يساوي الدائن، والإيراد يساوي التكلفة أو الأصل، والقرض يساوي القرض. وافحص كل فرق يتجاوز حدًا متفقًا عليه.',
        'سوِّ البضاعة في الطريق والدفعات غير المطابقة باستخدام حسابات المقاصة.',
        'حدّث أسعار الصرف وتأكد من الأسعار المستخدمة في الترجمة.',
        'رحّل قيود الاستبعاد وبقية قيود التجميع في يومية تسويات التجميع، ولكل منها جدول يبين طريقة حسابه.',
        'افتح الميزانية وقائمة الدخل على دفتر التجميع مع المجموعات الأفقية، وراجع مساهمة كل شركة مقابل الموازنة والشهر السابق.',
        'احفظ المطابقة وجداول الاستبعاد والتقارير المراجعة كملف أدلة لمراجع الحسابات.'
      ] },
      { h3: 'الضوابط التي توفر أكبر وقت' },
      { ul: [
        'حساب مدين بيني وحساب دائن بيني لكل شركة مقابلة، لتكون المطابقة بين حسابين لا بحثًا في الدفاتر.',
        'تمييز الشركات الشقيقة في بيانات جهات الاتصال، لتصفيتها في التقارير.',
        'قائمة أسعار تحويل تُدار مركزيًا ويستخدمها الطرفان.',
        'صلاحيات تمنع مستخدم شركة من الترحيل في شركة أخرى دون اعتماد.',
        'اعتماد شهري لمطابقة المعاملات البينية من المسؤولَين الماليين في الطرفين.'
      ] },
      { p: 'يصمم [[services/odoo-erp/|فريق أودو في MFT]] هياكل تعدد الشركات والمعاملات البينية وأوراق عمل التجميع للمجموعات في مصر، ويدعم المجموعات السعودية في إعداد {lat}Odoo{/lat} ومراجعات الجاهزية. نحن نعد المطابقات وجداول الاستبعاد، ومراجع الحسابات القانوني للمجموعة هو من يوقّع الرأي.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. تختلف خصائص {lat}Odoo{/lat} بحسب الإصدار ونوع الاشتراك، والمعالجة المحاسبية تتوقف على الوقائع؛ فتحقق من الأمرين مع شريكك ومراجع حساباتك.' }
    ],
    faq: [
      { q: 'هل يدعم أودو القوائم المالية الموحدة؟', a: 'نعم، من خلال ربط الحسابات والدفاتر المتعددة ومحدد الشركات والمجموعات الأفقية وترجمة العملات، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat}. ويبقى حساب قيود الاستبعاد والأرباح غير المحققة وحقوق الأقلية وترحيلها كتسويات تجميع.' },
      { q: 'هل يستبعد أودو المعاملات بين الشركات تلقائيًا؟', a: 'لا يصف التوثيق استبعادًا تلقائيًا. يُبقي النظام يوميات تسويات التجميع خارج الدفتر العادي لكل شركة ويضمها إلى دفتر التجميع، فترحّل قيود الاستبعاد هناك مستندة إلى مطابقة للأرصدة البينية.' },
      { q: 'ما الفرق بين الفرع والشركة في أودو؟', a: 'الشركة كيان قانوني مستقل بدفاتره، أما الفرع فجزء من كيان قانوني واحد يشاركه اليوميات والضرائب والحسابات. الشركات تُجمع، والفروع جزء من قوائم الكيان نفسه.' },
      { q: 'هل ينشئ أودو فاتورة المورد في الشركة الأخرى تلقائيًا؟', a: 'نعم. عند تفعيل المعاملات بين الشركات واختيار إنشاء فواتير الموردين، يؤدي ترحيل فاتورة من شركة لأخرى إلى إنشاء الفاتورة المقابلة في يومية مشتريات الشركة المستلمة، كمسودة أو معتمدة حسب الإعداد.' },
      { q: 'كيف يترجم أودو شركة تابعة بعملة أخرى؟', a: 'ينص التوثيق على أن حسابات حقوق الملكية تُترجم بالسعر التاريخي، وحسابات الأرباح والخسائر بالسعر المتوسط المرجح، وبقية بنود الميزانية بسعر الإقفال، بأسعار الشركة المختارة حاليًا.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، تعدد الشركات (المعاملات البينية والمقاصة وملاحظة الخطة)', url: 'https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، التجميع (ربط الحسابات والدفاتر المتعددة والمجموعات الأفقية وترجمة العملات)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/consolidation.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، التجميع', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/consolidation.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، المعيار الدولي للتقرير المالي {lat}10{/lat}: القوائم المالية الموحدة', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، استخدام المعايير حسب الدولة: السعودية', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/saudi-arabia/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، استخدام المعايير حسب الدولة: مصر', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: 'الهيئة العامة للرقابة المالية، معيار المحاسبة المصري رقم {lat}42{/lat}: القوائم المالية المجمعة', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/معيار-المحاسبة-المصري-رقم-42-القوائم-المالية-المجمعة.pdf' },
      { label: '{lat}Odoo{/lat}، صفحة التسعير', url: 'https://www.odoo.com/pricing' }
    ]
  }
};
