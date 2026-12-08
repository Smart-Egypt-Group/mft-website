// 39. IFRS 18 for Saudi companies: the new income statement categories and subtotals, MPMs, CMA timing, and how to prepare Odoo
module.exports = {
  en: {
    slug: 'ifrs-18-saudi-companies-odoo',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where the income statement is regrouped into three stacked bands, operating, investing and financing, with the new operating profit subtotal marked by a cyan line.' },
    date: '2027-01-26',
    title: 'IFRS 18 for Saudi companies: what changes in the income statement in 2027 and how to prepare Odoo',
    metaTitle: 'IFRS 18 for Saudi Companies: Prepare Odoo for 2027',
    dek: 'IFRS 18 replaces IAS 1 for periods beginning on or after 1 January 2027. The income statement gets new categories and required subtotals, management performance measures move into the audited notes, and 2026 must be restated. Here is what that means for a Saudi company running Odoo.',
    description: 'IFRS 18 in Saudi Arabia: new income statement categories and subtotals, MPMs, CMA timing, restating 2026 comparatives, and how to set up Odoo tags and reports.',
    keywords: [
      'IFRS 18 Saudi Arabia',
      'IFRS 18 income statement categories',
      'IFRS 18 operating profit subtotal',
      'management-defined performance measures IFRS 18',
      'IFRS 18 Odoo',
      'IFRS 18 comparatives restatement'
    ],
    about: ['IFRS 18 Presentation and Disclosure in Financial Statements', 'IAS 1', 'Capital Market Authority (CMA)', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)', 'Odoo Accounting'],
    answer: 'IFRS 18 replaces IAS 1 for annual periods beginning on or after 1 January 2027. It sorts income and expenses into operating, investing, financing, income taxes and discontinued operations, requires operating profit and profit before financing and income taxes, and moves management performance measures into an audited note. In Odoo, tag every income and expense account with its category, build the new report and run it on 2026.',
    takeaways: [
      'The IASB states that IFRS 18 is effective for annual reporting periods beginning on or after 1 January 2027, with earlier application permitted.',
      'The CMA has announced that IFRS 18 is mandatory for listed companies for periods beginning on or after 1 January 2027, and its notice states the standard was adopted locally by SOCPA.',
      'Application is retrospective: a calendar-year company’s 2026 income statement must be restated in the 2027 statements, with a reconciliation for each line item.',
      'Management-defined performance measures, such as an "adjusted EBITDA" used in public communication, must be disclosed and reconciled in a single note, which the auditor will cover.',
      'In Odoo the work is mostly mapping: every income and expense account needs a category, and some accounts must be split before 2026 can be restated cleanly.'
    ],
    body: [
      { p: 'Most Saudi finance teams will meet IFRS 18 through a simple question from their auditor in early 2027: show us your 2026 income statement in the new format. That question is easy to answer if every account in the ledger already knows which category it belongs to, and painful if the mapping is done in a spreadsheet at year-end. This article explains what IFRS 18 changes, how it applies in Saudi Arabia, and how to prepare Odoo, as of 8 December 2026.' },
      { h2: 'What is IFRS 18?' },
      { p: 'IFRS 18 Presentation and Disclosure in Financial Statements is the IASB standard that replaces IAS 1. It keeps much of IAS 1, but changes how the statement of profit or loss is structured, adds disclosure of management-defined performance measures, and strengthens the rules on grouping information (aggregation and disaggregation). The IASB states that it is effective for annual reporting periods beginning on or after 1 January 2027, with earlier application permitted. It does not change recognition or measurement: revenue, expenses and profit for the year stay the same; their presentation changes.' },
      { h2: 'Does IFRS 18 apply to Saudi companies, and from when?' },
      { p: 'For listed companies, yes. The Capital Market Authority has announced that mandatory application of IFRS 18 begins for financial reporting periods beginning on or after 1 January 2027, that listed companies could adopt early in 2026, and that listed companies should disclose a preliminary assessment of the expected impact. The CMA notice states that IFRS 18 was adopted locally by SOCPA.' },
      { p: 'For unlisted companies reporting under IFRS as endorsed in the Kingdom, the same effective date applies through SOCPA’s endorsement. We could not read SOCPA’s endorsement document itself, so confirm its exact text and any local requirements on socpa.org.sa or with your auditor. Companies that report under the IFRS for SMEs standard are not affected by IFRS 18 directly.' },
      { p: 'One Saudi point is still open. SOCPA presented a paper to the IASB’s Accounting Standards Advisory Forum in March 2026 on how zakat and similar regimes outside IAS 12 interact with IFRS 18 subtotals. As of 8 December 2026 we have not seen a final outcome, so agree with your auditor where zakat is presented before you finalise the mapping.' },
      { h2: 'What changes in the income statement?' },
      { p: 'Every item of income and expense is classified into one of five categories, and two new subtotals are required on the face of the statement.' },
      { table: {
        caption: 'IFRS 18 income statement categories for a typical Saudi trading or services company',
        head: ['Category', 'What goes in it (typical company)', 'Examples from a Saudi ledger'],
        rows: [
          ['Operating', 'Income and expenses from the main business activities, plus anything not classified elsewhere', 'Revenue, cost of sales, salaries, rent, depreciation, impairment of receivables, most FX on trading balances'],
          ['Investing', 'Returns from investments held separately from main activities, and the share of results of equity-accounted investees', 'Share of profit of an associate, dividends on equity investments, rental income from an investment property, interest on surplus deposits'],
          ['Financing', 'Income and expenses on liabilities that are financing (borrowings) and interest on other liabilities, such as unwinding of discounts', 'Murabaha and loan finance costs, lease interest, interest unwinding on end-of-service benefits as classified'],
          ['Income taxes', 'Tax expense within the scope of IAS 12', 'Corporate income tax and deferred tax for foreign-owned shares; zakat presentation to be agreed with the auditor'],
          ['Discontinued operations', 'As defined in IFRS 5', 'Results of a branch or business being sold']
        ]
      } },
      { p: 'The two required subtotals are operating profit (after the operating category) and profit before financing and income taxes (after the investing category). Companies whose main business is investing in assets or providing finance, such as finance companies, classify some items differently, so that assessment of main business activities must be documented first. According to KPMG, the share of profit of equity-accounted investees is always investing, and the new categories do not align fully with the operating, investing and financing sections of the cash flow statement.' },
      { h2: 'What are management-defined performance measures?' },
      { p: 'A management-defined performance measure (MPM) is a subtotal of income and expenses that a company uses in public communications outside the financial statements, to communicate management’s view of performance, and that is not a subtotal IFRS requires. "Adjusted EBITDA", "normalised net profit" and "operating profit before one-off items" are common examples. Under IFRS 18 they are disclosed in a single note with a reconciliation to the nearest IFRS subtotal, the tax and non-controlling interest effect of each reconciling item, and an explanation of why the measure is useful. Because the note sits inside the financial statements, the auditor covers it.' },
      { p: 'For a Saudi listed company this means looking at investor presentations, Tadawul announcements and board reports now, listing every adjusted figure, and deciding which ones you will keep using. For unlisted companies, measures used with banks or investors may also need review against the definition.' },
      { h2: 'How does the 2026 restatement work?' },
      { p: 'IFRS 18 is applied retrospectively. For a calendar-year company, the 2027 annual statements present 2026 restated under IFRS 18, and the standard requires a reconciliation for each line item of the 2026 income statement between the amounts previously reported and the restated amounts. BDO notes that for calendar-year entities the new requirements also apply from the first interim period in 2027, with comparative interim figures restated.' },
      { p: 'In practice the restatement is a reclassification exercise, not a new set of numbers: net profit does not move. The risk is not the arithmetic. It is that the ledger cannot tell you which category a balance belongs to, because one account mixes items from different categories.' },
      { ul: [
        'A single "other income" account holding scrap sales (operating), dividends (investing) and bank deposit returns (investing or financing, depending on the business).',
        'A single "finance costs" account holding Murabaha profit, lease interest and bank charges, which may not all be financing.',
        'FX differences booked to one account regardless of whether they arise on trade balances or on borrowings; IFRS 18 classifies FX in the category of the item that gave rise to it.',
        'Impairments and fair value changes pooled with operating expenses.'
      ] },
      { h2: 'How do you prepare Odoo for IFRS 18?' },
      { p: 'Odoo already gives you the tools: account types drive the standard reports and year-end closing, account tags can be attached to accounts and used by reports, account groups consolidate sub-accounts, and the custom report engine builds report lines from domains, account code prefixes, tags and formulas that aggregate other lines. The work is in the mapping and in the discipline around it.' },
      { ol: [
        'Document the main business activity assessment and the zakat presentation decision with your auditor, before touching the system.',
        'Export the chart of accounts with 2026 balances and classify every income and expense account into a category; mark accounts that mix categories.',
        'Split mixed accounts: create separate accounts (for example, dividend income, deposit income, lease interest, FX on borrowings) and reclassify 2026 entries with documented journal entries or, where the auditor prefers, in a mapping schedule outside the ledger.',
        'Create account tags such as IFRS18-OPERATING, IFRS18-INVESTING, IFRS18-FINANCING and IFRS18-TAX and attach one to every income and expense account. Use a code range or account group per category where your numbering allows it.',
        'Build an IFRS 18 income statement with Odoo’s custom report engine: lines that sum journal items by tag, and aggregate lines for operating profit and profit before financing and income taxes.',
        'Run the new report on 2026 and reconcile it line by line to the 2026 statement as reported; this reconciliation is the one the standard asks you to disclose.',
        'Add a control: no new income or expense account can be activated without a category tag. Review untagged accounts in every [[blog/month-end-close-checklist-odoo/|month-end close]].',
        'If you publish MPMs, build them as separate report lines from the same tags so the reconciliation note comes from the system, not a spreadsheet.'
      ] },
      { p: 'Test the report on a copy of the database before changing production, and freeze 2026 with a lock date once the restated figures are agreed, using the steps in our [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]]. If you are planning a version upgrade in 2027, do the mapping first; the upgrade path is in [[blog/odoo-20-upgrade-plan-17-18-19/|planning an Odoo 20 upgrade]].' },
      { h2: 'What should a Saudi company do in the next 90 days?' },
      { table: {
        caption: 'IFRS 18 readiness plan for a calendar-year Saudi company (as of 8 December 2026)',
        head: ['When', 'Action', 'Owner'],
        rows: [
          ['Now', 'Confirm with the auditor the main business activity assessment and zakat presentation', 'CFO, external auditor'],
          ['Now', 'List every adjusted measure used in public communication', 'CFO, investor relations'],
          ['Before the 2026 close', 'Map and tag all income and expense accounts; split mixed accounts', 'Chief accountant, Odoo administrator'],
          ['At the 2026 close', 'Run the IFRS 18 report on 2026 and reconcile to the reported statement', 'Chief accountant'],
          ['First 2027 interim', 'Present the new categories and subtotals with restated comparatives', 'CFO, audit committee']
        ]
      } },
      { quote: 'IFRS 18 does not change your profit. It changes whether your ledger can explain where that profit came from.' },
      { p: 'MFT supports Saudi companies with IFRS 18 readiness reviews of the chart of accounts and with the Odoo configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; the presentation decisions are agreed with your licensed external auditor. You can also run a free trial balance check on the SEG platform to see which accounts need splitting.' },
      { p: 'This article is general information as of 8 December 2026, not accounting advice for a specific company. Confirm the endorsed text and any CMA or SOCPA requirements before finalising your presentation.' }
    ],
    faq: [
      { q: 'When does IFRS 18 apply in Saudi Arabia?', a: 'For annual periods beginning on or after 1 January 2027. The CMA has announced mandatory application for listed companies from that date, with early adoption allowed in 2026, and its notice states that SOCPA adopted the standard locally. Unlisted IFRS reporters should confirm SOCPA’s endorsement text with their auditor.' },
      { q: 'Does IFRS 18 change net profit?', a: 'No. It changes presentation and disclosure, not recognition or measurement. Profit for the year stays the same; the lines above it are regrouped into categories with new subtotals.' },
      { q: 'Do we have to restate 2026?', a: 'Yes. IFRS 18 is applied retrospectively, so the 2027 statements present 2026 under the new structure, with a reconciliation for each income statement line item between the amounts previously reported and the restated amounts.' },
      { q: 'Where does zakat go under IFRS 18?', a: 'Zakat is not within IAS 12 in SOCPA’s framework, and SOCPA has raised the interaction with IFRS 18 subtotals with the IASB. As of 8 December 2026 we have not seen a final outcome, so agree the presentation with your auditor and apply it consistently to 2026 and 2027.' },
      { q: 'Can Odoo produce an IFRS 18 income statement?', a: 'Yes, with configuration. Tag each income and expense account with its category and build a report with Odoo’s custom report engine that sums by tag and adds the operating profit and profit before financing and income taxes subtotals. The quality depends on the mapping, not the software.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IFRS 18 Presentation and Disclosure in Financial Statements', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/' },
      { label: 'Capital Market Authority, news: IFRS 18 transition framework for listed companies (CMA N 4083)', url: 'https://cma.gov.sa/en/MediaCenter/NEWS/Pages/CMA_N_4083.aspx' },
      { label: 'IFRS Foundation, ASAF March 2026, AP10: SOCPA presentation on zakat', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/march/asaf/ap10-socpa-presentation-zakat.pdf' },
      { label: 'KPMG, "IFRS 18 First Impressions: Presentation and disclosure in the financial statements"', url: 'https://assets.kpmg.com/content/dam/kpmg/xx/pdf/2024/06/isg-first-impressions-presentation-and-disclosure-ifrs-18.pdf' },
      { label: 'ESMA, Public Statement on IFRS 18 (restatement of comparatives)', url: 'https://www.esma.europa.eu/sites/default/files/2026-02/ESMA32-193237008-9180_Public_Statement_IFRS_18.pdf' },
      { label: 'BDO Australia, "IFRS 18: The clock is ticking" (interim periods)', url: 'https://www.bdo.com.au/en-au/blogs/corporate-reporting/why-you-should-start-preparing-now-for-ifrs-18' },
      { label: 'Odoo documentation, Chart of accounts (account types, tags, groups)', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'Odoo documentation, Custom reports', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/customize.html' }
    ]
  },
  ar: {
    slug: 'ifrs-18-saudi-companies-odoo',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُعاد فيها قائمة الدخل في ثلاثة أشرطة متراكبة، التشغيل والاستثمار والتمويل، ويظهر المجموع الفرعي الجديد للربح التشغيلي بخط سماوي.' },
    date: '2027-01-26',
    title: 'المعيار {lat}IFRS 18{/lat} للمنشآت السعودية: ماذا يتغير في قائمة الدخل في {lat}2027{/lat} وكيف تجهّز {lat}Odoo{/lat}',
    metaTitle: 'المعيار {lat}IFRS 18{/lat} للمنشآت السعودية وتجهيز {lat}Odoo{/lat}',
    dek: 'يحل المعيار {lat}IFRS 18{/lat} محل {lat}IAS 1{/lat} للفترات التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده. تحصل قائمة الدخل على فئات جديدة ومجاميع فرعية إلزامية، وتنتقل مقاييس الأداء التي تحددها الإدارة إلى الإيضاحات المراجَعة، ويجب تعديل أرقام {lat}2026{/lat}. إليك ما يعنيه ذلك لمنشأة سعودية تعمل على {lat}Odoo{/lat}.',
    description: 'المعيار {lat}IFRS 18{/lat} في السعودية: فئات قائمة الدخل ومجاميعها الجديدة، ومقاييس الأداء الإدارية، وتوقيت هيئة السوق المالية، وتعديل مقارنات {lat}2026{/lat}، وإعداد {lat}Odoo{/lat}.',
    keywords: [
      'المعيار الدولي {lat}IFRS 18{/lat} في السعودية',
      'عرض القوائم المالية {lat}IFRS 18{/lat}',
      'فئات قائمة الدخل التشغيل والاستثمار والتمويل',
      'مقاييس الأداء المحددة من الإدارة',
      'تجهيز أودو للمعيار {lat}IFRS 18{/lat}',
      'تعديل أرقام المقارنة {lat}IFRS 18{/lat}'
    ],
    about: ['المعيار الدولي للتقرير المالي {lat}18{/lat}: العرض والإفصاح في القوائم المالية', 'معيار المحاسبة الدولي {lat}1{/lat}', 'هيئة السوق المالية', 'الهيئة السعودية للمراجعين والمحاسبين', 'محاسبة {lat}Odoo{/lat}'],
    answer: 'يسري المعيار {lat}IFRS 18{/lat} على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده، ويحل محل {lat}IAS 1{/lat}. يصنّف الإيرادات والمصروفات في فئات التشغيل والاستثمار والتمويل وضرائب الدخل والعمليات غير المستمرة، ويشترط مجموعي الربح التشغيلي والربح قبل التمويل وضرائب الدخل، ويضع مقاييس الأداء التي تحددها الإدارة في إيضاح مراجَع. وفي {lat}Odoo{/lat} اربط كل حساب إيراد ومصروف بفئة عبر الوسوم، وابنِ التقرير الجديد، وشغّله على بيانات {lat}2026{/lat} لأرقام المقارنة المعدلة.',
    takeaways: [
      'يذكر مجلس معايير المحاسبة الدولية أن {lat}IFRS 18{/lat} يسري على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده، مع جواز التطبيق المبكر.',
      'أعلنت هيئة السوق المالية إلزامية المعيار للشركات المدرجة للفترات التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده، وذكر إعلانها أن الهيئة السعودية للمراجعين والمحاسبين اعتمدته محليًا.',
      'التطبيق بأثر رجعي: يجب أن تعرض المنشأة ذات السنة الميلادية قائمة دخل {lat}2026{/lat} معدلة ضمن قوائم {lat}2027{/lat}، مع مطابقة لكل بند.',
      'مقاييس الأداء التي تحددها الإدارة، مثل "الأرباح المعدلة قبل الفوائد والضرائب والإهلاك" المستخدمة في الاتصالات العامة، تُفصح وتُطابق في إيضاح واحد يشمله عمل المراجع.',
      'العمل في {lat}Odoo{/lat} في معظمه ربط: كل حساب إيراد ومصروف يحتاج فئة، وبعض الحسابات يجب تقسيمها قبل تعديل {lat}2026{/lat} بصورة نظيفة.'
    ],
    body: [
      { p: 'ستقابل معظم الإدارات المالية في السعودية المعيار {lat}IFRS 18{/lat} عبر سؤال بسيط من المراجع الخارجي في أوائل {lat}2027{/lat}: اعرضوا قائمة دخل {lat}2026{/lat} بالشكل الجديد. والإجابة سهلة إن كان كل حساب في الدفتر يعرف فئته مسبقًا، ومرهقة إن تُرك الربط لجدول بيانات في نهاية السنة. يشرح هذا المقال ما يغيره المعيار، وكيف يطبق في المملكة، وكيف تجهّز {lat}Odoo{/lat}، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما المعيار {lat}IFRS 18{/lat}؟' },
      { p: 'المعيار الدولي للتقرير المالي {lat}18{/lat} "العرض والإفصاح في القوائم المالية" هو معيار مجلس معايير المحاسبة الدولية الذي يحل محل {lat}IAS 1{/lat}. يحتفظ بكثير من أحكام {lat}IAS 1{/lat}، لكنه يغيّر هيكل قائمة الربح أو الخسارة، ويضيف الإفصاح عن مقاييس الأداء التي تحددها الإدارة، ويشدد قواعد تجميع المعلومات وتفصيلها. ويذكر المجلس أنه يسري على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده، مع جواز التطبيق المبكر. ولا يغيّر الإثبات ولا القياس: الإيرادات والمصروفات وربح السنة تبقى كما هي، ويتغير عرضها فقط.' },
      { h2: 'هل يسري المعيار على المنشآت السعودية، ومتى؟' },
      { p: 'بالنسبة للشركات المدرجة، نعم. أعلنت هيئة السوق المالية أن التطبيق الإلزامي للمعيار يبدأ للفترات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده، وأن للشركات المدرجة التطبيق المبكر خلال {lat}2026{/lat}، وأن عليها الإفصاح عن تقييم أولي للأثر المتوقع. وذكر إعلان الهيئة أن الهيئة السعودية للمراجعين والمحاسبين اعتمدت المعيار محليًا.' },
      { p: 'أما المنشآت غير المدرجة التي تعد قوائمها وفق المعايير الدولية المعتمدة في المملكة، فينطبق عليها التاريخ ذاته عبر اعتماد الهيئة السعودية للمراجعين والمحاسبين. ولم نتمكن من الاطلاع على وثيقة الاعتماد نفسها، فتأكد من نصها وأي متطلبات محلية على موقع الهيئة أو مع مراجعك. والمنشآت التي تطبق المعيار الدولي للمنشآت الصغيرة والمتوسطة لا يمسها {lat}IFRS 18{/lat} مباشرة.' },
      { p: 'وتبقى نقطة سعودية مفتوحة: قدّمت الهيئة السعودية للمراجعين والمحاسبين ورقة إلى المنتدى الاستشاري لمعايير المحاسبة التابع للمجلس في مارس {lat}2026{/lat} بشأن تفاعل الزكاة والأنظمة المشابهة الخارجة عن {lat}IAS 12{/lat} مع المجاميع الفرعية للمعيار. وحتى {lat}8{/lat} ديسمبر {lat}2026{/lat} لم نرَ نتيجة نهائية، فاتفق مع مراجعك على موضع عرض الزكاة قبل إنهاء الربط.' },
      { h2: 'ما الذي يتغير في قائمة الدخل؟' },
      { p: 'يُصنَّف كل بند إيراد ومصروف في واحدة من خمس فئات، ويُشترط مجموعان فرعيان جديدان في صلب القائمة.' },
      { table: {
        caption: 'فئات قائمة الدخل وفق {lat}IFRS 18{/lat} لمنشأة سعودية تجارية أو خدمية معتادة',
        head: ['الفئة', 'ما يدخل فيها (منشأة معتادة)', 'أمثلة من دفتر سعودي'],
        rows: [
          ['التشغيل', 'إيرادات ومصروفات الأنشطة الرئيسية، وكل ما لم يُصنف في فئة أخرى', 'الإيرادات وتكلفة المبيعات والرواتب والإيجار والإهلاك وانخفاض قيمة الذمم ومعظم فروق العملة على الأرصدة التجارية'],
          ['الاستثمار', 'عوائد الاستثمارات المحتفظ بها بمعزل عن الأنشطة الرئيسية، وحصة نتائج الشركات المستثمر فيها بطريقة حقوق الملكية', 'حصة ربح شركة زميلة، وتوزيعات استثمارات الأسهم، وإيجار عقار استثماري، وعوائد الودائع الفائضة'],
          ['التمويل', 'إيرادات ومصروفات المطلوبات التمويلية (القروض) والفائدة على مطلوبات أخرى كإطفاء الخصم', 'تكاليف المرابحة والقروض، وفائدة عقود الإيجار، وإطفاء خصم مكافأة نهاية الخدمة وفق التصنيف المعتمد'],
          ['ضرائب الدخل', 'مصروف الضريبة الداخل في نطاق {lat}IAS 12{/lat}', 'ضريبة الدخل والضريبة المؤجلة على حصص الملاك غير السعوديين؛ وعرض الزكاة يُتفق عليه مع المراجع'],
          ['العمليات غير المستمرة', 'كما يعرّفها {lat}IFRS 5{/lat}', 'نتائج فرع أو نشاط معروض للبيع']
        ]
      } },
      { p: 'والمجموعان الفرعيان الإلزاميان هما الربح التشغيلي (بعد فئة التشغيل) والربح قبل التمويل وضرائب الدخل (بعد فئة الاستثمار). والمنشآت التي نشاطها الرئيسي الاستثمار في الأصول أو تقديم التمويل، كشركات التمويل، تصنّف بعض البنود بطريقة مختلفة، لذا يجب توثيق تقييم الأنشطة الرئيسية أولًا. ووفق {lat}KPMG{/lat} تُصنف حصة ربح الشركات المستثمر فيها بطريقة حقوق الملكية دائمًا في الاستثمار، ولا تتطابق الفئات الجديدة تمامًا مع أقسام قائمة التدفقات النقدية.' },
      { h2: 'ما مقاييس الأداء التي تحددها الإدارة؟' },
      { p: 'مقياس الأداء الذي تحدده الإدارة مجموع فرعي للإيرادات والمصروفات تستخدمه المنشأة في اتصالاتها العامة خارج القوائم المالية لإيصال رؤية الإدارة للأداء، وليس من المجاميع التي تشترطها المعايير. ومن أمثلته الشائعة "الأرباح المعدلة قبل الفوائد والضرائب والإهلاك" و"صافي الربح المعدل" و"الربح التشغيلي قبل البنود غير المتكررة". ووفق {lat}IFRS 18{/lat} تُفصح هذه المقاييس في إيضاح واحد مع مطابقة لأقرب مجموع تشترطه المعايير، وأثر الضريبة والحصص غير المسيطرة لكل بند مطابقة، وتفسير لفائدة المقياس. ولأن الإيضاح جزء من القوائم المالية فإن المراجع يشمله بعمله.' },
      { p: 'وللشركة المدرجة يعني ذلك مراجعة عروض المستثمرين وإعلانات تداول وتقارير مجلس الإدارة الآن، وحصر كل رقم معدّل، وتقرير ما ستستمر في استخدامه. وللمنشآت غير المدرجة قد تحتاج المقاييس المستخدمة مع البنوك والمستثمرين إلى مراجعة في ضوء التعريف.' },
      { h2: 'كيف يتم تعديل أرقام {lat}2026{/lat}؟' },
      { p: 'يُطبق {lat}IFRS 18{/lat} بأثر رجعي. فالمنشأة ذات السنة الميلادية تعرض أرقام {lat}2026{/lat} معدلة وفق المعيار في قوائم {lat}2027{/lat} السنوية، ويشترط المعيار مطابقة لكل بند في قائمة دخل {lat}2026{/lat} بين المبالغ المعروضة سابقًا والمبالغ المعدلة. وتشير {lat}BDO{/lat} إلى أن المتطلبات الجديدة تسري على المنشآت ذات السنة الميلادية من أول فترة أولية في {lat}2027{/lat}، مع تعديل أرقام المقارنة الأولية.' },
      { p: 'التعديل عمليًا إعادة تبويب لا أرقام جديدة: صافي الربح لا يتغير. والخطر ليس في الحساب، بل في أن الدفتر قد لا يخبرك بفئة الرصيد لأن حسابًا واحدًا يخلط بنودًا من فئات مختلفة.' },
      { ul: [
        'حساب واحد "إيرادات أخرى" يجمع مبيعات الخردة (تشغيل) وتوزيعات الأرباح (استثمار) وعوائد الودائع البنكية (استثمار أو تمويل بحسب النشاط).',
        'حساب واحد "تكاليف تمويل" يجمع أرباح المرابحة وفائدة الإيجار والعمولات البنكية، وقد لا تكون كلها تمويلًا.',
        'فروق عملة تُقيد في حساب واحد سواء نشأت عن أرصدة تجارية أو عن قروض، بينما يصنّف المعيار فروق العملة في فئة البند الذي نشأت عنه.',
        'الانخفاض في القيمة وتغيرات القيمة العادلة مدمجة مع المصروفات التشغيلية.'
      ] },
      { h2: 'كيف تجهّز {lat}Odoo{/lat} للمعيار {lat}IFRS 18{/lat}؟' },
      { p: 'يوفر {lat}Odoo{/lat} الأدوات بالفعل: أنواع الحسابات تحرك التقارير القياسية وإقفال السنة، والوسوم تُربط بالحسابات وتستخدمها التقارير، ومجموعات الحسابات تجمع الحسابات الفرعية، ومحرك التقارير المخصصة يبني سطور التقرير من النطاقات وبادئات أرقام الحسابات والوسوم والمعادلات التي تجمع سطورًا أخرى. والعمل الحقيقي في الربط والانضباط حوله.' },
      { ol: [
        'وثّق تقييم النشاط الرئيسي وقرار عرض الزكاة مع مراجعك قبل لمس النظام.',
        'صدّر دليل الحسابات بأرصدة {lat}2026{/lat} وصنّف كل حساب إيراد ومصروف في فئة، وميّز الحسابات التي تخلط فئات.',
        'قسّم الحسابات المختلطة: أنشئ حسابات مستقلة (مثل إيراد التوزيعات، وعوائد الودائع، وفائدة الإيجار، وفروق عملة القروض)، وأعد تبويب قيود {lat}2026{/lat} بقيود موثقة، أو في جدول ربط خارج الدفتر إن فضّل المراجع ذلك.',
        'أنشئ وسومًا مثل {lat}IFRS18-OPERATING{/lat} و{lat}IFRS18-INVESTING{/lat} و{lat}IFRS18-FINANCING{/lat} و{lat}IFRS18-TAX{/lat}، واربط وسمًا واحدًا بكل حساب إيراد ومصروف. واستخدم نطاق أرقام أو مجموعة حسابات لكل فئة إن سمح الترقيم.',
        'ابنِ قائمة دخل وفق {lat}IFRS 18{/lat} بمحرك التقارير المخصصة: سطور تجمع قيود اليومية حسب الوسم، وسطور تجميعية للربح التشغيلي والربح قبل التمويل وضرائب الدخل.',
        'شغّل التقرير الجديد على {lat}2026{/lat} وطابقه بندًا ببند مع قائمة {lat}2026{/lat} المعروضة؛ فهذه المطابقة هي ما يطلب المعيار الإفصاح عنه.',
        'أضف ضابطًا: لا يُفعّل حساب إيراد أو مصروف جديد دون وسم فئة، وراجع الحسابات غير الموسومة في كل [[blog/month-end-close-checklist-odoo/|إقفال شهري]].',
        'إن كنت تنشر مقاييس أداء إدارية، فابنها سطورًا مستقلة من الوسوم ذاتها ليخرج إيضاح المطابقة من النظام لا من جدول بيانات.'
      ] },
      { p: 'اختبر التقرير على نسخة من قاعدة البيانات قبل تعديل بيئة التشغيل، وجمّد {lat}2026{/lat} بتاريخ قفل بعد الاتفاق على الأرقام المعدلة، وفق خطوات [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال نهاية السنة]]. وإن كنت تخطط لترقية الإصدار في {lat}2027{/lat} فأنجز الربط أولًا؛ ومسار الترقية في مقال [[blog/odoo-20-upgrade-plan-17-18-19/|خطة الترقية إلى {lat}Odoo 20{/lat}]].' },
      { h2: 'ماذا تفعل المنشأة السعودية في الأيام التسعين القادمة؟' },
      { table: {
        caption: 'خطة الجاهزية للمعيار {lat}IFRS 18{/lat} لمنشأة سعودية ذات سنة ميلادية (كما في {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['متى', 'الإجراء', 'المسؤول'],
        rows: [
          ['الآن', 'تأكيد تقييم النشاط الرئيسي وعرض الزكاة مع المراجع', 'المدير المالي والمراجع الخارجي'],
          ['الآن', 'حصر كل مقياس معدّل مستخدم في الاتصالات العامة', 'المدير المالي وعلاقات المستثمرين'],
          ['قبل إقفال {lat}2026{/lat}', 'ربط ووسم كل حسابات الإيرادات والمصروفات، وتقسيم الحسابات المختلطة', 'رئيس الحسابات ومسؤول {lat}Odoo{/lat}'],
          ['عند إقفال {lat}2026{/lat}', 'تشغيل تقرير {lat}IFRS 18{/lat} على {lat}2026{/lat} ومطابقته مع القائمة المعروضة', 'رئيس الحسابات'],
          ['أول فترة أولية في {lat}2027{/lat}', 'عرض الفئات والمجاميع الجديدة مع أرقام مقارنة معدلة', 'المدير المالي ولجنة المراجعة']
        ]
      } },
      { quote: 'المعيار {lat}IFRS 18{/lat} لا يغيّر ربحك، بل يختبر قدرة دفترك على تفسير مصدر هذا الربح.' },
      { p: 'تدعم {lat}MFT{/lat} المنشآت السعودية بمراجعات جاهزية لدليل الحسابات وفق {lat}IFRS 18{/lat}، وبإعداد {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة؛ فقرارات العرض يُتفق عليها مع مراجعك الخارجي المرخص. ويمكنك أيضًا إجراء فحص مجاني لميزان المراجعة على منصة {lat}SEG{/lat} لمعرفة الحسابات التي تحتاج تقسيمًا.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لمنشأة بعينها. تأكد من النص المعتمد وأي متطلبات لهيئة السوق المالية أو الهيئة السعودية للمراجعين والمحاسبين قبل اعتماد العرض النهائي.' }
    ],
    faq: [
      { q: 'متى يسري {lat}IFRS 18{/lat} في السعودية؟', a: 'على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat} أو بعده. أعلنت هيئة السوق المالية إلزاميته للشركات المدرجة من ذلك التاريخ مع جواز التطبيق المبكر في {lat}2026{/lat}، وذكر إعلانها أن الهيئة السعودية للمراجعين والمحاسبين اعتمدته محليًا. وعلى المنشآت غير المدرجة التأكد من نص الاعتماد مع مراجعها.' },
      { q: 'هل يغيّر المعيار صافي الربح؟', a: 'لا. يغيّر العرض والإفصاح لا الإثبات والقياس. يبقى ربح السنة كما هو، وتُعاد السطور التي فوقه في فئات بمجاميع فرعية جديدة.' },
      { q: 'هل يجب تعديل أرقام {lat}2026{/lat}؟', a: 'نعم. يُطبق المعيار بأثر رجعي، فتعرض قوائم {lat}2027{/lat} أرقام {lat}2026{/lat} بالهيكل الجديد، مع مطابقة لكل بند في قائمة الدخل بين المبالغ المعروضة سابقًا والمبالغ المعدلة.' },
      { q: 'أين تُعرض الزكاة وفق {lat}IFRS 18{/lat}؟', a: 'الزكاة ليست ضمن {lat}IAS 12{/lat} في إطار الهيئة السعودية للمراجعين والمحاسبين، وقد طرحت الهيئة تفاعلها مع المجاميع الفرعية للمعيار على المجلس الدولي. وحتى {lat}8{/lat} ديسمبر {lat}2026{/lat} لم نرَ نتيجة نهائية، فاتفق على العرض مع مراجعك وطبّقه باتساق على {lat}2026{/lat} و{lat}2027{/lat}.' },
      { q: 'هل يستطيع {lat}Odoo{/lat} إصدار قائمة دخل وفق {lat}IFRS 18{/lat}؟', a: 'نعم بالإعداد المناسب. ضع على كل حساب إيراد ومصروف وسم فئته، وابنِ تقريرًا بمحرك التقارير المخصصة يجمع حسب الوسم ويضيف مجموعي الربح التشغيلي والربح قبل التمويل وضرائب الدخل. والجودة تعتمد على الربط لا على البرنامج.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IFRS 18{/lat}: العرض والإفصاح في القوائم المالية', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/' },
      { label: 'هيئة السوق المالية، خبر: إطار التحول إلى المعيار {lat}IFRS 18{/lat} للشركات المدرجة {lat}(CMA N 4083){/lat}', url: 'https://cma.gov.sa/en/MediaCenter/NEWS/Pages/CMA_N_4083.aspx' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المنتدى الاستشاري مارس {lat}2026{/lat}، ورقة الهيئة السعودية للمراجعين والمحاسبين عن الزكاة', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/march/asaf/ap10-socpa-presentation-zakat.pdf' },
      { label: '{lat}KPMG{/lat}، الانطباعات الأولى عن المعيار {lat}IFRS 18{/lat}', url: 'https://assets.kpmg.com/content/dam/kpmg/xx/pdf/2024/06/isg-first-impressions-presentation-and-disclosure-ifrs-18.pdf' },
      { label: '{lat}ESMA{/lat}، بيان عام بشأن {lat}IFRS 18{/lat} (تعديل أرقام المقارنة)', url: 'https://www.esma.europa.eu/sites/default/files/2026-02/ESMA32-193237008-9180_Public_Statement_IFRS_18.pdf' },
      { label: '{lat}BDO{/lat} أستراليا، المعيار {lat}IFRS 18{/lat} والفترات الأولية', url: 'https://www.bdo.com.au/en-au/blogs/corporate-reporting/why-you-should-start-preparing-now-for-ifrs-18' },
      { label: 'توثيق {lat}Odoo{/lat}، دليل الحسابات (الأنواع والوسوم والمجموعات)', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/get_started/chart_of_accounts.html' },
      { label: 'توثيق {lat}Odoo{/lat}، التقارير المخصصة', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/reporting/customize.html' }
    ]
  }
};
