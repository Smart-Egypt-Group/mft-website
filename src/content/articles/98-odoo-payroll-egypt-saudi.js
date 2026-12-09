// 98. Odoo payroll for Egypt and Saudi Arabia: the l10n_eg_hr_payroll and l10n_sa_hr_payroll localisations, salary rules, social insurance and GOSI, end of service, and what still needs configuration (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-payroll-egypt-saudi',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a payslip split into gross pay, social insurance and net pay, with two branches labelled Egypt and Saudi Arabia and the end of service provision line highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Odoo payroll for Egypt and Saudi Arabia: what the localisation does and what you still configure',
    metaTitle: 'Odoo Payroll for Egypt and Saudi Arabia: Setup Guide',
    dek: 'Odoo ships payroll localisations for both countries, with salary rules for social insurance, GOSI, leave and end of service. They are a strong start, not a finished payroll. Here is what the modules do, where the defaults need checking, and the controls we put around them.',
    description: 'Odoo payroll for Egypt and Saudi Arabia: localisation modules, social insurance and GOSI rules, end of service, WPS, and what you must still configure.',
    keywords: [
      'Odoo payroll Egypt and Saudi Arabia',
      'Odoo payroll Egypt localization',
      'Odoo payroll Saudi Arabia GOSI',
      'l10n_sa_hr_payroll',
      'l10n_eg_hr_payroll',
      'end of service calculation in Odoo',
      'Odoo WPS file Saudi Arabia'
    ],
    about: ['Odoo Payroll', 'Odoo Egypt payroll localization (l10n_eg_hr_payroll)', 'Odoo Saudi Arabia payroll localization (l10n_sa_hr_payroll)', 'General Organization for Social Insurance (GOSI)', 'Egyptian Social Insurance and Pensions Law No. 148 of 2019', 'Saudi Labor Law, Articles 84 and 85'],
    answer: 'Odoo payroll for Egypt and Saudi Arabia runs on two localisation modules, l10n_eg_hr_payroll and l10n_sa_hr_payroll, each with an accounting link module. They install salary structures, rules for social insurance or GOSI, leave, overtime and end of service, and payroll journal entries. You still configure contracts, insurable wages, rule parameters, the chart of accounts mapping and legal checks.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, Egypt payroll uses l10n_eg_hr_payroll and l10n_eg_hr_payroll_account; Saudi payroll uses l10n_sa_hr_payroll and l10n_sa_hr_payroll_account.',
      'The Egypt module computes social insurance at 11% (employee) and 18.75% (employer) of a reference amount you enter per contract, so the January insurable wage caps are your job, not Odoo’s.',
      'The Saudi module reads GOSI rates from rule parameters by nationality, and Odoo 20 documents an optional GOSI integration that retrieves contribution percentages through the GOSI API.',
      'Both localisations accrue end of service and leave provisions monthly; check the termination reasons Odoo applies against the labour law and the employment contract before the first leaver.',
      'Saudi payroll needs a trusted IBAN on every employee and the establishment bank account before Odoo can produce WPS payment files.',
      'Treat the first two months as a parallel run: compare each payslip with the old system and reconcile the payroll entry to the bank and the social insurance statement.'
    ],
    body: [
      { p: 'Payroll is where an ERP project meets the law most directly: a wrong bracket or an outdated insurance cap repeats on every payslip. Odoo now ships payroll localisations for both Egypt and Saudi Arabia. This guide explains what they do as documented in Odoo 19 and 20 documentation as of 9 December 2026, what still needs to be configured or checked by your team, and the controls we recommend before go-live.' },
      { p: 'Payroll in Odoo is part of the Enterprise edition; the two localisation modules are not in Odoo’s public Community source code, which is one of the points we cover in [[blog/odoo-community-vs-enterprise-egypt/|Odoo Community or Enterprise in Egypt]]. If you are still scoping the project, the [[tools/odoo-scope-estimator/|Odoo scope estimator]] lists payroll as a separate driver because it adds data, testing and legal review.' },
      { h2: 'What does Odoo payroll for Egypt and Saudi Arabia include?' },
      { p: 'Odoo payroll for Egypt and Saudi Arabia includes, for each country, a payroll module with salary structures and rules, and an accounting module that maps payslip lines to the chart of accounts so validated payslips post journal entries. The table summarises what the official documentation describes.' },
      { table: {
        caption: 'Odoo payroll localisations for Egypt and Saudi Arabia, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Point', 'Egypt', 'Saudi Arabia'],
        rows: [
          ['Modules', 'l10n_eg_hr_payroll, l10n_eg_hr_payroll_account', 'l10n_sa_hr_payroll, l10n_sa_hr_payroll_account'],
          ['Social insurance', 'Employee 11%, employer 18.75% of the contract’s social insurance reference amount; Egyptian employees only', 'GOSI rule parameters for Saudi employer, non-Saudi employer and Saudi employee contributions; nationality drives the rate'],
          ['Income tax', 'Progressive salary tax rules with the EGP 20,000 personal exemption', 'No personal income tax rules (Saudi Arabia does not levy one on employment income)'],
          ['Leave', 'Annual leave of 21 days, sick leave paid 100%, 75% then 0%, unpaid leave at monthly salary divided by 30', 'Annual leave provision; sick leave paid 100% for 30 days, 75% for 60 days, then unpaid (Odoo 20 documentation)'],
          ['Overtime', 'Multipliers of 1.35 (day), 1.70 (night) and 2.0 (rest days and holidays) entered as payslip inputs', 'Overtime rate held in a rule parameter'],
          ['End of service', 'Monthly provision and a final benefit driven by day counts entered on the contract', 'Monthly provision and a final benefit computed by service length and termination reason'],
          ['Payment', 'Standard payment registration', 'WPS payment report; trusted IBAN required for every employee']
        ]
      } },
      { h2: 'How does Odoo calculate social insurance for Egyptian employees?' },
      { p: 'Odoo calculates Egyptian social insurance as 11% of the employee’s social insurance reference amount, deducted from the payslip, and 18.75% paid by the employer, as the Odoo Egypt payroll documentation states. These percentages match the employee and employer rates under the Social Insurance and Pensions Law No. 148 of 2019 as reported by PwC.' },
      { p: 'The weak point is the reference amount itself. Odoo reads it from a field on each employee’s contract; it does not apply the minimum and maximum insurable wage on its own. PwC reports that, from 1 January 2026, the minimum insurable wage is EGP 2,700 a month and the maximum EGP 16,700. If the reference amounts are not updated each January, both the insurance and the salary tax are wrong from the first payslip of the year, because employee insurance is deducted before tax is computed. Our guide to [[blog/egypt-payroll-tax-2026/|Egypt payroll tax 2026]] shows the order of the calculation and a worked example.' },
      { h3: 'Salary tax rules in the Egypt module' },
      { p: 'The Egypt module carries progressive salary tax brackets from 0% up to 27.5%, including the rule that withdraws lower bands above EGP 600,000 of annual taxable income, and the EGP 20,000 personal exemption. These match Law No. 7 of 2024 as reported by Deloitte. Before go-live, recompute a few real employees by hand, including one above EGP 600,000, and compare with the payslip.' },
      { p: 'Odoo’s documentation does not describe an export to the Egyptian Tax Authority’s unified payroll system. Plan how the monthly and annual payroll tax data will reach the ETA portal, and who reconciles the payroll tax account to what was filed.' },
      { h2: 'How does Odoo handle GOSI in Saudi Arabia?' },
      { p: 'Odoo handles GOSI in Saudi Arabia through rule parameters that hold the contribution rates for Saudi employers, non-Saudi employers and Saudi employees, and the employee’s nationality on the employee form selects which rates apply. Odoo states that it adds updated parameters for the current year and advises against editing them unless a national rule has changed.' },
      { p: 'Two cautions apply. First, rates under the new Social Insurance Law depend on the employee’s registration date as well as nationality, and secondary sources disagree on how the scheduled annuity steps apply to existing contributors; confirm each employee’s rate on the GOSI portal rather than relying on any article, including this one. Second, Odoo 20 documentation describes a GOSI integration, configured with credentials from the GOSI portal, that retrieves the contribution percentages for the annuities, occupational hazards and unemployment insurance (SANED) branches. If you use it, keep each employee’s Iqama or national ID correct, because the integration depends on it.' },
      { h3: 'WPS, Iqama and the employer’s other costs' },
      { ul: [
        'Every employee needs a trusted bank account (IBAN); without it, Odoo shows a warning and payroll cannot be processed, and WPS files cannot be generated.',
        'The establishment bank account and the Ministry of Human Resources establishment ID are set in the payroll settings.',
        'Annual employer costs such as Iqama fees, medical insurance and work permits are entered on the employee and recognised monthly; in Odoo 20 they feed an employee net cost figure that does not appear on the payslip PDF.',
        'The Saudi payroll accounting module brings 15 accounts from the Saudi chart, including basic salary, housing and transport allowances, GOSI payable, leave days provision and end of service provision. Map them to your own chart before the first run; our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|the Odoo chart of accounts for Egypt and Saudi Arabia]] explains the structure.'
      ] },
      { h2: 'How is end of service calculated in Odoo?' },
      { p: 'End of service in Odoo is calculated in two parts: a monthly provision posted with each payslip, and a final benefit on the leaver’s last payslip. How each part works differs by country.' },
      { p: 'In the Egypt module, the provision is the contract’s provision number of days divided by 12, multiplied by the daily salary (wage plus allowances, divided by 30), and the final benefit is the daily salary multiplied by the end of service days on the contract. Odoo therefore applies whatever day count you enter; whether a payment is due, and how many days, is a contract and legal question to confirm under the Labour Law No. 14 of 2025, which EY reports took effect on 1 September 2025.' },
      { p: 'In the Saudi module, Odoo 20 documentation describes the benefit as half a month’s salary for each of the first five years and a full month for each later year, reduced to one third on resignation after two to five years of service. That matches the base rule in Article 84 of the Saudi Labor Law as published by the Ministry of Human Resources and Social Development. Check three points in your configuration:' },
      { ol: [
        'Resignation tiers. Article 85 also gives two thirds of the award for resignation after more than five and less than ten years, and the full award from ten years. Odoo’s documentation mentions only the two to five year tier, so test a resignation at seven years and at eleven years before relying on the rule.',
        'Dismissal. Odoo’s documentation states that a fired employee receives no end of service benefit. Under the Labor Law, loss of the award is tied to dismissal for the specific reasons listed in the law, not to every termination by the employer. Map each termination reason in Odoo to the legal case it represents, and have HR counsel approve the mapping.',
        'The wage base. Odoo computes on the latest monthly salary including allowances. Confirm that the allowances in that base match what your contracts and counsel treat as wage for the award.'
      ] },
      { p: 'The provision follows the most expensive case (end of contract), and Odoo adds an adjustment line on the final payslip when the actual reason gives a lower amount. Reconcile the end of service provision account to an employee-by-employee schedule every quarter; it is one of the balances auditors test first.' },
      { h2: 'What still needs to be configured in Odoo payroll?' },
      { p: 'The localisation gives you rules; it does not know your employees, contracts or policies. In our implementations, these are the items that remain with the client and the partner:' },
      { ul: [
        'Contracts: wage, allowances, structure type, working schedule and, in Egypt, the social insurance reference amount and the leave and end of service day counts.',
        'Rule parameters: confirm each rate and cap for the current year against the authority, and record who checked it and when.',
        'Allowances and deductions specific to your company: shift allowances, commissions, loans, penalties, the Martyrs Fund deduction in Egypt, and any benefit in kind.',
        'Leave types and accrual policies, including any days above the statutory minimum.',
        'Accounting mapping: salary rule lines to expense, payable and provision accounts, and analytic distribution if payroll cost is reported by department or project.',
        'Approval workflow and access: who can edit contracts, who validates pay runs and who releases payment files. Our guide to [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] lists the conflicts to avoid.',
        'Year-end routines: the January insurable wage update in Egypt, the annual tax settlement data, and the GOSI rate review in Saudi Arabia.'
      ] },
      { h2: 'How do you test Odoo payroll before go-live?' },
      { ol: [
        'Pick a sample of employees covering every structure: Saudi and non-Saudi, Egyptian employees above and below the insurance cap, joiners, leavers, staff on sick leave and staff with overtime.',
        'Run at least two months in parallel with the current payroll, and explain every difference above a threshold you set in advance.',
        'Process one leaver of each termination reason in a test database and compare the end of service amount with a manual calculation reviewed by HR.',
        'Post the payroll entry, then reconcile net pay to the bank or WPS file, deductions to the social insurance statement, and provisions to the employee schedules.',
      ] },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] configures and tests payroll for Egyptian companies and supports Saudi companies with Odoo payroll configuration, readiness reviews and internal audit testing of the payroll cycle. We do not provide legal opinions on labour law; we build the configuration your HR counsel approves and the reconciliations that prove it works.' },
      { p: 'This article is general information as of 9 December 2026, not legal, tax or payroll advice. Rates, caps and labour law provisions change; confirm them with the authority and a licensed adviser before configuring a live payroll.' }
    ],
    faq: [
      { q: 'Does Odoo have payroll for Egypt?', a: 'Yes. As documented in Odoo 19 and 20 documentation as of 9 December 2026, the Egypt - Payroll module (l10n_eg_hr_payroll) includes salary rules, leave logic and compensation rules, and Egypt - Payroll with Accounting (l10n_eg_hr_payroll_account) adds the account mappings. Payroll is part of Odoo Enterprise.' },
      { q: 'Does Odoo calculate GOSI automatically?', a: 'Odoo computes GOSI on each payslip from rule parameters selected by the employee’s nationality, and Odoo 20 documents an optional GOSI integration that retrieves contribution percentages through the GOSI API. You still need to confirm each employee’s rate and registration on the GOSI portal.' },
      { q: 'Can Odoo generate the WPS file in Saudi Arabia?', a: 'Yes, Odoo can generate WPS payment reports from validated payslips, provided the establishment bank account and every employee’s IBAN are set up as trusted bank accounts. Without a trusted account, payroll cannot be processed for that employee.' },
      { q: 'How does Odoo calculate end of service in Saudi Arabia?', a: 'Odoo 20 documentation describes half a month’s salary for each of the first five years and a full month for each later year, reduced on resignation, with a monthly provision based on the end of contract case. Test resignation after five and ten years and the dismissal mapping against Articles 84 and 85 of the Labor Law before relying on it.' },
      { q: 'Do I still need to update insurable wages in Odoo every January in Egypt?', a: 'Yes. Odoo reads the social insurance reference amount from each contract. When the minimum and maximum insurable wage change, as they did on 1 January 2026, update the contracts before the January payroll, or both insurance and salary tax will be wrong.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Payroll localization: Egypt (modules, social insurance, tax brackets, provisions, end of service)', url: 'https://www.odoo.com/documentation/20.0/applications/hr/payroll/payroll_localizations/egypt.html' },
      { label: 'Odoo documentation 20.0, Payroll localization: Saudi Arabia (modules, GOSI parameters and integration, WPS, end of service)', url: 'https://www.odoo.com/documentation/20.0/applications/hr/payroll/payroll_localizations/saudi_arabia.html' },
      { label: 'Odoo documentation 19.0, Payroll localization: Saudi Arabia', url: 'https://www.odoo.com/documentation/19.0/applications/hr/payroll/payroll_localizations/saudi_arabia.html' },
      { label: 'Ministry of Human Resources and Social Development (Saudi Arabia), knowledge centre: end of service award under the Labor Law', url: 'https://hrsd.gov.sa/en/knowledge-centre/articles/317' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: other taxes (social insurance rates and 2026 caps)', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' },
      { label: 'Deloitte Middle East, Amendment to tax brackets and annual personal exemption (Law No. 7 of 2024)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/amendment-to-tax-brackets-and-annual-personal-exemption.html' },
      { label: 'EY, Egypt enacts new labor law with changes affecting employers beginning 1 September 2025', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-enacts-new-labor-law-with-changes-affecting-employers-beginning-1-september-2025' },
      { label: 'General Organization for Social Insurance (GOSI), coverages and contributions', url: 'https://gosi.gov.sa/GOSIOnline/Coverages&locale=en_US' }
    ]
  },
  ar: {
    slug: 'odoo-payroll-egypt-saudi',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر قسيمة راتب مقسمة إلى إجمالي الأجر والتأمينات وصافي الأجر، بفرعين لمصر والسعودية، مع إبراز سطر مخصص نهاية الخدمة باللون السماوي.' },
    date: '2026-12-09',
    title: 'الرواتب في أودو لمصر والسعودية: ماذا تقدم الحزمة المحلية وما الذي يبقى عليك إعداده',
    metaTitle: 'الرواتب في أودو لمصر والسعودية: دليل الإعداد',
    dek: 'يوفر {lat}Odoo{/lat} حزمتي رواتب محليتين للبلدين، بقواعد للتأمينات الاجتماعية والتأمينات السعودية والإجازات ومكافأة نهاية الخدمة. هي بداية قوية لا نظام رواتب جاهز. نشرح هنا ما تفعله الوحدات، وأين تحتاج الإعدادات الافتراضية إلى مراجعة، والضوابط التي نضعها حولها.',
    description: 'الرواتب في أودو لمصر والسعودية: وحدات الحزمة المحلية، وقواعد التأمينات الاجتماعية و{lat}GOSI{/lat}، ومخصص نهاية الخدمة، وملف حماية الأجور، وما يبقى عليك إعداده.',
    keywords: [
      'الرواتب في أودو',
      'نظام الرواتب في أودو مصر',
      'رواتب أودو السعودية التأمينات الاجتماعية',
      'حساب مكافأة نهاية الخدمة في أودو',
      'التأمينات الاجتماعية في أودو',
      'ملف حماية الأجور من أودو',
      'إعداد قسيمة الراتب في أودو'
    ],
    about: ['تطبيق الرواتب في {lat}Odoo{/lat}', 'حزمة رواتب مصر {lat}(l10n_eg_hr_payroll){/lat}', 'حزمة رواتب السعودية {lat}(l10n_sa_hr_payroll){/lat}', 'المؤسسة العامة للتأمينات الاجتماعية', 'قانون التأمينات الاجتماعية والمعاشات المصري رقم {lat}148{/lat} لسنة {lat}2019{/lat}', 'نظام العمل السعودي، المادتان {lat}84{/lat} و{lat}85{/lat}'],
    answer: 'تعمل الرواتب في أودو لمصر والسعودية من خلال وحدتين محليتين، {lat}l10n_eg_hr_payroll{/lat} و{lat}l10n_sa_hr_payroll{/lat}، ولكل منهما وحدة ربط محاسبي. تثبّت الوحدتان هياكل الرواتب وقواعد التأمينات الاجتماعية أو التأمينات السعودية والإجازات والعمل الإضافي ونهاية الخدمة وقيود الرواتب. ويبقى عليك إعداد العقود والأجور التأمينية ومعاملات القواعد وربط الحسابات والمراجعة النظامية.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، تعتمد رواتب مصر على {lat}l10n_eg_hr_payroll{/lat} و{lat}l10n_eg_hr_payroll_account{/lat}، ورواتب السعودية على {lat}l10n_sa_hr_payroll{/lat} و{lat}l10n_sa_hr_payroll_account{/lat}.',
      'تحسب الوحدة المصرية التأمينات بنسبة {lat}11%{/lat} على العامل و{lat}18.75%{/lat} على صاحب العمل من أجر تأميني تُدخله في كل عقد، فتحديث الحدين الأدنى والأقصى في يناير مسؤوليتك لا مسؤولية النظام.',
      'تقرأ الوحدة السعودية نسب التأمينات من معاملات قواعد بحسب الجنسية، ويوثق {lat}Odoo 20{/lat} ربطًا اختياريًا مع التأمينات الاجتماعية يجلب نسب الاشتراك عبر واجهة برمجية.',
      'تحتسب الحزمتان مخصص نهاية الخدمة ومخصص الإجازات شهريًا؛ راجع أسباب انتهاء العلاقة كما يطبقها النظام مقابل نظام العمل والعقد قبل أول حالة ترك عمل.',
      'تتطلب الرواتب السعودية حسابًا بنكيًا موثوقًا {lat}(IBAN){/lat} لكل موظف وحساب المنشأة قبل أن يُصدر النظام ملفات حماية الأجور.',
      'اعتبر أول شهرين تشغيلًا موازيًا: قارن كل قسيمة بالنظام القديم، وطابق قيد الرواتب مع البنك وكشف التأمينات.'
    ],
    body: [
      { p: 'الرواتب هي النقطة التي يلتقي فيها مشروع تخطيط الموارد بالقانون مباشرة. فالشريحة الضريبية الخاطئة أو الحد التأميني القديم يتكرران في كل قسيمة وكل شهر، ولا يظهر الخطأ إلا في التسوية السنوية أو عند ترك موظف للعمل. يوفر {lat}Odoo{/lat} اليوم حزمتي رواتب محليتين لمصر والسعودية. يشرح هذا الدليل ما تفعله الحزمتان وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وما يبقى على فريقك إعداده أو مراجعته، والضوابط التي نوصي بها قبل التشغيل الفعلي.' },
      { p: 'تطبيق الرواتب في {lat}Odoo{/lat} جزء من إصدار {lat}Enterprise{/lat}، ولم نجد الوحدتين المحليتين في الكود المصدري العام لإصدار {lat}Community{/lat}، وهي من النقاط التي نتناولها في مقال [[blog/odoo-community-vs-enterprise-egypt/|أودو Community أم Enterprise في مصر]]. وإن كنت ما زلت تحدد نطاق المشروع، فإن [[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] تعامل الرواتب كمحرك مستقل للتكلفة لأنها تضيف بيانات واختبارات ومراجعة نظامية.' },
      { h2: 'ماذا تشمل الرواتب في أودو لمصر والسعودية؟' },
      { p: 'تشمل الرواتب في أودو لكل بلد وحدة رواتب بهياكلها وقواعدها، ووحدة محاسبية تربط بنود القسيمة بدليل الحسابات بحيث يولّد اعتماد القسائم قيود اليومية. يلخص الجدول ما يذكره التوثيق الرسمي.' },
      { table: {
        caption: 'حزم الرواتب المحلية في {lat}Odoo{/lat} لمصر والسعودية، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['البند', 'مصر', 'السعودية'],
        rows: [
          ['الوحدات', '{lat}l10n_eg_hr_payroll{/lat} و{lat}l10n_eg_hr_payroll_account{/lat}', '{lat}l10n_sa_hr_payroll{/lat} و{lat}l10n_sa_hr_payroll_account{/lat}'],
          ['التأمينات', 'العامل {lat}11%{/lat} وصاحب العمل {lat}18.75%{/lat} من الأجر التأميني المسجل في العقد؛ للموظفين المصريين فقط', 'معاملات للاشتراك على صاحب العمل للسعودي وغير السعودي وعلى الموظف السعودي؛ والجنسية تحدد النسبة'],
          ['ضريبة الدخل', 'قواعد تصاعدية لضريبة المرتبات مع الإعفاء الشخصي {lat}20,000{/lat} جنيه', 'لا توجد قواعد لضريبة دخل على الأجور'],
          ['الإجازات', 'إجازة سنوية {lat}21{/lat} يومًا، ومرضية بأجر كامل ثم {lat}75%{/lat} ثم دون أجر، وإجازة دون أجر بقسمة الراتب على {lat}30{/lat}', 'مخصص إجازة سنوية؛ ومرضية بأجر كامل {lat}30{/lat} يومًا ثم {lat}75%{/lat} لستين يومًا ثم دون أجر (توثيق {lat}Odoo 20{/lat})'],
          ['العمل الإضافي', 'معاملات {lat}1.35{/lat} نهارًا و{lat}1.70{/lat} ليلًا و{lat}2.0{/lat} في الراحات والعطلات، تُدخل كمدخلات في القسيمة', 'نسبة العمل الإضافي في معامل قاعدة'],
          ['نهاية الخدمة', 'مخصص شهري ومكافأة نهائية بحسب عدد الأيام المسجل في العقد', 'مخصص شهري ومكافأة نهائية بحسب مدة الخدمة وسبب الانتهاء'],
          ['الصرف', 'تسجيل دفعات عادي', 'تقرير دفعات حماية الأجور، ويلزم {lat}IBAN{/lat} موثوق لكل موظف']
        ]
      } },
      { h2: 'كيف يحسب أودو التأمينات الاجتماعية للموظفين في مصر؟' },
      { p: 'يحسب {lat}Odoo{/lat} التأمينات الاجتماعية المصرية بنسبة {lat}11%{/lat} من الأجر التأميني للموظف تُخصم من القسيمة، و{lat}18.75%{/lat} يتحملها صاحب العمل، كما ينص توثيق رواتب مصر. وتطابق النسبتان حصتي العامل وصاحب العمل في قانون التأمينات الاجتماعية والمعاشات رقم {lat}148{/lat} لسنة {lat}2019{/lat} كما تنشرها {lat}PwC{/lat}.' },
      { p: 'الثغرة في الأجر التأميني نفسه. فالنظام يقرؤه من حقل في عقد كل موظف، ولا يطبق الحدين الأدنى والأقصى للأجر التأميني من تلقاء نفسه. وتذكر {lat}PwC{/lat} أن الحد الأدنى من {lat}1{/lat} يناير {lat}2026{/lat} هو {lat}2,700{/lat} جنيه شهريًا والحد الأقصى {lat}16,700{/lat} جنيه. فإذا لم تُحدَّث الأجور التأمينية كل يناير، أخطأ حساب التأمينات وضريبة المرتبات معًا من أول قسيمة في السنة، لأن حصة العامل تُخصم قبل حساب الضريبة. ويعرض مقال [[blog/egypt-payroll-tax-2026/|ضريبة المرتبات في مصر 2026]] ترتيب الحساب ومثالًا تطبيقيًا.' },
      { h3: 'قواعد ضريبة المرتبات في الوحدة المصرية' },
      { p: 'تحمل الوحدة المصرية شرائح تصاعدية من {lat}0%{/lat} حتى {lat}27.5%{/lat}، ومنها قاعدة سقوط الشرائح الأدنى لمن يتجاوز دخله الخاضع السنوي {lat}600,000{/lat} جنيه، والإعفاء الشخصي {lat}20,000{/lat} جنيه، وهي مطابقة للقانون رقم {lat}7{/lat} لسنة {lat}2024{/lat} كما نشرته {lat}Deloitte{/lat}. وقبل التشغيل أعد حساب ثلاثة أو أربعة موظفين فعليين يدويًا، منهم واحد فوق {lat}600,000{/lat} جنيه وآخر التحق في منتصف السنة، وقارن النتيجة بالقسيمة.' },
      { p: 'ولا يصف توثيق {lat}Odoo{/lat} تصديرًا إلى منظومة المرتبات الموحدة لدى مصلحة الضرائب المصرية. خطط لكيفية وصول بيانات ضريبة المرتبات الشهرية والسنوية إلى بوابة المصلحة، ومن يطابق حساب الضريبة مع ما قُدّم.' },
      { h2: 'كيف يتعامل أودو مع التأمينات الاجتماعية في السعودية؟' },
      { p: 'يتعامل {lat}Odoo{/lat} مع اشتراكات المؤسسة العامة للتأمينات الاجتماعية من خلال معاملات قواعد تحفظ نسب الاشتراك على صاحب العمل للموظف السعودي وغير السعودي وعلى الموظف السعودي، وتحدد جنسية الموظف في ملفه أي النسب تُطبق. ويذكر التوثيق أن {lat}Odoo{/lat} يضيف معاملات محدّثة للسنة الجارية، وينصح بعدم تعديلها ما لم يتغير حكم نظامي.' },
      { p: 'وهنا تنبيهان. الأول أن النسب في نظام التأمينات الاجتماعية الجديد تعتمد على تاريخ تسجيل الموظف إلى جانب جنسيته، والمصادر الثانوية تختلف في كيفية تطبيق الزيادات المجدولة لفرع المعاشات على المشتركين القائمين؛ فتحقق من نسبة كل موظف في بوابة التأمينات ولا تعتمد على أي مقال، بما فيه هذا المقال. والثاني أن توثيق {lat}Odoo 20{/lat} يصف ربطًا مع التأمينات يُعد ببيانات اعتماد من بوابتها، ويجلب نسب الاشتراك لفروع المعاشات والأخطار المهنية والتعطل عن العمل (ساند). وإن استخدمته فاحرص على صحة رقم الإقامة أو الهوية الوطنية لكل موظف، لأن الربط يعتمد عليه.' },
      { h3: 'حماية الأجور والإقامة وتكاليف صاحب العمل الأخرى' },
      { ul: [
        'يحتاج كل موظف إلى حساب بنكي موثوق {lat}(IBAN){/lat}؛ وبدونه يظهر تنبيه ولا يمكن تشغيل رواتبه ولا إصدار ملفات حماية الأجور.',
        'يُضبط حساب المنشأة البنكي ورقم المنشأة لدى وزارة الموارد البشرية في إعدادات الرواتب.',
        'تُدخل تكاليف صاحب العمل السنوية مثل رسوم الإقامة والتأمين الطبي ورخص العمل في ملف الموظف وتُثبت شهريًا؛ وفي {lat}Odoo 20{/lat} تدخل في رقم صافي تكلفة الموظف الذي لا يظهر في قسيمة الموظف.',
        'تجلب الوحدة المحاسبية السعودية {lat}15{/lat} حسابًا من الدليل السعودي، منها الراتب الأساسي وبدلا السكن والنقل والتأمينات المستحقة ومخصص الإجازات ومخصص نهاية الخدمة. اربطها بدليلك قبل أول تشغيل؛ ويشرح دليل [[blog/odoo-chart-of-accounts-egypt-saudi/|شجرة الحسابات في أودو لمصر والسعودية]] الهيكل المناسب.'
      ] },
      { h2: 'كيف تُحسب مكافأة نهاية الخدمة في أودو؟' },
      { p: 'تُحسب مكافأة نهاية الخدمة في {lat}Odoo{/lat} على جزأين: مخصص شهري يُرحّل مع كل قسيمة، ومكافأة نهائية في آخر قسيمة للموظف المغادر. وتختلف طريقة كل جزء بحسب البلد.' },
      { p: 'في الوحدة المصرية، المخصص الشهري هو عدد أيام المخصص المسجل في العقد مقسومًا على {lat}12{/lat} ومضروبًا في الأجر اليومي (الأجر والبدلات مقسومة على {lat}30{/lat})، والمكافأة النهائية هي الأجر اليومي مضروبًا في أيام نهاية الخدمة المسجلة في العقد. أي أن النظام يطبق ما تُدخله من أيام؛ أما استحقاق المكافأة وعدد أيامها فمسألة تعاقدية ونظامية تُراجع وفق قانون العمل رقم {lat}14{/lat} لسنة {lat}2025{/lat}، الذي تذكر {lat}EY{/lat} أنه نافذ منذ {lat}1{/lat} سبتمبر {lat}2025{/lat}.' },
      { p: 'وفي الوحدة السعودية، يصف توثيق {lat}Odoo 20{/lat} المكافأة بأنها أجر نصف شهر عن كل سنة من السنوات الخمس الأولى وأجر شهر عن كل سنة بعدها، وتنخفض إلى الثلث عند الاستقالة بعد خدمة من سنتين إلى خمس. ويتفق ذلك مع القاعدة الأساسية في المادة {lat}84{/lat} من نظام العمل كما تنشرها وزارة الموارد البشرية والتنمية الاجتماعية. وراجع في إعدادك ثلاث نقاط:' },
      { ol: [
        'شرائح الاستقالة: تمنح المادة {lat}85{/lat} أيضًا ثلثي المكافأة عند الاستقالة بعد أكثر من خمس سنوات وأقل من عشر، والمكافأة كاملة من عشر سنوات. والتوثيق لا يذكر إلا شريحة السنتين إلى الخمس، فاختبر استقالة بعد سبع سنوات وبعد إحدى عشرة سنة قبل الاعتماد على القاعدة.',
        'الفصل: يذكر التوثيق أن الموظف المفصول لا يستحق مكافأة. أما في نظام العمل فسقوط المكافأة مرتبط بالفصل للأسباب المحددة نظامًا، لا بكل إنهاء من صاحب العمل. اربط كل سبب انتهاء في النظام بالحالة النظامية التي يمثلها، واعتمد الربط من المستشار القانوني للموارد البشرية.',
        'وعاء الأجر: يحسب النظام على آخر راتب شهري شاملًا البدلات. تأكد أن البدلات الداخلة فيه تطابق ما تعده عقودك ومستشارك أجرًا لأغراض المكافأة.'
      ] },
      { p: 'ويُبنى المخصص على الحالة الأعلى تكلفة (انتهاء العقد)، ويضيف النظام سطر تسوية في القسيمة النهائية إذا كان السبب الفعلي يعطي مبلغًا أقل. طابق حساب مخصص نهاية الخدمة مع كشف تفصيلي لكل موظف كل ربع سنة؛ فهو من أول الأرصدة التي يختبرها المراجع.' },
      { h2: 'ما الذي يبقى إعداده في رواتب أودو؟' },
      { p: 'الحزمة المحلية تعطيك القواعد؛ لكنها لا تعرف موظفيك ولا عقودك ولا سياساتك. وفي مشروعاتنا تبقى البنود التالية على المنشأة والشريك المنفذ:' },
      { ul: [
        'العقود: الأجر والبدلات ونوع الهيكل وجدول العمل، وفي مصر الأجر التأميني وأيام الإجازات ونهاية الخدمة.',
        'معاملات القواعد: تأكيد كل نسبة وحد للسنة الجارية من الجهة المختصة، وتوثيق من راجعها ومتى.',
        'البدلات والاستقطاعات الخاصة بشركتك: بدل الورديات والعمولات والسلف والجزاءات، واستقطاع صندوق الشهداء في مصر، وأي مزايا عينية.',
        'أنواع الإجازات وسياسات الاستحقاق، ومنها أي أيام تزيد على الحد النظامي.',
        'الربط المحاسبي: بنود القسيمة بحسابات المصروف والمستحق والمخصص، والتوزيع التحليلي إن كانت تكلفة الرواتب تُعرض حسب الإدارة أو المشروع.',
        'دورة الاعتماد والصلاحيات: من يعدّل العقود، ومن يعتمد دفعات الرواتب، ومن يصدر ملفات الصرف. ويعرض مقال [[blog/segregation-of-duties-odoo/|الفصل بين المهام في أودو]] التعارضات التي يجب تجنبها.',
        'إجراءات نهاية السنة: تحديث الأجور التأمينية في يناير في مصر، وبيانات التسوية الضريبية السنوية، ومراجعة نسب التأمينات في السعودية.'
      ] },
      { quote: 'الحزمة المحلية للرواتب قواعد كتبها غيرك لصاحب عمل متوسط، وعقودك ليست متوسطة.' },
      { h2: 'كيف تختبر رواتب أودو قبل التشغيل الفعلي؟' },
      { ol: [
        'اختر عينة تغطي كل الهياكل: سعوديين وغير سعوديين، وموظفين مصريين فوق الحد التأميني وتحته، وملتحقين جددًا ومغادرين، ومن عليهم إجازات مرضية أو عمل إضافي.',
        'شغّل شهرين على الأقل بالتوازي مع نظام الرواتب الحالي، وفسّر كل فرق يتجاوز حدًا تحدده مسبقًا.',
        'عالج حالة مغادرة لكل سبب انتهاء في قاعدة بيانات تجريبية، وقارن مبلغ نهاية الخدمة بحساب يدوي تراجعه الموارد البشرية.',
        'رحّل قيد الرواتب، ثم طابق صافي الأجور مع البنك أو ملف حماية الأجور، والاستقطاعات مع كشف التأمينات، والمخصصات مع الكشوف التفصيلية.',
        'جمّد تعديل معاملات القواعد بعد الاعتماد، بحيث يمر أي تعديل لاحق بطلب موثق.'
      ] },
      { p: 'يتولى [[services/odoo-erp/|فريق أودو في MFT]] إعداد الرواتب واختبارها للشركات المصرية، ويدعم المنشآت السعودية في إعداد رواتب {lat}Odoo{/lat} ومراجعات الجاهزية واختبارات التدقيق الداخلي على دورة الرواتب. ولا نقدم آراء قانونية في نظام العمل؛ بل نبني الإعداد الذي يعتمده مستشارك القانوني، والمطابقات التي تثبت صحته.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية. النسب والحدود وأحكام العمل تتغير؛ فتحقق منها لدى الجهة المختصة ومع مستشار مرخص قبل إعداد رواتب فعلية.' }
    ],
    faq: [
      { q: 'هل يوجد نظام رواتب مصري في أودو؟', a: 'نعم. وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، تضم وحدة رواتب مصر {lat}(l10n_eg_hr_payroll){/lat} قواعد الرواتب والإجازات والتعويضات، وتضيف وحدة الرواتب مع المحاسبة {lat}(l10n_eg_hr_payroll_account){/lat} ربط الحسابات. وتطبيق الرواتب جزء من إصدار {lat}Enterprise{/lat}.' },
      { q: 'هل يحسب أودو اشتراكات التأمينات الاجتماعية السعودية تلقائيًا؟', a: 'يحسبها النظام في كل قسيمة من معاملات قواعد تختارها جنسية الموظف، ويوثق {lat}Odoo 20{/lat} ربطًا اختياريًا يجلب نسب الاشتراك من التأمينات عبر واجهة برمجية. ويبقى عليك التحقق من نسبة كل موظف وتسجيله في بوابة التأمينات.' },
      { q: 'هل يصدر أودو ملف حماية الأجور في السعودية؟', a: 'نعم، يصدر النظام تقارير دفعات حماية الأجور من القسائم المعتمدة، بشرط إعداد حساب المنشأة البنكي و{lat}IBAN{/lat} كل موظف كحسابات موثوقة. وبدون حساب موثوق لا يمكن تشغيل رواتب ذلك الموظف.' },
      { q: 'كيف يحسب أودو مكافأة نهاية الخدمة في السعودية؟', a: 'يصف توثيق {lat}Odoo 20{/lat} أجر نصف شهر عن كل سنة من السنوات الخمس الأولى وأجر شهر عن كل سنة بعدها، مع تخفيض عند الاستقالة، ومخصصًا شهريًا على أساس حالة انتهاء العقد. اختبر الاستقالة بعد خمس وعشر سنوات وربط حالات الفصل مقابل المادتين {lat}84{/lat} و{lat}85{/lat} قبل الاعتماد عليه.' },
      { q: 'هل يجب تحديث الأجور التأمينية في أودو كل يناير في مصر؟', a: 'نعم. يقرأ النظام الأجر التأميني من كل عقد. وعندما يتغير الحدان الأدنى والأقصى، كما حدث في {lat}1{/lat} يناير {lat}2026{/lat}، حدّث العقود قبل رواتب يناير، وإلا أخطأ حساب التأمينات وضريبة المرتبات معًا.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، حزمة الرواتب المحلية لمصر (الوحدات والتأمينات والشرائح والمخصصات ونهاية الخدمة)', url: 'https://www.odoo.com/documentation/20.0/applications/hr/payroll/payroll_localizations/egypt.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، حزمة الرواتب المحلية للسعودية (الوحدات ومعاملات التأمينات والربط وحماية الأجور ونهاية الخدمة)', url: 'https://www.odoo.com/documentation/20.0/applications/hr/payroll/payroll_localizations/saudi_arabia.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، حزمة الرواتب المحلية للسعودية', url: 'https://www.odoo.com/documentation/19.0/applications/hr/payroll/payroll_localizations/saudi_arabia.html' },
      { label: 'وزارة الموارد البشرية والتنمية الاجتماعية، مركز المعرفة: مكافأة نهاية الخدمة في نظام العمل', url: 'https://hrsd.gov.sa/en/knowledge-centre/articles/317' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الضرائب الأخرى (نسب التأمينات وحدود {lat}2026{/lat})', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' },
      { label: '{lat}Deloitte{/lat} الشرق الأوسط، تعديل الشرائح الضريبية والإعفاء الشخصي (القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat})', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/amendment-to-tax-brackets-and-annual-personal-exemption.html' },
      { label: '{lat}EY{/lat}، مصر تصدر قانون عمل جديدًا نافذًا من {lat}1{/lat} سبتمبر {lat}2025{/lat}', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-enacts-new-labor-law-with-changes-affecting-employers-beginning-1-september-2025' },
      { label: 'المؤسسة العامة للتأمينات الاجتماعية، التغطيات والاشتراكات', url: 'https://gosi.gov.sa/GOSIOnline/Coverages&locale=en_US' }
    ]
  }
};
