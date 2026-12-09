// 72. Profitability by customer and product: contribution analysis, cost to serve and using Odoo analytic data
module.exports = {
  en: {
    slug: 'customer-product-profitability-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: a white ledger page on navy splits into rows for customers and columns for products, each cell shaded from white to cyan by margin, with thin lines carrying delivery, discount and service costs from a glowing core into the cells they belong to.' },
    date: '2026-12-09',
    title: 'Customer profitability analysis: which customers and products really make money',
    metaTitle: 'Customer Profitability Analysis and Cost to Serve',
    dek: 'Revenue rankings say who buys the most. A customer profitability analysis says who leaves you the most after discounts, returns, delivery, credit and service, and the answer is often different.',
    description: 'How to run a customer and product profitability analysis: contribution margin, cost to serve, allocation choices, Odoo analytic data and what to do next.',
    keywords: [
      'customer profitability analysis',
      'product profitability analysis',
      'cost to serve analysis',
      'contribution margin by customer',
      'profitability by product and customer',
      'Odoo analytic accounting profitability',
      'unprofitable customers'
    ],
    about: ['Customer profitability analysis', 'Contribution margin', 'Cost to serve', 'Odoo analytic accounting', 'Management accounting'],
    answer: 'A customer profitability analysis measures what each customer contributes after all the costs it causes, not just the cost of goods. Start with contribution margin by customer and product (revenue minus variable costs), then deduct the cost to serve: discounts, returns, delivery, credit and service effort. In Odoo, analytic plans and distribution models let you tag these costs at the source so the analysis comes from the ledger.',
    takeaways: [
      'Contribution margin is revenue minus variable costs; it is the right first layer for product and customer decisions.',
      'Cost to serve covers what differs between customers: discounts and rebates, returns, delivery, payment terms, special handling and sales or support effort.',
      'Allocate only costs that a customer or product actually drives; leave true fixed overheads unallocated rather than spreading them by revenue.',
      'Odoo analytic plans, distribution models and mandatory analytic settings, as described in Odoo’s documentation, let the data be captured at posting rather than rebuilt in spreadsheets.',
      'The output is a decision list: reprice, change terms, change the service model, grow, or exit, each with an owner.'
    ],
    body: [
      { p: 'Ask a sales director which customers matter most and you will get a list ranked by revenue. Ask the finance team which customers make the most money and, too often, nobody knows. The two lists differ because some large customers take deep discounts, return goods, demand frequent small deliveries, pay late and absorb hours of sales and support time. Those costs sit in the ledger, but spread across accounts where nobody connects them to the customer who caused them.' },
      { p: 'This guide explains how to build profitability by customer and product step by step, which costs to include, how to allocate them without false precision, and how to use Odoo analytic data so the analysis comes from the books. It is part of the monthly management work described in our [[blog/virtual-cfo-vs-full-time-cfo/|Virtual CFO or full-time CFO]] guide.' },
      { h2: 'What is a customer profitability analysis?' },
      { p: 'A customer profitability analysis assigns revenues and the costs each customer causes to that customer, to show the profit or loss it actually generates over a period. A product profitability analysis does the same by product or product line. The two are views of the same data: a customer buys a mix of products, and a product is sold to a mix of customers, so the full picture is a matrix.' },
      { h2: 'Why is gross margin not enough?' },
      { p: 'Gross margin deducts only the cost of goods sold. It treats a customer who orders full pallets, collects them and pays in 30 days the same as one who orders single cartons, needs delivery to five branches, returns a share of the goods and pays in 120 days. Contribution margin, defined by the Corporate Finance Institute as revenue minus variable costs, goes further by deducting the variable selling costs as well. Cost to serve adds the costs that vary with the customer’s behaviour rather than with volume alone.' },
      { table: {
        caption: 'Layers of a customer profitability analysis',
        head: ['Layer', 'What is deducted', 'Question it answers'],
        rows: [
          ['Net revenue', 'Invoice discounts, rebates, returns and credit notes', 'What did we really sell?'],
          ['Gross margin', 'Cost of goods sold at a consistent costing method', 'Is the product priced above its cost?'],
          ['Contribution margin', 'Variable selling costs: commissions, packaging, freight per order, payment fees', 'Does each sale add to profit?'],
          ['Customer contribution after cost to serve', 'Delivery pattern, special handling, credit cost of payment terms, dedicated sales and support time', 'Is this customer worth serving on these terms?'],
          ['Operating profit (optional)', 'A share of fixed overheads', 'Use with care: allocations of fixed cost can mislead decisions']
        ]
      } },
      { h2: 'What costs belong in a cost to serve analysis?' },
      { p: 'Include costs that differ between customers and that would change if the customer’s behaviour changed. A practical list for trading, distribution and service businesses:' },
      { ul: [
        'Commercial terms: off-invoice discounts, year-end rebates, free goods and listing or promotional fees.',
        'Returns and claims: credit notes, the handling cost of returned goods and any write-off of returned stock.',
        'Logistics: delivery frequency, drop size, distance or number of delivery points, express shipments.',
        'Credit: the financing cost of long payment terms and late payment, and bad debt provisions specific to the customer.',
        'Effort: key account management, dedicated sales staff, support tickets, customised reports or packaging.',
        'Compliance work: special invoicing formats, portal submissions or documentation the customer requires.'
      ] },
      { p: 'The credit cost is often the biggest surprise. A customer who pays in 120 days instead of 30 ties up three more months of receivables. Multiply the average balance by your cost of funds to put a number on it; our [[blog/working-capital-cash-conversion-cycle/|cash conversion cycle guide]] shows how days of receivables translate into cash.' },
      { h2: 'How do you allocate costs without false precision?' },
      { p: 'Allocation is where most analyses go wrong. Spreading overheads by revenue simply reproduces the revenue ranking. The rule we use: assign directly what you can, allocate by a real driver what you must, and leave the rest unallocated.' },
      { table: {
        caption: 'Allocation choices for common cost pools',
        head: ['Cost pool', 'Preferred method', 'Driver if allocation is needed'],
        rows: [
          ['Discounts, rebates, returns', 'Direct: already on the customer’s invoices and credit notes', 'Not needed'],
          ['Freight and delivery', 'Direct where shipments are tagged per customer', 'Number of deliveries or drops'],
          ['Warehouse handling', 'Allocate', 'Order lines picked, or pallets versus cartons'],
          ['Sales team cost', 'Direct for dedicated account managers', 'Visits or time records for shared staff'],
          ['Customer support', 'Allocate', 'Tickets or cases per customer'],
          ['Credit cost', 'Calculate', 'Average receivable balance x cost of funds'],
          ['Head office overheads', 'Leave unallocated', 'None: report below customer contribution']
        ]
      } },
      { p: 'Keep the method simple enough that a sales manager can follow it. A model nobody understands will be argued with, not acted on.' },
      { h2: 'How do you build profitability by product and customer in Odoo?' },
      { p: 'The analysis is much easier when the data is captured at the moment of posting. Odoo’s analytic accounting is designed for this. According to Odoo’s documentation, analytic plans group analytic accounts so a company can track costs and revenues by dimensions such as project or department; each plan can be optional, mandatory or unavailable for given documents and accounts; and analytic distribution models apply a predefined split automatically when their conditions, such as partner, product or account prefix, are met.' },
      { ol: [
        'Design the dimensions: for example one plan for product lines and one for customer segments or channels. Keep each plan small and stable.',
        'Make the analytic distribution mandatory on the expense accounts that feed cost to serve, such as freight, packaging and commissions, so nothing posts without a tag.',
        'Create distribution models so routine costs are tagged automatically, for example freight from a carrier split to the channel it serves.',
        'Make sure revenue, discounts and credit notes carry the product and customer on each line, which they do when invoices are generated from sales orders.',
        'Check costing: the cost of goods sold by product depends on the inventory valuation method and on correct receipts and landed costs; see [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO valuation in Odoo]].',
        'Each month, export revenue, cost of goods sold and analytic costs by customer and product, add the credit cost and the allocated pools, and build the matrix.'
      ] },
      { p: 'Analytic tags only help if the chart of accounts separates the costs in the first place. Our guide to the [[blog/odoo-chart-of-accounts-egypt-saudi/|Odoo chart of accounts for Egypt and Saudi Arabia]] shows how to keep freight, packaging and commissions in their own accounts. Note that the analytic setup differs between Odoo versions; confirm the screens in the documentation for your version.' },
      { h2: 'How do you read the results?' },
      { p: 'Sort customers by contribution after cost to serve, not by revenue, and plot each one by revenue and contribution margin percentage. Four groups usually emerge.' },
      { table: {
        caption: 'Reading the customer matrix',
        head: ['Group', 'Pattern', 'Typical action'],
        rows: [
          ['Core', 'High revenue, healthy contribution', 'Protect the relationship and service level'],
          ['Costly giants', 'High revenue, thin or negative contribution', 'Renegotiate discounts, delivery terms or payment terms'],
          ['Hidden gems', 'Low revenue, high contribution', 'Grow with targeted sales effort'],
          ['Tail', 'Low revenue, low contribution', 'Move to a lower-cost service model, minimum order or distributor']
        ]
      } },
      { p: 'Do the same for products: lines with low contribution after returns and special handling are candidates for repricing, minimum quantities or rationalisation. Before acting, test the result: is a loss caused by a one-off claim, a costing error or a misposted credit note? A surprising number of “unprofitable” customers turn out to be ledger errors, which is one more reason to run the [[blog/month-end-close-checklist-odoo/|month-end close checklist]] first.' },
      { h2: 'What should you do with an unprofitable customer?' },
      { ul: [
        'Show the customer the cost drivers you can change together: order size, delivery frequency, payment terms.',
        'Replace blanket discounts with conditional ones tied to volume, prompt payment or full-pallet orders.',
        'Introduce minimum order values or delivery charges for small drops.',
        'Move the customer to a distributor or a self-service channel if the direct model cannot be made profitable.',
        'Exit only as a last step, and only after checking that the fixed costs it carries will actually fall or be absorbed.'
      ] },
      { quote: 'Revenue tells you who your biggest customers are. Contribution after cost to serve tells you who your best customers are.' },
      { p: 'MFT’s [[services/virtual-cfo/|Virtual CFO service]] includes profitability by product and customer in the monthly management pack, and our [[services/odoo-erp/|Odoo team]] sets up the analytic structure so the numbers come from the ledger rather than from spreadsheets. The results also feed the KPI page of the [[blog/board-reporting-pack/|board reporting pack]].' },
      { p: 'This article is general information as of 9 December 2026. Odoo features vary by version and edition; confirm them in Odoo’s documentation for your version before designing the setup.' }
    ],
    faq: [
      { q: 'What is the difference between customer profitability and customer lifetime value?', a: 'Customer profitability measures actual results for a past period. Customer lifetime value is a forecast of future contribution over the expected relationship. Start with profitability: it is based on recorded data and shows where to act now.' },
      { q: 'Should fixed overheads be allocated to customers?', a: 'Usually not for operating decisions. Allocating rent or head office salaries by revenue does not change when you lose or win a customer, so it distorts the decision. Report contribution after cost to serve, and show fixed overheads as a total below it.' },
      { q: 'How often should we run the analysis?', a: 'A full analysis quarterly is enough for most companies, with contribution by customer and product in the monthly pack once the data is tagged at source.' },
      { q: 'Can we do this without Odoo?', a: 'Yes. Any ERP or accounting system that records customer and product on invoice lines can provide the revenue side. Costs to serve may need to come from delivery logs, support records or estimates at first. Capturing them at posting, as Odoo analytic accounting allows, removes most of the manual work.' },
      { q: 'What is a cost to serve analysis?', a: 'It measures the costs that differ between customers because of how they buy and pay, such as delivery pattern, returns, special handling, payment terms and support effort, and deducts them from contribution margin to show the profit each customer really generates.' }
    ],
    sources: [
      { label: 'Odoo, Analytic accounting (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo, Analytic accounting (Odoo 20.0 documentation)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Corporate Finance Institute, Contribution Margin: overview and guide', url: 'https://corporatefinanceinstitute.com/resources/accounting/contribution-margin-overview/' },
      { label: 'Corporate Finance Institute, Contribution Analysis: overview and formula', url: 'https://corporatefinanceinstitute.com/resources/accounting/contribution-analysis/' }
    ]
  },
  ar: {
    slug: 'customer-product-profitability-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: صفحة دفتر بيضاء على خلفية كحلية تنقسم إلى صفوف للعملاء وأعمدة للمنتجات، كل خلية مظللة من الأبيض إلى السماوي حسب الهامش، وخطوط رفيعة تحمل تكاليف التوصيل والخصومات والخدمة من نواة مضيئة إلى الخلايا التي تخصها.' },
    date: '2026-12-09',
    title: 'تحليل ربحية العملاء والمنتجات: من يربحك فعلًا ومن يكلفك',
    metaTitle: 'تحليل ربحية العملاء والمنتجات وتكلفة خدمة العميل',
    dek: 'ترتيب العملاء حسب الإيراد يقول لك من يشتري أكثر. أما تحليل ربحية العملاء فيقول لك من يترك لك أكثر بعد الخصومات والمرتجعات والتوصيل والائتمان والخدمة، والإجابة كثيرًا ما تختلف.',
    description: 'كيف تحلل ربحية العملاء والمنتجات: هامش المساهمة، وتكلفة خدمة العميل، وخيارات توزيع التكاليف، وبيانات الحسابات التحليلية في {lat}Odoo{/lat}، وماذا تفعل بالنتائج.',
    keywords: [
      'تحليل ربحية العملاء',
      'ربحية المنتجات',
      'تكلفة خدمة العميل',
      'هامش المساهمة لكل عميل',
      'الربحية حسب المنتج والعميل',
      'الحسابات التحليلية في أودو',
      'العملاء غير المربحين'
    ],
    about: ['تحليل ربحية العملاء', 'هامش المساهمة', 'تكلفة خدمة العميل', 'المحاسبة التحليلية في {lat}Odoo{/lat}', 'المحاسبة الإدارية'],
    answer: 'تحليل ربحية العملاء يقيس ما يساهم به كل عميل بعد كل التكاليف التي يسببها، لا بعد تكلفة البضاعة فقط. ابدأ بهامش المساهمة لكل عميل ومنتج (الإيرادات ناقص التكاليف المتغيرة)، ثم اطرح تكلفة خدمة العميل: الخصومات والمرتجعات والتوصيل والائتمان وجهد الخدمة. وفي {lat}Odoo{/lat} تتيح الخطط التحليلية ونماذج التوزيع وسم هذه التكاليف عند التسجيل، فيأتي التحليل من الدفاتر.',
    takeaways: [
      'هامش المساهمة هو الإيرادات ناقص التكاليف المتغيرة، وهو الطبقة الأولى الصحيحة لقرارات المنتجات والعملاء.',
      'تكلفة خدمة العميل تشمل ما يختلف بين العملاء: الخصومات والحوافز، والمرتجعات، والتوصيل، وآجال السداد، والمناولة الخاصة، وجهد المبيعات والدعم.',
      'وزّع فقط التكاليف التي يسببها العميل أو المنتج فعلًا، واترك المصروفات الثابتة الحقيقية دون توزيع بدل نشرها حسب الإيراد.',
      'الخطط التحليلية ونماذج التوزيع والإلزام بالتوزيع التحليلي في {lat}Odoo{/lat}، كما تصفها وثائق {lat}Odoo{/lat}، تتيح التقاط البيانات عند الترحيل بدل إعادة بنائها في جداول البيانات.',
      'الناتج قائمة قرارات: إعادة تسعير، أو تغيير شروط، أو تغيير نموذج الخدمة، أو نمو، أو خروج، ولكل قرار مسؤول.'
    ],
    body: [
      { p: 'اسأل مدير المبيعات عن أهم العملاء فستحصل على قائمة مرتبة حسب الإيراد. واسأل الإدارة المالية عن العملاء الأكثر ربحًا، وكثيرًا ما لا يعرف أحد. والقائمتان تختلفان لأن بعض كبار العملاء يحصلون على خصومات كبيرة، ويرجعون بضاعة، ويطلبون توصيلات صغيرة متكررة، ويتأخرون في السداد، ويستهلكون ساعات من وقت المبيعات والدعم. وهذه التكاليف موجودة في الدفاتر، لكنها موزعة على حسابات لا يربطها أحد بالعميل الذي سببها.' },
      { p: 'يشرح هذا الدليل كيف تبني ربحية العملاء والمنتجات خطوة بخطوة، وأي التكاليف تدخل، وكيف توزعها دون دقة زائفة، وكيف تستخدم بيانات {lat}Odoo{/lat} التحليلية حتى يأتي التحليل من الدفاتر. وهو جزء من العمل الإداري الشهري الذي يصفه دليلنا [[blog/virtual-cfo-vs-full-time-cfo/|المدير المالي الافتراضي أم المتفرغ]].' },
      { h2: 'ما هو تحليل ربحية العملاء؟' },
      { p: 'تحليل ربحية العملاء يخصص الإيرادات والتكاليف التي يسببها كل عميل لذلك العميل، ليُظهر الربح أو الخسارة التي يحققها فعلًا خلال فترة. وتحليل ربحية المنتجات يفعل الشيء نفسه حسب المنتج أو خط المنتجات. والتحليلان وجهان لبيانات واحدة: فالعميل يشتري مزيجًا من المنتجات، والمنتج يُباع لمزيج من العملاء، فالصورة الكاملة مصفوفة.' },
      { h2: 'لماذا لا يكفي مجمل الربح؟' },
      { p: 'مجمل الربح يطرح تكلفة البضاعة المبيعة فقط. فيعامل عميلًا يطلب منصات كاملة ويستلمها بنفسه ويسدد خلال ثلاثين يومًا معاملة عميل يطلب كراتين مفردة، ويحتاج توصيلًا إلى خمسة فروع، ويرجع جزءًا من البضاعة، ويسدد خلال مائة وعشرين يومًا. أما هامش المساهمة، الذي يعرّفه معهد تمويل الشركات {lat}(Corporate Finance Institute){/lat} بأنه الإيرادات ناقص التكاليف المتغيرة، فيذهب أبعد بطرح تكاليف البيع المتغيرة أيضًا. وتكلفة خدمة العميل تضيف التكاليف التي تتغير بسلوك العميل لا بالكمية وحدها.' },
      { table: {
        caption: 'طبقات تحليل ربحية العملاء',
        head: ['الطبقة', 'ما يُطرح', 'السؤال الذي تجيب عنه'],
        rows: [
          ['صافي الإيرادات', 'خصومات الفاتورة والحوافز والمرتجعات والإشعارات الدائنة', 'ماذا بعنا فعلًا؟'],
          ['مجمل الربح', 'تكلفة البضاعة المبيعة بطريقة تكلفة ثابتة', 'هل سعر المنتج أعلى من تكلفته؟'],
          ['هامش المساهمة', 'تكاليف البيع المتغيرة: العمولات والتغليف والشحن لكل طلب ورسوم الدفع', 'هل تضيف كل عملية بيع إلى الربح؟'],
          ['مساهمة العميل بعد تكلفة الخدمة', 'نمط التوصيل، والمناولة الخاصة، وتكلفة تمويل آجال السداد، ووقت المبيعات والدعم المخصص', 'هل يستحق هذا العميل الخدمة بهذه الشروط؟'],
          ['الربح التشغيلي (اختياري)', 'حصة من المصروفات الثابتة', 'استخدمه بحذر: توزيع التكاليف الثابتة قد يضلل القرار']
        ]
      } },
      { h2: 'ما التكاليف التي تدخل في تحليل تكلفة خدمة العميل؟' },
      { p: 'أدخل التكاليف التي تختلف بين العملاء والتي تتغير إذا تغير سلوك العميل. وهذه قائمة عملية لأنشطة التجارة والتوزيع والخدمات:' },
      { ul: [
        'الشروط التجارية: الخصومات خارج الفاتورة، وحوافز نهاية السنة، والبضاعة المجانية، ورسوم الإدراج أو الترويج.',
        'المرتجعات والمطالبات: الإشعارات الدائنة، وتكلفة مناولة البضاعة المرتجعة، وأي إعدام لمخزون مرتجع.',
        'الخدمات اللوجستية: تكرار التوصيل، وحجم الشحنة، والمسافة أو عدد نقاط التسليم، والشحن العاجل.',
        'الائتمان: تكلفة تمويل آجال السداد الطويلة والتأخر، ومخصص الديون المشكوك فيها الخاص بالعميل.',
        'الجهد: إدارة كبار العملاء، وموظفو المبيعات المخصصون، وطلبات الدعم، والتقارير أو التغليف المخصص.',
        'متطلبات الامتثال: صيغ فواتير خاصة، أو الرفع على بوابات العميل، أو مستندات يطلبها.'
      ] },
      { p: 'وتكلفة الائتمان غالبًا أكبر مفاجأة. فالعميل الذي يسدد خلال مائة وعشرين يومًا بدل ثلاثين يحبس ثلاثة أشهر إضافية من المستحقات. اضرب متوسط رصيده في تكلفة التمويل لديك لتضع لها رقمًا؛ ويبين [[blog/working-capital-cash-conversion-cycle/|دليل دورة التحويل النقدي]] كيف تتحول أيام التحصيل إلى نقد.' },
      { h2: 'كيف توزع التكاليف دون دقة زائفة؟' },
      { p: 'التوزيع هو الموضع الذي تفشل فيه معظم التحليلات. فنشر المصروفات العامة حسب الإيراد يعيد ببساطة إنتاج ترتيب الإيرادات. والقاعدة التي نستخدمها: خصص مباشرة ما تستطيع، ووزّع بمحرك تكلفة حقيقي ما يلزم، واترك الباقي دون توزيع.' },
      { table: {
        caption: 'خيارات التوزيع لمجمعات التكلفة الشائعة',
        head: ['مجمع التكلفة', 'الطريقة المفضلة', 'محرك التكلفة إن لزم التوزيع'],
        rows: [
          ['الخصومات والحوافز والمرتجعات', 'مباشر: موجودة أصلًا في فواتير العميل وإشعاراته الدائنة', 'لا حاجة'],
          ['الشحن والتوصيل', 'مباشر إذا وُسمت الشحنات بالعميل', 'عدد التوصيلات أو نقاط التسليم'],
          ['المناولة في المستودع', 'توزيع', 'عدد بنود الطلبات المجهزة، أو المنصات مقابل الكراتين'],
          ['تكلفة فريق المبيعات', 'مباشر لمديري الحسابات المخصصين', 'عدد الزيارات أو سجلات الوقت للموظفين المشتركين'],
          ['دعم العملاء', 'توزيع', 'عدد الطلبات أو الحالات لكل عميل'],
          ['تكلفة الائتمان', 'حساب', 'متوسط رصيد العميل × تكلفة التمويل'],
          ['مصروفات المركز الرئيسي', 'دون توزيع', 'لا شيء: تُعرض أسفل مساهمة العملاء']
        ]
      } },
      { p: 'اجعل الطريقة بسيطة بحيث يتابعها مدير المبيعات. فالنموذج الذي لا يفهمه أحد سيُجادَل فيه، ولن يُعمل به.' },
      { h2: 'كيف تبني الربحية حسب المنتج والعميل في {lat}Odoo{/lat}؟' },
      { p: 'يصبح التحليل أسهل كثيرًا حين تُلتقط البيانات لحظة الترحيل، والمحاسبة التحليلية في {lat}Odoo{/lat} مصممة لذلك. فوفق وثائق {lat}Odoo{/lat}، تجمع الخطط التحليلية الحسابات التحليلية حتى تتابع الشركة التكاليف والإيرادات حسب أبعاد كالمشروع أو الإدارة؛ ويمكن جعل كل خطة اختيارية أو إلزامية أو غير متاحة لمستندات وحسابات معينة؛ وتطبق نماذج التوزيع التحليلي تقسيمًا محددًا مسبقًا تلقائيًا حين تتحقق شروطها، كالشريك أو المنتج أو بادئة الحساب.' },
      { ol: [
        'صمم الأبعاد: مثلًا خطة لخطوط المنتجات وأخرى لشرائح العملاء أو القنوات، واجعل كل خطة صغيرة وثابتة.',
        'اجعل التوزيع التحليلي إلزاميًا على حسابات المصروفات التي تغذي تكلفة الخدمة، كالشحن والتغليف والعمولات، حتى لا يُرحّل شيء دون وسم.',
        'أنشئ نماذج توزيع لوسم التكاليف المتكررة تلقائيًا، كفواتير شركة الشحن موزعة على القناة التي تخدمها.',
        'تأكد أن الإيرادات والخصومات والإشعارات الدائنة تحمل المنتج والعميل في كل سطر، وهو ما يحدث حين تصدر الفواتير من أوامر البيع.',
        'تحقق من التكلفة: تكلفة البضاعة لكل منتج تعتمد على طريقة تقييم المخزون وصحة الاستلامات وتكاليف الشحن الواصل؛ راجع [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون بطريقتي {lat}FIFO{/lat} و{lat}AVCO{/lat} في {lat}Odoo{/lat}]].',
        'كل شهر، صدّر الإيرادات وتكلفة البضاعة والتكاليف التحليلية حسب العميل والمنتج، وأضف تكلفة الائتمان والمجمعات الموزعة، وابنِ المصفوفة.'
      ] },
      { p: 'ولا تفيد الوسوم التحليلية إلا إذا كان دليل الحسابات يفصل التكاليف أصلًا. ويبين دليلنا عن [[blog/odoo-chart-of-accounts-egypt-saudi/|دليل الحسابات في {lat}Odoo{/lat} لمصر والسعودية]] كيف تُبقي الشحن والتغليف والعمولات في حسابات مستقلة. ولاحظ أن إعداد المحاسبة التحليلية يختلف بين إصدارات {lat}Odoo{/lat}، فتحقق من الشاشات في وثائق إصدارك.' },
      { h2: 'كيف تقرأ نتائج تحليل ربحية العملاء؟' },
      { p: 'رتّب العملاء حسب المساهمة بعد تكلفة الخدمة لا حسب الإيراد، وضع كلًا منهم على محورين: الإيراد ونسبة هامش المساهمة. وتظهر عادة أربع مجموعات.' },
      { table: {
        caption: 'قراءة مصفوفة العملاء',
        head: ['المجموعة', 'النمط', 'الإجراء المعتاد'],
        rows: [
          ['الأساسيون', 'إيراد مرتفع ومساهمة جيدة', 'حماية العلاقة ومستوى الخدمة'],
          ['كبار مكلفون', 'إيراد مرتفع ومساهمة ضعيفة أو سالبة', 'إعادة التفاوض على الخصومات أو شروط التوصيل أو آجال السداد'],
          ['جواهر مخفية', 'إيراد منخفض ومساهمة مرتفعة', 'النمو بجهد بيعي موجه'],
          ['الذيل', 'إيراد منخفض ومساهمة منخفضة', 'نموذج خدمة أقل تكلفة، أو حد أدنى للطلب، أو موزع']
        ]
      } },
      { p: 'وافعل الشيء نفسه للمنتجات: الأصناف ذات المساهمة المنخفضة بعد المرتجعات والمناولة الخاصة مرشحة لإعادة التسعير أو حد أدنى للكميات أو التقليص. وقبل أي إجراء اختبر النتيجة: هل الخسارة سببها مطالبة غير متكررة، أو خطأ في التكلفة، أو إشعار دائن مرحّل خطأ؟ فعدد غير قليل من العملاء «غير المربحين» يتضح أنهم أخطاء في الدفاتر، وهذا سبب إضافي لتطبيق [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري]] أولًا.' },
      { h2: 'ماذا تفعل مع العميل غير المربح؟' },
      { ul: [
        'اعرض على العميل محركات التكلفة التي يمكن تغييرها معًا: حجم الطلب، وتكرار التوصيل، وآجال السداد.',
        'استبدل الخصومات الشاملة بخصومات مشروطة بالكمية أو السداد المبكر أو الطلب بمنصات كاملة.',
        'أدخل حدًا أدنى لقيمة الطلب أو رسوم توصيل للشحنات الصغيرة.',
        'انقل العميل إلى موزع أو قناة خدمة ذاتية إن تعذر جعل النموذج المباشر مربحًا.',
        'اجعل الخروج آخر خطوة، وبعد التأكد أن التكاليف الثابتة التي يحملها ستنخفض فعلًا أو تُستوعب.'
      ] },
      { quote: 'الإيراد يقول لك من هم أكبر عملائك. والمساهمة بعد تكلفة الخدمة تقول لك من هم أفضلهم.' },
      { p: 'تتضمن [[services/virtual-cfo/|خدمة المدير المالي الافتراضي من {lat}MFT{/lat}]] الربحية حسب المنتج والعميل في التقرير الإداري الشهري، ويُعد [[services/odoo-erp/|فريق {lat}Odoo{/lat} لدينا]] الهيكل التحليلي حتى تأتي الأرقام من الدفاتر لا من جداول البيانات. وتغذي النتائج أيضًا صفحة المؤشرات في [[blog/board-reporting-pack/|التقارير المالية لمجلس الإدارة]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. وتختلف خصائص {lat}Odoo{/lat} حسب الإصدار والنسخة؛ فتحقق منها في وثائق {lat}Odoo{/lat} لإصدارك قبل تصميم الإعداد.' }
    ],
    faq: [
      { q: 'ما الفرق بين ربحية العميل والقيمة الدائمة للعميل؟', a: 'ربحية العميل تقيس النتائج الفعلية لفترة مضت. والقيمة الدائمة للعميل توقع للمساهمة المستقبلية طوال العلاقة المتوقعة. ابدأ بالربحية: فهي مبنية على بيانات مسجلة وتبين أين تتصرف الآن.' },
      { q: 'هل توزع المصروفات الثابتة على العملاء؟', a: 'في القرارات التشغيلية غالبًا لا. فتوزيع الإيجار أو رواتب المركز الرئيسي حسب الإيراد لا يتغير حين تخسر عميلًا أو تكسبه، فيشوه القرار. اعرض المساهمة بعد تكلفة الخدمة، وأظهر المصروفات الثابتة إجمالًا تحتها.' },
      { q: 'كم مرة نجري التحليل؟', a: 'التحليل الكامل كل ربع سنة يكفي معظم الشركات، مع عرض المساهمة حسب العميل والمنتج في التقرير الشهري بعد وسم البيانات عند المصدر.' },
      { q: 'هل يمكن تنفيذ ذلك دون {lat}Odoo{/lat}؟', a: 'نعم. أي نظام {lat}ERP{/lat} أو نظام محاسبي يسجل العميل والمنتج في سطور الفواتير يوفر جانب الإيرادات. وقد تأتي تكاليف الخدمة في البداية من سجلات التوصيل أو الدعم أو من تقديرات. والتقاطها عند الترحيل، كما تتيح المحاسبة التحليلية في {lat}Odoo{/lat}، يزيل معظم العمل اليدوي.' },
      { q: 'ما هو تحليل تكلفة خدمة العميل؟', a: 'هو قياس التكاليف التي تختلف بين العملاء بسبب طريقة شرائهم وسدادهم، كنمط التوصيل والمرتجعات والمناولة الخاصة وآجال السداد وجهد الدعم، وطرحها من هامش المساهمة لإظهار الربح الذي يحققه كل عميل فعلًا.' }
    ],
    sources: [
      { label: '{lat}Odoo{/lat}، المحاسبة التحليلية ({lat}Analytic accounting{/lat}، وثائق الإصدار {lat}19.0{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: '{lat}Odoo{/lat}، المحاسبة التحليلية ({lat}Analytic accounting{/lat}، وثائق الإصدار {lat}20.0{/lat})', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: '{lat}Corporate Finance Institute{/lat}، {lat}Contribution Margin{/lat}: {lat}overview and guide{/lat}', url: 'https://corporatefinanceinstitute.com/resources/accounting/contribution-margin-overview/' },
      { label: '{lat}Corporate Finance Institute{/lat}، {lat}Contribution Analysis{/lat}: {lat}overview and formula{/lat}', url: 'https://corporatefinanceinstitute.com/resources/accounting/contribution-analysis/' }
    ]
  }
};
