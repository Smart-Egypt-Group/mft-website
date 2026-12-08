// 26. Odoo cost in Egypt: licence structure, hosting, implementation, ETA integration, migration, training, support and how to read a quote
module.exports = {
  en: {
    slug: 'odoo-implementation-cost-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page split into seven stacked cost blocks, licences, hosting, implementation, ETA integration, migration, training and support, with the ETA block outlined in cyan on a navy background.' },
    date: '2026-12-11',
    title: 'How much does Odoo cost in Egypt? Licences, implementation and ETA integration',
    metaTitle: 'Odoo Cost in Egypt: Licences, Implementation, ETA',
    dek: 'There is no honest single price for Odoo in Egypt, because the bill is built from seven separate lines. This guide explains what drives each line, how Odoo licensing is structured, what ETA e-invoicing integration really involves, and how to read a quote before you sign.',
    description: 'What drives the cost of Odoo in Egypt: licence structure, hosting, implementation, ETA e-invoice and e-receipt integration, data migration, training, support.',
    keywords: [
      'Odoo cost in Egypt',
      'Odoo implementation cost Egypt',
      'Odoo licence price Egypt',
      'Odoo ETA e-invoice integration cost',
      'how to read an Odoo implementation quote',
      'Odoo Enterprise vs Community cost Egypt'
    ],
    about: [
      'Odoo ERP',
      'Odoo Enterprise subscription',
      'Egyptian Tax Authority (ETA) e-invoicing',
      'Egyptian e-receipt system',
      'ERP implementation scoping'
    ],
    answer: 'The cost of Odoo in Egypt is the sum of seven lines: user licences (an Odoo subscription priced per user per month, or the free Community licence), hosting, implementation work, ETA e-invoice and e-receipt integration, data migration, training and ongoing support. Implementation and integration usually decide the total, and they depend on your scope, data quality and number of branches, not on Odoo itself.',
    takeaways: [
      'Odoo’s published pricing is a per-user, per-month subscription with three plans (One App Free, Standard, Custom); hosting choice and features such as multi-company and the external API depend on the plan.',
      'Implementation effort, not the licence, is usually the largest and most variable line, and it is driven by scope, customisation and data quality.',
      'Odoo’s official Egyptian e-invoicing connector (l10n_eg_edi_eta) exists from Odoo 15.0, but setup still needs ETA portal registration, item coding, branch configuration and a USB signing token per signer.',
      'Odoo’s Egypt documentation covers e-invoicing; e-receipt at the point of sale needs to be scoped explicitly, because it is a separate ETA system.',
      'A quote you can compare lists assumptions, exclusions, deliverables and acceptance criteria, not only a total.'
    ],
    body: [
      { p: 'Every Egyptian owner who considers Odoo asks the same first question: how much will it cost? The honest answer is that nobody can give you a number before they know your scope, and anyone who does is guessing or selling a fixed package that may not fit. What we can give you is the cost model: the seven lines every Odoo project is built from, what drives each one, and the questions that turn a vague estimate into a quote you can compare. This guide reflects Odoo’s published documentation and pricing structure as of 8 December 2026.' },
      { p: 'If you are still deciding how to run the project, read [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]] first; the cost lines below map directly onto those steps.' },
      { h2: 'What makes up the cost of Odoo in Egypt?' },
      { p: 'The total cost of an Odoo project in Egypt is made of seven lines. Some are recurring, some are one-off, and two of them (implementation and ETA integration) carry most of the uncertainty.' },
      {
        table: {
          caption: 'The seven cost lines of an Odoo project in Egypt and what drives each',
          head: ['Cost line', 'One-off or recurring', 'What drives it', 'Question to ask'],
          rows: [
            [
              '1. Licences',
              'Recurring',
              'Edition (Community or Enterprise), plan, number of users, billing period',
              'Which plan do we need, and why?'
            ],
            [
              '2. Hosting',
              'Recurring',
              'Odoo Online, Odoo.sh or your own server; backups; environments for testing',
              'Who is responsible for backups, updates and security?'
            ],
            [
              '3. Implementation',
              'One-off',
              'Number of apps, processes, companies and branches; customisation; reports',
              'Which processes are in scope, and which are not?'
            ],
            [
              '4. ETA integration',
              'One-off plus upkeep',
              'E-invoice and e-receipt scope, item coding, branches, signing tokens, testing',
              'Is e-receipt included, and who codes our items?'
            ],
            [
              '5. Data migration',
              'One-off',
              'Volume and quality of master data, opening balances, open items, history',
              'What exactly will be migrated, and who cleans it?'
            ],
            [
              '6. Training',
              'One-off',
              'Number of users and roles, train-the-trainer or direct, Arabic material',
              'Who trains whom, and how is readiness tested?'
            ],
            [
              '7. Support and upgrades',
              'Recurring',
              'Hours or retainer, response times, version upgrades, custom code to maintain',
              'What happens at the next Odoo version?'
            ]
          ]
        }
      },
      { h2: 'How does Odoo licensing work?' },
      { p: 'Odoo sells its Enterprise edition as a subscription priced per user per month. As of 8 December 2026, Odoo’s pricing page shows three plans: One App Free (a single app with unlimited users, hosted on Odoo Online), Standard (all apps, hosted on Odoo Online) and Custom (all apps, with the choice of Odoo Online, Odoo.sh or on-premise hosting, plus features such as multi-company, the external API and Odoo Studio). Odoo displays prices by country and currency, and its pricing pages describe a first-year discount, so check odoo.com/pricing for Egypt on the day you budget rather than relying on a figure from an article or a partner deck.' },
      { p: 'Odoo Community is the open-source edition, published under the LGPL-3 licence, and it has no per-user fee. It does not include the Enterprise-only apps, and you host and maintain it yourself or through a partner. The choice between the two is a long-run decision rather than a licence saving; we compare them for Egyptian companies, including ETA integration, in [[blog/odoo-community-vs-enterprise-egypt/|Odoo Community vs Enterprise in Egypt]].' },
      {
        ul: [
          'Count named users by role, not headcount: a warehouse that only scans may need fewer full users than you assume, while approvers and managers who log in rarely still count.',
          'Ask whether multi-company or the external API is in scope, because both sit in the Custom plan on Odoo’s current pricing page.',
          'Ask who the subscription contract is with (Odoo directly or through the partner) and who renews it.'
        ]
      },
      { h2: 'What drives hosting cost?' },
      { p: 'Hosting cost depends on where Odoo runs. Odoo Online is hosted by Odoo and included in the subscription, but it does not accept custom modules. Odoo.sh is Odoo’s platform for databases with custom code, with staging and development branches. On-premise or third-party cloud hosting gives full control and full responsibility: servers, backups, security patches, monitoring and upgrades become your cost or your partner’s.' },
      { p: 'The hidden part of hosting is testing environments. ETA requires you to test on its preproduction portal before issuing real invoices, and Odoo’s documentation notes that preproduction and production credentials differ. A copy of your database for testing integration and upgrades is not optional, so make sure the hosting option you choose provides one.' },
      { h2: 'What does ETA e-invoice and e-receipt integration involve?' },
      { p: 'Odoo has an official Egyptian e-invoicing connector, the module l10n_eg_edi_eta, available from Odoo 15.0 according to Odoo’s Egypt documentation. The module itself is published in Odoo’s source under LGPL-3. Having a connector, however, is not the same as being integrated. Odoo’s documentation lists the work that sits around it:' },
      {
        ol: [
          'Register Odoo as an ERP on the ETA portal to obtain the client ID and client secrets, for preproduction and then production.',
          'Complete company details: full address, country, tax ID, branch ID and activity code.',
          'Create a sales journal per branch with its ETA branch ID and activity code; the branch contact must be a company with an address and tax ID.',
          'Code every product with its GS1 or EGS code, or set the ETA item code where the barcode differs.',
          'Check that tax codes in Odoo match your company’s taxes.',
          'Obtain a USB signing token for each person who signs invoices, and install Odoo’s Windows virtual IoT as the bridge between the token and the database.',
          'Test on preproduction, then switch credentials to production.'
        ]
      },
      { p: 'Item coding is usually the largest part of this line. A trading company with thousands of items, or a manufacturer with many variants, spends more time mapping codes than configuring software. The most frequent rejection causes are covered in [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoice mistakes in Odoo]].' },
      { p: 'E-receipt is a separate question. ETA’s e-receipt system covers sales to final consumers, with its own technical requirements and device registration, and Odoo’s Egypt documentation, as of 8 December 2026, documents the e-invoicing integration only. If you sell to consumers through a point of sale and you are covered by an e-receipt obligation, ask the partner to state in writing how e-receipts will be issued (Odoo module, third-party app or custom work), who maintains it and how it was tested. Our guide to [[blog/egypt-e-receipt-b2c/|the Egyptian e-receipt system]] explains the obligation itself.' },
      { h2: 'Why is data migration often underestimated?' },
      { p: 'Data migration is underestimated because its cost depends on the state of your current data, which nobody has measured when the quote is written. Migrating clean master data and opening balances is predictable. Migrating three years of transaction history from spreadsheets, with duplicate customers and items without codes, is not.' },
      {
        ul: [
          'Decide what to migrate: master data and opening balances are essential; open invoices and bills usually are; full history often is not worth the cost.',
          'Decide who cleans the data: the partner can load it, but only your team knows which of two duplicate customers is the real one.',
          'Agree how opening balances will be reconciled and signed off before go-live; this is a finance task, not an IT task.'
        ]
      },
      { h2: 'What about training and support after go-live?' },
      { p: 'Training cost depends on the number of roles, not just the number of users. Accountants, storekeepers, sales staff and approvers each need different sessions and Arabic material. Ask whether training is delivered directly or through internal champions, and how user readiness is tested before go-live.' },
      { p: 'Support is the line that keeps running. Price it as a retainer or a bank of hours, and ask what response time is committed for a blocked e-invoice or a closed period. Custom modules also have to be upgraded with each Odoo version, so every customisation adds a recurring cost; our [[blog/odoo-20-upgrade-plan-17-18-19/|Odoo upgrade plan]] shows what that work looks like.' },
      { h2: 'Which questions should you answer before asking for a quote?' },
      { p: 'You get comparable quotes only if every partner prices the same scope. Answer these questions in writing and send the same document to each bidder:' },
      {
        ol: [
          'Which legal entities, branches and warehouses will use Odoo?',
          'Which processes are in scope: sales, purchasing, inventory, manufacturing, point of sale, payroll, projects?',
          'How many users per role, and who only approves or views?',
          'Are you obliged to issue e-invoices, e-receipts or both, and from how many branches?',
          'How many active items do you have, and how many already have GS1 or EGS codes?',
          'What will be migrated: master data, opening balances, open items, history?',
          'Which reports does management or the auditor need that are not standard?',
          'Which systems must connect to Odoo: banks, e-commerce, payroll, a legacy ERP?',
          'Which hosting do you prefer, and who will own backups?',
          'What is the target go-live date, and is it tied to a fiscal year start?'
        ]
      },
      { h2: 'How do you read an Odoo implementation quote?' },
      { p: 'Read a quote for what it includes, what it assumes and what happens when something changes, not just for its total. Two quotes with the same total can describe very different projects.' },
      {
        ul: [
          'Pricing model: fixed price for a defined scope, or time and materials with an estimate. Fixed price needs a tight scope; time and materials needs a cap and reporting.',
          'Deliverables: a list of configured processes, reports, integrations and documents, each with an acceptance criterion.',
          'Assumptions: number of users, items, branches and migration volume the price is based on.',
          'Exclusions: e-receipt, custom reports, data cleaning, third-party modules and their licences, hardware such as signing tokens.',
          'Licences: whether the Odoo subscription is included or billed separately, and who holds the contract.',
          'Change requests: the rate and approval process for work outside scope.',
          'Ownership: who owns custom code and documentation, and whether you receive the source.',
          'Controls: whether user roles and segregation of duties are configured, as described in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].'
        ]
      },
      { p: 'Choosing the partner matters as much as the price. Our checklist of [[blog/how-to-choose-odoo-partner-egypt/|12 questions to ask an Odoo partner in Egypt]] helps you compare bidders on more than cost.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo ERP team]] works from the finance side: we scope the accounting, tax and controls requirements first, then the configuration. We do not publish package prices, because a price before scoping would be a guess; we prepare a written scope with the assumptions above. This guide is general information as of 8 December 2026; check Odoo’s live pricing page and the ETA portal for current requirements.' }
    ],
    faq: [
      { q: 'Is there a fixed price for Odoo in Egypt?', a: 'No reliable one. The licence part follows Odoo’s published per-user pricing, but implementation, ETA integration and migration depend on your scope and data. A fixed price is only meaningful if it comes with a written scope, assumptions and exclusions.' },
      { q: 'Is Odoo Community free?', a: 'The Community licence has no per-user fee, but hosting, implementation, ETA integration, support and upgrades still cost money, and the Enterprise-only apps are not included. Free licence does not mean free system.' },
      { q: 'Does Odoo support ETA e-invoicing out of the box?', a: 'Odoo has an official Egyptian e-invoicing module (l10n_eg_edi_eta) from version 15.0. You still need to register Odoo on the ETA portal, code your products, configure branches and obtain USB signing tokens, then test on preproduction before going live.' },
      { q: 'Is e-receipt included in Odoo’s ETA integration?', a: 'Odoo’s Egypt documentation covers e-invoicing. E-receipt is a separate ETA system for consumer sales, so ask the partner to state how it will be delivered, by whom, and how it was tested, and make sure it appears explicitly in the scope.' },
      { q: 'What is the most common reason Odoo budgets overrun?', a: 'Scope that was never written down: processes added during the project, data that needed cleaning, and reports nobody listed. A written scope with assumptions and a change-request process controls most of it.' }
    ],
    sources: [
      { label: 'Odoo, Pricing (plans and structure; check the live page for Egypt prices)', url: 'https://www.odoo.com/pricing' },
      { label: 'Odoo documentation 19.0, Egypt fiscal localization (ETA e-invoicing)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'Odoo source code, l10n_eg_edi_eta module manifest (LGPL-3)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg_edi_eta/__manifest__.py' },
      { label: 'Odoo documentation 19.0, Windows virtual IoT', url: 'https://www.odoo.com/documentation/19.0/applications/general/iot/windows_iot.html' },
      { label: 'Egyptian Tax Authority, eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'Odoo documentation 19.0, Upgrade', url: 'https://www.odoo.com/documentation/19.0/administration/upgrade.html' }
    ]
  },
  ar: {
    slug: 'odoo-implementation-cost-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء مقسمة إلى سبع كتل تكلفة متراصة، التراخيص والاستضافة والتنفيذ وربط منظومة الفاتورة الإلكترونية والترحيل والتدريب والدعم، مع تمييز كتلة الربط بإطار سماوي على خلفية كحلية.' },
    date: '2026-12-11',
    title: 'كم تكلفة أودو {lat}(Odoo){/lat} في مصر؟ التراخيص والتنفيذ والربط مع منظومة الفاتورة الإلكترونية',
    metaTitle: 'تكلفة أودو {lat}(Odoo){/lat} في مصر: التراخيص والتنفيذ والربط',
    dek: 'لا يوجد سعر واحد أمين لنظام أودو في مصر، لأن الفاتورة النهائية تتكون من سبعة بنود مستقلة. يشرح هذا الدليل ما يحرك تكلفة كل بند، وكيف تُبنى تراخيص {lat}Odoo{/lat}، وما الذي يتطلبه الربط مع منظومة الفاتورة الإلكترونية فعلًا، وكيف تقرأ عرض السعر قبل التوقيع.',
    description: 'ما الذي يحدد تكلفة أودو في مصر: هيكل التراخيص، والاستضافة، والتنفيذ، والربط مع الفاتورة والإيصال الإلكتروني، وترحيل البيانات، والتدريب، والدعم.',
    keywords: [
      'تكلفة أودو في مصر',
      'سعر أودو في مصر',
      'تكلفة تطبيق أودو',
      'ربط أودو مع منظومة الفاتورة الإلكترونية',
      'كيف تقرأ عرض سعر تطبيق أودو',
      'أودو إنتربرايز أم كوميونيتي التكلفة'
    ],
    about: [
      'نظام {lat}Odoo ERP{/lat}',
      'اشتراك {lat}Odoo Enterprise{/lat}',
      'منظومة الفاتورة الإلكترونية لمصلحة الضرائب المصرية',
      'منظومة الإيصال الإلكتروني',
      'تحديد نطاق مشروعات {lat}ERP{/lat}'
    ],
    answer: 'تكلفة أودو في مصر هي مجموع سبعة بنود: تراخيص المستخدمين (اشتراك {lat}Odoo{/lat} بسعر لكل مستخدم شهريًا، أو ترخيص {lat}Community{/lat} المجاني)، والاستضافة، وأعمال التنفيذ، والربط مع منظومتي الفاتورة والإيصال الإلكتروني، وترحيل البيانات، والتدريب، والدعم المستمر. وغالبًا ما يحسم بندا التنفيذ والربط الإجمالي، وهما يتوقفان على نطاق عملك وجودة بياناتك وعدد فروعك، لا على النظام نفسه.',
    takeaways: [
      'التسعير المنشور لدى {lat}Odoo{/lat} اشتراك لكل مستخدم شهريًا بثلاث باقات ({lat}One App Free{/lat} و{lat}Standard{/lat} و{lat}Custom{/lat})، ويتوقف خيار الاستضافة وخصائص مثل تعدد الشركات والواجهة البرمجية الخارجية على الباقة.',
      'جهد التنفيذ، لا الترخيص، هو عادةً البند الأكبر والأكثر تغيرًا، ويحركه النطاق والتخصيص وجودة البيانات.',
      'وحدة الربط الرسمية من {lat}Odoo{/lat} مع منظومة الفاتورة الإلكترونية المصرية {lat}(l10n_eg_edi_eta){/lat} متاحة منذ الإصدار {lat}15.0{/lat}، لكن الإعداد يتطلب التسجيل على بوابة المصلحة وتكويد الأصناف وضبط الفروع وتوكن توقيع لكل موقّع.',
      'توثيق {lat}Odoo{/lat} لمصر يغطي الفاتورة الإلكترونية؛ أما الإيصال الإلكتروني في نقاط البيع فيجب تحديده صراحة في النطاق لأنه منظومة مستقلة.',
      'عرض السعر القابل للمقارنة يذكر الافتراضات والاستثناءات والمخرجات ومعايير القبول، لا الإجمالي وحده.'
    ],
    body: [
      { p: 'كل صاحب شركة في مصر يفكر في أودو يبدأ بالسؤال نفسه: كم سيتكلف؟ والإجابة الأمينة أن أحدًا لا يستطيع أن يعطيك رقمًا قبل أن يعرف نطاق عملك، ومن يفعل ذلك إما يخمّن وإما يبيع باقة جاهزة قد لا تناسبك. ما نستطيع تقديمه هو نموذج التكلفة: البنود السبعة التي يتكون منها كل مشروع {lat}Odoo{/lat}، وما يحرك كل بند، والأسئلة التي تحوّل التقدير المبهم إلى عرض سعر يمكن مقارنته. يعكس هذا الدليل التوثيق المنشور لدى {lat}Odoo{/lat} وهيكل تسعيرها حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'وإن كنت ما زلت تحدد طريقة إدارة المشروع، فاقرأ أولًا [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق الحسابات على {lat}Odoo{/lat}]]؛ فبنود التكلفة التالية تقابل تلك الخطوات مباشرة.' },
      { h2: 'مما تتكون تكلفة أودو في مصر؟' },
      { p: 'تتكون التكلفة الكلية لمشروع أودو في مصر من سبعة بنود: بعضها متكرر وبعضها لمرة واحدة، واثنان منها (التنفيذ والربط مع المنظومة) يحملان معظم عدم اليقين.' },
      {
        table: {
          caption: 'بنود التكلفة السبعة لمشروع أودو في مصر وما يحرك كلًّا منها',
          head: ['البند', 'لمرة واحدة أم متكرر', 'ما يحركه', 'السؤال الذي تطرحه'],
          rows: [
            [
              '{lat}1{/lat}. التراخيص',
              'متكرر',
              'الإصدار ({lat}Community{/lat} أو {lat}Enterprise{/lat})، والباقة، وعدد المستخدمين، ومدة الفوترة',
              'أي باقة نحتاج، ولماذا؟'
            ],
            [
              '{lat}2{/lat}. الاستضافة',
              'متكرر',
              '{lat}Odoo Online{/lat} أو {lat}Odoo.sh{/lat} أو خادم خاص؛ والنسخ الاحتياطي؛ وبيئات الاختبار',
              'من المسؤول عن النسخ الاحتياطي والتحديثات والأمان؟'
            ],
            [
              '{lat}3{/lat}. التنفيذ',
              'لمرة واحدة',
              'عدد التطبيقات والعمليات والشركات والفروع؛ والتخصيص؛ والتقارير',
              'ما العمليات الداخلة في النطاق، وما الخارجة عنه؟'
            ],
            [
              '{lat}4{/lat}. الربط مع المنظومة',
              'لمرة واحدة مع صيانة',
              'نطاق الفاتورة والإيصال الإلكتروني، وتكويد الأصناف، والفروع، وتوكنات التوقيع، والاختبار',
              'هل الإيصال الإلكتروني مشمول، ومن يكوّد أصنافنا؟'
            ],
            [
              '{lat}5{/lat}. ترحيل البيانات',
              'لمرة واحدة',
              'حجم البيانات الأساسية وجودتها، والأرصدة الافتتاحية، والبنود المفتوحة، والتاريخ',
              'ما الذي سيُرحَّل تحديدًا، ومن ينظّفه؟'
            ],
            [
              '{lat}6{/lat}. التدريب',
              'لمرة واحدة',
              'عدد المستخدمين والأدوار، والتدريب المباشر أو تدريب المدربين، والمادة العربية',
              'من يدرّب من، وكيف تُختبر الجاهزية؟'
            ],
            [
              '{lat}7{/lat}. الدعم والترقيات',
              'متكرر',
              'ساعات أو عقد دعم، وأزمنة الاستجابة، وترقيات الإصدارات، والأكواد المخصصة',
              'ماذا يحدث عند صدور الإصدار التالي من {lat}Odoo{/lat}؟'
            ]
          ]
        }
      },
      { h2: 'كيف تعمل تراخيص أودو؟' },
      { p: 'تبيع {lat}Odoo{/lat} إصدار {lat}Enterprise{/lat} اشتراكًا بسعر لكل مستخدم شهريًا. وحتى {lat}8{/lat} ديسمبر {lat}2026{/lat} تعرض صفحة التسعير لديها ثلاث باقات: {lat}One App Free{/lat} (تطبيق واحد بعدد غير محدود من المستخدمين على {lat}Odoo Online{/lat})، و{lat}Standard{/lat} (كل التطبيقات على {lat}Odoo Online{/lat})، و{lat}Custom{/lat} (كل التطبيقات مع اختيار الاستضافة بين {lat}Odoo Online{/lat} و{lat}Odoo.sh{/lat} والخادم الخاص، إضافة إلى خصائص مثل تعدد الشركات والواجهة البرمجية الخارجية و{lat}Odoo Studio{/lat}). وتعرض {lat}Odoo{/lat} الأسعار حسب الدولة والعملة، وتشير صفحاتها إلى خصم للسنة الأولى، لذلك راجع صفحة {lat}odoo.com/pricing{/lat} لمصر في يوم إعداد الموازنة، ولا تعتمد على رقم منقول من مقال أو من عرض تقديمي لشريك.' },
      { p: 'أما {lat}Odoo Community{/lat} فهو الإصدار مفتوح المصدر المنشور بترخيص {lat}LGPL-3{/lat}، وليس عليه رسم لكل مستخدم. لكنه لا يشمل التطبيقات الحصرية لإصدار {lat}Enterprise{/lat}، وتتولى استضافته وصيانته بنفسك أو عبر شريك. والاختيار بينهما قرار طويل الأجل لا مجرد توفير في الترخيص؛ وقد قارنّا بينهما للشركات المصرية، بما في ذلك الربط مع المنظومة، في مقال [[blog/odoo-community-vs-enterprise-egypt/|أودو {lat}Community{/lat} أم {lat}Enterprise{/lat} في مصر]].' },
      {
        ul: [
          'احسب المستخدمين حسب الدور لا حسب عدد الموظفين: فالمخزن الذي يكتفي بالمسح الضوئي قد يحتاج مستخدمين أقل مما تظن، بينما يُحتسب المعتمدون والمديرون الذين يدخلون نادرًا.',
          'اسأل هل تعدد الشركات أو الواجهة البرمجية الخارجية داخل النطاق، لأن الاثنين ضمن باقة {lat}Custom{/lat} في صفحة التسعير الحالية لدى {lat}Odoo{/lat}.',
          'اسأل مع من يكون عقد الاشتراك (مع {lat}Odoo{/lat} مباشرة أم عبر الشريك) ومن يتولى تجديده.'
        ]
      },
      { h2: 'ما الذي يحرك تكلفة الاستضافة؟' },
      { p: 'تتوقف تكلفة الاستضافة على مكان تشغيل النظام. فـ{lat}Odoo Online{/lat} تستضيفه {lat}Odoo{/lat} ويدخل في الاشتراك، لكنه لا يقبل الوحدات المخصصة. و{lat}Odoo.sh{/lat} منصة {lat}Odoo{/lat} لقواعد البيانات التي تحتوي أكوادًا مخصصة، وفيها فروع للاختبار والتطوير. أما الاستضافة على خادم خاص أو سحابة طرف ثالث فتمنحك تحكمًا كاملًا ومسؤولية كاملة: الخوادم والنسخ الاحتياطي وتحديثات الأمان والمراقبة والترقيات تصبح تكلفة عليك أو على شريكك.' },
      { p: 'والجزء الخفي في الاستضافة هو بيئات الاختبار. فالمصلحة تطلب الاختبار على بوابة ما قبل الإنتاج قبل إصدار فواتير حقيقية، ويوضح توثيق {lat}Odoo{/lat} أن بيانات الاعتماد في بيئة ما قبل الإنتاج تختلف عنها في بيئة الإنتاج. لذلك فإن نسخة من قاعدة البيانات لاختبار الربط والترقيات ليست ترفًا، فتأكد أن خيار الاستضافة الذي تختاره يوفرها.' },
      { h2: 'ماذا يتطلب الربط مع منظومتي الفاتورة والإيصال الإلكتروني؟' },
      { p: 'لدى {lat}Odoo{/lat} وحدة رسمية للربط مع منظومة الفاتورة الإلكترونية المصرية هي {lat}l10n_eg_edi_eta{/lat}، متاحة منذ الإصدار {lat}15.0{/lat} وفق توثيق {lat}Odoo{/lat} لمصر، والوحدة نفسها منشورة في الكود المصدري لـ{lat}Odoo{/lat} بترخيص {lat}LGPL-3{/lat}. لكن وجود وحدة ربط لا يعني أن الربط تم. فتوثيق {lat}Odoo{/lat} يسرد الأعمال المحيطة بها:' },
      {
        ol: [
          'تسجيل {lat}Odoo{/lat} كنظام {lat}ERP{/lat} على بوابة المصلحة للحصول على معرّف العميل والرموز السرية، لبيئة ما قبل الإنتاج ثم للإنتاج.',
          'استكمال بيانات الشركة: العنوان الكامل والدولة والرقم الضريبي ورقم الفرع وكود النشاط.',
          'إنشاء دفتر يومية مبيعات لكل فرع برقم الفرع وكود النشاط لدى المصلحة؛ ويجب أن تكون جهة الفرع مسجلة كشركة بعنوان ورقم ضريبي.',
          'تكويد كل صنف بكود {lat}GS1{/lat} أو {lat}EGS{/lat}، أو إدخال كود الصنف لدى المصلحة إذا اختلف عن الباركود.',
          'التحقق من تطابق أكواد الضرائب في {lat}Odoo{/lat} مع ضرائب الشركة.',
          'الحصول على توكن توقيع {lat}USB{/lat} لكل شخص يوقّع الفواتير، وتثبيت {lat}Windows virtual IoT{/lat} من {lat}Odoo{/lat} ليكون الجسر بين التوكن وقاعدة البيانات.',
          'الاختبار على بيئة ما قبل الإنتاج، ثم تبديل بيانات الاعتماد إلى الإنتاج.'
        ]
      },
      { p: 'وتكويد الأصناف هو عادةً الجزء الأكبر في هذا البند. فشركة تجارية لديها آلاف الأصناف، أو مصنع لديه متغيرات كثيرة، يقضي في مطابقة الأكواد وقتًا أطول مما يقضيه في إعداد النظام. وأكثر أسباب الرفض شيوعًا مشروحة في مقال [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية في {lat}Odoo{/lat}]].' },
      { p: 'أما الإيصال الإلكتروني فمسألة مستقلة. فمنظومة الإيصال الإلكتروني تغطي المبيعات للمستهلك النهائي، ولها متطلباتها الفنية وتسجيل أجهزتها، وتوثيق {lat}Odoo{/lat} لمصر حتى {lat}8{/lat} ديسمبر {lat}2026{/lat} يشرح ربط الفاتورة الإلكترونية فقط. فإن كنت تبيع للمستهلكين عبر نقاط بيع وكنت ملزمًا بالإيصال الإلكتروني، فاطلب من الشريك أن يحدد كتابةً كيف ستصدر الإيصالات (وحدة من {lat}Odoo{/lat} أم تطبيق طرف ثالث أم تطوير خاص)، ومن يتولى صيانتها، وكيف اختُبرت. ويشرح دليلنا عن [[blog/egypt-e-receipt-b2c/|منظومة الإيصال الإلكتروني]] الالتزام نفسه.' },
      { h2: 'لماذا يُستهان بتكلفة ترحيل البيانات؟' },
      { p: 'يُستهان بترحيل البيانات لأن تكلفته تتوقف على حالة بياناتك الحالية، وهي حالة لم يقسها أحد وقت كتابة العرض. فترحيل بيانات أساسية نظيفة وأرصدة افتتاحية أمر يمكن التنبؤ به، أما ترحيل ثلاث سنوات من الحركات من جداول {lat}Excel{/lat}، مع عملاء مكررين وأصناف بلا أكواد، فلا.' },
      {
        ul: [
          'حدد ما يُرحَّل: البيانات الأساسية والأرصدة الافتتاحية ضرورية؛ والفواتير المفتوحة غالبًا؛ أما التاريخ الكامل فكثيرًا لا يستحق تكلفته.',
          'حدد من ينظّف البيانات: الشريك يستطيع التحميل، لكن فريقك وحده يعرف أي العميلين المكررين هو الصحيح.',
          'اتفق على طريقة مطابقة الأرصدة الافتتاحية واعتمادها قبل التشغيل؛ فهذه مهمة مالية لا مهمة تقنية.'
        ]
      },
      { h2: 'وماذا عن التدريب والدعم بعد التشغيل؟' },
      { p: 'تتوقف تكلفة التدريب على عدد الأدوار لا عدد المستخدمين فقط. فالمحاسبون وأمناء المخازن وموظفو المبيعات والمعتمدون يحتاج كل منهم جلسات مختلفة ومادة باللغة العربية. اسأل هل يُقدَّم التدريب مباشرة أم عبر مستخدمين رئيسيين داخل الشركة، وكيف تُختبر جاهزية المستخدمين قبل التشغيل.' },
      { p: 'والدعم هو البند الذي يستمر. سعّره كعقد دعم أو رصيد ساعات، واسأل عن زمن الاستجابة الملتزم به عند تعطل فاتورة إلكترونية أو إقفال فترة. والوحدات المخصصة يجب ترقيتها مع كل إصدار جديد من {lat}Odoo{/lat}، فكل تخصيص يضيف تكلفة متكررة؛ ويوضح مقال [[blog/odoo-20-upgrade-plan-17-18-19/|خطة ترقية أودو]] شكل هذا العمل.' },
      { h2: 'ما الأسئلة التي تجيب عنها قبل طلب عرض السعر؟' },
      { p: 'لن تحصل على عروض قابلة للمقارنة إلا إذا سعّر كل شريك النطاق نفسه. أجب عن هذه الأسئلة كتابةً وأرسل المستند نفسه لكل متقدم:' },
      {
        ol: [
          'ما الكيانات القانونية والفروع والمخازن التي ستستخدم {lat}Odoo{/lat}؟',
          'ما العمليات الداخلة في النطاق: المبيعات، والمشتريات، والمخزون، والتصنيع، ونقاط البيع، والرواتب، والمشروعات؟',
          'كم مستخدمًا لكل دور، ومن يكتفي بالاعتماد أو الاطلاع؟',
          'هل أنت ملزم بالفاتورة الإلكترونية أم بالإيصال الإلكتروني أم بهما، ومن كم فرعًا؟',
          'كم صنفًا نشطًا لديك، وكم منها مكوّد بالفعل بأكواد {lat}GS1{/lat} أو {lat}EGS{/lat}؟',
          'ما الذي سيُرحَّل: البيانات الأساسية، والأرصدة الافتتاحية، والبنود المفتوحة، والتاريخ؟',
          'ما التقارير التي تحتاجها الإدارة أو مراقب الحسابات وليست قياسية؟',
          'ما الأنظمة التي يجب ربطها بـ{lat}Odoo{/lat}: البنوك، والمتجر الإلكتروني، والرواتب، ونظام قديم؟',
          'ما الاستضافة المفضلة، ومن يملك مسؤولية النسخ الاحتياطي؟',
          'ما تاريخ التشغيل المستهدف، وهل يرتبط ببداية سنة مالية؟'
        ]
      },
      { h2: 'كيف تقرأ عرض سعر تطبيق أودو؟' },
      { p: 'اقرأ العرض بما يشمله وما يفترضه وما يحدث عند التغيير، لا بإجماليه فقط. فعرضان بالإجمالي نفسه قد يصفان مشروعين مختلفين تمامًا.' },
      {
        ul: [
          'نموذج التسعير: سعر ثابت لنطاق محدد، أو بالوقت والجهد مع تقدير. السعر الثابت يحتاج نطاقًا محكمًا، والوقت والجهد يحتاج سقفًا وتقارير دورية.',
          'المخرجات: قائمة بالعمليات المهيأة والتقارير والربط والمستندات، ولكل منها معيار قبول.',
          'الافتراضات: عدد المستخدمين والأصناف والفروع وحجم الترحيل الذي بُني عليه السعر.',
          'الاستثناءات: الإيصال الإلكتروني، والتقارير المخصصة، وتنظيف البيانات، ووحدات الطرف الثالث وتراخيصها، والأجهزة مثل توكنات التوقيع.',
          'التراخيص: هل اشتراك {lat}Odoo{/lat} مشمول أم يُفوتر منفصلًا، ومن يحمل العقد.',
          'طلبات التغيير: سعر العمل خارج النطاق وطريقة اعتماده.',
          'الملكية: من يملك الأكواد المخصصة والتوثيق، وهل تستلم الكود المصدري.',
          'الرقابة: هل تُضبط أدوار المستخدمين والفصل بين المهام، كما في مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].'
        ]
      },
      { p: 'واختيار الشريك لا يقل أهمية عن السعر. وتساعدك قائمتنا [[blog/how-to-choose-odoo-partner-egypt/|{lat}12{/lat} سؤالًا تطرحها على شريك أودو في مصر]] على مقارنة المتقدمين بأكثر من التكلفة.' },
      { p: 'يعمل [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat} في {lat}MFT{/lat}]] من الجانب المالي: نحدد متطلبات المحاسبة والضرائب والرقابة أولًا، ثم الإعداد. ولا ننشر أسعار باقات، لأن السعر قبل تحديد النطاق تخمين؛ بل نعدّ نطاقًا مكتوبًا بالافتراضات السابقة. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ فراجع صفحة التسعير الحية لدى {lat}Odoo{/lat} وبوابة المصلحة للمتطلبات السارية.' }
    ],
    faq: [
      { q: 'هل يوجد سعر ثابت لأودو في مصر؟', a: 'لا يوجد سعر موثوق واحد. فجزء الترخيص يتبع التسعير المنشور لدى {lat}Odoo{/lat} لكل مستخدم، أما التنفيذ والربط والترحيل فتتوقف على نطاقك وبياناتك. والسعر الثابت لا معنى له إلا إذا صاحبه نطاق مكتوب وافتراضات واستثناءات.' },
      { q: 'هل أودو {lat}Community{/lat} مجاني؟', a: 'ترخيص {lat}Community{/lat} ليس عليه رسم لكل مستخدم، لكن الاستضافة والتنفيذ والربط مع المنظومة والدعم والترقيات كلها تكلف مالًا، ولا يشمل التطبيقات الحصرية لإصدار {lat}Enterprise{/lat}. فالترخيص المجاني لا يعني نظامًا مجانيًا.' },
      { q: 'هل يدعم أودو الفاتورة الإلكترونية المصرية مباشرة؟', a: 'لدى {lat}Odoo{/lat} وحدة رسمية للفاتورة الإلكترونية المصرية {lat}(l10n_eg_edi_eta){/lat} منذ الإصدار {lat}15.0{/lat}. ومع ذلك يلزمك تسجيل {lat}Odoo{/lat} على بوابة المصلحة، وتكويد الأصناف، وضبط الفروع، والحصول على توكنات التوقيع، ثم الاختبار على بيئة ما قبل الإنتاج قبل التشغيل.' },
      { q: 'هل الإيصال الإلكتروني مشمول في ربط أودو مع المصلحة؟', a: 'توثيق {lat}Odoo{/lat} لمصر يغطي الفاتورة الإلكترونية. أما الإيصال الإلكتروني فمنظومة مستقلة لمبيعات المستهلكين، فاطلب من الشريك أن يحدد كيف سيُنفَّذ ومن ينفذه وكيف اختُبر، وتأكد أنه مذكور صراحة في النطاق.' },
      { q: 'ما أكثر أسباب تجاوز موازنات مشروعات أودو؟', a: 'نطاق لم يُكتب أبدًا: عمليات أضيفت أثناء المشروع، وبيانات احتاجت تنظيفًا، وتقارير لم يذكرها أحد. والنطاق المكتوب بافتراضاته مع إجراء واضح لطلبات التغيير يضبط معظم ذلك.' }
    ],
    sources: [
      { label: '{lat}Odoo{/lat}، صفحة التسعير (الباقات والهيكل؛ راجع الصفحة الحية لأسعار مصر)', url: 'https://www.odoo.com/pricing' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية لمصر (الفاتورة الإلكترونية)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'الكود المصدري لـ{lat}Odoo{/lat}، ملف تعريف وحدة {lat}l10n_eg_edi_eta{/lat} (ترخيص {lat}LGPL-3{/lat})', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg_edi_eta/__manifest__.py' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، {lat}Windows virtual IoT{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/general/iot/windows_iot.html' },
      { label: 'مصلحة الضرائب المصرية، حزمة المطورين للفاتورة والإيصال الإلكتروني', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الترقية', url: 'https://www.odoo.com/documentation/19.0/administration/upgrade.html' }
    ]
  }
};
