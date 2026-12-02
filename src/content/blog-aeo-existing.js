// AEO fields (short answer, takeaways, FAQ) for the five original posts in blog.en.js / blog.ar.js.
// Strictly derived from what each article already says (as expanded on 30 Nov 2026); no claim here
// that is not in the article body or its sources. Keyed by slug; merged in by build.js, and any
// field set on the post itself wins.

module.exports = {
  en: {
    'materiality-isa-320-threshold': {
      answer: 'A materiality threshold under ISA 320 is the documented amount above which a misstatement could reasonably influence the decisions of people who read the financial statements. You set it by choosing a benchmark that reflects how the business is judged, such as profit before tax or revenue, applying a percentage that reflects its risk, then setting a lower performance materiality and a clearly trivial line beneath it.',
      takeaways: [
        'ISA 320 gives a method, not a fixed number; the percentage is professional judgement.',
        'ISA 320 illustrates five percent of profit before tax for a profit-oriented manufacturer and one percent of revenue or expenses for a not-for-profit entity.',
        'Use performance materiality, not overall materiality, as the trigger for review and for a second approver.',
        'Combine size with nature: small related-party or override items can still matter.',
        'Document the benchmark, percentage and reasons, and recompute at each year-end or when the basis changes.'
      ],
      faq: [
        { q: 'What percentage is used for materiality in an audit?', a: 'ISA 320 does not prescribe one. Its application material illustrates five percent of profit before tax from continuing operations for a profit-oriented manufacturer and one percent of total revenue or total expenses for a not-for-profit entity. The percentage chosen for any entity is professional judgement, lower when risk is higher.' },
        { q: 'What is performance materiality?', a: 'Performance materiality is an amount set below overall materiality so that several small misstatements cannot add up to a material one without being noticed. Teams use it to scope tests and to decide which entries need review or a second approver.' },
        { q: 'What is the clearly trivial threshold?', a: 'It is a small amount below which misstatements are not accumulated, in the spirit of ISA 450. It keeps the exception list readable, but a trivial difference that repeats, for example from the same user or vendor, is still a control finding.' },
        { q: 'Which benchmark should a loss-making company use?', a: 'When profit is small, volatile or negative, a profit-based threshold becomes meaningless. A small percentage of revenue or total expenses is usually more stable, checked against what a percentage of average multi-year profit would give.' },
        { q: 'Does ISA 320 apply to internal audit?', a: 'ISA 320 is written for the external auditor’s opinion, so it is not binding on internal audit. Internal audit borrows the method because the IIA’s Global Internal Audit Standards require the significance of each finding to be evaluated, and a documented threshold gives that evaluation a number the board understands.' },
        { q: 'How often should the materiality threshold be reviewed?', a: 'Recompute it at each year-end and whenever the basis changes, for example after an acquisition, a large change in revenue or a move from profit to loss. ISA 320 also requires revision when new information would have led to a different figure at the start.' }
      ]
    },
    'zatca-phase-two-odoo-checklist': {
      answer: 'ZATCA Phase 2 requires selected VAT-registered taxpayers to integrate their invoicing system with ZATCA’s FATOORA platform: standard invoices are cleared before reaching the buyer and simplified invoices are reported within 24 hours. In Odoo, complete company data, onboard every sales journal in simulation, test every document type, then switch to production, which is irreversible, and onboard each journal again.',
      takeaways: [
        'Phase 2 applies to taxpayers ZATCA selects in integration waves; the 25th wave is due by 1 February 2027.',
        'Standard invoices are cleared before sharing; simplified invoices are reported within 24 hours.',
        'Test every document type in simulation; Odoo’s switch to production is irreversible and each journal must be onboarded again.',
        'Credit and debit notes must reference the original invoice and state the reason.',
        'After go-live, reconcile FATOORA statuses with the sales ledger every month before the VAT return.'
      ],
      faq: [
        { q: 'Who must comply with ZATCA Phase 2?', a: 'VAT-registered taxpayers in Saudi Arabia that ZATCA selects for an integration wave, based on VAT-taxable revenue above the wave threshold in specified years. ZATCA notifies each taxpayer directly with its deadline; for the 25th wave the deadline is 1 February 2027.' },
        { q: 'What is the difference between clearance and reporting?', a: 'Clearance applies to standard tax invoices: ZATCA validates and stamps them before you share them with the buyer. Reporting applies to simplified invoices: you send them to ZATCA within 24 hours of issue, before or after sharing them with the customer.' },
        { q: 'Does Odoo support ZATCA Phase 2?', a: 'Yes. Odoo’s Saudi localisation onboards each sales journal with an OTP from the FATOORA portal, first in simulation and then in production. Whether a specific implementation is compliant depends on company data, tax mapping, document testing and credit note handling.' },
        { q: 'Can I edit an invoice after ZATCA accepts it?', a: 'No. Odoo allows resetting a submitted invoice to draft only in sandbox or simulation modes. In production, correct an accepted invoice with a credit or debit note that references the original and states the reason.' },
        { q: 'Why are ZATCA credit notes rejected?', a: 'A frequent cause is a credit or debit note issued as a free-standing document, without a reference to the original invoice or without a reason. Issuing credit notes only from the original invoice in Odoo, with a mandatory reason, removes most of these rejections.' }
      ]
    },
    'egypt-eta-einvoicing-odoo-mistakes': {
      answer: 'Most Egyptian Tax Authority e-invoice rejections from Odoo come from master data, not tax: products without an approved GS1 or EGS item code, customers with the wrong identification type, branch data that differs from the registration, unlisted units of measure, discounts at the wrong level, missing exchange rates, and credit notes that do not correctly reference the original invoice’s UUID.',
      takeaways: [
        'ETA rejections are usually master-data problems that were visible in Odoo weeks earlier.',
        'Block each error at the point of entry with a validation rule, and send fixes back to the record’s owner.',
        'A credit note must reference the original UUIDs, stay within their totals, add no new lines and match issuer and recipient.',
        'Test every document type in pre-production before switching to production.',
        'Reconcile portal statuses with the Odoo sales ledger every month before the VAT return.'
      ],
      faq: [
        { q: 'Why is my e-invoice rejected by the Egyptian Tax Authority?', a: 'Usually because a record in the ERP is wrong: a missing or wrong item code, an incorrect customer identification type, branch data that does not match the registration, a unit of measure outside the ETA list, or totals that do not reconcile. Fix the record, not just the document.' },
        { q: 'What is the difference between GS1 and EGS codes?', a: 'GS1 codes are global barcodes used for goods. EGS codes are internal codes a company registers with the ETA for goods or services. Each sellable product in Odoo needs one of them, plus an ETA item code where it differs from the barcode.' },
        { q: 'What rules apply to ETA credit notes?', a: 'Under the ETA SDK, a credit note references the UUIDs of the invoices it corrects, cannot exceed their totals, cannot add new lines, and must relate to invoices issued earlier by the same issuer to the same recipient.' },
        { q: 'Can Odoo prevent ETA e-invoice errors?', a: 'Yes. Odoo can enforce validation rules at entry, such as refusing to save a sellable product without an item code or to confirm an invoice with an unmapped unit. MFT configures these rules during implementation.' },
        { q: 'Does the e-receipt mandate apply alongside e-invoicing?', a: 'For businesses that sell to consumers and have been brought into it by an ETA decision, yes. The e-receipt system has been rolled out in phases since 2022, runs on its own API with point-of-sale device registration, and is tested separately from invoices.' },
        { q: 'Can a new company issue e-invoices with a temporary tax card?', a: 'No. Since 29 July 2026, Law No. 150 of 2026 lets the ETA issue a temporary tax card valid for eight months to complete establishment and licensing, and according to PwC it cannot be used to issue e-invoices or e-receipts. Plan the switch to production around the permanent registration.' }
      ]
    },
    'continuous-audit-eleven-months': {
      answer: 'Continuous auditing is internal audit that tests the whole population of transactions against defined rules throughout the year, shortly after posting, and routes each exception to a named reviewer. It finds what an annual sample is not designed to catch in time, such as duplicate payments, approvals outside the matrix and cut-off errors, and it complements rather than replaces the external audit.',
      takeaways: [
        'An annual audit gives assurance on the statements as a whole; it is not designed to watch the other eleven months.',
        'The ACFE’s 2026 report found the median occupational fraud lasts 12 months before detection.',
        'Start with one process, three to five tests, a named reviewer and a weekly cadence.',
        'Ownership must be independent of the process tested; finance owns the fixes, not the tests.',
        'Under ISA 610 (Revised 2013) the external auditor decides how far to use internal audit work.'
      ],
      faq: [
        { q: 'What is the difference between continuous auditing and continuous monitoring?', a: 'Continuous monitoring is performed by management as part of a control, such as a supervisor reviewing a daily duplicate report. Continuous auditing is performed by an independent function that tests whether those controls work. The tests can look alike; ownership and independence differ.' },
        { q: 'What does continuous auditing typically find?', a: 'Duplicate and near-duplicate payments, approvals outside the approval matrix, cut-off errors, inventory valuation drift, late manual journal entries in round amounts, and vendor bank details changed shortly before a payment.' },
        { q: 'How long does it take to set up continuous auditing?', a: 'A first process can be running within a quarter: choose one high-volume process, write three to five tests, run them backwards on the last closed quarter to calibrate, then run weekly with a named reviewer. Add processes only when the first queue is cleared on time.' },
        { q: 'Does continuous auditing replace the external audit?', a: 'No. It complements it. Under ISA 610 (Revised 2013) the external auditor decides whether and how far to use internal audit work, so better evidence can make the annual audit smoother, but reliance is never automatic.' },
        { q: 'Who should own continuous auditing in a mid-sized company?', a: 'Someone independent of the processes being tested: the internal audit function or an outsourced provider reporting to the audit committee or owner. A chief accountant reviewing their own team is doing useful monitoring, not independent audit.' }
      ]
    },
    'agents-draft-people-approve': {
      answer: 'Human approval for AI in accounting means an AI agent may prepare an entry, adjustment or finding, but only a named, authorised person can turn it into a posting. In MFT Intelligence agents only draft, approval is tiered by your ISA 320 materiality threshold, findings must cite the records they came from, corrections are reversals, never deletions, and every run is logged.',
      takeaways: [
        'Agents only draft; a registered person approves every entry, and a second person at or above the materiality threshold.',
        'Findings must cite the records retrieved in that run, or the evidence gate rejects them.',
        'Mistakes are corrected by reversing entries that reference the original, never by deletion.',
        'Every run is logged, and the log is kept for seven years by default.',
        'Before connecting any AI tool, ask who can post, who approves, what is cited, what is logged and where data is processed.'
      ],
      faq: [
        { q: 'Should AI be allowed to post journal entries automatically?', a: 'Not without a person’s decision. Accountability for the ledger cannot be delegated to software, and an entry posted without approval leaves nobody who can explain it to an auditor or tax authority. Let the AI prepare the draft and the evidence, and keep the posting decision with a named approver.' },
        { q: 'Can MFT Intelligence post entries to Odoo on its own?', a: 'No. Agents only draft entries with evidence attached, and registered approvers must approve them. Live write-back to Odoo is configured per client once the connector is in place; until then approved drafts are handed to the team as ready-to-post entries.' },
        { q: 'How does materiality-tiered approval work?', a: 'A draft below your documented ISA 320 threshold needs one registered approver; a draft at or above it needs a second registered reviewer or manager. Reversals follow the tier of the original entry, and approvals from unregistered or self-approving users are refused.' },
        { q: 'What happens if an AI agent’s finding cites no evidence?', a: 'The evidence gate rejects it and shows it to the reviewer struck through, never as a fact. The agent may report that it found nothing, but it may not guess.' },
        { q: 'What should an AI run log contain?', a: 'Which model processed the data and whether it ran in the cloud, the tokens used, the client and task, and every approval, execution and reversal with the resulting entry id. MFT keeps it for seven years by default, in line with working-paper conventions.' }
      ]
    }
  },
  ar: {
    'materiality-isa-320-threshold': {
      answer: 'الأهمية النسبية في المراجعة وفق {lat}ISA 320{/lat} هي الحد الموثّق الذي إذا تجاوزه تحريف أمكن أن يؤثر في قرارات من يقرؤون القوائم المالية. وتُحسب باختيار مقياس يعكس كيف يُحكم على الشركة، كالربح قبل الضريبة أو الإيراد، ثم تطبيق نسبة تعكس مخاطرها، ثم تحديد أهمية نسبية للأداء وحد للأخطاء التافهة تحتها.',
      takeaways: [
        'معيار {lat}ISA 320{/lat} يعطي منهجًا لا رقمًا ثابتًا، والنسبة حكم مهني.',
        'يضرب المعيار مثال خمسة بالمئة من الربح قبل الضريبة لمنشأة صناعية هادفة للربح، وواحد بالمئة من الإيرادات أو المصروفات لمنشأة غير هادفة للربح.',
        'استخدم الأهمية النسبية للأداء لا الكلية محفزًا للمراجعة وللمعتمِد الثاني.',
        'اجمع الحجم مع الطبيعة: بنود الأطراف ذات العلاقة أو التجاوز الصغيرة قد تهم.',
        'وثّق المقياس والنسبة والأسباب، وأعد الحساب في نهاية كل سنة أو عند تغيّر الأساس.'
      ],
      faq: [
        { q: 'ما النسبة المستخدمة لحساب الأهمية النسبية في المراجعة؟', a: 'لا يفرض {lat}ISA 320{/lat} نسبة بعينها. تضرب مادته التطبيقية مثال خمسة بالمئة من الربح قبل الضريبة من العمليات المستمرة لمنشأة صناعية هادفة للربح، وواحد بالمئة من إجمالي الإيرادات أو المصروفات لمنشأة غير هادفة للربح. والنسبة المختارة لكل منشأة حكم مهني، وتنخفض كلما ارتفعت المخاطر.' },
        { q: 'ما الأهمية النسبية للأداء؟', a: 'هي مبلغ أدنى يُحدَّد تحت الأهمية النسبية الكلية حتى لا تتراكم أخطاء صغيرة عدة إلى خطأ جوهري دون أن تُلاحظ. ويستخدمها الفريق لتحديد نطاق الاختبارات والقيود التي تحتاج مراجعة أو معتمِدًا ثانيًا.' },
        { q: 'ما حد الأخطاء التافهة؟', a: 'هو مبلغ صغير لا تُجمع التحريفات تحته، على روح معيار {lat}ISA 450{/lat}. يُبقي قائمة الاستثناءات مقروءة، لكن الفرق التافه الذي يتكرر من المستخدم نفسه أو المورّد نفسه يبقى ملاحظة رقابية.' },
        { q: 'ما المقياس المناسب لشركة خاسرة؟', a: 'حين يكون الربح صغيرًا أو متقلبًا أو سالبًا يفقد الحد المبني عليه معناه. وغالبًا تكون نسبة صغيرة من الإيراد أو إجمالي المصروفات أكثر استقرارًا، مع مقارنتها بما تعطيه نسبة من متوسط ربح عدة سنوات.' },
        { q: 'هل ينطبق {lat}ISA 320{/lat} على المراجعة الداخلية؟', a: 'المعيار مكتوب لرأي المراجع الخارجي، فلا يُلزم المراجعة الداخلية. لكنها تستعير منهجه لأن معايير المراجعة الداخلية العالمية تطلب تقييم أهمية كل ملاحظة، والحد الموثّق يعطي هذا التقييم رقمًا يفهمه المجلس.' },
        { q: 'كم مرة ينبغي مراجعة حد الأهمية النسبية؟', a: 'أعد حسابه في نهاية كل سنة وكلما تغيّر الأساس، كاستحواذ أو تغيّر كبير في الإيراد أو تحوّل من ربح إلى خسارة. ويطلب المعيار أيضًا تعديله إذا ظهرت معلومات كانت ستؤدي إلى رقم مختلف لو عُرفت من البداية.' }
      ]
    },
    'zatca-phase-two-odoo-checklist': {
      answer: 'المرحلة الثانية من الفوترة الإلكترونية تُلزم المكلّفين الذين تختارهم الهيئة بربط نظام فوترتهم بمنصة «فاتورة»: الفاتورة القياسية تُعتمد قبل وصولها إلى المشتري، والمبسطة يُبلَّغ عنها خلال أربع وعشرين ساعة. وفي {lat}Odoo{/lat} أكمل بيانات الشركة، واربط كل يومية مبيعات في المحاكاة، واختبر كل نوع مستند، ثم انتقل إلى الإنتاج الذي لا رجعة فيه، وأعد ربط كل يومية.',
      takeaways: [
        'تنطبق المرحلة الثانية على من تختارهم الهيئة في موجات الربط؛ وموعد الموجة الخامسة والعشرين {lat}1{/lat} فبراير {lat}2027{/lat}.',
        'الفاتورة القياسية تُعتمد قبل المشاركة، والمبسطة يُبلَّغ عنها خلال أربع وعشرين ساعة.',
        'اختبر كل نوع مستند في المحاكاة؛ فالتحويل إلى الإنتاج في {lat}Odoo{/lat} لا رجعة فيه ويلزم إعادة ربط كل يومية.',
        'إشعارات الدائن والمدين يجب أن تشير إلى الفاتورة الأصلية وتذكر السبب.',
        'بعد التشغيل طابق حالات «فاتورة» مع دفتر المبيعات كل شهر قبل إقرار القيمة المضافة.'
      ],
      faq: [
        { q: 'من يلزمه الربط في المرحلة الثانية من الفوترة الإلكترونية؟', a: 'المكلّفون المسجّلون في ضريبة القيمة المضافة في المملكة الذين تختارهم الهيئة ضمن موجة ربط، بناءً على إيرادات خاضعة للضريبة تتجاوز حد الموجة في سنوات محددة. وتُخطر الهيئة كل مكلّف مباشرة بموعده، وموعد الموجة الخامسة والعشرين {lat}1{/lat} فبراير {lat}2027{/lat}.' },
        { q: 'ما الفرق بين اعتماد الفاتورة والإبلاغ عنها؟', a: 'الاعتماد للفواتير الضريبية القياسية: تتحقق منها الهيئة وتختمها قبل أن تشاركها مع المشتري. والإبلاغ للفواتير المبسطة: ترسلها إلى الهيئة خلال أربع وعشرين ساعة من إصدارها، قبل مشاركتها مع العميل أو بعدها.' },
        { q: 'هل يدعم {lat}Odoo{/lat} المرحلة الثانية من الفوترة الإلكترونية؟', a: 'نعم. يربط التوطين السعودي في {lat}Odoo{/lat} كل يومية مبيعات برمز تحقق من بوابة «فاتورة»، في المحاكاة أولًا ثم في الإنتاج. أما امتثال تنفيذ بعينه فيتوقف على بيانات الشركة وربط الضرائب واختبار المستندات ومعالجة إشعارات الدائن.' },
        { q: 'هل يمكن تعديل فاتورة بعد قبولها من الهيئة؟', a: 'لا. لا يسمح {lat}Odoo{/lat} بإعادة الفاتورة المُرسلة إلى مسودة إلا في وضعي الاختبار والمحاكاة. وفي الإنتاج تُصحَّح الفاتورة المقبولة بإشعار دائن أو مدين يشير إلى الأصل ويذكر السبب.' },
        { q: 'لماذا تُرفض إشعارات الدائن لدى الهيئة؟', a: 'من الأسباب المتكررة إشعار دائن أو مدين يصدر مستندًا مستقلًا بلا إشارة إلى الفاتورة الأصلية أو بلا سبب. وإصدار إشعارات الدائن من الفاتورة الأصلية في {lat}Odoo{/lat} فقط، مع سبب إلزامي، يزيل أغلب هذه الحالات.' }
      ]
    },
    'egypt-eta-einvoicing-odoo-mistakes': {
      answer: 'أغلب حالات رفض الفاتورة الإلكترونية الصادرة من {lat}Odoo{/lat} لدى مصلحة الضرائب المصرية سببها البيانات الأساسية لا الضريبة: منتجات بلا كود صنف {lat}GS1{/lat} أو {lat}EGS{/lat} معتمد، وعملاء بنوع تعريف خاطئ، وبيانات فروع تخالف التسجيل، ووحدات قياس خارج القائمة، وخصومات في المستوى الخطأ، وأسعار صرف ناقصة، وإشعارات دائن لا تشير بشكل صحيح إلى المعرّف الفريد للفاتورة الأصلية.',
      takeaways: [
        'حالات رفض المصلحة غالبًا مشاكل بيانات أساسية كانت ظاهرة في {lat}Odoo{/lat} قبل أسابيع.',
        'امنع كل خطأ عند الإدخال بقاعدة تحقق، وأعد الإصلاح إلى صاحب السجل.',
        'إشعار الدائن يشير إلى المعرّفات الفريدة للأصل، ولا يتجاوز إجمالياتها، ولا يضيف بنودًا، ويطابق المُصدِر والمستلم.',
        'اختبر كل نوع مستند في بيئة ما قبل الإنتاج قبل التحويل إلى الإنتاج.',
        'طابق حالات البوابة مع دفتر المبيعات في {lat}Odoo{/lat} كل شهر قبل إقرار القيمة المضافة.'
      ],
      faq: [
        { q: 'لماذا ترفض مصلحة الضرائب المصرية فاتورتي الإلكترونية؟', a: 'عادةً لأن سجلًا في نظام تخطيط الموارد خاطئ: كود صنف ناقص أو خاطئ، أو نوع تعريف عميل غير صحيح، أو بيانات فرع لا تطابق التسجيل، أو وحدة قياس خارج قائمة المصلحة، أو إجماليات لا تتطابق. أصلح السجل، لا المستند وحده.' },
        { q: 'ما الفرق بين كود {lat}GS1{/lat} وكود {lat}EGS{/lat}؟', a: 'كود {lat}GS1{/lat} باركود عالمي للسلع، وكود {lat}EGS{/lat} كود داخلي تسجّله الشركة لدى المصلحة للسلع أو الخدمات. ويحتاج كل منتج قابل للبيع في {lat}Odoo{/lat} أحدهما، مع كود الصنف لدى المصلحة إن اختلف عن الباركود.' },
        { q: 'ما قواعد إشعار الدائن في الفاتورة الإلكترونية المصرية؟', a: 'وفق حزمة تطوير المصلحة، يشير إشعار الدائن إلى المعرّفات الفريدة للفواتير التي يصححها، ولا يتجاوز إجمالياتها، ولا يضيف بنودًا جديدة، ويجب أن يتعلق بفواتير صادرة قبله من المُصدِر نفسه للمستلم نفسه.' },
        { q: 'هل يستطيع {lat}Odoo{/lat} منع أخطاء الفاتورة الإلكترونية؟', a: 'نعم. يستطيع {lat}Odoo{/lat} فرض قواعد تحقق عند الإدخال، كرفض حفظ منتج قابل للبيع بلا كود صنف أو اعتماد فاتورة بوحدة غير مربوطة. وتضبط {lat}MFT{/lat} هذه القواعد أثناء التنفيذ.' },
        { q: 'هل ينطبق إلزام الإيصال الإلكتروني إلى جانب الفاتورة الإلكترونية؟', a: 'نعم على المنشآت التي تبيع للمستهلك وشملها قرار من المصلحة. فمنظومة الإيصال الإلكتروني تُطبَّق على مراحل منذ {lat}2022{/lat}، وتعمل بواجهة مستقلة مع تسجيل أجهزة نقاط البيع، وتُختبر منفصلة عن الفواتير.' },
        { q: 'هل تستطيع شركة جديدة إصدار فواتير إلكترونية بالبطاقة الضريبية المؤقتة؟', a: 'لا. منذ {lat}29{/lat} يوليو {lat}2026{/lat} يجيز القانون رقم {lat}150{/lat} لسنة {lat}2026{/lat} للمصلحة إصدار بطاقة ضريبية مؤقتة صالحة ثمانية أشهر لاستكمال التأسيس والترخيص، ووفق {lat}PwC{/lat} لا يجوز استخدامها في إصدار فواتير أو إيصالات إلكترونية. فاربط الانتقال إلى الإنتاج بالتسجيل الدائم.' }
      ]
    },
    'continuous-audit-eleven-months': {
      answer: 'المراجعة المستمرة مراجعة داخلية تختبر مجتمع المعاملات كله وفق قواعد محددة طوال السنة، بعد الترحيل بوقت قصير، وتحيل كل استثناء إلى مراجع مسمّى. وتكشف ما ليست العينة السنوية مصممة لالتقاطه في وقته، كالمدفوعات المكررة والاعتمادات خارج المصفوفة وأخطاء الفصل الزمني، وهي تكمّل المراجعة الخارجية ولا تحل محلها.',
      takeaways: [
        'المراجعة السنوية تعطي تأكيدًا على القوائم ككل، وليست مصممة لمراقبة الأشهر الأحد عشر الأخرى.',
        'وجد تقرير {lat}ACFE{/lat} لعام {lat}2026{/lat} أن حالة الاحتيال المهني الوسيطة تستمر {lat}12{/lat} شهرًا قبل اكتشافها.',
        'ابدأ بعملية واحدة، وثلاثة إلى خمسة اختبارات، ومراجع مسمّى، ووتيرة أسبوعية.',
        'الملكية مستقلة عن العملية المختبرة؛ المالية تملك الإصلاحات لا الاختبارات.',
        'بموجب {lat}ISA 610 (Revised 2013){/lat} يقرر المراجع الخارجي مدى استخدامه عمل المراجعة الداخلية.'
      ],
      faq: [
        { q: 'ما الفرق بين المراجعة المستمرة والمتابعة المستمرة؟', a: 'المتابعة المستمرة تقوم بها الإدارة جزءًا من الضابط الرقابي، كمشرف يراجع تقرير التكرار يوميًا. أما المراجعة المستمرة فتقوم بها وظيفة مستقلة تختبر هل تعمل تلك الضوابط. وقد تتشابه الاختبارات، لكن الملكية والاستقلال مختلفان.' },
        { q: 'ما الذي تجده المراجعة المستمرة عادة؟', a: 'المدفوعات المكررة وشبه المكررة، والاعتمادات خارج مصفوفة الصلاحيات، وأخطاء الفصل الزمني، وانحراف تقييم المخزون، والقيود اليدوية المتأخرة بمبالغ مدوّرة، وتغيير البيانات البنكية للمورّد قبل دفعة بوقت قصير.' },
        { q: 'كم يستغرق بدء المراجعة المستمرة؟', a: 'يمكن تشغيل أول عملية خلال ربع سنة: اختر عملية كثيرة الحركة، واكتب ثلاثة إلى خمسة اختبارات، وشغّلها بأثر رجعي على آخر ربع مقفل لضبط الحدود، ثم أسبوعيًا مع مراجع مسمّى. ولا تضف عمليات إلا حين تُصفّى القائمة الأولى في موعدها.' },
        { q: 'هل تحل المراجعة المستمرة محل المراجعة الخارجية؟', a: 'لا، بل تكمّلها. فبموجب {lat}ISA 610 (Revised 2013){/lat} يقرر المراجع الخارجي هل يستخدم عمل المراجعة الداخلية وإلى أي حد، فالأدلة الأفضل قد تجعل المراجعة السنوية أيسر، لكن الاعتماد عليها لا يكون تلقائيًا.' },
        { q: 'من يملك المراجعة المستمرة في الشركة المتوسطة؟', a: 'طرف مستقل عن العمليات المختبرة: وظيفة المراجعة الداخلية أو مزوّد خارجي يرفع تقاريره إلى لجنة المراجعة أو المالك. ورئيس الحسابات الذي يراجع فريقه يقوم بمتابعة مفيدة، لا بمراجعة مستقلة.' }
      ]
    },
    'agents-draft-people-approve': {
      answer: 'الرقابة على الذكاء الاصطناعي في المحاسبة تعني أن الوكيل يجوز له إعداد قيد أو تسوية أو ملاحظة، لكن لا يحوّلها إلى ترحيل إلا شخص مسمّى مفوَّض. وفي {lat}MFT Intelligence{/lat} يُعدّ الوكلاء المسودات فقط، ويتدرج الاعتماد حسب حد الأهمية النسبية ({lat}ISA 320{/lat})، وتستشهد الملاحظات بسجلاتها، ويكون التصحيح بقيود عكسية لا بالحذف، وكل تشغيلة مسجّلة.',
      takeaways: [
        'الوكلاء يُعدّون المسودات فقط؛ وشخص مسجّل يعتمد كل قيد، وشخص ثانٍ عند حد الأهمية النسبية أو فوقه.',
        'الملاحظات يجب أن تستشهد بالسجلات المسترجعة في التشغيلة نفسها، وإلا رفضتها بوابة الأدلة.',
        'تُصحَّح الأخطاء بقيود عكسية تشير إلى الأصل، لا بالحذف أبدًا.',
        'كل تشغيلة مسجّلة، ويُحتفظ بالسجل سبع سنوات افتراضيًا.',
        'قبل ربط أي أداة اسأل: من يرحّل، ومن يعتمد، وبماذا تستشهد، وماذا يُسجَّل، وأين تُعالَج البيانات.'
      ],
      faq: [
        { q: 'هل يجوز السماح للذكاء الاصطناعي بترحيل القيود تلقائيًا؟', a: 'ليس دون قرار إنسان. فالمساءلة عن الدفتر لا تُفوَّض إلى برنامج، والقيد المرحّل دون اعتماد لا يترك أحدًا يستطيع شرحه لمراجع أو جهة ضريبية. دع الذكاء الاصطناعي يُعدّ المسودة والدليل، وأبقِ قرار الترحيل عند معتمِد مسمّى.' },
        { q: 'هل تستطيع {lat}MFT Intelligence{/lat} ترحيل القيود إلى {lat}Odoo{/lat} من تلقاء نفسها؟', a: 'لا. الوكلاء يُعدّون مسودات القيود مرفقة بأدلتها فقط، ويجب أن يعتمدها معتمِدون مسجّلون. والكتابة الفعلية في {lat}Odoo{/lat} تُضبط لكل عميل بعد تهيئة موصّله، وحتى ذلك الحين تُسلَّم المسودات المعتمدة للفريق كقيود جاهزة للترحيل.' },
        { q: 'كيف يعمل الاعتماد المتدرج حسب الأهمية النسبية؟', a: 'المسودة تحت حدك الموثّق وفق {lat}ISA 320{/lat} تحتاج معتمِدًا مسجّلًا واحدًا، والمسودة عنده أو فوقه تحتاج مراجعًا أو مديرًا مسجّلًا ثانيًا. والقيود العكسية تتبع مستوى القيد الأصلي، واعتمادات المستخدمين غير المسجّلين أو المعتمدين لأنفسهم تُرفض.' },
        { q: 'ماذا يحدث إذا لم تستشهد ملاحظة الوكيل بأي دليل؟', a: 'ترفضها بوابة الأدلة وتُعرض للمراجع مشطوبة، لا كحقيقة أبدًا. يُسمح للوكيل بأن يقول إنه لم يجد شيئًا، ولا يُسمح له أن يخمّن.' },
        { q: 'ماذا يجب أن يتضمن سجل تشغيل الذكاء الاصطناعي؟', a: 'أي نموذج عالج البيانات وهل عمل في السحابة، والتوكنات المستخدمة، والعميل والمهمة، وكل اعتماد وتنفيذ وعكس مع رقم القيد الناتج. وتحتفظ به {lat}MFT{/lat} سبع سنوات افتراضيًا وفق أعراف أوراق العمل.' }
      ]
    }
  }
};
