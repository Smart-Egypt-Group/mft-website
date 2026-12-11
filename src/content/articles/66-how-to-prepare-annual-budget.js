// 66. How to prepare the annual budget: estimated budget, driver-based budgeting and the rolling forecast, with an Odoo set-up
module.exports = {
  en: {
    slug: 'how-to-prepare-annual-budget',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a cash balance line that continues as a dashed forecast inside a widening confidence band, with the forecast point being tested highlighted in cyan.' },
    date: '2026-02-04',
    updated: '2026-12-09',
    title: 'How to prepare an annual budget: a step-by-step method with drivers and a rolling forecast',
    metaTitle: 'How to Prepare an Annual Budget: Step-by-Step Method',
    dek: 'A budget that copies last year plus ten percent is quick to build and useless to manage with. This guide shows how to prepare an annual budget from business drivers, link revenue, costs, cash and the balance sheet, load it into Odoo and keep it alive with a rolling forecast.',
    description: 'How to prepare an annual budget step by step: driver-based revenue and costs, cash and balance sheet budgets, Odoo set-up, approval and a rolling forecast.',
    keywords: [
      'how to prepare an annual budget',
      'annual budget process',
      'driver-based budgeting',
      'rolling forecast',
      'zero-based budgeting vs incremental budgeting',
      'company budget template',
      'budget in Odoo'
    ],
    about: ['Budgeting', 'Driver-based planning', 'Rolling forecasts', 'Budgetary control', 'Odoo Budgets'],
    answer: 'To prepare an annual budget, start from the strategy and targets, build revenue from drivers (customers, volumes, prices), cost each function from activity rather than last year’s total, turn the result into a monthly income statement, cash budget and balance sheet, test it against capacity and financing, approve it, then load it into the accounting system and refresh it with a rolling forecast every quarter.',
    takeaways: [
      'A budget is a management commitment, not a forecast; a forecast is the current best estimate. Keep both and do not confuse them.',
      'Build revenue from drivers such as customers, orders and average price, so the budget can be explained and flexed.',
      'ACCA’s comparison of budgeting techniques notes that incremental budgeting carries forward past inefficiencies, while zero-based budgeting challenges every cost but takes more time; most companies mix the two.',
      'Always budget cash and the balance sheet, not only profit: receivable days, inventory days and payment terms decide whether the plan can be financed.',
      'Odoo’s budget feature compares actual results with the budget by account or analytic account, which turns the budget into a monthly control tool.'
    ],
    body: [
      { p: 'Late in the year many finance managers in Egypt and Saudi Arabia receive the same request: “send me next year’s budget by the end of the month”. The fastest answer is last year’s actual plus a percentage. It balances, it looks reasonable, and it explains nothing. When sales drop in March nobody can tell whether the problem is volume, price or mix, because the budget never separated them.' },
      { p: 'This guide sets out how to prepare an annual budget that can be explained, flexed and monitored: the sequence, the driver-based method, the budgets that must link together, how to load the result into Odoo, and how to keep it current with a rolling forecast. It draws on the budgeting techniques covered in ACCA and CIMA material and on our own engagements.' },
      { h2: 'What is an annual budget, and how is it different from a forecast?' },
      { p: 'An annual budget (often called the estimated budget) is the financial expression of the plan management commits to for the coming year: revenue, costs, investment, cash and financing, usually by month. A forecast is the current best estimate of what will actually happen. The budget stays fixed for the year so performance can be judged against it; the forecast changes as information arrives. Reports should show both.' },
      { h2: 'Which budgeting method should you use?' },
      { p: 'ACCA’s technical article comparing budgeting techniques describes several approaches. In practice, most companies combine them.' },
      { table: {
        caption: 'Main budgeting methods and when to use them',
        head: ['Method', 'How it works', 'Strength', 'Weakness', 'Use it for'],
        rows: [
          ['Incremental', 'Starts from the current budget or actual and adjusts', 'Quick and simple', 'Carries forward past inefficiency and slack', 'Stable overheads with little change'],
          ['Zero-based', 'Every cost is justified from zero each period', 'Removes obsolete spending', 'Time-consuming; needs training', 'Discretionary costs: marketing, consultancy, travel'],
          ['Driver-based', 'Amounts calculated from operational drivers (volume, headcount, price)', 'Explainable; easy to flex', 'Needs reliable driver data', 'Revenue, cost of sales, payroll'],
          ['Activity-based', 'Costs budgeted from the activities that cause them', 'Links overhead to activity', 'Needs cost-driver analysis', 'Complex overheads, shared services'],
          ['Rolling', 'Updated monthly or quarterly, always looking a set period ahead', 'Stays current', 'Extra workload; moving targets', 'Forecasting alongside the fixed annual budget']
        ]
      } },
      { h2: 'How do you prepare an annual budget, step by step?' },
      { ol: [
        'Set the frame. The owner or board agrees the strategic targets: growth, margin, investments, financing limits, and any new branch or product. Finance issues a timetable, the assumptions every department must use (inflation, exchange rate, salary increase policy, payment terms) and the templates.',
        'Analyse the current year. Use the latest actuals plus a forecast to year end, by month. Remove one-off items so the base is clean. A closed and reconciled ledger matters here; see [[blog/month-end-close-checklist-odoo/|the month-end close checklist for Odoo]].',
        'Build the sales budget from drivers. For each product line or customer group: number of customers, orders or units, average price, discounts and seasonality by month.',
        'Build cost of sales from the sales budget: material, direct labour and production overhead per unit, or purchase cost and freight for traders.',
        'Build the operating expense budgets by department, with each budget holder responsible for their own lines: payroll from a headcount plan, rent and utilities from contracts, discretionary spending zero-based.',
        'Add the capital expenditure budget: each investment with its timing, cost and justification. Large projects deserve their own appraisal; see [[blog/financial-feasibility-study/|financial feasibility study]].',
        'Prepare the cash budget and the budgeted balance sheet, using receivable, inventory and payable days, tax and zakat payment dates, loan instalments and dividends.',
        'Test the result: does it meet the targets, is capacity sufficient, can it be financed, what happens if the key driver is 10% lower? Revise.',
        'Approve, document the assumptions, and communicate each budget holder’s numbers.',
        'Load the approved budget into the accounting system by month, account and analytic account, then start monthly reporting against it.'
      ] },
      { h2: 'How does driver-based budgeting work in practice?' },
      { p: 'Driver-based budgeting calculates amounts from the operational facts that produce them, instead of typing totals. An illustrative example with invented round numbers: a distributor expects 400 active customers, each placing on average 3 orders a month at an average order value of 2,500 currency units. Monthly revenue = 400 times 3 times 2,500 = 3,000,000 currency units. If the sales team plans to add 40 customers by mid-year, the budget shows exactly when and how much revenue that adds; if it does not happen, the variance report shows that the shortfall is customer count, not price.' },
      { p: 'The same logic applies to costs. Payroll comes from a headcount plan by month and grade; sales commission is a percentage of collected revenue; freight is a rate per shipment times shipments. Keep the number of drivers small: five to ten good drivers explain most of a mid-sized company’s budget.' },
      { h2: 'Why must the budget include cash and the balance sheet?' },
      { p: 'A profitable budget can still be impossible to finance. If the plan grows sales by a third and customers pay in 90 days, receivables grow by a third too, and the cash has to come from somewhere. The cash budget converts the income statement into receipts and payments using credit terms, and adds capital expenditure, loan repayments, tax, zakat and dividends. The budgeted balance sheet checks that everything ties together.' },
      { p: 'For the first quarter of the new year, bridge the annual cash budget to a weekly view with a [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]]. If the plan needs new financing, prepare early; lenders’ expectations are covered in [[blog/financing-readiness-bank-kafalah/|bank financing and Kafalah readiness]].' },
      { h2: 'How do you load and track the budget in Odoo?' },
      { p: 'Odoo’s documentation distinguishes financial budgets, structured around income and expense accounts and built from the Profit and Loss report, and analytic budgets, which track income and expenses by project, department or other analytic grouping. Budget reports show the achieved amount from posted entries; for analytic budgets Odoo also shows committed amounts from confirmed purchase orders not yet billed, and a theoretical amount based on the date within the budget period. Menu paths differ between versions, so check the documentation for yours.' },
      { ul: [
        'Decide the level of control first: by account for the company total, by analytic account for branches, departments or projects.',
        'Load the budget by month, not as an annual total spread evenly, so seasonality is visible in variance reports.',
        'Align the budget lines with the chart of accounts and analytic plans; our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|the chart of accounts in Odoo]] explains the structure.',
        'Use purchase approvals together with committed amounts so budget holders see their remaining budget before they commit, not after. The set-up is covered in [[blog/odoo-analytic-accounting-budgets/|Odoo analytic accounting and budgets]].'
      ] },
      { h2: 'What is a rolling forecast and when should you use one?' },
      { p: 'A rolling forecast is updated at a regular interval, usually monthly or quarterly, and always looks the same distance ahead, for example the next twelve months. ACCA describes rolling budgets as being updated more often than annually, with a new period added as each period expires. Their drawback is extra workload and, if they replace the budget as the performance target, “moving goalposts”.' },
      { p: 'Our recommendation for most owner-managed companies: keep the annual budget fixed as the yardstick, and run a quarterly rolling forecast for the next four quarters, driven by the same drivers. The monthly report then shows actual, budget and latest forecast side by side; see [[blog/monthly-management-report/|the monthly management report]].' },
      { quote: 'The budget tells you what you promised. The forecast tells you what is going to happen. You need both, on the same page.' },
      { h2: 'Which budgeting mistakes are most common?' },
      { ul: [
        'Budgeting profit only, without cash and the balance sheet.',
        'Spreading annual amounts evenly across twelve months, ignoring Ramadan, summer and year-end seasonality.',
        'Budgets written by finance alone, so nobody in operations owns them.',
        'Assumptions not written down, so variances cannot be explained later.',
        'No link to the accounting system, so actual vs budget is compiled by hand and arrives late.'
      ] },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/financial-consulting/|financial consulting team]] builds the driver model, runs the budget workshops with department heads and prepares the cash budget and budgeted balance sheet. Our [[services/business-analysis/|business analysis team]] loads the approved budget into Odoo and sets up the monthly budget-vs-actual reporting. For companies that need ongoing support, our [[services/virtual-cfo/|Virtual CFO service]] runs the quarterly forecast. The budget is management’s plan; we facilitate and model it, we do not approve it.' },
      { p: 'This article is general information as of 9 December 2026. Example figures are illustrative and invented for teaching. Odoo features and menus differ between versions and editions; confirm them for your version.' }
    ],
    faq: [
      { q: 'What are the steps to prepare an annual budget?', a: 'Set targets and assumptions, analyse the current year, build the sales budget from drivers, then cost of sales, operating expenses and capital expenditure, prepare the cash budget and budgeted balance sheet, test and revise, approve, and load it into the accounting system for monthly tracking.' },
      { q: 'When should we start preparing next year’s budget?', a: 'Early enough to finish and approve it before the year starts. For most mid-sized companies that means starting two to three months before year end, with the sales budget first because every other budget depends on it.' },
      { q: 'What is the difference between zero-based and incremental budgeting?', a: 'Incremental budgeting starts from the current budget or actual and adjusts it. Zero-based budgeting requires every cost to be justified from zero each period. Incremental is faster; zero-based removes obsolete spending but takes more time, so many companies apply it only to discretionary costs.' },
      { q: 'Can Odoo be used for budgeting?', a: 'Yes. Odoo supports budgets by account and analytic budgets by project, department or other grouping, and reports actual against budget. The driver model is usually built in a spreadsheet first, then the approved monthly figures are loaded into Odoo.' },
      { q: 'Should a budget be revised during the year?', a: 'Usually the approved budget stays fixed as the yardstick, and a separate rolling forecast is updated each quarter. Revise the budget itself only for major changes, such as an acquisition, and document the change.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Comparing budgeting techniques', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/comparing-budgeting-techniques.html' },
      { label: 'ACCA, Technical article: All about budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting4.html' },
      { label: 'ACCA, Technical article: Beyond budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p5/technical-articles/beyond-budgeting.html' },
      { label: 'AICPA and CIMA, Essential tools for management accountants', url: 'https://www.aicpa-cima.com/resources/article/essential-tools-for-management-accountants' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' }
    ]
  },
  ar: {
    slug: 'how-to-prepare-annual-budget',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خط رصيد نقدي يمتد كتنبؤ متقطع داخل نطاق ثقة يتسع، مع نقطة التنبؤ المختبرة مميزة باللون السماوي.' },
    date: '2026-02-04',
    updated: '2026-12-09',
    title: 'إعداد الموازنة التقديرية السنوية: خطوات عملية بالمحركات والتوقع المتجدد',
    metaTitle: 'إعداد الموازنة التقديرية السنوية خطوة بخطوة',
    dek: 'الموازنة التي تنسخ العام الماضي مضافًا إليه عشرة في المئة سريعة الإعداد وعديمة الفائدة في الإدارة. يبين هذا الدليل كيف تعد الموازنة التقديرية السنوية من محركات النشاط، وتربط الإيرادات والتكاليف والنقدية والمركز المالي، وتحمّلها على أودو، وتبقيها حية بالتوقع المتجدد.',
    description: 'كيفية إعداد الموازنة التقديرية السنوية خطوة بخطوة: الإيرادات والتكاليف بالمحركات، وموازنة النقدية والمركز المالي، وإعدادها في أودو، والتوقع المتجدد.',
    keywords: [
      'إعداد الموازنة التقديرية',
      'كيفية إعداد الموازنة التقديرية للشركة',
      'خطوات إعداد الموازنة',
      'موازنة المبيعات التقديرية',
      'الموازنة النقدية التقديرية',
      'الموازنة الصفرية والموازنة التزايدية',
      'الموازنة في أودو'
    ],
    about: ['الموازنات التقديرية', 'التخطيط بالمحركات', 'التوقعات المتجددة', 'الرقابة بالموازنة', 'الموازنات في {lat}Odoo{/lat}'],
    answer: 'لإعداد الموازنة التقديرية السنوية ابدأ من الاستراتيجية والمستهدفات، وابنِ الإيرادات من المحركات (العملاء والكميات والأسعار)، واحسب تكلفة كل إدارة من نشاطها لا من إجمالي العام الماضي، ثم حوّل النتيجة إلى قائمة دخل شهرية وموازنة نقدية ومركز مالي تقديري، واختبرها مقابل الطاقة والتمويل، واعتمدها، ثم حمّلها على النظام المحاسبي وحدّثها بتوقع متجدد كل ربع.',
    takeaways: [
      'الموازنة التزام إداري لا توقع؛ والتوقع هو أفضل تقدير حالي. احتفظ بالاثنين ولا تخلط بينهما.',
      'ابنِ الإيرادات من محركات مثل عدد العملاء والطلبات ومتوسط السعر، لتكون الموازنة قابلة للتفسير والتعديل وفق الحجم.',
      'تشير مقارنة {lat}ACCA{/lat} لأساليب الموازنة إلى أن الموازنة التزايدية تنقل عدم الكفاءة السابق، وأن الموازنة الصفرية تراجع كل تكلفة لكنها تستغرق وقتًا أطول؛ ومعظم الشركات تمزج بينهما.',
      'أعدّ دائمًا موازنة النقدية والمركز المالي لا الربح وحده: أيام التحصيل والمخزون وشروط السداد تحدد هل يمكن تمويل الخطة.',
      'خاصية الموازنات في أودو تقارن النتائج الفعلية بالموازنة حسب الحساب أو الحساب التحليلي، فتصبح الموازنة أداة رقابة شهرية.'
    ],
    body: [
      { p: 'في أواخر كل عام يتلقى كثير من المديرين الماليين في مصر والسعودية الطلب نفسه: «أرسل لي موازنة العام القادم قبل نهاية الشهر». وأسرع إجابة هي فعلي العام الماضي مضافًا إليه نسبة. تتوازن، وتبدو معقولة، ولا تفسر شيئًا. وحين تنخفض المبيعات في مارس لا يستطيع أحد أن يقول هل المشكلة في الحجم أم السعر أم المزيج، لأن الموازنة لم تفصل بينها أصلًا.' },
      { p: 'يعرض هذا الدليل كيفية إعداد موازنة تقديرية قابلة للتفسير والتعديل والمتابعة: التسلسل، ومنهج المحركات، والموازنات التي يجب أن ترتبط ببعضها، وكيف تحمّل النتيجة على أودو، وكيف تبقيها محدثة بالتوقع المتجدد. وهو يستند إلى أساليب الموازنة في مواد {lat}ACCA{/lat} و{lat}CIMA{/lat} وإلى تجربتنا في أعمالنا.' },
      { h2: 'ما الموازنة التقديرية السنوية، وبماذا تختلف عن التوقع؟' },
      { p: 'الموازنة التقديرية السنوية هي التعبير المالي عن الخطة التي تلتزم بها الإدارة للعام القادم: الإيرادات والتكاليف والاستثمارات والنقدية والتمويل، عادة موزعة على الأشهر. أما التوقع فهو أفضل تقدير حالي لما سيحدث فعلًا. تبقى الموازنة ثابتة طوال العام ليُقاس الأداء بها، ويتغير التوقع مع وصول المعلومات. ويجب أن تعرض التقارير الاثنين.' },
      { h2: 'أي أساليب إعداد الموازنة تستخدم؟' },
      { p: 'تصف مقالة {lat}ACCA{/lat} التي تقارن أساليب الموازنة عدة مناهج، ومعظم الشركات تجمع بينها عمليًا.' },
      { table: {
        caption: 'أساليب الموازنة الرئيسية ومتى تُستخدم',
        head: ['الأسلوب', 'كيف يعمل', 'ميزته', 'عيبه', 'استخدمه في'],
        rows: [
          ['الموازنة التزايدية', 'تبدأ من الموازنة أو الفعلي الحالي وتعدّله', 'سريعة وبسيطة', 'تنقل عدم الكفاءة والاحتياطات المخفية', 'المصروفات العامة المستقرة'],
          ['الموازنة الصفرية', 'تُبرَّر كل تكلفة من الصفر في كل فترة', 'تحذف الإنفاق غير اللازم', 'تستهلك وقتًا وتحتاج تدريبًا', 'المصروفات التقديرية: التسويق والاستشارات والسفر'],
          ['الموازنة بالمحركات', 'تُحسب المبالغ من محركات تشغيلية (الحجم وعدد الموظفين والسعر)', 'قابلة للتفسير وسهلة التعديل', 'تحتاج بيانات محركات موثوقة', 'الإيرادات وتكلفة المبيعات والرواتب'],
          ['الموازنة على أساس الأنشطة', 'تُوضع التكاليف من الأنشطة المسببة لها', 'تربط المصروفات العامة بالنشاط', 'تحتاج تحليل مسببات التكلفة', 'المصروفات العامة المعقدة والخدمات المشتركة'],
          ['الموازنة المتجددة', 'تُحدّث شهريًا أو ربعيًا وتنظر دائمًا إلى مدة ثابتة للأمام', 'تبقى محدثة', 'عبء عمل إضافي وأهداف متحركة', 'التوقع إلى جانب الموازنة السنوية الثابتة']
        ]
      } },
      { h2: 'ما خطوات إعداد الموازنة التقديرية؟' },
      { ol: [
        'حدد الإطار: يتفق صاحب الشركة أو مجلس الإدارة على المستهدفات الاستراتيجية، النمو والهامش والاستثمارات وحدود التمويل وأي فرع أو منتج جديد. وتصدر الإدارة المالية جدولًا زمنيًا، والافتراضات الموحدة التي تستخدمها كل الإدارات (التضخم وسعر الصرف وسياسة زيادة الرواتب وشروط السداد)، والنماذج.',
        'حلل العام الحالي: استخدم أحدث الفعلي مع توقع حتى نهاية السنة موزعًا على الأشهر، واستبعد البنود غير المتكررة لتكون القاعدة نظيفة. وهنا تهم الدفاتر المقفلة والمطابقة؛ راجع [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في أودو]].',
        'ابنِ موازنة المبيعات التقديرية من المحركات: لكل خط منتجات أو فئة عملاء، عدد العملاء، والطلبات أو الوحدات، ومتوسط السعر، والخصومات، والموسمية شهريًا.',
        'ابنِ تكلفة المبيعات من موازنة المبيعات: المواد والعمالة المباشرة والتكاليف الصناعية غير المباشرة للوحدة، أو تكلفة الشراء والشحن للمنشآت التجارية.',
        'ابنِ موازنات المصروفات التشغيلية لكل إدارة، يتحمل كل مسؤول بنوده: الرواتب من خطة الموظفين، والإيجارات والمرافق من العقود، والإنفاق التقديري بالأسلوب الصفري.',
        'أضف موازنة المصروفات الرأسمالية: كل استثمار بتوقيته وتكلفته ومبرره. والمشروعات الكبيرة تستحق تقييمًا مستقلًا؛ راجع [[blog/financial-feasibility-study/|دراسة الجدوى المالية]].',
        'أعدّ الموازنة النقدية التقديرية والمركز المالي التقديري باستخدام أيام التحصيل والمخزون والسداد، ومواعيد سداد الضرائب والزكاة، وأقساط القروض، والتوزيعات.',
        'اختبر النتيجة: هل تحقق المستهدفات؟ هل الطاقة كافية؟ هل يمكن تمويلها؟ ماذا يحدث إذا قلّ المحرك الرئيسي بنسبة {lat}10%{/lat}؟ ثم عدّل.',
        'اعتمد الموازنة، ووثّق الافتراضات، وأبلغ كل مسؤول بأرقامه.',
        'حمّل الموازنة المعتمدة على النظام المحاسبي حسب الشهر والحساب والحساب التحليلي، وابدأ التقارير الشهرية مقابلها.'
      ] },
      { h2: 'كيف تعمل الموازنة بالمحركات عمليًا؟' },
      { p: 'الموازنة بالمحركات تحسب المبالغ من الحقائق التشغيلية التي تنتجها، بدل كتابة الإجماليات. ومثال توضيحي بأرقام مختلقة مقربة: يتوقع موزع {lat}400{/lat} عميل نشط، يقدم كل منهم في المتوسط {lat}3{/lat} طلبات شهريًا بمتوسط قيمة طلب {lat}2,500{/lat} وحدة نقدية. الإيرادات الشهرية = {lat}400 × 3 × 2,500 = 3,000,000{/lat} وحدة نقدية. وإذا خطط فريق المبيعات لإضافة {lat}40{/lat} عميلًا بحلول منتصف العام، تبين الموازنة متى وكم تضيف هذه الإضافة بالضبط؛ وإن لم تتحقق، يبين تقرير الانحرافات أن النقص في عدد العملاء لا في السعر.' },
      { p: 'والمنطق نفسه ينطبق على التكاليف: الرواتب من خطة الموظفين حسب الشهر والدرجة، والعمولات نسبة من الإيرادات المحصلة، والشحن سعر للشحنة مضروبًا في عدد الشحنات. وأبقِ عدد المحركات قليلًا: خمسة إلى عشرة محركات جيدة تفسر معظم موازنة شركة متوسطة.' },
      { h2: 'لماذا يجب أن تشمل الموازنة النقدية والمركز المالي؟' },
      { p: 'قد تكون الموازنة رابحة ومع ذلك يستحيل تمويلها. فإذا كانت الخطة تزيد المبيعات بمقدار الثلث والعملاء يسددون خلال {lat}90{/lat} يومًا، تزيد الذمم المدينة بالثلث أيضًا، ولا بد أن تأتي النقدية من مكان ما. والموازنة النقدية تحوّل قائمة الدخل إلى مقبوضات ومدفوعات وفق شروط الائتمان، وتضيف المصروفات الرأسمالية وأقساط القروض والضرائب والزكاة والتوزيعات. والمركز المالي التقديري يتحقق من ترابط كل ذلك.' },
      { p: 'وللربع الأول من العام الجديد، اربط الموازنة النقدية السنوية بعرض أسبوعي عبر [[blog/thirteen-week-cash-flow-forecast/|توقع التدفق النقدي لثلاثة عشر أسبوعًا]]. وإذا احتاجت الخطة تمويلًا جديدًا فاستعد مبكرًا؛ وتوقعات الممولين مشروحة في [[blog/financing-readiness-bank-kafalah/|الاستعداد للتمويل البنكي وبرنامج كفالة]].' },
      { h2: 'كيف تحمّل الموازنة وتتابعها في أودو؟' },
      { p: 'يميز توثيق {lat}Odoo{/lat} بين الموازنات المالية، المبنية على حسابات الإيرادات والمصروفات وتُنشأ من تقرير قائمة الدخل، والموازنات التحليلية التي تتبع الإيرادات والمصروفات حسب المشروع أو الإدارة أو أي تجميع تحليلي. وتعرض تقارير الموازنة المبلغ المحقق من القيود المرحّلة؛ وفي الموازنات التحليلية يعرض أودو أيضًا المبالغ الملتزم بها من أوامر الشراء المؤكدة غير المفوترة، ومبلغًا نظريًا بحسب التاريخ داخل فترة الموازنة. ومسارات القوائم تختلف بين الإصدارات، فراجع التوثيق الخاص بإصدارك.' },
      { ul: [
        'حدد مستوى الرقابة أولًا: حسب الحساب لإجمالي الشركة، وحسب الحساب التحليلي للفروع أو الإدارات أو المشروعات.',
        'حمّل الموازنة شهريًا لا كإجمالي سنوي موزع بالتساوي، لتظهر الموسمية في تقارير الانحرافات.',
        'وافق بين بنود الموازنة ودليل الحسابات والخطط التحليلية؛ ويشرح دليلنا عن [[blog/odoo-chart-of-accounts-egypt-saudi/|دليل الحسابات في أودو]] الهيكل.',
        'استخدم موافقات الشراء مع المبالغ الملتزم بها ليرى مسؤولو البنود المتبقي من موازنتهم قبل الالتزام لا بعده. والإعداد مشروح في [[blog/odoo-analytic-accounting-budgets/|المحاسبة التحليلية والموازنات في أودو]].'
      ] },
      { h2: 'ما التوقع المتجدد ومتى تستخدمه؟' },
      { p: 'التوقع المتجدد يُحدّث على فترات منتظمة، عادة شهريًا أو ربعيًا، وينظر دائمًا إلى المدة نفسها للأمام، مثل الاثني عشر شهرًا التالية. وتصف {lat}ACCA{/lat} الموازنات المتجددة بأنها تُحدّث أكثر من مرة في السنة، وتضاف فترة جديدة كلما انقضت فترة. وعيبها عبء العمل الإضافي، و«الأهداف المتحركة» إذا حلت محل الموازنة كمقياس للأداء.' },
      { p: 'وتوصيتنا لمعظم الشركات التي يديرها ملاكها: أبقِ الموازنة السنوية ثابتة كمقياس، وأعدّ توقعًا متجددًا ربعيًا للأرباع الأربعة التالية بالمحركات نفسها. ويعرض التقرير الشهري حينئذ الفعلي والموازنة وأحدث توقع جنبًا إلى جنب؛ راجع [[blog/monthly-management-report/|التقرير المالي الشهري]].' },
      { quote: 'الموازنة تخبرك بما وعدت به، والتوقع يخبرك بما سيحدث. وتحتاج الاثنين في الصفحة نفسها.' },
      { h2: 'ما أكثر أخطاء إعداد الموازنة شيوعًا؟' },
      { ul: [
        'إعداد موازنة للربح وحده دون النقدية والمركز المالي.',
        'توزيع المبالغ السنوية بالتساوي على اثني عشر شهرًا، مع تجاهل موسمية رمضان والصيف ونهاية العام.',
        'موازنات تكتبها الإدارة المالية وحدها، فلا يتبناها أحد في العمليات.',
        'افتراضات غير مكتوبة، فيتعذر تفسير الانحرافات لاحقًا.',
        'لا ربط بالنظام المحاسبي، فتُجمع مقارنة الفعلي بالموازنة يدويًا وتصل متأخرة.'
      ] },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يبني [[services/financial-consulting/|فريق الاستشارات المالية]] في {lat}MFT{/lat} نموذج المحركات، ويدير ورش الموازنة مع رؤساء الإدارات، ويعد الموازنة النقدية والمركز المالي التقديري. ويحمّل [[services/business-analysis/|فريق تحليل الأعمال]] الموازنة المعتمدة على أودو ويُعد تقارير الفعلي مقابل الموازنة شهريًا. وللشركات التي تحتاج دعمًا مستمرًا تتولى خدمة [[services/virtual-cfo/|المدير المالي الافتراضي]] التوقع الربعي. الموازنة خطة الإدارة؛ نحن نيسّرها وننمذجها، ولا نعتمدها.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. أرقام المثال توضيحية مختلقة لأغراض التعليم. وتختلف خصائص أودو وقوائمه بين الإصدارات والنسخ؛ فتحقق منها لإصدارك.' }
    ],
    faq: [
      { q: 'ما خطوات إعداد الموازنة التقديرية؟', a: 'حدد المستهدفات والافتراضات، وحلل العام الحالي، وابنِ موازنة المبيعات من المحركات، ثم تكلفة المبيعات والمصروفات التشغيلية والرأسمالية، وأعدّ الموازنة النقدية والمركز المالي التقديري، واختبر وعدّل، واعتمد، ثم حمّلها على النظام المحاسبي للمتابعة الشهرية.' },
      { q: 'متى نبدأ إعداد موازنة العام القادم؟', a: 'مبكرًا بما يكفي لإنهائها واعتمادها قبل بداية العام. ولمعظم الشركات المتوسطة يعني ذلك البدء قبل نهاية السنة بشهرين إلى ثلاثة، وموازنة المبيعات أولًا لأن كل الموازنات الأخرى تعتمد عليها.' },
      { q: 'ما الفرق بين الموازنة الصفرية والموازنة التزايدية؟', a: 'الموازنة التزايدية تبدأ من الموازنة أو الفعلي الحالي وتعدّله. والموازنة الصفرية تشترط تبرير كل تكلفة من الصفر في كل فترة. التزايدية أسرع، والصفرية تحذف الإنفاق غير اللازم لكنها تستغرق وقتًا أطول، فتطبقها شركات كثيرة على المصروفات التقديرية فقط.' },
      { q: 'هل يمكن إعداد الموازنة في أودو؟', a: 'نعم. يدعم أودو الموازنات حسب الحساب والموازنات التحليلية حسب المشروع أو الإدارة أو أي تجميع آخر، ويعرض الفعلي مقابل الموازنة. وعادة يُبنى نموذج المحركات في جدول بيانات أولًا، ثم تُحمّل الأرقام الشهرية المعتمدة على أودو.' },
      { q: 'هل تُعدّل الموازنة خلال العام؟', a: 'عادة تبقى الموازنة المعتمدة ثابتة كمقياس، ويُحدّث توقع متجدد منفصل كل ربع. ولا تُعدّل الموازنة نفسها إلا لتغيرات كبيرة كالاستحواذ، مع توثيق التعديل.' }
    ],
    sources: [
      { label: 'ACCA, Technical article: Comparing budgeting techniques', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/comparing-budgeting-techniques.html' },
      { label: 'ACCA, Technical article: All about budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting4.html' },
      { label: 'ACCA, Technical article: Beyond budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p5/technical-articles/beyond-budgeting.html' },
      { label: 'AICPA and CIMA, Essential tools for management accountants', url: 'https://www.aicpa-cima.com/resources/article/essential-tools-for-management-accountants' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' }
    ]
  }
};
