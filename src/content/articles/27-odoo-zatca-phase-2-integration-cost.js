// 27. Odoo ZATCA Phase 2 integration: cost components, scope drivers, partner questions and how to read a quote (Saudi Arabia)
module.exports = {
  en: {
    slug: 'odoo-zatca-phase-2-integration-cost',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where a sales journal connects through a key-shaped certificate to a clearance gateway, with the cost components stacked beside it and the onboarding step highlighted in cyan.' },
    date: '2026-12-15',
    title: 'Odoo ZATCA Phase 2 integration: what you actually pay for and how to choose a partner',
    metaTitle: 'Odoo ZATCA Phase 2 Integration: What You Pay For',
    dek: 'Offers to connect Odoo to ZATCA range from a cheap module installation to a full project, and they rarely say what is included. This guide breaks the work into its real components, explains which ones drive the cost, and lists the questions that separate a capable partner from a module reseller.',
    description: 'What drives the cost of Odoo ZATCA Phase 2 integration: onboarding, master data, branches, PoS, credit notes, testing and support, and how to choose a partner.',
    keywords: [
      'Odoo ZATCA integration cost',
      'Odoo ZATCA Phase 2 integration',
      'cost of linking Odoo with ZATCA',
      'Odoo e-invoicing partner Saudi Arabia',
      'Odoo Fatoora onboarding',
      'ZATCA Wave 25 Odoo'
    ],
    about: [
      'Zakat, Tax and Customs Authority (ZATCA)',
      'FATOORA e-invoicing Phase 2 (integration phase)',
      'Odoo Saudi Arabia localization',
      'l10n_sa_edi module',
      'ERP implementation partner selection'
    ],
    answer: 'In an Odoo ZATCA Phase 2 integration you pay mainly for work, not software: Odoo’s own Saudi e-invoicing module (l10n_sa_edi) is part of its standard localization. The cost comes from cleaning company and customer master data, onboarding each sales journal, configuring branches, point of sale and credit notes, testing in sandbox and simulation, and supporting the system after go-live. Scope, not the module, decides the price.',
    takeaways: [
      'Odoo’s Saudi e-invoicing module (l10n_sa_edi) is published in Odoo’s source under the LGPL-3 licence; the cost of integration is the work around it.',
      'Each sales journal must be onboarded separately with an OTP from the Fatoora portal, so branches and point of sale multiply the onboarding and testing effort.',
      'Master data is the largest hidden line: ZATCA-mandated company, branch and customer fields must be complete before onboarding.',
      'Odoo’s documentation warns that once Production mode is used to submit an invoice, it cannot be switched back to Sandbox or Simulation, so testing must be finished first.',
      'A capable partner can show you how they handle warnings (202), rejections (400) and blocked invoice chains, not only how they install the module.'
    ],
    body: [
      { p: 'Since ZATCA lowered the Phase 2 threshold wave by wave, many smaller establishments running Odoo now receive offers to "connect Odoo to ZATCA". The offers vary enormously, and very few explain what the price covers. This guide does not quote prices; it explains what the work consists of, which parts drive the cost, and how to compare partners. It complements our technical [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 go-live checklist in Odoo]], which covers the configuration steps themselves.' },
      { h2: 'Who needs Phase 2 integration now?' },
      { p: 'ZATCA integrates taxpayers into Phase 2 in waves, each defined by a revenue threshold and notified in advance. On 24 July 2026 ZATCA announced Wave 25: according to KPMG Saudi Arabia and EY, it covers taxpayers whose revenue subject to VAT exceeded SAR 187,500 in any of 2022, 2023, 2024 or 2025, with integration due by 1 February 2027. EY notes that this is the first wave in which 2025 revenue counts. ZATCA notifies the targeted taxpayers, so check the notification on your own Fatoora account rather than relying on the threshold alone. These facts are as of 8 December 2026.' },
      { h2: 'What are you actually paying for in an Odoo ZATCA integration?' },
      { p: 'You are paying for seven components. The module is the smallest of them. Odoo’s Saudi localization documentation lists l10n_sa_edi as the module that "enables ZATCA Phase 2 API integration", with l10n_sa_edi_pos for e-invoicing through point of sale, and the l10n_sa_edi module is published in Odoo’s source code under LGPL-3. The rest is configuration, data and testing.' },
      {
        table: {
          caption: 'Components of an Odoo ZATCA Phase 2 integration and what drives the effort',
          head: ['Component', 'What the work involves', 'What makes it larger'],
          rows: [
            [
              '1. Version and module check',
              'Confirm the Odoo version supports the current Saudi e-invoicing module, or plan an upgrade',
              'Old versions, custom code, third-party ZATCA modules to replace'
            ],
            [
              '2. Company and branch master data',
              'Company name within 63 characters, full address incl. district, building number and plot identification, identification scheme, VAT number, SAR currency',
              'Several legal entities, branches with their own commercial registration numbers'
            ],
            [
              '3. Customer master data',
              'Buyer VAT numbers, identification schemes, addresses for B2B customers',
              'Thousands of customers, missing or inconsistent data'
            ],
            [
              '4. Journal onboarding',
              'Onboard each sales journal with an OTP from the Fatoora portal (simulation, then production)',
              'One journal per branch or per point of sale; OTPs expire after 60 minutes'
            ],
            [
              '5. Special documents',
              'Credit and debit notes with a ZATCA reason and reference, down payments, retention, discounts',
              'Contracting, projects and retail with many returns'
            ],
            [
              '6. Point of sale',
              'Install l10n_sa_edi_pos, onboard the PoS invoice journal, test simplified invoices and QR codes',
              'Many shops and registers, offline periods'
            ],
            [
              '7. Testing, go-live and support',
              'Sandbox, simulation on a copy of the database, production; monitoring warnings and rejections',
              'No testing environment, tight deadline, no internal owner'
            ]
          ]
        }
      },
      { h2: 'Why is master data the biggest hidden cost?' },
      { p: 'Master data is the biggest hidden cost because onboarding and every invoice depend on it, and nobody measures it before the quote. Odoo’s documentation states that all company fields "must be completed accurately to avoid rejection during ZATCA onboarding", and that the same configuration applies to contact forms. Odoo’s own pre-submission checks, visible in its source code, block an invoice if the seller’s state or city is missing, if the company VAT number does not contain 15 digits starting and ending with 3, or if a buyer flagged with a tax identification number has no VAT number.' },
      { p: 'For a company with a few dozen customers this is an afternoon. For a distributor with thousands of B2B customers it is a data project, and it belongs to the finance team, because only they can confirm which VAT number and address is correct.' },
      { h2: 'How do branches and point of sale change the scope?' },
      { p: 'Odoo’s documentation states that each sales journal must be onboarded separately. A branch can use the parent company’s sales journal (centralised billing) or its own journal (parallel processing); the branch contact carries the same VAT number as the parent and its own commercial registration number. Every additional journal means another onboarding, another set of tests and another certificate to renew. For point of sale, the PoS invoice journal is onboarded in the same way, and a customer must be assigned to the order so the receipt is processed and reported as an e-invoice.' },
      {
        ul: [
          'List every legal entity, branch and point of sale before you request a quote.',
          'Decide centralised or branch journals with your finance team, because it also changes reporting and reconciliation.',
          'Ask who will be present with Fatoora portal access to generate OTPs on onboarding day.'
        ]
      },
      { h2: 'Why does testing matter so much?' },
      { p: 'Testing matters because the switch to production cannot be undone. Odoo’s documentation describes three modes: Sandbox (a common pre-configured testing environment), Simulation (pre-production, user-specific, run on a duplicate of your live database) and Production. It warns that once the API mode is switched to Production and an invoice is submitted, it cannot be changed back, and that successfully submitted invoices can only be reset to draft in Sandbox or Simulation. A quote without a simulation phase on a copy of your database is a quote that tests on live invoices.' },
      { h2: 'What happens after go-live?' },
      { p: 'After go-live, someone must read ZATCA’s responses. Odoo shows them in the invoice chatter: green for accepted, yellow for accepted with warnings, red for rejected. Odoo’s documentation notes that warnings (code 202) are temporarily accepted but may become rejections in the future, and that frequent warnings may trigger investigation, education or auditing by ZATCA. Rejected invoices (400) are not legally valid until corrected and resubmitted. Price this support explicitly; the common causes and fixes are in [[blog/odoo-zatca-invoice-rejected-errors/|why ZATCA rejects Odoo invoices]].' },
      { h2: 'How do you choose an Odoo partner for ZATCA integration?' },
      { p: 'Choose a partner on evidence of ZATCA work, not on the price of installing a module. Ask each candidate these questions and compare the answers in writing:' },
      {
        ol: [
          'Which Odoo version and which module will you use: Odoo’s standard l10n_sa_edi or a third-party module? If third-party, who maintains it at the next Odoo version?',
          'Will you run a full simulation on a copy of our database before production, and what test cases will you cover (B2B, B2C, credit note, debit note, down payment, discount)?',
          'How will you clean and validate our company, branch and customer master data, and what do you need from our team?',
          'How many journals will be onboarded, and how will certificates be renewed when they expire?',
          'How do you handle a 202 warning, a 400 rejection and an invoice blocked behind an earlier submission in the chain?',
          'Who monitors responses after go-live, and what response time do you commit for a rejected invoice?',
          'How are user rights set, so the person who issues invoices cannot also change tax settings? (See [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].)',
          'What documentation and training do you hand over, in Arabic, so our team can manage day-to-day errors?'
        ]
      },
      { h2: 'How do you read a ZATCA integration quote?' },
      { p: 'Read the quote for its scope and assumptions. A low price that covers "module installation" only is not comparable with a quote that includes data cleaning, simulation and support.' },
      {
        ul: [
          'Included: number of entities, branches, journals and points of sale; document types tested; simulation phase; go-live support period.',
          'Assumptions: the state of your master data, availability of your team, Odoo version and hosting.',
          'Exclusions: upgrades, third-party module licences, customer data cleaning, invoice layout changes, other Odoo apps.',
          'Licences: whether your Odoo subscription plan supports the hosting and features you need (check odoo.com/pricing), and whether any third-party module carries its own fee.',
          'After go-live: hours or retainer for error handling, and how certificate renewal is handled.'
        ]
      },
      { p: 'If your integration coincides with a version change, read [[blog/odoo-20-upgrade-plan-17-18-19/|our Odoo upgrade plan]] before signing, and keep your penalty exposure in view with [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]].' },
      { p: 'MFT supports Saudi establishments with Phase 2 readiness reviews of existing Odoo setups, Odoo configuration, internal audit support and SEG Audit platform checks on e-invoice data. We do not provide bookkeeping or accounting services inside Saudi Arabia, and we do not publish package prices before scoping. Contact our [[services/odoo-erp/|Odoo ERP team]] for a written scope. This guide is general information as of 8 December 2026; confirm your wave and obligations on your ZATCA account.' }
    ],
    faq: [
      { q: 'Do I have to buy a ZATCA module for Odoo?', a: 'Not necessarily. Odoo’s Saudi localization includes l10n_sa_edi for Phase 2 integration and l10n_sa_edi_pos for point of sale. Third-party modules also exist; if a partner proposes one, ask why, who maintains it and what it costs at each upgrade.' },
      { q: 'Why do two quotes for the same integration differ so much?', a: 'Because they price different scopes. One may cover module installation only, the other master data cleaning, several journals, point of sale, simulation testing and support. Compare the included components and assumptions, not the totals.' },
      { q: 'Can we test the integration without affecting real invoices?', a: 'Yes. Odoo supports Sandbox and Simulation (pre-production) modes; simulation is run on a duplicate of the live database with an OTP from the Fatoora simulation portal. Simulation invoices are not legally valid. Switch to Production only after testing is complete.' },
      { q: 'How long is a Fatoora OTP valid during onboarding?', a: 'Odoo’s documentation states that OTPs generated from the Fatoora simulation or production portal expire after 60 minutes, so the person with portal access must be available during onboarding.' },
      { q: 'Does MFT keep our books in Saudi Arabia?', a: 'No. For Saudi establishments MFT provides ZATCA readiness reviews, Odoo implementation and configuration, internal audit support and SEG Audit platform checks. Bookkeeping and statutory accounting in Saudi Arabia should be done by your own team or a licensed provider.' }
    ],
    sources: [
      { label: 'ZATCA, Wave 25 of e-invoicing integration (announcement)', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
      { label: 'KPMG Saudi Arabia, Announcement of 25th wave for e-invoicing Phase 2 implementation', url: 'https://kpmg.com/sa/en/insights/tax-insights/announcement-of-25th-wave-for-e-invoicing-phase-2-implementation.html' },
      { label: 'EY, Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
      { label: 'Odoo documentation 19.0, Saudi Arabia fiscal localization (ZATCA e-invoicing)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'Odoo source code, l10n_sa_edi module manifest (LGPL-3)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/__manifest__.py' },
      { label: 'Odoo, Pricing (plans and hosting options)', url: 'https://www.odoo.com/pricing' }
    ]
  },
  ar: {
    slug: 'odoo-zatca-phase-2-integration-cost',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء يتصل فيها دفتر يومية المبيعات عبر شهادة على شكل مفتاح ببوابة الاعتماد، مع مكونات التكلفة متراصة بجانبه وخطوة الربط مميزة باللون السماوي.' },
    date: '2026-12-15',
    title: 'ربط أودو {lat}(Odoo){/lat} بالمرحلة الثانية من الفوترة الإلكترونية: على ماذا تدفع وكيف تختار الشريك',
    metaTitle: 'ربط أودو {lat}(Odoo){/lat} بالمرحلة الثانية: على ماذا تدفع؟',
    dek: 'تتراوح عروض ربط أودو بهيئة الزكاة والضريبة والجمارك بين تثبيت وحدة جاهزة ومشروع متكامل، ونادرًا ما توضح ما الذي تشمله. يفصّل هذا الدليل العمل إلى مكوناته الحقيقية، ويبيّن أيها يحرك التكلفة، ويسرد الأسئلة التي تميّز الشريك المؤهل عن بائع الوحدات.',
    description: 'ما الذي يحدد تكلفة ربط أودو بالمرحلة الثانية من الفوترة الإلكترونية: التهيئة والبيانات والفروع ونقاط البيع والاختبار والدعم، وكيف تختار الشريك.',
    keywords: [
      'تكلفة ربط أودو مع الزكاة',
      'ربط أودو بالمرحلة الثانية من الفوترة الإلكترونية',
      'ربط Odoo مع هيئة الزكاة والضريبة والجمارك',
      'شريك أودو في السعودية للفوترة الإلكترونية',
      'تهيئة أودو على منصة فاتورة',
      'الموجة 25 الفوترة الإلكترونية أودو'
    ],
    about: [
      'هيئة الزكاة والضريبة والجمارك',
      'الفوترة الإلكترونية (فاتورة): المرحلة الثانية (مرحلة الربط والتكامل)',
      'الحزمة المحلية السعودية في {lat}Odoo{/lat}',
      'وحدة {lat}l10n_sa_edi{/lat}',
      'اختيار شريك تطبيق أنظمة {lat}ERP{/lat}'
    ],
    answer: 'في ربط أودو بالمرحلة الثانية تدفع أساسًا مقابل العمل لا البرنامج: فوحدة الفوترة الإلكترونية السعودية من {lat}Odoo{/lat} نفسها {lat}(l10n_sa_edi){/lat} جزء من حزمتها المحلية القياسية. وتأتي التكلفة من تنقية البيانات الأساسية للمنشأة والعملاء، وتهيئة كل دفتر يومية مبيعات، وضبط الفروع ونقاط البيع والإشعارات الدائنة والمدينة، والاختبار في بيئتي التجربة والمحاكاة، والدعم بعد التشغيل. فالنطاق، لا الوحدة، هو ما يحدد السعر.',
    takeaways: [
      'وحدة الفوترة الإلكترونية السعودية من {lat}Odoo{/lat} {lat}(l10n_sa_edi){/lat} منشورة في الكود المصدري لـ{lat}Odoo{/lat} بترخيص {lat}LGPL-3{/lat}؛ وتكلفة الربط هي العمل المحيط بها.',
      'يجب تهيئة كل دفتر يومية مبيعات على حدة برمز تحقق لمرة واحدة من منصة فاتورة، فتتضاعف أعمال التهيئة والاختبار مع الفروع ونقاط البيع.',
      'البيانات الأساسية هي أكبر بند خفي: فحقول المنشأة والفروع والعملاء التي تشترطها الهيئة يجب أن تكتمل قبل التهيئة.',
      'يحذّر توثيق {lat}Odoo{/lat} من أن استخدام وضع الإنتاج لإرسال فاتورة يمنع الرجوع إلى وضعي التجربة والمحاكاة، فيجب إنهاء الاختبار أولًا.',
      'الشريك المؤهل يستطيع أن يريك كيف يعالج التحذيرات {lat}(202){/lat} والرفض {lat}(400){/lat} وسلاسل الفواتير المتوقفة، لا كيف يثبّت الوحدة فقط.'
    ],
    body: [
      { p: 'منذ أن خفّضت هيئة الزكاة والضريبة والجمارك حد الإلزام بالمرحلة الثانية موجة بعد موجة، أصبحت منشآت أصغر تعمل على أودو تتلقى عروضًا لـ«ربط {lat}Odoo{/lat} بالهيئة». وتتفاوت هذه العروض تفاوتًا كبيرًا، وقليل منها يوضح ما الذي يغطيه السعر. لا يذكر هذا الدليل أسعارًا، بل يشرح مكونات العمل، وأيها يحرك التكلفة، وكيف تقارن بين الشركاء. وهو مكمّل لمقالنا الفني [[blog/zatca-phase-two-odoo-checklist/|قائمة التشغيل للمرحلة الثانية في {lat}Odoo{/lat}]] الذي يغطي خطوات الإعداد نفسها.' },
      { h2: 'من يحتاج إلى الربط بالمرحلة الثانية الآن؟' },
      { p: 'تُدخل الهيئة المكلفين في المرحلة الثانية على موجات، تُحدَّد كل موجة بحد للإيرادات ويُبلَّغ بها المكلفون مسبقًا. وفي {lat}24{/lat} يوليو {lat}2026{/lat} أعلنت الهيئة الموجة الخامسة والعشرين: ووفق {lat}KPMG{/lat} في السعودية و{lat}EY{/lat}، تشمل المكلفين الذين تجاوزت إيراداتهم الخاضعة لضريبة القيمة المضافة {lat}187,500{/lat} ريال في أي من الأعوام {lat}2022{/lat} أو {lat}2023{/lat} أو {lat}2024{/lat} أو {lat}2025{/lat}، على أن يتم الربط في موعد أقصاه {lat}1{/lat} فبراير {lat}2027{/lat}. وتشير {lat}EY{/lat} إلى أنها أول موجة تُحتسب فيها إيرادات {lat}2025{/lat}. والهيئة هي من تُبلغ المكلفين المستهدفين، فتحقق من الإشعار في حسابك على منصة فاتورة بدلًا من الاعتماد على الحد وحده. هذه المعلومات حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'على ماذا تدفع فعلًا في ربط أودو بالهيئة؟' },
      { p: 'تدفع مقابل سبعة مكونات، أصغرها الوحدة نفسها. فتوثيق {lat}Odoo{/lat} للحزمة المحلية السعودية يذكر أن وحدة {lat}l10n_sa_edi{/lat} هي التي تتيح الربط عبر واجهة برمجة المرحلة الثانية، وأن وحدة {lat}l10n_sa_edi_pos{/lat} تتيح الفوترة الإلكترونية عبر نقاط البيع، ووحدة {lat}l10n_sa_edi{/lat} منشورة في الكود المصدري لـ{lat}Odoo{/lat} بترخيص {lat}LGPL-3{/lat}. وما تبقى إعداد وبيانات واختبار.' },
      {
        table: {
          caption: 'مكونات ربط أودو بالمرحلة الثانية وما يزيد الجهد في كل منها',
          head: ['المكوّن', 'ما يتضمنه العمل', 'ما يجعله أكبر'],
          rows: [
            [
              '{lat}1{/lat}. فحص الإصدار والوحدة',
              'التأكد من أن إصدار {lat}Odoo{/lat} يدعم وحدة الفوترة السعودية الحالية، أو التخطيط لترقية',
              'إصدارات قديمة، وأكواد مخصصة، ووحدات طرف ثالث يجب استبدالها'
            ],
            [
              '{lat}2{/lat}. بيانات المنشأة والفروع',
              'اسم المنشأة في حدود {lat}63{/lat} حرفًا، والعنوان الكامل بما فيه الحي ورقم المبنى ورقم القطعة، ونظام التعريف، والرقم الضريبي، وعملة الريال',
              'عدة كيانات قانونية، وفروع لكل منها سجل تجاري مستقل'
            ],
            [
              '{lat}3{/lat}. بيانات العملاء',
              'الأرقام الضريبية للمشترين، وأنظمة التعريف، وعناوين عملاء قطاع الأعمال',
              'آلاف العملاء، وبيانات ناقصة أو غير متسقة'
            ],
            [
              '{lat}4{/lat}. تهيئة دفاتر اليومية',
              'تهيئة كل دفتر مبيعات برمز تحقق من منصة فاتورة (المحاكاة ثم الإنتاج)',
              'دفتر لكل فرع أو لكل نقطة بيع؛ ورموز التحقق تنتهي بعد {lat}60{/lat} دقيقة'
            ],
            [
              '{lat}5{/lat}. المستندات الخاصة',
              'الإشعارات الدائنة والمدينة بسبب معتمد من الهيئة ومرجع، والدفعات المقدمة، والمحتجزات، والخصومات',
              'المقاولات والمشروعات والتجزئة كثيرة المرتجعات'
            ],
            [
              '{lat}6{/lat}. نقاط البيع',
              'تثبيت {lat}l10n_sa_edi_pos{/lat}، وتهيئة دفتر فواتير نقطة البيع، واختبار الفواتير المبسطة ورمز الاستجابة السريعة',
              'متاجر وأجهزة كاشير كثيرة، وفترات انقطاع عن الاتصال'
            ],
            [
              '{lat}7{/lat}. الاختبار والتشغيل والدعم',
              'بيئة التجربة، ثم المحاكاة على نسخة من قاعدة البيانات، ثم الإنتاج؛ ومتابعة التحذيرات وحالات الرفض',
              'غياب بيئة اختبار، وموعد ضيق، وعدم وجود مسؤول داخلي'
            ]
          ]
        }
      },
      { h2: 'لماذا تُعد البيانات الأساسية أكبر تكلفة خفية؟' },
      { p: 'لأن التهيئة وكل فاتورة تعتمد عليها، ولا يقيسها أحد قبل عرض السعر. فتوثيق {lat}Odoo{/lat} ينص على وجوب استكمال كل حقول المنشأة بدقة لتجنب الرفض أثناء التهيئة لدى الهيئة، وعلى أن الإعداد نفسه ينطبق على بطاقات جهات الاتصال. كما أن الفحوص التي يجريها {lat}Odoo{/lat} قبل الإرسال، الظاهرة في كوده المصدري، توقف الفاتورة إذا غابت المنطقة أو المدينة في بيانات البائع، أو إذا لم يتكون الرقم الضريبي للمنشأة من {lat}15{/lat} رقمًا يبدأ وينتهي بالرقم {lat}3{/lat}، أو إذا كان المشتري مسجلًا بنظام تعريف الرقم الضريبي دون رقم ضريبي.' },
      { p: 'في منشأة لديها بضع عشرات من العملاء يستغرق ذلك ساعات. أما في موزع لديه آلاف العملاء من قطاع الأعمال فهو مشروع بيانات قائم بذاته، ومكانه الإدارة المالية، لأنها وحدها تستطيع تأكيد الرقم الضريبي والعنوان الصحيحين.' },
      { h2: 'كيف تغيّر الفروع ونقاط البيع النطاق؟' },
      { p: 'ينص توثيق {lat}Odoo{/lat} على أن كل دفتر يومية مبيعات يُهيأ على حدة. ويمكن للفرع استخدام دفتر مبيعات المنشأة الأم (فوترة مركزية) أو دفتر خاص به (معالجة متوازية)؛ وتحمل جهة الفرع الرقم الضريبي نفسه للمنشأة الأم مع رقم سجلها التجاري الخاص. وكل دفتر إضافي يعني تهيئة أخرى، ومجموعة اختبارات أخرى، وشهادة أخرى تُجدَّد. أما نقاط البيع فيُهيأ دفتر فواتير نقطة البيع بالطريقة نفسها، ويجب تحديد العميل في الطلب حتى يُعالج الإيصال ويُبلَّغ كفاتورة إلكترونية.' },
      {
        ul: [
          'اذكر كل كيان قانوني وفرع ونقطة بيع قبل طلب عرض السعر.',
          'قرر مع الإدارة المالية بين الدفاتر المركزية ودفاتر الفروع، لأن القرار يغيّر التقارير والمطابقات أيضًا.',
          'اسأل من سيكون حاضرًا بصلاحية الدخول إلى منصة فاتورة لتوليد رموز التحقق يوم التهيئة.'
        ]
      },
      { h2: 'لماذا يهم الاختبار إلى هذا الحد؟' },
      { p: 'لأن الانتقال إلى الإنتاج لا رجعة فيه. فتوثيق {lat}Odoo{/lat} يصف ثلاثة أوضاع: التجربة (بيئة اختبار مشتركة مهيأة مسبقًا)، والمحاكاة (ما قبل الإنتاج، خاصة بالمكلف، وتُجرى على نسخة مكررة من قاعدة البيانات الحية)، والإنتاج. ويحذّر من أنه بعد تحويل الوضع إلى الإنتاج وإرسال فاتورة لا يمكن الرجوع، وأن الفواتير المرسلة بنجاح لا تعود إلى المسودة إلا في وضعي التجربة والمحاكاة. فعرض السعر الذي لا يتضمن مرحلة محاكاة على نسخة من قاعدة بياناتك هو عرض يختبر على فواتير حقيقية.' },
      { h2: 'ماذا يحدث بعد التشغيل؟' },
      { p: 'بعد التشغيل يجب أن يقرأ أحدٌ ردود الهيئة. ويعرضها {lat}Odoo{/lat} في سجل المحادثة على الفاتورة: الأخضر للقبول، والأصفر للقبول مع تحذيرات، والأحمر للرفض. ويوضح توثيق {lat}Odoo{/lat} أن التحذيرات (الرمز {lat}202{/lat}) مقبولة مؤقتًا لكنها قد تتحول إلى رفض مستقبلًا، وأن تكرارها قد يستدعي تحقيقًا أو توعية أو تدقيقًا من الهيئة. أما الفواتير المرفوضة {lat}(400){/lat} فليست صحيحة نظامًا حتى تُصحَّح وتُعاد. فسعّر هذا الدعم صراحة؛ والأسباب الشائعة وحلولها في مقال [[blog/odoo-zatca-invoice-rejected-errors/|لماذا ترفض الهيئة فواتير أودو]].' },
      { h2: 'كيف تختار شريك أودو للربط مع الهيئة؟' },
      { p: 'اختر الشريك بناءً على دليل عمله الفعلي مع الهيئة، لا على سعر تثبيت وحدة. اطرح على كل مرشح هذه الأسئلة وقارن الإجابات كتابةً:' },
      {
        ol: [
          'أي إصدار من {lat}Odoo{/lat} وأي وحدة ستستخدمون: الوحدة القياسية {lat}l10n_sa_edi{/lat} أم وحدة طرف ثالث؟ وإن كانت لطرف ثالث فمن يصونها عند الإصدار التالي؟',
          'هل ستجرون محاكاة كاملة على نسخة من قاعدة بياناتنا قبل الإنتاج، وما حالات الاختبار (فاتورة ضريبية، وفاتورة مبسطة، وإشعار دائن، وإشعار مدين، ودفعة مقدمة، وخصم)؟',
          'كيف ستنقّون بيانات المنشأة والفروع والعملاء وتتحققون منها، وماذا تحتاجون من فريقنا؟',
          'كم دفترًا سيُهيأ، وكيف تُجدَّد الشهادات عند انتهائها؟',
          'كيف تعالجون تحذير {lat}202{/lat}، ورفض {lat}400{/lat}، وفاتورة متوقفة خلف إرسال سابق في السلسلة؟',
          'من يتابع الردود بعد التشغيل، وما زمن الاستجابة الملتزم به لفاتورة مرفوضة؟',
          'كيف تُضبط صلاحيات المستخدمين بحيث لا يستطيع من يصدر الفواتير تعديل إعدادات الضريبة؟ (انظر [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].)',
          'ما التوثيق والتدريب باللغة العربية الذي تسلّمونه ليتمكن فريقنا من معالجة الأخطاء اليومية؟'
        ]
      },
      { h2: 'كيف تقرأ عرض سعر الربط مع الهيئة؟' },
      { p: 'اقرأ العرض بنطاقه وافتراضاته. فالسعر المنخفض الذي يغطي «تثبيت الوحدة» فقط لا يُقارن بعرض يشمل تنقية البيانات والمحاكاة والدعم.' },
      {
        ul: [
          'المشمول: عدد الكيانات والفروع والدفاتر ونقاط البيع؛ وأنواع المستندات المختبرة؛ ومرحلة المحاكاة؛ وفترة دعم التشغيل.',
          'الافتراضات: حالة بياناتك الأساسية، وتوفر فريقك، وإصدار {lat}Odoo{/lat} والاستضافة.',
          'الاستثناءات: الترقيات، وتراخيص وحدات الطرف الثالث، وتنقية بيانات العملاء، وتعديل تصميم الفاتورة، وتطبيقات {lat}Odoo{/lat} الأخرى.',
          'التراخيص: هل تدعم باقة اشتراكك في {lat}Odoo{/lat} الاستضافة والخصائص التي تحتاجها (راجع {lat}odoo.com/pricing{/lat})، وهل لأي وحدة طرف ثالث رسوم مستقلة.',
          'ما بعد التشغيل: ساعات أو عقد دعم لمعالجة الأخطاء، وطريقة تجديد الشهادات.'
        ]
      },
      { p: 'وإن تزامن الربط مع تغيير الإصدار فاقرأ [[blog/odoo-20-upgrade-plan-17-18-19/|خطة ترقية أودو]] قبل التوقيع، وأبقِ مخاطر الغرامات في الحسبان مع مقال [[blog/saudi-zatca-penalties-audit-readiness/|غرامات الهيئة والاستعداد للفحص]].' },
      { p: 'تدعم {lat}MFT{/lat} المنشآت في السعودية بمراجعات جاهزية المرحلة الثانية لأنظمة {lat}Odoo{/lat} القائمة، وإعداد {lat}Odoo{/lat}، ودعم التدقيق الداخلي (المراجعة الداخلية)، وفحوص منصة {lat}SEG Audit{/lat} على بيانات الفواتير الإلكترونية. ولا نقدم خدمات مسك الدفاتر أو المحاسبة داخل المملكة، ولا ننشر أسعار باقات قبل تحديد النطاق. تواصل مع [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]] لإعداد نطاق مكتوب. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ فتأكد من موجتك والتزاماتك في حسابك لدى الهيئة.' }
    ],
    faq: [
      { q: 'هل يجب أن أشتري وحدة ربط مع الهيئة لأودو؟', a: 'ليس بالضرورة. فالحزمة المحلية السعودية في {lat}Odoo{/lat} تتضمن {lat}l10n_sa_edi{/lat} للربط بالمرحلة الثانية و{lat}l10n_sa_edi_pos{/lat} لنقاط البيع. وتوجد وحدات لأطراف ثالثة أيضًا؛ فإن اقترح الشريك إحداها فاسأل عن السبب، ومن يصونها، وكم تكلف عند كل ترقية.' },
      { q: 'لماذا يختلف عرضان للربط نفسه اختلافًا كبيرًا؟', a: 'لأنهما يسعّران نطاقين مختلفين. فقد يغطي أحدهما تثبيت الوحدة فقط، ويغطي الآخر تنقية البيانات الأساسية وعدة دفاتر ونقاط البيع واختبار المحاكاة والدعم. قارن المكونات المشمولة والافتراضات، لا الإجماليات.' },
      { q: 'هل يمكن اختبار الربط دون التأثير على الفواتير الحقيقية؟', a: 'نعم. يدعم {lat}Odoo{/lat} وضعي التجربة والمحاكاة (ما قبل الإنتاج)؛ وتُجرى المحاكاة على نسخة مكررة من قاعدة البيانات الحية برمز تحقق من بوابة المحاكاة في منصة فاتورة، وفواتيرها غير صحيحة نظامًا. ولا تنتقل إلى الإنتاج إلا بعد اكتمال الاختبار.' },
      { q: 'كم يبقى رمز التحقق من منصة فاتورة صالحًا أثناء التهيئة؟', a: 'ينص توثيق {lat}Odoo{/lat} على أن رموز التحقق المولدة من بوابة المحاكاة أو الإنتاج في منصة فاتورة تنتهي بعد {lat}60{/lat} دقيقة، فيجب أن يكون صاحب صلاحية الدخول إلى المنصة متاحًا أثناء التهيئة.' },
      { q: 'هل تمسك {lat}MFT{/lat} دفاترنا في السعودية؟', a: 'لا. تقدم {lat}MFT{/lat} للمنشآت في السعودية مراجعات الجاهزية للفوترة الإلكترونية، وتطبيق {lat}Odoo{/lat} وإعداده، ودعم التدقيق الداخلي، وفحوص منصة {lat}SEG Audit{/lat}. أما مسك الدفاتر والمحاسبة النظامية داخل المملكة فيتولاها فريقك أو مقدم خدمة مرخص.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، الموجة الخامسة والعشرون للربط في الفوترة الإلكترونية (إعلان)', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
      { label: '{lat}KPMG{/lat} السعودية، إعلان الموجة الخامسة والعشرين لتطبيق المرحلة الثانية', url: 'https://kpmg.com/sa/en/insights/tax-insights/announcement-of-25th-wave-for-e-invoicing-phase-2-implementation.html' },
      { label: '{lat}EY{/lat}، السعودية تعلن الموجة الخامسة والعشرين لربط المرحلة الثانية', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية السعودية (الفوترة الإلكترونية)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'الكود المصدري لـ{lat}Odoo{/lat}، ملف تعريف وحدة {lat}l10n_sa_edi{/lat} (ترخيص {lat}LGPL-3{/lat})', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/__manifest__.py' },
      { label: '{lat}Odoo{/lat}، صفحة التسعير (الباقات وخيارات الاستضافة)', url: 'https://www.odoo.com/pricing' }
    ]
  }
};
