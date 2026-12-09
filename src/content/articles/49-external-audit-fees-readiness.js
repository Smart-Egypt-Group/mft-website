// 49. What drives the external audit fee and how readiness lowers it (no prices; a cost-driver model)
module.exports = {
  en: {
    slug: 'external-audit-fees-readiness',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing two audit lenses side by side, one over a process flow and one over the financial statements, with the evidence they share highlighted in cyan.' },
    date: '2026-03-31',
    updated: '2026-12-08',
    title: 'What drives the external audit fee, and how audit readiness lowers it',
    metaTitle: 'What Drives the External Audit Fee (and Lowers It)',
    dek: 'An audit fee is mostly time, and time depends on risk, complexity and the state of your books. This guide sets out the cost drivers, the scoping questions an auditor asks, how to read a fee proposal, and the readiness work that reduces hours without reducing quality.',
    description: 'What drives external audit fees: risk, complexity, controls, adjustments and timing; how to read a fee proposal; and readiness steps that cut audit hours.',
    keywords: [
      'external audit fee',
      'what drives audit fees',
      'how to reduce audit fees',
      'audit readiness checklist',
      'audit fee proposal',
      'prepared by client list audit'
    ],
    about: ['External audit fees', 'Audit readiness', 'IESBA Code of Ethics fee-related provisions', 'Audit planning', 'Year-end close'],
    answer: 'An external audit fee reflects the hours the auditor needs to reach an opinion, priced by the seniority of the people doing the work. The hours depend on size, complexity, risk, how far the auditor can rely on controls, the number of adjustments, the quality and timing of schedules, and the applicable standards. Readiness lowers the fee by removing rework, not by narrowing the audit.',
    takeaways: [
      'Most of an audit fee is time: hours by grade, driven by risk, complexity, controls and the quality of what the company provides.',
      'The biggest controllable drivers are late or unreconciled schedules, a high number of audit adjustments, weak access controls and undocumented estimates.',
      'Ethics rules limit how fees can be set: under the IESBA Code, the audit fee should not be influenced by non-audit services provided to the same client.',
      'A good fee proposal states scope, assumptions, the client’s deliverables and dates, and how delays or extra work are charged; read those lines first.',
      'Readiness reduces the hours an auditor needs without reducing the assurance they give; the opinion itself is always the auditor’s judgement.'
    ],
    body: [
      { p: 'Owners and CFOs often ask why two companies of similar revenue receive very different audit fees, or why this year’s fee went up when nothing seemed to change. The answer is almost always in the hours: how many the auditor needs, at what seniority, and why. This article explains what drives the external audit fee, the questions an auditor asks when scoping, how to read a fee proposal, and the readiness work that reduces hours. It contains no prices: fees depend on each engagement and each firm, and we do not publish ranges, as of 8 December 2026.' },
      { p: 'A note on roles first. The external auditor issues the opinion on the financial statements and decides what work that opinion needs. MFT does not sign statutory audit opinions; our role is on the company’s side, preparing books, controls, reconciliations and evidence. The difference is set out in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
      { h2: 'What is an audit fee made of?' },
      { p: 'An audit fee is, in most cases, an estimate of hours multiplied by rates for each grade of staff: partner, manager, senior and assistants, plus any specialists such as IT auditors or valuation experts, and expenses. Firms structure and present their proposals differently, but behind each proposal is a budget of hours by area. When the fee changes, it is because the expected hours changed, the mix of grades changed, or the rates changed.' },
      { p: 'The hours are set by what the auditor must do to obtain sufficient appropriate evidence under the applicable auditing standards. Standards change that work over time. In Egypt, new auditing standards replace the 2008 set from 1 January 2027 ([[blog/egypt-new-auditing-standards-2027/|what they mean for companies]]); internationally, the revised ISA 240 on fraud applies to audits of periods beginning on or after 15 December 2026 ([[blog/isa-240-revised-fraud-standard/|what it changes]]). Either can add work in the first year it applies.' },
      { h2: 'Which factors drive the hours?' },
      { p: 'The table below is a cost-driver model. It separates what the company cannot easily change from what it can, because readiness work should target the second group.' },
      { table: {
        caption: 'External audit fee: cost-driver model',
        head: ['Driver', 'Why it adds hours', 'Controllable by the company?'],
        rows: [
          ['Size and volume', 'More transactions, accounts and balances to test', 'Largely no'],
          ['Complexity', 'Multiple entities, branches, currencies, inventory, contracts with variable terms', 'Partly (structure and systems)'],
          ['Industry and risk profile', 'Regulated sectors, significant estimates, revenue recognition judgements', 'Largely no'],
          ['Group structure', 'Components, consolidation, intercompany eliminations, other auditors', 'Partly'],
          ['First-year audit', 'Opening balances, understanding systems, prior auditor communication', 'No, but preparation shortens it'],
          ['Reliance on controls', 'Weak or undocumented controls mean more substantive testing', 'Yes'],
          ['IT environment and access', 'Shared logins, excessive rights or no change log require extra work', 'Yes'],
          ['Quality of schedules', 'Unreconciled or late schedules cause rework and waiting time', 'Yes'],
          ['Number of audit adjustments', 'Each adjustment is investigated, discussed and re-tested', 'Yes'],
          ['Estimates and judgements', 'Undocumented provisions and impairment take longer to challenge', 'Yes'],
          ['Timetable', 'Compressed reporting deadlines need more staff at once, often more senior', 'Partly'],
          ['Applicable standards and regulation', 'New standards, listed-entity requirements, regulator filings', 'No']
        ]
      } },
      { h2: 'What does the auditor ask when scoping the engagement?' },
      { p: 'A careful auditor asks questions before quoting, because the answers predict the hours. Prepare clear answers; vague answers usually lead to cautious, higher estimates or to later fee revisions.' },
      { ul: [
        'How many legal entities, branches and locations are in scope, and which are significant?',
        'What ERP do you use, how long has it been in place, and were there migrations during the year?',
        'How many bank accounts, currencies and inventory locations do you have?',
        'What are your main revenue streams and contract types?',
        'Which estimates are significant: provisions, impairment, expected credit losses, inventory obsolescence?',
        'How many audit adjustments were proposed last year, and in which areas?',
        'Who prepares the schedules, and when will the trial balance be final?',
        'Is there an internal audit function, and what did it cover this year?',
        'What are the reporting deadlines: board, general assembly, banks, regulators?'
      ] },
      { h2: 'How do you read an audit fee proposal?' },
      { p: 'The fee figure is the last line to read. The lines that decide whether the final bill matches the proposal are the scope, the assumptions and the client deliverables. Read them first and ask questions where they are vague.' },
      { table: {
        caption: 'Reading an audit fee proposal: what to check',
        head: ['Section', 'What to look for', 'Question to ask'],
        rows: [
          ['Scope', 'Which entities, statements and reports are included (statutory, group, tax, bank reports)', 'Is anything we need excluded?'],
          ['Assumptions', 'Expected state of the books, number of adjustments, timing', 'What happens if an assumption is not met?'],
          ['Client deliverables', 'The list of schedules and documents you must provide, with dates', 'Can we see the full list now?'],
          ['Timetable', 'Interim and final fieldwork dates, reporting date', 'Who on our side must be available, and when?'],
          ['Team', 'Grades and continuity of the team', 'Will the same senior and manager stay through the audit?'],
          ['Extra work', 'How delays, re-work and new matters are charged', 'What triggers an additional fee, and how is it agreed?'],
          ['Expenses', 'Travel, specialists, confirmations', 'Are these included or billed separately?']
        ]
      } },
      { p: 'Ethics rules also shape fees. The IESBA Code’s revised fee-related provisions, in Section 410, address the level of audit fees and prohibit a firm from allowing the audit fee to be influenced by the provision of services other than audit to the audit client. A very low fee is therefore not necessarily a good sign: it can create pressure to cut work, which professional rules ask firms to evaluate and address. Choose on scope, team and quality, not on the fee line alone.' },
      { h2: 'How does audit readiness reduce the fee?' },
      { p: 'Readiness reduces the hours the auditor needs, not the assurance the auditor gives. It removes waiting time, rework and avoidable investigation. These are the steps with the clearest effect in our experience.' },
      { ol: [
        'Agree the prepared-by-client list early and deliver to the dates in it; late schedules are one of the most common causes of fee overruns.',
        'Reconcile before you deliver: bank, receivables, payables, inventory, fixed assets, tax and intercompany, each tied to the trial balance with differences explained. See [[blog/bank-reconciliation-controls/|bank reconciliation controls]].',
        'Close the year properly, with adjusting entries prepared, supported and approved before fieldwork; [[blog/year-end-close-checklist-egypt-saudi/|the year-end close checklist for Egypt and Saudi Arabia]] sets out the sequence.',
        'Reduce audit adjustments by reviewing last year’s adjustments and fixing their root causes during the year.',
        'Document key controls and access rights so the auditor can consider relying on them instead of testing more transactions.',
        'Prepare a complete journal entry extract reconciled to the trial balance; see [[blog/journal-entry-testing-checklist/|the journal entry testing checklist]].',
        'Put estimates into documented calculations with data sources and a comparison with prior-year outcomes.',
        'Name one coordinator on your side who tracks requests and answers daily.'
      ] },
      { quote: 'The cheapest audit hour is the one the auditor never needs, because the reconciliation was already done and the explanation was already written.' },
      { h2: 'Why did our audit fee go up this year?' },
      { p: 'Common reasons include a new standard or regulatory requirement, growth or a new entity, a system migration, a significant new estimate, a change in the audit team that required new understanding, or last year’s overruns being priced into this year. Ask the auditor to explain the change by area and by driver. If the cause is in the controllable column of the model above, the readiness steps are your lever for next year.' },
      { h2: 'Does internal audit reduce the external audit fee?' },
      { p: 'It can help, but not automatically. An external auditor may consider using the work of an internal audit function under the applicable standards, subject to evaluating its objectivity and competence, and the decision remains with the external auditor. Even where the work is not used directly, an internal audit function that tests controls and follows up management letter points during the year usually leaves fewer issues for the external auditor to find. The value case is in [[blog/why-internal-audit-matters/|why internal audit matters]].' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT does not sign statutory audit opinions and does not quote or negotiate audit fees for clients. We help companies become audit-ready: reconciliations, adjusting entries, control documentation, Odoo access reviews, journal entry extracts and estimate files, delivered against the auditor’s request list. In Saudi Arabia, this work is offered as readiness reviews, Odoo configuration and internal audit support. The SEG platform reads Odoo read-only and checks the full population of entries, so issues are found and explained before fieldwork.' }
    ],
    faq: [
      { q: 'How much does an external audit cost?', a: 'It depends on the engagement: size, complexity, risk, controls, the state of the books and the applicable standards. We do not publish price ranges. Ask several firms for proposals based on the same information and compare scope, assumptions and team, not only the total.' },
      { q: 'Can we negotiate the audit fee?', a: 'You can discuss scope, timetable and your own deliverables, which change the hours needed. The auditor decides what work the opinion requires, and ethics rules limit how fees may be set, so negotiation is most productive on readiness, not on the work itself.' },
      { q: 'Why does the auditor charge extra for delays?', a: 'Because the proposal assumed a timetable and a state of the books. When schedules are late or need rework, the team waits or repeats work, which costs hours. A good proposal states how such extra work is agreed and charged.' },
      { q: 'Does switching auditors lower the fee?', a: 'Not necessarily. A first-year audit needs work on opening balances and on understanding the business and systems. Assess quality, team and scope; a lower first-year fee can be followed by revisions if assumptions are not met.' },
      { q: 'Can MFT reduce our audit fee?', a: 'We cannot set or negotiate it. We can reduce the hours your auditor needs by preparing reconciled schedules, supported adjustments, documented controls and clean extracts before fieldwork. The final fee and the opinion remain the auditor’s.' }
    ],
    sources: [
      { label: 'IESBA, Final pronouncement: revisions to the fee-related provisions of the Code', url: 'https://www.ethicsboard.org/publications/final-pronouncement-revisions-fee-related-provisions-code' },
      { label: 'IESBA, Staff questions and answers: revised fee-related provisions of the Code', url: 'https://www.ifac.org/system/files/publications/files/IESBA-Staff-Questions-and-Answers-Revised-Fee-related-Provisions-of-the-Code_0.pdf' },
      { label: 'IAASB, ISA 240 (Revised), The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: 'Financial Regulatory Authority (FRA), PM approves FRA’s new auditing framework (2 November 2025)', url: 'https://fra.gov.eg/en/?p=19023910' }
    ]
  },
  ar: {
    slug: 'external-audit-fees-readiness',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر عدستي مراجعة متجاورتين، واحدة فوق مسار عملية وأخرى فوق القوائم المالية، مع الأدلة المشتركة بينهما مميزة باللون السماوي.' },
    date: '2026-03-31',
    updated: '2026-12-08',
    title: 'ما الذي يحدد أتعاب المراجعة الخارجية، وكيف تخفضها الجاهزية للمراجعة',
    metaTitle: 'ما الذي يحدد أتعاب المراجعة الخارجية وكيف تخفضها',
    dek: 'أتعاب المراجعة في معظمها وقت، والوقت يتوقف على المخاطر والتعقيد وحالة دفاترك. يعرض هذا الدليل محددات التكلفة، وأسئلة التحديد التي يطرحها المراجع، وكيف تقرأ عرض الأتعاب، وأعمال الجاهزية التي تقلل الساعات دون أن تقلل الجودة.',
    description: 'محددات أتعاب المراجعة الخارجية: المخاطر والتعقيد والضوابط والتسويات والتوقيت، وكيف تقرأ عرض الأتعاب، وخطوات الجاهزية التي تقلل ساعات المراجعة.',
    keywords: [
      'أتعاب المراجعة الخارجية',
      'أتعاب مراقب الحسابات',
      'كيف تخفض تكلفة المراجعة',
      'الاستعداد للمراجعة الخارجية',
      'عرض أتعاب المراجعة',
      'قائمة طلبات المراجع'
    ],
    about: ['أتعاب المراجعة الخارجية', 'الجاهزية للمراجعة', 'أحكام الأتعاب في ميثاق أخلاقيات المهنة {lat}(IESBA){/lat}', 'تخطيط المراجعة', 'إقفال نهاية السنة'],
    answer: 'تعكس أتعاب المراجعة الخارجية الساعات التي يحتاجها المراجع للوصول إلى رأيه، مسعّرة بحسب درجة من يؤدون العمل. وتتوقف الساعات على حجم المنشأة وتعقيدها ومخاطرها، ومدى اعتماد المراجع على ضوابطها، وعدد التسويات، وجودة الجداول وتوقيتها، والمعايير المطبقة. والجاهزية تخفض الأتعاب بإزالة إعادة العمل، لا بتضييق نطاق المراجعة.',
    takeaways: [
      'معظم أتعاب المراجعة وقت: ساعات بحسب الدرجة، تحددها المخاطر والتعقيد والضوابط وجودة ما تقدمه الشركة.',
      'أكبر المحددات التي تملك الشركة التحكم فيها: الجداول المتأخرة أو غير المطابقة، وكثرة تسويات المراجعة، وضعف ضوابط الصلاحيات، والتقديرات غير الموثقة.',
      'تقيد قواعد الأخلاقيات طريقة تحديد الأتعاب: فوفق ميثاق {lat}IESBA{/lat} لا يجوز أن تتأثر أتعاب المراجعة بخدمات أخرى غير المراجعة تُقدم للعميل نفسه.',
      'العرض الجيد يحدد النطاق والافتراضات ومسؤوليات العميل ومواعيدها وكيفية احتساب التأخير أو العمل الإضافي؛ اقرأ هذه البنود أولًا.',
      'الجاهزية تقلل الساعات التي يحتاجها المراجع دون أن تقلل التأكيد الذي يقدمه، ويبقى الرأي دائمًا حكم المراجع.'
    ],
    body: [
      { p: 'كثيرًا ما يسأل الملاك والمديرون الماليون لماذا تتلقى شركتان بإيرادات متقاربة أتعاب مراجعة مختلفة تمامًا، أو لماذا ارتفعت أتعاب هذا العام رغم أن شيئًا لم يتغير ظاهريًا. والجواب في الساعات دائمًا تقريبًا: كم يحتاج المراجع منها، وبأي درجة، ولماذا. يشرح هذا المقال محددات أتعاب المراجعة الخارجية، والأسئلة التي يطرحها المراجع عند تحديد النطاق، وكيف تقرأ عرض الأتعاب، وأعمال الجاهزية التي تقلل الساعات. ولا يتضمن أسعارًا: فالأتعاب تتوقف على كل تكليف وكل مكتب، ولا ننشر نطاقات أسعار، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'ملاحظة عن الأدوار أولًا: المراجع الخارجي هو من يصدر الرأي في القوائم المالية ويقرر العمل الذي يحتاجه هذا الرأي. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية؛ دورنا في جانب الشركة، نجهز الدفاتر والضوابط والمطابقات والأدلة. والفرق مشروح في [[blog/internal-audit-vs-external-audit/|المراجعة الداخلية والمراجعة الخارجية]].' },
      { h2: 'مم تتكون أتعاب المراجعة؟' },
      { p: 'أتعاب المراجعة في معظم الحالات تقدير لعدد الساعات مضروبًا في أسعار كل درجة من فريق العمل: الشريك والمدير والمراجع الأول والمساعدون، إضافة إلى أي متخصصين كمراجعي نظم المعلومات أو خبراء التقييم، والمصروفات. وتختلف المكاتب في هيكلة عروضها وعرضها، لكن خلف كل عرض موازنة ساعات لكل مجال. وحين تتغير الأتعاب فلأن الساعات المتوقعة تغيرت، أو تغير مزيج الدرجات، أو تغيرت الأسعار.' },
      { p: 'وتتحدد الساعات بما يجب على المراجع فعله للحصول على أدلة كافية ومناسبة وفق معايير المراجعة المطبقة، وهذه المعايير تغير العمل مع الوقت. ففي مصر تحل معايير مراجعة جديدة محل معايير {lat}2008{/lat} اعتبارًا من أول يناير {lat}2027{/lat} ([[blog/egypt-new-auditing-standards-2027/|ماذا تعني للشركات]])، ودوليًا يسري المعيار {lat}ISA 240{/lat} المعدل للغش على مراجعة الفترات التي تبدأ في {lat}15{/lat} ديسمبر {lat}2026{/lat} أو بعده ([[blog/isa-240-revised-fraud-standard/|ما الذي يغيره]]). وكلاهما قد يضيف عملًا في السنة الأولى لتطبيقه.' },
      { h2: 'ما العوامل التي تحدد الساعات؟' },
      { p: 'الجدول التالي نموذج لمحددات التكلفة، يفصل بين ما لا تستطيع الشركة تغييره بسهولة وما تستطيع، لأن أعمال الجاهزية يجب أن تستهدف المجموعة الثانية.' },
      { table: {
        caption: 'أتعاب المراجعة الخارجية: نموذج محددات التكلفة',
        head: ['المحدد', 'لماذا يضيف ساعات', 'هل تتحكم فيه الشركة؟'],
        rows: [
          ['الحجم وعدد المعاملات', 'معاملات وحسابات وأرصدة أكثر للاختبار', 'غالبًا لا'],
          ['التعقيد', 'شركات وفروع وعملات متعددة، ومخزون، وعقود بشروط متغيرة', 'جزئيًا (الهيكل والأنظمة)'],
          ['النشاط ومستوى المخاطر', 'قطاعات منظمة، وتقديرات مهمة، وأحكام الاعتراف بالإيراد', 'غالبًا لا'],
          ['هيكل المجموعة', 'مكونات، وتوحيد، واستبعادات بين الشركات، ومراجعون آخرون', 'جزئيًا'],
          ['السنة الأولى للمراجعة', 'الأرصدة الافتتاحية، وفهم الأنظمة، والتواصل مع المراجع السابق', 'لا، لكن الاستعداد يختصرها'],
          ['الاعتماد على الضوابط', 'الضوابط الضعيفة أو غير الموثقة تعني اختبارات تفصيلية أكثر', 'نعم'],
          ['بيئة النظام والصلاحيات', 'المستخدمون المشتركون أو الصلاحيات الزائدة أو غياب سجل التغييرات تتطلب عملًا إضافيًا', 'نعم'],
          ['جودة الجداول', 'الجداول غير المطابقة أو المتأخرة تسبب إعادة عمل وانتظارًا', 'نعم'],
          ['عدد تسويات المراجعة', 'كل تسوية تُبحث وتُناقش ويُعاد اختبارها', 'نعم'],
          ['التقديرات والأحكام', 'المخصصات والاضمحلال غير الموثقة تستغرق وقتًا أطول للتحدي', 'نعم'],
          ['الجدول الزمني', 'مواعيد تقارير مضغوطة تحتاج فريقًا أكبر في وقت واحد وغالبًا أعلى درجة', 'جزئيًا'],
          ['المعايير والتنظيم المطبقان', 'معايير جديدة، ومتطلبات الشركات المقيدة، وتقارير الجهات الرقابية', 'لا']
        ]
      } },
      { h2: 'ماذا يسأل المراجع عند تحديد نطاق التكليف؟' },
      { p: 'المراجع الحريص يسأل قبل أن يقدم عرضه، لأن الإجابات تتنبأ بالساعات. جهز إجابات واضحة؛ فالإجابات الغامضة تؤدي عادة إلى تقديرات حذرة أعلى أو إلى مراجعة الأتعاب لاحقًا.' },
      { ul: [
        'كم عدد الشركات والفروع والمواقع ضمن النطاق، وأيها جوهري؟',
        'ما نظام تخطيط الموارد المستخدم، ومنذ متى، وهل جرى ترحيل بيانات خلال السنة؟',
        'كم عدد الحسابات البنكية والعملات ومواقع المخزون؟',
        'ما مصادر الإيراد الرئيسية وأنواع العقود؟',
        'ما التقديرات المهمة: المخصصات، والاضمحلال، والخسائر الائتمانية المتوقعة، وتقادم المخزون؟',
        'كم تسوية اقترحها المراجع العام الماضي، وفي أي المجالات؟',
        'من يعد الجداول، ومتى يصبح ميزان المراجعة نهائيًا؟',
        'هل توجد وظيفة مراجعة داخلية، وماذا غطت هذا العام؟',
        'ما مواعيد التقارير: مجلس الإدارة، والجمعية العامة، والبنوك، والجهات الرقابية؟'
      ] },
      { h2: 'كيف تقرأ عرض أتعاب المراجعة؟' },
      { p: 'رقم الأتعاب هو آخر سطر يُقرأ. فالبنود التي تحدد هل ستطابق الفاتورة النهائية العرض هي النطاق والافتراضات ومسؤوليات العميل. اقرأها أولًا واسأل حيث تكون غامضة.' },
      { table: {
        caption: 'قراءة عرض أتعاب المراجعة: ما الذي تتحقق منه',
        head: ['البند', 'ما تبحث عنه', 'السؤال الذي تطرحه'],
        rows: [
          ['النطاق', 'الشركات والقوائم والتقارير المشمولة (قانونية، مجمعة، ضريبية، تقارير بنكية)', 'هل استُبعد شيء نحتاجه؟'],
          ['الافتراضات', 'الحالة المتوقعة للدفاتر، وعدد التسويات، والتوقيت', 'ماذا يحدث إن لم يتحقق افتراض؟'],
          ['مسؤوليات العميل', 'قائمة الجداول والمستندات التي يجب أن تقدمها ومواعيدها', 'هل نرى القائمة كاملة الآن؟'],
          ['الجدول الزمني', 'مواعيد العمل المرحلي والنهائي وتاريخ التقرير', 'من يجب أن يكون متاحًا من جانبنا ومتى؟'],
          ['الفريق', 'الدرجات واستمرارية الفريق', 'هل يبقى المراجع الأول والمدير أنفسهم طوال المراجعة؟'],
          ['العمل الإضافي', 'كيف يُحتسب التأخير وإعادة العمل والأمور المستجدة', 'ما الذي يستدعي أتعابًا إضافية وكيف يُتفق عليها؟'],
          ['المصروفات', 'السفر والمتخصصون والمصادقات', 'هل هي مشمولة أم تُحتسب منفصلة؟']
        ]
      } },
      { p: 'وتشكل قواعد الأخلاقيات الأتعاب أيضًا. فأحكام الأتعاب المعدلة في ميثاق {lat}IESBA{/lat} ضمن القسم {lat}410{/lat} تتناول مستوى أتعاب المراجعة، وتحظر على المكتب السماح بتأثر أتعاب المراجعة بتقديم خدمات أخرى غير المراجعة للعميل نفسه. لذلك فالأتعاب المنخفضة جدًا ليست بالضرورة علامة جيدة: قد تخلق ضغطًا لتقليص العمل، وتطلب القواعد المهنية من المكاتب تقييم ذلك ومعالجته. اختر على أساس النطاق والفريق والجودة، لا على سطر الأتعاب وحده.' },
      { h2: 'كيف تخفض الجاهزية للمراجعة الأتعاب؟' },
      { p: 'الجاهزية تقلل الساعات التي يحتاجها المراجع، لا التأكيد الذي يقدمه؛ فهي تزيل الانتظار وإعادة العمل والبحث الذي يمكن تجنبه. وهذه الخطوات الأوضح أثرًا في تجربتنا.' },
      { ol: [
        'اتفق مبكرًا على قائمة الجداول التي يعدها العميل وسلّم في مواعيدها؛ فالجداول المتأخرة من أكثر أسباب تجاوز الأتعاب شيوعًا.',
        'طابق قبل أن تسلم: البنوك والعملاء والموردون والمخزون والأصول الثابتة والضرائب والأرصدة بين الشركات، كل منها مربوط بميزان المراجعة مع تفسير الفروق. اقرأ [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].',
        'أقفل السنة إقفالًا سليمًا، بقيود تسوية معدة ومؤيدة ومعتمدة قبل العمل الميداني؛ وتعرض [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال نهاية السنة لمصر والسعودية]] التسلسل.',
        'قلل تسويات المراجعة بمراجعة تسويات العام الماضي ومعالجة أسبابها الجذرية خلال السنة.',
        'وثق الضوابط الرئيسية والصلاحيات حتى يستطيع المراجع النظر في الاعتماد عليها بدل اختبار معاملات أكثر.',
        'جهز ملفًا كاملًا بالقيود اليومية مطابقًا لميزان المراجعة؛ اقرأ [[blog/journal-entry-testing-checklist/|قائمة فحص اختبار القيود اليومية]].',
        'ضع التقديرات في احتسابات موثقة بمصادر بياناتها مع مقارنة بنتائج السنة السابقة.',
        'سمِّ منسقًا واحدًا من جانبك يتابع الطلبات ويجيب عنها يوميًا.'
      ] },
      { quote: 'أرخص ساعة مراجعة هي التي لا يحتاجها المراجع أبدًا، لأن المطابقة كانت منجزة والتفسير كان مكتوبًا.' },
      { h2: 'لماذا ارتفعت أتعاب المراجعة هذا العام؟' },
      { p: 'من الأسباب الشائعة: معيار أو متطلب رقابي جديد، أو نمو أو شركة جديدة، أو تغيير النظام، أو تقدير جديد مهم، أو تغيير في فريق المراجعة تطلب فهمًا جديدًا، أو تسعير تجاوزات العام الماضي في عرض هذا العام. اطلب من المراجع تفسير التغير بحسب المجال والمحدد. وإن كان السبب في عمود ما تتحكم فيه الشركة من النموذج أعلاه، فخطوات الجاهزية هي أداتك للعام القادم.' },
      { h2: 'هل تخفض المراجعة الداخلية أتعاب المراجعة الخارجية؟' },
      { p: 'قد تساعد، لكن ليس تلقائيًا. يجوز للمراجع الخارجي أن ينظر في استخدام عمل وظيفة المراجعة الداخلية وفق المعايير المطبقة، بعد تقييم موضوعيتها وكفاءتها، ويبقى القرار له. وحتى حين لا يُستخدم عملها مباشرة، فإن وظيفة مراجعة داخلية تختبر الضوابط وتتابع ملاحظات خطاب الإدارة خلال السنة تترك عادة مشكلات أقل يجدها المراجع الخارجي. والحجة الكاملة في [[blog/why-internal-audit-matters/|لماذا تهم المراجعة الداخلية]].' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'لا توقع {lat}MFT{/lat} تقارير المراجعة القانونية، ولا تسعّر أتعاب المراجعة أو تتفاوض عليها نيابة عن العملاء. نساعد الشركات على الجاهزية للمراجعة: المطابقات، وقيود التسوية، وتوثيق الضوابط، ومراجعة الصلاحيات في {lat}Odoo{/lat}، وملفات القيود والتقديرات، وفق قائمة طلبات المراجع. وفي السعودية نقدم هذا العمل في صورة مراجعات جاهزية، وإعداد {lat}Odoo{/lat}، ودعم المراجعة الداخلية. وتقرأ منصة {lat}SEG{/lat} نظام {lat}Odoo{/lat} للقراءة فقط وتفحص مجتمع القيود كاملًا، فتُكتشف المشكلات وتُفسَّر قبل العمل الميداني.' }
    ],
    faq: [
      { q: 'كم تكلف المراجعة الخارجية؟', a: 'يتوقف ذلك على التكليف: الحجم والتعقيد والمخاطر والضوابط وحالة الدفاتر والمعايير المطبقة، ولا ننشر نطاقات أسعار. اطلب عروضًا من أكثر من مكتب بناء على المعلومات نفسها، وقارن النطاق والافتراضات والفريق، لا الإجمالي وحده.' },
      { q: 'هل يمكن التفاوض على أتعاب المراجعة؟', a: 'يمكنك مناقشة النطاق والجدول الزمني ومسؤولياتك، وهي تغير الساعات اللازمة. لكن المراجع هو من يقرر العمل الذي يتطلبه الرأي، وقواعد الأخلاقيات تقيد طريقة تحديد الأتعاب، فيكون التفاوض أجدى في الجاهزية لا في العمل نفسه.' },
      { q: 'لماذا يحتسب المراجع أتعابًا إضافية عند التأخير؟', a: 'لأن العرض افترض جدولًا زمنيًا وحالة معينة للدفاتر. وحين تتأخر الجداول أو تحتاج إلى إعادة عمل ينتظر الفريق أو يكرر العمل، وهذا يكلف ساعات. والعرض الجيد يبين كيف يُتفق على هذا العمل الإضافي ويُحتسب.' },
      { q: 'هل يخفض تغيير المراجع الأتعاب؟', a: 'ليس بالضرورة. تحتاج السنة الأولى إلى عمل على الأرصدة الافتتاحية وفهم النشاط والأنظمة. قيّم الجودة والفريق والنطاق، فقد تتبع أتعاب السنة الأولى المنخفضة مراجعات إن لم تتحقق الافتراضات.' },
      { q: 'هل تستطيع {lat}MFT{/lat} تخفيض أتعاب مراجعتنا؟', a: 'لا نحددها ولا نتفاوض عليها. نستطيع تقليل الساعات التي يحتاجها مراجعك بتجهيز جداول مطابقة، وتسويات مؤيدة، وضوابط موثقة، وملفات نظيفة قبل العمل الميداني. وتبقى الأتعاب النهائية والرأي للمراجع.' }
    ],
    sources: [
      { label: '{lat}IESBA{/lat}، الإصدار النهائي: تعديلات أحكام الأتعاب في الميثاق', url: 'https://www.ethicsboard.org/publications/final-pronouncement-revisions-fee-related-provisions-code' },
      { label: '{lat}IESBA{/lat}، أسئلة وأجوبة الفريق الفني: أحكام الأتعاب المعدلة', url: 'https://www.ifac.org/system/files/publications/files/IESBA-Staff-Questions-and-Answers-Revised-Fee-related-Provisions-of-the-Code_0.pdf' },
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، معيار {lat}ISA 240{/lat} المعدل', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: 'الهيئة العامة للرقابة المالية، رئيس الوزراء يعتمد الإطار الجديد لمعايير المراجعة (بالإنجليزية، {lat}2{/lat} نوفمبر {lat}2025{/lat})', url: 'https://fra.gov.eg/en/?p=19023910' }
    ]
  }
};
