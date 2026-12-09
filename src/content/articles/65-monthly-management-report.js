// 65. The monthly management report pack: what goes in it, layout, timing and how to write variance commentary
module.exports = {
  en: {
    slug: 'monthly-management-report',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a stack of white ledger pages bound as a short report, the top page showing a one-page summary with three highlighted lines and a cyan marker beside the largest variance.' },
    date: '2026-12-09',
    title: 'The monthly management report: what to include, how to lay it out and how to write variance commentary',
    metaTitle: 'Monthly Management Report: Contents and Template',
    dek: 'A monthly management report should let an owner understand the month in ten minutes and know what to decide. This guide sets out the contents of a management accounts pack, the page order, the timetable and a simple method for variance commentary that explains rather than repeats.',
    description: 'What a monthly management report should include: summary, KPIs, P&L vs budget, balance sheet, cash and working capital, and how to write variance commentary.',
    keywords: [
      'monthly management report',
      'management accounts pack',
      'monthly financial report template',
      'variance commentary',
      'budget vs actual report',
      'management reporting pack contents',
      'monthly management accounts'
    ],
    about: ['Management accounts', 'Management reporting', 'Variance analysis', 'Budgetary control', 'Odoo Accounting reporting'],
    answer: 'A monthly management report is the short pack finance gives the owner or board after each month-end close. It should contain a one-page summary, the KPIs, the income statement against budget and last year, the balance sheet, cash flow and a cash forecast, working capital ageing, and written variance commentary that explains causes and actions. Issue it on a fixed day, from a closed and locked period.',
    takeaways: [
      'The management report is for decisions, not for compliance: lead with a one-page summary and the few numbers that need action.',
      'Always show actual against budget, against the same month last year and year to date; ACCA’s management accounting syllabus builds budgetary control on exactly these comparisons.',
      'Flex the budget for volume where it matters, so commentary separates volume effects from price and cost effects.',
      'Good variance commentary answers four questions: what moved, why, does it change the forecast, and what action is being taken.',
      'A report is only as reliable as the close behind it: reconcile, lock the period, then report.'
    ],
    body: [
      { p: 'In many companies the monthly report is either a printout of the trial balance or a forty-page file nobody finishes. Owners then run the business on the bank balance and instinct. A good monthly management report sits between the two: short enough to read in one sitting, complete enough to show performance, cash and risk, and written so that every material movement comes with an explanation and an action.' },
      { p: 'This guide sets out what we put in a management accounts pack for owners and boards in Egypt and Saudi Arabia, the order of the pages, the timetable and a method for variance commentary. There is no statutory format for management reports; what follows is professional practice, drawing on the budgetary control and variance analysis taught in the ACCA and CIMA syllabuses.' },
      { h2: 'What is a monthly management report?' },
      { p: 'A monthly management report (also called management accounts or a management reporting pack) is an internal report prepared after each month-end close that shows how the business performed against its plan, where cash went, and which risks need attention. Unlike statutory financial statements, it has no prescribed format, uses management definitions, and can be organised by branch, product line or project. Its readers are the owner, the managing director and the finance team; a condensed version goes to the board, as described in [[blog/board-reporting-pack/|the board reporting pack]].' },
      { h2: 'What should a management accounts pack include?' },
      { p: 'The table lists the sections in the order we recommend. A small company can fit the whole pack in eight to twelve pages; a group may add one page per entity or segment.' },
      { table: {
        caption: 'Recommended contents of a monthly management report',
        head: ['#', 'Section', 'What it shows', 'Source in the books'],
        rows: [
          ['1', 'One-page summary', 'Headline results, three to five messages, decisions needed', 'Written by the finance manager from the sections below'],
          ['2', 'KPI dashboard', 'The agreed KPIs for the month, last year and budget, with trend', 'KPI workbook or Odoo dashboard'],
          ['3', 'Income statement', 'Month and year to date, actual vs budget vs last year, with variances', 'Profit and Loss with budget and comparison columns'],
          ['4', 'Segment results', 'Revenue and margin by branch, product line or project', 'Analytic accounts'],
          ['5', 'Balance sheet', 'Current month vs prior month and prior year end', 'Balance Sheet report'],
          ['6', 'Cash flow and forecast', 'Cash movement for the month and the forecast for the coming weeks', 'Bank journals and the cash forecast'],
          ['7', 'Working capital', 'Receivable, payable and inventory ageing, top overdue customers', 'Aged receivables, aged payables, inventory reports'],
          ['8', 'Variance commentary', 'Explanation of each material variance and the action taken', 'Written by budget holders, reviewed by finance'],
          ['9', 'Risks and compliance', 'Tax and zakat deadlines, covenant headroom, open issues', 'Compliance calendar and loan agreements'],
          ['10', 'Appendix', 'Detailed schedules, reconciliations status, definitions', 'Close file']
        ]
      } },
      { p: 'The KPI page uses the twelve measures described in [[blog/financial-kpis-for-business-owners/|financial KPIs for business owners]]; the cash section is far more useful when it includes a [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]] rather than only the month just gone.' },
      { h2: 'How should the report be laid out?' },
      { p: 'Layout decides whether the report gets read. Four rules work in practice:' },
      { ul: [
        'Summary first. Put the answer on page one: how the month went, the two or three things that explain it, and what the owner needs to decide.',
        'Same pages, same order, every month. Readers learn where to look; changes in layout hide changes in numbers.',
        'Compare in columns: month actual, month budget, variance, same month last year, then year to date in the same pattern.',
        'Show variances in amount and percentage, and mark only the material ones, using a threshold agreed with the owner, so commentary covers real movements rather than noise.'
      ] },
      { h2: 'What is the difference between a fixed and a flexed budget comparison?' },
      { p: 'A fixed budget comparison sets actual results against the original budget. A flexed budget first adjusts the budget to the actual level of activity, so that variable costs are compared at the volume actually achieved. ACCA’s management accounting syllabus requires students to flex a budget and to calculate variances between the flexed budget, the fixed budget and actual results, and its examiners warn that contribution varies with volume while fixed costs do not.' },
      { p: 'Illustrative example, with invented round numbers: the budget assumed 1,000 units sold at a contribution of 40 per unit (budgeted contribution 40,000). The company sold 1,100 units and earned actual contribution of 41,800. Against the fixed budget, contribution is 1,800 favourable. Flexed to 1,100 units, the budget contribution would be 44,000, so the company earned 2,200 less than it should have at that volume. The fixed comparison says “good month”; the flexed comparison says “volume was good, but price or cost per unit slipped by 2 per unit”. That is the conversation the owner needs. Manufacturers can split it further into material, labour and overhead variances; see [[blog/standard-costing-variance-analysis/|standard costing and variance analysis]].' },
      { h2: 'How do you write variance commentary that explains, not repeats?' },
      { p: 'The most common failure in management reports is commentary that restates the number: “revenue is 8% below budget”. The reader can already see that. Useful commentary follows four steps for each material variance:' },
      { ol: [
        'What moved: the line, the amount and the direction, in one short clause.',
        'Why: the business cause, in operational terms (a delayed contract, a price change, a supplier increase, a timing difference in an accrual).',
        'So what: whether the variance is timing (it will reverse) or permanent, and whether it changes the full-year forecast.',
        'Now what: the action, the owner of the action and the date.'
      ] },
      { p: 'Example of weak commentary: “Selling expenses are 15% over budget.” Example of useful commentary (illustrative): “Selling expenses are over budget mainly because the exhibition planned for next quarter was paid this month. This is timing; the full-year forecast is unchanged. No action required.” The second version takes one more line and saves a meeting.' },
      { quote: 'If the commentary could have been written without talking to anyone in operations, it is not commentary.' },
      { h2: 'When should the monthly report be issued?' },
      { p: 'Set a fixed issue day and hold it. The right day depends on the size of the company and the quality of the close; many owners agree a target such as the tenth working day, then tighten it as the close improves. The timetable that makes this possible is the close itself: bank reconciliations, sub-ledger reconciliations, accruals, stock valuation and review. Our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]] sets out the steps, and [[blog/ai-month-end-close-financial-reporting/|AI in the month-end close]] shows where automation can shorten it.' },
      { p: 'Once the report is issued, lock the period in the accounting system. If an adjustment is found later, post it in the next period and disclose it, rather than silently changing figures already reported.' },
      { h2: 'How do you produce the report from Odoo?' },
      { ul: [
        'Use the Profit and Loss and Balance Sheet reports with comparison periods, and load the budget so actual vs budget columns are available; Odoo’s documentation describes budgets that compare achieved amounts with planned amounts by account or analytic account.',
        'Use analytic plans for branches, projects or product lines, so segment pages come from the same ledger as the totals.',
        'Pull receivable and payable ageing from the standard aged reports, and agree their totals to the balance sheet.',
        'Keep the KPI and commentary pages in a controlled template linked to the exported reports, with a version for each month.'
      ] },
      { p: 'MFT’s free [[tools/templates/|templates library]] includes working files you can adapt, and our [[blog/how-to-prepare-annual-budget/|annual budget guide]] explains how to build the budget the report compares against.' },
      { h2: 'Which mistakes make management reports useless?' },
      { ul: [
        'Reporting before the close is complete, then explaining reversals next month.',
        'No budget, or a budget nobody believes, so variances carry no meaning.',
        'Commentary written by finance alone, without the budget holders.',
        'Too many pages, with the decision buried on page twenty.',
        'Figures that change after issue because the period was not locked.'
      ] },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/business-analysis/|business analysis team]] designs the reporting pack with the owner, maps it to the chart of accounts and analytic plans in Odoo, and builds the template. Our [[services/financial-consulting/|financial consulting team]] and [[services/virtual-cfo/|Virtual CFO service]] prepare and present the report each month, including the variance discussion with management. We report on your books; we do not sign audit opinions. For the choice between outsourced and in-house finance leadership, see [[blog/virtual-cfo-vs-full-time-cfo/|virtual CFO vs full-time CFO]].' },
      { p: 'This article is general information as of 9 December 2026. Management reports have no prescribed legal format; the contents above are professional practice. The example figures are illustrative and invented for teaching.' }
    ],
    faq: [
      { q: 'What is included in monthly management accounts?', a: 'Typically a summary, KPIs, an income statement against budget and last year, segment results, a balance sheet, cash flow with a forecast, working capital ageing, variance commentary and a short risks section. The exact contents should be agreed with the owner or board.' },
      { q: 'What is the difference between management accounts and financial statements?', a: 'Financial statements follow a prescribed framework and are prepared for external users, often annually and audited. Management accounts are internal, monthly, use management definitions and focus on performance against plan, cash and decisions.' },
      { q: 'How long should a monthly management report be?', a: 'Long enough to cover performance, cash and risk, short enough to read in one sitting. For most small and mid-sized companies, eight to twelve pages with a one-page summary is a practical target.' },
      { q: 'What is variance commentary?', a: 'Written explanation of material differences between actual results and budget or prior year. Good commentary states the cause, whether the difference is timing or permanent, its effect on the forecast and the action being taken.' },
      { q: 'What materiality threshold should we use for variances?', a: 'There is no standard threshold. Agree one with the owner, usually a combination of a percentage and an amount, so that commentary covers variances that matter for decisions and ignores noise.' }
    ],
    sources: [
      { label: 'ACCA, Management Accounting (MA/FMA) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/fia/studyguides/ma_fma_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'ACCA, Technical article: All about budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting4.html' },
      { label: 'ACCA, Examiner’s report: Management Accounting (MA/FMA) 2025-26', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/fia/examreports/fma/fma_ma_examiner_report_25-26.pdf' },
      { label: 'AICPA and CIMA, Essential tools for management accountants', url: 'https://www.aicpa-cima.com/resources/article/essential-tools-for-management-accountants' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' }
    ]
  },
  ar: {
    slug: 'monthly-management-report',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى رزمة من صفحات دفتر بيضاء مجلدة كتقرير قصير، تُظهر صفحتها العليا ملخصًا من صفحة واحدة بثلاثة أسطر مميزة، وعلامة سماوية بجوار أكبر انحراف.' },
    date: '2026-12-09',
    title: 'التقرير المالي الشهري للإدارة: محتوياته وترتيبه وكيف تكتب تحليل الانحرافات',
    metaTitle: 'التقرير المالي الشهري للإدارة: المحتويات والنموذج',
    dek: 'التقرير المالي الشهري الجيد يتيح لصاحب الشركة فهم الشهر في عشر دقائق ومعرفة ما يجب أن يقرره. يعرض هذا الدليل محتويات حزمة التقارير الإدارية، وترتيب الصفحات، والجدول الزمني، وطريقة بسيطة لكتابة تعليقات الانحرافات تشرح ولا تكرر.',
    description: 'ماذا يتضمن التقرير المالي الشهري للإدارة: الملخص، والمؤشرات، وقائمة الدخل مقابل الموازنة، والمركز المالي، والنقدية، وكيف تكتب تعليقات الانحرافات.',
    keywords: [
      'التقرير المالي الشهري',
      'التقارير المالية الشهرية للإدارة',
      'نموذج تقرير مالي شهري',
      'تحليل الانحرافات',
      'مقارنة الفعلي بالموازنة',
      'محتويات التقرير المالي',
      'التقارير الإدارية الشهرية'
    ],
    about: ['الحسابات الإدارية', 'التقارير الإدارية', 'تحليل الانحرافات', 'الرقابة بالموازنة', 'تقارير المحاسبة في {lat}Odoo{/lat}'],
    answer: 'التقرير المالي الشهري هو الحزمة القصيرة التي تقدمها الإدارة المالية لصاحب الشركة أو مجلس الإدارة بعد كل إقفال شهري. ويجب أن يحتوي ملخصًا من صفحة واحدة، والمؤشرات، وقائمة الدخل مقابل الموازنة والعام السابق، والمركز المالي، والتدفق النقدي وتوقع النقدية، وأعمار رأس المال العامل، وتعليقات مكتوبة على الانحرافات تشرح الأسباب والإجراءات. يُصدر في يوم ثابت من فترة مقفلة ومغلقة.',
    takeaways: [
      'التقرير الإداري للقرار لا للالتزام النظامي: ابدأ بملخص من صفحة واحدة وبالأرقام القليلة التي تحتاج إجراء.',
      'اعرض دائمًا الفعلي مقابل الموازنة، ومقابل الشهر نفسه من العام السابق، ومن بداية السنة حتى تاريخه؛ ومنهج {lat}ACCA{/lat} في المحاسبة الإدارية يبني الرقابة بالموازنة على هذه المقارنات تحديدًا.',
      'عدّل الموازنة وفق حجم النشاط الفعلي (الموازنة المرنة) حيث يلزم، ليفصل التعليق أثر الحجم عن أثر السعر والتكلفة.',
      'التعليق الجيد على الانحراف يجيب عن أربعة أسئلة: ماذا تحرك، ولماذا، وهل يغير التوقع، وما الإجراء المتخذ.',
      'موثوقية التقرير من موثوقية الإقفال الذي يسبقه: طابِق، وأغلق الفترة، ثم أصدر التقرير.'
    ],
    body: [
      { p: 'في كثير من الشركات يكون التقرير الشهري إما طباعة لميزان المراجعة، وإما ملفًا من أربعين صفحة لا يكمله أحد. فيدير صاحب الشركة النشاط برصيد البنك وبالحدس. والتقرير المالي الشهري الجيد يقع بين الاثنين: قصير بما يكفي لقراءته في جلسة واحدة، وكامل بما يكفي لعرض الأداء والنقدية والمخاطر، ومكتوب بحيث تصحب كل حركة جوهرية تفسيرًا وإجراء.' },
      { p: 'يعرض هذا الدليل ما نضعه في حزمة التقارير الإدارية لأصحاب الشركات ومجالس الإدارة في مصر والسعودية، وترتيب الصفحات، والجدول الزمني، وطريقة كتابة تعليقات الانحرافات. ولا يوجد شكل نظامي ملزم للتقارير الإدارية؛ فما يلي ممارسة مهنية مستندة إلى الرقابة بالموازنة وتحليل الانحرافات كما تدرّسها مناهج {lat}ACCA{/lat} و{lat}CIMA{/lat}.' },
      { h2: 'ما التقرير المالي الشهري للإدارة؟' },
      { p: 'التقرير المالي الشهري (ويسمى أيضًا الحسابات الإدارية أو حزمة التقارير الإدارية) تقرير داخلي يُعد بعد كل إقفال شهري، ويبين أداء المنشأة مقابل خطتها، وأين ذهبت النقدية، وأي المخاطر تحتاج اهتمامًا. وبخلاف القوائم المالية النظامية، ليس له شكل محدد، ويستخدم تعريفات الإدارة، ويمكن تنظيمه حسب الفرع أو خط المنتجات أو المشروع. وقراؤه صاحب الشركة والعضو المنتدب والفريق المالي؛ وتذهب نسخة مختصرة منه إلى مجلس الإدارة كما يصف مقال [[blog/board-reporting-pack/|حزمة تقارير مجلس الإدارة]].' },
      { h2: 'ماذا تتضمن حزمة التقارير المالية الشهرية؟' },
      { p: 'يعرض الجدول الأقسام بالترتيب الذي نوصي به. يمكن للشركة الصغيرة أن تضع الحزمة كاملة في ثماني إلى اثنتي عشرة صفحة؛ وقد تضيف المجموعة صفحة لكل شركة أو قطاع.' },
      { table: {
        caption: 'المحتويات الموصى بها للتقرير المالي الشهري للإدارة',
        head: ['#', 'القسم', 'ماذا يعرض', 'مصدره في الدفاتر'],
        rows: [
          ['{lat}1{/lat}', 'ملخص من صفحة واحدة', 'النتائج الرئيسية، وثلاث إلى خمس رسائل، والقرارات المطلوبة', 'يكتبه المدير المالي من الأقسام التالية'],
          ['{lat}2{/lat}', 'لوحة المؤشرات', 'المؤشرات المتفق عليها للشهر والعام السابق والموازنة مع الاتجاه', 'ملف المؤشرات أو لوحة أودو'],
          ['{lat}3{/lat}', 'قائمة الدخل', 'الشهر ومن بداية السنة، الفعلي مقابل الموازنة والعام السابق مع الانحرافات', 'قائمة الدخل بأعمدة الموازنة والمقارنة'],
          ['{lat}4{/lat}', 'نتائج القطاعات', 'الإيرادات والهامش حسب الفرع أو خط المنتجات أو المشروع', 'الحسابات التحليلية'],
          ['{lat}5{/lat}', 'المركز المالي', 'الشهر الحالي مقابل الشهر السابق ونهاية السنة السابقة', 'تقرير المركز المالي'],
          ['{lat}6{/lat}', 'التدفق النقدي والتوقع', 'حركة النقدية في الشهر والتوقع للأسابيع القادمة', 'يوميات البنوك وتوقع النقدية'],
          ['{lat}7{/lat}', 'رأس المال العامل', 'أعمار الذمم المدينة والدائنة والمخزون، وأكبر العملاء المتأخرين', 'تقارير الأعمار والمخزون'],
          ['{lat}8{/lat}', 'تعليقات الانحرافات', 'تفسير كل انحراف جوهري والإجراء المتخذ', 'يكتبها مسؤولو بنود الموازنة وتراجعها الإدارة المالية'],
          ['{lat}9{/lat}', 'المخاطر والالتزام', 'مواعيد الضرائب والزكاة، وهامش التعهدات البنكية، والمسائل المفتوحة', 'تقويم الالتزام واتفاقيات القروض'],
          ['{lat}10{/lat}', 'الملاحق', 'الجداول التفصيلية، وحالة المطابقات، والتعريفات', 'ملف الإقفال']
        ]
      } },
      { p: 'تستخدم صفحة المؤشرات المقاييس الاثني عشر الموصوفة في [[blog/financial-kpis-for-business-owners/|مؤشرات الأداء المالي لأصحاب الشركات]]؛ وقسم النقدية أنفع بكثير حين يتضمن [[blog/thirteen-week-cash-flow-forecast/|توقع التدفق النقدي لثلاثة عشر أسبوعًا]] لا الشهر المنقضي وحده.' },
      { h2: 'كيف يُرتب التقرير؟' },
      { p: 'الترتيب يحدد هل يُقرأ التقرير أم لا. وأربع قواعد تنجح عمليًا:' },
      { ul: [
        'الملخص أولًا: ضع الإجابة في الصفحة الأولى، كيف كان الشهر، والأمران أو الثلاثة التي تفسره، وما الذي يحتاج صاحب الشركة أن يقرره.',
        'الصفحات نفسها بالترتيب نفسه كل شهر: يتعلم القارئ أين ينظر، وتغيير الترتيب يخفي تغير الأرقام.',
        'المقارنة في أعمدة: فعلي الشهر، وموازنة الشهر، والانحراف، والشهر نفسه من العام السابق، ثم من بداية السنة بالنمط نفسه.',
        'اعرض الانحرافات بالمبلغ والنسبة، وميّز الجوهري منها فقط وفق حد متفق عليه مع صاحب الشركة، ليغطي التعليق الحركات الحقيقية لا الضوضاء.'
      ] },
      { h2: 'ما الفرق بين المقارنة بالموازنة الثابتة والموازنة المرنة؟' },
      { p: 'المقارنة بالموازنة الثابتة تضع النتائج الفعلية مقابل الموازنة الأصلية. أما الموازنة المرنة فتعدّل الموازنة أولًا إلى مستوى النشاط الفعلي، فتُقارن التكاليف المتغيرة عند الحجم المحقق فعلًا. ويطلب منهج المحاسبة الإدارية لدى {lat}ACCA{/lat} من الدارسين تعديل الموازنة وفق الحجم وحساب الانحرافات بين الموازنة المرنة والثابتة والفعلي، ويحذر الممتحنون من أن هامش المساهمة يتغير مع الحجم بينما لا تتغير التكاليف الثابتة.' },
      { p: 'مثال توضيحي بأرقام مختلقة مقربة: افترضت الموازنة بيع {lat}1,000{/lat} وحدة بهامش مساهمة {lat}40{/lat} للوحدة (هامش مساهمة مخطط {lat}40,000{/lat}). باعت الشركة {lat}1,100{/lat} وحدة وحققت هامش مساهمة فعليًا {lat}41,800{/lat}. مقابل الموازنة الثابتة، الانحراف {lat}1,800{/lat} لصالح الشركة. أما بعد تعديل الموازنة إلى {lat}1,100{/lat} وحدة فيصبح هامش المساهمة المخطط {lat}44,000{/lat}، أي أن الشركة حققت {lat}2,200{/lat} أقل مما يجب عند هذا الحجم. المقارنة الثابتة تقول «شهر جيد»، والمرنة تقول «الحجم جيد، لكن السعر أو تكلفة الوحدة تراجع بمقدار {lat}2{/lat} للوحدة». وهذا هو الحوار الذي يحتاجه صاحب الشركة. ويستطيع المصنّعون تفصيله إلى انحرافات المواد والعمالة والتكاليف غير المباشرة؛ راجع [[blog/standard-costing-variance-analysis/|التكاليف المعيارية وتحليل الانحرافات]].' },
      { h2: 'كيف تكتب تعليقات الانحرافات بحيث تشرح ولا تكرر؟' },
      { p: 'أكثر عيوب التقارير الإدارية شيوعًا تعليق يعيد الرقم: «الإيرادات أقل من الموازنة بنسبة {lat}8%{/lat}». القارئ يرى ذلك بالفعل. أما التعليق المفيد فيتبع أربع خطوات لكل انحراف جوهري:' },
      { ol: [
        'ماذا تحرك: البند والمبلغ والاتجاه في عبارة قصيرة.',
        'لماذا: السبب التشغيلي (عقد تأخر، أو تغير سعر، أو زيادة من مورد، أو فرق توقيت في مستحق).',
        'ما الأثر: هل الانحراف توقيت سينعكس أم دائم، وهل يغير توقع السنة كاملة.',
        'ما الإجراء: الإجراء ومسؤوله وتاريخه.'
      ] },
      { p: 'مثال تعليق ضعيف: «مصروفات البيع أعلى من الموازنة بنسبة {lat}15%{/lat}». ومثال تعليق مفيد (توضيحي): «مصروفات البيع أعلى من الموازنة أساسًا لأن المعرض المخطط للربع القادم سُدد هذا الشهر. هذا فرق توقيت، وتوقع السنة كاملة لم يتغير. لا يلزم إجراء». الصيغة الثانية تأخذ سطرًا إضافيًا وتوفر اجتماعًا.' },
      { quote: 'إذا أمكن كتابة التعليق دون التحدث مع أي أحد في العمليات، فهو ليس تعليقًا.' },
      { h2: 'متى يجب إصدار التقرير الشهري؟' },
      { p: 'حدد يوم إصدار ثابتًا والتزم به. واليوم المناسب يتوقف على حجم الشركة وجودة الإقفال؛ ويتفق كثير من أصحاب الشركات على مستهدف مثل يوم العمل العاشر، ثم يقلصونه مع تحسن الإقفال. والجدول الذي يجعل ذلك ممكنًا هو الإقفال نفسه: التسويات البنكية، ومطابقة الدفاتر المساعدة، والمستحقات، وتقييم المخزون، والمراجعة. وتعرض [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في أودو]] الخطوات، ويبين مقال [[blog/ai-month-end-close-financial-reporting/|الذكاء الاصطناعي في الإقفال الشهري]] أين يمكن للأتمتة أن تختصره.' },
      { p: 'وبعد إصدار التقرير أغلق الفترة في النظام المحاسبي. وإذا اكتُشف تعديل لاحقًا فرحّله في الفترة التالية وأفصح عنه، بدلًا من تغيير أرقام سبق عرضها بصمت.' },
      { h2: 'كيف تُخرج التقرير من أودو؟' },
      { ul: [
        'استخدم تقريري قائمة الدخل والمركز المالي مع فترات المقارنة، وحمّل الموازنة لتتاح أعمدة الفعلي مقابل الموازنة؛ ويصف توثيق {lat}Odoo{/lat} الموازنات التي تقارن المبالغ المحققة بالمخططة حسب الحساب أو الحساب التحليلي.',
        'استخدم الخطط التحليلية للفروع أو المشروعات أو خطوط المنتجات، لتأتي صفحات القطاعات من الدفتر نفسه الذي تأتي منه الإجماليات.',
        'استخرج أعمار الذمم المدينة والدائنة من تقارير الأعمار القياسية، وطابق إجمالياتها مع المركز المالي.',
        'احتفظ بصفحات المؤشرات والتعليقات في نموذج مضبوط مرتبط بالتقارير المستخرجة، مع نسخة لكل شهر.'
      ] },
      { p: 'وتتضمن [[tools/templates/|مكتبة النماذج]] المجانية لدى {lat}MFT{/lat} ملفات عمل يمكنك تكييفها، ويشرح دليلنا عن [[blog/how-to-prepare-annual-budget/|إعداد الموازنة التقديرية]] كيف تبني الموازنة التي يقارن بها التقرير.' },
      { h2: 'ما الأخطاء التي تجعل التقارير الإدارية بلا فائدة؟' },
      { ul: [
        'إصدار التقرير قبل اكتمال الإقفال، ثم تفسير القيود العكسية في الشهر التالي.',
        'غياب الموازنة، أو موازنة لا يصدقها أحد، فلا يحمل الانحراف أي معنى.',
        'تعليقات تكتبها الإدارة المالية وحدها دون مسؤولي البنود.',
        'صفحات كثيرة يدفن فيها القرار في الصفحة العشرين.',
        'أرقام تتغير بعد الإصدار لأن الفترة لم تُغلق.'
      ] },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يصمم [[services/business-analysis/|فريق تحليل الأعمال]] في {lat}MFT{/lat} حزمة التقارير مع صاحب الشركة، ويربطها بدليل الحسابات والخطط التحليلية في أودو، ويبني النموذج. ويعد [[services/financial-consulting/|فريق الاستشارات المالية]] وخدمة [[services/virtual-cfo/|المدير المالي الافتراضي]] التقرير ويعرضانه كل شهر، بما في ذلك مناقشة الانحرافات مع الإدارة. نحن نعد التقارير من دفاترك، ولا نوقّع آراء مراجعة. وللمفاضلة بين قيادة مالية خارجية وداخلية راجع [[blog/virtual-cfo-vs-full-time-cfo/|المدير المالي الافتراضي أم المتفرغ]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. ولا يوجد شكل قانوني محدد للتقارير الإدارية؛ فالمحتويات أعلاه ممارسة مهنية. وأرقام المثال توضيحية مختلقة لأغراض التعليم.' }
    ],
    faq: [
      { q: 'ماذا تتضمن التقارير المالية الشهرية للإدارة؟', a: 'عادة ملخصًا، ومؤشرات أداء، وقائمة دخل مقابل الموازنة والعام السابق، ونتائج القطاعات، ومركزًا ماليًا، وتدفقًا نقديًا مع توقع، وأعمار رأس المال العامل، وتعليقات الانحرافات، وقسمًا قصيرًا للمخاطر. ويُتفق على المحتوى الدقيق مع صاحب الشركة أو مجلس الإدارة.' },
      { q: 'ما الفرق بين التقارير الإدارية والقوائم المالية؟', a: 'القوائم المالية تتبع إطارًا محددًا وتُعد لمستخدمين خارجيين، غالبًا سنويًا ومراجعة. أما التقارير الإدارية فداخلية وشهرية، تستخدم تعريفات الإدارة، وتركز على الأداء مقابل الخطة والنقدية والقرارات.' },
      { q: 'كم صفحة يجب أن يكون التقرير المالي الشهري؟', a: 'بما يكفي لتغطية الأداء والنقدية والمخاطر، وبقِصر يسمح بقراءته في جلسة واحدة. ولمعظم الشركات الصغيرة والمتوسطة، ثماني إلى اثنتي عشرة صفحة مع ملخص من صفحة واحدة مستهدف عملي.' },
      { q: 'ما المقصود بتحليل الانحرافات؟', a: 'تفسير مكتوب للفروق الجوهرية بين النتائج الفعلية والموازنة أو العام السابق. والتعليق الجيد يذكر السبب، وهل الفرق توقيت أم دائم، وأثره على التوقع، والإجراء المتخذ.' },
      { q: 'ما حد الأهمية النسبية المناسب للانحرافات؟', a: 'لا يوجد حد قياسي. اتفق مع صاحب الشركة على حد، عادة يجمع بين نسبة ومبلغ، ليغطي التعليق الانحرافات المهمة للقرار ويتجاهل الضوضاء.' }
    ],
    sources: [
      { label: 'ACCA, Management Accounting (MA/FMA) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/fia/studyguides/ma_fma_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'ACCA, Technical article: All about budgeting', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/budgeting4.html' },
      { label: 'ACCA, Examiner’s report: Management Accounting (MA/FMA) 2025-26', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/fia/examreports/fma/fma_ma_examiner_report_25-26.pdf' },
      { label: 'AICPA and CIMA, Essential tools for management accountants', url: 'https://www.aicpa-cima.com/resources/article/essential-tools-for-management-accountants' },
      { label: 'Odoo documentation, Budgets (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation, Analytic accounting (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' }
    ]
  }
};
