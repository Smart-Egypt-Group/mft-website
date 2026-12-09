// 68. Break-even analysis: formula, contribution margin, margin of safety, multi-product break-even and using it for pricing decisions
module.exports = {
  en: {
    slug: 'break-even-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a flat fixed-cost line, a rising total-cost line and a steeper revenue line, with the crossing point marked by a cyan dot and the area beyond it shaded lightly.' },
    date: '2026-12-09',
    title: 'Break-even analysis: the formula, contribution margin and how to use it for pricing decisions',
    metaTitle: 'Break-Even Analysis: Formula, Examples and Pricing',
    dek: 'Every owner wants to know how much they must sell before they start making money. Break-even analysis answers that, and more usefully, it shows what a discount, a new hire or a price increase really does to profit. Here is the method, with illustrative worked examples for one product and for a product mix.',
    description: 'Break-even analysis explained: the break-even formula, contribution margin, margin of safety, multi-product break-even and how to use it for pricing decisions.',
    keywords: [
      'break-even analysis',
      'break-even point formula',
      'contribution margin',
      'margin of safety',
      'multi-product break-even',
      'how to calculate break-even point',
      'cost-volume-profit analysis'
    ],
    about: ['Break-even analysis', 'Cost-volume-profit (CVP) analysis', 'Contribution margin', 'Margin of safety', 'Pricing decisions'],
    answer: 'Break-even analysis finds the sales level at which revenue exactly covers total costs, so profit is zero. The break-even point in units equals fixed costs divided by contribution per unit (price minus variable cost per unit); in revenue it equals fixed costs divided by the contribution margin ratio. It also shows the margin of safety and how many extra units a price cut requires.',
    takeaways: [
      'Break-even rests on one split: costs that vary with volume and costs that do not. Get that split right in the ledger and the rest is arithmetic.',
      'Break-even units = fixed costs divided by contribution per unit; break-even revenue = fixed costs divided by the contribution margin ratio.',
      'For several products, ACCA’s CVP article uses a weighted average contribution to sales ratio, which assumes a constant sales mix; if the mix changes, the break-even point changes.',
      'The margin of safety shows how far sales can fall before losses begin, and is the figure a lender or investor will ask about.',
      'Break-even is a pricing tool: it shows how many extra units a discount needs just to stand still.'
    ],
    body: [
      { p: 'Owners often ask a simple question: how much do we need to sell each month to cover our costs? The honest answer is rarely “last month’s sales”, because costs do not all behave the same way. Rent and salaries stay put when sales fall; materials and commissions fall with them. Break-even analysis, part of what management accountants call cost-volume-profit (CVP) analysis, uses that difference to show where profit starts and how sensitive it is to price and volume.' },
      { h2: 'What is break-even analysis?' },
      { p: 'Break-even analysis calculates the level of sales, in units or in revenue, at which total revenue equals total costs and profit is zero. Above that point each extra unit adds its contribution to profit; below it each missing unit adds to the loss. The same model answers related questions: the sales needed for a target profit, the margin of safety, and the effect of a change in price, cost or volume. ACCA and CFA Institute both cover it, the latter under measures of leverage and operating break-even.' },
      { h2: 'What is the break-even point formula?' },
      { ul: [
        'Contribution per unit = selling price per unit minus variable cost per unit.',
        'Contribution margin ratio (also called the contribution to sales or C/S ratio) = contribution per unit divided by selling price, or total contribution divided by total revenue.',
        'Break-even point in units = fixed costs divided by contribution per unit.',
        'Break-even point in revenue = fixed costs divided by the contribution margin ratio.',
        'Sales for a target profit (units) = (fixed costs plus target profit) divided by contribution per unit.',
        'Margin of safety = (budgeted or actual sales minus break-even sales) divided by budgeted or actual sales.'
      ] },
      { h2: 'What does a worked break-even example look like?' },
      { p: 'Illustrative example, invented for teaching, in round currency units: a company sells one product at 100 per unit. Variable cost (materials, packing, sales commission) is 60 per unit. Monthly fixed costs (rent, salaries, depreciation, utilities) are 200,000.' },
      { table: {
        caption: 'Illustrative single-product break-even (invented figures for teaching)',
        head: ['Item', 'Calculation', 'Result'],
        rows: [
          ['Contribution per unit', '100 minus 60', '40'],
          ['Contribution margin ratio', '40 divided by 100', '40%'],
          ['Break-even units per month', '200,000 divided by 40', '5,000 units'],
          ['Break-even revenue per month', '200,000 divided by 40%', '500,000'],
          ['Units for a monthly profit of 40,000', '(200,000 plus 40,000) divided by 40', '6,000 units'],
          ['Margin of safety at planned sales of 6,500 units', '(6,500 minus 5,000) divided by 6,500', 'about 23%']
        ]
      } },
      { p: 'Reading: the company must sell 5,000 units a month to cover its costs. At the planned 6,500 units, sales could fall by about 23% before the month makes a loss. Every unit above 5,000 adds 40 to profit; every unit below subtracts 40.' },
      { h2: 'How do you calculate break-even for several products?' },
      { p: 'Most companies sell more than one product, each with its own contribution. ACCA’s technical article on CVP analysis uses a weighted average contribution to sales ratio, calculated as total contribution divided by total revenue for the planned mix, and warns that the result assumes the mix stays constant. Its examiners add a useful check: the weighted ratio must lie between the individual products’ ratios.' },
      { p: 'Illustrative example, invented for teaching: product A sells at 100 with a contribution of 40 (ratio 40%); product B sells at 50 with a contribution of 10 (ratio 20%). The company expects to sell two units of B for every unit of A. Monthly fixed costs are 180,000.' },
      { ul: [
        'One “bundle” of the mix (1 A plus 2 B) has revenue of 200 and contribution of 60.',
        'Weighted contribution margin ratio = 60 divided by 200 = 30%, between 20% and 40% as expected.',
        'Break-even revenue = 180,000 divided by 30% = 600,000 a month.',
        'Break-even bundles = 180,000 divided by 60 = 3,000, that is 3,000 units of A and 6,000 units of B.'
      ] },
      { p: 'If customers shift towards B, the low-contribution product, the weighted ratio falls and break-even revenue rises, even if total sales are on plan. This is why management reports should show sales mix, not only total revenue; see [[blog/monthly-management-report/|the monthly management report]] and [[blog/customer-product-profitability-analysis/|customer and product profitability analysis]].' },
      { h2: 'How do you use break-even analysis for pricing decisions?' },
      { p: 'Break-even analysis is most valuable before a pricing decision. Take the single-product example and suppose the sales team proposes a 10% discount to win volume.' },
      { ul: [
        'New price 90, variable cost still 60, so contribution per unit falls from 40 to 30: a 10% price cut removes 25% of contribution.',
        'New break-even = 200,000 divided by 30 = about 6,667 units, up from 5,000.',
        'To keep the same monthly profit as 6,000 units at full price (contribution 240,000, profit 40,000), the company must sell 240,000 divided by 30 = 8,000 units, a third more volume.'
      ] },
      { p: 'The reverse is also true: a modest price increase that loses few customers can raise profit sharply. The question for the owner becomes concrete: will this discount really bring a third more volume? Our guide to [[blog/product-pricing-cost-plus/|cost-based product pricing]] explains how to set the price floor and why contribution, not full cost, decides short-term offers.' },
      { quote: 'A discount is paid out of contribution, not out of price. Always ask how many extra units it needs just to stand still.' },
      { h2: 'How do you get fixed and variable costs from Odoo or the ledger?' },
      { p: 'The general ledger classifies costs by nature, not by behaviour, so the split must be designed. A practical approach:' },
      { ol: [
        'List the expense accounts and tag each as variable, fixed or mixed. Materials, freight out, packing and commissions are usually variable; rent, salaries, depreciation and insurance are usually fixed.',
        'Split mixed costs (utilities, maintenance, overtime) using twelve months of history: the stable part is fixed, the part that moves with volume is variable.',
        'Use account groups or analytic tags in Odoo so the split is reproducible each month; the structure is described in [[blog/odoo-chart-of-accounts-egypt-saudi/|the chart of accounts in Odoo]].',
        'Take variable cost per unit from product costs: in Odoo, product cost and, for manufacturers, the bill of materials; check that inventory valuation is reliable first, see [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO and AVCO]].',
        'Recheck the split at least once a year and after any major change in contracts or operations.'
      ] },
      { h2: 'How does break-even help with cost and hiring decisions?' },
      { p: 'The same arithmetic tests any change in fixed costs. In the illustrative single-product example, a new salesperson costing 20,000 a month (salary and related costs, invented for teaching) raises fixed costs to 220,000 and break-even to 5,500 units. The hire pays for itself only if it brings at least 500 extra units a month; anything less reduces profit. A new branch, a larger warehouse or a new system can be tested the same way before the commitment is signed, which turns a debate about opinions into a debate about volumes.' },
      { p: 'It works for cost savings too. Cutting variable cost from 60 to 57 per unit raises contribution to 43 and lowers break-even to about 4,651 units, with no change in price or volume. For many companies, negotiating the main input cost is the quickest way to move break-even.' },
      { h2: 'What are the limits of break-even analysis?' },
      { p: 'The model assumes a constant price, a constant variable cost per unit, fixed costs that do not change within the range considered and, for several products, a constant mix. Reality bends all four: volume discounts, step increases in fixed costs (a second shift, a new warehouse), and shifting customer preferences. Use break-even as a decision aid within a realistic range of volumes, and combine it with sensitivity analysis for larger decisions, as in a [[blog/financial-feasibility-study/|financial feasibility study]].' },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/business-analysis/|business analysis team]] builds the fixed and variable cost split from your ledger, computes break-even and contribution by product, branch or customer, and refreshes it monthly from Odoo. Our [[services/financial-consulting/|financial consulting team]] uses the model to test pricing, discount and expansion decisions with management. The decisions remain management’s; we provide the analysis.' },
      { p: 'This article is general information as of 9 December 2026. All figures are illustrative and invented for teaching; they do not describe any company or market.' }
    ],
    faq: [
      { q: 'How do you calculate the break-even point?', a: 'Divide fixed costs by contribution per unit (price minus variable cost per unit) to get break-even units, or divide fixed costs by the contribution margin ratio to get break-even revenue.' },
      { q: 'What is the contribution margin?', a: 'The amount each unit sold contributes towards fixed costs and profit: selling price minus variable cost per unit. As a ratio, it is contribution divided by selling price.' },
      { q: 'What is the margin of safety?', a: 'The amount by which planned or actual sales exceed break-even sales, usually expressed as a percentage of planned or actual sales. It shows how far sales can fall before a loss begins.' },
      { q: 'How is break-even calculated for multiple products?', a: 'Use a weighted average contribution margin ratio based on the expected sales mix: total contribution divided by total revenue for that mix. Divide fixed costs by this ratio. The result is valid only while the mix holds.' },
      { q: 'Is depreciation a fixed cost in break-even analysis?', a: 'Usually yes, because straight-line depreciation does not change with monthly volume. Depreciation based on machine hours or units produced behaves as a variable cost.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Cost-volume-profit analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/CVP-analysis.html' },
      { label: 'ACCA, Performance Management (PM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/studyguides/pm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'ACCA, Examiner’s report: Performance Management (PM), December 2025', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/examinersreports/pm-examiner-report-d25.pdf' },
      { label: 'CFA Institute, CFA Program Level I learning outcomes: Corporate Issuers (measures of leverage)', url: 'https://www.cfainstitute.org/sites/default/files/-/media/documents/study-session/2023-l1-los-t4.pdf' },
      { label: 'Odoo documentation, Manufacturing order costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  },
  ar: {
    slug: 'break-even-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خطًا أفقيًا للتكاليف الثابتة، وخطًا صاعدًا للتكلفة الكلية، وخطًا أشد انحدارًا للإيرادات، ونقطة التقائهما مميزة بنقطة سماوية والمساحة بعدها مظللة تظليلًا خفيفًا.' },
    date: '2026-12-09',
    title: 'تحليل نقطة التعادل: المعادلة وهامش المساهمة وكيف تستخدمه في قرارات التسعير',
    metaTitle: 'تحليل نقطة التعادل: المعادلة والأمثلة والتسعير',
    dek: 'كل صاحب شركة يريد أن يعرف كم يجب أن يبيع قبل أن يبدأ الربح. تحليل نقطة التعادل يجيب عن ذلك، والأنفع أنه يبين ماذا يفعل الخصم أو التعيين الجديد أو رفع السعر بالربح فعلًا. إليك المنهج مع أمثلة توضيحية محلولة لمنتج واحد ولمزيج منتجات.',
    description: 'شرح تحليل نقطة التعادل: معادلة نقطة التعادل بالوحدات والقيمة، وهامش المساهمة، وهامش الأمان، ونقطة التعادل لعدة منتجات، واستخدامه في قرارات التسعير.',
    keywords: [
      'تحليل نقطة التعادل',
      'نقطة التعادل',
      'معادلة نقطة التعادل',
      'هامش المساهمة',
      'هامش الأمان',
      'نقطة التعادل لعدة منتجات',
      'حساب نقطة التعادل بالوحدات والقيمة'
    ],
    about: ['تحليل نقطة التعادل', 'تحليل التكلفة والحجم والربح', 'هامش المساهمة', 'هامش الأمان', 'قرارات التسعير'],
    answer: 'تحليل نقطة التعادل يحدد مستوى المبيعات الذي تغطي عنده الإيرادات التكاليف الكلية تمامًا، فيكون الربح صفرًا. نقطة التعادل بالوحدات تساوي التكاليف الثابتة مقسومة على هامش المساهمة للوحدة (السعر ناقص التكلفة المتغيرة للوحدة)، وبالقيمة تساوي التكاليف الثابتة مقسومة على نسبة هامش المساهمة. ويبين التحليل أيضًا هامش الأمان، وكم وحدة إضافية يحتاجها أي تخفيض للسعر.',
    takeaways: [
      'تقوم نقطة التعادل على تقسيم واحد: تكاليف تتغير مع الحجم وتكاليف لا تتغير. أحسن هذا التقسيم في الدفاتر، والباقي حساب.',
      'نقطة التعادل بالوحدات = التكاليف الثابتة ÷ هامش المساهمة للوحدة؛ وبالقيمة = التكاليف الثابتة ÷ نسبة هامش المساهمة.',
      'لعدة منتجات تستخدم مقالة {lat}ACCA{/lat} عن تحليل التكلفة والحجم والربح نسبة هامش مساهمة مرجحة، تفترض ثبات مزيج المبيعات؛ فإذا تغير المزيج تغيرت نقطة التعادل.',
      'هامش الأمان يبين إلى أي مدى يمكن أن تنخفض المبيعات قبل بدء الخسارة، وهو الرقم الذي سيسأل عنه الممول أو المستثمر.',
      'نقطة التعادل أداة تسعير: تبين كم وحدة إضافية يحتاجها الخصم لمجرد الحفاظ على الربح نفسه.'
    ],
    body: [
      { p: 'يسأل أصحاب الشركات كثيرًا سؤالًا بسيطًا: كم يجب أن نبيع كل شهر لنغطي تكاليفنا؟ والإجابة الأمينة نادرًا ما تكون «مبيعات الشهر الماضي»، لأن التكاليف لا تتصرف كلها بالطريقة نفسها. فالإيجار والرواتب تبقى ثابتة حين تنخفض المبيعات، والمواد والعمولات تنخفض معها. وتحليل نقطة التعادل، وهو جزء مما يسميه المحاسبون الإداريون تحليل التكلفة والحجم والربح، يستخدم هذا الفرق ليبين أين يبدأ الربح ومدى حساسيته للسعر والحجم.' },
      { h2: 'ما تحليل نقطة التعادل؟' },
      { p: 'تحليل نقطة التعادل يحسب مستوى المبيعات، بالوحدات أو بالقيمة، الذي تتساوى عنده الإيرادات الكلية مع التكاليف الكلية ويكون الربح صفرًا. فوق هذه النقطة تضيف كل وحدة إضافية هامش مساهمتها إلى الربح، وتحتها تضيف كل وحدة ناقصة إلى الخسارة. والنموذج نفسه يجيب عن أسئلة مرتبطة: المبيعات اللازمة لربح مستهدف، وهامش الأمان، وأثر تغير السعر أو التكلفة أو الحجم. وتغطيه {lat}ACCA{/lat} ومعهد {lat}CFA{/lat}، والأخير ضمن مقاييس الرفع ونقطة التعادل التشغيلية.' },
      { h2: 'ما معادلة نقطة التعادل؟' },
      { ul: [
        'هامش المساهمة للوحدة = سعر بيع الوحدة ناقص التكلفة المتغيرة للوحدة.',
        'نسبة هامش المساهمة = هامش المساهمة للوحدة ÷ سعر البيع، أو إجمالي هامش المساهمة ÷ إجمالي الإيرادات.',
        'نقطة التعادل بالوحدات = التكاليف الثابتة ÷ هامش المساهمة للوحدة.',
        'نقطة التعادل بالقيمة = التكاليف الثابتة ÷ نسبة هامش المساهمة.',
        'المبيعات اللازمة لربح مستهدف (بالوحدات) = (التكاليف الثابتة زائد الربح المستهدف) ÷ هامش المساهمة للوحدة.',
        'هامش الأمان = (المبيعات المخططة أو الفعلية ناقص مبيعات التعادل) ÷ المبيعات المخططة أو الفعلية.'
      ] },
      { h2: 'كيف يبدو مثال محلول لنقطة التعادل؟' },
      { p: 'مثال توضيحي مختلق لأغراض التعليم بوحدات نقدية مقربة: شركة تبيع منتجًا واحدًا بسعر {lat}100{/lat} للوحدة. التكلفة المتغيرة (المواد والتغليف وعمولة البيع) {lat}60{/lat} للوحدة. والتكاليف الثابتة الشهرية (الإيجار والرواتب والإهلاك والمرافق) {lat}200,000{/lat}.' },
      { table: {
        caption: 'نقطة التعادل لمنتج واحد، مثال توضيحي (أرقام مختلقة لأغراض التعليم)',
        head: ['البند', 'الحساب', 'النتيجة'],
        rows: [
          ['هامش المساهمة للوحدة', '{lat}100{/lat} ناقص {lat}60{/lat}', '{lat}40{/lat}'],
          ['نسبة هامش المساهمة', '{lat}40 ÷ 100{/lat}', '{lat}40%{/lat}'],
          ['نقطة التعادل الشهرية بالوحدات', '{lat}200,000 ÷ 40{/lat}', '{lat}5,000{/lat} وحدة'],
          ['نقطة التعادل الشهرية بالقيمة', '{lat}200,000 ÷ 40%{/lat}', '{lat}500,000{/lat}'],
          ['الوحدات اللازمة لربح شهري {lat}40,000{/lat}', '({lat}200,000{/lat} زائد {lat}40,000{/lat}) ÷ {lat}40{/lat}', '{lat}6,000{/lat} وحدة'],
          ['هامش الأمان عند مبيعات مخططة {lat}6,500{/lat} وحدة', '({lat}6,500{/lat} ناقص {lat}5,000{/lat}) ÷ {lat}6,500{/lat}', 'نحو {lat}23%{/lat}']
        ]
      } },
      { p: 'القراءة: يجب أن تبيع الشركة {lat}5,000{/lat} وحدة شهريًا لتغطي تكاليفها. وعند المبيعات المخططة {lat}6,500{/lat} وحدة، يمكن أن تنخفض المبيعات نحو {lat}23%{/lat} قبل أن يحقق الشهر خسارة. وكل وحدة فوق {lat}5,000{/lat} تضيف {lat}40{/lat} إلى الربح، وكل وحدة دونها تخصم {lat}40{/lat}.' },
      { h2: 'كيف تحسب نقطة التعادل لعدة منتجات؟' },
      { p: 'تبيع معظم الشركات أكثر من منتج، لكل منها هامش مساهمة مختلف. وتستخدم مقالة {lat}ACCA{/lat} الفنية عن تحليل التكلفة والحجم والربح نسبة هامش مساهمة مرجحة، تُحسب بقسمة إجمالي هامش المساهمة على إجمالي الإيرادات للمزيج المخطط، وتحذر من أن النتيجة تفترض ثبات المزيج. ويضيف الممتحنون فحصًا مفيدًا: النسبة المرجحة يجب أن تقع بين نسب المنتجات منفردة.' },
      { p: 'مثال توضيحي مختلق لأغراض التعليم: المنتج (أ) يُباع بسعر {lat}100{/lat} بهامش مساهمة {lat}40{/lat} (نسبة {lat}40%{/lat})، والمنتج (ب) يُباع بسعر {lat}50{/lat} بهامش مساهمة {lat}10{/lat} (نسبة {lat}20%{/lat}). وتتوقع الشركة بيع وحدتين من (ب) مقابل كل وحدة من (أ). والتكاليف الثابتة الشهرية {lat}180,000{/lat}.' },
      { ul: [
        '«حزمة» واحدة من المزيج (وحدة من أ ووحدتان من ب) إيرادها {lat}200{/lat} وهامش مساهمتها {lat}60{/lat}.',
        'نسبة هامش المساهمة المرجحة = {lat}60 ÷ 200 = 30%{/lat}، بين {lat}20%{/lat} و{lat}40%{/lat} كما هو متوقع.',
        'نقطة التعادل بالقيمة = {lat}180,000 ÷ 30% = 600,000{/lat} شهريًا.',
        'عدد الحزم عند التعادل = {lat}180,000 ÷ 60 = 3,000{/lat}، أي {lat}3,000{/lat} وحدة من (أ) و{lat}6,000{/lat} وحدة من (ب).'
      ] },
      { p: 'وإذا تحول العملاء نحو (ب)، المنتج الأقل هامشًا، تنخفض النسبة المرجحة وترتفع نقطة التعادل بالقيمة، حتى لو جاءت المبيعات الإجمالية وفق الخطة. ولهذا يجب أن تعرض التقارير الإدارية مزيج المبيعات لا إجمالي الإيرادات وحده؛ راجع [[blog/monthly-management-report/|التقرير المالي الشهري]] و[[blog/customer-product-profitability-analysis/|تحليل ربحية العملاء والمنتجات]].' },
      { h2: 'كيف تستخدم تحليل نقطة التعادل في قرارات التسعير؟' },
      { p: 'أكبر قيمة لتحليل نقطة التعادل تظهر قبل قرار التسعير. خذ مثال المنتج الواحد، وافترض أن فريق المبيعات يقترح خصمًا بنسبة {lat}10%{/lat} لزيادة الحجم.' },
      { ul: [
        'السعر الجديد {lat}90{/lat} والتكلفة المتغيرة ما زالت {lat}60{/lat}، فينخفض هامش المساهمة للوحدة من {lat}40{/lat} إلى {lat}30{/lat}: خفض السعر {lat}10%{/lat} يزيل {lat}25%{/lat} من هامش المساهمة.',
        'نقطة التعادل الجديدة = {lat}200,000 ÷ 30{/lat} = نحو {lat}6,667{/lat} وحدة، بدلًا من {lat}5,000{/lat}.',
        'وللحفاظ على الربح الشهري نفسه المحقق من {lat}6,000{/lat} وحدة بالسعر الكامل (هامش مساهمة {lat}240,000{/lat} وربح {lat}40,000{/lat})، يجب أن تبيع الشركة {lat}240,000 ÷ 30 = 8,000{/lat} وحدة، أي حجمًا أكبر بمقدار الثلث.'
      ] },
      { p: 'والعكس صحيح أيضًا: زيادة معتدلة في السعر لا تفقد إلا قليلًا من العملاء قد ترفع الربح بوضوح. فيصبح سؤال صاحب الشركة محددًا: هل سيأتي هذا الخصم فعلًا بحجم أكبر بالثلث؟ ويشرح دليلنا عن [[blog/product-pricing-cost-plus/|تسعير المنتجات على أساس التكلفة]] كيف تحدد الحد الأدنى للسعر، ولماذا يحسم هامش المساهمة لا التكلفة الكاملة العروض قصيرة الأجل.' },
      { quote: 'الخصم يُدفع من هامش المساهمة لا من السعر. اسأل دائمًا: كم وحدة إضافية يحتاج لمجرد الوقوف في المكان نفسه؟' },
      { h2: 'كيف تحصل على التكاليف الثابتة والمتغيرة من أودو أو الدفاتر؟' },
      { p: 'يصنف الدفتر العام التكاليف حسب طبيعتها لا حسب سلوكها، فلا بد من تصميم التقسيم. وطريقة عملية لذلك:' },
      { ol: [
        'اعرض حسابات المصروفات وصنف كلًا منها متغيرًا أو ثابتًا أو مختلطًا. المواد والشحن للعملاء والتغليف والعمولات متغيرة عادة، والإيجار والرواتب والإهلاك والتأمين ثابتة عادة.',
        'قسّم التكاليف المختلطة (المرافق والصيانة والعمل الإضافي) باستخدام تاريخ اثني عشر شهرًا: الجزء المستقر ثابت، والجزء المتحرك مع الحجم متغير.',
        'استخدم مجموعات الحسابات أو الوسوم التحليلية في أودو ليتكرر التقسيم كل شهر بالطريقة نفسها؛ والهيكل موصوف في [[blog/odoo-chart-of-accounts-egypt-saudi/|دليل الحسابات في أودو]].',
        'خذ التكلفة المتغيرة للوحدة من تكاليف المنتجات: في أودو، تكلفة المنتج، وللمصنّعين قائمة المواد؛ وتأكد أولًا من موثوقية تقييم المخزون، راجع [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في أودو بطريقتي الوارد أولًا والمتوسط المرجح]].',
        'أعد فحص التقسيم مرة في السنة على الأقل، وبعد أي تغير كبير في العقود أو العمليات.'
      ] },
      { h2: 'كيف تساعد نقطة التعادل في قرارات التكاليف والتعيين؟' },
      { p: 'الحساب نفسه يختبر أي تغير في التكاليف الثابتة. ففي مثال المنتج الواحد التوضيحي، تعيين مندوب مبيعات جديد بتكلفة {lat}20,000{/lat} شهريًا (الراتب وما يرتبط به، رقم مختلق لأغراض التعليم) يرفع التكاليف الثابتة إلى {lat}220,000{/lat} ونقطة التعادل إلى {lat}5,500{/lat} وحدة. فلا يغطي التعيين تكلفته إلا إذا جلب {lat}500{/lat} وحدة إضافية شهريًا على الأقل، وأي أقل من ذلك يخفض الربح. ويمكن اختبار فرع جديد أو مستودع أكبر أو نظام جديد بالطريقة نفسها قبل توقيع الالتزام، فيتحول النقاش من تبادل آراء إلى نقاش حول الكميات.' },
      { p: 'وينطبق ذلك على خفض التكاليف أيضًا. فخفض التكلفة المتغيرة من {lat}60{/lat} إلى {lat}57{/lat} للوحدة يرفع هامش المساهمة إلى {lat}43{/lat}، ويخفض نقطة التعادل إلى نحو {lat}4,651{/lat} وحدة دون أي تغير في السعر أو الحجم. ولكثير من الشركات يكون التفاوض على تكلفة المدخل الرئيسي أسرع طريق لتحريك نقطة التعادل.' },
      { h2: 'ما حدود تحليل نقطة التعادل؟' },
      { p: 'يفترض النموذج سعرًا ثابتًا، وتكلفة متغيرة ثابتة للوحدة، وتكاليف ثابتة لا تتغير ضمن المدى المدروس، ولعدة منتجات مزيجًا ثابتًا. والواقع يلوي الافتراضات الأربعة: خصومات الكميات، والقفزات في التكاليف الثابتة (وردية ثانية أو مستودع جديد)، وتغير تفضيلات العملاء. فاستخدم نقطة التعادل أداة مساعدة للقرار ضمن مدى واقعي من الأحجام، واجمعها مع تحليل الحساسية في القرارات الأكبر، كما في [[blog/financial-feasibility-study/|دراسة الجدوى المالية]].' },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يبني [[services/business-analysis/|فريق تحليل الأعمال]] في {lat}MFT{/lat} تقسيم التكاليف الثابتة والمتغيرة من دفاترك، ويحسب نقطة التعادل وهامش المساهمة حسب المنتج أو الفرع أو العميل، ويحدّثها شهريًا من أودو. ويستخدم [[services/financial-consulting/|فريق الاستشارات المالية]] النموذج لاختبار قرارات التسعير والخصومات والتوسع مع الإدارة. والقرار يبقى للإدارة؛ ونحن نقدم التحليل.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. كل الأرقام توضيحية مختلقة لأغراض التعليم، ولا تصف أي شركة أو سوق.' }
    ],
    faq: [
      { q: 'كيف تُحسب نقطة التعادل؟', a: 'اقسم التكاليف الثابتة على هامش المساهمة للوحدة (السعر ناقص التكلفة المتغيرة للوحدة) لتحصل على نقطة التعادل بالوحدات، أو اقسمها على نسبة هامش المساهمة لتحصل على نقطة التعادل بالقيمة.' },
      { q: 'ما هامش المساهمة؟', a: 'المبلغ الذي تساهم به كل وحدة مباعة في تغطية التكاليف الثابتة وتحقيق الربح: سعر البيع ناقص التكلفة المتغيرة للوحدة. وكنسبة، هو هامش المساهمة مقسومًا على سعر البيع.' },
      { q: 'ما هامش الأمان؟', a: 'المقدار الذي تزيد به المبيعات المخططة أو الفعلية على مبيعات التعادل، ويُعبر عنه عادة نسبةً من المبيعات المخططة أو الفعلية. ويبين إلى أي مدى يمكن أن تنخفض المبيعات قبل بدء الخسارة.' },
      { q: 'كيف تُحسب نقطة التعادل لعدة منتجات؟', a: 'استخدم نسبة هامش مساهمة مرجحة مبنية على مزيج المبيعات المتوقع: إجمالي هامش المساهمة مقسومًا على إجمالي الإيرادات لهذا المزيج، ثم اقسم التكاليف الثابتة عليها. والنتيجة صحيحة فقط ما دام المزيج ثابتًا.' },
      { q: 'هل الإهلاك تكلفة ثابتة في تحليل نقطة التعادل؟', a: 'غالبًا نعم، لأن الإهلاك بطريقة القسط الثابت لا يتغير مع الحجم الشهري. أما الإهلاك المحسوب بساعات التشغيل أو بالوحدات المنتجة فيتصرف كتكلفة متغيرة.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Cost-volume-profit analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/CVP-analysis.html' },
      { label: 'ACCA, Performance Management (PM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/studyguides/pm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'ACCA, Examiner’s report: Performance Management (PM), December 2025', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f5/examinersreports/pm-examiner-report-d25.pdf' },
      { label: 'CFA Institute, CFA Program Level I learning outcomes: Corporate Issuers (measures of leverage)', url: 'https://www.cfainstitute.org/sites/default/files/-/media/documents/study-session/2023-l1-los-t4.pdf' },
      { label: 'Odoo documentation, Manufacturing order costs (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' }
    ]
  }
};
