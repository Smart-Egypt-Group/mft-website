// 73. Claude for finance and accounting teams: practical uses, human approval, and what it must not do
module.exports = {
  en: {
    slug: 'claude-for-finance-teams',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a prompt card built from five stacked blocks beside a checked answer card, the constraints block highlighted in cyan.' },
    date: '2026-06-23',
    updated: '2026-12-09',
    title: 'Claude for finance teams: practical uses in accounting, with a person approving',
    metaTitle: 'Claude for Finance Teams: Practical Uses and Limits',
    dek: 'Claude can draft the commentary, the policy and the audit request list in minutes. It cannot own the numbers or the decision. Here is how finance and accounting teams use it well, and where to draw the line.',
    description: 'How finance and accounting teams can use Claude: reconciliation commentary, variance explanations, policies, audit prep, with human approval and clear limits.',
    keywords: [
      'Claude for finance teams',
      'Claude for accounting',
      'how accountants can use Claude',
      'AI for variance analysis commentary',
      'Claude Team plan for finance',
      'AI audit preparation',
      'generative AI in finance controls'
    ],
    about: ['Claude (Anthropic)', 'Generative AI in accounting', 'Finance function', 'Internal controls', 'Human review of AI output'],
    answer: 'Claude for finance teams works best as a drafting and checking assistant: it writes first drafts of reconciliation commentary, variance explanations, policies and audit request lists, and checks that figures tie across documents. A person must review every output against the ledger and approve it. Claude should not post entries, approve payments, set tax positions or be the only source of a number.',
    takeaways: [
      'Use Claude for language and structure around numbers you already have: commentary, policies, memos, checklists and request lists.',
      'Every output is a draft until a named person checks it against the ledger and source documents and approves it.',
      'As of 9 December 2026, Anthropic’s pricing page lists the Team plan for 2 to 150 members, with single sign-on, admin controls and no model training on your content by default.',
      'Anthropic’s Commercial Terms state that Anthropic may not train models on customer content; consumer plans are governed by separate Consumer Terms with their own data settings.',
      'Keep Claude out of the approval chain: no posting, no payment release, no sign-off on tax or audit conclusions.'
    ],
    body: [
      { p: 'Finance teams in Egypt and Saudi Arabia spend a large part of every month writing about numbers: explaining variances, commenting on reconciliations, answering auditors, drafting procedures. That writing is where a tool like Claude, Anthropic’s AI assistant, saves the most time. It is also where the risks are easiest to see, because a well-written paragraph can carry a wrong number as confidently as a right one.' },
      { p: 'This guide covers practical uses for accounting and finance teams, the review step that must follow every use, and what Claude must not do. Product details are taken from Anthropic’s own published pages as of 9 December 2026; plans and features change, so check them before you buy. For ready prompts, see our [[blog/ai-prompts-for-accountants-auditors/|AI prompts for accountants and auditors]].' },
      { h2: 'What can Claude do for a finance team?' },
      { p: 'Claude reads and writes text, works with uploaded files such as spreadsheets, PDFs and documents, and on its business plans can connect to work tools. Anthropic’s financial services page says Claude for Microsoft 365 runs inside Excel, PowerPoint, Word and Outlook, and that Claude can link figures and claims back to the underlying data and documents so teams can verify work before they act. The same page puts the division of labour plainly: Claude does the assembly, and the professional keeps control of the judgment calls.' },
      { p: 'Anthropic has also described how its own finance team uses Claude: drafting first-pass variance commentary that a person edits, checking that numbers in a board deck tie to one source, and in accounting, drafting commentary on general ledger to sub-ledger and bank reconciliations. These are the same tasks most finance teams can start with.' },
      { h2: 'Which accounting tasks suit Claude best?' },
      { table: {
        caption: 'Practical uses of Claude in finance and accounting, and the review each needs',
        head: ['Task', 'What Claude drafts', 'What the reviewer checks'],
        rows: [
          ['Reconciliation commentary', 'Explanation of reconciling items, ageing of open items, proposed follow-ups', 'Each item against the bank statement or sub-ledger; no item explained away without evidence'],
          ['Variance explanations', 'First draft of budget vs actual commentary from the variance table and notes', 'Every amount and driver against the ledger; causes confirmed with the budget owner'],
          ['Policy and procedure drafting', 'Draft policies, approval matrices, close checklists, in Arabic or English', 'Fit with the company’s actual process, authority limits and applicable law'],
          ['Audit preparation', 'Request list response tracker, draft explanations for auditor queries, index of supporting documents', 'That each explanation is true and supported; no document described that does not exist'],
          ['Board and management packs', 'Summary page, consistency check across pages, list of contradictions', 'Final figures from the closed ledger; tone and judgements by management'],
          ['Contract and invoice reading', 'Summary of payment terms, penalties, VAT treatment flags', 'The original contract; tax treatment confirmed by the tax team'],
          ['Training and onboarding', 'Explanations of procedures, quizzes, worked examples', 'Accuracy against company policy']
        ]
      } },
      { p: 'Notice the pattern: Claude works on structure and language, while the numbers come from the ledger and the judgement comes from people. Where Claude calculates, for example summing a column or computing a ratio, treat the result as a check to be re-performed, not as the figure of record.' },
      { h2: 'How do you use Claude for variance analysis commentary?' },
      { ol: [
        'Export the variance table from the closed ledger: account or cost centre, actual, budget, prior year, variance.',
        'Add the notes you already have: known one-offs, timing differences, comments from budget owners.',
        'Ask Claude for a first draft in your house style, using last month’s approved commentary as the model, and to mark any variance it cannot explain from the material given.',
        'Review each paragraph against the numbers; replace guesses with confirmed causes or with “under review”.',
        'Approve and file the final version with the reviewer’s name, so the record shows who signed off.'
      ] },
      { p: 'The instruction to mark what it cannot explain matters. A model asked to explain every variance will try to; one told to say “not explained by the data provided” gives you a list of questions instead of invented reasons. Our rule of [[blog/ai-audit-trail-zero-hallucination/|evidence or silence]] applies here.' },
      { h2: 'Can Claude help with audit preparation?' },
      { p: 'Yes, mostly on organisation and drafting. Give Claude the auditor’s request list and your folder index, and it can build a tracker, flag missing items and draft cover notes. It can turn a long email thread into a clean answer to an audit query. It can also review a draft response for consistency with the financial statements you provide. What it cannot do is make the evidence exist: every document cited must be real, and every explanation must be true. MFT prepares books, reconciliations and evidence for audit; the audit opinion remains the external auditor’s.' },
      { h2: 'What must Claude not do in finance?' },
      { ul: [
        'Post journal entries or change master data directly. Drafts go to a person who posts them under the normal approval rules.',
        'Approve or release payments, or change supplier bank details.',
        'Decide tax positions or interpret new rules as final; it can summarise a text you provide, and a qualified person decides.',
        'Act as the only source of a figure in a report, filing or board pack.',
        'Conclude that a transaction is fraud. It can flag a red flag or an item that needs explanation; investigation is a human process.',
        'Receive data your policy does not allow, such as full payroll files with national IDs, unless the policy and the tool’s terms permit it.'
      ] },
      { p: 'These limits are the same segregation of duties principles that apply to people. Our guide on [[blog/agents-draft-people-approve/|agents draft, people approve]] explains how to design the approval step so that it is real and not a formality.' },
      { h2: 'Which Claude plan suits a finance team?' },
      { p: 'Anthropic’s plans change, so read the current pricing page before deciding. As of 9 December 2026, the page lists the Team plan for teams of 2 to 150 members, with single sign-on, central billing and administration, admin controls for connectors, projects with sharing, and no model training on your content by default. The Enterprise plan adds features such as audit logs, SCIM provisioning, role-based permissions and IP allowlisting, with a 20-seat minimum stated on the page. We do not quote prices here; they are set by Anthropic.' },
      { p: 'Data terms differ by plan type. Anthropic’s Commercial Terms, which cover Team, Enterprise and the API, state that Anthropic may not train models on customer content from the services. Consumer plans (Free, Pro and Max) are governed by the Consumer Terms; Anthropic announced in August 2025 that users of those plans choose whether their chats may be used to improve Claude, with longer retention if they allow it. For company finance data, a business plan administered by the company is the safer default. Our companion article on [[blog/ai-financial-data-security-rules/|rules for using AI with sensitive financial data]] sets out the team policy.' },
      { h2: 'How do you roll Claude out to a finance team?' },
      { ol: [
        'Write a short usage policy first: which data classes may go in, which tasks are allowed, who reviews.',
        'Set up the workspace under the company’s own subscription, with single sign-on and named members, not personal accounts.',
        'Create a project per process (close, reporting, audit) with the policies, templates and last approved outputs as reference material.',
        'Build a prompt library for the team’s recurring tasks and keep it versioned.',
        'Train by role, with real but permitted examples, and include how to review and how to reject an output.',
        'Review usage after the first close: what saved time, what needed heavy correction, what should stop.'
      ] },
      { quote: 'Let Claude write the first draft of the paragraph. Never let it write the last word on the number.' },
      { p: 'MFT’s [[services/claude-team/|Claude for teams service]] sets up the company’s Claude Team workspace, connects it to the work tools the plan includes, writes the usage policy with you and trains each team in its own work. The company subscribes to Claude directly and in its own name; MFT is independent and not part of Anthropic. It is the same principle we build the SEG platform on: AI prepares, a person approves.' },
      { p: 'This article is general information as of 9 December 2026. Claude’s features, plans and terms are set by Anthropic and can change; confirm them on Anthropic’s pages before relying on them.' }
    ],
    faq: [
      { q: 'Can Claude do bank reconciliations?', a: 'Claude can help match and explain items in exported files and draft the reconciliation commentary. The reconciliation itself should still be performed and approved in your accounting system by a person, with every reconciling item supported by evidence.' },
      { q: 'Does Anthropic train its models on our company data?', a: 'Under Anthropic’s Commercial Terms, which cover Team, Enterprise and API use, Anthropic may not train models on customer content from the services. Anthropic’s pricing page lists no model training on your content by default for the Team plan. Check whether any optional data-sharing setting has been enabled in your workspace.' },
      { q: 'Can Claude work in Arabic?', a: 'Yes, Claude reads and writes Arabic. Review Arabic outputs as carefully as English ones, especially accounting terms and legal references, which must match the terms your authority uses.' },
      { q: 'Is Claude accurate with numbers?', a: 'Treat any calculation as something to re-perform. Claude is strongest at structure and language; figures of record must come from your closed ledger, and any total or ratio Claude produces should be checked before use.' },
      { q: 'Is MFT part of Anthropic?', a: 'No. MFT is independent and provides setup, policy and training. Claude subscriptions, prices and terms are set by Anthropic, and the company subscribes directly.' }
    ],
    sources: [
      { label: 'Anthropic (claude.com), Claude for Financial Services', url: 'https://claude.com/solutions/financial-services' },
      { label: 'Anthropic (claude.com), How Anthropic’s finance team uses Claude to shape the narrative behind the numbers (May 2026)', url: 'https://claude.com/blog/how-anthropics-finance-team-uses-claude-to-shape-the-narrative-behind-the-numbers' },
      { label: 'Anthropic (claude.com), Plans and pricing', url: 'https://claude.com/pricing' },
      { label: 'Anthropic, Commercial Terms of Service', url: 'https://www.anthropic.com/legal/commercial-terms' },
      { label: 'Anthropic, Updates to our Consumer Terms and Privacy Policy (August 2025)', url: 'https://www.anthropic.com/news/updates-to-our-consumer-terms' }
    ]
  },
  ar: {
    slug: 'claude-for-finance-teams',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر بطاقة أمر مكونة من خمس كتل متراصة بجوار بطاقة إجابة عليها علامة صح، وكتلة القيود مُبرزة باللون السماوي.' },
    date: '2026-06-23',
    updated: '2026-12-09',
    title: '{lat}Claude{/lat} للمحاسبين والفرق المالية: استخدامات عملية مع اعتماد بشري',
    metaTitle: '{lat}Claude{/lat} للمحاسبين والفرق المالية: الاستخدامات والحدود',
    dek: 'يستطيع {lat}Claude{/lat} صياغة التعليق والسياسة وقائمة طلبات المراجع في دقائق، لكنه لا يملك الأرقام ولا القرار. إليك كيف تستخدمه الفرق المالية والمحاسبية جيدًا، وأين ترسم الحد.',
    description: 'كيف يستخدم المحاسبون والفرق المالية {lat}Claude{/lat}: تعليقات المطابقات وشرح الانحرافات وصياغة السياسات والتحضير للمراجعة، مع اعتماد بشري وحدود واضحة.',
    keywords: [
      'Claude للمحاسبين',
      'استخدام Claude في المحاسبة',
      'الذكاء الاصطناعي للفرق المالية',
      'شرح الانحرافات بالذكاء الاصطناعي',
      'خطة Claude Team للشركات',
      'التحضير للمراجعة بالذكاء الاصطناعي',
      'حدود الذكاء الاصطناعي في المحاسبة'
    ],
    about: ['{lat}Claude{/lat} من {lat}Anthropic{/lat}', 'الذكاء الاصطناعي التوليدي في المحاسبة', 'الإدارة المالية', 'الرقابة الداخلية', 'المراجعة البشرية لمخرجات الذكاء الاصطناعي'],
    answer: 'أفضل استخدام لـ {lat}Claude{/lat} في الفرق المالية أن يكون مساعدًا للصياغة والتحقق: يكتب المسودة الأولى لتعليقات المطابقات وشرح الانحرافات والسياسات وقوائم طلبات المراجع، ويتحقق من تطابق الأرقام بين المستندات. ويجب أن يراجع شخص كل مخرج مقابل الدفاتر ويعتمده. ولا ينبغي أن يرحّل {lat}Claude{/lat} قيودًا أو يعتمد مدفوعات أو يحدد مواقف ضريبية أو يكون المصدر الوحيد لأي رقم.',
    takeaways: [
      'استخدم {lat}Claude{/lat} في اللغة والهيكل حول أرقام لديك أصلًا: التعليقات والسياسات والمذكرات وقوائم التحقق وقوائم الطلبات.',
      'كل مخرج مسودة حتى يراجعه شخص محدد مقابل الدفاتر والمستندات الأصلية ويعتمده.',
      'حتى {lat}9{/lat} ديسمبر {lat}2026{/lat} تذكر صفحة الأسعار لدى {lat}Anthropic{/lat} أن خطة {lat}Team{/lat} لفرق من {lat}2{/lat} إلى {lat}150{/lat} عضوًا، مع الدخول الموحد وأدوات الإدارة وعدم تدريب النماذج على محتواك افتراضيًا.',
      'تنص الشروط التجارية لدى {lat}Anthropic{/lat} على أنه لا يجوز لها تدريب النماذج على محتوى العميل؛ أما الخطط الفردية فتحكمها شروط المستهلك بإعدادات بيانات خاصة بها.',
      'أبقِ {lat}Claude{/lat} خارج سلسلة الاعتماد: لا ترحيل، ولا صرف مدفوعات، ولا توقيع على استنتاجات ضريبية أو رقابية.'
    ],
    body: [
      { p: 'تقضي الفرق المالية في مصر والسعودية جزءًا كبيرًا من كل شهر في الكتابة عن الأرقام: شرح الانحرافات، والتعليق على المطابقات، والرد على المراجعين، وصياغة الإجراءات. وهذه الكتابة هي الموضع الذي يوفر فيه أداة مثل {lat}Claude{/lat}، المساعد الذكي من {lat}Anthropic{/lat}، أكبر قدر من الوقت. وهي أيضًا الموضع الذي تظهر فيه المخاطر بوضوح، لأن الفقرة المكتوبة جيدًا قد تحمل رقمًا خاطئًا بالثقة نفسها التي تحمل بها الرقم الصحيح.' },
      { p: 'يتناول هذا الدليل الاستخدامات العملية للفرق المحاسبية والمالية، وخطوة المراجعة التي يجب أن تلي كل استخدام، وما لا يجوز أن يفعله {lat}Claude{/lat}. وتفاصيل المنتج مأخوذة من صفحات {lat}Anthropic{/lat} المنشورة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}؛ والخطط والخصائص تتغير، فتحقق منها قبل الشراء. وللأوامر الجاهزة راجع [[blog/ai-prompts-for-accountants-auditors/|أوامر الذكاء الاصطناعي للمحاسبين والمراجعين]].' },
      { h2: 'ماذا يستطيع {lat}Claude{/lat} أن يقدم للفريق المالي؟' },
      { p: 'يقرأ {lat}Claude{/lat} النصوص ويكتبها، ويعمل على الملفات المرفوعة كجداول البيانات وملفات {lat}PDF{/lat} والمستندات، ويمكن ربطه بأدوات العمل في خطط الأعمال. وتذكر صفحة الخدمات المالية لدى {lat}Anthropic{/lat} أن {lat}Claude for Microsoft 365{/lat} يعمل داخل {lat}Excel{/lat} و{lat}PowerPoint{/lat} و{lat}Word{/lat} و{lat}Outlook{/lat}، وأن {lat}Claude{/lat} يستطيع ربط الأرقام والعبارات بالبيانات والمستندات الأصلية حتى تتحقق الفرق من العمل قبل التصرف. وتضع الصفحة نفسها تقسيم العمل بوضوح: {lat}Claude{/lat} يتولى التجميع، والمهني يحتفظ بالأحكام.' },
      { p: 'ووصفت {lat}Anthropic{/lat} أيضًا كيف يستخدم فريقها المالي {lat}Claude{/lat}: صياغة المسودة الأولى لشرح الانحرافات التي يحررها شخص بعد ذلك، والتحقق من أن أرقام عرض مجلس الإدارة ترجع إلى مصدر واحد، وفي المحاسبة صياغة التعليق على مطابقات الأستاذ العام مع الدفاتر المساعدة والمطابقات البنكية. وهي المهام نفسها التي تستطيع معظم الفرق المالية أن تبدأ بها.' },
      { h2: 'ما المهام المحاسبية الأنسب لـ {lat}Claude{/lat}؟' },
      { table: {
        caption: 'استخدامات عملية لـ {lat}Claude{/lat} في المالية والمحاسبة، والمراجعة التي يحتاجها كل منها',
        head: ['المهمة', 'ما يصوغه {lat}Claude{/lat}', 'ما يتحقق منه المراجع'],
        rows: [
          ['تعليقات المطابقات', 'شرح البنود المعلقة وأعمارها والمتابعة المقترحة', 'كل بند مقابل كشف البنك أو الدفتر المساعد؛ ولا تبرير لبند دون دليل'],
          ['شرح الانحرافات', 'مسودة أولى لتعليق الفعلي مقابل الموازنة من جدول الانحرافات والملاحظات', 'كل مبلغ وسبب مقابل الدفاتر، وتأكيد الأسباب مع صاحب الموازنة'],
          ['صياغة السياسات والإجراءات', 'مسودات السياسات ومصفوفات الصلاحيات وقوائم الإقفال، بالعربية أو الإنجليزية', 'توافقها مع الإجراء الفعلي في الشركة وحدود الصلاحيات والنظام المطبق'],
          ['التحضير للمراجعة', 'متتبع لقائمة طلبات المراجع، ومسودات الرد على الاستفسارات، وفهرس المستندات المؤيدة', 'أن كل شرح صحيح ومؤيد، ولا وصف لمستند غير موجود'],
          ['تقارير الإدارة ومجلس الإدارة', 'صفحة الملخص، وفحص التناسق بين الصفحات، وقائمة التناقضات', 'الأرقام النهائية من الدفاتر المقفلة، والنبرة والأحكام من الإدارة'],
          ['قراءة العقود والفواتير', 'ملخص شروط السداد والغرامات والتنبيه إلى معالجة الضريبة', 'العقد الأصلي، وتأكيد المعالجة الضريبية من الفريق الضريبي'],
          ['التدريب والتأهيل', 'شرح الإجراءات واختبارات قصيرة وأمثلة محلولة', 'الدقة مقابل سياسة الشركة']
        ]
      } },
      { p: 'لاحظ النمط: {lat}Claude{/lat} يعمل على الهيكل واللغة، بينما الأرقام تأتي من الدفاتر والحكم يأتي من الأشخاص. وحين يحسب {lat}Claude{/lat}، كجمع عمود أو حساب نسبة، فتعامل مع الناتج كفحص يُعاد تنفيذه، لا كرقم معتمد.' },
      { h2: 'كيف تستخدم {lat}Claude{/lat} في شرح الانحرافات؟' },
      { ol: [
        'صدّر جدول الانحرافات من الدفاتر المقفلة: الحساب أو مركز التكلفة، والفعلي، والموازنة، والعام السابق، والانحراف.',
        'أضف الملاحظات المتاحة لديك: البنود غير المتكررة المعروفة، وفروق التوقيت، وتعليقات أصحاب الموازنات.',
        'اطلب من {lat}Claude{/lat} مسودة أولى بأسلوب شركتك، مستخدمًا تعليق الشهر الماضي المعتمد نموذجًا، وأن يميز أي انحراف لا يستطيع تفسيره من المادة المقدمة.',
        'راجع كل فقرة مقابل الأرقام، واستبدل التخمينات بأسباب مؤكدة أو بعبارة «قيد المراجعة».',
        'اعتمد النسخة النهائية واحفظها باسم المراجع، حتى يبين السجل من اعتمدها.'
      ] },
      { p: 'وتعليمة تمييز ما لا يستطيع تفسيره مهمة. فالنموذج المطلوب منه تفسير كل انحراف سيحاول ذلك، أما النموذج المطلوب منه أن يقول «لا تفسره البيانات المقدمة» فيعطيك قائمة أسئلة بدل أسباب مختلقة. وتنطبق هنا قاعدتنا [[blog/ai-audit-trail-zero-hallucination/|الدليل أو الصمت]].' },
      { h2: 'هل يساعد {lat}Claude{/lat} في التحضير للمراجعة؟' },
      { p: 'نعم، وأغلب ذلك في التنظيم والصياغة. أعطِ {lat}Claude{/lat} قائمة طلبات المراجع وفهرس ملفاتك، فيبني متتبعًا، وينبه إلى البنود الناقصة، ويصوغ مذكرات الإرسال. ويستطيع تحويل سلسلة رسائل طويلة إلى رد واضح على استفسار المراجع، ومراجعة مسودة رد للتأكد من اتساقها مع القوائم المالية التي تقدمها له. لكنه لا يستطيع أن يوجد الدليل: فكل مستند مذكور يجب أن يكون حقيقيًا، وكل شرح يجب أن يكون صحيحًا. وتعد {lat}MFT{/lat} الدفاتر والمطابقات والأدلة للمراجعة، ويبقى رأي المراجعة للمراجع الخارجي.' },
      { h2: 'ما الذي لا يجوز أن يفعله {lat}Claude{/lat} في المالية؟' },
      { ul: [
        'ترحيل قيود اليومية أو تعديل البيانات الرئيسية مباشرة؛ فالمسودات تذهب إلى شخص يرحّلها وفق قواعد الاعتماد المعتادة.',
        'اعتماد المدفوعات أو صرفها، أو تغيير بيانات الحسابات البنكية للموردين.',
        'تحديد المواقف الضريبية أو تفسير الأنظمة الجديدة تفسيرًا نهائيًا؛ فهو يلخص نصًا تقدمه له، والقرار لشخص مؤهل.',
        'أن يكون المصدر الوحيد لأي رقم في تقرير أو إقرار أو تقرير مجلس إدارة.',
        'الحكم بأن معاملة ما احتيال؛ فهو ينبه إلى مؤشر خطر أو بند يحتاج إلى تفسير، والتحقيق عمل بشري.',
        'تلقي بيانات لا تسمح بها سياستك، كملفات الرواتب الكاملة بأرقام الهوية، ما لم تسمح بذلك السياسة وشروط الأداة.'
      ] },
      { p: 'وهذه الحدود هي مبادئ الفصل بين المهام نفسها التي تنطبق على الأشخاص. ويشرح دليلنا [[blog/agents-draft-people-approve/|الوكلاء يصوغون والأشخاص يعتمدون]] كيف تصمم خطوة الاعتماد بحيث تكون حقيقية لا شكلية.' },
      { h2: 'أي خطة من {lat}Claude{/lat} تناسب الفريق المالي؟' },
      { p: 'خطط {lat}Anthropic{/lat} تتغير، فاقرأ صفحة الأسعار الحالية قبل القرار. وحتى {lat}9{/lat} ديسمبر {lat}2026{/lat} تذكر الصفحة خطة {lat}Team{/lat} لفرق من {lat}2{/lat} إلى {lat}150{/lat} عضوًا، مع الدخول الموحد {lat}(SSO){/lat}، والفوترة والإدارة المركزية، وأدوات إدارة الموصلات، والمشروعات مع المشاركة، وعدم تدريب النماذج على محتواك افتراضيًا. وتضيف خطة {lat}Enterprise{/lat} خصائص كسجلات التدقيق، والتزويد عبر {lat}SCIM{/lat}، والصلاحيات حسب الدور، وقوائم عناوين {lat}IP{/lat} المسموح بها، مع حد أدنى {lat}20{/lat} مقعدًا كما تذكر الصفحة. ولا نذكر أسعارًا هنا؛ فهي تحددها {lat}Anthropic{/lat}.' },
      { p: 'وتختلف شروط البيانات حسب نوع الخطة. فالشروط التجارية لدى {lat}Anthropic{/lat}، التي تغطي {lat}Team{/lat} و{lat}Enterprise{/lat} والواجهة البرمجية، تنص على أنه لا يجوز لها تدريب النماذج على محتوى العميل من الخدمات. أما الخطط الفردية ({lat}Free{/lat} و{lat}Pro{/lat} و{lat}Max{/lat}) فتحكمها شروط المستهلك؛ وقد أعلنت {lat}Anthropic{/lat} في أغسطس {lat}2025{/lat} أن مستخدمي هذه الخطط يختارون هل تُستخدم محادثاتهم في تحسين {lat}Claude{/lat}، مع مدة احتفاظ أطول إن سمحوا بذلك. ولبيانات الشركة المالية، فخطة أعمال تديرها الشركة هي الخيار الأسلم افتراضيًا. ويضع مقالنا المكمّل عن [[blog/ai-financial-data-security-rules/|قواعد استخدام الذكاء الاصطناعي مع البيانات المالية الحساسة]] سياسة الفريق.' },
      { h2: 'كيف تطلق {lat}Claude{/lat} داخل الفريق المالي؟' },
      { ol: [
        'اكتب سياسة استخدام قصيرة أولًا: أي فئات البيانات مسموح إدخالها، وأي المهام مسموحة، ومن يراجع.',
        'أعد مساحة العمل باشتراك الشركة نفسها، مع الدخول الموحد وأعضاء بأسمائهم، لا حسابات شخصية.',
        'أنشئ مشروعًا لكل عملية (الإقفال، والتقارير، والمراجعة) يحوي السياسات والقوالب وآخر المخرجات المعتمدة مرجعًا.',
        'ابنِ مكتبة أوامر لمهام الفريق المتكررة واحتفظ بإصداراتها.',
        'درّب كل دور بأمثلة حقيقية مسموح بها، وعلّم كيف تُراجع المخرجات وكيف تُرفض.',
        'راجع الاستخدام بعد أول إقفال: ما الذي وفّر الوقت، وما الذي احتاج تصحيحًا كبيرًا، وما الذي يجب إيقافه.'
      ] },
      { quote: 'دع {lat}Claude{/lat} يكتب المسودة الأولى للفقرة، ولا تدعه أبدًا يكتب الكلمة الأخيرة في الرقم.' },
      { p: 'تتولى [[services/claude-team/|خدمة {lat}Claude{/lat} للفرق من {lat}MFT{/lat}]] إعداد مساحة {lat}Claude Team{/lat} للشركة، وربطها بأدوات العمل التي تتضمنها الخطة، وكتابة سياسة الاستخدام معك، وتدريب كل فريق على عمله. وتشترك الشركة في {lat}Claude{/lat} مباشرة وباسمها؛ و{lat}MFT{/lat} جهة مستقلة وليست جزءًا من {lat}Anthropic{/lat}. وهو المبدأ نفسه الذي نبني عليه منصة {lat}SEG{/lat}: الذكاء الاصطناعي يُعد، والإنسان يعتمد.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. وخصائص {lat}Claude{/lat} وخططه وشروطه تحددها {lat}Anthropic{/lat} وقد تتغير؛ فتحقق منها في صفحات {lat}Anthropic{/lat} قبل الاعتماد عليها.' }
    ],
    faq: [
      { q: 'هل يستطيع {lat}Claude{/lat} إجراء المطابقات البنكية؟', a: 'يساعد {lat}Claude{/lat} في مطابقة البنود وشرحها في الملفات المصدّرة وصياغة تعليق المطابقة. لكن المطابقة نفسها يجب أن يجريها شخص ويعتمدها في نظامك المحاسبي، مع دليل يؤيد كل بند معلق.' },
      { q: 'هل تدرب {lat}Anthropic{/lat} نماذجها على بيانات شركتنا؟', a: 'وفق الشروط التجارية لدى {lat}Anthropic{/lat}، التي تغطي {lat}Team{/lat} و{lat}Enterprise{/lat} والواجهة البرمجية، لا يجوز لها تدريب النماذج على محتوى العميل من الخدمات. وتذكر صفحة الأسعار عدم التدريب على محتواك افتراضيًا في خطة {lat}Team{/lat}. وتحقق هل فُعّل أي إعداد اختياري لمشاركة البيانات في مساحة عملك.' },
      { q: 'هل يعمل {lat}Claude{/lat} باللغة العربية؟', a: 'نعم، يقرأ {lat}Claude{/lat} العربية ويكتبها. وراجع المخرجات العربية بالعناية نفسها التي تراجع بها الإنجليزية، وبخاصة المصطلحات المحاسبية والمراجع النظامية التي يجب أن تطابق مصطلحات الجهة المختصة.' },
      { q: 'هل {lat}Claude{/lat} دقيق في الأرقام؟', a: 'تعامل مع أي عملية حسابية كشيء يُعاد تنفيذه. فقوة {lat}Claude{/lat} في الهيكل واللغة، والأرقام المعتمدة يجب أن تأتي من دفاترك المقفلة، وأي مجموع أو نسبة ينتجها {lat}Claude{/lat} يجب التحقق منها قبل الاستخدام.' },
      { q: 'هل {lat}MFT{/lat} جزء من {lat}Anthropic{/lat}؟', a: 'لا. {lat}MFT{/lat} جهة مستقلة تقدم الإعداد والسياسة والتدريب، واشتراكات {lat}Claude{/lat} وأسعارها وشروطها تحددها {lat}Anthropic{/lat}، والشركة تشترك مباشرة.' }
    ],
    sources: [
      { label: '{lat}Anthropic{/lat} ({lat}claude.com{/lat})، {lat}Claude for Financial Services{/lat}', url: 'https://claude.com/solutions/financial-services' },
      { label: '{lat}Anthropic{/lat} ({lat}claude.com{/lat})، {lat}How Anthropic’s finance team uses Claude to shape the narrative behind the numbers{/lat} (مايو {lat}2026{/lat})', url: 'https://claude.com/blog/how-anthropics-finance-team-uses-claude-to-shape-the-narrative-behind-the-numbers' },
      { label: '{lat}Anthropic{/lat} ({lat}claude.com{/lat})، الخطط والأسعار {lat}(Plans and pricing){/lat}', url: 'https://claude.com/pricing' },
      { label: '{lat}Anthropic{/lat}، الشروط التجارية {lat}(Commercial Terms of Service){/lat}', url: 'https://www.anthropic.com/legal/commercial-terms' },
      { label: '{lat}Anthropic{/lat}، تحديثات شروط المستهلك وسياسة الخصوصية (أغسطس {lat}2025{/lat})', url: 'https://www.anthropic.com/news/updates-to-our-consumer-terms' }
    ]
  }
};
