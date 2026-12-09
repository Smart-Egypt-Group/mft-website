// 63. Financial KPIs for business owners: the 12 to track every month and how to compute each one from Odoo or the general ledger
module.exports = {
  en: {
    slug: 'financial-kpis-for-business-owners',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a portfolio matrix of use cases drawn as circles of different sizes, the one chosen first highlighted in cyan.' },
    date: '2026-01-19',
    updated: '2026-12-09',
    title: 'Financial KPIs for business owners: the 12 to track and how to calculate them from your books',
    metaTitle: 'Financial KPIs for Business Owners: 12 to Track',
    dek: 'Most owners get either one profit number or a dashboard of forty charts. Neither helps. Here are the twelve financial KPIs we put in front of owners in Egypt and Saudi Arabia, the formula for each, and where each number comes from in Odoo or the general ledger.',
    description: 'The 12 financial KPIs every business owner should track monthly: formulas, where to find each figure in Odoo or the ledger, and how to read the results.',
    keywords: [
      'financial KPIs',
      'financial KPIs for small business',
      'key performance indicators for business owners',
      'how to calculate financial KPIs',
      'cash conversion cycle',
      'KPI dashboard in Odoo',
      'days sales outstanding formula'
    ],
    about: ['Financial key performance indicators', 'Financial ratio analysis', 'Working capital management', 'Odoo Accounting reporting', 'Management reporting'],
    answer: 'Financial KPIs are the few numbers that tell an owner whether the business is growing, profitable, liquid and safely financed. Track twelve each month: revenue growth, gross margin, operating margin, net margin, operating cash flow, cash runway, current ratio, receivable days, inventory days, payable days, the cash conversion cycle and debt service cover. Compute them from a closed ledger, always against budget and last year.',
    takeaways: [
      'Twelve KPIs are enough for an owner: four on growth and profit, two on cash, five on working capital and liquidity, one on debt.',
      'Every KPI is only as good as the month-end close behind it; a KPI computed from an unreconciled ledger is a guess with decimals.',
      'Read each KPI against a comparison: the budget, the same month last year and the trend over twelve months, as CFA Institute’s ratio guidance stresses.',
      'Profit and cash can move in opposite directions; receivable days, inventory days and payable days explain the gap.',
      'In Odoo, almost every figure comes from four standard reports: Profit and Loss, Balance Sheet, aged receivables and aged payables, plus analytic accounts for branches or product lines.'
    ],
    body: [
      { p: 'Ask ten owners in Cairo or Riyadh how the business did last month and most will answer with sales, or with the cash balance in the bank. Both matter, and neither is enough. Sales can rise while margin falls; the bank balance can look healthy because suppliers have not been paid yet. A short, stable set of financial KPIs fixes this, provided each one is defined once, computed the same way every month and read against a comparison.' },
      { p: 'This guide gives the twelve financial KPIs we use with owners and finance managers, the formula for each, and the exact place in Odoo or the general ledger where each input lives. It is written for management use, not for statutory reporting. If you want the full analytic method behind the ratios, read our companion guide to [[blog/financial-ratio-analysis/|financial ratio analysis from the trial balance]].' },
      { h2: 'What are financial KPIs, and how are they different from ratios?' },
      { p: 'A financial KPI (key performance indicator) is a measure the owner has chosen to steer the business by, with a target and an owner. A ratio is a calculation. Every financial KPI is built from ratios or amounts, but not every ratio deserves to be a KPI. CFA Institute’s reading on financial analysis techniques groups ratios into activity, liquidity, solvency and profitability measures, and notes that a ratio means little without a basis for comparison, either over time or against peers. A KPI adds the decision: what number is acceptable, who is accountable, and what happens when it moves.' },
      { h2: 'Which 12 financial KPIs should a business owner track?' },
      { p: 'The table lists the twelve, grouped by the question each one answers. The formulas follow standard textbook definitions used by CFA Institute and ACCA; where a company uses a variant (for example, average rather than closing balances), it should say so in the report and keep it consistent.' },
      { table: {
        caption: 'Twelve financial KPIs for business owners: formula and source in the books',
        head: ['#', 'KPI', 'Formula', 'Where the inputs come from'],
        rows: [
          ['1', 'Revenue growth', '(Revenue this period minus revenue same period last year) divided by revenue same period last year', 'Profit and Loss, comparison column for the prior year'],
          ['2', 'Gross margin', 'Gross profit divided by revenue', 'Profit and Loss: revenue and cost of sales accounts'],
          ['3', 'Operating margin', 'Operating profit divided by revenue', 'Profit and Loss, before finance costs, tax and zakat'],
          ['4', 'Net margin', 'Net profit divided by revenue', 'Profit and Loss, bottom line'],
          ['5', 'Operating cash flow', 'Cash generated by operations in the period', 'Cash flow statement, or bank journals classified by activity'],
          ['6', 'Cash runway', 'Available cash divided by average monthly net cash outflow', 'Bank and cash balances; outflow from the cash forecast'],
          ['7', 'Current ratio', 'Current assets divided by current liabilities', 'Balance Sheet'],
          ['8', 'Receivable days (DSO)', 'Trade receivables divided by credit sales, times days in the period', 'Aged receivables report and Profit and Loss'],
          ['9', 'Inventory days (DIO)', 'Inventory divided by cost of sales, times days in the period', 'Balance Sheet stock accounts and cost of sales'],
          ['10', 'Payable days (DPO)', 'Trade payables divided by purchases or cost of sales, times days in the period', 'Aged payables report and Profit and Loss'],
          ['11', 'Cash conversion cycle', 'Receivable days plus inventory days minus payable days', 'Computed from KPIs 8 to 10'],
          ['12', 'Debt service cover', 'Cash available for debt service divided by principal and interest due in the period', 'Cash flow, loan schedules and finance cost accounts']
        ]
      } },
      { p: 'Service companies with no stock drop inventory days and read the cash conversion cycle as receivable days minus payable days. Companies without debt replace debt service cover with a simple leverage measure, such as total borrowings divided by equity, so the slot is still used to watch financial risk.' },
      { h2: 'How do you calculate each KPI from Odoo or the general ledger?' },
      { p: 'The rule is simple: compute from a closed and reconciled period, from standard reports, with the same accounts every month. In Odoo the main sources are the Profit and Loss and Balance Sheet reports, the aged receivable and aged payable reports, and the analytic reports when you need the KPIs by branch, project or product line. Odoo’s documentation describes analytic accounting as the way to track costs and revenues by project, department or service, which is what makes a KPI by branch possible without duplicating accounts.' },
      { ol: [
        'Fix the account mapping once. Decide which accounts are revenue, cost of sales, operating expenses, finance costs, trade receivables, trade payables and inventory. A clean chart of accounts makes this a one-time task; see [[blog/odoo-chart-of-accounts-egypt-saudi/|the chart of accounts in Odoo for Egypt and Saudi Arabia]].',
        'Close the month first. Bank reconciliations, accruals, stock valuation and cut-off must be done before a KPI is computed; our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]] lists the steps.',
        'Export the Profit and Loss and Balance Sheet with comparison columns (budget, prior month, same month last year).',
        'Split revenue into credit and cash sales if both exist, because receivable days should use credit sales only.',
        'Use the aged receivable and aged payable reports to check that the ledger balances match the sub-ledgers before you compute the day counts.',
        'Compute the KPIs in one controlled sheet or a dashboard that reads from Odoo, with the formula written next to each number.',
        'Store the result each month so the twelve-month trend builds automatically.'
      ] },
      { h2: 'How should an owner read profit KPIs against cash KPIs?' },
      { p: 'The most common surprise for owners is a profitable month with less cash at the end of it. The working capital KPIs explain why. If receivable days rise from 45 to 60, a quarter more of each month’s sales is sitting with customers. If inventory days rise, cash is sitting in the warehouse. If payable days fall, the company is paying suppliers faster. ACCA’s working capital article defines the cash operating cycle as inventory days plus receivable days minus payable days, and notes that the longer the cycle, the more resources are tied up in working capital. Our guide to [[blog/working-capital-cash-conversion-cycle/|the cash conversion cycle]] shows how to shorten it.' },
      { p: 'Read the KPIs in pairs rather than one by one:' },
      { ul: [
        'Revenue growth with gross margin: growth bought with discounts shows as rising revenue and falling margin.',
        'Net margin with operating cash flow: profit without cash points to working capital, not to performance.',
        'Receivable days with the aged receivables report: an average can hide one large overdue customer; see our guide to [[blog/academy-aging-analysis/|ageing analysis]].',
        'Current ratio with cash runway: a comfortable current ratio built on slow receivables and old stock does not pay salaries.',
        'Debt service cover with the cash forecast: cover is a backward-looking number; the [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]] shows whether next quarter’s instalments are covered.'
      ] },
      { h2: 'What is a good value for each financial KPI?' },
      { p: 'There is no universal good value, and we do not publish benchmarks we cannot source. A gross margin that is healthy for a distributor would be alarming for a software company; receivable days that are normal for government contractors would be dangerous for a retailer. Set targets from three references: your own history, your budget, and, where reliable data exist, published figures for comparable companies. CFA Institute’s reading makes the same point: industry context determines which ratios matter and what level is normal.' },
      { p: 'Instead of a single target, many owners find a range more useful: a green band, an amber band that needs explanation, and a red band that triggers action. Bands also reduce false alarms from normal seasonality, such as Ramadan, summer or year-end peaks.' },
      { h2: 'How do you build a KPI dashboard in Odoo?' },
      { p: 'You do not need a separate business intelligence tool to start. Odoo’s accounting documentation lists management reports, including an executive summary, budget reports and analytic reports, and its budget feature compares actual results with the budget by account or analytic account. A practical first dashboard has one page: the twelve KPIs for the month, the same month last year, the budget, and a twelve-month sparkline for each.' },
      { ul: [
        'Use analytic plans for branches, projects or product lines so KPIs can be filtered without extra accounts.',
        'Enter the annual budget in Odoo so each KPI shows its variance; our guide on [[blog/how-to-prepare-annual-budget/|how to prepare an annual budget]] covers the build.',
        'Lock the period after closing so the KPIs do not change after they are reported.',
        'Keep a short definitions sheet: formula, accounts used, data owner, and the date the definition last changed.'
      ] },
      { quote: 'A KPI that changes after it was reported is not a KPI. Close, lock, then compute.' },
      { h2: 'Which KPI mistakes do we see most often?' },
      { ul: [
        'Computing receivable days on total sales, including cash sales, which makes collection look faster than it is.',
        'Mixing VAT-inclusive receivables with VAT-exclusive revenue in the same ratio. Use consistent bases, or adjust one side.',
        'Changing the account mapping mid-year without restating prior months.',
        'Reporting KPIs before stock valuation and accruals are posted, then explaining the swing next month.',
        'Tracking too many measures. Forty charts get looked at once; twelve numbers get discussed every month.'
      ] },
      { p: 'If the numbers behind your KPIs are themselves doubtful, fix that first: [[blog/signs-company-accounts-unreliable/|signs your company accounts are unreliable]] lists the warning signs.' },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/business-analysis/|business analysis team]] defines the KPI set with the owner, maps each KPI to the chart of accounts, and builds the monthly dashboard in Odoo or in a controlled workbook. Our [[services/financial-consulting/|financial consulting team]] then reviews the results with management each month. We work from your books and your data; we do not sign audit opinions. The monthly pack that carries these KPIs is described in [[blog/monthly-management-report/|the monthly management report]].' },
      { p: 'This article is general information as of 9 December 2026, not advice for a specific company. Formulas follow standard professional definitions; confirm any lender or covenant definition in your facility agreement, because banks often define ratios such as debt service cover in their own terms.' }
    ],
    faq: [
      { q: 'What are the most important financial KPIs for a small business?', a: 'For most small and mid-sized companies: revenue growth, gross margin, net margin, operating cash flow, cash runway, receivable days and the current ratio. Add inventory and payable days if you hold stock or buy on credit, and debt service cover if you have loans.' },
      { q: 'How often should financial KPIs be reviewed?', a: 'Monthly, after the books are closed, is the right rhythm for the full set. Cash and receivables can be watched weekly through a cash forecast and an ageing report, but monthly KPIs should come from a closed, reconciled period.' },
      { q: 'What is the difference between a KPI and a metric?', a: 'A metric is any measurement. A KPI is a metric the business has chosen as critical to its goals, with a target, an accountable person and an agreed response when it moves out of range.' },
      { q: 'Can Odoo calculate financial KPIs automatically?', a: 'Odoo produces the underlying reports, budgets and analytic breakdowns. Some KPIs, such as margins, read straight from the Profit and Loss; others, such as the cash conversion cycle, need a simple calculation layer on top, in a dashboard or a controlled spreadsheet.' },
      { q: 'How do I calculate days sales outstanding?', a: 'Divide trade receivables at period end by credit sales for the period, then multiply by the number of days in the period. Use credit sales only, and compare receivables and sales on the same VAT basis.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Financial Analysis Techniques (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques' },
      { label: 'CFA Institute, Refresher reading: Analyzing Statements of Cash Flows II (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-statements-of-cash-flows-ii' },
      { label: 'ACCA, Technical article: Working capital management', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html' },
      { label: 'ACCA, Technical article: Ratio analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f2/technical-articles/ratio-analysis.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Accounting and Invoicing (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting.html' }
    ]
  },
  ar: {
    slug: 'financial-kpis-for-business-owners',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مصفوفة لحالات الاستخدام مرسومة كدوائر بأحجام مختلفة، والحالة المختارة أولًا مُبرزة باللون السماوي.' },
    date: '2026-01-19',
    updated: '2026-12-09',
    title: 'مؤشرات الأداء المالي لأصحاب الشركات: {lat}12{/lat} مؤشرًا وكيف تحسبها من دفاترك',
    metaTitle: 'مؤشرات الأداء المالي لأصحاب الشركات: {lat}12{/lat} مؤشرًا',
    dek: 'يحصل معظم أصحاب الشركات إما على رقم ربح واحد أو على لوحة من أربعين رسمًا بيانيًا، ولا يفيد أي منهما. إليك مؤشرات الأداء المالي الاثني عشر التي نعرضها على أصحاب الشركات في مصر والسعودية، ومعادلة كل مؤشر، ومصدر كل رقم في أودو أو في الدفتر العام.',
    description: 'مؤشرات الأداء المالي الاثنا عشر التي يحتاجها صاحب الشركة شهريًا: معادلة كل مؤشر، ومصدر أرقامه في أودو أو الدفتر العام، وكيف تقرأ النتائج.',
    keywords: [
      'مؤشرات الأداء المالي',
      'مؤشرات الأداء الرئيسية KPI المالية',
      'مؤشرات الأداء المالي للشركات الصغيرة',
      'كيفية حساب مؤشرات الأداء المالي',
      'دورة التحويل النقدي',
      'متوسط فترة التحصيل',
      'لوحة مؤشرات الأداء في أودو'
    ],
    about: ['مؤشرات الأداء المالي الرئيسية', 'تحليل النسب المالية', 'إدارة رأس المال العامل', 'تقارير المحاسبة في {lat}Odoo{/lat}', 'التقارير الإدارية'],
    answer: 'مؤشرات الأداء المالي هي الأرقام القليلة التي تخبر صاحب الشركة هل تنمو المنشأة وتربح وتملك سيولة كافية وتمويلًا آمنًا. تابع اثني عشر مؤشرًا كل شهر: نمو الإيرادات، وهامش الربح الإجمالي، وهامش الربح التشغيلي، وهامش صافي الربح، والتدفق النقدي التشغيلي، ومدة كفاية النقدية، ونسبة التداول، وأيام التحصيل، وأيام المخزون، وأيام السداد، ودورة التحويل النقدي، وتغطية خدمة الدين. احسبها من دفاتر مقفلة، ودائمًا مقارنة بالموازنة والعام السابق.',
    takeaways: [
      'يكفي صاحب الشركة اثنا عشر مؤشرًا: أربعة للنمو والربح، واثنان للنقدية، وخمسة لرأس المال العامل والسيولة، وواحد للدين.',
      'قيمة أي مؤشر من قيمة الإقفال الشهري الذي يسبقه؛ فالمؤشر المحسوب من دفاتر غير مطابقة تخمين بكسور عشرية.',
      'اقرأ كل مؤشر مقابل أساس مقارنة: الموازنة، والشهر نفسه من العام السابق، واتجاه اثني عشر شهرًا، كما تؤكد إرشادات معهد {lat}CFA{/lat} في تحليل النسب.',
      'قد يتحرك الربح والنقدية في اتجاهين متعاكسين؛ وأيام التحصيل والمخزون والسداد هي التي تفسر الفجوة.',
      'في أودو يأتي كل رقم تقريبًا من أربعة تقارير قياسية: قائمة الدخل، والمركز المالي، وأعمار الذمم المدينة، وأعمار الذمم الدائنة، إضافة إلى الحسابات التحليلية للفروع أو خطوط المنتجات.'
    ],
    body: [
      { p: 'اسأل عشرة من أصحاب الشركات في القاهرة أو الرياض عن أداء الشهر الماضي، وسيجيب أغلبهم بالمبيعات أو برصيد البنك. كلاهما مهم، ولا يكفي أي منهما. فقد ترتفع المبيعات وينخفض الهامش، وقد يبدو رصيد البنك مريحًا لأن الموردين لم يُسدَّد لهم بعد. والحل مجموعة قصيرة وثابتة من مؤشرات الأداء المالي، بشرط أن يُعرَّف كل مؤشر مرة واحدة، ويُحسب بالطريقة نفسها كل شهر، ويُقرأ مقابل أساس مقارنة.' },
      { p: 'يعرض هذا الدليل مؤشرات الأداء المالي الاثني عشر التي نستخدمها مع أصحاب الشركات والمديرين الماليين، ومعادلة كل منها، والموضع الدقيق لكل مُدخل في أودو أو في الدفتر العام. وهو مكتوب للاستخدام الإداري لا للتقارير النظامية. وإن أردت المنهج التحليلي الكامل وراء النسب فاقرأ الدليل المرافق عن [[blog/financial-ratio-analysis/|تحليل النسب المالية من ميزان المراجعة]].' },
      { h2: 'ما مؤشرات الأداء المالي، وبماذا تختلف عن النسب المالية؟' },
      { p: 'مؤشر الأداء المالي الرئيسي {lat}(KPI){/lat} مقياس اختاره صاحب الشركة لتوجيه النشاط به، وله مستهدف ومسؤول. أما النسبة فعملية حسابية. كل مؤشر أداء مالي مبني على نسب أو مبالغ، لكن ليست كل نسبة جديرة بأن تصبح مؤشرًا. ويقسّم معهد {lat}CFA{/lat} في قراءته عن أساليب التحليل المالي النسب إلى نسب النشاط والسيولة والملاءة والربحية، ويشير إلى أن النسبة لا معنى لها دون أساس للمقارنة، عبر الزمن أو مع شركات مماثلة. والمؤشر يضيف القرار: ما الرقم المقبول، ومن المسؤول، وماذا يحدث إذا تحرك.' },
      { h2: 'ما مؤشرات الأداء المالي الاثنا عشر التي يتابعها صاحب الشركة؟' },
      { p: 'يعرض الجدول المؤشرات الاثني عشر مجمعة حسب السؤال الذي يجيب عنه كل منها. والمعادلات تتبع التعريفات القياسية لدى معهد {lat}CFA{/lat} وجمعية {lat}ACCA{/lat}؛ وإذا استخدمت الشركة صيغة بديلة (كمتوسط الأرصدة بدلًا من رصيد آخر المدة) فلتذكر ذلك في التقرير وتلتزم به.' },
      { table: {
        caption: 'اثنا عشر مؤشرًا للأداء المالي لأصحاب الشركات: المعادلة ومصدرها في الدفاتر',
        head: ['#', 'المؤشر', 'المعادلة', 'مصدر المدخلات'],
        rows: [
          ['{lat}1{/lat}', 'نمو الإيرادات', '(إيرادات الفترة ناقص إيرادات الفترة نفسها من العام السابق) مقسومة على إيرادات الفترة نفسها من العام السابق', 'قائمة الدخل مع عمود مقارنة بالعام السابق'],
          ['{lat}2{/lat}', 'هامش الربح الإجمالي', 'مجمل الربح مقسومًا على الإيرادات', 'قائمة الدخل: حسابات الإيرادات وتكلفة المبيعات'],
          ['{lat}3{/lat}', 'هامش الربح التشغيلي', 'الربح التشغيلي مقسومًا على الإيرادات', 'قائمة الدخل قبل تكاليف التمويل والضريبة والزكاة'],
          ['{lat}4{/lat}', 'هامش صافي الربح', 'صافي الربح مقسومًا على الإيرادات', 'قائمة الدخل، السطر الأخير'],
          ['{lat}5{/lat}', 'التدفق النقدي التشغيلي', 'النقد المتولد من العمليات خلال الفترة', 'قائمة التدفقات النقدية، أو يوميات البنك مصنفة حسب النشاط'],
          ['{lat}6{/lat}', 'مدة كفاية النقدية', 'النقدية المتاحة مقسومة على متوسط صافي التدفق الخارج الشهري', 'أرصدة البنوك والصناديق، والتدفق الخارج من توقع النقدية'],
          ['{lat}7{/lat}', 'نسبة التداول', 'الأصول المتداولة مقسومة على الخصوم المتداولة', 'قائمة المركز المالي'],
          ['{lat}8{/lat}', 'أيام التحصيل {lat}(DSO){/lat}', 'الذمم المدينة التجارية مقسومة على المبيعات الآجلة، مضروبة في عدد أيام الفترة', 'تقرير أعمار الذمم المدينة وقائمة الدخل'],
          ['{lat}9{/lat}', 'أيام المخزون {lat}(DIO){/lat}', 'المخزون مقسومًا على تكلفة المبيعات، مضروبًا في عدد أيام الفترة', 'حسابات المخزون في المركز المالي وتكلفة المبيعات'],
          ['{lat}10{/lat}', 'أيام السداد {lat}(DPO){/lat}', 'الذمم الدائنة التجارية مقسومة على المشتريات أو تكلفة المبيعات، مضروبة في عدد أيام الفترة', 'تقرير أعمار الذمم الدائنة وقائمة الدخل'],
          ['{lat}11{/lat}', 'دورة التحويل النقدي', 'أيام التحصيل زائد أيام المخزون ناقص أيام السداد', 'محسوبة من المؤشرات {lat}8{/lat} إلى {lat}10{/lat}'],
          ['{lat}12{/lat}', 'تغطية خدمة الدين', 'النقد المتاح لخدمة الدين مقسومًا على الأقساط والفوائد المستحقة في الفترة', 'التدفقات النقدية وجداول القروض وحسابات تكاليف التمويل']
        ]
      } },
      { p: 'منشآت الخدمات التي لا تحتفظ بمخزون تحذف أيام المخزون، وتقرأ دورة التحويل النقدي على أنها أيام التحصيل ناقص أيام السداد. والشركات التي لا تقترض تضع مكان تغطية خدمة الدين مقياسًا بسيطًا للرفع المالي، كإجمالي القروض مقسومًا على حقوق الملكية، حتى تبقى خانة المخاطر المالية مستخدمة.' },
      { h2: 'كيف تحسب كل مؤشر من أودو أو من الدفتر العام؟' },
      { p: 'القاعدة بسيطة: احسب من فترة مقفلة ومطابقة، ومن تقارير قياسية، وبالحسابات نفسها كل شهر. والمصادر الرئيسية في أودو هي تقريرا قائمة الدخل والمركز المالي، وتقريرا أعمار الذمم المدينة والدائنة، والتقارير التحليلية حين تحتاج المؤشرات حسب الفرع أو المشروع أو خط المنتجات. ويصف توثيق {lat}Odoo{/lat} المحاسبة التحليلية بأنها وسيلة تتبع التكاليف والإيرادات حسب المشروع أو الإدارة أو الخدمة، وهذا ما يتيح مؤشرًا لكل فرع دون تكرار الحسابات.' },
      { ol: [
        'ثبّت ربط الحسابات مرة واحدة: حدد أي الحسابات إيرادات، وتكلفة مبيعات، ومصروفات تشغيل، وتكاليف تمويل، وذمم مدينة تجارية، وذمم دائنة تجارية، ومخزون. ودليل الحسابات المنظم يجعل ذلك مهمة تُنجز مرة واحدة؛ راجع [[blog/odoo-chart-of-accounts-egypt-saudi/|دليل الحسابات في أودو لمصر والسعودية]].',
        'أقفل الشهر أولًا: التسويات البنكية والمستحقات وتقييم المخزون وفصل الفترات تسبق حساب أي مؤشر؛ وتعرض [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في أودو]] الخطوات.',
        'استخرج قائمة الدخل والمركز المالي مع أعمدة المقارنة (الموازنة، والشهر السابق، والشهر نفسه من العام السابق).',
        'افصل الإيرادات إلى مبيعات آجلة ونقدية إن وُجد النوعان، لأن أيام التحصيل تُحسب على المبيعات الآجلة وحدها.',
        'استخدم تقريري أعمار الذمم المدينة والدائنة للتأكد من تطابق أرصدة الدفتر العام مع الدفاتر المساعدة قبل حساب الأيام.',
        'احسب المؤشرات في ملف واحد مضبوط أو في لوحة تقرأ من أودو، مع كتابة المعادلة بجوار كل رقم.',
        'احفظ النتيجة كل شهر ليتكوّن اتجاه الاثني عشر شهرًا تلقائيًا.'
      ] },
      { h2: 'كيف يقرأ صاحب الشركة مؤشرات الربح مقابل مؤشرات النقدية؟' },
      { p: 'أكثر ما يفاجئ أصحاب الشركات شهر رابح ينتهي بنقدية أقل. ومؤشرات رأس المال العامل تفسر السبب. فإذا ارتفعت أيام التحصيل من {lat}45{/lat} إلى {lat}60{/lat} يومًا، فهذا يعني أن ربعًا إضافيًا من مبيعات كل شهر ما زال لدى العملاء. وإذا ارتفعت أيام المخزون فالنقدية جالسة في المستودع. وإذا انخفضت أيام السداد فالشركة تسدد لمورديها أسرع. وتعرّف مقالة {lat}ACCA{/lat} عن إدارة رأس المال العامل الدورة النقدية التشغيلية بأنها أيام المخزون زائد أيام التحصيل ناقص أيام السداد، وتشير إلى أنه كلما طالت الدورة زادت الموارد المحتجزة في رأس المال العامل. ويبين دليلنا عن [[blog/working-capital-cash-conversion-cycle/|دورة التحويل النقدي]] كيف تختصرها.' },
      { p: 'اقرأ المؤشرات أزواجًا لا فرادى:' },
      { ul: [
        'نمو الإيرادات مع هامش الربح الإجمالي: النمو المشترى بالخصومات يظهر إيرادات ترتفع وهامشًا ينخفض.',
        'هامش صافي الربح مع التدفق النقدي التشغيلي: ربح بلا نقدية يشير إلى رأس المال العامل لا إلى الأداء.',
        'أيام التحصيل مع تقرير أعمار الذمم: المتوسط قد يخفي عميلًا كبيرًا متأخرًا؛ راجع دليلنا عن [[blog/academy-aging-analysis/|تحليل أعمار الذمم]].',
        'نسبة التداول مع مدة كفاية النقدية: نسبة تداول مريحة قائمة على ذمم بطيئة ومخزون قديم لا تدفع الرواتب.',
        'تغطية خدمة الدين مع توقع النقدية: التغطية رقم ينظر إلى الماضي، أما [[blog/thirteen-week-cash-flow-forecast/|توقع التدفق النقدي لثلاثة عشر أسبوعًا]] فيبين هل أقساط الربع القادم مغطاة.'
      ] },
      { h2: 'ما القيمة الجيدة لكل مؤشر أداء مالي؟' },
      { p: 'لا توجد قيمة جيدة عامة، ولا ننشر معدلات مرجعية لا نملك لها مصدرًا. فهامش الربح الإجمالي المريح لموزع قد يكون مقلقًا لشركة برمجيات، وأيام التحصيل المعتادة لمقاولي الجهات الحكومية قد تكون خطرة على منشأة تجزئة. ضع المستهدفات من ثلاثة مراجع: تاريخك أنت، وموازنتك، وحيث تتوافر بيانات موثوقة، الأرقام المنشورة لشركات مماثلة. وتؤكد قراءة معهد {lat}CFA{/lat} المعنى نفسه: سياق القطاع يحدد أي النسب مهم وما المستوى الطبيعي لها.' },
      { p: 'وبدلًا من مستهدف واحد يجد كثير من أصحاب الشركات النطاق أنفع: نطاق أخضر، ونطاق أصفر يحتاج تفسيرًا، ونطاق أحمر يستدعي إجراء. والنطاقات تقلل الإنذارات الكاذبة الناتجة عن الموسمية المعتادة، كرمضان والصيف وذروة نهاية العام.' },
      { h2: 'كيف تبني لوحة مؤشرات الأداء في أودو؟' },
      { p: 'لا تحتاج أداة ذكاء أعمال مستقلة لتبدأ. فتوثيق المحاسبة في {lat}Odoo{/lat} يذكر تقارير إدارية منها الملخص التنفيذي وتقارير الموازنة والتقارير التحليلية، وخاصية الموازنات فيه تقارن النتائج الفعلية بالموازنة حسب الحساب أو الحساب التحليلي. واللوحة العملية الأولى صفحة واحدة: المؤشرات الاثنا عشر للشهر، والشهر نفسه من العام السابق، والموازنة، وخط اتجاه صغير لاثني عشر شهرًا لكل مؤشر.' },
      { ul: [
        'استخدم الخطط التحليلية للفروع أو المشروعات أو خطوط المنتجات لتصفية المؤشرات دون حسابات إضافية.',
        'أدخل الموازنة السنوية في أودو ليظهر انحراف كل مؤشر؛ ويشرح دليلنا عن [[blog/how-to-prepare-annual-budget/|إعداد الموازنة التقديرية]] طريقة بنائها.',
        'أغلق الفترة بعد الإقفال حتى لا تتغير المؤشرات بعد عرضها.',
        'احتفظ بورقة تعريفات قصيرة: المعادلة، والحسابات المستخدمة، ومسؤول البيانات، وتاريخ آخر تعديل للتعريف.'
      ] },
      { quote: 'المؤشر الذي يتغير بعد عرضه ليس مؤشرًا. أقفل، ثم أغلق الفترة، ثم احسب.' },
      { h2: 'ما أكثر الأخطاء شيوعًا في مؤشرات الأداء المالي؟' },
      { ul: [
        'حساب أيام التحصيل على إجمالي المبيعات بما فيها النقدية، فيبدو التحصيل أسرع من حقيقته.',
        'خلط ذمم مدينة شاملة ضريبة القيمة المضافة بإيرادات غير شاملة لها في النسبة نفسها. وحّد الأساس أو عدّل أحد الطرفين.',
        'تغيير ربط الحسابات في منتصف العام دون إعادة عرض الأشهر السابقة.',
        'عرض المؤشرات قبل ترحيل تقييم المخزون والمستحقات، ثم تفسير التقلب في الشهر التالي.',
        'متابعة مقاييس كثيرة جدًا: أربعون رسمًا يُنظر إليها مرة، واثنا عشر رقمًا تُناقش كل شهر.'
      ] },
      { p: 'وإن كانت الأرقام وراء مؤشراتك نفسها موضع شك فابدأ بإصلاحها: يعرض مقال [[blog/signs-company-accounts-unreliable/|علامات عدم موثوقية حسابات شركتك]] إشارات التحذير.' },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يحدد [[services/business-analysis/|فريق تحليل الأعمال]] في {lat}MFT{/lat} مجموعة المؤشرات مع صاحب الشركة، ويربط كل مؤشر بدليل الحسابات، ويبني اللوحة الشهرية في أودو أو في ملف عمل مضبوط. ثم يراجع [[services/financial-consulting/|فريق الاستشارات المالية]] النتائج مع الإدارة كل شهر. نعمل من دفاترك وبياناتك، ولا نوقّع آراء مراجعة. ويصف مقال [[blog/monthly-management-report/|التقرير المالي الشهري]] الحزمة الشهرية التي تحمل هذه المؤشرات.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس مشورة لشركة بعينها. والمعادلات تتبع التعريفات المهنية القياسية؛ وتحقق من تعريف أي نسبة في اتفاقية التسهيلات البنكية، لأن البنوك كثيرًا ما تعرّف نسبًا مثل تغطية خدمة الدين بشروطها الخاصة.' }
    ],
    faq: [
      { q: 'ما أهم مؤشرات الأداء المالي للشركات الصغيرة؟', a: 'لمعظم الشركات الصغيرة والمتوسطة: نمو الإيرادات، وهامش الربح الإجمالي، وهامش صافي الربح، والتدفق النقدي التشغيلي، ومدة كفاية النقدية، وأيام التحصيل، ونسبة التداول. وأضف أيام المخزون والسداد إن كنت تحتفظ بمخزون أو تشتري بالآجل، وتغطية خدمة الدين إن كانت لديك قروض.' },
      { q: 'كم مرة تُراجع مؤشرات الأداء المالي؟', a: 'شهريًا بعد إقفال الدفاتر هو الإيقاع المناسب للمجموعة كاملة. ويمكن متابعة النقدية والذمم أسبوعيًا عبر توقع النقدية وتقرير الأعمار، لكن المؤشرات الشهرية يجب أن تأتي من فترة مقفلة ومطابقة.' },
      { q: 'ما الفرق بين مؤشر الأداء الرئيسي والمقياس؟', a: 'المقياس أي قياس. أما مؤشر الأداء الرئيسي فمقياس اختارته المنشأة لأنه حاسم لأهدافها، وله مستهدف ومسؤول واستجابة متفق عليها عندما يخرج عن نطاقه.' },
      { q: 'هل يحسب أودو مؤشرات الأداء المالي تلقائيًا؟', a: 'يُخرج أودو التقارير الأساسية والموازنات والتحليلات حسب الحسابات التحليلية. بعض المؤشرات كالهوامش يُقرأ مباشرة من قائمة الدخل، وبعضها كدورة التحويل النقدي يحتاج طبقة حساب بسيطة فوقها، في لوحة أو جدول مضبوط.' },
      { q: 'كيف أحسب متوسط فترة التحصيل؟', a: 'اقسم الذمم المدينة التجارية في نهاية الفترة على المبيعات الآجلة للفترة، ثم اضرب الناتج في عدد أيام الفترة. استخدم المبيعات الآجلة وحدها، وقارن الذمم والمبيعات على أساس واحد من حيث ضريبة القيمة المضافة.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Financial Analysis Techniques (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques' },
      { label: 'CFA Institute, Refresher reading: Analyzing Statements of Cash Flows II (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-statements-of-cash-flows-ii' },
      { label: 'ACCA, Technical article: Working capital management', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html' },
      { label: 'ACCA, Technical article: Ratio analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f2/technical-articles/ratio-analysis.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Accounting and Invoicing (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting.html' }
    ]
  }
};
