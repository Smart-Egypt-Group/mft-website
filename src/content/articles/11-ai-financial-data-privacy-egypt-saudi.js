// 11. Using AI with financial and personal data lawfully in Egypt and Saudi Arabia: PDPL rules, cross-border processing and a pre-use checklist
module.exports = {
  en: {
    slug: 'ai-financial-data-privacy-egypt-saudi',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where personal data fields in a ledger are masked before they pass a border gate, with the one protected field on the golden line highlighted in cyan.' },
    date: '2026-11-25',
    updated: '2026-11-30',
    title: 'AI and personal data in finance: what Egypt’s and Saudi Arabia’s data protection laws require',
    metaTitle: 'AI and Personal Data Protection in Egypt and Saudi Arabia',
    dek: 'Your ledger is full of personal data: salaries, bank accounts, individual customers. Before any of it reaches a cloud AI tool, Egypt’s Law No. 151 of 2020 and Saudi Arabia’s PDPL apply. Here is what that means in practice.',
    description: 'AI with financial and personal data under Egypt’s Personal Data Protection Law 151 of 2020 and the Saudi PDPL: ledger data, cross-border AI and a checklist.',
    keywords: [
      'AI and personal data protection Egypt Saudi Arabia',
      'Egypt Personal Data Protection Law 151 of 2020',
      'Saudi PDPL cross-border transfer',
      'using AI with financial data lawfully',
      'personal data in the general ledger',
      'cloud AI data transfer outside Egypt'
    ],
    about: ['Egypt Personal Data Protection Law No. 151 of 2020', 'Saudi Personal Data Protection Law (PDPL)', 'Saudi Data and Artificial Intelligence Authority (SDAIA)', 'Personal Data Protection Center (Egypt)', 'Cross-border data transfer'],
    answer: 'Using AI with financial data in Egypt or Saudi Arabia is lawful only if the personal data inside it is processed under the national data protection law. Egypt’s Law No. 151 of 2020 and Saudi Arabia’s PDPL both require a lawful basis, purpose limitation and security, and both restrict transfers abroad, which is what happens when a ledger is sent to most cloud AI services.',
    takeaways: [
      'A ledger is not just numbers: payroll, employee advances, individual customers and sole-trader vendors are personal data.',
      'Translations of Egypt’s Law No. 151 of 2020 list financial data among sensitive personal data, which raises the bar for consent and security.',
      'Sending data to a cloud AI provider abroad is a cross-border transfer: Egypt requires a licence from the Personal Data Protection Center, and Saudi Arabia’s transfer regulation requires adequacy or appropriate safeguards.',
      'The cheapest compliance step is minimisation: most AI finance tasks work on totals, codes and pseudonyms, not names and IDs.',
      'Complete the pre-use checklist before the first upload, and keep the evidence; as of 30 November 2026, Saudi implementing regulation amendments were still a draft.'
    ],
    body: [
      { p: 'A chief accountant wants an AI tool to explain payroll variances. The export has every employee’s name, salary, bank account and national ID, and the tool runs on servers outside the country. It takes thirty seconds to upload. Whether it was lawful takes longer to answer, and in Egypt and Saudi Arabia the answer now has real consequences.' },
      { p: 'This guide explains how to use AI with financial and personal data under Egypt’s and Saudi Arabia’s data protection laws, written for finance managers rather than lawyers. It complements the controls in [[blog/auditing-ai-systems-governance-frameworks/|our guide to auditing AI systems]] and the planning guardrails in [[blog/ai-internal-audit-risk-assessment-planning/|AI in internal audit planning]]. It reflects the position as of 30 November 2026.' },
      { h2: 'What counts as personal data in a general ledger?' },
      { p: 'Personal data is any data relating to an identified or identifiable natural person. In a ledger that means far more than the HR file. Typical places it hides:' },
      { ul: [
        'Payroll and HR postings: names, salaries, allowances, deductions, social insurance numbers, bank accounts, advances and loans, medical or family allowances.',
        'Individual customers: names, phone numbers, addresses and national ID numbers on invoices, receipts and receivables.',
        'Vendors who are individuals: freelancers, sole traders and landlords, with their tax numbers and bank details.',
        'Shareholders and partners who are individuals, including dividends and current accounts.',
        'Free text and attachments: journal descriptions, chatter comments, scanned IDs, contracts and expense receipts.'
      ] },
      { p: 'Company data about other companies is generally outside these laws, but a mid-size ledger almost always mixes the two. Treat any export as personal data until you have checked the fields.' },
      { h2: 'What does Egypt’s Personal Data Protection Law No. 151 of 2020 require?' },
      { p: 'Egypt’s Law No. 151 of 2020 on the Protection of Personal Data has been in force since October 2020. Its executive regulations were reported by several law firms as issued by the Minister of Communications and Information Technology as Ministerial Decree No. 816 of 2025, dated 1 November 2025, starting a one-year window to comply. The regulator is the Personal Data Protection Center (PDPC).' },
      { p: 'Points that matter most when finance data meets AI:' },
      { ul: [
        'Lawful basis and purpose: personal data must be collected for a specific, legitimate purpose and not processed in a way that conflicts with it. Explaining payroll variances is not automatically the purpose for which salaries were collected.',
        'Sensitive data: English translations of Article 1 list financial data, health data and all data about children among sensitive personal data, which requires explicit written consent and stricter safeguards. Confirm the scope of the Arabic text with counsel, because it affects payroll and customer data directly.',
        'Licences and permits: controllers and processors need a licence or permit from the PDPC, and the law requires a data protection officer to be appointed.',
        'Cross-border transfer: under Article 14, as summarised by Baker McKenzie, personal data may be transferred abroad only with a licence from the PDPC and only to a country offering at least the same level of protection.',
        'Sector carve-outs: data held by the Central Bank of Egypt and entities under its supervision is treated differently; banks should check their own regime.'
      ] },
      { p: 'The law sets fines and, for some breaches, criminal penalties; the amounts are fixed in the law, so check them in the official text rather than relying on summaries.' },
      { h2: 'What does Saudi Arabia’s PDPL require?' },
      { p: 'Saudi Arabia’s Personal Data Protection Law was issued by Royal Decree No. M/19 dated 9/2/1443H and amended by Royal Decree No. M/148 dated 5/9/1444H. It came into force on 14 September 2023, with a grace period for compliance until 14 September 2024. The Saudi Data and Artificial Intelligence Authority (SDAIA) is the competent authority, while sector regulators such as the Saudi Central Bank keep their own rules for the entities they supervise.' },
      { ul: [
        'Purpose and minimisation: collect and process only what is necessary for a stated purpose, and keep it only as long as needed.',
        'Sensitive and credit data: the law has its own categories of sensitive data and separate rules for credit data; check whether your ledger fields fall into them.',
        'Transfers abroad: Article 29 of the PDPL and the Regulation on Personal Data Transfer outside the Kingdom govern transfers. SDAIA published an updated transfer regulation and Standard Contractual Clauses on 1 September 2024, allowing transfers to countries with adequate protection or under appropriate safeguards, with a risk assessment required in some cases.',
        'Draft changes: SDAIA consulted on amendments to the PDPL Implementing Regulations from 6 October to 5 November 2026. As of 30 November 2026 we could not confirm their adoption, so follow the regulations in force and watch for publication.'
      ] },
      { p: 'SDAIA has also issued AI Ethics Principles (2023) and Generative AI Guidelines (January 2024). They are guidance rather than binding law, but they set expectations on transparency, privacy and human oversight that a regulator or auditor may refer to.' },
      { h2: 'Is using a cloud AI tool a cross-border data transfer?' },
      { p: 'Usually yes. If the AI provider processes your prompts and files on servers outside Egypt or Saudi Arabia, sending personal data to it is a transfer abroad, even if nobody downloads it there. The provider acts as your processor, and you remain responsible as the controller.' },
      { table: {
        caption: 'Cross-border use of cloud AI with personal data: Egypt and Saudi Arabia compared (as of 30 November 2026)',
        head: ['Question', 'Egypt (Law No. 151 of 2020)', 'Saudi Arabia (PDPL)'],
        rows: [
          ['Regulator', 'Personal Data Protection Center (PDPC)', 'Saudi Data and Artificial Intelligence Authority (SDAIA)'],
          ['Transfer abroad allowed?', 'With a PDPC licence, to a country with at least equivalent protection', 'To countries with adequate protection, or under appropriate safeguards such as SDAIA’s Standard Contractual Clauses'],
          ['Extra condition for sensitive data', 'Explicit written consent; financial data is listed as sensitive in translations of the law', 'Stricter conditions; risk assessment for continuous or large-scale sensitive transfers'],
          ['What to check first', 'Licence status, consent basis, DPO appointment', 'Transfer basis, contract clauses, any registration duty']
        ]
      } },
      { p: 'Ask every AI vendor three things in writing: where the data is processed and stored, whether it is used to train models, and how long it is kept. A provider that cannot answer is not a provider for finance data.' },
      { h2: 'What should a contract with an AI provider include?' },
      { ul: [
        'Processing only on your documented instructions and for your stated purpose.',
        'No use of your data to train or improve the provider’s models, unless you explicitly agree.',
        'Processing and storage locations, and notice before they change.',
        'A list of sub-processors and the right to object to new ones.',
        'Security measures, confidentiality of staff, and prompt breach notification.',
        'Retention limits and deletion on termination, with confirmation.',
        'Your right to audit or receive independent assurance reports, and the transfer mechanism relied on (Egyptian licence, Saudi Standard Contractual Clauses).'
      ] },
      { h2: 'How do minimisation and anonymisation reduce the risk?' },
      { p: 'Minimisation means sending the AI only the fields a task needs. Most finance tasks need far less than the full export. Variance analysis needs cost centres, accounts and amounts, not names. Duplicate payment tests need vendor codes, not vendor bank accounts in clear text.' },
      { ol: [
        'List the fields in the export and mark each one as needed or not needed for the task.',
        'Remove the fields not needed, including free-text descriptions that may hold names.',
        'Replace identifiers you still need with codes or pseudonyms, keeping the key table inside your own environment.',
        'Aggregate where possible: totals per department instead of per person.',
        'Test the minimised file: could someone identify a person from what remains? Small departments often make one salary obvious.',
        'Document the decision, the file sent and who approved it.'
      ] },
      { p: 'Pseudonymised data is generally still personal data, because you hold the key. Truly anonymised data, from which no person can be identified by reasonable means, is generally outside data protection rules, but in small datasets it is harder to achieve than it looks. Running the AI inside your own environment, for example on data that never leaves your ERP hosting, avoids the transfer question altogether; [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo with a read-only user]] shows the access side of that design.' },
      { h2: 'What is the pre-use checklist for AI on finance data?' },
      { ul: [
        'Purpose: is the task written down, and is it compatible with why the data was collected?',
        'Data map: which personal and sensitive fields are in the file, and which are needed?',
        'Minimisation: have unneeded fields been removed and identifiers pseudonymised?',
        'Location: where will the AI provider process and store the data, and is that a transfer abroad?',
        'Legal basis for transfer: PDPC licence (Egypt) or adequacy or safeguards (Saudi Arabia) in place?',
        'Contract: no training on your data, retention, deletion, sub-processors, breach notice?',
        'Approved tool: is it on the company’s approved list, with a named owner? See [[blog/ai-segregation-of-duties-internal-controls/|AI and segregation of duties]] for the access side.',
        'Output control: will a person check the output before it is used, as in [[blog/ai-audit-trail-zero-hallucination/|our evidence or silence rule]]?',
        'Records: is the decision, the file and the approval kept for audit?',
        'Sign-off: has the data protection officer or legal adviser approved the use case?'
      ] },
      { quote: 'The fastest way to make an AI use case lawful is to stop sending the data it never needed.' },
      { p: 'Internal audit should test this checklist on a sample of AI use cases each year; [[blog/what-is-internal-audit/|what internal audit is]] explains why that independent check matters. At MFT we design AI work on finance data to minimise personal data from the start, and our [[services/internal-audit/|internal audit service]] can review your AI use cases against this checklist. This article is general information as of 30 November 2026, not legal advice for a specific case; confirm your obligations with a qualified legal adviser and the official texts.' }
    ],
    faq: [
      { q: 'Is salary data sensitive personal data in Egypt?', a: 'English translations of Article 1 of Law No. 151 of 2020 include financial data in the definition of sensitive personal data, and salaries and bank details are financial data about a person. Sensitive data requires explicit written consent and stronger safeguards, so treat payroll exports with the highest care and confirm the scope with counsel.' },
      { q: 'Can I use a free public AI chatbot to analyse our ledger?', a: 'Not with personal or confidential data. Free tools rarely offer a contract that excludes training on your data, fixes where it is processed or supports a lawful transfer mechanism. Use an approved enterprise tool, or remove all personal data first.' },
      { q: 'Does anonymising the data remove the need for consent and transfer approvals?', a: 'Data that is truly anonymised, so that no person can reasonably be identified, generally falls outside data protection laws. Pseudonymised data, where you keep a key, is still personal data. In small finance datasets, re-identification is often easy, so test before relying on anonymisation.' },
      { q: 'Who regulates personal data protection in Saudi Arabia?', a: 'The Saudi Data and Artificial Intelligence Authority (SDAIA) is the competent authority under the PDPL. Sector regulators, such as the Saudi Central Bank for financial institutions, also keep rules for the entities they supervise.' },
      { q: 'Do Saudi data protection rules require data to stay in the Kingdom?', a: 'Under the regulations in force as of 30 November 2026, transfers abroad are allowed on an adequacy basis or with appropriate safeguards. Draft amendments consulted on in October and November 2026 discuss storage in the Kingdom, so check whether they have been adopted before planning a new transfer.' }
    ],
    sources: [
      { label: 'CMS (law firm), "Egypt’s PDPL: Executive regulations issued, one year compliance countdown begins"', url: 'https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins' },
      { label: 'Al Tamimi & Company (law firm), "From Policy to Practice: Egypt Issues Executive Regulations of the Personal Data Protection Law"', url: 'https://www.tamimi.com/law_update_articles/from-policy-to-practice-egypt-issues-executive-regulations-of-the-personal-data-protection-law/' },
      { label: 'Baker McKenzie (law firm), "Egypt: Government issues new data protection law"', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/egypt-and-united-arab-emirates-egypt-issues-new-data-protection-law' },
      { label: 'Akin Gump (law firm), "Kingdom of Saudi Arabia Approves Amendments to Personal Data Protection Law and Confirms September 2023 Effective Date"', url: 'https://akingump.com/en/insights/alerts/kingdom-of-saudi-arabia-approves-amendments-to-personal-data-protection-law-and-confirms-september-2023-effective-date' },
      { label: 'Baker McKenzie (law firm), "Saudi Arabia updates Data Transfer Regulations and introduces the first set of Standard Contractual Clauses"', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/saudi-arabia-updates-data-transfer-regulations-and-introduces-the-first-set-of-standard-contractual-clauses' },
      { label: 'Clyde & Co (law firm), "The SDAIA publishes draft amendments to the Implementing Regulations of the PDPL" (October 2026)', url: 'https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl' }
    ]
  },
  ar: {
    slug: 'ai-financial-data-privacy-egypt-saudi',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُحجب فيها حقول البيانات الشخصية قبل عبورها بوابة حدودية، والحقل المحمي على الخط الذهبي مُبرَز باللون السماوي.' },
    date: '2026-11-25',
    updated: '2026-11-30',
    title: 'الذكاء الاصطناعي والبيانات الشخصية في المالية: ماذا يشترط قانونا حماية البيانات في مصر والسعودية',
    metaTitle: 'الذكاء الاصطناعي وحماية البيانات الشخصية في مصر والسعودية',
    dek: 'دفاترك مليئة بالبيانات الشخصية: الرواتب والحسابات البنكية والعملاء الأفراد. وقبل أن يصل أي منها إلى أداة ذكاء اصطناعي سحابية، ينطبق القانون المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat} ونظام حماية البيانات الشخصية السعودي. هذا ما يعنيه ذلك عمليًا.',
    description: 'استخدام الذكاء الاصطناعي مع البيانات المالية والشخصية وفق قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat} ونظام حماية البيانات الشخصية السعودي: بيانات الدفاتر، والنقل عبر الحدود، وقائمة فحص.',
    keywords: [
      'قانون حماية البيانات الشخصية',
      'قانون حماية البيانات الشخصية المصري {lat}151{/lat} لسنة {lat}2020{/lat}',
      'نظام حماية البيانات الشخصية السعودي',
      'الذكاء الاصطناعي وحماية البيانات',
      'نقل البيانات الشخصية خارج المملكة',
      'البيانات الشخصية في الدفاتر المحاسبية'
    ],
    about: ['قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat}', 'نظام حماية البيانات الشخصية السعودي', 'الهيئة السعودية للبيانات والذكاء الاصطناعي {lat}(SDAIA){/lat}', 'مركز حماية البيانات الشخصية (مصر)', 'نقل البيانات عبر الحدود'],
    answer: 'استخدام الذكاء الاصطناعي مع البيانات المالية في مصر أو السعودية مشروع فقط إذا عولجت البيانات الشخصية التي فيها وفق قانون حماية البيانات الوطني. فالقانون المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat} والنظام السعودي يشترطان أساسًا مشروعًا وتحديدًا للغرض وأمنًا للبيانات، ويقيّدان النقل إلى الخارج، وهو ما يحدث حين تُرسل الدفاتر إلى معظم خدمات الذكاء الاصطناعي السحابية.',
    takeaways: [
      'الدفاتر ليست أرقامًا فقط: الرواتب وسلف الموظفين والعملاء الأفراد والموردون الأفراد بيانات شخصية.',
      'تذكر الترجمات الإنجليزية للقانون المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat} البيانات المالية ضمن البيانات الشخصية الحساسة، ما يرفع متطلبات الموافقة والحماية.',
      'إرسال البيانات إلى مزوّد ذكاء اصطناعي سحابي في الخارج نقلٌ عبر الحدود: مصر تشترط ترخيصًا من مركز حماية البيانات الشخصية، واللائحة السعودية تشترط مستوى حماية كافيًا أو ضمانات مناسبة.',
      'أرخص خطوة امتثال هي تقليل البيانات: معظم مهام الذكاء الاصطناعي المالية تعمل على الإجماليات والرموز والأسماء المستعارة، لا الأسماء والهويات.',
      'أكمل قائمة الفحص قبل أول رفع واحتفظ بالدليل؛ وحتى {lat}30{/lat} نوفمبر {lat}2026{/lat} كانت تعديلات اللائحة التنفيذية السعودية ما تزال مسودة.'
    ],
    body: [
      { p: 'يريد رئيس الحسابات من أداة ذكاء اصطناعي أن تشرح فروق الرواتب. الملف المستخرج فيه اسم كل موظف وراتبه وحسابه البنكي ورقمه القومي، والأداة تعمل على خوادم خارج البلد. الرفع يستغرق ثلاثين ثانية، أما الإجابة عن مشروعيته فتستغرق وقتًا أطول، وفي مصر والسعودية صارت لهذه الإجابة عواقب حقيقية.' },
      { p: 'يشرح هذا الدليل كيف تستخدم الذكاء الاصطناعي مع البيانات المالية والشخصية وفق قانون حماية البيانات الشخصية في مصر ونظام حماية البيانات الشخصية في السعودية، وهو مكتوب للمديرين الماليين لا للمحامين. ويكمّل الضوابط الواردة في [[blog/auditing-ai-systems-governance-frameworks/|دليلنا لمراجعة أنظمة الذكاء الاصطناعي]]، وضوابط التخطيط في [[blog/ai-internal-audit-risk-assessment-planning/|الذكاء الاصطناعي في تخطيط المراجعة الداخلية]]. ويعكس الوضع حتى {lat}30{/lat} نوفمبر {lat}2026{/lat}.' },
      { h2: 'ما البيانات الشخصية الموجودة في دفتر الأستاذ؟' },
      { p: 'البيانات الشخصية هي أي بيانات تتعلق بشخص طبيعي محدد أو يمكن تحديده. وفي الدفاتر يعني ذلك أكثر بكثير من ملف الموارد البشرية. وأماكن وجودها المعتادة:' },
      { ul: [
        'قيود الرواتب والموارد البشرية: الأسماء والرواتب والبدلات والاستقطاعات وأرقام التأمينات والحسابات البنكية والسلف والقروض والبدلات الطبية أو العائلية.',
        'العملاء الأفراد: الأسماء وأرقام الهواتف والعناوين والأرقام القومية على الفواتير والإيصالات والذمم.',
        'الموردون الأفراد: المستقلون وأصحاب المنشآت الفردية والمؤجّرون، بأرقامهم الضريبية وبياناتهم البنكية.',
        'المساهمون والشركاء الأفراد، ومنها التوزيعات والحسابات الجارية.',
        'النصوص الحرة والمرفقات: أوصاف القيود، وتعليقات سجل المحادثة، وصور الهويات، والعقود، وإيصالات المصروفات.'
      ] },
      { p: 'بيانات الشركات عن شركات أخرى خارج نطاق هذين القانونين عمومًا، لكن دفاتر الشركة المتوسطة تخلط بين النوعين دائمًا تقريبًا. فاعتبر كل ملف مستخرج بيانات شخصية حتى تفحص حقوله.' },
      { h2: 'ماذا يشترط قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat}؟' },
      { p: 'يسري قانون حماية البيانات الشخصية المصري رقم {lat}151{/lat} لسنة {lat}2020{/lat} منذ أكتوبر {lat}2020{/lat}. وأفادت عدة مكاتب محاماة بأن لائحته التنفيذية صدرت بقرار وزير الاتصالات وتكنولوجيا المعلومات رقم {lat}816{/lat} لسنة {lat}2025{/lat} بتاريخ {lat}1{/lat} نوفمبر {lat}2025{/lat}، مع مهلة سنة لتوفيق الأوضاع. والجهة الرقابية هي مركز حماية البيانات الشخصية.' },
      { p: 'وأهم النقاط حين تلتقي البيانات المالية بالذكاء الاصطناعي:' },
      { ul: [
        'الأساس المشروع والغرض: تُجمع البيانات الشخصية لغرض محدد ومشروع، ولا تُعالج بما يتعارض معه. وشرح فروق الرواتب ليس تلقائيًا هو الغرض الذي جُمعت الرواتب من أجله.',
        'البيانات الحساسة: تذكر الترجمات الإنجليزية للمادة الأولى البيانات المالية والصحية وكل بيانات الأطفال ضمن البيانات الشخصية الحساسة، وهي تتطلب موافقة كتابية صريحة وضمانات أشد. تحقّق من نطاق النص العربي مع مستشار قانوني، لأنه يمس بيانات الرواتب والعملاء مباشرة.',
        'التراخيص والتصاريح: يحتاج المتحكم والمعالج إلى ترخيص أو تصريح من مركز حماية البيانات الشخصية، ويشترط القانون تعيين مسؤول لحماية البيانات.',
        'النقل عبر الحدود: وفق المادة {lat}14{/lat}، كما يلخّصها مكتب {lat}Baker McKenzie{/lat}، لا يجوز نقل البيانات الشخصية إلى الخارج إلا بترخيص من المركز، وإلى دولة توفّر مستوى حماية لا يقل عن مستوى الحماية في مصر.',
        'الاستثناءات القطاعية: تُعامل البيانات لدى البنك المركزي المصري والجهات الخاضعة لرقابته معاملة مختلفة، فعلى البنوك مراجعة النظام الخاص بها.'
      ] },
      { p: 'ويقرر القانون غرامات، وعقوبات جنائية في بعض المخالفات؛ ومقاديرها محددة في القانون، فارجع إليها في النص الرسمي لا في الملخصات.' },
      { h2: 'ماذا يشترط نظام حماية البيانات الشخصية السعودي؟' },
      { p: 'صدر نظام حماية البيانات الشخصية السعودي بالمرسوم الملكي رقم {lat}(م/19){/lat} بتاريخ {lat}9/2/1443{/lat}هـ، وعُدّل بالمرسوم الملكي رقم {lat}(م/148){/lat} بتاريخ {lat}5/9/1444{/lat}هـ. وبدأ نفاذه في {lat}14{/lat} سبتمبر {lat}2023{/lat}، مع مهلة للامتثال حتى {lat}14{/lat} سبتمبر {lat}2024{/lat}. والجهة المختصة هي الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)، بينما تحتفظ الجهات الرقابية القطاعية، كالبنك المركزي السعودي، بقواعدها للجهات الخاضعة لها.' },
      { ul: [
        'الغرض والتقليل: لا يُجمع ولا يُعالج إلا ما يلزم لغرض معلن، ولا يُحتفظ به إلا بقدر الحاجة.',
        'البيانات الحساسة والائتمانية: للنظام فئاته الخاصة من البيانات الحساسة وقواعد منفصلة للبيانات الائتمانية؛ فتحقّق هل تقع حقول دفاترك ضمنها.',
        'النقل إلى الخارج: تحكم النقلَ المادة {lat}29{/lat} من النظام ولائحة نقل البيانات الشخصية إلى خارج المملكة. وقد نشرت سدايا في {lat}1{/lat} سبتمبر {lat}2024{/lat} لائحة نقل محدَّثة وبنودًا تعاقدية قياسية، تسمح بالنقل إلى دول ذات حماية كافية أو بضمانات مناسبة، مع اشتراط تقييم للمخاطر في بعض الحالات.',
        'تعديلات مقترحة: طرحت سدايا تعديلات على اللائحة التنفيذية للنظام للاستطلاع العام من {lat}6{/lat} أكتوبر إلى {lat}5{/lat} نوفمبر {lat}2026{/lat}. وحتى {lat}30{/lat} نوفمبر {lat}2026{/lat} لم نتمكن من التحقق من اعتمادها، فاتبع اللوائح السارية وتابع النشر الرسمي.'
      ] },
      { p: 'وأصدرت سدايا كذلك مبادئ أخلاقيات الذكاء الاصطناعي ({lat}2023{/lat}) وإرشادات الذكاء الاصطناعي التوليدي (يناير {lat}2024{/lat}). وهي إرشادات لا قانون ملزم، لكنها تضع توقعات في الشفافية والخصوصية والإشراف البشري قد يرجع إليها المنظِّم أو المراجع.' },
      { h2: 'هل استخدام أداة ذكاء اصطناعي سحابية نقلٌ للبيانات عبر الحدود؟' },
      { p: 'غالبًا نعم. فإذا كان مزوّد الذكاء الاصطناعي يعالج أوامرك وملفاتك على خوادم خارج مصر أو السعودية، فإرسال البيانات الشخصية إليه نقلٌ إلى الخارج حتى لو لم ينزّلها أحد هناك. والمزوّد يعمل معالجًا لحسابك، وتبقى أنت مسؤولًا بصفتك المتحكم.' },
      { table: {
        caption: 'استخدام الذكاء الاصطناعي السحابي مع البيانات الشخصية عبر الحدود: مقارنة بين مصر والسعودية (حتى {lat}30{/lat} نوفمبر {lat}2026{/lat})',
        head: ['السؤال', 'مصر (القانون رقم {lat}151{/lat} لسنة {lat}2020{/lat})', 'السعودية (نظام حماية البيانات الشخصية)'],
        rows: [
          ['الجهة الرقابية', 'مركز حماية البيانات الشخصية', 'الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)'],
          ['هل يجوز النقل إلى الخارج؟', 'بترخيص من المركز، إلى دولة بمستوى حماية لا يقل عن المصري', 'إلى دول ذات حماية كافية، أو بضمانات مناسبة كالبنود التعاقدية القياسية الصادرة عن سدايا'],
          ['شرط إضافي للبيانات الحساسة', 'موافقة كتابية صريحة؛ والبيانات المالية مذكورة كحساسة في ترجمات القانون', 'شروط أشد؛ وتقييم مخاطر للنقل المستمر أو الواسع للبيانات الحساسة'],
          ['ما تفحصه أولًا', 'حالة الترخيص، وأساس الموافقة، وتعيين مسؤول حماية البيانات', 'أساس النقل، والبنود التعاقدية، وأي التزام بالتسجيل']
        ]
      } },
      { p: 'اسأل كل مزوّد ذكاء اصطناعي ثلاثة أسئلة كتابةً: أين تُعالج البيانات وتُخزّن، وهل تُستخدم لتدريب النماذج، وكم مدة الاحتفاظ بها. والمزوّد الذي لا يجيب ليس مزوّدًا مناسبًا للبيانات المالية.' },
      { h2: 'ماذا يجب أن يتضمن العقد مع مزوّد الذكاء الاصطناعي؟' },
      { ul: [
        'المعالجة وفق تعليماتك الموثّقة ولغرضك المعلن فقط.',
        'عدم استخدام بياناتك لتدريب نماذج المزوّد أو تحسينها إلا بموافقتك الصريحة.',
        'مواقع المعالجة والتخزين، وإخطارك قبل تغييرها.',
        'قائمة المعالجين من الباطن، وحقك في الاعتراض على الجدد.',
        'إجراءات الأمن، وسرية الموظفين، والإخطار الفوري بالاختراق.',
        'حدود الاحتفاظ والحذف عند انتهاء العقد مع تأكيد كتابي.',
        'حقك في المراجعة أو تسلّم تقارير تأكيد مستقلة، وآلية النقل المعتمدة (الترخيص المصري، أو البنود التعاقدية القياسية السعودية).'
      ] },
      { h2: 'كيف يقلل تقليل البيانات وإخفاء الهوية من الخطر؟' },
      { p: 'تقليل البيانات يعني ألا ترسل إلى الذكاء الاصطناعي إلا الحقول التي تحتاجها المهمة. ومعظم المهام المالية تحتاج أقل بكثير من الملف الكامل. فتحليل الفروق يحتاج مراكز التكلفة والحسابات والمبالغ لا الأسماء، واختبار المدفوعات المكررة يحتاج رموز الموردين لا حساباتهم البنكية مكشوفة.' },
      { ol: [
        'اسرد حقول الملف المستخرج وصنّف كلًّا منها: لازم أو غير لازم للمهمة.',
        'احذف غير اللازم، ومنه أوصاف القيود الحرة التي قد تحتوي أسماء.',
        'استبدل المعرّفات التي ما زلت تحتاجها برموز أو أسماء مستعارة، واحتفظ بجدول المفاتيح داخل بيئتك.',
        'اجمع حيث أمكن: إجماليات لكل إدارة بدل كل شخص.',
        'اختبر الملف المقلَّص: هل يستطيع أحد تحديد شخص مما تبقى؟ فالإدارات الصغيرة كثيرًا ما تكشف راتبًا بعينه.',
        'وثّق القرار والملف المُرسل ومن اعتمده.'
      ] },
      { p: 'البيانات ذات الأسماء المستعارة تبقى بيانات شخصية عمومًا لأنك تملك المفتاح. أما البيانات المجهَّلة فعلًا، التي لا يمكن تحديد أي شخص منها بوسائل معقولة، فتقع عمومًا خارج قواعد حماية البيانات، لكن تحقيق ذلك في البيانات الصغيرة أصعب مما يبدو. وتشغيل الذكاء الاصطناعي داخل بيئتك، على بيانات لا تغادر استضافة نظامك، يتجنب سؤال النقل كليًا؛ ويعرض مقال [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} بمستخدم للقراءة فقط]] جانب الصلاحيات في هذا التصميم.' },
      { h2: 'ما قائمة الفحص قبل استخدام الذكاء الاصطناعي على البيانات المالية؟' },
      { ul: [
        'الغرض: هل المهمة مكتوبة، وهل تتوافق مع سبب جمع البيانات؟',
        'خريطة البيانات: ما الحقول الشخصية والحساسة في الملف، وأيها لازم؟',
        'التقليل: هل حُذفت الحقول غير اللازمة واستُبدلت المعرّفات بأسماء مستعارة؟',
        'الموقع: أين سيعالج المزوّد البيانات ويخزنها، وهل هذا نقل إلى الخارج؟',
        'الأساس القانوني للنقل: هل يوجد ترخيص المركز (مصر) أو حماية كافية أو ضمانات (السعودية)؟',
        'العقد: عدم التدريب على بياناتك، والاحتفاظ، والحذف، والمعالجون من الباطن، والإخطار بالاختراق؟',
        'الأداة المعتمدة: هل هي في قائمة الشركة المعتمدة ولها مسؤول مسمّى؟ وانظر [[blog/ai-segregation-of-duties-internal-controls/|الذكاء الاصطناعي والفصل بين المهام]] لجانب الصلاحيات.',
        'ضبط المخرجات: هل سيراجع شخص المُخرج قبل استخدامه، كما في [[blog/ai-audit-trail-zero-hallucination/|قاعدة «الدليل أو الصمت»]]؟',
        'السجلات: هل يُحفظ القرار والملف والاعتماد لأغراض المراجعة؟',
        'الاعتماد: هل وافق مسؤول حماية البيانات أو المستشار القانوني على حالة الاستخدام؟'
      ] },
      { quote: 'أسرع طريق لجعل استخدام الذكاء الاصطناعي مشروعًا أن تتوقف عن إرسال بيانات لم يكن يحتاجها أصلًا.' },
      { p: 'وعلى المراجعة الداخلية أن تختبر هذه القائمة على عينة من حالات استخدام الذكاء الاصطناعي كل عام؛ ويشرح مقال [[blog/what-is-internal-audit/|ما المراجعة الداخلية]] لماذا يهم هذا الفحص المستقل. وفي {lat}MFT{/lat} نصمم عمل الذكاء الاصطناعي على البيانات المالية بحيث تُقلَّل البيانات الشخصية من البداية، ويمكن لـ[[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا مراجعة حالات استخدامك وفق هذه القائمة. وهذا المقال معلومات عامة حتى {lat}30{/lat} نوفمبر {lat}2026{/lat}، وليس استشارة قانونية لحالة بعينها؛ فتحقّق من التزاماتك مع مستشار قانوني مؤهل ومن النصوص الرسمية.' }
    ],
    faq: [
      { q: 'هل بيانات الرواتب بيانات شخصية حساسة في مصر؟', a: 'تُدرج الترجمات الإنجليزية للمادة الأولى من القانون رقم {lat}151{/lat} لسنة {lat}2020{/lat} البيانات المالية في تعريف البيانات الشخصية الحساسة، والرواتب والبيانات البنكية بيانات مالية عن شخص. والبيانات الحساسة تتطلب موافقة كتابية صريحة وضمانات أقوى، فتعامل مع ملفات الرواتب بأعلى درجات العناية وتحقق من النطاق مع مستشار قانوني.' },
      { q: 'هل يمكن استخدام روبوت محادثة عام ومجاني لتحليل دفاترنا؟', a: 'ليس مع بيانات شخصية أو سرية. فالأدوات المجانية نادرًا ما تقدّم عقدًا يستبعد التدريب على بياناتك أو يحدد مكان معالجتها أو يدعم آلية نقل مشروعة. استخدم أداة مؤسسية معتمدة، أو احذف كل البيانات الشخصية أولًا.' },
      { q: 'هل إخفاء هوية البيانات يُغني عن الموافقة وتراخيص النقل؟', a: 'البيانات المجهَّلة فعلًا بحيث لا يمكن تحديد أي شخص منها بوسائل معقولة تقع عمومًا خارج قوانين حماية البيانات. أما البيانات ذات الأسماء المستعارة التي تحتفظ بمفتاحها فتبقى بيانات شخصية. وفي البيانات المالية الصغيرة كثيرًا ما تكون إعادة التحديد سهلة، فاختبر قبل الاعتماد على الإخفاء.' },
      { q: 'من يشرف على حماية البيانات الشخصية في السعودية؟', a: 'الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا) هي الجهة المختصة بموجب النظام. وتحتفظ الجهات الرقابية القطاعية، كالبنك المركزي السعودي للمؤسسات المالية، بقواعدها للجهات الخاضعة لها.' },
      { q: 'هل تشترط القواعد السعودية بقاء البيانات داخل المملكة؟', a: 'وفق اللوائح السارية حتى {lat}30{/lat} نوفمبر {lat}2026{/lat}، يجوز النقل إلى الخارج على أساس كفاية الحماية أو بضمانات مناسبة. وتتناول مسودة التعديلات التي طُرحت للاستطلاع في أكتوبر ونوفمبر {lat}2026{/lat} التخزين داخل المملكة، فتحقق من اعتمادها قبل التخطيط لأي نقل جديد.' }
    ],
    sources: [
      { label: 'مكتب {lat}CMS{/lat} للمحاماة، صدور اللائحة التنفيذية لقانون حماية البيانات الشخصية المصري وبدء مهلة السنة {lat}"Egypt’s PDPL: Executive regulations issued"{/lat}', url: 'https://cms.law/en/are/legal-updates/egypt-s-pdpl-executive-regulations-issued-one-year-compliance-countdown-begins' },
      { label: 'مكتب التميمي وشركاه للمحاماة، {lat}"From Policy to Practice: Egypt Issues Executive Regulations of the Personal Data Protection Law"{/lat}', url: 'https://www.tamimi.com/law_update_articles/from-policy-to-practice-egypt-issues-executive-regulations-of-the-personal-data-protection-law/' },
      { label: 'مكتب {lat}Baker McKenzie{/lat} للمحاماة، {lat}"Egypt: Government issues new data protection law"{/lat}', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/egypt-and-united-arab-emirates-egypt-issues-new-data-protection-law' },
      { label: 'مكتب {lat}Akin Gump{/lat} للمحاماة، اعتماد تعديلات نظام حماية البيانات الشخصية السعودي وتأكيد نفاذه في سبتمبر {lat}2023{/lat}', url: 'https://akingump.com/en/insights/alerts/kingdom-of-saudi-arabia-approves-amendments-to-personal-data-protection-law-and-confirms-september-2023-effective-date' },
      { label: 'مكتب {lat}Baker McKenzie{/lat} للمحاماة، تحديث لائحة نقل البيانات السعودية وأول بنود تعاقدية قياسية', url: 'https://insightplus.bakermckenzie.com/bm/data-technology/saudi-arabia-updates-data-transfer-regulations-and-introduces-the-first-set-of-standard-contractual-clauses' },
      { label: 'مكتب {lat}Clyde & Co{/lat} للمحاماة، نشر سدايا مسودة تعديلات اللائحة التنفيذية للنظام (أكتوبر {lat}2026{/lat})', url: 'https://www.clydeco.com/en/insights/2026/10/sdaia-publishes-draft-amendments-to-the-pdpl' }
    ]
  }
};
