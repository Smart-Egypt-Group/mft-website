// 14. AI for inventory and demand forecasting in an ERP: methods, reorder points, safety stock, controls and a pilot
module.exports = {
  en: {
    slug: 'ai-inventory-demand-forecasting-erp',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a stock-level chart that falls and is replenished in a sawtooth above a dashed safety stock line, the reorder point highlighted in cyan.' },
    date: '2026-10-10',
    title: 'AI demand forecasting for inventory in an ERP: a practical guide',
    metaTitle: 'AI Demand Forecasting for Inventory in an ERP',
    dek: 'Most stock problems are forecasting problems in disguise: cash tied up in slow items, and shortages of the ones that sell. Here is how AI forecasting works, what Odoo does natively, and how to control it.',
    description: 'AI demand forecasting for inventory in an ERP: methods in plain language, reorder points, safety stock, slow-moving stock, Odoo, controls and a pilot plan.',
    keywords: [
      'AI demand forecasting for inventory',
      'inventory forecasting in ERP',
      'reorder point and safety stock',
      'Odoo reordering rules',
      'slow-moving and obsolete inventory',
      'forecast accuracy MAPE bias'
    ],
    about: ['Demand forecasting', 'Inventory management', 'Safety stock', 'IAS 2 Inventories', 'Odoo'],
    answer: 'AI demand forecasting for inventory uses sales history and other signals to predict how much of each item will be needed, then sets reorder points and order quantities in the ERP. It works best on items with steady history, needs clean product data, and must be measured for accuracy and bias. People should still approve large or unusual purchase orders and review slow-moving stock for write-downs.',
    takeaways: [
      'Forecasting is about errors, not perfect numbers: measure accuracy and bias every month.',
      'Reorder point equals expected demand during the lead time plus safety stock; get the lead time right first.',
      'Odoo provides reordering rules, a replenishment dashboard and, for longer horizons, the Master Production Schedule; heavier models sit outside.',
      'Automated replenishment needs controls: limits, approvals, a manual trigger for costly items and a log of rule changes.',
      'Slow-moving signals feed the net realisable value review under IAS 2, which stays a judgement.'
    ],
    body: [
      { p: 'Ask a warehouse manager and a finance manager about the same inventory and you often get two complaints. The warehouse says the items customers want are always out of stock. Finance says the balance sheet carries stock that has not moved in a year. Both are right, and both are symptoms of the same thing: purchasing decisions made on habit rather than on a measured forecast.' },
      { p: 'AI demand forecasting promises to fix that. Sometimes it does. This guide explains in plain language what forecasting methods do, how reorder points and safety stock connect to them, what Odoo provides out of the box, where external models come in, and which controls keep automated replenishment from buying the wrong things quickly. For the broader picture, start with [[blog/ai-in-accounting-guide-2026/|our practical guide to AI in accounting]].' },
      { h2: 'What is AI demand forecasting for inventory?' },
      { p: 'AI demand forecasting for inventory is the use of statistical and machine-learning models to predict future demand for each item, from its sales history and other signals such as seasonality, promotions or price changes, so that the ERP can set reorder points and order quantities automatically. The output is a number with an error range, never a certainty.' },
      { p: 'The value is not the forecast itself; it is the decision it improves. A good forecast lowers stock of slow items and shortages of fast ones at the same time. A bad forecast, trusted blindly, does the opposite with the speed of automation.' },
      { h2: 'Which forecasting methods should a finance team understand?' },
      { p: 'A finance team needs to understand four families of methods, from simplest to most complex, and one rule: start simple and only move up when the simpler method has been measured and beaten.' },
      { table: {
        caption: 'Forecasting methods in plain language',
        head: ['Method', 'What it does', 'Works well when', 'Watch out for'],
        rows: [
          ['Moving average', 'Averages the last few periods of sales', 'Demand is steady with no trend', 'Reacts slowly to change; ignores seasonality'],
          ['Exponential smoothing', 'Weights recent periods more heavily; variants add trend and seasonality', 'There is a clear trend or seasonal pattern', 'Needs enough history to estimate the season'],
          ['Regression with drivers', 'Links demand to drivers such as price, promotions or calendar events', 'You know and record what moves demand', 'Drivers must be forecast too; garbage in, garbage out'],
          ['Machine learning models', 'Learn patterns across many items and signals at once', 'Many items, long clean history, several signals', 'Harder to explain; can overfit; needs monitoring']
        ]
      } },
      { p: 'Intermittent demand, where an item sells rarely and in lumps, breaks most methods. Spare parts and project items often behave this way. For those, a simple rule (keep a minimum, order on demand) usually beats a model.' },
      { h2: 'How do reorder points and safety stock work?' },
      { p: 'A reorder point is the stock level at which a new order must be placed so that it arrives before stock runs out. In its simplest form, reorder point equals average daily demand multiplied by the lead time in days, plus safety stock.' },
      { p: 'Safety stock is the buffer held against two uncertainties: demand being higher than forecast, and the supplier being later than expected. A common textbook method sets it as a service-level factor multiplied by the variability of demand over the lead time. The higher the service level you want, the more buffer you hold, and the more cash it ties up. That trade-off is a management decision, not a technical setting.' },
      { ol: [
        'Measure the real lead time per supplier from purchase order date to receipt, not the lead time on the supplier’s quotation.',
        'Measure daily or weekly demand per item over a period long enough to show its pattern.',
        'Measure how much demand varies around its average, and how much the lead time varies.',
        'Agree a target service level per item class: higher for critical, fast items, lower for slow or easily substituted ones.',
        'Calculate safety stock and the reorder point, then set the maximum from order economics (order costs, pack sizes, storage).',
        'Review the numbers quarterly, or sooner when a supplier or a season changes.'
      ] },
      { p: 'Most bad reorder points we see come from the first step: a lead time typed once at setup and never compared with actual receipts.' },
      { h2: 'What does Odoo provide natively, and what needs an external model?' },
      { p: 'Odoo provides rule-based replenishment natively; heavier statistical or machine-learning forecasting usually sits outside it and feeds results back. Knowing the boundary prevents both over-buying software and over-trusting a setting.' },
      { ul: [
        'Reordering rules. Odoo’s documentation describes min and max rules that keep forecasted stock above a minimum without exceeding a maximum. An automatic rule creates a purchase or manufacturing order when the scheduler runs (once a day by default) or when a confirmed sales order pushes the forecasted quantity below the minimum; a manual rule shows the need on the replenishment dashboard for a person to order.',
        'Visibility and horizon days. Odoo’s documentation explains that visibility days only add near-future demand once a reorder is already due, while horizon days look ahead and can trigger a rule earlier. Check which your version uses, because the setup differs between releases.',
        'Lead times. Vendor lead time, days to purchase and a purchase security lead time are configured in Odoo and drive order deadlines; their exact effect varies by version, so test in a copy database.',
        'Master Production Schedule (MPS). For long lead times or seasonal items, Odoo’s MPS plans against a demand forecast you can adjust, with a tool that suggests the forecast from past demand. Odoo’s documentation states that the MPS does not create orders automatically and that reordering rules should not be applied to products in the MPS.',
        'Odoo 20. Odoo’s “Meet Odoo 20” announcement says it calculates suggested minimum and maximum stock levels from the last 30 days of sales and drafts the purchase order, and the Odoo 20 release notes add a stock ageing report in the moves analysis.'
      ] },
      { p: 'Thirty days of sales is a short window: it will not see an annual season or a one-off spike. Treat Odoo’s suggestions as a starting point that a person reviews, and see [[blog/odoo-20-ai-features-accounting/|our map of Odoo 20’s AI features]] for how its AI consumes credits. An external model makes sense when you have many items, several years of clean history and drivers such as promotions; it should write back only suggested min and max values, never confirmed orders. The connection pattern is the one in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo]]: a dedicated user, limited rights, every change logged.' },
      { h2: 'How does forecasting help find slow-moving and obsolete stock?' },
      { p: 'Forecasting helps find slow-moving and obsolete stock because an item whose forecast demand is near zero while stock is high is, by definition, a candidate for review. The same data that drives replenishment drives the year-end question of whether stock is worth what the books say.' },
      { ul: [
        'Days of cover: stock on hand divided by forecast daily demand. Very high cover is the first signal.',
        'Age: time since the last receipt and the last sale; Odoo 20’s stock ageing report helps here.',
        'Trend: falling forecast over several periods, or a product being replaced by a newer one.',
        'Condition and price: damaged goods, expiry dates and selling prices below cost.'
      ] },
      { p: 'These signals do not set the write-down; they start the review. IAS 2 requires inventories to be measured at the lower of cost and net realisable value, usually item by item, and lists damage, obsolescence and falling selling prices among the reasons cost may not be recoverable. Our guide to [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]] shows how to document the NRV estimate so the auditor can follow it, and [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]] covers the valuation side.' },
      { h2: 'Which controls should govern automated replenishment?' },
      { p: 'Automated replenishment needs the same controls as any purchase, plus controls over the rules themselves, because a wrong rule buys the wrong thing every day until someone notices.' },
      { ul: [
        'Manual trigger for high-value or volatile items; automatic only for low-value, steady ones.',
        'Purchase approvals above a threshold still apply to orders created by rules or models, as set out in [[blog/odoo-20-purchase-approvals-automation/|Odoo 20 purchase approvals]].',
        'Three-way match at receipt and billing, so automated orders are checked against what arrived, as in [[blog/three-way-match-purchase-controls/|three-way match purchase controls]].',
        'Change log for min, max and lead-time values: who changed what, when and why, with the owner approving changes above an agreed size.',
        'Separation between the person who sets rules and the person who approves orders.',
        'Monthly exception report: orders far above the usual quantity, items ordered while stock is already high, suppliers with large lead-time slippage.'
      ] },
      { h2: 'How do you measure forecast accuracy?' },
      { p: 'You measure forecast accuracy by comparing each period’s forecast with actual demand, per item, and tracking both the size of the error and its direction. Size tells you how much to trust the forecast; direction tells you whether it is biased.' },
      { table: {
        caption: 'Forecast accuracy metrics a finance team can read',
        head: ['Metric', 'What it measures', 'How to read it'],
        rows: [
          ['MAE (mean absolute error)', 'Average size of the error in units', 'Easy to explain for a single item'],
          ['MAPE (mean absolute percentage error)', 'Average error as a percentage of actual demand', 'Misleading for items with very low or zero sales'],
          ['WAPE (weighted absolute percentage error)', 'Total absolute error divided by total actual demand', 'Better than MAPE across many items; weights by volume'],
          ['Bias', 'Whether forecasts are consistently above or below actual', 'Persistent positive bias builds excess stock; negative bias causes shortages']
        ]
      } },
      { p: 'Always compare a new model with a naive benchmark, such as “next month equals last month”. If the model does not beat the naive forecast, it is adding cost, not value.' },
      { h2: 'What does a sensible pilot look like?' },
      { ol: [
        'Prepare data: one record per product, correct units, categories and real lead times. The checklist is in [[blog/erp-data-readiness-for-ai/|ERP data readiness for AI]].',
        'Choose scope: one warehouse and a group of items with steady history, plus a handful of slow movers to test the obsolescence signals.',
        'Set the baseline: current stock days, shortages and the naive forecast error for the same items over the last periods.',
        'Run in shadow mode: the model suggests min and max values, people keep ordering as usual, and you compare.',
        'Switch the best items to suggested values with manual triggers; keep approvals unchanged.',
        'Review monthly: accuracy, bias, stock days, shortages and overrides by buyers (and why).',
        'Widen only when the pilot beats the baseline for several months and buyers trust it.'
      ] },
      { p: 'Do not announce savings before the pilot measures them against the baseline. The same honesty about benefits applies across finance, as argued in [[blog/ai-roadmap-finance-function-cfo/|an AI roadmap for the finance function]]. MFT’s [[services/odoo-erp/|Odoo team]] sets up replenishment rules, lead times and the controls around them as part of inventory implementations.' }
    ],
    faq: [
      { q: 'Does Odoo have built-in AI demand forecasting?', a: 'Odoo provides rule-based replenishment, a Master Production Schedule with a tool that suggests forecasts from past demand, and, in Odoo 20, suggested minimum and maximum levels based on the last 30 days of sales according to Odoo’s announcement. More advanced statistical or machine-learning forecasting usually runs outside Odoo and writes suggested values back.' },
      { q: 'How much history is needed for demand forecasting?', a: 'Enough to show the item’s pattern. A steady item may need only a few months, while a seasonal item needs at least one full cycle, and ideally more, so the model can separate the season from noise. Items with very little history are better managed with simple rules.' },
      { q: 'What is the difference between safety stock and a reorder point?', a: 'Safety stock is the buffer held against demand and lead-time uncertainty. The reorder point is the stock level that triggers a new order, and it equals expected demand during the lead time plus that safety stock. Changing safety stock therefore moves the reorder point.' },
      { q: 'Should automated replenishment create confirmed purchase orders?', a: 'Only for low-value, steady items with reliable suppliers. For costly, volatile or new items, use a manual trigger so a buyer reviews the suggestion, and keep the normal purchase approval thresholds for every order, however it was created.' },
      { q: 'Can a forecasting model decide inventory write-downs?', a: 'No. Low forecast demand and high stock age are signals that start a net realisable value review. The write-down itself is an accounting estimate under IAS 2 that management makes item by item, using the best evidence available, and documents for the auditor.' }
    ],
    sources: [
      { label: 'Odoo 20.0 documentation, "Reordering rules"', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules.html' },
      { label: 'Odoo 19.0 documentation, "Lead times"', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/lead_times.html' },
      { label: 'Odoo 19.0 documentation, "Master production schedule"', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/workflows/use_mps.html' },
      { label: 'Odoo, "Meet Odoo 20" (official announcement)', url: 'https://www.odoo.com/blog/odoo-news-5/meet-odoo-20-2439' },
      { label: 'Odoo, "Odoo 20 Release Notes"', url: 'https://www.odoo.com/odoo-20-release-notes' },
      { label: 'IFRS Foundation, "IAS 2 Inventories"', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' }
    ]
  },
  ar: {
    slug: 'ai-inventory-demand-forecasting-erp',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر منحنى رصيد مخزون ينخفض ثم يُعاد تزويده على شكل أسنان منشار فوق خط متقطع لمخزون الأمان، وحد إعادة الطلب مُبرز باللون السماوي.' },
    date: '2026-10-10',
    title: 'التنبؤ بالطلب على المخزون بالذكاء الاصطناعي في نظام {lat}ERP{/lat}: دليل عملي',
    metaTitle: 'التنبؤ بالطلب على المخزون بالذكاء الاصطناعي في {lat}ERP{/lat}',
    dek: 'معظم مشكلات المخزون مشكلات تنبؤ متنكرة: نقد محبوس في أصناف راكدة، ونقص في الأصناف التي تُباع. هكذا يعمل التنبؤ بالذكاء الاصطناعي، وما يقدمه {lat}Odoo{/lat} جاهزًا، وكيف تضبطه.',
    description: 'التنبؤ بالطلب على المخزون بالذكاء الاصطناعي: الطرق بلغة بسيطة، وحد إعادة الطلب ومخزون الأمان، والمخزون الراكد، وما يقدمه {lat}Odoo{/lat}، والضوابط، وخطة تجربة.',
    keywords: [
      'التنبؤ بالطلب بالذكاء الاصطناعي',
      'التنبؤ بالمخزون في نظام {lat}ERP{/lat}',
      'حد إعادة الطلب ومخزون الأمان',
      'قواعد إعادة الطلب في أودو',
      'المخزون الراكد والمتقادم',
      'قياس دقة التنبؤ'
    ],
    about: ['التنبؤ بالطلب', 'إدارة المخزون', 'مخزون الأمان', 'معيار المحاسبة الدولي {lat}IAS 2{/lat}', '{lat}Odoo{/lat}'],
    answer: 'التنبؤ بالطلب على المخزون بالذكاء الاصطناعي يستخدم تاريخ المبيعات وإشارات أخرى لتوقع الكمية المطلوبة من كل صنف، ثم يضبط حد إعادة الطلب وكميات الشراء في النظام. ينجح أكثر مع الأصناف ذات التاريخ المستقر، ويحتاج بيانات أصناف نظيفة، ويجب قياس دقته وانحيازه. ويبقى على الإنسان اعتماد أوامر الشراء الكبيرة أو غير المعتادة ومراجعة المخزون الراكد لتخفيض قيمته.',
    takeaways: [
      'التنبؤ يتعلق بالأخطاء لا بالأرقام الكاملة: قِس الدقة والانحياز كل شهر.',
      'حد إعادة الطلب يساوي الطلب المتوقع خلال مدة التوريد مضافًا إليه مخزون الأمان؛ وصحّح مدة التوريد أولًا.',
      'يقدم {lat}Odoo{/lat} قواعد إعادة الطلب ولوحة التزويد، وجدول الإنتاج الرئيسي للآفاق الأطول؛ والنماذج الأثقل تعمل خارجه.',
      'التزويد الآلي يحتاج ضوابط: حدود واعتمادات وتشغيل يدوي للأصناف المكلفة وسجل لتعديلات القواعد.',
      'إشارات الركود تغذي مراجعة صافي القيمة القابلة للتحقق وفق {lat}IAS 2{/lat}، وهي تبقى حكمًا مهنيًا.'
    ],
    body: [
      { p: 'اسأل مدير المستودع والمدير المالي عن المخزون نفسه، وستسمع غالبًا شكويين. المستودع يقول إن الأصناف التي يريدها العملاء ناقصة دائمًا، والمالية تقول إن الميزانية تحمل مخزونًا لم يتحرك منذ سنة. الاثنان على حق، والشكويان عرضان لشيء واحد: قرارات شراء تُتخذ بالعادة لا بتنبؤ مقيس.' },
      { p: 'يعِد التنبؤ بالطلب بالذكاء الاصطناعي بإصلاح ذلك، وينجح أحيانًا. يشرح هذا الدليل بلغة بسيطة ماذا تفعل طرق التنبؤ، وكيف يرتبط بها حد إعادة الطلب ومخزون الأمان، وما يقدمه {lat}Odoo{/lat} جاهزًا، ومتى نحتاج نماذج خارجية، وما الضوابط التي تمنع التزويد الآلي من شراء الأشياء الخطأ بسرعة. وللصورة الأوسع ابدأ من [[blog/ai-in-accounting-guide-2026/|دليلنا العملي للذكاء الاصطناعي في المحاسبة]].' },
      { h2: 'ما التنبؤ بالطلب على المخزون بالذكاء الاصطناعي؟' },
      { p: 'التنبؤ بالطلب على المخزون بالذكاء الاصطناعي هو استخدام نماذج إحصائية ونماذج تعلّم آلي لتوقع الطلب المستقبلي على كل صنف، من تاريخ مبيعاته وإشارات أخرى كالموسمية والعروض وتغيّر الأسعار، ليضبط النظام حد إعادة الطلب وكميات الشراء آليًا. والمخرج رقم له هامش خطأ، لا يقين أبدًا.' },
      { p: 'والقيمة ليست في التنبؤ نفسه بل في القرار الذي يحسّنه. فالتنبؤ الجيد يخفّض مخزون الأصناف البطيئة ونقص الأصناف السريعة في الوقت نفسه. أما التنبؤ السيئ الذي يُوثق به دون فحص فيفعل العكس بسرعة الأتمتة.' },
      { h2: 'ما طرق التنبؤ التي يحتاج الفريق المالي إلى فهمها؟' },
      { p: 'يحتاج الفريق المالي إلى فهم أربع عائلات من الطرق، من الأبسط إلى الأعقد، وقاعدة واحدة: ابدأ بالبسيط، ولا تنتقل إلى الأعقد إلا بعد أن تقيس البسيط وتتفوق عليه.' },
      { table: {
        caption: 'طرق التنبؤ بلغة بسيطة',
        head: ['الطريقة', 'ماذا تفعل', 'تنجح حين', 'انتبه إلى'],
        rows: [
          ['المتوسط المتحرك', 'تأخذ متوسط مبيعات آخر بضع فترات', 'الطلب مستقر بلا اتجاه', 'بطيئة في التفاعل مع التغيير وتتجاهل الموسمية'],
          ['التمهيد الأُسّي', 'تعطي الفترات الأحدث وزنًا أكبر، وبعض صورها تضيف الاتجاه والموسمية', 'يوجد اتجاه أو نمط موسمي واضح', 'تحتاج تاريخًا كافيًا لتقدير الموسم'],
          ['الانحدار مع المحركات', 'تربط الطلب بمحركات كالسعر والعروض والمناسبات', 'تعرف ما يحرك الطلب وتسجله', 'المحركات نفسها تحتاج تنبؤًا؛ والمدخل السيئ يعطي مخرجًا سيئًا'],
          ['نماذج التعلّم الآلي', 'تتعلم الأنماط عبر أصناف وإشارات كثيرة معًا', 'أصناف كثيرة وتاريخ طويل نظيف وإشارات متعددة', 'أصعب في التفسير، وقد تحفظ الماضي بدل أن تتعلمه، وتحتاج متابعة']
        ]
      } },
      { p: 'والطلب المتقطع، حين يُباع الصنف نادرًا وبدفعات، يُفشل معظم الطرق. وقطع الغيار وأصناف المشروعات تتصرف غالبًا هكذا، وتنجح معها قاعدة بسيطة (حد أدنى ثابت، وشراء عند الطلب) أكثر من أي نموذج.' },
      { h2: 'كيف يعمل حد إعادة الطلب ومخزون الأمان؟' },
      { p: 'حد إعادة الطلب هو مستوى المخزون الذي يجب عنده إصدار أمر جديد ليصل قبل نفاد الصنف. وفي أبسط صوره يساوي متوسط الطلب اليومي مضروبًا في مدة التوريد بالأيام، مضافًا إليه مخزون الأمان.' },
      { p: 'ومخزون الأمان هو الاحتياطي الذي يُحتفظ به لمواجهة مصدرين لعدم اليقين: طلب أعلى من المتوقع، ومورد يتأخر عن موعده. وطريقة شائعة في المراجع تحسبه بضرب معامل مستوى الخدمة في تذبذب الطلب خلال مدة التوريد. وكلما رفعت مستوى الخدمة المطلوب زاد الاحتياطي وزاد النقد المحبوس فيه، وهذه موازنة تقررها الإدارة لا إعداد تقني.' },
      { ol: [
        'قِس مدة التوريد الفعلية لكل مورد من تاريخ أمر الشراء إلى الاستلام، لا المدة المكتوبة في عرض السعر.',
        'قِس الطلب اليومي أو الأسبوعي لكل صنف على فترة كافية لإظهار نمطه.',
        'قِس مقدار تذبذب الطلب حول متوسطه، ومقدار تذبذب مدة التوريد.',
        'اتفق على مستوى خدمة مستهدف لكل فئة: أعلى للأصناف الحرجة والسريعة، وأقل للبطيئة أو القابلة للاستبدال.',
        'احسب مخزون الأمان وحد إعادة الطلب، ثم حدد الحد الأقصى من اقتصاديات الطلب (تكلفة الأمر، وحجم العبوة، والتخزين).',
        'راجع الأرقام كل ربع سنة، أو أبكر إن تغيّر مورد أو موسم.'
      ] },
      { p: 'ومعظم حدود إعادة الطلب السيئة التي نراها تأتي من الخطوة الأولى: مدة توريد كُتبت مرة عند الإعداد ولم تُقارن أبدًا بالاستلامات الفعلية.' },
      { h2: 'ماذا يقدم {lat}Odoo{/lat} جاهزًا، ومتى نحتاج نموذجًا خارجيًا؟' },
      { p: 'يقدم {lat}Odoo{/lat} التزويد القائم على القواعد جاهزًا، أما التنبؤ الإحصائي أو بالتعلم الآلي الأثقل فيعمل عادة خارجه ويعيد إليه النتائج. ومعرفة هذا الحد تمنع شراء برامج لا تلزم، وتمنع الثقة الزائدة في إعداد.' },
      { ul: [
        'قواعد إعادة الطلب. تصف وثائق {lat}Odoo{/lat} قواعد حد أدنى وأقصى تُبقي المخزون المتوقع فوق حد أدنى دون تجاوز حد أقصى. والقاعدة الآلية تنشئ أمر شراء أو تصنيع عند تشغيل المجدول (مرة يوميًا افتراضيًا) أو حين يدفع أمر بيع مؤكد الكمية المتوقعة تحت الحد الأدنى، أما القاعدة اليدوية فتعرض الحاجة على لوحة التزويد ليصدر شخص الأمر.',
        'أيام الرؤية وأيام الأفق. توضح وثائق {lat}Odoo{/lat} أن أيام الرؤية لا تضيف طلب المستقبل القريب إلا إذا كانت إعادة الطلب مستحقة أصلًا، بينما تنظر أيام الأفق إلى الأمام وقد تشغّل القاعدة أبكر. تأكد مما يستخدمه إصدارك، فالإعداد يختلف بين الإصدارات.',
        'مُدد التوريد. مدة توريد المورد وأيام الشراء ومدة الأمان للشراء تُضبط في {lat}Odoo{/lat} وتحدد مواعيد الأوامر، وأثرها الدقيق يختلف بين الإصدارات، فاختبرها على نسخة تجريبية.',
        'جدول الإنتاج الرئيسي ({lat}MPS{/lat}). للأصناف طويلة التوريد أو الموسمية، يخطط {lat}MPS{/lat} مقابل تنبؤ بالطلب يمكن تعديله، مع أداة تقترح التنبؤ من الطلب السابق. وتنص وثائق {lat}Odoo{/lat} على أنه لا ينشئ أوامر آليًا، وعلى عدم تطبيق قواعد إعادة الطلب على الأصناف المضافة إليه.',
        '{lat}Odoo 20{/lat}. يقول إعلان {lat}"Meet Odoo 20"{/lat} الرسمي إنه يحسب حدودًا دنيا وقصوى مقترحة من مبيعات آخر {lat}30{/lat} يومًا ويصوغ أمر الشراء، وتضيف ملاحظات إصدار {lat}Odoo 20{/lat} تقرير أعمار المخزون ضمن تحليل الحركات.'
      ] },
      { p: 'ومبيعات {lat}30{/lat} يومًا نافذة قصيرة لا ترى موسمًا سنويًا ولا قفزة عارضة، فاعتبر اقتراحات {lat}Odoo{/lat} نقطة بداية يراجعها شخص، وانظر [[blog/odoo-20-ai-features-accounting/|خريطتنا لخصائص الذكاء الاصطناعي في {lat}Odoo 20{/lat}]] لمعرفة كيف تستهلك أرصدته. ويصبح النموذج الخارجي منطقيًا حين تكون الأصناف كثيرة والتاريخ نظيفًا لسنوات وهناك محركات كالعروض، على أن يعيد إلى النظام قيم حد أدنى وأقصى مقترحة فقط، لا أوامر مؤكدة. ونمط الربط هو نفسه في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat}]]: مستخدم مخصص، وصلاحيات محدودة، وكل تعديل مسجّل.' },
      { h2: 'كيف يساعد التنبؤ في كشف المخزون الراكد والمتقادم؟' },
      { p: 'يساعد لأن الصنف الذي يقترب طلبه المتوقع من الصفر بينما رصيده مرتفع هو بالتعريف مرشح للمراجعة. فالبيانات التي تقود التزويد هي نفسها التي تجيب عن سؤال نهاية السنة: هل يساوي المخزون ما تقوله الدفاتر؟' },
      { ul: [
        'أيام التغطية: الرصيد مقسومًا على الطلب اليومي المتوقع، والتغطية المرتفعة جدًا هي الإشارة الأولى.',
        'العمر: المدة منذ آخر استلام وآخر بيع، ويساعد هنا تقرير أعمار المخزون في {lat}Odoo 20{/lat}.',
        'الاتجاه: تنبؤ متراجع عبر عدة فترات، أو صنف يحل محله صنف أحدث.',
        'الحالة والسعر: بضاعة تالفة، وتواريخ انتهاء، وأسعار بيع أقل من التكلفة.'
      ] },
      { p: 'هذه الإشارات لا تحدد التخفيض، بل تبدأ المراجعة. فمعيار {lat}IAS 2{/lat} يطلب قياس المخزون بالتكلفة أو صافي القيمة القابلة للتحقق أيهما أقل، وعادة صنفًا صنفًا، ويذكر التلف والتقادم وانخفاض أسعار البيع ضمن أسباب عدم استرداد التكلفة. ويشرح دليلنا عن [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية في نهاية السنة]] كيف توثّق تقدير صافي القيمة القابلة للتحقق ليتتبعه المراجع، ويغطي مقال [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]] جانب التقييم.' },
      { h2: 'ما الضوابط التي تحكم التزويد الآلي؟' },
      { p: 'يحتاج التزويد الآلي إلى ضوابط أي عملية شراء، ومعها ضوابط على القواعد نفسها، لأن القاعدة الخاطئة تشتري الشيء الخطأ كل يوم حتى ينتبه أحد.' },
      { ul: [
        'تشغيل يدوي للأصناف المرتفعة القيمة أو المتقلبة، وآلي للأصناف منخفضة القيمة والمستقرة فقط.',
        'حدود اعتماد الشراء تظل سارية على الأوامر التي تنشئها القواعد أو النماذج، كما في [[blog/odoo-20-purchase-approvals-automation/|اعتمادات الشراء في {lat}Odoo 20{/lat}]].',
        'المطابقة الثلاثية عند الاستلام والفوترة، ليُفحص الأمر الآلي مقابل ما وصل فعلًا، كما في [[blog/three-way-match-purchase-controls/|ضوابط المطابقة الثلاثية في المشتريات]].',
        'سجل تعديلات للحد الأدنى والأقصى ومدد التوريد: من غيّر ماذا ومتى ولماذا، مع اعتماد المالك للتعديلات التي تتجاوز حجمًا متفقًا عليه.',
        'الفصل بين من يضبط القواعد ومن يعتمد الأوامر.',
        'تقرير استثناءات شهري: أوامر بكميات تتجاوز المعتاد كثيرًا، وأصناف طُلبت ورصيدها مرتفع، وموردون تأخرت مددهم كثيرًا.'
      ] },
      { h2: 'كيف تقيس دقة التنبؤ؟' },
      { p: 'تقيسها بمقارنة تنبؤ كل فترة بالطلب الفعلي لكل صنف، وتتبّع حجم الخطأ واتجاهه معًا. فالحجم يخبرك بمدى الثقة في التنبؤ، والاتجاه يخبرك هل هو منحاز.' },
      { table: {
        caption: 'مقاييس دقة التنبؤ التي يستطيع الفريق المالي قراءتها',
        head: ['المقياس', 'ماذا يقيس', 'كيف تقرؤه'],
        rows: [
          ['متوسط الخطأ المطلق ({lat}MAE{/lat})', 'متوسط حجم الخطأ بالوحدات', 'سهل الشرح لصنف واحد'],
          ['متوسط نسبة الخطأ المطلق ({lat}MAPE{/lat})', 'متوسط الخطأ كنسبة من الطلب الفعلي', 'مضلل للأصناف قليلة المبيعات أو عديمتها'],
          ['نسبة الخطأ المطلق المرجحة ({lat}WAPE{/lat})', 'مجموع الأخطاء المطلقة مقسومًا على مجموع الطلب الفعلي', 'أفضل من {lat}MAPE{/lat} عبر أصناف كثيرة لأنه يرجّح بالحجم'],
          ['الانحياز ({lat}Bias{/lat})', 'هل التنبؤ أعلى أو أقل من الفعلي باستمرار', 'الانحياز الموجب المستمر يبني مخزونًا زائدًا، والسالب يسبب النقص']
        ]
      } },
      { p: 'وقارن أي نموذج جديد دائمًا بمرجع ساذج مثل «الشهر القادم يساوي الشهر الماضي». فإن لم يتفوق النموذج عليه، فهو يضيف تكلفة لا قيمة.' },
      { h2: 'كيف تبدو تجربة معقولة؟' },
      { ol: [
        'جهّز البيانات: سجل واحد لكل صنف، ووحدات وفئات صحيحة، ومدد توريد حقيقية. وقائمة الفحص في [[blog/erp-data-readiness-for-ai/|جاهزية بيانات {lat}ERP{/lat} للذكاء الاصطناعي]].',
        'اختر النطاق: مستودع واحد ومجموعة أصناف ذات تاريخ مستقر، ومعها عدد قليل من الأصناف البطيئة لاختبار إشارات التقادم.',
        'حدد خط الأساس: أيام المخزون الحالية، وحالات النقص، وخطأ التنبؤ الساذج للأصناف نفسها في الفترات الأخيرة.',
        'شغّل في وضع الظل: النموذج يقترح الحدود، والمشترون يواصلون عملهم المعتاد، وأنت تقارن.',
        'انقل أفضل الأصناف إلى القيم المقترحة بتشغيل يدوي، مع إبقاء الاعتمادات كما هي.',
        'راجع شهريًا: الدقة، والانحياز، وأيام المخزون، والنقص، وتجاوزات المشترين للاقتراح (ولماذا).',
        'لا تتوسع إلا حين تتفوق التجربة على خط الأساس عدة أشهر ويثق بها المشترون.'
      ] },
      { p: 'ولا تعلن وفورات قبل أن تقيسها التجربة مقابل خط الأساس؛ وهذه الأمانة في قياس العائد تنطبق على الإدارة المالية كلها، كما في [[blog/ai-roadmap-finance-function-cfo/|خارطة طريق الذكاء الاصطناعي للإدارة المالية]]. ويضبط [[services/odoo-erp/|فريق {lat}Odoo{/lat}]] في {lat}MFT{/lat} قواعد التزويد ومدد التوريد والضوابط حولها ضمن مشروعات المخزون.' }
    ],
    faq: [
      { q: 'هل في {lat}Odoo{/lat} تنبؤ بالطلب بالذكاء الاصطناعي مدمج؟', a: 'يقدم {lat}Odoo{/lat} تزويدًا قائمًا على القواعد، وجدول إنتاج رئيسيًا فيه أداة تقترح التنبؤ من الطلب السابق، وفي {lat}Odoo 20{/lat} حدودًا دنيا وقصوى مقترحة من مبيعات آخر {lat}30{/lat} يومًا وفق إعلان الشركة. أما التنبؤ الإحصائي أو بالتعلم الآلي المتقدم فيعمل عادة خارج {lat}Odoo{/lat} ويعيد إليه قيمًا مقترحة.' },
      { q: 'كم من التاريخ نحتاج للتنبؤ بالطلب؟', a: 'ما يكفي لإظهار نمط الصنف. فالصنف المستقر قد تكفيه شهور قليلة، أما الموسمي فيحتاج دورة كاملة على الأقل، والأفضل أكثر، ليفصل النموذج الموسم عن الضجيج. والأصناف قليلة التاريخ تُدار بقواعد بسيطة أفضل.' },
      { q: 'ما الفرق بين مخزون الأمان وحد إعادة الطلب؟', a: 'مخزون الأمان هو الاحتياطي لمواجهة عدم اليقين في الطلب ومدة التوريد. وحد إعادة الطلب هو مستوى المخزون الذي يطلق أمرًا جديدًا، ويساوي الطلب المتوقع خلال مدة التوريد مضافًا إليه مخزون الأمان. لذلك يحرّك تغيير مخزون الأمان حد إعادة الطلب.' },
      { q: 'هل ينشئ التزويد الآلي أوامر شراء مؤكدة؟', a: 'فقط للأصناف منخفضة القيمة والمستقرة مع موردين موثوقين. أما الأصناف المكلفة أو المتقلبة أو الجديدة فاستخدم لها التشغيل اليدوي ليراجع المشتري الاقتراح، وأبقِ حدود اعتماد الشراء المعتادة على كل أمر أيًّا كان مصدره.' },
      { q: 'هل يقرر نموذج التنبؤ تخفيض قيمة المخزون؟', a: 'لا. انخفاض الطلب المتوقع وارتفاع عمر المخزون إشارتان تبدآن مراجعة صافي القيمة القابلة للتحقق. أما التخفيض نفسه فتقدير محاسبي وفق {lat}IAS 2{/lat} تُجريه الإدارة صنفًا صنفًا بأفضل دليل متاح، وتوثّقه للمراجع.' }
    ],
    sources: [
      { label: 'وثائق {lat}Odoo 20.0{/lat}، قواعد إعادة الطلب {lat}"Reordering rules"{/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/reordering_rules.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، مدد التوريد {lat}"Lead times"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/inventory/warehouses_storage/replenishment/lead_times.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، جدول الإنتاج الرئيسي {lat}"Master production schedule"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/workflows/use_mps.html' },
      { label: 'إعلان {lat}Odoo{/lat} الرسمي {lat}"Meet Odoo 20"{/lat}', url: 'https://www.odoo.com/blog/odoo-news-5/meet-odoo-20-2439' },
      { label: 'ملاحظات إصدار {lat}Odoo 20{/lat} {lat}"Odoo 20 Release Notes"{/lat}', url: 'https://www.odoo.com/odoo-20-release-notes' },
      { label: 'مؤسسة المعايير الدولية لإعداد التقارير المالية، معيار {lat}IAS 2{/lat} المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' }
    ]
  }
};
