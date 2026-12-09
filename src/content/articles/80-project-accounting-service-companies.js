// 80. Project accounting for service companies: timesheets, work in progress, unbilled revenue (contract assets) and project profitability under IFRS 15, with Odoo
module.exports = {
  en: {
    slug: 'project-accounting-service-companies',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: timesheet entries flow through a glowing white core onto a white ledger page showing a project bar split into cost to date, revenue recognised and amount billed, with the unbilled gap between them highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Project accounting for service companies: timesheets, unbilled revenue and project profitability',
    metaTitle: 'Project Accounting for Service Companies',
    dek: 'Consulting firms, engineering offices, IT integrators and agencies sell time and expertise, so their numbers live in timesheets and contracts, not in a warehouse. Here is how project accounting works: costing time, measuring progress under IFRS 15, unbilled revenue and deferred revenue, project profitability, and how to run it in Odoo.',
    description: 'Project accounting for service companies: timesheets, cost rates, revenue over time under IFRS 15, unbilled revenue, contract liabilities and profitability in Odoo.',
    keywords: [
      'project accounting',
      'project accounting for service companies',
      'unbilled revenue accounting',
      'contract asset vs receivable IFRS 15',
      'project profitability report',
      'timesheet cost rates',
      'Odoo project profitability'
    ],
    about: ['Project accounting', 'IFRS 15 Revenue from Contracts with Customers', 'Contract assets and contract liabilities', 'Timesheets', 'Odoo Project and Timesheets'],
    answer: 'Project accounting for service companies tracks each project’s revenue, cost and margin as the work is done. Time is costed from timesheets at a cost rate per hour; revenue is recognised as performance obligations are satisfied under IFRS 15, often over time; work performed but not yet billed is a contract asset (unbilled revenue), and billing ahead of work is a contract liability. Profitability is reviewed monthly per project.',
    takeaways: [
      'Time is the main cost: every hour must be recorded against a project and costed at a cost rate that includes salary and related employee costs.',
      'Under IFRS 15, many service contracts recognise revenue over time, measured by an input method such as cost or hours, or an output method such as milestones.',
      'Unbilled revenue is a contract asset when the right to payment still depends on something other than time; it becomes a receivable when the right is unconditional.',
      'Billing ahead of work is a contract liability, not revenue; deposits and advance payments sit here until the work is done.',
      'Project profitability is useful only if timesheets are complete and timely and the estimate to complete is updated monthly.'
    ],
    body: [
      { p: 'Service companies have no stock count to prove their numbers. Their inventory is work in progress: hours worked, subcontractors engaged and expenses incurred on projects that are not yet billed or not yet finished. When timesheets are late, cost rates are guessed and revenue is recognised on invoices rather than on work done, the profit and loss account swings with billing dates and nobody knows which projects make money until they end. This guide sets out a practical project accounting model for consulting, engineering, IT and agency businesses in Egypt and Saudi Arabia, as of 9 December 2026.' },
      { h2: 'What is project accounting?' },
      { p: 'Project accounting records revenue, cost and margin per project, in addition to the usual company-level accounts. Each project carries its contract value or pricing model, a budget, the costs charged to it (time, subcontractors, expenses), the revenue recognised, the amounts billed and the cash collected. In Odoo and most ERP systems, the project is tied to an analytic account, so every cost and revenue line can be reported by project without a separate set of books.' },
      { table: {
        caption: 'The project record: what it holds and where it comes from',
        head: ['Element', 'Source', 'Control question'],
        rows: [
          ['Contract value and pricing model', 'Signed contract or order', 'Is the contract approved and are change orders recorded?'],
          ['Budget and estimate to complete', 'Project manager', 'Is the estimate updated monthly?'],
          ['Time cost', 'Timesheets x cost rate', 'Are all hours recorded weekly, on the right project?'],
          ['Subcontractor and expense cost', 'Vendor bills and expense claims', 'Are they coded to the project and approved?'],
          ['Revenue recognised', 'Progress measure under IFRS 15', 'Does it follow work done, not billing?'],
          ['Billed and collected', 'Invoices and receipts', 'Is unbilled revenue aged and followed up?']
        ]
      } },
      { h2: 'How should time be costed?' },
      { p: 'For most service firms, people are the largest cost. A timesheet hour is costed at a cost rate per employee or per grade, which should include not only the salary but also employer social insurance contributions, allowances and other employee costs, divided by the expected productive hours, not by all paid hours. Using salary alone understates project cost; using all paid hours as the denominator understates the rate.' },
      { ul: [
        'Record time at least weekly, against a project and a task, with a description that a client or auditor can understand.',
        'Separate chargeable, non-chargeable and internal time, so utilisation can be measured.',
        'Approve timesheets by the project manager, and lock periods after approval.',
        'Review cost rates at least annually and when salaries change.',
        'Never use timesheets only for billing; unbilled hours are cost too.'
      ] },
      { h2: 'How does IFRS 15 apply to service projects?' },
      { p: 'IFRS 15 Revenue from Contracts with Customers applies the five-step model: identify the contract, identify the performance obligations, determine the transaction price, allocate it, and recognise revenue when or as each obligation is satisfied. Our guide to [[blog/ifrs-15-revenue-recognition/|IFRS 15 revenue recognition]] explains each step. For service projects, the key question is whether revenue is recognised over time or at a point in time.' },
      { p: 'IFRS 15 recognises revenue over time if one of three criteria is met: the customer simultaneously receives and consumes the benefits as the entity performs (typical of routine services and retainers); the entity’s performance creates or enhances an asset the customer controls; or the performance does not create an asset with an alternative use to the entity and the entity has an enforceable right to payment for performance completed to date (typical of bespoke reports, designs and software). If none is met, revenue is recognised at the point in time when control transfers.' },
      { p: 'Progress over time is measured by an output method, such as milestones reached or units delivered, or an input method, such as costs incurred or hours worked relative to the total expected. Where the right to invoice corresponds directly with the value of performance completed, as in many time-and-materials contracts billed by the hour, IFRS 15 allows revenue to be recognised at the amount the entity has the right to invoice. Egypt applies Egyptian Accounting Standard No. 48, which is based on IFRS 15, and Saudi entities reporting under IFRS apply IFRS 15 as endorsed by SOCPA.' },
      { h2: 'What is unbilled revenue, and is it a contract asset or a receivable?' },
      { p: 'Unbilled revenue is revenue recognised for work performed but not yet invoiced. IFRS 15 distinguishes a contract asset from a receivable. A receivable is a right to consideration that is unconditional: only the passage of time is required before payment is due. A contract asset is a right to consideration in exchange for work transferred that is conditional on something other than time, for example reaching the next milestone. The standard requires contract assets to be presented separately from receivables, and both are subject to expected credit loss assessment under IFRS 9.' },
      { p: 'The opposite case is a contract liability: the customer has paid, or payment is due, before the work is performed. Advance payments, mobilisation fees and annual retainers billed upfront sit here until the work is done. Recording them as revenue on invoicing is one of the most common errors in service companies, and it inflates revenue in the month of billing.' },
      { h2: 'Worked example: a fixed-fee consulting project' },
      { p: 'A firm signs a fixed-fee project for 600,000 with an estimated total cost of 400,000. The service meets an over-time criterion and the firm measures progress by cost incurred. At month end, cost to date is 160,000 and the firm has invoiced 180,000 under a milestone schedule. All figures are hypothetical, in currency units.' },
      { table: {
        caption: 'Revenue, margin and unbilled revenue at month end (hypothetical figures)',
        head: ['Line', 'Calculation', 'Amount'],
        rows: [
          ['Progress', '160,000 / 400,000', '40%'],
          ['Revenue recognised to date', '600,000 x 40%', '240,000'],
          ['Cost to date', 'Timesheets, subcontractors, expenses', '160,000'],
          ['Margin to date', '240,000 minus 160,000', '80,000'],
          ['Billed to date', 'Milestone invoices', '180,000'],
          ['Contract asset (unbilled revenue)', '240,000 minus 180,000', '60,000']
        ]
      } },
      { p: 'If the project manager now estimates total cost at 450,000, progress becomes about 35.6% and revenue to date about 213,300, so revenue falls in the month the estimate changes; changes in estimates are accounted for prospectively as a cumulative catch-up. If the estimate rises above the contract value, the contract may be onerous and a provision considered under IAS 37. Both are reasons why the estimate to complete must be updated monthly.' },
      { h2: 'What about costs to fulfil a contract?' },
      { p: 'IFRS 15 allows costs to fulfil a contract that are not within another standard to be recognised as an asset only if they relate directly to a contract, generate or enhance resources used to satisfy future performance obligations, and are expected to be recovered. Set-up or transition costs on long outsourcing contracts are the typical example. For most consulting and project work measured by cost incurred, costs are expensed as incurred and the revenue measure carries the project, so there is no separate service work in progress balance to carry forward.' },
      { h2: 'How do you measure project profitability?' },
      { ul: [
        'Margin to date per project: revenue recognised minus cost to date.',
        'Forecast margin at completion: contract value minus cost to date minus estimate to complete.',
        'Utilisation: chargeable hours divided by available hours, by person and team.',
        'Realisation: revenue recognised divided by the value of hours worked at standard billing rates, to show write-downs and overruns.',
        'Unbilled and overdue: contract assets aged by month, and receivables aged by due date.'
      ] },
      { quote: 'In a service company, a late timesheet is a late cost. If time arrives at the end of the project, so does the bad news.' },
      { h2: 'How do you run project accounting in Odoo?' },
      { p: 'Odoo links projects to analytic accounts, so timesheets, vendor bills, expenses and invoices can be reported by project. Odoo’s documentation describes a project profitability view that shows revenues by invoicing policy, such as based on timesheets or milestones, and costs including timesheet cost, which is the time recorded multiplied by the employee’s hourly cost set in the employee’s HR settings. Records appear only when linked to the project and its analytic account. Options differ between versions, so confirm them in yours.' },
      { ol: [
        'Set an analytic account on every project, and enforce analytic distribution on vendor bills and expenses charged to projects.',
        'Set employee hourly costs to fully loaded cost rates and review them at least annually.',
        'Choose the invoicing policy per service product: fixed price, milestones or based on timesheets.',
        'Require weekly timesheets with approval and lock approved periods.',
        'At month end, calculate revenue to date per project from the progress measure, and post contract asset or contract liability adjustments.',
        'Review project profitability monthly with project managers, including the estimate to complete.'
      ] },
      { p: 'Revenue entries in Odoo follow invoices by default, so the IFRS 15 adjustment for unbilled and deferred revenue usually needs a month-end entry or a configured workflow. The month-end sequence is in [[blog/month-end-close-checklist-odoo/|the month-end close checklist in Odoo]], the receivables side in [[blog/academy-order-to-cash/|the order-to-cash report]], and cash planning around milestones in [[blog/thirteen-week-cash-flow-forecast/|the 13-week cash flow forecast]].' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT sets up project accounting in Odoo for service companies: analytic structure, cost rates, invoicing policies, timesheet approvals, month-end revenue recognition entries and the project profitability report. Our internal audit work tests timesheet completeness, revenue cut-off and the support for estimates to complete. The SEG platform checks project controls in Odoo read-only, such as timesheets on projects and analytic distribution on income and expenses. MFT does not sign statutory audit opinions; in Saudi Arabia our role is Odoo, readiness reviews and internal audit support, not bookkeeping.' }
    ],
    faq: [
      { q: 'What is the difference between unbilled revenue and deferred revenue?', a: 'Unbilled revenue is work done but not yet invoiced: a contract asset or, if the right to payment is unconditional, a receivable. Deferred revenue is amounts billed or received before the work is done: a contract liability.' },
      { q: 'Do service companies have work in progress?', a: 'Economically yes, but under IFRS 15 most service contracts recognised over time carry the work through the revenue measure and the contract asset, not through an inventory balance. Costs to fulfil a contract are capitalised only when IFRS 15’s conditions are met.' },
      { q: 'How should timesheet cost rates be set?', a: 'Use fully loaded employee cost, including salary, employer social insurance and other employee costs, divided by expected productive hours. Review the rates at least annually.' },
      { q: 'Can we recognise revenue when we invoice?', a: 'Only if invoicing matches performance. Under IFRS 15 revenue follows the satisfaction of performance obligations. For hourly billing, the practical expedient often makes invoicing and revenue coincide; for fixed-fee and milestone contracts it usually does not.' },
      { q: 'What happens if a project is expected to make a loss?', a: 'Update the estimate, reflect the catch-up in revenue, and assess whether the contract is onerous under IAS 37, in which case a provision for the expected loss is recognised.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IFRS 15 Revenue from Contracts with Customers (standard page and summary)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/' },
      { label: 'IFRS Foundation, IFRS 15 Illustrative Examples (2024 issued standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs15-ie.html' },
      { label: 'IFRS Foundation, Saudi Arabia jurisdiction profile (IFRS as endorsed by SOCPA)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' },
      { label: 'Financial Regulatory Authority (Egypt), Egyptian Accounting Standard No. 48 Revenue from Contracts with Customers (Arabic)', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/معيار-المحاسبة-المصري-رقم-48-الايراد-عن-العقود-مع-العملاء.pdf' },
      { label: 'Odoo, Project profitability (Odoo 18.0 documentation)', url: 'https://www.odoo.com/documentation/18.0/applications/services/project/project_management/project_profitability.html' }
    ]
  },
  ar: {
    slug: 'project-accounting-service-companies',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: سجلات ساعات العمل تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شريط مشروع مقسومًا إلى التكلفة حتى تاريخه والإيراد المعترف به والمبلغ المفوتر، والفجوة غير المفوترة بينها مظللة باللون السماوي.' },
    date: '2026-12-09',
    title: 'محاسبة المشروعات في شركات الخدمات: ساعات العمل والإيرادات غير المفوترة وربحية المشروع',
    metaTitle: 'محاسبة المشروعات في شركات الخدمات',
    dek: 'مكاتب الاستشارات والهندسة وشركات تقنية المعلومات والوكالات تبيع الوقت والخبرة، فأرقامها تعيش في سجلات ساعات العمل والعقود لا في مخزن. هنا كيف تعمل محاسبة المشروعات: تكلفة الوقت، وقياس التقدم وفق {lat}IFRS 15{/lat}، والإيرادات غير المفوترة والمقدمة، وربحية المشروع، وتطبيقها في {lat}Odoo{/lat}.',
    description: 'محاسبة المشروعات في شركات الخدمات: سجلات الساعات ومعدلات التكلفة، والإيراد على مدى زمني وفق {lat}IFRS 15{/lat}، والإيرادات غير المفوترة، والربحية في {lat}Odoo{/lat}.',
    keywords: [
      'محاسبة المشروعات في شركات الخدمات',
      'الإيرادات غير المفوترة',
      'أصل العقد والذمم المدينة وفق المعيار 15',
      'الإيرادات المقدمة والتزامات العقد',
      'ربحية المشروع',
      'تكلفة ساعات العمل',
      'ربحية المشروعات في أودو'
    ],
    about: ['محاسبة المشروعات', 'المعيار الدولي {lat}IFRS 15{/lat} الإيراد من العقود مع العملاء', 'معيار المحاسبة المصري رقم {lat}48{/lat}', 'أصول العقود والتزامات العقود', 'المشاريع وسجلات الساعات في {lat}Odoo{/lat}'],
    answer: 'محاسبة المشروعات في شركات الخدمات تتابع إيراد كل مشروع وتكلفته وهامشه أثناء التنفيذ. يُكلّف الوقت من سجلات ساعات العمل بمعدل تكلفة للساعة، ويُعترف بالإيراد عند الوفاء بالتزامات الأداء وفق {lat}IFRS 15{/lat}، وكثيرًا على مدى زمني. والعمل المنفذ غير المفوتر أصل عقد (إيرادات غير مفوترة)، والفوترة قبل العمل التزام عقد. وتُراجع الربحية شهريًا لكل مشروع.',
    takeaways: [
      'الوقت هو التكلفة الرئيسية: كل ساعة تُسجل على مشروع وتُكلّف بمعدل يشمل الراتب وتكاليف الموظف المرتبطة به.',
      'وفق {lat}IFRS 15{/lat} يُعترف بإيراد كثير من عقود الخدمات على مدى زمني، ويُقاس التقدم بطريقة المدخلات كالتكلفة أو الساعات، أو المخرجات كالمراحل.',
      'الإيرادات غير المفوترة أصل عقد حين يتوقف الحق في السداد على شيء غير مرور الوقت، وتصبح ذمة مدينة حين يصبح الحق غير مشروط.',
      'الفوترة قبل العمل التزام عقد لا إيراد، والدفعات المقدمة تبقى فيه حتى يُنفذ العمل.',
      'ربحية المشروع مفيدة فقط إن كانت سجلات الساعات كاملة وفي وقتها وكانت تقديرات الإتمام تُحدّث شهريًا.'
    ],
    body: [
      { p: 'شركات الخدمات ليس لديها جرد مخزون يثبت أرقامها. مخزونها هو الأعمال تحت التنفيذ: ساعات عمل، ومقاولو باطن، ومصروفات على مشروعات لم تُفوتر بعد أو لم تنتهِ. وحين تتأخر سجلات الساعات وتُخمّن معدلات التكلفة ويُعترف بالإيراد على الفواتير بدل العمل المنفذ، تتأرجح قائمة الدخل مع تواريخ الفوترة ولا يعرف أحد أي المشروعات يربح حتى ينتهي. يعرض هذا الدليل نموذجًا عمليًا لمحاسبة المشروعات لمكاتب الاستشارات والهندسة وتقنية المعلومات والوكالات في مصر والسعودية، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما هي محاسبة المشروعات؟' },
      { p: 'محاسبة المشروعات تسجل الإيراد والتكلفة والهامش لكل مشروع إلى جانب حسابات الشركة المعتادة. ويحمل كل مشروع قيمة العقد أو نموذج التسعير، والموازنة، والتكاليف المحملة عليه (الوقت ومقاولو الباطن والمصروفات)، والإيراد المعترف به، والمبالغ المفوترة، والنقدية المحصلة. وفي {lat}Odoo{/lat} ومعظم أنظمة تخطيط الموارد يرتبط المشروع بحساب تحليلي، فيمكن عرض كل تكلفة وإيراد حسب المشروع دون دفاتر منفصلة.' },
      { table: {
        caption: 'سجل المشروع: ما يحتويه ومصدره',
        head: ['العنصر', 'المصدر', 'السؤال الرقابي'],
        rows: [
          ['قيمة العقد ونموذج التسعير', 'العقد أو أمر التوريد الموقع', 'هل العقد معتمد وأوامر التغيير مسجلة؟'],
          ['الموازنة وتقدير الإتمام', 'مدير المشروع', 'هل يُحدّث التقدير شهريًا؟'],
          ['تكلفة الوقت', 'سجلات الساعات × معدل التكلفة', 'هل تُسجل كل الساعات أسبوعيًا وعلى المشروع الصحيح؟'],
          ['تكلفة مقاولي الباطن والمصروفات', 'فواتير الموردين ومطالبات المصروفات', 'هل هي مرمزة على المشروع ومعتمدة؟'],
          ['الإيراد المعترف به', 'مقياس التقدم وفق {lat}IFRS 15{/lat}', 'هل يتبع العمل المنفذ لا الفوترة؟'],
          ['المفوتر والمحصل', 'الفواتير والمقبوضات', 'هل تُعمّر الإيرادات غير المفوترة وتُتابع؟']
        ]
      } },
      { h2: 'كيف تُحسب تكلفة ساعات العمل؟' },
      { p: 'الأفراد هم أكبر تكلفة في معظم شركات الخدمات. وتُكلّف ساعة سجل العمل بمعدل تكلفة لكل موظف أو درجة، يشمل الراتب وحصة صاحب العمل في التأمينات الاجتماعية والبدلات وتكاليف الموظف الأخرى، مقسومًا على الساعات المنتجة المتوقعة لا على كل الساعات المدفوعة. فاستخدام الراتب وحده يقلل تكلفة المشروع، واستخدام كل الساعات المدفوعة مقامًا يقلل المعدل.' },
      { ul: [
        'سجل الوقت أسبوعيًا على الأقل، على مشروع ومهمة، بوصف يفهمه العميل أو المراجع.',
        'افصل الوقت القابل للفوترة وغير القابل والداخلي، لقياس معدل الاستغلال.',
        'اجعل مدير المشروع يعتمد سجلات الساعات، وأقفل الفترات بعد الاعتماد.',
        'راجع معدلات التكلفة سنويًا على الأقل وعند تغير الرواتب.',
        'لا تستخدم سجلات الساعات للفوترة فقط؛ فالساعات غير المفوترة تكلفة أيضًا.'
      ] },
      { h2: 'كيف يُطبق {lat}IFRS 15{/lat} على مشروعات الخدمات؟' },
      { p: 'يطبق المعيار الدولي {lat}IFRS 15{/lat} «الإيراد من العقود مع العملاء» نموذج الخطوات الخمس: تحديد العقد، وتحديد التزامات الأداء، وتحديد سعر المعاملة، وتوزيعه، والاعتراف بالإيراد عند الوفاء بكل التزام أو أثناءه. ويشرح دليلنا عن [[blog/ifrs-15-revenue-recognition/|الاعتراف بالإيراد وفق {lat}IFRS 15{/lat}]] كل خطوة. والسؤال الأهم في مشروعات الخدمات: هل يُعترف بالإيراد على مدى زمني أم في نقطة زمنية؟' },
      { p: 'يُعترف بالإيراد على مدى زمني إذا تحقق أحد ثلاثة شروط: أن يحصل العميل على المنافع ويستهلكها في الوقت نفسه أثناء الأداء (كالخدمات الدورية والعقود الشهرية)، أو أن ينشئ الأداء أصلًا أو يحسّنه تحت سيطرة العميل، أو ألا ينشئ الأداء أصلًا له استخدام بديل للمنشأة مع وجود حق نافذ في السداد عن الأداء المنجز حتى تاريخه (كالتقارير والتصاميم والبرمجيات المصممة خصيصًا). وإن لم يتحقق أي منها يُعترف بالإيراد في النقطة الزمنية التي تنتقل فيها السيطرة.' },
      { p: 'ويُقاس التقدم على مدى زمني بطريقة المخرجات، كالمراحل المنجزة أو الوحدات المسلمة، أو بطريقة المدخلات، كالتكاليف المتكبدة أو الساعات المنفذة إلى الإجمالي المتوقع. وحين يقابل الحق في الفوترة مباشرة قيمة الأداء المنجز، كما في عقود كثيرة بالساعة، يسمح المعيار بالاعتراف بالإيراد بالمبلغ الذي يحق للمنشأة فوترته. وتطبق مصر معيار المحاسبة المصري رقم {lat}48{/lat} المبني على {lat}IFRS 15{/lat}، وتطبق المنشآت السعودية التي تعد قوائمها وفق المعايير الدولية {lat}IFRS 15{/lat} كما اعتمدته الهيئة السعودية للمراجعين والمحاسبين.' },
      { h2: 'ما هي الإيرادات غير المفوترة: أصل عقد أم ذمة مدينة؟' },
      { p: 'الإيرادات غير المفوترة إيراد معترف به عن عمل منفذ لم تصدر به فاتورة بعد. ويميز المعيار بين أصل العقد والذمة المدينة. فالذمة المدينة حق غير مشروط في المقابل، لا يتطلب سداده إلا مرور الوقت. وأصل العقد حق في المقابل عن عمل منقول يتوقف على شيء غير مرور الوقت، كبلوغ المرحلة التالية. ويشترط المعيار عرض أصول العقود منفصلة عن الذمم المدينة، وكلاهما يخضع لتقييم الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat}.' },
      { p: 'والحالة المقابلة هي التزام العقد: دفع العميل أو استحق السداد قبل تنفيذ العمل. فالدفعات المقدمة ورسوم التعبئة والاشتراكات السنوية المفوترة مقدمًا تبقى فيه حتى يُنفذ العمل. وتسجيلها إيرادًا عند الفوترة من أشيع الأخطاء في شركات الخدمات، ويضخم الإيراد في شهر الفوترة.' },
      { h2: 'مثال محسوب: مشروع استشاري بسعر ثابت' },
      { p: 'وقّعت شركة مشروعًا بسعر ثابت {lat}600,000{/lat} بتكلفة إجمالية تقديرية {lat}400,000{/lat}. والخدمة تحقق شرط الاعتراف على مدى زمني، والشركة تقيس التقدم بالتكلفة المتكبدة. وفي نهاية الشهر بلغت التكلفة حتى تاريخه {lat}160,000{/lat}، وفوترت الشركة {lat}180,000{/lat} وفق جدول مراحل. كل الأرقام افتراضية بوحدات نقدية.' },
      { table: {
        caption: 'الإيراد والهامش والإيرادات غير المفوترة في نهاية الشهر (أرقام افتراضية)',
        head: ['البند', 'الحساب', 'المبلغ'],
        rows: [
          ['نسبة التقدم', '{lat}160,000 / 400,000{/lat}', '{lat}40%{/lat}'],
          ['الإيراد المعترف به حتى تاريخه', '{lat}600,000{/lat} × {lat}40%{/lat}', '{lat}240,000{/lat}'],
          ['التكلفة حتى تاريخه', 'ساعات ومقاولو باطن ومصروفات', '{lat}160,000{/lat}'],
          ['الهامش حتى تاريخه', '{lat}240,000{/lat} ناقص {lat}160,000{/lat}', '{lat}80,000{/lat}'],
          ['المفوتر حتى تاريخه', 'فواتير المراحل', '{lat}180,000{/lat}'],
          ['أصل العقد (إيرادات غير مفوترة)', '{lat}240,000{/lat} ناقص {lat}180,000{/lat}', '{lat}60,000{/lat}']
        ]
      } },
      { p: 'فإن قدّر مدير المشروع الآن التكلفة الإجمالية بمبلغ {lat}450,000{/lat}، تصبح نسبة التقدم نحو {lat}35.6%{/lat} والإيراد حتى تاريخه نحو {lat}213,300{/lat}، فينخفض الإيراد في شهر تغير التقدير؛ إذ تُعالج التغيرات في التقديرات بأثر مستقبلي بتسوية تراكمية. وإن تجاوز التقدير قيمة العقد فقد يكون العقد مرهقًا ويُنظر في مخصص وفق {lat}IAS 37{/lat}. وكلا السببين يجعل تحديث تقدير الإتمام شهريًا ضرورة.' },
      { h2: 'وماذا عن تكاليف الوفاء بالعقد؟' },
      { p: 'يسمح المعيار بالاعتراف بتكاليف الوفاء بالعقد التي لا يغطيها معيار آخر أصلًا فقط إذا ارتبطت مباشرة بعقد، وأنشأت أو حسّنت موارد ستُستخدم في الوفاء بالتزامات أداء مستقبلية، وكان متوقعًا استردادها. ومثالها المعتاد تكاليف التجهيز أو الانتقال في عقود التشغيل الطويلة. أما معظم أعمال الاستشارات والمشروعات المقاسة بالتكلفة المتكبدة فتُحمّل تكاليفها مصروفًا عند تكبدها ويحمل مقياس الإيراد المشروع، فلا يوجد رصيد مستقل لأعمال خدمات تحت التنفيذ يُرحّل.' },
      { h2: 'كيف تقيس ربحية المشروع؟' },
      { ul: [
        'الهامش حتى تاريخه لكل مشروع: الإيراد المعترف به ناقص التكلفة حتى تاريخه.',
        'الهامش المتوقع عند الإتمام: قيمة العقد ناقص التكلفة حتى تاريخه ناقص تقدير الإتمام.',
        'معدل الاستغلال: الساعات القابلة للفوترة مقسومة على الساعات المتاحة، لكل فرد وفريق.',
        'معدل التحقق: الإيراد المعترف به مقسومًا على قيمة الساعات المنفذة بأسعار الفوترة القياسية، ليُظهر التخفيضات والتجاوزات.',
        'غير المفوتر والمتأخر: أصول العقود معمّرة بالشهور، والذمم المدينة معمّرة بتاريخ الاستحقاق.'
      ] },
      { quote: 'في شركة الخدمات، سجل الساعات المتأخر تكلفة متأخرة؛ وإن وصل الوقت في نهاية المشروع، وصلت معه الأخبار السيئة.' },
      { h2: 'كيف تطبق محاسبة المشروعات في {lat}Odoo{/lat}؟' },
      { p: 'يربط {lat}Odoo{/lat} المشروعات بحسابات تحليلية، فيمكن عرض سجلات الساعات وفواتير الموردين والمصروفات والفواتير حسب المشروع. وتصف وثائق {lat}Odoo{/lat} شاشة ربحية المشروع التي تعرض الإيرادات حسب سياسة الفوترة، كالفوترة حسب الساعات أو المراحل، والتكاليف ومنها تكلفة الساعات، وهي الوقت المسجل مضروبًا في تكلفة ساعة الموظف المحددة في إعدادات الموارد البشرية له. ولا تظهر السجلات إلا إذا ارتبطت بالمشروع وحسابه التحليلي. وتختلف الخيارات بين الإصدارات، فتأكد منها في إصدارك.' },
      { ol: [
        'حدد حسابًا تحليليًا لكل مشروع، وألزم التوزيع التحليلي على فواتير الموردين والمصروفات المحملة على المشروعات.',
        'اضبط تكلفة ساعة الموظف على معدلات التكلفة الكاملة وراجعها سنويًا على الأقل.',
        'اختر سياسة الفوترة لكل منتج خدمة: سعر ثابت أو مراحل أو حسب الساعات.',
        'اشترط سجلات ساعات أسبوعية باعتماد، وأقفل الفترات المعتمدة.',
        'في نهاية الشهر احسب الإيراد حتى تاريخه لكل مشروع من مقياس التقدم، ورحّل تسويات أصل العقد أو التزام العقد.',
        'راجع ربحية المشروعات شهريًا مع مديري المشروعات، بما فيها تقدير الإتمام.'
      ] },
      { p: 'وتتبع قيود الإيراد في {lat}Odoo{/lat} الفواتير افتراضيًا، فتحتاج تسوية الإيرادات غير المفوترة والمقدمة وفق {lat}IFRS 15{/lat} عادة إلى قيد نهاية شهر أو دورة عمل مُعدة. وتسلسل الإقفال في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في {lat}Odoo{/lat}]]، وجانب الذمم في [[blog/academy-order-to-cash/|تقرير دورة البيع والتحصيل]]، وتخطيط النقدية حول المراحل في [[blog/thirteen-week-cash-flow-forecast/|توقعات التدفق النقدي لثلاثة عشر أسبوعًا]].' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تُعد {lat}MFT{/lat} محاسبة المشروعات في {lat}Odoo{/lat} لشركات الخدمات: الهيكل التحليلي، ومعدلات التكلفة، وسياسات الفوترة، واعتماد سجلات الساعات، وقيود الاعتراف بالإيراد في نهاية الشهر، وتقرير ربحية المشروعات. ويختبر عملنا في المراجعة الداخلية اكتمال سجلات الساعات وقطع الإيراد ومؤيدات تقديرات الإتمام. وتفحص منصة {lat}SEG{/lat} ضوابط المشروعات في {lat}Odoo{/lat} للقراءة فقط، مثل سجلات الساعات على المشروعات والتوزيع التحليلي للإيرادات والمصروفات. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية، وفي المملكة يقتصر دورنا على {lat}Odoo{/lat} ومراجعات الجاهزية ودعم التدقيق الداخلي دون مسك الدفاتر.' }
    ],
    faq: [
      { q: 'ما الفرق بين الإيرادات غير المفوترة والإيرادات المقدمة؟', a: 'الإيرادات غير المفوترة عمل منفذ لم يُفوتر بعد: أصل عقد، أو ذمة مدينة إن كان الحق في السداد غير مشروط. والإيرادات المقدمة مبالغ فوترت أو حُصّلت قبل تنفيذ العمل: التزام عقد.' },
      { q: 'هل لدى شركات الخدمات أعمال تحت التنفيذ؟', a: 'اقتصاديًا نعم، لكن وفق {lat}IFRS 15{/lat} تحمل معظم عقود الخدمات المعترف بها على مدى زمني العمل عبر مقياس الإيراد وأصل العقد لا عبر رصيد مخزون. ولا تُرسمل تكاليف الوفاء بالعقد إلا عند تحقق شروط المعيار.' },
      { q: 'كيف تُحدد معدلات تكلفة ساعات العمل؟', a: 'استخدم تكلفة الموظف الكاملة، بما فيها الراتب وحصة صاحب العمل في التأمينات وتكاليف الموظف الأخرى، مقسومة على الساعات المنتجة المتوقعة، وراجع المعدلات سنويًا على الأقل.' },
      { q: 'هل نعترف بالإيراد عند إصدار الفاتورة؟', a: 'فقط إن طابقت الفوترة الأداء. فوفق {lat}IFRS 15{/lat} يتبع الإيراد الوفاء بالتزامات الأداء. وفي الفوترة بالساعة كثيرًا ما يجعل الحل العملي الفوترة والإيراد متزامنين، أما في عقود السعر الثابت والمراحل فغالبًا لا.' },
      { q: 'ماذا لو كان متوقعًا أن يحقق المشروع خسارة؟', a: 'حدّث التقدير، واعكس التسوية التراكمية في الإيراد، وقيّم هل العقد مرهق وفق {lat}IAS 37{/lat}، وعندها يُعترف بمخصص للخسارة المتوقعة.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، المعيار الدولي {lat}IFRS 15{/lat} الإيراد من العقود مع العملاء (صفحة المعيار والملخص)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، الأمثلة التوضيحية لمعيار {lat}IFRS 15{/lat} (إصدار {lat}2024{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs15-ie.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، ملف المملكة العربية السعودية (المعايير المعتمدة من {lat}SOCPA{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، معيار المحاسبة المصري رقم {lat}48{/lat} الإيراد من العقود مع العملاء', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/معيار-المحاسبة-المصري-رقم-48-الايراد-عن-العقود-مع-العملاء.pdf' },
      { label: '{lat}Odoo{/lat}، ربحية المشروع (وثائق الإصدار {lat}18.0{/lat})', url: 'https://www.odoo.com/documentation/18.0/applications/services/project/project_management/project_profitability.html' }
    ]
  }
};
