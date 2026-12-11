// 76. Manufacturing overhead allocation and work in progress: absorption costing, activity-based costing, WIP valuation and IAS 2 / EAS 2 conversion costs
module.exports = {
  en: {
    slug: 'manufacturing-overhead-allocation',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a master-data table with two duplicate records merging into one and a missing field, the cleaned record highlighted in cyan.' },
    date: '2026-02-28',
    updated: '2026-12-09',
    title: 'Manufacturing overhead allocation and work in progress: absorption, ABC and IAS 2',
    metaTitle: 'Manufacturing Overhead Allocation and WIP Valuation',
    dek: 'Two factories with the same costs can report different margins and inventory values because they allocate overhead differently. Here is how overhead allocation works under IAS 2 and EAS 2, absorption and activity-based costing, how to value work in progress, and how to keep WIP reconciled in Odoo.',
    description: 'Manufacturing overhead allocation and WIP valuation: IAS 2 and EAS 2 conversion costs, normal capacity, absorption vs activity-based costing, and Odoo WIP.',
    keywords: [
      'manufacturing overhead allocation',
      'overhead absorption rate normal capacity',
      'work in progress valuation',
      'IAS 2 conversion costs',
      'activity-based costing vs absorption costing',
      'equivalent units work in progress',
      'unabsorbed overhead IAS 2'
    ],
    about: ['IAS 2 Inventories', 'Egyptian Accounting Standard No. 2 Inventories', 'Absorption costing', 'Activity-based costing', 'Work in progress', 'Odoo Manufacturing'],
    answer: 'Manufacturing overhead allocation assigns indirect production costs to products. Under IAS 2, and EAS 2 in Egypt, variable production overhead is allocated on actual use of facilities and fixed production overhead on normal capacity; overhead left unallocated in low-production periods is expensed. Work in progress carries materials and conversion costs to date, measured by equivalent units, and must reconcile to the ledger every month.',
    takeaways: [
      'Inventory cost under IAS 2 includes conversion costs: direct labour plus a systematic allocation of fixed and variable production overhead.',
      'Fixed production overhead is allocated on normal capacity; low production does not increase the cost per unit, and the unallocated amount is expensed.',
      'Administrative overhead that does not bring inventory to its present location and condition, selling costs, abnormal waste and most storage costs are excluded.',
      'Activity-based costing assigns overhead by the activities that cause it; it is a management tool and must still respect the IAS 2 cost boundaries for inventory.',
      'Work in progress is valued with equivalent units and must reconcile to open manufacturing orders and the ledger before the books close.'
    ],
    body: [
      { p: 'In most factories, overhead is the cost line nobody owns. Depreciation of machines, factory rent, supervision, maintenance, energy and quality control do not attach to a single unit of product, yet they are often a large part of product cost. How they are allocated decides product margins, pricing decisions and the value of closing inventory. It is also an area where auditors and tax inspectors ask questions, because a change in the allocation basis moves profit between periods. This guide sets out the rules and methods, as of 9 December 2026, and complements our guide to [[blog/standard-costing-variance-analysis/|standard costing and variance analysis]].' },
      { h2: 'How does manufacturing overhead allocation work under IAS 2?' },
      { p: 'IAS 2 Inventories says the cost of inventories comprises costs of purchase, costs of conversion and other costs incurred in bringing the inventories to their present location and condition. Costs of conversion include costs directly related to the units of production, such as direct labour, and a systematic allocation of fixed and variable production overheads incurred in converting materials into finished goods.' },
      { p: 'Fixed production overheads are indirect costs that stay relatively constant regardless of volume, such as depreciation and maintenance of factory buildings and equipment and factory management and administration. Variable production overheads vary directly, or nearly directly, with volume, such as indirect materials and indirect labour. Egypt applies Egyptian Accounting Standard No. 2 Inventories, which is based on IAS 2; the IFRS Foundation’s profile notes that Egyptian standards are close to IFRS Accounting Standards but not identical, so check the Egyptian text for differences. In Saudi Arabia, IAS 2 applies as endorsed by SOCPA for entities reporting under IFRS.' },
      { h2: 'How is fixed overhead allocated on normal capacity?' },
      { p: 'IAS 2 requires the allocation of fixed production overheads to be based on the normal capacity of the production facilities. Normal capacity is the production expected to be achieved on average over a number of periods or seasons under normal circumstances, taking into account the loss of capacity from planned maintenance. Actual production may be used if it approximates normal capacity.' },
      { ul: [
        'Low production: the amount of fixed overhead allocated to each unit is not increased. Unallocated overheads are recognised as an expense in the period in which they are incurred.',
        'Abnormally high production: the amount allocated to each unit is decreased, so that inventories are not measured above cost.',
        'Variable production overheads are allocated to each unit on the basis of the actual use of the production facilities.'
      ] },
      { table: {
        caption: 'Normal capacity in practice (hypothetical figures, in currency units)',
        head: ['Scenario', 'Machine hours', 'Fixed overhead incurred', 'Rate used', 'Absorbed into inventory', 'Expensed directly'],
        rows: [
          ['Normal capacity', '10,000', '500,000', '50 per hour', '500,000', '0'],
          ['Low production', '8,000', '500,000', '50 per hour (not raised)', '400,000', '100,000'],
          ['Abnormally high production', '12,000', '500,000', 'About 41.67 per hour (reduced)', '500,000', '0']
        ]
      } },
      { p: 'The low-production row is the one companies get wrong. Dividing actual overhead by actual low output gives a higher cost per unit and pushes idle-capacity cost into inventory, which inflates profit in the period of low activity. IAS 2 does not allow that: the idle-capacity cost is an expense of the period.' },
      { h2: 'Which costs are excluded from inventory?' },
      { p: 'IAS 2 lists costs excluded from the cost of inventories and recognised as expenses when incurred. The boundary matters as much as the allocation method.' },
      { ul: [
        'Abnormal amounts of wasted materials, labour or other production costs.',
        'Storage costs, unless they are necessary in the production process before a further production stage.',
        'Administrative overheads that do not contribute to bringing inventories to their present location and condition.',
        'Selling costs.'
      ] },
      { p: 'Normal scrap that is part of the process belongs in product cost; abnormal scrap does not. That distinction needs a defined normal scrap rate per product, recorded in the bill of materials, so that anything above it is visible and expensed.' },
      { h2: 'Absorption costing vs activity-based costing: which should you use?' },
      { p: 'Traditional absorption costing uses one or a few cost pools and a volume-based driver, such as machine hours or labour hours. It is simple and works well when products consume overhead roughly in proportion to volume. Activity-based costing (ABC) groups overhead by activity, such as machine set-ups, quality inspections or material handling, and assigns each activity pool by its own driver, such as the number of set-ups or inspections.' },
      { table: {
        caption: 'Set-up cost under two methods (hypothetical figures, in currency units)',
        head: ['Product', 'Machine hours share', 'Set-ups', 'Absorption (by machine hours)', 'ABC (by set-ups)'],
        rows: [
          ['Product A: many short runs', '50%', '25', '30,000', '50,000'],
          ['Product B: few long runs', '50%', '5', '30,000', '10,000'],
          ['Total set-up pool', '', '30', '60,000', '60,000']
        ]
      } },
      { p: 'The total is the same; the product margins are not. Under volume-based absorption, Product B subsidises Product A, and pricing decisions can follow the wrong signal. ABC is a management tool. For inventory measurement it is acceptable as long as it allocates only production overheads, on a systematic basis, and respects the normal-capacity rule. Many manufacturers use a simple absorption basis for the ledger and ABC analysis for pricing and product decisions.' },
      { h2: 'How do you value work in progress?' },
      { p: 'Work in progress (WIP) is production started but not finished at the reporting date. It carries the materials issued and the conversion costs incurred to date. In process manufacturing, where units are similar, WIP is valued using equivalent units: partly finished units expressed as the number of finished units they represent for each cost element.' },
      { table: {
        caption: 'Equivalent units: a one-month process example (hypothetical figures, in currency units)',
        head: ['Item', 'Materials', 'Conversion'],
        rows: [
          ['Units completed (800)', '800', '800'],
          ['Closing WIP (200 units; materials 100%, conversion 50%)', '200', '100'],
          ['Equivalent units', '1,000', '900'],
          ['Costs of the month', '100,000', '90,000'],
          ['Cost per equivalent unit', '100', '100'],
          ['Value of completed units', '80,000', '80,000'],
          ['Value of closing WIP', '20,000', '10,000']
        ]
      } },
      { p: 'Completed goods transfer to finished goods at 160,000 and closing WIP stays at 30,000; together they account for the 190,000 of costs. The stage of completion is the judgement that drives the number, so document how it is estimated and have production sign it. In job or order-based manufacturing, WIP is simply the costs charged to each open order, and the control question is whether those orders are real and still active.' },
      { h2: 'Why does WIP fail to reconcile?' },
      { ul: [
        'Manufacturing orders left open for months after the goods were produced, so costs stay in WIP and finished goods are understated.',
        'Components consumed but not recorded, or recorded on the wrong order, so WIP and raw materials are both wrong.',
        'Labour and overhead absorbed at the wrong rate, or not at all, because work centre costs are missing.',
        'Manual journal entries to the WIP account that do not correspond to any order.',
        'Cancelled orders that leave residual balances.'
      ] },
      { p: 'Each of these is a red flag that needs explanation, not a conclusion. A monthly reconciliation of the WIP account to the list of open orders and their costs catches most of them early.' },
      { h2: 'How do you control overhead and WIP in Odoo?' },
      { p: 'In Odoo Manufacturing, conversion costs come mainly from work centres: an hourly cost per work centre and, depending on version and settings, employee hourly costs, multiplied by the duration recorded on work orders. Odoo’s documentation describes the MO cost based on the bill of materials configuration and the real cost recalculated from actual component quantities, work order durations and hourly costs. The SEG platform’s manufacturing checks look for active bills of materials, work orders on manufacturing orders and a separate work-in-progress account, because those are the foundations of a traceable product cost.' },
      { ol: [
        'Build the overhead budget per work centre from the cost centres that serve production, excluding administration and selling.',
        'Set work centre hourly rates on normal capacity hours, not on last month’s actual hours.',
        'Use a separate WIP account and post component consumption and conversion costs to it through the manufacturing flow.',
        'Close manufacturing orders promptly; review open orders older than a set age every month.',
        'Reconcile the WIP account to open orders at month end, and investigate differences before closing.',
        'Compare absorbed overhead with actual overhead monthly; report under- or over-absorption and expense idle-capacity cost.'
      ] },
      { p: 'Accounting flows for WIP differ between Odoo versions and valuation settings, so confirm them in your version. The broader inventory setting is in [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO vs AVCO]]; the Academy explains what manufacturing orders reveal in [[blog/academy-manufacturing-quality/|the manufacturing and quality report]]; and the year-end count that proves WIP and finished goods exist is in [[blog/inventory-count-audit-program/|the inventory count audit program]].' },
      { quote: 'Overhead allocation does not change what the factory spent. It changes which period and which product carries it, and that is exactly why it needs a written policy.' },
      { h2: 'What should the overhead policy document say?' },
      { ul: [
        'Which costs are production overhead and which are administrative, selling or abnormal.',
        'The cost pools, the allocation drivers and how normal capacity is determined and reviewed.',
        'How under- and over-absorbed overhead is treated at month end and year end.',
        'How the stage of completion of WIP is measured and who approves it.',
        'The normal scrap rate per product family and how abnormal scrap is identified.'
      ] },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT designs product costing in Odoo Manufacturing: overhead budgets and work centre rates, normal capacity, WIP accounts and the monthly reconciliation of WIP and inventory to the ledger. Our internal audit work tests whether the overhead policy is applied and whether idle-capacity cost is expensed. MFT does not sign statutory audit opinions; we prepare the books, controls and evidence your auditor will test.' }
    ],
    faq: [
      { q: 'What is the difference between normal capacity and actual capacity?', a: 'Normal capacity is the average production expected over several periods under normal circumstances, allowing for planned maintenance. Actual capacity is what was produced in the period. IAS 2 allocates fixed overhead on normal capacity, and actual production only if it approximates normal capacity.' },
      { q: 'What happens to unabsorbed overhead?', a: 'Where production is below normal capacity, the fixed overhead not allocated to units is recognised as an expense in the period. It is not added to inventory.' },
      { q: 'Can we use activity-based costing for inventory valuation?', a: 'Yes, provided only production overheads are allocated, on a systematic basis, and the normal-capacity rule and IAS 2 exclusions are respected. Many companies use ABC for decisions and a simpler basis for the ledger.' },
      { q: 'Are administrative salaries part of product cost?', a: 'Generally not. IAS 2 excludes administrative overheads that do not contribute to bringing inventories to their present location and condition. Factory management and supervision are production overhead; head office administration is not.' },
      { q: 'How often should work in progress be reconciled?', a: 'Every month. Reconcile the WIP account to open manufacturing orders and their costs, and investigate old or inactive orders before closing.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 2 Inventories (standard page and summary)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, IAS 2 Inventories, full text (2026 issued standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: 'IFRS Foundation, Egypt jurisdiction profile (use of IFRS Accounting Standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'IFRS Foundation, Saudi Arabia jurisdiction profile (IFRS as endorsed by SOCPA)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' },
      { label: 'Odoo, Manufacturing order costs (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  },
  ar: {
    slug: 'manufacturing-overhead-allocation',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر جدول بيانات أساسية فيه سجلان مكرران يندمجان في سجل واحد وحقل ناقص، والسجل بعد تنظيفه مُبرز باللون السماوي.' },
    date: '2026-02-28',
    updated: '2026-12-09',
    title: 'تحميل التكاليف الصناعية غير المباشرة والإنتاج تحت التشغيل: الطاقة العادية ومعيار المخزون',
    metaTitle: 'تحميل التكاليف الصناعية غير المباشرة وتقييم الإنتاج',
    dek: 'مصنعان بالتكاليف نفسها قد يعلنان هوامش وقيم مخزون مختلفة لأن كلًا منهما يحمّل التكاليف غير المباشرة بطريقة مختلفة. هنا قواعد التحميل في {lat}IAS 2{/lat} والمعيار المصري رقم {lat}2{/lat}، والتكاليف الكلية مقابل التكاليف على أساس الأنشطة، وتقييم الإنتاج تحت التشغيل، ومطابقته في {lat}Odoo{/lat}.',
    description: 'تحميل التكاليف الصناعية غير المباشرة وتقييم الإنتاج تحت التشغيل: تكاليف التحويل في {lat}IAS 2{/lat} والمعيار المصري {lat}2{/lat}، والطاقة العادية، والأنشطة، و{lat}Odoo{/lat}.',
    keywords: [
      'تحميل التكاليف الصناعية غير المباشرة',
      'معدل التحميل على أساس الطاقة العادية',
      'تقييم الإنتاج تحت التشغيل',
      'تكاليف التحويل في معيار المخزون',
      'التكاليف على أساس الأنشطة',
      'الوحدات المكافئة',
      'التكاليف غير المحملة والطاقة العاطلة'
    ],
    about: ['معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'معيار المحاسبة المصري رقم {lat}2{/lat} المخزون', 'التكاليف الكلية', 'التكاليف على أساس الأنشطة', 'الإنتاج تحت التشغيل', 'تصنيع {lat}Odoo{/lat}'],
    answer: 'تحميل التكاليف الصناعية غير المباشرة هو توزيع تكاليف الإنتاج غير المباشرة على المنتجات. ووفق {lat}IAS 2{/lat} والمعيار المصري رقم {lat}2{/lat} تُحمّل التكاليف المتغيرة على الاستخدام الفعلي للطاقة، والثابتة على أساس الطاقة العادية، وما لا يُحمّل في فترات انخفاض الإنتاج يُعد مصروفًا. ويحمل الإنتاج تحت التشغيل المواد وتكاليف التحويل حتى تاريخه، ويُقاس بالوحدات المكافئة ويُطابق مع الدفاتر شهريًا.',
    takeaways: [
      'تكلفة المخزون في {lat}IAS 2{/lat} تشمل تكاليف التحويل: الأجور المباشرة وتحميلًا منتظمًا للتكاليف الصناعية الثابتة والمتغيرة.',
      'تُحمّل التكاليف الثابتة على أساس الطاقة العادية؛ وانخفاض الإنتاج لا يرفع نصيب الوحدة، والجزء غير المحمل مصروف للفترة.',
      'تُستبعد المصروفات الإدارية التي لا تسهم في إيصال المخزون إلى موقعه وحالته، ومصروفات البيع، والهالك غير العادي، ومعظم تكاليف التخزين.',
      'التكاليف على أساس الأنشطة أداة إدارية، ويجب أن تحترم حدود التكلفة في المعيار عند تقييم المخزون.',
      'يُقيّم الإنتاج تحت التشغيل بالوحدات المكافئة ويُطابق مع أوامر التصنيع المفتوحة والدفاتر قبل الإقفال.'
    ],
    body: [
      { p: 'في معظم المصانع تكون التكاليف غير المباشرة هي البند الذي لا يملكه أحد. إهلاك الماكينات وإيجار المصنع والإشراف والصيانة والطاقة ورقابة الجودة لا ترتبط بوحدة منتج بعينها، لكنها كثيرًا ما تكون جزءًا كبيرًا من تكلفته. وطريقة تحميلها تحدد هوامش المنتجات وقرارات التسعير وقيمة مخزون آخر المدة. وهي أيضًا منطقة يسأل فيها المراجعون ومأمورو الفحص الضريبي، لأن تغيير أساس التحميل ينقل الربح بين الفترات. يعرض هذا الدليل القواعد والطرق، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، ويكمل دليلنا عن [[blog/standard-costing-variance-analysis/|التكاليف المعيارية وتحليل الانحرافات]].' },
      { h2: 'كيف يتم تحميل التكاليف الصناعية غير المباشرة وفق معيار المخزون؟' },
      { p: 'يقرر معيار المحاسبة الدولي {lat}IAS 2{/lat} «المخزون» أن تكلفة المخزون تشمل تكاليف الشراء وتكاليف التحويل والتكاليف الأخرى اللازمة لإيصال المخزون إلى موقعه وحالته الراهنين. وتشمل تكاليف التحويل التكاليف المرتبطة مباشرة بوحدات الإنتاج كالأجور المباشرة، وتحميلًا منتظمًا للتكاليف الصناعية غير المباشرة الثابتة والمتغيرة المتكبدة في تحويل المواد إلى منتجات تامة.' },
      { p: 'والتكاليف الثابتة هي التكاليف غير المباشرة التي تبقى ثابتة نسبيًا مهما تغير حجم الإنتاج، كإهلاك مباني المصنع ومعداته وصيانتها وإدارة المصنع. والمتغيرة تتغير مباشرة أو شبه مباشرة مع الحجم، كالمواد غير المباشرة والعمالة غير المباشرة. وتطبق مصر معيار المحاسبة المصري رقم {lat}2{/lat} «المخزون» المبني على {lat}IAS 2{/lat}، ويشير ملف مؤسسة {lat}IFRS{/lat} إلى أن المعايير المصرية قريبة من المعايير الدولية لكنها ليست مطابقة، فارجع إلى النص المصري. وفي السعودية يُطبق {lat}IAS 2{/lat} كما اعتمدته الهيئة السعودية للمراجعين والمحاسبين للمنشآت التي تعد قوائمها وفق المعايير الدولية.' },
      { h2: 'كيف تُحمّل التكاليف الثابتة على أساس الطاقة العادية؟' },
      { p: 'يشترط المعيار أن يقوم تحميل التكاليف الصناعية الثابتة على الطاقة العادية لمرافق الإنتاج. والطاقة العادية هي الإنتاج المتوقع تحقيقه في المتوسط على عدة فترات أو مواسم في الظروف العادية، مع مراعاة الطاقة المفقودة بسبب الصيانة المخططة. ويجوز استخدام الإنتاج الفعلي إن كان مقاربًا للطاقة العادية.' },
      { ul: [
        'انخفاض الإنتاج: لا يزيد نصيب الوحدة من التكاليف الثابتة، وتُعترف التكاليف غير المحملة مصروفًا في الفترة التي تحدث فيها.',
        'ارتفاع الإنتاج ارتفاعًا غير عادي: يُخفض نصيب الوحدة حتى لا يُقاس المخزون بأكثر من تكلفته.',
        'التكاليف المتغيرة تُحمّل على كل وحدة على أساس الاستخدام الفعلي لمرافق الإنتاج.'
      ] },
      { table: {
        caption: 'الطاقة العادية عمليًا (أرقام افتراضية بوحدات نقدية)',
        head: ['الحالة', 'ساعات الماكينة', 'التكاليف الثابتة المتكبدة', 'المعدل المستخدم', 'المحمل على المخزون', 'مصروف مباشر'],
        rows: [
          ['الطاقة العادية', '{lat}10,000{/lat}', '{lat}500,000{/lat}', '{lat}50{/lat} للساعة', '{lat}500,000{/lat}', '{lat}0{/lat}'],
          ['انخفاض الإنتاج', '{lat}8,000{/lat}', '{lat}500,000{/lat}', '{lat}50{/lat} للساعة (دون رفع)', '{lat}400,000{/lat}', '{lat}100,000{/lat}'],
          ['إنتاج مرتفع بشكل غير عادي', '{lat}12,000{/lat}', '{lat}500,000{/lat}', 'نحو {lat}41.67{/lat} للساعة (مخفض)', '{lat}500,000{/lat}', '{lat}0{/lat}']
        ]
      } },
      { p: 'وصفُّ انخفاض الإنتاج في الجدول هو الحالة التي تخطئ فيها الشركات. فقسمة التكاليف الفعلية على الإنتاج الفعلي المنخفض تعطي تكلفة أعلى للوحدة وتدفع تكلفة الطاقة العاطلة إلى المخزون، فيتضخم الربح في فترة النشاط المنخفض. والمعيار لا يسمح بذلك: تكلفة الطاقة العاطلة مصروف للفترة.' },
      { h2: 'ما التكاليف المستبعدة من المخزون؟' },
      { p: 'يعدد المعيار تكاليف تُستبعد من تكلفة المخزون وتُعترف مصروفًا عند تكبدها، وحدود التكلفة لا تقل أهمية عن طريقة التحميل.' },
      { ul: [
        'المبالغ غير العادية من المواد أو العمالة أو تكاليف الإنتاج الأخرى المهدرة.',
        'تكاليف التخزين، إلا إذا كانت ضرورية في العملية الإنتاجية قبل مرحلة إنتاج تالية.',
        'المصروفات الإدارية التي لا تسهم في إيصال المخزون إلى موقعه وحالته الراهنين.',
        'مصروفات البيع.'
      ] },
      { p: 'والهالك العادي الذي هو جزء من العملية يدخل في تكلفة المنتج، أما غير العادي فلا. ويحتاج هذا التمييز نسبة هالك عادي محددة لكل منتج مسجلة في قائمة المواد، ليظهر ما يتجاوزها ويُحمّل على المصروفات.' },
      { h2: 'التكاليف الكلية أم التكاليف على أساس الأنشطة: أيهما تستخدم؟' },
      { p: 'التكاليف الكلية التقليدية تستخدم مجمع تكلفة واحدًا أو عددًا قليلًا مع محرك مرتبط بالحجم، كساعات الماكينة أو ساعات العمل. وهي بسيطة وتنجح حين تستهلك المنتجات التكاليف غير المباشرة بنسبة حجمها تقريبًا. أما التكاليف على أساس الأنشطة فتجمع التكاليف حسب النشاط، كتجهيز الماكينات أو فحص الجودة أو مناولة المواد، وتوزع كل مجمع بمحركه الخاص كعدد مرات التجهيز أو الفحص.' },
      { table: {
        caption: 'تكلفة التجهيز بطريقتين (أرقام افتراضية بوحدات نقدية)',
        head: ['المنتج', 'نصيبه من ساعات الماكينة', 'مرات التجهيز', 'التكاليف الكلية (بساعات الماكينة)', 'الأنشطة (بمرات التجهيز)'],
        rows: [
          ['المنتج أ: دفعات قصيرة كثيرة', '{lat}50%{/lat}', '{lat}25{/lat}', '{lat}30,000{/lat}', '{lat}50,000{/lat}'],
          ['المنتج ب: دفعات طويلة قليلة', '{lat}50%{/lat}', '{lat}5{/lat}', '{lat}30,000{/lat}', '{lat}10,000{/lat}'],
          ['إجمالي مجمع التجهيز', '', '{lat}30{/lat}', '{lat}60,000{/lat}', '{lat}60,000{/lat}']
        ]
      } },
      { p: 'الإجمالي واحد، لكن هوامش المنتجات ليست كذلك. ففي التحميل على أساس الحجم يدعم المنتج ب المنتج أ، وقد تتبع قرارات التسعير إشارة خاطئة. والتكاليف على أساس الأنشطة أداة إدارية، وهي مقبولة لتقييم المخزون ما دامت تحمّل التكاليف الصناعية فقط على أساس منتظم وتحترم قاعدة الطاقة العادية. ويستخدم كثير من المصانع أساسًا بسيطًا في الدفاتر وتحليل الأنشطة للتسعير وقرارات المنتجات.' },
      { h2: 'كيف تقيّم الإنتاج تحت التشغيل؟' },
      { p: 'الإنتاج تحت التشغيل هو الإنتاج الذي بدأ ولم يكتمل في تاريخ التقرير، ويحمل المواد المصروفة وتكاليف التحويل المتكبدة حتى تاريخه. وفي الصناعات ذات المراحل حيث تتشابه الوحدات، يُقيّم بالوحدات المكافئة: الوحدات غير المكتملة معبرًا عنها بعدد الوحدات التامة التي تعادلها لكل عنصر تكلفة.' },
      { table: {
        caption: 'الوحدات المكافئة: مثال مرحلة لشهر واحد (أرقام افتراضية بوحدات نقدية)',
        head: ['البند', 'المواد', 'تكاليف التحويل'],
        rows: [
          ['الوحدات التامة ({lat}800{/lat})', '{lat}800{/lat}', '{lat}800{/lat}'],
          ['إنتاج تحت التشغيل آخر المدة ({lat}200{/lat} وحدة؛ مواد {lat}100%{/lat}، تحويل {lat}50%{/lat})', '{lat}200{/lat}', '{lat}100{/lat}'],
          ['الوحدات المكافئة', '{lat}1,000{/lat}', '{lat}900{/lat}'],
          ['تكاليف الشهر', '{lat}100,000{/lat}', '{lat}90,000{/lat}'],
          ['تكلفة الوحدة المكافئة', '{lat}100{/lat}', '{lat}100{/lat}'],
          ['قيمة الوحدات التامة', '{lat}80,000{/lat}', '{lat}80,000{/lat}'],
          ['قيمة الإنتاج تحت التشغيل', '{lat}20,000{/lat}', '{lat}10,000{/lat}']
        ]
      } },
      { p: 'تنتقل الوحدات التامة إلى مخزون الإنتاج التام بقيمة {lat}160,000{/lat} ويبقى الإنتاج تحت التشغيل بقيمة {lat}30,000{/lat}، ومعًا يستوعبان تكاليف الشهر البالغة {lat}190,000{/lat}. ونسبة الإتمام هي الحكم الذي يحرك الرقم، فوثّق طريقة تقديرها واجعل الإنتاج يعتمدها. وفي التصنيع بالأوامر يكون الإنتاج تحت التشغيل هو التكاليف المحملة على كل أمر مفتوح، والسؤال الرقابي هو: هل هذه الأوامر حقيقية وما زالت نشطة؟' },
      { h2: 'لماذا لا يتطابق الإنتاج تحت التشغيل؟' },
      { ul: [
        'أوامر تصنيع تُركت مفتوحة شهورًا بعد إنتاج البضاعة، فتبقى التكاليف في الإنتاج تحت التشغيل ويقل الإنتاج التام.',
        'مكونات استُهلكت دون تسجيل، أو سُجلت على أمر خاطئ، فيخطئ الإنتاج تحت التشغيل والخامات معًا.',
        'أجور وتكاليف غير مباشرة محملة بمعدل خاطئ أو غير محملة أصلًا لغياب تكاليف مراكز العمل.',
        'قيود يدوية على حساب الإنتاج تحت التشغيل لا تقابل أي أمر.',
        'أوامر ملغاة تترك أرصدة متبقية.'
      ] },
      { p: 'كل ذلك مؤشرات تحتاج إلى تفسير لا أحكام مسبقة. والمطابقة الشهرية لحساب الإنتاج تحت التشغيل مع قائمة الأوامر المفتوحة وتكاليفها تكتشف معظمها مبكرًا.' },
      { h2: 'كيف تضبط التكاليف غير المباشرة والإنتاج تحت التشغيل في {lat}Odoo{/lat}؟' },
      { p: 'في تصنيع {lat}Odoo{/lat} تأتي تكاليف التحويل أساسًا من مراكز العمل: تكلفة بالساعة لكل مركز، وبحسب الإصدار والإعدادات تكلفة ساعة الموظف، مضروبة في المدة المسجلة على أوامر العمل. وتصف وثائق {lat}Odoo{/lat} تكلفة أمر التصنيع المبنية على إعداد قائمة المواد، والتكلفة الحقيقية المعاد حسابها من الكميات الفعلية ومدد أوامر العمل وتكلفة الساعة. وتبحث فحوص التصنيع في منصة {lat}SEG{/lat} عن قوائم مواد نشطة وأوامر عمل على أوامر التصنيع وحساب مستقل للإنتاج تحت التشغيل، لأنها أساس تكلفة منتج قابلة للتتبع.' },
      { ol: [
        'ابنِ موازنة التكاليف غير المباشرة لكل مركز عمل من مراكز التكلفة التي تخدم الإنتاج، دون الإدارة والبيع.',
        'حدد معدلات الساعة لمراكز العمل على ساعات الطاقة العادية، لا على ساعات الشهر الماضي الفعلية.',
        'استخدم حسابًا مستقلًا للإنتاج تحت التشغيل ورحّل إليه استهلاك المكونات وتكاليف التحويل عبر دورة التصنيع.',
        'أقفل أوامر التصنيع فور انتهائها، وراجع شهريًا الأوامر المفتوحة الأقدم من مدة محددة.',
        'طابق حساب الإنتاج تحت التشغيل مع الأوامر المفتوحة في نهاية الشهر، وابحث الفروق قبل الإقفال.',
        'قارن التكاليف المحملة بالفعلية شهريًا، وأظهر نقص التحميل أو زيادته، وحمّل تكلفة الطاقة العاطلة على المصروفات.'
      ] },
      { p: 'وتختلف القيود المحاسبية للإنتاج تحت التشغيل بين إصدارات {lat}Odoo{/lat} وإعدادات التقييم، فتأكد منها في إصدارك. والإطار الأوسع في [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat}: الوارد أولًا ومتوسط التكلفة]]، وما تكشفه أوامر التصنيع في [[blog/academy-manufacturing-quality/|تقرير التصنيع والجودة]]، والجرد الذي يثبت وجود الإنتاج تحت التشغيل والتام في [[blog/inventory-count-audit-program/|برنامج مراجعة الجرد الفعلي للمخزون]].' },
      { quote: 'تحميل التكاليف غير المباشرة لا يغير ما أنفقه المصنع، بل يغير أي فترة وأي منتج يتحمله، ولهذا تحديدًا يحتاج إلى سياسة مكتوبة.' },
      { h2: 'ماذا تتضمن سياسة التكاليف غير المباشرة؟' },
      { ul: [
        'أي التكاليف صناعية غير مباشرة، وأيها إدارية أو بيعية أو غير عادية.',
        'مجمعات التكلفة ومحركات التحميل، وكيف تُحدد الطاقة العادية وتُراجع.',
        'معالجة نقص التحميل وزيادته في نهاية الشهر ونهاية السنة.',
        'طريقة قياس نسبة إتمام الإنتاج تحت التشغيل ومن يعتمدها.',
        'نسبة الهالك العادي لكل عائلة منتجات وكيف يُحدد الهالك غير العادي.'
      ] },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تصمم {lat}MFT{/lat} تكاليف المنتجات في تصنيع {lat}Odoo{/lat}: موازنات التكاليف غير المباشرة ومعدلات مراكز العمل، والطاقة العادية، وحسابات الإنتاج تحت التشغيل، والمطابقة الشهرية للإنتاج تحت التشغيل والمخزون مع الدفاتر. ويختبر عملنا في المراجعة الداخلية تطبيق سياسة التحميل وتحميل تكلفة الطاقة العاطلة على المصروفات. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية؛ نحن نجهز الدفاتر والضوابط والأدلة التي سيختبرها مراجع حساباتك.' }
    ],
    faq: [
      { q: 'ما الفرق بين الطاقة العادية والطاقة الفعلية؟', a: 'الطاقة العادية هي متوسط الإنتاج المتوقع على عدة فترات في الظروف العادية مع مراعاة الصيانة المخططة، والفعلية هي ما أُنتج في الفترة. ويحمّل المعيار التكاليف الثابتة على الطاقة العادية، ولا يستخدم الإنتاج الفعلي إلا إن قاربها.' },
      { q: 'ماذا يحدث للتكاليف غير المحملة؟', a: 'حين يقل الإنتاج عن الطاقة العادية، تُعترف التكاليف الثابتة غير المحملة على الوحدات مصروفًا في الفترة، ولا تُضاف إلى المخزون.' },
      { q: 'هل يجوز استخدام التكاليف على أساس الأنشطة في تقييم المخزون؟', a: 'نعم، بشرط تحميل التكاليف الصناعية فقط على أساس منتظم واحترام قاعدة الطاقة العادية واستبعادات المعيار. وتستخدم شركات كثيرة الأنشطة للقرارات وأساسًا أبسط للدفاتر.' },
      { q: 'هل رواتب الإدارة جزء من تكلفة المنتج؟', a: 'في الغالب لا. يستبعد المعيار المصروفات الإدارية التي لا تسهم في إيصال المخزون إلى موقعه وحالته. أما إدارة المصنع والإشراف فهي تكاليف صناعية غير مباشرة، وإدارة المركز الرئيسي ليست كذلك.' },
      { q: 'كم مرة يُطابق الإنتاج تحت التشغيل؟', a: 'كل شهر. طابق الحساب مع أوامر التصنيع المفتوحة وتكاليفها، وابحث الأوامر القديمة أو غير النشطة قبل الإقفال.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون (صفحة المعيار والملخص)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، النص الكامل لمعيار {lat}IAS 2{/lat} (إصدار المعايير {lat}2026{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، ملف مصر (استخدام معايير {lat}IFRS{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'مؤسسة {lat}IFRS{/lat}، ملف المملكة العربية السعودية (المعايير المعتمدة من {lat}SOCPA{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' },
      { label: '{lat}Odoo{/lat}، تكاليف أوامر التصنيع (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  }
};
