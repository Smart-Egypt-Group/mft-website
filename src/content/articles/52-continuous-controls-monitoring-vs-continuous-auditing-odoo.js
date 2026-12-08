// 52. Continuous controls monitoring vs continuous auditing on Odoo: who owns what, and how to set both up
module.exports = {
  en: {
    slug: 'continuous-controls-monitoring-vs-continuous-auditing-odoo',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page split into two lanes, one where management’s monitors watch controls day to day, and one where an independent auditor’s lens samples the same flow, both meeting at a cyan dashboard.' },
    date: '2027-03-12',
    title: 'Continuous controls monitoring vs continuous auditing on Odoo: who owns what',
    metaTitle: 'Continuous Monitoring vs Continuous Auditing on Odoo',
    dek: 'Continuous controls monitoring is management checking its own controls every day. Continuous auditing is independent assurance that runs on the same data. They are not the same thing, and confusing them weakens both. Here is how to tell them apart and set them up on Odoo.',
    description: 'Continuous controls monitoring vs continuous auditing: definitions, who owns each, which Odoo controls to monitor, and how internal audit builds on monitoring.',
    keywords: [
      'continuous controls monitoring',
      'continuous auditing vs continuous monitoring',
      'continuous controls monitoring Odoo',
      'continuous auditing Odoo',
      'IIA continuous auditing and monitoring guide',
      'automated controls testing ERP'
    ],
    about: ['Continuous controls monitoring', 'Continuous auditing', 'IIA Global Practice Guide: Continuous Auditing and Monitoring', 'Odoo Accounting', 'Internal audit'],
    answer: 'Continuous controls monitoring is a management process: the first and second lines check, routinely and usually with automated rules, that their controls operate. Continuous auditing is internal audit’s technology-enabled, ongoing assessment of risks and controls, giving independent assurance to the board. On Odoo both can read the same data, but they need different owners, different follow-up and, for the auditor, read-only access.',
    takeaways: [
      'The IIA’s guidance, now in its third edition (September 2025), describes continuous auditing as internal audit’s ongoing, technology-enabled assessment of risks and controls, and continuous monitoring as a management process.',
      'Ownership is the key difference: management fixes what monitoring finds; internal audit evaluates whether monitoring and the controls work, and reports independently.',
      'Coordinating the two avoids duplicate rules and lets internal audit rely on good monitoring instead of rebuilding it.',
      'On Odoo, the most useful monitors cover journal entries, master data changes, purchase-to-pay matching, credit limits, bank reconciliation, tax and access rights.',
      'An audit connection should be read-only, so the function testing the ledger cannot change it.'
    ],
    body: [
      { p: 'Many companies say they want “continuous audit” when what they need first is continuous monitoring, and many monitoring dashboards are presented to boards as if they were assurance. The two are related and should be coordinated, but they answer different questions for different people. This article explains the difference, who owns each, which controls to monitor on Odoo, and how internal audit builds on monitoring, as of 8 December 2026.' },
      { h2: 'What is the difference between continuous monitoring and continuous auditing?' },
      { p: 'The Institute of Internal Auditors (IIA) has published guidance on the topic for many years. Its Global Practice Guide, Continuous Auditing and Monitoring, third edition, issued in September 2025, replaced the 2015 edition. In the IIA’s framing, continuous auditing is the technology-enabled, ongoing assessment of risks and controls by internal audit, which allows it to provide continuous assurance to the board and senior management. Continuous monitoring is an ongoing management process for reviewing whether controls operate effectively; the earlier edition placed it with the first and second lines.' },
      { table: {
        caption: 'Continuous controls monitoring vs continuous auditing',
        head: ['Aspect', 'Continuous controls monitoring', 'Continuous auditing'],
        rows: [
          ['Owner', 'Management: process owners and control functions (first and second lines)', 'Internal audit (third line)'],
          ['Question answered', 'Is this control working today, and what must we fix?', 'Can the board rely on the controls and on management’s monitoring?'],
          ['Typical output', 'Alerts and exception queues for action', 'Assurance reports, risk scores, findings with evidence'],
          ['Who fixes exceptions', 'The process owner', 'Not internal audit; it reports and follows up'],
          ['Frequency', 'Daily or per transaction', 'Ongoing, with periodic reporting to the board or audit committee'],
          ['Independence', 'Not independent of the process', 'Independent of management'],
          ['System access', 'Within the operating system and roles', 'Read-only, so the tester cannot change what it tests']
        ]
      } },
      { quote: 'Monitoring tells management what to fix. Auditing tells the board whether it can rely on management to keep fixing it.' },
      { h2: 'Why does the distinction matter?' },
      { p: 'Because mixing them weakens both. If internal audit runs the daily exception queue and chases fixes, it becomes part of the control it is supposed to evaluate, and its independence suffers. If management’s monitoring dashboard is presented to the audit committee as assurance, the committee hears from the people whose controls are being judged. The IIA’s guidance makes the constructive point: integrating continuous auditing with management’s monitoring can increase efficiency, because internal audit can evaluate and use well-designed monitoring rather than duplicate it.' },
      { h2: 'Which controls should be monitored on Odoo?' },
      { p: 'Start with the controls where a failure is costly and where Odoo already holds the data. This list is the practical starting set we use; each line is a rule that runs over all transactions, not a sample.' },
      { table: {
        caption: 'A starting set of continuous monitors on Odoo',
        head: ['Area', 'Monitor', 'Owner of the fix'],
        rows: [
          ['Journal entries', 'Manual entries to revenue, receivables, bank or tax accounts; entries created and posted by the same user; postings in locked periods', 'Chief accountant'],
          ['Master data', 'Changes to supplier bank accounts; new suppliers with no approval; duplicate partners', 'Procurement and finance'],
          ['Purchase to pay', 'Bills paid without matching purchase order and receipt; price or quantity differences above tolerance', 'Procurement'],
          ['Order to cash', 'Sales above credit limit; credit notes without approval; overdue receivables by customer', 'Sales finance'],
          ['Bank and cash', 'Unreconciled bank lines older than a set number of days', 'Treasury'],
          ['Tax', 'Invoices not accepted by the e-invoicing system; tax differences between invoice and entry', 'Tax'],
          ['Access', 'Users with conflicting rights, shared accounts, dormant users with active access', 'IT and finance']
        ]
      } },
      { p: 'Several of these rest on the segregation of duties and matching controls covered in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] and [[blog/three-way-match-purchase-controls/|three-way match purchase controls]]. The journal entry rules are expanded in [[blog/journal-entry-testing-checklist/|the journal entry testing checklist]].' },
      { h2: 'How should management set up monitoring?' },
      { ol: [
        'Choose a small number of high-value monitors first; a long list of noisy alerts is ignored within weeks.',
        'Assign an owner and a response time for each monitor, and record the response in the system, not in email.',
        'Tune thresholds so that most alerts need action; track the false-positive rate.',
        'Report monthly: number of exceptions, time to resolve, repeats.',
        'Review the rules when the process or the Odoo configuration changes, for example after an upgrade.'
      ] },
      { h2: 'How does internal audit build continuous auditing on top?' },
      { p: 'Internal audit does three things that monitoring cannot do for itself. It evaluates whether the monitors are well designed and complete. It tests whether exceptions are actually resolved, not just closed. And it runs its own independent analytics over the full population, including areas management does not monitor. The IIA’s third edition sets out implementation steps that begin with a continuous auditing strategy, then identifying technology and acquiring data for routine use, constructing indicators for ongoing risk and control assessment, and reporting and managing results.' },
      { ul: [
        'Agree the data access: a read-only connection to Odoo, approved by IT and documented.',
        'Map management’s monitors and decide which ones internal audit can rely on after testing.',
        'Build independent tests for the gaps, starting with management override and access rights.',
        'Score risk by process and report trends to the audit committee, not raw alert counts.',
        'Follow up repeats: the same exception returning after it was “fixed” is a finding about the control, not the transaction.'
      ] },
      { p: 'The technical side of connecting an AI layer or audit platform to Odoo safely, including why the connection must be read-only, is covered in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo for continuous audit]]. For how continuous auditing compares with the traditional annual cycle, see [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing vs traditional audit]].' },
      { h2: 'How do you know whether monitoring is working?' },
      { p: 'Measure the response, not the rules. A monitoring programme is working when exceptions are resolved within the agreed time, when the same exception stops recurring after its root cause is fixed, and when the number of alerts needing no action falls as thresholds are tuned. Internal audit can test these measures directly: select resolved exceptions and check the evidence of the fix, compare repeat rates between periods, and confirm that every monitor still has an active owner. A dashboard that shows many green lights but no record of resolved exceptions is a warning sign, not a comfort.' },
      { h2: 'Does continuous auditing replace the external audit?' },
      { p: 'No. Continuous auditing is internal assurance for the board and management. The external auditor issues an independent opinion on the financial statements under auditing standards and decides what work that requires. Good continuous auditing usually means fewer surprises at year end, and the external auditor may consider internal audit’s work under the applicable standards, but the external audit remains a separate engagement. The difference is set out in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
      { h2: 'What are the common mistakes?' },
      { ul: [
        'Buying a monitoring tool and calling it internal audit.',
        'Letting the audit connection write to the ledger, or using an administrator account to extract data.',
        'Starting with dozens of rules and no owners, so alerts accumulate unanswered.',
        'Reporting alert counts to the board instead of risk, trends and resolution.',
        'Describing every exception as a problem; most are red flags needing explanation, and many have ordinary causes.'
      ] },
      { h2: 'Where does the SEG platform fit?' },
      { p: 'SEG Audit is the continuous audit product of MFT’s platform, Standard Enterprise Governance (SEG). It reads Odoo books read-only, checks the full population of entries rather than a sample across more than 40 review axes, and keeps each finding on record with its evidence and severity. AI drafts the explanation of each finding and the proposed fix; an MFT reviewer approves it before it reaches the client, a fix is marked verified only by a named reviewer, and repeats are linked to earlier findings. It is an internal audit and assurance tool: MFT does not sign statutory audit opinions. You can start with a free check of your trial balance on the platform.' }
    ],
    faq: [
      { q: 'Is continuous controls monitoring the same as continuous auditing?', a: 'No. Monitoring is a management process that checks controls routinely and drives fixes. Continuous auditing is internal audit’s ongoing, independent assessment of risks and controls for the board. They should be coordinated, but owned separately.' },
      { q: 'Who should own the exception queue?', a: 'The process owner in management. Internal audit should evaluate whether exceptions are resolved properly and report on it, not resolve them itself, to protect its independence.' },
      { q: 'Can a small company do both?', a: 'Yes, at a smaller scale. Management can run a handful of monitors in Odoo as part of the monthly close, and an outsourced internal audit function can review them periodically and run independent tests on the full population.' },
      { q: 'Why must the audit connection to Odoo be read-only?', a: 'Because the function testing the ledger must not be able to change it. A connection with write rights breaks the segregation of duties the audit is meant to test.' },
      { q: 'Does continuous auditing lower the external audit fee?', a: 'It can reduce the issues the external auditor finds and may support reliance on controls, but the external auditor decides its own work. Treat lower audit effort as a possible benefit, not a promise.' }
    ],
    sources: [
      { label: 'The IIA, Global Practice Guide: Continuous Auditing and Monitoring, 3rd edition', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/gtags/continuous-auditing-and-monitoring' },
      { label: 'The IIA, GTAG: Continuous Auditing, Coordinating Continuous Auditing and Monitoring to Provide Continuous Assurance, 2nd edition', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/gtags/gtag-continuous-auditing-coordinating-continuous-auditing-and-monitoring-to-provide-continuous-assurance-2nd-edition' },
      { label: 'Odoo, Year-end closing and lock dates (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  },
  ar: {
    slug: 'continuous-controls-monitoring-vs-continuous-auditing-odoo',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء مقسومة إلى مسارين، في أحدهما أدوات الإدارة تراقب الضوابط يومًا بيوم، وفي الآخر عدسة مراجع مستقل تفحص التدفق نفسه، ويلتقي المساران عند لوحة سماوية.' },
    date: '2027-03-12',
    title: 'المراقبة المستمرة للضوابط والمراجعة المستمرة على {lat}Odoo{/lat}: من يملك ماذا',
    metaTitle: 'المراقبة المستمرة والمراجعة المستمرة على {lat}Odoo{/lat}',
    dek: 'المراقبة المستمرة للضوابط هي فحص الإدارة لضوابطها كل يوم، والمراجعة المستمرة تأكيد مستقل يعمل على البيانات نفسها. ليسا شيئًا واحدًا، والخلط بينهما يضعفهما معًا. إليك كيف تميز بينهما وكيف تبنيهما على {lat}Odoo{/lat}.',
    description: 'المراقبة المستمرة للضوابط والمراجعة المستمرة: التعريف، ومن يملك كلًا منهما، وأي ضوابط {lat}Odoo{/lat} تُراقب، وكيف تبني المراجعة الداخلية على المراقبة.',
    keywords: [
      'المراقبة المستمرة للضوابط',
      'المراجعة المستمرة',
      'التدقيق المستمر',
      'المراقبة المستمرة في أودو',
      'دليل معهد المراجعين الداخليين للمراجعة المستمرة',
      'اختبار الضوابط آليا في نظام تخطيط الموارد'
    ],
    about: ['المراقبة المستمرة للضوابط', 'المراجعة المستمرة', 'دليل الممارسة العالمي للمراجعة والمراقبة المستمرة {lat}(IIA){/lat}', 'محاسبة {lat}Odoo{/lat}', 'المراجعة الداخلية'],
    answer: 'المراقبة المستمرة للضوابط عملية إدارية: يتحقق خطا الدفاع الأول والثاني بصورة روتينية، وغالبًا بقواعد آلية، من أن ضوابطهما تعمل. أما المراجعة المستمرة فتقييم مستمر للمخاطر والضوابط تجريه المراجعة الداخلية بالاستعانة بالتقنية، لتقدم تأكيدًا مستقلًا لمجلس الإدارة. وعلى {lat}Odoo{/lat} يمكن أن تقرأ كلتاهما البيانات نفسها، لكنهما تحتاجان مالكًا مختلفًا ومتابعة مختلفة، ويحتاج المراجع إلى صلاحية قراءة فقط.',
    takeaways: [
      'يصف دليل معهد المراجعين الداخليين، في طبعته الثالثة (سبتمبر {lat}2025{/lat})، المراجعة المستمرة بأنها تقييم مستمر للمخاطر والضوابط تجريه المراجعة الداخلية بالتقنية، والمراقبة المستمرة بأنها عملية إدارية.',
      'الملكية هي الفرق الجوهري: الإدارة تصلح ما تكشفه المراقبة، والمراجعة الداخلية تقيّم هل تعمل المراقبة والضوابط وترفع تقاريرها باستقلال.',
      'التنسيق بينهما يمنع تكرار القواعد ويتيح للمراجعة الداخلية الاعتماد على مراقبة جيدة بدل إعادة بنائها.',
      'أنفع أدوات المراقبة على {lat}Odoo{/lat} تغطي القيود اليومية، وتغييرات البيانات الأساسية، ومطابقة المشتريات والمدفوعات، وحدود الائتمان، والتسوية البنكية، والضرائب، والصلاحيات.',
      'يجب أن يكون اتصال المراجعة للقراءة فقط، حتى لا تستطيع الجهة التي تختبر الدفتر تغييره.'
    ],
    body: [
      { p: 'تقول شركات كثيرة إنها تريد «مراجعة مستمرة» بينما ما تحتاجه أولًا هو المراقبة المستمرة، وتُعرض لوحات مراقبة كثيرة على مجالس الإدارة كأنها تأكيد. الأمران مترابطان ويجب التنسيق بينهما، لكنهما يجيبان عن أسئلة مختلفة لجهات مختلفة. يشرح هذا المقال الفرق بينهما، ومن يملك كلًا منهما، وأي الضوابط تُراقب على {lat}Odoo{/lat}، وكيف تبني المراجعة الداخلية على المراقبة، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما الفرق بين المراقبة المستمرة والمراجعة المستمرة؟' },
      { p: 'نشر معهد المراجعين الداخليين {lat}(IIA){/lat} إرشادات في هذا الموضوع منذ سنوات، وحل دليل الممارسة العالمي «المراجعة والمراقبة المستمرة» في طبعته الثالثة الصادرة في سبتمبر {lat}2025{/lat} محل طبعة {lat}2015{/lat}. ووفق صياغة المعهد، المراجعة المستمرة تقييم مستمر للمخاطر والضوابط تجريه المراجعة الداخلية بالاستعانة بالتقنية، يمكّنها من تقديم تأكيد مستمر لمجلس الإدارة والإدارة العليا. أما المراقبة المستمرة فعملية إدارية مستمرة لمراجعة فعالية تشغيل الضوابط، وقد نسبتها الطبعة السابقة إلى خطي الدفاع الأول والثاني.' },
      { table: {
        caption: 'المراقبة المستمرة للضوابط مقابل المراجعة المستمرة',
        head: ['الجانب', 'المراقبة المستمرة للضوابط', 'المراجعة المستمرة'],
        rows: [
          ['المالك', 'الإدارة: أصحاب الدورات ووظائف الرقابة (الخطان الأول والثاني)', 'المراجعة الداخلية (الخط الثالث)'],
          ['السؤال الذي تجيب عنه', 'هل يعمل هذا الضابط اليوم، وما الذي يجب إصلاحه؟', 'هل يستطيع المجلس الاعتماد على الضوابط وعلى مراقبة الإدارة؟'],
          ['المخرج المعتاد', 'تنبيهات وقوائم استثناءات للتصرف', 'تقارير تأكيد، ودرجات خطر، وملاحظات بأدلتها'],
          ['من يصلح الاستثناءات', 'صاحب الدورة', 'ليست المراجعة الداخلية؛ فهي ترفع التقارير وتتابع'],
          ['التكرار', 'يوميًا أو مع كل معاملة', 'مستمر، مع تقارير دورية للمجلس أو لجنة المراجعة'],
          ['الاستقلال', 'غير مستقلة عن الدورة', 'مستقلة عن الإدارة'],
          ['الوصول إلى النظام', 'ضمن النظام التشغيلي والأدوار', 'قراءة فقط، حتى لا يغير المختبِر ما يختبره']
        ]
      } },
      { quote: 'المراقبة تخبر الإدارة بما يجب إصلاحه، والمراجعة تخبر المجلس هل يستطيع الاعتماد على الإدارة في مواصلة الإصلاح.' },
      { h2: 'لماذا يهم هذا التمييز؟' },
      { p: 'لأن الخلط يضعف الاثنين. فإن أدارت المراجعة الداخلية قائمة الاستثناءات اليومية وطاردت الإصلاحات، صارت جزءًا من الضابط الذي يُفترض أن تقيّمه، وتضرر استقلالها. وإن عُرضت لوحة مراقبة الإدارة على لجنة المراجعة بوصفها تأكيدًا، فإن اللجنة تسمع من أصحاب الضوابط التي يجري الحكم عليها. ويقدم دليل المعهد النقطة البناءة: دمج المراجعة المستمرة مع مراقبة الإدارة يرفع الكفاءة، لأن المراجعة الداخلية تستطيع تقييم المراقبة المصممة جيدًا والاستفادة منها بدل تكرارها.' },
      { h2: 'أي الضوابط تُراقب على {lat}Odoo{/lat}؟' },
      { p: 'ابدأ بالضوابط التي يكون فشلها مكلفًا والتي يحتفظ {lat}Odoo{/lat} ببياناتها أصلًا. هذه القائمة هي مجموعة البداية العملية التي نستخدمها، وكل سطر قاعدة تعمل على كل المعاملات لا على عينة.' },
      { table: {
        caption: 'مجموعة بداية لأدوات المراقبة المستمرة على {lat}Odoo{/lat}',
        head: ['المجال', 'أداة المراقبة', 'مالك الإصلاح'],
        rows: [
          ['القيود اليومية', 'قيود يدوية على الإيرادات أو العملاء أو البنك أو الضرائب؛ قيود أنشأها ورحّلها المستخدم نفسه؛ ترحيل في فترات مقفلة', 'رئيس الحسابات'],
          ['البيانات الأساسية', 'تغيير الحسابات البنكية للموردين؛ موردون جدد دون اعتماد؛ شركاء مكررون', 'المشتريات والمالية'],
          ['من الشراء إلى الدفع', 'فواتير مدفوعة دون مطابقة أمر الشراء والاستلام؛ فروق سعر أو كمية فوق الحد المسموح', 'المشتريات'],
          ['من البيع إلى التحصيل', 'مبيعات تتجاوز حد الائتمان؛ إشعارات دائنة دون اعتماد؛ مديونيات متأخرة لكل عميل', 'مالية المبيعات'],
          ['البنك والنقدية', 'بنود بنكية غير مسواة أقدم من عدد أيام محدد', 'الخزينة'],
          ['الضرائب', 'فواتير لم تقبلها منظومة الفوترة الإلكترونية؛ فروق ضريبية بين الفاتورة والقيد', 'الضرائب'],
          ['الصلاحيات', 'مستخدمون بصلاحيات متعارضة، وحسابات مشتركة، ومستخدمون خاملون بصلاحيات نشطة', 'تقنية المعلومات والمالية']
        ]
      } },
      { p: 'ويستند عدد من هذه الأدوات إلى ضوابط الفصل بين المهام والمطابقة المشروحة في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]] و[[blog/three-way-match-purchase-controls/|ضوابط المطابقة الثلاثية في المشتريات]]، وقواعد القيود اليومية مفصلة في [[blog/journal-entry-testing-checklist/|قائمة فحص اختبار القيود اليومية]].' },
      { h2: 'كيف تبني الإدارة المراقبة؟' },
      { ol: [
        'اختر عددًا قليلًا من أدوات المراقبة عالية القيمة أولًا؛ فالقائمة الطويلة من التنبيهات المزعجة تُتجاهل خلال أسابيع.',
        'حدد لكل أداة مالكًا ووقتًا للاستجابة، وسجل الاستجابة في النظام لا في البريد.',
        'اضبط الحدود بحيث يحتاج معظم التنبيهات إلى تصرف، وتابع نسبة التنبيهات الخاطئة.',
        'ارفع تقريرًا شهريًا: عدد الاستثناءات، ووقت المعالجة، والتكرار.',
        'راجع القواعد عند تغير الدورة أو إعدادات {lat}Odoo{/lat}، كما بعد الترقية.'
      ] },
      { h2: 'كيف تبني المراجعة الداخلية المراجعة المستمرة فوق ذلك؟' },
      { p: 'تؤدي المراجعة الداخلية ثلاثة أمور لا تستطيع المراقبة أداءها لنفسها: تقيّم هل أدوات المراقبة مصممة جيدًا ومكتملة، وتختبر هل تُعالج الاستثناءات فعلًا لا أنها تُغلق فقط، وتشغل تحليلاتها المستقلة على المجتمع كاملًا بما في ذلك المجالات التي لا تراقبها الإدارة. وتعرض الطبعة الثالثة من دليل المعهد خطوات تطبيق تبدأ بوضع استراتيجية للمراجعة المستمرة، ثم تحديد التقنية والحصول على البيانات للاستخدام الروتيني، وبناء مؤشرات للتقييم المستمر للمخاطر والضوابط، ثم رفع التقارير وإدارة النتائج.' },
      { ul: [
        'اتفق على الوصول إلى البيانات: اتصال قراءة فقط بـ{lat}Odoo{/lat}، توافق عليه تقنية المعلومات ويُوثق.',
        'ارسم خريطة لأدوات مراقبة الإدارة وحدد ما تستطيع المراجعة الداخلية الاعتماد عليه بعد الاختبار.',
        'ابنِ اختبارات مستقلة للفجوات، بدءًا بتجاوز الإدارة للضوابط والصلاحيات.',
        'قيّم الخطر لكل دورة وارفع الاتجاهات إلى لجنة المراجعة، لا أعداد التنبيهات الخام.',
        'تابع التكرار: عودة الاستثناء نفسه بعد «إصلاحه» ملاحظة عن الضابط لا عن المعاملة.'
      ] },
      { p: 'والجانب الفني لربط طبقة ذكاء اصطناعي أو منصة مراجعة بـ{lat}Odoo{/lat} بأمان، ولماذا يجب أن يكون الاتصال للقراءة فقط، مشروح في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} للمراجعة المستمرة]]. ولمقارنة المراجعة المستمرة بالدورة السنوية التقليدية اقرأ [[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة مقابل المراجعة التقليدية]].' },
      { h2: 'كيف تعرف أن المراقبة تعمل؟' },
      { p: 'قِس الاستجابة لا القواعد. يعمل برنامج المراقبة حين تُعالج الاستثناءات خلال الوقت المتفق عليه، وحين يتوقف الاستثناء نفسه عن التكرار بعد إصلاح سببه الجذري، وحين ينخفض عدد التنبيهات التي لا تحتاج إلى تصرف مع ضبط الحدود. وتستطيع المراجعة الداخلية اختبار هذه المقاييس مباشرة: تختار استثناءات معالجة وتفحص دليل الإصلاح، وتقارن نسب التكرار بين الفترات، وتتأكد أن لكل أداة مراقبة مالكًا نشطًا. واللوحة التي تُظهر أضواء خضراء كثيرة دون سجل لاستثناءات عولجت فعلًا علامة تحذير لا مصدر اطمئنان. وفي الشركات التي تعمل على أكثر من فرع أو شركة داخل {lat}Odoo{/lat}، قارن هذه المقاييس بين الوحدات، فالفروق بينها غالبًا ما تدل على المكان الذي يحتاج إلى تدريب أو إلى إعادة ضبط الصلاحيات.' },
      { h2: 'هل تحل المراجعة المستمرة محل المراجعة الخارجية؟' },
      { p: 'لا. المراجعة المستمرة تأكيد داخلي للمجلس والإدارة، أما المراجع الخارجي فيصدر رأيًا مستقلًا في القوائم المالية وفق معايير المراجعة ويقرر العمل الذي يتطلبه. والمراجعة المستمرة الجيدة تعني عادة مفاجآت أقل في نهاية السنة، وقد ينظر المراجع الخارجي في عمل المراجعة الداخلية وفق المعايير المطبقة، لكن المراجعة الخارجية تبقى تكليفًا مستقلًا. والفرق مشروح في [[blog/internal-audit-vs-external-audit/|المراجعة الداخلية والمراجعة الخارجية]].' },
      { h2: 'ما الأخطاء الشائعة؟' },
      { ul: [
        'شراء أداة مراقبة وتسميتها مراجعة داخلية.',
        'السماح لاتصال المراجعة بالكتابة في الدفتر، أو استخدام حساب مدير النظام لاستخراج البيانات.',
        'البدء بعشرات القواعد دون مالكين، فتتراكم التنبيهات دون رد.',
        'رفع أعداد التنبيهات إلى المجلس بدل الخطر والاتجاهات والمعالجة.',
        'وصف كل استثناء بأنه مشكلة؛ فمعظمها مؤشرات تحتاج إلى تفسير، وكثير منها له أسباب عادية.'
      ] },
      { h2: 'أين تقع منصة {lat}SEG{/lat}؟' },
      { p: '{lat}SEG Audit{/lat} هو منتج المراجعة المستمرة في منصة {lat}MFT{/lat} للحوكمة {lat}Standard Enterprise Governance (SEG){/lat}. يقرأ دفاتر {lat}Odoo{/lat} للقراءة فقط، ويفحص مجتمع القيود كاملًا لا عينة منه عبر أكثر من {lat}40{/lat} محور مراجعة، ويحفظ كل ملاحظة في السجل مع دليلها ودرجة خطورتها. يصوغ الذكاء الاصطناعي تفسير كل ملاحظة والإصلاح المقترح، ويعتمده مراجع من {lat}MFT{/lat} قبل أن يصل إلى العميل، ولا يُعلَّم الإصلاح كمُتحقَّق إلا بمراجع مسمّى، وتُربط الملاحظات المتكررة بما سبقها. وهو أداة مراجعة داخلية وتأكيد؛ فلا توقع {lat}MFT{/lat} تقارير المراجعة القانونية. ويمكنك البدء بفحص مجاني لميزان المراجعة على المنصة.' }
    ],
    faq: [
      { q: 'هل المراقبة المستمرة للضوابط هي المراجعة المستمرة نفسها؟', a: 'لا. المراقبة عملية إدارية تفحص الضوابط بصورة روتينية وتقود الإصلاح، والمراجعة المستمرة تقييم مستمر ومستقل للمخاطر والضوابط تجريه المراجعة الداخلية للمجلس. يجب التنسيق بينهما مع فصل الملكية.' },
      { q: 'من يملك قائمة الاستثناءات؟', a: 'صاحب الدورة في الإدارة. وعلى المراجعة الداخلية أن تقيّم هل تُعالج الاستثناءات بشكل سليم وترفع تقريرًا بذلك، لا أن تعالجها بنفسها، حفاظًا على استقلالها.' },
      { q: 'هل تستطيع الشركة الصغيرة تطبيق الاثنين؟', a: 'نعم، على نطاق أصغر. تستطيع الإدارة تشغيل عدد قليل من أدوات المراقبة في {lat}Odoo{/lat} ضمن الإقفال الشهري، وتراجعها وظيفة مراجعة داخلية مُسندة دوريًا وتشغل اختبارات مستقلة على المجتمع كاملًا.' },
      { q: 'لماذا يجب أن يكون اتصال المراجعة بـ{lat}Odoo{/lat} للقراءة فقط؟', a: 'لأن الجهة التي تختبر الدفتر يجب ألا تستطيع تغييره. فالاتصال الذي يملك صلاحية الكتابة يكسر الفصل بين المهام الذي يُفترض أن تختبره المراجعة.' },
      { q: 'هل تخفض المراجعة المستمرة أتعاب المراجعة الخارجية؟', a: 'قد تقلل المشكلات التي يجدها المراجع الخارجي وقد تدعم الاعتماد على الضوابط، لكن المراجع الخارجي يقرر عمله بنفسه. عامل انخفاض جهد المراجعة بوصفه فائدة محتملة لا وعدًا.' }
    ],
    sources: [
      { label: 'معهد المراجعين الداخليين، دليل الممارسة العالمي: المراجعة والمراقبة المستمرة، الطبعة الثالثة', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/gtags/continuous-auditing-and-monitoring' },
      { label: 'معهد المراجعين الداخليين، دليل {lat}GTAG{/lat}: المراجعة المستمرة وتنسيقها مع المراقبة المستمرة، الطبعة الثانية', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/gtags/gtag-continuous-auditing-coordinating-continuous-auditing-and-monitoring-to-provide-continuous-assurance-2nd-edition' },
      { label: '{lat}Odoo{/lat}، إقفال نهاية السنة وتواريخ الإقفال (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
    ]
  }
};
