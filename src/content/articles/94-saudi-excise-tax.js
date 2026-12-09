// 94. Excise tax in Saudi Arabia: goods covered, rates, the sugar-content tiered model for sweetened drinks from 1 January 2026, registration, two-month returns, penalties and controls
module.exports = {
  en: {
    slug: 'saudi-excise-tax',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a column of warning markers, each joined by a line to a control, with the one resolved problem on the golden line marked by a cyan check.' },
    date: '2026-12-01',
    updated: '2026-12-09',
    title: 'Excise tax in Saudi Arabia: goods, rates, the sugar-based tiers and the two-month return',
    metaTitle: 'Excise Tax in Saudi Arabia: Rates, Sugar Tiers, Returns',
    dek: 'Saudi excise tax is charged on tobacco, energy drinks, sweetened drinks and e-smoking products. Since 1 January 2026, sweetened drinks are taxed per litre by sugar content instead of 50% of the price. Here are the goods and rates, who must register, how the two-month return works, and the controls an importer or producer needs.',
    description: 'Excise tax in Saudi Arabia: goods covered, 100% rates, sugar tiers for sweetened drinks since 1 January 2026, registration, two-month returns, penalties.',
    keywords: [
      'excise tax Saudi Arabia',
      'Saudi excise tax rates',
      'sugar tax Saudi Arabia 2026',
      'sweetened beverages excise tax tiers',
      'excise tax registration ZATCA',
      'excise tax return Saudi Arabia due date',
      'excise tax penalties Saudi Arabia'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Excise Tax Law and Implementing Regulations', 'GCC Unified Agreement for Excise Tax', 'Sweetened beverages', 'Tobacco products'],
    answer: 'Excise tax in Saudi Arabia is charged at 100% on tobacco products, energy drinks and e-smoking devices and liquids. Since 1 January 2026, sweetened drinks are taxed per litre by sugar content: SAR 0 below 5 g per 100 ml, SAR 0.79 from 5 to 7.99 g and SAR 1.09 at 8 g or more. Producers and importers file a return for each two-month period.',
    takeaways: [
      'ZATCA lists tobacco products, energy drinks, and e-smoking devices and liquids at 100%.',
      'From 1 January 2026, the flat 50% on sweetened drinks was replaced by a per-litre charge based on sugar per 100 ml, under amended Implementing Regulations published on 29 December 2025.',
      'KPMG reports that carbonated drinks now fall within the sweetened beverages category, so the old separate 50% category no longer works as a planning assumption.',
      'Producers file excise returns for two-month periods (six a year); ZATCA’s 2026 calendar sets the last day of the following month for filing and payment.',
      'ZATCA states late filing fines of 5% to 25% of the tax and a late payment fine of 5% of the unpaid tax for each month or part of a month.',
      'Sugar-tier pricing turns a recipe or label error into a tax error, so product master data and laboratory evidence become tax controls.'
    ],
    body: [
      { p: 'Excise tax is the Saudi tax most finance teams meet only if they import, produce or store a narrow list of goods. For those businesses it is often bigger than VAT on the same product, and the change for sweetened drinks on 1 January 2026 moved the calculation from price to sugar content. This guide covers excise tax in Saudi Arabia as of 9 December 2026: the goods and rates, the tiered model, registration, returns, penalties and the controls we look for.' },
      { h2: 'What is excise tax in Saudi Arabia?' },
      { p: 'Excise tax (الضريبة الانتقائية) is an indirect tax on specific goods that are considered harmful to health or the environment. Saudi Arabia applies it under the GCC Unified Agreement for Excise Tax, the Excise Tax Law and its Implementing Regulations, administered by ZATCA. Unlike VAT, it is charged once, when the goods are released for consumption in the Kingdom (on production or import), not at every stage of the supply chain.' },
      { h2: 'Which goods are subject to excise tax, and at what rates?' },
      { table: {
        caption: 'Excise goods and rates in Saudi Arabia (as of 9 December 2026)',
        head: ['Category', 'Rate', 'Basis', 'Source'],
        rows: [
          ['Tobacco products', '100%', 'Percentage of the retail selling price', 'ZATCA excise goods page'],
          ['Energy drinks', '100%', 'Percentage of the retail selling price', 'ZATCA excise goods page'],
          ['Electronic smoking devices and tools', '100%', 'Percentage of the retail selling price', 'ZATCA excise goods page'],
          ['Liquids used in electronic smoking devices', '100%', 'Percentage of the retail selling price', 'ZATCA excise goods page'],
          ['Sweetened beverages, below 5 g sugar per 100 ml, or artificial sweeteners only', 'SAR 0 per litre', 'Volume of the ready-to-drink beverage', 'KPMG, amended Implementing Regulations'],
          ['Sweetened beverages, 5 g to 7.99 g sugar per 100 ml', 'SAR 0.79 per litre', 'Volume of the ready-to-drink beverage', 'KPMG, amended Implementing Regulations'],
          ['Sweetened beverages, 8 g or more sugar per 100 ml', 'SAR 1.09 per litre', 'Volume of the ready-to-drink beverage', 'KPMG, amended Implementing Regulations']
        ]
      } },
      { p: 'Older guides still list carbonated drinks at 50% and sweetened drinks at 50%. For periods from 1 January 2026 that is out of date for sweetened drinks, and KPMG reports that carbonated drinks now fall under the sweetened beverages category. Confirm the classification of each product, including unsweetened sparkling drinks, against ZATCA’s current excise goods list before you file.' },
      { h2: 'How does the sugar tax on sweetened drinks work from 2026?' },
      { p: 'The sugar tax in Saudi Arabia is the per-litre excise charge on sweetened beverages introduced on 1 January 2026. The GCC Financial and Economic Cooperation Committee approved the move to a sugar-based method, and the amended Excise Tax Implementing Regulations were published in the Official Gazette on 29 December 2025, effective 1 January 2026, according to KPMG. The charge is a fixed amount per litre set by the tier the drink falls into, measured as total sugar per 100 ml of the ready-to-drink beverage.' },
      { ul: [
        'Tier 1: sugar-free drinks sweetened only with artificial sweeteners, SAR 0 per litre.',
        'Tier 2: low sugar, below 5 g per 100 ml, SAR 0 per litre.',
        'Tier 3: medium sugar, 5 g to 7.99 g per 100 ml, SAR 0.79 per litre.',
        'Tier 4: high sugar, 8 g or more per 100 ml, SAR 1.09 per litre.'
      ] },
      { p: 'Because the charge is per litre and not a percentage of price, a cheap high-sugar drink can now carry more tax relative to its price than a premium low-sugar one. Three practical effects follow:' },
      { ol: [
        'Volume becomes a tax field. The product master in your ERP needs the volume per unit and the sugar tier, and the excise line on an import or production record is a calculation from those two fields.',
        'Evidence matters. Market alerts report new obligations to register excise goods before release for consumption and to keep supporting documents, including laboratory reports on sugar content. Keep the report for each product and recipe version.',
        'Recipe changes are tax events. A reformulation that moves a drink across the 5 g or 8 g line changes its tax from the date it is released; update the master data and the registration on the same day.'
      ] },
      { p: 'KPMG also reports a new provision allowing a refund of excess excise tax paid where later amendments reduce the tax payable, subject to conditions. If a product was taxed in a higher tier and later evidence supports a lower one, read that provision before you assume the money is lost.' },
      { h2: 'Who must register for excise tax with ZATCA?' },
      { p: 'Registration for excise tax depends on the activity, not on a sales threshold as in VAT. ZATCA’s excise page describes the regime as applying to producers, importers, exporters, holders of excise goods in a tax suspension arrangement (such as a licensed tax warehouse), and holders of excise goods in a transitional phase. A business that imports even a small consignment of excise goods should expect to register before the goods clear customs.' },
      { table: {
        caption: 'Excise roles and when the tax arises (as published by ZATCA)',
        head: ['Role', 'When tax arises', 'What to keep'],
        rows: [
          ['Producer in Saudi Arabia', 'When goods are released for consumption from production', 'Production and release records, stock movements, product registration'],
          ['Importer', 'On import, unless goods enter a tax suspension arrangement', 'Customs declarations, product registration, sugar evidence for drinks'],
          ['Warehouse keeper (tax suspension)', 'When goods leave the warehouse for consumption', 'Warehouse stock records, licence, movement documents'],
          ['Exporter', 'Settled per customs declaration, with a reconciliation at the end of each two-month period, as ZATCA’s excise page describes', 'Customs export declarations, proof of export, period-end reconciliation']
        ]
      } },
      { h2: 'When is the excise tax return due in Saudi Arabia?' },
      { p: 'Excise tax returns are filed for two-month tax periods, so the year has six periods. ZATCA’s excise page states that producers submit a return every two months. ZATCA’s calendar notices for 2026 give the last day of the month after the period as the deadline to submit and pay; for example, 30 September 2026 was the last date to submit and pay excise tax for July and August 2026. Older ZATCA FAQs describe a fifteen-day rule, so rely on the current calendar and portal, not on older guides.' },
      { table: {
        caption: 'Excise periods and deadlines in a calendar year (based on ZATCA’s 2026 calendar notices)',
        head: ['Period', 'Last day to file and pay'],
        rows: [
          ['January and February', '31 March'],
          ['March and April', '31 May'],
          ['May and June', '31 July'],
          ['July and August', '30 September'],
          ['September and October', '30 November'],
          ['November and December', '31 January of the following year']
        ]
      } },
      { p: 'Excise tax on imports is normally paid at customs as part of clearance. The return then reconciles what was imported, produced, released, exported and held in suspension during the period. Add the six dates to the compliance calendar alongside VAT; our [[tools/tax-calendar-2027/|tax calendar 2027]] is a starting point.' },
      { h2: 'What are the penalties for excise tax?' },
      { p: 'ZATCA’s September 2026 reminder states that late filing of an excise return carries a fine from a minimum of 5% to a maximum of 25% of the tax that should have been declared, and late payment carries a fine of 5% of the unpaid tax for each month or part of a month of delay. Evasion is a separate and heavier category. The fines cancellation initiative ends on 31 December 2026 and, as ZATCA states, any extension will not cover returns due after 30 June 2026; see [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]].' },
      { h2: 'What controls should an importer or producer of excise goods have?' },
      { p: 'Excise errors usually come from master data and stock, not from the return form. The controls below are the ones we test in a readiness review.' },
      { ul: [
        'A product master with excise category, sugar tier, volume per unit and the laboratory report reference, approved by someone outside sales.',
        'A change log for recipes and labels, with the date each change takes effect for excise.',
        'A monthly reconciliation of customs declarations and production releases to the excise return and the general ledger.',
        'A periodic stock count of excise goods held in suspension or in a transitional position, reconciled to the warehouse records; our [[blog/inventory-count-audit-program/|inventory count audit program]] covers the method.',
        'Separate general ledger accounts for excise paid on imports, excise on production and excise refunds, so the cost of goods and the tax are visible.',
        'Proof of export filed against each export sale, and a period-end reconciliation of exports.'
      ] },
      { p: 'Excise paid normally forms part of the cost of inventory for a business that cannot recover it, which affects margins and stock valuation. The posting logic for indirect taxes is set out in [[blog/vat-journal-entries-egypt-saudi/|VAT journal entries in Egypt and Saudi Arabia]], and the 2025 to 2026 regulatory changes are summarised in [[blog/saudi-new-laws-2025-2026-companies/|what changed for companies in 2025 and 2026]].' },
      { p: 'MFT does not act as a licensed Saudi tax adviser or prepare books inside Saudi Arabia. Our [[services/tax-solutions/|tax team]] runs excise readiness reviews of product master data, stock reconciliations and return workings, and configures Odoo so the excise category, tier and volume flow from the product to the ledger; your licensed adviser remains responsible for filings and opinions.' },
      { p: 'This article is general information as of 9 December 2026, not tax advice for a specific case. Rates, product categories and deadlines can change; confirm them on ZATCA’s excise pages before filing.' }
    ],
    faq: [
      { q: 'What is the excise tax rate in Saudi Arabia?', a: 'ZATCA lists 100% for tobacco products, energy drinks, and e-smoking devices and liquids. Sweetened drinks have been taxed per litre since 1 January 2026: SAR 0 below 5 g of sugar per 100 ml, SAR 0.79 from 5 g to 7.99 g, and SAR 1.09 at 8 g or more.' },
      { q: 'Is the Saudi sugar tax still 50%?', a: 'No, not for sweetened drinks released from 1 January 2026. The 50% of retail price was replaced by a fixed amount per litre based on sugar content per 100 ml under the amended Implementing Regulations.' },
      { q: 'Are carbonated drinks still taxed at 50% in Saudi Arabia?', a: 'KPMG reports that, under the amended regulations, carbonated drinks now fall within the sweetened beverages category. Confirm each product’s classification on ZATCA’s current excise goods list before filing.' },
      { q: 'How often are excise returns filed in Saudi Arabia?', a: 'Every two months, giving six tax periods a year. ZATCA’s 2026 calendar sets the last day of the month after each period as the deadline to file and pay.' },
      { q: 'Is there a registration threshold for excise tax?', a: 'Registration follows the activity: producing, importing, exporting or holding excise goods in a tax suspension arrangement. There is no sales threshold of the kind used for VAT, so register before the first import or release.' }
    ],
    sources: [
      { label: 'ZATCA, Goods Subject to Excise Tax', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/excise-tax.aspx' },
      { label: 'ZATCA, FAQ: goods included in the excise tax law and their rates', url: 'https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQ_057.aspx' },
      { label: 'ZATCA, Excise Tax: phases, returns and payment', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/ExciseTax.aspx' },
      { label: 'ZATCA, news: submit the excise tax return for July and August 2026', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Submit-ExciseT-Return-for-Aug-2026.aspx' },
      { label: 'KPMG Saudi Arabia, Amendments to the excise tax implementing regulations primarily impact sweetened beverages', url: 'https://kpmg.com/sa/en/insights/tax-insights/amendments-to-the-excise-tax-implementing-regulations-primarily-impact-sweetened-beverages.html' },
      { label: 'KPMG US, TaxNewsFlash: Saudi Arabia amendments to excise tax on sweetened beverages (January 2026)', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/01/tnf-saudi-arabia-updated-vat-on-deemed-suppliers-guidelines-amendments-to-excise-tax-on-sweetened-beverages.html' },
      { label: 'EY, Saudi Arabia to implement new excise tax method for sweetened beverages', url: 'https://taxnews.ey.com/news/2025-2415-saudi-arabia-to-implement-new-excise-tax-method-for-sweetened-beverages' },
      { label: 'Saudi Press Agency, GCC Financial Committee adopts sugar-based methodology for sweetened beverages tax', url: 'https://www.spa.gov.sa/en/N2417143' }
    ]
  },
  ar: {
    slug: 'saudi-excise-tax',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر عمودًا من علامات التنبيه، يصل كل منها خط إلى ضابط رقابي، والمشكلة التي حُلّت على الخط الذهبي مميزة بعلامة صح سماوية.' },
    date: '2026-12-01',
    updated: '2026-12-09',
    title: 'الضريبة الانتقائية في السعودية: السلع والنسب وشرائح السكر والإقرار كل شهرين',
    metaTitle: 'الضريبة الانتقائية في السعودية: النسب وشرائح السكر',
    dek: 'تُفرض الضريبة الانتقائية في السعودية على التبغ ومشروبات الطاقة والمشروبات المحلاة ومنتجات التدخين الإلكتروني. ومنذ {lat}1{/lat} يناير {lat}2026{/lat} تُحسب ضريبة المشروبات المحلاة لكل لتر بحسب محتوى السكر بدلًا من {lat}50%{/lat} من السعر. نعرض السلع والنسب، ومن يلزمه التسجيل، وكيف يعمل الإقرار كل شهرين، والضوابط التي يحتاجها المستورد والمنتج.',
    description: 'الضريبة الانتقائية في السعودية: السلع ونسبة {lat}100%{/lat}، وشرائح السكر للمشروبات المحلاة منذ {lat}1{/lat} يناير {lat}2026{/lat}، والتسجيل، والإقرار كل شهرين، والغرامات.',
    keywords: [
      'الضريبة الانتقائية في السعودية',
      'نسب الضريبة الانتقائية',
      'ضريبة السكر في السعودية 2026',
      'شرائح الضريبة الانتقائية على المشروبات المحلاة',
      'التسجيل في الضريبة الانتقائية',
      'موعد إقرار الضريبة الانتقائية',
      'غرامات الضريبة الانتقائية'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'نظام الضريبة الانتقائية ولائحته التنفيذية', 'الاتفاقية الموحدة للضريبة الانتقائية لدول مجلس التعاون', 'المشروبات المحلاة', 'منتجات التبغ'],
    answer: 'تُفرض الضريبة الانتقائية في السعودية بنسبة {lat}100%{/lat} على منتجات التبغ ومشروبات الطاقة وأجهزة التدخين الإلكتروني وسوائلها. ومنذ {lat}1{/lat} يناير {lat}2026{/lat} تُحسب على المشروبات المحلاة لكل لتر بحسب السكر: صفر ريال لأقل من {lat}5{/lat} غرامات لكل {lat}100{/lat} مل، و{lat}0.79{/lat} ريال من {lat}5{/lat} إلى {lat}7.99{/lat} غرامات، و{lat}1.09{/lat} ريال لـ{lat}8{/lat} غرامات فأكثر. ويقدم المنتجون والمستوردون إقرارًا عن كل فترة من شهرين.',
    takeaways: [
      'تدرج الهيئة منتجات التبغ ومشروبات الطاقة وأجهزة التدخين الإلكتروني وسوائلها بنسبة {lat}100%{/lat}.',
      'منذ {lat}1{/lat} يناير {lat}2026{/lat} حلّ محل نسبة {lat}50%{/lat} على المشروبات المحلاة مبلغ ثابت لكل لتر بحسب السكر في كل {lat}100{/lat} مل، وفق تعديلات اللائحة التنفيذية المنشورة في {lat}29{/lat} ديسمبر {lat}2025{/lat}.',
      'تذكر {lat}KPMG{/lat} أن المشروبات الغازية أصبحت ضمن فئة المشروبات المحلاة، فلم تعد فئة الـ{lat}50%{/lat} المستقلة افتراضًا صالحًا للتخطيط.',
      'يقدم المنتجون إقرارات الضريبة الانتقائية عن فترات من شهرين (ست فترات في السنة)، ويحدد تقويم الهيئة لعام {lat}2026{/lat} آخر يوم من الشهر التالي موعدًا للتقديم والسداد.',
      'تذكر الهيئة غرامة تأخر في التقديم من {lat}5%{/lat} إلى {lat}25%{/lat} من الضريبة، وغرامة تأخر في السداد {lat}5%{/lat} من الضريبة غير المسددة عن كل شهر أو جزء منه.',
      'التسعير بشرائح السكر يحوّل أي خطأ في الوصفة أو الملصق إلى خطأ ضريبي، فتصبح بيانات المنتج وتقارير المختبر ضوابط ضريبية.'
    ],
    body: [
      { p: 'الضريبة الانتقائية هي الضريبة السعودية التي لا تقابلها معظم الإدارات المالية إلا إذا كانت المنشأة تستورد أو تنتج أو تخزن قائمة محدودة من السلع. وفي هذه المنشآت كثيرًا ما تفوق قيمتها ضريبة القيمة المضافة على المنتج نفسه، وقد نقل تغيير {lat}1{/lat} يناير {lat}2026{/lat} حساب المشروبات المحلاة من السعر إلى محتوى السكر. يغطي هذا الدليل الضريبة الانتقائية في السعودية كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}: السلع والنسب، ونموذج الشرائح، والتسجيل، والإقرارات، والغرامات، والضوابط التي نفحصها.' },
      { h2: 'ما الضريبة الانتقائية في السعودية؟' },
      { p: 'الضريبة الانتقائية ضريبة غير مباشرة تُفرض على سلع محددة تُعد ضارة بالصحة أو البيئة. وتطبقها المملكة بموجب الاتفاقية الموحدة للضريبة الانتقائية لدول مجلس التعاون ونظام الضريبة الانتقائية ولائحته التنفيذية، وتديرها هيئة الزكاة والضريبة والجمارك. وبخلاف ضريبة القيمة المضافة، تُفرض مرة واحدة عند طرح السلع للاستهلاك في المملكة (عند الإنتاج أو الاستيراد)، لا في كل مرحلة من سلسلة التوريد.' },
      { h2: 'ما السلع الخاضعة للضريبة الانتقائية، وما نسبها؟' },
      { table: {
        caption: 'السلع الانتقائية ونسبها في السعودية (كما في {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['الفئة', 'النسبة', 'الأساس', 'المصدر'],
        rows: [
          ['منتجات التبغ', '{lat}100%{/lat}', 'نسبة من سعر البيع بالتجزئة', 'صفحة السلع الانتقائية لدى الهيئة'],
          ['مشروبات الطاقة', '{lat}100%{/lat}', 'نسبة من سعر البيع بالتجزئة', 'صفحة السلع الانتقائية لدى الهيئة'],
          ['أجهزة وأدوات التدخين الإلكترونية', '{lat}100%{/lat}', 'نسبة من سعر البيع بالتجزئة', 'صفحة السلع الانتقائية لدى الهيئة'],
          ['السوائل المستخدمة في أجهزة التدخين الإلكترونية', '{lat}100%{/lat}', 'نسبة من سعر البيع بالتجزئة', 'صفحة السلع الانتقائية لدى الهيئة'],
          ['مشروبات محلاة بأقل من {lat}5{/lat} غرامات سكر لكل {lat}100{/lat} مل، أو بمحليات صناعية فقط', 'صفر ريال لكل لتر', 'حجم المشروب الجاهز للشرب', '{lat}KPMG{/lat}، تعديلات اللائحة التنفيذية'],
          ['مشروبات محلاة من {lat}5{/lat} إلى {lat}7.99{/lat} غرامات لكل {lat}100{/lat} مل', '{lat}0.79{/lat} ريال لكل لتر', 'حجم المشروب الجاهز للشرب', '{lat}KPMG{/lat}، تعديلات اللائحة التنفيذية'],
          ['مشروبات محلاة بـ{lat}8{/lat} غرامات فأكثر لكل {lat}100{/lat} مل', '{lat}1.09{/lat} ريال لكل لتر', 'حجم المشروب الجاهز للشرب', '{lat}KPMG{/lat}، تعديلات اللائحة التنفيذية']
        ]
      } },
      { p: 'ما زالت أدلة قديمة تذكر المشروبات الغازية بنسبة {lat}50%{/lat} والمشروبات المحلاة بنسبة {lat}50%{/lat}. وهذا لم يعد صحيحًا للمشروبات المحلاة في الفترات التي تبدأ من {lat}1{/lat} يناير {lat}2026{/lat}، وتذكر {lat}KPMG{/lat} أن المشروبات الغازية أصبحت ضمن فئة المشروبات المحلاة. فتحقق من تصنيف كل منتج، ومنه المشروبات الفوارة غير المحلاة، من قائمة السلع الانتقائية الحالية لدى الهيئة قبل تقديم الإقرار.' },
      { h2: 'كيف تعمل ضريبة السكر على المشروبات المحلاة منذ 2026؟' },
      { p: 'ضريبة السكر في السعودية هي المبلغ الانتقائي لكل لتر على المشروبات المحلاة الذي بدأ في {lat}1{/lat} يناير {lat}2026{/lat}. فقد أقرت لجنة التعاون المالي والاقتصادي لدول المجلس الانتقال إلى منهجية قائمة على السكر، ونُشرت تعديلات اللائحة التنفيذية لنظام الضريبة الانتقائية في الجريدة الرسمية في {lat}29{/lat} ديسمبر {lat}2025{/lat} وسرت من {lat}1{/lat} يناير {lat}2026{/lat}، بحسب {lat}KPMG{/lat}. والمبلغ ثابت لكل لتر تحدده الشريحة التي يقع فيها المشروب، مقيسًا بإجمالي السكر في كل {lat}100{/lat} مل من المشروب الجاهز للشرب.' },
      { ul: [
        'الشريحة الأولى: مشروبات خالية من السكر محلاة بمحليات صناعية فقط، صفر ريال لكل لتر.',
        'الشريحة الثانية: منخفضة السكر، أقل من {lat}5{/lat} غرامات لكل {lat}100{/lat} مل، صفر ريال لكل لتر.',
        'الشريحة الثالثة: متوسطة السكر، من {lat}5{/lat} إلى {lat}7.99{/lat} غرامات لكل {lat}100{/lat} مل، {lat}0.79{/lat} ريال لكل لتر.',
        'الشريحة الرابعة: مرتفعة السكر، {lat}8{/lat} غرامات فأكثر لكل {lat}100{/lat} مل، {lat}1.09{/lat} ريال لكل لتر.'
      ] },
      { p: 'ولأن المبلغ لكل لتر لا نسبة من السعر، فقد يحمل المشروب الرخيص مرتفع السكر الآن ضريبة أعلى نسبةً إلى سعره من مشروب فاخر منخفض السكر. ويترتب على ذلك ثلاثة آثار عملية:' },
      { ol: [
        'يصبح الحجم حقلًا ضريبيًا. فبطاقة المنتج في نظام تخطيط الموارد تحتاج إلى الحجم لكل وحدة وشريحة السكر، وسطر الضريبة الانتقائية في قيد الاستيراد أو الإنتاج حساب من هذين الحقلين.',
        'الأدلة مهمة. تذكر نشرات مهنية التزامات جديدة بتسجيل السلع الانتقائية قبل طرحها للاستهلاك والاحتفاظ بمستندات مؤيدة، منها تقارير مختبر عن محتوى السكر. احتفظ بالتقرير لكل منتج ولكل نسخة من الوصفة.',
        'تغيير الوصفة حدث ضريبي. فإعادة التركيب التي تنقل المشروب عبر حد {lat}5{/lat} أو {lat}8{/lat} غرامات تغير ضريبته من تاريخ طرحه؛ فحدّث بيانات المنتج والتسجيل في اليوم نفسه.'
      ] },
      { p: 'وتذكر {lat}KPMG{/lat} أيضًا حكمًا جديدًا يجيز استرداد الضريبة الانتقائية المسددة بالزيادة إذا خفضت تعديلات لاحقة الضريبة المستحقة، وفق شروط. فإن خضع منتج لشريحة أعلى ثم أيدت أدلة لاحقة شريحة أدنى، فاقرأ هذا الحكم قبل أن تفترض أن المبلغ ضاع.' },
      { h2: 'من يلزمه التسجيل في الضريبة الانتقائية لدى الهيئة؟' },
      { p: 'يرتبط التسجيل في الضريبة الانتقائية بالنشاط لا بحد للمبيعات كما في ضريبة القيمة المضافة. وتصف صفحة الضريبة الانتقائية لدى الهيئة النظام بأنه يسري على المنتجين والمستوردين والمصدّرين وحائزي السلع الانتقائية في وضع التعليق الضريبي (كالمستودع الضريبي المرخص) وحائزي السلع الانتقائية في المرحلة الانتقالية. فالمنشأة التي تستورد ولو شحنة صغيرة من سلع انتقائية عليها أن تتوقع التسجيل قبل الإفراج الجمركي.' },
      { table: {
        caption: 'أدوار الضريبة الانتقائية ومتى تستحق (وفق ما تنشره الهيئة)',
        head: ['الدور', 'متى تستحق الضريبة', 'ما يجب الاحتفاظ به'],
        rows: [
          ['منتج داخل المملكة', 'عند طرح السلع للاستهلاك من الإنتاج', 'سجلات الإنتاج والطرح، وحركة المخزون، وتسجيل المنتجات'],
          ['مستورد', 'عند الاستيراد، ما لم تدخل السلع وضع تعليق ضريبي', 'البيانات الجمركية، وتسجيل المنتجات، وأدلة السكر للمشروبات'],
          ['أمين مستودع ضريبي (تعليق ضريبي)', 'عند خروج السلع من المستودع للاستهلاك', 'سجلات مخزون المستودع، والترخيص، ومستندات الحركة'],
          ['مصدّر', 'تُسوّى حسب كل بيان جمركي مع مطابقة في نهاية كل فترة من شهرين، كما تصف صفحة الضريبة الانتقائية لدى الهيئة', 'بيانات التصدير الجمركية، وإثبات التصدير، ومطابقة نهاية الفترة']
        ]
      } },
      { h2: 'متى يستحق إقرار الضريبة الانتقائية في السعودية؟' },
      { p: 'تُقدم إقرارات الضريبة الانتقائية عن فترات ضريبية مدة كل منها شهران، فتتكون السنة من ست فترات. وتنص صفحة الضريبة الانتقائية لدى الهيئة على أن المنتجين يقدمون إقرارًا كل شهرين. وتحدد إشعارات تقويم الهيئة لعام {lat}2026{/lat} آخر يوم من الشهر التالي للفترة موعدًا للتقديم والسداد؛ فمثلًا كان {lat}30{/lat} سبتمبر {lat}2026{/lat} آخر موعد لتقديم وسداد الضريبة الانتقائية عن يوليو وأغسطس {lat}2026{/lat}. وتذكر أسئلة شائعة قديمة لدى الهيئة قاعدة خمسة عشر يومًا، فاعتمد على التقويم والبوابة الحاليين لا على الأدلة القديمة.' },
      { table: {
        caption: 'فترات الضريبة الانتقائية ومواعيدها في السنة الميلادية (بناءً على إشعارات تقويم الهيئة لعام {lat}2026{/lat})',
        head: ['الفترة', 'آخر يوم للتقديم والسداد'],
        rows: [
          ['يناير وفبراير', '{lat}31{/lat} مارس'],
          ['مارس وأبريل', '{lat}31{/lat} مايو'],
          ['مايو ويونيو', '{lat}31{/lat} يوليو'],
          ['يوليو وأغسطس', '{lat}30{/lat} سبتمبر'],
          ['سبتمبر وأكتوبر', '{lat}30{/lat} نوفمبر'],
          ['نوفمبر وديسمبر', '{lat}31{/lat} يناير من السنة التالية']
        ]
      } },
      { p: 'وتُسدد الضريبة الانتقائية على الواردات عادة في الجمارك ضمن إجراءات الإفراج. ثم يطابق الإقرار ما استُورد وأُنتج وطُرح وصُدّر وما بقي في التعليق خلال الفترة. أضف المواعيد الستة إلى تقويم الامتثال بجانب ضريبة القيمة المضافة؛ و[[tools/tax-calendar-2027/|تقويم الضرائب {lat}2027{/lat}]] نقطة بداية.' },
      { h2: 'ما غرامات الضريبة الانتقائية؟' },
      { p: 'يذكر تذكير الهيئة في سبتمبر {lat}2026{/lat} أن التأخر في تقديم إقرار الضريبة الانتقائية تترتب عليه غرامة لا تقل عن {lat}5%{/lat} ولا تزيد على {lat}25%{/lat} من الضريبة الواجب الإقرار بها، وأن التأخر في السداد تترتب عليه غرامة {lat}5%{/lat} من الضريبة غير المسددة عن كل شهر أو جزء منه. أما التهرب ففئة مستقلة وأشد. وتنتهي مبادرة إلغاء الغرامات في {lat}31{/lat} ديسمبر {lat}2026{/lat}، وتذكر الهيئة أن أي تمديد لن يشمل الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}؛ راجع [[blog/saudi-zatca-penalties-audit-readiness/|غرامات الهيئة والاستعداد للفحص]].' },
      { h2: 'ما الضوابط التي يحتاجها مستورد أو منتج السلع الانتقائية؟' },
      { p: 'أخطاء الضريبة الانتقائية تنشأ عادة من بيانات المنتجات والمخزون، لا من نموذج الإقرار. وهذه الضوابط التي نختبرها في مراجعة الجاهزية.' },
      { ul: [
        'بطاقة منتج تتضمن الفئة الانتقائية وشريحة السكر والحجم لكل وحدة ومرجع تقرير المختبر، يعتمدها شخص من خارج المبيعات.',
        'سجل تغييرات للوصفات والملصقات، بتاريخ سريان كل تغيير على الضريبة الانتقائية.',
        'مطابقة شهرية للبيانات الجمركية وطرح الإنتاج مع إقرار الضريبة الانتقائية والدفتر العام.',
        'جرد دوري للسلع الانتقائية في التعليق الضريبي أو المرحلة الانتقالية، مطابق لسجلات المستودع؛ ويشرح [[blog/inventory-count-audit-program/|برنامج تدقيق جرد المخزون]] الطريقة.',
        'حسابات مستقلة في الدفتر العام للضريبة الانتقائية المسددة على الواردات وعلى الإنتاج والمستردة، لتظهر تكلفة البضاعة والضريبة بوضوح.',
        'إثبات تصدير مقابل كل عملية بيع للخارج، ومطابقة للصادرات في نهاية الفترة.'
      ] },
      { p: 'وتدخل الضريبة الانتقائية المسددة عادةً في تكلفة المخزون لدى المنشأة التي لا تستردها، فتؤثر في الهوامش وتقييم المخزون. ومنطق قيود الضرائب غير المباشرة مشروح في [[blog/vat-journal-entries-egypt-saudi/|قيود ضريبة القيمة المضافة في مصر والسعودية]]، وتغييرات {lat}2025{/lat} و{lat}2026{/lat} ملخصة في [[blog/saudi-new-laws-2025-2026-companies/|ما الذي تغير على الشركات في {lat}2025{/lat} و{lat}2026{/lat}]].' },
      { p: 'لا تعمل {lat}MFT{/lat} مستشارًا ضريبيًا مرخصًا في السعودية ولا تمسك الدفاتر داخل المملكة. يجري [[services/tax-solutions/|فريق الحلول الضريبية لدينا]] مراجعات جاهزية للضريبة الانتقائية تشمل بيانات المنتجات ومطابقات المخزون وأوراق عمل الإقرار، ويهيئ {lat}Odoo{/lat} لتنتقل الفئة الانتقائية والشريحة والحجم من المنتج إلى الدفتر؛ ويبقى مستشارك المرخص مسؤولًا عن التقديم والرأي.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية لحالة بعينها. النسب وفئات المنتجات والمواعيد قد تتغير؛ فتحقق منها في صفحات الضريبة الانتقائية لدى الهيئة قبل التقديم.' }
    ],
    faq: [
      { q: 'كم نسبة الضريبة الانتقائية في السعودية؟', a: 'تدرج الهيئة {lat}100%{/lat} لمنتجات التبغ ومشروبات الطاقة وأجهزة التدخين الإلكتروني وسوائلها. أما المشروبات المحلاة فتُحسب لكل لتر منذ {lat}1{/lat} يناير {lat}2026{/lat}: صفر ريال لأقل من {lat}5{/lat} غرامات سكر لكل {lat}100{/lat} مل، و{lat}0.79{/lat} ريال من {lat}5{/lat} إلى {lat}7.99{/lat} غرامات، و{lat}1.09{/lat} ريال لـ{lat}8{/lat} غرامات فأكثر.' },
      { q: 'هل ما زالت ضريبة المشروبات المحلاة {lat}50%{/lat}؟', a: 'لا، ليس للمشروبات المحلاة المطروحة من {lat}1{/lat} يناير {lat}2026{/lat}. فقد حل محل نسبة {lat}50%{/lat} من سعر التجزئة مبلغ ثابت لكل لتر بحسب محتوى السكر في كل {lat}100{/lat} مل وفق تعديلات اللائحة التنفيذية.' },
      { q: 'هل تخضع المشروبات الغازية لنسبة {lat}50%{/lat} في السعودية؟', a: 'تذكر {lat}KPMG{/lat} أن المشروبات الغازية أصبحت وفق اللائحة المعدلة ضمن فئة المشروبات المحلاة. فتحقق من تصنيف كل منتج في قائمة السلع الانتقائية الحالية لدى الهيئة قبل التقديم.' },
      { q: 'كل كم يُقدم إقرار الضريبة الانتقائية؟', a: 'كل شهرين، أي ست فترات ضريبية في السنة. ويحدد تقويم الهيئة لعام {lat}2026{/lat} آخر يوم من الشهر التالي لكل فترة موعدًا للتقديم والسداد.' },
      { q: 'هل يوجد حد للتسجيل في الضريبة الانتقائية؟', a: 'التسجيل مرتبط بالنشاط: إنتاج السلع الانتقائية أو استيرادها أو تصديرها أو حيازتها في وضع التعليق الضريبي. ولا يوجد حد مبيعات كالذي في ضريبة القيمة المضافة، فسجّل قبل أول استيراد أو طرح.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، السلع الخاضعة للضريبة الانتقائية', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/excise-tax.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، سؤال شائع: السلع المشمولة بنظام الضريبة الانتقائية ونسبها', url: 'https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQ_057.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الضريبة الانتقائية: المراحل والإقرارات والسداد', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/ExciseTax.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: تقديم إقرار الضريبة الانتقائية عن يوليو وأغسطس {lat}2026{/lat}', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Submit-ExciseT-Return-for-Aug-2026.aspx' },
      { label: '{lat}KPMG{/lat} السعودية، {lat}Amendments to the excise tax implementing regulations primarily impact sweetened beverages{/lat}', url: 'https://kpmg.com/sa/en/insights/tax-insights/amendments-to-the-excise-tax-implementing-regulations-primarily-impact-sweetened-beverages.html' },
      { label: '{lat}KPMG US{/lat}، {lat}TaxNewsFlash{/lat}: تعديلات الضريبة الانتقائية على المشروبات المحلاة في السعودية (يناير {lat}2026{/lat})', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/01/tnf-saudi-arabia-updated-vat-on-deemed-suppliers-guidelines-amendments-to-excise-tax-on-sweetened-beverages.html' },
      { label: '{lat}EY{/lat}، {lat}Saudi Arabia to implement new excise tax method for sweetened beverages{/lat}', url: 'https://taxnews.ey.com/news/2025-2415-saudi-arabia-to-implement-new-excise-tax-method-for-sweetened-beverages' },
      { label: 'وكالة الأنباء السعودية، لجنة التعاون المالي والاقتصادي تعتمد منهجية السكر لضريبة المشروبات المحلاة', url: 'https://www.spa.gov.sa/en/N2417143' }
    ]
  }
};
