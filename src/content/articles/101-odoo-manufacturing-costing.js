// 101. Manufacturing costing in Odoo: BoM cost, work centre and employee costs, MO cost vs real cost, WIP entries, landed costs and valuation entries (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-manufacturing-costing',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: components and work centre hours flow through a glowing white core into a finished product box on a white ledger page, with a planned cost column and a real cost column side by side and the variance highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Odoo manufacturing costing: BoM cost, work centres, WIP and valuation entries',
    metaTitle: 'Odoo Manufacturing Costing: BoM, Work Centres, WIP',
    dek: 'Odoo computes a planned and a real cost for every manufacturing order and feeds the result into the product’s cost. Whether that number is right depends on the bill of materials, the work centre rates and the valuation settings. Here is how each piece works and what accountants should check.',
    description: 'Odoo manufacturing costing: BoM cost, work centre and employee rates, MO cost vs real cost, WIP entries, landed costs and valuation journal entries.',
    keywords: [
      'Odoo manufacturing costing',
      'Odoo BoM cost',
      'Odoo work center cost per hour',
      'Odoo MO cost vs real cost',
      'Odoo work in progress accounting entry',
      'Odoo landed costs',
      'Odoo cost of production account'
    ],
    about: ['Odoo Manufacturing', 'Bill of materials (BoM)', 'Work centres and operations', 'Work in progress (WIP)', 'Landed costs', 'IAS 2 Inventories'],
    answer: 'Odoo manufacturing costing builds each manufacturing order’s cost from component costs and quantities on the bill of materials plus operation time multiplied by work centre and employee hourly rates. Odoo shows a planned MO cost and a real cost, updates the product’s average cost after each completed order, and posts valuation entries through a cost of production account under perpetual valuation. WIP entries are posted manually.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, the MO cost is the planned cost from the BoM; the real cost uses actual component quantities, actual durations and each employee’s own hourly cost.',
      'Work centre cost per hour and the per-employee rate drive the operations cost; if they are zero, the product cost is materials only.',
      'After each completed order, the product’s cost moves towards the average of real costs; Compute Price from BoM resets it only until the next order.',
      'Under Anglo-Saxon perpetual valuation, a validated manufacturing order debits finished goods and credits components, with the cost of production account set on the production location as the counterpart.',
      'WIP entries are not automatic: they are posted manually from the manufacturing order and reversed, by default the next day.',
      'Landed costs such as freight and customs need FIFO or AVCO product categories; set the split method deliberately.'
    ],
    body: [
      { p: 'For a manufacturer, product cost is the number behind almost every decision: price lists, margins by customer, make or buy, and the inventory value on the balance sheet. Odoo calculates it automatically, which is both the strength and the risk: the calculation is only as good as the data behind it. This guide explains how Odoo manufacturing costing works as documented in Odoo 19 and 20 documentation as of 9 December 2026, and the checks we run for factories in Egypt and Saudi Arabia before trusting the figures.' },
      { p: 'If you have not yet chosen a costing method, start with our guide to [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO, AVCO and standard cost]], and for the accounting changes in the latest version, [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]].' },
      { h2: 'How does Odoo calculate manufacturing cost?' },
      { p: 'Odoo calculates manufacturing cost from the configuration of the bill of materials (BoM): the cost and quantity of each component, plus the cost of each operation, which is the operation’s duration multiplied by the hourly cost of the work centre where it is carried out and the hourly cost of the employees who work on it. Odoo then tracks two figures for every manufacturing order (MO).' },
      { table: {
        caption: 'MO cost and real cost in Odoo, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Element', 'MO cost (planned)', 'Real cost (actual)'],
        rows: [
          ['Components', 'BoM quantities at the component cost', 'Quantities actually consumed at the component cost'],
          ['Operation time', 'Default duration on the BoM operation', 'Real duration recorded on the work orders'],
          ['Work centre rate', 'Cost per hour set on the work centre', 'Same rate, for the real duration'],
          ['Labour rate', 'Per-employee cost set on the work centre', 'Hourly cost on each employee’s own record'],
          ['After completion', 'Updated to match the real cost when the MO is produced', 'Feeds the product’s average manufacturing cost']
        ]
      } },
      { p: 'Before work starts, both columns show the same estimate. Once production begins, they diverge if more material is used, operations take longer, or the employee’s rate differs from the work centre’s per-employee rate. The MO overview flags significant differences in red or green, which makes it a useful daily review screen for the production controller.' },
      { h2: 'How do you set up BoM cost and component cost?' },
      { p: 'A BoM needs two things for costing to work: every component with its quantity, and every operation with its work centre and default duration. Missing operations are the most common reason a product looks cheaper in Odoo than on the factory floor.' },
      { ul: [
        'Component cost comes from the product’s Cost field, computed from purchase history under the costing method of its category. A manually typed cost is overwritten by later purchases for automatically computed costs.',
        'Default duration can be set manually or computed from tracked time over a number of past work orders; computed durations keep the standard close to reality.',
        'By-products can be added to a BoM once the feature is enabled; decide how their value is treated, because it changes the main product’s cost.',
        'Scrap during production reduces stock and value; recurring scrap should be reflected in BoM quantities, not left as a surprise in the variance.'
      ] },
      { h2: 'How do work centre costs work in Odoo?' },
      { p: 'Work centre costs in Odoo are set per work centre as a cost per hour for the work centre itself and a cost per hour per employee. The work centre rate is how machine running costs and production overheads are absorbed into the product; the employee rate absorbs direct labour.' },
      { p: 'Odoo applies the per-employee rate on the work centre to the planned MO cost, but the real cost uses each employee’s own hourly cost from the Employees app. If an employee’s hourly cost is blank or outdated, the real cost of every order they work on is wrong. Review the employee rates whenever payroll changes, and link the work centre overhead rate to your budget: budgeted production overheads divided by expected productive hours gives a rate you can defend.' },
      { p: 'Accounting standards set the frame. IAS 2 requires inventories to include conversion costs, with fixed production overheads allocated on the basis of normal capacity, and abnormal waste expensed rather than capitalised. Saudi companies apply IFRS as endorsed by SOCPA; Egyptian companies apply Egyptian Accounting Standards, which have their own inventories standard. Odoo applies whatever rate you give it; the standard decides whether that rate is acceptable.' },
      { h2: 'Why does the product cost change after each manufacturing order?' },
      { p: 'The product cost changes because Odoo tracks an average manufacturing cost across completed orders. When an MO is produced, its real cost is averaged into the product’s Cost field. Odoo’s own example shows a product with a BoM cost of 65 whose first order costs 70 because operations ran ten minutes longer; the product cost then shows 67.50.' },
      { p: 'The Compute Price from BoM button resets the cost to the BoM estimate, but Odoo states that this is not permanent: the next completed order moves the average again. If management wants a fixed standard for pricing, record it separately from the valuation cost, and analyse the difference rather than overwriting it.' },
      { h2: 'What journal entries does manufacturing create in Odoo?' },
      { p: 'The entries depend on the valuation method set in the Accounting settings. Odoo’s documentation describes Periodic (at closing), where inventory value is updated only when the stock closing entry is generated, and Perpetual (at invoicing), combined with the closing process for movements not yet invoiced.' },
      { p: 'Under the Anglo-Saxon standard with perpetual valuation, the valuation accounts for finished products and components are updated when the MO is validated, and the cost of production account set on the production location is the counterpart for both. Odoo’s cheat sheet illustrates it as follows:' },
      { table: {
        caption: 'Manufacturing order entry under Anglo-Saxon perpetual valuation, from Odoo’s inventory valuation cheat sheet (Odoo 20 documentation)',
        head: ['Account', 'Debit', 'Credit'],
        rows: [
          ['Manufactured products inventory', '52', ''],
          ['Cost of production', '', '52'],
          ['Raw materials inventory', '', '50'],
          ['Cost of production', '50', '']
        ]
      } },
      { p: 'In this example, the 2 difference is the operations cost absorbed into the finished product. Our reading, which you should confirm with your partner on your own database, is that the cost of production account then carries the absorbed labour and overhead, which should be compared each month with actual labour and overhead incurred: the gap is your under- or over-absorption, to be analysed and treated under your accounting policy. Under periodic valuation, manufacturing orders are not posted directly; production variations appear at closing.' },
      { h3: 'Work in progress entries' },
      { p: 'For long production runs, Odoo lets you post a WIP entry from the MO, valuing components, work centre and labour costs already incurred at real cost. Odoo’s documentation is explicit that WIP entries are not tied to MO progress automatically: they reflect costs at the moment they are posted, must be posted manually, and are reversed, by default with a reversal scheduled for the next day. The default accounts are a WIP account and a WIP overhead account, both configurable. For a month-end balance sheet, post WIP for open orders at the closing date and confirm the reversal in the next period.' },
      { h2: 'How do landed costs affect manufacturing cost in Odoo?' },
      { p: 'Landed costs add freight, insurance, customs duties and similar charges to the value of received products. In Odoo, you enable Landed Costs in the Inventory settings, choose a journal, and create landed cost products of the Service type with a default split method: equal, by quantity, by current cost, by weight or by volume. Products on the original purchase order must belong to a category using FIFO or AVCO.' },
      { p: 'For an importer that manufactures, landed costs matter twice: they raise the component cost, and that cost flows into every MO that consumes the component. Customs duties are a cost of the material; recoverable VAT on import is not, so keep it out of the landed cost lines.' },
      { quote: 'Odoo will cost every order to the cent. The question is whether the rates behind it were set by someone who knows the factory.' },
      { h2: 'What should accountants check in Odoo manufacturing costing?' },
      { ol: [
        'Every active BoM has operations with work centres and realistic durations; products with materials-only cost are listed and justified.',
        'Work centre and employee hourly costs are reviewed at least annually against payroll and the overhead budget.',
        'The production location has a cost of production account under perpetual valuation, and its balance is analysed monthly.',
        'MOs with large differences between MO cost and real cost are reviewed weekly, with the cause recorded.',
        'Open MOs at month end are listed, and WIP is posted and reversed in the right periods.',
        'Product categories use the intended costing method, and landed costs are applied before the goods are consumed where possible.',
        'The inventory valuation report reconciles to the general ledger, and a physical count supports the quantities; our [[blog/inventory-count-audit-program/|inventory count audit programme]] covers the count.'
      ] },
      { p: 'Analytic accounting can add a cost centre view of production overheads; see [[blog/odoo-analytic-accounting-budgets/|analytic accounting and budgets in Odoo]]. Manufacturing usually adds weeks to an implementation; the [[tools/odoo-scope-estimator/|Odoo scope estimator]] treats it as a separate driver.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] configures manufacturing and costing for factories in Egypt and supports Saudi manufacturers with Odoo configuration and readiness reviews. Our [[services/internal-audit/|internal audit team]] tests the production and inventory cycle, including BoM changes and cost variances.' },
      { p: 'This article is general information as of 9 December 2026. Odoo behaviour depends on version, edition and settings; test any accounting flow in a copy of your database before relying on it.' }
    ],
    faq: [
      { q: 'What is the difference between MO cost and real cost in Odoo?', a: 'The MO cost is the planned cost from the bill of materials, using BoM quantities, default durations and the work centre’s per-employee rate. The real cost uses quantities actually consumed, real durations and each employee’s own hourly cost. When the order is produced, the MO cost updates to match the real cost.' },
      { q: 'Does Odoo include labour and overhead in product cost?', a: 'Yes, if the BoM has operations and the work centres have a cost per hour and a per-employee cost. Without operations or rates, the product cost includes materials only.' },
      { q: 'Does Odoo post work in progress automatically?', a: 'No. Odoo documentation states that WIP entries must be posted manually from the manufacturing order, reflect costs incurred at that moment, and are reversed, by default the next day.' },
      { q: 'Why does Compute Price from BoM not keep my cost?', a: 'Because Odoo keeps averaging the real cost of each completed manufacturing order into the product cost. The button resets the cost to the BoM estimate only until the next order is produced.' },
      { q: 'Can landed costs be used with standard cost in Odoo?', a: 'Odoo documentation states that products on the original purchase order must use a FIFO or AVCO costing method for a landed cost to be applied from a vendor bill.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Manufacturing order costs (MO cost, real cost, work centre and employee cost)', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' },
      { label: 'Odoo documentation 20.0, Work-in-progress costs', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/manufacturing/basic_setup/work_in_progress.html' },
      { label: 'Odoo documentation 20.0, Inventory valuation (accounting: perpetual and periodic, cost of production account)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/inventory_valuation.html' },
      { label: 'Odoo documentation 20.0, Inventory valuation cheat sheet', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/cheat_sheet.html' },
      { label: 'Odoo documentation 20.0, Landed costs', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
      { label: 'Odoo documentation 19.0, Bills of materials (by-products)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration.html' },
      { label: 'IFRS Foundation, IAS 2 Inventories', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, Use of IFRS Standards by jurisdiction: Egypt', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' }
    ]
  },
  ar: {
    slug: 'odoo-manufacturing-costing',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: مكونات وساعات مراكز عمل تتدفق عبر نواة بيضاء مضيئة إلى صندوق منتج تام على صفحة دفتر بيضاء، بعمود للتكلفة المخططة وعمود للتكلفة الفعلية جنبًا إلى جنب، مع إبراز الانحراف باللون السماوي.' },
    date: '2026-12-09',
    title: 'تكاليف التصنيع في أودو: تكلفة قائمة المواد ومراكز العمل والإنتاج تحت التشغيل وقيود التقييم',
    metaTitle: 'تكاليف التصنيع في أودو: قائمة المواد ومراكز العمل',
    dek: 'يحسب {lat}Odoo{/lat} تكلفة مخططة وتكلفة فعلية لكل أمر تصنيع، ويغذي بها تكلفة المنتج. وصحة الرقم تتوقف على قائمة المواد ومعدلات مراكز العمل وإعدادات التقييم. نشرح كيف يعمل كل جزء، وما الذي يجب أن يراجعه المحاسب.',
    description: 'تكاليف التصنيع في أودو: تكلفة قائمة المواد، ومعدلات مراكز العمل، والتكلفة المخططة مقابل الفعلية، والإنتاج تحت التشغيل، والتكاليف الإضافية وقيود التقييم.',
    keywords: [
      'تكاليف التصنيع في أودو',
      'حساب تكلفة المنتج في أودو',
      'قائمة المواد في أودو',
      'تكلفة مراكز العمل في أودو',
      'الإنتاج تحت التشغيل في أودو',
      'التكاليف الإضافية للشحن والجمارك في أودو',
      'قيود التصنيع المحاسبية'
    ],
    about: ['تطبيق التصنيع في {lat}Odoo{/lat}', 'قائمة المواد {lat}(BoM){/lat}', 'مراكز العمل والعمليات', 'الإنتاج تحت التشغيل', 'التكاليف الإضافية على المشتريات {lat}(Landed costs){/lat}', 'معيار المحاسبة الدولي {lat}2{/lat}: المخزون'],
    answer: 'تُبنى تكاليف التصنيع في أودو لكل أمر تصنيع من تكلفة المكونات وكمياتها في قائمة المواد، مضافًا إليها زمن العمليات مضروبًا في تكلفة الساعة لمركز العمل وللعامل. ويعرض النظام تكلفة مخططة وتكلفة فعلية، ويحدّث متوسط تكلفة المنتج بعد كل أمر مكتمل، ويرحّل قيود التقييم عبر حساب تكلفة الإنتاج في التقييم المستمر. أما قيود الإنتاج تحت التشغيل فتُرحّل يدويًا.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، تكلفة أمر التصنيع هي التكلفة المخططة من قائمة المواد، والتكلفة الفعلية تستخدم الكميات المستهلكة فعلًا والأزمنة الفعلية وتكلفة الساعة الخاصة بكل موظف.',
      'تكلفة الساعة لمركز العمل وتكلفة الساعة لكل عامل هما ما يحدد تكلفة العمليات؛ فإن كانتا صفرًا صارت تكلفة المنتج مواد فقط.',
      'بعد كل أمر مكتمل تتحرك تكلفة المنتج نحو متوسط التكاليف الفعلية؛ وزر حساب السعر من قائمة المواد يعيدها مؤقتًا حتى الأمر التالي.',
      'في التقييم المستمر بالنظام الأنجلوسكسوني، يجعل اعتماد أمر التصنيع مخزون المنتج التام مدينًا ومخزون المكونات دائنًا، والطرف المقابل حساب تكلفة الإنتاج المحدد على موقع الإنتاج.',
      'قيود الإنتاج تحت التشغيل ليست تلقائية: تُرحّل يدويًا من أمر التصنيع وتُعكس، افتراضيًا في اليوم التالي.',
      'تتطلب التكاليف الإضافية كالشحن والجمارك فئات أصناف بطريقة الوارد أولًا أو المتوسط المرجح؛ واختر طريقة التوزيع عن وعي.'
    ],
    body: [
      { p: 'تكلفة المنتج عند المصنّع هي الرقم الذي يقف خلف معظم القرارات: قوائم الأسعار، وهوامش العملاء، والتصنيع أو الشراء، وقيمة المخزون في الميزانية. ويحسبها {lat}Odoo{/lat} تلقائيًا، وهذه نقطة قوته ومصدر خطره معًا: فالحساب لا يكون أفضل من البيانات التي خلفه. يشرح هذا الدليل كيف تعمل تكاليف التصنيع في أودو وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، والفحوص التي نجريها للمصانع في مصر والسعودية قبل الوثوق بالأرقام.' },
      { p: 'وإن لم تحدد طريقة التكلفة بعد، فابدأ بدليل [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في أودو: الوارد أولًا والمتوسط المرجح والتكلفة المعيارية]]، وللتغييرات المحاسبية في الإصدار الأحدث راجع [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في أودو 20]].' },
      { h2: 'كيف يحسب أودو تكلفة التصنيع؟' },
      { p: 'يحسب {lat}Odoo{/lat} تكلفة التصنيع من إعداد قائمة المواد: تكلفة كل مكوّن وكميته، مضافًا إليها تكلفة كل عملية، وهي زمن العملية مضروبًا في تكلفة الساعة لمركز العمل الذي تُنفذ فيه وتكلفة الساعة للعاملين عليها. ثم يتابع النظام رقمين لكل أمر تصنيع.' },
      { table: {
        caption: 'التكلفة المخططة والفعلية لأمر التصنيع في {lat}Odoo{/lat}، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['العنصر', 'تكلفة أمر التصنيع (مخططة)', 'التكلفة الفعلية'],
        rows: [
          ['المكونات', 'كميات قائمة المواد بتكلفة المكوّن', 'الكميات المستهلكة فعلًا بتكلفة المكوّن'],
          ['زمن العمليات', 'الزمن الافتراضي في عملية قائمة المواد', 'الزمن الفعلي المسجل في أوامر العمل'],
          ['معدل مركز العمل', 'تكلفة الساعة المحددة على مركز العمل', 'المعدل نفسه للزمن الفعلي'],
          ['معدل العمالة', 'تكلفة العامل المحددة على مركز العمل', 'تكلفة الساعة في سجل كل موظف'],
          ['بعد الإنجاز', 'تُحدَّث لتطابق التكلفة الفعلية عند الإنتاج', 'تدخل في متوسط تكلفة تصنيع المنتج']
        ]
      } },
      { p: 'قبل بدء العمل يعرض العمودان التقدير نفسه. وبعد بدء الإنتاج يفترقان إذا استُهلكت مواد أكثر، أو طالت العمليات، أو اختلف معدل العامل عن معدل مركز العمل. وتُبرز شاشة النظرة العامة لأمر التصنيع الفروق الكبيرة بالأحمر أو الأخضر، فتصلح شاشة مراجعة يومية لمراقب الإنتاج.' },
      { h2: 'كيف تُعد تكلفة قائمة المواد وتكلفة المكونات؟' },
      { p: 'تحتاج قائمة المواد إلى أمرين ليعمل حساب التكلفة: كل مكوّن بكميته، وكل عملية بمركز عملها وزمنها الافتراضي. وغياب العمليات أكثر الأسباب شيوعًا لظهور المنتج في النظام أرخص مما هو في أرض المصنع.' },
      { ul: [
        'تأتي تكلفة المكوّن من حقل التكلفة في الصنف، محسوبة من سجل المشتريات وفق طريقة التكلفة لفئته. والتكلفة المكتوبة يدويًا تستبدلها المشتريات اللاحقة في التكاليف المحسوبة آليًا.',
        'يمكن ضبط الزمن الافتراضي يدويًا أو حسابه من الوقت المسجل لعدد من أوامر العمل السابقة؛ والأزمنة المحسوبة تُبقي المعيار قريبًا من الواقع.',
        'يمكن إضافة المنتجات الثانوية إلى قائمة المواد بعد تفعيل الخاصية؛ وحدد كيف تُعامل قيمتها، لأنها تغير تكلفة المنتج الرئيسي.',
        'التالف أثناء الإنتاج يخفض المخزون وقيمته؛ والتالف المتكرر يجب أن ينعكس في كميات قائمة المواد، لا أن يبقى مفاجأة في الانحراف.'
      ] },
      { h2: 'كيف تعمل تكاليف مراكز العمل في أودو؟' },
      { p: 'تُحدد تكاليف مراكز العمل في {lat}Odoo{/lat} لكل مركز كتكلفة ساعة للمركز نفسه وتكلفة ساعة لكل عامل. ومعدل المركز هو طريقة تحميل تكاليف تشغيل الآلات والتكاليف الصناعية غير المباشرة على المنتج، ومعدل العامل يحمّل العمالة المباشرة.' },
      { p: 'ويطبق النظام معدل العامل المحدد على مركز العمل في التكلفة المخططة، أما التكلفة الفعلية فتستخدم تكلفة الساعة الخاصة بكل موظف من تطبيق الموظفين. فإن كانت تكلفة ساعة الموظف فارغة أو قديمة، أخطأت التكلفة الفعلية لكل أمر يعمل عليه. راجع معدلات الموظفين عند كل تغيير في الرواتب، واربط معدل التكاليف غير المباشرة لمركز العمل بموازنتك: التكاليف الصناعية غير المباشرة المقدرة مقسومة على الساعات الإنتاجية المتوقعة تعطي معدلًا يمكن الدفاع عنه.' },
      { p: 'والمعايير المحاسبية تحدد الإطار. فمعيار المحاسبة الدولي {lat}2{/lat} يشترط أن تشمل تكلفة المخزون تكاليف التحويل، مع تحميل التكاليف الصناعية الثابتة على أساس الطاقة العادية، وتحميل الفاقد غير العادي على المصروفات لا على المخزون. وتطبق المنشآت السعودية المعايير الدولية كما اعتمدتها الهيئة السعودية للمراجعين والمحاسبين، والشركات المصرية تطبق معايير المحاسبة المصرية ولها معيارها الخاص بالمخزون. والنظام يطبق أي معدل تعطيه إياه؛ والمعيار هو الذي يقرر قبول هذا المعدل.' },
      { h2: 'لماذا تتغير تكلفة المنتج بعد كل أمر تصنيع؟' },
      { p: 'تتغير تكلفة المنتج لأن {lat}Odoo{/lat} يتابع متوسط تكلفة التصنيع عبر الأوامر المكتملة. فعند إنتاج أمر يدخل متوسط تكلفته الفعلية في حقل التكلفة. ومثال التوثيق منتج تكلفته من قائمة المواد {lat}65{/lat}، وكلّف أول أمر له {lat}70{/lat} لأن العمليات استغرقت عشر دقائق إضافية، فصارت تكلفة المنتج {lat}67.50{/lat}.' },
      { p: 'ويعيد زر حساب السعر من قائمة المواد التكلفة إلى تقدير القائمة، لكن التوثيق يذكر أن ذلك ليس دائمًا: فالأمر المكتمل التالي يحرك المتوسط من جديد. وإن أرادت الإدارة معيارًا ثابتًا للتسعير، فسجله بمعزل عن تكلفة التقييم، وحلل الفرق بدل استبداله.' },
      { h2: 'ما القيود المحاسبية التي ينشئها التصنيع في أودو؟' },
      { p: 'تتوقف القيود على طريقة التقييم المحددة في إعدادات المحاسبة. ويصف التوثيق التقييم الدوري (عند الإقفال)، حيث تُحدَّث قيمة المخزون فقط عند توليد قيد إقفال المخزون، والتقييم المستمر (عند الفوترة) مع إجراء الإقفال للحركات غير المفوترة.' },
      { p: 'في النظام الأنجلوسكسوني مع التقييم المستمر، تُحدَّث حسابات تقييم المنتجات التامة والمكونات عند اعتماد أمر التصنيع، ويكون حساب تكلفة الإنتاج المحدد على موقع الإنتاج هو الطرف المقابل لهما. ويوضح جدول التوثيق المرجعي ذلك كما يلي:' },
      { table: {
        caption: 'قيد أمر التصنيع في التقييم المستمر بالنظام الأنجلوسكسوني، من الجدول المرجعي لتقييم المخزون في توثيق {lat}Odoo 20{/lat}',
        head: ['الحساب', 'مدين', 'دائن'],
        rows: [
          ['مخزون المنتجات المصنعة', '{lat}52{/lat}', ''],
          ['تكلفة الإنتاج', '', '{lat}52{/lat}'],
          ['مخزون المواد الخام', '', '{lat}50{/lat}'],
          ['تكلفة الإنتاج', '{lat}50{/lat}', '']
        ]
      } },
      { p: 'في هذا المثال الفرق {lat}2{/lat} هو تكلفة العمليات المحملة على المنتج التام. وقراءتنا، التي يجب تأكيدها مع شريكك على قاعدة بياناتك، أن حساب تكلفة الإنتاج يحمل حينئذ العمالة والتكاليف غير المباشرة المحمّلة، وينبغي مقارنتها شهريًا بالعمالة والتكاليف غير المباشرة الفعلية: والفجوة هي التحميل بالنقص أو بالزيادة، تُحلل وتُعالج وفق سياستك المحاسبية. أما في التقييم الدوري فلا تُرحّل أوامر التصنيع مباشرة، وتظهر تغيرات الإنتاج عند الإقفال.' },
      { h3: 'قيود الإنتاج تحت التشغيل' },
      { p: 'في دورات الإنتاج الطويلة يتيح {lat}Odoo{/lat} ترحيل قيد إنتاج تحت التشغيل من أمر التصنيع، يقيّم المكونات وتكاليف مركز العمل والعمالة المتكبدة حتى تاريخه بالتكلفة الفعلية. ويصرح التوثيق بأن هذه القيود لا ترتبط تلقائيًا بتقدم الأمر: فهي تعكس التكاليف لحظة الترحيل، وتُرحّل يدويًا، وتُعكس، ويُجدول العكس افتراضيًا في اليوم التالي. والحسابات الافتراضية حساب للإنتاج تحت التشغيل وحساب للتكاليف غير المباشرة له، ويمكن تغييرهما. ولميزانية نهاية الشهر رحّل قيد الإنتاج تحت التشغيل للأوامر المفتوحة في تاريخ الإقفال، وتأكد من العكس في الفترة التالية.' },
      { h2: 'كيف تؤثر التكاليف الإضافية للمشتريات في تكلفة التصنيع في أودو؟' },
      { p: 'تضيف التكاليف الإضافية الشحن والتأمين والرسوم الجمركية وما يشبهها إلى قيمة الأصناف المستلمة. وفي {lat}Odoo{/lat} تفعّل الخاصية من إعدادات المخزون، وتختار يومية، وتنشئ أصنافًا من نوع خدمة معلّمة كتكلفة إضافية بطريقة توزيع افتراضية: بالتساوي، أو بالكمية، أو بالتكلفة الحالية، أو بالوزن، أو بالحجم. ويجب أن تنتمي أصناف أمر الشراء الأصلي إلى فئة تستخدم الوارد أولًا أو المتوسط المرجح.' },
      { p: 'وللمستورد الذي يصنّع تهم التكاليف الإضافية مرتين: فهي ترفع تكلفة المكوّن، وهذه التكلفة تنتقل إلى كل أمر تصنيع يستهلكه. والرسوم الجمركية جزء من تكلفة المادة، أما ضريبة القيمة المضافة القابلة للاسترداد على الاستيراد فليست كذلك، فأبقها خارج أسطر التكاليف الإضافية.' },
      { quote: 'سيحسب {lat}Odoo{/lat} تكلفة كل أمر حتى آخر قرش. والسؤال: هل وضع المعدلات التي خلفه شخص يعرف المصنع؟' },
      { h2: 'ما الذي يجب أن يراجعه المحاسب في تكاليف التصنيع على أودو؟' },
      { ol: [
        'لكل قائمة مواد نشطة عمليات بمراكز عمل وأزمنة واقعية؛ والمنتجات التي تكلفتها مواد فقط مدرجة في قائمة ومبررة.',
        'تُراجع تكلفة الساعة لمراكز العمل والموظفين سنويًا على الأقل مقابل الرواتب وموازنة التكاليف غير المباشرة.',
        'لموقع الإنتاج حساب تكلفة إنتاج في التقييم المستمر، ويُحلل رصيده شهريًا.',
        'تُراجع أسبوعيًا أوامر التصنيع ذات الفروق الكبيرة بين التكلفة المخططة والفعلية، ويُسجل السبب.',
        'تُحصر الأوامر المفتوحة في نهاية الشهر، ويُرحّل قيد الإنتاج تحت التشغيل ويُعكس في الفترات الصحيحة.',
        'تستخدم فئات الأصناف طريقة التكلفة المقصودة، وتُطبق التكاليف الإضافية قبل استهلاك البضاعة كلما أمكن.',
        'يطابق تقرير تقييم المخزون الأستاذ العام، ويدعم الجرد الفعلي الكميات؛ ويغطي [[blog/inventory-count-audit-program/|برنامج مراجعة الجرد الفعلي للمخزون]] عملية الجرد.'
      ] },
      { p: 'ويمكن للمحاسبة التحليلية إضافة منظور مراكز التكلفة للتكاليف الصناعية غير المباشرة؛ راجع [[blog/odoo-analytic-accounting-budgets/|المحاسبة التحليلية والموازنات في أودو]]. والتصنيع يضيف عادة أسابيع إلى مدة التطبيق، وتعامله [[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] كمحرك مستقل.' },
      { p: 'يتولى [[services/odoo-erp/|فريق أودو في MFT]] إعداد التصنيع والتكاليف للمصانع في مصر، ويدعم المصانع السعودية في إعداد {lat}Odoo{/lat} ومراجعات الجاهزية. ويختبر [[services/internal-audit/|فريق المراجعة الداخلية]] دورة الإنتاج والمخزون، ومنها تعديلات قوائم المواد وانحرافات التكلفة.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. يتوقف سلوك {lat}Odoo{/lat} على الإصدار ونوع الاشتراك والإعدادات؛ فاختبر أي دورة محاسبية على نسخة من قاعدة بياناتك قبل الاعتماد عليها.' }
    ],
    faq: [
      { q: 'ما الفرق بين تكلفة أمر التصنيع والتكلفة الفعلية في أودو؟', a: 'تكلفة أمر التصنيع هي التكلفة المخططة من قائمة المواد، بكمياتها وأزمنتها الافتراضية ومعدل العامل على مركز العمل. والتكلفة الفعلية تستخدم الكميات المستهلكة فعلًا والأزمنة الفعلية وتكلفة الساعة لكل موظف. وعند الإنتاج تُحدَّث تكلفة الأمر لتطابق الفعلية.' },
      { q: 'هل يدخل أودو العمالة والتكاليف غير المباشرة في تكلفة المنتج؟', a: 'نعم، إذا احتوت قائمة المواد على عمليات وكان لمراكز العمل تكلفة ساعة وتكلفة للعامل. وبدون عمليات أو معدلات تكون تكلفة المنتج مواد فقط.' },
      { q: 'هل يرحّل أودو الإنتاج تحت التشغيل تلقائيًا؟', a: 'لا. ينص التوثيق على أن قيود الإنتاج تحت التشغيل تُرحّل يدويًا من أمر التصنيع، وتعكس التكاليف المتكبدة لحظتها، وتُعكس افتراضيًا في اليوم التالي.' },
      { q: 'لماذا لا يحتفظ زر حساب السعر من قائمة المواد بالتكلفة؟', a: 'لأن {lat}Odoo{/lat} يواصل إدخال التكلفة الفعلية لكل أمر تصنيع مكتمل في متوسط تكلفة المنتج. فالزر يعيد التكلفة إلى تقدير قائمة المواد حتى إنتاج الأمر التالي فقط.' },
      { q: 'هل تعمل التكاليف الإضافية مع التكلفة المعيارية في أودو؟', a: 'ينص التوثيق على أن أصناف أمر الشراء الأصلي يجب أن تستخدم طريقة الوارد أولًا أو المتوسط المرجح حتى تُطبق التكلفة الإضافية من فاتورة المورد.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، تكاليف أوامر التصنيع (المخططة والفعلية وتكلفة مركز العمل والعامل)', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/manufacturing/basic_setup/mo_costs.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، تكاليف الإنتاج تحت التشغيل', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/manufacturing/basic_setup/work_in_progress.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، تقييم المخزون (المستمر والدوري وحساب تكلفة الإنتاج)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started/inventory_valuation.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، الجدول المرجعي لتقييم المخزون', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/cheat_sheet.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، التكاليف الإضافية على المشتريات', url: 'https://www.odoo.com/documentation/20.0/applications/inventory_and_mrp/inventory/inventory_valuation/landed_costs.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، قوائم المواد (المنتجات الثانوية)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/manufacturing/basic_setup/bill_configuration.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}2{/lat}: المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، استخدام المعايير حسب الدولة: مصر', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' }
    ]
  }
};
