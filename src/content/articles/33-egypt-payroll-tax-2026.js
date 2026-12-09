// 33. Egypt payroll (salary) tax 2026: brackets, personal exemption, the falling-bracket rule, the ETA unified payroll system, monthly and annual filings, and social insurance (as of 8 Dec 2026)
module.exports = {
  en: {
    slug: 'egypt-payroll-tax-2026',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a four-column register of tax problems, legal bases, remedies and controls, with the prevention control on one row highlighted in cyan.' },
    date: '2026-02-27',
    updated: '2026-12-08',
    title: 'Egypt payroll tax 2026: brackets, exemption, the ETA payroll system and the annual settlement',
    metaTitle: 'Egypt Payroll Tax 2026: Brackets and Filings',
    dek: 'The salary tax bands in force for 2026, the EGP 20,000 personal exemption, the rule that removes lower bands for higher earners, the ETA unified payroll system, the monthly and annual filings, and a worked example labelled as hypothetical.',
    description: 'Egypt payroll tax 2026: bands from 0% to 27.5%, EGP 20,000 exemption, falling-bracket rule, ETA payroll system, monthly remittance and January settlement.',
    keywords: [
      'Egypt payroll tax 2026',
      'Egypt salary tax brackets 2026',
      'Egypt personal exemption 20000',
      'ETA unified payroll system',
      'annual salary tax settlement Egypt form 6',
      'Egypt social insurance 2026 maximum wage'
    ],
    about: ['Income Tax Law No. 91 of 2005 (salary income)', 'Law No. 7 of 2024 amending the tax brackets and personal exemption', 'Egyptian Tax Authority (ETA) unified payroll tax system', 'Social Insurance and Pensions Law No. 148 of 2019', 'National Organization for Social Insurance (Egypt)'],
    answer: 'Salary tax in Egypt for 2026 follows the bands set by Law No. 7 of 2024: after a personal exemption of EGP 20,000, annual taxable income is taxed from 0% on the first EGP 40,000 up to 27.5% above EGP 1.2 million, with lower bands withdrawn as income rises above EGP 600,000. Employers calculate and remit monthly through the ETA unified payroll system and file the annual settlement by the end of January.',
    takeaways: [
      'The personal exemption is EGP 20,000 a year, raised from EGP 15,000 by Law No. 7 of 2024, according to Deloitte; we found no later change to the bands as of 8 December 2026.',
      'Bands on annual taxable income: 0% to EGP 40,000, then 10%, 15%, 20%, 22.5%, 25%, and 27.5% above EGP 1.2 million.',
      'Above EGP 600,000 of annual taxable income, the lower bands are withdrawn step by step; above EGP 1.2 million, only the 25% and 27.5% bands apply.',
      'Employers calculate the tax monthly through the ETA unified payroll system and remit it within 15 days after the month, according to KPMG Egypt.',
      'The annual settlement for private-sector employers is form 6, filed by the end of January for the previous year.',
      'Employee social insurance (11% of the insurable wage, capped at EGP 16,700 a month in 2026) is deducted before the tax is computed.'
    ],
    body: [
      { p: 'Payroll tax is the tax Egyptian employers handle most often and audit least. It is calculated every month, it moves with every raise, bonus and new joiner, and errors accumulate quietly until the annual settlement or an inspection. This guide sets out the 2026 salary tax bands, the personal exemption, the rule that removes lower bands for higher earners, the ETA unified payroll system, the filings and their deadlines, and how social insurance interacts with the tax, as of 8 December 2026.' },
      { p: 'Salary tax, in Egyptian law, is the income tax on wages, salaries and similar payments from employment under Income Tax Law No. 91 of 2005, withheld by the employer at source and paid to the Egyptian Tax Authority on the employee’s behalf. The employer is responsible for calculating and remitting it; tax withheld and not paid over remains the employer’s liability.' },
      { h2: 'What are the salary tax brackets in Egypt for 2026?' },
      { p: 'The 2026 salary tax bands are those introduced by Law No. 7 of 2024, issued on 21 February 2024 and applied to payroll from March 2024, according to Deloitte. We found no amendment to the bands or the exemption since then, including in the 2026 facilitation package, as of 8 December 2026. The bands apply to annual net taxable income after the personal exemption and employee social insurance.' },
      { table: {
        caption: 'Egypt salary tax bands for annual taxable income up to EGP 600,000 (Law No. 7 of 2024)',
        head: ['Annual taxable income (EGP)', 'Rate', 'Tax on the full band (our arithmetic)'],
        rows: [
          ['0 to 40,000', '0%', 'EGP 0'],
          ['40,000 to 55,000', '10%', 'EGP 1,500'],
          ['55,000 to 70,000', '15%', 'EGP 2,250'],
          ['70,000 to 200,000', '20%', 'EGP 26,000'],
          ['200,000 to 400,000', '22.5%', 'EGP 45,000'],
          ['400,000 to 1,200,000', '25%', 'EGP 200,000'],
          ['Above 1,200,000', '27.5%', 'On the excess']
        ]
      } },
      { p: 'Deloitte confirms the EGP 20,000 personal exemption and the EGP 40,000 zero-rate band; PwC’s Egypt tax summary lists the 22.5%, 25% and 27.5% bands at EGP 200,000, 400,000 and 1,200,000. Taxpayers with disabilities, or who care for a person with a disability, receive a higher exemption, which Mercans reports as 1.5 times the standard amount.' },
      { h2: 'How does the falling-bracket rule work for higher salaries?' },
      { p: 'Above EGP 600,000 of annual taxable income, the employee loses the lower bands one by one, so the whole income is taxed at higher rates. Practitioner summaries of Law No. 7 of 2024 describe the steps as follows:' },
      { table: {
        caption: 'Withdrawal of lower bands for higher incomes (as described in practitioner summaries of Law No. 7 of 2024)',
        head: ['Annual taxable income (EGP)', 'Bands withdrawn', 'How the first slice is taxed'],
        rows: [
          ['Up to 600,000', 'None', 'Full band table above'],
          ['600,000 to 700,000', '0%', 'First EGP 55,000 at 10%, then the normal bands'],
          ['700,000 to 800,000', '0% and 10%', 'First EGP 70,000 at 15%, then the normal bands'],
          ['800,000 to 900,000', '0%, 10% and 15%', 'First EGP 200,000 at 20%, then the normal bands'],
          ['900,000 to 1,200,000', '0% to 20%', 'First EGP 400,000 at 22.5%, the rest at 25%'],
          ['Above 1,200,000', '0% to 22.5%', 'First EGP 1,200,000 at 25%, the excess at 27.5%']
        ]
      } },
      { p: 'Summaries differ on whether the EGP 600,000 test is applied before or after deducting the personal exemption. Configure your payroll system on the basis your adviser confirms from the law and the ETA calculation templates, and keep that decision documented.' },
      { h2: 'How does social insurance interact with salary tax?' },
      { p: 'Employee social insurance is deducted from the salary before the tax is computed, so the insurance calculation has to be right first. Under the Social Insurance and Pensions Law No. 148 of 2019, PwC reports an employee contribution of 11% and an employer contribution of 18.75% of the insurable wage. As of 1 January 2026, the minimum insurable wage is EGP 2,700 and the maximum is EGP 16,700 a month, according to PwC and the National Organization for Social Insurance.' },
      { p: 'The caps rise each January under the law, so a payroll set up for 2026 will need new limits for 2027; confirm the 2027 figures when the National Organization for Social Insurance announces them. PwC also notes a separate payroll contribution to the Martyrs Fund under Law No. 4 of 2021, which should be modelled on its own.' },
      { h2: 'What is the ETA unified payroll system?' },
      { p: 'The ETA unified payroll system is the Authority’s online platform for standardising how employers calculate salary tax. Employers were brought in by phases through ministerial decrees; for example, Ministerial Decree No. 386 of 2023 required named large taxpayers to apply it from 15 October 2023, with further sub-phases after. The ETA published the fourth edition of its payroll system FAQ in 2026, together with monthly calculation templates for the private and government sectors.' },
      { ul: [
        'Monthly calculation form: the employer submits the monthly payroll calculation through the system, which computes the tax per employee.',
        'Quarterly form 4: the ETA guide describes form 4 as a quarterly payroll form submitted only through the unified system, which integrates with the ETA’s core system.',
        'Annual settlement: form 6 for private-sector employers (forms 7 and 8 for government and public-sector bodies), using the ETA’s annual payroll calculation form guide.',
        'Check whether your registration number appears in a phase decree; if it does, filings outside the system may not be accepted.'
      ] },
      { h2: 'When is payroll tax due in Egypt?' },
      { p: 'Payroll tax runs on a monthly cycle with an annual true-up. The table summarises the deadlines as published; confirm each date on the ETA portal, because the Authority sometimes extends deadlines by announcement.' },
      { table: {
        caption: 'Egypt payroll tax filing and payment calendar (as published; confirm on the ETA portal)',
        head: ['Obligation', 'Form or channel', 'Deadline', 'Source'],
        rows: [
          ['Remit tax withheld from salaries', 'Payment after the monthly calculation in the unified system', 'Within 15 days after the month of payment', 'KPMG Egypt'],
          ['Quarterly payroll return', 'Form 4, through the unified system only', 'Per the ETA calendar for each quarter', 'ETA form 4 guide'],
          ['Annual settlement for 2026', 'Form 6 (private sector)', 'End of January 2027', 'ETA statements on the annual settlement deadline'],
          ['Differences found at year end', 'Paid with the annual settlement', 'With the settlement', 'KPMG Egypt']
        ]
      } },
      { p: 'Failing to withhold or remit on time exposes the employer to delay charges. Since Law No. 7 of 2025, delay charges and additional tax are capped at 100% of the original tax, according to KPMG and EY, but the tax itself remains due.' },
      { h2: 'Worked example (hypothetical): monthly salary tax for one employee' },
      { p: 'The following is a hypothetical illustration with round numbers, not a client case and not a payslip. Assume a private-sector employee with a gross salary of EGP 30,000 a month, no exempt allowances, and an insurable wage at the 2026 maximum of EGP 16,700.' },
      { ol: [
        'Employee social insurance: 11% of EGP 16,700 is EGP 1,837 a month, or EGP 22,044 a year.',
        'Annual gross salary: EGP 30,000 x 12 = EGP 360,000.',
        'Annual taxable income: EGP 360,000 minus EGP 22,044 minus the EGP 20,000 exemption = EGP 317,956, below EGP 600,000, so all bands apply.',
        'Tax: EGP 0 on the first 40,000; EGP 1,500 on 40,000 to 55,000; EGP 2,250 on 55,000 to 70,000; EGP 26,000 on 70,000 to 200,000; and 22.5% of EGP 117,956, which is EGP 26,540.10. Total EGP 56,290.10 a year, or about EGP 4,690.84 a month.',
        'Net pay before any other deductions (such as the Martyrs Fund contribution): EGP 30,000 minus 1,837 minus 4,690.84 = about EGP 23,472 a month. The employer also pays 18.75% of EGP 16,700, which is EGP 3,131.25 a month in social insurance.'
      ] },
      { p: 'A second hypothetical shows the falling-bracket rule: annual taxable income of EGP 1,000,000 falls in the 900,000 to 1,200,000 step, so tax is 22.5% of the first EGP 400,000 (EGP 90,000) plus 25% of the remaining EGP 600,000 (EGP 150,000), a total of EGP 240,000, matching the example published by NPI Egypt.' },
      { h2: 'What payroll tax errors do inspections usually find?' },
      { p: 'Payroll inspection points are usually reconciliation failures rather than rate errors. These are the patterns to check before the annual settlement:' },
      { ol: [
        'Total salaries in the general ledger do not match total salaries in the payroll system and the annual settlement.',
        'Bonuses, commissions or end-of-service payments paid outside payroll, without tax withheld.',
        'Insurable wages not updated for the January caps, so both the insurance and the tax are wrong from the first month.',
        'Joiners and leavers whose monthly tax was annualised incorrectly, creating differences at the settlement.',
        'Payments to non-employees (consultants, freelancers) booked as salaries, or salaries booked as consultancy; each has a different withholding treatment.'
      ] },
      { p: 'Payroll reconciliation belongs in the year-end file described in [[blog/egypt-tax-inspection-readiness/|our tax inspection readiness guide]], and payroll costs feed the corporate return covered in [[blog/egypt-corporate-tax-return-2026/|preparing the 2026 corporate tax return]]. The broader close is in [[blog/year-end-close-checklist-egypt-saudi/|the year-end close checklist]].' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] reconciles payroll, social insurance and the ledger before the January settlement, and our [[services/odoo-erp/|Odoo team]] configures payroll so the general ledger and the ETA forms come from the same data. This guide is general information as of 8 December 2026, not legal or tax advice for a specific case; confirm the bands, forms and deadlines on the ETA portal and with your adviser before filing.' }
    ],
    faq: [
      { q: 'What is the personal tax exemption in Egypt for 2026?', a: 'EGP 20,000 a year for ordinary taxpayers, as set by Law No. 7 of 2024, according to Deloitte. Persons with disabilities and their carers receive a higher exemption.' },
      { q: 'What is the top salary tax rate in Egypt?', a: '27.5% on annual taxable income above EGP 1.2 million. Above that level, the lower bands are withdrawn and the first EGP 1.2 million is taxed at 25%.' },
      { q: 'When must the employer pay salary tax to the ETA?', a: 'Within 15 days after the month in which salaries are paid, according to KPMG Egypt, after submitting the monthly calculation in the ETA unified payroll system where the employer has been onboarded.' },
      { q: 'What is the deadline for the annual salary tax settlement?', a: 'The end of January for the previous year, on form 6 for private-sector employers. For 2026 salaries, that means the end of January 2027; confirm on the ETA portal in case of an extension.' },
      { q: 'Is social insurance deducted before calculating salary tax?', a: 'Yes. The employee’s social insurance contribution, 11% of the insurable wage capped at EGP 16,700 a month in 2026, is deducted before the tax bands are applied.' }
    ],
    sources: [
      { label: 'Deloitte Middle East, “Amendment to tax brackets and annual personal exemption” (Law No. 7 of 2024)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/amendment-to-tax-brackets-and-annual-personal-exemption.html' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: taxes on personal income', url: 'https://taxsummaries.pwc.com/egypt/individual/taxes-on-personal-income' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: other taxes (social insurance rates and 2026 caps)', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' },
      { label: 'NPI Egypt, “Egypt’s personal income tax brackets and the falling-bracket rule”', url: 'https://npiegypt.com/articles/tax-alerts/personal-income-tax-brackets-egypt' },
      { label: 'Egyptian Tax Authority, Unified payroll system FAQ, fourth edition (2026, PDF)', url: 'https://www.eta.gov.eg/sites/default/files/2026-05/faqs-payroll-system-v4.pdf' },
      { label: 'Egyptian Tax Authority, Annual payroll calculation form guide v2.2 (PDF)', url: 'https://www.eta.gov.eg/sites/default/files/2026-01/uptcp_annual_payroll_claculation_form_guide_v_2.2_1.pdf' },
      { label: 'Egyptian Tax Authority, Quarterly payroll form submission guide v1.2 (PDF)', url: 'https://www.eta.gov.eg/sites/default/files/2025-11/UPTCP_Quarterly_Payroll_Form_Submission_Guide_v.1.2.pdf' },
      { label: 'Egyptian Tax Authority, Ministerial Decree No. 386 of 2023 on the unified payroll system (PDF)', url: 'https://www.eta.gov.eg/sites/default/files/2023-09/karar-386-2023-payroll.pdf' },
      { label: 'KPMG Egypt, Taxation services (monthly remittance of salary tax and annual reconciliation)', url: 'https://kpmg.com/eg/en/home/services/tax/taxation-services.html' },
      { label: 'Business Today Egypt, Social Insurance Authority announces increase in insurable wages from January 2026', url: 'https://www.businesstodayegypt.com/Article/1/6950/Egypt-s-Social-Insurance-Authority-announces-increase-in-wages-starting' }
    ]
  },
  ar: {
    slug: 'egypt-payroll-tax-2026',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر سجلًا من أربعة أعمدة للمشكلات الضريبية وسندها القانوني والعلاج والضابط الرقابي، مع ضابط الوقاية في أحد الصفوف مميزًا باللون السماوي.' },
    date: '2026-02-27',
    updated: '2026-12-08',
    title: 'ضريبة المرتبات في مصر {lat}2026{/lat}: الشرائح والإعفاء ومنظومة توحيد المرتبات والتسوية السنوية',
    metaTitle: 'ضريبة المرتبات {lat}2026{/lat}: الشرائح والنماذج والمواعيد',
    dek: 'شرائح ضريبة كسب العمل السارية في {lat}2026{/lat}، والإعفاء الشخصي البالغ {lat}20{/lat} ألف جنيه، وقاعدة سقوط الشرائح الدنيا عن الدخول المرتفعة، ومنظومة توحيد ضريبة المرتبات، والنماذج الشهرية والسنوية، ومثال محسوب افتراضي.',
    description: 'ضريبة المرتبات في مصر {lat}2026{/lat}: شرائح من {lat}0%{/lat} إلى {lat}27.5%{/lat}، وإعفاء شخصي {lat}20{/lat} ألف جنيه، وسقوط الشرائح، ومنظومة توحيد المرتبات، والتوريد الشهري، والتسوية السنوية في يناير.',
    keywords: [
      'ضريبة المرتبات 2026',
      'شرائح ضريبة كسب العمل 2026',
      'حد الإعفاء الشخصي 20 ألف جنيه',
      'منظومة توحيد معايير احتساب ضريبة الأجور والمرتبات',
      'نموذج 6 تسوية سنوية مرتبات',
      'الحد الأقصى لأجر الاشتراك التأميني 2026'
    ],
    about: ['قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat} (المرتبات وما في حكمها)', 'القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat} بتعديل الشرائح والإعفاء الشخصي', 'منظومة توحيد أسس ومعايير احتساب ضريبة الأجور والمرتبات', 'قانون التأمينات الاجتماعية والمعاشات رقم {lat}148{/lat} لسنة {lat}2019{/lat}', 'الهيئة القومية للتأمين الاجتماعي'],
    answer: 'تخضع المرتبات في مصر خلال {lat}2026{/lat} للشرائح التي حددها القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat}: فبعد إعفاء شخصي قدره {lat}20{/lat} ألف جنيه، يخضع الدخل السنوي الصافي لضريبة تبدأ من {lat}0%{/lat} على أول {lat}40{/lat} ألف جنيه وتصل إلى {lat}27.5%{/lat} فيما يجاوز {lat}1.2{/lat} مليون جنيه، مع سقوط الشرائح الدنيا تدريجيًا فوق {lat}600{/lat} ألف جنيه. ويحسب صاحب العمل الضريبة ويوردها شهريًا عبر منظومة توحيد المرتبات، ويقدم التسوية السنوية بنهاية يناير.',
    takeaways: [
      'الإعفاء الشخصي {lat}20{/lat} ألف جنيه سنويًا، رفعه القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat} من {lat}15{/lat} ألفًا، وفق {lat}Deloitte{/lat}؛ ولم نجد تعديلًا لاحقًا للشرائح حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.',
      'الشرائح على الدخل السنوي الخاضع: {lat}0%{/lat} حتى {lat}40{/lat} ألف جنيه، ثم {lat}10%{/lat} و{lat}15%{/lat} و{lat}20%{/lat} و{lat}22.5%{/lat} و{lat}25%{/lat}، و{lat}27.5%{/lat} فيما يجاوز {lat}1.2{/lat} مليون جنيه.',
      'فوق {lat}600{/lat} ألف جنيه من الدخل السنوي الخاضع تسقط الشرائح الدنيا تباعًا، وفوق {lat}1.2{/lat} مليون جنيه لا تنطبق إلا شريحتا {lat}25%{/lat} و{lat}27.5%{/lat}.',
      'يحسب صاحب العمل الضريبة شهريًا عبر منظومة توحيد المرتبات ويوردها خلال {lat}15{/lat} يومًا من انتهاء الشهر، وفق {lat}KPMG{/lat} مصر.',
      'التسوية السنوية لأصحاب الأعمال في القطاع الخاص على النموذج {lat}6{/lat}، وتُقدَّم بنهاية يناير عن السنة السابقة.',
      'حصة العامل في التأمينات ({lat}11%{/lat} من أجر الاشتراك بحد أقصى {lat}16,700{/lat} جنيه شهريًا في {lat}2026{/lat}) تُخصم قبل حساب الضريبة.'
    ],
    body: [
      { p: 'ضريبة المرتبات هي أكثر ضريبة يتعامل معها أصحاب الأعمال في مصر، وأقلها مراجعةً. فهي تُحسب كل شهر، وتتغير مع كل زيادة ومكافأة وتعيين جديد، وتتراكم أخطاؤها في صمت حتى التسوية السنوية أو الفحص. يعرض هذا الدليل شرائح {lat}2026{/lat}، والإعفاء الشخصي، وقاعدة سقوط الشرائح الدنيا عن الدخول المرتفعة، ومنظومة توحيد ضريبة المرتبات، والنماذج ومواعيدها، وعلاقة التأمينات الاجتماعية بالضريبة، وذلك حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'ضريبة المرتبات في القانون المصري هي الضريبة على الدخل من الأجور والمرتبات وما في حكمها وفق قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}، ويخصمها صاحب العمل من المنبع ويوردها لمصلحة الضرائب نيابةً عن العامل. وصاحب العمل مسؤول عن حسابها وتوريدها، والضريبة المخصومة غير المورَّدة تظل دينًا عليه.' },
      { h2: 'ما شرائح ضريبة المرتبات في مصر لعام {lat}2026{/lat}؟' },
      { p: 'شرائح {lat}2026{/lat} هي التي أدخلها القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat}، الصادر في {lat}21{/lat} فبراير {lat}2024{/lat} والمطبق على المرتبات من مارس {lat}2024{/lat}، وفق {lat}Deloitte{/lat}. ولم نجد تعديلًا للشرائح أو للإعفاء منذ ذلك الحين، بما في ذلك حزمة تسهيلات {lat}2026{/lat}، حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}. وتُطبق الشرائح على صافي الدخل السنوي الخاضع بعد الإعفاء الشخصي وحصة العامل في التأمينات.' },
      { table: {
        caption: 'شرائح ضريبة المرتبات للدخل السنوي الخاضع حتى {lat}600{/lat} ألف جنيه (القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat})',
        head: ['الدخل السنوي الخاضع (جنيه)', 'السعر', 'الضريبة على الشريحة كاملة (حسابنا)'],
        rows: [
          ['من {lat}0{/lat} إلى {lat}40,000{/lat}', '{lat}0%{/lat}', '{lat}0{/lat} جنيه'],
          ['من {lat}40,000{/lat} إلى {lat}55,000{/lat}', '{lat}10%{/lat}', '{lat}1,500{/lat} جنيه'],
          ['من {lat}55,000{/lat} إلى {lat}70,000{/lat}', '{lat}15%{/lat}', '{lat}2,250{/lat} جنيه'],
          ['من {lat}70,000{/lat} إلى {lat}200,000{/lat}', '{lat}20%{/lat}', '{lat}26,000{/lat} جنيه'],
          ['من {lat}200,000{/lat} إلى {lat}400,000{/lat}', '{lat}22.5%{/lat}', '{lat}45,000{/lat} جنيه'],
          ['من {lat}400,000{/lat} إلى {lat}1,200,000{/lat}', '{lat}25%{/lat}', '{lat}200,000{/lat} جنيه'],
          ['ما يجاوز {lat}1,200,000{/lat}', '{lat}27.5%{/lat}', 'على الزيادة']
        ]
      } },
      { p: 'تؤكد {lat}Deloitte{/lat} الإعفاء الشخصي البالغ {lat}20{/lat} ألف جنيه وشريحة الإعفاء حتى {lat}40{/lat} ألف جنيه، ويذكر ملخص {lat}PwC{/lat} لمصر شرائح {lat}22.5%{/lat} و{lat}25%{/lat} و{lat}27.5%{/lat} عند {lat}200{/lat} ألف و{lat}400{/lat} ألف و{lat}1.2{/lat} مليون جنيه. ويحصل ذوو الإعاقة ومن يرعونهم على إعفاء أعلى، تذكر {lat}Mercans{/lat} أنه مرة ونصف الإعفاء العادي.' },
      { h2: 'كيف تعمل قاعدة سقوط الشرائح على المرتبات المرتفعة؟' },
      { p: 'فوق {lat}600{/lat} ألف جنيه من الدخل السنوي الخاضع، يفقد العامل الشرائح الدنيا واحدة تلو الأخرى، فيخضع الدخل كله لأسعار أعلى. وتصف شروح الممارسين للقانون رقم {lat}7{/lat} لسنة {lat}2024{/lat} الخطوات كالتالي:' },
      { table: {
        caption: 'سقوط الشرائح الدنيا عن الدخول المرتفعة (كما تصفه شروح الممارسين للقانون رقم {lat}7{/lat} لسنة {lat}2024{/lat})',
        head: ['الدخل السنوي الخاضع (جنيه)', 'الشرائح الساقطة', 'كيف تُحسب الشريحة الأولى'],
        rows: [
          ['حتى {lat}600,000{/lat}', 'لا شيء', 'جدول الشرائح الكامل أعلاه'],
          ['من {lat}600,000{/lat} إلى {lat}700,000{/lat}', 'شريحة {lat}0%{/lat}', 'أول {lat}55,000{/lat} جنيه بسعر {lat}10%{/lat}، ثم الشرائح العادية'],
          ['من {lat}700,000{/lat} إلى {lat}800,000{/lat}', 'شريحتا {lat}0%{/lat} و{lat}10%{/lat}', 'أول {lat}70,000{/lat} جنيه بسعر {lat}15%{/lat}، ثم الشرائح العادية'],
          ['من {lat}800,000{/lat} إلى {lat}900,000{/lat}', 'شرائح {lat}0%{/lat} و{lat}10%{/lat} و{lat}15%{/lat}', 'أول {lat}200,000{/lat} جنيه بسعر {lat}20%{/lat}، ثم الشرائح العادية'],
          ['من {lat}900,000{/lat} إلى {lat}1,200,000{/lat}', 'من {lat}0%{/lat} إلى {lat}20%{/lat}', 'أول {lat}400,000{/lat} جنيه بسعر {lat}22.5%{/lat}، والباقي بسعر {lat}25%{/lat}'],
          ['ما يجاوز {lat}1,200,000{/lat}', 'من {lat}0%{/lat} إلى {lat}22.5%{/lat}', 'أول {lat}1,200,000{/lat} جنيه بسعر {lat}25%{/lat}، والزيادة بسعر {lat}27.5%{/lat}']
        ]
      } },
      { p: 'وتختلف الشروح في تطبيق حد {lat}600{/lat} ألف جنيه قبل خصم الإعفاء الشخصي أم بعده. فاضبط نظام المرتبات على الأساس الذي يؤكده مستشارك من نص القانون ونماذج الاحتساب الصادرة عن المصلحة، ووثّق هذا القرار.' },
      { h2: 'ما علاقة التأمينات الاجتماعية بضريبة المرتبات؟' },
      { p: 'تُخصم حصة العامل في التأمينات من المرتب قبل حساب الضريبة، فيجب أن يكون حساب التأمينات صحيحًا أولًا. ووفق قانون التأمينات الاجتماعية والمعاشات رقم {lat}148{/lat} لسنة {lat}2019{/lat}، تذكر {lat}PwC{/lat} أن حصة العامل {lat}11%{/lat} وحصة صاحب العمل {lat}18.75%{/lat} من أجر الاشتراك. واعتبارًا من {lat}1{/lat} يناير {lat}2026{/lat} أصبح الحد الأدنى لأجر الاشتراك {lat}2,700{/lat} جنيه والحد الأقصى {lat}16,700{/lat} جنيه شهريًا، وفق {lat}PwC{/lat} والهيئة القومية للتأمين الاجتماعي.' },
      { p: 'وترتفع الحدود كل يناير بحكم القانون، فنظام المرتبات المضبوط على {lat}2026{/lat} سيحتاج حدودًا جديدة في {lat}2027{/lat}؛ تأكد من أرقام {lat}2027{/lat} حين تعلنها الهيئة القومية للتأمين الاجتماعي. وتشير {lat}PwC{/lat} أيضًا إلى مساهمة مستقلة على المرتبات لصندوق الشهداء وفق القانون رقم {lat}4{/lat} لسنة {lat}2021{/lat}، وتُحسب منفصلة.' },
      { h2: 'ما منظومة توحيد ضريبة المرتبات؟' },
      { p: 'منظومة توحيد أسس ومعايير احتساب ضريبة الأجور والمرتبات هي البوابة الإلكترونية للمصلحة لتوحيد طريقة حساب أصحاب الأعمال للضريبة. وأُدخل أصحاب الأعمال على مراحل بقرارات وزارية؛ فمثلًا ألزم قرار وزير المالية رقم {lat}386{/lat} لسنة {lat}2023{/lat} جهات محددة من كبار الممولين بالتطبيق اعتبارًا من {lat}15{/lat} أكتوبر {lat}2023{/lat}، مع مراحل فرعية لاحقة. ونشرت المصلحة الإصدار الرابع من الأسئلة الشائعة عن المنظومة في {lat}2026{/lat}، مع نماذج الاحتساب الشهري للقطاعين الخاص والحكومي.' },
      { ul: [
        'نموذج الاحتساب الشهري: يقدم صاحب العمل حساب المرتبات الشهري عبر المنظومة، فتحسب الضريبة لكل عامل.',
        'النموذج {lat}4{/lat} الربع سنوي: يصفه دليل المصلحة بأنه نموذج مرتبات ربع سنوي يُقدَّم عبر المنظومة فقط ويتكامل مع المنظومة الأساسية للمصلحة.',
        'التسوية السنوية: النموذج {lat}6{/lat} لأصحاب الأعمال في القطاع الخاص (والنموذجان {lat}7{/lat} و{lat}8{/lat} للجهات الحكومية والقطاع العام)، وفق دليل نموذج الاحتساب السنوي الصادر عن المصلحة.',
        'تحقق من ورود رقم تسجيلك في أحد قرارات المراحل؛ فإن ورد، فقد لا تُقبل النماذج المقدمة خارج المنظومة.'
      ] },
      { h2: 'متى تُستحق ضريبة المرتبات في مصر؟' },
      { p: 'تسير ضريبة المرتبات في دورة شهرية مع تسوية سنوية. ويلخص الجدول المواعيد كما نُشرت؛ تأكد من كل تاريخ على بوابة المصلحة، لأنها تمد المواعيد أحيانًا بإعلان.' },
      { table: {
        caption: 'تقويم نماذج ضريبة المرتبات وسدادها في مصر (كما نُشر؛ تأكد على بوابة المصلحة)',
        head: ['الالتزام', 'النموذج أو القناة', 'الميعاد', 'المصدر'],
        rows: [
          ['توريد الضريبة المخصومة من المرتبات', 'السداد بعد تقديم الاحتساب الشهري في المنظومة', 'خلال {lat}15{/lat} يومًا من انتهاء شهر الصرف', '{lat}KPMG{/lat} مصر'],
          ['النموذج الربع سنوي', 'النموذج {lat}4{/lat} عبر المنظومة فقط', 'وفق تقويم المصلحة لكل ربع', 'دليل النموذج {lat}4{/lat} الصادر عن المصلحة'],
          ['التسوية السنوية عن {lat}2026{/lat}', 'النموذج {lat}6{/lat} (القطاع الخاص)', 'نهاية يناير {lat}2027{/lat}', 'تصريحات المصلحة عن ميعاد التسوية السنوية'],
          ['الفروق المكتشفة في نهاية السنة', 'تُسدَّد مع التسوية السنوية', 'مع التسوية', '{lat}KPMG{/lat} مصر']
        ]
      } },
      { p: 'ويعرّض التأخر في الخصم أو التوريد صاحبَ العمل لمقابل التأخير. ومنذ القانون رقم {lat}7{/lat} لسنة {lat}2025{/lat} أصبح لمقابل التأخير والضريبة الإضافية حد أقصى قدره {lat}100%{/lat} من أصل الضريبة، وفق {lat}KPMG{/lat} و{lat}EY{/lat}، لكن الضريبة نفسها تظل مستحقة.' },
      { h2: 'مثال محسوب (افتراضي): ضريبة المرتب الشهرية لعامل واحد' },
      { p: 'ما يلي مثال افتراضي بأرقام مقربة، وليس حالة عميل ولا قسيمة مرتب. نفترض عاملًا في القطاع الخاص مرتبه الإجمالي {lat}30{/lat} ألف جنيه شهريًا، بلا بدلات معفاة، وأجر اشتراكه التأميني عند الحد الأقصى لعام {lat}2026{/lat} وهو {lat}16,700{/lat} جنيه.' },
      { ol: [
        'حصة العامل في التأمينات: {lat}11%{/lat} من {lat}16,700{/lat} جنيه = {lat}1,837{/lat} جنيهًا شهريًا، أي {lat}22,044{/lat} جنيهًا سنويًا.',
        'المرتب الإجمالي السنوي: {lat}30,000{/lat} × {lat}12{/lat} = {lat}360,000{/lat} جنيه.',
        'الدخل السنوي الخاضع: {lat}360,000{/lat} ناقص {lat}22,044{/lat} ناقص الإعفاء الشخصي {lat}20,000{/lat} = {lat}317,956{/lat} جنيهًا، وهو أقل من {lat}600{/lat} ألف جنيه، فتنطبق كل الشرائح.',
        'الضريبة: صفر على أول {lat}40,000{/lat}؛ و{lat}1,500{/lat} جنيه على الشريحة من {lat}40,000{/lat} إلى {lat}55,000{/lat}؛ و{lat}2,250{/lat} جنيهًا على الشريحة من {lat}55,000{/lat} إلى {lat}70,000{/lat}؛ و{lat}26,000{/lat} جنيه على الشريحة من {lat}70,000{/lat} إلى {lat}200,000{/lat}؛ و{lat}22.5%{/lat} من {lat}117,956{/lat} جنيهًا أي {lat}26,540.10{/lat} جنيه. الإجمالي {lat}56,290.10{/lat} جنيه سنويًا، أي نحو {lat}4,690.84{/lat} جنيه شهريًا.',
        'صافي المرتب قبل أي استقطاعات أخرى (كمساهمة صندوق الشهداء): {lat}30,000{/lat} ناقص {lat}1,837{/lat} ناقص {lat}4,690.84{/lat} = نحو {lat}23,472{/lat} جنيهًا شهريًا. ويسدد صاحب العمل كذلك {lat}18.75%{/lat} من {lat}16,700{/lat} جنيه، أي {lat}3,131.25{/lat} جنيه شهريًا للتأمينات.'
      ] },
      { p: 'ومثال افتراضي ثانٍ يوضح سقوط الشرائح: دخل سنوي خاضع قدره مليون جنيه يقع في خطوة {lat}900{/lat} ألف إلى {lat}1.2{/lat} مليون، فتكون الضريبة {lat}22.5%{/lat} من أول {lat}400{/lat} ألف جنيه ({lat}90{/lat} ألف جنيه) مضافًا إليها {lat}25%{/lat} من الـ{lat}600{/lat} ألف الباقية ({lat}150{/lat} ألف جنيه)، بإجمالي {lat}240{/lat} ألف جنيه، وهو ما يطابق المثال المنشور لدى {lat}NPI Egypt{/lat}.' },
      { h2: 'ما أخطاء ضريبة المرتبات التي يكتشفها الفحص عادةً؟' },
      { p: 'ملاحظات فحص المرتبات تكون في الغالب إخفاقات مطابقة لا أخطاء في الأسعار. وهذه الأنماط التي ينبغي فحصها قبل التسوية السنوية:' },
      { ol: [
        'إجمالي الأجور في دفتر الأستاذ لا يطابق إجمالي الأجور في نظام المرتبات وفي التسوية السنوية.',
        'مكافآت أو عمولات أو مستحقات نهاية خدمة صُرفت خارج كشف المرتبات دون خصم الضريبة.',
        'أجور اشتراك لم تُحدَّث وفق حدود يناير، فيخطئ حساب التأمينات والضريبة من الشهر الأول.',
        'معينون جدد ومنتهية خدمتهم احتُسبت ضريبتهم الشهرية على أساس سنوي خاطئ، فتظهر فروق في التسوية.',
        'مدفوعات لغير العاملين (استشاريين ومستقلين) قُيّدت كأجور، أو أجور قُيّدت كاستشارات؛ ولكل منهما معاملة خصم مختلفة.'
      ] },
      { p: 'ومطابقة المرتبات جزء من ملف نهاية السنة الوارد في [[blog/egypt-tax-inspection-readiness/|دليل الاستعداد للفحص الضريبي]]، وتكاليف الأجور تدخل في إقرار الشركات الذي نتناوله في [[blog/egypt-corporate-tax-return-2026/|إعداد إقرار ضريبة الشركات عن {lat}2026{/lat}]]. أما الإقفال الأشمل ففي [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال نهاية السنة]].' },
      { p: 'يطابق [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] المرتبات والتأمينات ودفتر الأستاذ قبل تسوية يناير، ويضبط [[services/odoo-erp/|فريق {lat}Odoo{/lat} لدينا]] المرتبات بحيث يخرج دفتر الأستاذ ونماذج المصلحة من البيانات نفسها. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ فتأكد من الشرائح والنماذج والمواعيد على بوابة المصلحة ومع مستشارك قبل التقديم.' }
    ],
    faq: [
      { q: 'كم حد الإعفاء الشخصي من ضريبة المرتبات في {lat}2026{/lat}؟', a: '{lat}20{/lat} ألف جنيه سنويًا للممول العادي، كما حدده القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat}، وفق {lat}Deloitte{/lat}. ويحصل ذوو الإعاقة ومن يرعونهم على إعفاء أعلى.' },
      { q: 'ما أعلى سعر لضريبة المرتبات في مصر؟', a: '{lat}27.5%{/lat} على الدخل السنوي الخاضع فيما يجاوز {lat}1.2{/lat} مليون جنيه. وعند هذا المستوى تسقط الشرائح الدنيا ويخضع أول {lat}1.2{/lat} مليون جنيه لسعر {lat}25%{/lat}.' },
      { q: 'متى يجب على صاحب العمل توريد ضريبة المرتبات؟', a: 'خلال {lat}15{/lat} يومًا من انتهاء الشهر الذي صُرفت فيه المرتبات، وفق {lat}KPMG{/lat} مصر، بعد تقديم الاحتساب الشهري في منظومة توحيد المرتبات لمن أُلزم بها.' },
      { q: 'ما ميعاد التسوية السنوية لضريبة المرتبات؟', a: 'نهاية يناير عن السنة السابقة، على النموذج {lat}6{/lat} لأصحاب الأعمال في القطاع الخاص. ولمرتبات {lat}2026{/lat} يعني ذلك نهاية يناير {lat}2027{/lat}؛ تأكد على بوابة المصلحة تحسبًا لأي مد.' },
      { q: 'هل تُخصم التأمينات الاجتماعية قبل حساب ضريبة المرتبات؟', a: 'نعم. تُخصم حصة العامل في التأمينات، {lat}11%{/lat} من أجر الاشتراك بحد أقصى {lat}16,700{/lat} جنيه شهريًا في {lat}2026{/lat}، قبل تطبيق الشرائح.' }
    ],
    sources: [
      { label: '{lat}Deloitte{/lat} الشرق الأوسط، تعديل الشرائح الضريبية والإعفاء الشخصي السنوي (القانون رقم {lat}7{/lat} لسنة {lat}2024{/lat})', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/amendment-to-tax-brackets-and-annual-personal-exemption.html' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الضرائب على دخل الأفراد', url: 'https://taxsummaries.pwc.com/egypt/individual/taxes-on-personal-income' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: ضرائب أخرى (نسب التأمينات وحدود {lat}2026{/lat})', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' },
      { label: '{lat}NPI Egypt{/lat}، شرائح ضريبة الدخل الشخصي في مصر وقاعدة سقوط الشرائح', url: 'https://npiegypt.com/articles/tax-alerts/personal-income-tax-brackets-egypt' },
      { label: 'مصلحة الضرائب المصرية، الأسئلة الشائعة عن منظومة المرتبات، الإصدار الرابع ({lat}2026{/lat}، {lat}PDF{/lat})', url: 'https://www.eta.gov.eg/sites/default/files/2026-05/faqs-payroll-system-v4.pdf' },
      { label: 'مصلحة الضرائب المصرية، دليل نموذج الاحتساب السنوي للمرتبات الإصدار {lat}2.2{/lat} ({lat}PDF{/lat})', url: 'https://www.eta.gov.eg/sites/default/files/2026-01/uptcp_annual_payroll_claculation_form_guide_v_2.2_1.pdf' },
      { label: 'مصلحة الضرائب المصرية، دليل تقديم نموذج المرتبات الربع سنوي الإصدار {lat}1.2{/lat} ({lat}PDF{/lat})', url: 'https://www.eta.gov.eg/sites/default/files/2025-11/UPTCP_Quarterly_Payroll_Form_Submission_Guide_v.1.2.pdf' },
      { label: 'مصلحة الضرائب المصرية، قرار وزير المالية رقم {lat}386{/lat} لسنة {lat}2023{/lat} بشأن منظومة توحيد المرتبات {lat}(PDF){/lat}', url: 'https://www.eta.gov.eg/sites/default/files/2023-09/karar-386-2023-payroll.pdf' },
      { label: '{lat}KPMG{/lat} مصر، الخدمات الضريبية (التوريد الشهري لضريبة المرتبات والتسوية السنوية)', url: 'https://kpmg.com/eg/en/home/services/tax/taxation-services.html' },
      { label: '{lat}Business Today Egypt{/lat}، هيئة التأمينات تعلن زيادة أجور الاشتراك اعتبارًا من يناير {lat}2026{/lat}', url: 'https://www.businesstodayegypt.com/Article/1/6950/Egypt-s-Social-Insurance-Authority-announces-increase-in-wages-starting' }
    ]
  }
};
