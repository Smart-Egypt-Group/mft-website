// 104. Delegation of authority matrix and the financial policies and procedures manual: structure, how to set approval limits without guessing, and how to carry the matrix into Odoo approvals
module.exports = {
  en: {
    slug: 'delegation-of-authority-matrix',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a purchase order passing approval steps, a second approver above the threshold, and the released order in cyan.' },
    date: '2026-10-11',
    updated: '2026-12-09',
    title: 'Delegation of authority matrix: how to build one, set approval limits and link it to your financial policies manual',
    metaTitle: 'Delegation of Authority Matrix: Structure and Limits',
    dek: 'A delegation of authority matrix decides who can commit the company’s money and on what terms. Here is how to structure it, how to set approval limits by method instead of by habit, how it fits into the financial policies and procedures manual, and how to carry it into Odoo.',
    description: 'Delegation of authority matrix: structure, setting approval limits by method, links to the financial policies and procedures manual, and Odoo approvals.',
    keywords: [
      'delegation of authority matrix',
      'DOA matrix template',
      'approval authority matrix',
      'financial policies and procedures manual',
      'approval limits by position',
      'delegation of authority policy',
      'authority matrix in ERP'
    ],
    about: ['Delegation of authority', 'Financial policies and procedures', 'Internal control (COSO 2013)', 'Segregation of duties', 'Odoo approvals'],
    answer: 'A delegation of authority matrix is a board-approved table that states, for each type of decision, who may initiate, review, approve and be informed, and up to what limit. It sits inside the financial policies and procedures manual, sets approval limits from materiality and risk rather than round numbers, and is enforced in the ERP so that no transaction exceeds the authority of the person who approved it.',
    takeaways: [
      'The matrix is a board document: management proposes it, the board approves it, and only the board can widen it.',
      'Structure each row as a decision type with four roles: initiate, review, approve, inform; amounts come last.',
      'Set limits by a written method linked to materiality and risk, and keep the working that produced each tier.',
      'The financial policies and procedures manual explains the rule; the matrix states who may apply it; the ERP enforces it.',
      'Test the matrix every quarter: split orders, approvals outside authority, and delegations that never expired.'
    ],
    body: [
      { p: 'Most companies we review have a delegation of authority matrix. Fewer have one that matches what actually happens. The common pattern is a spreadsheet approved at a board meeting years ago, with amounts nobody can explain, roles that no longer exist and an ERP configured to a different set of limits. When the external auditor or an investor asks who approved a large contract, the honest answer is often “the general manager, because he always does”.' },
      { p: 'This article sets out how to structure a delegation of authority matrix, how to set approval limits by a method you can defend, how the matrix fits into the financial policies and procedures manual, and how to carry it into Odoo. It is written for finance managers and boards of mid-size companies in Egypt and Saudi Arabia. It gives no recommended amounts, because the right amounts depend on your size, materiality and risk.' },
      { h2: 'What is a delegation of authority matrix?' },
      { p: 'A delegation of authority matrix (often called a DOA matrix, approval authority matrix or schedule of authorities) is a table that lists the decisions a company makes and, for each one, who may initiate, review, approve and be informed, and within what limit. It turns the board’s general power to run the company into specific, testable permissions held by named positions.' },
      { p: 'In COSO’s Internal Control, Integrated Framework (2013), defining structures, reporting lines and appropriate authorities and responsibilities is one of the principles of the control environment, and deploying control activities through policies and procedures is one of the principles of control activities. The matrix is where both principles become concrete. The IIA’s Three Lines Model describes the same chain: the governing body delegates responsibility and resources to management and oversees how they are used.' },
      { h2: 'Who approves the delegation of authority, and who can change it?' },
      { p: 'The board approves the matrix, on a proposal from executive management, and only the board can widen it. Management can propose changes and can delegate further within its own authority if the matrix allows sub-delegation, but it cannot grant itself more authority than the board gave.' },
      { p: 'For Saudi listed companies, the CMA Corporate Governance Regulations set out the board’s functions and the distribution of competencies between the board and executive management, so the matrix should be read alongside them and the company’s bylaws; check the current article wording on the CMA website. For Egyptian companies, the articles of association and board resolutions define who may bind the company, and the matrix should not contradict them. Delegating authority does not remove the board’s responsibility for the decision.' },
      { h2: 'How do you structure a DOA matrix?' },
      { p: 'Build rows from decisions, not from departments. A useful matrix has a short list of decision types, grouped by cycle, and the same columns for every row.' },
      { table: {
        caption: 'Delegation of authority matrix: a template structure (amounts left blank on purpose)',
        head: ['Column', 'What it holds', 'Example entry'],
        rows: [
          ['Ref', 'A stable reference used in the manual and in ERP settings', 'P2P-03'],
          ['Decision type', 'The decision, written as a verb and object', 'Approve a purchase order for goods or services'],
          ['Initiate', 'The role that prepares the request', 'Buyer'],
          ['Review', 'The role that checks it before approval', 'Budget owner'],
          ['Approve, tier 1 to tier n', 'The role that approves within each limit', 'Purchasing manager up to [tier 1]; CFO up to [tier 2]; CEO up to [tier 3]'],
          ['Board reserved', 'Decisions only the board takes, whatever the amount', 'Related party contracts outside the ordinary course'],
          ['Inform', 'Who must be told after approval', 'Finance, for commitments above [tier 2]'],
          ['Conditions', 'Budget, competitive quotes, legal review, independence from the requester', 'Within approved budget; three quotes above [tier 1]'],
          ['Evidence', 'Where the approval is recorded', 'Approval in the ERP order record']
        ]
      } },
      { p: 'Typical groups of decision types are: capital expenditure; purchasing and contracts; vendor and customer master data; sales pricing, discounts and credit limits; payments and treasury, including bank account opening and signatories; payroll and hiring; journal entries and write-offs; tax filings; and legal commitments such as guarantees and settlements. Keep reserved matters (for example, borrowing above a limit, guarantees, related party transactions and disposals of major assets) in a separate board-reserved list so they are never delegated by accident.' },
      { h2: 'How do you set approval limits without guessing?' },
      { p: 'Approval limits should come from a written method, not from what the previous company used. The method below produces tiers you can explain to an auditor or a board.' },
      { ol: [
        'Start from materiality. Take the overall materiality the external auditor uses, or your own planning materiality, as explained in [[blog/materiality-isa-320-threshold/|setting a materiality threshold under ISA 320]]. The top management tier should sit well below the level at which a single error would be material to the financial statements.',
        'Look at the transaction population. Pull a year of purchase orders, payments and contracts from the ERP and see how they are distributed by value. Tiers should split the population so that each approver sees a manageable volume and the highest approvers see the few transactions that carry most of the value.',
        'Weight by risk, not only by value. Capital expenditure, new vendors, related parties, cash payments and changes to bank details deserve lower limits or a second approver even when the amounts are small.',
        'Link to the budget. Within an approved budget line, authority can be wider; outside budget, it should be narrower, or the decision goes up a tier.',
        'Write down the working. Keep the analysis that produced each tier with the board paper, so the next review starts from evidence.'
      ] },
      { p: 'Two rules prevent the most common workarounds. Limits apply to the total value of the commitment, including the full contract term and related orders, not to each invoice. And splitting a commitment to stay below a limit is itself a breach of the matrix, which the policy should say in plain words.' },
      { h2: 'How does the matrix fit into the financial policies and procedures manual?' },
      { p: 'The financial policies and procedures manual explains the rules and the steps; the matrix states who may apply them and within what limits. Keep the matrix as an appendix that each procedure refers to by its reference, so a change in limits does not require rewriting every procedure.' },
      { table: {
        caption: 'Financial policies and procedures manual: suggested chapters and their link to the matrix',
        head: ['Chapter', 'What it covers', 'Matrix rows it relies on'],
        rows: [
          ['Governance and authority', 'Purpose, scope, ownership of the manual, review cycle, how exceptions are approved', 'All; board-reserved list'],
          ['Procure to pay', 'Requests, quotes, orders, receipts, three-way match, vendor master, payments', 'Purchasing, vendor master, payments'],
          ['Order to cash', 'Customer onboarding, credit limits, pricing and discounts, invoicing, collections, write-offs', 'Credit, pricing, write-offs'],
          ['Treasury and cash', 'Bank accounts, signatories, cash handling, petty cash, forecasting', 'Bank accounts, payments'],
          ['Fixed assets', 'Capitalisation, additions, disposals, impairment', 'Capital expenditure, disposals'],
          ['Payroll', 'Hiring, salary changes, payroll run and approval', 'Hiring, payroll'],
          ['Record to report', 'Journal entries, reconciliations, close calendar, reporting', 'Manual journals, write-offs'],
          ['Tax', 'Calendar, preparation and review of returns, correspondence with the authority', 'Tax filings and settlements']
        ]
      } },
      { p: 'Each procedure should also name the control that proves the rule was followed, for example the three-way match of order, receipt and bill. A manual that describes steps but no evidence cannot be tested.' },
      { h2: 'How do you carry the approval matrix into Odoo?' },
      { p: 'Configure Odoo from the matrix, never the other way round. Each row should map to a mechanism that either blocks the next step until approval is recorded or leaves a record that can be reviewed. Odoo’s purchase settings have long included an order approval option, where orders above an amount set in the settings need a manager’s validation; the Approvals app (Enterprise) and automation rules cover categories and multiple approvers. Our guide to [[blog/odoo-20-purchase-approvals-automation/|Odoo 20 purchase approvals and automation]] maps each event to a mechanism in detail.' },
      { ul: [
        'Give each matrix reference a matching approval category or rule name in Odoo, so evidence can be traced both ways.',
        'Make sure approvers are independent of the people they approve, as set out in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
        'Restrict who can change approval settings and user groups, and review those changes monthly.',
        'Record temporary delegations (holidays, absence) in the system with a start and end date, not by sharing a login.',
        'Report each month on orders just below a tier, bills without orders and payments released outside the matrix.'
      ] },
      { quote: 'An approval limit nobody can explain will be ignored. An approval limit the system does not enforce will be negotiated.' },
      { h2: 'How often should a delegation of authority be reviewed?' },
      { p: 'Review the matrix at least once a year, and whenever the organisation chart, the business model or the ERP changes. Internal audit should test it during the year. A quarterly test that takes a day usually covers the essentials:' },
      { ol: [
        'Sample approvals in each cycle and check that each approver held the authority at the date of approval.',
        'Search for commitments split into several orders or contracts just below a tier.',
        'List approvals made by people who have left or changed role, and delegations past their end date.',
        'Compare the Odoo approval settings with the board-approved matrix and explain every difference.',
        'Report findings to the audit committee, as its charter should require; see our [[blog/audit-committee-charter-template/|audit committee charter template]].'
      ] },
      { p: 'A finding is not proof of wrongdoing. An approval outside the matrix is a red flag that needs explanation: often it is an outdated matrix, sometimes a weak control, occasionally something more serious that needs a proper review.' },
      { h2: 'What are the most common DOA mistakes?' },
      { ul: [
        'Limits copied from another company, with no link to materiality or risk.',
        'One person holding unlimited authority in practice, with the matrix approved but never enforced.',
        'Authority attached to people instead of positions, so the matrix breaks at every resignation.',
        'No board-reserved list, so guarantees or related party contracts are approved by management.',
        'Limits per invoice instead of per commitment, which invites splitting.',
        'An ERP configured to different limits from the approved matrix, and nobody reconciling the two.'
      ] },
      { p: 'MFT’s [[services/internal-audit/|internal audit team]] designs and tests delegation of authority matrices and financial policies manuals, and our [[services/odoo-erp/|Odoo team]] configures the approvals that enforce them. For related governance documents, see the [[tools/templates/|free templates]] page and our guide to [[blog/family-business-governance-egypt/|family business governance in Egypt]].' },
      { p: 'This article is general information as of 9 December 2026, not legal advice. Board powers and delegation rules depend on your bylaws and the laws that apply to your company; confirm them with your legal adviser before approving a matrix.' }
    ],
    faq: [
      { q: 'What is the difference between a delegation of authority matrix and a job description?', a: 'A job description says what a role does. The delegation of authority matrix says which decisions the role may approve and within what limits. A role can have a broad job description and very limited approval authority.' },
      { q: 'Should the delegation of authority include amounts for every decision?', a: 'No. Some decisions are about type, not amount: opening a bank account, changing a vendor’s bank details or signing a related party contract should have a fixed approver regardless of value. Amounts suit recurring decisions such as purchases, payments and discounts.' },
      { q: 'Can the CEO approve anything?', a: 'Only within the authority the board delegated. Matters the board reserved for itself, and anything above the CEO’s tier, go to the board or the committee it named. Unlimited authority for one person defeats the purpose of the matrix.' },
      { q: 'How do you handle approvals when an approver is on leave?', a: 'Name a delegate in the matrix for each approver, require the delegation to be recorded with start and end dates, and never allow approvers to share logins. The delegate cannot approve their own requests.' },
      { q: 'Is a DOA matrix required by law?', a: 'Laws and regulations generally require the board to oversee management and internal control rather than prescribing a matrix format. In practice, auditors, lenders and regulators expect a documented, approved delegation of authority, and it is hard to show effective control without one.' }
    ],
    sources: [
      { label: 'COSO, Internal Control: Integrated Framework (2013)', url: 'https://www.coso.org/guidance-on-ic' },
      { label: 'The IIA, The IIA’s Three Lines Model: an update of the Three Lines of Defense', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense' },
      { label: 'Capital Market Authority, Corporate Governance Regulations', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: 'Odoo documentation, Request managers approval for expensive purchase orders (version 13.0)', url: 'https://www.odoo.com/documentation/user/13.0/purchase/purchases/rfq/approvals.html' }
    ]
  },
  ar: {
    slug: 'delegation-of-authority-matrix',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر أمر شراء يمر بخطوات الاعتماد، مع معتمد ثانٍ فوق حد الصلاحية، والأمر المعتمد باللون السماوي.' },
    date: '2026-10-11',
    updated: '2026-12-09',
    title: 'مصفوفة الصلاحيات المالية: كيف تبنيها وتحدد حدود الاعتماد وتربطها بدليل السياسات والإجراءات المالية',
    metaTitle: 'مصفوفة الصلاحيات المالية: الهيكل وحدود الاعتماد',
    dek: 'مصفوفة الصلاحيات تحدد من يحق له إلزام المنشأة ماليًا وبأي شروط. نشرح هنا هيكلها، وطريقة تحديد حدود الاعتماد بمنهجية لا بالعادة، وموقعها من دليل السياسات والإجراءات المالية، وكيف تُطبَّق داخل أودو.',
    description: 'مصفوفة الصلاحيات المالية: هيكلها، وتحديد حدود الاعتماد بمنهجية، وربطها بدليل السياسات والإجراءات المالية، وتطبيق الاعتمادات في أودو.',
    keywords: [
      'مصفوفة الصلاحيات المالية',
      'جدول تفويض الصلاحيات',
      'لائحة الصلاحيات المالية والإدارية',
      'دليل السياسات والإجراءات المالية',
      'حدود الاعتماد المالي',
      'نموذج مصفوفة الصلاحيات',
      'مصفوفة الاعتمادات في نظام {lat}ERP{/lat}'
    ],
    about: ['تفويض الصلاحيات', 'دليل السياسات والإجراءات المالية', 'الرقابة الداخلية (إطار {lat}COSO 2013{/lat})', 'الفصل بين المهام', 'الاعتمادات في أودو'],
    answer: 'مصفوفة الصلاحيات المالية جدول يعتمده مجلس الإدارة يحدد لكل نوع من القرارات من يبادر ومن يراجع ومن يعتمد ومن يُبلَّغ، وإلى أي حد. وهي جزء من دليل السياسات والإجراءات المالية، وتُبنى حدودها على الأهمية النسبية والمخاطر لا على أرقام مستديرة، وتُفرض في نظام تخطيط الموارد حتى لا تتجاوز أي معاملة صلاحية من اعتمدها.',
    takeaways: [
      'المصفوفة وثيقة على مستوى المجلس: تقترحها الإدارة ويعتمدها المجلس، ولا يوسعها غيره.',
      'ابنِ كل سطر على نوع القرار وأربعة أدوار: المبادرة والمراجعة والاعتماد والإبلاغ؛ والمبالغ تأتي في الآخر.',
      'حدد الحدود بمنهجية مكتوبة مرتبطة بالأهمية النسبية والمخاطر، واحتفظ بأوراق العمل التي أنتجت كل مستوى.',
      'دليل السياسات يشرح القاعدة، والمصفوفة تحدد من يطبقها، والنظام يفرضها.',
      'اختبر المصفوفة كل ربع سنة: تجزئة الطلبات، والاعتماد خارج الصلاحية، والتفويضات التي لم تنتهِ.'
    ],
    body: [
      { p: 'معظم الشركات التي نراجعها لديها مصفوفة صلاحيات. وقليل منها لديه مصفوفة تطابق ما يحدث فعلًا. والنمط المتكرر جدول اعتمده المجلس قبل سنوات، بمبالغ لا يستطيع أحد تفسيرها، ووظائف لم تعد موجودة، ونظام محاسبي مضبوط على حدود مختلفة. وحين يسأل مراجع الحسابات أو المستثمر عمن اعتمد عقدًا كبيرًا، تكون الإجابة الصادقة غالبًا: المدير العام، لأنه يعتمد كل شيء.' },
      { p: 'يعرض هذا المقال هيكل مصفوفة الصلاحيات المالية، وطريقة تحديد حدود الاعتماد بمنهجية يمكن الدفاع عنها، وموقع المصفوفة من دليل السياسات والإجراءات المالية، وكيف تنتقل إلى أودو. وهو موجه إلى المديرين الماليين ومجالس إدارة الشركات المتوسطة في مصر والسعودية. ولا يقترح مبالغ بعينها، لأن المبالغ المناسبة تتوقف على حجم المنشأة وأهميتها النسبية ومخاطرها.' },
      { h2: 'ما مصفوفة الصلاحيات المالية؟' },
      { p: 'مصفوفة الصلاحيات (وتُسمى أيضًا جدول تفويض الصلاحيات أو لائحة الصلاحيات المالية والإدارية) جدول يسرد القرارات التي تتخذها المنشأة، ويحدد لكل قرار من يبادر به ومن يراجعه ومن يعتمده ومن يُبلَّغ به، وفي أي حدود. وهي تحوّل سلطة المجلس العامة في إدارة الشركة إلى صلاحيات محددة قابلة للاختبار تشغلها وظائف مسماة.' },
      { p: 'وفي إطار الرقابة الداخلية المتكامل الصادر عن {lat}COSO{/lat} عام {lat}2013{/lat}، يُعد تحديد الهياكل وخطوط رفع التقارير والصلاحيات والمسؤوليات المناسبة أحد مبادئ بيئة الرقابة، ويُعد تطبيق أنشطة الرقابة من خلال السياسات والإجراءات أحد مبادئ أنشطة الرقابة. والمصفوفة هي الموضع الذي يتجسد فيه المبدآن. ويصف نموذج الخطوط الثلاثة الصادر عن معهد المراجعين الداخليين السلسلة نفسها: الجهة الحاكمة تفوض المسؤولية والموارد إلى الإدارة وتشرف على استخدامها.' },
      { h2: 'من يعتمد تفويض الصلاحيات ومن يملك تعديله؟' },
      { p: 'يعتمد مجلس الإدارة المصفوفة بناءً على اقتراح الإدارة التنفيذية، ولا يملك توسيعها غيره. وللإدارة أن تقترح التعديلات، وأن تفوض بدورها في حدود صلاحياتها إذا سمحت المصفوفة بالتفويض اللاحق، لكنها لا تمنح نفسها صلاحية تزيد على ما منحه المجلس.' },
      { p: 'وفي الشركات السعودية المدرجة، تحدد لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية وظائف المجلس وتوزيع الاختصاصات بينه وبين الإدارة التنفيذية، فتُقرأ المصفوفة معها ومع النظام الأساس للشركة، مع التحقق من نص المادة الساري على موقع الهيئة. وفي الشركات المصرية، يحدد النظام الأساسي وقرارات مجلس الإدارة من يملك إلزام الشركة، فلا يجوز أن تتعارض المصفوفة معهما. وتفويض الصلاحية لا يعفي المجلس من مسؤوليته عن القرار.' },
      { h2: 'كيف تبني هيكل جدول تفويض الصلاحيات؟' },
      { p: 'ابنِ الأسطر على القرارات لا على الإدارات. فالمصفوفة الجيدة تضم قائمة قصيرة من أنواع القرارات مجمعة حسب الدورة، وأعمدة موحدة لكل سطر.' },
      { table: {
        caption: 'هيكل نموذجي لمصفوفة الصلاحيات المالية (المبالغ متروكة فارغة عمدًا)',
        head: ['العمود', 'محتواه', 'مثال'],
        rows: [
          ['المرجع', 'رمز ثابت يُستخدم في الدليل وفي إعدادات النظام', '{lat}P2P-03{/lat}'],
          ['نوع القرار', 'القرار مكتوبًا بفعل ومفعول', 'اعتماد أمر شراء لبضائع أو خدمات'],
          ['المبادرة', 'الوظيفة التي تُعد الطلب', 'مسؤول المشتريات'],
          ['المراجعة', 'الوظيفة التي تفحصه قبل الاعتماد', 'صاحب الموازنة'],
          ['الاعتماد، من المستوى الأول إلى الأخير', 'الوظيفة التي تعتمد في حدود كل مستوى', 'مدير المشتريات حتى [المستوى الأول]؛ المدير المالي حتى [المستوى الثاني]؛ الرئيس التنفيذي حتى [المستوى الثالث]'],
          ['محجوز للمجلس', 'قرارات لا يتخذها إلا المجلس أيًا كان المبلغ', 'عقود الأطراف ذات العلاقة خارج النشاط المعتاد'],
          ['الإبلاغ', 'من يجب إبلاغه بعد الاعتماد', 'الإدارة المالية، للالتزامات فوق [المستوى الثاني]'],
          ['الشروط', 'الموازنة، وعروض الأسعار، والمراجعة القانونية، والاستقلال عن مقدم الطلب', 'ضمن الموازنة المعتمدة؛ ثلاثة عروض فوق [المستوى الأول]'],
          ['الدليل', 'أين يُسجَّل الاعتماد', 'الاعتماد في سجل أمر الشراء داخل النظام']
        ]
      } },
      { p: 'ومن المجموعات المعتادة لأنواع القرارات: النفقات الرأسمالية؛ والمشتريات والعقود؛ وبيانات الموردين والعملاء الأساسية؛ وتسعير المبيعات والخصومات وحدود الائتمان؛ والمدفوعات والخزينة، بما فيها فتح الحسابات البنكية وتحديد المفوضين بالتوقيع؛ والرواتب والتعيين؛ والقيود اليومية والإعدامات؛ والإقرارات الضريبية؛ والالتزامات القانونية كالضمانات والتسويات. واحتفظ بالمسائل المحجوزة للمجلس (كالاقتراض فوق حد معين، والضمانات، وتعاملات الأطراف ذات العلاقة، والتصرف في الأصول الرئيسية) في قائمة مستقلة حتى لا تُفوَّض سهوًا.' },
      { p: 'وحدد في المصفوفة نفسها قواعد التفويض اللاحق: هل يجوز لصاحب الصلاحية أن يفوضها إلى من دونه، وبأي شكل، ولأي مدة. والقاعدة التي نوصي بها أن يكون التفويض اللاحق مكتوبًا ومحدد المدة ومسجلًا في النظام، وألا يتجاوز صلاحية المفوِّض نفسه، وألا يُستخدم لتجاوز شرط الاستقلال، فلا يعتمد البديل طلبًا أعده بنفسه. كذلك اكتب الصلاحيات بأسماء الوظائف لا بأسماء الأشخاص، حتى تبقى المصفوفة صالحة حين يتغير شاغلو الوظائف، واحتفظ بقائمة منفصلة يحدّثها قسم الموارد البشرية بأسماء شاغلي كل وظيفة وتواريخ تعيينهم، لأن اختبار الصلاحية يحتاج إلى معرفة من كان يشغل الوظيفة في تاريخ الاعتماد.' },
      { h2: 'كيف تحدد حدود الاعتماد المالي دون تخمين؟' },
      { p: 'ينبغي أن تأتي حدود الاعتماد من منهجية مكتوبة، لا مما كانت تستخدمه شركة سابقة. والمنهجية الآتية تنتج مستويات يمكن شرحها للمراجع أو للمجلس.' },
      { ol: [
        'ابدأ بالأهمية النسبية. خذ الأهمية النسبية الإجمالية التي يستخدمها مراجع الحسابات، أو أهميتك النسبية التخطيطية، كما نشرح في [[blog/materiality-isa-320-threshold/|تحديد الأهمية النسبية وفق معيار {lat}ISA 320{/lat}]]. وينبغي أن يقع أعلى مستوى إداري دون المستوى الذي يصبح عنده خطأ واحد جوهريًا للقوائم المالية بفارق واضح.',
        'افحص مجتمع المعاملات. استخرج من النظام أوامر الشراء والمدفوعات والعقود لسنة كاملة، وانظر كيف تتوزع حسب القيمة. فالمستويات ينبغي أن تقسم المجتمع بحيث يرى كل معتمد حجمًا يمكنه التعامل معه، ويرى المعتمدون الأعلى المعاملات القليلة التي تحمل معظم القيمة.',
        'رجّح بالمخاطر لا بالقيمة وحدها. فالنفقات الرأسمالية، والموردون الجدد، والأطراف ذات العلاقة، والمدفوعات النقدية، وتغيير البيانات البنكية، تستحق حدودًا أدنى أو معتمدًا ثانيًا حتى لو صغرت المبالغ.',
        'اربط بالموازنة. داخل بند موازنة معتمد يمكن أن تتسع الصلاحية؛ وخارج الموازنة تضيق، أو يرتفع القرار مستوى.',
        'دوّن أوراق العمل. احتفظ بالتحليل الذي أنتج كل مستوى مع مذكرة المجلس، لتبدأ المراجعة التالية من دليل.'
      ] },
      { p: 'وقاعدتان تمنعان أشيع صور الالتفاف. الأولى أن الحد يُطبَّق على إجمالي قيمة الالتزام، بما فيه كامل مدة العقد والأوامر المرتبطة به، لا على كل فاتورة على حدة. والثانية أن تجزئة الالتزام للبقاء دون الحد مخالفة للمصفوفة في ذاتها، وينبغي أن ينص الدليل على ذلك صراحة.' },
      { h2: 'ما علاقة المصفوفة بدليل السياسات والإجراءات المالية؟' },
      { p: 'يشرح دليل السياسات والإجراءات المالية القواعد والخطوات، وتحدد المصفوفة من يطبقها وفي أي حدود. فاجعل المصفوفة ملحقًا يُحيل إليه كل إجراء برقمه المرجعي، حتى لا يستلزم تعديل الحدود إعادة كتابة كل إجراء.' },
      { table: {
        caption: 'دليل السياسات والإجراءات المالية: فصول مقترحة وصلتها بالمصفوفة',
        head: ['الفصل', 'ما يغطيه', 'أسطر المصفوفة التي يعتمد عليها'],
        rows: [
          ['الحوكمة والصلاحيات', 'الغرض والنطاق ومالك الدليل ودورة المراجعة وطريقة اعتماد الاستثناءات', 'كل الأسطر؛ قائمة المسائل المحجوزة للمجلس'],
          ['دورة الشراء والسداد', 'الطلبات والعروض والأوامر والاستلام والمطابقة الثلاثية وبيانات الموردين والمدفوعات', 'المشتريات، بيانات الموردين، المدفوعات'],
          ['دورة البيع والتحصيل', 'قبول العملاء وحدود الائتمان والتسعير والخصومات والفوترة والتحصيل والإعدام', 'الائتمان، التسعير، الإعدامات'],
          ['الخزينة والنقدية', 'الحسابات البنكية والمفوضون بالتوقيع والنقدية والعهد والتنبؤ النقدي', 'الحسابات البنكية، المدفوعات'],
          ['الأصول الثابتة', 'الرسملة والإضافات والاستبعادات والهبوط في القيمة', 'النفقات الرأسمالية، الاستبعادات'],
          ['الرواتب', 'التعيين وتعديل الرواتب وتشغيل مسير الرواتب واعتماده', 'التعيين، الرواتب'],
          ['الإقفال والتقارير', 'القيود اليومية والتسويات وتقويم الإقفال وإعداد التقارير', 'القيود اليدوية، الإعدامات'],
          ['الضرائب', 'التقويم الضريبي وإعداد الإقرارات ومراجعتها والمراسلات مع الجهة الضريبية', 'الإقرارات والتسويات الضريبية']
        ]
      } },
      { p: 'وينبغي أن يحدد كل إجراء الضابط الرقابي الذي يثبت تطبيق القاعدة، كالمطابقة الثلاثية بين أمر الشراء والاستلام والفاتورة. فالدليل الذي يصف الخطوات دون دليل إثبات لا يمكن اختباره.' },
      { h2: 'كيف تنقل مصفوفة الاعتمادات إلى أودو؟' },
      { p: 'اضبط أودو انطلاقًا من المصفوفة، لا العكس. فكل سطر ينبغي أن يقابله إجراء في النظام إما يوقف الخطوة التالية حتى يُسجَّل الاعتماد، وإما يترك سجلًا قابلًا للمراجعة. وتتضمن إعدادات المشتريات في أودو منذ إصدارات عديدة خيار اعتماد الأوامر، بحيث تحتاج الأوامر التي تتجاوز مبلغًا محددًا في الإعدادات إلى اعتماد المدير؛ ويغطي تطبيق الموافقات (في نسخة {lat}Enterprise{/lat}) وقواعد الأتمتة الفئات وتعدد المعتمدين. ويشرح دليلنا عن [[blog/odoo-20-purchase-approvals-automation/|اعتمادات المشتريات وأتمتتها في أودو {lat}20{/lat}]] ربط كل حدث بإجراء النظام تفصيلًا.' },
      { ul: [
        'أعطِ كل رقم مرجعي في المصفوفة اسمًا مطابقًا لفئة الموافقة أو القاعدة في أودو، ليمكن تتبع الدليل في الاتجاهين.',
        'تأكد أن المعتمد مستقل عمن يعتمد عمله، كما نشرح في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في أودو]].',
        'قيّد من يملك تعديل إعدادات الاعتماد ومجموعات المستخدمين، وراجع هذه التعديلات شهريًا.',
        'سجّل التفويضات المؤقتة (الإجازات والغياب) في النظام بتاريخ بداية ونهاية، لا بمشاركة اسم المستخدم وكلمة المرور.',
        'أعدّ تقريرًا شهريًا بالأوامر التي تقع دون أحد المستويات بقليل، والفواتير دون أوامر شراء، والمدفوعات المصروفة خارج المصفوفة.'
      ] },
      { quote: 'حد اعتماد لا يستطيع أحد تفسيره سيُتجاهل. وحد اعتماد لا يفرضه النظام سيُفاوَض عليه.' },
      { h2: 'كم مرة تُراجَع لائحة الصلاحيات المالية والإدارية؟' },
      { p: 'راجع المصفوفة مرة سنويًا على الأقل، وكلما تغير الهيكل التنظيمي أو نموذج العمل أو النظام المحاسبي. وينبغي أن تختبرها المراجعة الداخلية خلال السنة. واختبار ربع سنوي يستغرق يومًا يغطي عادة الأساسيات:' },
      { ol: [
        'اسحب عينة من الاعتمادات في كل دورة وتحقق أن كل معتمد كان يملك الصلاحية في تاريخ الاعتماد.',
        'ابحث عن التزامات جُزئت إلى عدة أوامر أو عقود تقع دون أحد المستويات بقليل.',
        'استخرج الاعتمادات التي أجراها من غادروا أو تغيرت وظائفهم، والتفويضات التي تجاوزت تاريخ انتهائها.',
        'قارن إعدادات الاعتماد في أودو بالمصفوفة المعتمدة من المجلس، وفسّر كل فرق.',
        'ارفع النتائج إلى لجنة المراجعة كما ينبغي أن تنص لائحتها؛ راجع [[blog/audit-committee-charter-template/|نموذج لائحة عمل لجنة المراجعة]].'
      ] },
      { p: 'والملاحظة ليست دليل مخالفة متعمدة. فالاعتماد خارج المصفوفة مؤشر يحتاج إلى تفسير: غالبًا ما يكون سببه مصفوفة قديمة، وأحيانًا ضعف في الضابط، ونادرًا أمرًا أخطر يستدعي فحصًا منظمًا.' },
      { h2: 'ما أشيع أخطاء مصفوفة الصلاحيات؟' },
      { ul: [
        'حدود منسوخة من شركة أخرى دون صلة بالأهمية النسبية أو المخاطر.',
        'شخص واحد يملك عمليًا صلاحية مطلقة، مع مصفوفة معتمدة لا تُطبَّق.',
        'ربط الصلاحية بالأشخاص لا بالوظائف، فتنكسر المصفوفة مع كل استقالة.',
        'غياب قائمة المسائل المحجوزة للمجلس، فتعتمد الإدارة الضمانات أو عقود الأطراف ذات العلاقة.',
        'حدود لكل فاتورة بدلًا من كل التزام، وهو ما يشجع على التجزئة.',
        'نظام مضبوط على حدود مختلفة عن المصفوفة المعتمدة، دون أن يطابق أحد بينهما.'
      ] },
      { p: 'يصمم فريق [[services/internal-audit/|المراجعة الداخلية]] في {lat}MFT{/lat} مصفوفات الصلاحيات وأدلة السياسات المالية ويختبرها، ويضبط [[services/odoo-erp/|فريق أودو]] الاعتمادات التي تفرضها. وللوثائق المرتبطة بالحوكمة، راجع صفحة [[tools/templates/|النماذج المجانية]] ودليلنا عن [[blog/family-business-governance-egypt/|حوكمة الشركات العائلية في مصر]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية. فصلاحيات المجلس وقواعد التفويض تتوقف على النظام الأساسي للشركة والأنظمة والقوانين السارية عليها؛ فتحقق منها مع مستشارك القانوني قبل اعتماد المصفوفة.' }
    ],
    faq: [
      { q: 'ما الفرق بين مصفوفة الصلاحيات والوصف الوظيفي؟', a: 'الوصف الوظيفي يحدد ما تؤديه الوظيفة. أما مصفوفة الصلاحيات فتحدد القرارات التي يحق لشاغل الوظيفة اعتمادها وفي أي حدود. وقد يكون للوظيفة وصف واسع وصلاحية اعتماد محدودة جدًا.' },
      { q: 'هل يجب أن تتضمن المصفوفة مبلغًا لكل قرار؟', a: 'لا. فبعض القرارات تتعلق بالنوع لا بالمبلغ: فتح حساب بنكي، أو تغيير البيانات البنكية لمورد، أو توقيع عقد مع طرف ذي علاقة، ينبغي أن يكون لها معتمد ثابت أيًا كانت القيمة. أما المبالغ فتناسب القرارات المتكررة كالمشتريات والمدفوعات والخصومات.' },
      { q: 'هل يحق للرئيس التنفيذي اعتماد أي شيء؟', a: 'في حدود ما فوضه المجلس فقط. فالمسائل التي احتفظ بها المجلس لنفسه، وما يتجاوز مستوى الرئيس التنفيذي، تُرفع إلى المجلس أو اللجنة التي يسميها. والصلاحية المطلقة لشخص واحد تُفرغ المصفوفة من غرضها.' },
      { q: 'كيف تُدار الاعتمادات عند غياب المعتمد؟', a: 'سمِّ بديلًا في المصفوفة لكل معتمد، واشترط تسجيل التفويض بتاريخ بداية ونهاية، ولا تسمح بمشاركة بيانات الدخول. ولا يجوز للبديل أن يعتمد طلباته هو.' },
      { q: 'هل مصفوفة الصلاحيات إلزامية نظامًا؟', a: 'تُلزم الأنظمة والقوانين عادة المجلس بالإشراف على الإدارة والرقابة الداخلية، دون أن تفرض شكلًا محددًا للمصفوفة. لكن المراجعين والبنوك والجهات الرقابية يتوقعون عمليًا تفويضًا موثقًا ومعتمدًا، ويصعب إثبات فاعلية الرقابة من دونه.' }
    ],
    sources: [
      { label: '{lat}COSO{/lat}، إطار الرقابة الداخلية المتكامل ({lat}2013{/lat})', url: 'https://www.coso.org/guidance-on-ic' },
      { label: 'معهد المراجعين الداخليين {lat}(IIA){/lat}، نموذج الخطوط الثلاثة: تحديث لنموذج خطوط الدفاع الثلاثة', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense' },
      { label: 'هيئة السوق المالية، لائحة حوكمة الشركات', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: 'وثائق أودو، طلب اعتماد المدير لأوامر الشراء المرتفعة (الإصدار {lat}13.0{/lat})', url: 'https://www.odoo.com/documentation/user/13.0/purchase/purchases/rfq/approvals.html' }
    ]
  }
};
