// 12. Process mining for auditors: event logs from the ERP, real procure-to-pay and order-to-cash flows, conformance and SoD
module.exports = {
  en: {
    slug: 'process-mining-audit-p2p-o2c',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a process map of connected steps with a main path and loops, and the one deviating path on the golden line highlighted in cyan.' },
    date: '2026-10-08',
    title: 'Process mining for auditors: see the real procure-to-pay and order-to-cash flows',
    metaTitle: 'Process Mining for Auditors: P2P and O2C in Odoo',
    dek: 'The policy says order, receive, bill, pay. The ERP knows what actually happened, in what order and by whom. Process mining turns that record into a map an auditor can test, and you can start from a spreadsheet export.',
    description: 'Process mining for auditors: build an event log from Odoo or any ERP, discover real procure-to-pay and order-to-cash flows, test conformance and SoD conflicts.',
    keywords: [
      'process mining for auditors',
      'process mining procure to pay',
      'order to cash process mining',
      'event log from ERP data',
      'conformance checking approval matrix',
      'process mining in internal audit'
    ],
    about: ['Process mining', 'Procure-to-pay', 'Order-to-cash', 'IEEE 1849 XES event log standard', 'Odoo', 'Segregation of duties'],
    answer: 'Process mining for auditors is the analysis of time-stamped event data from the ERP to reconstruct how transactions actually flowed, such as purchase order, receipt, bill and payment, and to compare those real flows with the designed process. It shows every variant of a process across the full population, including skipped approvals, rework, maverick buying and segregation of duties conflicts.',
    takeaways: [
      'Process mining needs only three fields per event: a case identifier, an activity name and a timestamp; the user and amount make it audit-grade.',
      'Discovery shows the real flow; conformance checking compares it with the approval matrix and policy.',
      'In procure-to-pay, the classic findings are bills before orders, orders raised after the invoice, changes after approval and the same user at incompatible steps.',
      'You can start with an ERP export and a spreadsheet before buying any tool.',
      'A deviation is a question for the process owner, not proof of fraud: timestamps, backdating and off-system steps all distort the picture.'
    ],
    body: [
      { p: 'Every audit file on purchasing contains the same flowchart: request, approve, order, receive, bill, pay. It is drawn in a workshop and signed by the process owner. Then the auditor tests a sample of twenty-five orders against it. What nobody tests is how many of the year’s orders actually followed that flowchart, and what the others did instead.' },
      { p: 'Process mining answers that question from data the ERP already holds. This guide explains what it is, how to build an event log from an ERP such as Odoo, what to look for in procure-to-pay and order-to-cash, how to start without specialist software, and where the method’s limits are. It belongs with [[blog/full-population-testing-ai-vs-sampling/|full-population testing]] and [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing with AI]] in the modern audit toolkit.' },
      { h2: 'What is process mining?' },
      { p: 'Process mining is a data analysis technique that reconstructs the actual flow of a business process from time-stamped events recorded in information systems, then compares that flow with the intended design. Instead of asking people how a process works, it reads what the system recorded for every case, step by step.' },
      { p: 'Three uses matter to auditors. Discovery builds the process map from the data. Conformance checking compares each case with the expected sequence and rules. Enhancement adds time, users and amounts to the map, showing where cases wait, loop or change hands. The event data format is standardised: IEEE 1849, the XES standard for exchanging event logs, was revised in 2023.' },
      { h2: 'What is an event log, and how do you get one from Odoo?' },
      { p: 'An event log is a table in which each row is one event in one case, with at least three fields: case identifier, activity and timestamp. Add the user and the amount and the log becomes usable for audit tests such as approvals and segregation of duties.' },
      { p: 'In Odoo, the events sit in the records of the main documents and in the change history kept in each record’s chatter. The table shows typical sources for both cycles; field names vary slightly by version, so confirm them in your database.' },
      { table: {
        caption: 'Typical Odoo sources for a procure-to-pay and order-to-cash event log',
        head: ['Activity', 'Odoo model', 'Timestamp and user to use'],
        rows: [
          ['Purchase order created', 'purchase.order', 'Creation date and creating user'],
          ['Purchase order approved or confirmed', 'purchase.order', 'Confirmation date, and the status change recorded in the chatter with its author'],
          ['Goods received', 'stock.picking (incoming)', 'Date the transfer was validated, and the validating user'],
          ['Vendor bill posted', 'account.move (vendor bill)', 'Bill date, posting time and posting user'],
          ['Vendor payment', 'account.payment', 'Payment date and user'],
          ['Sales order confirmed', 'sale.order', 'Order date, confirmation in the chatter, salesperson'],
          ['Delivery done', 'stock.picking (outgoing)', 'Validation date and user'],
          ['Customer invoice and credit note', 'account.move (customer invoice, credit note)', 'Invoice date, posting time and user'],
          ['Customer payment received', 'account.payment and reconciliation', 'Payment date and user']
        ]
      } },
      { p: 'Field-level history matters as much as the documents. Status changes and edits to tracked fields are stored in the chatter (the mail.message and mail.tracking.value tables), with the author and time of each change. That is where you find an order whose price changed after approval. Extract it all through a dedicated read-only user, as described in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo for continuous auditing]].' },
      { h2: 'How does process mining reveal the real procure-to-pay flow?' },
      { p: 'Discovery groups cases by their exact sequence of activities, called variants. The designed path should be the most common variant; the interesting part is everything else. Findings that process mining of procure-to-pay commonly brings out:' },
      { ul: [
        'Bill before order: the vendor bill is posted, then a purchase order is raised to match it, the pattern often called an after-the-fact order.',
        'Maverick buying: bills with no purchase order at all, from vendors who are not on the approved list or outside agreed contracts.',
        'Rework: orders edited after approval, especially price or quantity changes, cancelled and re-created orders, and repeated receipts or returns.',
        'Split orders: several orders to the same vendor on the same day, each just below the approval threshold.',
        'Payment before receipt, or payment of a bill whose receipt is still open, which defeats the three-way match.',
        'Long waits: where cases sit between approval and order, or between bill and payment, which also explains missed early payment discounts.'
      ] },
      { p: 'Odoo’s own purchase documentation notes that its 3-way matching only works when the bill control policy is set to received quantities, so check that setting before you interpret billing variants. For the control logic behind the match, see [[blog/three-way-match-purchase-controls/|three-way match purchase controls]].' },
      { h2: 'How do you check conformance against the approval matrix?' },
      { p: 'Conformance checking turns the approval matrix into rules and tests every case against them. Write each rule so the log can answer it with yes or no:' },
      { ol: [
        'Every order above the threshold has an approval event before the confirmation event.',
        'The approver is a different user from the creator, and holds the authority for the amount.',
        'No change to price, quantity or vendor occurs after approval without a new approval.',
        'A receipt precedes the bill for goods, where the policy requires received quantities.',
        'Payment follows a posted bill and, for goods, a validated receipt.',
        'No bill is posted without a purchase order, except for categories the policy exempts, such as utilities.'
      ] },
      { p: 'Odoo’s Purchase settings include an order approval option above a minimum amount; how approvals are recorded differs by version and configuration, which [[blog/odoo-20-purchase-approvals-automation/|our guide to Odoo 20 purchase approvals]] covers. Report conformance as a rate per rule and per department, and list the non-conforming cases for follow-up. Thresholds should reflect materiality, as set out in [[blog/materiality-isa-320-threshold/|our note on materiality]].' },
      { h2: 'How does process mining expose segregation of duties conflicts?' },
      { p: 'Access reviews show who could perform incompatible steps. Process mining shows who actually did, case by case. That difference matters: a conflict in rights is a risk; a conflict in a completed flow is a fact to explain.' },
      { table: {
        caption: 'Segregation of duties conflicts that process mining can detect in completed flows',
        head: ['Same user performed', 'Why it matters'],
        rows: [
          ['Created and approved the purchase order', 'Removes the independent authorisation'],
          ['Received the goods and posted the bill', 'Allows billing for goods never received'],
          ['Created or edited the vendor and paid it', 'Opens the door to payments to a fictitious or changed bank account'],
          ['Confirmed the sales order and issued the credit note', 'Allows revenue to be reversed without review'],
          ['Posted the customer invoice and recorded the receipt', 'Weakens the cash receipt control']
        ]
      } },
      { p: 'Include AI agents and integration users in this test, because they also appear as users in the log. [[blog/ai-segregation-of-duties-internal-controls/|AI and segregation of duties]] and [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] explain how to design the rights so that these conflicts cannot happen in the first place.' },
      { h2: 'What does process mining show in order-to-cash?' },
      { ul: [
        'Delivery before credit check or before order confirmation, which bypasses credit control.',
        'Invoices issued before delivery, a cut-off risk at period end.',
        'Credit notes soon after invoicing, as rework that can hide pricing errors or revenue reversals.',
        'Manual price or discount changes after confirmation, and who made them.',
        'Long or rising time from invoice to cash, by customer and salesperson.'
      ] },
      { h2: 'How can you start process mining without a big tool?' },
      { p: 'You can run a useful first analysis with an ERP export and a spreadsheet in a few days. Specialist software helps with scale and visual maps, but the audit logic is the same.' },
      { ol: [
        'Choose one cycle and one period, for example procure-to-pay for the last closed quarter.',
        'Export the documents and the chatter status changes listed above, with record ids, dates and users.',
        'Build one table with the columns case id (the purchase order), activity, timestamp, user and amount; link bills and payments to their order.',
        'Sort by case and timestamp, then concatenate the activities of each case into one text string: that string is the variant.',
        'Count cases per variant with a pivot table, and compute the time between steps.',
        'Apply the conformance rules as formulas, and list the cases that fail each rule.',
        'Reconcile the case count and amounts to the ledger for the period, so you know the log is complete.',
        'Review the top exceptions with the process owner before calling anything a finding.'
      ] },
      { p: 'Open-source process mining libraries can read the same table when you outgrow the spreadsheet, and AI assistants can help write the formulas or the query, provided the data stays within your approved environment; see [[blog/ai-financial-data-privacy-egypt-saudi/|AI and financial data privacy]], because user names in the log are personal data.' },
      { h2: 'What are the limitations of process mining in audit?' },
      { ul: [
        'Timestamps describe the system, not reality: a creation date may differ from the business date, and documents can be backdated.',
        'Off-system steps are invisible: approvals by email or phone leave no event unless someone records them.',
        'Case linking is hard: one bill can cover several orders and one order several bills, so simple logs either duplicate or lose events.',
        'Configuration changes during the year alter what is recorded, which can look like a change in behaviour.',
        'A deviation is not a misstatement or fraud: it is a question for the process owner, as [[blog/ai-financial-fraud-detection/|our article on fraud detection]] stresses for every red flag.'
      ] },
      { quote: 'The flowchart shows how the process was designed. The event log shows how it was run.' },
      { p: 'Process mining makes the internal audit risk assessment sharper, because it shows where processes really leak; [[blog/ai-internal-audit-risk-assessment-planning/|AI in internal audit planning]] shows how to feed those results into the plan. At MFT we build event logs straight from the client’s ERP and test the whole population; our [[services/internal-audit/|internal audit service]] can run a first procure-to-pay or order-to-cash review with your team.' }
    ],
    faq: [
      { q: 'Do I need a process mining tool to start?', a: 'No. A first analysis needs only an event log with a case id, activity, timestamp and user, which you can build from an ERP export in a spreadsheet. Specialist tools add visual maps and scale once the approach has proved its value.' },
      { q: 'What is the difference between process mining and data analytics in audit?', a: 'Traditional audit analytics test individual records against rules, such as duplicates or round amounts. Process mining tests the sequence of events in each case, such as whether approval came before the order. The two complement each other and can run on the same extract.' },
      { q: 'Which process should internal audit mine first?', a: 'Procure-to-pay is usually the best start: the steps are clear, the data is well recorded in the ERP, and deviations move cash out of the business. Order-to-cash is a strong second because of credit control and cut-off risks.' },
      { q: 'Is process mining evidence acceptable in an audit file?', a: 'The underlying records are the evidence; the process map is an analysis of them. Keep the extract, the reconciliation to the ledger, the rules applied and the reviewed exceptions, so another auditor can re-perform the work.' },
      { q: 'Can process mining work with Odoo Online?', a: 'Yes for analysis based on exports, because standard list views and reports can be exported. Automated, recurring extraction through an API user depends on the plan and hosting, so confirm what your edition allows before designing a continuous process.' }
    ],
    sources: [
      { label: 'IEEE Standards Association, "IEEE 1849-2023, Standard for eXtensible Event Stream (XES) for Achieving Interoperability in Event Logs and Event Streams"', url: 'https://standards.ieee.org/ieee/1849/10907/' },
      { label: 'IEEE Task Force on Process Mining, "IEEE XES Standard"', url: 'https://tfpm.compute.dtu.dk/resources/xes-standard' },
      { label: 'Odoo 18.0 documentation, "Bill control policies" (Purchase)', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' }
    ]
  },
  ar: {
    slug: 'process-mining-audit-p2p-o2c',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خريطة عملية بخطوات مترابطة ومسار رئيسي وحلقات، والمسار المنحرف الوحيد على الخط الذهبي مُبرَز باللون السماوي.' },
    date: '2026-10-08',
    title: 'التنقيب في العمليات للمراجعين: كيف ترى دورة الشراء والبيع كما حدثت فعلًا',
    metaTitle: 'التنقيب في العمليات للمراجعين: دورة الشراء والبيع في {lat}Odoo{/lat}',
    dek: 'السياسة تقول: طلب ثم استلام ثم فاتورة ثم سداد. أما نظام {lat}ERP{/lat} فيعرف ما حدث فعلًا وبأي ترتيب وعلى يد من. والتنقيب في العمليات يحوّل هذا السجل إلى خريطة يختبرها المراجع، ويمكنك أن تبدأ من ملف مستخرج.',
    description: 'التنقيب في العمليات ({lat}Process mining{/lat}) للمراجعين: بناء سجل الأحداث من نظام مثل {lat}Odoo{/lat}، واكتشاف دورتي الشراء حتى السداد والبيع حتى التحصيل كما حدثتا، واختبار المطابقة وتعارض المهام.',
    keywords: [
      'التنقيب في العمليات',
      'التنقيب في العمليات في المراجعة الداخلية',
      'مراجعة دورة المشتريات',
      'مراجعة دورة المبيعات والتحصيل',
      'سجل الأحداث من نظام {lat}ERP{/lat}',
      'مصفوفة الصلاحيات والاعتمادات'
    ],
    about: ['التنقيب في العمليات', 'دورة الشراء حتى السداد', 'دورة البيع حتى التحصيل', 'معيار سجل الأحداث {lat}IEEE 1849 (XES){/lat}', '{lat}Odoo{/lat}', 'الفصل بين المهام'],
    answer: 'التنقيب في العمليات للمراجعين هو تحليل بيانات الأحداث المؤرَّخة في نظام {lat}ERP{/lat} لإعادة بناء المسار الفعلي للمعاملات، كأمر الشراء ثم الاستلام ثم الفاتورة ثم السداد، ومقارنته بالعملية المصممة. وهو يُظهر كل صور العملية في المجتمع الكامل، ومنها الاعتمادات المتجاوَزة وإعادة العمل والشراء خارج الإجراءات وتعارض الفصل بين المهام.',
    takeaways: [
      'يحتاج التنقيب في العمليات ثلاثة حقول فقط لكل حدث: معرّف الحالة، واسم النشاط، والتوقيت؛ ويجعله المستخدم والمبلغ صالحًا للمراجعة.',
      'الاكتشاف يُظهر المسار الفعلي، واختبار المطابقة يقارنه بمصفوفة الصلاحيات والسياسة.',
      'في دورة الشراء، أشهر النتائج: فاتورة قبل أمر الشراء، وأمر يُنشأ بعد الفاتورة، وتعديل بعد الاعتماد، والمستخدم نفسه في خطوتين متعارضتين.',
      'يمكنك البدء بملف مستخرج من النظام وجدول بيانات قبل شراء أي أداة.',
      'الانحراف سؤال لصاحب العملية لا دليل احتيال: فالتوقيتات والتأريخ الرجعي والخطوات خارج النظام كلها تشوّه الصورة.'
    ],
    body: [
      { p: 'كل ملف مراجعة للمشتريات فيه خريطة التدفق نفسها: طلب، فاعتماد، فأمر شراء، فاستلام، ففاتورة، فسداد. تُرسم في ورشة عمل ويوقّعها صاحب العملية، ثم يختبر المراجع عينة من خمسة وعشرين أمرًا مقابلها. أما ما لا يختبره أحد فهو: كم من أوامر السنة اتبع تلك الخريطة فعلًا، وماذا فعل الباقي؟' },
      { p: 'التنقيب في العمليات يجيب عن هذا السؤال من بيانات يحتفظ بها نظام {lat}ERP{/lat} أصلًا. يشرح هذا الدليل ما هو، وكيف تبني سجل الأحداث من نظام مثل {lat}Odoo{/lat}، وماذا تبحث عنه في دورة الشراء ودورة البيع، وكيف تبدأ دون برنامج متخصص، وأين حدود المنهج. وهو يقف إلى جانب [[blog/full-population-testing-ai-vs-sampling/|اختبار المجتمع الكامل]] و[[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة بالذكاء الاصطناعي]] في أدوات المراجعة الحديثة.' },
      { h2: 'ما التنقيب في العمليات؟' },
      { p: 'التنقيب في العمليات ({lat}Process mining{/lat}) أسلوب لتحليل البيانات يعيد بناء المسار الفعلي لعملية من الأحداث المؤرَّخة المسجّلة في أنظمة المعلومات، ثم يقارنه بالتصميم المقصود. فبدل أن تسأل الناس كيف تعمل العملية، تقرأ ما سجّله النظام لكل حالة خطوة بخطوة.' },
      { p: 'وتهم المراجعَ ثلاثةُ استخدامات. الاكتشاف يبني خريطة العملية من البيانات. واختبار المطابقة يقارن كل حالة بالتسلسل والقواعد المتوقعة. والإثراء يضيف الزمن والمستخدمين والمبالغ إلى الخريطة، فيُظهر أين تنتظر الحالات أو تدور أو تنتقل بين الأيدي. وصيغة بيانات الأحداث موحّدة: فمعيار {lat}IEEE 1849{/lat}، المعروف بمعيار {lat}XES{/lat} لتبادل سجلات الأحداث، رُوجع في {lat}2023{/lat}.' },
      { h2: 'ما سجل الأحداث، وكيف تستخرجه من {lat}Odoo{/lat}؟' },
      { p: 'سجل الأحداث ({lat}Event log{/lat}) جدول كل صف فيه حدث واحد في حالة واحدة، بثلاثة حقول على الأقل: معرّف الحالة، والنشاط، والتوقيت. أضف المستخدم والمبلغ يصبح السجل صالحًا لاختبارات المراجعة كالاعتمادات والفصل بين المهام.' },
      { p: 'في {lat}Odoo{/lat} توجد الأحداث في سجلات المستندات الرئيسية وفي سجل التغييرات المحفوظ في سجل المحادثة ({lat}Chatter{/lat}) لكل مستند. ويعرض الجدول المصادر المعتادة للدورتين؛ وتختلف أسماء الحقول قليلًا بين الإصدارات، فتحقّق منها في قاعدة بياناتك.' },
      { table: {
        caption: 'المصادر المعتادة في {lat}Odoo{/lat} لسجل أحداث دورتي الشراء حتى السداد والبيع حتى التحصيل',
        head: ['النشاط', 'النموذج في {lat}Odoo{/lat}', 'التوقيت والمستخدم المستخدَمان'],
        rows: [
          ['إنشاء أمر الشراء', '{lat}purchase.order{/lat}', 'تاريخ الإنشاء والمستخدم المنشئ'],
          ['اعتماد أمر الشراء أو تأكيده', '{lat}purchase.order{/lat}', 'تاريخ التأكيد، وتغيير الحالة المسجّل في سجل المحادثة مع صاحبه'],
          ['استلام البضاعة', '{lat}stock.picking{/lat} (وارد)', 'تاريخ اعتماد التحويل والمستخدم المعتمِد'],
          ['ترحيل فاتورة المورد', '{lat}account.move{/lat} (فاتورة مورد)', 'تاريخ الفاتورة ووقت الترحيل والمستخدم المرحِّل'],
          ['سداد المورد', '{lat}account.payment{/lat}', 'تاريخ السداد والمستخدم'],
          ['تأكيد أمر البيع', '{lat}sale.order{/lat}', 'تاريخ الأمر، والتأكيد في سجل المحادثة، ومندوب المبيعات'],
          ['إتمام التسليم', '{lat}stock.picking{/lat} (صادر)', 'تاريخ الاعتماد والمستخدم'],
          ['فاتورة العميل والإشعار الدائن', '{lat}account.move{/lat} (فاتورة عميل، إشعار دائن)', 'تاريخ الفاتورة ووقت الترحيل والمستخدم'],
          ['تحصيل دفعة العميل', '{lat}account.payment{/lat} والتسوية', 'تاريخ الدفعة والمستخدم']
        ]
      } },
      { p: 'تاريخ تغييرات الحقول لا يقل أهمية عن المستندات. فتغييرات الحالة والتعديلات على الحقول المتتبَّعة تُحفظ في سجل المحادثة (جدولا {lat}mail.message{/lat} و{lat}mail.tracking.value{/lat})، مع صاحب كل تغيير ووقته. وهناك تجد أمر الشراء الذي تغيّر سعره بعد الاعتماد. واستخرج كل ذلك عبر مستخدم مخصص للقراءة فقط، كما في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} للمراجعة المستمرة]].' },
      { h2: 'كيف يكشف التنقيب في العمليات المسار الفعلي لدورة الشراء؟' },
      { p: 'يجمّع الاكتشاف الحالات حسب تسلسل أنشطتها بالضبط، ويسمّى كل تسلسل «صورة» ({lat}Variant{/lat}). يُفترض أن يكون المسار المصمم هو الأكثر تكرارًا، والمثير هو كل ما عداه. ومن النتائج التي يُظهرها التنقيب في دورة الشراء عادة:' },
      { ul: [
        'فاتورة قبل الأمر: تُرحَّل فاتورة المورد ثم يُنشأ أمر شراء ليطابقها، وهو النمط المعروف بالأمر اللاحق للواقعة.',
        'الشراء خارج الإجراءات: فواتير بلا أمر شراء أصلًا، من موردين خارج القائمة المعتمدة أو خارج العقود المتفق عليها.',
        'إعادة العمل: أوامر عُدّلت بعد الاعتماد، خصوصًا في السعر أو الكمية، وأوامر أُلغيت ثم أُعيد إنشاؤها، واستلامات أو مرتجعات متكررة.',
        'تجزئة الأوامر: عدة أوامر للمورد نفسه في اليوم نفسه، كلٌّ منها أقل قليلًا من حد الاعتماد.',
        'السداد قبل الاستلام، أو سداد فاتورة ما زال استلامها مفتوحًا، وهو ما يُفرغ المطابقة الثلاثية من مضمونها.',
        'الانتظار الطويل: حيث تقف الحالات بين الاعتماد والأمر، أو بين الفاتورة والسداد، وهو ما يفسّر أيضًا ضياع خصومات السداد المبكر.'
      ] },
      { p: 'وتنص وثائق {lat}Odoo{/lat} للمشتريات على أن المطابقة الثلاثية لا تعمل إلا إذا كانت سياسة التحكم في الفواتير على الكميات المستلَمة، فتحقق من هذا الإعداد قبل تفسير صور الفوترة. ولمنطق الضابط خلف المطابقة، انظر [[blog/three-way-match-purchase-controls/|ضوابط المطابقة الثلاثية في المشتريات]].' },
      { h2: 'كيف تختبر المطابقة مع مصفوفة الصلاحيات؟' },
      { p: 'يحوّل اختبار المطابقة ({lat}Conformance checking{/lat}) مصفوفة الصلاحيات إلى قواعد ويختبر كل حالة مقابلها. اكتب كل قاعدة بحيث يجيب السجل عنها بنعم أو لا:' },
      { ol: [
        'كل أمر فوق الحد له حدث اعتماد قبل حدث التأكيد.',
        'المعتمِد مستخدم مختلف عن المنشئ، ويملك صلاحية المبلغ.',
        'لا تغيير في السعر أو الكمية أو المورد بعد الاعتماد دون اعتماد جديد.',
        'الاستلام يسبق الفاتورة في البضائع، حيث تشترط السياسة الكميات المستلَمة.',
        'السداد يلي فاتورة مرحّلة، ويلي استلامًا معتمدًا في البضائع.',
        'لا فاتورة تُرحَّل دون أمر شراء، إلا في الفئات التي تستثنيها السياسة كالمرافق.'
      ] },
      { p: 'تتضمن إعدادات المشتريات في {lat}Odoo{/lat} خيار اعتماد الأوامر فوق مبلغ أدنى، وتختلف طريقة تسجيل الاعتمادات حسب الإصدار والإعداد، وهو ما يغطيه [[blog/odoo-20-purchase-approvals-automation/|دليلنا لاعتمادات المشتريات في {lat}Odoo 20{/lat}]]. وقدّم نتيجة المطابقة كنسبة لكل قاعدة ولكل إدارة، مع قائمة الحالات غير المطابقة للمتابعة. ويجب أن تعكس الحدود الأهمية النسبية كما في [[blog/materiality-isa-320-threshold/|مقالنا عن الأهمية النسبية]].' },
      { h2: 'كيف يكشف التنقيب في العمليات تعارض الفصل بين المهام؟' },
      { p: 'مراجعة الصلاحيات تُظهر من كان يستطيع أداء خطوات متعارضة. أما التنقيب في العمليات فيُظهر من أداها فعلًا، حالة بحالة. والفرق مهم: تعارض الصلاحيات خطر، أما التعارض في مسار مكتمل فواقعة تحتاج تفسيرًا.' },
      { table: {
        caption: 'تعارضات الفصل بين المهام التي يكشفها التنقيب في المسارات المكتملة',
        head: ['المستخدم نفسه قام بـ', 'لماذا يهم'],
        rows: [
          ['إنشاء أمر الشراء واعتماده', 'يُلغي الاعتماد المستقل'],
          ['استلام البضاعة وترحيل الفاتورة', 'يسمح بفوترة بضاعة لم تُستلم'],
          ['إنشاء المورد أو تعديله والسداد له', 'يفتح الباب لمدفوعات إلى حساب بنكي وهمي أو معدَّل'],
          ['تأكيد أمر البيع وإصدار الإشعار الدائن', 'يسمح بعكس الإيراد دون مراجعة'],
          ['ترحيل فاتورة العميل وتسجيل التحصيل', 'يُضعف ضابط المقبوضات النقدية']
        ]
      } },
      { p: 'أدخل وكلاء الذكاء الاصطناعي ومستخدمي التكامل في هذا الاختبار، لأنهم يظهرون أيضًا كمستخدمين في السجل. ويشرح مقالا [[blog/ai-segregation-of-duties-internal-controls/|الذكاء الاصطناعي والفصل بين المهام]] و[[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]] كيف تصمم الصلاحيات بحيث لا تقع هذه التعارضات من الأساس.' },
      { h2: 'ماذا يُظهر التنقيب في دورة البيع حتى التحصيل؟' },
      { ul: [
        'التسليم قبل فحص الائتمان أو قبل تأكيد الأمر، وهو تجاوز لضابط الائتمان.',
        'فواتير تصدر قبل التسليم، وهو خطر فصل زمني في نهاية الفترة.',
        'إشعارات دائنة بعد الفوترة بقليل، كإعادة عمل قد تخفي أخطاء تسعير أو عكسًا للإيراد.',
        'تغييرات يدوية في السعر أو الخصم بعد التأكيد، ومن قام بها.',
        'طول المدة من الفاتورة إلى التحصيل أو تزايدها، حسب العميل والمندوب.'
      ] },
      { h2: 'كيف تبدأ التنقيب في العمليات دون أداة كبيرة؟' },
      { p: 'يمكنك إجراء تحليل أول مفيد بملف مستخرج من النظام وجدول بيانات في أيام قليلة. البرامج المتخصصة تساعد في الحجم والخرائط المرئية، لكن منطق المراجعة واحد.' },
      { ol: [
        'اختر دورة واحدة وفترة واحدة، كدورة الشراء حتى السداد لآخر ربع مقفل.',
        'استخرج المستندات وتغييرات الحالة في سجل المحادثة المذكورة أعلاه، بأرقام السجلات والتواريخ والمستخدمين.',
        'ابنِ جدولًا واحدًا بالأعمدة: معرّف الحالة (أمر الشراء)، والنشاط، والتوقيت، والمستخدم، والمبلغ؛ واربط الفواتير والمدفوعات بأمرها.',
        'رتّب حسب الحالة ثم التوقيت، واجمع أنشطة كل حالة في نص واحد: هذا النص هو «الصورة».',
        'احسب عدد الحالات لكل صورة بجدول محوري، واحسب الزمن بين الخطوات.',
        'طبّق قواعد المطابقة كمعادلات، واسرد الحالات التي تخالف كل قاعدة.',
        'طابق عدد الحالات والمبالغ مع الدفاتر للفترة، لتعرف أن السجل كامل.',
        'راجع أبرز الاستثناءات مع صاحب العملية قبل تسمية أي شيء ملاحظة.'
      ] },
      { p: 'وحين يضيق جدول البيانات تستطيع مكتبات التنقيب مفتوحة المصدر قراءة الجدول نفسه، ويمكن لمساعدات الذكاء الاصطناعي المساعدة في كتابة المعادلات أو الاستعلام، بشرط بقاء البيانات داخل بيئتك المعتمدة؛ وانظر [[blog/ai-financial-data-privacy-egypt-saudi/|الذكاء الاصطناعي وخصوصية البيانات المالية]]، لأن أسماء المستخدمين في السجل بيانات شخصية.' },
      { h2: 'ما حدود التنقيب في العمليات في المراجعة؟' },
      { ul: [
        'التوقيتات تصف النظام لا الواقع: فتاريخ الإنشاء قد يختلف عن تاريخ العمل، وقد تُؤرَّخ المستندات بأثر رجعي.',
        'الخطوات خارج النظام غير مرئية: الاعتماد بالبريد أو الهاتف لا يترك حدثًا ما لم يسجّله أحد.',
        'ربط الحالات صعب: قد تغطي فاتورة واحدة عدة أوامر، ويقابل الأمر الواحد عدة فواتير، فتكرر السجلات البسيطة الأحداث أو تفقدها.',
        'تغييرات الإعدادات خلال السنة تغيّر ما يُسجَّل، وقد تبدو كتغيّر في السلوك.',
        'الانحراف ليس تحريفًا ولا احتيالًا: إنه سؤال لصاحب العملية، كما يؤكد [[blog/ai-financial-fraud-detection/|مقالنا عن كشف الاحتيال]] لكل مؤشر خطر.'
      ] },
      { quote: 'خريطة التدفق تُظهر كيف صُممت العملية، وسجل الأحداث يُظهر كيف أُديرت.' },
      { p: 'التنقيب في العمليات يجعل تقييم مخاطر المراجعة الداخلية أدق، لأنه يُظهر أين تتسرب العمليات فعلًا؛ ويشرح مقال [[blog/ai-internal-audit-risk-assessment-planning/|الذكاء الاصطناعي في تخطيط المراجعة الداخلية]] كيف تُدخل نتائجه في الخطة. وفي {lat}MFT{/lat} نبني سجلات الأحداث مباشرة من نظام {lat}ERP{/lat} لدى العميل ونختبر المجتمع كله؛ ويمكن لـ[[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا تنفيذ أول مراجعة لدورة الشراء أو البيع مع فريقك.' }
    ],
    faq: [
      { q: 'هل أحتاج إلى أداة تنقيب في العمليات لأبدأ؟', a: 'لا. التحليل الأول يحتاج فقط سجل أحداث فيه معرّف الحالة والنشاط والتوقيت والمستخدم، ويمكنك بناؤه من ملف مستخرج في جدول بيانات. وتضيف الأدوات المتخصصة الخرائط المرئية والقدرة على الحجم بعد أن يثبت المنهج قيمته.' },
      { q: 'ما الفرق بين التنقيب في العمليات وتحليل البيانات في المراجعة؟', a: 'تحليلات المراجعة التقليدية تختبر السجلات منفردة مقابل قواعد، كالتكرار أو المبالغ المقرّبة. أما التنقيب في العمليات فيختبر تسلسل الأحداث في كل حالة، كأن يأتي الاعتماد قبل الأمر. والاثنان متكاملان ويعملان على الملف المستخرج نفسه.' },
      { q: 'أي عملية تبدأ بها المراجعة الداخلية التنقيب؟', a: 'دورة الشراء حتى السداد غالبًا أفضل بداية: خطواتها واضحة، وبياناتها مسجّلة جيدًا في النظام، وانحرافاتها تُخرج النقد من الشركة. ودورة البيع حتى التحصيل خيار ثانٍ قوي بسبب مخاطر الائتمان والفصل الزمني.' },
      { q: 'هل نتائج التنقيب في العمليات دليل مقبول في ملف المراجعة؟', a: 'الدليل هو السجلات الأصلية، والخريطة تحليل لها. احتفظ بالملف المستخرج، ومطابقته مع الدفاتر، والقواعد المطبقة، والاستثناءات التي رُوجعت، ليستطيع مراجع آخر إعادة أداء العمل.' },
      { q: 'هل يعمل التنقيب في العمليات مع {lat}Odoo Online{/lat}؟', a: 'نعم في التحليل القائم على الملفات المستخرجة، لأن القوائم والتقارير القياسية قابلة للتصدير. أما الاستخراج الآلي الدوري عبر مستخدم {lat}API{/lat} فيعتمد على الباقة والاستضافة، فتحقق مما تسمح به نسختك قبل تصميم عملية مستمرة.' }
    ],
    sources: [
      { label: 'جمعية معايير {lat}IEEE{/lat}، {lat}"IEEE 1849-2023, Standard for eXtensible Event Stream (XES)"{/lat}', url: 'https://standards.ieee.org/ieee/1849/10907/' },
      { label: 'فريق عمل {lat}IEEE{/lat} للتنقيب في العمليات، {lat}"IEEE XES Standard"{/lat}', url: 'https://tfpm.compute.dtu.dk/resources/xes-standard' },
      { label: 'وثائق {lat}Odoo 18.0{/lat}، سياسات التحكم في فواتير الموردين {lat}"Bill control policies"{/lat}', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' }
    ]
  }
};
