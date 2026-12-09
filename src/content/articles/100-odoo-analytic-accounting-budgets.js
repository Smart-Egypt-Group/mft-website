// 100. Analytic accounting and budgets in Odoo: analytic plans, applicability, distribution and distribution models, analytic and financial budgets, budget vs actual (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-analytic-accounting-budgets',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core and split into labelled streams for departments, projects and branches, landing on a white ledger page with a budget column beside an actual column and the variance cell highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Odoo analytic accounting and budgets: plans, cost centres and budget vs actual',
    metaTitle: 'Odoo Analytic Accounting and Budgets: Setup Guide',
    dek: 'Analytic accounting is how Odoo answers the questions the general ledger cannot: which branch, which project, which product line made money. Budgets then compare plan with actual. Here is how plans, distribution and budgets work, and the design rules that keep the reports trustworthy.',
    description: 'Odoo analytic accounting and budgets: analytic plans, cost centres, mandatory distribution, distribution models and budget vs actual reporting.',
    keywords: [
      'Odoo analytic accounting and budgets',
      'Odoo analytic plans',
      'cost centres in Odoo',
      'Odoo analytic distribution model',
      'Odoo budget vs actual report',
      'Odoo analytic budget committed achieved',
      'Odoo financial budget profit and loss'
    ],
    about: ['Odoo analytic accounting', 'Odoo analytic plans and distribution models', 'Odoo analytic budgets', 'Odoo financial budgets', 'Management accounting and cost centres'],
    answer: 'Odoo analytic accounting and budgets work together: analytic plans group analytic accounts such as departments, projects or branches; each journal item carries an analytic distribution, which can be mandatory and filled automatically by distribution models; analytic budgets then compare budgeted amounts with committed and achieved figures, while financial budgets sit on the profit and loss report by general ledger account.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, analytic plans can be optional, mandatory or unavailable, and applicability rules can target account prefixes, document types, product categories and companies.',
      'Distribution percentages apply per plan: each plan totals 100% on its own, so one line can be split by department and by project at the same time.',
      'Distribution models fill the analytic distribution automatically from the account prefix, partner, product, categories or company, which is the main defence against blank or wrong tags.',
      'Analytic budgets show Budgeted, Committed (achieved plus confirmed purchase orders not yet billed) and Achieved; purchase order lines that exceed an open budget are highlighted in red.',
      'Financial budgets are entered on the profit and loss report by account and show a percentage column against actual.',
      'Design the analytic structure before go-live; tagging history afterwards is slow and rarely complete.'
    ],
    body: [
      { p: 'Every owner eventually asks a question the chart of accounts cannot answer: is the Jeddah branch profitable, what did the new product line really cost, which project is eating the margin? Adding more ledger accounts is the wrong answer; it makes the chart unreadable and the tax mapping fragile. Odoo analytic accounting and budgets answer these questions in a second dimension. This guide explains how they work as documented in Odoo 19 and 20 documentation as of 9 December 2026, and the design rules we apply for companies in Egypt and Saudi Arabia.' },
      { h2: 'What is analytic accounting in Odoo?' },
      { p: 'Analytic accounting in Odoo is a second classification of journal items, separate from the general ledger account, that tracks costs and revenues by department, project, branch, product line or any other axis you define. You enable it in the Accounting settings under Analytics, and from then on invoices, bills and journal entries can carry an analytic distribution.' },
      { p: 'The general ledger answers “what kind of cost is this”; the analytic distribution answers “who or what is it for”. Keep the two separate. Our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|the Odoo chart of accounts for Egypt and Saudi Arabia]] explains why branch or project codes should not be built into the account code.' },
      { h2: 'How do analytic plans work in Odoo?' },
      { p: 'Analytic plans in Odoo group analytic accounts into axes of analysis. A company might have a Departments plan (finance, sales, production), a Projects plan, and a Branches plan (Cairo, Alexandria, Riyadh). Each plan must contain at least one analytic account, and plans can have subplans for a hierarchy, such as region above branch.' },
      { table: {
        caption: 'Analytic plan settings in Odoo, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Setting', 'What it does', 'How we use it'],
        rows: [
          ['Default applicability', 'Optional, Mandatory or Unavailable when creating journal entries', 'Mandatory for the plan management reports depend on, usually cost centre'],
          ['Applicability lines: domain', 'Limits the rule to certain accounting documents', 'Mandatory on vendor bills and expense entries, optional on customer invoices if revenue is tracked differently'],
          ['Applicability lines: financial account prefixes', 'Applies the rule to accounts beginning with given digits', 'Mandatory for expense account prefixes, unavailable for balance sheet prefixes'],
          ['Applicability lines: product category', 'Applies the rule by product category', 'Mandatory for categories that drive project or product line profitability'],
          ['Company', 'Restricts the plan to one company in a multi-company database', 'Shared plans for group-wide departments, company plans for local projects'],
          ['Subplans', 'Parent and child plans', 'Region above branch, or programme above project']
        ]
      } },
      { p: 'Applicability lines always override the default. That gives precise control: an analytic tag can be required on every expense, forbidden on bank and VAT accounts, and optional elsewhere. Forbidding analytic tags on balance sheet accounts removes a frequent source of noise in management reports.' },
      { h2: 'How does analytic distribution work?' },
      { p: 'Analytic distribution in Odoo splits the amount of a journal item across one or more analytic accounts by percentage. In the analytic window, each plan appears as a column and the percentages apply independently per plan, so each plan totals 100% on its own. A single rent line can therefore be split 70% Cairo and 30% Alexandria in the Branches plan, and 100% Administration in the Departments plan.' },
      { p: 'Distribution can be entered on invoices and bills, or applied in bulk to selected journal items from the journal items list. Bulk editing is useful for corrections; it should not be the normal process, because it happens after the fact and depends on someone remembering.' },
      { h3: 'Analytic distribution models: tagging without relying on memory' },
      { p: 'Analytic distribution models apply a distribution automatically when all the conditions you set are met. Conditions can include account prefixes, partner, product, company, partner category and product category, and models can be combined and sequenced across different plans. Odoo’s own example distributes every item posted to a utilities account 60% to manufacturing, 30% to marketing and 10% to administration.' },
      { ul: [
        'Use account prefixes for allocations that follow the type of cost, such as utilities or rent.',
        'Use the partner for shared services billed by one supplier, such as a cloud or telecom provider.',
        'Use the product or product category when the item itself tells you the project or product line.',
        'Review the models every quarter; an outdated split is applied silently to every new bill.'
      ] },
      { h2: 'How do budgets work in Odoo?' },
      { p: 'Budgets in Odoo come in two kinds. Analytic budgets track departments, projects or other groups through analytic accounts. Financial budgets are tied to general ledger accounts on the profit and loss report and look at the company as a whole. Analytic budgets need Budget Management enabled in the Accounting settings, and plans and accounts configured first.' },
      { h3: 'Analytic budgets: budgeted, committed, achieved' },
      { p: 'An analytic budget has a name, a period, a type and budget lines, one per analytic account, with the amount in the Budgeted column. Once the budget is opened, Odoo adds two columns computed from the analytic distribution of journal items in the period:' },
      { ul: [
        'Achieved: the actual result from confirmed journal entries for that analytic account.',
        'Committed: the achieved amount plus confirmed purchase orders that have not yet been billed.',
        'Theoretical (optional column): what should have been spent or received by today, given the budget dates.'
      ] },
      { p: 'Committed is the column finance managers in growing companies most often lack. It shows spending that is already agreed but not yet in the ledger, so the budget owner sees the overrun before the bill arrives. Odoo also highlights in red a purchase order line that exceeds an open budget, and shows a Budget smart button on requests for quotation and purchase orders that carry an analytic distribution. Combined with the approval rules in our guide to [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]], this turns the budget into a control rather than a report.' },
      { p: 'Budgets can be revised: Reset to Draft overwrites the open budget, while Revise creates a new version and marks the original as revised, which keeps an audit trail of budget changes. The Generate option creates monthly, quarterly or yearly budgets between two dates for the selected plans. The Budget Report under Accounting reporting lets you filter, group, drill down to transactions and export.' },
      { h3: 'Financial budgets on the profit and loss' },
      { p: 'A financial budget is created from the profit and loss report: choose the period, click Budget, name it, and enter amounts per account. A budget column appears beside the balance, with a percentage column showing progress. Several financial budgets can be created for comparison, such as an original budget and a reforecast.' },
      { h2: 'How do you report budget vs actual in Odoo?' },
      { p: 'You report budget vs actual in Odoo from the Budget Report for analytic budgets, and from the profit and loss report with the budget column for financial budgets. The figures are only as good as the tagging underneath, so we run three checks before any budget review meeting.' },
      { ol: [
        'Untagged items: filter journal items on expense accounts with no analytic distribution for the mandatory plan, and correct them before the review.',
        'Distribution totals: compare total expenses by plan with total expenses in the ledger; a difference means items are missing from the plan.',
        'Committed reality: review open purchase orders included in Committed, and close those that will never be billed, or the budget looks spent when it is not.'
      ] },
      { quote: 'A budget report that nobody trusts is worse than none: people stop reading it and start keeping their own spreadsheet.' },
      { h2: 'What design rules make Odoo analytic reports reliable?' },
      { ul: [
        'Limit the number of plans to the questions management actually asks; three well-kept plans beat eight half-used ones.',
        'Make the core plan mandatory on expense accounts from day one, and unavailable on balance sheet accounts.',
        'Name analytic accounts the way managers speak, and give each a responsible owner.',
        'Align the budget structure with the analytic structure, so every budget line maps to accounts that are actually tagged.',
        'In a group, decide which plans are shared across companies and which are local; our guide to [[blog/odoo-multi-company-consolidation/|Odoo multi-company consolidation]] covers the group side.',
        'Allocate payroll cost through the analytic distribution of payroll entries rather than manual journals, so the [[blog/month-end-close-checklist-odoo/|month-end close]] does not depend on a spreadsheet.'
      ] },
      { p: 'Manufacturing companies use the same tools for production cost centres; our guide to [[blog/odoo-manufacturing-costing/|manufacturing costing in Odoo]] shows where analytic accounting meets work centre costs. The [[tools/odoo-scope-estimator/|Odoo scope estimator]] helps size the analytic and budgeting work in a new implementation.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] designs analytic structures, budgets and management reports for companies in Egypt and Saudi Arabia. Our [[services/virtual-cfo/|virtual CFO service]] then uses them in monthly budget reviews for Egyptian clients.' },
      { p: 'This article is general information as of 9 December 2026. Menus and features vary between Odoo versions and editions; confirm them in your own database before relying on a step.' }
    ],
    faq: [
      { q: 'What is the difference between an analytic plan and an analytic account in Odoo?', a: 'An analytic plan is an axis of analysis, such as departments or projects. Analytic accounts are the items inside it, such as Finance or Project A. Each plan must contain at least one analytic account, and plans can have subplans for a hierarchy.' },
      { q: 'How do I make cost centres mandatory in Odoo?', a: 'Set the plan’s default applicability to Mandatory, or add applicability lines that make it mandatory for specific account prefixes, documents or product categories. Entries without an analytic account in that plan then cannot be confirmed.' },
      { q: 'What does Committed mean in an Odoo budget?', a: 'Committed is the achieved amount from confirmed journal entries plus confirmed purchase orders that have not yet been billed. It shows spending already agreed but not yet recorded in the ledger.' },
      { q: 'Can I compare budget and actual by general ledger account in Odoo?', a: 'Yes. Financial budgets are created on the profit and loss report by account, and show a budget column and a percentage column beside the actual balance. Analytic budgets compare by analytic account instead.' },
      { q: 'Can one invoice line be split across a department and a project at the same time?', a: 'Yes. Analytic distribution percentages apply independently per plan, so a line can be 100% in one department and split across two projects, with each plan totalling 100%.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Analytic accounting (plans, applicability, distribution, distribution models)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo documentation 20.0, Budgets (analytic budgets, committed and achieved, financial budgets)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'Odoo documentation 19.0, Analytic accounting', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo documentation 19.0, Budgets', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' }
    ]
  },
  ar: {
    slug: 'odoo-analytic-accounting-budgets',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة وتتفرع إلى مسارات للإدارات والمشروعات والفروع، تستقر على صفحة دفتر بيضاء فيها عمود للموازنة بجوار عمود للفعلي، مع إبراز خلية الانحراف باللون السماوي.' },
    date: '2026-12-09',
    title: 'المحاسبة التحليلية في أودو والموازنات: الخطط التحليلية ومراكز التكلفة والموازنة مقابل الفعلي',
    metaTitle: 'المحاسبة التحليلية في أودو والموازنات',
    dek: 'المحاسبة التحليلية هي طريقة {lat}Odoo{/lat} للإجابة عن أسئلة لا يجيب عنها الأستاذ العام: أي فرع وأي مشروع وأي خط منتجات حقق ربحًا. ثم تقارن الموازنات الخطة بالفعلي. نشرح كيف تعمل الخطط والتوزيع والموازنات، وقواعد التصميم التي تحافظ على موثوقية التقارير.',
    description: 'المحاسبة التحليلية في أودو: الخطط التحليلية، ومراكز التكلفة، والتوزيع الإلزامي، ونماذج التوزيع، والموازنات التحليلية والمالية، ومقارنة الموازنة بالفعلي.',
    keywords: [
      'المحاسبة التحليلية في أودو',
      'مراكز التكلفة في أودو',
      'الموازنة التقديرية في أودو',
      'الحسابات التحليلية أودو',
      'تقرير الموازنة مقابل الفعلي',
      'نموذج التوزيع التحليلي',
      'مراكز الربحية والمشروعات في أودو'
    ],
    about: ['المحاسبة التحليلية في {lat}Odoo{/lat}', 'الخطط التحليلية ونماذج التوزيع في {lat}Odoo{/lat}', 'الموازنات التحليلية في {lat}Odoo{/lat}', 'الموازنات المالية في {lat}Odoo{/lat}', 'المحاسبة الإدارية ومراكز التكلفة'],
    answer: 'تعمل المحاسبة التحليلية في أودو مع الموازنات معًا: تجمع الخطط التحليلية حسابات تحليلية مثل الإدارات والمشروعات والفروع، ويحمل كل بند يومية توزيعًا تحليليًا يمكن جعله إلزاميًا وتعبئته تلقائيًا بنماذج التوزيع، ثم تقارن الموازنات التحليلية المبالغ المقدرة بالملتزم به والمحقق، بينما تُعد الموازنات المالية على قائمة الأرباح والخسائر حسب حساب الأستاذ العام.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، يمكن جعل الخطة التحليلية اختيارية أو إلزامية أو غير متاحة، وتستهدف قواعد التطبيق بادئات الحسابات وأنواع المستندات وفئات الأصناف والشركات.',
      'نسب التوزيع تُطبق لكل خطة على حدة: كل خطة مجموعها {lat}100%{/lat} مستقلة، فيمكن توزيع السطر الواحد حسب الإدارة وحسب المشروع معًا.',
      'تعبئ نماذج التوزيع التوزيع التحليلي تلقائيًا بحسب بادئة الحساب أو الشريك أو الصنف أو الفئات أو الشركة، وهي خط الدفاع الأول ضد البنود غير المصنفة أو المصنفة خطأ.',
      'تعرض الموازنة التحليلية المقدّر والملتزم به (المحقق مضافًا إليه أوامر الشراء المعتمدة غير المفوترة) والمحقق، ويُظلل باللون الأحمر سطر أمر الشراء الذي يتجاوز موازنة مفتوحة.',
      'تُعد الموازنات المالية على قائمة الأرباح والخسائر حسب الحساب، وتظهر نسبة الإنجاز مقابل الفعلي.',
      'صمّم الهيكل التحليلي قبل التشغيل؛ فتصنيف التاريخ لاحقًا بطيء ونادرًا ما يكتمل.'
    ],
    body: [
      { p: 'يسأل كل مالك في وقت ما سؤالًا لا يجيب عنه دليل الحسابات: هل فرع جدة رابح؟ كم كلّف خط المنتجات الجديد فعلًا؟ أي مشروع يأكل الهامش؟ والإجابة الخاطئة هي إضافة حسابات جديدة في الأستاذ العام؛ فهذا يجعل الدليل غير مقروء وربط الضرائب هشًا. أما المحاسبة التحليلية في أودو والموازنات فتجيب عن هذه الأسئلة في بُعد ثانٍ. يشرح هذا الدليل كيف تعمل وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وقواعد التصميم التي نطبقها للشركات في مصر والسعودية.' },
      { h2: 'ما المحاسبة التحليلية في أودو؟' },
      { p: 'المحاسبة التحليلية في {lat}Odoo{/lat} تصنيف ثانٍ لبنود اليومية، منفصل عن حساب الأستاذ العام، يتتبع التكاليف والإيرادات حسب الإدارة أو المشروع أو الفرع أو خط المنتجات أو أي محور تحدده. تُفعَّل من إعدادات المحاسبة في قسم التحليلات، ومن بعدها تحمل الفواتير وفواتير الموردين وقيود اليومية توزيعًا تحليليًا.' },
      { p: 'الأستاذ العام يجيب: ما نوع هذه التكلفة؟ والتوزيع التحليلي يجيب: لمن أو لأي شيء هي؟ فأبقِ الاثنين منفصلين. ويشرح دليل [[blog/odoo-chart-of-accounts-egypt-saudi/|شجرة الحسابات في أودو لمصر والسعودية]] لماذا لا يُدمج رمز الفرع أو المشروع في كود الحساب.' },
      { h2: 'كيف تعمل الخطط التحليلية في أودو؟' },
      { p: 'تجمع الخطط التحليلية في {lat}Odoo{/lat} الحسابات التحليلية في محاور للتحليل. قد يكون للشركة خطة للإدارات (المالية والمبيعات والإنتاج)، وخطة للمشروعات، وخطة للفروع (القاهرة والإسكندرية والرياض). ولا بد أن تضم كل خطة حسابًا تحليليًا واحدًا على الأقل، ويمكن إنشاء خطط فرعية لبناء تسلسل هرمي، كالمنطقة فوق الفرع.' },
      { table: {
        caption: 'إعدادات الخطة التحليلية في {lat}Odoo{/lat}، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['الإعداد', 'ما يفعله', 'كيف نستخدمه'],
        rows: [
          ['التطبيق الافتراضي', 'اختيارية أو إلزامية أو غير متاحة عند إنشاء القيود', 'إلزامية للخطة التي تعتمد عليها التقارير الإدارية، وهي عادة مراكز التكلفة'],
          ['قواعد التطبيق: النطاق', 'يقصر القاعدة على مستندات محاسبية معينة', 'إلزامية على فواتير الموردين وقيود المصروفات، واختيارية على فواتير العملاء إن كانت الإيرادات تُتابع بطريقة أخرى'],
          ['قواعد التطبيق: بادئات الحسابات', 'تطبق القاعدة على الحسابات التي تبدأ بأرقام معينة', 'إلزامية لبادئات المصروفات، وغير متاحة لبادئات الميزانية'],
          ['قواعد التطبيق: فئة الصنف', 'تطبق القاعدة حسب فئة الصنف', 'إلزامية للفئات التي تحدد ربحية المشروع أو خط المنتجات'],
          ['الشركة', 'تقصر الخطة على شركة واحدة في قاعدة متعددة الشركات', 'خطط مشتركة للإدارات على مستوى المجموعة، وخطط خاصة للمشروعات المحلية'],
          ['الخطط الفرعية', 'خطط أم وخطط تابعة', 'المنطقة فوق الفرع، أو البرنامج فوق المشروع']
        ]
      } },
      { p: 'وقواعد التطبيق تتقدم دائمًا على الإعداد الافتراضي، مما يمنح تحكمًا دقيقًا: يمكن اشتراط التصنيف التحليلي على كل مصروف، ومنعه على حسابات البنوك والضريبة، وجعله اختياريًا في غير ذلك. ومنع التصنيف على حسابات الميزانية يزيل مصدرًا متكررًا للتشويش في التقارير الإدارية.' },
      { h2: 'كيف يعمل التوزيع التحليلي؟' },
      { p: 'يوزع التوزيع التحليلي في {lat}Odoo{/lat} مبلغ بند اليومية على حساب تحليلي أو أكثر بالنسبة المئوية. وفي نافذة التوزيع تظهر كل خطة في عمود، وتُطبق النسب لكل خطة باستقلال، فيكون مجموع كل خطة {lat}100%{/lat} وحدها. فسطر الإيجار الواحد يمكن توزيعه {lat}70%{/lat} للقاهرة و{lat}30%{/lat} للإسكندرية في خطة الفروع، و{lat}100%{/lat} للإدارة العامة في خطة الإدارات.' },
      { p: 'ويمكن إدخال التوزيع على الفواتير وفواتير الموردين، أو تطبيقه دفعة واحدة على بنود يومية مختارة من قائمة البنود. والتعديل الجماعي مفيد للتصحيح، لكنه لا يصلح إجراءً معتادًا لأنه يأتي بعد الحدث ويعتمد على تذكر أحدهم.' },
      { h3: 'نماذج التوزيع التحليلي: تصنيف لا يعتمد على الذاكرة' },
      { p: 'تطبق نماذج التوزيع التحليلي توزيعًا تلقائيًا عند تحقق كل الشروط المحددة. ويمكن أن تشمل الشروط بادئات الحسابات والشريك والصنف والشركة وفئة الشريك وفئة الصنف، ويمكن الجمع بين النماذج وترتيبها عبر خطط مختلفة. ومثال {lat}Odoo{/lat} نفسه يوزع كل بند يُرحّل على حساب المرافق بنسبة {lat}60%{/lat} للتصنيع و{lat}30%{/lat} للتسويق و{lat}10%{/lat} للإدارة.' },
      { ul: [
        'استخدم بادئات الحسابات للتوزيعات التي تتبع نوع التكلفة، كالمرافق والإيجار.',
        'استخدم الشريك للخدمات المشتركة التي يصدرها مورد واحد، كمزود الخدمات السحابية أو الاتصالات.',
        'استخدم الصنف أو فئته حين يدل الصنف نفسه على المشروع أو خط المنتجات.',
        'راجع النماذج كل ربع سنة؛ فالنسبة القديمة تُطبق بصمت على كل فاتورة جديدة.'
      ] },
      { h2: 'كيف تعمل الموازنات في أودو؟' },
      { p: 'للموازنات في {lat}Odoo{/lat} نوعان. الموازنات التحليلية تتابع الإدارات والمشروعات والمجموعات الأخرى من خلال الحسابات التحليلية. والموازنات المالية ترتبط بحسابات الأستاذ العام في قائمة الأرباح والخسائر وتنظر إلى الشركة ككل. وتحتاج الموازنات التحليلية إلى تفعيل إدارة الموازنات في إعدادات المحاسبة، وإعداد الخطط والحسابات مسبقًا.' },
      { h3: 'الموازنة التحليلية: المقدّر والملتزم به والمحقق' },
      { p: 'للموازنة التحليلية اسم وفترة ونوع وأسطر، لكل حساب تحليلي سطر يُدخل فيه المبلغ في عمود المقدّر. وبعد فتح الموازنة يضيف النظام عمودين يُحسبان من التوزيع التحليلي لبنود اليومية في الفترة:' },
      { ul: [
        'المحقق: النتيجة الفعلية من قيود اليومية المعتمدة لذلك الحساب التحليلي.',
        'الملتزم به: المحقق مضافًا إليه أوامر الشراء المعتمدة التي لم تُفوتر بعد.',
        'النظري (عمود اختياري): ما كان ينبغي إنفاقه أو تحصيله حتى اليوم قياسًا إلى تواريخ الموازنة.'
      ] },
      { p: 'وعمود الملتزم به هو أكثر ما ينقص المديرين الماليين في الشركات النامية. فهو يُظهر إنفاقًا اتُّفق عليه ولم يصل إلى الدفاتر، فيرى صاحب الموازنة التجاوز قبل وصول الفاتورة. ويظلل النظام كذلك باللون الأحمر سطر أمر الشراء الذي يتجاوز موازنة مفتوحة، ويُظهر زر الموازنة في طلبات عروض الأسعار وأوامر الشراء التي تحمل توزيعًا تحليليًا. ومع قواعد الاعتماد الواردة في دليل [[blog/segregation-of-duties-odoo/|الفصل بين المهام في أودو]] تتحول الموازنة من تقرير إلى ضابط رقابي.' },
      { p: 'ويمكن تعديل الموازنة: فإعادتها إلى المسودة تستبدل الموازنة المفتوحة، أما المراجعة فتنشئ إصدارًا جديدًا وتعلّم الأصلية بأنها رُوجعت، فيبقى أثر تدقيقي لتعديلات الموازنة. ويُنشئ خيار التوليد موازنات شهرية أو ربع سنوية أو سنوية بين تاريخين للخطط المختارة. ويتيح تقرير الموازنة في تقارير المحاسبة التصفية والتجميع والتعمق حتى المعاملة والتصدير.' },
      { h3: 'الموازنات المالية على قائمة الأرباح والخسائر' },
      { p: 'تُنشأ الموازنة المالية من تقرير الأرباح والخسائر: تختار الفترة، وتضغط زر الموازنة، وتسميها، وتُدخل المبالغ لكل حساب. فيظهر عمود للموازنة بجوار الرصيد، ومعه عمود نسبة يبين الإنجاز. ويمكن إنشاء أكثر من موازنة مالية للمقارنة، كالموازنة الأصلية والتوقع المحدّث.' },
      { h2: 'كيف تعرض الموازنة مقابل الفعلي في أودو؟' },
      { p: 'تعرض الموازنة مقابل الفعلي في {lat}Odoo{/lat} من تقرير الموازنة للموازنات التحليلية، ومن تقرير الأرباح والخسائر بعمود الموازنة للموازنات المالية. والأرقام لا تكون أفضل من التصنيف الذي تحتها، لذلك نجري ثلاثة فحوص قبل أي اجتماع لمراجعة الموازنة.' },
      { ol: [
        'البنود غير المصنفة: صفِّ بنود اليومية على حسابات المصروفات التي تخلو من توزيع للخطة الإلزامية، وصحّحها قبل المراجعة.',
        'مجاميع التوزيع: قارن إجمالي المصروفات حسب الخطة بإجمالي المصروفات في الأستاذ العام؛ والفرق يعني أن بنودًا خارج الخطة.',
        'حقيقة الملتزم به: راجع أوامر الشراء المفتوحة الداخلة في الملتزم به، وأغلق ما لن يُفوتر أبدًا، وإلا بدت الموازنة مستنفدة وهي ليست كذلك.'
      ] },
      { quote: 'تقرير موازنة لا يثق به أحد أسوأ من عدم وجوده: يتوقف الناس عن قراءته ويبدأ كل منهم جدوله الخاص.' },
      { h2: 'ما قواعد التصميم التي تجعل تقارير أودو التحليلية موثوقة؟' },
      { ul: [
        'اقصر عدد الخطط على الأسئلة التي تطرحها الإدارة فعلًا؛ فثلاث خطط منضبطة أفضل من ثماني خطط نصف مستخدمة.',
        'اجعل الخطة الأساسية إلزامية على حسابات المصروفات من اليوم الأول، وغير متاحة على حسابات الميزانية.',
        'سمِّ الحسابات التحليلية كما يتحدث المديرون، وحدد لكل منها مسؤولًا.',
        'وافق بين هيكل الموازنة والهيكل التحليلي، بحيث يقابل كل سطر موازنة حسابات تُصنف فعلًا.',
        'في المجموعات، حدد الخطط المشتركة بين الشركات والخطط المحلية؛ ويغطي دليل [[blog/odoo-multi-company-consolidation/|القوائم المالية الموحدة في أودو]] جانب المجموعة.',
        'وزّع تكلفة الرواتب من خلال التوزيع التحليلي لقيود الرواتب لا بقيود يدوية، حتى لا يعتمد [[blog/month-end-close-checklist-odoo/|الإقفال الشهري]] على جدول خارجي.'
      ] },
      { p: 'وتستخدم الشركات الصناعية الأدوات نفسها لمراكز تكلفة الإنتاج؛ ويبين دليل [[blog/odoo-manufacturing-costing/|تكاليف التصنيع في أودو]] أين تلتقي المحاسبة التحليلية بتكاليف مراكز العمل. وتساعد [[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] في تقدير حجم أعمال المحاسبة التحليلية والموازنات في تطبيق جديد.' },
      { p: 'يصمم [[services/odoo-erp/|فريق أودو في MFT]] الهياكل التحليلية والموازنات والتقارير الإدارية للشركات في مصر والسعودية، وتستخدمها [[services/virtual-cfo/|خدمة المدير المالي الافتراضي]] بعد ذلك في مراجعات الموازنة الشهرية لعملائنا في مصر.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. تختلف القوائم والخصائص بين إصدارات {lat}Odoo{/lat} وأنواع الاشتراك؛ فتحقق منها في قاعدة بياناتك قبل الاعتماد على أي خطوة.' }
    ],
    faq: [
      { q: 'ما الفرق بين الخطة التحليلية والحساب التحليلي في أودو؟', a: 'الخطة التحليلية محور للتحليل مثل الإدارات أو المشروعات، والحسابات التحليلية هي العناصر داخلها مثل الإدارة المالية أو المشروع أ. ولا بد أن تضم كل خطة حسابًا تحليليًا واحدًا على الأقل، ويمكن إنشاء خطط فرعية لتسلسل هرمي.' },
      { q: 'كيف أجعل مراكز التكلفة إلزامية في أودو؟', a: 'اجعل التطبيق الافتراضي للخطة إلزاميًا، أو أضف قواعد تطبيق تجعلها إلزامية لبادئات حسابات أو مستندات أو فئات أصناف معينة. وعندها لا يمكن اعتماد قيد يخلو من حساب تحليلي في تلك الخطة.' },
      { q: 'ماذا يعني عمود الملتزم به في موازنة أودو؟', a: 'الملتزم به هو المحقق من قيود اليومية المعتمدة مضافًا إليه أوامر الشراء المعتمدة التي لم تُفوتر بعد، فيُظهر إنفاقًا اتُّفق عليه ولم يُسجل في الدفاتر.' },
      { q: 'هل يمكن مقارنة الموازنة بالفعلي حسب حساب الأستاذ العام في أودو؟', a: 'نعم. تُنشأ الموازنات المالية على تقرير الأرباح والخسائر حسب الحساب، وتعرض عمود موازنة وعمود نسبة بجوار الرصيد الفعلي. أما الموازنات التحليلية فتقارن حسب الحساب التحليلي.' },
      { q: 'هل يمكن توزيع سطر الفاتورة على إدارة ومشروع في الوقت نفسه؟', a: 'نعم. نسب التوزيع التحليلي تُطبق لكل خطة باستقلال، فيمكن أن يكون السطر {lat}100%{/lat} لإدارة واحدة وموزعًا على مشروعين، ومجموع كل خطة {lat}100%{/lat}.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، المحاسبة التحليلية (الخطط والتطبيق والتوزيع ونماذج التوزيع)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، الموازنات (التحليلية والملتزم به والمحقق والموازنات المالية)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/reporting/budget.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، المحاسبة التحليلية', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الموازنات', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/budget.html' }
    ]
  }
};
