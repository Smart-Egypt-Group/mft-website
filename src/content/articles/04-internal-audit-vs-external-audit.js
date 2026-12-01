// 04. Internal audit vs external audit: the differences that matter, and how they work together
module.exports = {
  en: {
    slug: 'internal-audit-vs-external-audit',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing two audit lenses side by side, one over a process flow and one over the financial statements, with the evidence they share highlighted in cyan.' },
    date: '2026-11-30',
    title: 'Internal audit vs external audit: the differences that matter',
    metaTitle: 'Internal Audit vs External Audit: Key Differences',
    dek: 'Same word, different job. One tests the system all year for the board; the other signs an opinion on the annual accounts for outsiders. Here is how they differ and how they fit together.',
    description: 'Internal audit vs external audit: objective, reporting line, appointment, independence, standards, scope, output, qualifications and how the two work together.',
    keywords: [
      'internal audit vs external audit',
      'difference between internal and external audit',
      'internal and external audit comparison table',
      'can the external auditor rely on internal audit',
      'ISA 610 using the work of internal auditors',
      'can the same firm do internal and external audit'
    ],
    about: ['Internal audit', 'External audit', 'ISA 610 (Revised 2013)', 'IESBA International Code of Ethics', 'Global Internal Audit Standards', 'International Standards on Auditing (ISAs)'],
    answer: 'Internal audit is an independent function within the company’s governance that tests risk, controls and processes throughout the year and reports findings and recommendations to the board or owners. External audit is performed by a licensed auditor, appointed by the shareholders, who gives an independent opinion on whether the annual financial statements are fairly presented. One improves the system; the other attests to its output.',
    takeaways: [
      'External audit answers one question for outsiders: are the annual financial statements fairly presented? Internal audit answers many questions for the board: do our risks and controls work?',
      'The external auditor must be independent of the company; internal audit is independent of management but still part of the company.',
      'Under ISA 610 (Revised 2013) the external auditor may use internal audit’s work after evaluating it, but the opinion stays the external auditor’s alone.',
      'Under the IESBA Code, a firm must not provide internal audit services to a public interest entity audit client where they might create a self-review threat.',
      'Most growing companies need the external audit first because the law or the bank requires it, and internal audit once the owner can no longer see every key transaction.'
    ],
    body: [
      { p: 'Owners often tell us: “We already have an auditor.” They mean the external auditor who signs the annual accounts, and the sentence usually ends the discussion about internal audit. It should not, because the two answer different questions for different readers. This article sets out the difference between internal audit and external audit point by point, how the two work together, which misconceptions cause real gaps, and which one a growing company needs first.' },
      { p: 'If you are new to the subject, [[blog/what-is-internal-audit/|what internal audit is and what it delivers]] covers the basics, and [[blog/why-internal-audit-matters/|why internal audit matters]] covers the value case for owners and boards.' },
      { h2: 'What is the difference between internal audit and external audit?' },
      { p: 'The difference is purpose and audience. External audit is an independent examination of the annual financial statements by a licensed auditor, ending in an opinion on whether they are fairly presented, for shareholders, lenders, tax authorities and other outside users. Internal audit is an independent, objective assurance and advisory function that evaluates risk management, controls and governance throughout the year and reports to the board or owners.' },
      { table: {
        caption: 'Internal audit vs external audit: the main differences',
        head: ['Dimension', 'Internal audit', 'External audit'],
        rows: [
          ['Objective', 'Evaluate and improve risk management, control and governance processes', 'Express an opinion on whether the financial statements are fairly presented under the applicable framework'],
          ['Serves and reports to', 'The board, audit committee or owners; management responds to findings', 'Shareholders, in a report addressed to them; used by lenders, regulators and tax authorities'],
          ['Appointment', 'Board or audit committee (an employee function or an outsourced provider)', 'In joint stock companies, the shareholders’ general assembly under company law'],
          ['Independence', 'Independent of the managers it reviews, but part of the company', 'Must be independent of the company and its management under ethics rules'],
          ['Standards', 'IIA Global Internal Audit Standards (effective 9 January 2025)', 'ISAs as adopted locally: SOCPA-endorsed ISAs in Saudi Arabia; Egyptian Standards on Auditing in Egypt'],
          ['Scope', 'Any process or risk: operations, compliance, IT, efficiency, fraud risk, financial controls', 'The financial statements and the risks of material misstatement in them'],
          ['Timing', 'Throughout the year, following a risk-based plan', 'Mainly after year-end, with interim work during the year'],
          ['Output', 'Findings and recommendations with owners and deadlines, and follow-up', 'An audit opinion, plus a management letter on control matters noted'],
          ['Typical qualification', 'CIA (Certified Internal Auditor) and related certifications are common', 'A licensed or registered auditor under local law']
        ]
      } },
      { p: 'The last row matters in practice. An internal auditor does not need an auditor’s licence, but an external audit opinion can only be signed by a practitioner licensed or registered under local law. In Saudi Arabia, the profession is governed by the Law of the Profession of Accounting and Auditing and SOCPA; in Egypt, auditors are registered with the competent registers, and the Financial Regulatory Authority keeps its own portal for auditors of entities it supervises.' },
      { h2: 'Who appoints the external auditor, and why does it matter?' },
      { p: 'The external auditor of a joint stock company is appointed by the shareholders in general assembly, not by management, and that is the root of its independence. For listed joint stock companies in Saudi Arabia, the CMA’s implementing regulation of the Companies Law states that the ordinary general assembly appoints the external auditor and determines the fees, term of office and scope of work. In Egypt, Companies Law 159 of 1981 likewise gives the shareholders’ general assembly the central role over the auditor of a joint stock company; confirm the current provisions for your company form with your legal adviser, because other company forms have their own rules.' },
      { p: 'Internal audit is appointed by the board, usually on the audit committee’s recommendation. In Saudi listed companies, the Corporate Governance Regulations give the audit committee a role in recommending the appointment of the internal auditor and approving the internal audit plan.' },
      { h2: 'Which standards apply to internal and external audit?' },
      { p: 'Internal audit follows the IIA’s Global Internal Audit Standards, which took effect on 9 January 2025. External audit follows auditing standards based on the International Standards on Auditing issued by the IAASB, as adopted in each country.' },
      { ul: [
        'Saudi Arabia: SOCPA adopts the ISAs as issued by the IAASB, with limited local additions, according to IFAC’s jurisdiction profile.',
        'Egypt: external audits follow the Egyptian Standards on Auditing. In November 2025 the FRA announced a decree mandating new Egyptian Standards on Auditing, Review and Other Assurance Engagements, replacing the 2008 set, with the previous standards cancelled from 1 January 2027. Confirm with your auditor which set applies to your financial year.'
      ] },
      { h2: 'How do internal audit and external audit work together?' },
      { p: 'They work together through planned reliance: the external auditor may use internal audit’s work, within limits set by ISA 610 (Revised 2013), Using the Work of Internal Auditors. Before using it, the external auditor evaluates three things: whether the function’s organisational status and policies support the objectivity of the internal auditors, whether the function is competent, and whether it applies a systematic and disciplined approach, including quality control. If those conditions are not met, the work cannot be used.' },
      { p: 'Two principles in ISA 610 frame everything else. The external auditor has sole responsibility for the opinion, and that responsibility is not reduced by using internal audit’s work. And however objective it is, an internal audit function is not independent of the entity in the way the external auditor must be. The more judgement an area involves and the higher the assessed risk, the less the external auditor can rely on others. ISA 610 also allows internal auditors to provide direct assistance under the external auditor’s direction, supervision and review, but only where law or regulation does not prohibit it.' },
      { h3: 'What the external auditor can usually use' },
      { ul: [
        'Tests of controls in routine, high-volume processes such as purchasing, payables and payroll, where the work is documented and reperformable.',
        'Walkthroughs and process documentation that help the auditor understand the business and its controls.',
        'Results of full-population tests, such as duplicate payments or approvals outside the matrix, with the data extraction documented, as described in [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing compared with the traditional audit]].'
      ] },
      { h3: 'What the external auditor cannot hand over' },
      { ul: [
        'Significant judgements: accounting estimates, going concern, and the evaluation of misstatements against [[blog/materiality-isa-320-threshold/|materiality under ISA 320]].',
        'Areas of significant risk where the auditor’s own work is needed, and any area where internal audit’s objectivity is in doubt.',
        'The opinion itself, and the decision on how much of anyone else’s work to use.'
      ] },
      { h2: 'What are the common misconceptions about internal and external audit?' },
      { p: 'The most damaging misconception is that one replaces the other. The external auditor tests what it needs for an opinion on the accounts as a whole, usually on a sample and after the year has closed, so a weakness that does not threaten a material misstatement can run for years without being reported.' },
      { ul: [
        '“We have an external auditor, so we do not need internal audit.” The external audit is designed for an opinion on the accounts, not to find every control weakness or loss; the management letter is a by-product, not a control review.',
        '“Internal audit is the accounting department checking itself.” A function that reports to the finance manager whose work it reviews is not internal audit. Independence comes from reporting to the board or owners.',
        '“Internal audit is a mini external audit, done more often.” Internal audit covers operations, compliance, IT access and efficiency, not only the numbers, and it looks forward.',
        '“If internal audit is strong, the external audit fee disappears.” Reliance can reduce some testing, but the external auditor decides how much, and some work can never be delegated.',
        '“Internal audit runs the controls.” It tests them. Management designs and operates controls; an auditor who runs a process cannot objectively audit it, a point the IIA’s Three Lines Model makes explicit.'
      ] },
      { h2: 'Which does a growing company need first?' },
      { p: 'Most growing companies need the external audit first, because company law, the tax authority, a bank or the shareholders require audited financial statements, and that requirement is not optional. Internal audit comes next, and the trigger is not size but distance: the moment the owner can no longer see every transaction that matters. A simple decision rule:' },
      { ol: [
        'If law, a lender or shareholders require audited accounts, appoint the external auditor first. That is the floor.',
        'If the management letter repeats the same points each year, or a loss has been found, start internal audit with a review of the riskiest process, usually payments and vendor master data.',
        'If you have more than one site, a new ERP, or a planned financing, investment or listing, put an internal audit plan in place for the next twelve months, starting with [[blog/segregation-of-duties-odoo/|segregation of duties]] and system access.',
        'If you are listed in Saudi Arabia, both are required: the external auditor under company law and an internal audit unit under the CMA Corporate Governance Regulations.'
      ] },
      { p: 'Internal audit that tests throughout the year also shrinks the gap the annual audit leaves, as explained in [[blog/continuous-audit-eleven-months/|why an annual audit misses eleven months]].' },
      { h2: 'Can the same firm provide internal audit and external audit to one client?' },
      { p: 'Generally no for public interest entities, and only with strict conditions for others. Under the IESBA International Code of Ethics for Professional Accountants, a firm must not assume a management responsibility for an audit client, and it must not provide internal audit services to an audit client that is a public interest entity if the service might create a self-review threat. That covers, for example, internal audit work on internal control over financial reporting, financial accounting systems, or amounts and disclosures in the financial statements.' },
      { p: 'For an audit client that is not a public interest entity, the Code permits some internal audit services only if the firm does not assume management responsibilities and threats to independence are evaluated and addressed. Management must take responsibility for the internal control system, designate a competent person to oversee the service, approve its scope and decide which recommendations to implement. National ethics rules and regulators can be stricter than the IESBA Code, so the firm and the audit committee should check both.' },
      { p: 'The practical answer for most companies is simpler: use different firms. It avoids the self-review question entirely and gives the board two independent views instead of one.' },
      { quote: 'External audit tells outsiders whether last year’s accounts can be trusted. Internal audit tells the board whether the system that produces them can.' },
      { p: 'MFT provides internal audit as an outsourced or co-sourced service that reports to the owners or the audit committee and works alongside your external auditor, with documented work they can evaluate under ISA 610. See our [[services/internal-audit/|internal audit service]].' }
    ],
    faq: [
      { q: 'Is internal audit more important than external audit?', a: 'Neither is more important; they do different jobs. External audit gives outside users an independent opinion on the annual accounts and is often legally required. Internal audit helps the board and owners manage risk and improve controls throughout the year.' },
      { q: 'Can an internal auditor sign the financial statements audit report?', a: 'No, not in their internal audit role. An audit opinion on financial statements must be signed by an external auditor who is licensed or registered under local law and independent of the company. The internal auditor, even a qualified one, is part of the company and does not meet that independence requirement.' },
      { q: 'Does the external auditor have to use internal audit’s work?', a: 'No. ISA 610 (Revised 2013) allows the external auditor to use the work of the internal audit function if it meets the conditions on objectivity, competence and a systematic approach, but it does not require the auditor to do so. The decision, and how much to use, belongs to the external auditor.' },
      { q: 'Who does internal audit report to, compared with external audit?', a: 'Internal audit reports to the board, the audit committee or, in an owner-managed company, the owners. The external auditor’s report is addressed to the shareholders and is used by lenders, regulators and tax authorities, with matters for governance communicated to the board or audit committee.' },
      { q: 'What is a management letter, and is it the same as an internal audit report?', a: 'A management letter is the external auditor’s communication of control weaknesses noticed during the audit. It is a by-product of an audit aimed at the financial statements, not a planned review of risks and controls. An internal audit report is the output of a review designed to test specific processes and risks.' }
    ],
    sources: [
      { label: 'IAASB, ISA 610 (Revised 2013), Using the Work of Internal Auditors', url: 'https://www.iaasb.org/publications/isa-610-revised-2013-using-work-internal-auditors-0' },
      { label: 'IESBA, "IESBA Code of Ethics: High-Level Summary of Prohibitions Applicable to Audits of Public Interest Entities"', url: 'https://www.ethicsboard.org/publications/iesba-code-ethics-high-level-summary-prohibitions-applicable-audits-public-interest-entities-0' },
      { label: 'IIA, "The IIA Celebrates the Effective Date of the Global Internal Audit Standards" (press release, January 2025)', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
      { label: 'Capital Market Authority (Saudi Arabia), Implementing Regulation of the Companies Law for Listed Joint Stock Companies', url: 'https://cma.gov.sa/en/RulesRegulations/Regulations/Documents/Implementing_Regulation_of_the_Companies_Law_for_Listed_Joint_Stock_Companies_en.pdf' },
      { label: 'IFAC, Saudi Arabia jurisdiction profile (adoption of International Standards on Auditing)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' },
      { label: 'Financial Regulatory Authority (Egypt), "PM Approves FRA’s New Auditing Framework" (2 November 2025)', url: 'https://fra.gov.eg/en/?p=19023910' }
    ]
  },
  ar: {
    slug: 'internal-audit-vs-external-audit',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر عدستي مراجعة متجاورتين، واحدة فوق مسار عملية وأخرى فوق القوائم المالية، مع الأدلة المشتركة بينهما مميزة باللون السماوي.' },
    date: '2026-11-30',
    title: 'الفرق بين المراجعة الداخلية والمراجعة الخارجية: مقارنة شاملة',
    metaTitle: 'الفرق بين المراجعة الداخلية والمراجعة الخارجية',
    dek: 'الكلمة واحدة والمهمة مختلفة. الأولى تختبر النظام طوال العام لمجلس الإدارة، والثانية تبدي رأيًا في القوائم المالية السنوية للأطراف الخارجية. إليك الفروق وكيف يتكامل الدوران.',
    description: 'الفرق بين المراجعة الداخلية والمراجعة الخارجية: الهدف والتبعية والتعيين والاستقلال والمعايير والنطاق والمخرجات والمؤهلات، وكيف تعمل المراجعتان معًا وأيهما تحتاجه شركتك أولًا.',
    keywords: [
      'الفرق بين المراجعة الداخلية والمراجعة الخارجية',
      'الفرق بين المراجع الداخلي والمراجع الخارجي',
      'الفرق بين التدقيق الداخلي والتدقيق الخارجي',
      'هل يعتمد المراجع الخارجي على المراجعة الداخلية',
      'معيار المراجعة الدولي 610',
      'هل يجوز لمكتب واحد القيام بالمراجعة الداخلية والخارجية'
    ],
    about: ['المراجعة الداخلية', 'المراجعة الخارجية', 'معيار {lat}ISA 610 (Revised 2013){/lat}', 'الميثاق الدولي لأخلاقيات المحاسبين المهنيين {lat}(IESBA){/lat}', 'المعايير العالمية للمراجعة الداخلية', 'معايير المراجعة الدولية {lat}(ISAs){/lat}'],
    answer: 'المراجعة الداخلية وظيفة مستقلة ضمن حوكمة الشركة تختبر المخاطر والضوابط الرقابية والعمليات طوال العام، وترفع ملاحظاتها وتوصياتها إلى مجلس الإدارة أو الملاك. أما المراجعة الخارجية فيقوم بها مراجع مرخّص تعيّنه الجمعية العامة للمساهمين، ويبدي رأيًا مستقلًا في عدالة عرض القوائم المالية السنوية. الأولى تحسّن النظام، والثانية تشهد على مخرجاته.',
    takeaways: [
      'المراجعة الخارجية تجيب عن سؤال واحد للأطراف الخارجية: هل القوائم المالية السنوية معروضة بعدالة؟ والمراجعة الداخلية تجيب عن أسئلة كثيرة للمجلس: هل تعمل ضوابطنا وإدارة مخاطرنا؟',
      'المراجع الخارجي يجب أن يكون مستقلًا عن الشركة، أما المراجعة الداخلية فمستقلة عن الإدارة لكنها جزء من الشركة.',
      'وفق {lat}ISA 610 (Revised 2013){/lat} يجوز للمراجع الخارجي استخدام عمل المراجعة الداخلية بعد تقييمه، لكن الرأي يبقى مسؤوليته وحده.',
      'وفق ميثاق {lat}IESBA{/lat} لا يجوز للمكتب تقديم خدمات المراجعة الداخلية لعميل مراجعة من المنشآت ذات المصلحة العامة إذا كان ذلك قد يُنشئ تهديد المراجعة الذاتية.',
      'معظم الشركات النامية تحتاج إلى المراجعة الخارجية أولًا لأن القانون أو البنك يطلبها، ثم المراجعة الداخلية حين لا يعود المالك يرى كل معاملة مهمة.'
    ],
    body: [
      { p: 'كثيرًا ما يقول لنا الملاك: «لدينا مراجع حسابات بالفعل». يقصدون المراجع الخارجي الذي يوقّع القوائم السنوية، وغالبًا تنتهي بهذه الجملة أي مناقشة عن المراجعة الداخلية. وهذا خطأ، لأن كلًا منهما يجيب عن سؤال مختلف لقارئ مختلف. يعرض هذا المقال الفرق بين المراجعة الداخلية والمراجعة الخارجية بندًا بندًا، وكيف تعملان معًا، وأي المفاهيم الخاطئة تصنع ثغرات حقيقية، وأيهما تحتاجه الشركة النامية أولًا.' },
      { p: 'إن كان الموضوع جديدًا عليك، فمقال [[blog/what-is-internal-audit/|ما المراجعة الداخلية وماذا تقدم]] يغطي الأساسيات، ومقال [[blog/why-internal-audit-matters/|أهمية المراجعة الداخلية]] يشرح قيمتها للملاك ومجالس الإدارة.' },
      { h2: 'ما الفرق بين المراجعة الداخلية والمراجعة الخارجية؟' },
      { p: 'الفرق في الغرض والجمهور. المراجعة الخارجية فحص مستقل للقوائم المالية السنوية يقوم به مراجع مرخّص، وينتهي برأي في عدالة عرضها، لصالح المساهمين والمقرضين ومصلحة الضرائب وغيرهم من المستخدمين الخارجيين. أما المراجعة الداخلية فنشاط تأكيدي واستشاري مستقل وموضوعي يقيّم إدارة المخاطر والضوابط الرقابية والحوكمة طوال العام، ويرفع تقاريره إلى مجلس الإدارة أو الملاك.' },
      { table: {
        caption: 'الفرق بين المراجعة الداخلية والمراجعة الخارجية: أهم أوجه الاختلاف',
        head: ['البُعد', 'المراجعة الداخلية', 'المراجعة الخارجية'],
        rows: [
          ['الهدف', 'تقييم عمليات إدارة المخاطر والرقابة والحوكمة وتحسينها', 'إبداء رأي في عدالة عرض القوائم المالية وفق إطار التقرير المالي المطبق'],
          ['لمن تعمل وإلى من ترفع تقاريرها', 'مجلس الإدارة أو لجنة المراجعة أو الملاك، والإدارة ترد على الملاحظات', 'المساهمون، بتقرير موجه إليهم، ويستخدمه المقرضون والجهات الرقابية ومصلحة الضرائب'],
          ['التعيين', 'مجلس الإدارة أو لجنة المراجعة (موظفون داخليون أو جهة خارجية)', 'في شركات المساهمة، الجمعية العامة للمساهمين وفق قانون الشركات'],
          ['الاستقلال', 'مستقلة عن المديرين الذين تراجع أعمالهم، لكنها جزء من الشركة', 'يجب أن يكون مستقلًا عن الشركة وإدارتها وفق قواعد آداب المهنة'],
          ['المعايير', 'المعايير العالمية للمراجعة الداخلية الصادرة عن {lat}IIA{/lat} (نافذة منذ {lat}9{/lat} يناير {lat}2025{/lat})', 'معايير المراجعة الدولية كما اعتُمدت محليًا: المعايير المعتمدة من {lat}SOCPA{/lat} في السعودية، ومعايير المراجعة المصرية في مصر'],
          ['النطاق', 'أي عملية أو خطر: التشغيل والالتزام وتقنية المعلومات والكفاءة ومخاطر الاحتيال والضوابط المالية', 'القوائم المالية ومخاطر التحريف الجوهري فيها'],
          ['التوقيت', 'طوال العام وفق خطة مبنية على المخاطر', 'بعد نهاية السنة أساسًا، مع أعمال مرحلية خلالها'],
          ['المُخرج', 'ملاحظات وتوصيات بمسؤولين ومواعيد، ثم متابعة', 'رأي مراجعة، مع خطاب للإدارة عن ملاحظات الرقابة'],
          ['المؤهل المعتاد', 'شهادة {lat}CIA{/lat} (المراجع الداخلي المعتمد) وشهادات مرتبطة شائعة', 'مراجع مرخّص أو مقيد وفق القانون المحلي']
        ]
      } },
      { p: 'للسطر الأخير أثر عملي. فالمراجع الداخلي لا يحتاج إلى ترخيص مزاولة المراجعة، أما رأي المراجعة الخارجية فلا يوقّعه إلا ممارس مرخّص أو مقيد وفق القانون المحلي. في السعودية ينظم المهنة نظام مهنة المحاسبة والمراجعة والهيئة السعودية للمراجعين والمحاسبين، وفي مصر يُقيد المراجعون في السجلات المختصة، وللهيئة العامة للرقابة المالية بوابتها الخاصة لمراقبي حسابات الجهات الخاضعة لإشرافها.' },
      { h2: 'من يعيّن المراجع الخارجي، ولماذا يهم ذلك؟' },
      { p: 'يعيّن المساهمون المراجع الخارجي لشركة المساهمة في الجمعية العامة، لا الإدارة، وهذا أصل استقلاله. وفي شركات المساهمة المدرجة في السعودية، تنص اللائحة التنفيذية لنظام الشركات الخاصة بالشركات المساهمة المدرجة الصادرة عن هيئة السوق المالية على أن الجمعية العامة العادية تعيّن المراجع الخارجي وتحدد أتعابه ومدة عمله ونطاقه. وفي مصر يمنح قانون الشركات رقم {lat}159{/lat} لسنة {lat}1981{/lat} الجمعية العامة للمساهمين كذلك الدور المحوري في شأن مراقب حسابات شركة المساهمة؛ فتأكد مع مستشارك القانوني من الأحكام السارية على شكل شركتك، لأن لأشكال الشركات الأخرى قواعدها.' },
      { p: 'أما المراجعة الداخلية فيعيّنها مجلس الإدارة، عادة بتوصية من لجنة المراجعة. وفي الشركات المدرجة السعودية تمنح لائحة حوكمة الشركات لجنة المراجعة دورًا في التوصية بتعيين المراجع الداخلي واعتماد خطة المراجعة الداخلية.' },
      { h2: 'ما المعايير التي تحكم المراجعة الداخلية والمراجعة الخارجية؟' },
      { p: 'تتبع المراجعة الداخلية المعايير العالمية للمراجعة الداخلية الصادرة عن معهد المراجعين الداخليين، النافذة منذ {lat}9{/lat} يناير {lat}2025{/lat}. وتتبع المراجعة الخارجية معايير مبنية على معايير المراجعة الدولية الصادرة عن {lat}IAASB{/lat} كما يعتمدها كل بلد.' },
      { ul: [
        'السعودية: تعتمد الهيئة السعودية للمراجعين والمحاسبين {lat}(SOCPA){/lat} معايير المراجعة الدولية كما أصدرها {lat}IAASB{/lat} مع إضافات محلية محدودة، وفق ملف الدولة لدى الاتحاد الدولي للمحاسبين {lat}(IFAC){/lat}.',
        'مصر: تتبع المراجعة الخارجية معايير المراجعة المصرية. وفي نوفمبر {lat}2025{/lat} أعلنت الهيئة العامة للرقابة المالية صدور قرار بإلزام تطبيق معايير مصرية جديدة للمراجعة والفحص المحدود ومهام التأكيد الأخرى بدلًا من معايير {lat}2008{/lat}، مع إلغاء المعايير السابقة اعتبارًا من {lat}1{/lat} يناير {lat}2027{/lat}. تأكد مع مراقب حساباتك من المعايير التي تنطبق على سنتك المالية.'
      ] },
      { h2: 'كيف تعمل المراجعة الداخلية والمراجعة الخارجية معًا؟' },
      { p: 'تعملان معًا عبر اعتماد مخطط: يجوز للمراجع الخارجي استخدام عمل المراجعة الداخلية في الحدود التي يضعها معيار {lat}ISA 610 (Revised 2013){/lat} «استخدام عمل المراجعين الداخليين». وقبل استخدامه يقيّم المراجع الخارجي ثلاثة أمور: هل يدعم الوضع التنظيمي للوظيفة وسياساتها موضوعية المراجعين الداخليين، وهل الوظيفة كفؤة، وهل تطبق منهجًا منظمًا ومنضبطًا يشمل رقابة الجودة. فإن لم تتحقق هذه الشروط فلا يجوز استخدام العمل.' },
      { p: 'ويحكم كل ما سبق مبدآن في المعيار. الأول أن المراجع الخارجي وحده مسؤول عن الرأي، ولا تنقص هذه المسؤولية باستخدامه عمل المراجعة الداخلية. والثاني أن وظيفة المراجعة الداخلية، مهما بلغت موضوعيتها، ليست مستقلة عن المنشأة بالقدر المطلوب من المراجع الخارجي. وكلما زاد الحكم المهني في مجال ما وارتفع تقدير خطره قلّ اعتماد المراجع على عمل غيره. كما يجيز المعيار للمراجعين الداخليين تقديم مساعدة مباشرة تحت توجيه المراجع الخارجي وإشرافه ومراجعته، لكن فقط حيث لا يمنع ذلك قانون أو تنظيم.' },
      { h3: 'ما الذي يمكن للمراجع الخارجي استخدامه عادة' },
      { ul: [
        'اختبارات الضوابط في العمليات الروتينية كثيرة الحركة كالمشتريات والموردين والرواتب، حين يكون العمل موثقًا وقابلًا لإعادة الأداء.',
        'جولات فهم العمليات وتوثيقها، مما يساعد المراجع على فهم النشاط وضوابطه.',
        'نتائج اختبارات المجتمع الكامل، كالمدفوعات المكررة أو الاعتمادات خارج المصفوفة، مع توثيق استخراج البيانات، كما في [[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة مقارنة بالمراجعة التقليدية]].'
      ] },
      { h3: 'ما الذي لا يمكن للمراجع الخارجي التنازل عنه' },
      { ul: [
        'الأحكام المهمة: التقديرات المحاسبية، والاستمرارية، وتقييم التحريفات مقابل [[blog/materiality-isa-320-threshold/|الأهمية النسبية وفق {lat}ISA 320{/lat}]].',
        'مجالات الخطر المهم التي تتطلب عمل المراجع نفسه، وأي مجال تكون فيه موضوعية المراجعة الداخلية محل شك.',
        'الرأي نفسه، وقرار مقدار ما يستخدمه من عمل الآخرين.'
      ] },
      { h2: 'ما المفاهيم الخاطئة الشائعة عن المراجعة الداخلية والخارجية؟' },
      { p: 'أخطر المفاهيم الخاطئة أن إحداهما تغني عن الأخرى. فالمراجع الخارجي يختبر ما يحتاجه لرأي في القوائم ككل، غالبًا بالعينة وبعد إقفال السنة، فقد تستمر ثغرة لا تهدد بتحريف جوهري سنوات دون أن يُبلَّغ عنها.' },
      { ul: [
        '«لدينا مراجع خارجي، فلا حاجة لمراجعة داخلية». المراجعة الخارجية مصممة لإبداء رأي في القوائم، لا لاكتشاف كل ضعف رقابي أو خسارة؛ وخطاب الإدارة ناتج جانبي لا مراجعة للضوابط.',
        '«المراجعة الداخلية هي قسم الحسابات يراجع نفسه». الوظيفة التي تتبع المدير المالي الذي تراجع عمله ليست مراجعة داخلية. فالاستقلال يأتي من التبعية لمجلس الإدارة أو الملاك.',
        '«المراجعة الداخلية مراجعة خارجية مصغرة تتكرر أكثر». المراجعة الداخلية تغطي التشغيل والالتزام وصلاحيات الأنظمة والكفاءة، لا الأرقام فقط، وتنظر إلى الأمام.',
        '«إذا قويت المراجعة الداخلية اختفت أتعاب المراجع الخارجي». الاعتماد قد يقلل بعض الاختبارات، لكن المراجع الخارجي هو من يقرر مقداره، وبعض العمل لا يمكن تفويضه أبدًا.',
        '«المراجعة الداخلية تشغّل الضوابط». بل تختبرها. الإدارة تصمم الضوابط وتشغّلها، والمراجع الذي يدير عملية لا يستطيع مراجعتها بموضوعية، وهو ما يوضحه نموذج الخطوط الثلاثة الصادر عن {lat}IIA{/lat}.'
      ] },
      { h2: 'أيهما تحتاجه الشركة النامية أولًا؟' },
      { p: 'تحتاج معظم الشركات النامية إلى المراجعة الخارجية أولًا، لأن قانون الشركات أو مصلحة الضرائب أو البنك أو المساهمين يطلبون قوائم مالية مراجعة، وهذا ليس اختياريًا. ثم تأتي المراجعة الداخلية، والمحفّز ليس الحجم بل المسافة: اللحظة التي لا يعود فيها المالك يرى كل معاملة مهمة. وهذه قاعدة قرار بسيطة:' },
      { ol: [
        'إن كان القانون أو المقرض أو المساهمون يطلبون قوائم مراجعة، فعيّن المراجع الخارجي أولًا. هذا هو الحد الأدنى.',
        'إن كان خطاب الإدارة يكرر النقاط نفسها كل عام، أو اكتُشفت خسارة، فابدأ المراجعة الداخلية بمراجعة أخطر عملية، وغالبًا المدفوعات وبيانات المورّدين الأساسية.',
        'إن كان لديك أكثر من موقع، أو نظام {lat}ERP{/lat} جديد، أو تمويل أو استثمار أو إدراج مخطط، فضع خطة مراجعة داخلية للأشهر الاثني عشر القادمة تبدأ بـ[[blog/segregation-of-duties-odoo/|الفصل بين المهام]] وصلاحيات النظام.',
        'إن كانت شركتك مدرجة في السعودية فكلتاهما مطلوبة: المراجع الخارجي وفق نظام الشركات، ووحدة المراجعة الداخلية وفق لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية.'
      ] },
      { p: 'والمراجعة الداخلية التي تختبر طوال العام تقلّص أيضًا الفجوة التي تتركها المراجعة السنوية، كما في [[blog/continuous-audit-eleven-months/|لماذا تفوت المراجعة السنوية أحد عشر شهرًا]].' },
      { h2: 'هل يجوز لمكتب واحد تقديم المراجعة الداخلية والمراجعة الخارجية للعميل نفسه؟' },
      { p: 'في المنشآت ذات المصلحة العامة الجواب في الغالب لا، وفي غيرها بشروط صارمة. فوفق الميثاق الدولي لأخلاقيات المحاسبين المهنيين الصادر عن {lat}IESBA{/lat}، لا يجوز للمكتب أن يتولى مسؤولية إدارية لدى عميل المراجعة، ولا أن يقدم خدمات مراجعة داخلية لعميل مراجعة من المنشآت ذات المصلحة العامة إذا كان ذلك قد يُنشئ تهديد المراجعة الذاتية. ويشمل ذلك مثلًا أعمال المراجعة الداخلية على الرقابة الداخلية على التقرير المالي، أو أنظمة المحاسبة المالية، أو المبالغ والإفصاحات في القوائم المالية.' },
      { p: 'أما عميل المراجعة الذي ليس منشأة ذات مصلحة عامة، فيسمح الميثاق ببعض خدمات المراجعة الداخلية فقط إذا لم يتولَّ المكتب مسؤوليات إدارية، وجرى تقييم تهديدات الاستقلال ومعالجتها. ويجب أن تتحمل الإدارة مسؤولية نظام الرقابة الداخلية، وأن تعيّن شخصًا كفؤًا للإشراف على الخدمة، وأن تعتمد نطاقها وتقرر أي التوصيات تنفذ. وقد تكون قواعد آداب المهنة والجهات الرقابية المحلية أشد من ميثاق {lat}IESBA{/lat}، فعلى المكتب ولجنة المراجعة التحقق من الاثنين.' },
      { p: 'والجواب العملي لمعظم الشركات أبسط: استعن بمكتبين مختلفين. فهذا يُبعد سؤال المراجعة الذاتية تمامًا، ويمنح المجلس رأيين مستقلين بدلًا من رأي واحد.' },
      { quote: 'المراجعة الخارجية تخبر الأطراف الخارجية هل يمكن الوثوق بقوائم العام الماضي. والمراجعة الداخلية تخبر المجلس هل يمكن الوثوق بالنظام الذي ينتجها.' },
      { p: 'تقدم {lat}MFT{/lat} المراجعة الداخلية بالإسناد الخارجي أو بالنموذج المشترك، وترفع تقاريرها إلى الملاك أو لجنة المراجعة، وتعمل بالتوازي مع مراجعك الخارجي بعمل موثق يمكنه تقييمه وفق {lat}ISA 610{/lat}. تعرّف على [[services/internal-audit/|خدمة المراجعة الداخلية]].' }
    ],
    faq: [
      { q: 'أيهما أهم: المراجعة الداخلية أم المراجعة الخارجية؟', a: 'لا تتقدم إحداهما على الأخرى؛ فلكل منهما مهمة مختلفة. المراجعة الخارجية تمنح المستخدمين الخارجيين رأيًا مستقلًا في القوائم السنوية، وغالبًا ما تكون إلزامية قانونًا. والمراجعة الداخلية تساعد المجلس والملاك على إدارة المخاطر وتحسين الضوابط طوال العام.' },
      { q: 'هل يمكن للمراجع الداخلي توقيع تقرير مراجعة القوائم المالية؟', a: 'لا، ليس بصفته مراجعًا داخليًا. فرأي المراجعة في القوائم المالية يوقّعه مراجع خارجي مرخّص أو مقيد وفق القانون المحلي ومستقل عن الشركة. والمراجع الداخلي، حتى لو كان مؤهلًا، جزء من الشركة ولا يستوفي متطلب الاستقلال هذا.' },
      { q: 'هل يلزم المراجع الخارجي باستخدام عمل المراجعة الداخلية؟', a: 'لا. يسمح معيار {lat}ISA 610 (Revised 2013){/lat} للمراجع الخارجي باستخدام عمل وظيفة المراجعة الداخلية إذا استوفت شروط الموضوعية والكفاءة والمنهج المنظم، لكنه لا يُلزمه بذلك. والقرار ومقدار الاستخدام يعودان للمراجع الخارجي.' },
      { q: 'لمن يرفع المراجع الداخلي تقاريره مقارنة بالمراجع الخارجي؟', a: 'يرفع المراجع الداخلي تقاريره إلى مجلس الإدارة أو لجنة المراجعة، أو إلى الملاك في الشركة التي يديرها ملاكها. أما تقرير المراجع الخارجي فموجه إلى المساهمين ويستخدمه المقرضون والجهات الرقابية ومصلحة الضرائب، مع إبلاغ أمور الحوكمة إلى المجلس أو لجنة المراجعة.' },
      { q: 'ما خطاب الإدارة، وهل هو تقرير مراجعة داخلية؟', a: 'خطاب الإدارة هو ما يبلغ به المراجع الخارجي عن نقاط ضعف رقابية لاحظها أثناء المراجعة. وهو ناتج جانبي لمراجعة هدفها القوائم المالية، لا مراجعة مخططة للمخاطر والضوابط. أما تقرير المراجعة الداخلية فهو مخرج مراجعة صُممت لاختبار عمليات ومخاطر بعينها.' }
    ],
    sources: [
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، معيار {lat}ISA 610 (Revised 2013){/lat}: استخدام عمل المراجعين الداخليين', url: 'https://www.iaasb.org/publications/isa-610-revised-2013-using-work-internal-auditors-0' },
      { label: 'مجلس معايير الأخلاقيات الدولية للمحاسبين، {lat}"IESBA Code of Ethics: High-Level Summary of Prohibitions Applicable to Audits of Public Interest Entities"{/lat}', url: 'https://www.ethicsboard.org/publications/iesba-code-ethics-high-level-summary-prohibitions-applicable-audits-public-interest-entities-0' },
      { label: 'معهد المراجعين الداخليين، {lat}"The IIA Celebrates the Effective Date of the Global Internal Audit Standards"{/lat} (بيان صحفي، يناير {lat}2025{/lat})', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
      { label: 'هيئة السوق المالية، اللائحة التنفيذية لنظام الشركات الخاصة بشركات المساهمة المدرجة', url: 'https://cma.gov.sa/en/RulesRegulations/Regulations/Documents/Implementing_Regulation_of_the_Companies_Law_for_Listed_Joint_Stock_Companies_en.pdf' },
      { label: 'الاتحاد الدولي للمحاسبين، ملف المملكة العربية السعودية (اعتماد معايير المراجعة الدولية)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' },
      { label: 'الهيئة العامة للرقابة المالية، {lat}"PM Approves FRA’s New Auditing Framework"{/lat} ({lat}2{/lat} نوفمبر {lat}2025{/lat})', url: 'https://fra.gov.eg/en/?p=19023910' }
    ]
  }
};
