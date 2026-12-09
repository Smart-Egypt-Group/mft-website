// 86. Inventory net realisable value under IAS 2 and EAS 2: lower of cost and NRV, slow-moving stock, write-downs and reversals
module.exports = {
  en: {
    slug: 'inventory-net-realisable-value',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: boxes of stock flow through a glowing white core onto a white ledger page with two bars side by side, cost and net realisable value, the lower bar highlighted in cyan and a small downward arrow marking the write-down.' },
    date: '2026-12-09',
    title: 'Inventory net realisable value under IAS 2 and EAS 2: write-downs, slow-moving stock and reversals',
    metaTitle: 'Inventory Net Realisable Value: IAS 2 Write-Down Guide',
    dek: 'Inventory is measured at the lower of cost and net realisable value. The rule is one line; applying it to thousands of items, some of which have not moved in a year, is not. Here is how to estimate NRV, how to treat slow-moving stock, when write-downs reverse, and what changes for tax in Egypt.',
    description: 'Inventory net realisable value under IAS 2 and EAS 2: lower of cost and NRV, estimating NRV, slow-moving stock, write-down entries, reversals and tax effects.',
    keywords: [
      'inventory net realisable value',
      'lower of cost and net realisable value IAS 2',
      'inventory write-down journal entry',
      'slow-moving inventory provision',
      'reversal of inventory write-down',
      'EAS 2 inventory Egypt',
      'NRV calculation example'
    ],
    about: ['IAS 2 Inventories', 'Egyptian Accounting Standard No. 2 Inventories', 'Net realisable value', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'Inventory net realisable value is the estimated selling price in the ordinary course of business less the estimated costs of completion and the costs necessary to make the sale. IAS 2 and Egypt’s EAS 2 require inventory to be measured at the lower of cost and NRV, usually item by item. A write-down is expensed when it occurs and reversed, up to original cost, if NRV later recovers.',
    takeaways: [
      'Inventory is measured at the lower of cost and net realisable value; NRV is an entity-specific estimate, not fair value.',
      'Write-downs are normally made item by item; grouping is allowed only for similar or related items, never for a whole category such as "finished goods".',
      'Slow-moving stock is a signal, not a rule: an ageing-based percentage needs evidence such as actual selling prices, scrap values and sales history.',
      'A write-down is reversed when the circumstances that caused it no longer exist, but never above original cost; the reversal reduces the inventory expense.',
      'In Egypt a provision for obsolete stock is not tax deductible when charged, so it usually creates a deferred tax asset to assess.'
    ],
    body: [
      { p: 'In most trading and manufacturing companies in Egypt and Saudi Arabia, inventory is one of the largest assets and one of the least examined at the item level. The cost is in the ERP; the question at year-end is whether every item can still be sold for at least that cost. When it cannot, IAS 2 and EAS 2 require a write-down. This guide explains how to apply the net realisable value test in practice, as of 9 December 2026.' },
      { h2: 'What is inventory net realisable value under IAS 2?' },
      { p: 'IAS 2 Inventories, issued by the IASB, defines net realisable value (NRV) as the estimated selling price in the ordinary course of business less the estimated costs of completion and the estimated costs necessary to make the sale. Inventories are measured at the lower of cost and NRV. NRV is entity-specific: it reflects what this company expects to receive in its own markets, which can differ from fair value. Saudi companies apply IAS 2 as part of IFRS as endorsed by SOCPA; Egyptian companies apply EAS 2 Inventories, which is based on IAS 2. Egyptian practice often calls NRV "net selling value"; the concept is the same.' },
      { p: 'Cost itself has to be right first: purchase cost, conversion costs and other costs of bringing the inventory to its present location and condition, using FIFO, weighted average or specific identification. Abnormal waste and storage costs that are not part of the production process are excluded. How Odoo computes cost under each method is covered in our article on [[blog/odoo-inventory-valuation-fifo-avco/|Odoo inventory valuation: FIFO vs AVCO]].' },
      { h2: 'How do you estimate NRV in practice?' },
      { ol: [
        'Start from actual selling prices after the year-end where available: invoices issued in the first weeks of the new year are the strongest evidence of what the stock was worth at year-end.',
        'Where there are no recent sales, use current price lists adjusted for the discounts actually given, or quotations from buyers of surplus or scrap.',
        'Deduct costs to complete (for work in progress and raw materials that must be processed) and costs necessary to sell, such as commissions and delivery.',
        'Consider the purpose: stock held for a firm sales contract is measured against the contract price, not general selling prices.',
        'Raw materials are not written down below cost if the finished goods in which they will be used are expected to sell at or above cost; when a fall in raw material prices shows that finished goods cost exceeds NRV, the replacement cost of the materials may be the best available measure.'
      ] },
      { p: 'Events after the reporting period matter. A price cut in January may confirm conditions that existed at 31 December; a fire in February does not. The distinction follows the rules on adjusting and non-adjusting events and should be documented.' },
      { h2: 'Item by item or by group?' },
      { p: 'IAS 2 states that inventories are usually written down to NRV item by item. In some circumstances it is appropriate to group similar or related items, for example items of a product line that have similar purposes, are produced and marketed in the same area and cannot practically be evaluated separately. It is not appropriate to write down by broad classification such as all finished goods or all items of one segment, because gains on some items would hide losses on others.' },
      { h2: 'How should slow-moving and obsolete stock be treated?' },
      { p: 'Slow movement is an indicator that NRV may be below cost, not a measurement in itself. Many companies use an ageing-based policy (for example a percentage for items with no movement for twelve months, a higher one for twenty-four months). That can be a reasonable way to estimate, but only if it is calibrated to evidence and reviewed against the facts each year.' },
      { ul: [
        'Run an ageing of stock by last movement date, not by purchase date alone; items with tiny recent movements can hide large dead balances.',
        'Compare quantities on hand with recent sales or consumption: two years of cover on a fashion item is a different risk from two years on a spare part.',
        'Check expiry dates, technical obsolescence, damaged stock found at the count, and products being discontinued.',
        'For items with no market, use realistic scrap or disposal values, net of disposal costs.',
        'Document the reasons for each significant write-down and the evidence behind percentages.'
      ] },
      { p: 'The physical count is the best moment to identify damaged and obsolete items; our [[blog/inventory-count-audit-program/|inventory count audit program]] sets out how to record them during the count so that the NRV review starts from facts.' },
      { h2: 'Illustrative example: a write-down and its reversal' },
      { p: 'The figures below are illustrative only and do not describe a real company or market prices.' },
      { table: {
        caption: 'Illustrative NRV test for one finished goods item (currency units)',
        head: ['Item', 'Year 1 year-end', 'Year 2 year-end'],
        rows: [
          ['Units on hand', '1,000', '600 (400 sold in year 2)'],
          ['Cost per unit', '200', '200'],
          ['Estimated selling price per unit', '180', '215'],
          ['Costs to sell per unit', '15', '15'],
          ['NRV per unit', '165', '200'],
          ['Carrying amount per unit (lower of cost and NRV)', '165', '200'],
          ['Write-down (reversal) in the year', '35,000', '(21,000) on the 600 units remaining']
        ]
      } },
      { p: 'Year 1: Dr Cost of sales (inventory write-down) 35,000, Cr Inventory or inventory allowance 35,000. In year 2 the 400 units sold take their written-down amount to cost of sales. For the remaining 600 units, NRV has recovered to 200, equal to cost, so the write-down of 35 per unit on 600 units is reversed: Dr Inventory allowance 21,000, Cr Cost of sales 21,000. The reversal cannot take the carrying amount above the original cost of 200, even though the selling price less costs to sell is now 200 and could rise further.' },
      { h2: 'When can an inventory write-down be reversed?' },
      { p: 'IAS 2 requires a new assessment of NRV at each subsequent period. When the circumstances that caused the write-down no longer exist, or there is clear evidence of an increase in NRV because of changed economic circumstances, the write-down is reversed so that the new carrying amount is the lower of cost and the revised NRV. The amount of any reversal is recognised as a reduction in the amount of inventories recognised as an expense in the period it occurs, and both write-downs and reversals, with the circumstances that led to a reversal, are disclosed. Confirm the equivalent wording in EAS 2 with your auditor.' },
      { h2: 'What are the tax and zakat effects?' },
      { p: 'In Egypt, Article 24 of the Income Tax Law makes provisions of every kind non-deductible when charged, as summarised by NPI Egypt. A general allowance for obsolete stock is therefore usually added back, and the loss becomes deductible when the stock is actually sold, scrapped or destroyed in a way the tax authority accepts. Keep evidence of disposals, such as destruction minutes and committee approvals. The timing difference is explained in our guides to [[blog/egypt-book-tax-adjustments/|Egypt book-tax adjustments]] and [[blog/deferred-tax-ias-12/|deferred tax under IAS 12 and EAS 24]].' },
      { p: 'Saudi companies should check how inventory and related provisions are treated in the zakat base under ZATCA’s zakat regulations; the accounting write-down does not automatically carry into the zakat computation. Agree the treatment with your zakat adviser.' },
      { h2: 'What do auditors look for?' },
      { ol: [
        'A reconciliation of the stock valuation report to the general ledger at year-end.',
        'Testing of cost: purchase invoices, landed costs and, for manufacturers, the overhead absorption.',
        'Testing of NRV on a sample of items using post year-end sales invoices and price lists.',
        'The slow-moving and obsolete stock policy, its calibration and its consistent application.',
        'The movement in the allowance: charges, utilisations on disposal, and reversals with their reasons.',
        'Count results: damaged and obsolete items noted during the count, and whether they were written down.'
      ] },
      { p: 'The NRV review belongs in the [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]], and the threshold for investigating individual items should be set with reference to [[blog/materiality-isa-320-threshold/|materiality]]: a few large items usually matter more than a long tail of small ones.' },
      { quote: 'The cost of an item is in the system. Whether anyone will still pay that cost is a question only the business can answer.' },
      { p: 'MFT prepares stock ageing analyses, NRV testing and allowance roll-forwards for Egyptian companies, and supports Saudi companies with readiness reviews, internal audit support and Odoo inventory configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; the estimate is management’s, reviewed by your licensed external auditor.' },
      { p: 'This article is general information as of 9 December 2026, not accounting advice for a specific company.' }
    ],
    faq: [
      { q: 'Is net realisable value the same as fair value?', a: 'No. NRV is entity-specific: the amount this company expects to realise from selling the inventory in its ordinary course of business, less costs to complete and sell. Fair value is a market-based price between participants and can differ.' },
      { q: 'Can we book a general percentage provision for slow-moving stock?', a: 'An ageing-based percentage can be a reasonable estimation method if it is supported by evidence such as actual selling prices, scrap values and sales history, and reviewed each year. A percentage with no support is unlikely to satisfy IAS 2 or the auditor.' },
      { q: 'Can an inventory write-down be reversed?', a: 'Yes. If the circumstances that caused it no longer exist or NRV clearly increases, the write-down is reversed, but the carrying amount cannot exceed the original cost. The reversal reduces the inventory expense of the period.' },
      { q: 'Should raw materials be written down when their price falls?', a: 'Not if the finished goods in which they will be incorporated are still expected to sell at or above cost. When the finished goods cost exceeds their NRV, the materials are written down, and replacement cost may be the best available measure of their NRV.' },
      { q: 'Is the obsolete stock provision deductible for tax in Egypt?', a: 'Not when it is charged, because provisions are non-deductible under the Income Tax Law. The loss is generally deductible when the stock is actually sold, scrapped or destroyed with acceptable evidence, which creates a timing difference for deferred tax.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 2 Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, IFRIC staff paper: IAS 2, costs necessary to sell inventories (February 2021)', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2021/february/ifric/ap03-ias2-costs-necessary-to-sell-inventories.pdf' },
      { label: 'Grant Thornton Australia, IFRS factsheet: IAS 2 Inventories', url: 'https://www.grantthornton.com.au/globalassets/1.-member-firms/australian-website/technical-publications/ifrs/gtal_2016_factsheet-ias2-inventories.pdf' },
      { label: 'PKF, IAS 2 Inventories summary', url: 'https://pkf.com/media/8d891e8144729e5/ias-2-inventories.pdf' },
      { label: 'IFRS Foundation, Egypt jurisdiction profile (EAS based on IFRS)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'NPI Egypt, deductible expenses under the Egyptian Income Tax Law', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: 'IFRS Foundation, Saudi Arabia jurisdiction profile (IFRS as endorsed by SOCPA)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' }
    ]
  },
  ar: {
    slug: 'inventory-net-realisable-value',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: صناديق مخزون تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء عليها عمودان متجاوران، التكلفة وصافي القيمة البيعية، مع إبراز العمود الأقل باللون السماوي وسهم صغير نحو الأسفل يمثل التخفيض.' },
    date: '2026-12-09',
    title: 'صافي القيمة البيعية للمخزون وفق معيار المحاسبة المصري {lat}2{/lat} و {lat}IAS 2{/lat}: التخفيض والمخزون الراكد ورد التخفيض',
    metaTitle: 'صافي القيمة البيعية للمخزون: معيار {lat}2{/lat} و {lat}IAS 2{/lat}',
    dek: 'يُقاس المخزون بالتكلفة أو صافي القيمة البيعية أيهما أقل. القاعدة سطر واحد، أما تطبيقها على آلاف الأصناف وبعضها لم يتحرك منذ سنة فليس كذلك. نشرح كيف يُقدّر صافي القيمة البيعية (صافي القيمة القابلة للتحقق)، وكيف يُعالج المخزون الراكد، ومتى يُرد التخفيض، وما الأثر الضريبي في مصر.',
    description: 'صافي القيمة البيعية للمخزون وفق معيار المحاسبة المصري {lat}2{/lat} و {lat}IAS 2{/lat}: التكلفة أو صافي القيمة أيهما أقل، والمخزون الراكد، وقيد التخفيض ورده، والأثر الضريبي.',
    keywords: [
      'صافي القيمة البيعية للمخزون',
      'التكلفة أو صافي القيمة القابلة للتحقق أيهما أقل',
      'معيار المحاسبة المصري رقم 2 المخزون',
      'مخصص المخزون الراكد وبطيء الحركة',
      'قيد تخفيض المخزون',
      'رد الانخفاض في قيمة المخزون',
      'صافي القيمة القابلة للتحقق IAS 2'
    ],
    about: ['المعيار الدولي {lat}IAS 2{/lat} المخزون', 'معيار المحاسبة المصري رقم {lat}2{/lat} المخزون', 'صافي القيمة القابلة للتحقق', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'صافي القيمة البيعية للمخزون، ويسمى في المعايير الدولية صافي القيمة القابلة للتحقق، هو سعر البيع المقدر في سياق النشاط المعتاد ناقصًا تكاليف الإتمام المقدرة والتكاليف اللازمة لإتمام البيع. ويشترط {lat}IAS 2{/lat} ومعيار المحاسبة المصري {lat}2{/lat} قياس المخزون بالتكلفة أو صافي القيمة أيهما أقل، عادة لكل صنف. ويُحمّل التخفيض مصروفًا ويُرد في حدود التكلفة الأصلية إذا تعافت القيمة.',
    takeaways: [
      'يُقاس المخزون بالتكلفة أو صافي القيمة البيعية أيهما أقل، وصافي القيمة تقدير خاص بالمنشأة وليس القيمة العادلة.',
      'يتم التخفيض عادة لكل صنف على حدة، ولا يجوز التجميع إلا للأصناف المتشابهة أو المترابطة، وليس لفئة كاملة مثل "الإنتاج التام".',
      'بطء الحركة مؤشر لا قاعدة: النسبة المبنية على الأعمار تحتاج إلى أدلة مثل أسعار البيع الفعلية وقيم الخردة وتاريخ المبيعات.',
      'يُرد التخفيض عندما تزول الظروف التي سببته، لكن لا تتجاوز القيمة الدفترية التكلفة الأصلية، ويخفض الرد مصروف المخزون.',
      'في مصر لا يُخصم مخصص المخزون الراكد ضريبيًا عند تكوينه، لذا ينشأ عنه عادة أصل ضريبي مؤجل يحتاج إلى تقييم.'
    ],
    body: [
      { p: 'في معظم الشركات التجارية والصناعية في مصر والمنشآت في السعودية يكون المخزون من أكبر الأصول وأقلها فحصًا على مستوى الصنف. التكلفة موجودة في النظام، والسؤال في نهاية السنة هو هل يمكن بيع كل صنف بما لا يقل عن تكلفته. وإن لم يكن ذلك ممكنًا يشترط {lat}IAS 2{/lat} ومعيار المحاسبة المصري {lat}2{/lat} تخفيض القيمة. يشرح هذا الدليل تطبيق اختبار صافي القيمة البيعية عمليًا، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما صافي القيمة البيعية وفق {lat}IAS 2{/lat}؟' },
      { p: 'يعرّف المعيار {lat}IAS 2{/lat} "المخزون"، الصادر عن مجلس معايير المحاسبة الدولية، صافي القيمة القابلة للتحقق بأنه سعر البيع المقدر في سياق النشاط المعتاد ناقصًا التكاليف المقدرة للإتمام والتكاليف المقدرة اللازمة لإتمام البيع. ويُقاس المخزون بالتكلفة أو صافي القيمة أيهما أقل. وصافي القيمة خاص بالمنشأة: يعكس ما تتوقع هذه المنشأة تحصيله في أسواقها، وقد يختلف عن القيمة العادلة. وتطبق المنشآت السعودية {lat}IAS 2{/lat} ضمن المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، بينما تطبق الشركات المصرية معيار المحاسبة المصري {lat}2{/lat} "المخزون" المبني على {lat}IAS 2{/lat}، ويشيع في الممارسة المصرية مصطلح "صافي القيمة البيعية" والمفهوم واحد.' },
      { p: 'ويجب أن تكون التكلفة نفسها صحيحة أولًا: تكلفة الشراء وتكاليف التحويل والتكاليف الأخرى اللازمة لجعل المخزون في موقعه وحالته الحالية، بطريقة الوارد أولًا صادر أولًا أو المتوسط المرجح أو التمييز المحدد. ويُستبعد الهالك غير العادي وتكاليف التخزين التي ليست جزءًا من عملية الإنتاج. وطريقة احتساب {lat}Odoo{/lat} للتكلفة في كل أسلوب يشرحها مقالنا عن [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat} بين {lat}FIFO{/lat} و {lat}AVCO{/lat}]].' },
      { h2: 'كيف يُقدّر صافي القيمة البيعية عمليًا؟' },
      { ol: [
        'ابدأ من أسعار البيع الفعلية بعد نهاية السنة متى توفرت، ففواتير الأسابيع الأولى من السنة الجديدة أقوى دليل على قيمة المخزون في نهاية السنة.',
        'عند غياب مبيعات حديثة استخدم قوائم الأسعار الحالية معدلة بالخصومات الممنوحة فعلًا، أو عروض مشتري الفائض والخردة.',
        'اطرح تكاليف الإتمام (للإنتاج تحت التشغيل والخامات التي تحتاج إلى تصنيع) والتكاليف اللازمة للبيع مثل العمولات والتوصيل.',
        'راعِ الغرض: المخزون المحتفظ به لعقد بيع ملزم يُقاس بسعر العقد لا بأسعار البيع العامة.',
        'لا تُخفّض الخامات عن تكلفتها إذا كان متوقعًا بيع المنتجات التامة التي ستدخل فيها بالتكلفة أو أكثر، أما إذا دل انخفاض أسعار الخامات على أن تكلفة المنتج التام تتجاوز صافي قيمته، فقد تكون تكلفة الإحلال أفضل مقياس متاح لها.'
      ] },
      { p: 'وللأحداث اللاحقة لتاريخ القوائم أهمية. فتخفيض الأسعار في يناير قد يؤكد ظروفًا كانت قائمة في {lat}31{/lat} ديسمبر، أما حريق في فبراير فلا. ويتبع التمييز قواعد الأحداث المعدِّلة وغير المعدِّلة ويجب توثيقه.' },
      { h2: 'لكل صنف أم لمجموعة؟' },
      { p: 'ينص المعيار على أن المخزون يُخفّض إلى صافي القيمة عادة لكل صنف على حدة. وفي بعض الظروف يكون من المناسب تجميع الأصناف المتشابهة أو المترابطة، مثل أصناف خط إنتاج لها أغراض متشابهة وتُنتج وتُسوق في المنطقة نفسها ولا يمكن عمليًا تقييمها منفصلة. ولا يجوز التخفيض على أساس تصنيف واسع مثل كل الإنتاج التام أو كل أصناف قطاع واحد، لأن مكاسب بعض الأصناف ستخفي خسائر غيرها.' },
      { h2: 'كيف يُعالج المخزون الراكد والمتقادم؟' },
      { p: 'بطء الحركة مؤشر على أن صافي القيمة قد يكون أقل من التكلفة، وليس قياسًا في حد ذاته. وتستخدم شركات كثيرة سياسة مبنية على الأعمار، مثل نسبة للأصناف التي لم تتحرك اثني عشر شهرًا ونسبة أعلى لأربعة وعشرين شهرًا. وقد تكون هذه طريقة تقدير معقولة، لكن بشرط معايرتها بالأدلة ومراجعتها على الوقائع كل سنة.' },
      { ul: [
        'شغّل تقرير أعمار المخزون حسب تاريخ آخر حركة لا تاريخ الشراء وحده، فالحركات الصغيرة الحديثة قد تخفي أرصدة راكدة كبيرة.',
        'قارن الكميات المتاحة بالمبيعات أو الاستهلاك الأخير: تغطية سنتين لصنف موضة تختلف في مخاطرها عن تغطية سنتين لقطعة غيار.',
        'افحص تواريخ الصلاحية والتقادم الفني والمخزون التالف المكتشف في الجرد والمنتجات التي يتوقف إنتاجها.',
        'للأصناف التي لا سوق لها استخدم قيم خردة أو تخلص واقعية بعد طرح تكاليف التخلص.',
        'وثّق أسباب كل تخفيض جوهري والأدلة التي تدعم النسب.'
      ] },
      { p: 'الجرد الفعلي هو أفضل لحظة لتحديد الأصناف التالفة والمتقادمة، ويشرح [[blog/inventory-count-audit-program/|برنامج مراجعة جرد المخزون]] كيفية تسجيلها أثناء الجرد حتى تبدأ مراجعة صافي القيمة من الوقائع.' },
      { h2: 'مثال توضيحي: تخفيض ثم رد التخفيض' },
      { p: 'الأرقام التالية توضيحية فقط، ولا تصف شركة حقيقية أو أسعار سوق.' },
      { table: {
        caption: 'اختبار توضيحي لصافي القيمة البيعية لصنف إنتاج تام (بوحدات العملة)',
        head: ['البند', 'نهاية السنة الأولى', 'نهاية السنة الثانية'],
        rows: [
          ['الوحدات المتاحة', '{lat}1,000{/lat}', '{lat}600{/lat} (بيع {lat}400{/lat} في السنة الثانية)'],
          ['تكلفة الوحدة', '{lat}200{/lat}', '{lat}200{/lat}'],
          ['سعر البيع المقدر للوحدة', '{lat}180{/lat}', '{lat}215{/lat}'],
          ['تكاليف البيع للوحدة', '{lat}15{/lat}', '{lat}15{/lat}'],
          ['صافي القيمة البيعية للوحدة', '{lat}165{/lat}', '{lat}200{/lat}'],
          ['القيمة الدفترية للوحدة (الأقل)', '{lat}165{/lat}', '{lat}200{/lat}'],
          ['التخفيض (الرد) في السنة', '{lat}35,000{/lat}', '{lat}(21,000){/lat} على {lat}600{/lat} وحدة متبقية']
        ]
      } },
      { p: 'السنة الأولى: من ح/ تكلفة المبيعات (تخفيض المخزون) {lat}35,000{/lat} إلى ح/ المخزون أو مخصص المخزون {lat}35,000{/lat}. وفي السنة الثانية تنتقل الوحدات المبيعة وعددها {lat}400{/lat} إلى تكلفة المبيعات بقيمتها المخفضة. أما الوحدات الـ{lat}600{/lat} المتبقية فقد تعافى صافي قيمتها إلى {lat}200{/lat} بما يساوي التكلفة، فيُرد تخفيض {lat}35{/lat} للوحدة على {lat}600{/lat} وحدة: من ح/ مخصص المخزون {lat}21,000{/lat} إلى ح/ تكلفة المبيعات {lat}21,000{/lat}. ولا يجوز أن يرفع الرد القيمة الدفترية فوق التكلفة الأصلية البالغة {lat}200{/lat} حتى لو ارتفع صافي القيمة لاحقًا.' },
      { h2: 'متى يُرد تخفيض المخزون؟' },
      { p: 'يشترط {lat}IAS 2{/lat} إعادة تقييم صافي القيمة في كل فترة لاحقة. فإذا زالت الظروف التي سببت التخفيض، أو ظهر دليل واضح على ارتفاع صافي القيمة بسبب تغير الظروف الاقتصادية، يُرد التخفيض لتصبح القيمة الدفترية الجديدة هي التكلفة أو صافي القيمة المعدل أيهما أقل. ويُعترف بمبلغ الرد كتخفيض لمصروف المخزون في الفترة التي يحدث فيها، ويُفصح عن التخفيضات والردود والظروف التي أدت إلى الرد. وتأكد من الصياغة المقابلة في معيار المحاسبة المصري {lat}2{/lat} مع مراجعك.' },
      { h2: 'ما الأثر الضريبي والزكوي؟' },
      { p: 'في مصر تجعل المادة {lat}24{/lat} من قانون الضريبة على الدخل المخصصات بأنواعها غير قابلة للخصم عند تكوينها، كما تلخصها {lat}NPI Egypt{/lat}. لذا يُضاف عادة المخصص العام للمخزون المتقادم، وتصبح الخسارة قابلة للخصم عند بيع المخزون أو إعدامه أو التخلص منه بصورة تقبلها مصلحة الضرائب. احتفظ بأدلة التخلص مثل محاضر الإعدام وقرارات اللجان. ويشرح فرق التوقيت مقالا [[blog/egypt-book-tax-adjustments/|التسويات الضريبية في مصر]] و[[blog/deferred-tax-ias-12/|الضريبة المؤجلة وفق {lat}IAS 12{/lat} والمعيار المصري {lat}24{/lat}]].' },
      { p: 'وعلى المنشآت السعودية التحقق من معالجة المخزون ومخصصاته في الوعاء الزكوي وفق لوائح الزكاة الصادرة عن هيئة الزكاة والضريبة والجمارك، فالتخفيض المحاسبي لا ينتقل تلقائيًا إلى الحساب الزكوي. اتفق على المعالجة مع مستشارك الزكوي.' },
      { h2: 'ماذا يبحث المراجع؟' },
      { ol: [
        'مطابقة تقرير تقييم المخزون مع الأستاذ العام في نهاية السنة.',
        'اختبار التكلفة: فواتير الشراء وتكاليف الاستيراد، وللمصنعين تحميل التكاليف غير المباشرة.',
        'اختبار صافي القيمة على عينة أصناف باستخدام فواتير البيع وقوائم الأسعار بعد نهاية السنة.',
        'سياسة المخزون الراكد والمتقادم ومعايرتها وتطبيقها باتساق.',
        'حركة المخصص: التكوين والاستخدام عند التخلص والرد مع أسبابه.',
        'نتائج الجرد: الأصناف التالفة والمتقادمة المسجلة أثناء الجرد وهل خُفضت قيمتها.'
      ] },
      { p: 'مراجعة صافي القيمة البيعية جزء من [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]]، وحد فحص الأصناف الفردية يُحدد بالرجوع إلى [[blog/materiality-isa-320-threshold/|الأهمية النسبية]]: فعدد قليل من الأصناف الكبيرة أهم عادة من ذيل طويل من الأصناف الصغيرة.' },
      { quote: 'تكلفة الصنف موجودة في النظام، أما هل سيدفعها أحد فسؤال لا يجيب عنه إلا النشاط نفسه.' },
      { p: 'تُعد {lat}MFT{/lat} تحليلات أعمار المخزون واختبارات صافي القيمة البيعية وحركة المخصصات للشركات المصرية، وتدعم المنشآت السعودية بمراجعات الجاهزية ودعم التدقيق الداخلي وإعداد المخزون في {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة، فالتقدير للإدارة ويراجعه مراجعك الخارجي المرخص.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لشركة بعينها.' }
    ],
    faq: [
      { q: 'هل صافي القيمة البيعية هو القيمة العادلة؟', a: 'لا. صافي القيمة خاص بالمنشأة: ما تتوقع هذه المنشأة تحصيله من بيع المخزون في سياق نشاطها المعتاد ناقصًا تكاليف الإتمام والبيع. أما القيمة العادلة فسعر سوقي بين المشاركين وقد يختلف.' },
      { q: 'هل يمكن تكوين مخصص بنسبة عامة للمخزون الراكد؟', a: 'النسبة المبنية على الأعمار قد تكون طريقة تقدير معقولة إذا دعمتها أدلة مثل أسعار البيع الفعلية وقيم الخردة وتاريخ المبيعات وروجعت كل سنة. أما النسبة بلا سند فغالبًا لن ترضي المعيار ولا المراجع.' },
      { q: 'هل يجوز رد تخفيض المخزون؟', a: 'نعم. إذا زالت الظروف التي سببته أو ارتفع صافي القيمة بوضوح يُرد التخفيض، لكن لا تتجاوز القيمة الدفترية التكلفة الأصلية، ويخفض الرد مصروف المخزون في الفترة.' },
      { q: 'هل تُخفّض الخامات عند انخفاض أسعارها؟', a: 'ليس إذا كان متوقعًا بيع المنتجات التامة التي ستدخل فيها بالتكلفة أو أكثر. أما إذا تجاوزت تكلفة المنتج التام صافي قيمته فتُخفّض الخامات، وقد تكون تكلفة الإحلال أفضل مقياس متاح لصافي قيمتها.' },
      { q: 'هل مخصص المخزون المتقادم واجب الخصم ضريبيًا في مصر؟', a: 'ليس عند تكوينه، لأن المخصصات غير قابلة للخصم وفق قانون الضريبة على الدخل. وتُخصم الخسارة عمومًا عند بيع المخزون أو إعدامه أو التخلص منه بأدلة مقبولة، فينشأ فرق توقيت لأغراض الضريبة المؤجلة.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IAS 2{/lat} المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، ورقة موظفي لجنة التفسيرات: التكاليف اللازمة لبيع المخزون (فبراير {lat}2021{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2021/february/ifric/ap03-ias2-costs-necessary-to-sell-inventories.pdf' },
      { label: '{lat}Grant Thornton{/lat} أستراليا، ملخص المعيار {lat}IAS 2{/lat} المخزون', url: 'https://www.grantthornton.com.au/globalassets/1.-member-firms/australian-website/technical-publications/ifrs/gtal_2016_factsheet-ias2-inventories.pdf' },
      { label: '{lat}PKF{/lat}، ملخص المعيار {lat}IAS 2{/lat} المخزون', url: 'https://pkf.com/media/8d891e8144729e5/ias-2-inventories.pdf' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي لمصر (معايير المحاسبة المصرية المبنية على المعايير الدولية)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: '{lat}NPI Egypt{/lat}، المصروفات واجبة الخصم وفق قانون الضريبة على الدخل المصري', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي للسعودية (المعايير المعتمدة من الهيئة السعودية للمراجعين والمحاسبين)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' }
    ]
  }
};
