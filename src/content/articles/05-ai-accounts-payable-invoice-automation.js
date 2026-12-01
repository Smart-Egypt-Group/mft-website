// 05. AI in accounts payable: invoice capture, matching, exceptions and the controls that keep it safe
module.exports = {
  en: {
    slug: 'ai-accounts-payable-invoice-automation',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a stack of vendor invoices read into a column of extracted fields, with the one field matched to the purchase order highlighted in cyan.' },
    date: '2026-11-30',
    title: 'AI in accounts payable: invoice automation that keeps the controls',
    metaTitle: 'AI in Accounts Payable: Invoice Automation Guide',
    dek: 'AI can read a vendor bill, match it to the order and the receipt, and route it for approval. It should not decide what gets paid. Here is how to split the work, and what to measure.',
    description: 'AI in accounts payable: invoice capture, PO matching, duplicate checks, approvals, exceptions, KPIs, and how ETA and ZATCA e-invoices change capture.',
    keywords: [
      'AI in accounts payable',
      'accounts payable automation',
      'AI invoice processing',
      'vendor bill OCR and matching',
      'touchless invoice processing',
      'AP automation controls'
    ],
    about: ['Accounts payable', 'Artificial intelligence', 'Optical character recognition (OCR)', 'Three-way match', 'Electronic invoicing (ETA and ZATCA)', 'Odoo'],
    answer: 'AI in accounts payable reads vendor invoices, extracts the header and line data, matches each bill to its purchase order and goods receipt, flags duplicates and unusual patterns, and routes the bill to the right approver. People still own vendor master changes, exceptions above tolerance and the payment release. Done well, it moves the team from typing invoices to reviewing exceptions.',
    takeaways: [
      'AI does four jobs in payables: capture, match, check and route. Payment release stays with a named person.',
      'Structured e-invoices from ETA and ZATCA remove most of the reading problem; the matching and control problem remains.',
      'Measure touchless rate, exception rate and cycle time from your own baseline, and track why exceptions happen.',
      'Vendor bank account changes are the highest-risk event in payables and must never be automated end to end.',
      'Start with one invoice type and one entity, with written tolerances, before you widen the scope.'
    ],
    body: [
      { p: 'Ask a payables team where its week goes and the answer is rarely “paying suppliers”. It goes on keying invoices from PDFs, chasing the warehouse for a receipt, asking a manager to approve a bill that has sat in an inbox, and answering suppliers who want to know when they will be paid. AI in accounts payable targets exactly that work. The question for a finance manager is not whether to use it, but which part to hand over and which part to keep.' },
      { p: 'This guide walks through the payables cycle step by step: what AI does well at each step, what must stay human, which controls to put around it, and what to measure. It assumes a company in Egypt or Saudi Arabia, often on Odoo, where e-invoicing already changes the picture.' },
      { h2: 'What is AI in accounts payable?' },
      { p: 'AI in accounts payable is the use of document reading, matching rules and statistical models to capture vendor invoices, match them to purchase orders and receipts, detect duplicates and unusual patterns, and route each bill for approval, with people reviewing every exception and releasing every payment. It is a set of assistants inside the cycle, not a replacement for the cycle.' },
      { p: 'It sits inside a wider picture of AI in finance, mapped in [[blog/ai-in-accounting-guide-2026/|our practical guide to AI in accounting]]. Payables is usually the best first use case because the documents are repetitive, the rules are known and the results are easy to check.' },
      { h2: 'How does AI capture vendor invoices?' },
      { p: 'AI captures an invoice by reading the document, identifying the fields that matter and proposing a draft bill for a person to confirm. For scanned or PDF invoices this combines optical character recognition (OCR), which turns the image into text, with a model that recognises which text is the vendor, the invoice number, the date, the tax amount and each line.' },
      { p: 'Odoo’s document digitization works this way: bills arrive by upload or by a dedicated email alias, Odoo extracts the fields with OCR and AI, and a person reviews the proposed bill before confirming it. The Odoo documentation describes it as an in-app purchase service paid with credits, and notes that after recognition Odoo looks for a matching purchase order to complete the bill. The [[blog/odoo-20-ai-features-accounting/|map of Odoo 20 AI features for accounting]] shows where this sits next to the newer agents.' },
      { p: 'Capture errors follow a pattern we see repeatedly: a supplier tax number read from the wrong part of the page, a date in day and month order read the other way round, or a line total confused with a subtotal. None of these is rare, which is why a person confirms the draft until the error rate for that supplier is known.' },
      { h3: 'How do ETA and ZATCA e-invoices change capture?' },
      { p: 'Structured e-invoices change capture from reading to receiving. In Saudi Arabia, ZATCA’s e-invoicing implementation resolution requires electronic invoices and notes to be generated in XML, or in PDF/A-3 with the XML embedded. In Egypt, invoices issued through the ETA system are structured documents with a unique identifier, and the buyer can retrieve the documents issued to it through the ETA portal and API.' },
      { p: 'For payables this means the vendor’s tax number, the invoice number, the tax lines and the totals no longer need to be guessed from a picture. The risk moves elsewhere: an e-invoice can be perfectly formed and still be for goods you never received, at a price you never agreed, or already paid. Structured data removes the reading problem; it does not remove the matching problem. Our notes on [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes in Odoo]] and the [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist]] cover the issuing side of the same documents.' },
      { h2: 'How does AI match invoices to purchase orders and receipts?' },
      { p: 'AI matches an invoice by comparing its lines with the purchase order and the goods receipt, within tolerances the company has written down, and holding anything outside them for review. This is the classic three-way match, explained in [[blog/three-way-match-purchase-controls/|our guide to the three-way match]]; AI makes it faster and extends it to the messy cases.' },
      { p: 'Rules handle the clean matches: same supplier, same item, quantity received equals quantity billed, price within tolerance. Models help with the rest: an invoice line described differently from the order line, one invoice covering two orders, or a partial delivery billed in full. In Odoo, the purchase bill control policy decides whether a bill is checked against ordered or received quantities, which is the setting most teams should review before adding any AI on top.' },
      { table: {
        caption: 'Which match fits which purchase',
        head: ['Purchase type', 'Match', 'What AI adds'],
        rows: [
          ['Stock items with a receipt', 'Three-way: order, receipt, bill', 'Matches differently worded lines and partial deliveries'],
          ['Services under a contract', 'Two-way: order or contract, bill, plus a service acceptance', 'Reads the period and checks it against the contract schedule'],
          ['Recurring utilities and rent', 'Against the contract or last approved amount', 'Flags a change in amount or frequency against history'],
          ['Non-PO spend', 'No match possible', 'Suggests the account and cost centre; approval stays manual']
        ]
      } },
      { h2: 'Which duplicate and fraud-pattern checks should run on every bill?' },
      { p: 'Every bill should pass a short set of automated checks before it reaches an approver, because these are cheap to run and expensive to miss. The aim is to stop the error before payment, not to find it in the audit.' },
      { ul: [
        'Exact and near duplicates: same supplier and amount with a slightly different invoice number, or the same invoice number from two supplier records.',
        'Duplicate supplier records: the same tax number or bank account under two names.',
        'Bank account changes: any bill paying to an account that changed recently, which must trigger an out-of-band confirmation with the supplier.',
        'Price and quantity drift: a unit price outside the agreed range or a quantity above what was received.',
        'Split bills: several invoices just below an approval limit from the same supplier in a short period.',
        'Tax consistency: a VAT amount that does not agree with the lines, or a supplier tax number that does not match the vendor master.'
      ] },
      { p: 'A hit on any of these is a question to answer, not a finding. Our article on [[blog/ai-financial-fraud-detection/|AI financial fraud detection]] explains why a red flag is a lead to investigate with evidence and never proof that anyone did anything wrong.' },
      { h2: 'How should approval routing and exceptions work?' },
      { p: 'Approval routing should send each bill to the approver the delegation of authority names, based on amount, cost centre and supplier risk, and send every exception to a named owner with a reason code. AI can choose the route and draft the explanation; it should not be the approver.' },
      { p: 'Exceptions are where the value is. A reason code on every exception (no receipt, price variance, unknown supplier, duplicate suspected, tax mismatch) turns a pile of held bills into a list of process problems. If most exceptions are “no receipt”, the fix is in the warehouse, not in payables. The approval matrix itself, and how to automate it without weakening it, is covered in [[blog/odoo-20-purchase-approvals-automation/|Odoo 20 purchase approvals]].' },
      { h2: 'What must stay human in accounts payable?' },
      { p: 'People must keep the decisions that move money or change who gets paid. Our working rule, set out in [[blog/agents-draft-people-approve/|agents draft, people approve]], applies with full force here.' },
      { ul: [
        'Creating a supplier or changing a supplier’s bank account, with a second person verifying the change through a known contact.',
        'Approving bills outside tolerance and any non-PO spend.',
        'Releasing the payment batch, with segregation between the person who prepares it and the person who approves it in the bank.',
        'Writing off or reversing a supplier balance.',
        'Deciding a disputed amount with the supplier.'
      ] },
      { p: 'If an AI agent posts or proposes entries, it is a user and needs the same segregation of duties as any clerk. See [[blog/ai-segregation-of-duties-internal-controls/|AI and segregation of duties]] for how to scope its access.' },
      { h2: 'Which KPIs show that AI in payables is working?' },
      { p: 'Three measures tell you whether AI is helping: touchless rate, exception rate and cycle time. Measure each from your own baseline before go-live; published benchmarks vary too much in definition to be useful, and we do not quote them.' },
      { table: {
        caption: 'Payables KPIs to track, and how to define them',
        head: ['KPI', 'Definition', 'What to watch'],
        rows: [
          ['Touchless rate', 'Bills posted with no manual edit or intervention, as a share of all bills', 'A rising rate with rising post-payment corrections means checks are too loose'],
          ['Exception rate', 'Bills held for any reason, as a share of all bills, split by reason code', 'The mix of reasons matters more than the total'],
          ['Cycle time', 'Days from invoice receipt to approval, and from approval to payment', 'Long approval time usually means routing, not capture'],
          ['Capture accuracy', 'Fields corrected by people after extraction, by supplier', 'Suppliers with repeat errors need a template or e-invoice'],
          ['Duplicate catches', 'Duplicates stopped before payment versus found after', 'Any found after payment is a control gap to fix']
        ]
      } },
      { h2: 'What controls and audit trail does AI in payables need?' },
      { p: 'AI in payables needs the same controls as manual payables plus evidence of what the AI did. For each bill, keep the source document, the extracted values, any human corrections, the match result, the checks that ran and who approved. That record is what your auditor and your audit committee will ask for, and it is the subject of [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].' },
      { p: 'For governance, NIST’s AI Risk Management Framework (AI RMF 1.0, January 2023) offers a voluntary structure of four functions, govern, map, measure and manage, that scales down well to a single payables use case: name an owner, document what the model may do, measure its errors and decide what happens when it fails.' },
      { h2: 'How do you implement AI in accounts payable?' },
      { ol: [
        'Clean the vendor master first: one record per supplier, tax numbers validated, bank accounts verified and locked behind a change approval.',
        'Write the tolerances: price and quantity variance limits per category, in a document the controller signs.',
        'Fix the match policy in the ERP: in Odoo, set the bill control policy per product so receipts drive what can be billed.',
        'Pick one scope: one entity and one invoice type, usually stock purchases from regular suppliers.',
        'Measure the baseline for four weeks: touchless rate, exception rate by reason, cycle time.',
        'Turn on capture with human confirmation for every bill, then allow auto-confirmation per supplier only after a run of clean bills.',
        'Add the duplicate and bank-change checks before any payment run, and review the exceptions weekly.',
        'Expand by supplier group or entity once the measures are stable, and document each change.'
      ] },
      { p: 'Most implementations stall at step one. If supplier records are duplicated or bank details unverified, AI will process bad data faster. At MFT we start payables projects with the vendor master and the tolerance policy, then the tools; the [[services/odoo-erp/|Odoo ERP service]] page explains how we run that work.' }
    ],
    faq: [
      { q: 'Can AI pay supplier invoices automatically?', a: 'It can prepare the payment proposal, but release should stay with a named person and, in the bank, with a second approver. Automating release removes the last check against fraud and error. Keep AI on capture, matching and routing, and keep the payment decision human.' },
      { q: 'Do we still need OCR if our suppliers send ETA or ZATCA e-invoices?', a: 'Less of it. Structured e-invoices carry the data fields directly, so reading errors largely disappear for those suppliers. You still need OCR for suppliers outside the e-invoicing system, foreign suppliers and supporting documents such as delivery notes.' },
      { q: 'What is a good touchless rate for accounts payable?', a: 'There is no universal figure, because definitions differ between vendors and studies. Track your own rate from a measured baseline, split by supplier and invoice type, and watch it alongside post-payment corrections. A high touchless rate with rising corrections is a warning, not a success.' },
      { q: 'How does AI detect duplicate invoices?', a: 'It compares each new bill with past bills on supplier, amount, date, invoice number and line content, and scores near matches as well as exact ones. Common hits are a missing or extra character in the invoice number, or the same invoice sent by email and by post. Each hit is reviewed by a person before the bill is rejected.' },
      { q: 'Is AI in payables suitable for a mid-size company?', a: 'Yes, if the basics are in place: a clean vendor master, purchase orders for regular spend and written tolerances. Mid-size companies often gain most because a small team spends a large share of its time on data entry. Start with one invoice type and expand once the measures are stable.' }
    ],
    sources: [
      { label: 'Odoo 18.0 documentation, "Document digitization" (vendor bills)', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/vendor_bills/invoice_digitization.html' },
      { label: 'Odoo 19.0 documentation, "Control policies" (Purchase)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
      { label: 'ZATCA, E-Invoicing Implementation Resolution (English translation)', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf' },
      { label: 'Egyptian Tax Authority, Egyptian eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'NIST, Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1 (January 2023)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' }
    ]
  },
  ar: {
    slug: 'ai-accounts-payable-invoice-automation',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر رزمة من فواتير الموردين تُقرأ إلى عمود من الحقول المستخرجة، مع الحقل المطابق لأمر الشراء مميزًا باللون السماوي.' },
    date: '2026-11-30',
    title: 'الذكاء الاصطناعي في الحسابات الدائنة: أتمتة فواتير الموردين دون التفريط في الرقابة',
    metaTitle: 'الذكاء الاصطناعي في الحسابات الدائنة وأتمتة فواتير الموردين',
    dek: 'الذكاء الاصطناعي يقرأ فاتورة المورد، ويطابقها مع أمر الشراء والاستلام، ويوجّهها للاعتماد. لكنه لا يقرر ما يُدفع. هكذا تقسم العمل، وهذا ما تقيسه.',
    description: 'الذكاء الاصطناعي في الحسابات الدائنة: قراءة فواتير الموردين، والمطابقة مع أمر الشراء والاستلام، وكشف التكرار، والاعتمادات، والاستثناءات، والمؤشرات، وأثر الفاتورة الإلكترونية.',
    keywords: [
      'الذكاء الاصطناعي في الحسابات الدائنة',
      'أتمتة فواتير الموردين',
      'أتمتة الحسابات الدائنة',
      'قراءة الفواتير آليًا {lat}OCR{/lat}',
      'المطابقة الثلاثية للفواتير',
      'ضوابط رقابية على مدفوعات الموردين'
    ],
    about: ['الحسابات الدائنة', 'الذكاء الاصطناعي', 'التعرف الضوئي على الحروف ({lat}OCR{/lat})', 'المطابقة الثلاثية', 'الفاتورة الإلكترونية ({lat}ETA{/lat} و{lat}ZATCA{/lat})', '{lat}Odoo{/lat}'],
    answer: 'الذكاء الاصطناعي في الحسابات الدائنة يقرأ فواتير الموردين، ويستخرج بيانات الرأس والبنود، ويطابق كل فاتورة مع أمر الشراء وإذن الاستلام، وينبّه إلى التكرار والأنماط غير المعتادة، ثم يوجّه الفاتورة إلى المعتمِد الصحيح. ويبقى عند الإنسان تعديل بيانات الموردين، والاستثناءات خارج حدود السماح، وإطلاق الدفع. والنتيجة الجيدة أن ينتقل الفريق من إدخال الفواتير إلى مراجعة الاستثناءات.',
    takeaways: [
      'للذكاء الاصطناعي أربع مهام في الدائنين: القراءة والمطابقة والفحص والتوجيه. أما إطلاق الدفع فيبقى عند شخص مسمّى.',
      'الفاتورة الإلكترونية المهيكلة من {lat}ETA{/lat} و{lat}ZATCA{/lat} تحل معظم مشكلة القراءة، وتبقى مشكلة المطابقة والرقابة.',
      'قِس نسبة المعالجة دون تدخل ونسبة الاستثناءات ومدة الدورة من خط أساس شركتك، وتتبّع أسباب الاستثناءات.',
      'تغيير الحساب البنكي للمورد أخطر حدث في الدائنين، ولا يُؤتمت أبدًا من أوله إلى آخره.',
      'ابدأ بنوع فواتير واحد وكيان واحد وحدود سماح مكتوبة، ثم وسّع النطاق.'
    ],
    body: [
      { p: 'اسأل فريق الحسابات الدائنة أين يذهب أسبوعه، ونادرًا ما تكون الإجابة «في سداد الموردين». يذهب الأسبوع في إدخال الفواتير من ملفات {lat}PDF{/lat}، وملاحقة المخزن لإذن الاستلام، وتذكير مدير باعتماد فاتورة نائمة في بريده، والرد على موردين يسألون متى يُصرف لهم. هذا بالضبط ما يستهدفه الذكاء الاصطناعي في الحسابات الدائنة. والسؤال أمام المدير المالي ليس هل نستخدمه، بل أي جزء نسلّمه وأي جزء نحتفظ به.' },
      { p: 'يمر هذا الدليل على دورة الدائنين خطوة بخطوة: ما يجيده الذكاء الاصطناعي في كل خطوة، وما يجب أن يبقى بشريًا، والضوابط الرقابية حوله، وما يُقاس. والمفترض شركة في مصر أو السعودية، تعمل غالبًا على {lat}Odoo{/lat}، حيث غيّرت الفاتورة الإلكترونية الصورة بالفعل.' },
      { h2: 'ما الذكاء الاصطناعي في الحسابات الدائنة؟' },
      { p: 'الذكاء الاصطناعي في الحسابات الدائنة هو استخدام قراءة المستندات وقواعد المطابقة والنماذج الإحصائية لالتقاط فواتير الموردين، ومطابقتها مع أوامر الشراء وأذون الاستلام، وكشف التكرار والأنماط غير المعتادة، وتوجيه كل فاتورة للاعتماد، على أن يراجع الإنسان كل استثناء ويطلق كل دفعة. إنه مجموعة مساعدين داخل الدورة، لا بديل عن الدورة.' },
      { p: 'ويقع هذا ضمن صورة أوسع للذكاء الاصطناعي في الإدارة المالية رسمناها في [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]]. والدائنون غالبًا أفضل نقطة بداية: المستندات متكررة، والقواعد معروفة، والنتائج سهلة التحقق.' },
      { h2: 'كيف يقرأ الذكاء الاصطناعي فواتير الموردين؟' },
      { p: 'يقرأ الذكاء الاصطناعي الفاتورة بتحديد الحقول المهمة فيها، ثم يقترح مسودة فاتورة مورد يؤكدها شخص. وفي الفواتير الممسوحة ضوئيًا أو بصيغة {lat}PDF{/lat} يجمع بين التعرف الضوئي على الحروف ({lat}OCR{/lat})، الذي يحوّل الصورة إلى نص، ونموذج يميّز أي نص هو المورد ورقم الفاتورة والتاريخ وقيمة الضريبة وكل بند.' },
      { p: 'وتعمل خاصية رقمنة المستندات في {lat}Odoo{/lat} بهذه الطريقة: تصل الفواتير بالرفع أو عبر بريد إلكتروني مخصص، فيستخرج {lat}Odoo{/lat} الحقول بالتعرف الضوئي والذكاء الاصطناعي، ويراجع شخص الفاتورة المقترحة قبل تأكيدها. وتصفها وثائق {lat}Odoo{/lat} بأنها خدمة مدفوعة داخل التطبيق ({lat}IAP{/lat}) تُستهلك بالأرصدة، وتذكر أن {lat}Odoo{/lat} يبحث بعد القراءة عن أمر شراء مطابق لاستكمال الفاتورة. وتوضح [[blog/odoo-20-ai-features-accounting/|خريطة مزايا الذكاء الاصطناعي في {lat}Odoo 20{/lat} للمحاسبة]] موقع هذه الخاصية بجوار الوكلاء الأحدث.' },
      { p: 'وأخطاء القراءة تتكرر بنمط نعرفه: رقم ضريبي للمورد يُقرأ من مكان خاطئ في الصفحة، أو تاريخ يُقلب فيه اليوم والشهر، أو إجمالي بند يُخلط بالإجمالي الفرعي. لا شيء من هذا نادر، ولذلك يؤكد شخص المسودة إلى أن يُعرف معدل الخطأ لكل مورد.' },
      { h3: 'كيف تغيّر الفاتورة الإلكترونية في مصر والسعودية عملية القراءة؟' },
      { p: 'الفاتورة الإلكترونية المهيكلة تحوّل العملية من «قراءة» إلى «استلام». ففي السعودية يشترط قرار تطبيق الفوترة الإلكترونية الصادر عن {lat}ZATCA{/lat} أن تُنشأ الفواتير والإشعارات الإلكترونية بصيغة {lat}XML{/lat} أو بصيغة {lat}PDF/A-3{/lat} مضمّنًا فيها ملف {lat}XML{/lat}. وفي مصر تُصدر الفواتير عبر منظومة {lat}ETA{/lat} كمستندات مهيكلة لكل منها معرّف فريد، ويستطيع المشتري استرجاع المستندات الصادرة له عبر البوابة وواجهة البرمجة.' },
      { p: 'ومعنى ذلك للدائنين أن الرقم الضريبي للمورد ورقم الفاتورة وبنود الضريبة والإجماليات لم تعد تُخمَّن من صورة. لكن الخطر ينتقل إلى مكان آخر: فقد تكون الفاتورة الإلكترونية سليمة الشكل تمامًا وهي عن بضاعة لم تُستلم، أو بسعر لم يُتفق عليه، أو سبق سدادها. البيانات المهيكلة تحل مشكلة القراءة ولا تحل مشكلة المطابقة. ويتناول مقالا [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية المصرية على {lat}Odoo{/lat}]] و[[blog/zatca-phase-two-odoo-checklist/|قائمة تشغيل المرحلة الثانية من {lat}ZATCA{/lat}]] جانب الإصدار من المستندات نفسها.' },
      { h2: 'كيف يطابق الذكاء الاصطناعي الفواتير مع أوامر الشراء وأذون الاستلام؟' },
      { p: 'يطابق الذكاء الاصطناعي الفاتورة بمقارنة بنودها مع أمر الشراء وإذن الاستلام ضمن حدود سماح كتبتها الشركة، ويحجز ما يخرج عنها للمراجعة. هذه هي المطابقة الثلاثية المعروفة، المشروحة في [[blog/three-way-match-purchase-controls/|دليلنا للمطابقة الثلاثية]]، والذكاء الاصطناعي يسرّعها ويمدها إلى الحالات المعقدة.' },
      { p: 'القواعد تعالج المطابقات النظيفة: المورد نفسه والصنف نفسه، والكمية المستلمة تساوي المفوترة، والسعر داخل حد السماح. والنماذج تساعد في الباقي: بند في الفاتورة موصوف بغير وصف أمر الشراء، أو فاتورة واحدة تغطي أمرين، أو توريد جزئي فوتر بالكامل. وفي {lat}Odoo{/lat} تحدد سياسة التحكم في الفواتير هل تُراجع الفاتورة على الكمية المطلوبة أم المستلمة، وهو الإعداد الذي ينبغي أن يراجعه أغلب الفرق قبل إضافة أي ذكاء اصطناعي فوقه.' },
      { table: {
        caption: 'أي مطابقة تناسب أي نوع من المشتريات',
        head: ['نوع الشراء', 'المطابقة', 'ما يضيفه الذكاء الاصطناعي'],
        rows: [
          ['أصناف مخزنية لها إذن استلام', 'ثلاثية: أمر الشراء والاستلام والفاتورة', 'يطابق البنود المختلفة الصياغة والتوريدات الجزئية'],
          ['خدمات بموجب عقد', 'ثنائية: الأمر أو العقد والفاتورة، مع محضر قبول الخدمة', 'يقرأ الفترة ويقارنها بجدول العقد'],
          ['مرافق وإيجارات متكررة', 'مقابل العقد أو آخر مبلغ معتمد', 'ينبّه إلى تغيّر المبلغ أو التكرار مقارنة بالتاريخ'],
          ['مصروفات بلا أمر شراء', 'لا مطابقة ممكنة', 'يقترح الحساب ومركز التكلفة؛ والاعتماد يبقى يدويًا']
        ]
      } },
      { h2: 'ما فحوص التكرار وأنماط الاحتيال التي تُشغَّل على كل فاتورة؟' },
      { p: 'يجب أن تمر كل فاتورة بمجموعة قصيرة من الفحوص الآلية قبل وصولها إلى المعتمِد، لأنها رخيصة التشغيل ومكلفة إن فاتت. والهدف إيقاف الخطأ قبل الدفع، لا اكتشافه في المراجعة.' },
      { ul: [
        'التكرار التام وشبه التام: المورد نفسه والمبلغ نفسه برقم فاتورة مختلف قليلًا، أو رقم الفاتورة نفسه من سجلين لمورد واحد.',
        'سجلات موردين مكررة: الرقم الضريبي نفسه أو الحساب البنكي نفسه تحت اسمين.',
        'تغيير الحساب البنكي: أي فاتورة تُدفع إلى حساب تغيّر حديثًا، وهذا يستلزم تأكيدًا مع المورد عبر قناة مستقلة.',
        'انحراف السعر والكمية: سعر وحدة خارج النطاق المتفق عليه، أو كمية أكبر من المستلمة.',
        'تجزئة الفواتير: عدة فواتير من المورد نفسه أقل قليلًا من حد الاعتماد في فترة قصيرة.',
        'اتساق الضريبة: قيمة ضريبة القيمة المضافة لا تتفق مع البنود، أو رقم ضريبي لا يطابق سجل المورد.'
      ] },
      { p: 'وأي نتيجة لهذه الفحوص سؤال يحتاج إجابة، لا ملاحظة مثبتة. ويشرح مقال [[blog/ai-financial-fraud-detection/|كشف الاحتيال المالي بالذكاء الاصطناعي]] لماذا يكون المؤشر خيطًا يُتتبع بالدليل، ولا يكون أبدًا دليلًا على أن أحدًا أخطأ.' },
      { h2: 'كيف تعمل مسارات الاعتماد والاستثناءات؟' },
      { p: 'يجب أن يوجّه مسار الاعتماد كل فاتورة إلى المعتمِد الذي تسمّيه مصفوفة الصلاحيات، بحسب المبلغ ومركز التكلفة ودرجة خطر المورد، وأن يذهب كل استثناء إلى مسؤول مسمّى مع رمز سبب. والذكاء الاصطناعي يمكنه اختيار المسار وصياغة الشرح، لكنه لا يكون المعتمِد.' },
      { p: 'والقيمة الحقيقية في الاستثناءات. فرمز السبب على كل استثناء (لا يوجد إذن استلام، فرق سعر، مورد غير معروف، اشتباه تكرار، عدم اتساق ضريبي) يحوّل كومة الفواتير المحجوزة إلى قائمة مشكلات في الإجراءات. فإذا كان أغلبها «لا يوجد إذن استلام» فالعلاج في المخزن لا في الحسابات. أما مصفوفة الاعتماد نفسها وكيف تُؤتمت دون إضعافها فنتناولها في [[blog/odoo-20-purchase-approvals-automation/|اعتمادات المشتريات في {lat}Odoo 20{/lat}]].' },
      { h2: 'ما الذي يجب أن يبقى بشريًا في الحسابات الدائنة؟' },
      { p: 'يبقى عند الإنسان كل قرار يحرّك المال أو يغيّر من يُدفع له. وقاعدتنا في [[blog/agents-draft-people-approve/|الوكيل يصوغ والإنسان يعتمد]] تنطبق هنا بكامل قوتها.' },
      { ul: [
        'إنشاء مورد أو تغيير حسابه البنكي، مع شخص ثانٍ يتحقق من التغيير عبر جهة اتصال معروفة.',
        'اعتماد الفواتير خارج حدود السماح وأي مصروف بلا أمر شراء.',
        'إطلاق دفعة السداد، مع الفصل بين من يُعدّها ومن يعتمدها في البنك.',
        'إعدام رصيد مورد أو عكسه.',
        'حسم مبلغ متنازع عليه مع المورد.'
      ] },
      { p: 'وإذا كان وكيل ذكاء اصطناعي يرحّل قيودًا أو يقترحها فهو مستخدم يحتاج الفصل بين المهام نفسه المطلوب لأي محاسب. راجع [[blog/ai-segregation-of-duties-internal-controls/|الذكاء الاصطناعي والفصل بين المهام]] لتحديد صلاحياته.' },
      { h2: 'ما المؤشرات التي تثبت أن الذكاء الاصطناعي يعمل في الدائنين؟' },
      { p: 'ثلاثة مقاييس تخبرك هل يساعد الذكاء الاصطناعي: نسبة المعالجة دون تدخل، ونسبة الاستثناءات، ومدة الدورة. قِس كلًا منها من خط أساس شركتك قبل التشغيل؛ فالمقارنات المنشورة تختلف تعريفاتها إلى حد يفقدها الفائدة، ولذلك لا نستشهد بها.' },
      { table: {
        caption: 'مؤشرات الحسابات الدائنة وكيف تُعرَّف',
        head: ['المؤشر', 'التعريف', 'ما تراقبه'],
        rows: [
          ['نسبة المعالجة دون تدخل', 'الفواتير المرحّلة دون أي تعديل يدوي، منسوبة إلى كل الفواتير', 'ارتفاعها مع ارتفاع التصحيحات بعد الدفع يعني أن الفحوص متساهلة'],
          ['نسبة الاستثناءات', 'الفواتير المحجوزة لأي سبب منسوبة إلى كل الفواتير، مقسمة حسب رمز السبب', 'توزيع الأسباب أهم من الإجمالي'],
          ['مدة الدورة', 'الأيام من استلام الفاتورة إلى اعتمادها، ومن الاعتماد إلى الدفع', 'طول مدة الاعتماد سببه غالبًا التوجيه لا القراءة'],
          ['دقة القراءة', 'الحقول التي صححها الموظفون بعد الاستخراج، لكل مورد', 'المورد كثير الأخطاء يحتاج قالبًا أو فاتورة إلكترونية'],
          ['التكرار المكتشف', 'المكرر الموقوف قبل الدفع مقابل المكتشف بعده', 'أي تكرار يُكتشف بعد الدفع ثغرة رقابية تُعالج']
        ]
      } },
      { h2: 'ما الضوابط ومسار التدقيق الذي يحتاجه الذكاء الاصطناعي في الدائنين؟' },
      { p: 'يحتاج الذكاء الاصطناعي في الدائنين الضوابط نفسها المطلوبة للعمل اليدوي، ومعها دليل على ما فعله. احتفظ لكل فاتورة بالمستند الأصلي، والقيم المستخرجة، وأي تصحيح بشري، ونتيجة المطابقة، والفحوص التي جرت، ومن اعتمد. هذا السجل هو ما سيطلبه مراجعك ولجنة المراجعة، وهو موضوع [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مسار التدقيق لمخرجات الذكاء الاصطناعي]].' },
      { p: 'وللحوكمة، يقدم إطار إدارة مخاطر الذكاء الاصطناعي من {lat}NIST{/lat} ({lat}AI RMF 1.0{/lat}، يناير {lat}2023{/lat}) هيكلًا طوعيًا من أربع وظائف: الحوكمة، والتحديد، والقياس، والإدارة. وهو ينطبق جيدًا على حالة استخدام واحدة في الدائنين: سمِّ مالكًا، ووثّق ما يُسمح للنموذج بفعله، وقِس أخطاءه، وحدد ما يحدث عند فشله.' },
      { h2: 'كيف تطبّق أتمتة فواتير الموردين بالذكاء الاصطناعي؟' },
      { ol: [
        'نظّف سجل الموردين أولًا: سجل واحد لكل مورد، وأرقام ضريبية متحقق منها، وحسابات بنكية مؤكدة ومحمية باعتماد للتغيير.',
        'اكتب حدود السماح: فروق السعر والكمية المقبولة لكل فئة، في مستند يوقّعه المراقب المالي.',
        'اضبط سياسة المطابقة في النظام: في {lat}Odoo{/lat} حدد سياسة التحكم في الفواتير لكل منتج بحيث يحكم الاستلام ما يمكن فوترته.',
        'اختر نطاقًا واحدًا: كيانًا واحدًا ونوع فواتير واحدًا، وغالبًا مشتريات المخزون من موردين منتظمين.',
        'قِس خط الأساس أربعة أسابيع: نسبة المعالجة دون تدخل، والاستثناءات حسب السبب، ومدة الدورة.',
        'شغّل القراءة الآلية مع تأكيد بشري لكل فاتورة، ثم اسمح بالتأكيد الآلي لكل مورد على حدة بعد سلسلة فواتير نظيفة.',
        'أضف فحوص التكرار وتغيير الحساب البنكي قبل أي دفعة سداد، وراجع الاستثناءات أسبوعيًا.',
        'وسّع حسب مجموعة الموردين أو الكيان عندما تستقر المقاييس، ووثّق كل تغيير.'
      ] },
      { p: 'تتعثر أغلب التطبيقات في الخطوة الأولى. فإذا كانت سجلات الموردين مكررة أو البيانات البنكية غير مؤكدة، فسيعالج الذكاء الاصطناعي البيانات السيئة بسرعة أكبر. وفي {lat}MFT{/lat} نبدأ مشروعات الدائنين بسجل الموردين وسياسة حدود السماح، ثم الأدوات؛ وتشرح صفحة [[services/odoo-erp/|خدمة {lat}Odoo ERP{/lat}]] كيف ندير هذا العمل.' }
    ],
    faq: [
      { q: 'هل يستطيع الذكاء الاصطناعي سداد فواتير الموردين تلقائيًا؟', a: 'يستطيع إعداد مقترح السداد، لكن الإطلاق يجب أن يبقى عند شخص مسمّى، ومعه معتمِد ثانٍ في البنك. فأتمتة الإطلاق تزيل آخر فحص ضد الاحتيال والخطأ. اترك للذكاء الاصطناعي القراءة والمطابقة والتوجيه، واترك قرار الدفع للإنسان.' },
      { q: 'هل نحتاج إلى {lat}OCR{/lat} إذا كان موردونا يرسلون فواتير إلكترونية عبر {lat}ETA{/lat} أو {lat}ZATCA{/lat}؟', a: 'نحتاج إليه بدرجة أقل. فالفاتورة الإلكترونية المهيكلة تحمل الحقول مباشرة، فتختفي أخطاء القراءة غالبًا لهؤلاء الموردين. لكنك تظل تحتاجه للموردين خارج المنظومة، والموردين الأجانب، والمستندات المؤيدة مثل أذون التسليم.' },
      { q: 'ما النسبة الجيدة للمعالجة دون تدخل في الحسابات الدائنة؟', a: 'لا يوجد رقم عام، لأن التعريفات تختلف بين الموردين والدراسات. تتبّع نسبتك من خط أساس مقيس، مقسمة حسب المورد ونوع الفاتورة، وراقبها مع التصحيحات بعد الدفع. فالنسبة المرتفعة مع تصحيحات متزايدة إنذار لا نجاح.' },
      { q: 'كيف يكتشف الذكاء الاصطناعي الفواتير المكررة؟', a: 'يقارن كل فاتورة جديدة بالفواتير السابقة في المورد والمبلغ والتاريخ ورقم الفاتورة ومحتوى البنود، ويقيّم المطابقات القريبة لا التامة فقط. ومن أشيع النتائج حرف ناقص أو زائد في رقم الفاتورة، أو الفاتورة نفسها مرسلة بالبريد الإلكتروني وورقيًا. ويراجع شخص كل نتيجة قبل رفض الفاتورة.' },
      { q: 'هل يناسب الذكاء الاصطناعي في الدائنين الشركات المتوسطة؟', a: 'نعم، إذا توفرت الأساسيات: سجل موردين نظيف، وأوامر شراء للمصروفات المنتظمة، وحدود سماح مكتوبة. وكثيرًا ما تكسب الشركات المتوسطة أكثر من غيرها لأن الفريق الصغير ينفق جزءًا كبيرًا من وقته في الإدخال. ابدأ بنوع فواتير واحد ووسّع عندما تستقر المقاييس.' }
    ],
    sources: [
      { label: 'وثائق {lat}Odoo 18.0{/lat}، {lat}"Document digitization"{/lat} (فواتير الموردين)', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/vendor_bills/invoice_digitization.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، {lat}"Control policies"{/lat} (المشتريات)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
      { label: 'هيئة الزكاة والضريبة والجمارك، قرار تطبيق الفوترة الإلكترونية (ترجمة إنجليزية)', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf' },
      { label: 'مصلحة الضرائب المصرية، حزمة تطوير منظومة الفاتورة والإيصال الإلكتروني ({lat}SDK{/lat})', url: 'https://sdk.invoicing.eta.gov.eg/' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، إطار إدارة مخاطر الذكاء الاصطناعي {lat}(AI RMF 1.0, NIST AI 100-1){/lat}، يناير {lat}2023{/lat}', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' }
    ]
  }
};
