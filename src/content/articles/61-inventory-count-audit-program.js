// 61. Inventory count audit program: physical count attendance, cut-off and sampling under ISA 501, with Odoo
module.exports = {
  en: {
    slug: 'inventory-count-audit-program',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing warehouse shelves drawn as ledger rows, with count tags on each shelf and a cyan line linking the last goods received note and the last delivery to the count date.' },
    date: '2027-04-13',
    title: 'Inventory count audit program: attendance, cut-off and test counts under ISA 501',
    metaTitle: 'Inventory Count Audit Program (ISA 501)',
    dek: 'A physical inventory count is where the existence of a large balance is proved or lost in a day. Here is the audit program behind it: what ISA 501 requires of the auditor, how to plan and run the count, cut-off, test counts in both directions, and how to close the count in Odoo.',
    description: 'Inventory count audit program under ISA 501: count planning, attendance, test counts, cut-off, count date differences and posting the count in Odoo.',
    keywords: [
      'inventory count audit program',
      'ISA 501 inventory attendance',
      'physical inventory count procedures',
      'inventory cut-off testing',
      'stock count test counts',
      'Odoo physical inventory count'
    ],
    about: ['ISA 501 Audit Evidence: Specific Considerations for Selected Items', 'Physical inventory counting', 'Inventory cut-off', 'Odoo Inventory', 'Year-end close'],
    answer: 'Where inventory is material, ISA 501 requires the auditor to attend the physical count, unless impracticable, to evaluate management’s instructions, observe the count, inspect the inventory and perform test counts, and then to check that the final records reflect the count. If the count is not at year end, the auditor tests movements between the count date and year end. The company’s job is a well-planned count with clean cut-off.',
    takeaways: [
      'ISA 501 requires attendance at the physical count where inventory is material, unless impracticable, in which case alternative procedures are required.',
      'Attendance means evaluating the count instructions, observing the count, inspecting the inventory for existence and condition, and performing test counts.',
      'Test counts run in both directions: from records to the floor (existence) and from the floor to records (completeness).',
      'Cut-off is where counts fail most: record the last goods received and dispatched documents and keep movements frozen or controlled during the count.',
      'If the count date differs from the year end, the auditor performs procedures on the movements in between, so the roll-forward must be clean in the system.'
    ],
    body: [
      { p: 'For trading, retail and manufacturing companies, inventory is often one of the largest balances on the statement of financial position, and its existence is proved largely on one day: the physical count. A count that is poorly planned, with goods moving in and out, unclear count sheets and no cut-off record, leaves the auditor with little evidence and the company with adjustments it cannot explain. This article sets out an inventory count audit program, what ISA 501 requires, and how to run and close the count in Odoo, as of 8 December 2026.' },
      { p: 'A downloadable inventory count template, with count instructions, a cut-off record and a test count sheet, is available on our templates page at /en/templates/.' },
      { h2: 'What does ISA 501 require of the auditor?' },
      { p: 'ISA 501, Audit Evidence: Specific Considerations for Selected Items, sets the auditor’s requirements for inventory. Where inventory is material to the financial statements, the auditor obtains sufficient appropriate evidence about its existence and condition by attending the physical inventory count, unless impracticable, and by performing procedures on the entity’s final inventory records to determine whether they accurately reflect the actual count results.' },
      { p: 'Attendance has four parts in the standard: evaluating management’s instructions and procedures for recording and controlling the count; observing the performance of those procedures; inspecting the inventory; and performing test counts. If the count is conducted at a date other than the date of the financial statements, the auditor also performs procedures to obtain evidence about whether changes in inventory between the count date and the year end are properly recorded. If attendance is impracticable, the auditor performs alternative procedures; if the auditor cannot attend because of unforeseen circumstances, some counts are made or observed on an alternative date, with procedures on the intervening transactions.' },
      { table: {
        caption: 'ISA 501 inventory requirements and what the company must provide',
        head: ['Auditor requirement', 'What the auditor does', 'What the company must provide'],
        rows: [
          ['Evaluate count instructions', 'Reads and assesses the written instructions', 'Written count instructions issued in advance'],
          ['Observe the count', 'Watches teams count, record and control sheets', 'Organised count teams, controlled count sheets or devices'],
          ['Inspect inventory', 'Checks existence and condition, notes damaged or slow-moving items', 'Access to all locations, segregated damaged and third-party goods'],
          ['Perform test counts', 'Counts selected items and compares with the count records', 'Accurate tags and location labels; staff to assist'],
          ['Final records reflect the count', 'Traces test counts to the final inventory listing', 'Final listing and posted adjustments reconciled to the count'],
          ['Count date differs from year end', 'Tests movements between count date and year end', 'Clean roll-forward with receipts, issues and adjustments']
        ]
      } },
      { h2: 'How should the company plan the count?' },
      { p: 'Planning decides most of the outcome. ISA 501 lists matters the auditor considers when planning attendance, including the timing of the count, whether a perpetual inventory system is maintained, the locations, and the control activities over the count, such as the collection of used count records, accounting for unused records, and count and re-count procedures. A company that addresses each of those in its instructions makes the auditor’s attendance short and the result reliable.' },
      { ol: [
        'Set the date and scope: all locations, including third-party warehouses and goods in transit, with a decision on whether the count is at year end or an interim date.',
        'Issue written instructions: count teams, areas, how to count, how to record, how to handle damaged, obsolete and third-party goods.',
        'Prepare the locations: tidy, labelled, with slow-moving and damaged stock segregated and goods held for customers or suppliers clearly marked.',
        'Prepare count records: pre-numbered sheets or a controlled count session in the system, without on-hand quantities shown to counters where possible.',
        'Plan cut-off: decide how receipts and dispatches are stopped or controlled during the count, and who records the last documents.',
        'Agree with the auditor in advance: date, locations they will attend, and what they will need on the day.'
      ] },
      { h2: 'How is cut-off controlled during the count?' },
      { p: 'Cut-off is where most counts go wrong. Goods physically received but not yet recorded, or recorded but still on the truck, create differences that look like losses or gains and are not. The aim is that the count and the records describe the same moment.' },
      { ul: [
        'Freeze movements during the count where possible; where operations cannot stop, separate goods received or dispatched during the count into a marked area.',
        'Record the number of the last goods received note and the last delivery note before the count starts, and the first ones after it ends.',
        'Confirm that all receipts before the count are recorded in the system before the count, and that none after it are included.',
        'Treat goods in transit explicitly: by the delivery terms, decide which belong in the count and record them separately.',
        'Exclude third-party goods held on your premises, and include your goods held by others, with confirmations where needed.',
        'After the count, the auditor will test documents around the cut-off point against the records; keep the cut-off record with the count file.'
      ] },
      { h2: 'How do test counts work?' },
      { p: 'Test counts run in two directions, and both matter. From the records to the floor, the auditor selects items from the count or inventory listing and finds and counts them, which supports existence. From the floor to the records, the auditor selects items physically present and traces them to the count records, which supports completeness. ISA application material describes both directions as part of testing the accuracy and completeness of count records.' },
      { p: 'Selection is the auditor’s judgement. In practice it is weighted towards high-value items, items with a history of differences, locations with weaker controls and a spread across areas, with some unpredictability. The company should not know in advance which items will be tested, and the count should be equally careful everywhere.' },
      { table: {
        caption: 'Test counts: directions, purpose and common failure points',
        head: ['Direction', 'Supports', 'Common failure point'],
        rows: [
          ['Records to floor', 'Existence', 'Items on the listing that cannot be located, or wrong unit of measure'],
          ['Floor to records', 'Completeness', 'Items present but missing from count sheets, or in an unlisted location'],
          ['Condition', 'Valuation (net realisable value)', 'Damaged or expired goods counted as good stock'],
          ['Cut-off documents', 'Correct period', 'Receipts or deliveries around the count recorded in the wrong period']
        ]
      } },
      { h2: 'How do you close the count in Odoo?' },
      { p: 'In recent versions of Odoo, physical counts are recorded on the Physical Inventory screen of the Inventory app. Odoo’s documentation describes entering quantities in the Counted column, where the count is recorded but not yet applied, reviewing the Difference column, and then applying the adjustment, with a reference or reason, to update on-hand quantities. A count sheet can be printed for teams. Button names and steps differ between versions, so confirm them in the version you run.' },
      { ol: [
        'Make sure all receipts and deliveries up to the cut-off point are validated before counts are entered.',
        'Enter counted quantities by location, and keep the signed count sheets or device logs as evidence.',
        'Review differences above a threshold with a recount before applying; investigate large or unusual differences.',
        'Apply the adjustments with a clear reference to the count, so the accounting entries are traceable.',
        'Reconcile the inventory valuation to the general ledger after the adjustment, and review the valuation entries generated.',
        'If the count was at an interim date, reconcile the roll-forward to year end: receipts, issues and adjustments.'
      ] },
      { p: 'The accounting effect of the adjustment depends on your costing method and valuation settings; [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO vs AVCO]] explains how differences are valued, and [[blog/odoo-20-inventory-valuation-changes/|the inventory valuation changes in Odoo 20]] covers the newer version.' },
      { quote: 'An inventory count is proved on the day it happens. Everything you prepare beforehand decides whether that day produces evidence or adjustments.' },
      { h2: 'What happens to count differences?' },
      { p: 'Differences are expected; unexplained differences are the problem. After the recount, classify each remaining difference: counting error, unit of measure, cut-off, unrecorded receipt or issue, damage or expiry, or unexplained. Record the explanation and approval before applying the adjustment. A pattern of unexplained shortages in one location or product group is a red flag that needs explanation and a control review; it should not be labelled before it has been investigated. Slow-moving and damaged items noted during the count feed the year-end valuation review.' },
      { h2: 'How does the count fit the year-end close?' },
      { p: 'The count is one step in the close, and the timetable must leave room for recounts, investigation and valuation before the books close. The full sequence is in [[blog/year-end-close-checklist-egypt-saudi/|the year-end close checklist for Egypt and Saudi Arabia]], and the entries that follow, including inventory provisions, are in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries that survive the audit]].' },
      { h2: 'Can internal audit attend the count?' },
      { p: 'Yes, and it is useful. Internal audit can review the instructions, observe the count, perform its own test counts and report on control weaknesses to management and the audit committee. The external auditor still performs its own attendance under ISA 501 where inventory is material; internal audit’s work does not replace it. The distinction is in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT does not sign statutory audit opinions. We help companies prepare and run inventory counts: written instructions, cut-off controls, count sessions in Odoo, recounts, reconciliation of the count to the ledger, and internal audit attendance with independent test counts. The SEG platform checks inventory-related controls in Odoo read-only as part of its review, so issues such as negative stock or unreconciled valuation are found before the count.' }
    ],
    faq: [
      { q: 'Does the external auditor have to attend our stock count?', a: 'Where inventory is material, ISA 501 requires the auditor to attend the physical count unless it is impracticable, in which case alternative procedures are performed. The auditor decides how attendance is carried out.' },
      { q: 'Can we count before the year end?', a: 'Yes, many companies count at an interim date. The auditor then performs procedures on the movements between the count date and the year end, so your system records for that period must be complete and reconciled.' },
      { q: 'What is the difference between existence and completeness testing in a count?', a: 'Existence testing selects items from the records and finds them on the floor. Completeness testing selects items on the floor and traces them to the records. A good count supports both.' },
      { q: 'How do we handle goods held for customers in our warehouse?', a: 'Segregate and label them, exclude them from your count, and keep the supporting documents. Likewise, include your own goods held by third parties, with confirmations where needed.' },
      { q: 'Is there a template for the count?', a: 'Yes. A downloadable inventory count template, with instructions, a cut-off record and a test count sheet, is on our templates page at /en/templates/.' }
    ],
    sources: [
      { label: 'FRC, ISA (UK) 501 Audit Evidence: Specific Considerations for Selected Items (updated May 2022)', url: 'https://media.frc.org.uk/documents/ISA_UK_501_-_Updated_May_2022_9TNlFvi.pdf' },
      { label: 'AUASB, ASA 501 Audit Evidence: Specific Considerations for Inventory and Segment Information', url: 'https://standards.auasb.gov.au/node/699' },
      { label: 'ICAEW, Considerations for remote inventory audit testing', url: 'https://icaew.com/technical/audit-and-assurance/audit/quality-control/considerations-for-remote-inventory-audit-testing' },
      { label: 'Odoo, Inventory adjustments (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products.html' }
    ]
  },
  ar: {
    slug: 'inventory-count-audit-program',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر رفوف مستودع مرسومة كأسطر دفتر، على كل رف بطاقة جرد، وخط سماوي يربط آخر إذن استلام وآخر إذن صرف بتاريخ الجرد.' },
    date: '2027-04-13',
    title: 'برنامج مراجعة الجرد الفعلي للمخزون: الحضور والقطع واختبارات العد وفق {lat}ISA 501{/lat}',
    metaTitle: 'برنامج مراجعة جرد المخزون وفق {lat}ISA 501{/lat}',
    dek: 'الجرد الفعلي هو اليوم الذي يُثبت فيه وجود رصيد كبير أو يضيع. هذا هو برنامج المراجعة الذي يقف خلفه: ما يشترطه {lat}ISA 501{/lat} على المراجع، وكيف تخطط للجرد وتنفذه، والقطع، واختبارات العد في الاتجاهين، وكيف تقفل الجرد في {lat}Odoo{/lat}.',
    description: 'برنامج مراجعة جرد المخزون وفق {lat}ISA 501{/lat}: التخطيط والحضور واختبارات العد والقطع وفروق تاريخ الجرد وترحيل نتائج الجرد في {lat}Odoo{/lat}.',
    keywords: [
      'برنامج مراجعة جرد المخزون',
      'حضور الجرد الفعلي معيار 501',
      'إجراءات الجرد الفعلي للمخزون',
      'اختبار القطع في المخزون',
      'اختبارات العد في الجرد',
      'الجرد الفعلي في أودو'
    ],
    about: ['معيار المراجعة {lat}ISA 501{/lat}: أدلة المراجعة، اعتبارات خاصة لبنود مختارة', 'الجرد الفعلي للمخزون', 'القطع في المخزون', 'مخزون {lat}Odoo{/lat}', 'إقفال نهاية السنة'],
    answer: 'حين يكون المخزون جوهريًا، يشترط {lat}ISA 501{/lat} أن يحضر المراجع الجرد الفعلي، ما لم يكن ذلك غير عملي، ليقيّم تعليمات الإدارة ويلاحظ الجرد ويعاين المخزون ويجري اختبارات عد، ثم يتحقق من أن السجلات النهائية تعكس نتائج الجرد. وإن لم يكن الجرد في نهاية السنة، يختبر المراجع الحركة بين تاريخ الجرد ونهاية السنة. ودور الشركة جرد مخطط جيدًا بقطع سليم.',
    takeaways: [
      'يشترط {lat}ISA 501{/lat} حضور الجرد الفعلي حين يكون المخزون جوهريًا، ما لم يكن غير عملي، وعندها تلزم إجراءات بديلة.',
      'الحضور يعني تقييم تعليمات الجرد، وملاحظة تنفيذه، ومعاينة المخزون للتحقق من وجوده وحالته، وإجراء اختبارات عد.',
      'اختبارات العد تسير في اتجاهين: من السجلات إلى الموقع (الوجود) ومن الموقع إلى السجلات (الاكتمال).',
      'القطع هو أكثر ما يُفشل الجرد: سجل آخر مستندات الاستلام والصرف، وأوقف الحركة أو اضبطها أثناء الجرد.',
      'إن اختلف تاريخ الجرد عن نهاية السنة، ينفذ المراجع إجراءات على الحركة بينهما، فيجب أن تكون الحركة في النظام نظيفة.'
    ],
    body: [
      { p: 'في الشركات التجارية وشركات التجزئة والتصنيع، يكون المخزون كثيرًا من أكبر أرصدة قائمة المركز المالي، ويُثبت وجوده في الغالب في يوم واحد: يوم الجرد الفعلي. والجرد السيئ التخطيط، والبضاعة تدخل وتخرج، وأوراق العد غير واضحة، ولا سجل للقطع، يترك المراجع بأدلة قليلة والشركة بتسويات لا تستطيع تفسيرها. يعرض هذا المقال برنامج مراجعة لجرد المخزون، وما يشترطه {lat}ISA 501{/lat}، وكيف تنفذ الجرد وتقفله في {lat}Odoo{/lat}، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'ويتوفر نموذج قابل للتنزيل لجرد المخزون، يتضمن تعليمات الجرد وسجل القطع وورقة اختبارات العد، في صفحة النماذج لدينا على /ar/templates/.' },
      { h2: 'ما الذي يشترطه {lat}ISA 501{/lat} على المراجع؟' },
      { p: 'يحدد معيار {lat}ISA 501{/lat}، «أدلة المراجعة: اعتبارات خاصة لبنود مختارة»، متطلبات المراجع في المخزون. فحين يكون المخزون جوهريًا في القوائم المالية، يحصل المراجع على أدلة كافية ومناسبة عن وجوده وحالته بحضور الجرد الفعلي، ما لم يكن ذلك غير عملي، وبتنفيذ إجراءات على سجلات المخزون النهائية للتحقق من أنها تعكس نتائج الجرد الفعلية بدقة.' },
      { p: 'وللحضور في المعيار أربعة أجزاء: تقييم تعليمات الإدارة وإجراءاتها لتسجيل الجرد وضبطه، وملاحظة تنفيذ هذه الإجراءات، ومعاينة المخزون، وإجراء اختبارات عد. وإن أُجري الجرد في تاريخ غير تاريخ القوائم المالية، ينفذ المراجع أيضًا إجراءات للحصول على أدلة على أن التغيرات في المخزون بين تاريخ الجرد ونهاية السنة مسجلة بشكل سليم. وإن كان الحضور غير عملي، ينفذ المراجع إجراءات بديلة؛ وإن تعذر حضوره لظروف غير متوقعة، يُجري بعض العد أو يلاحظه في تاريخ بديل مع إجراءات على المعاملات الواقعة بينهما.' },
      { table: {
        caption: 'متطلبات {lat}ISA 501{/lat} في المخزون وما يجب أن تقدمه الشركة',
        head: ['متطلب المراجع', 'ما يفعله المراجع', 'ما يجب أن تقدمه الشركة'],
        rows: [
          ['تقييم تعليمات الجرد', 'يقرأ التعليمات المكتوبة ويقيّمها', 'تعليمات جرد مكتوبة تصدر مسبقًا'],
          ['ملاحظة الجرد', 'يراقب الفرق وهي تعد وتسجل وتضبط الأوراق', 'فرق جرد منظمة، وأوراق أو أجهزة عد مضبوطة'],
          ['معاينة المخزون', 'يتحقق من الوجود والحالة ويرصد التالف وبطيء الحركة', 'الوصول إلى كل المواقع، وفصل التالف وبضاعة الغير'],
          ['اختبارات العد', 'يعد بنودًا مختارة ويقارنها بسجلات الجرد', 'بطاقات وعلامات مواقع دقيقة، وموظفون للمساعدة'],
          ['السجلات النهائية تعكس الجرد', 'يتتبع اختبارات العد إلى كشف المخزون النهائي', 'كشف نهائي وتسويات مرحّلة مطابقة للجرد'],
          ['اختلاف تاريخ الجرد عن نهاية السنة', 'يختبر الحركة بين تاريخ الجرد ونهاية السنة', 'حركة نظيفة بالاستلامات والصرف والتسويات']
        ]
      } },
      { h2: 'كيف تخطط الشركة للجرد؟' },
      { p: 'التخطيط يحدد معظم النتيجة. يعدد {lat}ISA 501{/lat} أمورًا ينظر فيها المراجع عند التخطيط للحضور، منها توقيت الجرد، وهل تحتفظ المنشأة بنظام جرد مستمر، والمواقع، وأنشطة الرقابة على الجرد كجمع أوراق العد المستخدمة، وحصر غير المستخدمة، وإجراءات العد وإعادة العد. والشركة التي تعالج كل ذلك في تعليماتها تجعل حضور المراجع قصيرًا ونتيجته موثوقة.' },
      { ol: [
        'حدد التاريخ والنطاق: كل المواقع، بما فيها مستودعات الغير والبضاعة في الطريق، مع قرار بأن يكون الجرد في نهاية السنة أو في تاريخ مرحلي.',
        'أصدر تعليمات مكتوبة: فرق الجرد، والمناطق، وطريقة العد والتسجيل، وكيفية التعامل مع التالف والمتقادم وبضاعة الغير.',
        'جهز المواقع: مرتبة ومعلّمة، مع فصل المخزون بطيء الحركة والتالف، ووضع علامة واضحة على البضاعة المحتفظ بها للعملاء أو الموردين.',
        'جهز سجلات العد: أوراق مرقمة مسبقًا أو جلسة جرد مضبوطة في النظام، دون إظهار الكميات الدفترية للعدادين قدر الإمكان.',
        'خطط للقطع: قرر كيف يُوقف الاستلام والصرف أو يُضبط أثناء الجرد، ومن يسجل آخر المستندات.',
        'اتفق مع المراجع مسبقًا: التاريخ، والمواقع التي سيحضرها، وما سيحتاجه في اليوم.'
      ] },
      { h2: 'كيف يُضبط القطع أثناء الجرد؟' },
      { p: 'القطع هو المكان الذي تفشل فيه معظم عمليات الجرد. فالبضاعة المستلمة فعليًا ولم تُسجل بعد، أو المسجلة وما زالت على الشاحنة، تخلق فروقًا تبدو عجزًا أو زيادة وهي ليست كذلك. والهدف أن يصف الجرد والسجلات اللحظة نفسها.' },
      { ul: [
        'أوقف الحركة أثناء الجرد قدر الإمكان، وحيث لا يمكن إيقاف العمل افصل البضاعة المستلمة أو المصروفة أثناء الجرد في منطقة معلّمة.',
        'سجل رقم آخر إذن استلام وآخر إذن صرف قبل بدء الجرد، وأول رقم بعد انتهائه.',
        'تأكد من تسجيل كل الاستلامات السابقة للجرد في النظام قبله، وعدم إدراج أي استلام لاحق له.',
        'تعامل مع البضاعة في الطريق صراحة: حدد وفق شروط التسليم ما يدخل منها في الجرد وسجله منفصلًا.',
        'استبعد بضاعة الغير الموجودة في مواقعك، وأدرج بضاعتك لدى الغير، مع المصادقات عند الحاجة.',
        'بعد الجرد سيختبر المراجع المستندات حول نقطة القطع مقابل السجلات؛ احتفظ بسجل القطع مع ملف الجرد.'
      ] },
      { h2: 'كيف تعمل اختبارات العد؟' },
      { p: 'تسير اختبارات العد في اتجاهين، وكلاهما مهم. من السجلات إلى الموقع: يختار المراجع بنودًا من كشف الجرد أو المخزون ويجدها ويعدها، وهذا يدعم الوجود. ومن الموقع إلى السجلات: يختار بنودًا موجودة فعليًا ويتتبعها إلى سجلات الجرد، وهذا يدعم الاكتمال. وتصف المواد التطبيقية للمعيار الاتجاهين بوصفهما جزءًا من اختبار دقة سجلات الجرد واكتمالها.' },
      { p: 'والاختيار حكم المراجع. وهو عمليًا يميل إلى البنود عالية القيمة، والبنود التي لها تاريخ من الفروق، والمواقع ذات الضوابط الأضعف، مع توزيع على المناطق وقدر من عدم التوقع. ويجب ألا تعرف الشركة مسبقًا أي البنود ستُختبر، وأن يكون الجرد بالعناية نفسها في كل مكان.' },
      { table: {
        caption: 'اختبارات العد: الاتجاهات والغرض ونقاط الفشل الشائعة',
        head: ['الاتجاه', 'يدعم', 'نقطة الفشل الشائعة'],
        rows: [
          ['من السجلات إلى الموقع', 'الوجود', 'بنود في الكشف لا يُعثر عليها، أو وحدة قياس خاطئة'],
          ['من الموقع إلى السجلات', 'الاكتمال', 'بنود موجودة غير مدرجة في أوراق العد، أو في موقع غير مسجل'],
          ['الحالة', 'التقييم (صافي القيمة البيعية)', 'بضاعة تالفة أو منتهية الصلاحية عُدت سليمة'],
          ['مستندات القطع', 'الفترة الصحيحة', 'استلامات أو تسليمات حول الجرد سُجلت في فترة خاطئة']
        ]
      } },
      { h2: 'كيف تقفل الجرد في {lat}Odoo{/lat}؟' },
      { p: 'في الإصدارات الحديثة من {lat}Odoo{/lat} يُسجل الجرد الفعلي في شاشة الجرد الفعلي {lat}(Physical Inventory){/lat} في تطبيق المخزون. وتصف وثائق {lat}Odoo{/lat} إدخال الكميات في عمود الكمية المعدودة، حيث يُسجل العد دون تطبيقه بعد، ومراجعة عمود الفرق، ثم تطبيق التسوية مع مرجع أو سبب لتحديث الكميات المتاحة. ويمكن طباعة ورقة عد للفرق. وتختلف أسماء الأزرار والخطوات بين الإصدارات، فتأكد منها في إصدارك.' },
      { ol: [
        'تأكد من اعتماد كل الاستلامات والتسليمات حتى نقطة القطع قبل إدخال الكميات المعدودة.',
        'أدخل الكميات المعدودة لكل موقع، واحتفظ بأوراق العد الموقعة أو سجلات الأجهزة دليلًا.',
        'راجع الفروق التي تتجاوز حدًا معينًا بإعادة العد قبل التطبيق، وابحث الفروق الكبيرة أو غير المعتادة.',
        'طبق التسويات بمرجع واضح للجرد، حتى تكون القيود المحاسبية قابلة للتتبع.',
        'طابق تقييم المخزون مع دفتر الأستاذ العام بعد التسوية، وراجع قيود التقييم الناتجة.',
        'إن كان الجرد في تاريخ مرحلي، فطابق الحركة حتى نهاية السنة: الاستلامات والصرف والتسويات.'
      ] },
      { p: 'ويتوقف الأثر المحاسبي للتسوية على طريقة التكلفة وإعدادات التقييم؛ ويشرح مقال [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat}: الوارد أولًا ومتوسط التكلفة]] كيف تُقيّم الفروق، ويغطي مقال [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]] الإصدار الأحدث.' },
      { quote: 'جرد المخزون يُثبت في يوم حدوثه، وكل ما تجهزه قبله يحدد هل ينتج ذلك اليوم أدلة أم تسويات.' },
      { h2: 'ماذا يحدث لفروق الجرد؟' },
      { p: 'الفروق متوقعة، والمشكلة في الفروق غير المفسرة. بعد إعادة العد صنّف كل فرق متبقٍ: خطأ عد، أو وحدة قياس، أو قطع، أو استلام أو صرف غير مسجل، أو تلف أو انتهاء صلاحية، أو غير مفسر. وسجل التفسير والاعتماد قبل تطبيق التسوية. ونمط العجز غير المفسر في موقع أو مجموعة أصناف واحدة مؤشر يحتاج إلى تفسير ومراجعة للضوابط، ولا يصح وصفه بأي حكم قبل التحقيق فيه. والبنود بطيئة الحركة والتالفة المرصودة أثناء الجرد تغذي مراجعة التقييم في نهاية السنة.' },
      { h2: 'كيف يندرج الجرد في إقفال نهاية السنة؟' },
      { p: 'الجرد خطوة من خطوات الإقفال، ويجب أن يترك الجدول الزمني مجالًا لإعادة العد والبحث والتقييم قبل إقفال الدفاتر. والتسلسل الكامل في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال نهاية السنة لمصر والسعودية]]، والقيود التالية، ومنها مخصصات المخزون، في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة الجاهزة للمراجعة]].' },
      { h2: 'هل تحضر المراجعة الداخلية الجرد؟' },
      { p: 'نعم، وهذا مفيد. تستطيع المراجعة الداخلية مراجعة التعليمات وملاحظة الجرد وإجراء اختبارات عد خاصة بها ورفع تقرير بنقاط ضعف الضوابط إلى الإدارة ولجنة المراجعة. ويظل المراجع الخارجي ينفذ حضوره الخاص وفق {lat}ISA 501{/lat} حين يكون المخزون جوهريًا، ولا يحل عمل المراجعة الداخلية محله. والفرق مشروح في [[blog/internal-audit-vs-external-audit/|المراجعة الداخلية والمراجعة الخارجية]].' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'لا توقع {lat}MFT{/lat} تقارير المراجعة القانونية. نساعد الشركات على تجهيز الجرد وتنفيذه: تعليمات مكتوبة، وضوابط القطع، وجلسات الجرد في {lat}Odoo{/lat}، وإعادة العد، ومطابقة الجرد مع الدفاتر، وحضور المراجعة الداخلية مع اختبارات عد مستقلة. وتفحص منصة {lat}SEG{/lat} ضوابط المخزون في {lat}Odoo{/lat} للقراءة فقط ضمن مراجعتها، فتُكتشف مشكلات مثل المخزون السالب أو التقييم غير المطابق قبل الجرد.' }
    ],
    faq: [
      { q: 'هل يجب أن يحضر المراجع الخارجي جرد مخزوننا؟', a: 'حين يكون المخزون جوهريًا، يشترط {lat}ISA 501{/lat} أن يحضر المراجع الجرد الفعلي ما لم يكن ذلك غير عملي، وعندها تُنفذ إجراءات بديلة. والمراجع هو من يقرر كيفية الحضور.' },
      { q: 'هل يمكن الجرد قبل نهاية السنة؟', a: 'نعم، كثير من الشركات تجرد في تاريخ مرحلي. وعندها ينفذ المراجع إجراءات على الحركة بين تاريخ الجرد ونهاية السنة، فيجب أن تكون سجلات النظام عن تلك الفترة كاملة ومطابقة.' },
      { q: 'ما الفرق بين اختبار الوجود واختبار الاكتمال في الجرد؟', a: 'اختبار الوجود يختار بنودًا من السجلات ويجدها في الموقع، واختبار الاكتمال يختار بنودًا من الموقع ويتتبعها إلى السجلات. والجرد الجيد يدعم الاثنين.' },
      { q: 'كيف نتعامل مع بضاعة العملاء المحتفظ بها في مستودعنا؟', a: 'افصلها وعلّمها واستبعدها من جردك، واحتفظ بالمستندات المؤيدة. وبالمثل أدرج بضاعتك المحتفظ بها لدى الغير، مع المصادقات عند الحاجة.' },
      { q: 'هل يوجد نموذج للجرد؟', a: 'نعم. يتوفر نموذج قابل للتنزيل لجرد المخزون، يتضمن التعليمات وسجل القطع وورقة اختبارات العد، في صفحة النماذج لدينا على /ar/templates/.' }
    ],
    sources: [
      { label: '{lat}FRC{/lat}، معيار {lat}ISA (UK) 501{/lat} أدلة المراجعة: اعتبارات خاصة لبنود مختارة (تحديث مايو {lat}2022{/lat})', url: 'https://media.frc.org.uk/documents/ISA_UK_501_-_Updated_May_2022_9TNlFvi.pdf' },
      { label: '{lat}AUASB{/lat}، معيار {lat}ASA 501{/lat} أدلة المراجعة: اعتبارات خاصة للمخزون ومعلومات القطاعات', url: 'https://standards.auasb.gov.au/node/699' },
      { label: '{lat}ICAEW{/lat}، اعتبارات اختبار المخزون عن بُعد', url: 'https://icaew.com/technical/audit-and-assurance/audit/quality-control/considerations-for-remote-inventory-audit-testing' },
      { label: '{lat}Odoo{/lat}، تسويات المخزون (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products.html' }
    ]
  }
};
