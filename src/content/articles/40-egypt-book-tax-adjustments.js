// 40. From accounting profit to taxable profit in Egypt: the book-tax adjustments under Income Tax Law 91 of 2005 (as of 8 Dec 2026)
module.exports = {
  en: {
    slug: 'egypt-book-tax-adjustments',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a trial balance with a column of adjusting entries beside it, with the adjustments column highlighted in cyan.' },
    date: '2026-08-08',
    updated: '2026-12-08',
    title: 'From accounting profit to taxable profit in Egypt: the tax adjustments inspectors check',
    metaTitle: 'Egypt Book-Tax Adjustments: Accounting to Taxable',
    dek: 'Accounting profit is where the corporate tax computation starts, not where it ends. The common adjustments under Income Tax Law 91 of 2005, with article references, a worked hypothetical bridge and the evidence each line needs.',
    description: 'Book-tax adjustments in Egypt: tax depreciation, provisions, fines, donations cap, bad debts, interest limits, e-invoice rule and a worked reconciliation.',
    keywords: [
      'book tax adjustments Egypt',
      'accounting profit to taxable profit Egypt',
      'non-deductible expenses Egypt income tax',
      'Egypt tax depreciation rates Article 25',
      'Egypt donations deduction limit 10%',
      'Egypt corporate tax computation'
    ],
    about: ['Income Tax Law No. 91 of 2005', 'Law No. 151 of 2026 amending the Income Tax Law', 'Egyptian Tax Authority (ETA)', 'Corporate income tax in Egypt', 'Tax depreciation (Egypt)'],
    answer: 'Taxable profit in Egypt starts from accounting profit and is adjusted under Income Tax Law No. 91 of 2005: accounting depreciation is replaced by tax depreciation (Article 25), provisions and reserves are added back (Article 24), fines for intentional offences and income tax itself are disallowed, donations are capped, bad debts and interest follow their own rules, and costs without an accepted e-invoice are not deductible.',
    takeaways: [
      'Replace accounting depreciation with tax depreciation under Article 25: 5% a year for buildings, 50% for computers and software, 25% for most other assets, according to published translations of the law.',
      'Reserves and provisions of every kind are not deductible under Article 24; they become deductible only when the loss is actually incurred and meets the law’s conditions.',
      'Donations to qualifying Egyptian charities and similar bodies are deductible up to 10% of annual net profit under Article 23; donations to the government are treated separately.',
      'Law No. 151 of 2026 shortened the bad-debt recovery period to 12 months and, according to PwC, set a general 2:1 debt-to-equity ratio for interest deductibility.',
      'Since Law No. 30 of 2023, costs need an accepted e-invoice (and an e-receipt where required) to be deductible.',
      'Every adjustment should have a schedule that ties to the ledger: that schedule is the first thing a tax inspector asks for.'
    ],
    body: [
      { p: 'Every Egyptian corporate tax return contains a bridge from the profit in the financial statements to the profit that is taxed. Most inspection findings sit on that bridge: an adjustment that was missed, a provision that was deducted, a donation above the limit, or an expense without an accepted e-invoice. This guide lists the common adjustments under Income Tax Law No. 91 of 2005, with the article references we could verify, a worked hypothetical bridge and the evidence each line needs, as of 8 December 2026.' },
      { p: 'A book-tax adjustment is an amount added to or deducted from accounting profit to reach taxable profit, because the tax law treats an item differently from the accounting standards. Some differences are permanent (a fine that is never deductible); others are timing differences (depreciation that is deducted faster for tax than in the books) and give rise to deferred tax in the financial statements.' },
      { h2: 'Why does taxable profit differ from accounting profit in Egypt?' },
      { p: 'Taxable profit differs because the Egyptian Accounting Standards aim to present performance fairly, while the Income Tax Law sets its own rules for what is deductible and when. Article 23 of the law lists deductible costs, including interest on loans used in the activity, depreciation under Article 25, and taxes and fees other than the income tax itself. Article 24 lists costs that are not deductible. The corporate rate applied to the result is 22.5%, according to Deloitte’s Egypt highlights for 2026.' },
      { h2: 'What are the most common tax adjustments in Egypt?' },
      { p: 'The table lists the adjustments that appear in most Egyptian corporate computations. Article references follow published translations of Law No. 91 of 2005 and professional summaries; the law has been amended many times, most recently by Law No. 151 of 2026, so confirm each against the current consolidated text.' },
      { table: {
        caption: 'Common book-tax adjustments in Egypt (as of 8 December 2026; confirm against the current text)',
        head: ['Item', 'Tax rule', 'Article', 'Typical adjustment'],
        rows: [
          ['Depreciation', 'Tax depreciation replaces accounting depreciation', 'Article 25', 'Add back book depreciation; deduct tax depreciation'],
          ['Provisions and reserves', 'Not deductible of any kind', 'Article 24', 'Add back charges; deduct when the loss is actually incurred and qualifies'],
          ['Fines and penalties', 'Fines for intentional offences not deductible', 'Article 24', 'Add back'],
          ['Income tax', 'Income tax under the law is not deductible', 'Articles 23 and 24', 'Add back current tax expense booked in profit or loss'],
          ['Donations', 'Qualifying charities capped at 10% of annual net profit', 'Article 23 (paragraphs 7 and 8)', 'Add back the excess and any non-qualifying donations'],
          ['Bad debts', 'Deductible when the law’s conditions are met; recovery period now 12 months', 'Article 28, as amended by Law No. 151 of 2026', 'Add back write-offs that do not meet the conditions'],
          ['Interest', 'Debt-to-equity limit; PwC reports a general 2:1 ratio after Law No. 151 of 2026', 'Article 52', 'Add back interest on debt above the ratio'],
          ['Costs without accepted e-invoice', 'Not deductible since Law No. 30 of 2023', 'Income tax amendments of Law No. 30 of 2023', 'Add back'],
          ['Comprehensive health insurance contribution (0.25% of revenue)', 'Deductible cost under Law No. 155 of 2026', 'Law No. 155 of 2026', 'No add-back from 3 August 2026; confirm treatment for earlier months']
        ]
      } },
      { h2: 'How is tax depreciation calculated in Egypt?' },
      { p: 'Tax depreciation is calculated under Article 25 and generally differs from the depreciation in the books. Published translations of the law give 5% a year of cost for buildings and similar structures, and 50% for computers, information systems, software and data storage equipment, with 25% for other business assets on the depreciation basis. Article 27 has provided an additional deduction for machinery and equipment used in production; it has been amended over time, so confirm whether and how it applies to assets acquired in 2026.' },
      { ul: [
        'Keep a tax fixed asset register separate from the accounting register: different rates, different bases and possibly different disposal treatment.',
        'Reconcile the two registers to the general ledger at year end, asset class by asset class.',
        'Record the timing difference in deferred tax so the financial statements and the return tell the same story.'
      ] },
      { p: 'The accounting side of fixed assets, including componentisation and useful lives, is a separate exercise; Odoo can hold both depreciation books if configured from the start.' },
      { h2: 'Are provisions deductible for tax in Egypt?' },
      { p: 'No. Article 24 makes reserves and provisions of every kind non-deductible, as NPI Egypt and other summaries of the law report. A provision for doubtful debts, inventory obsolescence, litigation or end-of-service is added back when charged. The related cost becomes deductible only when the loss actually happens and meets the law’s conditions, for example a bad debt written off under Article 28.' },
      { p: 'Keep a provisions roll-forward (opening balance, charge, use, release, closing balance) by type. The add-back is the charge; the deduction is the qualifying use. A release of a provision that was added back when charged is deducted in the computation so the same amount is not taxed twice.' },
      { h2: 'What are the limits on donations and bad debts?' },
      { p: 'Donations to registered Egyptian charities, educational institutions, hospitals under government supervision and scientific research bodies are deductible up to 10% of the taxpayer’s annual net profit, according to NPI Egypt and PwC, under Article 23 (paragraphs 7 and 8, as Andersen describes them). Donations to the government and local administration units are treated under a separate paragraph. Keep the receipt and the recipient’s registration for each donation, because an undocumented donation is usually disallowed in full.' },
      { p: 'Bad debts are deductible when the conditions of Article 28 are met. Law No. 151 of 2026 shortened the legal recovery period required before deduction from 18 to 12 months from maturity, according to EY and PwC, and Egyptian press reports describe a lighter procedure for small debts of up to EGP 10,000 each under conditions; confirm those conditions in the law before relying on them.' },
      { h2: 'How does the e-invoice rule affect deductible expenses?' },
      { p: 'Since the income tax amendments of Law No. 30 of 2023, a cost generally needs an accepted e-invoice, and from January 2025 an e-receipt where the supplier is required to issue one, to be deductible. In practice this is now one of the largest adjustments for companies that buy from small suppliers. Run a year-end report of expenses without a matching accepted e-document and decide, line by line, whether to obtain the document or add the cost back. Common causes are listed in [[blog/egypt-eta-einvoicing-odoo-mistakes/|common ETA e-invoicing mistakes in Odoo]].' },
      { h2: 'Worked example (hypothetical): from accounting profit to taxable profit' },
      { p: 'The following bridge is a hypothetical illustration with round numbers, not a client case. It assumes a company whose donation limit, computed on its annual net profit under the law, works out at EGP 500,000; your adviser should confirm how the base is computed for your company.' },
      { table: {
        caption: 'Hypothetical book-tax bridge (EGP)',
        head: ['Line', 'Amount', 'Note'],
        rows: [
          ['Accounting profit before tax', '5,000,000', 'Per audited financial statements'],
          ['Add: accounting depreciation', '1,200,000', 'From the accounting register'],
          ['Less: tax depreciation (Article 25)', '(1,500,000)', 'From the tax register'],
          ['Add: provisions charged (Article 24)', '400,000', 'Doubtful debts and obsolescence'],
          ['Add: fines for intentional offences', '50,000', 'Non-deductible'],
          ['Add: donations above the limit', '200,000', 'EGP 700,000 donated, assumed limit EGP 500,000'],
          ['Add: costs without accepted e-invoice', '80,000', 'From the year-end exception report'],
          ['Add: bad debts not meeting Article 28', '200,000', 'Written off in the books, conditions not met'],
          ['Taxable profit', '5,630,000', 'Before any loss carried forward'],
          ['Corporate tax at 22.5%', '1,266,750', 'Before advance payments and withholding credits']
        ]
      } },
      { p: 'Losses can be carried forward for up to five years, according to PwC and Deloitte, and are deducted after these adjustments. Advance payments and amounts withheld under the withholding system are then credited against the tax.' },
      { h2: 'What evidence should support each adjustment?' },
      { p: 'Each line of the bridge should have its own schedule that ties to the trial balance. An inspector will usually ask for the schedule before the documents. The minimum file:' },
      { ol: [
        'Trial balance and audited financial statements, with the profit before tax that starts the bridge.',
        'Accounting and tax fixed asset registers, reconciled to the ledger.',
        'Provisions roll-forward by type, with the movements that were added back or deducted.',
        'Donations list with receipts and each recipient’s registration.',
        'Bad debt file per customer: maturity date, recovery steps and dates.',
        'Interest computation against the debt-to-equity ratio.',
        'E-invoice exception report and the decision on each line.'
      ] },
      { p: 'This file is also the core of the inspection defence in [[blog/egypt-tax-inspection-readiness/|our tax inspection readiness guide]], and it feeds directly into [[blog/egypt-corporate-tax-return-2026/|preparing the 2026 corporate tax return]]. The year-end entries that create many of these differences are in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]]. If a disputed adjustment later reaches an assessment, the route is set out in [[blog/egypt-tax-disputes-objection-appeal/|tax disputes and appeals in Egypt]].' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] prepares the book-tax bridge and its schedules from the ledger, and our [[services/odoo-erp/|Odoo team]] configures separate tax depreciation, provisions tracking and e-invoice matching so the schedules come out of the system. This guide is general information as of 8 December 2026, not legal or tax advice for a specific case; confirm each rule against the current consolidated law and ETA instructions with your adviser.' }
    ],
    faq: [
      { q: 'Are provisions deductible for corporate tax in Egypt?', a: 'No. Article 24 of Income Tax Law No. 91 of 2005 makes reserves and provisions of every kind non-deductible. The cost becomes deductible only when the loss is actually incurred and meets the law’s conditions.' },
      { q: 'What is the donation limit for tax purposes in Egypt?', a: 'Donations to qualifying Egyptian charities and similar bodies are deductible up to 10% of annual net profit under Article 23, according to NPI Egypt and PwC. Donations to the government are treated separately. Keep receipts and recipient registrations.' },
      { q: 'What are the tax depreciation rates in Egypt?', a: 'Under Article 25, published translations give 5% a year for buildings, 50% for computers and software, and 25% for most other business assets. Confirm the current text and any additional allowance under Article 27 for production machinery.' },
      { q: 'Did Law 151 of 2026 change interest deductibility?', a: 'According to PwC, Law No. 151 of 2026 introduced a general 2:1 debt-to-equity ratio for interest deductibility, with a higher ratio for certain national infrastructure projects. Confirm the effective date for your financial year.' },
      { q: 'Can I deduct an expense without an e-invoice in Egypt?', a: 'Generally no. Since the amendments of Law No. 30 of 2023, costs need an accepted e-invoice, and an e-receipt where required, to be deductible.' }
    ],
    sources: [
      { label: 'Income Tax Law No. 91 of 2005, English translation (Andersen in Egypt, PDF)', url: 'https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-91-of-2005.pdf' },
      { label: 'NPI Egypt, “Deductible and non-deductible expenses under Egypt’s Income Tax Law”', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: corporate deductions (Law No. 151 of 2026 and the debt-to-equity ratio)', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: 'Andersen in Egypt, cash and in-kind donations under Article 23 of the Income Tax Law', url: 'https://eg.andersen.com/cash-and-in-kind-donations/' },
      { label: 'Deloitte, Egypt Highlights 2026 (PDF)', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: 'PwC Middle East, “Egypt’s Second Tax Facilitation Package: Laws Nos. 148 to 155 of 2026”', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: 'EY Global Tax News, “Egypt announces second tax facilitation package” (2026)', url: 'https://taxnews.ey.com/news/2026-1750-egypt-announces-second-tax-facilitation-package' }
    ]
  },
  ar: {
    slug: 'egypt-book-tax-adjustments',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ميزان مراجعة بجانبه عمود لقيود التسوية، مع إبراز عمود التسويات باللون السماوي.' },
    date: '2026-08-08',
    updated: '2026-12-08',
    title: 'التسويات الضريبية في مصر: من الربح المحاسبي إلى الوعاء الضريبي وما يراجعه الفاحص',
    metaTitle: 'التسويات الضريبية: من الربح المحاسبي إلى الوعاء',
    dek: 'الربح المحاسبي نقطة بداية حساب ضريبة الشركات لا نهايته. أهم التسويات وفق قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}، بأرقام المواد، ومثال افتراضي محسوب، والمستندات التي يحتاجها كل بند.',
    description: 'التسويات الضريبية في مصر: الإهلاك الضريبي، والمخصصات، والغرامات، وحد التبرعات، والديون المعدومة، وحدود الفوائد، وشرط الفاتورة الإلكترونية، ومثال تسوية محسوب.',
    keywords: [
      'التسويات الضريبية',
      'من الربح المحاسبي إلى الربح الضريبي',
      'المصروفات غير واجبة الخصم',
      'نسب الإهلاك الضريبي المادة 25',
      'حد التبرعات 10% صافي الربح',
      'حساب ضريبة الأشخاص الاعتبارية'
    ],
    about: ['قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}', 'القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} بتعديل قانون الضريبة على الدخل', 'مصلحة الضرائب المصرية {lat}(ETA){/lat}', 'ضريبة الأشخاص الاعتبارية في مصر', 'الإهلاك الضريبي'],
    answer: 'يبدأ الربح الخاضع للضريبة في مصر من الربح المحاسبي ثم يُسوّى وفق قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}: يحل الإهلاك الضريبي محل المحاسبي (المادة {lat}25{/lat})، وتُرد المخصصات والاحتياطيات (المادة {lat}24{/lat})، ولا تُخصم غرامات الجرائم العمدية ولا ضريبة الدخل نفسها، وللتبرعات حد أقصى، وللديون المعدومة والفوائد قواعدها، ولا تُخصم التكاليف التي بلا فاتورة إلكترونية مقبولة.',
    takeaways: [
      'استبدل بالإهلاك المحاسبي الإهلاكَ الضريبي وفق المادة {lat}25{/lat}: {lat}5%{/lat} سنويًا للمباني، و{lat}50%{/lat} للحاسبات والبرامج، و{lat}25%{/lat} لمعظم الأصول الأخرى، وفق الترجمات المنشورة للقانون.',
      'الاحتياطيات والمخصصات بأنواعها غير واجبة الخصم وفق المادة {lat}24{/lat}، ولا تُخصم إلا حين تتحقق الخسارة فعلًا وتستوفي شروط القانون.',
      'التبرعات للجمعيات والمؤسسات الأهلية المصرية وما في حكمها تُخصم بما لا يجاوز {lat}10%{/lat} من صافي الربح السنوي وفق المادة {lat}23{/lat}، ولتبرعات الحكومة حكم مستقل.',
      'خفّض القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} مدة إجراءات تحصيل الدين المعدوم إلى {lat}12{/lat} شهرًا، ووضع وفق {lat}PwC{/lat} نسبة عامة للقروض إلى حقوق الملكية قدرها {lat}2{/lat} إلى {lat}1{/lat} لخصم الفوائد.',
      'منذ القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat} يلزم لخصم التكلفة فاتورة إلكترونية مقبولة (وإيصال إلكتروني حيث يلزم).',
      'لكل تسوية كشف تحليلي يطابق دفتر الأستاذ: وهذا الكشف أول ما يطلبه الفاحص الضريبي.'
    ],
    body: [
      { p: 'يتضمن كل إقرار لضريبة الشركات في مصر جسرًا من الربح الوارد في القوائم المالية إلى الربح الخاضع للضريبة. ومعظم ملاحظات الفحص تقع على هذا الجسر: تسوية فاتت، أو مخصص خُصم، أو تبرع تجاوز الحد، أو مصروف بلا فاتورة إلكترونية مقبولة. يعرض هذا الدليل أهم التسويات وفق قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}، بأرقام المواد التي تحققنا منها، ومثالًا افتراضيًا محسوبًا، والمستندات التي يحتاجها كل بند، وذلك حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'التسوية الضريبية مبلغ يُضاف إلى الربح المحاسبي أو يُخصم منه للوصول إلى الربح الخاضع للضريبة، لأن القانون الضريبي يعامل البند معاملة مختلفة عن معايير المحاسبة. وبعض الفروق دائم (غرامة لا تُخصم أبدًا)، وبعضها فروق توقيت (إهلاك يُخصم ضريبيًا أسرع منه في الدفاتر) ينشأ عنها ضريبة مؤجلة في القوائم المالية.' },
      { h2: 'لماذا يختلف الربح الضريبي عن الربح المحاسبي في مصر؟' },
      { p: 'يختلف لأن معايير المحاسبة المصرية تهدف إلى عرض الأداء بعدالة، بينما يضع قانون الضريبة على الدخل قواعده الخاصة لما يُخصم ومتى. فالمادة {lat}23{/lat} من القانون تعدد التكاليف واجبة الخصم، ومنها العوائد على القروض المستخدمة في النشاط، والإهلاك وفق المادة {lat}25{/lat}، والضرائب والرسوم عدا ضريبة الدخل نفسها. وتعدد المادة {lat}24{/lat} التكاليف غير واجبة الخصم. والسعر المطبق على النتيجة {lat}22.5%{/lat}، وفق ملخص {lat}Deloitte{/lat} لمصر لعام {lat}2026{/lat}.' },
      { h2: 'ما أكثر التسويات الضريبية شيوعًا في مصر؟' },
      { p: 'يعرض الجدول التسويات التي تظهر في معظم حسابات ضريبة الشركات في مصر. وأرقام المواد مأخوذة من الترجمات المنشورة للقانون رقم {lat}91{/lat} لسنة {lat}2005{/lat} والشروح المهنية؛ وقد عُدّل القانون مرات كثيرة آخرها بالقانون رقم {lat}151{/lat} لسنة {lat}2026{/lat}، فراجع كل بند على النص المجمع الساري.' },
      { table: {
        caption: 'أهم التسويات الضريبية في مصر (حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ راجعها على النص الساري)',
        head: ['البند', 'القاعدة الضريبية', 'المادة', 'التسوية المعتادة'],
        rows: [
          ['الإهلاك', 'الإهلاك الضريبي يحل محل المحاسبي', 'المادة {lat}25{/lat}', 'رد الإهلاك الدفتري وخصم الإهلاك الضريبي'],
          ['المخصصات والاحتياطيات', 'غير واجبة الخصم بأنواعها', 'المادة {lat}24{/lat}', 'رد المكوَّن، والخصم عند تحقق الخسارة واستيفاء الشروط'],
          ['الغرامات والعقوبات', 'غرامات الجرائم العمدية غير واجبة الخصم', 'المادة {lat}24{/lat}', 'رد'],
          ['ضريبة الدخل', 'ضريبة الدخل المستحقة وفق القانون لا تُخصم', 'المادتان {lat}23{/lat} و{lat}24{/lat}', 'رد مصروف الضريبة الجارية المحمّل على الأرباح والخسائر'],
          ['التبرعات', 'للجهات المؤهلة بحد {lat}10%{/lat} من صافي الربح السنوي', 'المادة {lat}23{/lat} (البندان {lat}7{/lat} و{lat}8{/lat})', 'رد الزيادة وأي تبرعات لجهات غير مؤهلة'],
          ['الديون المعدومة', 'تُخصم باستيفاء شروط القانون، ومدة التحصيل الآن {lat}12{/lat} شهرًا', 'المادة {lat}28{/lat} بعد تعديلها بالقانون رقم {lat}151{/lat} لسنة {lat}2026{/lat}', 'رد الإعدامات غير المستوفية للشروط'],
          ['الفوائد', 'حد لنسبة القروض إلى حقوق الملكية؛ تذكر {lat}PwC{/lat} نسبة عامة {lat}2{/lat} إلى {lat}1{/lat} بعد القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat}', 'المادة {lat}52{/lat}', 'رد فوائد القروض الزائدة على النسبة'],
          ['تكاليف بلا فاتورة إلكترونية مقبولة', 'غير واجبة الخصم منذ القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat}', 'تعديلات القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat}', 'رد'],
          ['مساهمة التأمين الصحي الشامل ({lat}0.25%{/lat} من الإيرادات)', 'تكلفة واجبة الخصم وفق القانون رقم {lat}155{/lat} لسنة {lat}2026{/lat}', 'القانون رقم {lat}155{/lat} لسنة {lat}2026{/lat}', 'لا رد اعتبارًا من {lat}3{/lat} أغسطس {lat}2026{/lat}؛ تأكد من معاملة الأشهر السابقة']
        ]
      } },
      { h2: 'كيف يُحسب الإهلاك الضريبي في مصر؟' },
      { p: 'يُحسب الإهلاك الضريبي وفق المادة {lat}25{/lat}، ويختلف عادةً عن الإهلاك في الدفاتر. وتذكر الترجمات المنشورة للقانون {lat}5%{/lat} سنويًا من تكلفة المباني والمنشآت المماثلة، و{lat}50%{/lat} للحاسبات ونظم المعلومات والبرامج وأجهزة تخزين البيانات، و{lat}25%{/lat} لسائر أصول النشاط على أساس الإهلاك. وقد نصت المادة {lat}27{/lat} على خصم إضافي للآلات والمعدات المستخدمة في الإنتاج، وعُدّلت عبر الوقت، فتأكد من انطباقها وطريقته على الأصول المقتناة في {lat}2026{/lat}.' },
      { ul: [
        'أمسك سجل أصول ضريبيًا منفصلًا عن السجل المحاسبي: نسب مختلفة، وأساس مختلف، وربما معاملة استبعاد مختلفة.',
        'طابق السجلين مع دفتر الأستاذ في نهاية السنة، مجموعةً مجموعة.',
        'سجّل فرق التوقيت في الضريبة المؤجلة لتتطابق رواية القوائم المالية والإقرار.'
      ] },
      { p: 'أما الجانب المحاسبي للأصول الثابتة، ومنه تجزئة المكونات والأعمار الإنتاجية، فهو عمل مستقل؛ ويستطيع {lat}Odoo{/lat} إمساك دفتري الإهلاك معًا إذا ضُبط من البداية.' },
      { h2: 'هل المخصصات واجبة الخصم ضريبيًا في مصر؟' },
      { p: 'لا. تجعل المادة {lat}24{/lat} الاحتياطيات والمخصصات بأنواعها غير واجبة الخصم، كما تذكر {lat}NPI Egypt{/lat} وشروح أخرى للقانون. فمخصص الديون المشكوك فيها، أو تقادم المخزون، أو القضايا، أو مكافأة نهاية الخدمة يُرد عند تكوينه. ولا تُخصم التكلفة المرتبطة إلا حين تقع الخسارة فعلًا وتستوفي شروط القانون، كالدين المعدوم وفق المادة {lat}28{/lat}.' },
      { p: 'أمسك كشف حركة للمخصصات بحسب النوع (رصيد أول المدة، والمكوَّن، والمستخدم، والمردود، ورصيد آخر المدة). فالمبلغ المردود ضريبيًا هو المكوَّن، والخصم هو الاستخدام المستوفي للشروط. ويُخصم في الحساب رد المخصص الذي سبق رده عند تكوينه حتى لا يخضع المبلغ نفسه للضريبة مرتين.' },
      { h2: 'ما حدود التبرعات والديون المعدومة؟' },
      { p: 'التبرعات للجمعيات والمؤسسات الأهلية المصرية المسجلة، ودور العلم، والمستشفيات الخاضعة لإشراف الحكومة، وجهات البحث العلمي تُخصم بما لا يجاوز {lat}10%{/lat} من صافي الربح السنوي للممول، وفق {lat}NPI Egypt{/lat} و{lat}PwC{/lat}، استنادًا إلى المادة {lat}23{/lat} (البندين {lat}7{/lat} و{lat}8{/lat} كما تصفهما {lat}Andersen{/lat}). وتعالج التبرعات للحكومة ووحدات الإدارة المحلية في بند مستقل. احتفظ بالإيصال وبإثبات تسجيل الجهة لكل تبرع، لأن التبرع غير الموثق يُرفض عادةً بالكامل.' },
      { p: 'وتُخصم الديون المعدومة عند استيفاء شروط المادة {lat}28{/lat}. وقد خفّض القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} مدة إجراءات التحصيل القانونية اللازمة قبل الخصم من {lat}18{/lat} إلى {lat}12{/lat} شهرًا من تاريخ الاستحقاق، وفق {lat}EY{/lat} و{lat}PwC{/lat}، وتذكر الصحافة المصرية إجراءً أيسر للديون الصغيرة التي لا تتجاوز {lat}10{/lat} آلاف جنيه للدين الواحد بضوابط؛ تأكد من هذه الضوابط في نص القانون قبل الاعتماد عليها.' },
      { h2: 'كيف يؤثر شرط الفاتورة الإلكترونية على المصروفات واجبة الخصم؟' },
      { p: 'منذ تعديلات القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat} تحتاج التكلفة عادةً إلى فاتورة إلكترونية مقبولة، ومن يناير {lat}2025{/lat} إلى إيصال إلكتروني حيث يكون المورد ملزمًا بإصداره، لكي تُخصم. وأصبح هذا عمليًا من أكبر التسويات للشركات التي تشتري من موردين صغار. شغّل في نهاية السنة تقريرًا بالمصروفات التي لا يقابلها مستند إلكتروني مقبول، وقرر بندًا بندًا: الحصول على المستند أو رد التكلفة. وتجد الأسباب الشائعة في [[blog/egypt-eta-einvoicing-odoo-mistakes/|الأخطاء الشائعة في ربط {lat}Odoo{/lat} بمنظومة الفاتورة الإلكترونية]].' },
      { h2: 'مثال محسوب (افتراضي): من الربح المحاسبي إلى الربح الخاضع' },
      { p: 'الجسر التالي مثال افتراضي بأرقام مقربة، وليس حالة عميل. ويفترض شركة يبلغ حد التبرعات لديها، محسوبًا على صافي ربحها السنوي وفق القانون، {lat}500{/lat} ألف جنيه؛ وعلى مستشارك أن يؤكد طريقة حساب الأساس لشركتك.' },
      { table: {
        caption: 'جسر تسوية افتراضي (بالجنيه)',
        head: ['البند', 'المبلغ', 'ملاحظة'],
        rows: [
          ['الربح المحاسبي قبل الضريبة', '{lat}5,000,000{/lat}', 'وفق القوائم المالية المراجعة'],
          ['يُضاف: الإهلاك المحاسبي', '{lat}1,200,000{/lat}', 'من السجل المحاسبي'],
          ['يُخصم: الإهلاك الضريبي (المادة {lat}25{/lat})', '{lat}(1,500,000){/lat}', 'من السجل الضريبي'],
          ['يُضاف: المخصصات المكوّنة (المادة {lat}24{/lat})', '{lat}400,000{/lat}', 'ديون مشكوك فيها وتقادم مخزون'],
          ['يُضاف: غرامات جرائم عمدية', '{lat}50,000{/lat}', 'غير واجبة الخصم'],
          ['يُضاف: التبرعات الزائدة على الحد', '{lat}200,000{/lat}', 'تبرعات {lat}700,000{/lat} جنيه، والحد المفترض {lat}500,000{/lat} جنيه'],
          ['يُضاف: تكاليف بلا فاتورة إلكترونية مقبولة', '{lat}80,000{/lat}', 'من تقرير الاستثناءات في نهاية السنة'],
          ['يُضاف: ديون معدومة لا تستوفي المادة {lat}28{/lat}', '{lat}200,000{/lat}', 'أُعدمت دفتريًا ولم تُستوفَ الشروط'],
          ['الربح الخاضع للضريبة', '{lat}5,630,000{/lat}', 'قبل أي خسائر مرحلة'],
          ['ضريبة الشركات بسعر {lat}22.5%{/lat}', '{lat}1,266,750{/lat}', 'قبل الدفعات المقدمة وأرصدة الخصم تحت حساب الضريبة']
        ]
      } },
      { p: 'ويجوز ترحيل الخسائر لمدة أقصاها خمس سنوات، وفق {lat}PwC{/lat} و{lat}Deloitte{/lat}، وتُخصم بعد هذه التسويات. ثم تُستنزل الدفعات المقدمة والمبالغ المخصومة وفق نظام الخصم تحت حساب الضريبة من الضريبة المستحقة.' },
      { h2: 'ما المستندات التي تؤيد كل تسوية؟' },
      { p: 'لكل سطر في الجسر كشف خاص يطابق ميزان المراجعة. والفاحص يطلب الكشف عادةً قبل المستندات. والحد الأدنى للملف:' },
      { ol: [
        'ميزان المراجعة والقوائم المالية المراجعة، مع الربح قبل الضريبة الذي يبدأ منه الجسر.',
        'سجلا الأصول المحاسبي والضريبي، مطابقين لدفتر الأستاذ.',
        'كشف حركة المخصصات بحسب النوع، مع الحركات المردودة أو المخصومة.',
        'قائمة التبرعات بالإيصالات وإثبات تسجيل كل جهة.',
        'ملف لكل دين معدوم: تاريخ الاستحقاق، وإجراءات التحصيل وتواريخها.',
        'حساب الفوائد مقابل نسبة القروض إلى حقوق الملكية.',
        'تقرير استثناءات الفاتورة الإلكترونية والقرار في كل بند.'
      ] },
      { p: 'وهذا الملف هو كذلك جوهر الدفاع في الفحص الوارد في [[blog/egypt-tax-inspection-readiness/|دليل الاستعداد للفحص الضريبي]]، ويغذي مباشرةً [[blog/egypt-corporate-tax-return-2026/|إعداد إقرار ضريبة الشركات عن {lat}2026{/lat}]]. وقيود نهاية السنة التي تنشئ كثيرًا من هذه الفروق في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]]. وإذا وصلت تسوية متنازع عليها إلى نموذج ربط، فالمسار مشروح في [[blog/egypt-tax-disputes-objection-appeal/|الطعن الضريبي في مصر]].' },
      { p: 'يعدّ [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] جسر التسوية وكشوفه من دفتر الأستاذ، ويضبط [[services/odoo-erp/|فريق {lat}Odoo{/lat} لدينا]] الإهلاك الضريبي المنفصل وتتبع المخصصات ومطابقة الفواتير الإلكترونية لتخرج الكشوف من النظام. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة قانونية أو ضريبية لحالة بعينها؛ فراجع كل قاعدة على النص المجمع الساري وتعليمات المصلحة مع مستشارك.' }
    ],
    faq: [
      { q: 'هل المخصصات واجبة الخصم من ضريبة الشركات في مصر؟', a: 'لا. تجعل المادة {lat}24{/lat} من قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat} الاحتياطيات والمخصصات بأنواعها غير واجبة الخصم. وتُخصم التكلفة فقط حين تقع الخسارة فعلًا وتستوفي شروط القانون.' },
      { q: 'ما حد التبرعات الضريبي في مصر؟', a: 'تُخصم التبرعات للجمعيات والمؤسسات الأهلية المصرية المؤهلة وما في حكمها بما لا يجاوز {lat}10%{/lat} من صافي الربح السنوي وفق المادة {lat}23{/lat}، كما تذكر {lat}NPI Egypt{/lat} و{lat}PwC{/lat}. ولتبرعات الحكومة حكم مستقل. احتفظ بالإيصالات وإثبات تسجيل الجهات.' },
      { q: 'ما نسب الإهلاك الضريبي في مصر؟', a: 'وفق المادة {lat}25{/lat} تذكر الترجمات المنشورة {lat}5%{/lat} سنويًا للمباني، و{lat}50%{/lat} للحاسبات والبرامج، و{lat}25%{/lat} لمعظم أصول النشاط الأخرى. تأكد من النص الساري ومن أي خصم إضافي للآلات الإنتاجية وفق المادة {lat}27{/lat}.' },
      { q: 'هل غيّر القانون {lat}151{/lat} لسنة {lat}2026{/lat} قواعد خصم الفوائد؟', a: 'وفق {lat}PwC{/lat}، أدخل القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} نسبة عامة للقروض إلى حقوق الملكية قدرها {lat}2{/lat} إلى {lat}1{/lat} لخصم الفوائد، مع نسبة أعلى لبعض مشروعات البنية التحتية القومية. تأكد من تاريخ السريان لسنتك المالية.' },
      { q: 'هل يمكن خصم مصروف بلا فاتورة إلكترونية في مصر؟', a: 'لا في الغالب. منذ تعديلات القانون رقم {lat}30{/lat} لسنة {lat}2023{/lat} يلزم لخصم التكاليف فاتورة إلكترونية مقبولة، وإيصال إلكتروني حيث يلزم.' }
    ],
    sources: [
      { label: 'قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}، ترجمة إنجليزية ({lat}Andersen{/lat} في مصر، {lat}PDF{/lat})', url: 'https://eg.andersen.com/wp-content/uploads/2025/06/Law-No.-91-of-2005.pdf' },
      { label: '{lat}NPI Egypt{/lat}، المصروفات واجبة الخصم وغير واجبة الخصم في قانون الضريبة على الدخل المصري', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الخصومات للشركات (القانون رقم {lat}151{/lat} لسنة {lat}2026{/lat} ونسبة القروض إلى حقوق الملكية)', url: 'https://taxsummaries.pwc.com/egypt/corporate/deductions' },
      { label: '{lat}Andersen{/lat} في مصر، التبرعات النقدية والعينية وفق المادة {lat}23{/lat} من قانون الضريبة على الدخل', url: 'https://eg.andersen.com/cash-and-in-kind-donations/' },
      { label: '{lat}Deloitte{/lat}، ملخص مصر الضريبي {lat}2026{/lat} ({lat}PDF{/lat})', url: 'https://www.deloitte.com/content/dam/assets-shared/docs/services/tax/2026/dttl-tax-egypthighlights-2026.pdf' },
      { label: '{lat}PwC{/lat} الشرق الأوسط، الحزمة الثانية من التسهيلات الضريبية في مصر: القوانين من {lat}148{/lat} إلى {lat}155{/lat} لسنة {lat}2026{/lat}', url: 'https://www.pwc.com/m1/en/services/tax/middle-east-tax-news-alerts/2026/egypt-second-tax-facilitation-package.html' },
      { label: '{lat}EY Global Tax News{/lat}، مصر تعلن الحزمة الثانية من التسهيلات الضريبية {lat}(2026){/lat}', url: 'https://taxnews.ey.com/news/2026-1750-egypt-announces-second-tax-facilitation-package' }
    ]
  }
};
