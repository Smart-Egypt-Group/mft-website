// 38. Odoo vs Qoyod, Daftra, Wafeq and Zoho Books: vendor-stated facts (dated) and the signals that a business has outgrown cloud accounting
module.exports = {
  en: {
    slug: 'odoo-vs-qoyod-daftra-wafeq-zoho',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where a single accounting sheet branches out into connected modules, inventory, manufacturing, point of sale and several company ledgers, with the branching point highlighted in cyan.' },
    date: '2027-01-22',
    title: 'Odoo vs Qoyod, Daftra, Wafeq and Zoho Books: when you outgrow cloud accounting',
    metaTitle: 'Odoo vs Qoyod, Daftra, Wafeq, Zoho: When to Switch',
    dek: 'Cloud accounting apps serve many Egyptian and Saudi businesses well. The question is not which product is best, but when your operations need an ERP rather than an accounting app. This neutral guide uses only what each vendor publishes about itself, and the signals that tell you it is time to move.',
    description: 'Odoo vs Qoyod, Daftra, Wafeq and Zoho Books: what each vendor states about itself and the signals that a business has outgrown cloud accounting software.',
    keywords: [
      'Odoo vs Qoyod',
      'Odoo vs Daftra',
      'Odoo vs Wafeq',
      'Odoo vs Zoho Books',
      'when to move from accounting software to ERP',
      'best accounting software Egypt Saudi Arabia'
    ],
    about: [
      'Odoo ERP',
      'Qoyod',
      'Daftra',
      'Wafeq',
      'Zoho Books',
      'Cloud accounting software',
      'ERP selection'
    ],
    answer: 'Qoyod, Daftra, Wafeq and Zoho Books are cloud accounting products that, by their own published statements, cover invoicing and e-invoicing compliance for the Saudi and, in some cases, Egyptian markets. Odoo is a modular ERP. You have outgrown cloud accounting when you need several legal entities, manufacturing, complex inventory, approval workflows, deep integrations or customisation in one system, and the workarounds now cost more than the move.',
    takeaways: [
      'This comparison uses only statements published on each vendor’s own website, as of 8 December 2026; features and plans change, so confirm with each vendor.',
      'Qoyod, Daftra, Wafeq and Zoho Books each state ZATCA Phase 2 e-invoicing support on their own sites; Daftra also states integration with Egypt’s ETA e-invoicing system.',
      'Odoo documents official integrations for both Egypt’s ETA e-invoicing and Saudi ZATCA Phase 2 in its localization documentation.',
      'The decision is about operations, not software brands: entities, inventory, manufacturing, workflows, integrations and controls.',
      'Staying on a cloud app is often the right choice; moving to an ERP is a project with real cost and change.'
    ],
    body: [
      { p: 'Many owners in Egypt and Saudi Arabia start on a cloud accounting app, and for good reasons: it is quick to set up, affordable, and it handles invoicing and VAT compliance. As the business grows, the same owners ask whether it is time to move to an ERP such as Odoo. This guide answers that question neutrally. It does not rank products. For each vendor it reports only what the vendor states on its own website, as of 8 December 2026, and then sets out the operational signals that point to an ERP.' },
      { p: 'Disclosure: MFT implements Odoo. That is why we have limited the comparison to vendor-published statements and focused on the decision criteria rather than on product claims.' },
      { h2: 'What does each vendor say about itself?' },
      { p: 'The table summarises statements found on each vendor’s own website on 8 December 2026. It is not a full feature list, and we have not tested the products. Plans, prices and features change often; check the vendor’s current pages and ask for a demonstration on your own transactions.' },
      {
        table: {
          caption: 'What each vendor states on its own website (as of 8 December 2026)',
          head: [
            'Product',
            'Positioning on its own site',
            'E-invoicing (vendor statement)',
            'Other stated capabilities'
          ],
          rows: [
            [
              'Qoyod',
              'Cloud accounting software in Saudi Arabia',
              'States it is certified for ZATCA Phase 2 and integrated with the Fatoora platform',
              'Inventory across multiple branches and warehouses; an API available to subscribers on paid plans'
            ],
            [
              'Daftra',
              'Cloud business management and accounting software',
              'States integration with Egypt’s ETA e-invoice system and approval by ZATCA for both phases',
              'Point of sale integrated with inventory, accounting and CRM; HR module'
            ],
            [
              'Wafeq',
              'Cloud accounting software for the region',
              'States it is qualified and approved by ZATCA for Phase 1 and Phase 2',
              'Public REST API; multi-currency with realised and unrealised exchange differences'
            ],
            [
              'Zoho Books (Saudi edition)',
              'Online accounting software, part of the Zoho suite',
              'States the Saudi edition is Phase 2 compliant and pushes invoices to the Fatoora portal',
              'Part of a wider suite of Zoho business apps'
            ],
            [
              'Odoo',
              'Modular ERP with Community (open source) and Enterprise editions',
              'Official documentation for Egypt ETA e-invoicing (l10n_eg_edi_eta) and Saudi ZATCA Phase 2 (l10n_sa_edi, l10n_sa_edi_pos)',
              'Apps for accounting, inventory, manufacturing, point of sale and more; multi-company and external API in the Custom plan'
            ]
          ]
        }
      },
      { p: 'For Egypt, we did not find a statement on Zoho Books’ own pages about native integration with the ETA e-invoicing system; if Egyptian e-invoicing matters to you, ask Zoho directly. Wafeq and Qoyod publish mainly Saudi and Gulf material, so ask each about Egyptian e-invoicing and e-receipt support if you operate in Egypt.' },
      { h2: 'What is the real difference between a cloud accounting app and an ERP?' },
      { p: 'A cloud accounting app is built around the ledger: invoices, bills, payments, VAT and reports, with inventory and sales features around it. An ERP is built around operations: purchasing, stock, manufacturing, projects, point of sale, HR and accounting share one database, so a stock movement or a production order creates its accounting entry automatically. The difference matters once the operations, not the accounting, become the complicated part.' },
      { h2: 'What signals show you have outgrown cloud accounting?' },
      { p: 'You have outgrown a cloud accounting app when the workarounds around it cost more time, risk and money than moving would. These are the signals we see most often in Egyptian and Saudi companies:' },
      {
        ol: [
          'Several legal entities or branches that need separate books, intercompany transactions and a consolidated view.',
          'Manufacturing: bills of materials, work orders, production costing and scrap.',
          'Inventory complexity: multiple warehouses, lots or serial numbers, landed costs and a valuation method that must tie to the ledger (see [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO in Odoo]]).',
          'Approval workflows: purchase requests, multi-level approvals and budget control that today run on email.',
          'Integrations: e-commerce, banks, payroll or industry systems that need two-way data exchange.',
          'Controls and audit: segregation of duties and a full audit trail that the auditor or the board now expects (see [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]]).',
          'Spreadsheets everywhere: costing, commissions and reports rebuilt every month outside the system.'
        ]
      },
      { p: 'One or two signals can usually be handled within a good cloud app or with an add-on. Several signals together usually mean the business is running two systems: the app and the spreadsheets around it.' },
      { h2: 'When is staying on a cloud accounting app the right decision?' },
      { p: 'Staying is right when the business is mainly trading or services from one entity, inventory is simple, the team is small, and the app covers your e-invoicing obligations. An ERP project takes time, internal effort and money, and it changes how people work. If your pain is a weak month-end close rather than missing functionality, fix the process first; our [[blog/month-end-close-checklist-odoo/|month-end close checklist]] applies to any system.' },
      { h2: 'How do you compare the options fairly?' },
      { p: 'Compare on your own transactions, not on feature lists. Prepare a short script and ask each vendor or partner to run it live:' },
      {
        ul: [
          'Issue an e-invoice and a credit note for your country, and show the authority’s response.',
          'Receive goods into one warehouse, transfer them to another branch and sell them, then show the accounting entries.',
          'If you manufacture, produce one finished product from components and show the cost.',
          'Post the same expense in two entities and produce a consolidated report.',
          'Show who can approve a purchase, who can post a payment, and the audit trail of a changed record.',
          'Export the trial balance and the VAT report your accountant needs.'
        ]
      },
      { h2: 'What should you ask your current vendor before deciding?' },
      { p: 'Before you move, give your current vendor the chance to solve the problem. Cloud products add features often, and a missing capability may already exist on a higher plan or through an add-on.' },
      {
        ul: [
          'Does a higher plan or an add-on cover the signal you are struggling with, such as branches, warehouses or approvals?',
          'Can you export all master data, transactions and attachments in a usable format if you leave?',
          'How long will you keep read access to the old data after the subscription ends?',
          'Which e-invoicing obligations, in which country, does the product cover today, and which are on the roadmap?'
        ]
      },
      { h2: 'What does moving to Odoo involve?' },
      { p: 'Moving to Odoo is an implementation project: scoping, configuration, data migration, testing, training and support. Odoo’s licensing is a per-user subscription with plans that differ in hosting and features (check odoo.com/pricing), or the open-source Community edition with no per-user fee. The cost drivers are set out in [[blog/odoo-implementation-cost-egypt/|how much Odoo costs in Egypt]], and the e-invoicing integration in Saudi Arabia in [[blog/odoo-zatca-phase-2-integration-cost/|Odoo ZATCA Phase 2 integration]]. Plan the move at a period end, migrate opening balances and open items, and run e-invoicing tests before switching.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo ERP team]] can review whether your operations justify an ERP before you commit. If they do not, we will say so. This guide is general information as of 8 December 2026; product statements belong to their vendors and may change.' }
    ],
    faq: [
      { q: 'Is Odoo better than Qoyod, Daftra, Wafeq or Zoho Books?', a: 'It depends on your operations. They are cloud accounting products; Odoo is a modular ERP. For a single-entity trading or services business with simple inventory, a cloud accounting app may be the better fit. For several entities, manufacturing or complex workflows, an ERP usually fits better.' },
      { q: 'Do all these products support ZATCA Phase 2?', a: 'As of 8 December 2026, Qoyod, Daftra, Wafeq and Zoho Books (Saudi edition) each state Phase 2 support on their own websites, and Odoo documents its Phase 2 integration. Confirm current status, plan requirements and your own onboarding with each vendor.' },
      { q: 'Which of them support Egypt’s ETA e-invoicing?', a: 'Daftra states ETA e-invoice integration on its site, and Odoo documents an official ETA module. We did not find a native ETA statement on Zoho Books’ own pages, and Qoyod and Wafeq publish mainly Saudi material. Ask each vendor directly about Egyptian e-invoicing and e-receipt.' },
      { q: 'Can we move our history from a cloud app to Odoo?', a: 'Usually master data, opening balances and open invoices and bills are migrated; full transaction history often stays in the old system for reference, exported for archive. Decide with your accountant and auditor what must remain accessible.' },
      { q: 'What is the biggest risk when switching to an ERP?', a: 'Underestimating the change for the team and the data clean-up. Software selection is the smaller part; scope, data, testing and training decide the outcome.' }
    ],
    sources: [
      { label: 'Qoyod, E-invoicing software page', url: 'https://www.qoyod.com/en/e-invoice/' },
      { label: 'Qoyod, API integrations page', url: 'https://www.qoyod.com/en/api-integrations/' },
      { label: 'Qoyod, Accounting and POS software for grocery stores (inventory across branches)', url: 'https://www.qoyod.com/en/fields/accounting-software-for-grocery-stores/' },
      { label: 'Daftra, Electronic invoice software in Egypt', url: 'https://www.daftra.com/en/egy-electronic-invoice/' },
      { label: 'Daftra, E-invoice software in the Kingdom of Saudi Arabia', url: 'https://www.daftra.com/en/electronic-invoice-ksa/' },
      { label: 'Daftra, Point of sale software', url: 'https://www.daftra.com/en/pos/' },
      { label: 'Wafeq, Saudi Arabia home page (ZATCA statement)', url: 'https://www.wafeq.com/en-sa' },
      { label: 'Wafeq, Accounting software with API (business hub)', url: 'https://www.wafeq.com/en/business-hub/accounting-software-with-api-how-to-choose-one-and-build-reliable-integrations-in-the-uae-and-ksa' },
      { label: 'Wafeq, Multi-currency and multi-language accounting (business hub)', url: 'https://www.wafeq.com/en/business-hub/for-business/why-multicurrency-and-multilanguage-support-is-critical-for-scaling-in-the-gcc' },
      { label: 'Zoho, Zoho Books Saudi Arabia e-invoicing Phase 2', url: 'https://www.zoho.com/sa/books/e-invoicing/' },
      { label: 'Odoo documentation 19.0, Egypt fiscal localization', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'Odoo documentation 19.0, Saudi Arabia fiscal localization', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'Odoo, Pricing', url: 'https://www.odoo.com/pricing' }
    ]
  },
  ar: {
    slug: 'odoo-vs-qoyod-daftra-wafeq-zoho',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تتفرع فيها ورقة محاسبية واحدة إلى وحدات مترابطة، المخزون والتصنيع ونقاط البيع ودفاتر عدة شركات، مع نقطة التفرع مميزة باللون السماوي.' },
    date: '2027-01-22',
    title: 'أودو {lat}(Odoo){/lat} أم قيود أم دفترة أم وافق أم {lat}Zoho Books{/lat}: متى تتجاوز شركتك برامج المحاسبة السحابية؟',
    metaTitle: 'أودو {lat}(Odoo){/lat} أم قيود أو دفترة أو وافق أو {lat}Zoho{/lat}؟',
    dek: 'تخدم برامج المحاسبة السحابية كثيرًا من الشركات في مصر والسعودية جيدًا. والسؤال ليس أي منتج هو الأفضل، بل متى تحتاج عملياتك إلى نظام {lat}ERP{/lat} بدلًا من برنامج محاسبة. يعتمد هذا الدليل المحايد فقط على ما ينشره كل مورد عن نفسه، ويعرض العلامات التي تخبرك أن وقت الانتقال قد حان.',
    description: 'أودو أم قيود أم دفترة أم وافق أم {lat}Zoho Books{/lat}: ما ينشره كل مورد عن نفسه، والعلامات التي تدل على أن الشركة تجاوزت برامج المحاسبة السحابية.',
    keywords: [
      'أودو أم قيود',
      'أودو أم دفترة',
      'أودو أم وافق',
      'أودو أم زوهو بوكس',
      'متى تنتقل من برنامج محاسبة إلى ERP',
      'أفضل برنامج محاسبة في مصر والسعودية'
    ],
    about: [
      'نظام {lat}Odoo ERP{/lat}',
      'قيود {lat}(Qoyod){/lat}',
      'دفترة {lat}(Daftra){/lat}',
      'وافق {lat}(Wafeq){/lat}',
      '{lat}Zoho Books{/lat}',
      'برامج المحاسبة السحابية',
      'اختيار نظام {lat}ERP{/lat}'
    ],
    answer: 'قيود ودفترة ووافق و{lat}Zoho Books{/lat} برامج محاسبة سحابية تغطي، وفق ما تنشره عن نفسها، الفوترة والالتزام بالفوترة الإلكترونية في السوق السعودية، وفي بعض الحالات في السوق المصرية. أما أودو فنظام {lat}ERP{/lat} متعدد الوحدات. وتكون شركتك قد تجاوزت المحاسبة السحابية حين تحتاج إلى عدة كيانات قانونية أو تصنيع أو مخزون معقد أو دورات اعتماد أو تكامل عميق أو تخصيص في نظام واحد، وتصبح الحلول الجانبية أعلى تكلفة من الانتقال.',
    takeaways: [
      'تعتمد هذه المقارنة فقط على ما نشره كل مورد على موقعه حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ والخصائص والباقات تتغير، فتأكد من كل مورد.',
      'يذكر كل من قيود ودفترة ووافق و{lat}Zoho Books{/lat} على موقعه دعم المرحلة الثانية من الفوترة الإلكترونية في السعودية؛ ويذكر دفترة أيضًا الربط مع منظومة الفاتورة الإلكترونية المصرية.',
      'يوثّق {lat}Odoo{/lat} في حزمه المحلية ربطًا رسميًا مع منظومة الفاتورة الإلكترونية المصرية ومع المرحلة الثانية لدى هيئة الزكاة والضريبة والجمارك.',
      'القرار يتعلق بالعمليات لا بأسماء البرامج: الكيانات والمخزون والتصنيع ودورات العمل والتكامل والرقابة.',
      'البقاء على برنامج سحابي هو القرار الصحيح في حالات كثيرة؛ والانتقال إلى {lat}ERP{/lat} مشروع له تكلفة وتغيير حقيقيان.'
    ],
    body: [
      { p: 'يبدأ كثير من أصحاب الشركات في مصر والسعودية ببرنامج محاسبة سحابي، ولأسباب وجيهة: سرعة الإعداد، والتكلفة المعقولة، وتغطية الفوترة والالتزام بضريبة القيمة المضافة. ومع نمو النشاط يسأل الأشخاص أنفسهم: هل حان وقت الانتقال إلى نظام {lat}ERP{/lat} مثل أودو؟ يجيب هذا الدليل عن السؤال بحياد. فهو لا يرتب المنتجات، بل يعرض لكل مورد ما يذكره على موقعه فقط حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، ثم يحدد العلامات التشغيلية التي تشير إلى الحاجة لنظام {lat}ERP{/lat}.' },
      { p: 'إفصاح: تعمل {lat}MFT{/lat} في تطبيق {lat}Odoo{/lat}. ولهذا قصرنا المقارنة على ما ينشره الموردون أنفسهم، وركزنا على معايير القرار لا على ادعاءات المنتجات.' },
      { h2: 'ماذا يقول كل مورد عن نفسه؟' },
      { p: 'يلخص الجدول ما وجدناه على الموقع الرسمي لكل مورد في {lat}8{/lat} ديسمبر {lat}2026{/lat}. وهو ليس قائمة خصائص كاملة، ولم نختبر المنتجات بأنفسنا. والباقات والأسعار والخصائص تتغير كثيرًا؛ فراجع الصفحات الحالية لكل مورد، واطلب عرضًا عمليًا على معاملاتك أنت.' },
      {
        table: {
          caption: 'ما يذكره كل مورد على موقعه (حتى {lat}8{/lat} ديسمبر {lat}2026{/lat})',
          head: [
            'المنتج',
            'التموضع على موقعه',
            'الفوترة الإلكترونية (وفق المورد)',
            'قدرات أخرى يذكرها'
          ],
          rows: [
            [
              'قيود',
              'برنامج محاسبة سحابي في السعودية',
              'يذكر أنه معتمد للمرحلة الثانية ومرتبط بمنصة فاتورة',
              'مخزون عبر عدة فروع ومستودعات؛ وواجهة برمجية متاحة للمشتركين في الباقات المدفوعة'
            ],
            [
              'دفترة',
              'برنامج سحابي لإدارة الأعمال والمحاسبة',
              'يذكر الربط مع منظومة الفاتورة الإلكترونية المصرية واعتماده من الهيئة في السعودية للمرحلتين',
              'نقاط بيع متكاملة مع المخزون والمحاسبة وإدارة العملاء؛ ووحدة للموارد البشرية'
            ],
            [
              'وافق',
              'برنامج محاسبة سحابي للمنطقة',
              'يذكر أنه مؤهل ومعتمد من الهيئة للمرحلتين الأولى والثانية',
              'واجهة برمجية {lat}REST{/lat} عامة؛ وتعدد العملات مع فروق العملة المحققة وغير المحققة'
            ],
            [
              '{lat}Zoho Books{/lat} (النسخة السعودية)',
              'برنامج محاسبة عبر الإنترنت ضمن مجموعة {lat}Zoho{/lat}',
              'يذكر أن النسخة السعودية متوافقة مع المرحلة الثانية وترسل الفواتير إلى منصة فاتورة',
              'جزء من مجموعة أوسع من تطبيقات {lat}Zoho{/lat} للأعمال'
            ],
            [
              '{lat}Odoo{/lat}',
              'نظام {lat}ERP{/lat} متعدد الوحدات بإصداري {lat}Community{/lat} (مفتوح المصدر) و{lat}Enterprise{/lat}',
              'توثيق رسمي لربط الفاتورة الإلكترونية المصرية {lat}(l10n_eg_edi_eta){/lat} والمرحلة الثانية السعودية ({lat}l10n_sa_edi{/lat} و{lat}l10n_sa_edi_pos{/lat})',
              'تطبيقات للمحاسبة والمخزون والتصنيع ونقاط البيع وغيرها؛ وتعدد الشركات والواجهة البرمجية الخارجية في باقة {lat}Custom{/lat}'
            ]
          ]
        }
      },
      { p: 'وبالنسبة لمصر، لم نجد على صفحات {lat}Zoho Books{/lat} نفسها ما يذكر ربطًا مباشرًا مع منظومة الفاتورة الإلكترونية لمصلحة الضرائب؛ فإن كانت الفاتورة الإلكترونية المصرية مهمة لك فاسأل {lat}Zoho{/lat} مباشرة. كما ينشر وافق وقيود محتوى سعوديًا وخليجيًا في الأساس، فاسأل كلًا منهما عن دعم الفاتورة والإيصال الإلكتروني في مصر إن كنت تعمل هناك.' },
      { h2: 'ما الفرق الحقيقي بين برنامج المحاسبة السحابي ونظام {lat}ERP{/lat}؟' },
      { p: 'يُبنى برنامج المحاسبة السحابي حول الدفتر: الفواتير والمشتريات والمدفوعات وضريبة القيمة المضافة والتقارير، مع خصائص للمخزون والمبيعات حولها. أما نظام {lat}ERP{/lat} فيُبنى حول العمليات: المشتريات والمخزون والتصنيع والمشروعات ونقاط البيع والموارد البشرية والمحاسبة تتشارك قاعدة بيانات واحدة، فتنشئ حركة المخزون أو أمر الإنتاج قيدها المحاسبي تلقائيًا. ويظهر أثر هذا الفرق حين تصبح العمليات، لا المحاسبة، هي الجزء المعقد.' },
      { h2: 'ما العلامات التي تدل على أنك تجاوزت المحاسبة السحابية؟' },
      { p: 'تكون قد تجاوزت برنامج المحاسبة السحابي حين تصبح الحلول الجانبية حوله أعلى تكلفة في الوقت والمخاطر والمال من الانتقال. وهذه أكثر العلامات التي نراها في الشركات المصرية والسعودية:' },
      {
        ol: [
          'عدة كيانات قانونية أو فروع تحتاج دفاتر منفصلة ومعاملات بين الشركات ورؤية مجمعة.',
          'التصنيع: قوائم المواد وأوامر العمل وتكاليف الإنتاج والهالك.',
          'تعقيد المخزون: عدة مستودعات، وأرقام تشغيلات أو أرقام تسلسلية، وتكاليف الشحن والتخليص، وطريقة تقييم يجب أن تتطابق مع الدفتر (انظر [[blog/odoo-inventory-valuation-fifo-avco/|طرق تقييم المخزون في {lat}Odoo{/lat}]]).',
          'دورات الاعتماد: طلبات الشراء، والاعتماد متعدد المستويات، والرقابة على الموازنة التي تتم اليوم عبر البريد الإلكتروني.',
          'التكامل: المتجر الإلكتروني والبنوك والرواتب وأنظمة النشاط التي تحتاج تبادل بيانات في الاتجاهين.',
          'الرقابة والمراجعة: الفصل بين المهام وسجل تدقيق كامل يتوقعه مراقب الحسابات أو مجلس الإدارة الآن (انظر [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]]).',
          'جداول {lat}Excel{/lat} في كل مكان: التكاليف والعمولات والتقارير تُعاد كل شهر خارج النظام.'
        ]
      },
      { p: 'يمكن عادةً معالجة علامة أو اثنتين داخل برنامج سحابي جيد أو بإضافة. أما اجتماع عدة علامات فيعني غالبًا أن الشركة تدير نظامين: البرنامج وجداول {lat}Excel{/lat} المحيطة به.' },
      { h2: 'متى يكون البقاء على برنامج المحاسبة السحابي هو القرار الصحيح؟' },
      { p: 'يكون البقاء صحيحًا حين يكون النشاط تجاريًا أو خدميًا في الأساس من كيان واحد، والمخزون بسيطًا، والفريق صغيرًا، والبرنامج يغطي التزامات الفوترة الإلكترونية. فمشروع {lat}ERP{/lat} يستغرق وقتًا وجهدًا داخليًا ومالًا، ويغيّر طريقة عمل الناس. وإن كانت مشكلتك إقفالًا شهريًا ضعيفًا لا خصائص ناقصة، فأصلح الإجراء أولًا؛ فقائمتنا [[blog/month-end-close-checklist-odoo/|لإقفال نهاية الشهر]] تنطبق على أي نظام.' },
      { h2: 'كيف تقارن الخيارات بإنصاف؟' },
      { p: 'قارن على معاملاتك أنت لا على قوائم الخصائص. أعدّ سيناريو قصيرًا واطلب من كل مورد أو شريك تنفيذه أمامك مباشرة:' },
      {
        ul: [
          'إصدار فاتورة إلكترونية وإشعار دائن لبلدك، وعرض رد الجهة الضريبية.',
          'استلام بضاعة في مستودع، وتحويلها إلى فرع آخر وبيعها، ثم عرض القيود المحاسبية.',
          'إن كنت تصنّع، إنتاج منتج تام من مكوناته وعرض تكلفته.',
          'ترحيل المصروف نفسه في كيانين وإصدار تقرير مجمع.',
          'عرض من يعتمد طلب الشراء، ومن يرحّل الدفعة، وسجل التدقيق لسجل تم تعديله.',
          'تصدير ميزان المراجعة وتقرير ضريبة القيمة المضافة الذي يحتاجه محاسبك.'
        ]
      },
      { h2: 'ماذا تسأل موردك الحالي قبل اتخاذ القرار؟' },
      { p: 'قبل الانتقال، امنح موردك الحالي فرصة حل المشكلة. فالمنتجات السحابية تضيف خصائص جديدة باستمرار، وقد تكون القدرة الناقصة موجودة بالفعل في باقة أعلى أو عبر إضافة، بتكلفة وجهد أقل كثيرًا من مشروع {lat}ERP{/lat} كامل.' },
      {
        ul: [
          'هل تغطي باقة أعلى أو إضافة العلامة التي تعاني منها، مثل الفروع أو المستودعات أو دورات الاعتماد؟',
          'هل تستطيع تصدير كل البيانات الأساسية والحركات والمرفقات بصيغة قابلة للاستخدام إذا غادرت؟',
          'إلى متى ستحتفظ بصلاحية الاطلاع على البيانات القديمة بعد انتهاء الاشتراك؟',
          'ما التزامات الفوترة الإلكترونية التي يغطيها المنتج اليوم، وفي أي بلد، وما المدرج في خطة التطوير؟'
        ]
      },
      { h2: 'ماذا يتطلب الانتقال إلى أودو؟' },
      { p: 'الانتقال إلى أودو مشروع تطبيق: تحديد النطاق، والإعداد، وترحيل البيانات، والاختبار، والتدريب، والدعم. وترخيص {lat}Odoo{/lat} اشتراك لكل مستخدم بباقات تختلف في الاستضافة والخصائص (راجع {lat}odoo.com/pricing{/lat})، أو إصدار {lat}Community{/lat} مفتوح المصدر بلا رسم لكل مستخدم. وتجد محركات التكلفة في مقال [[blog/odoo-implementation-cost-egypt/|كم تكلفة أودو في مصر]]، وربط الفوترة الإلكترونية في السعودية في مقال [[blog/odoo-zatca-phase-2-integration-cost/|ربط أودو بالمرحلة الثانية]]. خطط للانتقال عند نهاية فترة، ورحّل الأرصدة الافتتاحية والبنود المفتوحة، واختبر الفوترة الإلكترونية قبل التحويل.' },
      { p: 'يستطيع [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat} في {lat}MFT{/lat}]] أن يراجع معك هل تبرر عملياتك نظام {lat}ERP{/lat} قبل أن تلتزم. وإن لم تكن تبرره فسنقول ذلك بوضوح. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ وما يُنسب إلى المنتجات يخص مورديها وقد يتغير.' }
    ],
    faq: [
      { q: 'هل أودو أفضل من قيود أو دفترة أو وافق أو {lat}Zoho Books{/lat}؟', a: 'يتوقف ذلك على عملياتك. فهذه برامج محاسبة سحابية، وأودو نظام {lat}ERP{/lat} متعدد الوحدات. لشركة تجارية أو خدمية من كيان واحد بمخزون بسيط قد يكون برنامج المحاسبة السحابي أنسب. أما مع عدة كيانات أو تصنيع أو دورات عمل معقدة فنظام {lat}ERP{/lat} أنسب عادةً.' },
      { q: 'هل تدعم كل هذه المنتجات المرحلة الثانية من الفوترة الإلكترونية؟', a: 'حتى {lat}8{/lat} ديسمبر {lat}2026{/lat} يذكر كل من قيود ودفترة ووافق و{lat}Zoho Books{/lat} (النسخة السعودية) دعم المرحلة الثانية على موقعه، ويوثق {lat}Odoo{/lat} ربطه بالمرحلة الثانية. تأكد من الوضع الحالي ومتطلبات الباقة وتهيئتك أنت مع كل مورد.' },
      { q: 'أيها يدعم منظومة الفاتورة الإلكترونية المصرية؟', a: 'يذكر دفترة على موقعه الربط مع منظومة الفاتورة الإلكترونية المصرية، ويوثق {lat}Odoo{/lat} وحدة رسمية للربط. ولم نجد على صفحات {lat}Zoho Books{/lat} ما يذكر ربطًا مباشرًا، وينشر قيود ووافق محتوى سعوديًا في الأساس. اسأل كل مورد مباشرة عن الفاتورة والإيصال الإلكتروني في مصر.' },
      { q: 'هل نستطيع نقل تاريخنا من برنامج سحابي إلى أودو؟', a: 'تُرحَّل عادةً البيانات الأساسية والأرصدة الافتتاحية والفواتير المفتوحة، أما تاريخ الحركات الكامل فيبقى غالبًا في النظام القديم للرجوع إليه، مع تصديره للأرشفة. حدد مع محاسبك ومراقب الحسابات ما يجب أن يبقى متاحًا.' },
      { q: 'ما أكبر خطر عند الانتقال إلى {lat}ERP{/lat}؟', a: 'الاستهانة بحجم التغيير على الفريق وتنظيف البيانات. فاختيار البرنامج هو الجزء الأصغر؛ أما النطاق والبيانات والاختبار والتدريب فهي ما يحسم النتيجة.' }
    ],
    sources: [
      { label: 'قيود، صفحة برنامج الفوترة الإلكترونية', url: 'https://www.qoyod.com/en/e-invoice/' },
      { label: 'قيود، صفحة الربط عبر الواجهة البرمجية', url: 'https://www.qoyod.com/en/api-integrations/' },
      { label: 'قيود، برنامج المحاسبة ونقاط البيع للبقالات (المخزون عبر الفروع)', url: 'https://www.qoyod.com/en/fields/accounting-software-for-grocery-stores/' },
      { label: 'دفترة، برنامج الفاتورة الإلكترونية في مصر', url: 'https://www.daftra.com/en/egy-electronic-invoice/' },
      { label: 'دفترة، برنامج الفاتورة الإلكترونية في المملكة العربية السعودية', url: 'https://www.daftra.com/en/electronic-invoice-ksa/' },
      { label: 'دفترة، برنامج نقاط البيع', url: 'https://www.daftra.com/en/pos/' },
      { label: 'وافق، الصفحة الرئيسية للسعودية (بيان الاعتماد من الهيئة)', url: 'https://www.wafeq.com/en-sa' },
      { label: 'وافق، برامج المحاسبة ذات الواجهة البرمجية (مركز الأعمال)', url: 'https://www.wafeq.com/en/business-hub/accounting-software-with-api-how-to-choose-one-and-build-reliable-integrations-in-the-uae-and-ksa' },
      { label: 'وافق، تعدد العملات واللغات في المحاسبة (مركز الأعمال)', url: 'https://www.wafeq.com/en/business-hub/for-business/why-multicurrency-and-multilanguage-support-is-critical-for-scaling-in-the-gcc' },
      { label: '{lat}Zoho{/lat}، الفوترة الإلكترونية للمرحلة الثانية في {lat}Zoho Books{/lat} السعودية', url: 'https://www.zoho.com/sa/books/e-invoicing/' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية لمصر', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية السعودية', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: '{lat}Odoo{/lat}، صفحة التسعير', url: 'https://www.odoo.com/pricing' }
    ]
  }
};
