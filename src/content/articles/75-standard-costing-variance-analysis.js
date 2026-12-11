// 75. Standard costing and variance analysis in manufacturing: material price and usage, labour rate and efficiency, overhead variances, with Odoo
module.exports = {
  en: {
    slug: 'standard-costing-variance-analysis',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a stock-level chart that falls and is replenished in a sawtooth above a dashed safety stock line, the reorder point highlighted in cyan.' },
    date: '2026-11-01',
    updated: '2026-12-09',
    title: 'Standard costing and variance analysis: material, labour and overhead variances explained',
    metaTitle: 'Standard Costing and Variance Analysis Guide',
    dek: 'A standard cost is only useful if someone reads the variances every month and acts on them. Here is how standard costing works in a factory, the formulas for material, labour and overhead variances with a worked example, what IAS 2 says about standard costs, and how to run it in Odoo.',
    description: 'Standard costing and variance analysis for manufacturers: material price and usage, labour rate and efficiency, overhead variances, IAS 2 rules and Odoo set-up.',
    keywords: [
      'standard costing and variance analysis',
      'material price variance and usage variance',
      'labour rate and efficiency variance',
      'fixed overhead volume variance',
      'standard cost IAS 2',
      'Odoo standard price manufacturing',
      'how to calculate cost variances'
    ],
    about: ['Standard costing', 'Variance analysis', 'IAS 2 Inventories', 'Manufacturing cost accounting', 'Odoo Manufacturing'],
    answer: 'Standard costing and variance analysis compares what production should have cost, at standard prices and quantities for the actual output, with what it did cost. The difference is split into material price and usage, labour rate and efficiency, and overhead spending and volume variances, so each one can be traced to purchasing, production or capacity. IAS 2 allows standard costs for inventory only if the result approximates actual cost.',
    takeaways: [
      'A standard cost is a target per unit: quantity of each input multiplied by a standard price, set for normal efficiency and capacity.',
      'Material variances split into price (purchasing) and usage (production); labour into rate and efficiency; fixed overhead into spending and volume.',
      'Compute variances on the actual output, not the budgeted output, or the numbers mix volume effects with efficiency.',
      'IAS 2 permits standard costs for measuring inventory only if the result approximates cost, and requires standards to be reviewed regularly.',
      'Large, persistent variances mean the standard is wrong or the process is out of control; both need a decision, not just a report.'
    ],
    body: [
      { p: 'Manufacturers in Egypt and Saudi Arabia often set a product cost once, when the bill of materials is first built, and then leave it. Raw material prices move with the exchange rate, recipes change, machines slow down, and the cost on the system drifts away from reality. Standard costing done properly turns that drift into information: every month, the gap between standard and actual is split into variances that point to a specific cause and a specific owner. This guide explains the method, the formulas, a worked example and the accounting rules that apply, as of 9 December 2026.' },
      { h2: 'What is standard costing and variance analysis?' },
      { p: 'A standard cost is the expected cost of one unit of product under normal conditions. It is built from the bill of materials and the routing: the standard quantity of each material multiplied by its standard price, the standard hours of labour or machine time multiplied by a standard rate, and an overhead absorption rate. The standard cost card for a product lists each of these lines.' },
      { p: 'Standard costing has three uses. It values inventory and cost of sales quickly, without waiting for every actual cost to arrive. It gives sales and pricing a stable reference. And it creates the basis for variance analysis, which is where most of the management value lies.' },
      { table: {
        caption: 'Illustrative standard cost card for one unit (hypothetical figures, in currency units)',
        head: ['Cost element', 'Standard quantity', 'Standard price or rate', 'Standard cost per unit'],
        rows: [
          ['Direct material', '2.0 kg', '40 per kg', '80'],
          ['Direct labour', '0.5 hours', '30 per hour', '15'],
          ['Fixed production overhead', '1 unit', '50 per unit (budget 60,000 for 1,200 units)', '50'],
          ['Total standard cost', '', '', '145']
        ]
      } },
      { h2: 'What does IAS 2 say about standard costs?' },
      { p: 'IAS 2 Inventories allows techniques such as the standard cost method to be used for convenience if the results approximate cost. It adds that standard costs take into account normal levels of materials and supplies, labour, efficiency and capacity utilisation, and that they are regularly reviewed and, if necessary, revised in the light of current conditions. Egyptian Accounting Standard No. 2 is based on IAS 2; check the Egyptian text for any local differences.' },
      { p: 'The practical consequence is that a standard cost is not a free choice. If material prices have risen and the standard has not, inventory valued at standard is understated and the variances sitting in the profit and loss account belong partly in inventory. At each reporting date, either update the standards or allocate material variances between inventory and cost of sales so that inventory approximates actual cost. Abnormal amounts, such as abnormal waste, stay in the profit and loss account; IAS 2 excludes them from inventory cost.' },
      { h2: 'How do you calculate material price and usage variances?' },
      { p: 'Material variances answer two separate questions: did we pay the standard price, and did we use the standard quantity for what we actually produced? The formulas below use the convention that a positive result is favourable and a negative result is adverse.' },
      { ul: [
        'Material price variance = (standard price minus actual price) multiplied by actual quantity. Owner: purchasing, plus treasury where the exchange rate drives the price.',
        'Material usage variance = (standard quantity for actual output minus actual quantity used) multiplied by standard price. Owner: production.',
        'Total material variance = standard cost of actual output minus actual material cost. It equals price plus usage.'
      ] },
      { p: 'Many companies calculate the price variance when material is purchased rather than when it is used, so that inventory is held at standard price from the start. That is the logic behind a price difference account in most ERP systems. Either way, define the point of calculation once and keep it consistent.' },
      { h2: 'How do you calculate labour rate and efficiency variances?' },
      { p: 'Labour variances follow the same pattern, with hours instead of kilograms. The rate variance is (standard rate minus actual rate) multiplied by actual hours; it usually reflects overtime, grade mix or a pay change. The efficiency variance is (standard hours for actual output minus actual hours) multiplied by standard rate; it reflects downtime, training, poor materials or a routing that no longer matches the floor. Where machines drive the process, apply the same logic to machine hours.' },
      { h2: 'How are overhead variances calculated?' },
      { p: 'Fixed production overhead is absorbed into products at a predetermined rate based on normal capacity. When actual overhead or actual output differ from the budget, overhead is under- or over-absorbed, and the difference splits into two variances.' },
      { ul: [
        'Fixed overhead spending (expenditure) variance = budgeted fixed overhead minus actual fixed overhead.',
        'Fixed overhead volume variance = (actual output minus budgeted output) multiplied by the standard absorption rate per unit.',
        'Variable overhead variances follow the material and labour pattern: a spending variance on the actual hours, and an efficiency variance on the hours saved or lost.'
      ] },
      { p: 'The volume variance is where cost accounting meets IAS 2. If the budgeted output equals normal capacity and actual output falls below it, the adverse volume variance represents unallocated overhead. IAS 2 says fixed overhead allocated to each unit is not increased because of low production; the unallocated amount is expensed in the period. We cover the allocation rules in detail in [[blog/manufacturing-overhead-allocation/|overhead allocation and work in progress in manufacturing]].' },
      { h2: 'Worked example: variances for one month' },
      { p: 'Using the hypothetical standard cost card above, the factory produced 1,000 units in the month (budget 1,200). It used 2,150 kg of material bought at 42 per kg, worked 540 labour hours at 32 per hour, and incurred fixed overhead of 62,000. All figures are illustrative.' },
      { table: {
        caption: 'Variance analysis for the month (hypothetical figures; A = adverse, F = favourable)',
        head: ['Variance', 'Calculation', 'Result'],
        rows: [
          ['Material price', '(40 minus 42) x 2,150 kg', '4,300 A'],
          ['Material usage', '(2,000 kg minus 2,150 kg) x 40', '6,000 A'],
          ['Labour rate', '(30 minus 32) x 540 hours', '1,080 A'],
          ['Labour efficiency', '(500 hours minus 540 hours) x 30', '1,200 A'],
          ['Fixed overhead spending', '60,000 minus 62,000', '2,000 A'],
          ['Fixed overhead volume', '(1,000 minus 1,200 units) x 50', '10,000 A'],
          ['Total', 'Standard cost of 1,000 units 145,000 vs actual 169,580', '24,580 A']
        ]
      } },
      { p: 'Read together, the variances tell a story. Material cost overran by 10,300, of which 6,000 came from usage, not price: the factory used 7.5 percent more material than the recipe allows, which is a production and quality question before it is a purchasing one. The largest single variance is volume: 200 units below budget left 10,000 of fixed overhead unabsorbed. If 1,200 units is the normal capacity, that 10,000 is an expense of the month and does not belong in the closing inventory.' },
      { quote: 'A variance report that nobody signs off is just arithmetic. The value is in the conversation it forces between purchasing, production and finance.' },
      { h2: 'Why do variances often mislead?' },
      { ul: [
        'Outdated standards: if the standard price is a year old, the price variance measures inflation and exchange rates, not purchasing performance.',
        'Wrong base: calculating usage on budgeted output instead of actual output mixes volume and efficiency.',
        'Trade-offs hidden across lines: a cheaper material can produce a favourable price variance and a larger adverse usage variance.',
        'Bill of materials errors: missing scrap allowances or wrong units of measure create permanent usage variances that nobody investigates.',
        'Timing: materials issued to orders that are still open sit in work in progress, so variances appear only when orders close.'
      ] },
      { h2: 'How do you run standard costing in Odoo?' },
      { p: 'In Odoo, the costing method is set on the product category: Standard Price, Average Cost (AVCO) or First In First Out (FIFO). Under Standard Price, products are valued at the cost on the product form. Odoo’s manufacturing documentation distinguishes the MO cost, which reflects the bill of materials configuration, from the real cost recalculated after production from actual component quantities, work order durations and hourly costs. Work centre hourly costs are set on the work centre form.' },
      { ol: [
        'Decide the costing method per product category with your accountant; mixing methods across categories is allowed but must be deliberate.',
        'Keep bills of materials and routings current, including scrap allowances, so the standard reflects the real recipe.',
        'Set work centre hourly costs and employee costs to standard rates reviewed at least annually.',
        'Use the MO cost analysis to compare expected and real cost per order, and review orders with large differences.',
        'With automated inventory valuation, configure the price difference account and review it monthly; it is where purchase price variances accumulate.',
        'At each reporting date, review standards against recent actual costs and update them, or allocate variances, so inventory approximates cost.'
      ] },
      { p: 'Field names and accounting flows differ between Odoo versions, so confirm them in the version you run. The choice between standard, AVCO and FIFO is explained in [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO vs AVCO]], and the newer behaviour in [[blog/odoo-20-inventory-valuation-changes/|the inventory valuation changes in Odoo 20]].' },
      { h2: 'What should the monthly variance review cover?' },
      { ul: [
        'A one-page variance summary by element and by product line, with the top five variances explained by their owners.',
        'A threshold for investigation, set by management, and a log of explanations and actions.',
        'A check that open manufacturing orders and work in progress reconcile to the ledger before variances are read.',
        'A quarterly decision on which standards to update, approved by finance and operations.',
        'A link to the margin report, so sales sees product cost at a current standard.'
      ] },
      { p: 'Manufacturing controls in Odoo are also covered in the [[blog/academy-manufacturing-quality/|Academy guide to manufacturing and quality controls]], and the close sequence in [[blog/month-end-close-checklist-odoo/|the month-end close checklist in Odoo]].' },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT sets up product costing in Odoo Manufacturing, builds standard cost cards from your bills of materials and routings, designs the monthly variance report and reconciles work in progress and inventory to the ledger. Internal audit can test whether standards are reviewed and variances investigated. The SEG platform checks manufacturing-related controls in Odoo read-only, such as active bills of materials, work orders on manufacturing orders and a separate work-in-progress account. MFT does not sign statutory audit opinions.' }
    ],
    faq: [
      { q: 'What is the difference between standard costing and actual costing?', a: 'Actual costing values production at the costs actually incurred, which arrive late and fluctuate. Standard costing values production at predetermined costs and records the difference as variances. Many manufacturers use standard costs for daily valuation and analyse variances monthly.' },
      { q: 'Is a favourable variance always good?', a: 'No. A favourable material price variance from cheaper, lower-quality material can cause a larger adverse usage variance, and a favourable labour variance can come from skipping quality checks. Read variances together.' },
      { q: 'Can we value inventory at standard cost in the financial statements?', a: 'IAS 2 allows the standard cost method if the result approximates actual cost, and requires standards to be reviewed regularly and revised where needed. If standards are outdated, update them or allocate variances between inventory and cost of sales.' },
      { q: 'Where do variances go in the financial statements?', a: 'Normal variances are generally included in cost of sales or allocated between cost of sales and inventory so that inventory approximates cost. Unabsorbed fixed overhead from low production and abnormal waste are expensed in the period.' },
      { q: 'How often should standard costs be updated?', a: 'IAS 2 does not set a frequency; it requires regular review. In practice many manufacturers review annually and update earlier when material prices, exchange rates or recipes change significantly.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 2 Inventories (standard page and summary)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, IAS 2 Inventories, full text (2026 issued standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: 'IFRS Foundation, Egypt jurisdiction profile (use of IFRS Accounting Standards)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'Odoo, Manufacturing order costs (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' },
      { label: 'King Saud University, faculty material on material and labour variance models (Arabic)', url: 'https://faculty.ksu.edu.sa/sites/default/files/lfsl_lsds-nmwdhj_nhrft_lmwd.pdf' }
    ]
  },
  ar: {
    slug: 'standard-costing-variance-analysis',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر منحنى رصيد مخزون ينخفض ثم يُعاد تزويده على شكل أسنان منشار فوق خط متقطع لمخزون الأمان، وحد إعادة الطلب مُبرز باللون السماوي.' },
    date: '2026-11-01',
    updated: '2026-12-09',
    title: 'التكاليف المعيارية وتحليل الانحرافات: انحرافات المواد والأجور والتكاليف غير المباشرة',
    metaTitle: 'التكاليف المعيارية وتحليل الانحرافات في المصانع',
    dek: 'التكلفة المعيارية لا قيمة لها إن لم يقرأ أحد انحرافاتها كل شهر ويتصرف بناءً عليها. هنا طريقة عمل التكاليف المعيارية في المصنع، ومعادلات انحرافات المواد والأجور والتكاليف غير المباشرة مع مثال محسوب، وما يقوله معيار المخزون عن التكلفة المعيارية، وكيف تطبقها في {lat}Odoo{/lat}.',
    description: 'التكاليف المعيارية وتحليل الانحرافات في المصانع: انحراف سعر المواد وكميتها، ومعدل الأجر والكفاءة، والتكاليف غير المباشرة، وقواعد معيار المخزون، وإعداد {lat}Odoo{/lat}.',
    keywords: [
      'التكاليف المعيارية وتحليل الانحرافات',
      'انحراف سعر المواد وانحراف الكمية',
      'انحراف معدل الأجر وانحراف الكفاءة',
      'انحراف حجم التكاليف الصناعية غير المباشرة',
      'بطاقة التكلفة المعيارية',
      'التكلفة المعيارية في معيار المخزون',
      'التكلفة المعيارية في أودو'
    ],
    about: ['محاسبة التكاليف المعيارية', 'تحليل الانحرافات', 'معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'معيار المحاسبة المصري رقم {lat}2{/lat}', 'تصنيع {lat}Odoo{/lat}'],
    answer: 'التكاليف المعيارية وتحليل الانحرافات تقارن ما كان يجب أن يتكلفه الإنتاج الفعلي بالأسعار والكميات المعيارية بما تكلفه فعلًا. ويُقسم الفرق إلى انحراف سعر المواد وكميتها، وانحراف معدل الأجر والكفاءة، وانحراف الإنفاق والحجم في التكاليف غير المباشرة، ليُنسب كل انحراف إلى المشتريات أو الإنتاج أو الطاقة. ويسمح معيار المخزون بالتكلفة المعيارية بشرط أن تقارب التكلفة الفعلية.',
    takeaways: [
      'التكلفة المعيارية هدف للوحدة: كمية كل عنصر مضروبة في سعر معياري، محسوبة على كفاءة وطاقة عاديتين.',
      'انحرافات المواد سعر (مسؤولية المشتريات) وكمية (مسؤولية الإنتاج)، والأجور معدل وكفاءة، والتكاليف الثابتة إنفاق وحجم.',
      'احسب الانحرافات على الإنتاج الفعلي لا المخطط، وإلا اختلط أثر الحجم بأثر الكفاءة.',
      'يسمح {lat}IAS 2{/lat} بالتكلفة المعيارية لقياس المخزون إن قاربت التكلفة الفعلية، ويشترط مراجعة المعايير بانتظام.',
      'الانحراف الكبير المتكرر يعني أن المعيار خاطئ أو أن العملية خارج السيطرة، وكلاهما يحتاج قرارًا لا تقريرًا فقط.'
    ],
    body: [
      { p: 'كثير من المصانع في مصر والسعودية تحدد تكلفة المنتج مرة واحدة عند بناء قائمة المواد أول مرة، ثم تتركها. تتحرك أسعار الخامات مع سعر الصرف، وتتغير التركيبات، وتبطؤ الماكينات، فتبتعد التكلفة المسجلة في النظام عن الواقع. والتكاليف المعيارية المطبقة جيدًا تحوّل هذا الابتعاد إلى معلومة: كل شهر يُقسم الفرق بين المعياري والفعلي إلى انحرافات تشير إلى سبب محدد ومسؤول محدد. يشرح هذا الدليل الطريقة والمعادلات ومثالًا محسوبًا والقواعد المحاسبية المنطبقة، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما هي التكاليف المعيارية وتحليل الانحرافات؟' },
      { p: 'التكلفة المعيارية هي التكلفة المتوقعة لوحدة واحدة من المنتج في الظروف العادية. وتُبنى من قائمة المواد ومسار التشغيل: الكمية المعيارية لكل خامة مضروبة في سعرها المعياري، والساعات المعيارية للعمل أو الماكينة مضروبة في معدل معياري، ثم معدل تحميل للتكاليف الصناعية غير المباشرة. وبطاقة التكلفة المعيارية تعرض هذه البنود لكل منتج.' },
      { p: 'وللتكاليف المعيارية ثلاثة استخدامات: تقييم المخزون وتكلفة المبيعات بسرعة دون انتظار وصول كل تكلفة فعلية، وإعطاء المبيعات والتسعير مرجعًا ثابتًا، وتوفير أساس تحليل الانحرافات، وهو مصدر معظم القيمة الإدارية.' },
      { table: {
        caption: 'بطاقة تكلفة معيارية توضيحية لوحدة واحدة (أرقام افتراضية بوحدات نقدية)',
        head: ['عنصر التكلفة', 'الكمية المعيارية', 'السعر أو المعدل المعياري', 'التكلفة المعيارية للوحدة'],
        rows: [
          ['مواد مباشرة', '{lat}2.0{/lat} كجم', '{lat}40{/lat} للكيلوجرام', '{lat}80{/lat}'],
          ['أجور مباشرة', '{lat}0.5{/lat} ساعة', '{lat}30{/lat} للساعة', '{lat}15{/lat}'],
          ['تكاليف صناعية غير مباشرة ثابتة', 'وحدة واحدة', '{lat}50{/lat} للوحدة (موازنة {lat}60,000{/lat} لعدد {lat}1,200{/lat} وحدة)', '{lat}50{/lat}'],
          ['إجمالي التكلفة المعيارية', '', '', '{lat}145{/lat}']
        ]
      } },
      { h2: 'ماذا يقول معيار المخزون عن التكلفة المعيارية؟' },
      { p: 'يسمح معيار المحاسبة الدولي {lat}IAS 2{/lat} «المخزون» باستخدام أساليب مثل طريقة التكلفة المعيارية للتيسير إذا كانت النتائج تقارب التكلفة. ويضيف أن التكاليف المعيارية تأخذ في الحسبان المستويات العادية للمواد والمستلزمات والعمالة والكفاءة واستغلال الطاقة، وأنها تُراجع بانتظام وتُعدّل عند الحاجة في ضوء الظروف الجارية. ومعيار المحاسبة المصري رقم {lat}2{/lat} مبني على {lat}IAS 2{/lat}، فارجع إلى النص المصري لأي اختلاف محلي.' },
      { p: 'والنتيجة العملية أن التكلفة المعيارية ليست اختيارًا حرًا. فإن ارتفعت أسعار الخامات ولم يُحدّث المعيار، يكون المخزون المقيم بالمعياري أقل من حقيقته، وجزء من الانحرافات المسجلة في قائمة الدخل يخص المخزون. وفي كل تاريخ تقرير إما أن تحدّث المعايير أو توزع انحرافات المواد بين المخزون وتكلفة المبيعات ليقارب المخزون التكلفة الفعلية. أما المبالغ غير العادية، كالهالك غير العادي، فتبقى مصروفًا لأن المعيار يستبعدها من تكلفة المخزون.' },
      { h2: 'كيف تحسب انحراف سعر المواد وانحراف الكمية؟' },
      { p: 'انحرافات المواد تجيب عن سؤالين منفصلين: هل دفعنا السعر المعياري؟ وهل استخدمنا الكمية المعيارية لما أنتجناه فعلًا؟ وفي المعادلات التالية تعني النتيجة الموجبة انحرافًا ملائمًا والسالبة انحرافًا غير ملائم.' },
      { ul: [
        'انحراف سعر المواد = (السعر المعياري ناقص السعر الفعلي) مضروبًا في الكمية الفعلية. المسؤول: المشتريات، ومعها الخزينة حين يكون سعر الصرف هو المحرك.',
        'انحراف كمية المواد = (الكمية المعيارية للإنتاج الفعلي ناقص الكمية الفعلية المستخدمة) مضروبًا في السعر المعياري. المسؤول: الإنتاج.',
        'إجمالي انحراف المواد = التكلفة المعيارية للإنتاج الفعلي ناقص تكلفة المواد الفعلية، وهو مجموع انحرافي السعر والكمية.'
      ] },
      { p: 'وتحسب شركات كثيرة انحراف السعر عند الشراء لا عند الاستخدام، فيُحتفظ بالمخزون بالسعر المعياري من البداية، وهذا منطق حساب فروق الأسعار في معظم أنظمة تخطيط الموارد. وأيًا كان الاختيار، حدد نقطة الاحتساب مرة واحدة والتزم بها.' },
      { h2: 'كيف تحسب انحراف معدل الأجر وانحراف الكفاءة؟' },
      { p: 'تتبع انحرافات الأجور النمط نفسه بالساعات بدل الكيلوجرامات. انحراف المعدل = (المعدل المعياري ناقص المعدل الفعلي) مضروبًا في الساعات الفعلية، ويعكس عادة العمل الإضافي أو مزيج الدرجات الوظيفية أو تغير الأجور. وانحراف الكفاءة = (الساعات المعيارية للإنتاج الفعلي ناقص الساعات الفعلية) مضروبًا في المعدل المعياري، ويعكس التوقفات أو التدريب أو رداءة الخامات أو مسار تشغيل لم يعد يطابق أرض المصنع. وحيث تقود الماكينات العملية، طبق المنطق نفسه على ساعات الماكينة.' },
      { h2: 'كيف تُحسب انحرافات التكاليف الصناعية غير المباشرة؟' },
      { p: 'تُحمّل التكاليف الصناعية الثابتة على المنتجات بمعدل محدد مسبقًا على أساس الطاقة العادية. وحين تختلف التكلفة الفعلية أو الإنتاج الفعلي عن الموازنة يظهر نقص أو زيادة في التحميل، ويُقسم الفرق إلى انحرافين.' },
      { ul: [
        'انحراف الإنفاق للتكاليف الثابتة = التكاليف الثابتة المخططة ناقص التكاليف الثابتة الفعلية.',
        'انحراف الحجم للتكاليف الثابتة = (الإنتاج الفعلي ناقص الإنتاج المخطط) مضروبًا في معدل التحميل المعياري للوحدة.',
        'انحرافات التكاليف المتغيرة تتبع نمط المواد والأجور: انحراف إنفاق على الساعات الفعلية، وانحراف كفاءة على الساعات الموفرة أو المهدرة.'
      ] },
      { p: 'وانحراف الحجم هو نقطة التقاء محاسبة التكاليف بمعيار المخزون. فإن كان الإنتاج المخطط مساويًا للطاقة العادية وانخفض الإنتاج الفعلي عنها، فإن انحراف الحجم غير الملائم يمثل تكاليف غير محملة. ويقرر المعيار ألا يزيد نصيب الوحدة من التكاليف الثابتة بسبب انخفاض الإنتاج، وأن يُحمّل غير المحمل على مصروفات الفترة. وقواعد التحميل مفصلة في [[blog/manufacturing-overhead-allocation/|تحميل التكاليف الصناعية غير المباشرة والإنتاج تحت التشغيل]].' },
      { h2: 'مثال محسوب: انحرافات شهر واحد' },
      { p: 'باستخدام بطاقة التكلفة الافتراضية أعلاه، أنتج المصنع {lat}1,000{/lat} وحدة في الشهر (المخطط {lat}1,200{/lat})، واستخدم {lat}2,150{/lat} كجم من الخامة اشتراها بسعر {lat}42{/lat} للكيلوجرام، وعمل {lat}540{/lat} ساعة بمعدل {lat}32{/lat} للساعة، وتحمل تكاليف ثابتة فعلية {lat}62,000{/lat}. كل الأرقام توضيحية.' },
      { table: {
        caption: 'تحليل انحرافات الشهر (أرقام افتراضية؛ غ م = غير ملائم)',
        head: ['الانحراف', 'الحساب', 'النتيجة'],
        rows: [
          ['سعر المواد', '({lat}40{/lat} ناقص {lat}42{/lat}) × {lat}2,150{/lat} كجم', '{lat}4,300{/lat} غ م'],
          ['كمية المواد', '({lat}2,000{/lat} ناقص {lat}2,150{/lat} كجم) × {lat}40{/lat}', '{lat}6,000{/lat} غ م'],
          ['معدل الأجر', '({lat}30{/lat} ناقص {lat}32{/lat}) × {lat}540{/lat} ساعة', '{lat}1,080{/lat} غ م'],
          ['كفاءة العمل', '({lat}500{/lat} ناقص {lat}540{/lat} ساعة) × {lat}30{/lat}', '{lat}1,200{/lat} غ م'],
          ['إنفاق التكاليف الثابتة', '{lat}60,000{/lat} ناقص {lat}62,000{/lat}', '{lat}2,000{/lat} غ م'],
          ['حجم التكاليف الثابتة', '({lat}1,000{/lat} ناقص {lat}1,200{/lat} وحدة) × {lat}50{/lat}', '{lat}10,000{/lat} غ م'],
          ['الإجمالي', 'التكلفة المعيارية لـ {lat}1,000{/lat} وحدة {lat}145,000{/lat} مقابل فعلي {lat}169,580{/lat}', '{lat}24,580{/lat} غ م']
        ]
      } },
      { p: 'وحين تُقرأ الانحرافات معًا تحكي قصة. تجاوزت تكلفة المواد {lat}10,300{/lat}، منها {lat}6,000{/lat} من الكمية لا من السعر: استخدم المصنع خامة أكثر من التركيبة بنسبة {lat}7.5{/lat} في المئة، وهذا سؤال للإنتاج والجودة قبل أن يكون سؤالًا للمشتريات. وأكبر انحراف منفرد هو الحجم: نقص {lat}200{/lat} وحدة عن المخطط ترك {lat}10,000{/lat} من التكاليف الثابتة دون تحميل. وإن كانت {lat}1,200{/lat} وحدة هي الطاقة العادية، فهذه المبالغ مصروف للشهر ولا تدخل في مخزون آخر المدة.' },
      { quote: 'تقرير الانحرافات الذي لا يعتمده أحد مجرد عمليات حسابية؛ قيمته في الحوار الذي يفرضه بين المشتريات والإنتاج والمالية.' },
      { h2: 'لماذا تضلل الانحرافات أحيانًا؟' },
      { ul: [
        'معايير قديمة: إن كان السعر المعياري عمره سنة، فانحراف السعر يقيس التضخم وسعر الصرف لا أداء المشتريات.',
        'أساس خاطئ: حساب الكمية على الإنتاج المخطط بدل الفعلي يخلط الحجم بالكفاءة.',
        'مقايضات مخفية: الخامة الأرخص تعطي انحراف سعر ملائمًا وانحراف كمية غير ملائم أكبر.',
        'أخطاء قائمة المواد: غياب نسب الهالك أو وحدات قياس خاطئة يخلق انحرافات كمية دائمة لا يبحثها أحد.',
        'التوقيت: الخامات المصروفة لأوامر ما زالت مفتوحة تبقى في الإنتاج تحت التشغيل، فلا تظهر الانحرافات إلا عند إقفال الأوامر.'
      ] },
      { h2: 'كيف تطبق التكاليف المعيارية في {lat}Odoo{/lat}؟' },
      { p: 'في {lat}Odoo{/lat} تُحدد طريقة التكلفة على فئة المنتج: السعر المعياري أو متوسط التكلفة أو الوارد أولًا صادر أولًا. وفي السعر المعياري تُقيّم المنتجات بالتكلفة المسجلة في بطاقة المنتج. وتميز وثائق التصنيع في {lat}Odoo{/lat} بين تكلفة أمر التصنيع المبنية على إعداد قائمة المواد، والتكلفة الحقيقية التي يُعاد حسابها بعد الإنتاج من الكميات الفعلية للمكونات ومدد أوامر العمل والتكلفة بالساعة. وتُحدد التكلفة بالساعة في نموذج مركز العمل.' },
      { ol: [
        'حدد طريقة التكلفة لكل فئة منتجات مع محاسبك؛ يجوز اختلاف الطرق بين الفئات لكن عن قصد.',
        'حافظ على قوائم المواد ومسارات التشغيل محدثة، بما فيها نسب الهالك، ليعكس المعيار التركيبة الحقيقية.',
        'اضبط تكلفة الساعة لمراكز العمل والموظفين على معدلات معيارية تُراجع سنويًا على الأقل.',
        'استخدم تحليل تكلفة أمر التصنيع لمقارنة التكلفة المتوقعة بالحقيقية لكل أمر، وراجع الأوامر ذات الفروق الكبيرة.',
        'مع التقييم الآلي للمخزون، اضبط حساب فروق الأسعار وراجعه شهريًا، ففيه تتجمع انحرافات أسعار الشراء.',
        'في كل تاريخ تقرير راجع المعايير مقابل التكاليف الفعلية الحديثة وحدّثها أو وزع الانحرافات، ليقارب المخزون التكلفة.'
      ] },
      { p: 'وتختلف أسماء الحقول والقيود بين إصدارات {lat}Odoo{/lat}، فتأكد منها في إصدارك. والمفاضلة بين الطرق مشروحة في [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat}: الوارد أولًا ومتوسط التكلفة]]، والسلوك الأحدث في [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]].' },
      { h2: 'ماذا تغطي مراجعة الانحرافات الشهرية؟' },
      { ul: [
        'ملخص انحرافات في صفحة واحدة حسب العنصر وخط الإنتاج، مع تفسير أكبر خمسة انحرافات من أصحابها.',
        'حد للبحث تعتمده الإدارة، وسجل للتفسيرات والإجراءات.',
        'التحقق من مطابقة أوامر التصنيع المفتوحة والإنتاج تحت التشغيل مع الدفاتر قبل قراءة الانحرافات.',
        'قرار ربع سنوي بالمعايير الواجب تحديثها، تعتمده المالية والعمليات.',
        'ربط بتقرير الهوامش، لترى المبيعات تكلفة المنتج بمعيار جارٍ.'
      ] },
      { p: 'وضوابط التصنيع في {lat}Odoo{/lat} مغطاة أيضًا في [[blog/academy-manufacturing-quality/|دليل الأكاديمية لضوابط التصنيع والجودة]]، وتسلسل الإقفال في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في {lat}Odoo{/lat}]].' },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تُعد {lat}MFT{/lat} تكاليف المنتجات في تصنيع {lat}Odoo{/lat}، وتبني بطاقات التكلفة المعيارية من قوائم المواد ومسارات التشغيل، وتصمم تقرير الانحرافات الشهري، وتطابق الإنتاج تحت التشغيل والمخزون مع الدفاتر. ويمكن للمراجعة الداخلية أن تختبر هل تُراجع المعايير وتُبحث الانحرافات. وتفحص منصة {lat}SEG{/lat} ضوابط التصنيع في {lat}Odoo{/lat} للقراءة فقط، مثل وجود قوائم مواد نشطة وأوامر عمل على أوامر التصنيع وحساب مستقل للإنتاج تحت التشغيل. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية.' }
    ],
    faq: [
      { q: 'ما الفرق بين التكاليف المعيارية والتكاليف الفعلية؟', a: 'التكاليف الفعلية تقيّم الإنتاج بما أُنفق فعلًا، وهي تصل متأخرة وتتقلب. والتكاليف المعيارية تقيّمه بتكاليف محددة مسبقًا وتسجل الفرق انحرافات. ويستخدم كثير من المصانع المعياري للتقييم اليومي ويحلل الانحرافات شهريًا.' },
      { q: 'هل الانحراف الملائم جيد دائمًا؟', a: 'لا. انحراف سعر ملائم من خامة أرخص وأقل جودة قد يسبب انحراف كمية غير ملائم أكبر، وانحراف أجور ملائم قد يأتي من تخطي فحوص الجودة. اقرأ الانحرافات معًا.' },
      { q: 'هل يجوز تقييم المخزون بالتكلفة المعيارية في القوائم المالية؟', a: 'يسمح {lat}IAS 2{/lat} بطريقة التكلفة المعيارية إذا قاربت النتيجة التكلفة الفعلية، ويشترط مراجعة المعايير بانتظام وتعديلها عند الحاجة. فإن كانت المعايير قديمة، فحدّثها أو وزع الانحرافات بين المخزون وتكلفة المبيعات.' },
      { q: 'أين تظهر الانحرافات في القوائم المالية؟', a: 'الانحرافات العادية تُدرج عادة في تكلفة المبيعات أو توزع بينها وبين المخزون ليقارب المخزون التكلفة. أما التكاليف الثابتة غير المحملة بسبب انخفاض الإنتاج والهالك غير العادي فتُحمّل على مصروفات الفترة.' },
      { q: 'كم مرة نحدّث التكاليف المعيارية؟', a: 'لا يحدد المعيار تكرارًا، بل يشترط المراجعة المنتظمة. وعمليًا تراجعها مصانع كثيرة سنويًا وتحدّثها قبل ذلك إذا تغيرت أسعار الخامات أو سعر الصرف أو التركيبات تغيرًا كبيرًا.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون (صفحة المعيار والملخص)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، النص الكامل لمعيار {lat}IAS 2{/lat} (إصدار المعايير {lat}2026{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias2.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، ملف مصر (استخدام معايير {lat}IFRS{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: '{lat}Odoo{/lat}، تكاليف أوامر التصنيع (وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' },
      { label: 'جامعة الملك سعود، مادة أعضاء هيئة التدريس عن نماذج انحرافات المواد والأجور', url: 'https://faculty.ksu.edu.sa/sites/default/files/lfsl_lsds-nmwdhj_nhrft_lmwd.pdf' }
    ]
  }
};
