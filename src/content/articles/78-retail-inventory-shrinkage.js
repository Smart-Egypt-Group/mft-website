// 78. Inventory shrinkage in retail: causes, measurement, controls and accounting, with Odoo
module.exports = {
  en: {
    slug: 'retail-inventory-shrinkage',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: shelves of goods flow through a glowing white core onto a white ledger page where the book quantity and the counted quantity stand side by side, with the small gap between them highlighted in cyan and traced back along receiving, shelf and till paths.' },
    date: '2026-12-09',
    title: 'Inventory shrinkage in retail: causes, how to measure it, controls and accounting',
    metaTitle: 'Retail Inventory Shrinkage: Causes, Controls, Accounting',
    dek: 'Shrinkage is the difference between the stock your system says you have and the stock on the shelf. In retail it is rarely one problem: it is receiving errors, damage, expiry, process mistakes and theft mixed together. Here is how to measure it, find where it comes from, control it and account for it, with Odoo.',
    description: 'Inventory shrinkage in retail: causes, how to calculate the shrink rate, controls by store and SKU, IAS 2 accounting for stock losses and Odoo adjustments.',
    keywords: [
      'retail inventory shrinkage',
      'how to calculate shrinkage rate',
      'causes of inventory shrinkage',
      'how to reduce shrinkage in retail',
      'accounting for inventory losses IAS 2',
      'stock shortage in supermarkets',
      'Odoo inventory adjustment shrinkage'
    ],
    about: ['Inventory shrinkage', 'Retail inventory control', 'IAS 2 Inventories', 'Cycle counting', 'Odoo Inventory and Point of Sale'],
    answer: 'Retail inventory shrinkage is the loss of stock between what the records show and what is physically present, caused by receiving errors, damage and expiry, process and pricing mistakes, and theft. Measure it as the book-to-physical difference at cost divided by sales for the same period, by store and category. Under IAS 2, inventory losses are expensed in the period they occur.',
    takeaways: [
      'Shrinkage is a symptom with several causes; rule out receiving, recording and process errors and unrecorded damage before considering theft.',
      'Measure the shrink rate consistently: book inventory minus physical inventory, at cost, divided by sales for the period, by store and category.',
      'Cycle counts of high-risk items, controlled receiving and monitored adjustments matter more than a once-a-year full count.',
      'IAS 2 requires all losses of inventories to be recognised as an expense in the period the loss occurs; shrink found at the count belongs to that period.',
      'A pattern of unexplained shortages is a red flag that needs explanation and a control review, not a conclusion.'
    ],
    body: [
      { p: 'Every retailer has shrinkage. Supermarkets, pharmacies, fashion stores and restaurants all lose some stock between the delivery bay and the till, and a margin that looks healthy on the system can disappear at the year-end count. The difficulty is that shrinkage is a single number hiding several different problems, each with a different owner and a different fix. This guide explains how to measure shrinkage, split it into causes, design controls that reduce it, and account for it correctly, as of 9 December 2026.' },
      { h2: 'What is retail inventory shrinkage?' },
      { p: 'Inventory shrinkage is the difference between the inventory recorded in the books and the inventory physically present, when the physical quantity is lower. It is usually discovered at a physical count or a cycle count, when counted quantities are compared with system quantities and the differences are posted as adjustments.' },
      { p: 'Not every negative difference is a real loss. A receipt recorded twice, a sale scanned under the wrong item or a unit of measure error all create apparent shrinkage in one item and an apparent gain in another. That is why shrinkage is analysed net and gross: the net number shows the financial effect, while gross gains and losses show how accurate the records are.' },
      { h2: 'What causes inventory shrinkage?' },
      { table: {
        caption: 'Main causes of shrinkage, where they show and who owns them',
        head: ['Cause', 'Typical evidence', 'Owner'],
        rows: [
          ['Receiving errors', 'Short deliveries accepted as full, receipts posted without counting, supplier credit notes not raised', 'Receiving and purchasing'],
          ['Damage, expiry and waste', 'Damaged or expired goods discarded without a write-off record', 'Store operations'],
          ['Process and pricing errors', 'Wrong item scanned, wrong unit of measure, transfers between branches not received', 'Store operations and IT'],
          ['Returns and refunds', 'Refunds without returned goods, returned goods not restocked or written off', 'Store management and finance'],
          ['External theft', 'Losses concentrated in small, high-value items near exits', 'Loss prevention'],
          ['Internal misconduct', 'Voids, refunds or discounts concentrated on one cashier or shift; adjustments by the same user who counts', 'Management and internal audit']
        ]
      } },
      { p: 'The order matters. Before treating a shortage as theft, rule out receiving, recording and process causes, because they are common and fixable. Where the pattern still points to a person or a shift, treat it as a red flag that needs explanation, gather evidence and involve management; do not label it before it has been investigated.' },
      { h2: 'How do you calculate the shrinkage rate?' },
      { p: 'The most common measure is shrink as a percentage of sales: (book inventory at cost minus physical inventory at cost) divided by net sales for the same period. Some retailers measure at retail value instead of cost, and some divide by cost of sales. Any of these works if it is used consistently, with the same basis across stores and periods.' },
      { table: {
        caption: 'Shrink calculation for one store and one quarter (hypothetical figures, in currency units)',
        head: ['Line', 'Amount'],
        rows: [
          ['Book inventory at cost before the count', '820,000'],
          ['Physical inventory at cost after the count', '803,600'],
          ['Net shrinkage at cost', '16,400'],
          ['Net sales for the quarter', '1,640,000'],
          ['Shrink rate (net shrinkage divided by net sales)', '1.0%']
        ]
      } },
      { p: 'A store-level rate is a starting point, not an answer. Break it down by category and by item, and compare it with the same store in previous periods and with similar stores. A category whose shrink jumps after a change of supplier, layout or staff tells you where to look. Do not compare your rate with published industry averages unless you know the source, the method and the year; definitions differ widely.' },
      { h2: 'How can retailers reduce shrinkage?' },
      { p: 'The controls that work are the ones that make losses visible quickly and identify an owner. A full count once a year shows the total loss months after it happened; frequent cycle counts on the right items show it within days.' },
      { ul: [
        'Receiving: count against the purchase order at the door, record shortages before signing, and match receipts to bills. Our guide to [[blog/three-way-match-purchase-controls/|the three-way match]] covers the purchasing side.',
        'Cycle counts: count high-value, high-shrink and fast-moving items weekly or monthly, by people who did not receive or sell them, with blind counts where possible.',
        'Damage and expiry: record every write-off with a reason and approval, keep a waste log and review it against sales.',
        'Transfers: require the receiving branch to confirm transfers, and review transfers sent but not received.',
        'Till controls: monitor voids, refunds, discounts and no-sale openings by cashier and shift; the cash side is covered in [[blog/retail-cash-controls-branches/|cash and branch controls in retail]].',
        'Adjustments: restrict who can post inventory adjustments, require a reason code, and review adjustments above a threshold.',
        'Physical security: secure high-risk items, control staff entrances and stock rooms, and align camera coverage with the items that lose most.'
      ] },
      { h2: 'How is shrinkage accounted for?' },
      { p: 'IAS 2 Inventories requires the amount of any write-down of inventories to net realisable value and all losses of inventories to be recognised as an expense in the period the write-down or loss occurs. Shrinkage found at a count is therefore an expense of the period in which the count is made, unless it can be traced to an earlier period, in which case the books of that earlier period may be affected. Egyptian Accounting Standard No. 2 is based on IAS 2.' },
      { ul: [
        'Normal, recurring shrink is usually presented within cost of sales, so that gross margin reflects the real cost of selling.',
        'Abnormal losses, such as a fire, a flood or a major theft, are often disclosed separately; IAS 2 also excludes abnormal amounts of wasted materials from inventory cost.',
        'Between counts, some retailers accrue an estimated shrink provision based on historical rates, so that monthly margins are not overstated until the count. The estimate must be reviewed against actual count results.',
        'Insurance recoveries are recognised separately and only when recovery is virtually certain under the relevant standard; they do not reduce the recorded loss in advance.'
      ] },
      { p: 'Retailers that measure cost using the retail method, which IAS 2 permits for large numbers of rapidly changing items with similar margins where other methods are impracticable, should make sure the margin percentage is reviewed regularly, since an out-of-date percentage distorts both inventory value and the shrink figure.' },
      { p: 'Tax treatment needs evidence. Tax authorities in Egypt and Saudi Arabia may ask how inventory losses were determined, approved and documented. Keep count sheets, write-off approvals and investigation notes for each significant adjustment; our guide to [[blog/egypt-tax-inspection-readiness/|tax inspection readiness in Egypt]] explains the file an inspector expects.' },
      { quote: 'A shrink rate is not a cost of doing business until you know what is in it, and part of it is often a records problem, not a stock problem.' },
      { h2: 'How do you track shrinkage in Odoo?' },
      { p: 'In recent versions of Odoo, physical and cycle counts are recorded on the Physical Inventory screen of the Inventory app: counted quantities are entered, differences reviewed and adjustments applied with a reference. Scrap orders record damaged or expired goods separately from count differences. Point of Sale sessions post sales to inventory, so mis-scans and returns flow into stock quantities. Screen names differ between versions.' },
      { ol: [
        'Set up reason codes or separate locations for scrap, damage and expiry, so they are not mixed with unexplained count differences.',
        'Schedule cycle counts by product category and location, prioritising high-value and high-shrink items.',
        'Restrict inventory adjustment rights, and separate the person who counts from the person who applies the adjustment.',
        'Report adjustments monthly by store, category, item and user, and investigate the largest and most frequent.',
        'Reconcile inventory valuation to the general ledger after each count.',
        'Review POS refunds and returns against restocking and scrap records.'
      ] },
      { p: 'The Academy explains what point-of-sale data reveals in [[blog/academy-pos-sales/|the point of sale report]], valuation choices are in [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO vs AVCO]], and the year-end count itself in [[blog/inventory-count-audit-program/|the inventory count audit program]].' },
      { h2: 'What should management see every month?' },
      { ul: [
        'Shrink rate by store and category, against the previous periods and similar stores.',
        'Top items by shrink value and by frequency of adjustments.',
        'Write-offs for damage and expiry, with reasons.',
        'Adjustments by user, with any user who both counts and adjusts flagged.',
        'Open items: transfers not received, receipts without bills, refunds without restocking.'
      ] },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT designs inventory and point-of-sale controls in Odoo for retail chains, sets up cycle counting and reason codes, builds the shrink report and reconciles inventory to the ledger. Internal audit can attend counts, test receiving, adjustments and refunds, and report control weaknesses to management. The SEG platform reviews inventory and point-of-sale controls in Odoo read-only, such as sessions not closed the same day or inventory not valued automatically. MFT does not sign statutory audit opinions, and it does not conclude on fraud; findings are reported as red flags for management to investigate.' }
    ],
    faq: [
      { q: 'What is a normal shrinkage rate in retail?', a: 'There is no single normal rate; it depends on the format, the categories and how shrink is measured. Track your own rate consistently by store and category, and compare with your own history and similar stores rather than unsourced averages.' },
      { q: 'Is all shrinkage caused by theft?', a: 'No. Receiving errors, unrecorded damage and expiry, wrong scans, unit of measure errors and unreceived transfers all create shrinkage. Rule these out before treating a shortage as theft.' },
      { q: 'How should inventory shortages be recorded in the accounts?', a: 'IAS 2 requires all losses of inventories to be recognised as an expense in the period the loss occurs. Normal shrink is usually included in cost of sales; abnormal losses are often shown separately.' },
      { q: 'How often should a retailer count stock?', a: 'A full count at least annually, supported by cycle counts during the year. High-value and high-shrink items are often counted weekly or monthly.' },
      { q: 'Can we accrue shrinkage between counts?', a: 'Many retailers accrue an estimated shrink provision based on historical rates so monthly margins are not overstated. Review the estimate against each count and adjust it.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 2 Inventories (standard page and summary)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, IAS 2 Inventories, full text (2026 issued standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: 'Odoo, Inventory adjustments (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products.html' },
      { label: 'Odoo, Point of Sale (Odoo 18.0 documentation)', url: 'https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale.html' }
    ]
  },
  ar: {
    slug: 'retail-inventory-shrinkage',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: رفوف بضائع تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء يقف فيها الرصيد الدفتري والرصيد المعدود جنبًا إلى جنب، والفجوة الصغيرة بينهما مظللة باللون السماوي ومتتبعة عبر مسارات الاستلام والرف والكاشير.' },
    date: '2026-12-09',
    title: 'عجز المخزون في متاجر التجزئة: الأسباب وطريقة القياس والضوابط والمعالجة المحاسبية',
    metaTitle: 'عجز المخزون في التجزئة: الأسباب والضوابط والمعالجة',
    dek: 'عجز المخزون هو الفرق بين ما يقول النظام إنه لديك وما على الرف فعلًا. وفي التجزئة نادرًا ما يكون مشكلة واحدة: أخطاء استلام وتلف وانتهاء صلاحية وأخطاء إجرائية وسرقة مختلطة معًا. هنا كيف تقيسه، وتعرف مصدره، وتضبطه، وتعالجه محاسبيًا، مع {lat}Odoo{/lat}.',
    description: 'عجز المخزون في متاجر التجزئة: الأسباب، وحساب نسبة الفاقد، والضوابط حسب الفرع والصنف، والمعالجة المحاسبية لخسائر المخزون وفق المعيار، وتسويات {lat}Odoo{/lat}.',
    keywords: [
      'عجز المخزون في التجزئة',
      'فاقد المخزون',
      'حساب نسبة عجز المخزون',
      'أسباب عجز المخزون',
      'كيفية الحد من الفاقد في السوبر ماركت',
      'المعالجة المحاسبية لعجز المخزون',
      'تسوية الجرد في أودو'
    ],
    about: ['عجز المخزون', 'الرقابة على مخزون التجزئة', 'معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'الجرد الدوري', 'مخزون ونقاط بيع {lat}Odoo{/lat}'],
    answer: 'عجز المخزون في التجزئة هو نقص المخزون الفعلي عما تظهره السجلات، وأسبابه أخطاء الاستلام والتلف وانتهاء الصلاحية وأخطاء الإجراءات والتسعير والسرقة. ويُقاس بالفرق بين الرصيد الدفتري والفعلي بالتكلفة مقسومًا على مبيعات الفترة نفسها، لكل فرع وفئة. ووفق معيار المخزون تُعترف خسائر المخزون مصروفًا في الفترة التي تحدث فيها.',
    takeaways: [
      'العجز عَرَض له أسباب متعددة؛ استبعد أخطاء الاستلام والتسجيل والإجراءات والتلف غير المسجل قبل التفكير في السرقة.',
      'قِس نسبة العجز بطريقة ثابتة: الرصيد الدفتري ناقص الفعلي بالتكلفة، مقسومًا على مبيعات الفترة، لكل فرع وفئة.',
      'الجرد الدوري للأصناف عالية المخاطر والاستلام المضبوط ومراقبة التسويات أهم من جرد شامل مرة في السنة.',
      'يشترط {lat}IAS 2{/lat} الاعتراف بكل خسائر المخزون مصروفًا في الفترة التي تقع فيها، فالعجز المكتشف في الجرد يخص تلك الفترة.',
      'نمط العجز غير المفسر مؤشر يحتاج إلى تفسير ومراجعة للضوابط، لا إلى حكم مسبق.'
    ],
    body: [
      { p: 'كل متجر تجزئة لديه عجز في المخزون. السوبر ماركت والصيدليات ومتاجر الملابس والمطاعم كلها تفقد جزءًا من البضاعة بين رصيف الاستلام والكاشير، وقد يختفي هامش يبدو جيدًا في النظام عند جرد نهاية السنة. والصعوبة أن العجز رقم واحد يخفي مشكلات مختلفة، لكل منها مسؤول وعلاج مختلف. يشرح هذا الدليل كيف تقيس العجز، وتقسمه حسب أسبابه، وتصمم ضوابط تقلله، وتعالجه محاسبيًا بشكل صحيح، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما هو عجز المخزون في التجزئة؟' },
      { p: 'عجز المخزون هو الفرق بين المخزون المسجل في الدفاتر والمخزون الموجود فعليًا حين تكون الكمية الفعلية أقل. ويُكتشف عادة في الجرد الفعلي أو الجرد الدوري، حين تُقارن الكميات المعدودة بكميات النظام وتُرحّل الفروق تسويات.' },
      { p: 'وليس كل فرق سالب خسارة حقيقية. فالاستلام المسجل مرتين، أو البيع الممسوح على صنف خاطئ، أو خطأ وحدة القياس، كلها تخلق عجزًا ظاهريًا في صنف وزيادة ظاهرية في آخر. ولهذا يُحلل العجز بالصافي وبالإجمالي: الصافي يُظهر الأثر المالي، والإجمالي (الزيادات والعجوزات كلٌّ على حدة) يُظهر دقة السجلات.' },
      { h2: 'ما أسباب عجز المخزون؟' },
      { table: {
        caption: 'الأسباب الرئيسية للعجز وأين تظهر ومن المسؤول عنها',
        head: ['السبب', 'الدليل المعتاد', 'المسؤول'],
        rows: [
          ['أخطاء الاستلام', 'قبول توريد ناقص على أنه كامل، أو ترحيل الاستلام دون عد، أو عدم طلب إشعار دائن من المورد', 'الاستلام والمشتريات'],
          ['التلف وانتهاء الصلاحية والهدر', 'إعدام بضاعة تالفة أو منتهية دون سجل شطب', 'تشغيل الفروع'],
          ['أخطاء الإجراءات والتسعير', 'مسح صنف خاطئ، أو وحدة قياس خاطئة، أو تحويلات بين الفروع لم تُستلم', 'تشغيل الفروع وتقنية المعلومات'],
          ['المرتجعات والاستردادات', 'استرداد دون إرجاع البضاعة، أو بضاعة مرتجعة لم تُعد للرف ولم تُشطب', 'إدارة الفروع والمالية'],
          ['السرقة الخارجية', 'خسائر مركزة في أصناف صغيرة عالية القيمة قرب المخارج', 'منع الفاقد'],
          ['المخالفات الداخلية', 'إلغاءات أو استردادات أو خصومات مركزة على كاشير أو وردية، أو تسويات من المستخدم نفسه الذي يجرد', 'الإدارة والمراجعة الداخلية']
        ]
      } },
      { p: 'والترتيب مهم. قبل معاملة العجز على أنه سرقة، استبعد أسباب الاستلام والتسجيل والإجراءات، لأنها شائعة وقابلة للعلاج. وحين يظل النمط يشير إلى شخص أو وردية، فعامله مؤشرًا يحتاج إلى تفسير، واجمع الأدلة وأشرك الإدارة، ولا تصفه بأي حكم قبل التحقيق.' },
      { h2: 'كيف تحسب نسبة عجز المخزون؟' },
      { p: 'المقياس الأشيع هو العجز نسبةً إلى المبيعات: (الرصيد الدفتري بالتكلفة ناقص الرصيد الفعلي بالتكلفة) مقسومًا على صافي مبيعات الفترة نفسها. وبعض المتاجر تقيس بسعر البيع بدل التكلفة، وبعضها يقسم على تكلفة المبيعات. وكل ذلك صالح إن استُخدم بثبات وبالأساس نفسه بين الفروع والفترات.' },
      { table: {
        caption: 'حساب العجز لفرع واحد وربع سنة (أرقام افتراضية بوحدات نقدية)',
        head: ['البند', 'المبلغ'],
        rows: [
          ['الرصيد الدفتري بالتكلفة قبل الجرد', '{lat}820,000{/lat}'],
          ['الرصيد الفعلي بالتكلفة بعد الجرد', '{lat}803,600{/lat}'],
          ['صافي العجز بالتكلفة', '{lat}16,400{/lat}'],
          ['صافي مبيعات الربع', '{lat}1,640,000{/lat}'],
          ['نسبة العجز (صافي العجز ÷ صافي المبيعات)', '{lat}1.0%{/lat}']
        ]
      } },
      { p: 'ونسبة الفرع نقطة بداية لا إجابة. قسّمها حسب الفئة والصنف، وقارنها بالفرع نفسه في الفترات السابقة وبالفروع المشابهة. فالفئة التي يقفز عجزها بعد تغيير مورد أو ترتيب أو موظفين تخبرك أين تبحث. ولا تقارن نسبتك بمتوسطات منشورة ما لم تعرف المصدر والطريقة والسنة، فالتعريفات تختلف كثيرًا.' },
      { h2: 'كيف تحد متاجر التجزئة من الفاقد؟' },
      { p: 'الضوابط الفعالة هي التي تُظهر الخسارة بسرعة وتحدد مسؤولًا عنها. فالجرد الشامل مرة في السنة يُظهر إجمالي الخسارة بعد شهور من وقوعها، والجرد الدوري المتكرر للأصناف المناسبة يُظهرها خلال أيام.' },
      { ul: [
        'الاستلام: عُدّ مقابل أمر الشراء عند الباب، وسجل النقص قبل التوقيع، وطابق الاستلام مع الفاتورة. ويغطي دليلنا عن [[blog/three-way-match-purchase-controls/|المطابقة الثلاثية]] جانب المشتريات.',
        'الجرد الدوري: اجرد الأصناف عالية القيمة وعالية العجز وسريعة الحركة أسبوعيًا أو شهريًا، بأشخاص لم يستلموها ولم يبيعوها، وبالعد الأعمى قدر الإمكان.',
        'التلف وانتهاء الصلاحية: سجل كل شطب بسبب واعتماد، واحتفظ بسجل للهدر وراجعه مقابل المبيعات.',
        'التحويلات: اشترط تأكيد الفرع المستلم، وراجع التحويلات المرسلة غير المستلمة.',
        'ضوابط الكاشير: راقب الإلغاءات والاستردادات والخصومات وفتح الدرج دون بيع لكل كاشير ووردية؛ والجانب النقدي في [[blog/retail-cash-controls-branches/|الرقابة على النقدية في فروع التجزئة]].',
        'التسويات: قيّد من يحق له ترحيل تسويات المخزون، واشترط رمز سبب، وراجع التسويات فوق حد معين.',
        'الأمن المادي: أمّن الأصناف عالية المخاطر، واضبط مداخل الموظفين والمخازن، ووجّه الكاميرات إلى الأصناف الأكثر فقدًا.'
      ] },
      { h2: 'ما المعالجة المحاسبية لعجز المخزون؟' },
      { p: 'يشترط معيار المحاسبة الدولي {lat}IAS 2{/lat} «المخزون» الاعتراف بمبلغ أي تخفيض للمخزون إلى صافي القيمة القابلة للتحقق وبكل خسائر المخزون مصروفًا في الفترة التي يقع فيها التخفيض أو الخسارة. فالعجز المكتشف في الجرد مصروف للفترة التي أُجري فيها الجرد، ما لم يمكن ربطه بفترة سابقة فقد يتأثر عندها حساب تلك الفترة. ومعيار المحاسبة المصري رقم {lat}2{/lat} مبني على {lat}IAS 2{/lat}.' },
      { ul: [
        'العجز العادي المتكرر يُعرض عادة ضمن تكلفة المبيعات، ليعكس مجمل الربح التكلفة الحقيقية للبيع.',
        'الخسائر غير العادية، كحريق أو غرق أو سرقة كبيرة، كثيرًا ما يُفصح عنها منفصلة؛ كما يستبعد المعيار المبالغ غير العادية من المواد المهدرة من تكلفة المخزون.',
        'بين عمليات الجرد، يكوّن بعض المتاجر مخصصًا تقديريًا للعجز على أساس النسب التاريخية، حتى لا تتضخم الهوامش الشهرية حتى الجرد، مع مراجعة التقدير مقابل نتائج الجرد الفعلية.',
        'تعويضات التأمين تُعترف منفصلة وفقط حين يصبح التعويض شبه مؤكد وفق المعيار المنطبق، ولا تخفض الخسارة المسجلة مسبقًا.'
      ] },
      { p: 'والمتاجر التي تقيس التكلفة بطريقة سعر التجزئة، التي يسمح بها المعيار لأعداد كبيرة من الأصناف سريعة التغير ذات الهوامش المتقاربة حين يتعذر استخدام طرق أخرى، عليها مراجعة نسبة الهامش بانتظام، لأن النسبة القديمة تشوه قيمة المخزون ورقم العجز معًا.' },
      { p: 'والمعالجة الضريبية تحتاج إلى أدلة. فقد تسأل مصلحة الضرائب المصرية وهيئة الزكاة والضريبة والجمارك عن طريقة تحديد خسائر المخزون واعتمادها وتوثيقها. احتفظ بأوراق الجرد واعتمادات الشطب ومذكرات البحث لكل تسوية مهمة؛ ويشرح دليلنا عن [[blog/egypt-tax-inspection-readiness/|الاستعداد للفحص الضريبي في مصر]] الملف الذي يتوقعه المأمور.' },
      { quote: 'نسبة العجز ليست تكلفة طبيعية للنشاط حتى تعرف ما بداخلها، وكثيرًا ما يكون جزء منها مشكلة سجلات لا مشكلة بضاعة.' },
      { h2: 'كيف تتابع عجز المخزون في {lat}Odoo{/lat}؟' },
      { p: 'في الإصدارات الحديثة من {lat}Odoo{/lat} يُسجل الجرد الفعلي والدوري في شاشة الجرد الفعلي في تطبيق المخزون: تُدخل الكميات المعدودة وتُراجع الفروق وتُطبق التسويات بمرجع. وتسجل أوامر الإتلاف البضاعة التالفة أو المنتهية منفصلة عن فروق الجرد. وترحّل جلسات نقاط البيع المبيعات إلى المخزون، فتنتقل أخطاء المسح والمرتجعات إلى الكميات. وتختلف أسماء الشاشات بين الإصدارات.' },
      { ol: [
        'أنشئ رموز أسباب أو مواقع مستقلة للإتلاف والتلف وانتهاء الصلاحية، حتى لا تختلط بفروق الجرد غير المفسرة.',
        'جدول الجرد الدوري حسب فئة المنتج والموقع، مع أولوية الأصناف عالية القيمة وعالية العجز.',
        'قيّد صلاحيات تسوية المخزون، وافصل بين من يجرد ومن يطبق التسوية.',
        'أصدر تقريرًا شهريًا بالتسويات حسب الفرع والفئة والصنف والمستخدم، وابحث الأكبر والأكثر تكرارًا.',
        'طابق تقييم المخزون مع دفتر الأستاذ العام بعد كل جرد.',
        'راجع استردادات ومرتجعات نقاط البيع مقابل سجلات الإعادة للرف والإتلاف.'
      ] },
      { p: 'وتشرح الأكاديمية ما تكشفه بيانات نقاط البيع في [[blog/academy-pos-sales/|تقرير نقاط البيع]]، وخيارات التقييم في [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat}: الوارد أولًا ومتوسط التكلفة]]، وجرد نهاية السنة في [[blog/inventory-count-audit-program/|برنامج مراجعة الجرد الفعلي للمخزون]].' },
      { h2: 'ماذا ترى الإدارة كل شهر؟' },
      { ul: [
        'نسبة العجز حسب الفرع والفئة، مقارنة بالفترات السابقة والفروع المشابهة.',
        'أعلى الأصناف عجزًا بالقيمة وبتكرار التسويات.',
        'الشطب بسبب التلف وانتهاء الصلاحية مع الأسباب.',
        'التسويات حسب المستخدم، مع إبراز أي مستخدم يجرد ويسوّي معًا.',
        'البنود المعلقة: تحويلات لم تُستلم، واستلامات دون فواتير، واستردادات دون إعادة للرف.'
      ] },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تصمم {lat}MFT{/lat} ضوابط المخزون ونقاط البيع في {lat}Odoo{/lat} لسلاسل التجزئة، وتُعد الجرد الدوري ورموز الأسباب، وتبني تقرير العجز، وتطابق المخزون مع الدفاتر. ويمكن للمراجعة الداخلية حضور الجرد واختبار الاستلام والتسويات والاستردادات ورفع نقاط ضعف الضوابط إلى الإدارة. وتراجع منصة {lat}SEG{/lat} ضوابط المخزون ونقاط البيع في {lat}Odoo{/lat} للقراءة فقط، مثل الجلسات غير المقفلة في اليوم نفسه أو المخزون غير المقيم آليًا. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية، ولا تصدر أحكامًا بالاحتيال؛ فالنتائج تُرفع مؤشرات تبحثها الإدارة.' }
    ],
    faq: [
      { q: 'ما نسبة العجز الطبيعية في التجزئة؟', a: 'لا توجد نسبة طبيعية واحدة، فهي تتوقف على نوع المتجر والفئات وطريقة القياس. تابع نسبتك بثبات حسب الفرع والفئة، وقارنها بتاريخك وبالفروع المشابهة لا بمتوسطات مجهولة المصدر.' },
      { q: 'هل كل عجز المخزون سببه السرقة؟', a: 'لا. أخطاء الاستلام والتلف وانتهاء الصلاحية غير المسجلين والمسح الخاطئ وأخطاء وحدات القياس والتحويلات غير المستلمة كلها تخلق عجزًا. استبعدها قبل معاملة العجز على أنه سرقة.' },
      { q: 'كيف يُسجل عجز المخزون في الحسابات؟', a: 'يشترط {lat}IAS 2{/lat} الاعتراف بكل خسائر المخزون مصروفًا في الفترة التي تقع فيها. ويُدرج العجز العادي عادة في تكلفة المبيعات، وكثيرًا ما تُعرض الخسائر غير العادية منفصلة.' },
      { q: 'كم مرة يجرد متجر التجزئة مخزونه؟', a: 'جرد شامل مرة في السنة على الأقل، مدعوم بجرد دوري خلالها. وكثيرًا ما تُجرد الأصناف عالية القيمة وعالية العجز أسبوعيًا أو شهريًا.' },
      { q: 'هل يجوز تكوين مخصص للعجز بين عمليات الجرد؟', a: 'يكوّن كثير من المتاجر مخصصًا تقديريًا على أساس النسب التاريخية حتى لا تتضخم الهوامش الشهرية. راجع التقدير مقابل كل جرد وعدّله.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون (صفحة المعيار والملخص)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، النص الكامل لمعيار {lat}IAS 2{/lat} (إصدار المعايير {lat}2026{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: '{lat}Odoo{/lat}، تسويات المخزون (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/inventory_management/count_products.html' },
      { label: '{lat}Odoo{/lat}، نقاط البيع (وثائق الإصدار {lat}18.0{/lat})', url: 'https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale.html' }
    ]
  }
};
