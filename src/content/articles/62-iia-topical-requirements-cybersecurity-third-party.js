// 62. IIA Topical Requirements: Cybersecurity (effective February 2026) and Third-Party (effective September 2026)
module.exports = {
  en: {
    slug: 'iia-topical-requirements-cybersecurity-third-party',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page framed by two shields, one a padlock for cybersecurity and one a chain of linked boxes for third parties, each marked with three cyan bands for governance, risk management and controls.' },
    date: '2027-04-16',
    title: 'IIA Topical Requirements: what the Cybersecurity and Third-Party requirements mean for internal audit',
    metaTitle: 'IIA Topical Requirements: Cybersecurity, Third-Party',
    dek: 'The IIA now sets mandatory minimum baselines for auditing specific risk topics. The Cybersecurity requirement took effect in February 2026 and the Third-Party requirement in September 2026. Here is what they require, when they apply, and how a small internal audit function can conform.',
    description: 'IIA Topical Requirements: Cybersecurity (effective February 2026) and Third-Party (September 2026), applicability, documentation and a practical plan.',
    keywords: [
      'IIA topical requirements',
      'IIA cybersecurity topical requirement',
      'IIA third-party topical requirement',
      'internal audit cybersecurity',
      'third-party risk internal audit',
      'Global Internal Audit Standards topical requirements'
    ],
    about: ['The Institute of Internal Auditors (IIA)', 'International Professional Practices Framework (IPPF)', 'Cybersecurity Topical Requirement', 'Third-Party Topical Requirement', 'Global Internal Audit Standards'],
    answer: 'Topical Requirements are a mandatory part of the IIA’s International Professional Practices Framework that set a minimum baseline for assessing governance, risk management and control processes in a specific risk area. The Cybersecurity requirement became effective in February 2026 and the Third-Party requirement on 15 September 2026. They apply to assurance work on the topic, and each requirement’s applicability must be assessed and documented.',
    takeaways: [
      'Topical Requirements are mandatory elements of the IIA’s IPPF and set a minimum baseline for auditing governance, risk management and controls in a specific risk area.',
      'According to the IIA, the Cybersecurity Topical Requirement was issued on 5 February 2025 and became effective on 5 February 2026; the Third-Party requirement was issued on 15 September 2025 and became effective on 15 September 2026.',
      'They apply when internal audit provides assurance on the topic, as determined by its risk assessment; for advisory work they are recommended, not required.',
      'Evidence that each requirement was assessed for applicability must be retained, with a rationale for any requirement excluded.',
      'External quality assessments after the effective dates can examine conformance, so the documentation matters as much as the testing.'
    ],
    body: [
      { p: 'For years, internal auditors had principles-based standards and a large body of recommended guidance, but no mandatory minimum for auditing specific risks. The IIA’s Topical Requirements change that. They set a baseline for what an internal audit engagement on a given topic must cover, starting with cybersecurity and third-party risk. This article explains what Topical Requirements are, what the two current requirements cover, when they apply, and a practical plan for internal audit functions in Egypt and Saudi Arabia, as of 8 December 2026.' },
      { p: 'If you are new to the function itself, [[blog/what-is-internal-audit/|what internal audit is]] and [[blog/why-internal-audit-matters/|why it matters]] give the background.' },
      { h2: 'What are IIA Topical Requirements?' },
      { p: 'The IIA describes Topical Requirements as a mandatory component of its International Professional Practices Framework (IPPF), alongside the Global Internal Audit Standards. Each sets a minimum baseline for assessing the governance, risk management and control processes of a defined risk area. They are a baseline, not a ceiling: the IIA notes that an organisation’s risk profile may require internal auditors to consider further aspects of the topic.' },
      { p: 'Applicability is risk-based. According to the IIA, internal auditors must apply a Topical Requirement when providing assurance services on the topic, as determined by the internal audit function’s risk assessment, and it is recommended but not required for advisory services. A topic having a Topical Requirement does not make it a significant risk for every organisation; but if the topic is in an assurance engagement, the requirement applies, including for engagements added to the plan during the year.' },
      { table: {
        caption: 'IIA Topical Requirements: status as of 8 December 2026',
        head: ['Topical Requirement', 'Issued', 'Effective', 'Source'],
        rows: [
          ['Cybersecurity', '5 February 2025', '5 February 2026', 'IIA Cybersecurity Topical Requirement page'],
          ['Third-Party', '15 September 2025', '15 September 2026', 'IIA Third-Party Topical Requirement page; PwC'],
          ['Organizational Behavior', 'Reported as issued', 'Reported as 15 December 2026', 'Plante Moran and KPMG commentary; confirm on theiia.org']
        ]
      } },
      { p: 'One IIA resource page gives 6 February 2026 for the Cybersecurity effective date, while the requirement’s own page gives 5 February 2026; the difference does not change anything in practice for work performed now.' },
      { h2: 'What does the Cybersecurity Topical Requirement cover?' },
      { p: 'The requirement is organised around three areas, consistent with all Topical Requirements: governance, risk management and controls. The IIA’s user guide describes them as follows, and maps the requirements to established frameworks such as NIST and COBIT.' },
      { table: {
        caption: 'Cybersecurity Topical Requirement: the three areas',
        head: ['Area', 'What internal audit assesses', 'Examples of evidence'],
        rows: [
          ['Governance', 'Cybersecurity objectives, strategies, policies and procedures that support organisational goals, and their oversight', 'Approved policy, roles and responsibilities, board or committee reporting'],
          ['Risk management', 'Processes to identify, analyse, manage and monitor cyber threats, including escalation of cyber risks', 'Cyber risk register, assessments, escalation records, incident reporting'],
          ['Controls', 'Management-established controls, evaluated periodically, to mitigate cyber risk, including configuration, end-user device administration, encryption, patching and user access management', 'Configuration baselines, patch reports, access reviews, encryption settings']
        ]
      } },
      { p: 'For finance-led internal audit functions, user access management is the natural entry point, because it connects cybersecurity to the financial system. Who can access the ERP, with which rights, how access is approved and removed, and whether rights are reviewed are questions internal audit already asks; [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] shows how this looks in practice. The data protection side is in [[blog/ai-financial-data-privacy-egypt-saudi/|financial data privacy in Egypt and Saudi Arabia]].' },
      { h2: 'What does the Third-Party Topical Requirement cover?' },
      { p: 'The Third-Party requirement applies the same three areas to the organisation’s relationships with external parties that provide goods or services. Commentary from PwC and the IIA describes it along the third-party life cycle: selection, contracting, onboarding, ongoing monitoring and offboarding. The definition of third party is broad and, in the commentary, extends to subcontractors of third parties, sometimes called fourth parties.' },
      { ul: [
        'Governance: roles and responsibilities for third-party risk, policies, and risk-ranking of third parties by criticality.',
        'Selection and due diligence: whether the decision to use a third party is justified and due diligence is proportionate to criticality.',
        'Contracting: whether contracts cover the risks, including security, data, service levels and the right to audit.',
        'Onboarding and inventory: whether a complete, risk-tiered inventory of third parties exists and new ones meet security and compliance requirements.',
        'Monitoring: whether performance and risk are monitored, including assurance reports such as SOC reports where relevant, and whether issues are corrected.',
        'Offboarding: whether access is revoked and data returned or destroyed as rigorously as at onboarding.'
      ] },
      { p: 'Many companies in the region rely on third parties for critical finance processes: cloud ERP hosting, payroll providers, e-invoicing integrators, outsourced logistics. Internal audit work on these relationships often finds the same gaps: no complete list of third parties, contracts without security terms, and access that stays open after the relationship ends.' },
      { quote: 'A Topical Requirement does not tell you that a risk matters to your organisation. It tells you what “covered” means once you decide it does.' },
      { h2: 'What must internal audit document?' },
      { p: 'Documentation is where conformance is demonstrated. The IIA states that evidence that each requirement in a Topical Requirement was assessed for applicability must be retained, including a rationale explaining the exclusion of any requirement. Exclusions may be warranted, for example for sector-specific reasons, but they must be explained. Commentators such as Plante Moran note that external quality assessments carried out after the effective dates can assess whether the internal audit function conformed to applicable Topical Requirements.' },
      { ol: [
        'Record in the annual risk assessment whether cybersecurity and third-party risk are in the assurance plan, and why.',
        'For each engagement that covers the topic, complete an applicability assessment against every requirement, using the IIA’s tools where helpful.',
        'Document the rationale for any requirement excluded from the engagement.',
        'Map the work performed and the evidence obtained to each applicable requirement.',
        'Report conclusions on governance, risk management and controls separately, so gaps are clear to the audit committee.'
      ] },
      { h2: 'How can a small internal audit function conform?' },
      { p: 'Small functions, including outsourced ones, often lack deep cybersecurity expertise. The requirements are a baseline for what is covered, not a demand that every internal auditor become a security engineer. A practical approach combines finance-led testing with specialist support where needed.' },
      { table: {
        caption: 'A practical conformance plan for a small internal audit function',
        head: ['Step', 'Cybersecurity', 'Third-Party'],
        rows: [
          ['1. Risk assessment', 'Decide whether a cyber assurance engagement is in the plan this year', 'Identify critical third parties supporting finance and operations'],
          ['2. Scope', 'Start with governance, ERP user access, patching and backups', 'Start with the inventory, contracts and access of critical third parties'],
          ['3. Applicability', 'Assess each requirement; document exclusions', 'Assess each requirement; document exclusions'],
          ['4. Expertise', 'Use a security specialist for technical controls such as configuration and encryption', 'Use procurement and legal input for contract review'],
          ['5. Evidence', 'Policies, access reviews, patch reports, incident logs', 'Inventory, due diligence files, contracts, SOC reports, offboarding records'],
          ['6. Reporting', 'Separate conclusions on governance, risk management and controls', 'Separate conclusions by life-cycle stage and criticality']
        ]
      } },
      { p: 'Risk-based planning is the step that makes this manageable. [[blog/ai-internal-audit-risk-assessment-planning/|AI-assisted internal audit risk assessment and planning]] shows how to build the plan, and [[blog/auditing-ai-systems-governance-frameworks/|auditing AI systems and governance frameworks]] covers a related emerging topic.' },
      { h2: 'Do Topical Requirements affect the external auditor?' },
      { p: 'No. Topical Requirements are part of the IIA framework for internal auditors. External auditors follow auditing standards such as the ISAs. The two meet where the external auditor considers IT general controls or uses internal audit’s work, but the obligations are separate; the distinction is in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT provides internal audit support to companies in Egypt and Saudi Arabia, including outsourced and co-sourced engagements. For Topical Requirements we help with the applicability assessments, finance-led testing of ERP access and third-party controls, and the documentation that shows conformance, bringing in specialists for technical security testing where the engagement needs it. The SEG platform reads Odoo read-only and includes access and segregation checks, which supports the user access part of a cybersecurity engagement.' }
    ],
    faq: [
      { q: 'Are IIA Topical Requirements mandatory?', a: 'Yes, for internal auditors who follow the IIA’s framework, when they provide assurance on the topic. The IIA describes them as a mandatory component of the IPPF. For advisory work they are recommended but not required.' },
      { q: 'When did the Cybersecurity Topical Requirement take effect?', a: 'According to the IIA’s Cybersecurity Topical Requirement page, it was issued on 5 February 2025 and became effective on 5 February 2026. One IIA resource page gives 6 February 2026.' },
      { q: 'When did the Third-Party Topical Requirement take effect?', a: 'According to the IIA, it was issued on 15 September 2025 and became effective on 15 September 2026.' },
      { q: 'Do we have to audit cybersecurity every year?', a: 'No. Whether cybersecurity is in the assurance plan is decided by the internal audit function’s risk assessment. When an assurance engagement covers the topic, the Topical Requirement applies.' },
      { q: 'Can we exclude some requirements?', a: 'Yes, where justified, for example for sector-specific reasons. The IIA requires evidence that each requirement was assessed for applicability, with a rationale for any exclusion.' }
    ],
    sources: [
      { label: 'The IIA, Cybersecurity Topical Requirement (issued 5 February 2025, effective 5 February 2026)', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/cybersecurity' },
      { label: 'The IIA, Third-Party Topical Requirement (issued 15 September 2025, effective 15 September 2026)', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/third-party' },
      { label: 'The IIA, What are Topical Requirements?', url: 'https://www.theiia.org/en/standards/topical-requirements/' },
      { label: 'The IIA, Cybersecurity Topical Requirement user guide', url: 'https://internalauditor.theiia.org/globalassets/site/standards/topical-requirements/cybersecurity/cybersecurity_tr_user_guide.pdf' },
      { label: 'The IIA, Cybersecurity Topical Requirement: questions and answers', url: 'https://www.theiia.org/globalassets/site/standards/topical-requirements/cybersecurity/cybersecurity-topical-requirement-questions-and-answers.pdf' },
      { label: 'PwC Ireland, Key insights on the IIA’s Third-Party Topical Requirement', url: 'https://www.pwc.ie/services/audit-assurance/insights/iia-third-party-topical-requirement-key-insights.html' },
      { label: 'Plante Moran, The IIA’s Topical Requirements: a new baseline (October 2026)', url: 'https://www.plantemoran.com/explore-our-thinking/insight/2026/10/iias-topical-requirements-new-baseline' }
    ]
  },
  ar: {
    slug: 'iia-topical-requirements-cybersecurity-third-party',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء يحيط بها درعان، أحدهما قفل للأمن السيبراني والآخر سلسلة صناديق مترابطة للأطراف الخارجية، وعلى كل منهما ثلاثة أشرطة سماوية للحوكمة وإدارة المخاطر والضوابط.' },
    date: '2027-04-16',
    title: 'المتطلبات الموضوعية لمعهد المراجعين الداخليين: ماذا يعني متطلبا الأمن السيبراني والأطراف الخارجية للمراجعة الداخلية',
    metaTitle: 'متطلبات {lat}IIA{/lat} الموضوعية: الأمن السيبراني والأطراف الخارجية',
    dek: 'أصبح معهد المراجعين الداخليين يضع حدًا أدنى إلزاميًا لمراجعة موضوعات خطر محددة. سرى متطلب الأمن السيبراني في فبراير {lat}2026{/lat} ومتطلب الأطراف الخارجية في سبتمبر {lat}2026{/lat}. إليك ما يشترطانه، ومتى ينطبقان، وكيف تلتزم بهما وظيفة مراجعة داخلية صغيرة.',
    description: 'المتطلبات الموضوعية لمعهد المراجعين الداخليين: الأمن السيبراني (فبراير {lat}2026{/lat}) والأطراف الخارجية (سبتمبر {lat}2026{/lat})، والانطباق، والتوثيق، وخطة عملية.',
    keywords: [
      'المتطلبات الموضوعية معهد المراجعين الداخليين',
      'متطلب الأمن السيبراني للمراجعة الداخلية',
      'متطلب الأطراف الخارجية IIA',
      'التدقيق الداخلي والأمن السيبراني',
      'مخاطر الأطراف الخارجية',
      'المعايير العالمية للمراجعة الداخلية'
    ],
    about: ['معهد المراجعين الداخليين {lat}(IIA){/lat}', 'الإطار الدولي للممارسات المهنية {lat}(IPPF){/lat}', 'المتطلب الموضوعي للأمن السيبراني', 'المتطلب الموضوعي للأطراف الخارجية', 'المعايير العالمية للمراجعة الداخلية'],
    answer: 'المتطلبات الموضوعية جزء إلزامي من الإطار الدولي للممارسات المهنية الصادر عن معهد المراجعين الداخليين، تضع حدًا أدنى لتقييم الحوكمة وإدارة المخاطر وعمليات الرقابة في مجال خطر محدد. سرى متطلب الأمن السيبراني في فبراير {lat}2026{/lat}، ومتطلب الأطراف الخارجية في {lat}15{/lat} سبتمبر {lat}2026{/lat}. وهي تنطبق على أعمال التأكيد في الموضوع، ويجب تقييم انطباق كل متطلب وتوثيقه.',
    takeaways: [
      'المتطلبات الموضوعية عناصر إلزامية في الإطار الدولي للممارسات المهنية، تضع حدًا أدنى لمراجعة الحوكمة وإدارة المخاطر والضوابط في مجال خطر محدد.',
      'وفق المعهد، صدر متطلب الأمن السيبراني في {lat}5{/lat} فبراير {lat}2025{/lat} وسرى في {lat}5{/lat} فبراير {lat}2026{/lat}، وصدر متطلب الأطراف الخارجية في {lat}15{/lat} سبتمبر {lat}2025{/lat} وسرى في {lat}15{/lat} سبتمبر {lat}2026{/lat}.',
      'تنطبق حين تقدم المراجعة الداخلية تأكيدًا في الموضوع وفق تقييمها للمخاطر، وهي موصى بها لا ملزمة في الأعمال الاستشارية.',
      'يجب الاحتفاظ بدليل على تقييم انطباق كل متطلب، مع مبرر لأي متطلب مستبعد.',
      'يجوز لتقييمات الجودة الخارجية بعد تواريخ السريان فحص الالتزام، فالتوثيق لا يقل أهمية عن الاختبار.'
    ],
    body: [
      { p: 'ظل المراجعون الداخليون سنوات يعملون بمعايير قائمة على المبادئ وكم كبير من الإرشادات الموصى بها، دون حد أدنى إلزامي لمراجعة مخاطر بعينها. والمتطلبات الموضوعية الصادرة عن معهد المراجعين الداخليين تغير ذلك؛ فهي تحدد ما يجب أن تغطيه مهمة المراجعة الداخلية في موضوع معين، بدءًا بالأمن السيبراني ومخاطر الأطراف الخارجية. يشرح هذا المقال ماهية المتطلبات الموضوعية، وما يغطيه المتطلبان الحاليان، ومتى ينطبقان، وخطة عملية لوظائف المراجعة الداخلية في مصر والسعودية، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'وإن كانت الوظيفة نفسها جديدة عليك، فمقالا [[blog/what-is-internal-audit/|ما المراجعة الداخلية]] و[[blog/why-internal-audit-matters/|لماذا تهم المراجعة الداخلية]] يقدمان الخلفية.' },
      { h2: 'ما المتطلبات الموضوعية لمعهد المراجعين الداخليين؟' },
      { p: 'يصف المعهد المتطلبات الموضوعية بأنها مكون إلزامي من الإطار الدولي للممارسات المهنية، إلى جانب المعايير العالمية للمراجعة الداخلية. ويضع كل منها حدًا أدنى لتقييم عمليات الحوكمة وإدارة المخاطر والرقابة في مجال خطر محدد. وهي حد أدنى لا سقف؛ إذ يشير المعهد إلى أن ملف مخاطر المنظمة قد يتطلب من المراجعين النظر في جوانب إضافية من الموضوع.' },
      { p: 'والانطباق قائم على المخاطر. فوفق المعهد، يجب على المراجعين تطبيق المتطلب الموضوعي عند تقديم خدمات التأكيد في الموضوع، بحسب تقييم وظيفة المراجعة الداخلية للمخاطر، وهو موصى به لا ملزم في الخدمات الاستشارية. ووجود متطلب موضوعي لموضوع ما لا يجعله خطرًا جوهريًا لكل منظمة؛ لكن إن دخل الموضوع في مهمة تأكيد انطبق المتطلب، ومن ذلك المهام المضافة إلى الخطة خلال السنة.' },
      { table: {
        caption: 'المتطلبات الموضوعية لمعهد المراجعين الداخليين: الحالة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}',
        head: ['المتطلب الموضوعي', 'الإصدار', 'السريان', 'المصدر'],
        rows: [
          ['الأمن السيبراني', '{lat}5{/lat} فبراير {lat}2025{/lat}', '{lat}5{/lat} فبراير {lat}2026{/lat}', 'صفحة المتطلب على موقع المعهد'],
          ['الأطراف الخارجية', '{lat}15{/lat} سبتمبر {lat}2025{/lat}', '{lat}15{/lat} سبتمبر {lat}2026{/lat}', 'صفحة المتطلب على موقع المعهد؛ {lat}PwC{/lat}'],
          ['السلوك التنظيمي', 'أُفيد بصدوره', 'أُفيد بأنه {lat}15{/lat} ديسمبر {lat}2026{/lat}', 'تعليقات {lat}Plante Moran{/lat} و{lat}KPMG{/lat}؛ يُتحقق منه على موقع المعهد']
        ]
      } },
      { p: 'وتذكر إحدى صفحات موارد المعهد تاريخ {lat}6{/lat} فبراير {lat}2026{/lat} لسريان متطلب الأمن السيبراني، بينما تذكر صفحة المتطلب نفسه {lat}5{/lat} فبراير {lat}2026{/lat}؛ ولا يغير هذا الفرق شيئًا عمليًا في الأعمال المنفذة الآن.' },
      { h2: 'ماذا يغطي متطلب الأمن السيبراني؟' },
      { p: 'ينتظم المتطلب حول ثلاثة مجالات، كسائر المتطلبات الموضوعية: الحوكمة، وإدارة المخاطر، والضوابط. ويصفها دليل المستخدم الصادر عن المعهد على النحو التالي، ويربط المتطلبات بأطر معروفة مثل {lat}NIST{/lat} و{lat}COBIT{/lat}.' },
      { table: {
        caption: 'متطلب الأمن السيبراني: المجالات الثلاثة',
        head: ['المجال', 'ما تقيّمه المراجعة الداخلية', 'أمثلة على الأدلة'],
        rows: [
          ['الحوكمة', 'أهداف الأمن السيبراني واستراتيجياته وسياساته وإجراءاته الداعمة لأهداف المنظمة، والإشراف عليها', 'سياسة معتمدة، وأدوار ومسؤوليات، وتقارير إلى المجلس أو اللجنة'],
          ['إدارة المخاطر', 'عمليات تحديد التهديدات السيبرانية وتحليلها وإدارتها ومراقبتها، بما في ذلك تصعيد المخاطر', 'سجل المخاطر السيبرانية، والتقييمات، وسجلات التصعيد، وتقارير الحوادث'],
          ['الضوابط', 'ضوابط تضعها الإدارة وتُقيّم دوريًا للحد من الخطر السيبراني، منها الإعدادات وإدارة أجهزة المستخدمين والتشفير والتحديثات الأمنية وإدارة صلاحيات المستخدمين', 'معايير الإعدادات، وتقارير التحديثات، ومراجعات الصلاحيات، وإعدادات التشفير']
        ]
      } },
      { p: 'وبالنسبة لوظائف المراجعة الداخلية ذات الخلفية المالية، فإن إدارة صلاحيات المستخدمين هي المدخل الطبيعي، لأنها تربط الأمن السيبراني بالنظام المالي: من يصل إلى نظام تخطيط الموارد، وبأي صلاحيات، وكيف يُعتمد الوصول ويُلغى، وهل تُراجع الصلاحيات. وهي أسئلة تطرحها المراجعة الداخلية أصلًا، ويبين مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]] كيف يبدو ذلك عمليًا. وجانب حماية البيانات في [[blog/ai-financial-data-privacy-egypt-saudi/|خصوصية البيانات المالية في مصر والسعودية]].' },
      { h2: 'ماذا يغطي متطلب الأطراف الخارجية؟' },
      { p: 'يطبق متطلب الأطراف الخارجية المجالات الثلاثة نفسها على علاقات المنظمة بالجهات الخارجية التي تقدم السلع أو الخدمات. وتصفه تعليقات {lat}PwC{/lat} والمعهد على امتداد دورة حياة العلاقة: الاختيار، والتعاقد، والإدماج، والمراقبة المستمرة، وإنهاء العلاقة. وتعريف الطرف الخارجي واسع، ويمتد في التعليقات إلى المتعاقدين من الباطن مع الأطراف الخارجية، الذين يُسمون أحيانًا الأطراف الرابعة.' },
      { ul: [
        'الحوكمة: أدوار ومسؤوليات مخاطر الأطراف الخارجية، والسياسات، وتصنيف الأطراف بحسب أهميتها الحرجة.',
        'الاختيار والعناية الواجبة: هل قرار الاستعانة بطرف خارجي مبرر، وهل العناية الواجبة متناسبة مع أهميته.',
        'التعاقد: هل تغطي العقود المخاطر، ومنها الأمن والبيانات ومستويات الخدمة وحق المراجعة.',
        'الإدماج والحصر: هل توجد قائمة كاملة مصنفة بحسب الخطر للأطراف الخارجية، وهل يستوفي الجدد متطلبات الأمن والالتزام.',
        'المراقبة: هل يُراقب الأداء والخطر، بما في ذلك تقارير التأكيد مثل تقارير {lat}SOC{/lat} حيث يلزم، وهل تُصحح المشكلات.',
        'إنهاء العلاقة: هل تُلغى الصلاحيات وتُعاد البيانات أو تُتلف بالصرامة نفسها التي طُبقت عند الإدماج.'
      ] },
      { p: 'وكثير من الشركات في المنطقة تعتمد على أطراف خارجية في دورات مالية حرجة: استضافة نظام تخطيط الموارد سحابيًا، ومقدمي خدمات الرواتب، ومزودي الربط مع منظومات الفوترة الإلكترونية، والخدمات اللوجستية المُسندة. وكثيرًا ما تجد المراجعة الداخلية في هذه العلاقات الثغرات نفسها: لا قائمة كاملة بالأطراف الخارجية، وعقود بلا شروط أمنية، وصلاحيات تبقى مفتوحة بعد انتهاء العلاقة.' },
      { quote: 'المتطلب الموضوعي لا يخبرك بأن الخطر يهم منظمتك، بل يخبرك بما تعنيه «التغطية» حين تقرر أنه يهمها.' },
      { h2: 'ما الذي يجب أن توثقه المراجعة الداخلية؟' },
      { p: 'التوثيق هو موضع إثبات الالتزام. ينص المعهد على وجوب الاحتفاظ بدليل على تقييم انطباق كل متطلب من متطلبات المتطلب الموضوعي، بما في ذلك مبرر استبعاد أي متطلب. وقد يكون الاستبعاد مبررًا، لاعتبارات قطاعية مثلًا، لكن يجب تفسيره. ويشير معلقون مثل {lat}Plante Moran{/lat} إلى أن تقييمات الجودة الخارجية المنفذة بعد تواريخ السريان يجوز أن تقيّم التزام وظيفة المراجعة الداخلية بالمتطلبات الموضوعية المنطبقة.' },
      { ol: [
        'سجل في تقييم المخاطر السنوي هل يدخل الأمن السيبراني ومخاطر الأطراف الخارجية في خطة التأكيد، ولماذا.',
        'لكل مهمة تغطي الموضوع، أكمل تقييم انطباق مقابل كل متطلب، مستعينًا بأدوات المعهد عند الحاجة.',
        'وثق مبرر أي متطلب مستبعد من المهمة.',
        'اربط العمل المنفذ والأدلة التي حصلت عليها بكل متطلب منطبق.',
        'ارفع استنتاجات مستقلة عن الحوكمة وإدارة المخاطر والضوابط، حتى تتضح الثغرات للجنة المراجعة.'
      ] },
      { h2: 'كيف تلتزم وظيفة مراجعة داخلية صغيرة؟' },
      { p: 'كثيرًا ما تفتقر الوظائف الصغيرة، ومنها المُسندة إلى جهات خارجية، إلى خبرة عميقة في الأمن السيبراني. والمتطلبات حد أدنى لما يُغطى، لا مطالبة بأن يصبح كل مراجع داخلي مهندس أمن. والنهج العملي يجمع بين الاختبار ذي الخلفية المالية والاستعانة بالمتخصصين عند الحاجة.' },
      { table: {
        caption: 'خطة التزام عملية لوظيفة مراجعة داخلية صغيرة',
        head: ['الخطوة', 'الأمن السيبراني', 'الأطراف الخارجية'],
        rows: [
          ['{lat}1{/lat}. تقييم المخاطر', 'قرر هل تدخل مهمة تأكيد سيبرانية في خطة هذا العام', 'حدد الأطراف الخارجية الحرجة الداعمة للمالية والعمليات'],
          ['{lat}2{/lat}. النطاق', 'ابدأ بالحوكمة وصلاحيات نظام تخطيط الموارد والتحديثات والنسخ الاحتياطي', 'ابدأ بالقائمة والعقود وصلاحيات الأطراف الحرجة'],
          ['{lat}3{/lat}. الانطباق', 'قيّم كل متطلب ووثق الاستبعادات', 'قيّم كل متطلب ووثق الاستبعادات'],
          ['{lat}4{/lat}. الخبرة', 'استعن بمتخصص أمن للضوابط الفنية كالإعدادات والتشفير', 'استعن بالمشتريات والشؤون القانونية لمراجعة العقود'],
          ['{lat}5{/lat}. الأدلة', 'السياسات، ومراجعات الصلاحيات، وتقارير التحديثات، وسجلات الحوادث', 'القائمة، وملفات العناية الواجبة، والعقود، وتقارير {lat}SOC{/lat}، وسجلات إنهاء العلاقة'],
          ['{lat}6{/lat}. التقارير', 'استنتاجات مستقلة عن الحوكمة وإدارة المخاطر والضوابط', 'استنتاجات بحسب مرحلة دورة الحياة والأهمية الحرجة']
        ]
      } },
      { p: 'والتخطيط القائم على المخاطر هو الخطوة التي تجعل ذلك ممكنًا. يبين مقال [[blog/ai-internal-audit-risk-assessment-planning/|تقييم مخاطر المراجعة الداخلية وتخطيطها بالذكاء الاصطناعي]] كيف تُبنى الخطة، ويتناول مقال [[blog/auditing-ai-systems-governance-frameworks/|مراجعة أنظمة الذكاء الاصطناعي وأطر حوكمتها]] موضوعًا ناشئًا قريبًا.' },
      { h2: 'هل تؤثر المتطلبات الموضوعية في المراجع الخارجي؟' },
      { p: 'لا. المتطلبات الموضوعية جزء من إطار المعهد للمراجعين الداخليين، أما المراجعون الخارجيون فيتبعون معايير المراجعة كالمعايير الدولية. ويلتقي الطرفان حين ينظر المراجع الخارجي في الضوابط العامة لتقنية المعلومات أو يستخدم عمل المراجعة الداخلية، لكن الالتزامات منفصلة؛ والفرق في [[blog/internal-audit-vs-external-audit/|المراجعة الداخلية والمراجعة الخارجية]].' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تقدم {lat}MFT{/lat} دعم المراجعة الداخلية (التدقيق الداخلي) للشركات في مصر والسعودية، ومنه المهام المُسندة كليًا أو جزئيًا. وفي المتطلبات الموضوعية نساعد في تقييمات الانطباق، والاختبار ذي الخلفية المالية لصلاحيات نظام تخطيط الموارد وضوابط الأطراف الخارجية، والتوثيق الذي يثبت الالتزام، مع الاستعانة بمتخصصين لاختبارات الأمن الفنية حين تتطلبها المهمة. وتقرأ منصة {lat}SEG{/lat} نظام {lat}Odoo{/lat} للقراءة فقط وتتضمن فحوص الصلاحيات والفصل بين المهام، وهذا يدعم جزء صلاحيات المستخدمين في مهمة الأمن السيبراني.' }
    ],
    faq: [
      { q: 'هل المتطلبات الموضوعية لمعهد المراجعين الداخليين إلزامية؟', a: 'نعم، للمراجعين الداخليين الذين يتبعون إطار المعهد، حين يقدمون تأكيدًا في الموضوع. ويصفها المعهد بأنها مكون إلزامي من الإطار الدولي للممارسات المهنية، وهي موصى بها لا ملزمة في الأعمال الاستشارية.' },
      { q: 'متى سرى متطلب الأمن السيبراني؟', a: 'وفق صفحة المتطلب على موقع المعهد، صدر في {lat}5{/lat} فبراير {lat}2025{/lat} وسرى في {lat}5{/lat} فبراير {lat}2026{/lat}، وتذكر إحدى صفحات موارد المعهد {lat}6{/lat} فبراير {lat}2026{/lat}.' },
      { q: 'متى سرى متطلب الأطراف الخارجية؟', a: 'وفق المعهد، صدر في {lat}15{/lat} سبتمبر {lat}2025{/lat} وسرى في {lat}15{/lat} سبتمبر {lat}2026{/lat}.' },
      { q: 'هل يجب مراجعة الأمن السيبراني كل عام؟', a: 'لا. يحدد تقييم وظيفة المراجعة الداخلية للمخاطر هل يدخل الأمن السيبراني في خطة التأكيد. وحين تغطي مهمة تأكيد الموضوع، ينطبق المتطلب الموضوعي.' },
      { q: 'هل يمكن استبعاد بعض المتطلبات؟', a: 'نعم، حين يكون الاستبعاد مبررًا، لاعتبارات قطاعية مثلًا. ويشترط المعهد دليلًا على تقييم انطباق كل متطلب، مع مبرر لأي استبعاد.' }
    ],
    sources: [
      { label: 'معهد المراجعين الداخليين، المتطلب الموضوعي للأمن السيبراني (صدر {lat}5{/lat} فبراير {lat}2025{/lat}، وسرى {lat}5{/lat} فبراير {lat}2026{/lat})', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/cybersecurity' },
      { label: 'معهد المراجعين الداخليين، المتطلب الموضوعي للأطراف الخارجية (صدر {lat}15{/lat} سبتمبر {lat}2025{/lat}، وسرى {lat}15{/lat} سبتمبر {lat}2026{/lat})', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/third-party' },
      { label: 'معهد المراجعين الداخليين، ما المتطلبات الموضوعية؟', url: 'https://www.theiia.org/en/standards/topical-requirements/' },
      { label: 'معهد المراجعين الداخليين، دليل المستخدم للمتطلب الموضوعي للأمن السيبراني', url: 'https://internalauditor.theiia.org/globalassets/site/standards/topical-requirements/cybersecurity/cybersecurity_tr_user_guide.pdf' },
      { label: 'معهد المراجعين الداخليين، أسئلة وأجوبة عن المتطلب الموضوعي للأمن السيبراني', url: 'https://www.theiia.org/globalassets/site/standards/topical-requirements/cybersecurity/cybersecurity-topical-requirement-questions-and-answers.pdf' },
      { label: '{lat}PwC{/lat} أيرلندا، أبرز ما في المتطلب الموضوعي للأطراف الخارجية', url: 'https://www.pwc.ie/services/audit-assurance/insights/iia-third-party-topical-requirement-key-insights.html' },
      { label: '{lat}Plante Moran{/lat}، المتطلبات الموضوعية لمعهد المراجعين الداخليين: حد أدنى جديد (أكتوبر {lat}2026{/lat})', url: 'https://www.plantemoran.com/explore-our-thinking/insight/2026/10/iias-topical-requirements-new-baseline' }
    ]
  }
};
