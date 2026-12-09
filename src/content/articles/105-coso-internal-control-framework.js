// 105. COSO internal control framework for mid-size companies: the 5 components, the 17 principles, and a practical rollout for Egyptian and Saudi companies
module.exports = {
  en: {
    slug: 'coso-internal-control-framework',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing five stacked layers of control, from culture at the base to monitoring at the top, with one principle on the risk layer highlighted in cyan.' },
    date: '2026-12-09',
    title: 'COSO internal control framework: the 5 components, the 17 principles and a practical rollout for mid-size companies',
    metaTitle: 'COSO Internal Control Framework: 5 Components, 17 Principles',
    dek: 'COSO is the framework auditors, boards and regulators reach for when they ask whether a company’s controls work. Here are its five components and seventeen principles in plain language, and a rollout plan sized for a mid-size company in Egypt or Saudi Arabia.',
    description: 'COSO internal control framework explained: the 5 components, the 17 principles, and a practical rollout plan for mid-size companies in Egypt and Saudi Arabia.',
    keywords: [
      'COSO internal control framework',
      'COSO 5 components of internal control',
      'COSO 17 principles',
      'COSO framework implementation',
      'internal control system for mid-size companies',
      'COSO 2013 internal control integrated framework',
      'COSO vs COSO ERM'
    ],
    about: ['COSO Internal Control: Integrated Framework (2013)', 'Internal control', 'Control environment', 'Risk assessment', 'Internal audit'],
    answer: 'The COSO internal control framework (Internal Control, Integrated Framework, 2013) defines internal control as a process run by the board, management and staff to give reasonable assurance on operations, reporting and compliance objectives. It has five components, control environment, risk assessment, control activities, information and communication, and monitoring, supported by seventeen principles that must all be present and functioning.',
    takeaways: [
      'COSO 2013 replaced the 1992 framework, which COSO treated as superseded after 15 December 2014.',
      'Five components and seventeen principles: an effective system needs every principle present and functioning, and the components working together.',
      'COSO is a framework, not a checklist: the principles say what must be true, and each company chooses the controls that make it true.',
      'A mid-size company can apply COSO in phases: governance and risk first, key controls second, monitoring third.',
      'COSO ERM (2017) is a separate framework for enterprise risk management; the two work together but are not the same.'
    ],
    body: [
      { p: 'When an external auditor writes a management letter, when a bank asks about controls before a facility, or when an audit committee asks whether the numbers can be trusted, the question behind all of them is the same: does this company have an internal control system that works? The COSO internal control framework is the most common way to answer it. It gives a shared vocabulary, a structure for finding gaps and a way to explain controls to people who were not in the room when they were designed.' },
      { p: 'This article explains the five components and the seventeen principles in plain language, and then sets out a rollout plan for a mid-size company in Egypt or Saudi Arabia: a business with a finance team, an ERP and a board, but no large compliance department.' },
      { h2: 'What is the COSO internal control framework?' },
      { p: 'COSO is the Committee of Sponsoring Organizations of the Treadway Commission, a joint initiative of professional bodies including the IIA. Its Internal Control, Integrated Framework was first published in 1992 and revised and reissued in May 2013; COSO states that the 1992 version was superseded by the 2013 framework on 15 December 2014.' },
      { p: 'The framework defines internal control as a process, carried out by the board, management and other personnel, designed to provide reasonable assurance about the achievement of objectives in three categories: operations, reporting and compliance. Three words in that definition matter. Process: control is something people do continuously, not a binder. Reasonable: no system gives absolute assurance. Objectives: controls exist to achieve something, so you start from what the company is trying to achieve, not from a list of controls.' },
      { h2: 'What are the 5 components of COSO?' },
      { table: {
        caption: 'The five components of the COSO internal control framework',
        head: ['Component', 'What it means', 'What it looks like in a mid-size company'],
        rows: [
          ['Control environment', 'The standards, structures and culture that set the tone for control', 'A code of conduct, a board or audit committee that meets and asks questions, a clear organisation chart and a delegation of authority'],
          ['Risk assessment', 'Identifying and analysing risks to objectives, including fraud risk and change', 'A risk register reviewed by management and the board at least yearly'],
          ['Control activities', 'The actions, set by policies and procedures, that reduce risks to an acceptable level', 'Approvals, reconciliations, segregation of duties, system access and ERP controls'],
          ['Information and communication', 'Producing and sharing quality information inside and outside the company', 'Reliable ERP data, a monthly reporting pack, a whistleblowing channel'],
          ['Monitoring activities', 'Checking that controls are present and working, and fixing deficiencies', 'Management reviews, internal audit, continuous monitoring and tracking of findings to closure']
        ]
      } },
      { p: 'The components are not a sequence. A weak control environment undermines strong control activities: the best approval workflow fails if the general manager can override it without anyone asking why.' },
      { h2: 'What are the 17 principles of COSO?' },
      { p: 'The seventeen principles sit under the five components. COSO 2013 requires each relevant principle to be present and functioning for the system to be effective. Each principle is supported by points of focus, which help design and assess controls but are not mandatory requirements.' },
      { table: {
        caption: 'The 17 COSO principles grouped by component (paraphrased)',
        head: ['No.', 'Component', 'Principle'],
        rows: [
          ['1', 'Control environment', 'Demonstrates commitment to integrity and ethical values'],
          ['2', 'Control environment', 'The board is independent of management and oversees internal control'],
          ['3', 'Control environment', 'Management establishes structures, reporting lines, and appropriate authorities and responsibilities'],
          ['4', 'Control environment', 'Demonstrates commitment to attract, develop and retain competent people'],
          ['5', 'Control environment', 'Holds individuals accountable for their internal control responsibilities'],
          ['6', 'Risk assessment', 'Specifies objectives clearly enough to identify and assess risks'],
          ['7', 'Risk assessment', 'Identifies and analyses risks to the achievement of objectives'],
          ['8', 'Risk assessment', 'Considers the potential for fraud'],
          ['9', 'Risk assessment', 'Identifies and assesses changes that could significantly affect internal control'],
          ['10', 'Control activities', 'Selects and develops control activities that mitigate risks'],
          ['11', 'Control activities', 'Selects and develops general controls over technology'],
          ['12', 'Control activities', 'Deploys control activities through policies and procedures'],
          ['13', 'Information and communication', 'Obtains or generates and uses relevant, quality information'],
          ['14', 'Information and communication', 'Communicates internal control information internally'],
          ['15', 'Information and communication', 'Communicates with external parties'],
          ['16', 'Monitoring activities', 'Performs ongoing and/or separate evaluations'],
          ['17', 'Monitoring activities', 'Evaluates and communicates deficiencies in a timely manner for corrective action']
        ]
      } },
      { p: 'Three principles are where mid-size companies in our region most often fall short. Principle 3 (authorities and responsibilities), because the delegation of authority exists on paper but not in the ERP; see our guide to the [[blog/delegation-of-authority-matrix/|delegation of authority matrix]]. Principle 8 (fraud risk), because nobody has asked how a payment could be diverted or revenue overstated. And principle 11 (technology controls), because ERP access was set up at go-live and never reviewed, which our article on [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] covers in practice.' },
      { h2: 'Is COSO mandatory in Egypt and Saudi Arabia?' },
      { p: 'COSO itself is a voluntary framework issued by a private body. What regulators require is an internal control system and oversight of it; COSO is the most widely used way to design and assess one. In Saudi Arabia, the CMA Corporate Governance Regulations for listed companies include provisions on the internal control system and a chapter on the risk management committee, and the audit committee oversees internal control and internal audit. In Egypt, listed companies must form an audit committee under the EGX listing rules issued by the FRA, and that committee’s remit covers internal control. The details for each are in our [[blog/audit-committee-charter-template/|audit committee charter template]].' },
      { p: 'For unlisted companies, nobody will fine you for not citing COSO. But external auditors assess internal control as part of their risk assessment under the auditing standards, banks ask about it, and investors in a sale or listing process review it. Using COSO’s structure makes those conversations shorter.' },
      { h2: 'How do you implement COSO in a mid-size company?' },
      { p: 'Do not start by documenting every process. Start from objectives and risks, and build the minimum set of controls that addresses them. The phased plan below is the one we use with mid-size companies; the timing depends on the size of the company and the state of its ERP.' },
      { h3: 'Phase 1: governance and risk' },
      { ul: [
        'Agree the objectives that matter: reliable monthly and annual financial statements, tax compliance, protection of cash and inventory, and the operating targets the board tracks.',
        'Approve or refresh the code of conduct, the organisation chart and the delegation of authority (principles 1 to 5).',
        'Build a first risk register with owners, covering fraud risk and recent changes such as a new ERP or a new market (principles 6 to 9); our [[blog/risk-register/|risk register guide]] gives a template structure.',
        'Decide who oversees: the board, an audit committee, or an owner-led committee with at least one independent voice.'
      ] },
      { h3: 'Phase 2: key controls in the main cycles' },
      { ul: [
        'For each significant risk, name one or two key controls, their owner, frequency and evidence. Focus on procure to pay, order to cash, payroll, inventory, cash and bank, and the close.',
        'Configure the controls in the ERP where possible: approvals, three-way match, lock dates, access rights (principles 10 to 12).',
        'Write short procedures that refer to the controls, not long manuals nobody reads.',
        'Set up the monthly reporting pack and the channels for staff to raise concerns (principles 13 to 15).'
      ] },
      { h3: 'Phase 3: monitoring and improvement' },
      { ul: [
        'Have management sign off key controls each month, with evidence.',
        'Give internal audit a risk-based plan that tests key controls during the year; the options for staffing it are compared in [[blog/internal-audit-in-house-outsourced-cosourced/|in-house, outsourced or co-sourced internal audit]].',
        'Track every deficiency to closure with an owner and a date, and report status to the audit committee (principles 16 and 17).',
        'Add continuous monitoring of ERP data for the controls that are easiest to test automatically.'
      ] },
      { quote: 'COSO does not ask how many controls you have. It asks whether each principle is true in your company, and whether you can show it.' },
      { h2: 'How do you assess whether your controls meet the COSO principles?' },
      { p: 'Use the principles as a gap assessment. For each of the seventeen, write what would have to be true in your company, what evidence exists today, and what is missing. Rate each principle as present and functioning, present with deficiencies, or not present. A deficiency in one principle can sometimes be compensated by strength elsewhere, but COSO does not allow a major deficiency in any component to be offset this way; when a principle is missing entirely, the system is not effective until it is fixed.' },
      { p: 'Keep the language neutral. A gap is a control weakness that needs a decision: fix it, accept the risk with board approval, or compensate with another control. It is not evidence that anything has gone wrong.' },
      { h2: 'What is the difference between COSO internal control and COSO ERM?' },
      { p: 'COSO publishes two main frameworks. The internal control framework (2013) is about the controls that give reasonable assurance on objectives. COSO’s Enterprise Risk Management: Integrating with Strategy and Performance (2017) is about how risk is considered in setting strategy and managing performance; it has five components and twenty principles of its own. The two complement each other: ERM decides which risks the company takes and why, and internal control makes sure the agreed responses are carried out. A mid-size company usually starts with internal control and adopts ERM ideas as the board matures.' },
      { h2: 'What are the most common COSO implementation mistakes?' },
      { ul: [
        'Documenting processes in detail before agreeing the risks, so effort goes to low-risk areas.',
        'Treating points of focus as a mandatory checklist and ticking boxes instead of judging whether a principle is met.',
        'Ignoring the control environment because it is hard to test, when it is where most failures start.',
        'Controls that exist only in a manual and not in the ERP, or ERP settings that nobody reconciles to the approved policy.',
        'No monitoring: controls designed once and never tested again.'
      ] },
      { p: 'MFT’s [[services/internal-audit/|internal audit team]] runs COSO gap assessments, designs key controls and tests them during the year for companies in Egypt and Saudi Arabia; we support the company’s own control system and do not sign statutory audit opinions. Templates for related documents are on our [[tools/templates/|free templates]] page.' },
      { p: 'This article is general information as of 9 December 2026. Regulatory requirements for listed and regulated companies change; confirm the current CMA and FRA texts before relying on them.' }
    ],
    faq: [
      { q: 'What are the five components of COSO?', a: 'Control environment, risk assessment, control activities, information and communication, and monitoring activities. They work together: weakness in one, especially the control environment, can undermine the others.' },
      { q: 'How many principles are in the COSO framework?', a: 'The 2013 internal control framework has seventeen principles spread across the five components: five in the control environment, four in risk assessment, three in control activities, three in information and communication, and two in monitoring.' },
      { q: 'Is COSO only for listed companies?', a: 'No. COSO states that the framework can be applied by organisations of any size and type. Smaller companies apply the same principles with simpler controls, more reliance on management review and fewer formal documents.' },
      { q: 'What is the difference between COSO and ISO 31000?', a: 'COSO’s internal control framework is about designing and assessing internal control. ISO 31000 gives guidelines for risk management and, as ISO states, is not intended for certification. Many companies use ISO 31000 or COSO ERM for risk management and COSO 2013 for internal control.' },
      { q: 'How long does a COSO implementation take?', a: 'It depends on the size of the company, the number of processes in scope and the state of the ERP. The useful approach is phased: governance and risk first, then key controls in the main cycles, then monitoring, rather than a single large documentation project.' },
      { q: 'Does COSO apply to sustainability reporting?', a: 'Yes. In March 2023 COSO published supplemental guidance, Achieving Effective Internal Control over Sustainability Reporting, which applies the same five components and seventeen principles to sustainability information.' }
    ],
    sources: [
      { label: 'COSO, Internal Control: Integrated Framework (guidance page)', url: 'https://www.coso.org/guidance-on-ic' },
      { label: 'COSO, Internal Control (overview and supersession of the 1992 framework)', url: 'https://www.coso.org/internal-control' },
      { label: 'KPMG Canada, The COSO 2013 framework: summary of components and principles', url: 'https://assets.kpmg.com/content/dam/kpmg/ca/pdf/2017/04/ca-part-1-appendix-a-the-coso-2013-framework-summary.pdf' },
      { label: 'COSO, Enterprise Risk Management: Integrating with Strategy and Performance (executive summary)', url: 'https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf' },
      { label: 'The IIA, press release: COSO releases supplemental guidance on internal control over sustainability reporting (March 2023)', url: 'https://www.theiia.org/en/content/communications/press-releases/2023/march/coso-releases-new-supplemental-guidance-on-achieving-effective-internal-control-over-sustainability-reporting-icsr/' },
      { label: 'Capital Market Authority, Corporate Governance Regulations', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: 'ISO, ISO 31000 family: Risk management', url: 'https://www.iso.org/standards/popular/iso-31000-family' }
    ]
  },
  ar: {
    slug: 'coso-internal-control-framework',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خمس طبقات متراكبة للرقابة، من الثقافة في القاعدة إلى المتابعة في القمة، مع مبدأ واحد في طبقة المخاطر مميز باللون السماوي.' },
    date: '2026-12-09',
    title: 'إطار {lat}COSO{/lat} للرقابة الداخلية: المكونات الخمسة والمبادئ السبعة عشر وخطة تطبيق عملية للشركات المتوسطة',
    metaTitle: 'إطار {lat}COSO{/lat} للرقابة الداخلية: المكونات والمبادئ',
    dek: 'إطار {lat}COSO{/lat} هو المرجع الذي يلجأ إليه المراجعون ومجالس الإدارة والجهات الرقابية حين يسألون: هل تعمل ضوابط الشركة؟ نشرح هنا مكوناته الخمسة ومبادئه السبعة عشر بلغة مباشرة، مع خطة تطبيق تناسب شركة متوسطة في مصر أو السعودية.',
    description: 'إطار {lat}COSO{/lat} للرقابة الداخلية: المكونات الخمسة والمبادئ السبعة عشر، وخطة تطبيق عملية للشركات المتوسطة في مصر والسعودية، وأشيع أخطاء التطبيق.',
    keywords: [
      'إطار {lat}COSO{/lat} للرقابة الداخلية',
      'إطار كوزو',
      'مكونات الرقابة الداخلية الخمسة',
      'مبادئ {lat}COSO{/lat} السبعة عشر',
      'تطبيق نظام الرقابة الداخلية في الشركات',
      'تقييم نظام الرقابة الداخلية',
      'الفرق بين {lat}COSO{/lat} وإدارة المخاطر المؤسسية'
    ],
    about: ['إطار الرقابة الداخلية المتكامل الصادر عن {lat}COSO{/lat} ({lat}2013{/lat})', 'الرقابة الداخلية', 'بيئة الرقابة', 'تقييم المخاطر', 'المراجعة الداخلية'],
    answer: 'إطار {lat}COSO{/lat} للرقابة الداخلية (الإطار المتكامل للرقابة الداخلية، إصدار {lat}2013{/lat}) يعرّف الرقابة الداخلية بأنها عملية يؤديها المجلس والإدارة والعاملون لتوفير تأكيد معقول بشأن أهداف العمليات والتقارير والالتزام. ويتكون من خمسة مكونات: بيئة الرقابة، وتقييم المخاطر، وأنشطة الرقابة، والمعلومات والاتصال، وأنشطة المتابعة، تدعمها سبعة عشر مبدأً يجب أن تكون كلها قائمة وفاعلة.',
    takeaways: [
      'حل إطار {lat}2013{/lat} محل إطار {lat}1992{/lat}، الذي عدّته {lat}COSO{/lat} ملغى بعد {lat}15{/lat} ديسمبر {lat}2014{/lat}.',
      'خمسة مكونات وسبعة عشر مبدأً: النظام الفعال يحتاج إلى أن يكون كل مبدأ قائمًا وفاعلًا، وأن تعمل المكونات معًا.',
      'الإطار ليس قائمة تدقيق: المبادئ تحدد ما يجب أن يتحقق، والمنشأة تختار الضوابط التي تحققه.',
      'تستطيع الشركة المتوسطة تطبيقه على مراحل: الحوكمة والمخاطر أولًا، ثم الضوابط الرئيسية، ثم المتابعة.',
      'إطار إدارة المخاطر المؤسسية ({lat}COSO ERM{/lat}، {lat}2017{/lat}) إطار مستقل؛ يتكامل الإطاران لكنهما ليسا شيئًا واحدًا.'
    ],
    body: [
      { p: 'حين يكتب مراجع الحسابات خطاب الإدارة، أو يسأل البنك عن الضوابط قبل منح تسهيل، أو تسأل لجنة المراجعة هل يمكن الوثوق بالأرقام، فالسؤال الكامن وراءها واحد: هل لدى الشركة نظام رقابة داخلية يعمل فعلًا؟ وإطار {lat}COSO{/lat} هو أشيع طريقة للإجابة. فهو يوفر لغة مشتركة، وهيكلًا لاكتشاف الثغرات، وطريقة لشرح الضوابط لمن لم يحضر تصميمها.' },
      { p: 'يشرح هذا المقال المكونات الخمسة والمبادئ السبعة عشر بلغة مباشرة، ثم يعرض خطة تطبيق لشركة متوسطة في مصر أو السعودية: منشأة لديها إدارة مالية ونظام تخطيط موارد ومجلس إدارة، لكن دون إدارة التزام كبيرة.' },
      { h2: 'ما إطار {lat}COSO{/lat} للرقابة الداخلية؟' },
      { p: '{lat}COSO{/lat} اختصار للجنة المنظمات الراعية للجنة تريدواي، وهي مبادرة مشتركة لهيئات مهنية من بينها معهد المراجعين الداخليين. وقد صدر الإطار المتكامل للرقابة الداخلية أول مرة عام {lat}1992{/lat}، ثم نُقح وأُعيد إصداره في مايو {lat}2013{/lat}؛ وتذكر {lat}COSO{/lat} أن إصدار {lat}1992{/lat} حل محله إطار {lat}2013{/lat} اعتبارًا من {lat}15{/lat} ديسمبر {lat}2014{/lat}.' },
      { p: 'ويعرّف الإطار الرقابة الداخلية بأنها عملية يؤديها مجلس الإدارة والإدارة والعاملون الآخرون، مصممة لتوفير تأكيد معقول بشأن تحقيق الأهداف في ثلاث فئات: العمليات، والتقارير، والالتزام. وفي التعريف ثلاث كلمات مهمة. عملية: فالرقابة نشاط يمارسه الناس باستمرار، لا ملف على رف. معقول: فلا نظام يعطي تأكيدًا مطلقًا. الأهداف: فالضوابط وُجدت لتحقيق شيء، فتبدأ مما تسعى المنشأة إلى تحقيقه، لا من قائمة ضوابط.' },
      { h2: 'ما مكونات الرقابة الداخلية الخمسة في إطار كوزو؟' },
      { table: {
        caption: 'المكونات الخمسة لإطار {lat}COSO{/lat} للرقابة الداخلية',
        head: ['المكون', 'معناه', 'صورته في شركة متوسطة'],
        rows: [
          ['بيئة الرقابة', 'المعايير والهياكل والثقافة التي تحدد نبرة الرقابة', 'ميثاق سلوك، ومجلس أو لجنة مراجعة تجتمع وتسأل، وهيكل تنظيمي واضح، ومصفوفة صلاحيات'],
          ['تقييم المخاطر', 'تحديد المخاطر التي تهدد الأهداف وتحليلها، بما فيها مخاطر الاحتيال والتغيير', 'سجل مخاطر تراجعه الإدارة والمجلس مرة سنويًا على الأقل'],
          ['أنشطة الرقابة', 'الإجراءات التي تحددها السياسات لخفض المخاطر إلى مستوى مقبول', 'الاعتمادات، والتسويات، والفصل بين المهام، وصلاحيات الدخول، وضوابط النظام'],
          ['المعلومات والاتصال', 'إنتاج معلومات جيدة وتبادلها داخل المنشأة وخارجها', 'بيانات موثوقة في النظام، وحزمة تقارير شهرية، وقناة للإبلاغ عن المخالفات'],
          ['أنشطة المتابعة', 'التحقق من أن الضوابط قائمة وتعمل، ومعالجة أوجه القصور', 'مراجعات الإدارة، والمراجعة الداخلية، والمتابعة المستمرة، وتتبع الملاحظات حتى إغلاقها']
        ]
      } },
      { p: 'والمكونات ليست تسلسلًا زمنيًا. فبيئة رقابة ضعيفة تُفرغ أنشطة الرقابة القوية من مضمونها: أفضل مسار اعتماد يفشل إذا استطاع المدير العام تجاوزه دون أن يسأله أحد عن السبب.' },
      { h2: 'ما مبادئ {lat}COSO{/lat} السبعة عشر؟' },
      { p: 'تندرج المبادئ السبعة عشر تحت المكونات الخمسة. ويشترط إطار {lat}2013{/lat} أن يكون كل مبدأ ذي صلة قائمًا وفاعلًا ليكون النظام فعالًا. ويدعم كل مبدأ عدد من نقاط التركيز التي تساعد في تصميم الضوابط وتقييمها، لكنها ليست متطلبات إلزامية.' },
      { table: {
        caption: 'مبادئ {lat}COSO{/lat} السبعة عشر حسب المكون (بصياغة مبسطة)',
        head: ['الرقم', 'المكون', 'المبدأ'],
        rows: [
          ['{lat}1{/lat}', 'بيئة الرقابة', 'الالتزام بالنزاهة والقيم الأخلاقية'],
          ['{lat}2{/lat}', 'بيئة الرقابة', 'استقلال المجلس عن الإدارة وإشرافه على الرقابة الداخلية'],
          ['{lat}3{/lat}', 'بيئة الرقابة', 'تحديد الإدارة للهياكل وخطوط رفع التقارير والصلاحيات والمسؤوليات المناسبة'],
          ['{lat}4{/lat}', 'بيئة الرقابة', 'الالتزام باستقطاب الكفاءات وتطويرها والمحافظة عليها'],
          ['{lat}5{/lat}', 'بيئة الرقابة', 'مساءلة الأفراد عن مسؤولياتهم في الرقابة الداخلية'],
          ['{lat}6{/lat}', 'تقييم المخاطر', 'تحديد الأهداف بوضوح يكفي لتحديد المخاطر وتقييمها'],
          ['{lat}7{/lat}', 'تقييم المخاطر', 'تحديد المخاطر التي تهدد تحقيق الأهداف وتحليلها'],
          ['{lat}8{/lat}', 'تقييم المخاطر', 'مراعاة احتمال الاحتيال'],
          ['{lat}9{/lat}', 'تقييم المخاطر', 'تحديد التغييرات التي قد تؤثر جوهريًا في الرقابة الداخلية وتقييمها'],
          ['{lat}10{/lat}', 'أنشطة الرقابة', 'اختيار أنشطة رقابة تخفف المخاطر وتطويرها'],
          ['{lat}11{/lat}', 'أنشطة الرقابة', 'اختيار ضوابط عامة على التقنية وتطويرها'],
          ['{lat}12{/lat}', 'أنشطة الرقابة', 'تطبيق أنشطة الرقابة من خلال السياسات والإجراءات'],
          ['{lat}13{/lat}', 'المعلومات والاتصال', 'الحصول على معلومات ملائمة وجيدة أو إنتاجها واستخدامها'],
          ['{lat}14{/lat}', 'المعلومات والاتصال', 'إيصال معلومات الرقابة الداخلية داخل المنشأة'],
          ['{lat}15{/lat}', 'المعلومات والاتصال', 'التواصل مع الأطراف الخارجية'],
          ['{lat}16{/lat}', 'أنشطة المتابعة', 'إجراء تقييمات مستمرة أو منفصلة أو كليهما'],
          ['{lat}17{/lat}', 'أنشطة المتابعة', 'تقييم أوجه القصور وإبلاغها في الوقت المناسب لاتخاذ الإجراء التصحيحي']
        ]
      } },
      { p: 'وثلاثة مبادئ هي الأكثر تعثرًا في الشركات المتوسطة في منطقتنا. المبدأ الثالث (الصلاحيات والمسؤوليات)، لأن مصفوفة الصلاحيات موجودة على الورق لا في النظام؛ راجع دليلنا عن [[blog/delegation-of-authority-matrix/|مصفوفة الصلاحيات المالية]]. والمبدأ الثامن (مخاطر الاحتيال)، لأن أحدًا لم يسأل كيف يمكن تحويل دفعة أو تضخيم إيراد. والمبدأ الحادي عشر (ضوابط التقنية)، لأن صلاحيات النظام ضُبطت عند التشغيل ولم تُراجع بعده، وهو ما يعالجه عمليًا مقالنا عن [[blog/segregation-of-duties-odoo/|الفصل بين المهام في أودو]].' },
      { h2: 'هل تطبيق إطار {lat}COSO{/lat} إلزامي في مصر والسعودية؟' },
      { p: 'الإطار نفسه اختياري تصدره جهة غير حكومية. أما ما تشترطه الجهات الرقابية فهو وجود نظام رقابة داخلية والإشراف عليه، و{lat}COSO{/lat} أوسع الطرق استخدامًا لتصميمه وتقييمه. ففي السعودية تتضمن لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية للشركات المدرجة أحكامًا عن نظام الرقابة الداخلية وفصلًا عن لجنة إدارة المخاطر، وتشرف لجنة المراجعة على الرقابة الداخلية والمراجعة الداخلية (التدقيق الداخلي). وفي مصر تلتزم الشركات المقيدة بتشكيل لجنة مراجعة وفق قواعد القيد في البورصة الصادرة عن الهيئة العامة للرقابة المالية، ويشمل اختصاصها الرقابة الداخلية. والتفاصيل في [[blog/audit-committee-charter-template/|نموذج لائحة عمل لجنة المراجعة]].' },
      { p: 'أما الشركات غير المدرجة فلن يغرمها أحد لأنها لم تذكر {lat}COSO{/lat}. لكن مراجع الحسابات يقيّم الرقابة الداخلية ضمن تقييمه للمخاطر وفق معايير المراجعة، والبنوك تسأل عنها، والمستثمرون في صفقات البيع أو الطرح يفحصونها. واستخدام هيكل {lat}COSO{/lat} يختصر هذه النقاشات.' },
      { h2: 'كيف تطبق نظام الرقابة الداخلية وفق {lat}COSO{/lat} في شركة متوسطة؟' },
      { p: 'لا تبدأ بتوثيق كل العمليات. ابدأ بالأهداف والمخاطر، وابنِ الحد الأدنى من الضوابط الذي يعالجها. والخطة المرحلية الآتية هي التي نطبقها مع الشركات المتوسطة؛ ويتوقف توقيتها على حجم المنشأة وحالة نظامها المحاسبي.' },
      { h3: 'المرحلة الأولى: الحوكمة والمخاطر' },
      { ul: [
        'اتفق على الأهداف المهمة: قوائم مالية شهرية وسنوية موثوقة، والالتزام الضريبي، وحماية النقدية والمخزون، والمستهدفات التشغيلية التي يتابعها المجلس.',
        'اعتمد ميثاق السلوك والهيكل التنظيمي ومصفوفة الصلاحيات أو حدّثها (المبادئ من {lat}1{/lat} إلى {lat}5{/lat}).',
        'أعدّ سجل مخاطر أوليًا بملّاك المخاطر، يشمل مخاطر الاحتيال والتغييرات الأخيرة كنظام جديد أو سوق جديدة (المبادئ من {lat}6{/lat} إلى {lat}9{/lat})؛ ويقدم [[blog/risk-register/|دليلنا لإعداد سجل المخاطر]] هيكلًا نموذجيًا.',
        'حدد جهة الإشراف: المجلس، أو لجنة مراجعة، أو لجنة يقودها الملاك تضم صوتًا مستقلًا واحدًا على الأقل.'
      ] },
      { h3: 'المرحلة الثانية: الضوابط الرئيسية في الدورات الأساسية' },
      { ul: [
        'لكل خطر مهم سمِّ ضابطًا أو ضابطين رئيسيين، ومالك كل ضابط وتكراره ودليله. وركّز على دورة الشراء والسداد، والبيع والتحصيل، والرواتب، والمخزون، والنقدية والبنوك، والإقفال.',
        'اضبط الضوابط في النظام حيث أمكن: الاعتمادات، والمطابقة الثلاثية، وتواريخ الإقفال، وصلاحيات الدخول (المبادئ من {lat}10{/lat} إلى {lat}12{/lat}).',
        'اكتب إجراءات قصيرة تُحيل إلى الضوابط، لا أدلة مطولة لا يقرؤها أحد.',
        'أعدّ حزمة التقارير الشهرية وقنوات إبلاغ العاملين عن المخاوف (المبادئ من {lat}13{/lat} إلى {lat}15{/lat}).'
      ] },
      { h3: 'المرحلة الثالثة: المتابعة والتحسين' },
      { ul: [
        'اطلب من الإدارة اعتماد الضوابط الرئيسية شهريًا مع الدليل.',
        'امنح المراجعة الداخلية خطة مبنية على المخاطر تختبر الضوابط الرئيسية خلال السنة؛ وخيارات تشكيلها مقارنة في [[blog/internal-audit-in-house-outsourced-cosourced/|المراجعة الداخلية: فريق داخلي أم إسناد خارجي أم مشترك]].',
        'تتبع كل قصور حتى إغلاقه بمالك وتاريخ، وارفع حالته إلى لجنة المراجعة (المبدآن {lat}16{/lat} و{lat}17{/lat}).',
        'أضف متابعة مستمرة لبيانات النظام للضوابط الأسهل في الاختبار الآلي.'
      ] },
      { quote: 'لا يسألك {lat}COSO{/lat} كم ضابطًا لديك. يسألك هل كل مبدأ متحقق في منشأتك، وهل تستطيع إثباته.' },
      { h2: 'كيف تقيّم نظام الرقابة الداخلية مقابل مبادئ {lat}COSO{/lat}؟' },
      { p: 'استخدم المبادئ أداةً لتقييم الفجوات. لكل مبدأ من السبعة عشر، اكتب ما يجب أن يكون متحققًا في منشأتك، والدليل المتاح اليوم، وما ينقص. وصنّف كل مبدأ: قائم وفاعل، أو قائم مع أوجه قصور، أو غير قائم. وقد يعوض القصور في مبدأ ما قوةٌ في موضع آخر أحيانًا، لكن الإطار لا يسمح بتعويض القصور الجوهري في أي مكون بهذه الطريقة؛ وإذا غاب مبدأ كليًا فالنظام غير فعال حتى يُعالج.' },
      { p: 'والتزم لغة محايدة. فالفجوة ضعف رقابي يحتاج إلى قرار: معالجته، أو قبول الخطر بموافقة المجلس، أو تعويضه بضابط آخر. وهي ليست دليلًا على وقوع خطأ أو مخالفة.' },
      { h2: 'ما الفرق بين {lat}COSO{/lat} للرقابة الداخلية وإدارة المخاطر المؤسسية؟' },
      { p: 'تصدر {lat}COSO{/lat} إطارين رئيسيين. إطار الرقابة الداخلية ({lat}2013{/lat}) يتناول الضوابط التي توفر تأكيدًا معقولًا بشأن الأهداف. أما إطار إدارة المخاطر المؤسسية: التكامل مع الاستراتيجية والأداء ({lat}2017{/lat}) فيتناول كيفية مراعاة المخاطر عند وضع الاستراتيجية وإدارة الأداء، وله خمسة مكونات وعشرون مبدأً خاصة به. ويتكامل الإطاران: إدارة المخاطر المؤسسية تقرر أي المخاطر تتحملها المنشأة ولماذا، والرقابة الداخلية تضمن تنفيذ الاستجابات المتفق عليها. وعادة تبدأ الشركة المتوسطة بالرقابة الداخلية، ثم تتبنى أفكار إدارة المخاطر المؤسسية مع نضج المجلس.' },
      { h2: 'ما أشيع أخطاء تطبيق إطار {lat}COSO{/lat}؟' },
      { ul: [
        'توثيق العمليات تفصيلًا قبل الاتفاق على المخاطر، فيذهب الجهد إلى مناطق منخفضة المخاطر.',
        'معاملة نقاط التركيز كقائمة إلزامية ووضع علامات عليها بدلًا من الحكم هل تحقق المبدأ.',
        'إهمال بيئة الرقابة لأنها صعبة الاختبار، مع أنها منبع معظم الإخفاقات.',
        'ضوابط موجودة في الدليل لا في النظام، أو إعدادات في النظام لا يطابقها أحد مع السياسة المعتمدة.',
        'غياب المتابعة: ضوابط صُممت مرة ولم تُختبر بعدها.'
      ] },
      { p: 'يجري فريق [[services/internal-audit/|المراجعة الداخلية]] في {lat}MFT{/lat} تقييمات فجوات وفق {lat}COSO{/lat}، ويصمم الضوابط الرئيسية ويختبرها خلال السنة للشركات في مصر والسعودية؛ ونحن ندعم نظام الرقابة لدى المنشأة ولا نوقّع آراء المراجعة النظامية. وتجد نماذج لوثائق مرتبطة في صفحة [[tools/templates/|النماذج المجانية]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. ومتطلبات الشركات المدرجة والخاضعة للرقابة تتغير؛ فتحقق من النصوص السارية لدى هيئة السوق المالية والهيئة العامة للرقابة المالية قبل الاعتماد عليها.' }
    ],
    faq: [
      { q: 'ما المكونات الخمسة لإطار كوزو؟', a: 'بيئة الرقابة، وتقييم المخاطر، وأنشطة الرقابة، والمعلومات والاتصال، وأنشطة المتابعة. وهي تعمل معًا: ضعف أحدها، وخاصة بيئة الرقابة، قد يُضعف البقية.' },
      { q: 'كم عدد مبادئ إطار {lat}COSO{/lat}؟', a: 'يتضمن إطار الرقابة الداخلية لعام {lat}2013{/lat} سبعة عشر مبدأً موزعة على المكونات الخمسة: خمسة في بيئة الرقابة، وأربعة في تقييم المخاطر، وثلاثة في أنشطة الرقابة، وثلاثة في المعلومات والاتصال، واثنان في المتابعة.' },
      { q: 'هل إطار {lat}COSO{/lat} للشركات المدرجة فقط؟', a: 'لا. تذكر {lat}COSO{/lat} أن الإطار قابل للتطبيق في المنشآت بمختلف أحجامها وأنواعها. والشركات الأصغر تطبق المبادئ نفسها بضوابط أبسط، واعتماد أكبر على مراجعة الإدارة، ووثائق رسمية أقل.' },
      { q: 'ما الفرق بين {lat}COSO{/lat} ومعيار {lat}ISO 31000{/lat}؟', a: 'إطار {lat}COSO{/lat} للرقابة الداخلية يتناول تصميم الرقابة الداخلية وتقييمها. أما {lat}ISO 31000{/lat} فيقدم إرشادات لإدارة المخاطر، وتذكر {lat}ISO{/lat} أنه غير مخصص لمنح الشهادات. وكثير من الشركات تستخدم {lat}ISO 31000{/lat} أو {lat}COSO ERM{/lat} لإدارة المخاطر، و{lat}COSO 2013{/lat} للرقابة الداخلية.' },
      { q: 'كم يستغرق تطبيق إطار {lat}COSO{/lat}؟', a: 'يتوقف على حجم المنشأة وعدد العمليات المشمولة وحالة النظام المحاسبي. والنهج المفيد مرحلي: الحوكمة والمخاطر أولًا، ثم الضوابط الرئيسية في الدورات الأساسية، ثم المتابعة، بدلًا من مشروع توثيق واحد ضخم.' },
      { q: 'هل ينطبق إطار {lat}COSO{/lat} على تقارير الاستدامة؟', a: 'نعم. ففي مارس {lat}2023{/lat} أصدرت {lat}COSO{/lat} إرشادات تكميلية بعنوان تحقيق رقابة داخلية فعالة على تقارير الاستدامة، تطبق المكونات الخمسة والمبادئ السبعة عشر نفسها على معلومات الاستدامة.' }
    ],
    sources: [
      { label: '{lat}COSO{/lat}، الإطار المتكامل للرقابة الداخلية (صفحة الإرشادات)', url: 'https://www.coso.org/guidance-on-ic' },
      { label: '{lat}COSO{/lat}، الرقابة الداخلية (نظرة عامة وإحلال إطار {lat}2013{/lat} محل إطار {lat}1992{/lat})', url: 'https://www.coso.org/internal-control' },
      { label: '{lat}KPMG{/lat} كندا، ملخص إطار {lat}COSO 2013{/lat}: المكونات والمبادئ', url: 'https://assets.kpmg.com/content/dam/kpmg/ca/pdf/2017/04/ca-part-1-appendix-a-the-coso-2013-framework-summary.pdf' },
      { label: '{lat}COSO{/lat}، إدارة المخاطر المؤسسية: التكامل مع الاستراتيجية والأداء (الملخص التنفيذي)', url: 'https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf' },
      { label: 'معهد المراجعين الداخليين {lat}(IIA){/lat}، بيان صحفي: إرشادات {lat}COSO{/lat} التكميلية للرقابة الداخلية على تقارير الاستدامة (مارس {lat}2023{/lat})', url: 'https://www.theiia.org/en/content/communications/press-releases/2023/march/coso-releases-new-supplemental-guidance-on-achieving-effective-internal-control-over-sustainability-reporting-icsr/' },
      { label: 'هيئة السوق المالية، لائحة حوكمة الشركات', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: '{lat}ISO{/lat}، عائلة معايير {lat}ISO 31000{/lat}: إدارة المخاطر', url: 'https://www.iso.org/standards/popular/iso-31000-family' }
    ]
  }
};
