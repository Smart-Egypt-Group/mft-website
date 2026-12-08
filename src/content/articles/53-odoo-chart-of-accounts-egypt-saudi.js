// 53. Chart of accounts in Odoo for Egyptian and Saudi companies: codes, types, groups, analytic plans, tax accounts, numbering rules and a sample structure
module.exports = {
  en: {
    slug: 'odoo-chart-of-accounts-egypt-saudi',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page arranged as a numbered tree of accounts, classes branching into groups and accounts, with tax accounts for Egypt and Saudi Arabia marked in cyan on a navy background.' },
    date: '2027-03-16',
    title: 'Chart of accounts in Odoo for Egyptian and Saudi companies: structure and numbering rules',
    metaTitle: 'Odoo Chart of Accounts for Egypt and Saudi Arabia',
    dek: 'Odoo installs a default chart of accounts with each localization, but few companies should go live with it unchanged. This guide explains how Odoo uses codes, types and groups, the numbering rules we apply, the accounts Egyptian and Saudi companies need, and a sample structure.',
    description: 'How to structure the Odoo chart of accounts for an Egyptian or Saudi company: codes, account types, groups, analytic plans, tax accounts and a sample.',
    keywords: [
      'Odoo chart of accounts Egypt',
      'Odoo chart of accounts Saudi Arabia',
      'chart of accounts structure and numbering',
      'Odoo account types and groups',
      'chart of accounts template Odoo',
      'Odoo analytic accounting cost centres'
    ],
    about: [
      'Chart of accounts',
      'Odoo Accounting',
      'Odoo fiscal localization packages (l10n_eg, l10n_sa)',
      'Egyptian Accounting Standards',
      'IFRS as endorsed in Saudi Arabia (SOCPA)'
    ],
    answer: 'A good chart of accounts in Odoo for an Egyptian or Saudi company uses fixed-length numeric codes (Odoo’s Egyptian and Saudi templates use six digits), one class per first digit, the correct Odoo account type on every account, separate accounts for each tax and direction, and analytic plans for branches, departments and projects instead of duplicated accounts. Design it before the first posting, because Odoo cannot change a company’s fiscal localization once entries exist.',
    takeaways: [
      'Odoo’s documentation states that the fiscal localization cannot be changed once a journal entry has been posted, so the chart of accounts decision comes first.',
      'The account type, not the code, drives Odoo’s financial reports, year-end closing and opening entries; a wrong type gives wrong statements.',
      'Account groups follow the code prefix by default, so a consistent numbering scheme gives you subtotals in the trial balance without extra setup.',
      'Use analytic plans for branches, departments and projects; do not create one ledger account per branch or per customer.',
      'Keep separate accounts for each tax and direction (input and output VAT, withholding, zakat or income tax) so the ledger reconciles to the returns.'
    ],
    body: [
      { p: 'The chart of accounts is the backbone of every report Odoo produces: the financial statements, the VAT return reconciliation, management accounts and the trial balance your auditor tests. A poor structure does not show on day one; it shows at the first year-end, when nobody can explain what is in "other receivables". This guide sets out how Odoo treats accounts, the rules we use to design a chart for Egyptian and Saudi companies, and a sample structure you can adapt. It reflects Odoo 19.0 documentation and source code as of 8 December 2026.' },
      { h2: 'What does Odoo install by default?' },
      { p: 'When you create a company, the country you select determines the fiscal localization package Odoo installs, and that package adds a standard chart of accounts, taxes and fiscal positions. For Egypt the package is l10n_eg; for Saudi Arabia it is l10n_sa. Odoo’s documentation states that you can use the chart directly or modify it, and warns that the fiscal localization of a company cannot be modified once a journal entry has been posted.' },
      { p: 'In Odoo 19.0’s source code, both the Egyptian and Saudi templates use six-digit account codes with English and Arabic names. Their accounts are grouped by first digit: 1 for assets, 2 for liabilities, 4 for expenses and 5 for income, with an undistributed profit and loss account under 999999. In the templates we inspected, capital and reserve accounts are not provided, so you will need to add equity accounts yourself. Treat the default as a starting point, not a finished chart.' },
      { h2: 'How does Odoo use codes, types and groups?' },
      { p: 'Each account in Odoo has a code, a name and a type. Odoo’s documentation describes the type as critical because it determines the account’s behaviour, the country-specific legal and financial reports, the rules to close a fiscal year and the generation of opening entries. Types include Receivable, Payable, Bank and Cash, Current Assets, Non-current Assets, Prepayments, Fixed Assets, Current and Non-current Liabilities, Equity, Current Year Earnings, Income, Other Income, Expense, Depreciation and Cost of Revenue.' },
      {
        ul: [
          'Groups: by default Odoo assigns accounts to groups by code prefix (Odoo’s example: account 131200 falls in group 131000), and the trial balance can show the hierarchy with subtotals.',
          'Reconciliation: only accounts with "Allow reconciliation" enabled are offered as matches in bank reconciliation, so clearing and suspense accounts need it.',
          'Currency: setting a currency on an account restricts it to that currency and marks it for unrealised exchange adjustments.',
          'Deprecation: an account with transactions cannot be deleted; it can only be marked deprecated.',
          'Shared accounts: in a multi-company database, one account can be shared between companies.'
        ]
      },
      { h2: 'What numbering rules should you follow?' },
      { p: 'These rules keep the chart readable, stable and easy to report on. They are our design rules, not legal requirements; adapt them to your auditor and group reporting needs.' },
      {
        ol: [
          'Use one fixed length for every code. Six digits matches Odoo’s Egyptian and Saudi templates and leaves room to grow.',
          'Give each class its own first digit and keep it: assets, liabilities, equity, revenue, cost of revenue, operating expenses, other income and expenses.',
          'Use the second and third digits for groups (for example current assets, then cash and banks), and leave gaps so new accounts fit without renumbering.',
          'One account per meaning. If two people would post the same transaction to different accounts, merge them.',
          'Do not create an account per customer, supplier or employee; Odoo tracks them by partner on the receivable and payable accounts.',
          'Do not create an account per branch, department or project; use analytic plans instead.',
          'Separate each tax and direction: input VAT, output VAT, withholding tax receivable and payable, and zakat or income tax payable.',
          'Set the correct Odoo type on every account and test the balance sheet and profit and loss before go-live.',
          'Name accounts in Arabic and English with the same meaning, so reports are usable by management and auditors alike.',
          'Change through a controlled process: who can create accounts, and who approves, as part of [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].'
        ]
      },
      { h2: 'Why use analytic accounting instead of more accounts?' },
      { p: 'Analytic accounting lets you analyse the same ledger account by branch, department, project or product line without multiplying accounts. In Odoo, analytic accounts are grouped into analytic plans, and plans can be set as optional or mandatory when entries are created. A company with five branches then keeps one "rent expense" account and reads rent by branch from the analytic report, instead of maintaining five rent accounts that drift apart.' },
      { h2: 'Which accounts do Egyptian and Saudi companies need?' },
      { p: 'The framework differs. Egyptian companies report under Egyptian Accounting Standards, which the IFRS Foundation describes as close to IFRS Accounting Standards but not identical. Saudi companies apply IFRS Accounting Standards as endorsed in Saudi Arabia by SOCPA, and the IFRS for SMEs Standard is required or permitted for SMEs, according to the IFRS Foundation’s jurisdiction profile. The tax accounts differ too: the standard VAT rate is 14% in Egypt (PwC) and 15% in Saudi Arabia (Odoo’s Saudi localization documentation).' },
      {
        table: {
          caption: 'Tax and statutory accounts to plan for (as of 8 December 2026)',
          head: ['Area', 'Egypt', 'Saudi Arabia'],
          rows: [
            [
              'VAT',
              'Input VAT and output VAT at 14% standard rate; reduced and schedule taxes where relevant',
              'Input VAT and output VAT at 15%; VAT paid to customs on imports'
            ],
            [
              'Withholding',
              'Withholding tax (deduction and collection on account of tax) receivable and payable',
              'Withholding tax payable on payments to non-residents'
            ],
            [
              'Profit taxes',
              'Corporate income tax provision and payable',
              'Zakat and/or income tax provision and payable'
            ],
            [
              'Payroll',
              'Payroll tax and social insurance payables',
              'GOSI payable; end-of-service benefits provision'
            ],
            [
              'Other',
              'Stamp tax expense where applicable',
              'Government fees such as visas and licences, as expense accounts'
            ]
          ]
        }
      },
      { p: 'Each tax account should reconcile monthly to the return and, where applicable, to the e-invoicing data held by the authority. See [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]] for the reconciliation logic.' },
      { h2: 'What does a sample structure look like?' },
      { p: 'The sample below shows one way to organise a six-digit chart for a trading or services company in Egypt or Saudi Arabia. It is an illustration, not a prescribed format. Note that it places revenue in class 4 and expenses in classes 5 to 7, whereas Odoo’s default templates use 4 for expenses and 5 for income; either works, because Odoo reports by account type, but choose one and keep it across all companies in the group.' },
      {
        table: {
          caption: 'Sample six-digit chart of accounts structure (illustrative)',
          head: ['Code range', 'Class or group', 'Example accounts', 'Odoo type'],
          rows: [
            [
              '110000 to 119999',
              'Non-current assets',
              'Property and equipment, accumulated depreciation, intangibles, right-of-use assets',
              'Fixed Assets / Non-current Assets'
            ],
            [
              '120000 to 129999',
              'Current assets',
              'Inventory, prepayments, input VAT, withholding tax receivable',
              'Current Assets / Prepayments'
            ],
            [
              '130000 to 139999',
              'Receivables',
              'Trade receivables, employee advances',
              'Receivable / Current Assets'
            ],
            [
              '140000 to 149999',
              'Cash and banks',
              'One account per bank account and cash box',
              'Bank and Cash'
            ],
            [
              '210000 to 219999',
              'Non-current liabilities',
              'Long-term loans, lease liabilities, end-of-service provision',
              'Non-current Liabilities'
            ],
            [
              '220000 to 229999',
              'Current liabilities',
              'Trade payables, accruals, output VAT, withholding tax payable, zakat or income tax payable',
              'Payable / Current Liabilities'
            ],
            [
              '310000 to 319999',
              'Equity',
              'Share capital, legal or statutory reserve if required, retained earnings, partners’ current accounts',
              'Equity'
            ],
            [
              '410000 to 419999',
              'Revenue',
              'Sales of goods, services, discounts and returns',
              'Income'
            ],
            [
              '510000 to 519999',
              'Cost of revenue',
              'Cost of goods sold, direct labour, freight in',
              'Cost of Revenue'
            ],
            [
              '610000 to 699999',
              'Operating expenses',
              'Salaries, rent, utilities, depreciation, professional fees',
              'Expense / Depreciation'
            ],
            [
              '710000 to 799999',
              'Other income and expenses',
              'Exchange differences, bank charges, gains on disposal',
              'Other Income / Expense'
            ]
          ]
        }
      },
      { p: 'A downloadable chart of accounts template with this structure is available on our templates page at /en/templates/, which you can adapt before importing it into Odoo.' },
      { h2: 'When should you redesign an existing chart?' },
      { p: 'Redesign when reports need manual adjustment every month, when the auditor repeatedly reclassifies balances, or when a group adds companies with different charts. In a live database you cannot delete used accounts, so redesign means creating the new structure, mapping old accounts to new, moving balances with a dated entry, and deprecating the old accounts. Plan it at a period end, ideally with an upgrade such as the one in [[blog/odoo-20-upgrade-plan-17-18-19/|our Odoo upgrade plan]], and follow the build sequence in [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]].' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo ERP team]] designs charts of accounts with the finance team and the auditor before configuration. This guide is general information as of 8 December 2026; confirm statutory account requirements with your auditor and tax adviser.' }
    ],
    faq: [
      { q: 'Can I use Odoo’s default chart of accounts for Egypt or Saudi Arabia?', a: 'You can start from it. Odoo’s Egyptian and Saudi templates provide six-digit accounts with Arabic names, but they rarely match a specific company and, in the templates we inspected, do not include capital and reserve accounts. Review and adapt them before the first posting.' },
      { q: 'Can I change the chart of accounts after go-live?', a: 'You can add accounts, rename them and deprecate unused ones. You cannot delete an account that has transactions, and you cannot change the company’s fiscal localization once entries are posted. Larger redesigns need a mapping and a balance transfer at a period end.' },
      { q: 'Should each branch have its own accounts?', a: 'Usually not. Use analytic plans to track branches, departments and projects on the same ledger accounts. Separate legal entities, however, should be separate companies in Odoo with their own books.' },
      { q: 'How many digits should account codes have?', a: 'Choose one fixed length and keep it. Six digits matches Odoo’s Egyptian and Saudi templates and leaves room for groups and growth.' },
      { q: 'Does the code number decide where an account appears in the financial statements?', a: 'No. In Odoo, the account type drives the balance sheet and profit and loss and the year-end closing. Codes drive grouping and readability. A wrong type is a reporting error even if the code looks right.' }
    ],
    sources: [
      { label: 'Odoo documentation 19.0, Chart of accounts', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'Odoo documentation 19.0, Analytic accounting', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'Odoo source code 19.0, Egyptian chart of accounts template (l10n_eg)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg/data/template/account.account-eg.csv' },
      { label: 'Odoo source code 19.0, Saudi chart of accounts template (l10n_sa)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa/data/template/account.account-sa.csv' },
      { label: 'Odoo documentation 19.0, Saudi Arabia fiscal localization (VAT 15%)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'IFRS Foundation, Use of IFRS Standards by jurisdiction: Saudi Arabia', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/saudi-arabia/' },
      { label: 'IFRS Foundation, Use of IFRS Standards by jurisdiction: Egypt', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate other taxes (VAT)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' }
    ]
  },
  ar: {
    slug: 'odoo-chart-of-accounts-egypt-saudi',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء مرتبة كشجرة حسابات مرقمة، تتفرع فيها المجموعات الرئيسية إلى مجموعات فرعية وحسابات، مع حسابات الضرائب لمصر والسعودية مميزة باللون السماوي على خلفية كحلية.' },
    date: '2027-03-16',
    title: 'دليل الحسابات في أودو {lat}(Odoo){/lat} للشركات المصرية والسعودية: الهيكل وقواعد الترقيم',
    metaTitle: 'دليل الحسابات في أودو {lat}(Odoo){/lat} لمصر والسعودية',
    dek: 'يثبّت أودو دليل حسابات افتراضيًا مع كل حزمة محلية، لكن قليلًا من الشركات ينبغي أن تبدأ التشغيل به دون تعديل. يشرح هذا الدليل كيف يستخدم {lat}Odoo{/lat} الأكواد والأنواع والمجموعات، وقواعد الترقيم التي نطبقها، والحسابات التي تحتاجها الشركات المصرية والسعودية، مع نموذج لهيكل الحسابات.',
    description: 'كيف تبني دليل الحسابات (شجرة الحسابات) في أودو لشركة مصرية أو سعودية: الأكواد، وأنواع الحسابات، والمجموعات، والخطط التحليلية، وحسابات الضرائب، ونموذج هيكل.',
    keywords: [
      'دليل الحسابات في أودو',
      'شجرة الحسابات في أودو',
      'ترقيم دليل الحسابات',
      'أنواع الحسابات في أودو',
      'نموذج شجرة الحسابات',
      'مراكز التكلفة في أودو المحاسبة التحليلية'
    ],
    about: [
      'دليل الحسابات',
      'محاسبة {lat}Odoo{/lat}',
      'الحزم المحلية في {lat}Odoo{/lat} ({lat}l10n_eg{/lat} و{lat}l10n_sa{/lat})',
      'معايير المحاسبة المصرية',
      'المعايير الدولية للتقرير المالي المعتمدة في المملكة (الهيئة السعودية للمراجعين والمحاسبين)'
    ],
    answer: 'دليل الحسابات الجيد في أودو لشركة مصرية أو سعودية يستخدم أكوادًا رقمية ثابتة الطول (قوالب {lat}Odoo{/lat} المصرية والسعودية تستخدم ستة أرقام)، ومجموعة رئيسية لكل رقم أول، والنوع الصحيح في {lat}Odoo{/lat} لكل حساب، وحسابات مستقلة لكل ضريبة واتجاه، وخططًا تحليلية للفروع والإدارات والمشروعات بدلًا من تكرار الحسابات. صمّمه قبل أول قيد، لأن {lat}Odoo{/lat} لا يسمح بتغيير الحزمة المحلية للشركة بعد ترحيل القيود.',
    takeaways: [
      'ينص توثيق {lat}Odoo{/lat} على أن الحزمة المحلية لا يمكن تغييرها بعد ترحيل أي قيد يومية، فقرار دليل الحسابات يأتي أولًا.',
      'نوع الحساب، لا الكود، هو ما يحرك القوائم المالية في {lat}Odoo{/lat} وإقفال السنة والقيود الافتتاحية؛ والنوع الخاطئ يعطي قوائم خاطئة.',
      'تتبع مجموعات الحسابات بادئة الكود افتراضيًا، فنظام الترقيم المتسق يمنحك مجاميع فرعية في ميزان المراجعة دون إعداد إضافي.',
      'استخدم الخطط التحليلية للفروع والإدارات والمشروعات؛ ولا تنشئ حسابًا في الأستاذ العام لكل فرع أو لكل عميل.',
      'خصص حسابًا مستقلًا لكل ضريبة واتجاه (ضريبة المدخلات والمخرجات، والخصم أو الاستقطاع، والزكاة أو ضريبة الدخل) ليطابق الدفتر الإقرارات.'
    ],
    body: [
      { p: 'دليل الحسابات هو العمود الفقري لكل تقرير يصدره أودو: القوائم المالية، ومطابقة إقرار ضريبة القيمة المضافة، والتقارير الإدارية، وميزان المراجعة الذي يختبره مراقب الحسابات. والهيكل الضعيف لا يظهر في اليوم الأول؛ بل يظهر في أول إقفال سنوي، حين لا يستطيع أحد تفسير ما في «أرصدة مدينة أخرى». يشرح هذا الدليل كيف يتعامل {lat}Odoo{/lat} مع الحسابات، والقواعد التي نصمم بها الدليل للشركات المصرية والسعودية، ونموذجًا للهيكل يمكنك تكييفه. ويعكس توثيق {lat}Odoo 19.0{/lat} وكوده المصدري حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ماذا يثبّت أودو افتراضيًا؟' },
      { p: 'عند إنشاء شركة تحدد الدولة التي تختارها الحزمة المحلية التي يثبتها {lat}Odoo{/lat}، وتضيف هذه الحزمة دليل حسابات قياسيًا وضرائب ومراكز ضريبية. والحزمة لمصر هي {lat}l10n_eg{/lat}، وللسعودية {lat}l10n_sa{/lat}. ويذكر توثيق {lat}Odoo{/lat} أنك تستطيع استخدام الدليل مباشرة أو تعديله، ويحذّر من أن الحزمة المحلية للشركة لا يمكن تعديلها بعد ترحيل أي قيد يومية.' },
      { p: 'وفي الكود المصدري لـ{lat}Odoo 19.0{/lat} يستخدم القالبان المصري والسعودي أكوادًا من ستة أرقام بأسماء إنجليزية وعربية، وتتوزع حساباتهما حسب الرقم الأول: {lat}1{/lat} للأصول، و{lat}2{/lat} للخصوم، و{lat}4{/lat} للمصروفات، و{lat}5{/lat} للإيرادات، مع حساب للأرباح والخسائر غير الموزعة برقم {lat}999999{/lat}. وفي القالبين اللذين فحصناهما لا توجد حسابات لرأس المال والاحتياطيات، فستحتاج إلى إضافة حسابات حقوق الملكية بنفسك. تعامل مع الدليل الافتراضي كنقطة بداية لا كدليل جاهز.' },
      { h2: 'كيف يستخدم أودو الأكواد والأنواع والمجموعات؟' },
      { p: 'لكل حساب في {lat}Odoo{/lat} كود واسم ونوع. ويصف توثيق {lat}Odoo{/lat} النوع بأنه حاسم لأنه يحدد سلوك الحساب، والتقارير القانونية والمالية الخاصة بالدولة، وقواعد إقفال السنة المالية، وإنشاء القيود الافتتاحية. ومن الأنواع: المدينون، والدائنون، والبنك والصندوق، والأصول المتداولة، والأصول غير المتداولة، والمدفوعات المقدمة، والأصول الثابتة، والخصوم المتداولة وغير المتداولة، وحقوق الملكية، وأرباح السنة الجارية، والإيرادات، والإيرادات الأخرى، والمصروفات، والإهلاك، وتكلفة الإيرادات.' },
      {
        ul: [
          'المجموعات: يربط {lat}Odoo{/lat} الحسابات بالمجموعات افتراضيًا حسب بادئة الكود (مثال التوثيق: الحساب {lat}131200{/lat} يقع في المجموعة {lat}131000{/lat})، ويمكن لميزان المراجعة عرض التسلسل مع المجاميع الفرعية.',
          'التسوية: لا تُعرض كمطابقات في التسوية البنكية إلا الحسابات المفعّل فيها خيار «السماح بالتسوية»، فالحسابات الوسيطة والمعلقة تحتاجه.',
          'العملة: تحديد عملة للحساب يقصره على تلك العملة ويجعله محلًا لتسويات فروق العملة غير المحققة.',
          'الإيقاف: الحساب الذي عليه حركات لا يمكن حذفه، بل يُوقف فقط.',
          'الحسابات المشتركة: في قاعدة بيانات متعددة الشركات يمكن مشاركة حساب واحد بين الشركات.'
        ]
      },
      { h2: 'ما قواعد الترقيم التي تتبعها؟' },
      { p: 'تحافظ هذه القواعد على دليل مقروء ومستقر وسهل في التقارير. وهي قواعد تصميم نعتمدها لا متطلبات قانونية؛ فكيّفها مع احتياجات مراقب الحسابات وتقارير المجموعة.' },
      {
        ol: [
          'استخدم طولًا ثابتًا لكل الأكواد. ستة أرقام تطابق القالبين المصري والسعودي في {lat}Odoo{/lat} وتترك مجالًا للتوسع.',
          'خصص لكل مجموعة رئيسية رقمًا أول ثابتًا: الأصول، والخصوم، وحقوق الملكية، والإيرادات، وتكلفة الإيرادات، والمصروفات التشغيلية، والإيرادات والمصروفات الأخرى.',
          'استخدم الرقمين الثاني والثالث للمجموعات الفرعية (مثل الأصول المتداولة ثم النقدية والبنوك)، واترك فجوات لتدخل الحسابات الجديدة دون إعادة ترقيم.',
          'حساب واحد لكل معنى. فإن كان شخصان سيرحّلان المعاملة نفسها إلى حسابين مختلفين فادمجهما.',
          'لا تنشئ حسابًا لكل عميل أو مورد أو موظف؛ فـ{lat}Odoo{/lat} يتتبعهم حسب الشريك على حسابات المدينين والدائنين.',
          'لا تنشئ حسابًا لكل فرع أو إدارة أو مشروع؛ بل استخدم الخطط التحليلية.',
          'افصل كل ضريبة واتجاه: ضريبة المدخلات، وضريبة المخرجات، وضريبة الخصم أو الاستقطاع المدينة والدائنة، والزكاة أو ضريبة الدخل المستحقة.',
          'حدد النوع الصحيح في {lat}Odoo{/lat} لكل حساب، واختبر الميزانية وقائمة الدخل قبل التشغيل.',
          'سمِّ الحسابات بالعربية والإنجليزية بالمعنى نفسه، لتكون التقارير صالحة للإدارة ولمراقب الحسابات معًا.',
          'غيّر عبر إجراء منضبط: من ينشئ الحسابات ومن يعتمدها، ضمن [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].'
        ]
      },
      { h2: 'لماذا تستخدم المحاسبة التحليلية بدلًا من زيادة الحسابات؟' },
      { p: 'تتيح المحاسبة التحليلية تحليل حساب الأستاذ نفسه حسب الفرع أو الإدارة أو المشروع أو خط المنتج دون مضاعفة الحسابات. وفي {lat}Odoo{/lat} تُجمع الحسابات التحليلية في خطط تحليلية، ويمكن جعل الخطة اختيارية أو إلزامية عند إنشاء القيود. فالشركة التي لديها خمسة فروع تحتفظ بحساب واحد «مصروف إيجار» وتقرأ الإيجار حسب الفرع من التقرير التحليلي، بدلًا من خمسة حسابات إيجار تتباعد مع الوقت.' },
      { h2: 'ما الحسابات التي تحتاجها الشركات المصرية والسعودية؟' },
      { p: 'يختلف الإطار. فالشركات المصرية تُعد قوائمها وفق معايير المحاسبة المصرية، التي تصفها مؤسسة {lat}IFRS{/lat} بأنها قريبة من المعايير الدولية لكنها ليست مطابقة لها. أما الشركات السعودية فتطبق المعايير الدولية للتقرير المالي المعتمدة في المملكة من الهيئة السعودية للمراجعين والمحاسبين، ومعيار {lat}IFRS{/lat} للمنشآت الصغيرة والمتوسطة مطلوب أو مسموح به لها، وفق الملف القُطري لدى مؤسسة {lat}IFRS{/lat}. وتختلف حسابات الضرائب أيضًا: فالسعر العام لضريبة القيمة المضافة {lat}14%{/lat} في مصر {lat}(PwC){/lat} و{lat}15%{/lat} في السعودية (توثيق الحزمة السعودية في {lat}Odoo{/lat}).' },
      {
        table: {
          caption: 'حسابات الضرائب والحسابات النظامية التي تخطط لها (حتى {lat}8{/lat} ديسمبر {lat}2026{/lat})',
          head: ['المجال', 'مصر', 'السعودية'],
          rows: [
            [
              'ضريبة القيمة المضافة',
              'ضريبة المدخلات والمخرجات بالسعر العام {lat}14%{/lat}؛ والأسعار المخفضة وضريبة الجدول عند الانطباق',
              'ضريبة المدخلات والمخرجات بنسبة {lat}15%{/lat}؛ وضريبة القيمة المضافة المسددة للجمارك على الواردات'
            ],
            [
              'الخصم والاستقطاع',
              'ضريبة الخصم والتحصيل تحت حساب الضريبة، مدينة ودائنة',
              'ضريبة الاستقطاع المستحقة على المدفوعات لغير المقيمين'
            ],
            [
              'ضرائب الأرباح',
              'مخصص ضريبة الدخل على الشركات والمستحق منها',
              'مخصص الزكاة و/أو ضريبة الدخل والمستحق منها'
            ],
            [
              'الرواتب',
              'ضريبة كسب العمل والتأمينات الاجتماعية المستحقة',
              'المستحق للتأمينات الاجتماعية؛ ومخصص مكافأة نهاية الخدمة'
            ],
            [
              'أخرى',
              'مصروف ضريبة الدمغة عند الانطباق',
              'الرسوم الحكومية مثل التأشيرات والرخص كحسابات مصروفات'
            ]
          ]
        }
      },
      { p: 'ويجب أن يُطابق كل حساب ضريبي شهريًا مع الإقرار، ومع بيانات الفوترة الإلكترونية لدى الجهة الضريبية عند الانطباق. وانظر مقال [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]] لمنطق المطابقة.' },
      { h2: 'كيف يبدو نموذج الهيكل؟' },
      { p: 'يعرض النموذج التالي طريقة واحدة لتنظيم دليل من ستة أرقام لشركة تجارية أو خدمية في مصر أو السعودية. وهو للتوضيح لا شكل ملزم. ولاحظ أنه يضع الإيرادات في المجموعة {lat}4{/lat} والمصروفات في المجموعات من {lat}5{/lat} إلى {lat}7{/lat}، بينما تستخدم قوالب {lat}Odoo{/lat} الافتراضية الرقم {lat}4{/lat} للمصروفات و{lat}5{/lat} للإيرادات؛ والطريقتان تعملان لأن {lat}Odoo{/lat} يبني التقارير على نوع الحساب، لكن اختر واحدة والتزم بها في كل شركات المجموعة.' },
      {
        table: {
          caption: 'نموذج لهيكل دليل حسابات من ستة أرقام (للتوضيح)',
          head: [
            'نطاق الأكواد',
            'المجموعة',
            'أمثلة على الحسابات',
            'النوع في {lat}Odoo{/lat}'
          ],
          rows: [
            [
              'من {lat}110000{/lat} إلى {lat}119999{/lat}',
              'الأصول غير المتداولة',
              'الممتلكات والمعدات، ومجمع الإهلاك، والأصول غير الملموسة، وأصول حق الاستخدام',
              '{lat}Fixed Assets{/lat} / {lat}Non-current Assets{/lat}'
            ],
            [
              'من {lat}120000{/lat} إلى {lat}129999{/lat}',
              'الأصول المتداولة',
              'المخزون، والمدفوعات المقدمة، وضريبة المدخلات، وضريبة الخصم المدينة',
              '{lat}Current Assets{/lat} / {lat}Prepayments{/lat}'
            ],
            [
              'من {lat}130000{/lat} إلى {lat}139999{/lat}',
              'المدينون',
              'العملاء، وسلف الموظفين',
              '{lat}Receivable{/lat} / {lat}Current Assets{/lat}'
            ],
            [
              'من {lat}140000{/lat} إلى {lat}149999{/lat}',
              'النقدية والبنوك',
              'حساب لكل حساب بنكي وكل خزينة',
              '{lat}Bank and Cash{/lat}'
            ],
            [
              'من {lat}210000{/lat} إلى {lat}219999{/lat}',
              'الخصوم غير المتداولة',
              'القروض طويلة الأجل، والتزامات الإيجار، ومخصص نهاية الخدمة',
              '{lat}Non-current Liabilities{/lat}'
            ],
            [
              'من {lat}220000{/lat} إلى {lat}229999{/lat}',
              'الخصوم المتداولة',
              'الموردون، والمصروفات المستحقة، وضريبة المخرجات، وضريبة الخصم أو الاستقطاع المستحقة، والزكاة أو ضريبة الدخل المستحقة',
              '{lat}Payable{/lat} / {lat}Current Liabilities{/lat}'
            ],
            [
              'من {lat}310000{/lat} إلى {lat}319999{/lat}',
              'حقوق الملكية',
              'رأس المال، والاحتياطي القانوني أو النظامي إن كان مطلوبًا، والأرباح المرحلة، وجاري الشركاء',
              '{lat}Equity{/lat}'
            ],
            [
              'من {lat}410000{/lat} إلى {lat}419999{/lat}',
              'الإيرادات',
              'مبيعات البضائع، والخدمات، والخصومات والمرتجعات',
              '{lat}Income{/lat}'
            ],
            [
              'من {lat}510000{/lat} إلى {lat}519999{/lat}',
              'تكلفة الإيرادات',
              'تكلفة البضاعة المباعة، والعمالة المباشرة، ومصروفات الشحن للداخل',
              '{lat}Cost of Revenue{/lat}'
            ],
            [
              'من {lat}610000{/lat} إلى {lat}699999{/lat}',
              'المصروفات التشغيلية',
              'الرواتب، والإيجار، والمرافق، والإهلاك، والأتعاب المهنية',
              '{lat}Expense{/lat} / {lat}Depreciation{/lat}'
            ],
            [
              'من {lat}710000{/lat} إلى {lat}799999{/lat}',
              'إيرادات ومصروفات أخرى',
              'فروق العملة، والعمولات البنكية، وأرباح بيع الأصول',
              '{lat}Other Income{/lat} / {lat}Expense{/lat}'
            ]
          ]
        }
      },
      { p: 'ويتوفر نموذج قابل للتنزيل لدليل الحسابات بهذا الهيكل في صفحة النماذج على موقعنا {lat}/ar/templates/{/lat}، ويمكنك تكييفه قبل استيراده إلى {lat}Odoo{/lat}.' },
      { h2: 'متى تعيد تصميم دليل قائم؟' },
      { p: 'أعد التصميم حين تحتاج التقارير إلى تعديل يدوي كل شهر، أو حين يعيد مراقب الحسابات تبويب الأرصدة مرة بعد مرة، أو حين تضيف المجموعة شركات بأدلة مختلفة. وفي قاعدة بيانات عاملة لا يمكن حذف الحسابات المستخدمة، فإعادة التصميم تعني إنشاء الهيكل الجديد، وربط الحسابات القديمة بالجديدة، ونقل الأرصدة بقيد مؤرخ، وإيقاف الحسابات القديمة. خطط لذلك عند نهاية فترة، ويفضَّل مع ترقية مثل تلك الواردة في [[blog/odoo-20-upgrade-plan-17-18-19/|خطة ترقية أودو]]، واتبع التسلسل في [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق الحسابات على {lat}Odoo{/lat}]].' },
      { p: 'يصمم [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat} في {lat}MFT{/lat}]] أدلة الحسابات مع الإدارة المالية ومراقب الحسابات قبل الإعداد. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ فتأكد من متطلبات الحسابات النظامية مع مراقب حساباتك ومستشارك الضريبي.' }
    ],
    faq: [
      { q: 'هل أستطيع استخدام دليل الحسابات الافتراضي في أودو لمصر أو السعودية؟', a: 'يمكنك البدء منه. فالقالبان المصري والسعودي في {lat}Odoo{/lat} يوفران حسابات من ستة أرقام بأسماء عربية، لكنهما نادرًا ما يطابقان شركة بعينها، ولا يتضمنان في القالبين اللذين فحصناهما حسابات لرأس المال والاحتياطيات. راجعهما وكيّفهما قبل أول قيد.' },
      { q: 'هل أستطيع تغيير دليل الحسابات بعد التشغيل؟', a: 'تستطيع إضافة حسابات وإعادة تسميتها وإيقاف غير المستخدم منها. لكنك لا تستطيع حذف حساب عليه حركات، ولا تغيير الحزمة المحلية للشركة بعد ترحيل القيود. وإعادة التصميم الكبيرة تحتاج إلى ربط ونقل أرصدة عند نهاية فترة.' },
      { q: 'هل يكون لكل فرع حساباته الخاصة؟', a: 'غالبًا لا. استخدم الخطط التحليلية لتتبع الفروع والإدارات والمشروعات على حسابات الأستاذ نفسها. أما الكيانات القانونية المستقلة فتكون شركات مستقلة في {lat}Odoo{/lat} بدفاترها الخاصة.' },
      { q: 'كم رقمًا يجب أن يكون في كود الحساب؟', a: 'اختر طولًا ثابتًا والتزم به. ستة أرقام تطابق القالبين المصري والسعودي في {lat}Odoo{/lat} وتترك مجالًا للمجموعات والتوسع.' },
      { q: 'هل رقم الكود هو ما يحدد موضع الحساب في القوائم المالية؟', a: 'لا. في {lat}Odoo{/lat} يحرك نوع الحساب الميزانية وقائمة الدخل وإقفال السنة، بينما يحرك الكود التجميع وسهولة القراءة. والنوع الخاطئ خطأ في التقارير حتى لو بدا الكود صحيحًا.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 19.0{/lat}، دليل الحسابات', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، المحاسبة التحليلية', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/analytic_accounting.html' },
      { label: 'الكود المصدري لـ{lat}Odoo 19.0{/lat}، قالب دليل الحسابات المصري {lat}(l10n_eg){/lat}', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg/data/template/account.account-eg.csv' },
      { label: 'الكود المصدري لـ{lat}Odoo 19.0{/lat}، قالب دليل الحسابات السعودي {lat}(l10n_sa){/lat}', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa/data/template/account.account-sa.csv' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية السعودية (ضريبة القيمة المضافة {lat}15%{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، استخدام المعايير حسب الدولة: السعودية', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/saudi-arabia/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، استخدام المعايير حسب الدولة: مصر', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الضرائب الأخرى على الشركات (ضريبة القيمة المضافة)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' }
    ]
  }
};
