// 103. Odoo POS for restaurants: floors and tables, kitchen printers and preparation display, courses, bill splitting, cash control, Egypt e-receipt and Saudi simplified tax invoices (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-restaurant-pos',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: orders from a restaurant floor plan of round and square tables flow through a glowing white core to a kitchen display with stages and onto a white ledger page showing the day’s cash count, with the till difference cell highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Odoo POS for restaurants: tables, kitchen display, cash control and tax compliance in Egypt and Saudi Arabia',
    metaTitle: 'Odoo POS for Restaurants: Setup and Cash Control',
    dek: 'Odoo’s point of sale handles floor plans, kitchen tickets, courses and split bills out of the box. The finance work is elsewhere: cash differences, refunds, and the receipt that must reach the tax authority. Here is what Odoo does for restaurants and the controls and compliance steps to add in Egypt and Saudi Arabia.',
    description: 'Odoo POS for restaurants: floor plans, kitchen printers and display, courses, split bills, cash control, Egypt e-receipts and Saudi simplified tax invoices.',
    keywords: [
      'Odoo POS for restaurants',
      'Odoo restaurant POS kitchen display',
      'Odoo POS cash control closing difference',
      'Odoo POS ZATCA simplified invoice',
      'Odoo POS Egypt e-receipt',
      'Odoo restaurant floor plan and tables',
      'restaurant POS system Saudi Arabia Odoo'
    ],
    about: ['Odoo Point of Sale', 'Odoo restaurant features', 'Preparation display (kitchen display)', 'Cash control', 'ZATCA simplified tax invoices', 'Egypt e-receipt'],
    answer: 'Odoo POS for restaurants covers floor plans and tables, orders sent to kitchen printers or a preparation display, courses, transfers, split bills, tips and eat-in or takeaway presets. Cash control comes from opening and closing counts, cash in and out with reasons, and a maximum authorised difference. In Saudi Arabia, Odoo documents ZATCA Phase 2 reporting for POS receipts; in Egypt, e-receipts need a connector you must confirm.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, a restaurant is a point of sale with the Is a Bar/Restaurant setting, giving floors, tables, tabs, transfers, merges and courses.',
      'Orders reach the kitchen through preparation printers by product category or through a preparation display with stages and alert timers.',
      'Closing the register compares counted cash with expected amounts; a Set Maximum Difference limit forces a manager to approve larger differences.',
      'Odoo blocks closing a restaurant register while orders are still in draft, and strongly advises closing the register every day.',
      'For Saudi Arabia, the l10n_sa_edi_pos module reports POS receipts to ZATCA as simplified e-invoices with the Phase 2 QR code, after onboarding the invoices journal with an OTP from FATOORA.',
      'For Egypt, Odoo’s documented localisation covers e-invoicing, not e-receipts; confirm the e-receipt connector before you commit to a go-live date.'
    ],
    body: [
      { p: 'Restaurants are among the hardest businesses to control financially: high volumes of small cash and card payments, staff turnover at the till, voids and comps, and stock that turns into dishes within hours. A point of sale system has to keep service fast and give finance a clean daily record. This guide explains what Odoo POS for restaurants does as documented in Odoo 19 and 20 documentation as of 9 December 2026, and what we add in terms of controls and tax compliance for restaurants in Egypt and Saudi Arabia.' },
      { h2: 'What does Odoo POS for restaurants include?' },
      { p: 'Odoo POS for restaurants is the standard Odoo point of sale with restaurant features enabled. You create a new shop in the POS settings and enable Is a Bar/Restaurant. The register then opens three main views: Tables for the floor plan, Register for taking orders, and Orders for an overview of all orders, plus Booking if reservations are enabled.' },
      { table: {
        caption: 'Odoo restaurant POS features, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Feature', 'What it does', 'Why finance cares'],
        rows: [
          ['Floors and tables', 'Floor plan editor with tables, seats, decor and real-time occupancy', 'Each order is tied to a table or a named tab, so open orders are visible at closing'],
          ['Transfer and merge', 'Move an order to a free table or merge it with an occupied one', 'Prevents duplicate orders for the same guests'],
          ['Courses', 'Split an order into courses manually or automatically by POS category, and fire each course when ready', 'Kitchen timing; no direct accounting effect'],
          ['Preparation printers', 'Send tickets to kitchen or bar printers by product category; cancellations print a cancellation ticket', 'A cancellation after sending leaves a trace in the kitchen'],
          ['Preparation display', 'Kitchen screen with stages, alert timers per stage and an order status screen', 'Shows what was prepared, useful when reviewing voids'],
          ['Presets', 'Dine in, takeout, delivery as service types', 'Different taxes or prices by service type where applicable'],
          ['Bill splitting', 'Split by product into sub-orders, pay part, or transfer items', 'Each sub-order is its own sale and receipt'],
          ['Tips', 'Tips recorded on a dedicated tip product', 'Tips are kept apart from sales revenue in the books'],
          ['Early receipt printing', 'Prints a pro forma bill before payment', 'A pro forma is not the final receipt; staff must not treat it as proof of payment']
        ]
      } },
      { h2: 'How does the kitchen display work in Odoo POS?' },
      { p: 'The kitchen display in Odoo is called the preparation display. You create one per station, such as main kitchen, grill or bar, choose the points of sale and the product categories it receives, and define stages, each with an alert timer in minutes; orders are highlighted when the time is exceeded. An auto clear option removes finished orders from the customer-facing order status screen after a set time.' },
      { p: 'Preparation printers are the alternative or the complement: a printer with its IP address, linked to the product categories it prints. Odoo’s documentation mentions a Local Network Access option to connect a printer to the browser without an SSL certificate. Test printing under real load before opening day; a kitchen that does not receive tickets stops the restaurant faster than any accounting issue.' },
      { p: 'Check whether the preparation display is included in your Odoo edition and plan before you design the kitchen around it; our guide to [[blog/odoo-community-vs-enterprise-egypt/|Odoo Community or Enterprise in Egypt]] explains how to compare editions.' },
      { h2: 'How does cash control work in Odoo POS?' },
      { p: 'Cash control in Odoo POS runs from the opening of the register to its closing. When a cashier opens the register, Odoo asks for the opening cash. During the session, cash added or removed outside a sale is recorded through Cash In/Out with an amount and a reason, and only employees with the right access level can do it. At closing, Odoo shows the number of orders, the total, and the expected amount by payment method; the cashier counts coins and notes, and closing posts the accounting entries.' },
      { ul: [
        'If counted cash differs from expected, Odoo shows a payments difference window; proceeding posts the difference to the cash difference account.',
        'Set Maximum Difference, with an Authorized Difference amount, stops a cashier from closing alone when the difference exceeds the limit and asks for a manager.',
        'A restaurant register cannot be closed while orders are still in draft and not scheduled for later; Odoo asks you to review or cancel them.',
        'Odoo strongly advises closing the register at the end of each day, and recommends a dedicated cash payment method and cash journal for each POS so entries are traceable to the till.',
        'Coins and notes accepted are defined in the configuration, which speeds up counting.'
      ] },
      { h3: 'The daily controls we add' },
      { ol: [
        'One register per till and one cashier login per person, using employee login, so every sale, refund and cash movement has a name.',
        'A maximum difference set low enough to matter, with every approved difference explained in the closing note.',
        'A daily review of refunds, cancellations after kitchen send, discounts and comps by employee; repeated patterns are red flags that need explanation, not proof of wrongdoing.',
        'Card settlement reports matched to the card payment method totals, and cash deposits matched to the bank within a set number of days.',
        'A weekly comparison of theoretical food cost from sales and recipes with purchases and stock counts, linked to the [[blog/inventory-count-audit-program/|inventory count programme]].'
      ] },
      { quote: 'In a restaurant, the till closes every night. The question is whether anyone reads what it says.' },
      { h2: 'How does Odoo POS handle ZATCA simplified invoices in Saudi Arabia?' },
      { p: 'Odoo POS handles ZATCA requirements in Saudi Arabia through two modules listed in the Saudi localisation documentation: Saudi Arabia - Point of Sale (l10n_sa_pos), which adds compliance fields and behaviour for POS invoices, and Saudi Arabia - E-invoicing (Simplified) (l10n_sa_edi_pos), which enables e-invoicing through the POS.' },
      { p: 'Under ZATCA’s e-invoicing rules, simplified tax invoices, the B2C documents a restaurant issues, are reported to the FATOORA platform within 24 hours, while standard tax invoices to businesses are cleared before reaching the buyer. Odoo’s documentation sets out the POS steps:' },
      { ol: [
        'Install the l10n_sa_edi_pos module.',
        'In the POS settings, open the default Invoices journal from the accounting section and, under its ZATCA tab, click Onboard and enter the six-digit OTP from the FATOORA portal’s production environment.',
        'Assign a customer to the order before finalising the transaction, as the documentation instructs.',
        'Once the receipt is generated, it is processed as a compliant e-invoice and reported to ZATCA, and the Phase 2 QR code appears on the printed receipt and the PDF.'
      ] },
      { p: 'Test in the simulation environment first, including refunds, split bills and offline periods, and monitor rejected documents daily. Our [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist for Odoo]] covers onboarding, and [[blog/odoo-zatca-invoice-rejected-errors/|Odoo ZATCA invoice rejection errors]] explains the common fixes. For a business customer who asks for a tax invoice with their VAT number, the document type changes; train cashiers to recognise the request.' },
      { h2: 'What does an Odoo restaurant POS need for the Egypt e-receipt?' },
      { p: 'An Odoo restaurant POS in Egypt needs a working connection to the Egyptian Tax Authority’s e-receipt system for every sale to a final consumer, if the restaurant is among the taxpayers obliged under the ETA’s phased resolutions. Odoo’s official Egyptian localisation documentation, as of 9 December 2026, lists the accounting package and the ETA e-invoicing integration (l10n_eg_edi_eta); it does not list a module for POS e-receipts. The connection may therefore come from a module in your version, a connector on the Odoo Apps store or a certified integrator. Confirm which one, and test it against the ETA’s pre-production environment, before fixing a go-live date.' },
      { p: 'Whatever the connector, the restaurant project has the same parts: each POS device registered with the ETA and mapped to one Odoo register, menu items with valid item codes and the correct tax, refunds issued as return receipts that reference the original, a tested plan for connectivity loss, and a receipt layout with the QR code printed on the actual printers. Our guide to [[blog/egypt-e-receipt-b2c/|the Egypt e-receipt system and Odoo POS]] sets out the requirements and go-live steps in detail.' },
      { h2: 'How should a restaurant prepare for an Odoo POS go-live?' },
      { ol: [
        'Build the menu as products with POS categories, taxes, item codes and, where used, recipes for stock and food cost.',
        'Draw the floor plan and set preparation printers or displays per station.',
        'Configure payment methods: cash with its own journal per POS, cards matched to the terminal provider, and any delivery platform as a separate method.',
        'Set access levels: who can apply discounts, refund, cancel after sending to the kitchen and do cash in or out.',
        'Complete e-receipt or ZATCA onboarding in test, then production, with a rollback plan.',
        'Run a soft opening with real orders, close the register, and reconcile cash, cards and tax submissions before the official launch.'
      ] },
      { p: 'Multi-branch restaurant groups should also read our guide to [[blog/odoo-analytic-accounting-budgets/|analytic accounting in Odoo]] to report profit by branch. The [[tools/odoo-scope-estimator/|Odoo scope estimator]] counts POS registers, branches and compliance integrations as separate drivers.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] implements restaurant POS, cash controls and e-receipt readiness for restaurants in Egypt, and supports Saudi restaurants with Odoo POS configuration, ZATCA readiness reviews and internal audit testing of the cash cycle.' },
      { p: 'This article is general information as of 9 December 2026, not tax advice. Odoo features vary by version and edition, and e-receipt and e-invoicing obligations depend on the decisions that name your business; confirm both before planning.' }
    ],
    faq: [
      { q: 'Does Odoo have a kitchen display for restaurants?', a: 'Yes. Odoo’s preparation display shows orders by station, with stages, alert timers and an optional order status screen for customers. Preparation printers by product category are the alternative. Check that the display is included in your edition and plan.' },
      { q: 'How does Odoo POS handle cash differences at closing?', a: 'Odoo compares counted cash with the expected amount. If they differ, the cashier must acknowledge the difference, which is posted to the cash difference account. With Set Maximum Difference enabled, a difference above the authorised amount requires a manager to approve the closing.' },
      { q: 'Is Odoo POS compliant with ZATCA Phase 2?', a: 'Odoo documents ZATCA Phase 2 reporting for POS through the l10n_sa_edi_pos module: after onboarding the invoices journal with an OTP from FATOORA, receipts are reported as compliant e-invoices with the Phase 2 QR code. Compliance in practice still depends on your configuration, data and daily monitoring of rejections.' },
      { q: 'Does Odoo POS issue Egyptian e-receipts out of the box?', a: 'Odoo’s Egyptian localisation documentation, as of 9 December 2026, covers ETA e-invoicing but does not list a POS e-receipt module. Confirm which module or connector will handle e-receipts in your version and test it in the ETA pre-production environment.' },
      { q: 'Can Odoo split a restaurant bill between guests?', a: 'Yes. From the register, Split lets you select products and pay them directly, create a sub-order, or transfer items to another table. A split requires at least two products and the sub-order must be paid before returning to the main order.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Point of Sale: restaurant features (floors, orders, courses, printers, bill splitting, tips)', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/restaurant.html' },
      { label: 'Odoo documentation 20.0, Point of Sale: preparation display', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/extra/preparation.html' },
      { label: 'Odoo documentation 20.0, Point of Sale: use (opening control, cash in and out, closing, maximum difference)', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/use.html' },
      { label: 'Odoo documentation 19.0, Saudi Arabia fiscal localization (POS modules and ZATCA integration)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'Odoo documentation 20.0, Egypt fiscal localization (modules, ETA e-invoicing)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'ZATCA, E-Invoicing Implementation Resolution', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf' },
      { label: 'Egyptian Tax Authority, eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  },
  ar: {
    slug: 'odoo-restaurant-pos',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: طلبات من مخطط صالة مطعم بطاولات مستديرة ومربعة تتدفق عبر نواة بيضاء مضيئة إلى شاشة مطبخ بمراحل، ثم إلى صفحة دفتر بيضاء تُظهر عدّ نقدية اليوم، مع إبراز خلية فرق الصندوق باللون السماوي.' },
    date: '2026-12-09',
    title: 'نقاط البيع للمطاعم في أودو: الطاولات وشاشة المطبخ ورقابة النقدية والامتثال الضريبي في مصر والسعودية',
    metaTitle: 'نقاط البيع للمطاعم في أودو: الإعداد ورقابة النقدية',
    dek: 'تتعامل نقاط البيع في {lat}Odoo{/lat} مع مخطط الصالة وتذاكر المطبخ والأطباق المتتالية وتقسيم الفاتورة مباشرة. أما العمل المالي فموضعه آخر: فروق الصندوق، والمرتجعات، والإيصال الذي يجب أن يصل إلى الجهة الضريبية. نشرح ما يفعله النظام للمطاعم، والضوابط وخطوات الامتثال الواجب إضافتها في مصر والسعودية.',
    description: 'نقاط البيع للمطاعم في أودو: مخطط الصالة، وطابعات وشاشة المطبخ، وتقسيم الفاتورة، ورقابة النقدية، والإيصال الإلكتروني في مصر، والفاتورة المبسطة في السعودية.',
    keywords: [
      'نقاط البيع للمطاعم في أودو',
      'كاشير مطاعم أودو',
      'شاشة المطبخ في أودو',
      'إقفال الصندوق وفروق النقدية في نقاط البيع',
      'الفاتورة الضريبية المبسطة من نقاط البيع',
      'الإيصال الإلكتروني للمطاعم في مصر',
      'نظام نقاط بيع للمطاعم في السعودية'
    ],
    about: ['نقاط البيع في {lat}Odoo{/lat}', 'خصائص المطاعم في {lat}Odoo{/lat}', 'شاشة التحضير (شاشة المطبخ)', 'رقابة النقدية', 'الفواتير الضريبية المبسطة لدى هيئة الزكاة والضريبة والجمارك', 'الإيصال الإلكتروني في مصر'],
    answer: 'تغطي نقاط البيع للمطاعم في أودو مخطط الصالة والطاولات، وإرسال الطلبات إلى طابعات المطبخ أو شاشة التحضير، والأطباق المتتالية، والنقل، وتقسيم الفاتورة، والإكراميات، وأنماط الصالة والسفري. وتأتي رقابة النقدية من عدّ الافتتاح والإقفال، والإيداع والسحب بسبب موثق، وحد أقصى للفرق. وفي السعودية يوثق النظام الربط مع المرحلة الثانية لإيصالات نقاط البيع، وفي مصر يحتاج الإيصال الإلكتروني إلى وسيلة ربط يجب التحقق منها.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، المطعم نقطة بيع مفعّل فيها إعداد بار أو مطعم، فتظهر الصالات والطاولات والحسابات المفتوحة والنقل والدمج والأطباق المتتالية.',
      'تصل الطلبات إلى المطبخ عبر طابعات التحضير حسب فئة الصنف، أو عبر شاشة تحضير بمراحل ومؤقتات تنبيه.',
      'يقارن إقفال الصندوق النقدية المعدودة بالمبالغ المتوقعة، وحد الفرق الأقصى يفرض اعتماد المدير للفروق الأكبر.',
      'يمنع النظام إقفال صندوق المطعم وفيه طلبات مسودة، وينصح بشدة بإقفاله يوميًا.',
      'في السعودية، تُبلّغ وحدة {lat}l10n_sa_edi_pos{/lat} إيصالات نقاط البيع إلى الهيئة كفواتير مبسطة برمز الاستجابة السريعة للمرحلة الثانية، بعد ربط يومية الفواتير برمز تحقق من منصة فاتورة.',
      'في مصر، تغطي الحزمة المحلية الموثقة الفاتورة الإلكترونية لا الإيصال الإلكتروني؛ فتحقق من وسيلة ربط الإيصال قبل الالتزام بموعد التشغيل.'
    ],
    body: [
      { p: 'المطاعم من أصعب الأنشطة رقابة من الناحية المالية: أعداد كبيرة من المدفوعات النقدية والبطاقات الصغيرة، وتغير مستمر في العاملين على الكاشير، وإلغاءات وضيافات، ومخزون يتحول إلى أطباق خلال ساعات. ونظام نقاط البيع مطالب بإبقاء الخدمة سريعة وتسليم الإدارة المالية سجلًا يوميًا نظيفًا. يشرح هذا الدليل ما تفعله نقاط البيع للمطاعم في أودو وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وما نضيفه من ضوابط وامتثال ضريبي للمطاعم في مصر والسعودية.' },
      { h2: 'ماذا تشمل نقاط البيع للمطاعم في أودو؟' },
      { p: 'نقاط البيع للمطاعم في أودو هي نقطة البيع القياسية في {lat}Odoo{/lat} مع تفعيل خصائص المطاعم. تنشئ متجرًا جديدًا من إعدادات نقاط البيع وتفعّل إعداد بار أو مطعم. فيفتح الصندوق على ثلاث شاشات رئيسية: الطاولات لمخطط الصالة، والصندوق لتسجيل الطلبات، والطلبات لعرض كل الطلبات، إضافة إلى الحجوزات إن فُعّلت.' },
      { table: {
        caption: 'خصائص نقاط البيع للمطاعم في {lat}Odoo{/lat}، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['الخاصية', 'ما تفعله', 'لماذا تهم الإدارة المالية'],
        rows: [
          ['الصالات والطاولات', 'محرر مخطط بالطاولات والمقاعد والديكور وحالة الإشغال لحظيًا', 'كل طلب مرتبط بطاولة أو حساب مسمى، فتظهر الطلبات المفتوحة عند الإقفال'],
          ['النقل والدمج', 'نقل الطلب إلى طاولة شاغرة أو دمجه مع طاولة مشغولة', 'يمنع الطلبات المكررة للضيوف أنفسهم'],
          ['الأطباق المتتالية', 'تقسيم الطلب إلى مراحل يدويًا أو تلقائيًا حسب فئة الصنف، وإطلاق كل مرحلة عند جاهزيتها', 'توقيت المطبخ؛ بلا أثر محاسبي مباشر'],
          ['طابعات التحضير', 'إرسال التذاكر إلى طابعات المطبخ أو البار حسب الفئة؛ والإلغاء يطبع تذكرة إلغاء', 'الإلغاء بعد الإرسال يترك أثرًا في المطبخ'],
          ['شاشة التحضير', 'شاشة مطبخ بمراحل ومؤقت تنبيه لكل مرحلة وشاشة حالة للطلبات', 'تبين ما حُضّر فعلًا، وتفيد عند مراجعة الإلغاءات'],
          ['الأنماط المسبقة', 'صالة وسفري وتوصيل كأنواع خدمة', 'ضرائب أو أسعار مختلفة حسب نوع الخدمة عند الحاجة'],
          ['تقسيم الفاتورة', 'تقسيم حسب الصنف إلى طلبات فرعية، أو سداد جزء، أو نقل أصناف', 'كل طلب فرعي عملية بيع وإيصال مستقلان'],
          ['الإكراميات', 'تُسجل على صنف مخصص للإكراميات', 'تبقى الإكراميات منفصلة عن إيراد المبيعات في الدفاتر'],
          ['الطباعة المبكرة', 'طباعة فاتورة مبدئية قبل السداد', 'الفاتورة المبدئية ليست الإيصال النهائي؛ ولا يعاملها العاملون كإثبات سداد']
        ]
      } },
      { h2: 'كيف تعمل شاشة المطبخ في نقاط البيع في أودو؟' },
      { p: 'شاشة المطبخ في {lat}Odoo{/lat} اسمها شاشة التحضير. تنشئ شاشة لكل محطة، كالمطبخ الرئيسي أو الشواية أو البار، وتختار نقاط البيع وفئات الأصناف التي تستقبلها، وتحدد المراحل ولكل منها مؤقت تنبيه بالدقائق؛ ويُبرز الطلب إذا تجاوز الوقت. ويزيل خيار المسح التلقائي الطلبات المنتهية من شاشة حالة الطلبات المعروضة للعملاء بعد مدة محددة.' },
      { p: 'وطابعات التحضير بديل أو مكمل: طابعة بعنوان {lat}IP{/lat} مرتبطة بفئات الأصناف التي تطبعها. ويذكر التوثيق خيار الوصول عبر الشبكة المحلية لربط الطابعة بالمتصفح دون شهادة {lat}SSL{/lat}. واختبر الطباعة تحت ضغط حقيقي قبل الافتتاح؛ فالمطبخ الذي لا تصله التذاكر يوقف المطعم أسرع من أي مشكلة محاسبية.' },
      { p: 'وتحقق من أن شاشة التحضير مشمولة في إصدار {lat}Odoo{/lat} وخطتك قبل تصميم المطبخ حولها؛ ويشرح مقال [[blog/odoo-community-vs-enterprise-egypt/|أودو Community أم Enterprise في مصر]] كيف تقارن بين الإصدارات.' },
      { h2: 'كيف تعمل رقابة النقدية في نقاط البيع في أودو؟' },
      { p: 'تمتد رقابة النقدية في نقاط البيع في {lat}Odoo{/lat} من فتح الصندوق إلى إقفاله. فعند فتح الصندوق يطلب النظام نقدية الافتتاح. وخلال الجلسة تُسجل النقدية المضافة أو المسحوبة خارج المبيعات من خلال الإيداع والسحب بمبلغ وسبب، ولا يقوم بها إلا الموظف صاحب الصلاحية المناسبة. وعند الإقفال يعرض النظام عدد الطلبات والإجمالي والمبلغ المتوقع لكل وسيلة دفع، ويعدّ الكاشير العملات والأوراق، ويرحّل الإقفال القيود المحاسبية.' },
      { ul: [
        'إذا اختلفت النقدية المعدودة عن المتوقعة، تظهر نافذة فرق المدفوعات؛ والمتابعة ترحّل الفرق إلى حساب فروق النقدية.',
        'يمنع إعداد الحد الأقصى للفرق، مع مبلغ الفرق المسموح، الكاشير من الإقفال منفردًا إذا تجاوز الفرق الحد، ويطلب اعتماد المدير.',
        'لا يمكن إقفال صندوق المطعم وفيه طلبات مسودة غير مجدولة لاحقًا؛ ويطلب النظام مراجعتها أو إلغاءها.',
        'ينصح التوثيق بشدة بإقفال الصندوق نهاية كل يوم، ويوصي بوسيلة دفع نقدية ويومية نقدية مستقلتين لكل نقطة بيع لتُنسب القيود إلى صندوقها.',
        'تُعرّف العملات والأوراق المقبولة في الإعدادات، مما يسرّع العدّ.'
      ] },
      { h3: 'الضوابط اليومية التي نضيفها' },
      { ol: [
        'صندوق لكل كاشير ودخول مستقل لكل موظف عبر خاصية دخول الموظفين، ليحمل كل بيع ومرتجع وحركة نقدية اسمًا.',
        'حد أقصى للفرق منخفض بما يكفي ليكون ذا معنى، مع تفسير كل فرق معتمد في ملاحظة الإقفال.',
        'مراجعة يومية للمرتجعات والإلغاءات بعد الإرسال للمطبخ والخصومات والضيافات حسب الموظف؛ والأنماط المتكررة علامات تحتاج إلى تفسير، لا دليل على مخالفة.',
        'مطابقة تقارير تسوية البطاقات مع إجماليات وسيلة الدفع بالبطاقة، ومطابقة إيداعات النقدية مع البنك خلال عدد أيام محدد.',
        'مقارنة أسبوعية بين تكلفة الطعام النظرية من المبيعات والوصفات والمشتريات والجرد، بالربط مع [[blog/inventory-count-audit-program/|برنامج مراجعة الجرد]].'
      ] },
      { quote: 'في المطعم يُقفل الصندوق كل ليلة. والسؤال: هل يقرأ أحد ما يقوله؟' },
      { h2: 'كيف تتعامل نقاط البيع في أودو مع الفاتورة المبسطة في السعودية؟' },
      { p: 'تتعامل نقاط البيع في {lat}Odoo{/lat} مع متطلبات هيئة الزكاة والضريبة والجمارك من خلال وحدتين يذكرهما توثيق الحزمة السعودية: وحدة نقاط البيع السعودية {lat}(l10n_sa_pos){/lat} التي تضيف حقول الامتثال وسلوكه لفواتير نقاط البيع، ووحدة الفوترة الإلكترونية المبسطة {lat}(l10n_sa_edi_pos){/lat} التي تفعّل الفوترة الإلكترونية من نقطة البيع.' },
      { p: 'وبموجب قواعد الفوترة الإلكترونية لدى الهيئة، تُبلّغ الفواتير الضريبية المبسطة، وهي المستندات التي يصدرها المطعم للأفراد، إلى منصة فاتورة خلال {lat}24{/lat} ساعة، بينما تُعتمد الفواتير الضريبية القياسية للمنشآت قبل وصولها إلى المشتري. ويحدد التوثيق خطوات نقطة البيع:' },
      { ol: [
        'ثبّت وحدة {lat}l10n_sa_edi_pos{/lat}.',
        'من إعدادات نقاط البيع افتح يومية الفواتير الافتراضية في قسم المحاسبة، ومن تبويب الهيئة اضغط ربط وأدخل رمز التحقق المكون من ستة أرقام من بيئة الإنتاج في بوابة فاتورة.',
        'حدد عميلًا للطلب قبل إتمام العملية، كما ينص التوثيق.',
        'بعد إصدار الإيصال يُعالج كفاتورة إلكترونية ممتثلة ويُبلّغ إلى الهيئة، ويظهر رمز الاستجابة السريعة للمرحلة الثانية على الإيصال المطبوع وملف {lat}PDF{/lat}.'
      ] },
      { p: 'اختبر في بيئة المحاكاة أولًا، بما في ذلك المرتجعات وتقسيم الفاتورة وفترات انقطاع الاتصال، وتابع المستندات المرفوضة يوميًا. وتغطي [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية للفوترة الإلكترونية على أودو]] خطوات الربط، ويشرح مقال [[blog/odoo-zatca-invoice-rejected-errors/|أخطاء رفض الفواتير في أودو]] الحلول الشائعة. وإذا طلب عميل من منشأة فاتورة ضريبية برقمه الضريبي تغير نوع المستند؛ فدرّب الكاشير على التعرف على هذا الطلب.' },
      { h2: 'ماذا تحتاج نقاط البيع للمطاعم في أودو للإيصال الإلكتروني في مصر؟' },
      { p: 'تحتاج نقطة البيع في مطعم مصري إلى ربط عامل بمنظومة الإيصال الإلكتروني لدى مصلحة الضرائب المصرية لكل بيع للمستهلك النهائي، إذا كان المطعم من الممولين الملزمين بقرارات المصلحة المرحلية. ويذكر التوثيق الرسمي للحزمة المصرية في {lat}Odoo{/lat}، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، الحزمة المحاسبية والربط مع الفاتورة الإلكترونية {lat}(l10n_eg_edi_eta){/lat}، ولا يذكر وحدة لإيصالات نقاط البيع. فقد يأتي الربط من وحدة في إصدارك، أو من موصل في متجر تطبيقات {lat}Odoo{/lat}، أو من جهة تكامل معتمدة. تحقق من الجهة واختبر الربط في بيئة ما قبل الإنتاج لدى المصلحة قبل تحديد موعد التشغيل.' },
      { p: 'وأيًا كان الموصل، فلمشروع المطعم الأجزاء نفسها: تسجيل كل جهاز نقطة بيع لدى المصلحة وربطه بصندوق واحد في النظام، وأصناف قائمة طعام بأكواد صحيحة وضريبة صحيحة، ومرتجعات تصدر كإيصالات مرتجع تشير إلى الإيصال الأصلي، وخطة مختبرة لانقطاع الاتصال، وتصميم إيصال برمز الاستجابة السريعة مطبوع على الطابعات الفعلية. ويعرض دليل [[blog/egypt-e-receipt-b2c/|منظومة الإيصال الإلكتروني في مصر ونقاط البيع في أودو]] المتطلبات وخطوات التشغيل بالتفصيل.' },
      { h2: 'كيف يستعد المطعم لتشغيل نقاط البيع في أودو؟' },
      { ol: [
        'ابنِ قائمة الطعام كأصناف بفئات نقاط البيع والضرائب والأكواد، والوصفات عند استخدامها للمخزون وتكلفة الطعام.',
        'ارسم مخطط الصالة واضبط طابعات أو شاشات التحضير لكل محطة.',
        'اضبط وسائل الدفع: النقدية بيومية مستقلة لكل نقطة بيع، والبطاقات مطابقة لمزود الجهاز، وأي منصة توصيل كوسيلة مستقلة.',
        'حدد الصلاحيات: من يمنح الخصم، ومن ينفذ المرتجع، ومن يلغي بعد الإرسال للمطبخ، ومن يودع أو يسحب نقدية.',
        'أكمل ربط الإيصال الإلكتروني أو الهيئة في بيئة الاختبار ثم الإنتاج، مع خطة للتراجع.',
        'نفّذ افتتاحًا تجريبيًا بطلبات حقيقية، وأقفل الصندوق، وطابق النقدية والبطاقات والإرسال الضريبي قبل الافتتاح الرسمي.'
      ] },
      { p: 'وعلى مجموعات المطاعم متعددة الفروع قراءة دليل [[blog/odoo-analytic-accounting-budgets/|المحاسبة التحليلية في أودو]] لعرض الربح حسب الفرع. وتحسب [[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] صناديق نقاط البيع والفروع وربط الامتثال كمحركات مستقلة.' },
      { p: 'يطبق [[services/odoo-erp/|فريق أودو في MFT]] نقاط البيع ورقابة النقدية والجاهزية للإيصال الإلكتروني للمطاعم في مصر، ويدعم المطاعم السعودية في إعداد نقاط البيع في {lat}Odoo{/lat} ومراجعات الجاهزية للفوترة الإلكترونية واختبارات التدقيق الداخلي على دورة النقدية.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية. تختلف خصائص {lat}Odoo{/lat} بحسب الإصدار ونوع الاشتراك، والتزامات الإيصال والفاتورة الإلكترونية تتوقف على القرارات التي تسمي منشأتك؛ فتحقق من الأمرين قبل التخطيط.' }
    ],
    faq: [
      { q: 'هل يوجد في أودو شاشة مطبخ للمطاعم؟', a: 'نعم. تعرض شاشة التحضير في {lat}Odoo{/lat} الطلبات حسب المحطة، بمراحل ومؤقتات تنبيه وشاشة اختيارية لحالة الطلبات للعملاء. وطابعات التحضير حسب فئة الصنف هي البديل. وتحقق من أن الشاشة مشمولة في إصدارك وخطتك.' },
      { q: 'كيف تتعامل نقاط البيع في أودو مع فروق النقدية عند الإقفال؟', a: 'يقارن النظام النقدية المعدودة بالمبلغ المتوقع. وإن اختلفا وجب على الكاشير الإقرار بالفرق، فيُرحّل إلى حساب فروق النقدية. ومع تفعيل الحد الأقصى للفرق، يتطلب الفرق الذي يتجاوز المبلغ المسموح اعتماد المدير للإقفال.' },
      { q: 'هل نقاط البيع في أودو متوافقة مع المرحلة الثانية للفوترة الإلكترونية؟', a: 'يوثق {lat}Odoo{/lat} التبليغ للمرحلة الثانية من نقاط البيع عبر وحدة {lat}l10n_sa_edi_pos{/lat}: فبعد ربط يومية الفواتير برمز تحقق من منصة فاتورة، تُبلّغ الإيصالات كفواتير إلكترونية ممتثلة برمز المرحلة الثانية. ويبقى الامتثال الفعلي متوقفًا على إعدادك وبياناتك ومتابعتك اليومية للمرفوضات.' },
      { q: 'هل تصدر نقاط البيع في أودو الإيصال الإلكتروني المصري مباشرة؟', a: 'يغطي توثيق الحزمة المصرية في {lat}Odoo{/lat}، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، الفاتورة الإلكترونية، ولا يذكر وحدة لإيصالات نقاط البيع. تحقق من الوحدة أو الموصل الذي سيتولى الإيصال في إصدارك، واختبره في بيئة ما قبل الإنتاج لدى المصلحة.' },
      { q: 'هل يمكن تقسيم فاتورة المطعم بين الضيوف في أودو؟', a: 'نعم. يتيح أمر التقسيم من الصندوق اختيار أصناف وسدادها مباشرة، أو إنشاء طلب فرعي، أو نقل أصناف إلى طاولة أخرى. ويتطلب التقسيم صنفين على الأقل، ويجب سداد الطلب الفرعي قبل العودة إلى الطلب الرئيسي.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، نقاط البيع: خصائص المطاعم (الصالات والطلبات والأطباق والطابعات وتقسيم الفاتورة والإكراميات)', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/restaurant.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، نقاط البيع: شاشة التحضير', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/extra/preparation.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، نقاط البيع: الاستخدام (رقابة الافتتاح والإيداع والسحب والإقفال والحد الأقصى للفرق)', url: 'https://www.odoo.com/documentation/20.0/applications/sales/point_of_sale/use.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية السعودية (وحدات نقاط البيع والربط مع الهيئة)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، الحزمة المحلية لمصر (الوحدات والفاتورة الإلكترونية)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'هيئة الزكاة والضريبة والجمارك، قرار تطبيق الفوترة الإلكترونية', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/E-Invoicing%20Implementation%20Resolution_EN.pdf' },
      { label: 'مصلحة الضرائب المصرية، حزمة المطورين للفاتورة والإيصال الإلكتروني', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  }
};
