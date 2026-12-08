// 45. Internal audit: in-house, outsourced or co-sourced? A decision model for companies in Egypt and Saudi Arabia
module.exports = {
  en: {
    slug: 'internal-audit-in-house-outsourced-cosourced',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing three paths to one audit committee seat, an in-house team, an external provider and a blended team, with the blended path traced in cyan.' },
    date: '2027-02-16',
    title: 'Internal audit: in-house, outsourced or co-sourced? A decision model for Egypt and Saudi Arabia',
    metaTitle: 'Internal Audit: In-house, Outsourced or Co-sourced?',
    dek: 'The question is not whether to have internal audit but who should do it. This decision model compares the three operating models on independence, skills, cost drivers and continuity, with the regulatory points that matter in Egypt and Saudi Arabia.',
    description: 'In-house, outsourced or co-sourced internal audit: a decision model for Egypt and Saudi Arabia, with cost drivers, regulatory points and a transition plan.',
    keywords: [
      'outsourced internal audit',
      'co-sourced internal audit',
      'in-house internal audit vs outsourced',
      'internal audit outsourcing Egypt',
      'internal audit outsourcing Saudi Arabia',
      'internal audit cost drivers'
    ],
    about: ['Internal audit', 'Global Internal Audit Standards (The IIA)', 'Audit committee', 'CMA Corporate Governance Regulations', 'Egyptian Exchange listing rules'],
    answer: 'In-house internal audit suits companies with enough continuous risk to keep a team busy and the budget to hold specialist skills. Outsourced internal audit suits smaller or growing companies that need independence and breadth without a department. Co-sourcing, an in-house head with external specialists, suits most mid-size groups. Choose by scoring risk complexity, regulatory requirements, specialist needs, independence, knowledge retention and cost predictability.',
    takeaways: [
      'Outsourcing internal audit moves the work, not the accountability: the board or audit committee still owns oversight, and management still owns the controls.',
      'The IIA’s Global Internal Audit Standards took effect on 9 January 2025 and apply whichever model you choose.',
      'In Saudi Arabia, according to the OECD, CMA amendments in force from January 2024 made the internal audit unit, plan and report mandatory for listed companies.',
      'In Egypt, listed companies must have an audit committee that oversees internal audit plans and results, according to the listing rules as summarised by Baker McKenzie.',
      'Cost depends on scope, entities and locations, specialist content (IT, ERP, cyber), reporting frequency and the maturity of your controls, not on the model alone.'
    ],
    body: [
      { p: 'Owners and boards in Egypt and Saudi Arabia usually reach this question after something prompts it: a bank, an investor or the external auditor asks who tests the controls, a listing is on the horizon, or a loss surfaces that nobody saw coming. If you are still deciding whether you need internal audit at all, start with [[blog/why-internal-audit-matters/|why internal audit matters]]. This article assumes you do, and helps you choose who should do it, as of 8 December 2026.' },
      { h2: 'What are the three internal audit models?' },
      { p: 'An in-house internal audit function is a department of the company’s own employees, led by a head of internal audit (chief audit executive) who reports functionally to the board or audit committee. Outsourced internal audit is an arrangement in which an external firm performs the whole internal audit activity under an agreed plan, reporting to the audit committee. Co-sourced internal audit combines the two: the company keeps a head of internal audit, sometimes with a small team, and brings in an external provider for specialist reviews, peak periods or locations it cannot cover.' },
      { p: 'All three models do the same job: independent, objective assurance on governance, risk management and controls. The difference from the external audit is explained in [[blog/internal-audit-vs-external-audit/|internal audit versus external audit]]; the basics are in [[blog/what-is-internal-audit/|what is internal audit]].' },
      { h2: 'What do the rules require in Egypt and Saudi Arabia?' },
      { p: 'The rules mostly require the function and its oversight, not a specific model. Check the current text for your company type before deciding.' },
      { table: {
        caption: 'Regulatory points that shape the internal audit decision (as of 8 December 2026)',
        head: ['Market', 'Who', 'What the published sources say', 'What it means for the model'],
        rows: [
          ['Saudi Arabia', 'Listed companies', 'According to the OECD Corporate Governance Factbook 2025, amendments to the CMA Corporate Governance Regulations in force from January 2024 made the internal audit unit, the internal audit plan and the internal audit report mandatory; the audit committee recommends the appointment of the internal auditor where applicable', 'A unit and a plan must exist and be overseen by the audit committee; outsourcing parts of the work is a governance decision to document'],
          ['Saudi Arabia', 'Unlisted companies', 'No general requirement found for an internal audit function; sector regulators and lenders may require one', 'Freedom to choose; outsourced or co-sourced models are common starting points'],
          ['Egypt', 'EGX-listed companies', 'The listing rules require an audit committee whose functions include reviewing internal audit procedures, plans and results, according to Baker McKenzie’s listing guide', 'The audit committee needs an internal audit plan and reports to review, whoever performs them'],
          ['Egypt', 'Companies following the governance code', 'The Egyptian Corporate Governance Code (2011) contains a section on the internal audit department, addressed mainly to listed joint stock companies', 'Good practice reference for unlisted companies preparing for investors'],
          ['Both', 'Any company that adopts the IIA Standards', 'The IIA’s Global Internal Audit Standards took effect on 9 January 2025', 'Conformance obligations apply to in-house, outsourced and co-sourced teams alike']
        ]
      } },
      { p: 'Banks, financial institutions and other regulated sectors have their own rules from SAMA, the Central Bank of Egypt or the FRA, which often restrict outsourcing. Read your sector rules first. Article numbers in the CMA regulations have changed across amendments, so cite the current consolidated text rather than an old number.' },
      { h2: 'How do the three models compare?' },
      { table: {
        caption: 'In-house, outsourced and co-sourced internal audit compared',
        head: ['Criterion', 'In-house', 'Outsourced', 'Co-sourced'],
        rows: [
          ['Knowledge of the business', 'Deep and continuous', 'Builds over cycles; depends on continuity of the provider team', 'Deep through the in-house head, plus outside perspective'],
          ['Independence and objectivity', 'Strong if reporting lines are right; can erode with familiarity', 'Structurally strong; watch for the same firm doing consulting on the same area', 'Strong; the provider brings challenge, the head owns the plan'],
          ['Specialist skills (IT, ERP, cyber, tax, data analytics)', 'Hard to hold all of them full time', 'Available on demand', 'Bought for the areas that need them'],
          ['Cost profile', 'Mostly fixed: salaries, training, tools', 'Variable with scope and hours', 'Fixed core plus variable specialist hours'],
          ['Speed to start', 'Slow: recruitment and onboarding', 'Fast: methodology and tools exist', 'Medium'],
          ['Continuity and knowledge retention', 'At risk when key people leave', 'Held in the provider’s working papers; ensure you own them', 'Held in-house by the head, with documented work from the provider'],
          ['Management of the provider', 'Not needed', 'Needed: someone in the company must own the relationship', 'Done by the in-house head'],
          ['Best fit', 'Large, complex or highly regulated groups', 'Smaller and growing companies, unlisted family groups', 'Most mid-size groups, listed or preparing to list']
        ]
      } },
      { h2: 'How do you choose? A scoring model' },
      { p: 'Score each factor from 1 (low) to 3 (high) for your company today and for where you expect to be in three years. The pattern, not the total, points to the model.' },
      { table: {
        caption: 'Internal audit operating model decision factors',
        head: ['Factor', 'Question to ask', 'High score points towards'],
        rows: [
          ['Risk volume', 'Is there enough continuous risk (entities, locations, transactions) to keep auditors busy all year?', 'In-house or co-sourced'],
          ['Risk specialism', 'Do the key risks need IT, ERP, cyber, tax or data skills?', 'Outsourced or co-sourced'],
          ['Regulatory requirement', 'Must you have a unit, a plan and reports reviewed by an audit committee?', 'In-house head with co-sourcing'],
          ['Independence pressure', 'Are there related parties, family management or concentrated power that make internal challenge hard?', 'Outsourced or co-sourced'],
          ['Knowledge retention', 'Would the loss of one person stop the function?', 'Co-sourced'],
          ['Cost predictability', 'Does the board need a fixed annual cost?', 'In-house or a fixed-scope outsourced contract'],
          ['Control maturity', 'Are controls documented and operating, or still being built?', 'Outsourced first, to build the baseline']
        ]
      } },
      { p: 'Three common patterns emerge. A family group in Egypt with weak segregation of duties and no audit committee often starts outsourced, because the independence and baseline are what it lacks; family governance is discussed in [[blog/family-business-governance-egypt/|family business governance in Egypt]]. A Saudi company preparing for Nomu or the main market usually needs an in-house head who owns the plan, with co-sourced specialists. A large multi-entity group with steady transaction volume tends to build in-house and co-source only IT and data work.' },
      { h2: 'What drives the cost of each model?' },
      { p: 'There are no reliable published fees for internal audit in Egypt or Saudi Arabia, and we do not quote any here. The cost of every model is driven by the same factors; what changes is whether you pay for them as salaries or as fees.' },
      { ul: [
        'Scope: the number of processes and risk areas in the annual plan, and how often each is covered.',
        'Footprint: entities, branches, warehouses and countries, and how many need site visits.',
        'Specialist content: IT general controls, ERP configuration, cyber, tax and data analytics.',
        'Method: sample-based testing or full-population testing with data analytics; see [[blog/full-population-testing-ai-vs-sampling/|full-population testing versus sampling]].',
        'Reporting: quarterly audit committee reporting, follow-up of findings and board presentations.',
        'Control maturity: undocumented processes take longer to audit the first time.'
      ] },
      { p: 'For in-house models add recruitment, training, certification, tools and the cost of vacancies. For outsourced models add the internal time needed to manage the provider and answer its requests. Ask any provider to price against a written risk-based plan, so that quotes are comparable.' },
      { h2: 'What must stay with the company whatever the model?' },
      { ul: [
        'Ownership of the internal audit charter and the annual plan, approved by the board or audit committee; a template is in [[blog/audit-committee-charter-template/|our audit committee charter template]].',
        'A named person who manages the relationship and tracks findings to closure.',
        'Ownership of the working papers and data, written into the contract.',
        'Independence safeguards: the provider should not audit areas it designed or operates for you.',
        'Management’s responsibility for designing and operating controls; internal audit tests them.'
      ] },
      { quote: 'You can outsource the fieldwork of internal audit. You cannot outsource the board’s duty to act on what it finds.' },
      { h2: 'How do you move from one model to another?' },
      { ol: [
        'Start with a risk assessment and a three-year plan, whatever the model; the plan defines the skills you need.',
        'If you outsource first, require documented methodology, working papers you own and a handover plan.',
        'Appoint an in-house head when the plan is stable and the audit committee wants a permanent counterpart.',
        'Keep specialist areas co-sourced, and review the mix every year with the audit committee.',
        'Use continuous monitoring between audits, such as [[blog/journal-entry-testing-checklist/|journal entry testing]] and [[blog/segregation-of-duties-odoo/|segregation of duties checks in Odoo]], so findings do not wait for the next visit.'
      ] },
      { p: 'MFT runs outsourced and co-sourced [[services/internal-audit/|internal audit programmes]] for companies in Egypt and Saudi Arabia, with continuous checks on the SEG Audit platform between fieldwork visits. In Saudi Arabia our role is internal audit support and readiness; statutory audit opinions are signed by licensed external auditors.' },
      { p: 'This article is general information as of 8 December 2026. Governance and sector rules change; confirm the current CMA, FRA, EGX and sector regulator texts for your company before deciding.' }
    ],
    faq: [
      { q: 'Is outsourced internal audit allowed for listed companies?', a: 'The published sources we reviewed require listed companies to have an internal audit unit, plan and report (Saudi Arabia) or an audit committee that reviews internal audit plans and results (Egypt), without a general ban on using external providers. Sector regulators can be stricter, so check your sector rules and document the decision with the audit committee.' },
      { q: 'What is co-sourced internal audit?', a: 'A model in which the company keeps an in-house head of internal audit, who owns the plan and reports to the audit committee, and uses an external provider for specialist reviews, peak workloads or locations. It combines business knowledge with specialist skills and outside challenge.' },
      { q: 'How much does outsourced internal audit cost?', a: 'There are no reliable published fees in Egypt or Saudi Arabia. The cost depends on the scope of the risk-based plan, the number of entities and sites, specialist content such as IT and ERP, the testing method, reporting frequency and the maturity of your controls. Ask for quotes against the same written plan.' },
      { q: 'Can our external auditor also do our internal audit?', a: 'Independence rules generally restrict an external auditor from providing internal audit services to the same client, especially for listed and public interest entities. Use a different provider for internal audit, and check the applicable ethics and regulatory rules.' },
      { q: 'When should a company move to an in-house team?', a: 'When the risk-based plan is stable, the volume of work is enough to keep a team busy all year, and the audit committee wants a permanent counterpart. Many companies keep specialist areas co-sourced even after that move.' }
    ],
    sources: [
      { label: 'The IIA, "The IIA celebrates the effective date of the Global Internal Audit Standards" (January 2025)', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
      { label: 'OECD, Corporate Governance Factbook 2025: Saudi Arabia', url: 'https://www.oecd.org/en/publications/oecd-corporate-governance-factbook-2025_4d9f40fc-en/saudi-arabia_0f313809-en.html' },
      { label: 'Capital Market Authority, Draft amendments to the Corporate Governance Regulations (internal audit articles)', url: 'https://cma.org.sa/RulesRegulations/Consulting/Documents/Draft_Amendments_to_the_Corporate_Governance_Regulations_en.pdf' },
      { label: 'Baker McKenzie, Cross-border listings guide: Egyptian Exchange, corporate governance', url: 'https://resourcehub.bakermckenzie.com/en/resources/cross-border-listings-guide/europe-middle-east--africa/egyptian-exchange/topics/corporate-governance' },
      { label: 'ECGI, Egyptian Code of Corporate Governance (2011, English translation 2016)', url: 'https://ecgi.global/sites/default/files/codes/documents/code_egypt_2011_englishtranslation2016.pdf' }
    ]
  },
  ar: {
    slug: 'internal-audit-in-house-outsourced-cosourced',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ثلاثة مسارات تصل إلى مقعد واحد للجنة المراجعة، فريق داخلي ومقدم خدمة خارجي وفريق مشترك، والمسار المشترك مرسوم بخط سماوي.' },
    date: '2027-02-16',
    title: 'المراجعة الداخلية (التدقيق الداخلي): داخلية أم خارجية أم مشتركة؟ نموذج للقرار في مصر والسعودية',
    metaTitle: 'المراجعة الداخلية: داخلية أم خارجية أم مشتركة؟',
    dek: 'السؤال ليس هل تحتاج مراجعة داخلية، بل من يؤديها. يقارن نموذج القرار هذا بين الخيارات الثلاثة من حيث الاستقلال والمهارات وعوامل التكلفة والاستمرارية، مع النقاط التنظيمية المهمة في مصر والسعودية.',
    description: 'المراجعة الداخلية داخلية أم خارجية أم مشتركة: نموذج قرار للشركات في مصر والسعودية، مع عوامل التكلفة والمتطلبات التنظيمية وخطة الانتقال.',
    keywords: [
      'تعهيد المراجعة الداخلية',
      'التدقيق الداخلي المشترك',
      'المراجعة الداخلية داخل الشركة أم خارجها',
      'تكلفة المراجعة الداخلية',
      'التدقيق الداخلي المسند في السعودية',
      'المراجعة الداخلية الخارجية في مصر'
    ],
    about: ['المراجعة الداخلية', 'المعايير العالمية للمراجعة الداخلية (معهد المراجعين الداخليين)', 'لجنة المراجعة', 'لائحة حوكمة الشركات الصادرة عن هيئة السوق المالية', 'قواعد القيد في البورصة المصرية'],
    answer: 'المراجعة الداخلية الداخلية تناسب الشركات التي لديها مخاطر مستمرة تكفي لتشغيل فريق كامل وميزانية للاحتفاظ بمهارات متخصصة. والمراجعة الخارجية (التعهيد) تناسب الشركات الأصغر أو النامية التي تحتاج الاستقلال واتساع المهارات دون إدارة كاملة. والنموذج المشترك، رئيس داخلي مع متخصصين خارجيين، يناسب معظم المجموعات المتوسطة. اختر بتقييم تعقيد المخاطر والمتطلبات التنظيمية والتخصص والاستقلال والاحتفاظ بالمعرفة وقابلية التكلفة للتنبؤ.',
    takeaways: [
      'تعهيد المراجعة الداخلية ينقل العمل لا المسؤولية: يبقى الإشراف على مجلس الإدارة أو لجنة المراجعة، وتبقى الضوابط مسؤولية الإدارة.',
      'دخلت المعايير العالمية للمراجعة الداخلية الصادرة عن معهد المراجعين الداخليين حيز النفاذ في {lat}9{/lat} يناير {lat}2025{/lat}، وتنطبق أيًا كان النموذج.',
      'في السعودية، ووفق منظمة التعاون الاقتصادي والتنمية، جعلت تعديلات هيئة السوق المالية النافذة منذ يناير {lat}2024{/lat} وحدة المراجعة الداخلية وخطتها وتقريرها إلزامية للشركات المدرجة.',
      'في مصر، يجب أن يكون للشركات المقيدة لجنة مراجعة تشرف على خطط المراجعة الداخلية ونتائجها، وفق قواعد القيد كما يلخصها دليل {lat}Baker McKenzie{/lat}.',
      'التكلفة تتحدد بالنطاق، والكيانات والمواقع، والمحتوى المتخصص (تقنية المعلومات وأنظمة تخطيط الموارد والأمن السيبراني)، ودورية التقارير، ونضج الضوابط، لا بالنموذج وحده.'
    ],
    body: [
      { p: 'يصل أصحاب الشركات ومجالس الإدارة في مصر والسعودية إلى هذا السؤال عادة بعد محفّز: بنك أو مستثمر أو مراجع خارجي يسأل من يختبر الضوابط، أو إدراج في الأفق، أو خسارة ظهرت دون أن يتوقعها أحد. وإن كنت ما زلت تقرر هل تحتاج مراجعة داخلية أصلًا، فابدأ بمقال [[blog/why-internal-audit-matters/|لماذا تهم المراجعة الداخلية]]. يفترض هذا المقال أنك تحتاجها، ويساعدك على اختيار من يؤديها، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما النماذج الثلاثة للمراجعة الداخلية؟' },
      { p: 'المراجعة الداخلية الداخلية إدارة من موظفي الشركة، يقودها رئيس للمراجعة الداخلية يتبع وظيفيًا مجلس الإدارة أو لجنة المراجعة. والمراجعة الداخلية الخارجية (التعهيد أو الإسناد) ترتيب تتولى فيه جهة خارجية نشاط المراجعة الداخلية كاملًا وفق خطة متفق عليها، وترفع تقاريرها إلى لجنة المراجعة. والمراجعة الداخلية المشتركة تجمع بينهما: تحتفظ الشركة برئيس للمراجعة الداخلية، وأحيانًا بفريق صغير، وتستعين بجهة خارجية للمراجعات المتخصصة أو فترات الذروة أو المواقع التي لا تغطيها.' },
      { p: 'والنماذج الثلاثة تؤدي العمل ذاته: تأكيد مستقل وموضوعي على الحوكمة وإدارة المخاطر والضوابط. والفرق عن المراجعة الخارجية مشروح في مقال [[blog/internal-audit-vs-external-audit/|المراجعة الداخلية والمراجعة الخارجية]]، والأساسيات في مقال [[blog/what-is-internal-audit/|ما المراجعة الداخلية]].' },
      { h2: 'ماذا تشترط القواعد في مصر والسعودية؟' },
      { p: 'تشترط القواعد في الغالب وجود الوظيفة والإشراف عليها، لا نموذجًا بعينه. راجع النص الساري لنوع شركتك قبل القرار.' },
      { table: {
        caption: 'نقاط تنظيمية تؤثر في قرار المراجعة الداخلية (كما في {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['السوق', 'من', 'ما تقوله المصادر المنشورة', 'أثره على النموذج'],
        rows: [
          ['السعودية', 'الشركات المدرجة', 'وفق دليل حوكمة الشركات لمنظمة التعاون الاقتصادي والتنمية {lat}2025{/lat}، جعلت تعديلات لائحة حوكمة الشركات النافذة منذ يناير {lat}2024{/lat} وحدة المراجعة الداخلية وخطتها وتقريرها إلزامية، وتوصي لجنة المراجعة بتعيين المراجع الداخلي عند الاقتضاء', 'يجب وجود وحدة وخطة تشرف عليهما لجنة المراجعة؛ وإسناد أجزاء من العمل قرار حوكمة يُوثق'],
          ['السعودية', 'الشركات غير المدرجة', 'لم نجد متطلبًا عامًا بوجود وظيفة مراجعة داخلية؛ وقد تشترطها الجهات القطاعية والجهات الممولة', 'حرية الاختيار؛ والنموذج الخارجي أو المشترك بداية شائعة'],
          ['مصر', 'الشركات المقيدة في البورصة', 'تشترط قواعد القيد لجنة مراجعة من مهامها فحص إجراءات المراجعة الداخلية وخططها ونتائجها، وفق دليل {lat}Baker McKenzie{/lat}', 'تحتاج لجنة المراجعة خطة وتقارير مراجعة داخلية تفحصها، أيًا كان من يؤديها'],
          ['مصر', 'الشركات التي تتبع دليل الحوكمة', 'يتضمن دليل حوكمة الشركات المصري ({lat}2011{/lat}) قسمًا عن إدارة المراجعة الداخلية، موجهًا أساسًا إلى شركات المساهمة المقيدة', 'مرجع ممارسة جيدة للشركات غير المقيدة التي تستعد للمستثمرين'],
          ['البلدان', 'أي شركة تتبنى معايير المعهد', 'دخلت المعايير العالمية للمراجعة الداخلية حيز النفاذ في {lat}9{/lat} يناير {lat}2025{/lat}', 'التزامات المطابقة تنطبق على الفرق الداخلية والخارجية والمشتركة على السواء']
        ]
      } },
      { p: 'وللبنوك والمؤسسات المالية والقطاعات المنظمة الأخرى قواعدها الخاصة من البنك المركزي السعودي أو البنك المركزي المصري أو الهيئة العامة للرقابة المالية، وكثيرًا ما تقيّد التعهيد. اقرأ قواعد قطاعك أولًا. كما تغيّر ترقيم مواد لائحة هيئة السوق المالية عبر التعديلات، فاستند إلى النص الموحد الساري لا إلى رقم قديم.' },
      { h2: 'كيف تقارن النماذج الثلاثة؟' },
      { table: {
        caption: 'مقارنة المراجعة الداخلية الداخلية والخارجية والمشتركة',
        head: ['المعيار', 'داخلية', 'خارجية', 'مشتركة'],
        rows: [
          ['معرفة النشاط', 'عميقة ومستمرة', 'تتراكم عبر الدورات وتعتمد على استمرار فريق مقدم الخدمة', 'عميقة عبر الرئيس الداخلي مع منظور خارجي'],
          ['الاستقلال والموضوعية', 'قوي إن صحت خطوط التبعية، وقد يضعف بالألفة', 'قوي هيكليًا؛ احذر قيام الجهة ذاتها بالاستشارات في المجال نفسه', 'قوي؛ مقدم الخدمة يضيف التحدي والرئيس يملك الخطة'],
          ['المهارات المتخصصة (تقنية المعلومات وتخطيط الموارد والأمن السيبراني والضرائب وتحليل البيانات)', 'يصعب الاحتفاظ بها كلها بدوام كامل', 'متاحة عند الطلب', 'تُشترى للمجالات التي تحتاجها'],
          ['طبيعة التكلفة', 'ثابتة في معظمها: رواتب وتدريب وأدوات', 'متغيرة بالنطاق والساعات', 'نواة ثابتة وساعات متخصصة متغيرة'],
          ['سرعة البدء', 'بطيئة: توظيف وتأهيل', 'سريعة: المنهجية والأدوات جاهزة', 'متوسطة'],
          ['الاستمرارية والاحتفاظ بالمعرفة', 'معرضة للخطر عند رحيل الأشخاص الرئيسيين', 'محفوظة في أوراق عمل مقدم الخدمة؛ تأكد من ملكيتك لها', 'محفوظة داخليًا لدى الرئيس، مع عمل موثق من مقدم الخدمة'],
          ['إدارة مقدم الخدمة', 'غير مطلوبة', 'مطلوبة: شخص في الشركة يملك العلاقة', 'يتولاها الرئيس الداخلي'],
          ['الأنسب', 'المجموعات الكبيرة أو المعقدة أو شديدة التنظيم', 'الشركات الأصغر والنامية والمجموعات العائلية غير المدرجة', 'معظم المجموعات المتوسطة، المدرجة أو المستعدة للإدراج']
        ]
      } },
      { h2: 'كيف تختار؟ نموذج للتقييم' },
      { p: 'قيّم كل عامل من {lat}1{/lat} (منخفض) إلى {lat}3{/lat} (مرتفع) لوضع شركتك اليوم ولما تتوقعه بعد ثلاث سنوات. النمط، لا المجموع، هو ما يشير إلى النموذج.' },
      { table: {
        caption: 'عوامل قرار نموذج تشغيل المراجعة الداخلية',
        head: ['العامل', 'السؤال', 'الدرجة المرتفعة تشير إلى'],
        rows: [
          ['حجم المخاطر', 'هل توجد مخاطر مستمرة (كيانات ومواقع ومعاملات) تكفي لتشغيل المراجعين طوال السنة؟', 'داخلي أو مشترك'],
          ['تخصص المخاطر', 'هل تحتاج المخاطر الرئيسية مهارات تقنية أو أنظمة أو أمن سيبراني أو ضرائب أو بيانات؟', 'خارجي أو مشترك'],
          ['المتطلب التنظيمي', 'هل يجب وجود وحدة وخطة وتقارير تفحصها لجنة مراجعة؟', 'رئيس داخلي مع إسناد مشترك'],
          ['ضغط الاستقلال', 'هل توجد أطراف ذات علاقة أو إدارة عائلية أو تركّز للسلطة يصعّب التحدي الداخلي؟', 'خارجي أو مشترك'],
          ['الاحتفاظ بالمعرفة', 'هل يتوقف النشاط إن رحل شخص واحد؟', 'مشترك'],
          ['قابلية التنبؤ بالتكلفة', 'هل يحتاج المجلس تكلفة سنوية ثابتة؟', 'داخلي أو عقد خارجي بنطاق ثابت'],
          ['نضج الضوابط', 'هل الضوابط موثقة وتعمل، أم ما زالت قيد البناء؟', 'خارجي أولًا لبناء خط الأساس']
        ]
      } },
      { p: 'وتظهر ثلاثة أنماط شائعة. المجموعة العائلية في مصر ذات الفصل الضعيف بين المهام ودون لجنة مراجعة تبدأ غالبًا بالتعهيد الخارجي، لأن الاستقلال وخط الأساس هما ما ينقصها؛ وحوكمة الشركات العائلية مشروحة في مقال [[blog/family-business-governance-egypt/|حوكمة الشركات العائلية في مصر]]. والمنشأة السعودية التي تستعد للإدراج في نمو أو السوق الرئيسية تحتاج عادة رئيسًا داخليًا يملك الخطة مع متخصصين بالإسناد المشترك. والمجموعة الكبيرة متعددة الكيانات ذات الحجم المستقر تميل إلى البناء الداخلي وإسناد أعمال التقنية والبيانات فقط.' },
      { h2: 'ما الذي يحدد تكلفة كل نموذج؟' },
      { p: 'لا توجد أتعاب منشورة موثوقة للمراجعة الداخلية في مصر أو السعودية، ولا نذكر أي أرقام هنا. تكلفة كل نموذج تحددها العوامل ذاتها؛ والفرق هل تدفعها رواتب أم أتعابًا.' },
      { ul: [
        'النطاق: عدد العمليات ومجالات المخاطر في الخطة السنوية، وعدد مرات تغطية كل منها.',
        'الانتشار: الكيانات والفروع والمخازن والدول، وعدد ما يحتاج زيارات ميدانية.',
        'المحتوى المتخصص: الضوابط العامة لتقنية المعلومات، وإعداد أنظمة تخطيط الموارد، والأمن السيبراني، والضرائب، وتحليل البيانات.',
        'المنهج: الاختبار بالعينات أو اختبار المجتمع كاملًا بتحليل البيانات؛ راجع مقال [[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع كاملًا مقابل العينات]].',
        'التقارير: تقارير ربع سنوية للجنة المراجعة، ومتابعة الملاحظات، والعروض أمام المجلس.',
        'نضج الضوابط: العمليات غير الموثقة تستغرق وقتًا أطول في أول مراجعة.'
      ] },
      { p: 'وللنموذج الداخلي أضف التوظيف والتدريب والشهادات والأدوات وتكلفة الشواغر. وللنموذج الخارجي أضف الوقت الداخلي اللازم لإدارة مقدم الخدمة والرد على طلباته. واطلب من أي مقدم خدمة أن يسعّر على خطة مكتوبة مبنية على المخاطر حتى تكون العروض قابلة للمقارنة.' },
      { h2: 'ما الذي يجب أن يبقى لدى الشركة أيًا كان النموذج؟' },
      { ul: [
        'ملكية ميثاق المراجعة الداخلية والخطة السنوية، باعتماد مجلس الإدارة أو لجنة المراجعة؛ وتجد نموذجًا في [[blog/audit-committee-charter-template/|نموذج ميثاق لجنة المراجعة]].',
        'شخص محدد يدير العلاقة ويتابع الملاحظات حتى إغلاقها.',
        'ملكية أوراق العمل والبيانات، منصوص عليها في العقد.',
        'ضمانات الاستقلال: لا يراجع مقدم الخدمة مجالات صممها أو يشغّلها لك.',
        'مسؤولية الإدارة عن تصميم الضوابط وتشغيلها؛ والمراجعة الداخلية تختبرها.'
      ] },
      { quote: 'يمكنك إسناد العمل الميداني للمراجعة الداخلية، لكنك لا تستطيع إسناد واجب المجلس في التصرف بناءً على ما تكشفه.' },
      { h2: 'كيف تنتقل من نموذج إلى آخر؟' },
      { ol: [
        'ابدأ بتقييم للمخاطر وخطة لثلاث سنوات أيًا كان النموذج؛ فالخطة تحدد المهارات التي تحتاجها.',
        'إن بدأت بالتعهيد الخارجي، فاشترط منهجية موثقة وأوراق عمل تملكها وخطة تسليم.',
        'عيّن رئيسًا داخليًا حين تستقر الخطة وتريد لجنة المراجعة نظيرًا دائمًا.',
        'أبقِ المجالات المتخصصة بالإسناد المشترك، وراجع المزيج كل سنة مع لجنة المراجعة.',
        'استخدم المتابعة المستمرة بين المراجعات، مثل [[blog/journal-entry-testing-checklist/|اختبار قيود اليومية]] و[[blog/segregation-of-duties-odoo/|فحوص الفصل بين المهام في {lat}Odoo{/lat}]]، حتى لا تنتظر الملاحظات الزيارة القادمة.'
      ] },
      { p: 'تنفذ {lat}MFT{/lat} [[services/internal-audit/|برامج المراجعة الداخلية]] بالنموذج الخارجي أو المشترك للشركات في مصر والسعودية، مع فحوص مستمرة على منصة {lat}SEG Audit{/lat} بين الزيارات الميدانية. ودورنا في السعودية دعم التدقيق الداخلي والجاهزية؛ أما آراء المراجعة النظامية فيوقعها مراجعون خارجيون مرخصون.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}. قواعد الحوكمة والقطاعات تتغير؛ فتأكد من النصوص السارية لهيئة السوق المالية والهيئة العامة للرقابة المالية والبورصة المصرية والجهة المنظمة لقطاعك قبل القرار.' }
    ],
    faq: [
      { q: 'هل يجوز تعهيد المراجعة الداخلية في الشركات المدرجة؟', a: 'المصادر المنشورة التي راجعناها تشترط على الشركات المدرجة وجود وحدة وخطة وتقرير للمراجعة الداخلية (السعودية) أو لجنة مراجعة تفحص خطط المراجعة الداخلية ونتائجها (مصر)، دون حظر عام للاستعانة بجهات خارجية. وقد تكون الجهات القطاعية أشد، فراجع قواعد قطاعك ووثّق القرار مع لجنة المراجعة.' },
      { q: 'ما المراجعة الداخلية المشتركة؟', a: 'نموذج تحتفظ فيه الشركة برئيس داخلي للمراجعة الداخلية يملك الخطة ويرفع تقاريره إلى لجنة المراجعة، وتستعين بجهة خارجية للمراجعات المتخصصة أو أعباء الذروة أو المواقع. ويجمع بين معرفة النشاط والمهارات المتخصصة والتحدي الخارجي.' },
      { q: 'كم تكلفة تعهيد المراجعة الداخلية؟', a: 'لا توجد أتعاب منشورة موثوقة في مصر أو السعودية. تعتمد التكلفة على نطاق الخطة المبنية على المخاطر، وعدد الكيانات والمواقع، والمحتوى المتخصص كالتقنية والأنظمة، ومنهج الاختبار، ودورية التقارير، ونضج الضوابط. اطلب العروض على الخطة المكتوبة ذاتها.' },
      { q: 'هل يمكن لمراجعنا الخارجي أن يتولى المراجعة الداخلية؟', a: 'قواعد الاستقلال تقيّد عمومًا قيام المراجع الخارجي بخدمات المراجعة الداخلية للعميل ذاته، خاصة في الشركات المدرجة والمنشآت ذات المصلحة العامة. استخدم جهة أخرى للمراجعة الداخلية، وراجع قواعد السلوك والتنظيم السارية.' },
      { q: 'متى تنتقل الشركة إلى فريق داخلي؟', a: 'حين تستقر الخطة المبنية على المخاطر، ويكفي حجم العمل لتشغيل فريق طوال السنة، وتريد لجنة المراجعة نظيرًا دائمًا. وكثير من الشركات يبقي المجالات المتخصصة بالإسناد المشترك حتى بعد هذا الانتقال.' }
    ],
    sources: [
      { label: 'معهد المراجعين الداخليين {lat}(The IIA){/lat}، الاحتفاء بدخول المعايير العالمية للمراجعة الداخلية حيز النفاذ (يناير {lat}2025{/lat})', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
      { label: 'منظمة التعاون الاقتصادي والتنمية {lat}(OECD){/lat}، دليل حوكمة الشركات {lat}2025{/lat}: السعودية', url: 'https://www.oecd.org/en/publications/oecd-corporate-governance-factbook-2025_4d9f40fc-en/saudi-arabia_0f313809-en.html' },
      { label: 'هيئة السوق المالية، مسودة تعديلات لائحة حوكمة الشركات (مواد المراجعة الداخلية)', url: 'https://cma.org.sa/RulesRegulations/Consulting/Documents/Draft_Amendments_to_the_Corporate_Governance_Regulations_en.pdf' },
      { label: '{lat}Baker McKenzie{/lat}، دليل الإدراج عبر الحدود: البورصة المصرية، حوكمة الشركات', url: 'https://resourcehub.bakermckenzie.com/en/resources/cross-border-listings-guide/europe-middle-east--africa/egyptian-exchange/topics/corporate-governance' },
      { label: '{lat}ECGI{/lat}، دليل حوكمة الشركات المصري ({lat}2011{/lat}، ترجمة إنجليزية {lat}2016{/lat})', url: 'https://ecgi.global/sites/default/files/codes/documents/code_egypt_2011_englishtranslation2016.pdf' }
    ]
  }
};
