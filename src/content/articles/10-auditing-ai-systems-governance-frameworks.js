// 10. Auditing AI systems in finance: IIA AI Auditing Framework, NIST AI RMF 1.0, ISO/IEC 42001 and an audit programme
module.exports = {
  en: {
    slug: 'auditing-ai-systems-governance-frameworks',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an AI model inventory as stacked cards, each gated by control checkpoints, with the one under audit on the golden line highlighted in cyan.' },
    date: '2026-11-30',
    title: 'How to audit AI systems in finance: governance frameworks and an audit programme',
    metaTitle: 'How to Audit AI Systems: Frameworks and Programme',
    dek: 'AI is already posting entries, matching bank lines and drafting findings. Here is how internal audit governs and tests it, using the IIA, NIST and ISO frameworks and a ready audit programme.',
    description: 'How to audit AI systems in finance: IIA AI Auditing Framework, NIST AI RMF 1.0, ISO/IEC 42001, model inventory, risk tiers, controls and an audit programme.',
    keywords: [
      'how to audit AI systems',
      'AI governance framework for finance',
      'IIA AI Auditing Framework',
      'NIST AI RMF govern map measure manage',
      'ISO/IEC 42001 AI management system',
      'AI audit programme controls and tests'
    ],
    about: ['IIA Artificial Intelligence Auditing Framework', 'NIST AI Risk Management Framework (AI RMF 1.0)', 'ISO/IEC 42001:2023', 'AI governance', 'Internal audit'],
    answer: 'To audit AI systems in finance, start with a complete inventory of every model and AI feature that touches financial data, rank each by risk, then test the controls around it: data quality, access, change management, human review of outputs, and logging. The IIA AI Auditing Framework, NIST AI RMF 1.0 and ISO/IEC 42001:2023 give the structure; your ledger gives the evidence.',
    takeaways: [
      'You cannot audit AI you have not listed: the model inventory is the first deliverable, and it is usually incomplete.',
      'NIST AI RMF 1.0 (January 2023) organises AI risk work into four functions: Govern, Map, Measure and Manage.',
      'ISO/IEC 42001:2023 is a certifiable management system standard for AI, built on the same Plan, Do, Check, Act logic as ISO 27001.',
      'Most AI controls in finance are familiar IT general controls applied to a new kind of system: access, change, data, monitoring and segregation of duties.',
      'The single most important test: for a sample of AI outputs that reached the ledger, can you find the named person who approved each one?'
    ],
    body: [
      { p: 'A year ago the AI question in most finance teams was whether to use it. Today it is already inside the ERP: suggesting the account on a vendor bill, matching bank lines, drafting a reconciliation note, scoring a transaction as unusual. The board now asks a different question: who checked the machine? This guide answers it for internal auditors and CFOs.' },
      { p: 'It is the governance companion to our AI series. Where [[blog/ai-in-accounting-guide-2026/|our practical guide to AI in accounting]] explains what AI does in finance, this article explains how to audit AI systems: which frameworks to use, what to test and what evidence to keep.' },
      { h2: 'What does it mean to audit an AI system?' },
      { p: 'Auditing an AI system means obtaining evidence that the system is governed, that its risks are identified and managed, that its inputs and changes are controlled, and that its outputs are reviewed by accountable people before they affect financial records or decisions. The auditor tests the controls around the model, not the mathematics inside it.' },
      { p: 'That distinction keeps the work practical. An internal auditor does not need to rebuild a model to conclude whether a person approves each AI-drafted journal entry, whether prompts and configurations change without approval, or whether the system logs what it did. Those are control questions, and they are answerable from records.' },
      { h2: 'Which frameworks govern AI auditing?' },
      { p: 'Three frameworks cover most of what an auditor in finance needs. They overlap deliberately and can be used together.' },
      { table: {
        caption: 'The main AI governance and auditing frameworks compared',
        head: ['Framework', 'Issued by, and when', 'What it is', 'How auditors use it'],
        rows: [
          ['AI Auditing Framework', 'The Institute of Internal Auditors; original 2017, updated 2024', 'Practical guidance on the governance, management and auditing of AI, with a practitioner checklist', 'Scoping the engagement and structuring the review of AI strategy, governance and controls'],
          ['AI RMF 1.0 (NIST AI 100-1)', 'US National Institute of Standards and Technology; 26 January 2023', 'A voluntary risk management framework with four functions: Govern, Map, Measure, Manage', 'Criteria for whether AI risks are identified, measured and treated; the Generative AI Profile (NIST AI 600-1, July 2024) adds genAI-specific risks'],
          ['ISO/IEC 42001:2023', 'ISO and IEC; published December 2023', 'A certifiable standard for an AI management system, using Plan, Do, Check, Act', 'Benchmark for policies, roles, risk assessment, impact assessment and continual improvement']
        ]
      } },
      { h3: 'NIST AI RMF 1.0: the four functions' },
      { ul: [
        'Govern: policies, accountability, roles and a culture of risk management, applied across the whole AI lifecycle.',
        'Map: the context of each system, its intended use, who is affected and which risks arise.',
        'Measure: methods and metrics to assess, analyse and track those risks, including accuracy and reliability.',
        'Manage: prioritising and treating risks, responding to incidents, and deciding when to stop or change a system.'
      ] },
      { p: 'NIST also lists characteristics of trustworthy AI: valid and reliable; safe; secure and resilient; accountable and transparent; explainable and interpretable; privacy-enhanced; and fair, with harmful bias managed. For generative AI, the NIST AI 600-1 profile names risks such as confabulation, the confident statement of false information, which is exactly the risk that the evidence or silence rule in [[blog/ai-audit-trail-zero-hallucination/|our article on AI provenance]] is designed to control.' },
      { h3: 'ISO/IEC 42001 and the IIA framework' },
      { p: 'ISO/IEC 42001:2023 specifies requirements for establishing, implementing, maintaining and continually improving an AI management system in any organisation that provides or uses AI. Few mid-size companies will seek certification, but its structure is a good checklist: an AI policy, defined roles, risk and impact assessments, controls over data and the lifecycle, and management review. The IIA framework adds the internal audit view, drawing on the Three Lines Model and pointing to the NIST AI RMF as a further resource.' },
      { h2: 'How do you build an AI model inventory?' },
      { p: 'A model inventory is a register of every AI system and AI-enabled feature the company uses, with its owner, purpose, data, risk tier and controls. It is the audit population, and in our experience the first draft usually misses part of what is actually in use, mostly features switched on inside existing software.' },
      { p: 'Find AI in four places: the ERP (for example, AI features enabled in Odoo and any agents with user accounts), other business software that added AI features, tools staff use directly, such as chat assistants, and in-house scripts and models. Record for each entry:' },
      { ul: [
        'Name, vendor or developer, version, and the business owner accountable for it.',
        'Purpose and the decision or record it affects (draft only, posts to the ledger, approves, or advises).',
        'Data used: which financial and personal data goes in, and where it is processed.',
        'Users and system accounts, including any AI agent running under its own login.',
        'Risk tier, controls in place, last review date and known limitations.'
      ] },
      { h2: 'How do you assign AI risk tiers?' },
      { p: 'Tier each system by what it can do to the books and to people, not by how advanced it is. A simple three-tier scheme works for most finance functions:' },
      { table: {
        caption: 'A practical risk tiering scheme for AI systems in finance',
        head: ['Tier', 'Typical use', 'Minimum controls'],
        rows: [
          ['High', 'Posts or approves ledger entries, payments, credit decisions, or processes sensitive personal data', 'Named human approval of every output, segregation of duties, full logging, formal change approval, periodic accuracy testing, annual audit'],
          ['Medium', 'Drafts entries, reconciliations or findings that a person reviews before use', 'Reviewer sign-off, sample-based accuracy checks, change log, access review'],
          ['Low', 'Summarises or searches internal, non-sensitive information with no direct effect on records', 'Acceptable use policy, approved tool, data rules']
        ]
      } },
      { p: 'An AI feature that moves from drafting to posting changes tier, and that change should need approval. [[blog/agents-draft-people-approve/|Agents draft, people approve]] sets out why the drafting boundary matters so much in finance.' },
      { h2: 'Which controls over AI matter most in finance?' },
      { p: 'Five control areas carry most of the risk, and each maps to a familiar IT general control:' },
      { ol: [
        'Data: inputs are complete, accurate and authorised, and only the data needed is sent. Personal data rules apply in full, as covered in [[blog/ai-financial-data-privacy-egypt-saudi/|AI and financial data privacy in Egypt and Saudi Arabia]].',
        'Access and segregation of duties: an AI agent has its own user with least privilege and cannot both create and approve. See [[blog/ai-segregation-of-duties-internal-controls/|AI and segregation of duties]].',
        'Change management: changes to models, prompts, rules, thresholds and configuration are requested, tested, approved and logged, like any code change.',
        'Human oversight: a named person reviews outputs before they affect records, with a second approver above the materiality threshold.',
        'Logging and monitoring: inputs, outputs, the version used and the approver are logged and kept, and accuracy and exception rates are monitored over time.'
      ] },
      { h2: 'What does an AI audit programme look like?' },
      { p: 'Use the table below as a starting audit programme for a high or medium tier AI system. Adapt the tests to the system; keep the structure of objective, test and evidence.' },
      { table: {
        caption: 'AI audit programme: control objective, test procedure and evidence',
        head: ['Control objective', 'Test procedure', 'Evidence'],
        rows: [
          ['AI use is governed by an approved policy and owner', 'Inspect the AI policy, its approval and the named owner for the system', 'Approved policy, board or management minutes, RACI'],
          ['The inventory is complete', 'Compare the inventory with ERP modules enabled, system user list, software subscriptions and expense claims for AI tools', 'Inventory, user list, licence and expense reports, reconciliation'],
          ['Risks are assessed before use', 'Inspect the risk and impact assessment and check it predates go-live', 'Dated assessment, sign-off'],
          ['Input data is authorised and minimised', 'Trace a sample of inputs to their source and check fields sent against the approved data list', 'Data flow diagram, approved field list, input samples'],
          ['Access follows least privilege and segregation of duties', 'Review the AI user’s rights; test whether it can both create and approve the same transaction', 'Access rights report, conflict matrix results'],
          ['Changes are approved and tested', 'Select changes to prompts, rules or versions and trace each to a request, test and approval', 'Change log, tickets, test results'],
          ['Outputs are reviewed by a named person', 'For a sample of AI-originated ledger entries, identify the approver and timing', 'Ledger records with creator and approver, chatter history'],
          ['Accuracy is monitored', 'Recompute a sample of outputs or compare with the reviewer’s corrections; check trend reports', 'Accuracy log, correction rates, monitoring reports'],
          ['Logs are complete and retained', 'Check that inputs, outputs, version and approver are logged for the sample period', 'System logs, retention settings'],
          ['Incidents are handled', 'Inspect incident records and check root cause and follow-up', 'Incident register, closure evidence']
        ]
      } },
      { p: 'The test on approvers is the one we would never skip. In an ERP such as Odoo, the creator and the user who posted each entry are recorded, so a query on AI-originated entries quickly shows whether a person stood behind each one. Running the same tests every month instead of once a year turns this programme into [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing]].' },
      { h2: 'What are the common gaps, and how do you close them?' },
      { ul: [
        'Shadow AI: staff paste data into personal accounts. Close it with an approved tool and a clear policy, not only a ban.',
        'Vendor features switched on silently: an upgrade adds AI by default. Close it by making AI features part of upgrade testing, as in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo safely]].',
        'Rubber-stamp review: approvals happen in seconds. Close it with review-time analytics and a sample re-performance.',
        'No owner: IT runs the tool, finance relies on it, nobody is accountable. Close it with a named business owner in the inventory.',
        'Untested prompts: a prompt change alters every output. Close it by treating prompts as configuration under change control.'
      ] },
      { quote: 'Audit the controls around the model the way you audit the controls around a person: who can do what, who checks it, and what record is left behind.' },
      { p: 'At MFT our own agents draft and people approve, with every AI output tied to the records behind it; our [[services/internal-audit/|internal audit service]] can perform an AI governance review against these frameworks for your finance function. This article is general guidance; for certification or regulatory obligations, rely on the full text of each standard.' }
    ],
    faq: [
      { q: 'Is ISO/IEC 42001 certification mandatory for companies using AI?', a: 'No. ISO/IEC 42001:2023 is a voluntary standard. Some companies seek certification to reassure customers or regulators, but most mid-size finance functions use it as a reference for policies, roles and controls without certifying.' },
      { q: 'Does internal audit need data scientists to audit AI?', a: 'Not for most finance uses. The core tests concern governance, access, change management, data and human review, which are standard audit skills. Specialist support helps for complex in-house models, for example when testing accuracy or bias in depth.' },
      { q: 'What is the difference between the NIST AI RMF and ISO/IEC 42001?', a: 'The NIST AI RMF is a voluntary risk management framework that describes what good AI risk management involves through four functions. ISO/IEC 42001 is a management system standard with requirements an organisation can be certified against. Many organisations use NIST for risk thinking and ISO for the management structure.' },
      { q: 'How often should AI systems in finance be audited?', a: 'Match frequency to the risk tier. High-tier systems that post or approve entries deserve at least an annual audit plus continuous monitoring of key controls, while low-tier tools can be covered by periodic policy compliance checks.' },
      { q: 'Who is accountable when an AI system makes an error in the books?', a: 'The company and the named people who approved the output remain accountable; the AI is a tool. That is why every AI output that affects records should carry the identity of the person who reviewed and approved it.' }
    ],
    sources: [
      { label: 'The IIA, "The IIA’s Updated AI Auditing Framework"', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'NIST, "AI Risk Management Framework" (AI RMF 1.0, NIST AI 100-1, 26 January 2023)', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { label: 'NIST, AI 600-1 "Generative Artificial Intelligence Profile" (July 2024)', url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' },
      { label: 'ISO, "ISO/IEC 42001:2023 Information technology: Artificial intelligence: Management system"', url: 'https://www.iso.org/standard/42001' }
    ]
  },
  ar: {
    slug: 'auditing-ai-systems-governance-frameworks',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر سجل نماذج الذكاء الاصطناعي كبطاقات متراصة تمر كل منها ببوابات ضوابط، والنموذج محل المراجعة على الخط الذهبي مُبرَز باللون السماوي.' },
    date: '2026-11-30',
    title: 'كيف تراجع أنظمة الذكاء الاصطناعي في الإدارة المالية: أطر الحوكمة وبرنامج المراجعة',
    metaTitle: 'مراجعة أنظمة الذكاء الاصطناعي: أطر الحوكمة وبرنامج المراجعة',
    dek: 'الذكاء الاصطناعي يرحّل قيودًا ويطابق حركات البنك ويصوغ ملاحظات بالفعل. هكذا تحكمه المراجعة الداخلية وتختبره، بأطر {lat}IIA{/lat} و{lat}NIST{/lat} و{lat}ISO{/lat} وبرنامج مراجعة جاهز.',
    description: 'كيف تراجع أنظمة الذكاء الاصطناعي في الإدارة المالية: إطار {lat}IIA{/lat} لمراجعة الذكاء الاصطناعي، و{lat}NIST AI RMF{/lat}، و{lat}ISO/IEC 42001{/lat}، وسجل النماذج، ودرجات الخطر، والضوابط، وبرنامج مراجعة.',
    keywords: [
      'مراجعة أنظمة الذكاء الاصطناعي',
      'حوكمة الذكاء الاصطناعي',
      'إطار مراجعة الذكاء الاصطناعي {lat}IIA{/lat}',
      'إطار إدارة مخاطر الذكاء الاصطناعي {lat}NIST{/lat}',
      'معيار {lat}ISO/IEC 42001{/lat} لنظام إدارة الذكاء الاصطناعي',
      'برنامج مراجعة الذكاء الاصطناعي'
    ],
    about: ['إطار معهد المراجعين الداخليين لمراجعة الذكاء الاصطناعي', 'إطار إدارة مخاطر الذكاء الاصطناعي {lat}NIST AI RMF 1.0{/lat}', '{lat}ISO/IEC 42001:2023{/lat}', 'حوكمة الذكاء الاصطناعي', 'المراجعة الداخلية'],
    answer: 'لمراجعة أنظمة الذكاء الاصطناعي في الإدارة المالية ابدأ بسجل كامل لكل نموذج وخاصية ذكاء اصطناعي تتعامل مع البيانات المالية، ورتّب كلًّا منها حسب الخطر، ثم اختبر الضوابط المحيطة به: جودة البيانات، والصلاحيات، وإدارة التغيير، والمراجعة البشرية للمخرجات، والتسجيل. وتعطيك أطر {lat}IIA{/lat} و{lat}NIST AI RMF 1.0{/lat} و{lat}ISO/IEC 42001:2023{/lat} الهيكل، بينما تعطيك الدفاتر الدليل.',
    takeaways: [
      'لا تستطيع مراجعة ذكاء اصطناعي لم تحصره: سجل النماذج أول مُخرج، وغالبًا يكون ناقصًا.',
      'ينظّم إطار {lat}NIST AI RMF 1.0{/lat} (يناير {lat}2023{/lat}) إدارة مخاطر الذكاء الاصطناعي في أربع وظائف: الحوكمة، والتحديد، والقياس، والإدارة.',
      'معيار {lat}ISO/IEC 42001:2023{/lat} معيار نظام إدارة للذكاء الاصطناعي قابل للشهادة، مبني على منطق التخطيط والتنفيذ والفحص والتصحيح.',
      'معظم ضوابط الذكاء الاصطناعي في المالية هي ضوابط تقنية المعلومات العامة المألوفة مطبّقة على نوع جديد من الأنظمة.',
      'أهم اختبار واحد: لعينة من مخرجات الذكاء الاصطناعي التي وصلت إلى الدفاتر، هل تجد الشخص المسمّى الذي اعتمد كلًّا منها؟'
    ],
    body: [
      { p: 'قبل عام كان سؤال الذكاء الاصطناعي في معظم الإدارات المالية: هل نستخدمه؟ واليوم هو داخل نظام {lat}ERP{/lat} بالفعل: يقترح الحساب على فاتورة المورد، ويطابق حركات البنك، ويصوغ مذكرة التسوية، ويصنّف المعاملة كغير مألوفة. وصار المجلس يسأل سؤالًا آخر: من راجع الآلة؟ هذا الدليل يجيب عنه للمراجعين الداخليين والمديرين الماليين.' },
      { p: 'وهو الرفيق الحوكمي لسلسلتنا عن الذكاء الاصطناعي. فبينما يشرح [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]] ما يفعله الذكاء الاصطناعي في المالية، يشرح هذا المقال كيف تراجع أنظمة الذكاء الاصطناعي: أي الأطر تستخدم، وماذا تختبر، وأي أدلة تحتفظ بها.' },
      { h2: 'ما معنى مراجعة نظام ذكاء اصطناعي؟' },
      { p: 'مراجعة نظام الذكاء الاصطناعي تعني الحصول على دليل على أن النظام محكوم، وأن مخاطره محددة ومُدارة، وأن مدخلاته وتغييراته مضبوطة، وأن مخرجاته يراجعها أشخاص مسؤولون قبل أن تؤثر في السجلات المالية أو القرارات. المراجع يختبر الضوابط المحيطة بالنموذج، لا الرياضيات داخله.' },
      { p: 'هذا التمييز يُبقي العمل عمليًا. فالمراجع الداخلي لا يحتاج إلى إعادة بناء نموذج ليحكم هل يعتمد شخصٌ كل قيد صاغه الذكاء الاصطناعي، وهل تتغير الأوامر والإعدادات دون اعتماد، وهل يسجّل النظام ما فعله. هذه أسئلة ضوابط، وإجاباتها في السجلات.' },
      { h2: 'ما الأطر التي تحكم مراجعة الذكاء الاصطناعي؟' },
      { p: 'ثلاثة أطر تغطي معظم ما يحتاجه المراجع في الإدارة المالية، وهي متداخلة عن قصد ويمكن استخدامها معًا.' },
      { table: {
        caption: 'مقارنة بين أهم أطر حوكمة الذكاء الاصطناعي ومراجعته',
        head: ['الإطار', 'الجهة والتاريخ', 'ما هو', 'كيف يستخدمه المراجع'],
        rows: [
          ['إطار مراجعة الذكاء الاصطناعي', 'معهد المراجعين الداخليين؛ الأصل {lat}2017{/lat}، وحُدّث في {lat}2024{/lat}', 'إرشاد عملي لحوكمة الذكاء الاصطناعي وإدارته ومراجعته، مع قائمة فحص للممارس', 'تحديد نطاق المهمة وهيكلة مراجعة الاستراتيجية والحوكمة والضوابط'],
          ['{lat}AI RMF 1.0 (NIST AI 100-1){/lat}', 'المعهد الوطني الأمريكي للمعايير والتقنية؛ {lat}26{/lat} يناير {lat}2023{/lat}', 'إطار طوعي لإدارة المخاطر بأربع وظائف: الحوكمة، والتحديد، والقياس، والإدارة', 'معايير للحكم هل حُددت المخاطر وقيست وعولجت؛ ويضيف ملف الذكاء الاصطناعي التوليدي {lat}NIST AI 600-1{/lat} (يوليو {lat}2024{/lat}) مخاطره الخاصة'],
          ['{lat}ISO/IEC 42001:2023{/lat}', '{lat}ISO{/lat} و{lat}IEC{/lat}؛ صدر في ديسمبر {lat}2023{/lat}', 'معيار قابل للشهادة لنظام إدارة الذكاء الاصطناعي، بدورة التخطيط والتنفيذ والفحص والتصحيح', 'مرجع للسياسات والأدوار وتقييم المخاطر وتقييم الأثر والتحسين المستمر']
        ]
      } },
      { h3: 'إطار {lat}NIST AI RMF 1.0{/lat}: الوظائف الأربع' },
      { ul: [
        'الحوكمة ({lat}Govern{/lat}): السياسات والمساءلة والأدوار وثقافة إدارة المخاطر، على امتداد دورة حياة الذكاء الاصطناعي كلها.',
        'التحديد ({lat}Map{/lat}): سياق كل نظام، والاستخدام المقصود، ومن يتأثر به، وما المخاطر الناشئة.',
        'القياس ({lat}Measure{/lat}): طرق ومقاييس لتقييم تلك المخاطر وتحليلها وتتبعها، ومنها الدقة والموثوقية.',
        'الإدارة ({lat}Manage{/lat}): ترتيب المخاطر ومعالجتها، والاستجابة للحوادث، وتقرير متى يُوقف النظام أو يُغيَّر.'
      ] },
      { p: 'ويذكر {lat}NIST{/lat} خصائص الذكاء الاصطناعي الجدير بالثقة: الصحة والموثوقية، والأمان، والحماية والصمود، والمساءلة والشفافية، وقابلية الشرح والتفسير، وتعزيز الخصوصية، والعدالة مع إدارة التحيز الضار. وفي الذكاء الاصطناعي التوليدي يسمّي ملف {lat}NIST AI 600-1{/lat} مخاطر منها «الاختلاق» ({lat}Confabulation{/lat})، أي تقديم معلومة خاطئة بثقة، وهو بالضبط الخطر الذي صُممت قاعدة «الدليل أو الصمت» لضبطه في [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مصدر مخرجات الذكاء الاصطناعي]].' },
      { h3: 'معيار {lat}ISO/IEC 42001{/lat} وإطار {lat}IIA{/lat}' },
      { p: 'يحدد معيار {lat}ISO/IEC 42001:2023{/lat} متطلبات إنشاء نظام لإدارة الذكاء الاصطناعي وتطبيقه وصيانته وتحسينه باستمرار، في أي منظمة تقدّم الذكاء الاصطناعي أو تستخدمه. قلة من الشركات المتوسطة ستسعى للشهادة، لكن هيكله قائمة فحص جيدة: سياسة للذكاء الاصطناعي، وأدوار محددة، وتقييمات للمخاطر والأثر، وضوابط على البيانات ودورة الحياة، ومراجعة من الإدارة. ويضيف إطار {lat}IIA{/lat} منظور المراجعة الداخلية، مستندًا إلى نموذج الخطوط الثلاثة، ومشيرًا إلى {lat}NIST AI RMF{/lat} كمرجع إضافي.' },
      { h2: 'كيف تبني سجل نماذج الذكاء الاصطناعي؟' },
      { p: 'سجل النماذج هو قائمة بكل نظام ذكاء اصطناعي وكل خاصية مدعومة به تستخدمها الشركة، مع مسؤولها وغرضها وبياناتها ودرجة خطرها وضوابطها. وهو مجتمع المراجعة، وتجربتنا أن المسودة الأولى تفوتها نسبة كبيرة مما يُستخدم فعلًا، ومعظمها خصائص فُعّلت داخل برامج قائمة.' },
      { p: 'ابحث عن الذكاء الاصطناعي في أربعة أماكن: نظام {lat}ERP{/lat} (مثل خصائص الذكاء الاصطناعي المفعّلة في {lat}Odoo{/lat} وأي وكلاء لهم حسابات مستخدمين)، وبرامج الأعمال الأخرى التي أضافت خصائص ذكاء اصطناعي، والأدوات التي يستخدمها الموظفون مباشرة كمساعدات المحادثة، والبرامج والنماذج المطوّرة داخليًا. وسجّل لكل بند:' },
      { ul: [
        'الاسم، والمورد أو المطوّر، والإصدار، ومسؤول الأعمال المساءَل عنه.',
        'الغرض والقرار أو السجل الذي يؤثر فيه (مسودة فقط، أو ترحيل للدفاتر، أو اعتماد، أو مشورة).',
        'البيانات المستخدمة: أي بيانات مالية وشخصية تدخله، وأين تُعالَج.',
        'المستخدمون وحسابات النظام، ومنها أي وكيل ذكاء اصطناعي يعمل بحساب خاص.',
        'درجة الخطر، والضوابط القائمة، وتاريخ آخر مراجعة، والقيود المعروفة.'
      ] },
      { h2: 'كيف تحدد درجات خطر أنظمة الذكاء الاصطناعي؟' },
      { p: 'صنّف كل نظام بما يستطيع فعله بالدفاتر وبالأشخاص، لا بمدى تقدّمه التقني. ويكفي معظم الإدارات المالية تصنيف بسيط من ثلاث درجات:' },
      { table: {
        caption: 'تصنيف عملي لدرجات خطر أنظمة الذكاء الاصطناعي في الإدارة المالية',
        head: ['الدرجة', 'الاستخدام المعتاد', 'الحد الأدنى من الضوابط'],
        rows: [
          ['مرتفعة', 'يرحّل أو يعتمد قيودًا أو مدفوعات أو قرارات ائتمان، أو يعالج بيانات شخصية حساسة', 'اعتماد بشري مسمّى لكل مُخرج، وفصل بين المهام، وتسجيل كامل، واعتماد رسمي للتغيير، واختبار دوري للدقة، ومراجعة سنوية'],
          ['متوسطة', 'يصوغ قيودًا أو تسويات أو ملاحظات يراجعها شخص قبل استخدامها', 'توقيع المراجع، وفحص دقة بالعينة، وسجل تغييرات، ومراجعة صلاحيات'],
          ['منخفضة', 'يلخّص أو يبحث في معلومات داخلية غير حساسة دون أثر مباشر في السجلات', 'سياسة استخدام مقبول، وأداة معتمدة، وقواعد للبيانات']
        ]
      } },
      { p: 'خاصية الذكاء الاصطناعي التي تنتقل من الصياغة إلى الترحيل تتغير درجتها، وهذا التغيير يجب أن يحتاج اعتمادًا. ويشرح مقال [[blog/agents-draft-people-approve/|الوكلاء يصوغون والبشر يعتمدون]] لماذا تهم حدود الصياغة كثيرًا في المالية.' },
      { h2: 'ما أهم ضوابط الذكاء الاصطناعي في الإدارة المالية؟' },
      { p: 'خمسة مجالات ضوابط تحمل معظم الخطر، وكل منها يقابل ضابطًا مألوفًا من ضوابط تقنية المعلومات العامة:' },
      { ol: [
        'البيانات: المدخلات كاملة ودقيقة ومصرّح بها، ولا يُرسل إلا ما يلزم. وتنطبق قواعد البيانات الشخصية كاملة كما في [[blog/ai-financial-data-privacy-egypt-saudi/|الذكاء الاصطناعي وخصوصية البيانات المالية في مصر والسعودية]].',
        'الصلاحيات والفصل بين المهام: لوكيل الذكاء الاصطناعي مستخدم خاص بأقل صلاحية لازمة، ولا يستطيع أن ينشئ ويعتمد معًا. انظر [[blog/ai-segregation-of-duties-internal-controls/|الذكاء الاصطناعي والفصل بين المهام]].',
        'إدارة التغيير: تغييرات النماذج والأوامر والقواعد والحدود والإعدادات تُطلب وتُختبر وتُعتمد وتُسجَّل كأي تغيير برمجي.',
        'الإشراف البشري: يراجع شخص مسمّى المخرجات قبل أن تؤثر في السجلات، مع معتمِد ثانٍ فوق حد الأهمية النسبية.',
        'التسجيل والمتابعة: تُسجَّل المدخلات والمخرجات والإصدار المستخدم والمعتمِد وتُحفظ، وتُتابَع معدلات الدقة والاستثناءات عبر الزمن.'
      ] },
      { h2: 'كيف يبدو برنامج مراجعة الذكاء الاصطناعي؟' },
      { p: 'استخدم الجدول التالي كبرنامج مراجعة أولي لنظام ذكاء اصطناعي من الدرجة المرتفعة أو المتوسطة. كيّف الاختبارات مع النظام، واحتفظ بهيكل الهدف والاختبار والدليل.' },
      { table: {
        caption: 'برنامج مراجعة الذكاء الاصطناعي: هدف الضابط وإجراء الاختبار والدليل',
        head: ['هدف الضابط', 'إجراء الاختبار', 'الدليل'],
        rows: [
          ['استخدام الذكاء الاصطناعي تحكمه سياسة معتمدة ومسؤول محدد', 'افحص سياسة الذكاء الاصطناعي واعتمادها والمسؤول المسمّى عن النظام', 'سياسة معتمدة، ومحاضر المجلس أو الإدارة، ومصفوفة المسؤوليات'],
          ['السجل كامل', 'قارن السجل بالموديولات المفعّلة وقائمة مستخدمي النظام واشتراكات البرامج ومطالبات المصروفات الخاصة بأدوات الذكاء الاصطناعي', 'السجل، وقائمة المستخدمين، وتقارير التراخيص والمصروفات، والمطابقة'],
          ['المخاطر تُقيَّم قبل الاستخدام', 'افحص تقييم المخاطر والأثر وتأكد أنه يسبق بدء التشغيل', 'تقييم مؤرَّخ، وتوقيع'],
          ['بيانات المدخلات مصرّح بها ومقلَّلة', 'تتبّع عينة من المدخلات إلى مصدرها وقارن الحقول المُرسلة بقائمة البيانات المعتمدة', 'مخطط تدفق البيانات، وقائمة الحقول المعتمدة، وعينات المدخلات'],
          ['الصلاحيات بأقل قدر لازم ومع الفصل بين المهام', 'راجع صلاحيات مستخدم الذكاء الاصطناعي، واختبر هل يستطيع إنشاء المعاملة نفسها واعتمادها', 'تقرير الصلاحيات، ونتائج مصفوفة التعارض'],
          ['التغييرات معتمدة ومختبرة', 'اختر تغييرات في الأوامر أو القواعد أو الإصدارات وتتبّع كلًّا منها إلى طلب واختبار واعتماد', 'سجل التغييرات، والتذاكر، ونتائج الاختبار'],
          ['المخرجات يراجعها شخص مسمّى', 'لعينة من القيود الناشئة عن الذكاء الاصطناعي، حدّد المعتمِد وتوقيت الاعتماد', 'سجلات الأستاذ بالمنشئ والمعتمِد، وسجل المحادثة في المستند'],
          ['الدقة تُتابَع', 'أعد احتساب عينة من المخرجات أو قارنها بتصحيحات المراجع، وافحص تقارير الاتجاه', 'سجل الدقة، ومعدلات التصحيح، وتقارير المتابعة'],
          ['السجلات كاملة ومحفوظة', 'تأكد أن المدخلات والمخرجات والإصدار والمعتمِد مسجّلة لفترة العينة', 'سجلات النظام، وإعدادات الحفظ'],
          ['الحوادث تُعالَج', 'افحص سجلات الحوادث وتحقق من تحليل السبب والمتابعة', 'سجل الحوادث، ودليل الإغلاق']
        ]
      } },
      { p: 'اختبار المعتمِدين هو الذي لا نتجاوزه أبدًا. ففي نظام مثل {lat}Odoo{/lat} يُسجَّل منشئ كل قيد والمستخدم الذي رحّله، فيُظهر استعلام على القيود الناشئة عن الذكاء الاصطناعي بسرعة هل يقف شخصٌ خلف كل منها. وتشغيل الاختبارات نفسها شهريًا بدل مرة في السنة يحوّل هذا البرنامج إلى [[blog/continuous-auditing-ai-vs-traditional-audit/|مراجعة مستمرة]].' },
      { h2: 'ما الفجوات الشائعة، وكيف تغلقها؟' },
      { ul: [
        'الذكاء الاصطناعي الخفي: موظفون يلصقون بيانات في حسابات شخصية. أغلقها بأداة معتمدة وسياسة واضحة، لا بالمنع وحده.',
        'خصائص يفعّلها المورد بصمت: ترقية تضيف الذكاء الاصطناعي افتراضيًا. أغلقها بإدخال خصائص الذكاء الاصطناعي في اختبارات الترقية، كما في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} بأمان]].',
        'مراجعة شكلية: اعتمادات تتم في ثوانٍ. أغلقها بتحليل زمن المراجعة وإعادة أداء عينة.',
        'غياب المسؤول: تقنية المعلومات تشغّل الأداة، والمالية تعتمد عليها، ولا أحد مساءَل. أغلقها بمسؤول أعمال مسمّى في السجل.',
        'أوامر غير مختبرة: تغيير أمرٍ واحد يغيّر كل المخرجات. أغلقها بمعاملة الأوامر كإعدادات خاضعة لإدارة التغيير.'
      ] },
      { quote: 'راجع الضوابط المحيطة بالنموذج كما تراجع الضوابط المحيطة بالموظف: من يستطيع فعل ماذا، ومن يراجعه، وأي أثر يبقى.' },
      { p: 'في {lat}MFT{/lat} وكلاؤنا يصوغون والبشر يعتمدون، وكل مُخرج للذكاء الاصطناعي مربوط بالسجلات التي خلفه؛ ويمكن لـ[[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا أن تجري مراجعة لحوكمة الذكاء الاصطناعي في إدارتك المالية وفق هذه الأطر. وهذا المقال إرشاد عام؛ وفي الشهادة أو الالتزامات التنظيمية اعتمد على النص الكامل لكل معيار.' }
    ],
    faq: [
      { q: 'هل شهادة {lat}ISO/IEC 42001{/lat} إلزامية للشركات التي تستخدم الذكاء الاصطناعي؟', a: 'لا. معيار {lat}ISO/IEC 42001:2023{/lat} طوعي. تسعى بعض الشركات للشهادة لطمأنة العملاء أو الجهات الرقابية، لكن معظم الإدارات المالية المتوسطة تستخدمه مرجعًا للسياسات والأدوار والضوابط دون شهادة.' },
      { q: 'هل تحتاج المراجعة الداخلية إلى علماء بيانات لمراجعة الذكاء الاصطناعي؟', a: 'ليس في معظم الاستخدامات المالية. فالاختبارات الأساسية تخص الحوكمة والصلاحيات وإدارة التغيير والبيانات والمراجعة البشرية، وهي مهارات مراجعة معتادة. ويفيد الدعم المتخصص في النماذج الداخلية المعقدة، كاختبار الدقة أو التحيز بعمق.' },
      { q: 'ما الفرق بين {lat}NIST AI RMF{/lat} و{lat}ISO/IEC 42001{/lat}؟', a: 'إطار {lat}NIST{/lat} إطار طوعي لإدارة المخاطر يصف ما تتضمنه الإدارة الجيدة لمخاطر الذكاء الاصطناعي عبر أربع وظائف. أما {lat}ISO/IEC 42001{/lat} فمعيار نظام إدارة بمتطلبات يمكن الحصول على شهادة بها. وكثير من المنظمات تستخدم الأول للتفكير في المخاطر والثاني لهيكل الإدارة.' },
      { q: 'كم مرة يجب مراجعة أنظمة الذكاء الاصطناعي في الإدارة المالية؟', a: 'اربط التكرار بدرجة الخطر. الأنظمة المرتفعة الخطر التي ترحّل القيود أو تعتمدها تستحق مراجعة سنوية على الأقل مع متابعة مستمرة للضوابط الرئيسية، بينما تكفي الأدوات المنخفضة الخطر فحوص دورية للالتزام بالسياسة.' },
      { q: 'من المسؤول حين يخطئ نظام ذكاء اصطناعي في الدفاتر؟', a: 'تبقى المسؤولية على الشركة وعلى الأشخاص المسمّين الذين اعتمدوا المُخرج؛ فالذكاء الاصطناعي أداة. ولهذا يجب أن يحمل كل مُخرج للذكاء الاصطناعي يؤثر في السجلات هوية الشخص الذي راجعه واعتمده.' }
    ],
    sources: [
      { label: 'معهد المراجعين الداخليين، إطار مراجعة الذكاء الاصطناعي المحدَّث {lat}"The IIA’s Updated AI Auditing Framework"{/lat}', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، إطار إدارة مخاطر الذكاء الاصطناعي {lat}AI RMF 1.0 (NIST AI 100-1){/lat} ({lat}26{/lat} يناير {lat}2023{/lat})', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، {lat}NIST AI 600-1 "Generative Artificial Intelligence Profile"{/lat} (يوليو {lat}2024{/lat})', url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' },
      { label: 'المنظمة الدولية للتوحيد القياسي، {lat}"ISO/IEC 42001:2023 Artificial intelligence: Management system"{/lat}', url: 'https://www.iso.org/standard/42001' }
    ]
  }
};
