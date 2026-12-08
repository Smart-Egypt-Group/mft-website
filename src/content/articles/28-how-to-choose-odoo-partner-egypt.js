// 28. How to choose an Odoo partner in Egypt: partner levels and 12 questions to ask before signing
module.exports = {
  en: {
    slug: 'how-to-choose-odoo-partner-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page laid out as a twelve-row evaluation grid, with checkmarks in three columns for three candidate partners and the row for ETA e-invoicing highlighted in cyan.' },
    date: '2026-12-18',
    title: 'How to choose an Odoo partner in Egypt: 12 questions to ask before you sign',
    metaTitle: 'How to Choose an Odoo Partner in Egypt: 12 Questions',
    dek: 'Most failed Odoo projects in Egypt did not fail because of Odoo; they failed because of scope, data and the wrong team. These twelve questions help you compare partners on what actually decides the outcome, from ETA e-invoicing experience to who owns the code.',
    description: 'How to choose an Odoo implementation partner in Egypt: 12 questions on team, references, ETA e-invoicing, scope, data, controls, testing, support and contract.',
    keywords: [
      'how to choose an Odoo partner in Egypt',
      'best Odoo partner Egypt',
      'Odoo implementation partner Egypt',
      'questions to ask an Odoo partner',
      'Odoo partner levels Ready Silver Gold',
      'Odoo ETA e-invoicing partner'
    ],
    about: [
      'Odoo ERP',
      'Odoo partner programme',
      'ERP implementation partner selection',
      'Egyptian Tax Authority (ETA) e-invoicing',
      'Internal controls in ERP'
    ],
    answer: 'Choose an Odoo partner in Egypt on evidence, not on presentation: who exactly will work on your project, references from similar Egyptian companies, live ETA e-invoicing integrations, a written scope that favours standard features over customisation, clear responsibility for data migration and testing, configured user controls, and a contract that gives you the code, the documentation and a defined support level.',
    takeaways: [
      'Odoo’s partner levels (Ready, Silver, Gold) are based on Enterprise users sold, certified staff and customer retention under Odoo’s partnership agreement; they measure commercial activity, not your industry fit.',
      'Ask to meet the people who will actually configure your accounting, inventory and ETA integration, not only the sales team.',
      'ETA e-invoicing experience is specific: ask how the partner handles item coding, branches, USB signing tokens and preproduction testing.',
      'Every customisation is a recurring cost at each Odoo upgrade, so a good partner explains why standard features will not do before proposing code.',
      'The contract should define scope, acceptance, change requests, code ownership and support response times.'
    ],
    body: [
      { p: 'Choosing the Odoo partner is the decision that most affects the outcome of an implementation in Egypt, more than the choice of edition or hosting. Partners differ widely in size, depth in accounting and tax, and experience with the Egyptian Tax Authority’s e-invoicing system. This guide gives you twelve questions to put to every candidate, what a good answer looks like, and the warning signs. It is written from the finance side, because the finance team is usually the one left living with the result.' },
      { p: 'Pair it with our cost model in [[blog/odoo-implementation-cost-egypt/|how much Odoo costs in Egypt]], so that you compare partners on the same scope.' },
      { h2: 'What do Odoo partner levels tell you?' },
      { p: 'Odoo’s official partners are listed in the partner directory on odoo.com with a level: Ready, Silver or Gold. Under Odoo’s partnership agreement (version 11, dated 19 May 2023), the level depends on three criteria: the number of new Enterprise users sold per year, the number of Odoo-certified employees, and, for Silver and Gold, a customer retention rate; Odoo reviews the level quarterly. The directory also shows references and certified experts by Odoo version.' },
      { p: 'A level is a useful signal of commercial activity and certification, but it does not tell you whether the partner understands Egyptian tax, your industry or your size. A high-level partner may assign a junior team to a small project; a smaller partner may have exactly the experience you need. Use the level as one input, then ask the questions below. As of 8 December 2026; check the directory and agreement on odoo.com for current criteria.' },
      { h2: 'Which 12 questions should you ask an Odoo partner?' },
      { h3: '1. Who exactly will work on our project?' },
      { p: 'Ask for the names, roles and Odoo certifications of the project manager, functional consultants and developers, and how much of their time is allocated. A good answer names people and lets you meet them. A warning sign is a strong sales presentation followed by an unnamed "team".' },
      { h3: '2. Which similar Egyptian companies have you implemented, and can we call them?' },
      { p: 'Ask for two or three references of similar size and industry in Egypt, and call them. Ask the references what went wrong, how the partner reacted, and whether they still use the partner for support.' },
      { h3: '3. How many live ETA e-invoicing integrations have you delivered?' },
      { p: 'Odoo’s official Egyptian e-invoicing module requires registering Odoo on the ETA portal, coding products with GS1 or EGS codes, configuring a journal per branch with its activity code and branch ID, and setting up a USB signing token for each signer through Odoo’s Windows virtual IoT. Ask the partner to walk you through each step and the rejection cases they have solved. If you sell to consumers, ask separately how e-receipts will be issued, because Odoo’s Egypt documentation covers e-invoicing only. Our list of [[blog/egypt-eta-einvoicing-odoo-mistakes/|common ETA mistakes in Odoo]] gives you material for follow-up questions.' },
      { h3: '4. What will you configure with standard features, and what do you propose to customise?' },
      { p: 'A good partner starts from Odoo’s standard processes and explains, for each customisation, why the standard does not fit and what it will cost to maintain. Every custom module has to be adapted at each Odoo version upgrade, as our [[blog/odoo-20-upgrade-plan-17-18-19/|Odoo upgrade plan]] shows. A warning sign is a long customisation list before anyone has studied your processes.' },
      { h3: '5. What is your method, and what do we sign off at each stage?' },
      { p: 'Ask for the phases (analysis, configuration, migration, testing, training, go-live, support), the deliverable at the end of each and who signs it. Compare it with the sequence in [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]].' },
      { h3: '6. Who is responsible for data migration and opening balances?' },
      { p: 'The partner can design templates and load data; only your team can decide which records are correct. Agree in writing what will be migrated, who cleans it, and how opening balances will be reconciled to the old system and signed off by finance before go-live.' },
      { h3: '7. Who designs the chart of accounts, taxes and analytic structure?' },
      { p: 'Odoo installs a default Egyptian chart of accounts with the localization, but it rarely fits a company as is. Ask whether an accountant on the partner’s side will design the chart, VAT and withholding taxes, and analytic accounts with your finance team. Our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|structuring the chart of accounts in Odoo]] shows what to look for.' },
      { h3: '8. How will you configure user rights and controls?' },
      { p: 'Ask how access rights, approval rules and segregation of duties will be set: who can create a vendor, who can post a payment, who can change taxes. An implementation that gives everyone administrator rights is fast and dangerous. See [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
      { h3: '9. How will we test before go-live?' },
      { p: 'Ask for user acceptance testing with written scripts based on your real transactions, a test database separate from production, and e-invoices tested on ETA’s preproduction portal before switching to production credentials, as Odoo’s documentation advises.' },
      { h3: '10. How will you train our team and hand over?' },
      { p: 'Ask for role-based training in Arabic, written procedures for daily tasks and error handling, and a plan to make your team independent for routine work.' },
      { h3: '11. What support do we get after go-live, and at what response time?' },
      { p: 'Ask for a support model (retainer or hours), committed response times for blocking issues such as a rejected e-invoice or a closed period, and how version upgrades are scoped and priced.' },
      { h3: '12. What does the contract say about scope, changes and ownership?' },
      { p: 'Ask for a written scope with assumptions and exclusions, an acceptance process, a change-request rate, ownership of custom code and documentation, who holds the Odoo subscription contract, and how you can move to another partner if needed.' },
      { h2: 'How do you compare partners side by side?' },
      { p: 'Score each partner on the same grid after the meetings and reference calls. Weight the criteria to your situation; the table shows a starting point.' },
      {
        table: {
          caption: 'A simple grid for comparing Odoo partners in Egypt',
          head: ['Criterion', 'Evidence to ask for', 'Weight (adjust)'],
          rows: [
            [
              'Team and certifications',
              'Named people, Odoo certifications, allocation',
              'High'
            ],
            [
              'Relevant references',
              'Two or three Egyptian companies of similar size and industry, called',
              'High'
            ],
            [
              'ETA e-invoicing (and e-receipt if relevant)',
              'Live integrations, walkthrough of setup and rejection handling',
              'High'
            ],
            [
              'Accounting and tax depth',
              'Who designs the chart of accounts, taxes and reports',
              'High'
            ],
            [
              'Scope discipline',
              'Standard first; justified customisations',
              'Medium'
            ],
            [
              'Migration and testing',
              'Responsibilities, test scripts, preproduction testing',
              'Medium'
            ],
            ['Controls', 'User roles, approvals, segregation of duties', 'Medium'],
            [
              'Support and contract',
              'Response times, code ownership, exit terms',
              'Medium'
            ]
          ]
        }
      },
      { h2: 'How should you run the selection process?' },
      { p: 'A structured process takes a few weeks and saves months of rework. It also makes the decision defensible to the board or the owners, because each step leaves a written record.' },
      {
        ol: [
          'Write the scope document from the cost guide questions: entities, branches, processes, users by role, ETA obligations, items, migration and reports.',
          'Shortlist two to four partners from the Odoo directory, referrals and companies in your industry.',
          'Send the same scope to each and ask for a written proposal that answers the twelve questions.',
          'Hold a working session with each, where the proposed team walks through one of your real processes in Odoo, including an e-invoice.',
          'Call the references, score the grid, negotiate the contract terms, then decide.'
        ]
      },
      { h2: 'What are the warning signs?' },
      {
        ul: [
          'A price given before anyone has asked about your processes, branches or items.',
          'No accountant on the project team for an accounting implementation.',
          '"We support ETA" without a demonstration or a reference you can call.',
          'A long list of customisations, or custom code you will not own.',
          'No testing environment, or testing planned directly in production.',
          'Everyone set up as administrator "to save time".'
        ]
      },
      { p: 'MFT’s [[services/odoo-erp/|Odoo ERP team]] works accountant-led: we define the accounting, tax, ETA and controls requirements before configuration. Whichever partner you choose, put these twelve questions to us as well. This guide is general information as of 8 December 2026.' }
    ],
    faq: [
      { q: 'Is a Gold Odoo partner always better than a Silver or Ready partner?', a: 'Not necessarily. Under Odoo’s partnership agreement the level reflects Enterprise users sold, certified staff and retention. It does not measure fit with your industry, size or Egyptian tax requirements. Check the team, references and ETA experience directly.' },
      { q: 'Should we choose a partner who can customise everything?', a: 'Choose one who customises only when the standard does not fit, and who explains the maintenance cost. Every custom module has to be adapted at each Odoo version upgrade, so customisation is a recurring cost, not a one-off.' },
      { q: 'How many partners should we ask for proposals?', a: 'Two to four is usually enough to compare. Send each the same written scope so that the proposals are comparable, and call the references of the shortlisted ones.' },
      { q: 'Who should own the custom code?', a: 'Your company, ideally, with the source code and documentation handed over. Ownership makes it possible to change partner or bring support in-house later. Put it in the contract.' },
      { q: 'Can we change Odoo partner after go-live?', a: 'Yes. Odoo lets you work with another partner, and changing is much easier if you own the custom code and documentation and the subscription contract is clear. Plan the handover rather than switching in the middle of a close or a tax filing.' }
    ],
    sources: [
      { label: 'Odoo, Find a partner (official partner directory)', url: 'https://www.odoo.com/partners' },
      { label: 'Odoo, Odoo Partnership Agreement, version 11 (19 May 2023)', url: 'https://www.odoo.com/documentation/19.0/odoo_partnership_agreement.pdf' },
      { label: 'Odoo documentation 19.0, Egypt fiscal localization (ETA e-invoicing)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'Egyptian Tax Authority, eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'Odoo documentation 19.0, Upgrade', url: 'https://www.odoo.com/documentation/19.0/administration/upgrade.html' }
    ]
  },
  ar: {
    slug: 'how-to-choose-odoo-partner-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء على هيئة جدول تقييم من اثني عشر صفًا، فيه علامات صح في ثلاثة أعمدة لثلاثة شركاء مرشحين، مع صف الفاتورة الإلكترونية مميز باللون السماوي.' },
    date: '2026-12-18',
    title: 'كيف تختار شريك أودو {lat}(Odoo){/lat} في مصر: {lat}12{/lat} سؤالًا قبل التوقيع',
    metaTitle: 'كيف تختار شريك أودو {lat}(Odoo){/lat} في مصر: {lat}12{/lat} سؤالًا',
    dek: 'معظم مشروعات أودو المتعثرة في مصر لم تتعثر بسبب النظام، بل بسبب النطاق والبيانات والفريق غير المناسب. تساعدك هذه الأسئلة الاثنا عشر على مقارنة الشركاء بما يحسم النتيجة فعلًا، من الخبرة في منظومة الفاتورة الإلكترونية إلى ملكية الأكواد.',
    description: 'كيف تختار شريك تطبيق أودو في مصر: {lat}12{/lat} سؤالًا عن الفريق والمراجع والفاتورة الإلكترونية والنطاق والبيانات والرقابة والاختبار والدعم والعقد.',
    keywords: [
      'كيف تختار شريك أودو في مصر',
      'أفضل شركة أودو في مصر',
      'شريك أودو معتمد',
      'أسئلة لشريك تطبيق أودو',
      'مستويات شركاء أودو',
      'شريك أودو للفاتورة الإلكترونية'
    ],
    about: [
      'نظام {lat}Odoo ERP{/lat}',
      'برنامج شركاء {lat}Odoo{/lat}',
      'اختيار شريك تطبيق أنظمة {lat}ERP{/lat}',
      'منظومة الفاتورة الإلكترونية لمصلحة الضرائب المصرية',
      'الرقابة الداخلية في أنظمة {lat}ERP{/lat}'
    ],
    answer: 'اختر شريك أودو في مصر بالدليل لا بالعرض التقديمي: من سيعمل على مشروعك تحديدًا، ومراجع من شركات مصرية مماثلة، وتجارب ربط فعلية مع منظومة الفاتورة الإلكترونية، ونطاق مكتوب يفضّل الخصائص القياسية على التخصيص، ومسؤولية واضحة عن ترحيل البيانات والاختبار، وصلاحيات مستخدمين مضبوطة، وعقد يمنحك الأكواد والتوثيق ومستوى دعم محددًا.',
    takeaways: [
      'مستويات شركاء {lat}Odoo{/lat} ({lat}Ready{/lat} و{lat}Silver{/lat} و{lat}Gold{/lat}) تقوم على عدد مستخدمي {lat}Enterprise{/lat} المبيعين والموظفين المعتمدين ونسبة الاحتفاظ بالعملاء وفق اتفاقية الشراكة؛ فهي تقيس النشاط التجاري لا ملاءمة الشريك لنشاطك.',
      'اطلب مقابلة من سيعدّ حساباتك ومخزونك وربط المنظومة فعلًا، لا فريق المبيعات وحده.',
      'الخبرة في الفاتورة الإلكترونية خبرة محددة: اسأل كيف يتعامل الشريك مع تكويد الأصناف والفروع وتوكنات التوقيع والاختبار على بيئة ما قبل الإنتاج.',
      'كل تخصيص تكلفة متكررة عند كل ترقية لـ{lat}Odoo{/lat}، فالشريك الجيد يشرح لماذا لا تكفي الخصائص القياسية قبل أن يقترح كودًا.',
      'يجب أن يحدد العقد النطاق والقبول وطلبات التغيير وملكية الأكواد وأزمنة الاستجابة في الدعم.'
    ],
    body: [
      { p: 'اختيار شريك أودو هو القرار الأكثر تأثيرًا في نتيجة التطبيق في مصر، أكثر من اختيار الإصدار أو الاستضافة. فالشركاء يختلفون كثيرًا في الحجم، وفي عمق خبرتهم المحاسبية والضريبية، وفي تجربتهم مع منظومة الفاتورة الإلكترونية لمصلحة الضرائب المصرية. يقدم لك هذا الدليل اثني عشر سؤالًا تطرحها على كل مرشح، وشكل الإجابة الجيدة، وعلامات التحذير. وهو مكتوب من الجانب المالي، لأن الإدارة المالية هي عادةً من يعيش مع النتيجة.' },
      { p: 'واقرنه بنموذج التكلفة في مقال [[blog/odoo-implementation-cost-egypt/|كم تكلفة أودو في مصر]]، حتى تقارن الشركاء على النطاق نفسه.' },
      { h2: 'ماذا تخبرك مستويات شركاء أودو؟' },
      { p: 'يُدرج الشركاء الرسميون لـ{lat}Odoo{/lat} في دليل الشركاء على موقع {lat}odoo.com{/lat} مع مستوى: {lat}Ready{/lat} أو {lat}Silver{/lat} أو {lat}Gold{/lat}. ووفق اتفاقية الشراكة لدى {lat}Odoo{/lat} (الإصدار {lat}11{/lat} بتاريخ {lat}19{/lat} مايو {lat}2023{/lat}) يتوقف المستوى على ثلاثة معايير: عدد مستخدمي {lat}Enterprise{/lat} الجدد المبيعين سنويًا، وعدد الموظفين الحاصلين على شهادة {lat}Odoo{/lat}، ونسبة الاحتفاظ بالعملاء في مستويي {lat}Silver{/lat} و{lat}Gold{/lat}؛ وتراجع {lat}Odoo{/lat} المستوى كل ربع سنة. ويعرض الدليل أيضًا المراجع والخبراء المعتمدين حسب إصدار {lat}Odoo{/lat}.' },
      { p: 'المستوى مؤشر مفيد على النشاط التجاري والاعتماد، لكنه لا يخبرك هل يفهم الشريك الضرائب المصرية أو نشاطك أو حجم شركتك. فقد يخصص شريك من مستوى عالٍ فريقًا مبتدئًا لمشروع صغير، وقد يملك شريك أصغر الخبرة التي تحتاجها تمامًا. استخدم المستوى كمدخل واحد، ثم اطرح الأسئلة التالية. المعلومات حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ فراجع الدليل والاتفاقية على {lat}odoo.com{/lat} للمعايير السارية.' },
      { h2: 'ما الأسئلة الاثنا عشر التي تطرحها على شريك أودو؟' },
      { h3: '{lat}1{/lat}. من سيعمل على مشروعنا تحديدًا؟' },
      { p: 'اطلب أسماء مدير المشروع والاستشاريين الوظيفيين والمطورين وأدوارهم وشهاداتهم في {lat}Odoo{/lat}، ونسبة الوقت المخصص لكل منهم. الإجابة الجيدة تسمي أشخاصًا وتتيح لك مقابلتهم. وعلامة التحذير عرض مبيعات قوي يتبعه «فريق» بلا أسماء.' },
      { h3: '{lat}2{/lat}. ما الشركات المصرية المماثلة التي نفذتم لها، وهل نستطيع الاتصال بها؟' },
      { p: 'اطلب مرجعين أو ثلاثة من شركات مصرية مماثلة في الحجم والنشاط، واتصل بهم فعلًا. اسأل المراجع عما تعثر في المشروع، وكيف تصرف الشريك، وهل ما زالوا يعتمدون عليه في الدعم.' },
      { h3: '{lat}3{/lat}. كم ربطًا فعليًا مع منظومة الفاتورة الإلكترونية نفذتم؟' },
      { p: 'تتطلب وحدة {lat}Odoo{/lat} الرسمية للفاتورة الإلكترونية المصرية تسجيل {lat}Odoo{/lat} على بوابة المصلحة، وتكويد الأصناف بأكواد {lat}GS1{/lat} أو {lat}EGS{/lat}، وإعداد دفتر يومية لكل فرع بكود النشاط ورقم الفرع، وضبط توكن توقيع {lat}USB{/lat} لكل موقّع عبر {lat}Windows virtual IoT{/lat} من {lat}Odoo{/lat}. اطلب من الشريك أن يشرح كل خطوة وحالات الرفض التي عالجها. وإن كنت تبيع للمستهلكين فاسأل منفصلًا كيف ستصدر الإيصالات الإلكترونية، لأن توثيق {lat}Odoo{/lat} لمصر يغطي الفاتورة الإلكترونية فقط. وتمنحك قائمتنا عن [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية الشائعة في {lat}Odoo{/lat}]] مادة لأسئلة المتابعة.' },
      { h3: '{lat}4{/lat}. ما الذي ستعدّونه بالخصائص القياسية، وما الذي تقترحون تخصيصه؟' },
      { p: 'الشريك الجيد يبدأ من عمليات {lat}Odoo{/lat} القياسية، ويشرح لكل تخصيص لماذا لا يناسب الإعداد القياسي وكم ستكلف صيانته. فكل وحدة مخصصة يجب تعديلها عند كل ترقية لإصدار {lat}Odoo{/lat}، كما يوضح مقال [[blog/odoo-20-upgrade-plan-17-18-19/|خطة ترقية أودو]]. وعلامة التحذير قائمة تخصيصات طويلة قبل أن يدرس أحد عملياتك.' },
      { h3: '{lat}5{/lat}. ما منهجيتكم، وما الذي نعتمده في كل مرحلة؟' },
      { p: 'اطلب المراحل (التحليل، والإعداد، والترحيل، والاختبار، والتدريب، والتشغيل، والدعم)، والمخرج في نهاية كل مرحلة ومن يعتمده. وقارنها بالتسلسل في مقال [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق الحسابات على {lat}Odoo{/lat}]].' },
      { h3: '{lat}6{/lat}. من المسؤول عن ترحيل البيانات والأرصدة الافتتاحية؟' },
      { p: 'يستطيع الشريك تصميم القوالب وتحميل البيانات، لكن فريقك وحده يقرر أي السجلات صحيح. اتفقوا كتابةً على ما سيُرحَّل، ومن ينظّفه، وكيف تُطابق الأرصدة الافتتاحية مع النظام القديم وتعتمدها الإدارة المالية قبل التشغيل.' },
      { h3: '{lat}7{/lat}. من يصمم دليل الحسابات والضرائب والهيكل التحليلي؟' },
      { p: 'يثبّت {lat}Odoo{/lat} دليل حسابات مصريًا افتراضيًا مع الحزمة المحلية، لكنه نادرًا ما يناسب الشركة كما هو. اسأل هل سيصمم محاسب من جانب الشريك دليل الحسابات وضرائب القيمة المضافة والخصم والحسابات التحليلية مع إدارتك المالية. ويوضح دليلنا عن [[blog/odoo-chart-of-accounts-egypt-saudi/|هيكلة دليل الحسابات في {lat}Odoo{/lat}]] ما الذي تبحث عنه.' },
      { h3: '{lat}8{/lat}. كيف ستضبطون صلاحيات المستخدمين والرقابة؟' },
      { p: 'اسأل كيف ستُضبط صلاحيات الوصول وقواعد الاعتماد والفصل بين المهام: من ينشئ موردًا، ومن يرحّل دفعة، ومن يعدّل الضرائب. فالتطبيق الذي يمنح الجميع صلاحية المدير سريع وخطير. انظر [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
      { h3: '{lat}9{/lat}. كيف سنختبر قبل التشغيل؟' },
      { p: 'اطلب اختبار قبول للمستخدمين بسيناريوهات مكتوبة مبنية على معاملاتك الحقيقية، وقاعدة بيانات اختبار منفصلة عن الإنتاج، واختبار الفواتير الإلكترونية على بوابة ما قبل الإنتاج لدى المصلحة قبل التحويل إلى بيانات اعتماد الإنتاج، كما ينصح توثيق {lat}Odoo{/lat}.' },
      { h3: '{lat}10{/lat}. كيف ستدربون فريقنا وتسلّمون العمل؟' },
      { p: 'اطلب تدريبًا حسب الأدوار باللغة العربية، وإجراءات مكتوبة للمهام اليومية ومعالجة الأخطاء، وخطة تجعل فريقك مستقلًا في العمل الروتيني.' },
      { h3: '{lat}11{/lat}. ما الدعم الذي نحصل عليه بعد التشغيل، وبأي زمن استجابة؟' },
      { p: 'اطلب نموذج الدعم (عقد أو رصيد ساعات)، وأزمنة استجابة ملتزمًا بها للمشكلات المعطِّلة مثل فاتورة إلكترونية مرفوضة أو فترة مقفلة، وطريقة تحديد نطاق ترقيات الإصدارات وتسعيرها.' },
      { h3: '{lat}12{/lat}. ماذا يقول العقد عن النطاق والتغيير والملكية؟' },
      { p: 'اطلب نطاقًا مكتوبًا بالافتراضات والاستثناءات، وإجراءً للقبول، وسعرًا لطلبات التغيير، وملكية الأكواد المخصصة والتوثيق، وتحديد من يحمل عقد اشتراك {lat}Odoo{/lat}، وكيف يمكنك الانتقال إلى شريك آخر عند الحاجة.' },
      { h2: 'كيف تقارن الشركاء جنبًا إلى جنب؟' },
      { p: 'قيّم كل شريك على الجدول نفسه بعد الاجتماعات ومكالمات المراجع. وعدّل أوزان المعايير حسب وضعك؛ فالجدول نقطة بداية.' },
      {
        table: {
          caption: 'جدول بسيط لمقارنة شركاء أودو في مصر',
          head: ['المعيار', 'الدليل المطلوب', 'الوزن (قابل للتعديل)'],
          rows: [
            [
              'الفريق والشهادات',
              'أشخاص بالاسم، وشهادات {lat}Odoo{/lat}، ونسبة التخصيص',
              'مرتفع'
            ],
            [
              'مراجع ذات صلة',
              'شركتان أو ثلاث مصرية بحجم ونشاط مماثل، تم الاتصال بها',
              'مرتفع'
            ],
            [
              'الفاتورة الإلكترونية (والإيصال الإلكتروني عند الحاجة)',
              'ربط فعلي، وشرح للإعداد ومعالجة الرفض',
              'مرتفع'
            ],
            [
              'العمق المحاسبي والضريبي',
              'من يصمم دليل الحسابات والضرائب والتقارير',
              'مرتفع'
            ],
            ['الانضباط في النطاق', 'القياسي أولًا؛ وتخصيصات مبررة', 'متوسط'],
            [
              'الترحيل والاختبار',
              'المسؤوليات، وسيناريوهات الاختبار، والاختبار قبل الإنتاج',
              'متوسط'
            ],
            [
              'الرقابة',
              'أدوار المستخدمين، والاعتمادات، والفصل بين المهام',
              'متوسط'
            ],
            [
              'الدعم والعقد',
              'أزمنة الاستجابة، وملكية الأكواد، وشروط الخروج',
              'متوسط'
            ]
          ]
        }
      },
      { h2: 'كيف تدير عملية الاختيار؟' },
      { p: 'العملية المنظمة تستغرق بضعة أسابيع وتوفر شهورًا من إعادة العمل. كما تجعل القرار قابلًا للدفاع أمام مجلس الإدارة أو الشركاء، لأن كل خطوة تترك سجلًا مكتوبًا يمكن الرجوع إليه عند أي خلاف لاحق مع الشريك.' },
      {
        ol: [
          'اكتب مستند النطاق انطلاقًا من أسئلة دليل التكلفة: الكيانات، والفروع، والعمليات، والمستخدمون حسب الدور، والتزامات الفاتورة والإيصال الإلكتروني، والأصناف، والترحيل، والتقارير.',
          'اختر قائمة مختصرة من شريكين إلى أربعة من دليل شركاء {lat}Odoo{/lat}، ومن الترشيحات، ومن شركات في نشاطك نفسه.',
          'أرسل النطاق نفسه لكل منهم، واطلب عرضًا مكتوبًا يجيب عن الأسئلة الاثني عشر إجابة صريحة.',
          'اعقد جلسة عمل مع كل شريك، يشرح فيها الفريق المقترح إحدى عملياتك الحقيقية على {lat}Odoo{/lat}، بما في ذلك إصدار فاتورة إلكترونية على بيئة الاختبار.',
          'اتصل بالمراجع، واملأ جدول التقييم، وتفاوض على شروط العقد، ثم اتخذ القرار وأبلغ الجميع بأسبابه.'
        ]
      },
      { h2: 'ما علامات التحذير؟' },
      {
        ul: [
          'سعر يُعطى قبل أن يسأل أحد عن عملياتك أو فروعك أو أصنافك.',
          'لا محاسب في فريق مشروع تطبيق محاسبي.',
          '«ندعم الفاتورة الإلكترونية» دون عرض عملي أو مرجع يمكنك الاتصال به.',
          'قائمة طويلة من التخصيصات، أو أكواد مخصصة لن تملكها.',
          'لا بيئة اختبار، أو اختبار مخطط مباشرة على الإنتاج.',
          'إعداد الجميع بصلاحية المدير «لتوفير الوقت».'
        ]
      },
      { p: 'يعمل [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat} في {lat}MFT{/lat}]] بقيادة محاسبين: نحدد متطلبات المحاسبة والضرائب والفاتورة الإلكترونية والرقابة قبل الإعداد. وأيًا كان الشريك الذي تختاره، فاطرح علينا هذه الأسئلة الاثني عشر أيضًا. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' }
    ],
    faq: [
      { q: 'هل شريك {lat}Gold{/lat} أفضل دائمًا من شريك {lat}Silver{/lat} أو {lat}Ready{/lat}؟', a: 'ليس بالضرورة. فوفق اتفاقية الشراكة لدى {lat}Odoo{/lat} يعكس المستوى عدد مستخدمي {lat}Enterprise{/lat} المبيعين والموظفين المعتمدين ونسبة الاحتفاظ بالعملاء، ولا يقيس ملاءمة الشريك لنشاطك أو حجمك أو متطلبات الضرائب المصرية. تحقق من الفريق والمراجع وخبرة الفاتورة الإلكترونية مباشرة.' },
      { q: 'هل نختار شريكًا يستطيع تخصيص كل شيء؟', a: 'اختر شريكًا لا يخصص إلا حين لا يناسب الإعداد القياسي، ويشرح تكلفة الصيانة. فكل وحدة مخصصة يجب تعديلها عند كل ترقية لإصدار {lat}Odoo{/lat}، فالتخصيص تكلفة متكررة لا مرة واحدة.' },
      { q: 'كم شريكًا نطلب منه عرضًا؟', a: 'من اثنين إلى أربعة يكفي عادةً للمقارنة. أرسل لكل منهم النطاق المكتوب نفسه لتكون العروض قابلة للمقارنة، واتصل بمراجع من يصلون إلى القائمة المختصرة.' },
      { q: 'من يجب أن يملك الأكواد المخصصة؟', a: 'شركتك، والأفضل أن تستلم الكود المصدري والتوثيق. فالملكية تتيح لك تغيير الشريك أو نقل الدعم إلى فريقك الداخلي لاحقًا. اكتب ذلك في العقد.' },
      { q: 'هل نستطيع تغيير شريك أودو بعد التشغيل؟', a: 'نعم. يمكنك العمل مع شريك آخر، والتغيير أسهل كثيرًا إذا كنت تملك الأكواد المخصصة والتوثيق وكان عقد الاشتراك واضحًا. خطط للتسليم بدلًا من التغيير في منتصف إقفال أو إقرار ضريبي.' }
    ],
    sources: [
      { label: '{lat}Odoo{/lat}، دليل الشركاء الرسميين', url: 'https://www.odoo.com/partners' },
      { label: '{lat}Odoo{/lat}، اتفاقية الشراكة، الإصدار {lat}11{/lat} ({lat}19{/lat} مايو {lat}2023{/lat})', url: 'https://www.odoo.com/documentation/19.0/odoo_partnership_agreement.pdf' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية لمصر (الفاتورة الإلكترونية)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'مصلحة الضرائب المصرية، حزمة المطورين للفاتورة والإيصال الإلكتروني', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الترقية', url: 'https://www.odoo.com/documentation/19.0/administration/upgrade.html' }
    ]
  }
};
