// 83. IFRS 16 leases for lessees in Saudi Arabia and Egypt (EAS 49): right-of-use asset, lease liability, discount rate, exemptions
module.exports = {
  en: {
    slug: 'ifrs-16-leases',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a trial balance with a column of adjusting entries beside it, with the adjustments column highlighted in cyan.' },
    date: '2026-04-06',
    updated: '2026-12-09',
    title: 'IFRS 16 leases for Saudi and Egyptian companies: right-of-use assets, lease liabilities, discount rates and EAS 49',
    metaTitle: 'IFRS 16 Leases: Lessee Guide for Saudi Arabia and Egypt',
    dek: 'Under IFRS 16 a lessee brings almost every lease onto the balance sheet. This guide explains the right-of-use asset, the lease liability, how to choose the discount rate, when the short-term and low-value exemptions apply, and how Egypt’s EAS 49 compares.',
    description: 'IFRS 16 leases for lessees: right-of-use asset, lease liability, discount rate, short-term and low-value exemptions, a worked example and EAS 49 in Egypt.',
    keywords: [
      'IFRS 16 leases',
      'IFRS 16 right-of-use asset and lease liability',
      'IFRS 16 discount rate incremental borrowing rate',
      'IFRS 16 short-term and low-value exemptions',
      'EAS 49 leases Egypt',
      'IFRS 16 journal entries example',
      'IFRS 16 Saudi Arabia'
    ],
    about: ['IFRS 16 Leases', 'Egyptian Accounting Standard No. 49 Leases', 'Law No. 176 of 2018 on financial leasing and factoring (Egypt)', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'IFRS 16 leases require a lessee to recognise a right-of-use asset and a lease liability for almost every lease, measured at the present value of the lease payments, discounted at the rate implicit in the lease or, if that cannot be readily determined, the lessee’s incremental borrowing rate. The asset is depreciated and interest is charged on the liability. Short-term and low-value leases can be expensed instead.',
    takeaways: [
      'IFRS 16 has applied to annual periods beginning on or after 1 January 2019; Saudi companies apply it as part of IFRS as endorsed by SOCPA.',
      'In Egypt the equivalent is EAS 49, which replaced EAS 20; its application was postponed to periods beginning on 1 January 2021.',
      'The lease liability is the present value of unpaid lease payments; the right-of-use asset starts from that amount plus initial direct costs, prepaid rent and restoration costs, less incentives.',
      'Most lessees use their incremental borrowing rate because the rate implicit in the lease is rarely available; the rate must be documented.',
      'The short-term exemption is elected by class of asset; the low-value exemption lease by lease. The IASB had in mind assets worth around USD 5,000 or less when new.',
      'Expense is front-loaded compared with straight-line rent, which affects EBITDA, covenants and tax computations.'
    ],
    body: [
      { p: 'Most companies in Saudi Arabia and Egypt rent something: offices, warehouses, branches, vehicles, staff housing or land. Before IFRS 16, most of those contracts were operating leases that appeared only as rent expense. Today, under IFRS 16 in the Kingdom and EAS 49 in Egypt, almost all of them sit on the balance sheet. The accounting is mechanical once the inputs are right; the work is in getting the inputs right and keeping the lease register current. This guide is written for lessees, as of 9 December 2026.' },
      { h2: 'What is IFRS 16 Leases?' },
      { p: 'IFRS 16 Leases, issued by the IASB, sets out how leases are recognised, measured, presented and disclosed. It replaced IAS 17 and related interpretations and applies to annual reporting periods beginning on or after 1 January 2019. For lessees it removed the distinction between operating and finance leases: a single model puts a right-of-use asset and a lease liability on the balance sheet. Lessors still classify leases as operating or finance.' },
      { p: 'A contract is, or contains, a lease if it conveys the right to control the use of an identified asset for a period of time in exchange for consideration. Control means the right to obtain substantially all the economic benefits from use and the right to direct how the asset is used. A warehouse floor reserved for you is usually a lease; storage space the provider can move around at will usually is not.' },
      { h2: 'Does IFRS 16 apply in Saudi Arabia and Egypt?' },
      { p: 'In Saudi Arabia, listed companies and other public interest entities apply IFRS as endorsed by SOCPA, which includes IFRS 16. Unlisted entities that apply the IFRS for SMEs Accounting Standard follow its own, simpler lease section instead, unless they have elected full IFRS.' },
      { p: 'In Egypt, EAS 49 Leases was introduced with the 2019 amendments to the Egyptian Accounting Standards, based on IFRS 16, and replaced EAS 20. It was also linked to Law No. 176 of 2018 on financial leasing and factoring. Al Borsa reported in September 2020 that the application of EAS 47, 48 and 49 was postponed to financial years beginning on 1 January 2021. The FRA has published an application guide for EAS 49, including the transition for finance leases concluded under the repealed Law No. 95 of 1995.' },
      { h2: 'How are the right-of-use asset and lease liability measured?' },
      { table: {
        caption: 'IFRS 16 lessee measurement at the commencement date',
        head: ['Item', 'Includes', 'Common mistakes'],
        rows: [
          ['Lease liability', 'Present value of fixed payments (less incentives receivable), index-linked payments at the current index, residual value guarantees, purchase options reasonably certain to be exercised, and termination penalties if the term reflects termination', 'Leaving out annual escalations, using gross rather than discounted amounts, ignoring extension options that are reasonably certain'],
          ['Right-of-use asset', 'Lease liability, plus payments made at or before commencement, initial direct costs and estimated restoration costs, less incentives received', 'Forgetting prepaid rent and fit-out restoration obligations'],
          ['Lease term', 'Non-cancellable period plus extension options reasonably certain to be exercised and termination options reasonably certain not to be exercised', 'Using the contract wording only, ignoring the economics such as costly leasehold improvements'],
          ['Variable payments', 'Only those that depend on an index or a rate are in the liability; payments linked to sales or usage are expensed when incurred', 'Including turnover rent in the liability']
        ]
      } },
      { p: 'After commencement, the right-of-use asset is usually depreciated on a straight-line basis over the shorter of the lease term and the asset’s useful life (or the useful life, if ownership transfers). The liability accrues interest at the discount rate and is reduced by payments. The liability is remeasured when the lease term changes, when an index-linked payment changes, or when the lease is modified.' },
      { h2: 'Which discount rate should be used under IFRS 16?' },
      { p: 'IFRS 16 requires the interest rate implicit in the lease if it can be readily determined. In practice a lessee rarely knows the lessor’s expected residual value and costs, so most lessees use their incremental borrowing rate: the rate the lessee would have to pay to borrow, over a similar term and with similar security, the funds needed to obtain an asset of similar value in a similar economic environment.' },
      { ul: [
        'Start from observable rates: the company’s recent bank or Murabaha financing, adjusted for term, security and currency.',
        'Match the currency of the lease: an EGP lease and a USD lease of the same company need different rates.',
        'Match the term: a two-year vehicle lease and a fifteen-year land lease should not share one rate.',
        'Document the method and the inputs in a short memo, because the auditor will ask for it.'
      ] },
      { p: 'The rate has a large effect. A higher rate gives a smaller liability and asset, lower depreciation and higher early interest. Changing the method from year to year without a reason is a red flag that needs explanation.' },
      { h2: 'When can the short-term and low-value exemptions be used?' },
      { p: 'A lessee may elect not to apply the balance sheet model to short-term leases and to leases of low-value assets, and recognise the payments as an expense on a straight-line or other systematic basis instead.' },
      { ul: [
        'Short-term lease: a lease term of 12 months or less at commencement, with no purchase option. The election is made by class of underlying asset.',
        'Low-value asset: assessed on the value of the asset when new, regardless of the lessee’s size. The election can be made lease by lease. In the Basis for Conclusions the IASB explains that it had in mind assets with a value when new of around USD 5,000 or less, such as laptops, small items of office furniture and telephones.',
        'A car or a warehouse is never low-value, even for a large group.',
        'If a short-term lease is extended or modified, it is treated as a new lease and may no longer qualify.'
      ] },
      { h2: 'Illustrative example: a five-year warehouse lease' },
      { p: 'The figures below are illustrative only: annual rent of 100,000 paid at the end of each year for five years, no options, and an incremental borrowing rate of 10%. They do not represent market rents or rates in Saudi Arabia or Egypt.' },
      { table: {
        caption: 'Illustrative example: lease liability schedule (currency units)',
        head: ['Year', 'Opening liability', 'Interest at 10%', 'Payment', 'Closing liability'],
        rows: [
          ['1', '379,079', '37,908', '100,000', '316,987'],
          ['2', '316,987', '31,699', '100,000', '248,686'],
          ['3', '248,686', '24,869', '100,000', '173,554'],
          ['4', '173,554', '17,355', '100,000', '90,909'],
          ['5', '90,909', '9,091', '100,000', '0']
        ]
      } },
      { p: 'At commencement: Dr Right-of-use asset 379,079, Cr Lease liability 379,079. Each year the asset is depreciated by 75,816 (379,079 over five years). In year 1 the income statement shows depreciation of 75,816 and interest of 37,908, a total of 113,724, compared with rent of 100,000 under the old model. By year 5 the total falls to 84,907. Over the five years total expense equals the total rent; only the timing changes. EBITDA rises because rent is replaced by depreciation and interest, which matters for bank covenants and bonus schemes.' },
      { h2: 'What changes for tax and zakat?' },
      { p: 'The accounting entries do not decide the tax deduction. Where the tax rules continue to allow rent as paid, the difference between rent and depreciation plus interest is a temporary difference, explained in our guide to [[blog/deferred-tax-ias-12/|deferred tax under IAS 12 and EAS 24]]. For Egyptian companies the year-end computation should show the adjustment explicitly, as described in [[blog/egypt-book-tax-adjustments/|Egypt book-tax adjustments]]. Saudi companies should check with their advisers how right-of-use assets and lease liabilities are treated in the zakat base under the current ZATCA rules rather than assume the accounting figures carry over.' },
      { h2: 'What do auditors check on IFRS 16?' },
      { ol: [
        'Completeness of the lease register: rental expense accounts, supplier contracts and branch lists compared with the leases recognised.',
        'Contract inputs: start date, term, escalations, options, incentives and restoration clauses, traced to signed contracts.',
        'Discount rate memo and the evidence behind it.',
        'Recalculation of the liability and depreciation, and the split between current and non-current liability.',
        'Remeasurements and modifications during the year, including renegotiated rents and early terminations.',
        'Disclosures: maturity analysis, expense for short-term and low-value leases, and total cash outflow.'
      ] },
      { p: 'Leases are part of the standard [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]]. A missed lease is usually found by comparing rent paid in the bank statements with the register; do that test yourself before the auditor does. For listed Saudi groups, interest on lease liabilities will be presented in the financing category under IFRS 18 from 2027, as covered in our [[blog/ifrs-18-saudi-companies-odoo/|IFRS 18 guide]].' },
      { quote: 'IFRS 16 does not change what you pay the landlord. It changes what the balance sheet admits you owe.' },
      { p: 'MFT builds lease registers, discount rate memos and IFRS 16 or EAS 49 schedules for Egyptian companies, and supports Saudi companies with readiness reviews and Odoo configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; judgements such as lease term and discount rate are agreed with your licensed external auditor.' },
      { p: 'This article is general information as of 9 December 2026, not accounting advice for a specific company.' }
    ],
    faq: [
      { q: 'What is the difference between IFRS 16 and IAS 17 for lessees?', a: 'IAS 17 split leases into finance leases on the balance sheet and operating leases expensed as rent. IFRS 16 removed that split for lessees: almost every lease is recognised as a right-of-use asset and a lease liability, except short-term and low-value leases if the exemptions are elected.' },
      { q: 'How do I calculate the incremental borrowing rate?', a: 'Start with the rate your company pays on comparable financing, then adjust it for the lease term, currency and the security the leased asset provides. Document the inputs and the reasoning in a memo and apply the method consistently.' },
      { q: 'Is a 12-month office lease with a renewal option short-term?', a: 'Only if the lease term, including any renewal you are reasonably certain to exercise, is 12 months or less and there is no purchase option. If you expect to renew, the lease term is longer and the exemption does not apply.' },
      { q: 'Is EAS 49 the same as IFRS 16?', a: 'EAS 49 is based on IFRS 16 and uses the same lessee model, but it is an Egyptian standard issued by decree and linked to Egypt’s leasing law. Check the Egyptian text and any FRA guidance for local points, such as the transition from Law No. 95 of 1995 leases.' },
      { q: 'Why did our EBITDA go up after IFRS 16?', a: 'Because rent, an operating expense, is replaced by depreciation and interest, which are both excluded from EBITDA. Total expense over the lease is the same, but it is front-loaded and presented differently.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IFRS 16 Leases', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/' },
      { label: 'IFRS Foundation, IFRS 16 Leases, Basis for Conclusions (low-value assets, BC98 to BC104), as published by the AASB', url: 'https://aasb.gov.au/admin/file/content105/c9/IFRS16_BC_1-22.pdf' },
      { label: 'KPMG, Leases handbook overview (IFRS 16)', url: 'https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/ifrg/2026/isg-handbook-leases-overview.pdf' },
      { label: 'Financial Regulatory Authority, Egyptian Accounting Standard No. 49 Leases', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-49-%D8%B9%D9%82%D9%88%D8%AF-%D8%A7%D9%84%D8%AA%D8%A3%D8%AC%D9%8A%D8%B1.pdf' },
      { label: 'Financial Regulatory Authority, EAS 49 application guide', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D8%AF%D9%84%D9%8A%D9%84-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%A7%D9%84%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-49.pdf' },
      { label: 'Al Borsa News, postponement of EAS 47, 48 and 49 to 1 January 2021 (23 September 2020)', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: 'IFRS Foundation, Egypt jurisdiction profile', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'IFAC, Saudi Arabia member profile (SOCPA, IFRS and IFRS for SMEs)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' }
    ]
  },
  ar: {
    slug: 'ifrs-16-leases',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ميزان مراجعة بجانبه عمود لقيود التسوية، مع إبراز عمود التسويات باللون السماوي.' },
    date: '2026-04-06',
    updated: '2026-12-09',
    title: 'معيار {lat}IFRS 16{/lat} عقود الإيجار للمنشآت السعودية والشركات المصرية: أصل حق الاستخدام والتزام الإيجار ومعدل الخصم ومعيار المحاسبة المصري {lat}49{/lat}',
    metaTitle: 'معيار {lat}IFRS 16{/lat} عقود الإيجار: دليل المستأجر',
    dek: 'وفق المعيار {lat}IFRS 16{/lat} يُدرج المستأجر تقريبًا كل عقد إيجار في قائمة المركز المالي. نشرح أصل حق الاستخدام والتزام الإيجار، وكيف يُختار معدل الخصم، ومتى تنطبق إعفاءات العقود قصيرة الأجل والأصول منخفضة القيمة، وكيف يقارن معيار المحاسبة المصري {lat}49{/lat} عقود التأجير.',
    description: 'معيار {lat}IFRS 16{/lat} عقود الإيجار للمستأجر: أصل حق الاستخدام والتزام الإيجار ومعدل الخصم والإعفاءات، مع مثال محسوب ومعيار المحاسبة المصري {lat}49{/lat} عقود التأجير.',
    keywords: [
      'معيار IFRS 16 عقود الإيجار',
      'أصل حق الاستخدام والتزام الإيجار',
      'معيار المحاسبة المصري 49 عقود التأجير',
      'معدل الاقتراض الإضافي IFRS 16',
      'عقود الإيجار قصيرة الأجل والأصول منخفضة القيمة',
      'قيود IFRS 16 مثال عملي',
      'شرح معيار عقود الإيجار للمستأجر'
    ],
    about: ['المعيار الدولي للتقرير المالي {lat}16{/lat} عقود الإيجار', 'معيار المحاسبة المصري رقم {lat}49{/lat} عقود التأجير', 'القانون رقم {lat}176{/lat} لسنة {lat}2018{/lat} بشأن التأجير التمويلي والتخصيم (مصر)', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'يلزم معيار {lat}IFRS 16{/lat} عقود الإيجار المستأجر بإثبات أصل حق استخدام والتزام إيجار لكل عقد تقريبًا، بالقيمة الحالية لدفعات الإيجار مخصومة بسعر الفائدة الضمني في العقد، أو بمعدل الاقتراض الإضافي للمستأجر إذا تعذر تحديده بسهولة. يُستهلك الأصل وتُحمّل الفائدة على الالتزام، ويجوز تحميل عقود الإيجار قصيرة الأجل والأصول منخفضة القيمة كمصروف مباشرة.',
    takeaways: [
      'يسري المعيار {lat}IFRS 16{/lat} على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2019{/lat} أو بعده، وتطبقه المنشآت السعودية ضمن المعايير المعتمدة من الهيئة السعودية للمراجعين والمحاسبين.',
      'المقابل في مصر هو معيار المحاسبة المصري {lat}49{/lat} الذي حل محل المعيار {lat}20{/lat}، وأُجل تطبيقه إلى الفترات التي تبدأ في {lat}1{/lat} يناير {lat}2021{/lat}.',
      'التزام الإيجار هو القيمة الحالية للدفعات غير المسددة، وأصل حق الاستخدام يبدأ من هذا المبلغ مضافًا إليه التكاليف المباشرة الأولية والإيجار المدفوع مقدمًا وتكاليف الإعادة، ومطروحًا منه الحوافز.',
      'تستخدم معظم المنشآت معدل الاقتراض الإضافي لأن السعر الضمني نادرًا ما يكون متاحًا، ويجب توثيق المعدل.',
      'يُختار إعفاء العقود قصيرة الأجل حسب فئة الأصل، وإعفاء الأصول منخفضة القيمة لكل عقد على حدة، وقد قصد المجلس أصولًا قيمتها جديدة في حدود {lat}5,000{/lat} دولار أو أقل.',
      'المصروف في السنوات الأولى أعلى من الإيجار بالقسط الثابت، مما يؤثر في الأرباح قبل الفوائد والضرائب والإهلاك وتعهدات البنوك والحسابات الضريبية.'
    ],
    body: [
      { p: 'تستأجر معظم المنشآت في السعودية والشركات في مصر شيئًا ما: مكاتب ومستودعات وفروعًا وسيارات وسكنًا للموظفين وأراضي. وقبل المعيار {lat}IFRS 16{/lat} كانت أغلب هذه العقود إيجارات تشغيلية لا تظهر إلا كمصروف إيجار. أما اليوم، وفق {lat}IFRS 16{/lat} في المملكة ومعيار المحاسبة المصري {lat}49{/lat} في مصر، فإن معظمها في قائمة المركز المالي. والمحاسبة آلية متى صحت المدخلات، والعمل الحقيقي في ضبط المدخلات وتحديث سجل العقود. هذا الدليل موجه للمستأجر، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما معيار {lat}IFRS 16{/lat} عقود الإيجار؟' },
      { p: 'المعيار الدولي للتقرير المالي {lat}16{/lat} "عقود الإيجار"، الصادر عن مجلس معايير المحاسبة الدولية، يحدد كيفية إثبات عقود الإيجار وقياسها وعرضها والإفصاح عنها. حل محل المعيار {lat}IAS 17{/lat} والتفسيرات المرتبطة به، ويسري على الفترات السنوية التي تبدأ في {lat}1{/lat} يناير {lat}2019{/lat} أو بعده. وبالنسبة للمستأجر ألغى التمييز بين الإيجار التشغيلي والتمويلي، فأصبح هناك نموذج واحد يضع أصل حق الاستخدام والتزام الإيجار في قائمة المركز المالي. أما المؤجر فما زال يصنف العقود إلى تشغيلية وتمويلية.' },
      { p: 'يكون العقد عقد إيجار، أو يتضمنه، إذا نقل حق السيطرة على استخدام أصل محدد لفترة زمنية مقابل عوض. والسيطرة تعني الحق في الحصول على معظم المنافع الاقتصادية من الاستخدام، والحق في توجيه طريقة الاستخدام. فمساحة مستودع مخصصة لك هي غالبًا عقد إيجار، أما مساحة تخزين يستطيع المورد نقلها متى شاء فغالبًا ليست كذلك.' },
      { h2: 'هل ينطبق المعيار في السعودية ومصر؟' },
      { p: 'في السعودية تطبق الشركات المدرجة والمنشآت ذات المصلحة العامة الأخرى المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، ومنها {lat}IFRS 16{/lat}. أما المنشآت غير المدرجة التي تطبق المعيار الدولي للمنشآت الصغيرة والمتوسطة فتتبع القسم الأبسط الخاص بالإيجارات فيه، ما لم تختر تطبيق المعايير الكاملة.' },
      { p: 'وفي مصر صدر معيار المحاسبة المصري {lat}49{/lat} "عقود التأجير" ضمن تعديلات معايير المحاسبة المصرية لعام {lat}2019{/lat}، مبنيًا على {lat}IFRS 16{/lat}، وحل محل المعيار {lat}20{/lat}، وارتبط بالقانون رقم {lat}176{/lat} لسنة {lat}2018{/lat} بشأن التأجير التمويلي والتخصيم. ونشرت جريدة البورصة في سبتمبر {lat}2020{/lat} أن تطبيق المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} أُجل إلى السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2021{/lat}. وأصدرت الهيئة العامة للرقابة المالية دليلًا لتطبيق المعيار {lat}49{/lat} يتناول المعالجة الانتقالية لعقود التأجير التمويلي المبرمة وفق القانون رقم {lat}95{/lat} لسنة {lat}1995{/lat} الملغى.' },
      { h2: 'كيف يُقاس أصل حق الاستخدام والتزام الإيجار؟' },
      { table: {
        caption: 'قياس المستأجر في تاريخ بداية عقد الإيجار وفق {lat}IFRS 16{/lat}',
        head: ['البند', 'ما يشمله', 'أخطاء شائعة'],
        rows: [
          ['التزام الإيجار', 'القيمة الحالية للدفعات الثابتة (مطروحًا منها الحوافز المستحقة)، والدفعات المرتبطة بمؤشر بالمؤشر الحالي، وضمانات القيمة المتبقية، وخيار الشراء المؤكد بدرجة معقولة، وغرامات الإنهاء إذا عكست المدة الإنهاء', 'إغفال الزيادات السنوية، واستخدام المبالغ الإجمالية بدل المخصومة، وتجاهل خيارات التجديد المؤكدة بدرجة معقولة'],
          ['أصل حق الاستخدام', 'التزام الإيجار، مضافًا إليه الدفعات قبل البداية أو عندها والتكاليف المباشرة الأولية وتكاليف الإعادة المقدرة، مطروحًا منه الحوافز المستلمة', 'نسيان الإيجار المدفوع مقدمًا والتزامات إعادة الموقع إلى حالته'],
          ['مدة الإيجار', 'الفترة غير القابلة للإلغاء مع خيارات التمديد المؤكد ممارستها بدرجة معقولة وخيارات الإنهاء المؤكد عدم ممارستها', 'الاكتفاء بصياغة العقد وتجاهل الواقع الاقتصادي مثل التحسينات المكلفة في العقار'],
          ['الدفعات المتغيرة', 'يدخل في الالتزام فقط ما يرتبط بمؤشر أو معدل، أما المرتبط بالمبيعات أو الاستخدام فيُحمّل مصروفًا عند تكبده', 'إدراج الإيجار المرتبط بالمبيعات في الالتزام']
        ]
      } },
      { p: 'بعد البداية يُستهلك أصل حق الاستخدام عادة بالقسط الثابت على مدة الإيجار أو العمر الإنتاجي أيهما أقصر، أو على العمر الإنتاجي إذا انتقلت الملكية. ويستحق الالتزام فائدة بمعدل الخصم وينخفض بالدفعات. ويعاد قياس الالتزام عند تغير مدة الإيجار، أو تغير دفعة مرتبطة بمؤشر، أو تعديل العقد.' },
      { h2: 'ما معدل الخصم الذي يُستخدم وفق {lat}IFRS 16{/lat}؟' },
      { p: 'يشترط المعيار استخدام سعر الفائدة الضمني في عقد الإيجار إذا أمكن تحديده بسهولة. وعمليًا نادرًا ما يعرف المستأجر القيمة المتبقية المتوقعة لدى المؤجر وتكاليفه، لذا تستخدم معظم المنشآت معدل الاقتراض الإضافي: أي المعدل الذي كانت ستدفعه للاقتراض لمدة مماثلة وبضمان مماثل للحصول على أصل بقيمة مماثلة في بيئة اقتصادية مماثلة.' },
      { ul: [
        'ابدأ من معدلات ملحوظة: آخر تمويلات المنشأة من البنوك أو المرابحة، معدلة حسب المدة والضمان والعملة.',
        'طابق عملة العقد: عقد بالجنيه وعقد بالدولار للشركة نفسها يحتاجان معدلين مختلفين.',
        'طابق المدة: عقد سيارة لسنتين وعقد أرض لخمس عشرة سنة لا يشتركان في معدل واحد.',
        'وثّق المنهجية والمدخلات في مذكرة قصيرة، لأن المراجع سيطلبها.'
      ] },
      { p: 'للمعدل أثر كبير. فالمعدل الأعلى يعطي التزامًا وأصلًا أصغر واستهلاكًا أقل وفائدة أعلى في البداية. وتغيير المنهجية من سنة لأخرى دون سبب مؤشر يحتاج إلى تفسير.' },
      { h2: 'متى تُستخدم إعفاءات العقود قصيرة الأجل والأصول منخفضة القيمة؟' },
      { p: 'يجوز للمستأجر ألا يطبق نموذج قائمة المركز المالي على عقود الإيجار قصيرة الأجل وعقود الأصول منخفضة القيمة، وأن يحمّل الدفعات مصروفًا بالقسط الثابت أو بأساس منتظم آخر.' },
      { ul: [
        'العقد قصير الأجل: مدته {lat}12{/lat} شهرًا أو أقل عند البداية ولا يتضمن خيار شراء، ويُختار الإعفاء حسب فئة الأصل.',
        'الأصل منخفض القيمة: يُقيّم بقيمة الأصل جديدًا بغض النظر عن حجم المستأجر، ويجوز الاختيار لكل عقد. ويوضح المجلس في أساس الاستنتاجات أنه قصد أصولًا قيمتها جديدة في حدود {lat}5,000{/lat} دولار أو أقل، مثل الحواسيب المحمولة وقطع الأثاث المكتبي الصغيرة والهواتف.',
        'السيارة أو المستودع ليسا أصلًا منخفض القيمة أبدًا، حتى لمجموعة كبيرة.',
        'إذا مُدد عقد قصير الأجل أو عُدل فإنه يُعامل كعقد جديد وقد يفقد الإعفاء.'
      ] },
      { h2: 'مثال توضيحي: عقد مستودع لخمس سنوات' },
      { p: 'الأرقام التالية توضيحية فقط: إيجار سنوي {lat}100,000{/lat} يُدفع في نهاية كل سنة لخمس سنوات، دون خيارات، ومعدل اقتراض إضافي {lat}10%{/lat}. ولا تمثل إيجارات أو معدلات سوقية في السعودية أو مصر.' },
      { table: {
        caption: 'مثال توضيحي: جدول التزام الإيجار (بوحدات العملة)',
        head: ['السنة', 'الالتزام أول المدة', 'الفائدة {lat}10%{/lat}', 'الدفعة', 'الالتزام آخر المدة'],
        rows: [
          ['{lat}1{/lat}', '{lat}379,079{/lat}', '{lat}37,908{/lat}', '{lat}100,000{/lat}', '{lat}316,987{/lat}'],
          ['{lat}2{/lat}', '{lat}316,987{/lat}', '{lat}31,699{/lat}', '{lat}100,000{/lat}', '{lat}248,686{/lat}'],
          ['{lat}3{/lat}', '{lat}248,686{/lat}', '{lat}24,869{/lat}', '{lat}100,000{/lat}', '{lat}173,554{/lat}'],
          ['{lat}4{/lat}', '{lat}173,554{/lat}', '{lat}17,355{/lat}', '{lat}100,000{/lat}', '{lat}90,909{/lat}'],
          ['{lat}5{/lat}', '{lat}90,909{/lat}', '{lat}9,091{/lat}', '{lat}100,000{/lat}', '{lat}0{/lat}']
        ]
      } },
      { p: 'عند البداية: من ح/ أصل حق الاستخدام {lat}379,079{/lat} إلى ح/ التزام الإيجار {lat}379,079{/lat}. ويُستهلك الأصل سنويًا بمبلغ {lat}75,816{/lat}. وفي السنة الأولى تُظهر قائمة الدخل استهلاكًا {lat}75,816{/lat} وفائدة {lat}37,908{/lat} بإجمالي {lat}113,724{/lat}، مقابل إيجار {lat}100,000{/lat} وفق النموذج القديم. وفي السنة الخامسة ينخفض الإجمالي إلى {lat}84,907{/lat}. وعلى مدى السنوات الخمس يساوي إجمالي المصروف إجمالي الإيجار، ويتغير التوقيت فقط. وترتفع الأرباح قبل الفوائد والضرائب والإهلاك لأن الإيجار حل محله الاستهلاك والفائدة، وهذا يهم تعهدات البنوك وخطط المكافآت.' },
      { h2: 'ما الذي يتغير في الضريبة والزكاة؟' },
      { p: 'القيود المحاسبية لا تحدد الخصم الضريبي. فإذا ظلت القواعد الضريبية تسمح بخصم الإيجار المدفوع، فإن الفرق بين الإيجار والاستهلاك مع الفائدة فرق مؤقت، نشرحه في دليل [[blog/deferred-tax-ias-12/|الضريبة المؤجلة وفق {lat}IAS 12{/lat} ومعيار المحاسبة المصري {lat}24{/lat}]]. وعلى الشركات المصرية أن تُظهر التسوية صراحة في حساب نهاية السنة كما في [[blog/egypt-book-tax-adjustments/|التسويات الضريبية في مصر]]. وعلى المنشآت السعودية أن تتحقق مع مستشاريها من معالجة أصول حق الاستخدام والتزامات الإيجار في الوعاء الزكوي وفق قواعد هيئة الزكاة والضريبة والجمارك الحالية، بدل افتراض انتقال الأرقام المحاسبية كما هي.' },
      { h2: 'ماذا يفحص المراجع في عقود الإيجار؟' },
      { ol: [
        'اكتمال سجل العقود: مقارنة حسابات مصروف الإيجار وعقود الموردين وقوائم الفروع بالعقود المثبتة.',
        'مدخلات العقد: تاريخ البداية والمدة والزيادات والخيارات والحوافز وبنود الإعادة، مع تتبعها إلى العقود الموقعة.',
        'مذكرة معدل الخصم والأدلة التي تدعمها.',
        'إعادة احتساب الالتزام والاستهلاك، والفصل بين الجزء المتداول وغير المتداول.',
        'إعادة القياس والتعديلات خلال السنة، ومنها إعادة التفاوض على الإيجار والإنهاء المبكر.',
        'الإفصاحات: تحليل الاستحقاق، ومصروف العقود قصيرة الأجل ومنخفضة القيمة، وإجمالي التدفق النقدي الخارج.'
      ] },
      { p: 'عقود الإيجار جزء من [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]]. والعقد المنسي يُكتشف عادة بمقارنة الإيجار المدفوع في كشوف البنك بسجل العقود، فأجرِ هذا الاختبار بنفسك قبل المراجع. وللمجموعات السعودية المدرجة تُعرض فائدة التزامات الإيجار في فئة التمويل وفق {lat}IFRS 18{/lat} من {lat}2027{/lat}، كما في [[blog/ifrs-18-saudi-companies-odoo/|دليل {lat}IFRS 18{/lat}]].' },
      { quote: 'المعيار {lat}IFRS 16{/lat} لا يغير ما تدفعه للمؤجر، بل يغير ما تعترف به قائمة المركز المالي أنك مدين به.' },
      { p: 'تُعد {lat}MFT{/lat} سجلات عقود الإيجار ومذكرات معدل الخصم وجداول {lat}IFRS 16{/lat} أو المعيار المصري {lat}49{/lat} للشركات المصرية، وتدعم المنشآت السعودية بمراجعات الجاهزية وإعداد {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة، والتقديرات مثل مدة الإيجار ومعدل الخصم يُتفق عليها مع مراجعك الخارجي المرخص.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لمنشأة بعينها.' }
    ],
    faq: [
      { q: 'ما الفرق بين {lat}IFRS 16{/lat} و {lat}IAS 17{/lat} للمستأجر؟', a: 'كان {lat}IAS 17{/lat} يقسم العقود إلى إيجار تمويلي في قائمة المركز المالي وإيجار تشغيلي يُحمّل مصروفًا. ألغى {lat}IFRS 16{/lat} هذا التقسيم للمستأجر، فأصبح كل عقد تقريبًا أصل حق استخدام والتزام إيجار، باستثناء العقود قصيرة الأجل ومنخفضة القيمة إن اختير الإعفاء.' },
      { q: 'كيف أحسب معدل الاقتراض الإضافي؟', a: 'ابدأ بالمعدل الذي تدفعه منشأتك على تمويل مماثل، ثم عدّله حسب مدة العقد وعملته والضمان الذي يوفره الأصل المستأجر. وثّق المدخلات والمنطق في مذكرة وطبق المنهجية باتساق.' },
      { q: 'هل عقد مكتب لمدة {lat}12{/lat} شهرًا مع خيار تجديد عقد قصير الأجل؟', a: 'فقط إذا كانت مدة الإيجار، بما فيها أي تجديد مؤكد بدرجة معقولة، {lat}12{/lat} شهرًا أو أقل ولا يوجد خيار شراء. وإن كنت تتوقع التجديد فالمدة أطول ولا ينطبق الإعفاء.' },
      { q: 'هل معيار المحاسبة المصري {lat}49{/lat} مطابق لـ {lat}IFRS 16{/lat}؟', a: 'المعيار {lat}49{/lat} مبني على {lat}IFRS 16{/lat} ويستخدم نموذج المستأجر نفسه، لكنه معيار مصري صادر بقرار ومرتبط بقانون التأجير المصري. راجع النص المصري وإرشادات الهيئة العامة للرقابة المالية للنقاط المحلية مثل الانتقال من عقود القانون {lat}95{/lat} لسنة {lat}1995{/lat}.' },
      { q: 'لماذا ارتفعت الأرباح قبل الفوائد والضرائب والإهلاك بعد تطبيق المعيار؟', a: 'لأن الإيجار، وهو مصروف تشغيلي، حل محله الاستهلاك والفائدة، وكلاهما مستبعد من هذا المقياس. إجمالي المصروف على مدى العقد واحد، لكنه أعلى في البداية ويُعرض بشكل مختلف.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IFRS 16{/lat} عقود الإيجار', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، أساس الاستنتاجات للمعيار {lat}IFRS 16{/lat} (الأصول منخفضة القيمة)، كما نشره مجلس معايير المحاسبة الأسترالي', url: 'https://aasb.gov.au/admin/file/content105/c9/IFRS16_BC_1-22.pdf' },
      { label: '{lat}KPMG{/lat}، ملخص دليل عقود الإيجار {lat}(IFRS 16){/lat}', url: 'https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/ifrg/2026/isg-handbook-leases-overview.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، معيار المحاسبة المصري رقم {lat}49{/lat} عقود التأجير', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-49-%D8%B9%D9%82%D9%88%D8%AF-%D8%A7%D9%84%D8%AA%D8%A3%D8%AC%D9%8A%D8%B1.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، دليل تطبيق المعيار {lat}49{/lat}', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D8%AF%D9%84%D9%8A%D9%84-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%A7%D9%84%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-49.pdf' },
      { label: 'جريدة البورصة، تأجيل تطبيق المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} إلى {lat}1{/lat} يناير {lat}2021{/lat} ({lat}23{/lat} سبتمبر {lat}2020{/lat})', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي لمصر', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'الاتحاد الدولي للمحاسبين، الملف التعريفي للسعودية (المعايير الدولية والمعيار الدولي للمنشآت الصغيرة والمتوسطة)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' }
    ]
  }
};
