// 85. Deferred tax under IAS 12 and EAS 24: temporary differences, typical Egyptian and Saudi sources, and why zakat is outside IAS 12
module.exports = {
  en: {
    slug: 'deferred-tax-ias-12',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a four-column register of tax problems, legal bases, remedies and controls, with the prevention control on one row highlighted in cyan.' },
    date: '2026-06-30',
    updated: '2026-12-09',
    title: 'Deferred tax under IAS 12 and EAS 24: temporary differences, the usual Egyptian and Saudi sources, and where zakat fits',
    metaTitle: 'Deferred Tax Under IAS 12 and EAS 24: Practical Guide',
    dek: 'Deferred tax is where the tax computation and the balance sheet meet. This guide explains temporary differences under IAS 12 and Egypt’s EAS 24, the sources we see most in Egyptian and Saudi ledgers, a worked illustration, and why Saudi zakat is generally not treated as an income tax for deferred tax purposes.',
    description: 'Deferred tax under IAS 12 and EAS 24: temporary differences, deferred tax assets and liabilities, Egyptian and Saudi examples, and the zakat question.',
    keywords: [
      'deferred tax IAS 12',
      'temporary differences deferred tax',
      'deferred tax asset recognition',
      'EAS 24 income taxes Egypt',
      'deferred tax Saudi Arabia zakat',
      'deferred tax example calculation',
      'tax base of an asset'
    ],
    about: ['IAS 12 Income Taxes', 'Egyptian Accounting Standard No. 24 Income Taxes', 'Egyptian Income Tax Law No. 91 of 2005', 'Zakat, Tax and Customs Authority (ZATCA)', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'Deferred tax under IAS 12 is the income tax payable or recoverable in future periods because an asset or liability has a carrying amount in the books that differs from its tax base. Taxable temporary differences create deferred tax liabilities; deductible differences and unused tax losses create deferred tax assets, recognised only if future taxable profit is probable. Egypt’s EAS 24 follows the same approach.',
    takeaways: [
      'Deferred tax is a balance sheet calculation: carrying amount minus tax base, multiplied by the enacted or substantively enacted rate expected to apply.',
      'Permanent items, such as non-deductible fines, never create deferred tax; timing differences between the books and the return do.',
      'A deferred tax asset is recognised only to the extent that future taxable profit is probable; the evidence must be documented each year.',
      'Typical Egyptian sources are tax depreciation, non-deductible provisions and allowances, and tax losses, which can be carried forward for up to five years.',
      'In Saudi Arabia deferred tax relates to income tax, which applies to the non-Saudi and non-GCC share; zakat is accounted for under SOCPA’s zakat standard outside IAS 12, so deferred zakat is not normally recognised. Confirm the position with your auditor.'
    ],
    body: [
      { p: 'Deferred tax is often the last line prepared in the year-end file and the first one the auditor questions. The reason is simple: it depends on everything else. If the fixed asset register, the provisions, the leases and the tax computation are not right, the deferred tax will not be right either. This guide explains deferred tax under IAS 12 and Egyptian Accounting Standard No. 24 for companies in Egypt and Saudi Arabia, as of 9 December 2026.' },
      { h2: 'What is deferred tax under IAS 12?' },
      { p: 'IAS 12 Income Taxes, issued by the IASB, prescribes the accounting for current and deferred income taxes. Current tax is what is payable on this year’s taxable profit. Deferred tax is the future tax effect of differences between the carrying amount of an asset or liability in the statement of financial position and its tax base, the amount attributed to it for tax purposes. Saudi companies apply IAS 12 as part of IFRS as endorsed by SOCPA; Egyptian companies apply EAS 24 Income Taxes, which is built on the same balance sheet approach.' },
      { p: 'Deferred tax is not a reserve and not an estimate of a future tax audit. It is a mechanical consequence of recognising income and expenses in the books in a different period from the return. If an expense is deducted for tax before it is charged in the books, tax is lower now and higher later: a deferred tax liability. If it is charged in the books first and deducted later, the reverse: a deferred tax asset.' },
      { h2: 'What are temporary differences?' },
      { p: 'A temporary difference is the difference between the carrying amount of an asset or liability and its tax base. Taxable temporary differences will increase taxable profit when the asset is recovered or the liability settled, and give rise to deferred tax liabilities. Deductible temporary differences will reduce taxable profit and give rise to deferred tax assets, together with unused tax losses and unused tax credits.' },
      { p: 'Differences that never reverse are permanent and have no deferred tax: a non-deductible fine, an expense disallowed for lack of a valid e-invoice, or exempt income. Our article on [[blog/egypt-book-tax-adjustments/|Egypt book-tax adjustments]] lists which common adjustments are permanent and which are timing.' },
      { h2: 'What are the typical sources of deferred tax in Egypt?' },
      { table: {
        caption: 'Common temporary differences for an Egyptian company (as of 9 December 2026)',
        head: ['Item', 'Book treatment', 'Tax treatment', 'Usual effect'],
        rows: [
          ['Fixed assets', 'Depreciation over useful life (EAS 10)', 'Tax depreciation under Article 25 of the Income Tax Law, often faster for many asset classes', 'Deferred tax liability'],
          ['Provisions and ECL allowances', 'Charged when recognised (EAS 28, EAS 47)', 'Not deductible when charged under Article 24; deductible when the loss is actually incurred and meets the law’s conditions', 'Deferred tax asset'],
          ['Inventory write-downs', 'Charged to cost of sales when NRV falls below cost (EAS 2)', 'Treated as a provision until the stock is sold or scrapped, depending on the tax position', 'Deferred tax asset'],
          ['Leases (EAS 49)', 'Depreciation of the right-of-use asset and interest', 'Depends on the tax rules applied to the lease; often rent as paid', 'Asset or liability'],
          ['Tax losses', 'Not applicable', 'Carried forward for up to five years, according to PwC and Deloitte', 'Deferred tax asset, if recoverable'],
          ['Unrealised FX differences', 'Profit or loss (EAS 13)', 'Depends on the tax treatment applied to FX differences', 'Asset or liability']
        ]
      } },
      { p: 'The corporate income tax rate generally used for Egyptian companies is 22.5%, according to Deloitte’s Egypt tax highlights for 2026; some activities have different rates. Deferred tax is measured at the rate expected to apply when the difference reverses, based on rates enacted or substantively enacted at the reporting date.' },
      { h2: 'Where does Saudi zakat fit, and what is the Saudi deferred tax base?' },
      { p: 'In Saudi Arabia, income tax applies to the share of profit attributable to non-Saudi and non-GCC owners, at a headline rate of 20% according to PwC’s Saudi tax summary, while zakat at 2.5% applies to the zakat base attributable to Saudi and GCC owners. A company owned partly by each pays both, proportionately. Deferred tax under IAS 12 therefore relates only to the income tax share.' },
      { p: 'Zakat is a different matter. SOCPA issues its own zakat accounting standard for matters not covered by IFRS, which EY reported was amended to apply for fiscal years beginning on or after 1 January 2017, and IFRS Foundation staff papers presented with SOCPA in 2026 describe zakat as outside the scope of IAS 12. On that basis Saudi companies generally recognise zakat as it is assessed each year and do not recognise deferred zakat. We have not read the current SOCPA zakat standard text itself, so confirm the policy with your auditor. How zakat is presented under IFRS 18 is still being discussed, as explained in our [[blog/ifrs-18-saudi-companies-odoo/|IFRS 18 guide]].' },
      { h2: 'Illustrative example: computing deferred tax' },
      { p: 'The figures below are illustrative only and do not describe any real company. They assume an Egyptian company with a 22.5% rate and, separately, a Saudi company owned 60% by Saudi shareholders and 40% by a foreign shareholder.' },
      { table: {
        caption: 'Illustrative deferred tax computation at year-end (currency units)',
        head: ['Item', 'Carrying amount', 'Tax base', 'Temporary difference', 'Deferred tax'],
        rows: [
          ['Egypt: machine (cost 1,000,000; book depreciation 100,000; tax depreciation 250,000)', '900,000', '750,000', '150,000 taxable', 'Liability 33,750 (150,000 x 22.5%)'],
          ['Egypt: ECL allowance on receivables', '(470,000)', '0', '470,000 deductible', 'Asset 105,750 (470,000 x 22.5%), if recoverable'],
          ['Egypt: net position', '', '', '', 'Net asset 72,000'],
          ['Saudi Arabia: provision for end-of-service benefits (illustrative)', '(500,000)', '0', '500,000 deductible', 'Asset 40,000 (500,000 x 40% foreign share x 20%), if recoverable']
        ]
      } },
      { p: 'The entry for the Egyptian company, if no deferred tax existed before: Dr Deferred tax asset 72,000, Cr Deferred tax income 72,000 in profit or loss. Items recognised in other comprehensive income or equity, such as a revaluation surplus, carry their deferred tax to the same place. Deferred tax assets and liabilities can be offset only when the conditions in IAS 12 are met, broadly the same tax authority and a legally enforceable right of set-off.' },
      { h2: 'When can a deferred tax asset be recognised?' },
      { p: 'A deferred tax asset is recognised to the extent that it is probable that taxable profit will be available against which the deductible difference or tax loss can be used. This is where most judgement, and most audit challenge, sits.' },
      { ul: [
        'Start with taxable temporary differences that will reverse in the same periods; they support recognition without forecasts.',
        'For the rest, use forecasts of taxable profit consistent with the budget and the going concern assessment.',
        'A history of recent losses is strong evidence against recognition unless there is convincing other evidence.',
        'For Egyptian tax losses, compare the forecast with the five-year carry-forward limit, loss year by loss year.',
        'Reassess unrecognised assets at each reporting date; they may become recognisable.'
      ] },
      { h2: 'How do you build a deferred tax schedule that survives the audit?' },
      { ol: [
        'Start from the trial balance after all [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]], not before.',
        'List every balance sheet line with a possible difference and record its tax base with the evidence: tax fixed asset register, provisions roll-forward, loss schedule.',
        'Classify each difference as taxable or deductible, and separate permanent items.',
        'Apply the right rate: enacted or substantively enacted, and for Saudi mixed-ownership companies the foreign ownership share.',
        'Test recoverability of deferred tax assets and document the conclusion.',
        'Reconcile the movement: opening balance, profit or loss, other comprehensive income, equity, closing balance.',
        'Prepare the effective tax rate reconciliation, explaining the difference between accounting profit at the statutory rate and the tax charge.'
      ] },
      { p: 'Deferred tax touches nearly every other estimate: [[blog/ifrs-16-leases/|IFRS 16 leases]], [[blog/ifrs-9-expected-credit-loss/|expected credit losses]] and inventory write-downs all create temporary differences. If the effective tax rate reconciliation does not close, a temporary difference is usually missing.' },
      { quote: 'Deferred tax does not create new tax. It makes the timing of tax visible.' },
      { p: 'MFT prepares tax fixed asset registers, provisions roll-forwards and deferred tax schedules for Egyptian companies, and supports Saudi companies with readiness reviews and Odoo configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions or tax returns on behalf of clients; policies are agreed with your licensed external auditor and tax adviser.' },
      { p: 'This article is general information as of 9 December 2026, not tax or accounting advice for a specific company.' }
    ],
    faq: [
      { q: 'What is the difference between a permanent and a temporary difference?', a: 'A permanent difference never reverses, such as a non-deductible fine, and has no deferred tax. A temporary difference reverses over time, such as faster tax depreciation, and creates a deferred tax asset or liability.' },
      { q: 'Should deferred tax be discounted?', a: 'No. IAS 12 prohibits discounting deferred tax assets and liabilities. They are measured at the tax rates expected to apply when the differences reverse, based on rates enacted or substantively enacted at the reporting date.' },
      { q: 'Do Saudi companies recognise deferred zakat?', a: 'Generally not. Zakat is accounted for under SOCPA’s zakat standard, outside the scope of IAS 12, so deferred tax accounting does not apply to it. Deferred tax relates only to the income tax share of non-Saudi and non-GCC owners. Confirm the policy with your auditor.' },
      { q: 'Can we recognise a deferred tax asset on Egyptian tax losses?', a: 'Only to the extent that taxable profit is probable before the losses expire. Egyptian tax losses can be carried forward for up to five years, so compare your forecast with each loss year’s expiry and document the evidence.' },
      { q: 'Why does our effective tax rate differ from 22.5%?', a: 'Because of permanent differences, unrecognised deferred tax assets, prior year adjustments, exempt income or different rates. The effective tax rate reconciliation in the notes should explain each reconciling item.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 12 Income Taxes', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/' },
      { label: 'IFRS Foundation, ASAF March 2026, AP10: SOCPA presentation on zakat', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/march/asaf/ap10-socpa-presentation-zakat.pdf' },
      { label: 'IFRS Foundation, IASB May 2026, AP12C: concerns and outreach findings', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/may/iasb/ap12c-concerns-outreach-findings.pdf' },
      { label: 'EY Tax News, "Saudi Arabia’s CPA organization amends its accounting standard on zakat" (6 December 2016)', url: 'https://taxnews.ey.com/news/2016-2063-saudi-arabias-cpa-organization-amends-its-accounting-standard-on-zakat' },
      { label: 'PwC Worldwide Tax Summaries, Saudi Arabia: taxes on corporate income', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/taxes-on-corporate-income' },
      { label: 'Deloitte, Egypt Highlights 2026', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: 'Deloitte, Saudi Arabia Highlights 2026', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-saudiarabiahighlights-2026.pdf' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate deductions (tax losses)', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: 'NPI Egypt, deductible expenses under the Egyptian Income Tax Law', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: 'Andersen Egypt, Income Tax Law No. 91 of 2005 (English text)', url: 'https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-91-of-2005.pdf' }
    ]
  },
  ar: {
    slug: 'deferred-tax-ias-12',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر سجلًا من أربعة أعمدة للمشكلات الضريبية وسندها القانوني والعلاج والضابط الرقابي، مع ضابط الوقاية في أحد الصفوف مميزًا باللون السماوي.' },
    date: '2026-06-30',
    updated: '2026-12-09',
    title: 'الضريبة المؤجلة وفق معيار المحاسبة المصري {lat}24{/lat} والمعيار الدولي {lat}IAS 12{/lat}: الفروق المؤقتة ومصادرها في مصر والسعودية وموقع الزكاة',
    metaTitle: 'الضريبة المؤجلة: معيار المحاسبة المصري {lat}24{/lat} و {lat}IAS 12{/lat}',
    dek: 'الضريبة المؤجلة هي نقطة التقاء الإقرار الضريبي بقائمة المركز المالي. نشرح الفروق المؤقتة وفق {lat}IAS 12{/lat} ومعيار المحاسبة المصري {lat}24{/lat}، وأكثر مصادرها شيوعًا في دفاتر الشركات المصرية والمنشآت السعودية، مع مثال محسوب، ولماذا لا تُعامل الزكاة عمومًا كضريبة دخل لأغراض الضريبة المؤجلة.',
    description: 'الضريبة المؤجلة وفق معيار المحاسبة المصري {lat}24{/lat} و {lat}IAS 12{/lat}: الفروق المؤقتة والأصل والالتزام الضريبي المؤجل، مع أمثلة من مصر والسعودية وموقع الزكاة.',
    keywords: [
      'الضريبة المؤجلة معيار المحاسبة المصري 24',
      'الضريبة المؤجلة IAS 12',
      'الفروق المؤقتة والفروق الدائمة',
      'أصل ضريبي مؤجل والتزام ضريبي مؤجل',
      'حساب الضريبة المؤجلة مثال',
      'الضريبة المؤجلة والزكاة في السعودية',
      'الأساس الضريبي للأصل'
    ],
    about: ['المعيار الدولي {lat}IAS 12{/lat} ضرائب الدخل', 'معيار المحاسبة المصري رقم {lat}24{/lat} ضرائب الدخل', 'قانون الضريبة على الدخل المصري رقم {lat}91{/lat} لسنة {lat}2005{/lat}', 'هيئة الزكاة والضريبة والجمارك', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'الضريبة المؤجلة وفق معيار المحاسبة المصري {lat}24{/lat} والمعيار الدولي {lat}IAS 12{/lat} هي ضريبة الدخل المستحقة أو القابلة للاسترداد في فترات مستقبلية لأن القيمة الدفترية لأصل أو التزام تختلف عن أساسه الضريبي. تنشأ عن الفروق المؤقتة الخاضعة التزامات ضريبية مؤجلة، وعن الفروق القابلة للخصم والخسائر الضريبية المرحلة أصول ضريبية مؤجلة لا يُعترف بها إلا إذا كان تحقق ربح ضريبي مستقبلي مرجحًا.',
    takeaways: [
      'الضريبة المؤجلة حساب من قائمة المركز المالي: القيمة الدفترية ناقص الأساس الضريبي، مضروبًا في السعر الصادر أو الصادر فعليًا المتوقع تطبيقه.',
      'البنود الدائمة، كالغرامات غير القابلة للخصم، لا تنشأ عنها ضريبة مؤجلة، أما فروق التوقيت بين الدفاتر والإقرار فتنشأ عنها.',
      'لا يُعترف بالأصل الضريبي المؤجل إلا بقدر ما يكون الربح الضريبي المستقبلي مرجحًا، ويجب توثيق الدليل كل سنة.',
      'أبرز المصادر في مصر: الإهلاك الضريبي، والمخصصات غير القابلة للخصم، والخسائر الضريبية المرحلة لمدة تصل إلى خمس سنوات.',
      'في السعودية تتعلق الضريبة المؤجلة بضريبة الدخل على حصة الملاك غير السعوديين وغير الخليجيين، أما الزكاة فتُعالج وفق معيار الزكاة الصادر عن الهيئة السعودية للمراجعين والمحاسبين خارج نطاق {lat}IAS 12{/lat}، فلا يُعترف عادة بزكاة مؤجلة. تأكد من الموقف مع مراجعك.'
    ],
    body: [
      { p: 'كثيرًا ما تكون الضريبة المؤجلة آخر سطر يُعد في ملف نهاية السنة وأول سطر يسأل عنه المراجع. والسبب بسيط: إنها تعتمد على كل ما عداها. فإن لم يكن سجل الأصول الثابتة والمخصصات وعقود الإيجار والحساب الضريبي سليمًا، لن تكون الضريبة المؤجلة سليمة. يشرح هذا الدليل الضريبة المؤجلة وفق {lat}IAS 12{/lat} ومعيار المحاسبة المصري رقم {lat}24{/lat} للشركات في مصر والمنشآت في السعودية، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما الضريبة المؤجلة وفق {lat}IAS 12{/lat}؟' },
      { p: 'يحدد المعيار الدولي {lat}IAS 12{/lat} "ضرائب الدخل"، الصادر عن مجلس معايير المحاسبة الدولية، المحاسبة عن ضريبة الدخل الجارية والمؤجلة. فالضريبة الجارية هي المستحقة على الربح الضريبي لهذه السنة. والضريبة المؤجلة هي الأثر الضريبي المستقبلي للفروق بين القيمة الدفترية لأصل أو التزام في قائمة المركز المالي وأساسه الضريبي، أي المبلغ المنسوب إليه لأغراض الضريبة. وتطبق المنشآت السعودية {lat}IAS 12{/lat} ضمن المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، بينما تطبق الشركات المصرية معيار المحاسبة المصري {lat}24{/lat} "ضرائب الدخل" القائم على المدخل نفسه.' },
      { p: 'الضريبة المؤجلة ليست احتياطيًا ولا تقديرًا لفحص ضريبي قادم، بل نتيجة آلية للاعتراف بالإيرادات والمصروفات في الدفاتر في فترة تختلف عن الإقرار. فإذا خُصم مصروف ضريبيًا قبل تحميله في الدفاتر، تنخفض الضريبة الآن وترتفع لاحقًا: التزام ضريبي مؤجل. وإذا حُمّل في الدفاتر أولًا وخُصم لاحقًا، فالعكس: أصل ضريبي مؤجل.' },
      { h2: 'ما الفروق المؤقتة؟' },
      { p: 'الفرق المؤقت هو الفرق بين القيمة الدفترية لأصل أو التزام وأساسه الضريبي. الفروق المؤقتة الخاضعة ستزيد الربح الضريبي عند استرداد الأصل أو تسوية الالتزام، وتنشأ عنها التزامات ضريبية مؤجلة. والفروق المؤقتة القابلة للخصم ستخفض الربح الضريبي، وتنشأ عنها أصول ضريبية مؤجلة، ومعها الخسائر الضريبية المرحلة والإعفاءات الضريبية غير المستخدمة.' },
      { p: 'أما الفروق التي لا تنعكس أبدًا فهي دائمة ولا ضريبة مؤجلة عليها: غرامة غير قابلة للخصم، أو مصروف مرفوض لعدم وجود فاتورة إلكترونية صحيحة، أو إيراد معفى. ويحدد مقالنا عن [[blog/egypt-book-tax-adjustments/|التسويات الضريبية في مصر]] أي التسويات الشائعة دائم وأيها مؤقت.' },
      { h2: 'ما المصادر المعتادة للضريبة المؤجلة في مصر؟' },
      { table: {
        caption: 'فروق مؤقتة شائعة لشركة مصرية (كما في {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['البند', 'المعالجة الدفترية', 'المعالجة الضريبية', 'الأثر المعتاد'],
        rows: [
          ['الأصول الثابتة', 'إهلاك على العمر الإنتاجي (المعيار {lat}10{/lat})', 'الإهلاك الضريبي وفق المادة {lat}25{/lat} من قانون الضريبة على الدخل، وهو أسرع غالبًا لكثير من فئات الأصول', 'التزام ضريبي مؤجل'],
          ['المخصصات ومخصص الخسائر الائتمانية المتوقعة', 'تُحمّل عند تكوينها (المعياران {lat}28{/lat} و{lat}47{/lat})', 'غير قابلة للخصم عند تكوينها وفق المادة {lat}24{/lat}، وتُخصم عند تحقق الخسارة فعلًا واستيفاء شروط القانون', 'أصل ضريبي مؤجل'],
          ['تخفيض المخزون', 'يُحمّل على تكلفة المبيعات عند انخفاض صافي القيمة البيعية عن التكلفة (المعيار {lat}2{/lat})', 'يُعامل كمخصص حتى بيع المخزون أو إعدامه، بحسب الموقف الضريبي', 'أصل ضريبي مؤجل'],
          ['عقود التأجير (المعيار {lat}49{/lat})', 'استهلاك أصل حق الاستخدام والفائدة', 'يتوقف على القواعد الضريبية المطبقة على العقد، وغالبًا الإيجار المدفوع', 'أصل أو التزام'],
          ['الخسائر الضريبية', 'لا ينطبق', 'تُرحل لمدة تصل إلى خمس سنوات وفق {lat}PwC{/lat} و {lat}Deloitte{/lat}', 'أصل ضريبي مؤجل إن كان قابلًا للاسترداد'],
          ['فروق العملة غير المحققة', 'الأرباح أو الخسائر (المعيار {lat}13{/lat})', 'تتوقف على المعالجة الضريبية المطبقة على فروق العملة', 'أصل أو التزام']
        ]
      } },
      { p: 'وسعر ضريبة الدخل المستخدم عادة للشركات المصرية {lat}22.5%{/lat} وفق ملخص {lat}Deloitte{/lat} لمصر لعام {lat}2026{/lat}، ولبعض الأنشطة أسعار مختلفة. وتُقاس الضريبة المؤجلة بالسعر المتوقع تطبيقه عند انعكاس الفرق، بناءً على الأسعار الصادرة أو الصادرة فعليًا في تاريخ القوائم.' },
      { h2: 'أين تقع الزكاة السعودية، وما أساس الضريبة المؤجلة في المملكة؟' },
      { p: 'في السعودية تُفرض ضريبة الدخل على حصة الربح العائدة للملاك غير السعوديين وغير الخليجيين، بسعر أساسي {lat}20%{/lat} وفق ملخص {lat}PwC{/lat} الضريبي للمملكة، بينما تُفرض الزكاة بنسبة {lat}2.5%{/lat} على الوعاء الزكوي العائد للملاك السعوديين والخليجيين. والمنشأة المملوكة للفئتين تدفع الاثنين بالتناسب. لذا تتعلق الضريبة المؤجلة وفق {lat}IAS 12{/lat} بحصة ضريبة الدخل فقط.' },
      { p: 'أما الزكاة فأمر مختلف. تصدر الهيئة السعودية للمراجعين والمحاسبين معيارها الخاص لمحاسبة الزكاة للمسائل التي لا تغطيها المعايير الدولية، وقد نشرت {lat}EY{/lat} أنه عُدل ليسري على السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2017{/lat} أو بعده، كما تصف أوراق موظفي مؤسسة المعايير الدولية المعروضة مع الهيئة في {lat}2026{/lat} الزكاة بأنها خارج نطاق {lat}IAS 12{/lat}. وعلى هذا الأساس تعترف المنشآت السعودية عمومًا بالزكاة كما تُحتسب كل سنة ولا تعترف بزكاة مؤجلة. ولم نطلع على النص الحالي لمعيار الزكاة نفسه، فتأكد من السياسة مع مراجعك. وما زال عرض الزكاة وفق {lat}IFRS 18{/lat} محل نقاش، كما نشرح في [[blog/ifrs-18-saudi-companies-odoo/|دليل {lat}IFRS 18{/lat}]].' },
      { h2: 'مثال توضيحي: احتساب الضريبة المؤجلة' },
      { p: 'الأرقام التالية توضيحية فقط ولا تصف أي شركة حقيقية. تفترض شركة مصرية بسعر {lat}22.5%{/lat}، وبشكل منفصل منشأة سعودية مملوكة بنسبة {lat}60%{/lat} لمساهمين سعوديين و{lat}40%{/lat} لمساهم أجنبي.' },
      { table: {
        caption: 'احتساب توضيحي للضريبة المؤجلة في نهاية السنة (بوحدات العملة)',
        head: ['البند', 'القيمة الدفترية', 'الأساس الضريبي', 'الفرق المؤقت', 'الضريبة المؤجلة'],
        rows: [
          ['مصر: آلة (تكلفة {lat}1,000,000{/lat}، إهلاك دفتري {lat}100,000{/lat}، إهلاك ضريبي {lat}250,000{/lat})', '{lat}900,000{/lat}', '{lat}750,000{/lat}', '{lat}150,000{/lat} خاضع', 'التزام {lat}33,750{/lat} ({lat}150,000{/lat} × {lat}22.5%{/lat})'],
          ['مصر: مخصص الخسائر الائتمانية المتوقعة للعملاء', '{lat}(470,000){/lat}', '{lat}0{/lat}', '{lat}470,000{/lat} قابل للخصم', 'أصل {lat}105,750{/lat} ({lat}470,000{/lat} × {lat}22.5%{/lat}) إن كان قابلًا للاسترداد'],
          ['مصر: صافي المركز', '', '', '', 'صافي أصل {lat}72,000{/lat}'],
          ['السعودية: مخصص مكافأة نهاية الخدمة (توضيحي)', '{lat}(500,000){/lat}', '{lat}0{/lat}', '{lat}500,000{/lat} قابل للخصم', 'أصل {lat}40,000{/lat} ({lat}500,000{/lat} × {lat}40%{/lat} حصة أجنبية × {lat}20%{/lat}) إن كان قابلًا للاسترداد']
        ]
      } },
      { p: 'قيد الشركة المصرية، إن لم تكن هناك ضريبة مؤجلة سابقة: من ح/ أصل ضريبي مؤجل {lat}72,000{/lat} إلى ح/ إيراد ضريبة مؤجلة {lat}72,000{/lat} في الأرباح أو الخسائر. والبنود المعترف بها في الدخل الشامل الآخر أو حقوق الملكية، كفائض إعادة التقييم، تحمل ضريبتها المؤجلة إلى الموضع نفسه. ولا يجوز مقاصة الأصول والالتزامات الضريبية المؤجلة إلا باستيفاء شروط {lat}IAS 12{/lat}، وأهمها وحدة الجهة الضريبية ووجود حق قانوني نافذ في المقاصة.' },
      { h2: 'متى يُعترف بالأصل الضريبي المؤجل؟' },
      { p: 'يُعترف بالأصل الضريبي المؤجل بقدر ما يكون مرجحًا توافر ربح ضريبي يمكن استخدام الفرق القابل للخصم أو الخسارة الضريبية مقابله. وهنا يقع معظم التقدير ومعظم اعتراضات المراجعة.' },
      { ul: [
        'ابدأ بالفروق المؤقتة الخاضعة التي تنعكس في الفترات نفسها، فهي تدعم الاعتراف دون توقعات.',
        'للباقي استخدم توقعات للربح الضريبي متسقة مع الموازنة وتقييم الاستمرارية.',
        'تاريخ من الخسائر الحديثة دليل قوي ضد الاعتراف ما لم توجد أدلة أخرى مقنعة.',
        'للخسائر الضريبية المصرية قارن التوقعات بحد الترحيل البالغ خمس سنوات، لكل سنة خسارة على حدة.',
        'أعد تقييم الأصول غير المعترف بها في تاريخ كل قوائم، فقد تصبح قابلة للاعتراف.'
      ] },
      { h2: 'كيف تبني جدول ضريبة مؤجلة يصمد أمام المراجعة؟' },
      { ol: [
        'ابدأ من ميزان المراجعة بعد كل [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]] لا قبلها.',
        'حصر كل بند في قائمة المركز المالي قد يكون له فرق، وسجّل أساسه الضريبي بالدليل: سجل الأصول الضريبي، وحركة المخصصات، وجدول الخسائر.',
        'صنّف كل فرق إلى خاضع أو قابل للخصم، وافصل البنود الدائمة.',
        'طبّق السعر الصحيح: الصادر أو الصادر فعليًا، وللمنشآت السعودية مختلطة الملكية حصة الملكية الأجنبية.',
        'اختبر قابلية استرداد الأصول الضريبية المؤجلة ووثّق النتيجة.',
        'طابق الحركة: الرصيد الافتتاحي، والأرباح أو الخسائر، والدخل الشامل الآخر، وحقوق الملكية، والرصيد الختامي.',
        'أعد مطابقة السعر الفعلي للضريبة، موضحًا الفرق بين الربح المحاسبي بالسعر القانوني وعبء الضريبة.'
      ] },
      { p: 'تلمس الضريبة المؤجلة كل التقديرات الأخرى تقريبًا: [[blog/ifrs-16-leases/|عقود الإيجار وفق {lat}IFRS 16{/lat}]] و[[blog/ifrs-9-expected-credit-loss/|الخسائر الائتمانية المتوقعة]] وتخفيض المخزون، كلها تنشئ فروقًا مؤقتة. وإن لم تغلق مطابقة السعر الفعلي فغالبًا هناك فرق مؤقت مفقود.' },
      { quote: 'الضريبة المؤجلة لا تنشئ ضريبة جديدة، بل تُظهر توقيت الضريبة.' },
      { p: 'تُعد {lat}MFT{/lat} سجلات الأصول الضريبية وحركة المخصصات وجداول الضريبة المؤجلة للشركات المصرية، وتدعم المنشآت السعودية بمراجعات الجاهزية وإعداد {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة ولا إقرارات ضريبية نيابة عن العملاء، والسياسات يُتفق عليها مع مراجعك الخارجي المرخص ومستشارك الضريبي.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية أو محاسبية لشركة بعينها.' }
    ],
    faq: [
      { q: 'ما الفرق بين الفرق الدائم والفرق المؤقت؟', a: 'الفرق الدائم لا ينعكس أبدًا، كالغرامة غير القابلة للخصم، ولا ضريبة مؤجلة عليه. والفرق المؤقت ينعكس مع الوقت، كالإهلاك الضريبي الأسرع، وينشأ عنه أصل أو التزام ضريبي مؤجل.' },
      { q: 'هل تُخصم الضريبة المؤجلة بالقيمة الحالية؟', a: 'لا. يمنع {lat}IAS 12{/lat} خصم الأصول والالتزامات الضريبية المؤجلة. وتُقاس بالأسعار المتوقع تطبيقها عند انعكاس الفروق، بناءً على الأسعار الصادرة أو الصادرة فعليًا في تاريخ القوائم.' },
      { q: 'هل تعترف المنشآت السعودية بزكاة مؤجلة؟', a: 'عمومًا لا. تُعالج الزكاة وفق معيار الزكاة الصادر عن الهيئة السعودية للمراجعين والمحاسبين خارج نطاق {lat}IAS 12{/lat}، فلا تنطبق عليها محاسبة الضريبة المؤجلة. والضريبة المؤجلة تتعلق فقط بحصة ضريبة الدخل للملاك غير السعوديين وغير الخليجيين. تأكد من السياسة مع مراجعك.' },
      { q: 'هل يمكن الاعتراف بأصل ضريبي مؤجل عن الخسائر الضريبية في مصر؟', a: 'فقط بقدر ما يكون الربح الضريبي مرجحًا قبل انتهاء مدة ترحيل الخسائر. تُرحل الخسائر الضريبية المصرية لمدة تصل إلى خمس سنوات، فقارن توقعاتك بتاريخ انتهاء كل سنة خسارة ووثّق الدليل.' },
      { q: 'لماذا يختلف السعر الفعلي للضريبة عن {lat}22.5%{/lat}؟', a: 'بسبب الفروق الدائمة، والأصول الضريبية المؤجلة غير المعترف بها، وتسويات سنوات سابقة، والإيرادات المعفاة، أو الأسعار المختلفة. ويجب أن تشرح مطابقة السعر الفعلي في الإيضاحات كل بند مطابقة.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IAS 12{/lat} ضرائب الدخل', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المنتدى الاستشاري مارس {lat}2026{/lat}، ورقة الهيئة السعودية للمراجعين والمحاسبين عن الزكاة', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/march/asaf/ap10-socpa-presentation-zakat.pdf' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، اجتماع المجلس مايو {lat}2026{/lat}، الورقة {lat}12C{/lat}: الملاحظات ونتائج التواصل', url: 'https://www.ifrs.org/content/dam/ifrs/meetings/2026/may/iasb/ap12c-concerns-outreach-findings.pdf' },
      { label: '{lat}EY{/lat}، تعديل الهيئة السعودية للمراجعين والمحاسبين لمعيار الزكاة ({lat}6{/lat} ديسمبر {lat}2016{/lat})', url: 'https://taxnews.ey.com/news/2016-2063-saudi-arabias-cpa-organization-amends-its-accounting-standard-on-zakat' },
      { label: '{lat}PwC{/lat}، الملخصات الضريبية العالمية: السعودية، الضرائب على دخل الشركات', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/taxes-on-corporate-income' },
      { label: '{lat}Deloitte{/lat}، ملخص مصر الضريبي {lat}2026{/lat}', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: '{lat}Deloitte{/lat}، ملخص السعودية الضريبي {lat}2026{/lat}', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-saudiarabiahighlights-2026.pdf' },
      { label: '{lat}PwC{/lat}، الملخصات الضريبية العالمية: مصر، الخصومات (الخسائر الضريبية)', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: '{lat}NPI Egypt{/lat}، المصروفات واجبة الخصم وفق قانون الضريبة على الدخل المصري', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: '{lat}Andersen{/lat} مصر، قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat} (نص إنجليزي)', url: 'https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-91-of-2005.pdf' }
    ]
  }
};
