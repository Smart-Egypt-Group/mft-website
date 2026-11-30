// 16. AI prompts for accountants and auditors: structure, 18 ready prompts by task, guardrails and output checks
module.exports = {
  en: {
    slug: 'ai-prompts-for-accountants-auditors',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a prompt card built from five stacked blocks beside a checked answer card, the constraints block highlighted in cyan.' },
    date: '2026-11-30',
    title: 'AI prompts for accountants and auditors: 18 ready prompts and the rules',
    metaTitle: 'AI Prompts for Accountants and Auditors: 18 Ready Prompts',
    dek: 'A good prompt is a good instruction to a junior colleague: who they are, what they have, what to do, what not to do and what to hand back. Here are 18 prompts for real finance work, and the checks that keep them safe.',
    description: 'AI prompts for accountants and auditors: a five-part structure, 18 ready prompts for reconciliations, variances, policies, findings and tax, plus guardrails.',
    keywords: [
      'AI prompts for accountants',
      'ChatGPT prompts for auditors',
      'prompt engineering for finance',
      'AI audit finding condition criteria cause effect',
      'variance analysis commentary prompt',
      'generative AI guardrails accounting'
    ],
    about: ['Generative artificial intelligence', 'Prompt engineering', 'Global Internal Audit Standards', 'NIST AI 600-1 Generative AI Profile', 'Personal data protection'],
    answer: 'A good AI prompt for accountants and auditors has five parts: a role, the context, a precise task, constraints, and the output format. It uses anonymised or approved data only, asks the model to show its working and cite the figures it used, and its result is checked against the ledger and the source documents before anyone relies on it. The prompt drafts; the accountant decides.',
    takeaways: [
      'Structure every prompt as role, context, task, constraints and output format.',
      'Never paste confidential or personal data into a tool your company has not approved for it.',
      'Ask the model to use only the figures you give it and to say “not provided” instead of guessing.',
      'Verify every number, reference and citation in the output against the source before use.',
      'Save good prompts as team templates, with the reviewer named, like any other working paper.'
    ],
    body: [
      { p: 'Two accountants ask the same AI tool to explain a bank reconciliation difference. One types “explain this reconciliation”. The other gives the period, the balances, the list of unmatched items, asks for the likely causes in order of size, forbids invented figures and asks for a table. The second gets a useful first draft in a minute. The first gets a generic paragraph about what reconciliations are.' },
      { p: 'The difference is the prompt. This guide gives a structure that works for finance and audit work, 18 ready prompts grouped by task, and the guardrails that matter more than any prompt: what data may go into which tool, and how to check what comes back. It complements [[blog/ai-in-accounting-guide-2026/|our practical guide to AI in accounting]] and the evidence rules in [[blog/ai-audit-trail-zero-hallucination/|the AI audit trail article]].' },
      { h2: 'What is a good AI prompt for accountants?' },
      { p: 'A good AI prompt for accountants is a written instruction that tells a generative AI tool its role, gives it the context and data it needs, states one precise task, sets constraints such as the standards to follow and what not to invent, and specifies the output format. It reads like a clear brief to a capable junior colleague.' },
      { h2: 'How should a prompt be structured?' },
      { p: 'Structure every prompt in five parts. Writing them in order forces you to notice what the model does not know.' },
      { table: {
        caption: 'The five-part prompt structure for finance and audit work',
        head: ['Part', 'What to write', 'Example'],
        rows: [
          ['Role', 'Who the model should act as', 'You are a senior accountant reviewing a month-end reconciliation.'],
          ['Context', 'The situation, period, standards and data provided', 'Company uses IFRS; period is March; the unmatched items are listed below (anonymised).'],
          ['Task', 'One precise action', 'Group the unmatched items by likely cause and rank the groups by total amount.'],
          ['Constraints', 'Rules and limits', 'Use only the figures provided. If something is missing, write “not provided”. Do not assume tax rates.'],
          ['Output format', 'Exactly what to hand back', 'A table with columns: cause, items, total, next action; then three bullet points.']
        ]
      } },
      { p: 'Two constraints belong in almost every finance prompt: “use only the data provided” and “state your assumptions separately”. NIST’s Generative AI Profile (NIST AI 600-1, July 2024) names confabulation, confidently stated false content, as a core generative AI risk; these two lines reduce it, but they do not remove the need to check.' },
      { h2: 'What are the guardrails before you type anything?' },
      { p: 'The guardrails are about data and responsibility: what may enter the tool, and who stands behind the output. They come before any prompt.' },
      { ul: [
        'Use approved tools only. Never paste confidential financial data, client data or personal data into a tool your company has not approved for that data class.',
        'Anonymise by default: replace names, tax IDs and bank details with codes, and keep the key outside the tool.',
        'Personal data is regulated: Egypt’s Personal Data Protection Law No. 151 of 2020 and Saudi Arabia’s Personal Data Protection Law, overseen by SDAIA, apply to employee, customer and supplier personal data. Ask your legal adviser what your tools may receive.',
        'Verify every figure against the ledger or the source document. A number that cannot be traced is not used.',
        'Cite sources for any standard, law or rate the output mentions, and check them on the official site. Models invent paragraph numbers.',
        'Keep the record: for anything material, save the prompt, the data given and the output with your review note.',
        'The output is a draft. The accountant or auditor who uses it is responsible for it.'
      ] },
      { h2: 'Which prompts help with reconciliations?' },
      { p: 'Reconciliation prompts work best when you give the balances and the unmatched items and ask for causes and next actions, not for the reconciliation itself. For the controls side, see [[blog/bank-reconciliation-controls/|bank reconciliation controls]].' },
      { ol: [
        'Act as a senior accountant. Below are the bank balance, the ledger balance and the list of unmatched items for [month], anonymised. Group the items by likely cause (timing, missing entry, error, unknown), total each group, and confirm whether the groups explain the full difference. Use only the figures provided; if they do not reconcile, say by how much.',
        'For each unmatched item below older than [number] days, suggest the most likely explanation and the document I should request to clear it. Present a table: item reference, age, likely cause, document to request. Do not invent payee names.',
        'Write a short reconciliation note for the file explaining the difference between the supplier statement and our payables ledger for [supplier code] at [date], based only on the reconciling items listed. End with open actions and an owner field left blank.',
        'Review this list of intercompany balances between [entity A] and [entity B]. Identify pairs that do not agree, the difference for each, and possible causes such as timing, currency translation or misposting. Do not conclude which side is wrong.'
      ] },
      { h2: 'Which prompts help with variance analysis commentary?' },
      { p: 'Variance prompts are most useful for turning numbers you have already checked into clear commentary. Give the actual, budget and prior figures and the known drivers, and forbid explanations you did not provide. The close context is in [[blog/ai-month-end-close-financial-reporting/|AI in the month-end close]].' },
      { ol: [
        'Act as a financial controller. Here are actual, budget and prior-year figures by line for [period], and the drivers confirmed by the business. Draft management commentary for variances above [threshold], one or two sentences each, in plain language. Use only the drivers listed; where no driver is given, write “explanation pending”.',
        'From the table below, calculate each variance in amount and percentage, flag those above [threshold], and rank them by absolute size. Show your calculation for the top three so I can check it.',
        'Rewrite this draft variance commentary for a board audience: shorter, no jargon, the three most important points first, and one line on what management is doing about each. Do not add figures.',
        'List the questions I should ask the sales and operations managers to explain the variances flagged below. Group the questions by manager and keep them neutral, without suggesting anyone made an error.'
      ] },
      { h2: 'Which prompts help with policy and procedure drafting?' },
      { p: 'Policy prompts produce a solid first structure fast. The content must then be fitted to your company, your ERP and the law that applies to you.' },
      { ol: [
        'Draft a one-page procedure for approving new vendors and changes to vendor bank details for a mid-size company using Odoo. Include roles, steps, segregation of duties between creator and approver, a call-back check and the records kept. Mark any point that depends on local law as “to confirm”.',
        'Draft an expense claim policy with sections: scope, eligible expenses, approval limits (leave amounts blank), receipts required, deadlines and consequences of non-compliance. Write in clear, neutral language.',
        'Review the attached petty cash procedure (anonymised) against good internal control practice. List gaps as a table: gap, risk, suggested control. Do not rewrite the procedure.',
        'Draft an internal policy on the use of generative AI by the finance team: approved tools, data that must never be entered, human review, record keeping and incident reporting. Keep it to two pages.'
      ] },
      { h2: 'Which prompts help draft audit findings?' },
      { p: 'Audit finding prompts should follow the elements internal auditors already use: condition, criteria, cause and effect. The IIA’s Global Internal Audit Standards, effective 9 January 2025, describe a finding as a gap between criteria and condition and ask auditors to consider root cause and effect when evaluating it (Standard 14.3). For report format, see [[blog/what-is-internal-audit/|what internal audit is and how it reports]].' },
      { ol: [
        'Act as an internal auditor. Using only the facts below, draft a finding with four headings: Condition (what we found, with the test performed and population), Criteria (the policy or control expected), Cause (the root cause, or “to be confirmed with management” if not established), Effect (the risk or exposure). Keep the tone factual and neutral; do not use the words fraud or negligence.',
        'Turn this finding into a management action plan table: recommendation, management action, owner (blank), due date (blank), evidence of completion. Make each recommendation address the cause, not only the condition.',
        'Rate this finding as high, medium or low using the criteria I provide below (likelihood and impact definitions). Explain the rating in two sentences and note any information that would change it.'
      ] },
      { h2: 'How can AI help with tax research questions?' },
      { p: 'AI helps with tax research by structuring the question and pointing to where the answer lives, not by giving the answer. Tax rules change and models are often out of date, so every conclusion must be checked on ETA, ZATCA or the official legislation, and with your tax adviser.' },
      { ol: [
        'I need to research the VAT treatment of [transaction type, described without client names] in [Egypt or Saudi Arabia]. List the questions that determine the treatment, the official sources I should check (law, executive regulations, authority guidance), and the facts I must collect. Do not state a rate or a conclusion.',
        'Summarise the attached official guidance (pasted text) on [topic] in ten bullet points, quoting the paragraph number for each point. If a point is not in the text, do not include it.',
        'Compare the two passages below from the official regulation and explain in plain language what changed between the versions. Quote the exact wording that changed.'
      ] },
      { p: 'For the rules themselves, start from our posts on the [[blog/egypt-vat-return-odoo/|Egypt VAT return in Odoo]] and [[blog/zakat-vs-corporate-income-tax-saudi/|zakat and corporate income tax in Saudi Arabia]], and confirm on the authority’s site.' },
      { h2: 'How do you check an AI output before using it?' },
      { p: 'You check an AI output by tracing every figure to its source, confirming every reference on the official text, and reading the reasoning for gaps, as you would review a junior’s working paper.' },
      { ol: [
        'Figures: does every number appear in the data you gave, or follow from it by a calculation you can repeat?',
        'Completeness: did it cover all items, or quietly drop some? Compare counts.',
        'References: does each standard, paragraph, law or rate exist and say what the output claims? Check on the official site.',
        'Assumptions: are they stated, and are they true for your company?',
        'Tone: is it neutral, with no accusation of a person and no conclusion of fraud from an anomaly?',
        'Sign-off: add your review note and keep the record with the working papers.'
      ] },
      { quote: 'The prompt drafts. The accountant decides, and signs.' },
      { h2: 'How do you turn prompts into a team standard?' },
      { p: 'Keep a shared library of approved prompts, each with its purpose, the data class it may use, an example output and the name of the person who reviewed it. Review the library when tools or policies change. That library is also evidence for internal audit that AI use is governed, which matters as finance builds the plan described in [[blog/ai-roadmap-finance-function-cfo/|an AI roadmap for the finance function]]. MFT’s [[services/internal-audit/|internal audit team]] uses the same discipline: AI drafts, a named reviewer checks against evidence.' }
    ],
    faq: [
      { q: 'Can accountants use ChatGPT or similar tools with company data?', a: 'Only if the company has approved that tool for that class of data. Public or consumer versions of AI tools may not meet your data protection or confidentiality obligations. When in doubt, anonymise the data or use the approved internal tool, and ask your IT and legal advisers.' },
      { q: 'Why does the AI give a different answer to the same prompt?', a: 'Generative models produce text by probability, so wording can change between runs. That is why the prompt should fix the format and constraints, and why the output must be checked against the data every time rather than trusted because it was right before.' },
      { q: 'Can AI write an audit report?', a: 'It can draft parts of one, such as a finding in condition, criteria, cause and effect format, from facts the auditor provides. The auditor remains responsible for the evidence, the conclusions and the rating, and must check every statement against the working papers.' },
      { q: 'How do I stop the AI inventing figures or references?', a: 'Tell it to use only the data provided, to write “not provided” for anything missing, and to quote the source for each point. Then verify anyway: these instructions reduce invented content but do not eliminate it.' },
      { q: 'Should prompts be written in Arabic or English?', a: 'Write in the language of the output you need. For Arabic reports, an Arabic prompt usually gives more natural Arabic text. Keep standard names and technical terms such as IFRS or ISA in their original form so the model recognises them.' }
    ],
    sources: [
      { label: 'NIST, "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile", NIST AI 600-1, July 2024', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
      { label: 'The IIA, "Global Internal Audit Standards" (effective 9 January 2025)', url: 'https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/' },
      { label: 'The IIA, "The IIA’s Artificial Intelligence Auditing Framework"', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'SDAIA, "Personal Data Protection Law" (Saudi Arabia)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf' },
      { label: 'SDAIA, "Generative Artificial Intelligence Guidelines for the Public"', url: 'https://sdaia.gov.sa/en/SDAIA/about/Files/GenerativeAIPublicEN.pdf' }
    ]
  },
  ar: {
    slug: 'ai-prompts-for-accountants-auditors',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر بطاقة أمر مكونة من خمس كتل متراصة بجوار بطاقة إجابة عليها علامة صح، وكتلة القيود مُبرزة باللون السماوي.' },
    date: '2026-11-30',
    title: 'أوامر الذكاء الاصطناعي للمحاسبين والمراجعين: {lat}18{/lat} أمرًا جاهزًا وقواعد استخدامها',
    metaTitle: 'أوامر الذكاء الاصطناعي للمحاسبين والمراجعين: {lat}18{/lat} أمرًا جاهزًا',
    dek: 'الأمر الجيد للذكاء الاصطناعي مثل التكليف الجيد لزميل مبتدئ: من هو، وما الذي بين يديه، وماذا يفعل، وما الممنوع، وماذا يسلّم. إليك {lat}18{/lat} أمرًا لعمل مالي حقيقي، والفحوص التي تجعلها آمنة.',
    description: 'أوامر الذكاء الاصطناعي (البرومبت) للمحاسبين والمراجعين: بنية من خمسة أجزاء، و{lat}18{/lat} أمرًا جاهزًا للتسويات والانحرافات والسياسات وملاحظات المراجعة والبحث الضريبي، مع الضوابط.',
    keywords: [
      'أوامر الذكاء الاصطناعي للمحاسبين',
      'برومبت للمحاسبين والمراجعين',
      'كتابة البرومبت في المالية',
      'صياغة ملاحظة المراجعة بالذكاء الاصطناعي',
      'تعليق تحليل الانحرافات',
      'ضوابط الذكاء الاصطناعي التوليدي في المحاسبة'
    ],
    about: ['الذكاء الاصطناعي التوليدي', 'هندسة الأوامر', 'المعايير العالمية للمراجعة الداخلية', 'ملف الذكاء الاصطناعي التوليدي {lat}NIST AI 600-1{/lat}', 'حماية البيانات الشخصية'],
    answer: 'الأمر الجيد للذكاء الاصطناعي للمحاسبين والمراجعين له خمسة أجزاء: الدور، والسياق، والمهمة المحددة، والقيود، وشكل المخرج. ويستخدم بيانات مجهّلة أو معتمدة فقط، ويطلب من النموذج إظهار طريقته وذكر الأرقام التي استخدمها، ثم تُفحص نتيجته مقابل الدفاتر والمستندات الأصلية قبل الاعتماد عليها. الأمر يصوغ، والمحاسب يقرر.',
    takeaways: [
      'ابنِ كل أمر من خمسة أجزاء: الدور، والسياق، والمهمة، والقيود، وشكل المخرج.',
      'لا تلصق أبدًا بيانات سرية أو شخصية في أداة لم تعتمدها شركتك لهذا النوع من البيانات.',
      'اطلب من النموذج ألا يستخدم إلا الأرقام التي أعطيتها، وأن يكتب «غير متوفر» بدل التخمين.',
      'تحقق من كل رقم ومرجع واقتباس في المخرج مقابل مصدره قبل الاستخدام.',
      'احفظ الأوامر الجيدة كقوالب للفريق، مع اسم المراجع، كأي ورقة عمل أخرى.'
    ],
    body: [
      { p: 'يطلب محاسبان من أداة الذكاء الاصطناعي نفسها شرح فرق في تسوية بنكية. الأول يكتب «اشرح هذه التسوية». والثاني يذكر الفترة والأرصدة وقائمة البنود غير المطابقة، ويطلب الأسباب المحتملة مرتبة حسب الحجم، ويمنع اختلاق الأرقام، ويطلب جدولًا. يحصل الثاني على مسودة أولى مفيدة في دقيقة، ويحصل الأول على فقرة عامة عن معنى التسوية.' },
      { p: 'الفرق هو الأمر. يقدم هذا الدليل بنية تصلح لعمل المحاسبة والمراجعة، و{lat}18{/lat} أمرًا جاهزًا مقسمة حسب المهمة، والضوابط التي تهم أكثر من أي أمر: أي البيانات تدخل أي أداة، وكيف تفحص ما يعود إليك. وهو يكمل [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]] وقواعد الدليل في [[blog/ai-audit-trail-zero-hallucination/|مقال مسار التدقيق للذكاء الاصطناعي]].' },
      { h2: 'ما الأمر الجيد للذكاء الاصطناعي للمحاسبين؟' },
      { p: 'الأمر الجيد للذكاء الاصطناعي للمحاسبين تعليمات مكتوبة تخبر أداة الذكاء الاصطناعي التوليدي بدورها، وتعطيها السياق والبيانات اللازمة، وتحدد مهمة واحدة دقيقة، وتضع قيودًا كالمعايير الواجب اتباعها وما لا يجوز اختلاقه، وتحدد شكل المخرج. ويُقرأ كتكليف واضح لزميل مبتدئ كفء.' },
      { h2: 'كيف يُبنى الأمر؟' },
      { p: 'ابنِ كل أمر من خمسة أجزاء. وكتابتها بالترتيب تجعلك تنتبه إلى ما لا يعرفه النموذج.' },
      { table: {
        caption: 'بنية الأمر ذات الأجزاء الخمسة لعمل المحاسبة والمراجعة',
        head: ['الجزء', 'ماذا تكتب', 'مثال'],
        rows: [
          ['الدور', 'بأي صفة يعمل النموذج', 'أنت محاسب أول تراجع تسوية نهاية الشهر.'],
          ['السياق', 'الوضع والفترة والمعايير والبيانات المقدمة', 'الشركة تطبق {lat}IFRS{/lat}، والفترة شهر مارس، والبنود غير المطابقة مدرجة أدناه (مجهّلة).'],
          ['المهمة', 'إجراء واحد دقيق', 'جمّع البنود غير المطابقة حسب السبب المحتمل، ورتّب المجموعات حسب إجمالي المبلغ.'],
          ['القيود', 'القواعد والحدود', 'استخدم الأرقام المقدمة فقط. إن نقص شيء فاكتب «غير متوفر». لا تفترض نسب ضريبة.'],
          ['شكل المخرج', 'ما المطلوب تسليمه بالضبط', 'جدول بأعمدة: السبب، والبنود، والإجمالي، والإجراء التالي؛ ثم ثلاث نقاط.']
        ]
      } },
      { p: 'وقيدان يلزمان تقريبًا كل أمر مالي: «استخدم البيانات المقدمة فقط» و«اذكر افتراضاتك منفصلة». فملف الذكاء الاصطناعي التوليدي الصادر عن {lat}NIST{/lat} ({lat}NIST AI 600-1{/lat}، يوليو {lat}2024{/lat}) يعدّ «الاختلاق»، أي المحتوى الخاطئ المقدَّم بثقة، من المخاطر الأساسية للذكاء الاصطناعي التوليدي. وهذان السطران يقللانه، لكنهما لا يغنيان عن الفحص.' },
      { h2: 'ما الضوابط قبل أن تكتب أي شيء؟' },
      { p: 'الضوابط تتعلق بالبيانات والمسؤولية: ما الذي يدخل الأداة، ومن يتحمل المخرج. وهي تسبق أي أمر.' },
      { ul: [
        'استخدم الأدوات المعتمدة فقط. لا تلصق أبدًا بيانات مالية سرية أو بيانات عملاء أو بيانات شخصية في أداة لم تعتمدها شركتك لهذه الفئة من البيانات.',
        'جهّل البيانات افتراضيًا: استبدل الأسماء والأرقام الضريبية والبيانات البنكية برموز، واحتفظ بمفتاحها خارج الأداة.',
        'البيانات الشخصية منظمة بالقانون: قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat}، ونظام حماية البيانات الشخصية السعودي الذي تشرف عليه سدايا، ينطبقان على البيانات الشخصية للموظفين والعملاء والموردين. اسأل مستشارك القانوني عما يجوز أن تستقبله أدواتك.',
        'تحقق من كل رقم مقابل الدفاتر أو المستند الأصلي. الرقم الذي لا يمكن تتبعه لا يُستخدم.',
        'اذكر المصدر لأي معيار أو قانون أو نسبة يذكرها المخرج، وافحصه على الموقع الرسمي؛ فالنماذج تختلق أرقام الفقرات.',
        'احتفظ بالسجل: في كل أمر جوهري احفظ الأمر والبيانات المقدمة والمخرج مع ملاحظة مراجعتك.',
        'المخرج مسودة، والمحاسب أو المراجع الذي يستخدمه مسؤول عنه.'
      ] },
      { h2: 'ما الأوامر التي تساعد في التسويات؟' },
      { p: 'تنجح أوامر التسوية حين تعطي الأرصدة والبنود غير المطابقة وتطلب الأسباب والإجراءات التالية، لا التسوية نفسها. وللضوابط انظر [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
      { ol: [
        'تصرّف كمحاسب أول. فيما يلي رصيد البنك ورصيد الدفاتر وقائمة البنود غير المطابقة لشهر [الشهر]، بعد تجهيلها. جمّع البنود حسب السبب المحتمل (توقيت، قيد ناقص، خطأ، غير معروف)، واحسب إجمالي كل مجموعة، وأكّد هل تفسر المجموعات الفرق كاملًا. استخدم الأرقام المقدمة فقط، وإن لم تتطابق فاذكر مقدار الفرق المتبقي.',
        'لكل بند غير مطابق أدناه يزيد عمره على [عدد] يومًا، اقترح التفسير الأرجح والمستند الذي أطلبه لتسويته. اعرض جدولًا: مرجع البند، والعمر، والسبب المحتمل، والمستند المطلوب. لا تختلق أسماء مستفيدين.',
        'اكتب مذكرة تسوية قصيرة للملف تشرح الفرق بين كشف حساب المورد ودفتر الموردين لدينا للمورد [رمز المورد] في [التاريخ]، بالاعتماد على بنود التسوية المدرجة فقط. واختم بالإجراءات المفتوحة مع خانة مسؤول فارغة.',
        'راجع قائمة الأرصدة المتبادلة بين [الشركة أ] و[الشركة ب]. حدد الأزواج غير المتطابقة، والفرق في كل منها، والأسباب المحتملة كالتوقيت أو فروق ترجمة العملة أو الترحيل الخاطئ. لا تستنتج أي الطرفين مخطئ.'
      ] },
      { h2: 'ما الأوامر التي تساعد في تعليقات تحليل الانحرافات؟' },
      { p: 'أوامر الانحرافات أنفع ما تكون في تحويل أرقام فحصتها بالفعل إلى تعليق واضح. أعطِ الفعلي والموازنة والسنة السابقة والمحركات المعروفة، وامنع أي تفسير لم تقدمه. وسياق الإقفال في [[blog/ai-month-end-close-financial-reporting/|الذكاء الاصطناعي في الإقفال الشهري]].' },
      { ol: [
        'تصرّف كمراقب مالي. إليك الأرقام الفعلية والموازنة وأرقام السنة السابقة لكل بند عن [الفترة]، والمحركات التي أكدتها الإدارات. صُغ تعليقًا إداريًا للانحرافات التي تتجاوز [الحد]، جملة أو جملتين لكل منها بلغة بسيطة. استخدم المحركات المذكورة فقط، وحيث لا يوجد محرك اكتب «التفسير قيد الاستيفاء».',
        'من الجدول أدناه، احسب كل انحراف بالمبلغ والنسبة، وميّز ما يتجاوز [الحد]، ورتّبها حسب الحجم المطلق. اعرض طريقة الحساب لأكبر ثلاثة لأتمكن من مراجعتها.',
        'أعد صياغة مسودة تعليق الانحرافات هذه لمجلس الإدارة: أقصر، وبلا مصطلحات معقدة، وأهم ثلاث نقاط أولًا، وسطر واحد عما تفعله الإدارة في كل منها. لا تضف أرقامًا.',
        'اكتب الأسئلة التي يجب أن أطرحها على مديري المبيعات والعمليات لتفسير الانحرافات المميزة أدناه. جمّع الأسئلة حسب المدير، واجعلها محايدة دون إيحاء بأن أحدًا أخطأ.'
      ] },
      { h2: 'ما الأوامر التي تساعد في صياغة السياسات والإجراءات؟' },
      { p: 'أوامر السياسات تعطي هيكلًا أوليًا جيدًا بسرعة، ثم يجب تكييف المحتوى مع شركتك ونظامك والقانون المنطبق عليك.' },
      { ol: [
        'صُغ إجراءً من صفحة واحدة لاعتماد الموردين الجدد وتعديل الحسابات البنكية للموردين في شركة متوسطة تستخدم {lat}Odoo{/lat}. اذكر الأدوار والخطوات والفصل بين المنشئ والمعتمِد والاتصال التأكيدي والسجلات المحفوظة. وعلّم أي نقطة تتوقف على القانون المحلي بعبارة «للتأكيد».',
        'صُغ سياسة لمطالبات المصروفات بأقسام: النطاق، والمصروفات المقبولة، وحدود الاعتماد (اترك المبالغ فارغة)، والإيصالات المطلوبة، والمواعيد، وعواقب عدم الالتزام. اكتب بلغة واضحة ومحايدة.',
        'راجع إجراء العهدة النقدية المرفق (مجهّلًا) مقابل الممارسات الجيدة للرقابة الداخلية. اعرض الثغرات في جدول: الثغرة، والخطر، والضابط المقترح. لا تُعد كتابة الإجراء.',
        'صُغ سياسة داخلية لاستخدام الفريق المالي للذكاء الاصطناعي التوليدي: الأدوات المعتمدة، والبيانات التي لا تُدخل أبدًا، والمراجعة البشرية، وحفظ السجلات، والإبلاغ عن الحوادث. في صفحتين على الأكثر.'
      ] },
      { h2: 'ما الأوامر التي تساعد في صياغة ملاحظات المراجعة؟' },
      { p: 'يجب أن تتبع أوامر ملاحظات المراجعة العناصر التي يستخدمها المراجعون الداخليون أصلًا: الواقعة والمعيار والسبب والأثر. فالمعايير العالمية للمراجعة الداخلية الصادرة عن معهد المراجعين الداخليين، السارية منذ {lat}9{/lat} يناير {lat}2025{/lat}، تصف الملاحظة بأنها فجوة بين المعيار والواقعة، وتطلب النظر في السبب الجذري والأثر عند تقييمها (المعيار {lat}14.3{/lat}). ولشكل التقرير انظر [[blog/what-is-internal-audit/|ما المراجعة الداخلية وكيف تقدم تقاريرها]].' },
      { ol: [
        'تصرّف كمراجع داخلي. بالاعتماد على الحقائق أدناه فقط، صُغ ملاحظة بأربعة عناوين: الواقعة (ما وجدناه، مع الاختبار المنفذ والمجتمع)، والمعيار (السياسة أو الضابط المتوقع)، والسبب (السبب الجذري، أو «يُؤكَّد مع الإدارة» إن لم يثبت)، والأثر (الخطر أو التعرض). اجعل اللهجة واقعية ومحايدة، ولا تستخدم كلمتي احتيال أو إهمال.',
        'حوّل هذه الملاحظة إلى جدول خطة عمل للإدارة: التوصية، وإجراء الإدارة، والمسؤول (فارغ)، والموعد (فارغ)، ودليل الإنجاز. واجعل كل توصية تعالج السبب لا الواقعة فقط.',
        'صنّف هذه الملاحظة إلى مرتفعة أو متوسطة أو منخفضة باستخدام المعايير التي أقدمها أدناه (تعريفات الاحتمال والأثر). اشرح التصنيف في جملتين، واذكر أي معلومة قد تغيّره.'
      ] },
      { h2: 'كيف يساعد الذكاء الاصطناعي في أسئلة البحث الضريبي؟' },
      { p: 'يساعد بتنظيم السؤال والإشارة إلى مكان الإجابة، لا بإعطاء الإجابة. فالقواعد الضريبية تتغير والنماذج كثيرًا ما تكون قديمة المعلومات، فكل استنتاج يُفحص على موقع مصلحة الضرائب المصرية أو هيئة الزكاة والضريبة والجمارك أو التشريع الرسمي، ومع مستشارك الضريبي.' },
      { ol: [
        'أحتاج إلى بحث المعاملة الضريبية لضريبة القيمة المضافة على [نوع المعاملة، موصوفًا دون أسماء عملاء] في [مصر أو السعودية]. اذكر الأسئلة التي تحدد المعاملة، والمصادر الرسمية التي يجب أن أراجعها (القانون، واللائحة التنفيذية، وأدلة الجهة)، والوقائع التي يجب أن أجمعها. لا تذكر نسبة ولا استنتاجًا.',
        'لخّص الإرشادات الرسمية المرفقة (نص ملصق) عن [الموضوع] في عشر نقاط، مع ذكر رقم الفقرة لكل نقطة. وإن لم تكن النقطة في النص فلا تدرجها.',
        'قارن بين الفقرتين أدناه من اللائحة الرسمية، واشرح بلغة بسيطة ما الذي تغيّر بين الإصدارين، مع اقتباس الصياغة التي تغيرت حرفيًا.'
      ] },
      { p: 'وللقواعد نفسها ابدأ من مقالاتنا عن [[blog/egypt-vat-return-odoo/|إقرار القيمة المضافة في مصر من {lat}Odoo{/lat}]] و[[blog/zakat-vs-corporate-income-tax-saudi/|الزكاة وضريبة الدخل في السعودية]]، وتأكد على موقع الجهة.' },
      { h2: 'كيف تفحص مخرج الذكاء الاصطناعي قبل استخدامه؟' },
      { p: 'تفحصه بتتبع كل رقم إلى مصدره، والتأكد من كل مرجع في النص الرسمي، وقراءة المنطق بحثًا عن ثغرات، كما تراجع ورقة عمل زميل مبتدئ.' },
      { ol: [
        'الأرقام: هل يظهر كل رقم في البيانات التي قدمتها، أو ينتج عنها بحساب يمكنك تكراره؟',
        'الاكتمال: هل غطى كل البنود أم أسقط بعضها بصمت؟ قارن الأعداد.',
        'المراجع: هل كل معيار أو فقرة أو قانون أو نسبة موجود فعلًا ويقول ما يدّعيه المخرج؟ افحصه على الموقع الرسمي.',
        'الافتراضات: هل هي مذكورة، وهل تنطبق على شركتك؟',
        'اللهجة: هل هي محايدة، بلا اتهام لشخص ولا استنتاج احتيال من مؤشر شاذ؟',
        'الاعتماد: أضف ملاحظة مراجعتك واحفظ السجل مع أوراق العمل.'
      ] },
      { quote: 'الأمر يصوغ، والمحاسب يقرر ويوقّع.' },
      { h2: 'كيف تحوّل الأوامر إلى معيار للفريق؟' },
      { p: 'احتفظ بمكتبة مشتركة للأوامر المعتمدة، لكل أمر غرضه وفئة البيانات المسموح بها ومثال لمخرجه واسم من راجعه. وراجع المكتبة حين تتغير الأدوات أو السياسات. وهذه المكتبة دليل أيضًا للمراجعة الداخلية على أن استخدام الذكاء الاصطناعي محكوم، وهو ما يهم حين تبني المالية الخطة الموصوفة في [[blog/ai-roadmap-finance-function-cfo/|خارطة طريق الذكاء الاصطناعي للإدارة المالية]]. ويطبق [[services/internal-audit/|فريق المراجعة الداخلية]] في {lat}MFT{/lat} الانضباط نفسه: الذكاء الاصطناعي يصوغ، ومراجع مسمّى يفحص مقابل الدليل.' }
    ],
    faq: [
      { q: 'هل يجوز للمحاسبين استخدام {lat}ChatGPT{/lat} أو أدوات مشابهة مع بيانات الشركة؟', a: 'فقط إن اعتمدت الشركة تلك الأداة لهذه الفئة من البيانات. فالنسخ العامة أو الاستهلاكية قد لا تفي بالتزامات حماية البيانات والسرية. وعند الشك جهّل البيانات أو استخدم الأداة الداخلية المعتمدة، واسأل مستشاري تقنية المعلومات والقانون.' },
      { q: 'لماذا يعطي الذكاء الاصطناعي إجابة مختلفة للأمر نفسه؟', a: 'لأن النماذج التوليدية تنتج النص بالاحتمالات، فقد تتغير الصياغة بين مرة وأخرى. لذلك يجب أن يثبّت الأمر الشكل والقيود، ويجب فحص المخرج مقابل البيانات في كل مرة، لا الثقة به لأنه كان صحيحًا من قبل.' },
      { q: 'هل يستطيع الذكاء الاصطناعي كتابة تقرير مراجعة؟', a: 'يستطيع صياغة أجزاء منه، كملاحظة بصيغة الواقعة والمعيار والسبب والأثر، من حقائق يقدمها المراجع. ويبقى المراجع مسؤولًا عن الأدلة والاستنتاجات والتصنيف، وعليه فحص كل عبارة مقابل أوراق العمل.' },
      { q: 'كيف أمنع الذكاء الاصطناعي من اختلاق الأرقام أو المراجع؟', a: 'اطلب منه استخدام البيانات المقدمة فقط، وكتابة «غير متوفر» لأي شيء ناقص، وذكر المصدر لكل نقطة. ثم تحقق مع ذلك، فهذه التعليمات تقلل المحتوى المختلق لكنها لا تلغيه.' },
      { q: 'هل أكتب الأوامر بالعربية أم بالإنجليزية؟', a: 'اكتب بلغة المخرج الذي تحتاجه. فللتقارير العربية يعطي الأمر العربي غالبًا نصًا عربيًا أكثر طبيعية. واترك أسماء المعايير والمصطلحات التقنية مثل {lat}IFRS{/lat} و{lat}ISA{/lat} بصيغتها الأصلية ليتعرف عليها النموذج.' }
    ],
    sources: [
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، ملف الذكاء الاصطناعي التوليدي {lat}(NIST AI 600-1){/lat}، يوليو {lat}2024{/lat}', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf' },
      { label: 'معهد المراجعين الداخليين، المعايير العالمية للمراجعة الداخلية (سارية منذ {lat}9{/lat} يناير {lat}2025{/lat})', url: 'https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/' },
      { label: 'معهد المراجعين الداخليين، {lat}"The IIA’s Artificial Intelligence Auditing Framework"{/lat}', url: 'https://www.theiia.org/en/content/tools/professional/2023/the-iias-updated-ai-auditing-framework/' },
      { label: 'سدايا، نظام حماية البيانات الشخصية (المملكة العربية السعودية)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf' },
      { label: 'سدايا، إرشادات الذكاء الاصطناعي التوليدي للعموم', url: 'https://sdaia.gov.sa/en/SDAIA/about/Files/GenerativeAIPublicEN.pdf' }
    ]
  }
};
