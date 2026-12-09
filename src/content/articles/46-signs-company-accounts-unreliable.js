// 46. Owner's guide: signs your company accounts are unreliable (not necessarily fraud), what to check yourself, and the controls that fix it
module.exports = {
  en: {
    slug: 'signs-company-accounts-unreliable',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing bank statement lines matched to ledger lines, with one unmatched item outlined in cyan.' },
    date: '2026-03-20',
    updated: '2026-12-08',
    title: 'Signs your company accounts are unreliable: an owner’s guide to what to check and what to fix',
    metaTitle: 'Signs Your Company Accounts Are Unreliable',
    dek: 'Unreliable accounts are usually a symptom of weak processes, not of fraud. Here are the warning signs an owner can spot without being an accountant, the checks you can run yourself in an afternoon, and the controls that make the numbers trustworthy again.',
    description: 'Warning signs that company accounts are unreliable, why they are usually not fraud, checks an owner can run in an afternoon, and the controls that fix them.',
    keywords: [
      'signs of unreliable accounts',
      'how to know if company accounts are wrong',
      'accounting red flags for business owners',
      'unreconciled bank accounts',
      'suspense account balance',
      'owner checks on financial statements'
    ],
    about: ['Financial reporting reliability', 'Internal control', 'Bank reconciliation', 'ISA 240 (Revised)', 'Owner oversight'],
    answer: 'Your accounts are probably unreliable if the bank is not reconciled monthly, suspense or "other" accounts keep growing, customer and supplier ledgers do not agree with the balance sheet, stock in the books differs from the count, the VAT return does not match the e-invoicing records, or figures change after they are reported. These are red flags that need explanation, usually caused by weak processes rather than fraud.',
    takeaways: [
      'Unreliable is not the same as fraudulent: most problems come from missed reconciliations, cut-off errors, weak systems and overloaded staff.',
      'The fastest single test is the bank reconciliation: if last month’s is not done, signed and free of old unexplained items, the rest of the ledger is unlikely to be reliable.',
      'An owner can test six things in an afternoon without accounting training: bank, receivables, payables, stock, tax and manual journals.',
      'The fix is a small set of controls: a fixed close calendar, monthly reconciliations with a reviewer, lock dates, segregation of duties and an independent look.',
      'Treat every anomaly as a question to be answered with evidence, not as an accusation; that keeps your team cooperating and protects the facts.'
    ],
    body: [
      { p: 'Owners often sense that the numbers are wrong before they can say why. Profit looks healthy but the bank is empty. The accountant needs three weeks to produce last month. The external auditor’s adjustments are larger every year. This guide is for owners and managing directors in Egypt and Saudi Arabia who want to know whether their accounts can be trusted, without becoming accountants themselves, as of 8 December 2026.' },
      { h2: 'What does "unreliable accounts" actually mean?' },
      { p: 'Accounts are unreliable when the figures in the ledger and the financial statements cannot be traced to evidence and reconciled to independent sources, such as bank statements, customer and supplier confirmations, stock counts and tax records. Reliability is not about whether profit is high or low; it is about whether you can prove it.' },
      { p: 'It is important to separate this from fraud. Fraud requires intent. Most unreliable accounts are the result of ordinary failures: reconciliations that nobody owns, entries posted to the wrong period, a system configured without an accountant, or one overloaded person doing everything. Use the language of red flags and items that need explanation, and let evidence decide what happened. Under the auditing standards, management and those charged with governance hold primary responsibility for preventing and detecting fraud; the IAASB’s revised ISA 240, effective for audits of periods beginning on or after 15 December 2026, strengthens what auditors do about it, but it does not move that responsibility; see [[blog/isa-240-revised-fraud-standard/|what the revised fraud standard changes]].' },
      { h2: 'What are the warning signs?' },
      { table: {
        caption: 'Warning signs that company accounts are unreliable, and the usual non-fraud explanation',
        head: ['Warning sign', 'What you see', 'Common explanation that needs checking'],
        rows: [
          ['Bank not reconciled', 'No signed monthly reconciliation, or one full of old unexplained items', 'Nobody owns it; bank fees and transfers never recorded'],
          ['Growing suspense or "other" accounts', 'Balances in suspense, clearing, "miscellaneous" or "other debtors" that rise every month', 'Unidentified receipts and payments parked and forgotten'],
          ['Sub-ledgers do not agree', 'The customer or supplier ageing report total differs from the balance sheet', 'Manual journals posted directly to control accounts; unapplied payments'],
          ['Stock does not match', 'Book stock differs from the physical count; negative stock in the system', 'Receipts or deliveries recorded late; unit-of-measure errors; costing set up wrongly'],
          ['Tax records disagree', 'The VAT return does not match the e-invoicing portal or the ledger', 'Rejected invoices, credit notes not issued, purchase bills without accepted e-invoices'],
          ['Profit without cash', 'Reported profit rises while cash falls and borrowings grow', 'Collections lagging, stock building up, or revenue recognised too early'],
          ['Slow, moving close', 'Monthly figures take weeks, and change after they are presented', 'No close calendar; late documents; corrections posted into closed months'],
          ['Many manual journals near month-end', 'Large or round-sum entries, posted late, often by senior users', 'Accruals and reclassifications without support; workarounds for system errors'],
          ['Odd balances', 'Negative cash, customers with credit balances, suppliers with debit balances', 'Duplicate payments, unapplied receipts, misposted entries'],
          ['Repeated auditor points', 'The same findings in the management letter every year; large audit adjustments', 'Recommendations never implemented']
        ]
      } },
      { p: 'One sign alone can have an innocent explanation. Several together, especially an unreconciled bank with growing suspense accounts and a slow close, mean the accounts should not be relied on for decisions until they are fixed.' },
      { h2: 'What can an owner check in an afternoon?' },
      { p: 'You do not need to read journal entries. Ask for six documents and look for six things.' },
      { ol: [
        'Bank: ask for last month’s bank reconciliation for every account. Check it is signed by a preparer and a reviewer, the statement balance matches the bank’s own statement, and no reconciling item is older than a month without a reason. Our method is in [[blog/bank-reconciliation-controls/|bank reconciliation controls]].',
        'Receivables: ask for the customer ageing report. Compare its total with receivables on the balance sheet. Look at the oldest balances and at customers with credit balances.',
        'Payables: do the same with the supplier ageing. Debit balances with suppliers often mean duplicate or advance payments that nobody tracked.',
        'Stock: ask for the result of the last physical count against the books, and the list of items with negative quantities in the system.',
        'Tax: ask for the last VAT return and the reconciliation to the e-invoicing records and the ledger. If there is no reconciliation, that is the finding. For Egypt, see [[blog/egypt-vat-return-odoo/|preparing the VAT return from Odoo]]; for Saudi Arabia, the three-way check is in [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA audit readiness]].',
        'Manual journals: ask for a list of manual journal entries posted in the last month of the period, with the user and the amount. Pick the five largest and ask for the support.'
      ] },
      { p: 'Ask these questions calmly and in writing, and give people time to answer. The goal is evidence, not blame. If an answer reveals something serious, such as a payment to an unknown party, preserve the documents and get independent help before drawing conclusions.' },
      { h2: 'Why do accounts become unreliable?' },
      { p: 'In our experience the causes are usually structural.' },
      { ul: [
        'No close calendar: the month is "closed" when someone has time, so documents arrive late and corrections land in closed periods.',
        'Reconciliations without owners: everyone assumes someone else does the bank, the VAT or the intercompany balances.',
        'One person does everything: the same user creates suppliers, posts bills and releases payments, with nobody reviewing. See [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
        'A system set up without an accountant: wrong account mappings, taxes or stock valuation make every transaction slightly wrong.',
        'No lock dates: past months stay open, so balances that were reported can still change.',
        'Turnover and undocumented knowledge: when the accountant leaves, nobody knows how the balances were built.'
      ] },
      { h2: 'Which controls make the numbers reliable again?' },
      { table: {
        caption: 'Controls that restore reliability, and who owns them',
        head: ['Control', 'What it means in practice', 'Owner'],
        rows: [
          ['Close calendar', 'A fixed working day for each close step and for the final pack', 'Chief accountant'],
          ['Monthly reconciliations with review', 'Bank, receivables, payables, stock, VAT and intercompany reconciled, signed by a preparer and a reviewer', 'Chief accountant, finance manager'],
          ['Lock dates', 'Each closed month locked in the system so reported figures cannot change silently', 'Finance manager'],
          ['Segregation of duties', 'Different people for master data, posting and payment release', 'Owner, finance manager'],
          ['Manual journal review', 'Every manual entry above a threshold supported and approved; monthly review of entries by senior users', 'Finance manager'],
          ['Suspense account rule', 'Nothing stays in suspense past month-end without a named owner and a date', 'Chief accountant'],
          ['Independent look', 'Internal audit or continuous monitoring between external audits', 'Board or audit committee']
        ]
      } },
      { p: 'The full routine is in our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]]. For manual journals, the tests an auditor would run are in [[blog/journal-entry-testing-checklist/|the journal entry testing checklist]]. Reliable books also shorten the external audit; how readiness affects the audit is covered in [[blog/external-audit-fees-readiness/|what drives external audit fees]].' },
      { quote: 'A red flag is a question. Answer it with evidence before you answer it with a conclusion.' },
      { h2: 'When should you bring in outside help?' },
      { p: 'Bring in independent help when the bank has not been reconciled for several months, when the same problems survive two closes after you raised them, when a lender, investor or auditor relies on figures you cannot support, or when an answer points to a payment or relationship nobody can explain. The first step is usually a short diagnostic: rebuild the reconciliations, list the open items with their ages, and separate errors from items that need further investigation. The case for a standing function is in [[blog/why-internal-audit-matters/|why internal audit matters]].' },
      { p: 'MFT runs these diagnostics and [[services/internal-audit/|internal audit programmes]] for companies in Egypt and Saudi Arabia, and the SEG Audit platform offers a free trial balance check that flags common red flags in minutes. In Egypt, where the cause is capacity rather than control, [[blog/outsourced-accounting-egypt/|outsourced accounting]] can also be part of the fix.' },
      { p: 'This article is general information as of 8 December 2026, not an audit opinion or a forensic conclusion about any company.' }
    ],
    faq: [
      { q: 'Do unreliable accounts mean someone is stealing?', a: 'Not necessarily. Most unreliable accounts come from missed reconciliations, cut-off errors, poor system setup and overloaded staff. Treat each anomaly as a red flag that needs explanation, gather the evidence, and get independent help if an answer points to something that cannot be explained.' },
      { q: 'What is the single most useful check for an owner?', a: 'The monthly bank reconciliation. Ask for last month’s reconciliation for every account, signed by a preparer and a reviewer, with no old unexplained items. If it is not done, the rest of the ledger is unlikely to be reliable.' },
      { q: 'What is a suspense account and why does it matter?', a: 'A suspense or clearing account is a temporary place for transactions that cannot yet be classified. It should be close to zero after each close. A balance that grows month after month means transactions are being parked rather than resolved.' },
      { q: 'How long does it take to fix unreliable accounts?', a: 'It depends on how many months are unreconciled and how many entities are involved. The usual path is a clean-up of past periods with a clear end point, followed by a fixed monthly close routine with reconciliations and review.' },
      { q: 'Will the external auditor find these problems?', a: 'The auditor may find some of them, but an audit is designed to give an opinion on the annual financial statements, not to run your monthly controls. Management remains responsible for reliable books and for preventing and detecting fraud.' }
    ],
    sources: [
      { label: 'IAASB, ISA 240 (Revised), The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: 'IAASB, news: "IAASB revises fraud standard to enhance public trust" (July 2025)', url: 'https://www.iaasb.org/news-events/2025-07/iaasb-revises-fraud-standard-enhance-public-trust' },
      { label: 'IAASB, ISA 240 (Revised) fact sheet', url: 'https://ifacweb.blob.core.windows.net/publicfiles/2025-07/IAASB-ISA-240-Revised-Fraud-Fact-Sheet.pdf' }
    ]
  },
  ar: {
    slug: 'signs-company-accounts-unreliable',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر بنود كشف الحساب البنكي مطابقة لبنود الدفتر، مع بند واحد غير مطابق بإطار سماوي.' },
    date: '2026-03-20',
    updated: '2026-12-08',
    title: 'علامات أن حسابات شركتك غير موثوقة: دليل المالك لما يفحصه وما يصلحه',
    metaTitle: 'علامات أن حسابات شركتك غير موثوقة',
    dek: 'الحسابات غير الموثوقة عرَض لإجراءات ضعيفة في الغالب، لا دليل على احتيال. إليك العلامات التي يلاحظها المالك دون أن يكون محاسبًا، والفحوص التي يجريها بنفسه في ساعات، والضوابط التي تعيد الثقة إلى الأرقام.',
    description: 'علامات تدل على أن حسابات الشركة غير موثوقة، ولماذا لا تعني الاحتيال غالبًا، وفحوص يجريها المالك بنفسه، والضوابط التي تصلحها.',
    keywords: [
      'كيف أعرف أن حسابات الشركة غير سليمة',
      'علامات الخلل في الحسابات',
      'مؤشرات تحذيرية محاسبية لأصحاب الشركات',
      'التسوية البنكية غير المنجزة',
      'رصيد الحساب المعلق',
      'رقابة المالك على القوائم المالية'
    ],
    about: ['موثوقية التقارير المالية', 'الرقابة الداخلية', 'التسوية البنكية', 'معيار المراجعة الدولي {lat}240{/lat} (المعدل)', 'إشراف المالك'],
    answer: 'حساباتك غالبًا غير موثوقة إذا لم تُنجز التسوية البنكية شهريًا، أو ظلت الحسابات المعلقة و"الأخرى" تكبر، أو لم تتفق دفاتر العملاء والموردين مع الميزانية، أو اختلف المخزون الدفتري عن الجرد، أو لم يطابق إقرار القيمة المضافة سجلات الفاتورة الإلكترونية، أو تغيرت الأرقام بعد عرضها. هذه مؤشرات تحتاج تفسيرًا، وسببها في الغالب ضعف الإجراءات لا الاحتيال.',
    takeaways: [
      'غير الموثوق ليس مرادفًا للاحتيالي: معظم المشكلات سببها مطابقات فائتة وأخطاء في الفصل بين الفترات وأنظمة ضعيفة وموظفون مثقلون.',
      'أسرع اختبار منفرد هو التسوية البنكية: إن لم تكن تسوية الشهر الماضي منجزة وموقعة وخالية من بنود قديمة غير مفسرة، فبقية الدفتر غالبًا غير موثوق.',
      'يستطيع المالك فحص ستة أمور في ساعات دون خلفية محاسبية: البنك والعملاء والموردون والمخزون والضرائب والقيود اليدوية.',
      'العلاج مجموعة صغيرة من الضوابط: تقويم إقفال ثابت، ومطابقات شهرية بمراجع، وتواريخ قفل، وفصل بين المهام، ونظرة مستقلة.',
      'تعامل مع كل حالة شاذة بوصفها سؤالًا يُجاب بالدليل لا اتهامًا؛ فهذا يحافظ على تعاون فريقك ويحمي الحقائق.'
    ],
    body: [
      { p: 'كثيرًا ما يشعر المالك بأن الأرقام غير صحيحة قبل أن يعرف السبب. الربح يبدو جيدًا والبنك فارغ. والمحاسب يحتاج ثلاثة أسابيع لإصدار أرقام الشهر الماضي. وتسويات المراجع الخارجي تكبر كل سنة. هذا الدليل لأصحاب الشركات والمديرين العامين في مصر والسعودية الذين يريدون معرفة مدى الثقة في حساباتهم دون أن يصبحوا محاسبين، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ماذا تعني "حسابات غير موثوقة" فعلًا؟' },
      { p: 'تكون الحسابات غير موثوقة حين لا يمكن تتبع أرقام الدفتر والقوائم المالية إلى أدلة ومطابقتها مع مصادر مستقلة، مثل كشوف البنوك ومصادقات العملاء والموردين والجرد الفعلي والسجلات الضريبية. والموثوقية لا تتعلق بارتفاع الربح أو انخفاضه، بل بقدرتك على إثباته.' },
      { p: 'ومن المهم الفصل بين ذلك وبين الاحتيال؛ فالاحتيال يتطلب القصد. ومعظم الحسابات غير الموثوقة نتيجة إخفاقات عادية: مطابقات لا يتولاها أحد، وقيود مرحلة إلى فترة خاطئة، ونظام أُعد دون محاسب، أو شخص واحد مثقل يؤدي كل شيء. استخدم لغة المؤشرات التحذيرية والبنود التي تحتاج تفسيرًا، واترك للدليل أن يحدد ما حدث. ووفق معايير المراجعة، تقع المسؤولية الأولى عن منع الاحتيال واكتشافه على الإدارة والمكلفين بالحوكمة؛ ومعيار المراجعة الدولي {lat}240{/lat} المعدل، الساري على مراجعة الفترات التي تبدأ في {lat}15{/lat} ديسمبر {lat}2026{/lat} أو بعده، يعزز ما يفعله المراجع، لكنه لا ينقل هذه المسؤولية؛ راجع [[blog/isa-240-revised-fraud-standard/|ما الذي يغيره معيار الاحتيال المعدل]].' },
      { h2: 'ما العلامات التحذيرية؟' },
      { table: {
        caption: 'علامات تدل على أن حسابات الشركة غير موثوقة، والتفسير المعتاد غير الاحتيالي',
        head: ['العلامة', 'ما تراه', 'تفسير شائع يحتاج تحققًا'],
        rows: [
          ['البنك غير مطابق', 'لا توجد تسوية شهرية موقعة، أو توجد تسوية مليئة ببنود قديمة غير مفسرة', 'لا أحد يتولاها؛ ومصروفات وتحويلات بنكية لم تُسجل'],
          ['حسابات معلقة أو "أخرى" تكبر', 'أرصدة في حسابات معلقة أو وسيطة أو "متنوعة" أو "مدينون آخرون" تزيد كل شهر', 'مقبوضات ومدفوعات مجهولة رُكنت ونُسيت'],
          ['الدفاتر المساعدة لا تتفق', 'إجمالي أعمار العملاء أو الموردين يختلف عن الميزانية', 'قيود يدوية على الحسابات الإجمالية مباشرة؛ ومدفوعات غير مخصصة'],
          ['المخزون لا يطابق', 'المخزون الدفتري يختلف عن الجرد، وكميات سالبة في النظام', 'تأخر تسجيل الاستلام أو التسليم؛ أخطاء وحدات القياس؛ إعداد خاطئ للتكلفة'],
          ['السجلات الضريبية لا تتفق', 'إقرار القيمة المضافة لا يطابق منظومة الفاتورة الإلكترونية أو الدفتر', 'فواتير مرفوضة، وإشعارات دائنة لم تصدر، وفواتير شراء دون فاتورة إلكترونية مقبولة'],
          ['ربح بلا نقدية', 'الربح المعلن يرتفع بينما النقدية تنخفض والقروض تزيد', 'تأخر التحصيل، أو تراكم المخزون، أو إثبات الإيراد مبكرًا'],
          ['إقفال بطيء ومتغير', 'الأرقام الشهرية تستغرق أسابيع وتتغير بعد عرضها', 'لا تقويم للإقفال؛ مستندات متأخرة؛ تصحيحات في شهور مقفلة'],
          ['قيود يدوية كثيرة قرب نهاية الشهر', 'قيود كبيرة أو بأرقام مستديرة، مرحلة متأخرة، غالبًا من مستخدمين كبار', 'استحقاقات وإعادة تبويب دون مستندات؛ حلول التفافية لأخطاء النظام'],
          ['أرصدة غريبة', 'نقدية سالبة، وعملاء بأرصدة دائنة، وموردون بأرصدة مدينة', 'مدفوعات مكررة، ومقبوضات غير مخصصة، وقيود في غير موضعها'],
          ['ملاحظات متكررة من المراجع', 'الملاحظات ذاتها في خطاب الإدارة كل سنة، وتسويات مراجعة كبيرة', 'توصيات لم تُنفذ']
        ]
      } },
      { p: 'العلامة الواحدة قد يكون لها تفسير بريء. أما اجتماع عدة علامات، خاصة بنك غير مطابق مع حسابات معلقة متزايدة وإقفال بطيء، فيعني ألا تُبنى القرارات على هذه الحسابات حتى تُصلح.' },
      { h2: 'ماذا يستطيع المالك أن يفحص في ساعات؟' },
      { p: 'لا تحتاج إلى قراءة قيود اليومية. اطلب ستة مستندات وابحث عن ستة أمور.' },
      { ol: [
        'البنك: اطلب تسوية الشهر الماضي لكل حساب. تأكد أنها موقعة من معد ومراجع، وأن رصيد الكشف يطابق كشف البنك نفسه، وألا يوجد بند تسوية أقدم من شهر دون سبب. ومنهجنا في مقال [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].',
        'العملاء: اطلب تقرير أعمار العملاء، وقارن إجماليه برصيد العملاء في الميزانية، وانظر إلى أقدم الأرصدة وإلى العملاء ذوي الأرصدة الدائنة.',
        'الموردون: افعل الشيء نفسه مع أعمار الموردين؛ فالأرصدة المدينة لدى الموردين تعني غالبًا مدفوعات مكررة أو مقدمة لم يتابعها أحد.',
        'المخزون: اطلب نتيجة آخر جرد فعلي مقابل الدفاتر، وقائمة الأصناف ذات الكميات السالبة في النظام.',
        'الضرائب: اطلب آخر إقرار للقيمة المضافة ومطابقته مع سجلات الفاتورة الإلكترونية والدفتر. وإن لم توجد مطابقة فهذه هي الملاحظة. لمصر راجع [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]]، وللسعودية المطابقة الثلاثية في [[blog/saudi-zatca-penalties-audit-readiness/|الاستعداد لفحص هيئة الزكاة والضريبة والجمارك]].',
        'القيود اليدوية: اطلب قائمة القيود اليدوية المرحلة في آخر شهر من الفترة، مع المستخدم والمبلغ. اختر أكبر خمسة واطلب مستنداتها.'
      ] },
      { p: 'اطرح هذه الأسئلة بهدوء وكتابةً، وامنح الفريق وقتًا للإجابة. الهدف الدليل لا اللوم. وإن كشفت إجابة عن أمر جسيم، كدفعة لطرف مجهول، فاحفظ المستندات واستعن بجهة مستقلة قبل أي استنتاج.' },
      { h2: 'لماذا تصبح الحسابات غير موثوقة؟' },
      { p: 'تجربتنا أن الأسباب هيكلية في الغالب.' },
      { ul: [
        'لا تقويم للإقفال: يُقفل الشهر حين يتسع وقت أحدهم، فتصل المستندات متأخرة وتقع التصحيحات في فترات مقفلة.',
        'مطابقات بلا مسؤول: كل شخص يفترض أن غيره يتولى البنك أو القيمة المضافة أو الأرصدة البينية.',
        'شخص واحد يفعل كل شيء: المستخدم ذاته ينشئ الموردين ويرحّل الفواتير ويصرف المدفوعات دون مراجعة. راجع مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].',
        'نظام أُعد دون محاسب: ربط حسابات خاطئ أو ضرائب أو تقييم مخزون خاطئ يجعل كل معاملة خاطئة قليلًا.',
        'لا تواريخ قفل: تبقى الشهور الماضية مفتوحة، فتتغير أرصدة سبق عرضها.',
        'دوران العاملين ومعرفة غير موثقة: حين يرحل المحاسب لا يعرف أحد كيف بُنيت الأرصدة.'
      ] },
      { h2: 'ما الضوابط التي تعيد الموثوقية إلى الأرقام؟' },
      { table: {
        caption: 'ضوابط تعيد الموثوقية، ومن يتولاها',
        head: ['الضابط', 'معناه عمليًا', 'المسؤول'],
        rows: [
          ['تقويم الإقفال', 'يوم عمل ثابت لكل خطوة إقفال وللتقرير النهائي', 'رئيس الحسابات'],
          ['مطابقات شهرية بمراجعة', 'مطابقة البنك والعملاء والموردين والمخزون والقيمة المضافة والأرصدة البينية، بتوقيع معد ومراجع', 'رئيس الحسابات والمدير المالي'],
          ['تواريخ القفل', 'قفل كل شهر مقفل في النظام حتى لا تتغير الأرقام المعروضة بصمت', 'المدير المالي'],
          ['الفصل بين المهام', 'أشخاص مختلفون للبيانات الأساسية والترحيل وصرف المدفوعات', 'المالك والمدير المالي'],
          ['مراجعة القيود اليدوية', 'كل قيد يدوي فوق حد معين بمستند واعتماد، ومراجعة شهرية لقيود المستخدمين الكبار', 'المدير المالي'],
          ['قاعدة الحساب المعلق', 'لا يبقى شيء معلقًا بعد نهاية الشهر دون مسؤول محدد وتاريخ', 'رئيس الحسابات'],
          ['نظرة مستقلة', 'مراجعة داخلية أو متابعة مستمرة بين المراجعات الخارجية', 'مجلس الإدارة أو لجنة المراجعة']
        ]
      } },
      { p: 'والروتين الكامل في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري على {lat}Odoo{/lat}]]. وللقيود اليدوية، الاختبارات التي يجريها المراجع في [[blog/journal-entry-testing-checklist/|قائمة اختبار قيود اليومية]]. والدفاتر الموثوقة تقصّر المراجعة الخارجية أيضًا؛ وأثر الجاهزية على المراجعة مشروح في مقال [[blog/external-audit-fees-readiness/|ما الذي يحدد أتعاب المراجعة الخارجية]].' },
      { quote: 'المؤشر التحذيري سؤال، فأجب عنه بالدليل قبل أن تجيب عنه باستنتاج.' },
      { h2: 'متى تستعين بجهة خارجية؟' },
      { p: 'استعن بجهة مستقلة حين لا يُطابق البنك منذ عدة شهور، أو حين تبقى المشكلات ذاتها بعد إقفالين من إثارتها، أو حين يعتمد ممول أو مستثمر أو مراجع على أرقام لا تستطيع إسنادها، أو حين تشير إجابة إلى دفعة أو علاقة لا يستطيع أحد تفسيرها. والخطوة الأولى عادة فحص تشخيصي قصير: إعادة بناء المطابقات، وحصر البنود المفتوحة بأعمارها، والفصل بين الأخطاء والبنود التي تحتاج مزيدًا من الفحص. وحجة وجود وظيفة دائمة في مقال [[blog/why-internal-audit-matters/|لماذا تهم المراجعة الداخلية]].' },
      { p: 'تنفذ {lat}MFT{/lat} هذه الفحوص التشخيصية و[[services/internal-audit/|برامج المراجعة الداخلية]] للشركات في مصر والسعودية، وتتيح منصة {lat}SEG Audit{/lat} فحصًا مجانيًا لميزان المراجعة يكشف المؤشرات الشائعة في دقائق. وفي مصر، حين يكون السبب نقص الطاقة لا ضعف الرقابة، قد يكون [[blog/outsourced-accounting-egypt/|مسك الحسابات الخارجي]] جزءًا من العلاج.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس رأي مراجعة ولا استنتاجًا جنائيًا بشأن أي شركة.' }
    ],
    faq: [
      { q: 'هل تعني الحسابات غير الموثوقة أن أحدًا يسرق؟', a: 'ليس بالضرورة. معظم الحسابات غير الموثوقة سببها مطابقات فائتة وأخطاء الفصل بين الفترات وسوء إعداد النظام وموظفون مثقلون. تعامل مع كل حالة شاذة كمؤشر يحتاج تفسيرًا، واجمع الأدلة، واستعن بجهة مستقلة إن أشارت إجابة إلى ما لا يمكن تفسيره.' },
      { q: 'ما أنفع فحص منفرد للمالك؟', a: 'التسوية البنكية الشهرية. اطلب تسوية الشهر الماضي لكل حساب، موقعة من معد ومراجع، دون بنود قديمة غير مفسرة. وإن لم تكن منجزة فبقية الدفتر غالبًا غير موثوق.' },
      { q: 'ما الحساب المعلق ولماذا يهم؟', a: 'الحساب المعلق أو الوسيط مكان مؤقت لمعاملات لم يُعرف تصنيفها بعد، ويجب أن يقترب من الصفر بعد كل إقفال. والرصيد الذي يكبر شهرًا بعد شهر يعني أن المعاملات تُركن بدل أن تُحسم.' },
      { q: 'كم يستغرق إصلاح الحسابات غير الموثوقة؟', a: 'يعتمد على عدد الشهور غير المطابقة وعدد الكيانات. والمسار المعتاد تسوية للفترات السابقة بنقطة نهاية واضحة، يتبعها روتين إقفال شهري ثابت بمطابقات ومراجعة.' },
      { q: 'هل سيكتشف المراجع الخارجي هذه المشكلات؟', a: 'قد يكتشف بعضها، لكن المراجعة مصممة لإبداء رأي في القوائم المالية السنوية لا لتشغيل ضوابطك الشهرية. وتبقى الإدارة مسؤولة عن دفاتر موثوقة وعن منع الاحتيال واكتشافه.' }
    ],
    sources: [
      { label: 'مجلس معايير المراجعة والتأكيد الدولية {lat}(IAASB){/lat}، معيار المراجعة الدولي {lat}240{/lat} المعدل: مسؤوليات المراجع المتعلقة بالاحتيال', url: 'https://www.iaasb.org/publications/isa-240-revised-auditor-s-responsibilities-relating-fraud-audit-financial-statements' },
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، خبر: تعديل معيار الاحتيال لتعزيز الثقة العامة (يوليو {lat}2025{/lat})', url: 'https://www.iaasb.org/news-events/2025-07/iaasb-revises-fraud-standard-enhance-public-trust' },
      { label: 'مجلس معايير المراجعة والتأكيد الدولية، صحيفة حقائق المعيار {lat}240{/lat} المعدل', url: 'https://ifacweb.blob.core.windows.net/publicfiles/2025-07/IAASB-ISA-240-Revised-Fraud-Fact-Sheet.pdf' }
    ]
  }
};
