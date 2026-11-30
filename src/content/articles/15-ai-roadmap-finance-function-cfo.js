// 15. An AI roadmap for the finance function: portfolio, 30-60-90 days, roles, governance, honest benefits, board message
module.exports = {
  en: {
    slug: 'ai-roadmap-finance-function-cfo',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a portfolio matrix of use cases drawn as circles of different sizes, the one chosen first highlighted in cyan.' },
    date: '2026-11-30',
    title: 'AI roadmap for the finance function: a CFO’s 90-day plan',
    metaTitle: 'AI Roadmap for Finance: A CFO’s 90-Day Plan',
    dek: 'Boards are asking what finance is doing about AI. The honest answer is a short portfolio, a 90-day plan, clear ownership and benefits measured against a baseline. Here is how to build it.',
    description: 'AI roadmap for finance: a use-case portfolio, a 30-60-90 day plan, roles, governance, honest benefit measurement, budget logic and what to tell the board.',
    keywords: [
      'AI roadmap for finance',
      'AI strategy for CFOs',
      'AI in the finance function',
      'finance AI use cases prioritisation',
      'AI governance policy for finance',
      'measuring AI benefits in finance'
    ],
    about: ['Artificial intelligence', 'Chief financial officer', 'NIST AI Risk Management Framework', 'ISO/IEC 42001:2023', 'AI governance'],
    answer: 'An AI roadmap for the finance function is a short, ranked portfolio of use cases chosen by value, risk and data readiness, delivered through a 30-60-90 day plan with a named owner for each use case, a written AI policy, and benefits measured against a baseline taken before the pilot. It tells the board what will change, what will not, and how success will be proven.',
    takeaways: [
      'Rank use cases on three axes, value, risk and data readiness, and start where value is real, risk is low and data is ready.',
      'Ninety days is enough to prove or kill two or three pilots; it is not enough to transform finance.',
      'Every use case needs a business owner, a reviewer of outputs and a baseline measured before it starts.',
      'Write the AI policy before the first pilot: approved tools, data rules, human approval and records.',
      'Tell the board about decisions, controls and evidence, not about percentages nobody has measured yet.'
    ],
    body: [
      { p: 'The question usually arrives in a board meeting: “What are we doing about AI in finance?” The CFO has two bad options. Promise a transformation with numbers borrowed from a vendor brochure, or say “we are looking into it” and lose the room. There is a third option: a short, evidence-based roadmap that says what finance will try, in what order, under which controls, and how it will know whether it worked.' },
      { p: 'This guide builds that roadmap. It does not repeat what AI can do in each finance process; that is covered in [[blog/ai-in-accounting-guide-2026/|our practical guide to AI in accounting]] and the articles linked from it. It focuses on choosing, sequencing, governing and reporting.' },
      { h2: 'What is an AI roadmap for the finance function?' },
      { p: 'An AI roadmap for the finance function is a time-bound plan that selects a small number of AI use cases by value, risk and data readiness, assigns an owner and a control to each, and defines in advance how benefits will be measured and reported. It is a decision document, not a technology wish list.' },
      { p: 'Two frameworks give it structure without making it bureaucratic. The NIST AI Risk Management Framework (AI RMF 1.0, January 2023) organises AI risk work into four functions: Govern, Map, Measure and Manage. ISO/IEC 42001:2023 specifies requirements for an AI management system that an organisation establishes, maintains and improves. A mid-size finance function does not need certification; it does benefit from borrowing the logic: govern first, know where AI is used, measure it, act on what you find.' },
      { h2: 'How do you choose and rank finance AI use cases?' },
      { p: 'You choose finance AI use cases by scoring each candidate on three axes, value, risk and data readiness, and starting with those that score well on all three. Value alone is not enough: a valuable use case on bad data, or one that posts to the ledger without review, is a future audit finding.' },
      { table: {
        caption: 'A use-case portfolio matrix: value vs risk vs data readiness (scores set by your own team)',
        head: ['Use case', 'Value: what improves', 'Risk if wrong', 'Data readiness', 'Typical decision'],
        rows: [
          ['Bank reconciliation suggestions', 'Time to reconcile, fewer unmatched items', 'Low if a person confirms each match', 'Usually good: bank feeds are structured', 'Start now'],
          ['Vendor bill capture and coding', 'Data entry time, coding consistency', 'Medium: wrong account or tax', 'Depends on vendor and product master', 'Start after master data cleanup'],
          ['Close checklist and variance commentary drafts', 'Close time, quality of commentary', 'Low if reviewed before release', 'Good if the trial balance is clean', 'Start now'],
          ['Continuous testing of payments and journals', 'Detection lag, coverage', 'Low: read-only, findings reviewed', 'Needs complete extracts', 'Start in the second month'],
          ['Demand and cash forecasting', 'Stock and cash decisions', 'Medium: decisions on wrong numbers', 'Needs long, clean history', 'Pilot in shadow mode'],
          ['Agents that post or change entries', 'Throughput', 'High: direct ledger impact', 'Needs strong data and access controls', 'Later, behind approvals']
        ]
      } },
      { p: 'Score each axis on a simple scale agreed by the team, plot value against risk and mark data readiness with a colour. The first wave comes from the high-value, low-risk, data-ready corner. Use cases with high value but poor data go on the data cleanup plan, using the scorecard in [[blog/erp-data-readiness-for-ai/|ERP data readiness for AI]], not into the pilot.' },
      { h2: 'What does a 30-60-90 day AI plan for finance look like?' },
      { p: 'A 30-60-90 day plan moves from preparation to two or three controlled pilots to a decision on each. Its purpose is evidence, not scale.' },
      { h3: 'Days 1 to 30: prepare' },
      { ul: [
        'Inventory where AI is already used in finance, including personal tools staff use without approval.',
        'Approve the AI policy (below) and the list of tools allowed for finance data.',
        'Pick two or three use cases from the portfolio and name an owner and a reviewer for each.',
        'Measure the baseline for each: hours, cycle time, error or exception rate, rework. No baseline, no pilot.',
        'Run the data-quality scorecard and fix what blocks the chosen use cases.'
      ] },
      { h3: 'Days 31 to 60: pilot under control' },
      { ul: [
        'Run each pilot on a defined scope, for example one bank account, one entity or one close.',
        'Keep humans approving every output that reaches the ledger or a report.',
        'Log overrides: when a reviewer changes or rejects an AI output, record it and the reason.',
        'Hold a short weekly review: what worked, what failed, what the reviewers learned.'
      ] },
      { h3: 'Days 61 to 90: decide' },
      { ul: [
        'Compare results with the baseline using the same measures.',
        'Decide per use case: scale, adjust and re-pilot, or stop. Stopping is a valid result.',
        'Document the controls that will run in production and who performs them.',
        'Report to the board or owners and set the next 90 days.'
      ] },
      { p: 'If you run Odoo, the step-by-step gates in [[blog/odoo-20-ai-accounting-step-by-step/|AI accounting on Odoo 20, step by step]] fit inside this plan.' },
      { h2: 'Which roles and skills does finance need for AI?' },
      { p: 'Finance needs owners who understand the process, reviewers who can judge outputs, and one person who connects finance with IT and data. It rarely needs a data science team to start.' },
      { table: {
        caption: 'Roles in a finance AI programme',
        head: ['Role', 'Responsibility', 'Usually held by'],
        rows: [
          ['Sponsor', 'Sets priorities, approves policy and budget, reports to the board', 'CFO or finance manager'],
          ['Use-case owner', 'Accountable for results and controls of one use case', 'Process lead, such as payables or close lead'],
          ['Reviewer', 'Checks and approves AI outputs before they are used', 'Accountant with process knowledge'],
          ['Finance data steward', 'Keeps master data and the scorecard healthy', 'Chief accountant or senior accountant'],
          ['IT and security contact', 'Access rights, integrations, data protection', 'IT manager or provider'],
          ['Independent assurance', 'Tests that controls over AI work', 'Internal audit or outsourced provider']
        ]
      } },
      { p: 'The most useful new skill is not coding; it is writing clear instructions and checking answers against evidence. Our [[blog/ai-prompts-for-accountants-auditors/|prompt guide for accountants and auditors]] is a practical start. Keep the reviewer separate from the person who configures the tool, the same principle as in [[blog/ai-segregation-of-duties-internal-controls/|segregation of duties when AI agents are users]].' },
      { h2: 'What should an AI governance policy for finance cover?' },
      { p: 'An AI governance policy for finance should state which tools may be used with which data, who approves AI outputs, what is recorded, and how incidents are handled. Two pages are enough if they are followed.' },
      { ul: [
        'Approved tools and the data classes each may receive. Confidential or personal data goes only into tools approved for it.',
        'Data protection: Egypt’s Personal Data Protection Law No. 151 of 2020 and Saudi Arabia’s Personal Data Protection Law, in force since 14 September 2023 according to SDAIA, apply to personal data in finance records such as employee and customer details. Confirm current obligations with your legal adviser.',
        'Human approval: no AI output posts to the ledger, pays a supplier or goes to the board without a named approver.',
        'Records: prompts, sources and outputs kept for material uses, following the evidence-or-silence rule in [[blog/ai-audit-trail-zero-hallucination/|AI audit trail]].',
        'Change control: who may change prompts, rules, models or agent permissions, and how changes are approved.',
        'Incidents: how a wrong output that reached a report or a payment is reported and corrected.',
        'Local principles: Saudi entities can align with SDAIA’s AI Ethics Principles (September 2023); Egyptian entities with the Egyptian Charter for Responsible AI (2023) from the National Council for AI.'
      ] },
      { p: 'For internal audit, The IIA’s Artificial Intelligence Auditing Framework, updated in September 2024, gives auditors a structure to assess how the organisation governs and manages AI. Share the policy with internal audit early; it is easier to design a control together than to defend it later.' },
      { h2: 'How do you measure AI benefits honestly?' },
      { p: 'You measure AI benefits honestly by taking a baseline before the pilot, using the same measures after it, and counting the cost of review and correction as well as the time saved. Without a baseline, any benefit figure is an opinion.' },
      { ol: [
        'Define two to four measures per use case before starting: hours per cycle, days to close, exception rate, rework, errors found by the auditor.',
        'Measure them for at least one full cycle before the pilot.',
        'Measure the same way during and after the pilot, including time spent reviewing and correcting AI outputs.',
        'Report the change with its conditions: scope, period, number of cycles.',
        'Separate hard benefits (hours, days, errors) from soft ones (staff satisfaction, earlier insight), and do not convert soft benefits into money.'
      ] },
      { p: 'Do not quote benefit percentages from vendors or surveys as if they were your own. Report what your pilot measured, and say plainly when it is too early to tell.' },
      { h2: 'What is the budget logic for finance AI?' },
      { p: 'The budget logic for finance AI is to fund the foundations first, pilots second and scale only on evidence. Amounts differ widely by company; the structure does not.' },
      { ul: [
        'Foundations: data cleanup, access rights, policy, training. Often the largest early cost and the one most often skipped.',
        'Usage: many AI features are priced by consumption. Odoo’s 20 release notes say all its AI features consume IAP credits, so budget by expected volume of runs, not by user.',
        'People time: owners and reviewers spend real hours in the pilot. Count them.',
        'Integration and support: connectors, monitoring, changes when the ERP is upgraded.',
        'Assurance: internal audit or external review of the controls around AI.',
        'A stop rule: a pilot that does not beat its baseline by the end of its period is stopped, and its budget released.'
      ] },
      { h2: 'Why do finance AI programmes fail?' },
      { ul: [
        'Starting with a tool instead of a problem, then searching for a use.',
        'Skipping the baseline, so success cannot be shown and the programme loses support.',
        'Piloting on dirty master data, then blaming the model.',
        'No named owner: the pilot belongs to “the team” and drifts.',
        'Automating approval along with preparation, which removes the control the auditor relies on.',
        'Staff using unapproved tools with confidential data because the approved route is slower.',
        'Promising the board percentages before anything has been measured.'
      ] },
      { h2: 'What should the CFO tell the board?' },
      { p: 'The CFO should tell the board which decisions have been made, which controls protect the company, and what evidence will come back and when. A one-page update works well:' },
      { ol: [
        'The two or three use cases chosen, and why these first.',
        'What will not change: humans approve entries, payments and reports.',
        'The controls: approved tools, data protection, review, records.',
        'The baseline measures and the date results will be reported.',
        'The risks and what would make finance stop a pilot.',
        'What the board is asked to approve, if anything.'
      ] },
      { quote: 'A roadmap the board can trust promises evidence by a date, not a percentage by a quarter.' },
      { p: 'MFT supports CFOs on exactly this as part of our [[services/virtual-cfo/|Virtual CFO service]]: building the portfolio, the policy and the baseline, then running the pilots with the controls in place.' }
    ],
    faq: [
      { q: 'Where should a finance team start with AI?', a: 'Start with a use case that has real value, low risk if it is wrong and data that is already in good shape, such as bank reconciliation suggestions or drafting variance commentary for review. Take a baseline first and keep a person approving every output.' },
      { q: 'Does a mid-size company need ISO/IEC 42001 certification?', a: 'Usually not to start. ISO/IEC 42001:2023 sets requirements for an AI management system and certification is voluntary. A mid-size finance function benefits more from applying its logic, policy, inventory of AI use, risk assessment and review, than from a certification project.' },
      { q: 'How long should a finance AI pilot run?', a: 'Long enough to cover the cycle it affects at least once, and preferably two or three times: several weeks for bank reconciliation, at least one or two month-end closes for close support. Shorter pilots cannot be compared fairly with the baseline.' },
      { q: 'Who should own AI in the finance function?', a: 'The CFO or finance manager sponsors the programme, and each use case has a business owner from the process it changes. IT supports access and security, and internal audit tests the controls independently; none of them should own the results for finance.' },
      { q: 'How do we stop staff using unapproved AI tools with company data?', a: 'Combine a clear policy with an approved alternative that is easy to use. Banning tools without offering a safe route tends to push use out of sight. Train staff on what data may never be pasted into an unapproved tool, and review usage periodically.' }
    ],
    sources: [
      { label: 'NIST, "Artificial Intelligence Risk Management Framework (AI RMF 1.0)", NIST AI 100-1, January 2023', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' },
      { label: 'ISO, "ISO/IEC 42001:2023 AI management systems"', url: 'https://www.iso.org/standard/42001' },
      { label: 'The IIA, "The IIA’s Artificial Intelligence Auditing Framework"', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'SDAIA, "AI Ethics Principles", version 1.0, September 2023', url: 'https://dgp.sdaia.gov.sa/wps/wcm/connect/4c56ed1c-1b82-447d-ac29-638f5f99c12e/ai-principles-EN.pdf?MOD=AJPERES' },
      { label: 'Egypt National Council for Artificial Intelligence, "Egyptian Charter for Responsible AI" (2023)', url: 'https://ai.gov.eg/SynchedFiles/en/Resources/Egyptian%20Charter%20For%20Responsible%20AI.pdf' },
      { label: 'SDAIA, "Guide to the Saudi Personal Data Protection Law for Controllers and Processors"', url: 'https://dgp.sdaia.gov.sa/wps/wcm/connect/f579bc32-fda8-47bd-bc6f-66b8cb77985c/ENG-Guide+to+the+saudi+PDP+law+for+controllersprocessors.pdf?MOD=AJPERES' }
    ]
  },
  ar: {
    slug: 'ai-roadmap-finance-function-cfo',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مصفوفة لحالات الاستخدام مرسومة كدوائر بأحجام مختلفة، والحالة المختارة أولًا مُبرزة باللون السماوي.' },
    date: '2026-11-30',
    title: 'خارطة طريق الذكاء الاصطناعي للإدارة المالية: خطة المدير المالي في {lat}90{/lat} يومًا',
    metaTitle: 'خارطة طريق الذكاء الاصطناعي للإدارة المالية في {lat}90{/lat} يومًا',
    dek: 'مجالس الإدارة تسأل: ماذا تفعل المالية بالذكاء الاصطناعي؟ الإجابة الأمينة محفظة قصيرة وخطة {lat}90{/lat} يومًا وملكية واضحة وعائد يُقاس مقابل خط أساس. هكذا تبنيها.',
    description: 'خارطة طريق الذكاء الاصطناعي للإدارة المالية: محفظة حالات الاستخدام، وخطة {lat}30-60-90{/lat} يومًا، والأدوار والمهارات، والحوكمة، وقياس العائد بأمانة، ومنطق الموازنة، ورسالة مجلس الإدارة.',
    keywords: [
      'خارطة طريق الذكاء الاصطناعي للإدارة المالية',
      'استراتيجية الذكاء الاصطناعي للمدير المالي',
      'الذكاء الاصطناعي في الإدارة المالية',
      'أولويات حالات استخدام الذكاء الاصطناعي',
      'سياسة حوكمة الذكاء الاصطناعي',
      'قياس عائد الذكاء الاصطناعي'
    ],
    about: ['الذكاء الاصطناعي', 'المدير المالي', 'إطار {lat}NIST{/lat} لإدارة مخاطر الذكاء الاصطناعي', '{lat}ISO/IEC 42001:2023{/lat}', 'حوكمة الذكاء الاصطناعي'],
    answer: 'خارطة طريق الذكاء الاصطناعي للإدارة المالية محفظة قصيرة مرتبة من حالات الاستخدام، تُختار حسب القيمة والمخاطر وجاهزية البيانات، وتُنفذ بخطة {lat}30-60-90{/lat} يومًا، لكل حالة فيها مالك مسمّى، مع سياسة مكتوبة للذكاء الاصطناعي، وعائد يُقاس مقابل خط أساس أُخذ قبل التجربة. وهي تخبر المجلس بما سيتغير وما لن يتغير وكيف يُثبت النجاح.',
    takeaways: [
      'رتّب حالات الاستخدام على ثلاثة محاور: القيمة والمخاطر وجاهزية البيانات، وابدأ حيث القيمة حقيقية والمخاطر منخفضة والبيانات جاهزة.',
      'تسعون يومًا تكفي لإثبات تجربتين أو ثلاث أو إيقافها، ولا تكفي لتحويل الإدارة المالية.',
      'كل حالة استخدام تحتاج مالكًا من العمل ومراجعًا للمخرجات وخط أساس يُقاس قبل البدء.',
      'اكتب سياسة الذكاء الاصطناعي قبل أول تجربة: الأدوات المعتمدة، وقواعد البيانات، والاعتماد البشري، والسجلات.',
      'حدّث المجلس عن القرارات والضوابط والأدلة، لا عن نسب لم يقسها أحد بعد.'
    ],
    body: [
      { p: 'يأتي السؤال عادة في اجتماع مجلس الإدارة: «ماذا نفعل بالذكاء الاصطناعي في المالية؟» وأمام المدير المالي خياران سيئان: أن يعد بتحول شامل بأرقام مستعارة من كتيّب مورد، أو أن يقول «ندرس الموضوع» فيفقد اهتمام الحاضرين. وهناك خيار ثالث: خارطة طريق قصيرة قائمة على الأدلة، تقول ماذا ستجرب المالية، وبأي ترتيب، وتحت أي ضوابط، وكيف ستعرف هل نجح الأمر.' },
      { p: 'يبني هذا الدليل تلك الخارطة. وهو لا يكرر ما يستطيع الذكاء الاصطناعي فعله في كل عملية مالية، فذلك في [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]] والمقالات المرتبطة به، بل يركز على الاختيار والترتيب والحوكمة والتقرير.' },
      { h2: 'ما خارطة طريق الذكاء الاصطناعي للإدارة المالية؟' },
      { p: 'خارطة طريق الذكاء الاصطناعي للإدارة المالية خطة محددة المدة تختار عددًا قليلًا من حالات الاستخدام حسب القيمة والمخاطر وجاهزية البيانات، وتسند لكل منها مالكًا وضابطًا رقابيًا، وتحدد مسبقًا كيف يُقاس العائد ويُبلَّغ. إنها وثيقة قرار، لا قائمة أمنيات تقنية.' },
      { p: 'وإطاران يعطيانها بنية دون بيروقراطية. فإطار {lat}NIST{/lat} لإدارة مخاطر الذكاء الاصطناعي ({lat}AI RMF 1.0{/lat}، يناير {lat}2023{/lat}) ينظم العمل في أربع وظائف: الحوكمة ({lat}Govern{/lat})، والتحديد ({lat}Map{/lat})، والقياس ({lat}Measure{/lat})، والإدارة ({lat}Manage{/lat}). ومعيار {lat}ISO/IEC 42001:2023{/lat} يحدد متطلبات نظام إدارة للذكاء الاصطناعي تنشئه المنشأة وتحافظ عليه وتحسّنه. والإدارة المالية متوسطة الحجم لا تحتاج شهادة، لكنها تستفيد من المنطق: احكم أولًا، واعرف أين يُستخدم الذكاء الاصطناعي، وقِسه، وتصرّف بناءً على ما تجد.' },
      { h2: 'كيف تختار حالات استخدام الذكاء الاصطناعي في المالية وترتبها؟' },
      { p: 'تختارها بتقييم كل حالة على ثلاثة محاور: القيمة والمخاطر وجاهزية البيانات، وتبدأ بالحالات الجيدة على المحاور الثلاثة. فالقيمة وحدها لا تكفي: الحالة المفيدة على بيانات سيئة، أو التي ترحّل إلى الدفاتر دون مراجعة، ملاحظة مراجعة مؤجلة.' },
      { table: {
        caption: 'مصفوفة محفظة حالات الاستخدام: القيمة والمخاطر وجاهزية البيانات (الدرجات يضعها فريقك)',
        head: ['حالة الاستخدام', 'القيمة: ما الذي يتحسن', 'المخاطر إن أخطأت', 'جاهزية البيانات', 'القرار المعتاد'],
        rows: [
          ['اقتراحات التسوية البنكية', 'وقت التسوية وقلة البنود غير المطابقة', 'منخفضة إن أكد شخص كل مطابقة', 'جيدة غالبًا: كشوف البنك منظمة', 'ابدأ الآن'],
          ['قراءة فواتير الموردين وتوجيهها', 'وقت الإدخال واتساق التوجيه', 'متوسطة: حساب أو ضريبة خطأ', 'تتوقف على بيانات الموردين والأصناف', 'ابدأ بعد تنظيف البيانات الأساسية'],
          ['مسودات قائمة الإقفال وتعليقات الانحرافات', 'وقت الإقفال وجودة التعليق', 'منخفضة إن رُوجعت قبل الإصدار', 'جيدة إن كان الميزان نظيفًا', 'ابدأ الآن'],
          ['اختبار مستمر للمدفوعات والقيود', 'فجوة الاكتشاف والتغطية', 'منخفضة: قراءة فقط والملاحظات تُراجع', 'تحتاج مستخرجات كاملة', 'ابدأ في الشهر الثاني'],
          ['التنبؤ بالطلب والنقد', 'قرارات المخزون والنقد', 'متوسطة: قرارات على أرقام خاطئة', 'تحتاج تاريخًا طويلًا نظيفًا', 'جرّب في وضع الظل'],
          ['وكلاء يرحّلون القيود أو يعدّلونها', 'حجم الإنجاز', 'مرتفعة: أثر مباشر على الدفاتر', 'تحتاج بيانات وصلاحيات قوية', 'لاحقًا، خلف اعتمادات']
        ]
      } },
      { p: 'قيّم كل محور بمقياس بسيط يتفق عليه الفريق، وارسم القيمة مقابل المخاطر، وميّز جاهزية البيانات بلون. والموجة الأولى تأتي من الركن العالي القيمة المنخفض المخاطر الجاهز البيانات. أما الحالات العالية القيمة ذات البيانات الضعيفة فتذهب إلى خطة تنظيف البيانات، ببطاقة القياس في [[blog/erp-data-readiness-for-ai/|جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي]]، لا إلى التجربة.' },
      { h2: 'كيف تبدو خطة {lat}30-60-90{/lat} يومًا للذكاء الاصطناعي في المالية؟' },
      { p: 'تنتقل الخطة من التجهيز، إلى تجربتين أو ثلاث تحت الضبط، إلى قرار في كل منها. وغرضها الدليل لا التوسع.' },
      { h3: 'من اليوم {lat}1{/lat} إلى اليوم {lat}30{/lat}: التجهيز' },
      { ul: [
        'حصر مواضع استخدام الذكاء الاصطناعي في المالية حاليًا، ومنها الأدوات الشخصية التي يستخدمها الموظفون دون اعتماد.',
        'اعتماد سياسة الذكاء الاصطناعي (أدناه) وقائمة الأدوات المسموح بها مع البيانات المالية.',
        'اختيار حالتين أو ثلاث من المحفظة وتسمية مالك ومراجع لكل منها.',
        'قياس خط الأساس لكل حالة: الساعات، ومدة الدورة، ونسبة الأخطاء أو الاستثناءات، وإعادة العمل. لا خط أساس، لا تجربة.',
        'تشغيل بطاقة قياس جودة البيانات وإصلاح ما يعطل الحالات المختارة.'
      ] },
      { h3: 'من اليوم {lat}31{/lat} إلى اليوم {lat}60{/lat}: التجربة تحت الضبط' },
      { ul: [
        'تشغيل كل تجربة على نطاق محدد، كحساب بنكي واحد أو شركة واحدة أو إقفال واحد.',
        'إبقاء الاعتماد البشري على كل مخرج يصل إلى الدفاتر أو التقارير.',
        'تسجيل التجاوزات: حين يعدّل المراجع مخرجًا أو يرفضه، يُسجَّل ذلك وسببه.',
        'مراجعة أسبوعية قصيرة: ما الذي نجح، وما الذي فشل، وماذا تعلم المراجعون.'
      ] },
      { h3: 'من اليوم {lat}61{/lat} إلى اليوم {lat}90{/lat}: القرار' },
      { ul: [
        'مقارنة النتائج بخط الأساس بالمقاييس نفسها.',
        'القرار لكل حالة: التوسع، أو التعديل وإعادة التجربة، أو الإيقاف. والإيقاف نتيجة مقبولة.',
        'توثيق الضوابط التي ستعمل في التشغيل الفعلي ومن ينفذها.',
        'التقرير للمجلس أو الملاك وتحديد الأيام التسعين التالية.'
      ] },
      { p: 'وإن كنت تعمل على {lat}Odoo{/lat}، فبوابات [[blog/odoo-20-ai-accounting-step-by-step/|تطبيق محاسبة الذكاء الاصطناعي على {lat}Odoo 20{/lat} خطوة بخطوة]] تدخل ضمن هذه الخطة.' },
      { h2: 'ما الأدوار والمهارات التي تحتاجها المالية للذكاء الاصطناعي؟' },
      { p: 'تحتاج المالية مُلّاكًا يفهمون العملية، ومراجعين يحكمون على المخرجات، وشخصًا يربط المالية بتقنية المعلومات والبيانات. ونادرًا ما تحتاج فريق علم بيانات للبدء.' },
      { table: {
        caption: 'الأدوار في برنامج الذكاء الاصطناعي بالإدارة المالية',
        head: ['الدور', 'المسؤولية', 'يشغله عادة'],
        rows: [
          ['الراعي', 'يحدد الأولويات ويعتمد السياسة والموازنة ويقدم التقرير للمجلس', 'المدير المالي'],
          ['مالك حالة الاستخدام', 'مسؤول عن نتائج حالة واحدة وضوابطها', 'قائد العملية، كمسؤول الموردين أو الإقفال'],
          ['المراجع', 'يفحص مخرجات الذكاء الاصطناعي ويعتمدها قبل استخدامها', 'محاسب يعرف العملية'],
          ['المشرف على البيانات المالية', 'يحافظ على سلامة البيانات الأساسية وبطاقة القياس', 'رئيس الحسابات أو محاسب أول'],
          ['جهة تقنية المعلومات والأمن', 'الصلاحيات والربط وحماية البيانات', 'مدير تقنية المعلومات أو المزوّد'],
          ['التأكيد المستقل', 'يختبر عمل الضوابط على الذكاء الاصطناعي', 'المراجعة الداخلية أو مزوّد خارجي']
        ]
      } },
      { p: 'والمهارة الجديدة الأنفع ليست البرمجة، بل كتابة تعليمات واضحة وفحص الإجابات مقابل الدليل. ودليلنا [[blog/ai-prompts-for-accountants-auditors/|أوامر الذكاء الاصطناعي للمحاسبين والمراجعين]] بداية عملية. وافصل المراجع عمّن يضبط الأداة، وهو المبدأ نفسه في [[blog/ai-segregation-of-duties-internal-controls/|الفصل بين المهام حين يصبح وكلاء الذكاء الاصطناعي مستخدمين]].' },
      { h2: 'ماذا تغطي سياسة حوكمة الذكاء الاصطناعي في المالية؟' },
      { p: 'تحدد السياسة أي الأدوات تُستخدم مع أي البيانات، ومن يعتمد المخرجات، وما الذي يُسجَّل، وكيف تُعالج الحوادث. وتكفي صفحتان إن طُبّقتا.' },
      { ul: [
        'الأدوات المعتمدة وفئات البيانات المسموح لكل منها باستقبالها. البيانات السرية أو الشخصية لا تدخل إلا أدوات معتمدة لها.',
        'حماية البيانات: قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat}، ونظام حماية البيانات الشخصية السعودي الساري منذ {lat}14{/lat} سبتمبر {lat}2023{/lat} وفق سدايا، ينطبقان على البيانات الشخصية في السجلات المالية كبيانات الموظفين والعملاء. تأكد من الالتزامات الحالية مع مستشارك القانوني.',
        'الاعتماد البشري: لا يُرحَّل مخرج ذكاء اصطناعي إلى الدفاتر، ولا يُدفع لمورد، ولا يُرفع للمجلس دون معتمِد مسمّى.',
        'السجلات: حفظ الأوامر والمصادر والمخرجات في الاستخدامات الجوهرية، وفق قاعدة «الدليل أو الصمت» في [[blog/ai-audit-trail-zero-hallucination/|مسار التدقيق للذكاء الاصطناعي]].',
        'ضبط التغيير: من يحق له تعديل الأوامر أو القواعد أو النماذج أو صلاحيات الوكلاء، وكيف يُعتمد التعديل.',
        'الحوادث: كيف يُبلَّغ عن مخرج خاطئ وصل إلى تقرير أو دفعة ويُصحَّح.',
        'المبادئ المحلية: يمكن للمنشآت السعودية الاسترشاد بمبادئ أخلاقيات الذكاء الاصطناعي الصادرة عن سدايا (سبتمبر {lat}2023{/lat})، وللمنشآت المصرية بالميثاق المصري للذكاء الاصطناعي المسؤول ({lat}2023{/lat}) الصادر عن المجلس الوطني للذكاء الاصطناعي.'
      ] },
      { p: 'وللمراجعة الداخلية، يقدم إطار معهد المراجعين الداخليين لمراجعة الذكاء الاصطناعي ({lat}The IIA’s Artificial Intelligence Auditing Framework{/lat})، المحدّث في سبتمبر {lat}2024{/lat}، بنية لتقييم حوكمة المنشأة للذكاء الاصطناعي وإدارتها له. شارك السياسة مع المراجعة الداخلية مبكرًا، فتصميم الضابط معًا أسهل من الدفاع عنه لاحقًا.' },
      { h2: 'كيف تقيس عائد الذكاء الاصطناعي بأمانة؟' },
      { p: 'تقيسه بأخذ خط أساس قبل التجربة، واستخدام المقاييس نفسها بعدها، واحتساب وقت المراجعة والتصحيح إلى جانب الوقت الموفَّر. فبلا خط أساس يصبح أي رقم للعائد رأيًا.' },
      { ol: [
        'حدد مقياسين إلى أربعة لكل حالة قبل البدء: الساعات لكل دورة، وأيام الإقفال، ونسبة الاستثناءات، وإعادة العمل، والأخطاء التي وجدها المراجع الخارجي.',
        'قِسها دورة كاملة على الأقل قبل التجربة.',
        'قِسها بالطريقة نفسها أثناء التجربة وبعدها، بما في ذلك وقت مراجعة مخرجات الذكاء الاصطناعي وتصحيحها.',
        'أبلغ عن التغيير مع شروطه: النطاق والفترة وعدد الدورات.',
        'افصل العوائد الصلبة (ساعات، أيام، أخطاء) عن الناعمة (رضا الفريق، رؤية أبكر)، ولا تحوّل الناعمة إلى مبالغ.'
      ] },
      { p: 'لا تقتبس نسب عائد من موردين أو استطلاعات كأنها نسبك. أبلغ بما قاسته تجربتك، وقل بوضوح حين يكون الوقت مبكرًا للحكم.' },
      { h2: 'ما منطق موازنة الذكاء الاصطناعي في المالية؟' },
      { p: 'منطق الموازنة أن تموّل الأساسات أولًا، ثم التجارب، ولا توسّع إلا بدليل. المبالغ تختلف كثيرًا بين الشركات، أما البنية فلا.' },
      { ul: [
        'الأساسات: تنظيف البيانات، والصلاحيات، والسياسة، والتدريب. وهي غالبًا أكبر تكلفة مبكرة وأكثرها إهمالًا.',
        'الاستهلاك: كثير من خصائص الذكاء الاصطناعي يُسعَّر بالاستخدام. وتقول ملاحظات إصدار {lat}Odoo 20{/lat} إن كل خصائص الذكاء الاصطناعي فيه تستهلك أرصدة {lat}IAP{/lat}، فخطط حسب حجم التشغيل المتوقع لا حسب عدد المستخدمين.',
        'وقت الأشخاص: المُلّاك والمراجعون يقضون ساعات حقيقية في التجربة، فاحسبها.',
        'الربط والدعم: الموصلات والمتابعة والتعديلات عند ترقية النظام.',
        'التأكيد: مراجعة داخلية أو خارجية للضوابط حول الذكاء الاصطناعي.',
        'قاعدة إيقاف: التجربة التي لا تتفوق على خط أساسها بنهاية مدتها تُوقف وتُحرَّر موازنتها.'
      ] },
      { h2: 'لماذا تفشل برامج الذكاء الاصطناعي في المالية؟' },
      { ul: [
        'البدء بأداة لا بمشكلة، ثم البحث لها عن استخدام.',
        'تخطّي خط الأساس، فلا يمكن إثبات النجاح ويفقد البرنامج دعمه.',
        'التجربة على بيانات أساسية غير نظيفة، ثم لوم النموذج.',
        'غياب المالك المسمّى: التجربة تخص «الفريق» فتنجرف.',
        'أتمتة الاعتماد مع الإعداد، فيضيع الضابط الذي يعتمد عليه المراجع.',
        'استخدام الموظفين أدوات غير معتمدة مع بيانات سرية لأن الطريق المعتمد أبطأ.',
        'وعد المجلس بنسب قبل قياس أي شيء.'
      ] },
      { h2: 'ماذا يقول المدير المالي لمجلس الإدارة؟' },
      { p: 'يخبر المدير المالي المجلس بالقرارات المتخذة، والضوابط التي تحمي الشركة، والأدلة التي ستعود ومتى. وتنجح هنا صفحة واحدة:' },
      { ol: [
        'حالتا الاستخدام أو الحالات الثلاث المختارة، ولماذا هي أولًا.',
        'ما لن يتغير: الإنسان يعتمد القيود والمدفوعات والتقارير.',
        'الضوابط: الأدوات المعتمدة، وحماية البيانات، والمراجعة، والسجلات.',
        'مقاييس خط الأساس وموعد التقرير بالنتائج.',
        'المخاطر، وما الذي يجعل المالية توقف تجربة.',
        'المطلوب من المجلس اعتماده، إن وُجد.'
      ] },
      { quote: 'خارطة الطريق التي يثق بها المجلس تعِد بدليل في موعد، لا بنسبة في ربع سنة.' },
      { p: 'وتدعم {lat}MFT{/lat} المديرين الماليين في هذا تحديدًا ضمن [[services/virtual-cfo/|خدمة المدير المالي الافتراضي]]: بناء المحفظة والسياسة وخط الأساس، ثم تشغيل التجارب والضوابط قائمة.' }
    ],
    faq: [
      { q: 'من أين يبدأ الفريق المالي مع الذكاء الاصطناعي؟', a: 'ابدأ بحالة لها قيمة حقيقية ومخاطر منخفضة إن أخطأت وبيانات جيدة أصلًا، كاقتراحات التسوية البنكية أو صياغة تعليقات الانحرافات للمراجعة. خذ خط أساس أولًا، وأبقِ شخصًا يعتمد كل مخرج.' },
      { q: 'هل تحتاج الشركة المتوسطة شهادة {lat}ISO/IEC 42001{/lat}؟', a: 'غالبًا لا في البداية. فمعيار {lat}ISO/IEC 42001:2023{/lat} يحدد متطلبات نظام إدارة للذكاء الاصطناعي، والشهادة اختيارية. والإدارة المالية المتوسطة تستفيد من تطبيق منطقه، أي السياسة وحصر الاستخدامات وتقييم المخاطر والمراجعة، أكثر من مشروع شهادة.' },
      { q: 'كم تستمر تجربة الذكاء الاصطناعي في المالية؟', a: 'بما يكفي لتغطية الدورة التي تؤثر فيها مرة على الأقل، والأفضل مرتين أو ثلاثًا: عدة أسابيع للتسوية البنكية، وإقفال شهري أو اثنان على الأقل لدعم الإقفال. والتجارب الأقصر لا تُقارن بعدل مع خط الأساس.' },
      { q: 'من يملك الذكاء الاصطناعي في الإدارة المالية؟', a: 'يرعى المدير المالي البرنامج، ولكل حالة استخدام مالك من العملية التي تغيّرها. وتدعم تقنية المعلومات الصلاحيات والأمن، وتختبر المراجعة الداخلية الضوابط باستقلال، ولا يملك أي منهما النتائج نيابة عن المالية.' },
      { q: 'كيف نمنع الموظفين من استخدام أدوات ذكاء اصطناعي غير معتمدة مع بيانات الشركة؟', a: 'اجمع بين سياسة واضحة وبديل معتمد سهل الاستخدام. فمنع الأدوات دون طريق آمن يدفع الاستخدام إلى الخفاء. درّب الفريق على البيانات التي لا تُلصق أبدًا في أداة غير معتمدة، وراجع الاستخدام دوريًا.' }
    ],
    sources: [
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، إطار إدارة مخاطر الذكاء الاصطناعي {lat}(AI RMF 1.0, NIST AI 100-1){/lat}، يناير {lat}2023{/lat}', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' },
      { label: 'المنظمة الدولية للتقييس، {lat}"ISO/IEC 42001:2023 AI management systems"{/lat}', url: 'https://www.iso.org/standard/42001' },
      { label: 'معهد المراجعين الداخليين، {lat}"The IIA’s Artificial Intelligence Auditing Framework"{/lat}', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)، مبادئ أخلاقيات الذكاء الاصطناعي، الإصدار الأول، سبتمبر {lat}2023{/lat}', url: 'https://dgp.sdaia.gov.sa/wps/wcm/connect/7dce6d02-d67e-49d0-adf5-f41d31e195e3/ai-principles-AR.pdf?MOD=AJPERES' },
      { label: 'المجلس الوطني للذكاء الاصطناعي في مصر، الميثاق المصري للذكاء الاصطناعي المسؤول ({lat}2023{/lat})', url: 'https://ai.gov.eg/SynchedFiles/en/Resources/Egyptian%20Charter%20For%20Responsible%20AI.pdf' },
      { label: 'سدايا، دليل نظام حماية البيانات الشخصية للمتحكمين والمعالجين', url: 'https://dgp.sdaia.gov.sa/wps/wcm/connect/f579bc32-fda8-47bd-bc6f-66b8cb77985c/ENG-Guide+to+the+saudi+PDP+law+for+controllersprocessors.pdf?MOD=AJPERES' }
    ]
  }
};
