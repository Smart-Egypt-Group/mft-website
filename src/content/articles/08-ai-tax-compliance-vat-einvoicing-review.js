// 08. AI for tax compliance review: VAT reconciliation, e-invoice data checks, withholding tax and the limits of AI
module.exports = {
  en: {
    slug: 'ai-tax-compliance-vat-einvoicing-review',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an e-invoice and the ledger side by side with their lines linked, with the one line that does not agree highlighted in cyan.' },
    date: '2026-02-02',
    updated: '2026-11-30',
    title: 'AI for tax compliance review: VAT, e-invoices and withholding tax checks',
    metaTitle: 'AI for Tax Compliance Review: VAT and E-Invoices',
    dek: 'AI can reconcile the VAT return to the ledger, test every e-invoice against the books and flag the wrong tax code before the authority does. It cannot decide a tax position. Here is where the line sits.',
    description: 'AI for tax compliance review: reconcile the VAT return, check ETA and ZATCA e-invoices against the ledger, run anomaly and withholding tax checks.',
    keywords: [
      'AI for tax compliance',
      'AI tax compliance review',
      'VAT return reconciliation',
      'e-invoice data validation against ledger',
      'ETA and ZATCA e-invoicing checks',
      'withholding tax review'
    ],
    about: ['Value added tax', 'Electronic invoicing (Egyptian Tax Authority)', 'ZATCA e-invoicing (FATOORA)', 'Withholding tax', 'Artificial intelligence', 'Odoo'],
    answer: 'AI for tax compliance review tests every sales and purchase document against the ledger and the tax rules the company has configured: it reconciles the VAT return to the general ledger, matches e-invoices and e-receipts accepted by ETA or ZATCA to booked transactions, and flags wrong tax codes, missing buyer identifiers and unreferenced credit notes. Tax positions and interpretations stay with qualified people.',
    takeaways: [
      'The highest-value check is a three-way agreement: VAT return, general ledger and the documents the tax authority holds.',
      'Rules catch most tax data errors; AI helps rank them and explain patterns, such as one user or one product causing most of them.',
      'Run the checks monthly, before filing, not once a year when the assessment arrives.',
      'AI must not decide tax treatment, exemptions or positions in a dispute; it prepares the evidence for the person who does.',
      'Keep every check, exception and resolution on file: it is your defence in an inspection.'
    ],
    body: [
      { p: 'Tax surprises rarely come from a complex position. They come from data: a sales invoice issued with the wrong tax code, a credit note that does not point to its original invoice, a customer tax number missing on a document the authority already holds. Since e-invoicing, the tax authority sees those documents as soon as they are issued. The question for a finance manager is whether the company sees the same errors first.' },
      { p: 'This article sets out how AI supports a monthly tax compliance review in Egypt and Saudi Arabia: which reconciliations to run, which anomaly checks matter, how to review withholding tax, what AI must never decide, and what to keep on file. Rules described here are as of 30 November 2026.' },
      { h2: 'What is AI for tax compliance review?' },
      { p: 'AI for tax compliance review is the use of automated rules and models to test the complete population of tax-relevant transactions, sales, purchases, credit notes, e-invoices and withholding, against the ledger, the tax return and the company’s configured tax rules, and to route each exception to a qualified person for resolution. It is a review tool. It does not file returns on its own and it does not decide tax treatment.' },
      { p: 'It applies the ideas in [[blog/full-population-testing-ai-vs-sampling/|full-population testing]] to tax: instead of sampling a few invoices before filing, every document is tested, and people spend their time on the exceptions.' },
      { h2: 'How does AI reconcile the VAT return to the ledger?' },
      { p: 'AI reconciles the VAT return by agreeing three sources: the amounts on the return, the VAT accounts in the general ledger and the documents recorded on the tax authority’s system. Any difference between them is an exception with a reason, not a plug.' },
      { ol: [
        'Agree output VAT and input VAT on the draft return to the balances of the VAT accounts in the general ledger for the period.',
        'Agree taxable sales on the return to sales documents accepted by ETA or reported to and cleared by ZATCA for the same period.',
        'Agree input VAT claimed to purchase documents that exist on the authority’s system and are recorded in the ledger.',
        'List every difference by cause: timing, documents rejected or cancelled, manual journal entries posted to VAT accounts, or tax codes mapped to the wrong return line.',
        'Clear or explain each difference before filing, and keep the reconciliation with the return.'
      ] },
      { p: 'In Odoo the tax report is built from tax grids, so a tax mapped to the wrong grid produces a return that looks right and is not. Our step-by-step method for Egypt is in [[blog/egypt-vat-return-odoo/|the Egypt VAT return from Odoo]]. Under Egyptian practice the monthly VAT return is due within the month following the tax period; confirm the deadline in force for your period with your tax adviser.' },
      { p: 'Manual journal entries to VAT accounts deserve a test of their own. They are legitimate for some adjustments, but each one breaks the link between the return and a document, and each one needs a reason and an approver.' },
      { h2: 'How do you validate e-invoice and e-receipt data against the ledger?' },
      { p: 'You validate e-invoice data by matching every document on the tax authority’s system to a booked transaction, and every booked taxable transaction to a document, on identifier, date, customer, amount and tax. The two lists should agree in both directions.' },
      { table: {
        caption: 'E-invoice to ledger checks and what each one catches',
        head: ['Check', 'Direction', 'What it catches'],
        rows: [
          ['Every accepted e-invoice or e-receipt has a ledger entry', 'Authority to ledger', 'Documents issued outside the ERP, or deleted after submission'],
          ['Every posted sales invoice has an accepted e-document', 'Ledger to authority', 'Invoices never submitted, rejected or stuck in a queue'],
          ['Amounts and tax agree line by line', 'Both', 'Edits after submission, rounding and currency conversion errors'],
          ['Cancelled or rejected documents are reversed in the ledger', 'Authority to ledger', 'Revenue and VAT still booked on documents no longer valid'],
          ['Purchase documents claimed for input VAT exist on the system', 'Ledger to authority', 'Input VAT claimed on documents the supplier never issued electronically']
        ]
      } },
      { p: 'In Egypt, the ETA system receives e-invoices for business sales and e-receipts for retail sales, each with a unique identifier; the background is in [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes in Odoo]] and [[blog/egypt-e-receipt-b2c/|the Egyptian e-receipt]]. In Saudi Arabia, ZATCA requires standard tax invoices to be cleared before they are shared with the buyer and simplified invoices to be reported, so the same two-way agreement applies; see [[blog/zatca-phase-two-odoo-checklist/|the ZATCA Phase 2 checklist]].' },
      { h2: 'Which tax anomaly checks should run every month?' },
      { p: 'A short set of anomaly checks catches most of the data errors that lead to rejected documents, disallowed input tax or assessment questions. Run them on the full population every month, before filing.' },
      { ul: [
        'Wrong tax codes: a product or customer whose tax code differs from its usual treatment, or a zero-rated or exempt code on a sale with no supporting reason recorded.',
        'Missing or invalid buyer identifiers: a business customer without a tax registration number, or an identification type that does not fit the customer type.',
        'Credit notes without a reference: under the ETA credit note specification and ZATCA’s tax invoicing guideline, a credit note should reference the original invoice it adjusts. A credit note with no reference, or referencing an invoice from another customer, is an exception.',
        'Credit notes issued long after the original or at the period end, which need commercial support.',
        'Tax amount inconsistencies: VAT on the document that does not equal rate times taxable amount within rounding.',
        'Unusual users or timing: tax codes changed manually on posted documents, or many documents edited by one user just before filing.'
      ] },
      { p: 'Each hit is a question, not a conclusion. A zero-rated sale may be correct with the right export evidence; a late credit note may reflect a real settlement. AI is useful here for ranking: if one product master record or one user causes most of the exceptions, fixing that one cause clears the pattern. The ranking logic is the same as in [[blog/ai-financial-fraud-detection/|AI financial fraud detection]], and the same rule applies: an anomaly is never treated as evasion or misconduct.' },
      { h2: 'How can AI support withholding tax checks?' },
      { p: 'AI supports withholding tax review by checking that every payment of a type subject to withholding has the tax deducted at the configured rate, recorded and later paid to the authority. It does not decide which rate or exemption applies.' },
      { ul: [
        'Coverage: payments to suppliers or non-residents of a type the company has classified as subject to withholding, with no withholding entry.',
        'Rate consistency: the same payment type withheld at different rates without a documented reason, such as a treaty certificate.',
        'Timing: withholding deducted but not yet paid to the authority by the due date. In Saudi Arabia, ZATCA’s withholding tax guidelines set rates by payment type for payments to non-residents and require payment of the tax withheld within the first ten days of the following month.',
        'Supporting documents: treaty relief applied without a valid tax residency certificate on file.',
        'Egypt: test against the withholding classifications and rates your tax adviser has confirmed under the rules in force, and refresh that table whenever the rules change.'
      ] },
      { h2: 'What must AI not decide in tax compliance?' },
      { p: 'AI must not decide tax treatment, interpretations or positions. These require professional judgement, knowledge of the facts and accountability that a model cannot hold.' },
      { ul: [
        'Whether a supply is taxable, zero-rated, exempt or out of scope.',
        'Whether a cost qualifies for input VAT recovery or a payment for treaty relief.',
        'How to respond to an assessment, an inspection query or a dispute.',
        'Whether to make a voluntary disclosure or amend a filed return.',
        'Any position that depends on reading a law, regulation, circular or ruling.'
      ] },
      { p: 'AI can collect the documents, summarise the history and draft the questions for the tax adviser. The decision, and the signature, stay with a qualified person. This is the same principle as [[blog/agents-draft-people-approve/|agents draft, people approve]], applied where the cost of a wrong answer is a disputed assessment.' },
      { h2: 'What audit trail does an AI tax review need?' },
      { p: 'An AI tax review needs an audit trail that shows, for each period, what was tested, what was found, who resolved it and how. That file is what you show the tax inspector and the external auditor, and it is the subject of [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].' },
      { ul: [
        'The population tested: number of documents and the period, reconciled to the ledger.',
        'The checks and their rules, with the version used for that period.',
        'Each exception, its owner, the resolution and the supporting document.',
        'The final VAT reconciliation and the filed return, with the approver’s name and date.',
        'Any change to tax codes or tax mappings during the period, with who approved it.'
      ] },
      { h2: 'How do you start an AI-assisted tax review?' },
      { ol: [
        'Map every tax code in use to its return line and confirm the mapping with your tax adviser.',
        'Build the three-way VAT reconciliation for the last closed month, by hand if necessary.',
        'Add the e-invoice two-way agreement and the six anomaly checks above.',
        'Run them for three months back to find the recurring causes, and fix master data first.',
        'Make the checks part of the monthly close, before the return is approved; see [[blog/month-end-close-checklist-odoo/|the month-end close checklist]].',
        'Report exceptions and their causes to the finance manager monthly.'
      ] },
      { p: 'MFT runs these reviews with finance teams as part of our [[services/tax-solutions/|tax solutions service]]. This article is general information as of 30 November 2026, not legal or tax advice for a specific case; confirm the rules that apply to your company with a qualified tax adviser.' }
    ],
    faq: [
      { q: 'Can AI prepare and file the VAT return?', a: 'AI can prepare the reconciliation and draft the return from the ledger, but a qualified person should review and approve it before filing. The filer is accountable for the return, and judgement is needed on unusual items. Treat AI as the preparer’s assistant, not the filer.' },
      { q: 'What is the most common e-invoicing data error?', a: 'In our reviews, master data causes most errors: a customer without a valid tax number, a product without the right code or tax setting, or an identification type that does not fit the customer. Fixing the master record once prevents the same error on every future document. AI helps by showing which records cause the most exceptions.' },
      { q: 'Why must a credit note reference the original invoice?', a: 'The reference links the adjustment to the sale it changes, so the tax authority can follow the reduction in output tax. Both the ETA credit note specification and ZATCA’s invoicing guideline expect that reference. A credit note without it is a common reason for questions in an inspection.' },
      { q: 'How often should a company run a tax compliance review?', a: 'Monthly, before each VAT return is approved, because errors are cheapest to fix while the period is still open. A quarterly or annual review lets the same error repeat on hundreds of documents. The monthly check also gives you a ready file when the authority asks.' },
      { q: 'Is using AI on tax data a data protection risk?', a: 'It can be, because invoices contain customer names, identifiers and sometimes personal data. Use read-only access, keep processing within approved systems, and send no more data to any external service than the check needs. Confirm the arrangement against the data protection rules that apply to you.' }
    ],
    sources: [
      { label: 'Egyptian Tax Authority SDK, Credit Note v1.0 document specification', url: 'https://sdk.invoicing.eta.gov.eg/documents/credit-note-v1-0/' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: tax administration (monthly VAT return deadline)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'ZATCA, "Guideline for Tax Invoicing and Records under VAT Provisions" (Version 3)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'ZATCA, FAQ: Should a taxpayer share e-invoices with ZATCA before or after sharing with the buyer?', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/FAQ/Pages/FAQ_053.aspx' },
      { label: 'ZATCA, General Guideline for Withholding Tax in accordance with the provisions of the Income Tax Law and its Implementing Regulations', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-In-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf' },
      { label: 'Odoo 19.0 documentation, Tax return (VAT report)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
    ]
  },
  ar: {
    slug: 'ai-tax-compliance-vat-einvoicing-review',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر فاتورة إلكترونية والدفاتر متجاورتين وبنودهما مربوطة، مع البند الوحيد غير المتطابق مميزًا باللون السماوي.' },
    date: '2026-02-02',
    updated: '2026-11-30',
    title: 'الذكاء الاصطناعي في مراجعة الالتزام الضريبي: ضريبة القيمة المضافة والفاتورة الإلكترونية وضريبة الخصم',
    metaTitle: 'الذكاء الاصطناعي في مراجعة الالتزام الضريبي',
    dek: 'الذكاء الاصطناعي يطابق إقرار ضريبة القيمة المضافة مع الدفاتر، ويختبر كل فاتورة إلكترونية مقابل القيود، وينبّه إلى الكود الضريبي الخاطئ قبل أن تراه المصلحة. لكنه لا يقرر موقفًا ضريبيًا. هنا يقع الحد الفاصل.',
    description: 'الذكاء الاصطناعي في مراجعة الالتزام الضريبي: مطابقة إقرار ضريبة القيمة المضافة مع الدفاتر، والتحقق من بيانات الفاتورة الإلكترونية في مصر والسعودية، وفحوص ضريبة الخصم، ومسار التدقيق.',
    keywords: [
      'الذكاء الاصطناعي في الالتزام الضريبي',
      'مراجعة إقرار ضريبة القيمة المضافة',
      'مطابقة الفواتير الإلكترونية مع الدفاتر',
      'فحص الفاتورة الإلكترونية {lat}ETA{/lat} و{lat}ZATCA{/lat}',
      'مراجعة ضريبة الخصم والاستقطاع',
      'أخطاء الأكواد الضريبية'
    ],
    about: ['ضريبة القيمة المضافة', 'الفاتورة الإلكترونية (مصلحة الضرائب المصرية)', 'الفوترة الإلكترونية لدى {lat}ZATCA{/lat} ({lat}FATOORA{/lat})', 'ضريبة الاستقطاع والخصم', 'الذكاء الاصطناعي', '{lat}Odoo{/lat}'],
    answer: 'الذكاء الاصطناعي في مراجعة الالتزام الضريبي يختبر كل مستند مبيعات ومشتريات مقابل الدفاتر والقواعد الضريبية المضبوطة في النظام: يطابق إقرار ضريبة القيمة المضافة مع دفتر الأستاذ العام، ويطابق الفواتير والإيصالات الإلكترونية المقبولة لدى {lat}ETA{/lat} أو {lat}ZATCA{/lat} مع المعاملات المسجلة، وينبّه إلى الأكواد الضريبية الخاطئة وغياب معرّف المشتري والإشعارات الدائنة بلا مرجع. أما المواقف والتفسيرات الضريبية فتبقى عند المختصين.',
    takeaways: [
      'أعلى الفحوص قيمة هو التطابق الثلاثي: الإقرار الضريبي، ودفتر الأستاذ العام، والمستندات الموجودة لدى الجهة الضريبية.',
      'القواعد تلتقط أغلب أخطاء البيانات الضريبية، والذكاء الاصطناعي يرتبها ويفسر أنماطها، كأن يكون مستخدم واحد أو منتج واحد سبب معظمها.',
      'شغّل الفحوص شهريًا قبل تقديم الإقرار، لا مرة في السنة حين يصل الربط الضريبي.',
      'لا يقرر الذكاء الاصطناعي المعاملة الضريبية ولا الإعفاءات ولا المواقف في النزاع؛ بل يجهز الأدلة لمن يقرر.',
      'احتفظ بكل فحص واستثناء وطريقة حله في ملف: فهو دفاعك عند الفحص.'
    ],
    body: [
      { p: 'المفاجآت الضريبية نادرًا ما تأتي من موقف معقد. إنها تأتي من البيانات: فاتورة مبيعات صدرت بكود ضريبي خاطئ، أو إشعار دائن لا يشير إلى فاتورته الأصلية، أو رقم تسجيل ضريبي لعميل غائب عن مستند تملكه المصلحة بالفعل. ومنذ الفاتورة الإلكترونية صارت الجهة الضريبية ترى هذه المستندات لحظة إصدارها. والسؤال أمام المدير المالي: هل ترى الشركة الأخطاء نفسها أولًا؟' },
      { p: 'يعرض هذا المقال كيف يدعم الذكاء الاصطناعي مراجعة شهرية للالتزام الضريبي في مصر والسعودية: أي المطابقات تُجرى، وأي فحوص الشذوذ تهم، وكيف تُراجع ضريبة الخصم، وما لا يجوز أن يقرره الذكاء الاصطناعي، وما يُحتفظ به في الملف. والقواعد المذكورة هنا كما هي في {lat}30{/lat} نوفمبر {lat}2026{/lat}.' },
      { h2: 'ما الذكاء الاصطناعي في مراجعة الالتزام الضريبي؟' },
      { p: 'الذكاء الاصطناعي في مراجعة الالتزام الضريبي هو استخدام قواعد آلية ونماذج لاختبار المجتمع الكامل للمعاملات ذات الأثر الضريبي، من مبيعات ومشتريات وإشعارات دائنة وفواتير إلكترونية وضريبة خصم، مقابل الدفاتر والإقرار الضريبي والقواعد الضريبية المضبوطة لدى الشركة، ثم إحالة كل استثناء إلى شخص مختص لحله. إنه أداة مراجعة، لا يقدم الإقرارات وحده ولا يقرر المعاملة الضريبية.' },
      { p: 'وهو يطبق أفكار [[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع الكامل]] على الضرائب: فبدلًا من فحص عينة من الفواتير قبل تقديم الإقرار يُختبر كل مستند، ويصرف الفريق وقته على الاستثناءات.' },
      { h2: 'كيف يطابق الذكاء الاصطناعي إقرار ضريبة القيمة المضافة مع الدفاتر؟' },
      { p: 'يطابق الذكاء الاصطناعي إقرار ضريبة القيمة المضافة بتوفيق ثلاثة مصادر: مبالغ الإقرار، وحسابات الضريبة في دفتر الأستاذ العام، والمستندات المسجلة على منظومة الجهة الضريبية. وأي فرق بينها استثناء له سبب، لا رقم موازنة.' },
      { ol: [
        'طابق ضريبة المخرجات وضريبة المدخلات في مسودة الإقرار مع أرصدة حسابات الضريبة في دفتر الأستاذ العام عن الفترة.',
        'طابق المبيعات الخاضعة في الإقرار مع مستندات المبيعات المقبولة لدى {lat}ETA{/lat} أو المبلغ عنها والمعتمدة لدى {lat}ZATCA{/lat} عن الفترة نفسها.',
        'طابق ضريبة المدخلات المطالب بخصمها مع مستندات مشتريات موجودة على منظومة الجهة ومسجلة في الدفاتر.',
        'اعرض كل فرق حسب سببه: التوقيت، أو مستندات مرفوضة أو ملغاة، أو قيود يومية يدوية على حسابات الضريبة، أو أكواد ضريبية مربوطة بسطر خاطئ في الإقرار.',
        'سوِّ كل فرق أو فسّره قبل تقديم الإقرار، واحتفظ بالمطابقة مع الإقرار.'
      ] },
      { p: 'وفي {lat}Odoo{/lat} يُبنى التقرير الضريبي من شبكات الضريبة ({lat}Tax grids{/lat})، فالضريبة المربوطة بشبكة خاطئة تنتج إقرارًا يبدو صحيحًا وهو ليس كذلك. وطريقتنا خطوة بخطوة لمصر في [[blog/egypt-vat-return-odoo/|إقرار ضريبة القيمة المضافة المصري من {lat}Odoo{/lat}]]. ووفق الممارسة المصرية يُقدَّم الإقرار الشهري خلال الشهر التالي للفترة الضريبية؛ فتأكد من الموعد المعمول به لفترتك مع مستشارك الضريبي.' },
      { p: 'وقيود اليومية اليدوية على حسابات الضريبة تستحق فحصًا مستقلًا. فهي مشروعة لبعض التسويات، لكن كل قيد منها يقطع الصلة بين الإقرار ومستند، ويحتاج كل قيد سببًا ومعتمِدًا.' },
      { h2: 'كيف تتحقق من بيانات الفاتورة والإيصال الإلكتروني مقابل الدفاتر؟' },
      { p: 'تتحقق من بيانات الفاتورة الإلكترونية بمطابقة كل مستند على منظومة الجهة الضريبية مع معاملة مسجلة، وكل معاملة خاضعة مسجلة مع مستند، في المعرّف والتاريخ والعميل والمبلغ والضريبة. ويجب أن تتطابق القائمتان في الاتجاهين.' },
      { table: {
        caption: 'فحوص المطابقة بين الفاتورة الإلكترونية والدفاتر وما يلتقطه كل منها',
        head: ['الفحص', 'الاتجاه', 'ما يلتقطه'],
        rows: [
          ['لكل فاتورة أو إيصال إلكتروني مقبول قيد في الدفاتر', 'من المنظومة إلى الدفاتر', 'مستندات صدرت خارج النظام، أو حُذفت بعد الإرسال'],
          ['لكل فاتورة مبيعات مرحّلة مستند إلكتروني مقبول', 'من الدفاتر إلى المنظومة', 'فواتير لم تُرسل أو رُفضت أو علقت في قائمة الانتظار'],
          ['تطابق المبالغ والضريبة بندًا بندًا', 'الاتجاهان', 'تعديلات بعد الإرسال، وأخطاء التقريب وتحويل العملة'],
          ['المستندات الملغاة أو المرفوضة معكوسة في الدفاتر', 'من المنظومة إلى الدفاتر', 'إيراد وضريبة ما زالا مسجلين على مستندات لم تعد صالحة'],
          ['مستندات المشتريات المطالب بضريبتها موجودة على المنظومة', 'من الدفاتر إلى المنظومة', 'ضريبة مدخلات على مستندات لم يصدرها المورد إلكترونيًا']
        ]
      } },
      { p: 'في مصر تستقبل منظومة {lat}ETA{/lat} الفواتير الإلكترونية لمبيعات الشركات والإيصالات الإلكترونية لمبيعات التجزئة، ولكل منها معرّف فريد؛ والخلفية في [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية المصرية على {lat}Odoo{/lat}]] و[[blog/egypt-e-receipt-b2c/|الإيصال الإلكتروني المصري]]. وفي السعودية تشترط {lat}ZATCA{/lat} اعتماد الفواتير الضريبية القياسية قبل مشاركتها مع المشتري والإبلاغ عن الفواتير المبسطة، فتنطبق المطابقة الثنائية نفسها؛ راجع [[blog/zatca-phase-two-odoo-checklist/|قائمة تشغيل المرحلة الثانية من {lat}ZATCA{/lat}]].' },
      { h2: 'ما فحوص الشذوذ الضريبي التي تُشغَّل كل شهر؟' },
      { p: 'مجموعة قصيرة من فحوص الشذوذ تلتقط أغلب أخطاء البيانات التي تؤدي إلى رفض المستندات أو عدم قبول خصم ضريبة المدخلات أو أسئلة الفحص. شغّلها على المجتمع الكامل كل شهر قبل تقديم الإقرار.' },
      { ul: [
        'أكواد ضريبية خاطئة: منتج أو عميل يختلف كوده الضريبي عن معاملته المعتادة، أو كود صفري أو معفى على عملية بيع بلا سبب مؤيد مسجل.',
        'معرّف مشترٍ ناقص أو غير صالح: عميل من الشركات بلا رقم تسجيل ضريبي، أو نوع هوية لا يناسب نوع العميل.',
        'إشعارات دائنة بلا مرجع: وفق مواصفة الإشعار الدائن لدى {lat}ETA{/lat} ودليل الفواتير الضريبية لدى {lat}ZATCA{/lat}، يجب أن يشير الإشعار الدائن إلى الفاتورة الأصلية التي يعدلها. فالإشعار بلا مرجع، أو بمرجع لفاتورة عميل آخر، استثناء.',
        'إشعارات دائنة تصدر بعد الفاتورة الأصلية بمدة طويلة أو في نهاية الفترة، وتحتاج سندًا تجاريًا.',
        'عدم اتساق قيمة الضريبة: ضريبة على المستند لا تساوي السعر مضروبًا في القيمة الخاضعة في حدود التقريب.',
        'مستخدمون أو توقيتات غير معتادة: أكواد ضريبية عُدلت يدويًا على مستندات مرحّلة، أو مستندات كثيرة عدّلها مستخدم واحد قبيل تقديم الإقرار.'
      ] },
      { p: 'وكل نتيجة سؤال لا استنتاج. فقد يكون البيع بنسبة صفر صحيحًا مع مستندات التصدير الصحيحة، وقد يعكس الإشعار الدائن المتأخر تسوية حقيقية. ويفيد الذكاء الاصطناعي هنا في الترتيب: فإذا كان سجل منتج واحد أو مستخدم واحد سبب معظم الاستثناءات، فإصلاح هذا السبب يزيل النمط كله. ومنطق الترتيب هو نفسه في [[blog/ai-financial-fraud-detection/|كشف الاحتيال المالي بالذكاء الاصطناعي]]، والقاعدة نفسها تنطبق: لا يُعامل الشذوذ أبدًا على أنه تهرب أو سوء سلوك.' },
      { h2: 'كيف يدعم الذكاء الاصطناعي فحوص ضريبة الخصم والاستقطاع؟' },
      { p: 'يدعم الذكاء الاصطناعي مراجعة ضريبة الخصم بالتحقق من أن كل دفعة من نوع خاضع للخصم خُصمت منها الضريبة بالسعر المضبوط، وسُجلت، ثم سُددت للجهة الضريبية. لكنه لا يقرر أي سعر أو إعفاء ينطبق.' },
      { ul: [
        'التغطية: مدفوعات لموردين أو لغير مقيمين من نوع صنفته الشركة خاضعًا للخصم، بلا قيد خصم.',
        'اتساق السعر: نوع الدفعة نفسه يُخصم بأسعار مختلفة دون سبب موثق، كشهادة اتفاقية ضريبية.',
        'التوقيت: ضريبة خُصمت ولم تُسدد للجهة حتى موعدها. وفي السعودية تحدد أدلة ضريبة الاستقطاع لدى {lat}ZATCA{/lat} الأسعار حسب نوع الدفعة لغير المقيمين، وتشترط سداد الضريبة المستقطعة خلال الأيام العشرة الأولى من الشهر التالي.',
        'المستندات المؤيدة: تطبيق إعفاء اتفاقية دون شهادة إقامة ضريبية سارية في الملف.',
        'مصر: اختبر مقابل تصنيفات الخصم وأسعاره التي أكدها مستشارك الضريبي وفق القواعد المعمول بها، وحدّث هذا الجدول كلما تغيرت القواعد.'
      ] },
      { h2: 'ما الذي لا يجوز أن يقرره الذكاء الاصطناعي في الالتزام الضريبي؟' },
      { p: 'لا يجوز أن يقرر الذكاء الاصطناعي المعاملة الضريبية ولا التفسيرات ولا المواقف. فهذه تتطلب حكمًا مهنيًا ومعرفة بالوقائع ومساءلة لا يستطيع النموذج تحملها.' },
      { ul: [
        'هل التوريد خاضع أو بنسبة صفر أو معفى أو خارج النطاق.',
        'هل التكلفة مؤهلة لخصم ضريبة المدخلات، أو الدفعة مؤهلة لإعفاء اتفاقية.',
        'كيف يُرد على ربط ضريبي أو استفسار فحص أو نزاع.',
        'هل يُقدَّم إفصاح طوعي أو يُعدَّل إقرار سبق تقديمه.',
        'أي موقف يعتمد على قراءة قانون أو لائحة أو تعليمات أو قرار.'
      ] },
      { p: 'يستطيع الذكاء الاصطناعي جمع المستندات وتلخيص التاريخ وصياغة الأسئلة للمستشار الضريبي. أما القرار والتوقيع فيبقيان عند شخص مختص. وهو المبدأ نفسه في [[blog/agents-draft-people-approve/|الوكيل يصوغ والإنسان يعتمد]]، مطبقًا حيث تكون تكلفة الإجابة الخاطئة ربطًا ضريبيًا متنازعًا عليه.' },
      { h2: 'ما مسار التدقيق الذي تحتاجه مراجعة ضريبية بالذكاء الاصطناعي؟' },
      { p: 'تحتاج المراجعة الضريبية بالذكاء الاصطناعي مسار تدقيق يُظهر لكل فترة ما اختُبر، وما وُجد، ومن حله، وكيف. هذا الملف هو ما تعرضه على مأمور الفحص والمراجع الخارجي، وهو موضوع [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مسار التدقيق لمخرجات الذكاء الاصطناعي]].' },
      { ul: [
        'المجتمع المختبر: عدد المستندات والفترة، مطابقًا مع الدفاتر.',
        'الفحوص وقواعدها، مع الإصدار المستخدم لتلك الفترة.',
        'كل استثناء ومسؤوله وطريقة حله والمستند المؤيد.',
        'مطابقة ضريبة القيمة المضافة النهائية والإقرار المقدم، مع اسم المعتمِد والتاريخ.',
        'أي تغيير في الأكواد الضريبية أو ربطها خلال الفترة، ومن اعتمده.'
      ] },
      { h2: 'كيف تبدأ مراجعة ضريبية بمساعدة الذكاء الاصطناعي؟' },
      { ol: [
        'اربط كل كود ضريبي مستخدم بسطره في الإقرار، وأكّد الربط مع مستشارك الضريبي.',
        'ابنِ المطابقة الثلاثية لضريبة القيمة المضافة لآخر شهر مقفل، يدويًا إن لزم.',
        'أضف المطابقة الثنائية للفاتورة الإلكترونية وفحوص الشذوذ الستة أعلاه.',
        'شغّلها على الأشهر الثلاثة السابقة لتكتشف الأسباب المتكررة، وأصلح البيانات الأساسية أولًا.',
        'اجعل الفحوص جزءًا من الإقفال الشهري قبل اعتماد الإقرار؛ راجع [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري]].',
        'قدّم الاستثناءات وأسبابها للمدير المالي شهريًا.'
      ] },
      { p: 'تجري {lat}MFT{/lat} هذه المراجعات مع الفرق المالية ضمن [[services/tax-solutions/|خدمة الحلول الضريبية]]. وهذا المقال معلومات عامة كما في {lat}30{/lat} نوفمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ فتأكد من القواعد المنطبقة على شركتك مع مستشار ضريبي مؤهل.' }
    ],
    faq: [
      { q: 'هل يُعد الذكاء الاصطناعي إقرار ضريبة القيمة المضافة ويقدمه؟', a: 'يستطيع إعداد المطابقة وصياغة مسودة الإقرار من الدفاتر، لكن يجب أن يراجعه شخص مختص ويعتمده قبل تقديمه. فمقدم الإقرار مسؤول عنه، والبنود غير المعتادة تحتاج حكمًا مهنيًا. عامل الذكاء الاصطناعي كمساعد لمُعدّ الإقرار لا كمقدّمه.' },
      { q: 'ما أشيع خطأ في بيانات الفاتورة الإلكترونية؟', a: 'في مراجعاتنا تسبب البيانات الأساسية معظم الأخطاء: عميل بلا رقم ضريبي صالح، أو منتج بلا الكود أو الإعداد الضريبي الصحيح، أو نوع هوية لا يناسب العميل. وإصلاح السجل الأساسي مرة واحدة يمنع تكرار الخطأ في كل مستند لاحق. ويساعد الذكاء الاصطناعي بإظهار السجلات التي تسبب أكثر الاستثناءات.' },
      { q: 'لماذا يجب أن يشير الإشعار الدائن إلى الفاتورة الأصلية؟', a: 'المرجع يربط التعديل بعملية البيع التي يغيرها، فتستطيع الجهة الضريبية تتبع تخفيض ضريبة المخرجات. وتتوقع مواصفة الإشعار الدائن لدى {lat}ETA{/lat} ودليل الفواتير لدى {lat}ZATCA{/lat} هذا المرجع. والإشعار الدائن بلا مرجع سبب شائع لأسئلة الفحص.' },
      { q: 'كم مرة يجب أن تجري الشركة مراجعة للالتزام الضريبي؟', a: 'شهريًا، قبل اعتماد كل إقرار لضريبة القيمة المضافة، لأن تصحيح الأخطاء أرخص والفترة ما زالت مفتوحة. فالمراجعة الربع سنوية أو السنوية تترك الخطأ نفسه يتكرر في مئات المستندات. والفحص الشهري يمنحك أيضًا ملفًا جاهزًا حين تطلب الجهة.' },
      { q: 'هل استخدام الذكاء الاصطناعي على البيانات الضريبية خطر على حماية البيانات؟', a: 'قد يكون كذلك، لأن الفواتير تحتوي أسماء العملاء ومعرّفاتهم وأحيانًا بيانات شخصية. استخدم صلاحية قراءة فقط، وأبقِ المعالجة داخل أنظمة معتمدة، ولا ترسل إلى أي خدمة خارجية أكثر مما يحتاجه الفحص. وتأكد من الترتيب وفق قواعد حماية البيانات المنطبقة عليك.' }
    ],
    sources: [
      { label: 'مصلحة الضرائب المصرية، حزمة التطوير ({lat}SDK{/lat})، مواصفة مستند الإشعار الدائن {lat}v1.0{/lat}', url: 'https://sdk.invoicing.eta.gov.eg/documents/credit-note-v1-0/' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الإدارة الضريبية (موعد إقرار ضريبة القيمة المضافة الشهري)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الفواتير الضريبية والسجلات وفق أحكام ضريبة القيمة المضافة (الإصدار {lat}3{/lat})', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الأسئلة الشائعة: هل يشارك المكلف الفاتورة الإلكترونية مع الهيئة قبل مشاركتها مع المشتري أم بعدها؟', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/FAQ/Pages/FAQ_053.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل العام لضريبة الاستقطاع وفق أحكام نظام ضريبة الدخل ولائحته التنفيذية', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-In-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، الإقرار الضريبي ({lat}Tax return{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
    ]
  }
};
