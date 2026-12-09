// 93. Corporate income tax in Saudi Arabia for foreign-owned and mixed-ownership companies: 20% on the foreign share, zakat on the Saudi/GCC share, filing, advance payments, losses, penalties
module.exports = {
  en: {
    slug: 'saudi-corporate-income-tax-foreign-companies',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: a navy ledger page split by a thin cyan line into two shares, one flowing into a 20% tax column and the other into a zakat column, with three small instalment markers along the bottom edge and a glowing white core where the two columns meet the annual return.' },
    date: '2026-12-09',
    title: 'Corporate income tax in Saudi Arabia for foreign companies: the 20% share, advance payments and the return',
    metaTitle: 'Saudi Corporate Income Tax for Foreign Companies',
    dek: 'A foreign-owned or mixed-ownership company in Saudi Arabia pays 20% income tax on the foreign share of its profit and, where Saudi or GCC partners exist, zakat on theirs. Here is how the split works, when the return and the three advance payments fall due, how losses are used, and what the books must show.',
    description: 'Corporate income tax in Saudi Arabia for foreign companies: 20% on the foreign share, zakat on the Saudi/GCC share, the 120-day return, advance payments.',
    keywords: [
      'corporate income tax Saudi Arabia foreign companies',
      'Saudi income tax 20% foreign share',
      'mixed ownership company zakat and income tax',
      'Saudi corporate income tax advance payments',
      'Saudi income tax return deadline 120 days',
      'tax losses carried forward Saudi Arabia 25%',
      'ZATCA income tax late filing penalty'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Saudi Income Tax Law and Implementing Regulations', 'Corporate income tax', 'Zakat', 'Mixed-ownership companies'],
    answer: 'Corporate income tax in Saudi Arabia for foreign companies is charged at 20% of taxable profit on the share owned by non-Saudi, non-GCC shareholders; the Saudi and GCC share of a mixed company pays zakat instead. The return and the balance of tax are due within 120 days of year-end, and a company with a large prior-year liability pays three advance instalments during the year.',
    takeaways: [
      'The general corporate income tax rate is 20% of taxable profit, applied to the foreign (non-Saudi, non-GCC) share; oil and hydrocarbon production is taxed at higher rates.',
      'A mixed company files one return covering both the zakat on the Saudi and GCC share and the income tax on the foreign share, split by ownership.',
      'The return and final payment are due within 120 days after the financial year-end.',
      'Advance payments are three instalments, at the end of the sixth, ninth and twelfth months, each 25% of the prior-year liability less tax withheld at source; none is due if an instalment would be below SAR 500,000, as published by KPMG.',
      'Carried-forward losses can be deducted up to 25% of the year’s taxable profit, and a change of 50% or more in ownership can restrict their use.',
      'As of 9 December 2026, a draft new Income Tax Law has been published for consultation; we have not confirmed its final issuance, so the current law applies.'
    ],
    body: [
      { p: 'A foreign investor in Saudi Arabia usually hears two numbers: 20% and 2.5%. Both are right, but they apply to different shareholders and bases, and the mechanics around them are where most errors happen. This article explains corporate income tax in Saudi Arabia for foreign-owned and mixed-ownership companies, as of 9 December 2026.' },
      { p: 'If you need the conceptual comparison first, read [[blog/zakat-vs-corporate-income-tax-saudi/|zakat vs corporate income tax in Saudi Arabia]]. This article goes one step further into how the foreign share is taxed in practice.' },
      { h2: 'Who pays corporate income tax in Saudi Arabia: foreign companies and mixed ownership?' },
      { p: 'Corporate income tax in Saudi Arabia is paid by the share of a resident company owned by non-Saudi, non-GCC persons, by non-residents doing business through a permanent establishment in the Kingdom, and by certain energy producers. PwC and KPMG summarise the rule the same way: a wholly foreign-owned resident company pays income tax on all of its taxable profit, while a mixed company pays zakat on the Saudi and GCC share and income tax on the foreign share.' },
      { table: {
        caption: 'Who pays what in Saudi Arabia (as of 9 December 2026)',
        head: ['Taxpayer', 'Income tax', 'Zakat', 'Note'],
        rows: [
          ['Resident company 100% owned by non-Saudi, non-GCC shareholders', '20% of all taxable profit', 'None', 'Files an income tax return only'],
          ['Mixed company (Saudi or GCC plus foreign shareholders)', '20% on the foreign share of taxable profit', '2.5% on the Saudi and GCC share of the zakat base', 'One return, split by ownership'],
          ['Non-resident with a permanent establishment in KSA', '20% of profit attributable to the permanent establishment', 'None', 'Branch remittances abroad can also attract withholding tax'],
          ['Non-resident without a permanent establishment, Saudi-source income', 'Withholding tax at source by the Saudi payer', 'None', 'See the withholding tax guide'],
          ['Oil and hydrocarbon production', '50% to 85% depending on the investment, per PwC', 'Not covered here', 'Natural gas investment is taxed at 20%']
        ]
      } },
      { p: 'ZATCA’s guidance looks at shares owned directly or indirectly, so a holding company, including one registered in another GCC state, can change the split. Map the full chain first.' },
      { h2: 'How does the 20% income tax and zakat split work in a mixed company?' },
      { p: 'In a mixed company, the company computes two things from the same books: a taxable profit for the income tax side and a zakat base for the zakat side. It then applies the foreign ownership percentage to the taxable profit and the Saudi and GCC ownership percentage to the zakat base. Both results go in a single return.' },
      { ol: [
        'Confirm the ownership percentages for the year, and the dates of any change, from the commercial register and the shareholder records.',
        'Prepare the taxable profit: accounting profit adjusted for items the Income Tax Law treats differently, such as tax depreciation, provisions and non-deductible expenses.',
        'Apply the foreign share to the adjusted taxable profit, deduct any allowed carried-forward losses for that share, and apply 20%.',
        'Prepare the zakat base for the Saudi and GCC share, using [[tools/zakat-base-worksheet/|our zakat base worksheet]] as a starting map, and apply 2.5% for a Hijri year or pro-rate for a Gregorian year.',
        'Deduct the advance payments already made and file the return within 120 days.'
      ] },
      { p: 'If ownership changed during the year, the split normally follows the period each shareholder held its shares; keep the transfer documents with the computation.' },
      { h2: 'When is the Saudi corporate income tax return due?' },
      { p: 'The Saudi corporate income tax return, and payment of the tax due under it, is due within 120 days after the end of the financial year, according to ZATCA’s returns calendar and the Big Four summaries. For a company with a 31 December year-end that means the end of April. Returns are filed on the ZATCA portal together with the financial statements, and the computation should be traceable account by account to the trial balance.' },
      { h2: 'How do advance payments of income tax work?' },
      { p: 'Advance payments are instalments of the current year’s tax paid during the year. As published by KPMG, a taxpayer pays three advance instalments, due by the end of the sixth, ninth and twelfth months of the financial year. Each instalment equals 25% of the tax liability in the prior year’s return, reduced by the tax withheld at source on the taxpayer’s income during the year. No advance payment is required if the calculated instalment is less than SAR 500,000.' },
      { table: {
        caption: 'Advance payment calendar for a 31 December year-end (as published by KPMG)',
        head: ['Instalment', 'Due by', 'Amount', 'Practical point'],
        rows: [
          ['First', 'End of month 6 (30 June)', '25% of prior-year liability, less tax withheld at source', 'Recompute after the prior-year return is final'],
          ['Second', 'End of month 9 (30 September)', 'Same basis', 'Check withholding tax certificates received'],
          ['Third', 'End of month 12 (31 December)', 'Same basis', 'Review against the year’s forecast taxable profit'],
          ['Balance', 'Within 120 days after year-end', 'Final liability less the three instalments', 'Paid with the annual return']
        ]
      } },
      { p: 'Two warnings. The instalments follow last year’s liability, not this year’s profit, so read the current Implementing Regulations before you plan cash if profit has fallen. And a late instalment attracts the delay fine, so give each date an owner. Our [[tools/tax-calendar-2027/|tax calendar 2027]] lists the recurring dates.' },
      { h2: 'Can a foreign company carry forward tax losses in Saudi Arabia?' },
      { p: 'Yes. Tax losses can be carried forward without a time limit, but the amount deducted in any year may not exceed 25% of that year’s taxable profit as declared in the return, according to ZATCA’s published guidance. In a mixed company the loss belongs to the foreign share only; the Saudi and GCC share is on the zakat side, which works differently.' },
      { p: 'A change of ownership can cut the losses off. KPMG and PwC describe the rule as: where there is a change of 50% or more in the underlying ownership or control, no deduction is allowed for losses carried forward from before the change. ZATCA’s FAQ applies Article 11(4) of the Implementing Regulations in the same direction. Model any share sale or restructuring against the loss balance before signing.' },
      { p: 'An EY alert on the draft new Income Tax Law reports that the draft would allow carried-forward losses up to the full amount of taxable profit instead of 25%. As of 9 December 2026 we have not confirmed the final issuance of a new law; confirm the final text in the Official Gazette before relying on any change.' },
      { h2: 'Which expenses are deductible for Saudi income tax?' },
      { p: 'The Income Tax Law allows ordinary and necessary expenses incurred to earn taxable income, supported by verifiable documents and not capital in nature, with specific rules for depreciation, provisions and related-party payments. The adjustments that come up most are:' },
      { ul: [
        'Accounting depreciation replaced by tax depreciation under the asset groups set by the law.',
        'Provisions (bad debts, end-of-service, warranties) added back until they are actually used, subject to the regulations.',
        'Head office and group recharges, which need contracts, allocation keys and evidence of the service, and which fall under transfer pricing rules.',
        'Payments to non-residents, where the withholding tax obligation must be met; see [[blog/saudi-withholding-tax-guide/|the Saudi withholding tax guide]].',
        'Fines, zakat and income tax itself, which are not deductible expenses.'
      ] },
      { p: 'Transactions with related parties must follow the arm’s length principle under ZATCA’s transfer pricing bylaws, and the disclosure form travels with the return. The 2027 extension to zakat payers is covered in [[blog/saudi-transfer-pricing-zakat-payers-2027/|transfer pricing for zakat payers from 2027]]; income taxpayers are already in scope.' },
      { h2: 'What penalties apply to late income tax returns and payments?' },
      { p: 'ZATCA’s simplified income tax guideline describes two main fines. A late return attracts the higher of 1% of total revenue, capped at SAR 20,000, or a percentage of the unpaid tax that rises with the delay, starting at 5% where the delay does not exceed 30 days and reaching 25%. Late payment attracts a delay fine of 1% of the unpaid tax for every 30 days of delay. The fines cancellation initiative ends on 31 December 2026 and does not cover returns due after 30 June 2026; the details are in [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]].' },
      { p: 'ZATCA can generally issue assessments within five years from the filing deadline, and longer in specified cases such as non-filing, as summarised by the Big Four. Keep the books and the computation for at least that horizon.' },
      { h2: 'What must the books show for a foreign-owned company?' },
      { p: 'The tax computation is only as good as the ledger behind it. The general ledger and supporting files should let anyone trace the return back to source.' },
      { ul: [
        'A shareholder register with percentages and change dates, agreed to the commercial register.',
        'A chart of accounts that separates items needing tax adjustment: provisions, related-party charges, fines, donations, foreign payments.',
        'A fixed asset register by tax depreciation group, alongside the accounting register.',
        'A related-party ledger with contracts and invoices, ready for the transfer pricing disclosure.',
        'A loss memorandum showing each year’s loss, the amount used and the remaining balance, and any ownership change.',
        'Withholding tax certificates and returns, reconciled to foreign payments and used in the advance payment calculation.'
      ] },
      { p: 'If you run Odoo, these splits can be built into the chart of accounts and analytic tags; see [[blog/odoo-chart-of-accounts-egypt-saudi/|the Odoo chart of accounts for Egypt and Saudi Arabia]].' },
      { p: 'MFT does not prepare books or sign returns as a licensed Saudi accounting firm. Our [[services/tax-solutions/|tax team]] runs readiness reviews of the tax computation, the ownership split and the supporting ledger for companies in Saudi Arabia, sets up Odoo so the adjustments are traceable, and works alongside your licensed adviser where a filing or an opinion is needed.' },
      { p: 'This article is general information as of 9 December 2026, not tax advice for a specific case. Rates, thresholds and procedures are set by the Income Tax Law and its Implementing Regulations and can change; confirm them in ZATCA’s current publications or with a licensed adviser.' }
    ],
    faq: [
      { q: 'What is the corporate income tax rate in Saudi Arabia for foreign companies?', a: 'The general rate is 20% of taxable profit, applied to the share owned by non-Saudi, non-GCC shareholders, and to the profit of a permanent establishment of a non-resident. Oil and hydrocarbon production is taxed at higher rates under separate rules.' },
      { q: 'Does a 100% foreign-owned company in Saudi Arabia pay zakat?', a: 'Generally no. A resident company wholly owned by non-Saudi, non-GCC shareholders pays corporate income tax on all its taxable profit. Zakat applies to the share owned by Saudi and GCC persons, so check the ownership chain, including indirect holdings.' },
      { q: 'When are Saudi income tax advance payments due?', a: 'As published by KPMG, three instalments are due by the end of the sixth, ninth and twelfth months of the financial year, each equal to 25% of the prior year’s liability less tax withheld at source during the year. No advance payment is required if the instalment would be less than SAR 500,000.' },
      { q: 'How long can tax losses be carried forward in Saudi Arabia?', a: 'Without a time limit, but the deduction in any year is capped at 25% of that year’s taxable profit, and a change of 50% or more in ownership or control can stop the use of losses from before the change.' },
      { q: 'Is the income tax return filed separately from the zakat return in a mixed company?', a: 'No. A mixed company files one return on the ZATCA portal that covers zakat on the Saudi and GCC share and income tax on the foreign share, due within 120 days of year-end.' }
    ],
    sources: [
      { label: 'PwC Worldwide Tax Summaries, Saudi Arabia: Taxes on corporate income', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/taxes-on-corporate-income' },
      { label: 'KPMG, Doing business in Saudi Arabia (April 2026)', url: 'https://assets.kpmg.com/content/dam/kpmgsites/sa/pdf/2026/doing-business-in-sa-26.pdf.coredownload.pdf' },
      { label: 'KPMG, Doing business in Saudi Arabia (September 2024): advance payments', url: 'https://assets.kpmg.com/content/dam/kpmg/sa/pdf/2024/09/doing-business-guide-2024.pdf' },
      { label: 'ZATCA, Simplified Guideline for Income Tax', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Simplified-Guideline-for-Income-Tax.pdf' },
      { label: 'ZATCA, FAQ: change of ownership and carried-forward losses in a mixed company', url: 'https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQ_173.aspx' },
      { label: 'ZATCA, Zakat Declaration and Tax Returns Calendar', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'EY, Saudi Arabia issues drafts of new Income Tax Law and Zakat and Tax Procedures Law for public consultation', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-issues-drafts-of-new-income-tax-law-and-zakat-and-t' },
      { label: 'ZATCA, news: cancellation of fines initiative, December 2026', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Cancellation-of-fines-Dec-2026.aspx' }
    ]
  },
  ar: {
    slug: 'saudi-corporate-income-tax-foreign-companies',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: صفحة دفتر كحلية يقسمها خط سماوي رفيع إلى حصتين، تتدفق إحداهما إلى عمود ضريبة {lat}20%{/lat} والأخرى إلى عمود الزكاة، مع ثلاث علامات صغيرة للدفعات المعجلة على الحافة السفلية ونواة بيضاء مضيئة حيث يلتقي العمودان في الإقرار السنوي.' },
    date: '2026-12-09',
    title: 'ضريبة الدخل على الشركات الأجنبية في السعودية: حصة الـ20% والدفعات المعجلة والإقرار',
    metaTitle: 'ضريبة الدخل على الشركات الأجنبية في السعودية',
    dek: 'تدفع الشركة المملوكة لأجانب أو المختلطة في السعودية ضريبة دخل بنسبة {lat}20%{/lat} على حصة الشريك الأجنبي من الربح، وتدفع الزكاة عن حصة الشركاء السعوديين والخليجيين إن وجدوا. نشرح كيف يتم التقسيم، ومتى يستحق الإقرار والدفعات المعجلة الثلاث، وكيف تُستخدم الخسائر، وما الذي يجب أن تُظهره الدفاتر.',
    description: 'ضريبة الدخل على الشركات الأجنبية في السعودية: {lat}20%{/lat} على حصة الشريك الأجنبي، والزكاة على الحصة السعودية والخليجية، والإقرار خلال {lat}120{/lat} يومًا، والدفعات المعجلة.',
    keywords: [
      'ضريبة الدخل على الشركات الأجنبية في السعودية',
      'ضريبة الدخل على الشريك الأجنبي',
      'الشركات المختلطة الزكاة وضريبة الدخل',
      'الدفعات المعجلة لضريبة الدخل',
      'موعد إقرار ضريبة الدخل في السعودية',
      'ترحيل الخسائر الضريبية في السعودية',
      'غرامة التأخر في إقرار ضريبة الدخل'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'نظام ضريبة الدخل ولائحته التنفيذية', 'ضريبة الدخل على الشركات', 'الزكاة', 'الشركات المختلطة'],
    answer: 'تُفرض ضريبة الدخل على الشركات الأجنبية في السعودية بنسبة {lat}20%{/lat} من الربح الخاضع للضريبة على الحصة المملوكة لغير السعوديين وغير الخليجيين، بينما تخضع الحصة السعودية والخليجية في الشركة المختلطة للزكاة. ويستحق الإقرار وسداد الضريبة خلال {lat}120{/lat} يومًا من نهاية السنة المالية، وتسدد المنشأة ذات الالتزام الكبير في السنة السابقة ثلاث دفعات معجلة خلال السنة.',
    takeaways: [
      'السعر العام لضريبة الدخل {lat}20%{/lat} من الربح الخاضع للضريبة، ويُطبق على حصة الشريك غير السعودي وغير الخليجي؛ ولإنتاج الزيت والمواد الهيدروكربونية أسعار أعلى.',
      'تقدم الشركة المختلطة إقرارًا واحدًا يشمل الزكاة على الحصة السعودية والخليجية وضريبة الدخل على الحصة الأجنبية، موزعة حسب نسب الملكية.',
      'يستحق الإقرار والسداد النهائي خلال {lat}120{/lat} يومًا بعد نهاية السنة المالية.',
      'الدفعات المعجلة ثلاث، في نهاية الشهر السادس والتاسع والثاني عشر، كل منها {lat}25%{/lat} من التزام السنة السابقة بعد خصم الضريبة المستقطعة، ولا تجب إذا قلت الدفعة عن {lat}500,000{/lat} ريال، وفق ما نشرته {lat}KPMG{/lat}.',
      'تُحسم الخسائر المرحّلة بحد أقصى {lat}25%{/lat} من الربح الخاضع للضريبة في السنة، وقد يقيّد تغيّر الملكية بنسبة {lat}50%{/lat} فأكثر استخدامها.',
      'حتى {lat}9{/lat} ديسمبر {lat}2026{/lat} طُرح مشروع نظام جديد لضريبة الدخل لاستطلاع المرئيات، ولم نتحقق من صدوره نهائيًا، فالنظام الحالي هو المطبق.'
    ],
    body: [
      { p: 'يسمع المستثمر الأجنبي الذي يؤسس شركة في السعودية عادةً رقمين: {lat}20%{/lat} و{lat}2.5%{/lat}. والرقمان صحيحان، لكنهما يُطبقان على شركاء مختلفين وأوعية مختلفة، والتفاصيل المحيطة بهما (الدفعات المعجلة، والخسائر، وضريبة الاستقطاع، وتقسيم الملكية) هي موضع معظم الأخطاء. يشرح هذا المقال ضريبة الدخل على الشركات المملوكة لأجانب والشركات المختلطة في السعودية، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'وإن أردت المقارنة المفاهيمية أولًا فاقرأ [[blog/zakat-vs-corporate-income-tax-saudi/|الفرق بين الزكاة وضريبة الدخل على الشركات في السعودية]]. أما هذا المقال فيدخل في كيفية فرض الضريبة على الحصة الأجنبية عمليًا.' },
      { h2: 'من يدفع ضريبة الدخل على الشركات الأجنبية في السعودية؟' },
      { p: 'يدفع ضريبة الدخل في السعودية حصةُ الشركة المقيمة المملوكة لغير السعوديين وغير الخليجيين، وغيرُ المقيم الذي يمارس النشاط عبر منشأة دائمة في المملكة، وبعض منتجي الطاقة. وتلخص {lat}PwC{/lat} و{lat}KPMG{/lat} القاعدة بالطريقة نفسها: الشركة المقيمة المملوكة بالكامل لأجانب تدفع ضريبة الدخل على كامل ربحها الخاضع للضريبة، والشركة المختلطة تدفع الزكاة عن الحصة السعودية والخليجية وضريبة الدخل عن الحصة الأجنبية.' },
      { table: {
        caption: 'من يدفع ماذا في السعودية (كما في {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['المكلف', 'ضريبة الدخل', 'الزكاة', 'ملاحظة'],
        rows: [
          ['شركة مقيمة مملوكة بالكامل لشركاء غير سعوديين وغير خليجيين', '{lat}20%{/lat} من كامل الربح الخاضع للضريبة', 'لا', 'تقدم إقرار ضريبة دخل فقط'],
          ['شركة مختلطة (شركاء سعوديون أو خليجيون مع أجانب)', '{lat}20%{/lat} على الحصة الأجنبية من الربح الخاضع للضريبة', '{lat}2.5%{/lat} على الحصة السعودية والخليجية من الوعاء الزكوي', 'إقرار واحد موزع حسب الملكية'],
          ['غير مقيم له منشأة دائمة في المملكة', '{lat}20%{/lat} من الربح المنسوب إلى المنشأة الدائمة', 'لا', 'قد تخضع تحويلات الفرع إلى الخارج لضريبة الاستقطاع'],
          ['غير مقيم بلا منشأة دائمة، ودخل من مصدر في المملكة', 'ضريبة استقطاع يحجزها الدافع السعودي', 'لا', 'راجع دليل ضريبة الاستقطاع'],
          ['إنتاج الزيت والمواد الهيدروكربونية', 'من {lat}50%{/lat} إلى {lat}85%{/lat} بحسب حجم الاستثمار، وفق {lat}PwC{/lat}', 'خارج نطاق المقال', 'الاستثمار في الغاز الطبيعي بسعر {lat}20%{/lat}']
        ]
      } },
      { p: 'وتُختبر الملكية بالنظر إلى مالك الحصص، وأدلة الهيئة تنظر إلى الحصص المملوكة بشكل مباشر أو غير مباشر. فالتملك عبر شركة قابضة، ومنها شركة مسجلة في دولة خليجية أخرى، قد يغيّر التقسيم. ارسم سلسلة الملكية كاملة قبل أن تفترض النتيجة.' },
      { h2: 'كيف يتم تقسيم ضريبة الدخل والزكاة في الشركة المختلطة؟' },
      { p: 'تحسب الشركة المختلطة أمرين من الدفاتر نفسها: ربحًا خاضعًا للضريبة لجانب ضريبة الدخل، ووعاءً زكويًا لجانب الزكاة. ثم تطبق نسبة الملكية الأجنبية على الربح الخاضع للضريبة، ونسبة الملكية السعودية والخليجية على الوعاء الزكوي، وتجمع النتيجتين في إقرار واحد.' },
      { ol: [
        'تأكيد نسب الملكية خلال السنة وتواريخ أي تغيير، من السجل التجاري وسجلات الشركاء.',
        'إعداد الربح الخاضع للضريبة: الربح المحاسبي معدّلًا بالبنود التي يعاملها نظام ضريبة الدخل بشكل مختلف، كالاستهلاك الضريبي والمخصصات والمصروفات غير الجائز حسمها.',
        'تطبيق الحصة الأجنبية على الربح المعدّل، وحسم الخسائر المرحّلة المسموح بها لهذه الحصة، ثم تطبيق {lat}20%{/lat}.',
        'إعداد الوعاء الزكوي للحصة السعودية والخليجية، مستعينًا بـ[[tools/zakat-base-worksheet/|ورقة عمل الوعاء الزكوي]] كخريطة أولية، وتطبيق {lat}2.5%{/lat} للسنة الهجرية أو بالتناسب للسنة الميلادية.',
        'خصم الدفعات المعجلة المسددة، وتقديم الإقرار خلال {lat}120{/lat} يومًا.'
      ] },
      { p: 'وإذا تغيرت الملكية خلال السنة فالتقسيم يتبع عادةً المدة التي احتفظ فيها كل شريك بحصته. احتفظ بمستندات نقل الحصص وتواريخها مع الحساب، فالهيئة ستطلبها.' },
      { h2: 'متى يستحق إقرار ضريبة الدخل على الشركات في السعودية؟' },
      { p: 'يستحق إقرار ضريبة الدخل، وسداد الضريبة المستحقة بموجبه، خلال {lat}120{/lat} يومًا بعد نهاية السنة المالية، وفق تقويم الإقرارات لدى الهيئة وملخصات مكاتب المحاسبة الكبرى. فللمنشأة التي تنتهي سنتها في {lat}31{/lat} ديسمبر يكون الموعد نهاية أبريل. ويُقدم الإقرار عبر بوابة الهيئة مع القوائم المالية، وينبغي أن يكون الحساب قابلًا للتتبع حسابًا حسابًا إلى ميزان المراجعة.' },
      { h2: 'كيف تعمل الدفعات المعجلة لضريبة الدخل؟' },
      { p: 'الدفعات المعجلة أقساط من ضريبة السنة الجارية تُسدد خلالها. ووفق ما نشرته {lat}KPMG{/lat}، يسدد المكلف ثلاث دفعات معجلة تستحق بنهاية الشهر السادس والتاسع والثاني عشر من السنة المالية. وتساوي كل دفعة {lat}25%{/lat} من الالتزام الضريبي في إقرار السنة السابقة، مخصومًا منه الضريبة المستقطعة من دخل المكلف خلال السنة. ولا تجب الدفعة المعجلة إذا قلّ مبلغها المحسوب عن {lat}500,000{/lat} ريال.' },
      { table: {
        caption: 'تقويم الدفعات المعجلة لسنة تنتهي في {lat}31{/lat} ديسمبر (وفق ما نشرته {lat}KPMG{/lat})',
        head: ['الدفعة', 'تستحق بنهاية', 'المبلغ', 'ملاحظة عملية'],
        rows: [
          ['الأولى', 'الشهر السادس ({lat}30{/lat} يونيو)', '{lat}25%{/lat} من التزام السنة السابقة بعد خصم الضريبة المستقطعة', 'أعد الحساب بعد اعتماد إقرار السنة السابقة'],
          ['الثانية', 'الشهر التاسع ({lat}30{/lat} سبتمبر)', 'الأساس نفسه', 'راجع شهادات الاستقطاع المستلمة'],
          ['الثالثة', 'الشهر الثاني عشر ({lat}31{/lat} ديسمبر)', 'الأساس نفسه', 'قارنها بالربح المتوقع للسنة'],
          ['الرصيد', 'خلال {lat}120{/lat} يومًا بعد نهاية السنة', 'الالتزام النهائي ناقص الدفعات الثلاث', 'يُسدد مع الإقرار السنوي']
        ]
      } },
      { p: 'وتنبيهان عمليان. الأول: الدفعات مبنية على التزام السنة الماضية لا على ربح هذه السنة، فالمنشأة التي انخفض ربحها تظل تسدد على الأساس القديم ما لم تسمح القواعد بغير ذلك؛ فاقرأ اللائحة التنفيذية السارية قبل تخطيط النقد. والثاني: التأخر في الدفعة المعجلة تترتب عليه غرامة التأخير نفسها التي تترتب على تأخير الضريبة، فضع المواعيد الثلاثة في تقويم الامتثال مع مسؤول عن كل منها. ويجمع [[tools/tax-calendar-2027/|تقويم الضرائب {lat}2027{/lat}]] المواعيد المتكررة.' },
      { h2: 'هل يجوز للشركة الأجنبية ترحيل الخسائر الضريبية في السعودية؟' },
      { p: 'نعم. تُرحّل الخسائر الضريبية دون حد زمني، لكن ما يُحسم منها في أي سنة لا يجوز أن يتجاوز {lat}25%{/lat} من الربح الخاضع للضريبة لتلك السنة كما في الإقرار، وفق ما تنشره الهيئة. وفي الشركة المختلطة تخص الخسارة الحصة الأجنبية وحدها؛ أما الحصة السعودية والخليجية فعلى جانب الزكاة الذي يعمل بطريقة مختلفة.' },
      { p: 'وقد يقطع تغيّر الملكية الطريق على الخسائر. تصف {lat}KPMG{/lat} و{lat}PwC{/lat} القاعدة بأنه إذا حدث تغير بنسبة {lat}50%{/lat} فأكثر في الملكية أو السيطرة الفعلية فلا يُسمح بحسم الخسائر المرحّلة من قبل التغيير. ويطبق سؤال شائع منشور لدى الهيئة الفقرة {lat}4{/lat} من المادة {lat}11{/lat} من اللائحة التنفيذية في الاتجاه نفسه. فاختبر أي بيع للحصص أو إعادة هيكلة مقابل رصيد الخسائر قبل التوقيع.' },
      { p: 'وتذكر نشرة من {lat}EY{/lat} عن مشروع نظام ضريبة الدخل الجديد أن المشروع يسمح بحسم الخسائر المرحّلة حتى كامل الربح الخاضع للضريبة بدلًا من {lat}25%{/lat}. وحتى {lat}9{/lat} ديسمبر {lat}2026{/lat} لم نتحقق من صدور نظام جديد نهائيًا؛ فتحقق من النص النهائي في الجريدة الرسمية (أم القرى) قبل الاعتماد على أي تغيير.' },
      { h2: 'ما المصروفات الجائز حسمها في ضريبة الدخل السعودية؟' },
      { p: 'يجيز نظام ضريبة الدخل حسم المصروفات العادية والضرورية لتحقيق الدخل الخاضع للضريبة، بشرط أن تكون مؤيدة بمستندات يمكن التحقق منها وألا تكون ذات طبيعة رأسمالية. ثم يضع قواعد وحدودًا خاصة لبنود مثل الاستهلاك حسب مجموعات الأصول، والمخصصات، والمدفوعات للأطراف ذات العلاقة. وفي الواقع العملي، أكثر التعديلات تكرارًا في الشركة المملوكة لأجانب:' },
      { ul: [
        'استبدال الاستهلاك المحاسبي بالاستهلاك الضريبي وفق مجموعات الأصول التي يحددها النظام.',
        'إضافة المخصصات (الديون المشكوك فيها، ومكافأة نهاية الخدمة، والضمانات) حتى استخدامها الفعلي، وفق اللائحة.',
        'رسوم المركز الرئيسي ومصروفات المجموعة المحمّلة، وتحتاج إلى عقود ومفاتيح توزيع ودليل على الخدمة، وتخضع لقواعد أسعار التحويل.',
        'المدفوعات لغير المقيمين، مع الوفاء بالتزام ضريبة الاستقطاع؛ راجع [[blog/saudi-withholding-tax-guide/|دليل ضريبة الاستقطاع في السعودية]].',
        'الغرامات والزكاة وضريبة الدخل نفسها، وهي ليست مصروفات جائزة الحسم.'
      ] },
      { p: 'ويجب أن تتبع المعاملات مع الأطراف ذات العلاقة مبدأ السعر المحايد وفق لائحة أسعار التحويل لدى الهيئة، ويُرفق نموذج الإفصاح مع الإقرار. أما امتداد القواعد إلى المكلفين بالزكاة فمشروح في [[blog/saudi-transfer-pricing-zakat-payers-2027/|أسعار التحويل للمكلفين بالزكاة من {lat}2027{/lat}]]؛ والمكلفون بضريبة الدخل خاضعون لها أصلًا.' },
      { h2: 'ما غرامات التأخر في إقرار ضريبة الدخل وسدادها؟' },
      { p: 'يصف الدليل المبسط لضريبة الدخل الصادر عن الهيئة غرامتين رئيسيتين. فالتأخر في تقديم الإقرار تترتب عليه غرامة هي الأعلى من بين {lat}1%{/lat} من إجمالي الإيرادات بحد أقصى {lat}20,000{/lat} ريال، أو نسبة من الضريبة غير المسددة تتصاعد بمدة التأخير، تبدأ من {lat}5%{/lat} إذا لم يتجاوز التأخير {lat}30{/lat} يومًا وتصل إلى {lat}25%{/lat}. والتأخر في السداد تترتب عليه غرامة {lat}1%{/lat} من الضريبة غير المسددة عن كل {lat}30{/lat} يومًا. وتنتهي مبادرة إلغاء الغرامات في {lat}31{/lat} ديسمبر {lat}2026{/lat} ولا تشمل الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}؛ والتفاصيل في [[blog/saudi-zatca-penalties-audit-readiness/|غرامات الهيئة والاستعداد للفحص]].' },
      { p: 'ويجوز للهيئة عمومًا إصدار الربط خلال خمس سنوات من الموعد النظامي للإقرار، ولمدة أطول في حالات محددة كعدم التقديم، وفق ملخصات مكاتب المحاسبة الكبرى. فاحتفظ بالدفاتر والحساب الضريبي على هذا الأفق على الأقل.' },
      { h2: 'ما الذي يجب أن تُظهره دفاتر الشركة المملوكة لأجانب؟' },
      { p: 'الحساب الضريبي لا يكون أفضل من الدفتر الذي يقف خلفه. ففي الشركة المملوكة لأجانب أو المختلطة، يجب أن يسمح الدفتر العام والملفات المؤيدة لأي فاحص بتتبع الإقرار حتى المصدر دون جدول لا يفهمه إلا شخص واحد.' },
      { ul: [
        'سجل شركاء بالنسب وتواريخ التغيير، مطابق للسجل التجاري.',
        'دليل حسابات يفصل البنود التي تحتاج إلى تعديل ضريبي: المخصصات، ومصروفات الأطراف ذات العلاقة، والغرامات، والتبرعات، والمدفوعات الخارجية.',
        'سجل أصول ثابتة حسب مجموعات الاستهلاك الضريبي، إلى جانب السجل المحاسبي.',
        'دفتر للأطراف ذات العلاقة بالعقود والفواتير، جاهز لإفصاح أسعار التحويل.',
        'مذكرة خسائر تبين خسارة كل سنة والمستخدم منها والرصيد المتبقي وأي تغير في الملكية.',
        'شهادات وإقرارات الاستقطاع، مطابقة مع المدفوعات الخارجية ومستخدمة في حساب الدفعات المعجلة.'
      ] },
      { p: 'وإن كنت تعمل على {lat}Odoo{/lat} فيمكن بناء هذا الفصل في دليل الحسابات والوسوم التحليلية؛ راجع [[blog/odoo-chart-of-accounts-egypt-saudi/|دليل الحسابات في {lat}Odoo{/lat} لمصر والسعودية]].' },
      { quote: 'نسبة الـ20% هي الجزء السهل. أما تقسيم الملكية ومذكرة الخسائر والدفعات المعجلة فهي حيث تخسر الشركة المملوكة لأجانب أموالها.' },
      { p: 'لا تُعد {lat}MFT{/lat} الدفاتر ولا توقّع الإقرارات بصفتها مكتب محاسبة مرخصًا في السعودية. يجري [[services/tax-solutions/|فريق الحلول الضريبية لدينا]] مراجعات جاهزية للحساب الضريبي وتقسيم الملكية والدفاتر المؤيدة للمنشآت في السعودية، ويهيئ {lat}Odoo{/lat} لتكون التعديلات قابلة للتتبع، ويعمل إلى جانب مستشارك المرخص حين يلزم تقديم أو رأي.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية لحالة بعينها. الأسعار والحدود والإجراءات يحددها نظام ضريبة الدخل ولائحته التنفيذية وقد تتغير؛ فتحقق منها في الإصدارات الحالية للهيئة أو مع مستشار مرخص.' }
    ],
    faq: [
      { q: 'كم نسبة ضريبة الدخل على الشركات الأجنبية في السعودية؟', a: 'السعر العام {lat}20%{/lat} من الربح الخاضع للضريبة، ويُطبق على الحصة المملوكة لغير السعوديين وغير الخليجيين، وعلى ربح المنشأة الدائمة لغير المقيم. ولإنتاج الزيت والمواد الهيدروكربونية أسعار أعلى بقواعد مستقلة.' },
      { q: 'هل تدفع الشركة المملوكة بالكامل لأجانب الزكاة؟', a: 'لا في الغالب. فالشركة المقيمة المملوكة بالكامل لشركاء غير سعوديين وغير خليجيين تدفع ضريبة الدخل على كامل ربحها الخاضع للضريبة. والزكاة تخص الحصة المملوكة لسعوديين وخليجيين، فافحص سلسلة الملكية بما فيها الملكية غير المباشرة.' },
      { q: 'متى تستحق الدفعات المعجلة لضريبة الدخل؟', a: 'وفق ما نشرته {lat}KPMG{/lat} تستحق ثلاث دفعات بنهاية الشهر السادس والتاسع والثاني عشر من السنة المالية، كل منها {lat}25%{/lat} من التزام السنة السابقة بعد خصم الضريبة المستقطعة خلال السنة، ولا تجب إذا قلت الدفعة عن {lat}500,000{/lat} ريال.' },
      { q: 'إلى متى يمكن ترحيل الخسائر الضريبية في السعودية؟', a: 'دون حد زمني، لكن الحسم في أي سنة محدود بـ{lat}25%{/lat} من الربح الخاضع للضريبة لتلك السنة، وقد يمنع تغيّر الملكية أو السيطرة بنسبة {lat}50%{/lat} فأكثر استخدام الخسائر السابقة للتغيير.' },
      { q: 'هل تقدم الشركة المختلطة إقرار ضريبة الدخل منفصلًا عن إقرار الزكاة؟', a: 'لا. تقدم الشركة المختلطة إقرارًا واحدًا عبر بوابة الهيئة يشمل الزكاة على الحصة السعودية والخليجية وضريبة الدخل على الحصة الأجنبية، ويستحق خلال {lat}120{/lat} يومًا من نهاية السنة.' }
    ],
    sources: [
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، السعودية: الضرائب على دخل الشركات', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/taxes-on-corporate-income' },
      { label: '{lat}KPMG{/lat}، {lat}Doing business in Saudi Arabia{/lat} (أبريل {lat}2026{/lat})', url: 'https://assets.kpmg.com/content/dam/kpmgsites/sa/pdf/2026/doing-business-in-sa-26.pdf.coredownload.pdf' },
      { label: '{lat}KPMG{/lat}، {lat}Doing business in Saudi Arabia{/lat} (سبتمبر {lat}2024{/lat}): الدفعات المعجلة', url: 'https://assets.kpmg.com/content/dam/kpmg/sa/pdf/2024/09/doing-business-guide-2024.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل المبسط لضريبة الدخل', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Simplified-Guideline-for-Income-Tax.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، سؤال شائع: تغيّر الملكية والخسائر المرحّلة في الشركة المختلطة', url: 'https://zatca.gov.sa/en/HelpCenter/FAQs/Pages/FAQ_173.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات الزكوية والضريبية', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: '{lat}EY{/lat}، طرح مشروعي نظام ضريبة الدخل الجديد ونظام إجراءات الزكاة والضريبة لاستطلاع المرئيات', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-issues-drafts-of-new-income-tax-law-and-zakat-and-t' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: مبادرة إلغاء الغرامات، ديسمبر {lat}2026{/lat}', url: 'https://zatca.gov.sa/ar/MediaCenter/News/Pages/Cancellation-of-fines-Dec-2026.aspx' }
    ]
  }
};
