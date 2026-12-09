// 69. Cost-based product pricing: cost-plus vs contribution vs value pricing, and how to get the true product cost from the books and Odoo
module.exports = {
  en: {
    slug: 'product-pricing-cost-plus',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a product cost built as stacked layers, materials, labour, overhead and selling costs, with a price line above the stack and the gap between them highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Cost-plus pricing: how to price products from their true cost, and when contribution or value pricing is better',
    metaTitle: 'Cost-Plus Pricing: How to Price Products From True Cost',
    dek: 'Many companies set prices by adding a percentage to a cost figure nobody has checked. This guide explains cost-plus, contribution and value pricing, how markup differs from margin, and how to build the true cost of a product from the books and Odoo before you add anything to it.',
    description: 'Cost-plus pricing explained: full cost vs marginal cost-plus, markup vs margin, contribution and value pricing, and how to get the true product cost from Odoo.',
    keywords: [
      'cost-plus pricing',
      'product pricing strategy',
      'how to price a product',
      'markup vs margin',
      'full cost vs marginal cost pricing',
      'value-based pricing',
      'product cost calculation Odoo'
    ],
    about: ['Cost-plus pricing', 'Product costing', 'Absorption costing', 'Contribution pricing', 'Odoo inventory valuation and manufacturing costs'],
    answer: 'Cost-plus pricing sets the selling price by adding a markup to the product’s cost. It is only as good as the cost behind it, so first build the true unit cost: materials, landed costs, direct labour, overhead absorbed at normal capacity and a selling and administration share. Then treat cost-plus as the floor for normal pricing, contribution as the floor for one-off offers, and customer value as the ceiling.',
    takeaways: [
      'Cost-plus is simple and defensible, but ACCA notes that it does not guarantee any units will sell and can underestimate what customers would pay.',
      'Markup and margin are not the same: a 25% markup on cost is a 20% margin on price. Mixing them up is one of the most common pricing errors.',
      'Absorb fixed production overhead at normal capacity, as IAS 2 requires for inventory; spreading it over a temporarily low volume pushes prices up exactly when demand is weak.',
      'Marginal (contribution) pricing is the right floor for short-term or special orders, provided they do not displace full-price sales.',
      'In Odoo, product cost comes from inventory valuation, landed costs and, for manufacturers, bills of materials and work centre costs; check them before trusting any margin report.'
    ],
    body: [
      { p: 'Ask how a product’s price was set and the answer is often “cost plus thirty percent”. Ask how the cost was calculated and the answer becomes less certain: last year’s purchase price, a spreadsheet from the previous accountant, or the standard cost in the system that has not been updated since go-live. A markup on the wrong cost gives the wrong price, no matter how carefully the markup was chosen.' },
      { p: 'This guide covers the three pricing logics every finance manager should be able to explain to an owner: cost-plus, contribution and value pricing. It then shows how to build the true product cost from the ledger and from Odoo, with an illustrative worked example.' },
      { h2: 'What is cost-plus pricing?' },
      { p: 'Cost-plus pricing sets a selling price by adding a predetermined markup to a measure of cost. ACCA’s pricing article distinguishes full cost-plus, where the markup is added to the full absorption cost per unit, from marginal cost-plus, where the markup is added to variable cost. Its worked example adds a 25% markup to a marginal cost and a 20% markup to a full absorption cost, and it stresses two weaknesses: cost-plus does not guarantee that any units will sell, and a cost-based price can underestimate what customers are willing to pay.' },
      { p: 'Its strengths are real. Cost-plus is easy to explain, easy to apply across a large catalogue, and protects against selling below cost when the cost is right. That last condition is where most companies fail.' },
      { h2: 'What is the difference between markup and margin?' },
      { p: 'Markup is profit as a percentage of cost; margin is profit as a percentage of selling price. On a cost of 80 and a price of 100, the markup is 25% and the margin is 20%. The conversion is fixed: margin = markup divided by (1 plus markup), and markup = margin divided by (1 minus margin).' },
      { table: {
        caption: 'Markup and margin equivalents',
        head: ['Markup on cost', 'Equivalent margin on price', 'Target margin on price', 'Required markup on cost'],
        rows: [
          ['20%', 'about 16.7%', '20%', '25%'],
          ['25%', '20%', '25%', 'about 33.3%'],
          ['33.3%', '25%', '30%', 'about 42.9%'],
          ['50%', 'about 33.3%', '40%', 'about 66.7%'],
          ['100%', '50%', '50%', '100%']
        ]
      } },
      { p: 'If the owner sets a target gross margin of 30% and the sales team applies a 30% markup, actual margin will be about 23%. Agree in writing which measure the price list uses.' },
      { h2: 'How do you build the true cost of a product?' },
      { p: 'Build the unit cost in layers, from the most certain to the most judgemental. The illustrative example below uses invented round numbers for teaching, in currency units per unit, for a manufacturer with a normal capacity of 40,000 units a year.' },
      { table: {
        caption: 'Illustrative unit cost build-up (invented figures for teaching)',
        head: ['Layer', 'What it includes', 'Per unit'],
        rows: [
          ['Direct materials', 'Components at purchase price plus landed costs (freight, customs, insurance)', '30'],
          ['Direct labour', 'Production time per unit times the loaded hourly rate', '10'],
          ['Variable production overhead', 'Energy, consumables and maintenance that vary with output', '5'],
          ['Variable cost of production', 'Sum of the three lines above', '45'],
          ['Fixed production overhead', '600,000 per year absorbed over normal capacity of 40,000 units', '15'],
          ['Full production cost', 'Variable cost plus absorbed fixed production overhead', '60'],
          ['Selling and administration share', 'Allocated on a stated basis, for pricing only, not for inventory', '10'],
          ['Full cost for pricing', 'Production cost plus selling and administration share', '70']
        ]
      } },
      { p: 'On this cost, a 25% markup on full cost gives a price of 87.5, a margin of 20%. A target gross margin of 25% on production cost gives a price of 60 divided by 0.75 = 80. The same product, two pricing rules, two different prices: the rule must be explicit.' },
      { h2: 'Why does normal capacity matter so much?' },
      { p: 'IAS 2 Inventories requires fixed production overhead to be allocated to inventory on the basis of the normal capacity of the production facilities, and states that the amount allocated to each unit is not increased because of low production or idle plant; unallocated overhead is expensed in the period. That rule exists for inventory valuation, but it is also sound pricing logic; [[blog/manufacturing-overhead-allocation/|manufacturing overhead allocation]] explains the absorption methods.' },
      { p: 'Continue the example. If output falls to 30,000 units in a weak year and the company spreads the 600,000 over actual output, fixed overhead becomes 20 per unit, full cost rises to 75, and cost-plus pushes the price up just when demand is weak, which loses more volume and raises unit cost again. Absorbing at normal capacity keeps the unit cost stable and shows the under-used capacity as what it is: a cost of idle capacity for management to address, not a reason to raise prices. Inventory valuation in Odoo is covered in [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO in Odoo]] and [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]].' },
      { h2: 'When is contribution pricing the better floor?' },
      { p: 'For a one-off order, a spare-capacity deal or a short promotion, the relevant cost is the additional cost the order causes. In the example, that is the variable cost of 45 (plus any extra delivery or set-up). Any price above 45 adds contribution towards fixed costs that will be incurred anyway. ACCA’s pricing material makes the same distinction between full cost-plus and marginal cost-plus, noting that marginal cost-plus is easier to apply when variable cost is readily identifiable.' },
      { p: 'Two conditions apply: the order must not displace sales at full price, and it must not reset regular customers’ expectations. A contribution price offered to a regular customer quickly becomes the regular price. [[blog/break-even-analysis/|Break-even analysis]] shows how many extra units a lower price needs to leave profit unchanged.' },
      { h2: 'Where does value-based pricing fit?' },
      { p: 'Cost tells you the minimum you can accept; it does not tell you what the customer will pay. Value-based pricing starts from the customer: the alternatives available, competitors’ prices, the cost the product saves the customer, and the risk it removes. ACCA’s strategy material describes cost-based prices as a starting point that needs a reality check against demand and competitor prices. In practice, the strongest pricing policies use all three logics:' },
      { ul: [
        'Value and competition set the ceiling: the price the market will accept.',
        'Full cost-plus sets the floor for normal, recurring business.',
        'Contribution sets the absolute floor for exceptional, incremental orders.',
        'The price list sits between floor and ceiling, and the gap is the room for negotiation.'
      ] },
      { quote: 'Cost tells you where to stop negotiating. It does not tell you where to start.' },
      { h2: 'How do you get product costs from Odoo?' },
      { ul: [
        'Inventory valuation: product categories set the costing method (standard, average or FIFO) and whether valuation is automated; the cost field on the product reflects that method.',
        'Landed costs: Odoo’s documentation describes landed costs as the way to add freight, insurance and customs duties to the valuation of received products; without them, imported product costs are understated.',
        'Manufacturing: Odoo’s manufacturing documentation describes the expected cost of a manufacturing order from the bill of materials and operations, and a Compute Price from BoM action that resets a product’s cost to the expected cost from its components and operations.',
        'Work centres: operation costs depend on the cost rates set on work centres; if they are zero, labour and machine time are missing from the product cost.',
        'Margins: compare sales price with cost per product and customer using the sales and invoicing analysis, and check the totals against the gross profit in the Profit and Loss.'
      ] },
      { p: 'Before relying on any margin report, reconcile stock valuation to the balance sheet and confirm that landed costs and work centre rates are complete; [[blog/landed-cost-import-egypt-saudi/|landed cost for importers]] and [[blog/odoo-manufacturing-costing/|Odoo manufacturing costing]] go into the detail. Our [[blog/inventory-count-audit-program/|inventory count programme]] and [[blog/month-end-close-checklist-odoo/|month-end close checklist]] include these checks.' },
      { h2: 'Which pricing mistakes are most common?' },
      { ul: [
        'Applying a markup when the owner meant a margin, or the reverse.',
        'Using purchase price without freight, customs and other landed costs.',
        'Standard costs in the system that were never updated after supplier price changes.',
        'Spreading fixed overhead over a temporarily low volume, then raising prices into a weak market.',
        'Granting contribution-level prices to regular customers, which erodes the full-price base.'
      ] },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/business-analysis/|business analysis team]] rebuilds product costs from your ledger and Odoo, including landed costs, bills of materials and overhead absorption, and produces margin analysis by product and customer. Our [[services/financial-consulting/|financial consulting team]] then works with management on the pricing policy: floor, list price and discount authority. Pricing decisions remain with management. To see where pricing sits in the wider set of measures, read [[blog/financial-kpis-for-business-owners/|financial KPIs for business owners]].' },
      { p: 'This article is general information as of 9 December 2026. All figures are illustrative and invented for teaching. IAS 2 governs inventory valuation in financial statements; pricing policy is a management decision and may use different cost definitions, provided they are stated.' }
    ],
    faq: [
      { q: 'What is the cost-plus pricing formula?', a: 'Selling price = unit cost times (1 plus markup percentage). The unit cost can be full cost or variable cost, which is why the policy must state which cost base and which markup it uses.' },
      { q: 'What is the difference between markup and margin?', a: 'Markup is profit as a percentage of cost; margin is profit as a percentage of selling price. A 25% markup equals a 20% margin. To reach a target margin, divide cost by (1 minus the margin).' },
      { q: 'What are the disadvantages of cost-plus pricing?', a: 'It ignores what customers are willing to pay and what competitors charge, it does not guarantee sales, and it depends on an accurate cost. If fixed overhead is spread over low volumes, it can push prices up when demand is weak.' },
      { q: 'Should fixed costs be included in the price?', a: 'For normal, recurring pricing, yes: prices must cover fixed costs over time. For one-off orders using spare capacity, the relevant floor is the variable or incremental cost, provided the order does not displace full-price sales.' },
      { q: 'How do I find the cost of a product in Odoo?', a: 'The product’s cost field reflects its costing method and inventory valuation. Check that landed costs are applied to imports and, for manufactured products, that the bill of materials and work centre cost rates are complete before relying on the cost.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Pricing 2, practical aspects', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/pricing-2.html' },
      { label: 'ACCA, Student Accountant: Strategy and pricing (Paper P3)', url: 'https://www.accaglobal.com/content/dam/acca/global/pdf/sa_feb11_P3_strategy_pricing.pdf' },
      { label: 'ACCA, Performance Management (PM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/studyguides/pm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'IFRS Foundation, IAS 2 Inventories', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2023/issued/ias2.html' },
      { label: 'Odoo documentation, Landed costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
      { label: 'Odoo documentation, Manufacturing order costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  },
  ar: {
    slug: 'product-pricing-cost-plus',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر تكلفة منتج مبنية في طبقات متراصة، المواد والعمالة والتكاليف غير المباشرة وتكاليف البيع، وفوقها خط السعر، والفجوة بينهما مميزة باللون السماوي.' },
    date: '2026-12-09',
    title: 'تسعير المنتجات على أساس التكلفة: كيف تسعّر من التكلفة الحقيقية، ومتى يكون تسعير المساهمة أو القيمة أفضل',
    metaTitle: 'تسعير المنتجات على أساس التكلفة زائد هامش الربح',
    dek: 'تحدد شركات كثيرة أسعارها بإضافة نسبة إلى رقم تكلفة لم يتحقق منه أحد. يشرح هذا الدليل التسعير بالتكلفة زائد هامش، وتسعير المساهمة، والتسعير بالقيمة، والفرق بين نسبة الإضافة وهامش الربح، وكيف تبني التكلفة الحقيقية للمنتج من الدفاتر ومن أودو قبل أن تضيف إليها أي شيء.',
    description: 'التسعير على أساس التكلفة: التكلفة الكلية مقابل المتغيرة، ونسبة الإضافة مقابل هامش الربح، وتسعير المساهمة والقيمة، وكيف تحسب تكلفة المنتج الحقيقية من أودو.',
    keywords: [
      'التسعير على أساس التكلفة',
      'تسعير المنتجات',
      'التسعير بالتكلفة زائد هامش',
      'طريقة تسعير المنتجات',
      'الفرق بين نسبة الإضافة وهامش الربح',
      'التسعير على أساس القيمة',
      'حساب تكلفة المنتج في أودو'
    ],
    about: ['التسعير على أساس التكلفة', 'محاسبة تكاليف المنتجات', 'التكاليف الكلية (الاستيعابية)', 'تسعير المساهمة', 'تقييم المخزون وتكاليف التصنيع في {lat}Odoo{/lat}'],
    answer: 'التسعير على أساس التكلفة يحدد سعر البيع بإضافة نسبة إلى تكلفة المنتج، وجودته من جودة التكلفة التي يقوم عليها. فابنِ أولًا تكلفة الوحدة الحقيقية: المواد، وتكاليف الاستيراد والشحن، والعمالة المباشرة، والتكاليف الصناعية غير المباشرة المحمّلة على الطاقة العادية، وحصة من مصروفات البيع والإدارة. ثم اعتبر التكلفة زائد هامش حدًا أدنى للتسعير المعتاد، والمساهمة حدًا أدنى للعروض الاستثنائية، وقيمة المنتج لدى العميل سقفًا.',
    takeaways: [
      'التسعير بالتكلفة زائد هامش بسيط ويمكن الدفاع عنه، لكن {lat}ACCA{/lat} تشير إلى أنه لا يضمن بيع أي وحدة، وقد يقلل مما يرغب العميل في دفعه.',
      'نسبة الإضافة ليست هامش الربح: إضافة {lat}25%{/lat} على التكلفة تعادل هامش {lat}20%{/lat} من السعر. والخلط بينهما من أكثر أخطاء التسعير شيوعًا.',
      'حمّل التكاليف الصناعية الثابتة على الطاقة العادية كما يشترط معيار المحاسبة الدولي {lat}2{/lat} للمخزون؛ فتوزيعها على حجم منخفض مؤقتًا يرفع الأسعار في وقت ضعف الطلب تحديدًا.',
      'التسعير الحدي (تسعير المساهمة) هو الحد الأدنى الصحيح للطلبيات قصيرة الأجل أو الخاصة، بشرط ألا تحل محل مبيعات بالسعر الكامل.',
      'في أودو تأتي تكلفة المنتج من تقييم المخزون وتكاليف الاستيراد، وللمصنّعين من قوائم المواد وتكاليف مراكز العمل؛ فتحقق منها قبل الوثوق بأي تقرير هوامش.'
    ],
    body: [
      { p: 'اسأل كيف حُدد سعر منتج ما، وكثيرًا ما تكون الإجابة «التكلفة زائد ثلاثين في المئة». ثم اسأل كيف حُسبت التكلفة، فتصبح الإجابة أقل يقينًا: سعر شراء العام الماضي، أو جدول من المحاسب السابق، أو التكلفة المعيارية في النظام التي لم تُحدّث منذ بدء التشغيل. ونسبة إضافة على تكلفة خاطئة تعطي سعرًا خاطئًا، مهما كانت النسبة مختارة بعناية.' },
      { p: 'يغطي هذا الدليل منطق التسعير الثلاثي الذي ينبغي لكل مدير مالي أن يستطيع شرحه لصاحب الشركة: التكلفة زائد هامش، والمساهمة، والقيمة. ثم يبين كيف تبني التكلفة الحقيقية للمنتج من الدفتر العام ومن أودو، مع مثال توضيحي محلول.' },
      { h2: 'ما التسعير على أساس التكلفة زائد هامش؟' },
      { p: 'التسعير بالتكلفة زائد هامش يحدد سعر البيع بإضافة نسبة محددة مسبقًا إلى مقياس للتكلفة. وتميز مقالة {lat}ACCA{/lat} عن التسعير بين التكلفة الكلية زائد هامش، حيث تُضاف النسبة إلى التكلفة الاستيعابية الكاملة للوحدة، والتكلفة الحدية زائد هامش، حيث تُضاف النسبة إلى التكلفة المتغيرة. ويضيف مثالها المحلول نسبة {lat}25%{/lat} إلى تكلفة حدية، ونسبة {lat}20%{/lat} إلى تكلفة استيعابية كاملة، ويؤكد ضعفين: أن التسعير بالتكلفة لا يضمن بيع أي وحدة، وأن السعر المبني على التكلفة قد يقلل مما يرغب العملاء في دفعه.' },
      { p: 'ومزاياه حقيقية: سهل الشرح، وسهل التطبيق على قائمة منتجات كبيرة، ويحمي من البيع بأقل من التكلفة حين تكون التكلفة صحيحة. وهذا الشرط الأخير هو ما تخفق فيه معظم الشركات.' },
      { h2: 'ما الفرق بين نسبة الإضافة وهامش الربح؟' },
      { p: 'نسبة الإضافة هي الربح كنسبة من التكلفة، وهامش الربح هو الربح كنسبة من سعر البيع. فعلى تكلفة {lat}80{/lat} وسعر {lat}100{/lat}، نسبة الإضافة {lat}25%{/lat} والهامش {lat}20%{/lat}. والتحويل ثابت: الهامش = نسبة الإضافة ÷ ({lat}1{/lat} زائد نسبة الإضافة)، ونسبة الإضافة = الهامش ÷ ({lat}1{/lat} ناقص الهامش).' },
      { table: {
        caption: 'ما يعادل نسبة الإضافة من هامش الربح',
        head: ['نسبة الإضافة على التكلفة', 'الهامش المعادل من السعر', 'الهامش المستهدف من السعر', 'نسبة الإضافة المطلوبة على التكلفة'],
        rows: [
          ['{lat}20%{/lat}', 'نحو {lat}16.7%{/lat}', '{lat}20%{/lat}', '{lat}25%{/lat}'],
          ['{lat}25%{/lat}', '{lat}20%{/lat}', '{lat}25%{/lat}', 'نحو {lat}33.3%{/lat}'],
          ['{lat}33.3%{/lat}', '{lat}25%{/lat}', '{lat}30%{/lat}', 'نحو {lat}42.9%{/lat}'],
          ['{lat}50%{/lat}', 'نحو {lat}33.3%{/lat}', '{lat}40%{/lat}', 'نحو {lat}66.7%{/lat}'],
          ['{lat}100%{/lat}', '{lat}50%{/lat}', '{lat}50%{/lat}', '{lat}100%{/lat}']
        ]
      } },
      { p: 'فإذا حدد صاحب الشركة هامش ربح إجماليًا مستهدفًا {lat}30%{/lat} وطبق فريق المبيعات نسبة إضافة {lat}30%{/lat}، فسيكون الهامش الفعلي نحو {lat}23%{/lat}. فاتفقوا كتابة على المقياس الذي تستخدمه قائمة الأسعار.' },
      { h2: 'كيف تبني التكلفة الحقيقية للمنتج؟' },
      { p: 'ابنِ تكلفة الوحدة في طبقات، من الأكثر يقينًا إلى الأكثر اعتمادًا على التقدير. ويستخدم المثال التوضيحي التالي أرقامًا مختلقة مقربة لأغراض التعليم، بالوحدات النقدية للوحدة، لمنشأة صناعية طاقتها العادية {lat}40,000{/lat} وحدة سنويًا.' },
      { table: {
        caption: 'بناء توضيحي لتكلفة الوحدة (أرقام مختلقة لأغراض التعليم)',
        head: ['الطبقة', 'ما تتضمنه', 'للوحدة'],
        rows: [
          ['المواد المباشرة', 'المكونات بسعر الشراء مضافًا إليها تكاليف الاستيراد (الشحن والجمارك والتأمين)', '{lat}30{/lat}'],
          ['العمالة المباشرة', 'زمن الإنتاج للوحدة مضروبًا في تكلفة الساعة المحمّلة', '{lat}10{/lat}'],
          ['التكاليف الصناعية المتغيرة', 'الطاقة والمستهلكات والصيانة التي تتغير مع الإنتاج', '{lat}5{/lat}'],
          ['التكلفة المتغيرة للإنتاج', 'مجموع البنود الثلاثة السابقة', '{lat}45{/lat}'],
          ['التكاليف الصناعية الثابتة', '{lat}600,000{/lat} سنويًا محمّلة على طاقة عادية قدرها {lat}40,000{/lat} وحدة', '{lat}15{/lat}'],
          ['تكلفة الإنتاج الكاملة', 'التكلفة المتغيرة زائد التكاليف الصناعية الثابتة المحمّلة', '{lat}60{/lat}'],
          ['حصة البيع والإدارة', 'موزعة على أساس معلن، للتسعير فقط لا لتقييم المخزون', '{lat}10{/lat}'],
          ['التكلفة الكاملة للتسعير', 'تكلفة الإنتاج زائد حصة البيع والإدارة', '{lat}70{/lat}']
        ]
      } },
      { p: 'على هذه التكلفة، نسبة إضافة {lat}25%{/lat} على التكلفة الكاملة تعطي سعرًا قدره {lat}87.5{/lat} بهامش {lat}20%{/lat}. أما هامش ربح إجمالي مستهدف {lat}25%{/lat} على تكلفة الإنتاج فيعطي سعرًا قدره {lat}60 ÷ 0.75 = 80{/lat}. المنتج نفسه، وقاعدتان للتسعير، وسعران مختلفان: يجب أن تكون القاعدة صريحة.' },
      { h2: 'لماذا تهم الطاقة العادية إلى هذا الحد؟' },
      { p: 'يشترط معيار المحاسبة الدولي {lat}2{/lat} «المخزون» تحميل التكاليف الصناعية الثابتة على المخزون على أساس الطاقة العادية لمرافق الإنتاج، وينص على ألا يزيد المبلغ المحمّل على كل وحدة بسبب انخفاض الإنتاج أو تعطل المصنع، وأن تُثبت التكاليف غير المحمّلة مصروفًا في الفترة. وهذه القاعدة وُضعت لتقييم المخزون، لكنها أيضًا منطق تسعير سليم؛ ويشرح مقال [[blog/manufacturing-overhead-allocation/|تحميل التكاليف الصناعية غير المباشرة]] طرق التحميل.' },
      { p: 'أكمل المثال: إذا انخفض الإنتاج إلى {lat}30,000{/lat} وحدة في عام ضعيف ووزعت الشركة الـ {lat}600,000{/lat} على الإنتاج الفعلي، تصبح التكاليف الثابتة {lat}20{/lat} للوحدة، وترتفع التكلفة الكاملة إلى {lat}75{/lat}، ويدفع التسعير بالتكلفة السعر إلى الأعلى في وقت ضعف الطلب تحديدًا، فيُفقد مزيد من الحجم وترتفع تكلفة الوحدة مجددًا. أما التحميل على الطاقة العادية فيبقي تكلفة الوحدة مستقرة، ويُظهر الطاقة غير المستغلة على حقيقتها: تكلفة طاقة عاطلة تعالجها الإدارة، لا سببًا لرفع الأسعار. وتقييم المخزون في أودو مشروح في [[blog/odoo-inventory-valuation-fifo-avco/|طريقتي الوارد أولًا والمتوسط المرجح في أودو]] و[[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في أودو {lat}20{/lat}]].' },
      { h2: 'متى يكون تسعير المساهمة هو الحد الأدنى الأفضل؟' },
      { p: 'في الطلبية الواحدة، أو صفقة الطاقة الفائضة، أو العرض الترويجي القصير، التكلفة الملائمة هي التكلفة الإضافية التي تسببها الطلبية. وفي المثال هي التكلفة المتغيرة {lat}45{/lat} (زائد أي تكاليف توصيل أو تجهيز إضافية). وأي سعر فوق {lat}45{/lat} يضيف هامش مساهمة يغطي تكاليف ثابتة ستُتكبد على أي حال. وتفرق مواد {lat}ACCA{/lat} عن التسعير بين التكلفة الكلية زائد هامش والتكلفة الحدية زائد هامش، وتشير إلى أن الثانية أسهل تطبيقًا حين تكون التكلفة المتغيرة واضحة.' },
      { p: 'وينطبق شرطان: ألا تحل الطلبية محل مبيعات بالسعر الكامل، وألا تعيد ضبط توقعات العملاء المنتظمين. فسعر المساهمة المقدم لعميل منتظم يصبح سريعًا سعره المعتاد. ويبين [[blog/break-even-analysis/|تحليل نقطة التعادل]] كم وحدة إضافية يحتاجها السعر الأقل ليبقى الربح كما هو.' },
      { h2: 'أين يقع التسعير على أساس القيمة؟' },
      { p: 'التكلفة تخبرك بالحد الأدنى الذي تقبله، ولا تخبرك بما سيدفعه العميل. والتسعير على أساس القيمة يبدأ من العميل: البدائل المتاحة، وأسعار المنافسين، والتكلفة التي يوفرها المنتج على العميل، والمخاطر التي يزيلها. وتصف مادة {lat}ACCA{/lat} عن الاستراتيجية الأسعار المبنية على التكلفة بأنها نقطة بداية تحتاج اختبار واقعية مقابل الطلب وأسعار المنافسين. وعمليًا تستخدم أقوى سياسات التسعير المنطق الثلاثي معًا:' },
      { ul: [
        'القيمة والمنافسة تضعان السقف: السعر الذي يقبله السوق.',
        'التكلفة الكاملة زائد هامش تضع الحد الأدنى للنشاط المعتاد المتكرر.',
        'المساهمة تضع الحد الأدنى المطلق للطلبيات الاستثنائية الإضافية.',
        'قائمة الأسعار تقع بين الحد الأدنى والسقف، والفجوة هي مساحة التفاوض.'
      ] },
      { quote: 'التكلفة تخبرك أين تتوقف عن التفاوض، ولا تخبرك من أين تبدأ.' },
      { h2: 'كيف تحصل على تكاليف المنتجات من أودو؟' },
      { ul: [
        'تقييم المخزون: فئات المنتجات تحدد طريقة التكلفة (المعيارية أو المتوسط أو الوارد أولًا) وهل التقييم آلي؛ وحقل التكلفة في المنتج يعكس هذه الطريقة.',
        'تكاليف الاستيراد: يصف توثيق {lat}Odoo{/lat} خاصية التكاليف الإضافية بأنها وسيلة إضافة الشحن والتأمين والرسوم الجمركية إلى قيمة المنتجات المستلمة؛ وبدونها تكون تكلفة المنتجات المستوردة أقل من حقيقتها.',
        'التصنيع: يصف توثيق التصنيع في {lat}Odoo{/lat} التكلفة المتوقعة لأمر التصنيع من قائمة المواد والعمليات، وإجراء احتساب السعر من قائمة المواد الذي يعيد ضبط تكلفة المنتج على التكلفة المتوقعة من مكوناته وعملياته.',
        'مراكز العمل: تكاليف العمليات تعتمد على معدلات التكلفة المحددة في مراكز العمل؛ فإذا كانت صفرًا غاب وقت العمالة والآلات عن تكلفة المنتج.',
        'الهوامش: قارن سعر البيع بالتكلفة لكل منتج وعميل من تحليل المبيعات والفواتير، وطابق الإجماليات مع مجمل الربح في قائمة الدخل.'
      ] },
      { p: 'وقبل الاعتماد على أي تقرير هوامش، طابق تقييم المخزون مع المركز المالي، وتأكد من اكتمال تكاليف الاستيراد ومعدلات مراكز العمل؛ ويتناول مقالا [[blog/landed-cost-import-egypt-saudi/|تكلفة الاستيراد في مصر والسعودية]] و[[blog/odoo-manufacturing-costing/|تكاليف التصنيع في أودو]] التفاصيل. ويتضمن [[blog/inventory-count-audit-program/|برنامج جرد المخزون]] و[[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري]] هذه الفحوص.' },
      { h2: 'ما أكثر أخطاء التسعير شيوعًا؟' },
      { ul: [
        'تطبيق نسبة إضافة بينما قصد صاحب الشركة هامش ربح، أو العكس.',
        'استخدام سعر الشراء دون الشحن والجمارك وتكاليف الاستيراد الأخرى.',
        'تكاليف معيارية في النظام لم تُحدّث بعد تغير أسعار الموردين.',
        'توزيع التكاليف الثابتة على حجم منخفض مؤقتًا، ثم رفع الأسعار في سوق ضعيفة.',
        'منح العملاء المنتظمين أسعارًا بمستوى المساهمة، مما يآكل قاعدة السعر الكامل.'
      ] },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يعيد [[services/business-analysis/|فريق تحليل الأعمال]] في {lat}MFT{/lat} بناء تكاليف المنتجات من دفاترك ومن أودو، بما فيها تكاليف الاستيراد وقوائم المواد وتحميل التكاليف غير المباشرة، ويعد تحليل الهوامش حسب المنتج والعميل. ثم يعمل [[services/financial-consulting/|فريق الاستشارات المالية]] مع الإدارة على سياسة التسعير: الحد الأدنى، وسعر القائمة، وصلاحيات الخصم. وقرارات التسعير تبقى للإدارة. ولترى موقع التسعير ضمن مجموعة المقاييس الأوسع اقرأ [[blog/financial-kpis-for-business-owners/|مؤشرات الأداء المالي لأصحاب الشركات]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. كل الأرقام توضيحية مختلقة لأغراض التعليم. ويحكم معيار المحاسبة الدولي {lat}2{/lat} تقييم المخزون في القوائم المالية؛ أما سياسة التسعير فقرار إداري قد يستخدم تعريفات مختلفة للتكلفة، بشرط أن تكون معلنة.' }
    ],
    faq: [
      { q: 'ما معادلة التسعير على أساس التكلفة؟', a: 'سعر البيع = تكلفة الوحدة × ({lat}1{/lat} زائد نسبة الإضافة). وقد تكون تكلفة الوحدة كلية أو متغيرة، ولهذا يجب أن تذكر السياسة أساس التكلفة ونسبة الإضافة المستخدمين.' },
      { q: 'ما الفرق بين نسبة الإضافة وهامش الربح؟', a: 'نسبة الإضافة هي الربح كنسبة من التكلفة، وهامش الربح هو الربح كنسبة من سعر البيع. إضافة {lat}25%{/lat} تعادل هامش {lat}20%{/lat}. وللوصول إلى هامش مستهدف اقسم التكلفة على ({lat}1{/lat} ناقص الهامش).' },
      { q: 'ما عيوب التسعير على أساس التكلفة؟', a: 'يتجاهل ما يرغب العملاء في دفعه وما يتقاضاه المنافسون، ولا يضمن المبيعات، ويعتمد على تكلفة دقيقة. وإذا وُزعت التكاليف الثابتة على حجم منخفض فقد يرفع الأسعار حين يضعف الطلب.' },
      { q: 'هل تدخل التكاليف الثابتة في السعر؟', a: 'في التسعير المعتاد المتكرر نعم، فالأسعار يجب أن تغطي التكاليف الثابتة بمرور الوقت. أما الطلبيات الاستثنائية التي تستغل طاقة فائضة فحدها الأدنى الملائم هو التكلفة المتغيرة أو الإضافية، بشرط ألا تحل محل مبيعات بالسعر الكامل.' },
      { q: 'كيف أعرف تكلفة المنتج في أودو؟', a: 'حقل التكلفة في المنتج يعكس طريقة التكلفة وتقييم المخزون. وتأكد من تطبيق تكاليف الاستيراد على الواردات، ومن اكتمال قائمة المواد ومعدلات تكلفة مراكز العمل للمنتجات المصنّعة قبل الاعتماد على التكلفة.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Pricing 2, practical aspects', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/pricing-2.html' },
      { label: 'ACCA, Student Accountant: Strategy and pricing (Paper P3)', url: 'https://www.accaglobal.com/content/dam/acca/global/pdf/sa_feb11_P3_strategy_pricing.pdf' },
      { label: 'ACCA, Performance Management (PM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/studyguides/pm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'IFRS Foundation, IAS 2 Inventories', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2023/issued/ias2.html' },
      { label: 'Odoo documentation, Landed costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
      { label: 'Odoo documentation, Manufacturing order costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  }
};
