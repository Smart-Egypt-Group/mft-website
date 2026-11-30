// 09. AI in internal audit risk assessment and annual audit planning: audit universe, risk scoring, work programmes, guardrails
module.exports = {
  en: {
    slug: 'ai-internal-audit-risk-assessment-planning',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a risk heat grid of audit units, with the highest-risk unit on the plan line highlighted in cyan.' },
    date: '2026-11-30',
    title: 'AI in internal audit risk assessment and annual audit planning',
    metaTitle: 'AI in Internal Audit Risk Assessment and Planning',
    dek: 'Most annual audit plans are last year’s plan with new dates. AI can help build the audit universe, score risk from real ledger data and draft work programmes, provided a person owns every judgement.',
    description: 'How to use AI in internal audit risk assessment and annual planning: audit universe, risk scoring from ledger data, work programmes, IIA Standards, guardrails.',
    keywords: [
      'AI in internal audit risk assessment',
      'risk-based internal audit plan',
      'annual internal audit planning with AI',
      'generative AI for internal audit work programmes',
      'audit universe and risk scoring',
      'IIA Global Internal Audit Standards planning'
    ],
    about: ['Global Internal Audit Standards', 'Risk-based internal audit plan', 'Generative artificial intelligence', 'Audit universe', 'The Institute of Internal Auditors (IIA)'],
    answer: 'AI in internal audit risk assessment means using data analytics and generative AI to build the audit universe, score each auditable unit on risk indicators drawn from ledger and operational data, and draft the plan and work programmes. Under the IIA’s Global Internal Audit Standards the plan must still rest on a documented risk assessment owned by the chief audit executive and approved by the board.',
    takeaways: [
      'AI speeds up the three slow parts of planning: listing the audit universe, scoring risk with data, and drafting work programmes.',
      'Standard 9.4 of the IIA’s Global Internal Audit Standards requires a documented risk assessment behind the plan, reviewed at least annually and approved by the board.',
      'Score risk from data you can trace back to the ledger, then adjust with management interviews; never let a model’s score stand without a written reason.',
      'Never paste confidential ledgers or personal data into a public AI tool; Standard 5.2 requires internal auditors to protect information.',
      'Treat every AI draft as a draft: a named auditor checks each figure against its source before it enters the plan.'
    ],
    body: [
      { p: 'In many companies the annual internal audit plan is written in one week in December. The team copies last year’s list of audits, moves the dates, adds whatever the audit committee mentioned, and estimates days from memory. The plan looks complete, but nobody can show why payroll ranks above inventory or why a branch that doubled its sales is not on it.' },
      { p: 'AI in internal audit risk assessment changes the inputs to that week, not the accountability for it. This guide shows where AI helps at the planning stage, what the IIA’s standards require, which guardrails to set first, and a workflow with prompts you can use for your next plan. If you are building the function itself, start with [[blog/what-is-internal-audit/|what internal audit is and what it delivers]].' },
      { h2: 'What is AI-assisted internal audit risk assessment?' },
      { p: 'AI-assisted internal audit risk assessment is the use of data analytics and generative AI to identify auditable units, measure their risk with indicators taken from ledger and operational data, and draft the annual plan and work programmes for an auditor to review and approve. The AI proposes; the chief audit executive decides and documents why.' },
      { p: 'It sits upstream of fieldwork. [[blog/continuous-auditing-ai-vs-traditional-audit/|Continuous auditing with AI]] tests transactions after the plan exists; risk assessment decides where the team’s limited days go in the first place. The two feed each other: exceptions from continuous tests are among the best risk signals for next year’s plan.' },
      { h2: 'What do the IIA Global Internal Audit Standards require for planning?' },
      { p: 'The Global Internal Audit Standards, issued by The IIA on 9 January 2024 and effective from 9 January 2025, set the requirements in Domain IV (managing the function) and Domain V (performing engagements). Four standards matter most when AI enters planning:' },
      { ul: [
        'Standard 9.4, Internal Audit Plan: the chief audit executive must base the plan on a documented assessment of the organisation’s strategies, objectives and risks, review it at least annually, and obtain board approval of the plan and of significant changes.',
        'Standard 10.3, Technological Resources: the chief audit executive must strive to give the function technology that supports the audit process, evaluate it regularly, train people when new technology is introduced, work with IT and information security to implement it, and tell the board about technology limitations.',
        'Standard 5.2, Protection of Information: internal auditors must protect the information they obtain, which governs what may be sent to any AI service.',
        'Standards 13.2 and 13.6: each engagement needs its own risk assessment and a documented work programme, so an AI-drafted programme is acceptable only once an auditor has reviewed and approved it.'
      ] },
      { p: 'None of these standards forbids AI. Together they say that technology is expected, that the risk assessment must be documented, and that the judgement behind the plan stays with people who can explain it to the board. How the plan relates to the external auditor’s work is covered in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
      { h2: 'How do you build the audit universe with AI?' },
      { p: 'The audit universe is the complete list of auditable units: processes, entities, locations, systems and projects. AI helps most by making the list complete and consistent, because the ERP already knows what the company does.' },
      { ol: [
        'Export the structural data: chart of accounts, companies and branches, warehouses, journals, product categories and the list of active ERP modules.',
        'Ask an approved AI tool to group them into processes (procure to pay, order to cash, record to report, payroll, inventory, fixed assets, treasury, tax) and to list any account or journal it cannot assign.',
        'Add what the ledger cannot show: strategic projects, new regulations, outsourced services and IT systems outside the ERP.',
        'Review the result with the finance manager and process owners, remove duplicates, and record the final universe with an owner per unit.'
      ] },
      { p: 'The unassigned list is the useful by-product. Journals nobody can explain and accounts with movement but no owner are planning findings in their own right.' },
      { h2: 'How do you score risk from ledger and operational data?' },
      { p: 'Score each unit on a small number of indicators you can recompute every year, combine them with management’s view, and write a reason for every score you override. The table shows indicators that can be derived from ERP data without a specialist tool.' },
      { table: {
        caption: 'Data-driven risk indicators for an internal audit risk assessment, and what each one signals',
        head: ['Indicator', 'How to derive it', 'What it signals'],
        rows: [
          ['Size and growth', 'Movement per process or entity this year against last year', 'Exposure; fast growth often outruns controls'],
          ['Manual activity', 'Share of manual journal entries, and entries posted after period end', 'Override risk and close quality'],
          ['Master data change', 'New and edited vendors, customers and bank accounts per month', 'Payment diversion and pricing risk'],
          ['Control exceptions', 'Open exceptions from continuous tests, approvals outside the matrix', 'Controls not operating as designed'],
          ['Access conflicts', 'Users holding incompatible rights in the same process', 'Segregation of duties weakness'],
          ['Prior findings', 'Open and repeated findings by unit', 'Remediation not sticking'],
          ['Change', 'New system, module, branch, product or key staff change', 'Untested design']
        ]
      } },
      { p: 'Use a simple scale, for example one to five for impact and one to five for likelihood, and keep the weights visible. A model can propose weights from history, but a weight nobody can explain will not survive an audit committee question. For the access indicator, [[blog/ai-segregation-of-duties-internal-controls/|our guide to AI and segregation of duties]] shows how to treat AI agents as users with their own rights.' },
      { p: 'Data scores are half the picture. Interviews with the general manager, the CFO and process owners surface risks that have not reached the ledger yet: a dispute with a major supplier, a planned acquisition, a new tax obligation. Record both inputs and the reconciliation between them; that record is the documented assessment Standard 9.4 asks for.' },
      { h2: 'How can generative AI draft audit work programmes?' },
      { p: 'Generative AI can turn a risk and control description into a first-draft work programme in minutes, which leaves the auditor’s time for tailoring it to the company. Give it structure, not data: the process, the risks you scored, the controls you expect and the standard format your team uses.' },
      { p: 'Prompts that work well at the planning stage, all run on structural or anonymised inputs:' },
      { ul: [
        '“Here is our audit universe and the indicator scores. Rank the units by combined score, show the calculation for each, and list any unit where one indicator alone drives the rank.”',
        '“For the procure-to-pay process, list the key risks and the controls normally expected for each, mapped to the COSO components. Mark which tests can be run on the full population from ERP data.”',
        '“Draft a work programme for a payroll audit with objective, scope, risks, controls, test steps, evidence required and sample or population approach, in our template.”',
        '“Compare this year’s draft plan with last year’s plan and list units that dropped out, with the score change that caused it.”',
        '“List the questions I should ask the CFO to confirm or challenge these risk scores.”'
      ] },
      { p: 'Where a test can run on all transactions, say so in the programme; [[blog/full-population-testing-ai-vs-sampling/|full-population testing]] often replaces a sample for attribute tests such as duplicates and approvals.' },
      { h2: 'What guardrails should internal audit set before using AI?' },
      { p: 'Set the guardrails before the first prompt, because planning data is among the most sensitive the function holds. A minimum set we recommend:' },
      { ul: [
        'Approved tools only: an enterprise AI service with a contract that excludes training on your data, or a tool hosted in your own environment. No public chatbots for company data.',
        'Data minimisation: send structure, totals and anonymised indicators, not full ledgers, employee names or customer identities. [[blog/ai-financial-data-privacy-egypt-saudi/|Using AI with financial and personal data in Egypt and Saudi Arabia]] covers the legal side.',
        'Verification: every figure in an AI output is traced to its source extract by a named auditor before it enters the plan, following the evidence or silence rule in [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].',
        'Documentation: keep the prompt, the input file, the output and the reviewer’s changes in the planning working papers.',
        'Independence: process owners may supply data and comment on scores, but they do not edit the scoring model or the weights.',
        'Disclosure: tell the audit committee which planning steps used AI and how outputs were checked, consistent with Standard 10.3.'
      ] },
      { quote: 'A risk score nobody can explain is not a risk assessment; it is a guess with decimals.' },
      { h2: 'What does a practical AI planning workflow look like?' },
      { ol: [
        'Month one of planning: agree the guardrails and the approved tool with IT and information security.',
        'Extract structural and indicator data from the ERP through a read-only user, as described in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo]], and reconcile totals to the trial balance.',
        'Build or refresh the audit universe with AI, then review it with process owners.',
        'Compute indicator scores, let the AI propose a ranking with its calculation, and adjust with interview results, writing a reason for each change.',
        'Draft the plan: units, objectives, timing and days, with coverage of the highest risks shown explicitly.',
        'Draft work programmes for the first quarter’s engagements and have the engagement lead approve each one.',
        'Present the plan, the risk assessment and the AI disclosure to the board or audit committee for approval.',
        'Refresh scores quarterly from the same extracts, and bring significant changes back for approval.'
      ] },
      { h2: 'What are the common mistakes, and how do you avoid them?' },
      { ul: [
        'Letting the model decide. Avoid it by requiring a written reason for every unit added, removed or re-ranked.',
        'Scoring only what is in the ledger. Avoid it by keeping interviews and strategy in the assessment.',
        'Using unreconciled data. Avoid it by agreeing every extract to the trial balance before scoring.',
        'Planning without capacity. Avoid it by checking that the days in the plan match the people and skills available, and reporting the gap.',
        'Forgetting the value case. A plan that maps audits to the owner’s real worries is easier to fund; [[blog/why-internal-audit-matters/|why internal audit matters]] explains how to frame it.'
      ] },
      { p: 'At MFT we build the risk assessment from the company’s own ERP data and keep every score traceable to the extract behind it; our [[services/internal-audit/|internal audit service]] can run the planning cycle with your team or for it. This article is general guidance on method, not a substitute for the full text of the IIA Standards.' }
    ],
    faq: [
      { q: 'Can AI replace the chief audit executive’s judgement in the audit plan?', a: 'No. The Global Internal Audit Standards place responsibility for the plan on the chief audit executive and require board approval. AI can propose rankings and drafts, but each inclusion, exclusion and priority needs a documented reason from a person who can defend it.' },
      { q: 'How often should the internal audit risk assessment be updated?', a: 'Standard 9.4 requires the plan and its risk assessment to be reviewed at least annually. With data-driven indicators, a quarterly refresh is practical and lets the team bring significant changes to the board during the year rather than waiting for the next cycle.' },
      { q: 'Is it safe to upload the general ledger to a generative AI tool?', a: 'Only to an approved tool under a contract that protects confidentiality and excludes training on your data, and only after removing personal data you do not need. For planning, totals and indicators are usually enough, so the full ledger rarely needs to leave your environment.' },
      { q: 'What data do I need for a data-driven internal audit risk assessment?', a: 'Start with the trial balance by entity, journal entry counts split by manual and automatic, master data change logs, user access rights, open exceptions and prior findings. Most of this can be extracted from an ERP such as Odoo through a read-only user.' },
      { q: 'Does the external auditor rely on an AI-assisted internal audit plan?', a: 'The external auditor decides independently whether to use internal audit’s work, under ISA 610 (Revised 2013). A well-documented risk assessment helps that evaluation, but it does not create reliance by itself. The opinion and the decision to rely remain the external auditor’s alone.' }
    ],
    sources: [
      { label: 'The IIA, "Global Internal Audit Standards" (issued 9 January 2024, effective 9 January 2025)', url: 'https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf' },
      { label: 'The IIA, Practice Guide "Developing a Risk-based Internal Audit Plan"', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/practice-guides/developing-a-risk-based-internal-audit-plan' },
      { label: 'The IIA, "The IIA’s Updated AI Auditing Framework"', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'NIST, AI 600-1 "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile" (July 2024)', url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' }
    ]
  },
  ar: {
    slug: 'ai-internal-audit-risk-assessment-planning',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شبكة حرارية لمخاطر وحدات المراجعة، وأعلاها خطرًا على خط الخطة مُبرَز باللون السماوي.' },
    date: '2026-11-30',
    title: 'تقييم المخاطر وإعداد خطة المراجعة الداخلية السنوية بالذكاء الاصطناعي',
    metaTitle: 'خطة المراجعة الداخلية وتقييم المخاطر بالذكاء الاصطناعي',
    dek: 'كثير من خطط المراجعة السنوية هي خطة العام الماضي بتواريخ جديدة. يستطيع الذكاء الاصطناعي أن يساعد في حصر مجتمع المراجعة وتقييم المخاطر من بيانات الدفاتر الفعلية وصياغة برامج العمل، بشرط أن يملك إنسانٌ كل حكم.',
    description: 'كيف تستخدم الذكاء الاصطناعي في تقييم المخاطر وإعداد خطة المراجعة الداخلية المبنية على المخاطر: مجتمع المراجعة، ومؤشرات الخطر من الدفاتر، وبرامج العمل، ومتطلبات معايير {lat}IIA{/lat}، والضوابط.',
    keywords: [
      'خطة المراجعة الداخلية المبنية على المخاطر',
      'تقييم المخاطر في المراجعة الداخلية',
      'الذكاء الاصطناعي في المراجعة الداخلية',
      'إعداد خطة المراجعة الداخلية السنوية',
      'برنامج عمل المراجعة الداخلية',
      'معايير المراجعة الداخلية العالمية {lat}2024{/lat}'
    ],
    about: ['معايير المراجعة الداخلية العالمية', 'خطة المراجعة المبنية على المخاطر', 'الذكاء الاصطناعي التوليدي', 'مجتمع المراجعة', 'معهد المراجعين الداخليين {lat}(IIA){/lat}'],
    answer: 'استخدام الذكاء الاصطناعي في تقييم مخاطر المراجعة الداخلية يعني توظيف تحليل البيانات والذكاء الاصطناعي التوليدي لحصر مجتمع المراجعة، وقياس خطر كل وحدة بمؤشرات مأخوذة من الدفاتر والبيانات التشغيلية، وصياغة الخطة وبرامج العمل كمسودات. وبموجب معايير المراجعة الداخلية العالمية تبقى الخطة قائمة على تقييم مخاطر موثّق يملكه رئيس المراجعة الداخلية ويعتمده مجلس الإدارة.',
    takeaways: [
      'يسرّع الذكاء الاصطناعي أبطأ ثلاثة أجزاء في التخطيط: حصر مجتمع المراجعة، وتقييم المخاطر بالبيانات، وصياغة برامج العمل.',
      'المعيار {lat}9.4{/lat} من معايير {lat}IIA{/lat} العالمية يشترط تقييم مخاطر موثّقًا خلف الخطة، يُراجَع سنويًا على الأقل ويعتمده المجلس.',
      'قيّم الخطر ببيانات يمكن تتبعها إلى الدفاتر، ثم عدّلها بمقابلات الإدارة؛ ولا تترك درجة يقترحها نموذج دون سبب مكتوب.',
      'لا تضع دفاتر سرية أو بيانات شخصية في أداة ذكاء اصطناعي عامة؛ فالمعيار {lat}5.2{/lat} يُلزم المراجع بحماية المعلومات.',
      'كل ما يكتبه الذكاء الاصطناعي مسودة: يطابق مراجعٌ مسمّى كل رقم مع مصدره قبل أن يدخل الخطة.'
    ],
    body: [
      { p: 'في شركات كثيرة تُكتب خطة المراجعة الداخلية السنوية في أسبوع واحد من ديسمبر. ينسخ الفريق قائمة مهام العام الماضي، ويغيّر التواريخ، ويضيف ما ذكرته لجنة المراجعة، ويقدّر الأيام من الذاكرة. تبدو الخطة مكتملة، لكن أحدًا لا يستطيع أن يبيّن لماذا جاءت الرواتب قبل المخزون، ولا لماذا غاب عنها فرعٌ تضاعفت مبيعاته.' },
      { p: 'الذكاء الاصطناعي في تقييم المخاطر وإعداد خطة المراجعة الداخلية يغيّر مدخلات ذلك الأسبوع، لا المسؤولية عنه. يعرض هذا الدليل أين يفيد الذكاء الاصطناعي في مرحلة التخطيط، وماذا تشترط معايير {lat}IIA{/lat}، وما الضوابط التي تضعها أولًا، ومسار عمل مع أوامر ({lat}Prompts{/lat}) جاهزة لخطتك القادمة. وإن كنت تبني الوظيفة نفسها فابدأ من [[blog/what-is-internal-audit/|ما المراجعة الداخلية وماذا تقدّم]].' },
      { h2: 'ما تقييم مخاطر المراجعة الداخلية بمساعدة الذكاء الاصطناعي؟' },
      { p: 'تقييم مخاطر المراجعة الداخلية بمساعدة الذكاء الاصطناعي هو استخدام تحليل البيانات والذكاء الاصطناعي التوليدي لتحديد الوحدات القابلة للمراجعة، وقياس خطرها بمؤشرات من الدفاتر والبيانات التشغيلية، وصياغة الخطة السنوية وبرامج العمل كمسودات يراجعها المراجع ويعتمدها. الذكاء الاصطناعي يقترح، ورئيس المراجعة الداخلية يقرر ويوثّق السبب.' },
      { p: 'وهو يسبق العمل الميداني. فـ[[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة بالذكاء الاصطناعي]] تختبر المعاملات بعد وجود الخطة، أما تقييم المخاطر فيحدد أين تذهب أيام الفريق المحدودة من الأساس. والاثنان يغذّي أحدهما الآخر: استثناءات الاختبارات المستمرة من أفضل مؤشرات الخطر لخطة العام التالي.' },
      { h2: 'ماذا تشترط معايير المراجعة الداخلية العالمية في التخطيط؟' },
      { p: 'أصدر معهد المراجعين الداخليين معايير المراجعة الداخلية العالمية في {lat}9{/lat} يناير {lat}2024{/lat}، وبدأ سريانها في {lat}9{/lat} يناير {lat}2025{/lat}، ووردت متطلبات التخطيط في المجال الرابع (إدارة الوظيفة) والمجال الخامس (أداء المهام). وأربعة معايير هي الأهم حين يدخل الذكاء الاصطناعي إلى التخطيط:' },
      { ul: [
        'المعيار {lat}9.4{/lat} «خطة المراجعة الداخلية»: يبني رئيس المراجعة الداخلية الخطة على تقييم موثّق لاستراتيجيات المنظمة وأهدافها ومخاطرها، ويراجعها سنويًا على الأقل، ويحصل على اعتماد المجلس للخطة ولأي تغيير جوهري فيها.',
        'المعيار {lat}10.3{/lat} «الموارد التقنية»: يسعى رئيس المراجعة إلى توفير تقنية تدعم عملية المراجعة، ويقيّمها بانتظام، ويدرّب الفريق عند إدخال تقنية جديدة، ويتعاون مع إدارتي تقنية المعلومات وأمن المعلومات في تطبيقها، ويُبلغ المجلس بحدودها.',
        'المعيار {lat}5.2{/lat} «حماية المعلومات»: على المراجعين حماية المعلومات التي يحصلون عليها، وهذا يحكم ما يجوز إرساله إلى أي خدمة ذكاء اصطناعي.',
        'المعياران {lat}13.2{/lat} و{lat}13.6{/lat}: لكل مهمة تقييم مخاطر خاص بها وبرنامج عمل موثّق، فلا يُقبل برنامج صاغه الذكاء الاصطناعي إلا بعد أن يراجعه مراجع ويعتمده.'
      ] },
      { p: 'لا يمنع أيٌّ من هذه المعايير الذكاء الاصطناعي. لكنها مجتمعة تقول إن استخدام التقنية متوقَّع، وإن تقييم المخاطر يجب أن يكون موثّقًا، وإن الحكم الذي تقوم عليه الخطة يبقى عند أشخاص قادرين على شرحه للمجلس. أما علاقة الخطة بعمل المراجع الخارجي فيشرحها مقال [[blog/internal-audit-vs-external-audit/|الفرق بين المراجعة الداخلية والخارجية]].' },
      { h2: 'كيف تحصر مجتمع المراجعة بالذكاء الاصطناعي؟' },
      { p: 'مجتمع المراجعة ({lat}Audit universe{/lat}) هو القائمة الكاملة للوحدات القابلة للمراجعة: العمليات والكيانات والمواقع والأنظمة والمشروعات. وأكبر فائدة للذكاء الاصطناعي هنا أن يجعل القائمة كاملة ومتسقة، لأن نظام {lat}ERP{/lat} يعرف أصلًا ما تفعله الشركة.' },
      { ol: [
        'استخرج البيانات الهيكلية: دليل الحسابات، والشركات والفروع، والمستودعات، واليوميات، وفئات المنتجات، وقائمة الموديولات المفعّلة.',
        'اطلب من أداة ذكاء اصطناعي معتمدة تجميعها في عمليات (الشراء حتى السداد، والبيع حتى التحصيل، والقيد حتى التقرير، والرواتب، والمخزون، والأصول الثابتة، والخزينة، والضرائب)، وأن تسرد كل حساب أو يومية لم تستطع نسبتها لعملية.',
        'أضف ما لا تُظهره الدفاتر: المشروعات الاستراتيجية، والتشريعات الجديدة، والخدمات المُسنَدة لجهات خارجية، والأنظمة خارج {lat}ERP{/lat}.',
        'راجع الناتج مع المدير المالي وأصحاب العمليات، واحذف المكرر، وسجّل المجتمع النهائي مع مسؤول لكل وحدة.'
      ] },
      { p: 'قائمة «غير المنسوب» هي الناتج الجانبي المفيد. فاليوميات التي لا يعرف أحد تفسيرها، والحسابات المتحركة بلا مسؤول، ملاحظات تخطيط قائمة بذاتها.' },
      { h2: 'كيف تقيّم المخاطر من بيانات الدفاتر والتشغيل؟' },
      { p: 'قيّم كل وحدة بعدد محدود من المؤشرات التي يمكن إعادة حسابها كل عام، وادمجها مع رأي الإدارة، واكتب سببًا لكل درجة تعدّلها. ويعرض الجدول مؤشرات يمكن استخراجها من بيانات {lat}ERP{/lat} دون أداة متخصصة.' },
      { table: {
        caption: 'مؤشرات خطر مبنية على البيانات لتقييم مخاطر المراجعة الداخلية، وما يدل عليه كل منها',
        head: ['المؤشر', 'طريقة استخراجه', 'ما يدل عليه'],
        rows: [
          ['الحجم والنمو', 'حركة كل عملية أو كيان هذا العام مقارنة بالعام السابق', 'حجم التعرض؛ والنمو السريع كثيرًا ما يسبق الضوابط'],
          ['النشاط اليدوي', 'نسبة القيود اليدوية، والقيود المرحّلة بعد نهاية الفترة', 'خطر التجاوز وجودة الإقفال'],
          ['تغيير البيانات الأساسية', 'الموردون والعملاء والحسابات البنكية الجديدة والمعدّلة شهريًا', 'خطر تحويل المدفوعات وخطر التسعير'],
          ['استثناءات الضوابط', 'الاستثناءات المفتوحة من الاختبارات المستمرة، والاعتمادات خارج المصفوفة', 'ضوابط لا تعمل كما صُممت'],
          ['تعارض الصلاحيات', 'مستخدمون يملكون صلاحيات متعارضة في العملية نفسها', 'ضعف الفصل بين المهام'],
          ['الملاحظات السابقة', 'الملاحظات المفتوحة والمتكررة لكل وحدة', 'معالجة لا تثبت'],
          ['التغيير', 'نظام أو موديول أو فرع أو منتج جديد، أو تغيّر موظف رئيسي', 'تصميم لم يُختبر']
        ]
      } },
      { p: 'استخدم مقياسًا بسيطًا، كمن واحد إلى خمسة للأثر ومن واحد إلى خمسة للاحتمال، وأبقِ الأوزان ظاهرة. يستطيع النموذج اقتراح أوزان من البيانات التاريخية، لكن الوزن الذي لا يفسّره أحد لن يصمد أمام سؤال من لجنة المراجعة. ولمؤشر الصلاحيات، يشرح [[blog/ai-segregation-of-duties-internal-controls/|دليلنا للذكاء الاصطناعي والفصل بين المهام]] كيف تعامل وكلاء الذكاء الاصطناعي كمستخدمين لهم صلاحياتهم.' },
      { p: 'درجات البيانات نصف الصورة. فالمقابلات مع المدير العام والمدير المالي وأصحاب العمليات تكشف مخاطر لم تصل إلى الدفاتر بعد: نزاع مع مورد رئيسي، أو استحواذ مخطط، أو التزام ضريبي جديد. سجّل المدخلين معًا والتوفيق بينهما؛ فهذا السجل هو التقييم الموثّق الذي يطلبه المعيار {lat}9.4{/lat}.' },
      { h2: 'كيف يصوغ الذكاء الاصطناعي التوليدي برامج عمل المراجعة؟' },
      { p: 'يستطيع الذكاء الاصطناعي التوليدي تحويل وصف للمخاطر والضوابط إلى مسودة أولى لبرنامج العمل في دقائق، فيتفرغ المراجع لتكييفه مع الشركة. أعطه هيكلًا لا بيانات: العملية، والمخاطر التي قيّمتها، والضوابط المتوقعة، والنموذج الذي يستخدمه فريقك.' },
      { p: 'أوامر تعمل جيدًا في مرحلة التخطيط، وكلها على مدخلات هيكلية أو مُجهَّلة:' },
      { ul: [
        '«هذا مجتمع المراجعة ودرجات المؤشرات. رتّب الوحدات حسب الدرجة المجمّعة، واعرض الحساب لكل وحدة، واذكر كل وحدة يحدد ترتيبها مؤشر واحد فقط.»',
        '«لعملية الشراء حتى السداد، اذكر المخاطر الرئيسية والضوابط المتوقعة لكل منها، مربوطة بمكونات إطار {lat}COSO{/lat}، وحدّد الاختبارات التي يمكن تشغيلها على المجتمع كاملًا من بيانات {lat}ERP{/lat}.»',
        '«صُغ برنامج عمل لمراجعة الرواتب يتضمن الهدف والنطاق والمخاطر والضوابط وخطوات الاختبار والأدلة المطلوبة ومنهج العينة أو المجتمع الكامل، وفق نموذجنا.»',
        '«قارن مسودة خطة هذا العام بخطة العام الماضي، واذكر الوحدات التي خرجت منها وتغيّر الدرجة الذي سبّب ذلك.»',
        '«اذكر الأسئلة التي أطرحها على المدير المالي لتأكيد هذه الدرجات أو الطعن فيها.»'
      ] },
      { p: 'وحيث يمكن تشغيل اختبار على كل المعاملات، فاذكر ذلك في البرنامج؛ فـ[[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع الكامل]] يحل كثيرًا محل العينة في اختبارات الخصائص كالتكرار والاعتمادات.' },
      { h2: 'ما الضوابط التي تضعها المراجعة الداخلية قبل استخدام الذكاء الاصطناعي؟' },
      { p: 'ضع الضوابط قبل أول أمر، لأن بيانات التخطيط من أكثر ما تملكه الوظيفة حساسية. والحد الأدنى الذي نوصي به:' },
      { ul: [
        'أدوات معتمدة فقط: خدمة ذكاء اصطناعي مؤسسية بعقد يستبعد التدريب على بياناتك، أو أداة مستضافة في بيئتك. لا روبوتات محادثة عامة لبيانات الشركة.',
        'تقليل البيانات: أرسل الهيكل والإجماليات والمؤشرات المُجهَّلة، لا الدفاتر كاملة ولا أسماء الموظفين ولا هويات العملاء. ويشرح مقال [[blog/ai-financial-data-privacy-egypt-saudi/|الذكاء الاصطناعي والبيانات المالية والشخصية في مصر والسعودية]] الجانب القانوني.',
        'التحقق: يتتبع مراجع مسمّى كل رقم في مخرجات الذكاء الاصطناعي إلى ملف الاستخراج قبل دخوله الخطة، وفق قاعدة «الدليل أو الصمت» في [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مسار التدقيق في مخرجات الذكاء الاصطناعي]].',
        'التوثيق: احفظ الأمر وملف المدخلات والمخرجات وتعديلات المراجع في أوراق عمل التخطيط.',
        'الاستقلال: يقدّم أصحاب العمليات البيانات ويعلّقون على الدرجات، لكنهم لا يعدّلون نموذج التقييم ولا الأوزان.',
        'الإفصاح: أبلغ لجنة المراجعة بخطوات التخطيط التي استُخدم فيها الذكاء الاصطناعي وكيف رُوجعت مخرجاتها، اتساقًا مع المعيار {lat}10.3{/lat}.'
      ] },
      { quote: 'درجة الخطر التي لا يفسّرها أحد ليست تقييمًا للمخاطر، بل تخمين بأرقام عشرية.' },
      { h2: 'كيف يبدو مسار عمل عملي للتخطيط بالذكاء الاصطناعي؟' },
      { ol: [
        'في الشهر الأول من التخطيط: اتفق على الضوابط والأداة المعتمدة مع تقنية المعلومات وأمن المعلومات.',
        'استخرج البيانات الهيكلية ومؤشرات الخطر من {lat}ERP{/lat} عبر مستخدم للقراءة فقط، كما في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat}]]، وطابق الإجماليات مع ميزان المراجعة.',
        'ابنِ مجتمع المراجعة أو حدّثه بالذكاء الاصطناعي، ثم راجعه مع أصحاب العمليات.',
        'احسب درجات المؤشرات، واترك الذكاء الاصطناعي يقترح ترتيبًا مع طريقة حسابه، ثم عدّله بنتائج المقابلات مع سبب مكتوب لكل تغيير.',
        'صُغ الخطة: الوحدات والأهداف والتوقيت والأيام، مع إظهار تغطية أعلى المخاطر صراحة.',
        'صُغ برامج عمل مهام الربع الأول، وليعتمد قائد كل مهمة برنامجها.',
        'اعرض الخطة وتقييم المخاطر والإفصاح عن استخدام الذكاء الاصطناعي على المجلس أو لجنة المراجعة للاعتماد.',
        'حدّث الدرجات ربع سنويًا من الاستخراجات نفسها، وأعد التغييرات الجوهرية للاعتماد.'
      ] },
      { h2: 'ما الأخطاء الشائعة، وكيف تتجنبها؟' },
      { ul: [
        'ترك القرار للنموذج. تجنّبه باشتراط سبب مكتوب لكل وحدة تُضاف أو تُحذف أو يتغير ترتيبها.',
        'الاكتفاء بما في الدفاتر. تجنّبه بإبقاء المقابلات والاستراتيجية جزءًا من التقييم.',
        'استخدام بيانات غير مطابَقة. تجنّبه بمطابقة كل استخراج مع ميزان المراجعة قبل التقييم.',
        'التخطيط دون مراعاة الطاقة. تجنّبه بالتأكد من أن أيام الخطة تتناسب مع الأشخاص والمهارات المتاحة، والإبلاغ عن الفجوة.',
        'نسيان قيمة المراجعة. الخطة التي تربط المهام بمخاوف المالك الحقيقية أسهل في التمويل؛ ويشرح مقال [[blog/why-internal-audit-matters/|أهمية المراجعة الداخلية]] كيف تعرضها.'
      ] },
      { p: 'في {lat}MFT{/lat} نبني تقييم المخاطر من بيانات {lat}ERP{/lat} الخاصة بالشركة، ونُبقي كل درجة قابلة للتتبع إلى الاستخراج الذي خلفها؛ ويمكن لـ[[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا أن تدير دورة التخطيط مع فريقك أو نيابة عنه. وهذا المقال إرشاد عام في المنهج، ولا يغني عن النص الكامل لمعايير {lat}IIA{/lat}.' }
    ],
    faq: [
      { q: 'هل يمكن أن يحل الذكاء الاصطناعي محل حكم رئيس المراجعة الداخلية في الخطة؟', a: 'لا. تضع معايير المراجعة الداخلية العالمية مسؤولية الخطة على رئيس المراجعة الداخلية وتشترط اعتماد المجلس. يستطيع الذكاء الاصطناعي اقتراح الترتيب والمسودات، لكن كل إدراج أو استبعاد أو أولوية يحتاج سببًا موثّقًا من شخص قادر على الدفاع عنه.' },
      { q: 'كم مرة يجب تحديث تقييم مخاطر المراجعة الداخلية؟', a: 'يشترط المعيار {lat}9.4{/lat} مراجعة الخطة وتقييم مخاطرها سنويًا على الأقل. ومع المؤشرات المبنية على البيانات يصبح التحديث ربع السنوي عمليًا، ويتيح عرض التغييرات الجوهرية على المجلس خلال العام بدل انتظار الدورة التالية.' },
      { q: 'هل يجوز رفع دفتر الأستاذ العام إلى أداة ذكاء اصطناعي توليدي؟', a: 'فقط إلى أداة معتمدة بعقد يحمي السرية ويستبعد التدريب على بياناتك، وبعد حذف البيانات الشخصية غير اللازمة. وفي التخطيط تكفي غالبًا الإجماليات والمؤشرات، فنادرًا ما يحتاج الدفتر الكامل إلى مغادرة بيئتك.' },
      { q: 'ما البيانات اللازمة لتقييم مخاطر مبني على البيانات؟', a: 'ابدأ بميزان المراجعة لكل كيان، وعدد القيود مقسّمًا إلى يدوية وآلية، وسجلات تعديل البيانات الأساسية، وصلاحيات المستخدمين، والاستثناءات المفتوحة، والملاحظات السابقة. ويمكن استخراج معظمها من نظام مثل {lat}Odoo{/lat} عبر مستخدم للقراءة فقط.' },
      { q: 'هل يعتمد المراجع الخارجي على خطة مراجعة داخلية أُعدّت بالذكاء الاصطناعي؟', a: 'يقرر المراجع الخارجي باستقلال مدى استخدامه لعمل المراجعة الداخلية وفق {lat}ISA 610 (Revised 2013){/lat}. تقييم المخاطر الموثّق جيدًا يساعد هذا التقييم، لكنه لا يُنشئ الاعتماد وحده، فالرأي وقرار الاعتماد يبقيان للمراجع الخارجي وحده.' }
    ],
    sources: [
      { label: 'معهد المراجعين الداخليين، معايير المراجعة الداخلية العالمية {lat}"Global Internal Audit Standards"{/lat} (صدرت {lat}9{/lat} يناير {lat}2024{/lat}، وتسري من {lat}9{/lat} يناير {lat}2025{/lat})', url: 'https://www.theiia.org/globalassets/site/standards/globalinternalauditstandards_2024january9_printable.pdf' },
      { label: 'معهد المراجعين الداخليين، دليل الممارسة {lat}"Developing a Risk-based Internal Audit Plan"{/lat}', url: 'https://www.theiia.org/en/content/guidance/recommended/supplemental/practice-guides/developing-a-risk-based-internal-audit-plan' },
      { label: 'معهد المراجعين الداخليين، إطار مراجعة الذكاء الاصطناعي المحدَّث {lat}"The IIA’s Updated AI Auditing Framework"{/lat}', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، {lat}NIST AI 600-1 "Generative Artificial Intelligence Profile"{/lat} (يوليو {lat}2024{/lat})', url: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence' }
    ]
  }
};
