// 74. Using AI assistants like Claude with sensitive financial data: team policy, data classification, controls, Egypt and Saudi PDPL at a practical level
module.exports = {
  en: {
    slug: 'ai-financial-data-security-rules',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: four white ledger trays on navy stacked by colour from white to deep cyan, each with a small lock of a different weight, and a single cyan channel leading only from the upper trays into a glowing core, with a person’s checkmark at the gate.' },
    date: '2026-12-09',
    title: 'AI usage policy for finance teams: rules for sensitive financial data',
    metaTitle: 'AI Usage Policy for Finance Teams: Data Security Rules',
    dek: 'The law tells you what is allowed. A team policy tells each accountant what to paste, where, and who checks. This is the operational layer: data classes, approved tools, workspace settings, review and incidents.',
    description: 'An AI usage policy for finance teams: data classification, approved tools, workspace controls, review rules and incident steps under Egypt’s and Saudi PDPL.',
    keywords: [
      'AI usage policy for finance teams',
      'AI acceptable use policy',
      'data classification for AI tools',
      'using ChatGPT or Claude with confidential data',
      'AI data security controls',
      'personal data breach notification Egypt Saudi',
      'shadow AI in finance'
    ],
    about: ['AI acceptable use policy', 'Data classification', 'Egypt Personal Data Protection Law No. 151 of 2020', 'Saudi Personal Data Protection Law (PDPL)', 'Claude (Anthropic)'],
    answer: 'An AI usage policy for finance teams turns data protection law into daily rules: classify data into a few levels, map each level to the tools allowed, use only company-administered AI workspaces, minimise and pseudonymise personal data, require a named reviewer for every output, and report incidents fast. In Egypt and Saudi Arabia this sits on top of Law No. 151 of 2020 and the PDPL, not instead of them.',
    takeaways: [
      'Most AI data risk in finance comes from personal accounts and pasted exports, not from the AI provider; the policy should close that route first.',
      'Four data levels are enough for most teams: public, internal, confidential and restricted, each mapped to allowed tools and conditions.',
      'Anthropic’s Commercial Terms state that Anthropic may not train models on customer content; its Service Specific Terms allow data use, including training, only if the customer elects to join its Development Partner Program.',
      'Law firm summaries report a 72-hour window to notify Egypt’s Personal Data Protection Center of a breach under the 2025 executive regulations, and 72 hours to notify SDAIA in Saudi Arabia where a breach is likely to cause harm.',
      'Review the policy every quarter: tools, settings and the law are all moving, as of 9 December 2026.'
    ],
    body: [
      { p: 'A finance team does not need to be told that AI tools are useful. It needs to be told, in one page, what it may paste into which tool, how to strip the data first, who checks the answer and what to do when something goes wrong. Without that page, people use whatever is open in their browser, often on a personal account, and the company has no idea what left the building.' },
      { p: 'Our article on [[blog/ai-financial-data-privacy-egypt-saudi/|AI and personal data under Egypt’s and Saudi Arabia’s data protection laws]] explains the legal requirements: lawful basis, sensitive data, cross-border transfer and contracts with providers. This article is the operational layer that sits on top of it: the team policy, the data classes, the workspace controls and the incident routine. Product terms are cited from Anthropic’s own pages as of 9 December 2026, because Claude is the tool we set up for clients; the same questions apply to any AI provider.' },
      { h2: 'Why does a finance team need an AI usage policy?' },
      { p: 'Finance holds the most sensitive data in most companies: payroll, bank accounts, customer and supplier identities, prices, margins, tax positions and, in audit and advisory firms, other companies’ books. The common failure is not a sophisticated attack. It is an accountant pasting a payroll export into a free chatbot on a personal account to fix a formula, with no record and no way to delete it from the company’s side.' },
      { ul: [
        'Shadow AI: personal accounts used for work, outside company administration, single sign-on and offboarding.',
        'Over-sharing: full exports pasted when the task needed three columns.',
        'Unchecked output: an AI-drafted figure or explanation copied into a report without review.',
        'Connector creep: AI tools linked to mailboxes and drives with broader access than the task needs.',
        'Client data mixing: in firms, one client’s files used in another client’s project or chat.'
      ] },
      { h2: 'How should financial data be classified for AI tools?' },
      { p: 'Keep the scheme simple enough that an accountant can apply it in seconds. The four levels below are our recommendation for private companies; they are not a legal classification. Government bodies in Saudi Arabia follow the national data classification policy issued by SDAIA, and regulated sectors such as banking may have their own rules, which take precedence.' },
      { table: {
        caption: 'Data levels for AI use in a finance team (MFT recommendation, not a legal classification)',
        head: ['Level', 'Examples in finance', 'AI use allowed'],
        rows: [
          ['Public', 'Published financial statements, laws and authority guides, public price lists', 'Any approved tool'],
          ['Internal', 'Chart of accounts, procedures, close checklists, templates, anonymised trends', 'Company AI workspace only'],
          ['Confidential', 'Management accounts, budgets, customer and supplier balances by company name, contracts, tax workings', 'Company AI workspace, with minimisation, in a restricted project, output reviewed'],
          ['Restricted', 'Payroll by person, national IDs, individual bank accounts, health or family data, credentials, client data under engagement terms, inside information', 'Not by default; only with written approval, pseudonymisation and a legal check of the transfer basis']
        ]
      } },
      { p: 'When a file mixes levels, it takes the highest one. A trial balance is usually confidential; the same trial balance with payroll detail by employee is restricted.' },
      { h2: 'Which AI tools should be approved, and on which plans?' },
      { p: 'The policy should name the approved tools and plans, and prohibit work data on everything else. For Claude, the plan type changes the data terms. Anthropic’s Commercial Terms, which govern business offerings such as Team, Enterprise and the API, state that Anthropic may not train models on customer content from the services, and that consumer offerings are governed by the Consumer Terms instead. Anthropic announced in August 2025 that users of its Free, Pro and Max plans choose whether their chats may be used to improve Claude, with data kept for up to five years if they allow it and 30 days if they do not.' },
      { p: 'As of 9 December 2026, Anthropic’s pricing page lists the Team plan for 2 to 150 members with single sign-on, admin controls and no model training on your content by default, and the Enterprise plan with audit logs, SCIM, role-based permissions and IP allowlisting. That makes a company-administered business workspace the right home for internal and confidential data, and personal consumer accounts a place for public material only.' },
      { h2: 'What workspace controls should be set before anyone uses it?' },
      { ol: [
        'Subscribe in the company’s name and administer it centrally; members join with company email and single sign-on, and leavers are removed on their last day.',
        'Check data settings: Anthropic’s Service Specific Terms say that if a customer elects to join the Development Partner Program, Anthropic may use the data it submits, including to train models. Decide deliberately whether to join, record the decision and recheck it after plan changes.',
        'Organise by project with least privilege: one project per process or, in a firm, per client engagement, shared only with the people on it.',
        'Connect tools narrowly: link connectors only where a task needs them, with the narrowest scope available, and review them quarterly.',
        'Keep records: on plans that provide audit logs, retain them; on plans that do not, keep a simple register of approved use cases and projects.',
        'Set a retention routine: delete chats and files holding confidential data when the task is closed, in line with your record retention rules.'
      ] },
      { h2: 'What rules should every accountant follow before pasting data?' },
      { p: 'These rules fit on one page and should be signed by every user.' },
      { ul: [
        'Check the level of the data. Restricted data does not go into any AI tool without written approval.',
        'Use only the company workspace for work data; never a personal account, browser extension or unapproved app.',
        'Send the minimum: only the columns the task needs; remove names, IDs, bank details and free-text descriptions that may contain them.',
        'Pseudonymise what you must keep, with the key table staying inside the company’s systems.',
        'Never paste passwords, API keys, bank tokens or system credentials.',
        'Treat every output as a draft: check figures against the ledger and sources, and put your name on what you approve.',
        'Do not let AI make or record a conclusion of fraud, a tax position or an approval; those belong to authorised people.',
        'In firms, keep each client’s data inside that client’s project; never use one client’s files to answer for another.'
      ] },
      { p: 'Minimisation is the most effective single control. Variance commentary needs accounts, cost centres and amounts, not employee names. Our guide to [[blog/claude-for-finance-teams/|Claude for finance teams]] shows the tasks that work well on minimised data.' },
      { h2: 'What do Egypt’s PDPL and Saudi Arabia’s PDPL mean for the policy?' },
      { p: 'The policy must reflect the law, at a practical level. The points below are summaries; confirm them in the official texts and with counsel.' },
      { table: {
        caption: 'Policy implications of Egypt’s and Saudi Arabia’s data protection laws (as of 9 December 2026)',
        head: ['Topic', 'Egypt: Law No. 151 of 2020', 'Saudi Arabia: PDPL', 'What the policy says'],
        rows: [
          ['Regulator', 'Personal Data Protection Center (PDPC)', 'Saudi Data and Artificial Intelligence Authority (SDAIA)', 'Name the person who deals with the regulator'],
          ['Sensitive data', 'English translations list financial data among sensitive data, requiring explicit consent and stricter safeguards', 'Separate categories of sensitive and credit data with stricter conditions', 'Payroll, IDs and bank details are restricted'],
          ['Transfer abroad', 'Requires a PDPC licence and adequate protection in the destination, as summarised by law firms', 'Permitted to adequate countries or under safeguards such as SDAIA’s Standard Contractual Clauses', 'Restricted data needs a legal check before any cloud AI use'],
          ['Breach notification', 'Law firms report 72 hours from awareness to notify the PDPC under the executive regulations issued in November 2025', 'Law firms report 72 hours to notify SDAIA where a breach is likely to cause harm; a 2026 draft amendment would remove the harm condition', 'Report suspected incidents internally the same day']
        ]
      } },
      { p: 'On Egypt, law firms report that the executive regulations were issued as Ministerial Decree No. 816 of 2025 in November 2025, starting a one-year window to comply; confirm the final text and any deadline in the Official Gazette. On Saudi Arabia, SDAIA consulted on amendments to the PDPL Implementing Regulations from 6 October to 5 November 2026; as of 9 December 2026 we could not confirm their adoption, so follow the regulations in force and watch SDAIA’s announcements.' },
      { h2: 'What should happen if sensitive data is pasted into the wrong tool?' },
      { ol: [
        'The user reports it the same day to the named owner (finance manager or data protection officer), without fear of blame for reporting.',
        'Record what data, which tool and account, when, and who could access it.',
        'Delete the chat or file where the tool allows, and keep evidence of the deletion.',
        'Assess whether personal data was involved and whether it amounts to a personal data breach; involve counsel.',
        'If notification is required, meet the regulator’s window: law firms report 72 hours in both countries, under the conditions described above.',
        'Fix the cause: training, a blocked tool, a narrower connector or a clearer rule.'
      ] },
      { quote: 'The safest prompt is the one that never needed the personal data in the first place.' },
      { h2: 'How do you audit compliance with the policy?' },
      { p: 'Internal audit, or an independent reviewer, should test the policy at least once a year: compare the approved tool list with what is actually used, check that leavers were removed, sample projects for restricted data, review connector scopes and data settings, and check that outputs used in reports carry a reviewer’s name. Our guides on [[blog/auditing-ai-systems-governance-frameworks/|auditing AI systems]] and [[blog/ai-segregation-of-duties-internal-controls/|AI and segregation of duties]] give the test steps.' },
      { p: 'MFT’s [[services/claude-team/|Claude for teams service]] includes a written usage policy with data and sharing controls, set up in the company’s own Claude Team workspace, and role-based training. The company subscribes to Claude directly; MFT is independent and not part of Anthropic. Our [[services/internal-audit/|internal audit team]] can review AI use against this policy.' },
      { p: 'This article is general information as of 9 December 2026, not legal advice for a specific case. Data protection rules, product terms and settings change; confirm your obligations with a qualified legal adviser and the official texts, and the product terms on the provider’s own pages.' }
    ],
    faq: [
      { q: 'Can employees use ChatGPT, Claude or other AI tools on personal accounts for work?', a: 'Not with work data. Personal consumer accounts sit outside company administration, single sign-on and offboarding, and their data terms differ from business plans. Allow them, if at all, only for public information, and give people an approved company workspace instead.' },
      { q: 'Is pseudonymised data still personal data?', a: 'Generally yes, because the company holds the key that re-identifies people. Pseudonymisation reduces risk but does not remove legal obligations. Truly anonymised data is harder to achieve in small datasets than it looks.' },
      { q: 'Does a business plan solve the data protection question?', a: 'No. It improves the provider terms, such as no training on customer content under Anthropic’s Commercial Terms, but the company is still responsible for its lawful basis, minimisation, transfers abroad and security under Egyptian or Saudi law.' },
      { q: 'How short should an AI usage policy be?', a: 'Short enough to be read: one page of user rules, a table of data levels and tools, and an annex with workspace settings and the incident routine. A long policy nobody reads protects nobody.' },
      { q: 'Who should own the AI usage policy in a finance team?', a: 'The finance manager or CFO owns the rules for finance data, with the data protection officer or legal adviser on legal points and IT on workspace settings. Internal audit tests it independently.' }
    ],
    sources: [
      { label: 'Anthropic, Commercial Terms of Service', url: 'https://www.anthropic.com/legal/commercial-terms' },
      { label: 'Anthropic, Service Specific Terms', url: 'https://www.anthropic.com/legal/service-specific-terms' },
      { label: 'Anthropic, Updates to our Consumer Terms and Privacy Policy (August 2025)', url: 'https://www.anthropic.com/news/updates-to-our-consumer-terms' },
      { label: 'Anthropic (claude.com), Plans and pricing', url: 'https://claude.com/pricing' },
      { label: 'CMS (law firm), Egypt’s PDPL: Executive regulations issued, one year compliance countdown begins', url: 'https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins' },
      { label: 'Andersen in Egypt (law firm), Data breach notification in Egypt', url: 'https://eg.andersen.com/data-breach-egypt/' },
      { label: 'Baker McKenzie (law firm), Saudi Arabia publishes guidance on data breach notification', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/saudi-arabia-publishes-guidance-on-data-breach-notification' },
      { label: 'Clyde & Co (law firm), The SDAIA publishes draft amendments to the Implementing Regulations of the PDPL (October 2026)', url: 'https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl' }
    ]
  },
  ar: {
    slug: 'ai-financial-data-security-rules',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: أربعة أدراج دفاتر بيضاء على خلفية كحلية متدرجة اللون من الأبيض إلى السماوي الداكن، لكل منها قفل بثقل مختلف، وقناة سماوية واحدة تخرج من الأدراج العليا فقط إلى نواة مضيئة، وعند البوابة علامة اعتماد من شخص.' },
    date: '2026-12-09',
    title: 'سياسة استخدام الذكاء الاصطناعي في الشركة: قواعد حماية البيانات المالية الحساسة',
    metaTitle: 'سياسة استخدام الذكاء الاصطناعي في الشركة للبيانات المالية',
    dek: 'النظام يحدد ما هو مسموح. أما سياسة الفريق فتحدد لكل محاسب ماذا يلصق، وأين، ومن يراجع. هذه هي الطبقة التشغيلية: فئات البيانات، والأدوات المعتمدة، وإعدادات مساحة العمل، والمراجعة، والحوادث.',
    description: 'سياسة استخدام الذكاء الاصطناعي في الشركة للفرق المالية: تصنيف البيانات، والأدوات المعتمدة، وضوابط مساحة العمل، والمراجعة، والحوادث وفق أنظمة مصر والسعودية.',
    keywords: [
      'سياسة استخدام الذكاء الاصطناعي في الشركة',
      'سياسة الذكاء الاصطناعي للموظفين',
      'تصنيف البيانات قبل استخدام الذكاء الاصطناعي',
      'إدخال البيانات السرية في ChatGPT أو Claude',
      'حماية البيانات المالية والذكاء الاصطناعي',
      'الإبلاغ عن تسرب البيانات الشخصية في مصر والسعودية',
      'نظام حماية البيانات الشخصية والذكاء الاصطناعي'
    ],
    about: ['سياسة الاستخدام المقبول للذكاء الاصطناعي', 'تصنيف البيانات', 'قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat}', 'نظام حماية البيانات الشخصية السعودي', '{lat}Claude{/lat} من {lat}Anthropic{/lat}'],
    answer: 'سياسة استخدام الذكاء الاصطناعي في الشركة تحوّل نظام حماية البيانات إلى قواعد يومية للفريق المالي: صنّف البيانات في مستويات قليلة، واربط كل مستوى بالأدوات المسموحة، واستخدم مساحات ذكاء اصطناعي تديرها الشركة فقط، وقلّل البيانات الشخصية واستبدل المعرّفات برموز، واشترط مراجعًا محددًا لكل مخرج، وأبلغ عن الحوادث سريعًا. وفي مصر والسعودية تأتي هذه السياسة فوق القانون {lat}151{/lat} لسنة {lat}2020{/lat} ونظام حماية البيانات الشخصية، لا بدلًا منهما.',
    takeaways: [
      'معظم مخاطر بيانات الذكاء الاصطناعي في المالية تأتي من الحسابات الشخصية والملفات الملصوقة، لا من مزود الخدمة؛ فلتغلق السياسة هذا الطريق أولًا.',
      'أربعة مستويات تكفي معظم الفرق: عام، وداخلي، وسري، ومقيد، ولكل مستوى أدوات وشروط مسموحة.',
      'تنص الشروط التجارية لدى {lat}Anthropic{/lat} على أنه لا يجوز لها تدريب النماذج على محتوى العميل، وتجيز شروط الخدمات الخاصة استخدام البيانات، ومنه التدريب، فقط إذا اختار العميل الانضمام إلى برنامج شركاء التطوير.',
      'تذكر ملخصات مكاتب المحاماة مهلة {lat}72{/lat} ساعة لإبلاغ مركز حماية البيانات الشخصية في مصر بالتسرب وفق اللائحة التنفيذية الصادرة في {lat}2025{/lat}، و{lat}72{/lat} ساعة لإبلاغ سدايا في السعودية إذا كان التسرب يحتمل أن يسبب ضررًا.',
      'راجع السياسة كل ربع سنة: فالأدوات والإعدادات والأنظمة كلها تتغير، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.'
    ],
    body: [
      { p: 'لا يحتاج الفريق المالي إلى من يقنعه بأن أدوات الذكاء الاصطناعي مفيدة. بل يحتاج إلى صفحة واحدة تقول له ماذا يلصق في أي أداة، وكيف ينقّي البيانات أولًا، ومن يراجع الإجابة، وماذا يفعل إذا حدث خطأ. ومن دون هذه الصفحة يستخدم الناس ما هو مفتوح في المتصفح، وكثيرًا بحساب شخصي، ولا تعرف الشركة ما الذي خرج منها.' },
      { p: 'يشرح مقالنا عن [[blog/ai-financial-data-privacy-egypt-saudi/|الذكاء الاصطناعي والبيانات الشخصية وفق نظامي حماية البيانات في مصر والسعودية]] المتطلبات النظامية: الأساس المشروع، والبيانات الحساسة، والنقل خارج الحدود، والعقود مع المزودين. أما هذا المقال فهو الطبقة التشغيلية فوقه: سياسة الفريق، وفئات البيانات، وضوابط مساحة العمل، وإجراءات الحوادث. ونستشهد بشروط المنتج من صفحات {lat}Anthropic{/lat} نفسها كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، لأن {lat}Claude{/lat} هو الأداة التي نعدها لعملائنا؛ والأسئلة نفسها تنطبق على أي مزود آخر.' },
      { h2: 'لماذا يحتاج الفريق المالي إلى سياسة لاستخدام الذكاء الاصطناعي؟' },
      { p: 'الإدارة المالية تحمل أكثر بيانات الشركة حساسية: الرواتب، والحسابات البنكية، وهويات العملاء والموردين، والأسعار، والهوامش، والمواقف الضريبية، وفي مكاتب المراجعة والاستشارات دفاتر شركات أخرى. والإخفاق الشائع ليس هجومًا متطورًا، بل محاسب يلصق ملف رواتب في روبوت محادثة مجاني بحساب شخصي ليصلح معادلة، دون سجل ودون قدرة للشركة على حذفه من جهتها.' },
      { ul: [
        'الذكاء الاصطناعي الخفي: حسابات شخصية تُستخدم في العمل، خارج إدارة الشركة والدخول الموحد وإجراءات ترك العمل.',
        'الإفراط في المشاركة: لصق ملفات كاملة بينما تحتاج المهمة ثلاثة أعمدة.',
        'مخرجات بلا مراجعة: رقم أو تفسير صاغه الذكاء الاصطناعي يُنسخ في تقرير دون مراجعة.',
        'توسع الموصلات: ربط أدوات الذكاء الاصطناعي بالبريد ومجلدات الملفات بصلاحيات أوسع مما تحتاجه المهمة.',
        'خلط بيانات العملاء: في المكاتب المهنية، استخدام ملفات عميل في مشروع أو محادثة عميل آخر.'
      ] },
      { h2: 'كيف تصنف البيانات المالية قبل استخدام الذكاء الاصطناعي؟' },
      { p: 'اجعل التصنيف بسيطًا بحيث يطبقه المحاسب في ثوانٍ. والمستويات الأربعة التالية توصيتنا للشركات الخاصة، وليست تصنيفًا نظاميًا. فالجهات الحكومية في السعودية تتبع سياسة تصنيف البيانات الوطنية الصادرة عن سدايا، وقد تكون للقطاعات المنظمة كالبنوك قواعدها الخاصة، وهي مقدمة.' },
      { table: {
        caption: 'مستويات البيانات لاستخدام الذكاء الاصطناعي في الفريق المالي (توصية {lat}MFT{/lat}، وليست تصنيفًا نظاميًا)',
        head: ['المستوى', 'أمثلة من المالية', 'الاستخدام المسموح'],
        rows: [
          ['عام', 'القوائم المالية المنشورة، والأنظمة وأدلة الجهات، وقوائم الأسعار المعلنة', 'أي أداة معتمدة'],
          ['داخلي', 'دليل الحسابات، والإجراءات، وقوائم الإقفال، والقوالب، والاتجاهات بعد إخفاء الهوية', 'مساحة الذكاء الاصطناعي الخاصة بالشركة فقط'],
          ['سري', 'الحسابات الإدارية، والموازنات، وأرصدة العملاء والموردين بأسماء الشركات، والعقود، وأوراق العمل الضريبية', 'مساحة الشركة، مع تقليل البيانات، في مشروع مقيد، ومراجعة المخرجات'],
          ['مقيد', 'الرواتب لكل شخص، وأرقام الهوية، والحسابات البنكية للأفراد، والبيانات الصحية أو العائلية، وبيانات الدخول، وبيانات العملاء الخاضعة لشروط التكليف، والمعلومات الداخلية', 'غير مسموح افتراضيًا؛ فقط بموافقة كتابية واستبدال المعرّفات برموز وتحقق نظامي من أساس النقل']
        ]
      } },
      { p: 'وإذا جمع ملف واحد أكثر من مستوى أخذ أعلاها. فميزان المراجعة سري عادة، والميزان نفسه مع تفاصيل الرواتب لكل موظف مقيد.' },
      { h2: 'ما أدوات الذكاء الاصطناعي المعتمدة، وبأي خطط؟' },
      { p: 'يجب أن تسمي السياسة الأدوات والخطط المعتمدة، وتمنع بيانات العمل في غيرها. وفي {lat}Claude{/lat} تختلف شروط البيانات حسب نوع الخطة. فالشروط التجارية لدى {lat}Anthropic{/lat}، التي تحكم عروض الأعمال مثل {lat}Team{/lat} و{lat}Enterprise{/lat} والواجهة البرمجية، تنص على أنه لا يجوز لها تدريب النماذج على محتوى العميل من الخدمات، وأن العروض الفردية تحكمها شروط المستهلك. وأعلنت {lat}Anthropic{/lat} في أغسطس {lat}2025{/lat} أن مستخدمي خطط {lat}Free{/lat} و{lat}Pro{/lat} و{lat}Max{/lat} يختارون هل تُستخدم محادثاتهم في تحسين {lat}Claude{/lat}، مع الاحتفاظ بالبيانات حتى خمس سنوات إن سمحوا بذلك، وثلاثين يومًا إن لم يسمحوا.' },
      { p: 'وحتى {lat}9{/lat} ديسمبر {lat}2026{/lat} تذكر صفحة الأسعار لدى {lat}Anthropic{/lat} خطة {lat}Team{/lat} لفرق من {lat}2{/lat} إلى {lat}150{/lat} عضوًا، مع الدخول الموحد وأدوات الإدارة وعدم تدريب النماذج على محتواك افتراضيًا، وخطة {lat}Enterprise{/lat} مع سجلات التدقيق و{lat}SCIM{/lat} والصلاحيات حسب الدور وقوائم عناوين {lat}IP{/lat} المسموح بها. وهذا يجعل مساحة أعمال تديرها الشركة المكان الصحيح للبيانات الداخلية والسرية، والحسابات الفردية مكانًا للمواد العامة فقط.' },
      { h2: 'ما ضوابط مساحة العمل التي تُضبط قبل أي استخدام؟' },
      { ol: [
        'اشترك باسم الشركة وأدر المساحة مركزيًا؛ ينضم الأعضاء ببريد الشركة والدخول الموحد، ويُحذف من يترك العمل في آخر يوم له.',
        'تحقق من إعدادات البيانات: تنص شروط الخدمات الخاصة لدى {lat}Anthropic{/lat} على أنه إذا اختار العميل الانضمام إلى برنامج شركاء التطوير جاز لها استخدام البيانات التي يرسلها، ومن ذلك تدريب النماذج. فاتخذ قرار الانضمام عن قصد، ووثّقه، وأعد التحقق منه بعد أي تغيير في الخطة.',
        'نظّم العمل بمشروعات وبأقل صلاحية: مشروع لكل عملية، أو في المكاتب المهنية لكل تكليف عميل، يُشارك فقط مع العاملين عليه.',
        'اربط الأدوات بحذر: فعّل الموصلات فقط حيث تحتاجها المهمة، بأضيق نطاق متاح، وراجعها كل ربع سنة.',
        'احتفظ بالسجلات: في الخطط التي توفر سجلات التدقيق احفظها، وفي غيرها احتفظ بسجل بسيط لحالات الاستخدام والمشروعات المعتمدة.',
        'ضع روتين احتفاظ: احذف المحادثات والملفات التي تحوي بيانات سرية عند إغلاق المهمة، وفق قواعد حفظ السجلات لديك.'
      ] },
      { h2: 'ما القواعد التي يلتزم بها كل محاسب قبل لصق أي بيانات؟' },
      { p: 'هذه القواعد تتسع لصفحة واحدة، ويوقّع عليها كل مستخدم.' },
      { ul: [
        'حدد مستوى البيانات؛ فالبيانات المقيدة لا تدخل أي أداة ذكاء اصطناعي دون موافقة كتابية.',
        'استخدم مساحة الشركة فقط لبيانات العمل، لا حسابًا شخصيًا ولا إضافة متصفح ولا تطبيقًا غير معتمد.',
        'أرسل الحد الأدنى: الأعمدة التي تحتاجها المهمة فقط، واحذف الأسماء والهويات والبيانات البنكية والأوصاف النصية التي قد تحتويها.',
        'استبدل ما يلزم إبقاؤه برموز، ويبقى جدول المفاتيح داخل أنظمة الشركة.',
        'لا تلصق أبدًا كلمات المرور أو مفاتيح الواجهات البرمجية أو رموز البنوك أو بيانات دخول الأنظمة.',
        'تعامل مع كل مخرج كمسودة: تحقق من الأرقام مقابل الدفاتر والمصادر، وضع اسمك على ما تعتمده.',
        'لا تدع الذكاء الاصطناعي يتخذ أو يسجل حكمًا بالاحتيال أو موقفًا ضريبيًا أو اعتمادًا؛ فهذه لأشخاص مفوضين.',
        'في المكاتب المهنية، أبقِ بيانات كل عميل داخل مشروعه، ولا تستخدم ملفات عميل للإجابة عن عميل آخر.'
      ] },
      { p: 'وتقليل البيانات أقوى ضابط منفرد. فشرح الانحرافات يحتاج الحسابات ومراكز التكلفة والمبالغ، لا أسماء الموظفين. ويعرض دليلنا [[blog/claude-for-finance-teams/|{lat}Claude{/lat} للمحاسبين والفرق المالية]] المهام التي تنجح جيدًا على بيانات مقلّلة.' },
      { h2: 'ماذا يعني نظام حماية البيانات الشخصية في مصر والسعودية للسياسة؟' },
      { p: 'يجب أن تعكس السياسة النظام على المستوى العملي. والنقاط التالية ملخصات؛ فتحقق منها في النصوص الرسمية ومع مستشار قانوني.' },
      { table: {
        caption: 'أثر نظامي حماية البيانات في مصر والسعودية على السياسة (كما في {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['الموضوع', 'مصر: القانون {lat}151{/lat} لسنة {lat}2020{/lat}', 'السعودية: نظام حماية البيانات الشخصية', 'ماذا تقول السياسة'],
        rows: [
          ['الجهة المختصة', 'مركز حماية البيانات الشخصية', 'الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)', 'سمِّ الشخص الذي يتعامل مع الجهة'],
          ['البيانات الحساسة', 'تُدرج الترجمات الإنجليزية للقانون البيانات المالية ضمن البيانات الحساسة، مع اشتراط موافقة صريحة وضمانات أشد', 'فئات مستقلة للبيانات الحساسة والائتمانية بشروط أشد', 'الرواتب والهويات والبيانات البنكية مقيدة'],
          ['النقل خارج الحدود', 'يتطلب ترخيصًا من المركز وحماية مكافئة في بلد الوجهة، كما تلخصه مكاتب المحاماة', 'مسموح إلى دول ذات حماية كافية أو بضمانات كالبنود التعاقدية النموذجية من سدايا', 'البيانات المقيدة تحتاج تحققًا نظاميًا قبل أي استخدام سحابي'],
          ['الإبلاغ عن التسرب', 'تذكر مكاتب المحاماة {lat}72{/lat} ساعة من العلم لإبلاغ المركز وفق اللائحة التنفيذية الصادرة في نوفمبر {lat}2025{/lat}', 'تذكر مكاتب المحاماة {lat}72{/lat} ساعة لإبلاغ سدايا إذا كان التسرب يحتمل أن يسبب ضررًا، ومسودة تعديل في {lat}2026{/lat} تلغي شرط الضرر', 'الإبلاغ الداخلي عن أي حادث مشتبه في اليوم نفسه']
        ]
      } },
      { p: 'وفي مصر تذكر مكاتب المحاماة أن اللائحة التنفيذية صدرت بالقرار الوزاري رقم {lat}816{/lat} لسنة {lat}2025{/lat} في نوفمبر {lat}2025{/lat}، وبدأت معها مهلة سنة لتوفيق الأوضاع؛ فتحقق من النص النهائي وأي موعد في الجريدة الرسمية. وفي السعودية طرحت سدايا تعديلات على اللائحة التنفيذية لنظام حماية البيانات الشخصية للاستطلاع من {lat}6{/lat} أكتوبر إلى {lat}5{/lat} نوفمبر {lat}2026{/lat}، ولم نتمكن حتى {lat}9{/lat} ديسمبر {lat}2026{/lat} من تأكيد اعتمادها، فاتبع اللائحة السارية وتابع إعلانات سدايا.' },
      { h2: 'ماذا يحدث إذا أُدخلت بيانات حساسة في الأداة الخطأ؟' },
      { ol: [
        'يبلغ المستخدم في اليوم نفسه المسؤول المحدد (المدير المالي أو مسؤول حماية البيانات)، دون خوف من اللوم على الإبلاغ.',
        'سجّل أي بيانات، وفي أي أداة وحساب، ومتى، ومن كان يستطيع الوصول إليها.',
        'احذف المحادثة أو الملف حيث تسمح الأداة، واحتفظ بدليل الحذف.',
        'قيّم هل تضمن الأمر بيانات شخصية وهل يرقى إلى تسرب بيانات شخصية، وأشرك المستشار القانوني.',
        'إذا لزم الإبلاغ فالتزم بمهلة الجهة: تذكر مكاتب المحاماة {lat}72{/lat} ساعة في البلدين، بالشروط الموضحة أعلاه.',
        'عالج السبب: تدريب، أو حجب أداة، أو تضييق موصل، أو قاعدة أوضح.'
      ] },
      { quote: 'أكثر الأوامر أمانًا هو الذي لم يحتج إلى البيانات الشخصية من الأساس.' },
      { h2: 'كيف تراجع الالتزام بالسياسة؟' },
      { p: 'يجب أن تختبر المراجعة الداخلية، أو مراجع مستقل، السياسة مرة في السنة على الأقل: تقارن قائمة الأدوات المعتمدة بما يُستخدم فعلًا، وتتحقق من حذف من تركوا العمل، وتفحص عينة من المشروعات بحثًا عن بيانات مقيدة، وتراجع نطاق الموصلات وإعدادات البيانات، وتتحقق من أن المخرجات المستخدمة في التقارير تحمل اسم مراجع. ويقدم دليلانا عن [[blog/auditing-ai-systems-governance-frameworks/|مراجعة أنظمة الذكاء الاصطناعي]] و[[blog/ai-segregation-of-duties-internal-controls/|الذكاء الاصطناعي والفصل بين المهام]] خطوات الاختبار.' },
      { p: 'تتضمن [[services/claude-team/|خدمة {lat}Claude{/lat} للفرق من {lat}MFT{/lat}]] سياسة استخدام مكتوبة بضوابط البيانات والمشاركة، تُطبق في مساحة {lat}Claude Team{/lat} الخاصة بالشركة، وتدريبًا حسب الدور. وتشترك الشركة في {lat}Claude{/lat} مباشرة؛ و{lat}MFT{/lat} جهة مستقلة وليست جزءًا من {lat}Anthropic{/lat}. ويستطيع [[services/internal-audit/|فريق المراجعة الداخلية لدينا]] مراجعة استخدام الذكاء الاصطناعي وفق هذه السياسة.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة نظامية لحالة بعينها. وقواعد حماية البيانات وشروط المنتجات وإعداداتها تتغير؛ فتحقق من التزاماتك مع مستشار قانوني مؤهل ومن النصوص الرسمية، ومن شروط المنتج في صفحات المزود نفسه.' }
    ],
    faq: [
      { q: 'هل يجوز للموظفين استخدام {lat}ChatGPT{/lat} أو {lat}Claude{/lat} أو غيرهما بحسابات شخصية في العمل؟', a: 'ليس ببيانات العمل. فالحسابات الفردية خارج إدارة الشركة والدخول الموحد وإجراءات ترك العمل، وشروط بياناتها تختلف عن خطط الأعمال. اسمح بها، إن سمحت، للمعلومات العامة فقط، ووفّر للموظفين مساحة معتمدة تابعة للشركة.' },
      { q: 'هل تبقى البيانات بعد استبدال المعرّفات برموز بيانات شخصية؟', a: 'غالبًا نعم، لأن الشركة تحتفظ بالمفتاح الذي يعيد التعرف على الأشخاص. فاستبدال المعرّفات يقلل المخاطر لكنه لا يلغي الالتزامات النظامية. وإخفاء الهوية الحقيقي أصعب في البيانات الصغيرة مما يبدو.' },
      { q: 'هل تحل خطة الأعمال مسألة حماية البيانات؟', a: 'لا. فهي تحسن شروط المزود، كعدم التدريب على محتوى العميل وفق الشروط التجارية لدى {lat}Anthropic{/lat}، لكن الشركة تبقى مسؤولة عن الأساس المشروع وتقليل البيانات والنقل خارج الحدود والأمن وفق النظام المصري أو السعودي.' },
      { q: 'كم يكون طول سياسة استخدام الذكاء الاصطناعي؟', a: 'قصيرة بما يكفي لتُقرأ: صفحة قواعد للمستخدم، وجدول لمستويات البيانات والأدوات، وملحق بإعدادات مساحة العمل وإجراءات الحوادث. فالسياسة الطويلة التي لا يقرؤها أحد لا تحمي أحدًا.' },
      { q: 'من يملك سياسة الذكاء الاصطناعي في الفريق المالي؟', a: 'يملك المدير المالي قواعد البيانات المالية، مع مسؤول حماية البيانات أو المستشار القانوني في المسائل النظامية، وفريق تقنية المعلومات في إعدادات مساحة العمل. وتختبرها المراجعة الداخلية باستقلال.' }
    ],
    sources: [
      { label: '{lat}Anthropic{/lat}، الشروط التجارية {lat}(Commercial Terms of Service){/lat}', url: 'https://www.anthropic.com/legal/commercial-terms' },
      { label: '{lat}Anthropic{/lat}، شروط الخدمات الخاصة {lat}(Service Specific Terms){/lat}', url: 'https://www.anthropic.com/legal/service-specific-terms' },
      { label: '{lat}Anthropic{/lat}، تحديثات شروط المستهلك وسياسة الخصوصية (أغسطس {lat}2025{/lat})', url: 'https://www.anthropic.com/news/updates-to-our-consumer-terms' },
      { label: '{lat}Anthropic{/lat} ({lat}claude.com{/lat})، الخطط والأسعار {lat}(Plans and pricing){/lat}', url: 'https://claude.com/pricing' },
      { label: '{lat}CMS{/lat} (مكتب محاماة)، {lat}Egypt’s PDPL{/lat}: {lat}Executive regulations issued, one year compliance countdown begins{/lat}', url: 'https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins' },
      { label: '{lat}Andersen{/lat} في مصر (مكتب محاماة)، {lat}Data breach notification in Egypt{/lat}', url: 'https://eg.andersen.com/data-breach-egypt/' },
      { label: '{lat}Baker McKenzie{/lat} (مكتب محاماة)، {lat}Saudi Arabia publishes guidance on data breach notification{/lat}', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/saudi-arabia-publishes-guidance-on-data-breach-notification' },
      { label: '{lat}Clyde & Co{/lat} (مكتب محاماة)، {lat}The SDAIA publishes draft amendments to the Implementing Regulations of the PDPL{/lat} (أكتوبر {lat}2026{/lat})', url: 'https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl' }
    ]
  }
};
