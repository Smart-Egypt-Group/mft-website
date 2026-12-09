// 106. Building a risk register: identification, likelihood x impact scoring, owners, key risk indicators, review cycle, and a template structure
module.exports = {
  en: {
    slug: 'risk-register',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a five by five grid of likelihood and impact, with a few risks plotted as points and one moving from the upper corner toward the centre, traced in cyan.' },
    date: '2026-12-09',
    title: 'Risk register: how to build one that management actually uses, with scoring, owners, KRIs and a template structure',
    metaTitle: 'Risk Register: How to Build One, With a Template',
    dek: 'A risk register is only useful if it changes decisions. Here is how to identify risks, score them on likelihood and impact, assign owners, attach key risk indicators and run a review cycle, with a column-by-column template structure for a mid-size company.',
    description: 'How to build a risk register: identifying risks, likelihood and impact scoring, risk owners, key risk indicators, review cycle and a template structure.',
    keywords: [
      'risk register',
      'risk register template',
      'how to create a risk register',
      'likelihood and impact matrix',
      'key risk indicators examples',
      'inherent and residual risk',
      'risk owner responsibilities'
    ],
    about: ['Risk register', 'Enterprise risk management', 'COSO ERM (2017)', 'ISO 31000:2018', 'Key risk indicators'],
    answer: 'A risk register is a structured record of the risks that could stop a company meeting its objectives, with each risk’s cause, likelihood and impact score, owner, existing controls, residual score, planned response and key risk indicators. Management updates it regularly, the board or audit committee reviews it, and internal audit uses it to plan its work.',
    takeaways: [
      'Write each risk as cause, event and consequence; a one-word risk like “liquidity” cannot be owned or measured.',
      'Score inherent risk before controls and residual risk after them, on a scale with written definitions for every level.',
      'Every risk has one named owner at management level, not a department.',
      'Key risk indicators look forward and have thresholds that trigger action; they are not the same as KPIs.',
      'Review the top risks monthly or quarterly, the full register at least yearly, and after any major change.'
    ],
    body: [
      { p: 'Many companies have a risk register that was built once for a board meeting, an investor or a lender, and then left in a shared folder. It lists twenty risks with colours, but nobody can say what changed since last year, who is acting on which risk, or how anyone would know a risk was getting worse. A register like that satisfies a request; it does not manage anything.' },
      { p: 'This guide explains how to build a risk register that management uses: how to identify and describe risks, how to score them, who owns them, how key risk indicators work, and how to keep the register alive. It closes with a template structure you can copy into a spreadsheet or a governance tool.' },
      { h2: 'What is a risk register?' },
      { p: 'A risk register is a record of information about identified risks. For each risk it holds a description, the objective it threatens, an assessment of likelihood and impact, the owner, the existing controls, the remaining (residual) risk, the planned response and the indicators used to monitor it. ISO 31000:2018 defines risk as the effect of uncertainty on objectives, so a register only makes sense once the objectives are clear.' },
      { p: 'In COSO’s Enterprise Risk Management: Integrating with Strategy and Performance (2017), identifying, assessing, prioritising and responding to risk sit in the Performance component, and reporting on risk sits in the Information, Communication and Reporting component. In COSO’s internal control framework, risk assessment is one of the five components; see our guide to the [[blog/coso-internal-control-framework/|COSO internal control framework]]. The register is the working document behind both.' },
      { h2: 'How do you identify risks for the register?' },
      { p: 'Start from objectives, not from a generic list. Take the company’s strategic and operating objectives for the year and ask, for each one, what could stop it, make it late or make it more expensive. Then add the risks that every company carries: financial reporting, tax compliance, cash and liquidity, fraud, technology and data, key people, and legal and regulatory change.' },
      { ul: [
        'Workshops with each function head, using the objectives as the agenda.',
        'Past events: losses, near misses, audit findings, tax assessments, customer complaints.',
        'External sources: regulatory changes, sector reports, the auditor’s management letter.',
        'Data: trends in ERP data that point to emerging problems, such as rising overdue receivables or manual journal volumes.',
        'Change: a new ERP, a new market, an acquisition, a change in ownership or senior management.'
      ] },
      { p: 'Describe each risk in three parts: cause, event and consequence. “Liquidity risk” is a category. “Because two customers account for a large share of receivables and pay late, the company may be unable to meet supplier payments in peak season, leading to supply interruptions and penalty costs” is a risk that someone can own, score and act on.' },
      { h2: 'How do you score risks with a likelihood and impact matrix?' },
      { p: 'Score each risk on likelihood and impact using a scale with written definitions, then combine the two. A five-point scale for each is common; the definitions below are an illustration and should be calibrated to your company, especially the impact levels, which should be linked to materiality and to the board’s risk appetite.' },
      { table: {
        caption: 'Illustrative likelihood and impact scales (calibrate to your company)',
        head: ['Score', 'Likelihood (over the planning horizon)', 'Impact (choose the highest that applies)'],
        rows: [
          ['1', 'Rare: not expected, could happen in exceptional circumstances', 'Minor: absorbed in normal operations; no external visibility'],
          ['2', 'Unlikely: could happen, but not expected', 'Moderate: noticeable effect on one objective; handled within budget'],
          ['3', 'Possible: has happened before here or in peers', 'Significant: delays an objective; management attention needed'],
          ['4', 'Likely: expected to happen at some point', 'Major: material effect on results, a regulator or a key customer'],
          ['5', 'Almost certain: expected to happen, or already happening', 'Severe: threatens a strategic objective, licence or financing']
        ]
      } },
      { p: 'Multiply or combine the two scores to rank risks, and plot them on a five by five heat map. Two cautions. A score is a ranking tool, not a measurement: two risks with the same score can need very different responses. And define what each band means for action, for example which scores need a board-approved response plan and which can be accepted by the owner.' },
      { h3: 'Inherent and residual risk' },
      { p: 'Score each risk twice. Inherent risk is the level before considering controls; residual risk is the level after existing controls. The gap between the two shows how much the company relies on its controls, which tells internal audit where testing matters most. If residual risk is above appetite, the register must show a planned response with an owner and a date.' },
      { h2: 'Who owns each risk, and what does a risk owner do?' },
      { p: 'Each risk has one owner: a named manager with the authority to act on it, not a department or a committee. The owner keeps the description and scores current, makes sure the controls operate, delivers the response plan, watches the key risk indicators and reports changes. Control owners can be different people; the risk owner is accountable for the whole picture.' },
      { p: 'This follows the IIA’s Three Lines Model: management (first line) owns and manages risk; specialist functions such as risk, compliance or finance (second line) support and challenge; internal audit (third line) gives independent assurance to the governing body. A register maintained only by the risk or audit function, with no management owners, breaks that model.' },
      { h2: 'What are key risk indicators, with examples?' },
      { p: 'Key risk indicators (KRIs) are metrics that give early warning that a risk is increasing. COSO’s thought paper on developing KRIs distinguishes them from key performance indicators: KPIs mostly report past performance, while KRIs are chosen to signal changes in risk exposure ahead of time. Each KRI needs a definition, a data source, a frequency, a threshold and an action when the threshold is crossed.' },
      { table: {
        caption: 'Examples of key risk indicators for common finance risks (thresholds set by each company)',
        head: ['Risk', 'Example KRI', 'Typical source'],
        rows: [
          ['Customer concentration and collections', 'Share of receivables overdue beyond the agreed terms, for the largest customers', 'ERP receivables ageing'],
          ['Liquidity', 'Weeks of cover in the rolling cash forecast', 'Treasury forecast'],
          ['Financial reporting errors', 'Number and value of manual journal entries posted after the close date', 'ERP journal data'],
          ['Tax compliance', 'E-invoices rejected or not reported within the authority’s timeframe', 'E-invoicing portal and ERP'],
          ['Access and segregation of duties', 'Users holding conflicting rights without an approved exception', 'ERP access review'],
          ['Key people', 'Finance roles without a trained backup', 'HR records']
        ]
      } },
      { p: 'Where the data sits in the ERP, KRIs can be calculated automatically, which keeps them honest. A KRI updated by hand once a quarter tends to be updated when someone remembers.' },
      { h2: 'What should a risk register template include?' },
      { p: 'The template structure below covers what most mid-size companies need. Keep it on one sheet per risk category or one row per risk; what matters is that every column is filled for the top risks.' },
      { table: {
        caption: 'Risk register: a template structure, column by column',
        head: ['Column', 'What to write'],
        rows: [
          ['Risk ID', 'Stable reference, for example FIN-04'],
          ['Category', 'Strategic, operational, financial, compliance, technology'],
          ['Objective affected', 'The objective the risk threatens'],
          ['Risk description', 'Cause, event and consequence in one or two sentences'],
          ['Owner', 'One named manager'],
          ['Inherent likelihood, impact and score', 'Before controls, using the written scales'],
          ['Key existing controls', 'The controls relied on, with control owners'],
          ['Residual likelihood, impact and score', 'After existing controls'],
          ['Appetite and response', 'Accept, reduce, transfer or avoid, and why'],
          ['Action plan', 'Actions, owner, due date and status'],
          ['KRIs and thresholds', 'Indicator, source, frequency, threshold, current value'],
          ['Trend and last review', 'Up, stable or down since last review; date and reviewer']
        ]
      } },
      { h2: 'How often should a risk register be reviewed?' },
      { p: 'A practical cycle for a mid-size company:' },
      { ul: [
        'Monthly: owners update KRIs and action status for the top risks; the finance or risk lead consolidates exceptions.',
        'Quarterly: the management committee reviews the top risks, threshold breaches and overdue actions, and decides on changes.',
        'Quarterly or at each meeting: the audit committee or board reviews the top risks and the trend, as its charter should require; see our [[blog/audit-committee-charter-template/|audit committee charter template]].',
        'Yearly: a full refresh against the new objectives and budget, and a check that the scales and appetite still fit.',
        'Ad hoc: after a major event, such as an acquisition, an ERP change, a significant loss or a new regulation.'
      ] },
      { p: 'For Saudi listed companies, the CMA Corporate Governance Regulations include a chapter on the risk management committee and its duties; check the current text for what applies to your company. For other companies the cycle above is good practice, not a legal requirement.' },
      { quote: 'A risk register that has not changed in a year is not describing the company. It is describing the meeting where it was written.' },
      { h2: 'How does internal audit use the risk register?' },
      { p: 'Internal audit uses the register as one input to its risk-based plan, not as a substitute for its own assessment. It tests whether the controls listed as key actually work, challenges scores that look optimistic, and reports when residual risk is understated. The approach is explained in [[blog/why-internal-audit-matters/|why internal audit matters]], and the use of data and AI in planning in [[blog/ai-internal-audit-risk-assessment-planning/|AI in internal audit risk assessment and planning]].' },
      { h2: 'What are the most common risk register mistakes?' },
      { ul: [
        'Risks described in one word, with no cause or consequence.',
        'Scores with no written definitions, so every manager scores differently.',
        'Owners that are departments or committees, so nobody acts.',
        'No residual score, so the register cannot show what controls achieve.',
        'KRIs that are really KPIs, or indicators with no threshold or action.',
        'A register updated once a year for the board pack and never used in decisions.',
        'Authority to accept risk not linked to the [[blog/delegation-of-authority-matrix/|delegation of authority matrix]], so risks are accepted by people who cannot approve them.'
      ] },
      { p: 'MFT’s [[services/internal-audit/|internal audit team]] facilitates risk workshops, builds risk registers and KRIs from ERP data, and uses the register to plan risk-based internal audit for companies in Egypt and Saudi Arabia. Related templates are on our [[tools/templates/|free templates]] page.' },
      { p: 'This article is general information as of 9 December 2026. The scales and examples are illustrations; calibrate them to your company and to any regulatory requirements that apply to it.' }
    ],
    faq: [
      { q: 'What is the difference between a risk register and a risk matrix?', a: 'The risk matrix (or heat map) is the grid used to score and display risks by likelihood and impact. The risk register is the full record: descriptions, owners, controls, scores, responses and indicators. The matrix is one view of what the register holds.' },
      { q: 'How many risks should a risk register have?', a: 'There is no right number. What matters is that the top risks, the ones the board should discuss, are few enough to be discussed properly and are fully documented. Many companies keep a longer operational register and a short list of principal risks for the board.' },
      { q: 'What is the difference between inherent and residual risk?', a: 'Inherent risk is the level of risk before considering controls. Residual risk is the level that remains after existing controls. Comparing them shows how much the company depends on its controls and where testing is most valuable.' },
      { q: 'What are examples of key risk indicators?', a: 'Examples include the share of receivables overdue for the largest customers, weeks of cover in the cash forecast, manual journals posted after the close date, rejected e-invoices, and users with conflicting system rights. Each needs a threshold and an action when it is crossed.' },
      { q: 'Who should approve the risk register?', a: 'Management prepares and owns it. The board, usually through the audit or risk committee, reviews the principal risks, sets or approves risk appetite and challenges the responses. Accepting a risk above appetite should require approval at the level set in the delegation of authority.' }
    ],
    sources: [
      { label: 'ISO, ISO 31000 family: Risk management', url: 'https://www.iso.org/standards/popular/iso-31000-family' },
      { label: 'COSO, Enterprise Risk Management: Integrating with Strategy and Performance (executive summary)', url: 'https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf' },
      { label: 'COSO, Developing Key Risk Indicators to Strengthen Enterprise Risk Management (thought paper)', url: 'https://www.coso.org/_files/ugd/3059fc_6b2928dffbdf481dbf32971b3e9b9c85.pdf' },
      { label: 'The IIA, The IIA’s Three Lines Model: an update of the Three Lines of Defense', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense' },
      { label: 'Capital Market Authority, Corporate Governance Regulations', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: 'Ministry of Finance (Saudi Arabia), Risk management guide', url: 'https://www.mof.gov.sa/Documents/risk-management-guide.pdf' }
    ]
  },
  ar: {
    slug: 'risk-register',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شبكة خمسة في خمسة للاحتمالية والأثر، عليها مخاطر ممثلة بنقاط، وإحداها تتحرك من الزاوية العليا نحو الوسط بخط سماوي.' },
    date: '2026-12-09',
    title: 'سجل المخاطر: كيف تبني سجلًا تستخدمه الإدارة فعلًا، مع التقييم والملّاك ومؤشرات المخاطر الرئيسية ونموذج جاهز للهيكل',
    metaTitle: 'سجل المخاطر: طريقة إعداده ونموذج لهيكله',
    dek: 'سجل المخاطر لا قيمة له إن لم يغيّر القرارات. نشرح هنا كيف تحدد المخاطر، وتقيّمها بالاحتمالية والأثر، وتسند كل خطر إلى مالك، وتربطه بمؤشرات مخاطر رئيسية، وتديره بدورة مراجعة منتظمة، مع هيكل نموذجي عمودًا بعمود لشركة متوسطة.',
    description: 'سجل المخاطر: طريقة إعداده، وتحديد المخاطر، ومصفوفة الاحتمالية والأثر، وملّاك المخاطر، ومؤشرات المخاطر الرئيسية، ودورة المراجعة، ونموذج للهيكل.',
    keywords: [
      'سجل المخاطر',
      'نموذج سجل المخاطر',
      'طريقة إعداد سجل المخاطر',
      'مصفوفة المخاطر الاحتمالية والأثر',
      'مؤشرات المخاطر الرئيسية',
      'المخاطر المتأصلة والمتبقية',
      'مالك المخاطر'
    ],
    about: ['سجل المخاطر', 'إدارة المخاطر المؤسسية', 'إطار {lat}COSO ERM{/lat} ({lat}2017{/lat})', 'المعيار {lat}ISO 31000:2018{/lat}', 'مؤشرات المخاطر الرئيسية'],
    answer: 'سجل المخاطر سجل منظم للمخاطر التي قد تمنع المنشأة من تحقيق أهدافها، يتضمن لكل خطر سببه ودرجة احتماليته وأثره، ومالكه، والضوابط القائمة، والدرجة المتبقية، والاستجابة المخططة، ومؤشرات المخاطر الرئيسية. تحدّثه الإدارة بانتظام، ويراجعه المجلس أو لجنة المراجعة، وتستخدمه المراجعة الداخلية في تخطيط أعمالها.',
    takeaways: [
      'اكتب كل خطر بصيغة السبب والحدث والنتيجة؛ فخطر من كلمة واحدة مثل «السيولة» لا يمكن تملكه ولا قياسه.',
      'قيّم الخطر المتأصل قبل الضوابط والخطر المتبقي بعدها، على مقياس له تعريف مكتوب لكل مستوى.',
      'لكل خطر مالك واحد مسمى على مستوى الإدارة، لا إدارة أو قسم.',
      'مؤشرات المخاطر الرئيسية استشرافية ولها حدود تستدعي التصرف عند تجاوزها، وهي غير مؤشرات الأداء.',
      'راجع المخاطر الكبرى شهريًا أو ربع سنويًا، والسجل كاملًا مرة سنويًا على الأقل وبعد أي تغيير كبير.'
    ],
    body: [
      { p: 'لدى كثير من الشركات سجل مخاطر أُعدّ مرة واحدة لاجتماع مجلس أو لمستثمر أو لبنك، ثم تُرك في مجلد مشترك. يسرد عشرين خطرًا بألوان مختلفة، لكن أحدًا لا يستطيع أن يقول ما الذي تغير منذ العام الماضي، ولا من يعالج أي خطر، ولا كيف سيعرف أحد أن خطرًا ما يتفاقم. سجل كهذا يلبي طلبًا، لكنه لا يدير شيئًا.' },
      { p: 'يشرح هذا الدليل كيف تبني سجل مخاطر تستخدمه الإدارة فعلًا: كيف تحدد المخاطر وتصفها، وكيف تقيّمها، ومن يملكها، وكيف تعمل مؤشرات المخاطر الرئيسية، وكيف تبقي السجل حيًا. ويختم بهيكل نموذجي يمكنك نقله إلى جدول بيانات أو أداة حوكمة.' },
      { h2: 'ما سجل المخاطر؟' },
      { p: 'سجل المخاطر سجل للمعلومات المتعلقة بالمخاطر المحددة. ويتضمن لكل خطر وصفه، والهدف الذي يهدده، وتقييم احتماليته وأثره، ومالكه، والضوابط القائمة، والخطر المتبقي، والاستجابة المخططة، والمؤشرات المستخدمة لمتابعته. ويعرّف المعيار {lat}ISO 31000:2018{/lat} الخطر بأنه أثر عدم التأكد على الأهداف، فلا معنى للسجل قبل أن تتضح الأهداف.' },
      { p: 'وفي إطار إدارة المخاطر المؤسسية الصادر عن {lat}COSO{/lat} عام {lat}2017{/lat}، يقع تحديد المخاطر وتقييمها وترتيب أولوياتها والاستجابة لها ضمن مكون الأداء، ويقع الإبلاغ عن المخاطر ضمن مكون المعلومات والاتصال وإعداد التقارير. وفي إطار {lat}COSO{/lat} للرقابة الداخلية يُعد تقييم المخاطر أحد المكونات الخمسة؛ راجع دليلنا عن [[blog/coso-internal-control-framework/|إطار {lat}COSO{/lat} للرقابة الداخلية]]. والسجل هو وثيقة العمل وراء الإطارين.' },
      { h2: 'كيف تحدد المخاطر التي تدخل السجل؟' },
      { p: 'ابدأ من الأهداف لا من قائمة عامة. خذ الأهداف الاستراتيجية والتشغيلية للسنة، واسأل عن كل هدف: ما الذي قد يمنعه، أو يؤخره، أو يرفع كلفته؟ ثم أضف المخاطر التي تحملها كل منشأة: التقارير المالية، والالتزام الضريبي، والنقدية والسيولة، والاحتيال، والتقنية والبيانات، والأشخاص الرئيسيون، والتغيرات القانونية والتنظيمية.' },
      { ul: [
        'ورش عمل مع رؤساء الإدارات، يكون جدول أعمالها الأهداف نفسها.',
        'الأحداث السابقة: الخسائر، والحوادث التي كادت تقع، وملاحظات المراجعة، والربوط الضريبية، وشكاوى العملاء.',
        'المصادر الخارجية: التغييرات التنظيمية، وتقارير القطاع، وخطاب الإدارة من مراجع الحسابات.',
        'البيانات: اتجاهات في بيانات النظام تنبئ بمشكلات ناشئة، كارتفاع الذمم المتأخرة أو حجم القيود اليدوية.',
        'التغيير: نظام جديد، أو سوق جديدة، أو استحواذ، أو تغير في الملكية أو الإدارة العليا.'
      ] },
      { p: 'وصف كل خطر بثلاثة أجزاء: السبب والحدث والنتيجة. فعبارة «خطر السيولة» فئة لا خطر. أما عبارة «لأن عميلين يمثلان حصة كبيرة من الذمم المدينة ويتأخران في السداد، قد تعجز المنشأة عن سداد الموردين في موسم الذروة، فتتعطل الإمدادات وتتحمل غرامات» فهي خطر يمكن لشخص أن يملكه ويقيّمه ويتصرف حياله.' },
      { h2: 'كيف تقيّم المخاطر بمصفوفة الاحتمالية والأثر؟' },
      { p: 'قيّم كل خطر من حيث الاحتمالية والأثر على مقياس له تعريفات مكتوبة، ثم اجمع بينهما. والمقياس الخماسي لكل منهما شائع؛ والتعريفات الآتية للتوضيح فقط، وينبغي معايرتها على منشأتك، وخاصة مستويات الأثر التي يجب ربطها بالأهمية النسبية وبشهية المخاطر التي يعتمدها المجلس.' },
      { table: {
        caption: 'مقياسا الاحتمالية والأثر على سبيل التوضيح (عايرهما على منشأتك)',
        head: ['الدرجة', 'الاحتمالية (خلال أفق التخطيط)', 'الأثر (اختر أعلى ما ينطبق)'],
        rows: [
          ['{lat}1{/lat}', 'نادر: غير متوقع، وقد يقع في ظروف استثنائية', 'طفيف: تستوعبه العمليات المعتادة؛ لا يظهر خارجيًا'],
          ['{lat}2{/lat}', 'غير مرجح: قد يقع لكنه غير متوقع', 'متوسط: أثر ملحوظ على هدف واحد؛ يُعالج ضمن الموازنة'],
          ['{lat}3{/lat}', 'ممكن: وقع من قبل في المنشأة أو لدى نظيراتها', 'كبير: يؤخر هدفًا؛ يحتاج إلى اهتمام الإدارة'],
          ['{lat}4{/lat}', 'مرجح: يُتوقع وقوعه في وقت ما', 'جسيم: أثر جوهري على النتائج أو على علاقة بجهة رقابية أو عميل رئيسي'],
          ['{lat}5{/lat}', 'شبه مؤكد: متوقع الوقوع أو واقع فعلًا', 'حرج: يهدد هدفًا استراتيجيًا أو ترخيصًا أو تمويلًا']
        ]
      } },
      { p: 'اضرب الدرجتين أو اجمع بينهما لترتيب المخاطر، وضعها على خريطة حرارية خمسة في خمسة. ومع ذلك تنبيهان. الدرجة أداة ترتيب لا قياس: فخطران بالدرجة نفسها قد يحتاجان إلى استجابتين مختلفتين تمامًا. وحدد ما يعنيه كل نطاق من حيث التصرف، مثل الدرجات التي تحتاج إلى خطة استجابة يعتمدها المجلس، والدرجات التي يجوز للمالك قبولها.' },
      { h3: 'المخاطر المتأصلة والمتبقية' },
      { p: 'قيّم كل خطر مرتين. الخطر المتأصل هو المستوى قبل مراعاة الضوابط، والخطر المتبقي هو المستوى بعد الضوابط القائمة. والفرق بينهما يُظهر مدى اعتماد المنشأة على ضوابطها، وهو ما يدل المراجعة الداخلية على المواضع التي يهم فيها الاختبار أكثر. وإذا كان الخطر المتبقي أعلى من الشهية المعتمدة، وجب أن يُظهر السجل استجابة مخططة بمالك وتاريخ.' },
      { h2: 'من يملك كل خطر، وما دور مالك المخاطر؟' },
      { p: 'لكل خطر مالك واحد: مدير مسمى يملك صلاحية التصرف فيه، لا إدارة ولا لجنة. ويحافظ المالك على حداثة الوصف والدرجات، ويتأكد من تشغيل الضوابط، وينفذ خطة الاستجابة، ويتابع مؤشرات المخاطر الرئيسية، ويبلغ عن التغيرات. وقد يكون ملّاك الضوابط أشخاصًا آخرين، لكن مالك الخطر مسؤول عن الصورة كاملة.' },
      { p: 'وهذا ما يقرره نموذج الخطوط الثلاثة الصادر عن معهد المراجعين الداخليين: الإدارة (الخط الأول) تملك المخاطر وتديرها؛ والوظائف المتخصصة كالمخاطر والالتزام والمالية (الخط الثاني) تدعم وتتحدى؛ والمراجعة الداخلية (الخط الثالث) تقدم تأكيدًا مستقلًا للجهة الحاكمة. والسجل الذي تحتفظ به إدارة المخاطر أو المراجعة وحدها، دون ملّاك من الإدارة، يكسر هذا النموذج.' },
      { h2: 'ما مؤشرات المخاطر الرئيسية، مع أمثلة؟' },
      { p: 'مؤشرات المخاطر الرئيسية مقاييس تعطي إنذارًا مبكرًا بأن خطرًا ما يتزايد. وتميز ورقة {lat}COSO{/lat} البحثية عن تطوير هذه المؤشرات بينها وبين مؤشرات الأداء الرئيسية: فمؤشرات الأداء تعكس في الغالب أداءً سابقًا، أما مؤشرات المخاطر فتُختار لتنبه مسبقًا إلى تغير التعرض للخطر. ويحتاج كل مؤشر إلى تعريف، ومصدر بيانات، وتكرار، وحد، وإجراء عند تجاوز الحد.' },
      { table: {
        caption: 'أمثلة لمؤشرات المخاطر الرئيسية لمخاطر مالية شائعة (تحدد كل منشأة حدودها)',
        head: ['الخطر', 'مثال للمؤشر', 'المصدر المعتاد'],
        rows: [
          ['تركز العملاء والتحصيل', 'نسبة الذمم المتأخرة عن الشروط المتفق عليها لدى أكبر العملاء', 'أعمار الذمم المدينة في النظام'],
          ['السيولة', 'عدد الأسابيع التي يغطيها التنبؤ النقدي المتجدد', 'تنبؤات الخزينة'],
          ['أخطاء التقارير المالية', 'عدد القيود اليدوية وقيمتها بعد تاريخ الإقفال', 'بيانات القيود في النظام'],
          ['الالتزام الضريبي', 'الفواتير الإلكترونية المرفوضة أو غير المبلغ عنها في المهلة المحددة', 'بوابة الفوترة الإلكترونية والنظام'],
          ['الصلاحيات والفصل بين المهام', 'المستخدمون الذين يملكون صلاحيات متعارضة دون استثناء معتمد', 'مراجعة صلاحيات النظام'],
          ['الأشخاص الرئيسيون', 'الوظائف المالية التي ليس لها بديل مدرب', 'سجلات الموارد البشرية']
        ]
      } },
      { p: 'وحيث تقع البيانات في النظام المحاسبي، يمكن احتساب المؤشرات آليًا، وهو ما يحفظ صدقها. فالمؤشر الذي يُحدَّث يدويًا كل ربع سنة يُحدَّث غالبًا حين يتذكره أحد.' },
      { h2: 'ماذا يتضمن نموذج سجل المخاطر؟' },
      { p: 'يغطي الهيكل الآتي ما تحتاجه معظم الشركات المتوسطة. احتفظ به في ورقة لكل فئة مخاطر أو سطر لكل خطر؛ المهم أن تُملأ كل الأعمدة للمخاطر الكبرى.' },
      { table: {
        caption: 'سجل المخاطر: هيكل نموذجي عمودًا بعمود',
        head: ['العمود', 'ما يُكتب فيه'],
        rows: [
          ['رقم الخطر', 'مرجع ثابت، مثل {lat}FIN-04{/lat}'],
          ['الفئة', 'استراتيجي، تشغيلي، مالي، التزام، تقني'],
          ['الهدف المتأثر', 'الهدف الذي يهدده الخطر'],
          ['وصف الخطر', 'السبب والحدث والنتيجة في جملة أو جملتين'],
          ['المالك', 'مدير واحد مسمى'],
          ['الاحتمالية والأثر والدرجة المتأصلة', 'قبل الضوابط، وفق المقاييس المكتوبة'],
          ['الضوابط الرئيسية القائمة', 'الضوابط المعتمد عليها ومُلّاكها'],
          ['الاحتمالية والأثر والدرجة المتبقية', 'بعد الضوابط القائمة'],
          ['الشهية والاستجابة', 'قبول، أو تخفيف، أو نقل، أو تجنب، مع السبب'],
          ['خطة العمل', 'الإجراءات والمالك وتاريخ الاستحقاق والحالة'],
          ['المؤشرات وحدودها', 'المؤشر والمصدر والتكرار والحد والقيمة الحالية'],
          ['الاتجاه وآخر مراجعة', 'صاعد أو مستقر أو هابط منذ آخر مراجعة؛ التاريخ والمراجِع']
        ]
      } },
      { h2: 'كم مرة يُراجَع سجل المخاطر؟' },
      { p: 'دورة عملية لشركة متوسطة:' },
      { ul: [
        'شهريًا: يحدّث الملّاك المؤشرات وحالة الإجراءات للمخاطر الكبرى، ويجمع مسؤول المالية أو المخاطر الاستثناءات.',
        'ربع سنويًا: تراجع اللجنة الإدارية المخاطر الكبرى وتجاوزات الحدود والإجراءات المتأخرة، وتقرر التعديلات.',
        'ربع سنويًا أو في كل اجتماع: تراجع لجنة المراجعة أو المجلس المخاطر الكبرى واتجاهها، كما ينبغي أن تنص لائحتها؛ راجع [[blog/audit-committee-charter-template/|نموذج لائحة عمل لجنة المراجعة]].',
        'سنويًا: تحديث كامل وفق الأهداف والموازنة الجديدة، والتحقق من أن المقاييس والشهية ما زالت مناسبة.',
        'عند الحاجة: بعد حدث كبير، كاستحواذ أو تغيير النظام أو خسارة كبيرة أو تنظيم جديد.'
      ] },
      { p: 'وفي الشركات السعودية المدرجة، تتضمن لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية فصلًا عن لجنة إدارة المخاطر واختصاصاتها؛ فتحقق من النص الساري لما ينطبق على منشأتك. أما في غيرها فالدورة السابقة ممارسة جيدة لا التزام نظامي.' },
      { quote: 'سجل مخاطر لم يتغير منذ عام لا يصف المنشأة. إنه يصف الاجتماع الذي كُتب فيه.' },
      { h2: 'كيف تستخدم المراجعة الداخلية سجل المخاطر؟' },
      { p: 'تستخدم المراجعة الداخلية (التدقيق الداخلي) السجل مدخلًا من مدخلات خطتها المبنية على المخاطر، لا بديلًا عن تقييمها الخاص. فهي تختبر هل تعمل الضوابط المدرجة بوصفها رئيسية، وتتحدى الدرجات التي تبدو متفائلة، وتبلغ حين يكون الخطر المتبقي أقل من حقيقته. ويشرح مقال [[blog/why-internal-audit-matters/|لماذا تهم المراجعة الداخلية]] هذا النهج، ويشرح مقال [[blog/ai-internal-audit-risk-assessment-planning/|الذكاء الاصطناعي في تقييم المخاطر وتخطيط المراجعة الداخلية]] استخدام البيانات في التخطيط.' },
      { h2: 'ما أشيع أخطاء سجل المخاطر؟' },
      { ul: [
        'مخاطر موصوفة بكلمة واحدة دون سبب أو نتيجة.',
        'درجات بلا تعريفات مكتوبة، فيقيّم كل مدير بطريقته.',
        'ملّاك هم إدارات أو لجان، فلا يتصرف أحد.',
        'غياب الدرجة المتبقية، فلا يُظهر السجل ما تحققه الضوابط.',
        'مؤشرات مخاطر هي في الحقيقة مؤشرات أداء، أو مؤشرات بلا حد ولا إجراء.',
        'سجل يُحدَّث مرة في السنة لحزمة المجلس ولا يُستخدم في القرارات.',
        'صلاحية قبول الخطر غير مرتبطة بـ[[blog/delegation-of-authority-matrix/|مصفوفة الصلاحيات المالية]]، فيقبل المخاطر من لا يملك اعتمادها.'
      ] },
      { p: 'يدير فريق [[services/internal-audit/|المراجعة الداخلية]] في {lat}MFT{/lat} ورش المخاطر، ويبني سجلات المخاطر ومؤشراتها من بيانات النظام، ويستخدم السجل في تخطيط المراجعة الداخلية المبنية على المخاطر للشركات في مصر والسعودية. وتجد نماذج مرتبطة في صفحة [[tools/templates/|النماذج المجانية]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. والمقاييس والأمثلة للتوضيح؛ فعايرها على منشأتك وعلى أي متطلبات تنظيمية تنطبق عليها.' }
    ],
    faq: [
      { q: 'ما الفرق بين سجل المخاطر ومصفوفة المخاطر؟', a: 'مصفوفة المخاطر (أو الخريطة الحرارية) هي الشبكة المستخدمة لتقييم المخاطر وعرضها حسب الاحتمالية والأثر. أما سجل المخاطر فهو السجل الكامل: الأوصاف والملّاك والضوابط والدرجات والاستجابات والمؤشرات. والمصفوفة عرض واحد لما يحتويه السجل.' },
      { q: 'كم خطرًا يجب أن يتضمن سجل المخاطر؟', a: 'لا يوجد عدد صحيح. المهم أن تكون المخاطر الكبرى، التي يجب أن يناقشها المجلس، قليلة بما يكفي لمناقشتها جيدًا وموثقة توثيقًا كاملًا. وكثير من الشركات تحتفظ بسجل تشغيلي أطول وقائمة قصيرة بالمخاطر الرئيسية للمجلس.' },
      { q: 'ما الفرق بين المخاطر المتأصلة والمتبقية؟', a: 'الخطر المتأصل هو مستوى الخطر قبل مراعاة الضوابط. والخطر المتبقي هو ما يبقى بعد الضوابط القائمة. والمقارنة بينهما تُظهر مدى اعتماد المنشأة على ضوابطها وأين يكون الاختبار أنفع.' },
      { q: 'ما أمثلة مؤشرات المخاطر الرئيسية؟', a: 'منها نسبة الذمم المتأخرة لدى أكبر العملاء، وعدد الأسابيع التي يغطيها التنبؤ النقدي، والقيود اليدوية بعد تاريخ الإقفال، والفواتير الإلكترونية المرفوضة، والمستخدمون ذوو الصلاحيات المتعارضة. ويحتاج كل مؤشر إلى حد وإجراء عند تجاوزه.' },
      { q: 'من يعتمد سجل المخاطر؟', a: 'تعده الإدارة وتملكه. ويراجع المجلس، عادة من خلال لجنة المراجعة أو المخاطر، المخاطر الرئيسية، ويحدد شهية المخاطر أو يعتمدها، ويتحدى الاستجابات. وقبول خطر يتجاوز الشهية ينبغي أن يحتاج إلى اعتماد بالمستوى المحدد في مصفوفة الصلاحيات.' }
    ],
    sources: [
      { label: '{lat}ISO{/lat}، عائلة معايير {lat}ISO 31000{/lat}: إدارة المخاطر', url: 'https://www.iso.org/standards/popular/iso-31000-family' },
      { label: '{lat}COSO{/lat}، إدارة المخاطر المؤسسية: التكامل مع الاستراتيجية والأداء (الملخص التنفيذي)', url: 'https://www.coso.org/_files/ugd/3059fc_61ea5985b03c4293960642fdce408eaa.pdf' },
      { label: '{lat}COSO{/lat}، تطوير مؤشرات المخاطر الرئيسية لتعزيز إدارة المخاطر المؤسسية (ورقة بحثية)', url: 'https://www.coso.org/_files/ugd/3059fc_6b2928dffbdf481dbf32971b3e9b9c85.pdf' },
      { label: 'معهد المراجعين الداخليين {lat}(IIA){/lat}، نموذج الخطوط الثلاثة: تحديث لنموذج خطوط الدفاع الثلاثة', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense' },
      { label: 'هيئة السوق المالية، لائحة حوكمة الشركات', url: 'https://cma.gov.sa/RulesRegulations/Regulations/Documents/CorpGovReg.pdf' },
      { label: 'وزارة المالية السعودية، دليل إدارة المخاطر', url: 'https://www.mof.gov.sa/Documents/risk-management-guide.pdf' }
    ]
  }
};
