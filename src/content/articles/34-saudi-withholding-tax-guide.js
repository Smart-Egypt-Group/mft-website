// 34. Saudi withholding tax: who withholds, the rate table, the monthly return by the 10th, treaties and ZATCA's May 2026 guideline
module.exports = {
  en: {
    slug: 'saudi-withholding-tax-guide',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a column of warning markers, each joined by a line to a control, with the one resolved problem on the golden line marked by a cyan check.' },
    date: '2026-06-11',
    updated: '2026-12-08',
    title: 'Saudi withholding tax: rates, the monthly return and tax treaties',
    metaTitle: 'Saudi Withholding Tax Guide: Rates, Return, Treaties',
    dek: 'Every payment a Saudi business makes to a non-resident for a service, a royalty, rent or a dividend can carry withholding tax. The rate depends on the type of payment, the return is monthly and due by the tenth, and a treaty can reduce the rate only if the paperwork is in place first.',
    description: 'Saudi withholding tax: who must withhold, the rate table (5%, 15%, 20%), the monthly return by the 10th, penalties, tax treaties and ZATCA’s May 2026 guideline.',
    keywords: [
      'Saudi withholding tax',
      'withholding tax rates Saudi Arabia',
      'WHT return deadline 10th ZATCA',
      'withholding tax non-resident Saudi Arabia',
      'double tax treaty withholding tax Saudi',
      'ZATCA withholding tax guideline 2026'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Income Tax Law and its Implementing Regulations (withholding tax)', 'ZATCA General Guideline for Withholding Tax (second version, May 2026)', 'Double taxation agreements of Saudi Arabia'],
    answer: 'A Saudi resident or a permanent establishment that pays a non-resident from a source in the Kingdom must withhold tax at the rate for that payment type: generally 5% for rent, technical and consulting services, dividends, interest and international freight, 15% for royalties and other payments, and 20% for management fees. The tax is paid and the return filed by the 10th of the following month.',
    takeaways: [
      'The payer withholds: a resident company or a permanent establishment paying a non-resident for income sourced in Saudi Arabia.',
      'Rates under ZATCA’s published table: 20% management fees; 15% royalties and other payments; 5% rent, technical and consulting services, dividends, loan charges, insurance premiums, international air tickets and freight, and international telecommunication services.',
      'Technical and consulting services have been taxed at 5% whether paid to a related or unrelated party since a 2023 amendment, as reported by PwC and DLA Piper.',
      'The monthly return and payment are due within the first ten days of the following month; ZATCA states a late payment penalty of 1% of the unpaid tax for every 30 days.',
      'A tax treaty can reduce the rate, but only with the documents ZATCA requires, starting with the beneficiary’s tax residency certificate.',
      'ZATCA published a second version of its General Guideline for Withholding Tax in May 2026; its updated explanations apply to transactions after the publication date.'
    ],
    body: [
      { p: 'Withholding tax is the Saudi tax that finance teams most often discover late. A software subscription paid to a foreign vendor, a consultant abroad, a dividend to a foreign shareholder, a loan from a parent company: each can carry withholding tax that the Saudi payer must deduct, report and pay, even if the invoice does not mention it. If the payer does not withhold, it generally remains liable for the tax. This guide sets out who must withhold, the rate table, the monthly return, penalties and treaties, and what changed with ZATCA’s May 2026 guideline, as of 8 December 2026.' },
      { h2: 'Who must withhold tax in Saudi Arabia?' },
      { p: 'Withholding tax is a tax deducted at source by the payer from amounts paid to a non-resident for income from a source in the Kingdom. The obligation sits with the payer: a resident person (including companies subject to zakat only) or a permanent establishment in the Kingdom of a non-resident, as described in ZATCA’s withholding tax guidance and KPMG’s summary. The payer withholds, pays the tax to ZATCA, files the monthly return and keeps the evidence.' },
      { p: 'Three practical consequences follow:' },
      { ul: [
        'Withholding is due when the amount is paid (or credited), so the trigger is in accounts payable and treasury, not in the tax department.',
        'A zakat-only Saudi company is still a withholding agent; paying zakat rather than income tax does not remove the obligation.',
        'If tax was not withheld, ZATCA can collect it from the payer with penalties, and grossing up after the fact increases the cost.'
      ] },
      { h2: 'What are the withholding tax rates?' },
      { p: 'Rates depend on the type of payment. The table follows ZATCA’s published withholding tax rate table (in its circular on WHT under double taxation agreements and its guidelines), with the 2023 amendment for technical services as reported by PwC and DLA Piper.' },
      { table: {
        caption: 'Saudi withholding tax rates on payments to non-residents (as published by ZATCA, as of 8 December 2026)',
        head: ['Type of payment', 'Rate', 'Practical note'],
        rows: [
          ['Management fees', '20%', 'Look at the substance, not the invoice title; recharges of group management costs often fall here'],
          ['Royalties', '15%', 'Software and licence payments need classification; ask your adviser if a subscription is a royalty or a service'],
          ['Technical and consulting services', '5%', 'Applies to related and unrelated parties since the 2023 amendment'],
          ['Rent', '5%', 'Includes rent for equipment as well as property'],
          ['Dividends', '5%', 'Paid to non-resident shareholders'],
          ['Loan charges (interest)', '5%', 'Includes intra-group loans from a foreign parent'],
          ['Insurance and reinsurance premiums', '5%', 'Paid to non-resident insurers'],
          ['International air tickets, air and sea freight', '5%', 'PwC notes that freight from abroad into the Kingdom is excluded'],
          ['International telecommunication services', '5%', 'ZATCA has clarified scope; KPMG lists a higher rate where paid to a head office or affiliate'],
          ['Any other payments', '15%', 'The residual rate; most unclassified services land here']
        ]
      } },
      { p: 'Two cautions. First, some secondary tables still show 15% for related-party technical services; that was the position before the 2023 amendment, according to DLA Piper. Second, classification decides the rate, and classification is where most disputes start. Keep the contract and a short note explaining why each recurring foreign payment was classified as it was.' },
      { h2: 'When is the withholding tax return due?' },
      { p: 'The monthly withholding tax return and payment are due within the first ten days of the month following the month of payment. ZATCA’s own reminders follow this pattern, for example urging establishments to submit their forms for May 2026 by 10 June 2026. KPMG also notes that the payer files an annual withholding tax return in addition to the monthly returns.' },
      { ol: [
        'During the month: tag each payment to a non-resident with its payment type and rate when the bill is approved, not when it is paid.',
        'At payment: pay the supplier the net amount (or gross up, if the contract says the Saudi side bears the tax) and record the withholding tax payable.',
        'By the 10th of the following month: file the return on ZATCA’s portal and pay the tax.',
        'Every month: reconcile the return to the ledger, foreign payments in the bank and the withholding tax payable account.',
        'After year-end: file the annual return and keep the supporting schedule with the zakat or tax file.'
      ] },
      { p: 'Late payment carries a penalty of 1% of the unpaid tax for every 30 days of delay, according to ZATCA. The penalty types and how to stay ready for a review are covered in [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]].' },
      { h2: 'How do tax treaties reduce withholding tax?' },
      { p: 'Saudi Arabia has double taxation agreements with many countries, and a treaty can reduce or remove withholding tax on some payments, depending on the payee’s country and the type of income. ZATCA’s circular on implementing withholding tax under double taxation agreements sets the procedure. In practice, treaty relief depends on documents held before the payment, not after:' },
      { ul: [
        'A valid tax residency certificate of the beneficiary, issued by the tax authority of its country, covering the period of the payment.',
        'The treaty forms ZATCA requires, completed and signed as its circular specifies.',
        'Evidence that the payee is the beneficial owner of the income and that the payment is not attributable to a permanent establishment in the Kingdom.',
        'A check of the relevant treaty article for the rate and any conditions.'
      ] },
      { p: 'If the documents are not in place at payment, the safer route is usually to withhold at the domestic rate and claim a refund later under the procedure ZATCA sets. Read the current circular before applying a reduced rate, and keep the file for each payee updated yearly.' },
      { h2: 'What changed in ZATCA’s May 2026 guideline?' },
      { p: 'ZATCA published a second version of its General Guideline for Withholding Tax in accordance with the Income Tax Law and its Implementing Regulations in May 2026. The guideline states that the Arabic version prevails over the English one, and its amendment log states that the updated explanatory treatment applies to transactions after the date the updated version is published on ZATCA’s website. We have not reproduced its section-by-section changes here; read the amendment log in the guideline itself and review whether any of your recurring payment types are affected for payments made after publication.' },
      { quote: 'Withholding tax is decided in accounts payable. By the time it reaches the tax return, it is either right or a penalty.' },
      { h2: 'How do you set up withholding tax in Odoo?' },
      { p: 'An ERP will not decide classification for you, but it can make sure nothing is missed. In Odoo, the usual setup is:' },
      { ul: [
        'A non-resident flag (or fiscal position) on foreign vendors, so every bill from them is reviewed for withholding tax.',
        'Withholding tax records for each rate, posting to a dedicated withholding tax payable account rather than to VAT accounts.',
        'Default tax on vendor or product records for recurring payment types (for example management fees or royalties), reviewed when contracts change.',
        'A monthly report of foreign payments and withholding tax posted, used to prepare the return and to reconcile it.'
      ] },
      { p: 'Configuration steps for Saudi tax setup are in the [[blog/academy-saudi-tax-compliance/|SEG Academy guide to Saudi tax compliance]], and the review approach for automated tax checks is in [[blog/ai-tax-compliance-vat-einvoicing-review/|AI for tax compliance and e-invoicing review]]. For groups with foreign related parties, withholding tax and transfer pricing touch the same payments; see [[blog/saudi-transfer-pricing-zakat-payers-2027/|transfer pricing for zakat payers from 2027]].' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] runs withholding tax reviews for companies in Saudi Arabia: classifying recurring foreign payments, checking treaty files and reconciling returns to the ledger, alongside the licensed adviser where an opinion is needed.' },
      { p: 'This article is general information as of 8 December 2026, not legal or tax advice for a specific case. Rates, procedures and treaty conditions are set by law and ZATCA and can change; confirm them in ZATCA’s current publications or with a licensed adviser.' }
    ],
    faq: [
      { q: 'We pay a foreign software company a monthly subscription. Is withholding tax due?', a: 'Often yes, but the rate depends on classification: a royalty is taxed at 15%, a technical service at 5%, and other payments at 15%. Classification depends on what the contract grants. Document the analysis, and ask your adviser if the amounts are significant.' },
      { q: 'Does a Saudi company that pays only zakat need to withhold?', a: 'Yes. The obligation falls on resident payers making payments to non-residents from a source in the Kingdom, whether the payer pays zakat or income tax.' },
      { q: 'What happens if we forgot to withhold last year?', a: 'The payer is generally liable for the tax that should have been withheld, plus late payment penalties of 1% of the unpaid tax for every 30 days, according to ZATCA. Correct it quickly, file the missing returns and check whether the fines cancellation initiative applied to the periods concerned.' },
      { q: 'Can we apply the treaty rate without a residency certificate?', a: 'Not safely. ZATCA’s circular on withholding tax under double taxation agreements sets documentation conditions, starting with the beneficiary’s residency certificate. Without the documents, withhold at the domestic rate and claim a refund later if eligible.' },
      { q: 'Is the withholding tax return monthly or annual?', a: 'Both. The monthly return and payment are due by the 10th of the following month, and KPMG notes an annual return as well.' }
    ],
    sources: [
      { label: 'ZATCA, General Guideline for Withholding Tax in accordance with the Income Tax Law and its Implementing Regulations (second version, May 2026)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-in-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf' },
      { label: 'ZATCA, Tax Circular: WHT implementation under double taxation agreements', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Tax-Circular-WHT-Implementation-Under-Double-Taxation-Agreement.PDF' },
      { label: 'ZATCA, Simplified Guideline for Tax Withholding', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Simplified-Guideline-for-Tax-Withholding.pdf' },
      { label: 'ZATCA, news: ZATCA urges establishments subject to WHT to submit forms for May 2026', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/ZATCA-Urges-Establishments-Subject-to-WHT-to-Submit-Forms-for-May-2026.aspx' },
      { label: 'PwC, Saudi Arabia: amendments to the zakat and income tax bylaws (2023)', url: 'https://www.pwc.com/m1/en/tax/documents/2023/saudi-arabia-amendments-to-zakat-and-income-tax-by-laws.pdf' },
      { label: 'DLA Piper, Saudi Arabia approves withholding tax reduction for technical or consulting services (2023)', url: 'https://www.dlapiper.com/insights/publications/gulf-tax-insights/gulf-tax-insights---september-2023/saudi-arabia-approves-withholding-tax-reduction-for-technical-services-or-consulting-services' },
      { label: 'KPMG Saudi Arabia, Withholding tax', url: 'https://kpmg.com/sa/en/services/tax/direct-tax-and-zakat/withholding-tax.html' },
      { label: 'PwC Worldwide Tax Summaries, Saudi Arabia: withholding taxes', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/withholding-taxes' }
    ]
  },
  ar: {
    slug: 'saudi-withholding-tax-guide',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر عمودًا من علامات التنبيه، يصل كل منها خط إلى ضابط رقابي، والمشكلة التي حُلّت على الخط الذهبي مميزة بعلامة صح سماوية.' },
    date: '2026-06-11',
    updated: '2026-12-08',
    title: 'ضريبة الاستقطاع في السعودية: النسب والإقرار الشهري واتفاقيات تجنب الازدواج الضريبي',
    metaTitle: 'ضريبة الاستقطاع في السعودية: النسب والإقرار والاتفاقيات',
    dek: 'كل دفعة تسددها منشأة سعودية لغير مقيم مقابل خدمة أو إتاوة أو إيجار أو أرباح قد تخضع لضريبة الاستقطاع. والنسبة تتبع نوع الدفعة، والإقرار شهري يُقدم قبل اليوم العاشر، والاتفاقية الضريبية لا تخفض النسبة إلا إذا اكتملت مستنداتها مسبقًا.',
    description: 'ضريبة الاستقطاع في السعودية: من يستقطع، وجدول النسب ({lat}5%{/lat} و{lat}15%{/lat} و{lat}20%{/lat})، والإقرار الشهري قبل يوم {lat}10{/lat}، والغرامات، والاتفاقيات، ودليل الهيئة الصادر في مايو {lat}2026{/lat}.',
    keywords: [
      'ضريبة الاستقطاع في السعودية',
      'نسب ضريبة الاستقطاع',
      'موعد إقرار ضريبة الاستقطاع يوم 10',
      'ضريبة الاستقطاع على غير المقيمين',
      'اتفاقيات تجنب الازدواج الضريبي وضريبة الاستقطاع',
      'الدليل الإرشادي لضريبة الاستقطاع 2026'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'نظام ضريبة الدخل ولائحته التنفيذية (ضريبة الاستقطاع)', 'الدليل الإرشادي العام لضريبة الاستقطاع (الإصدار الثاني، مايو {lat}2026{/lat})', 'اتفاقيات تجنب الازدواج الضريبي للمملكة'],
    answer: 'على المقيم أو المنشأة الدائمة في المملكة إذا دفع لغير مقيم مبلغًا من مصدر في المملكة أن يستقطع الضريبة بنسبة نوع الدفعة: {lat}5%{/lat} عمومًا للإيجار والخدمات الفنية والاستشارية والأرباح الموزعة وعوائد القروض والشحن الدولي، و{lat}15%{/lat} للإتاوات والمدفوعات الأخرى، و{lat}20%{/lat} لأتعاب الإدارة. وتُسدد الضريبة ويُقدم الإقرار خلال الأيام العشرة الأولى من الشهر التالي.',
    takeaways: [
      'المستقطِع هو الدافع: الشركة المقيمة أو المنشأة الدائمة التي تدفع لغير مقيم مقابل دخل مصدره المملكة.',
      'النسب وفق جدول الهيئة المنشور: {lat}20%{/lat} لأتعاب الإدارة؛ و{lat}15%{/lat} للإتاوات والمدفوعات الأخرى؛ و{lat}5%{/lat} للإيجار والخدمات الفنية والاستشارية والأرباح الموزعة وعوائد القروض وأقساط التأمين وتذاكر الطيران والشحن الدولي وخدمات الاتصالات الدولية.',
      'تخضع الخدمات الفنية والاستشارية لنسبة {lat}5%{/lat} سواء دُفعت لطرف ذي علاقة أو لغيره منذ تعديل {lat}2023{/lat}، بحسب {lat}PwC{/lat} و{lat}DLA Piper{/lat}.',
      'يُقدم الإقرار الشهري وتُسدد الضريبة خلال الأيام العشرة الأولى من الشهر التالي، وتذكر الهيئة غرامة تأخير قدرها {lat}1%{/lat} من الضريبة غير المسددة عن كل {lat}30{/lat} يومًا.',
      'قد تخفض الاتفاقية الضريبية النسبة، لكن بالمستندات التي تطلبها الهيئة فقط، وأولها شهادة الإقامة الضريبية للمستفيد.',
      'أصدرت الهيئة الإصدار الثاني من الدليل الإرشادي العام لضريبة الاستقطاع في مايو {lat}2026{/lat}، وتسري معالجاته المحدثة على المعاملات التالية لتاريخ نشره.'
    ],
    body: [
      { p: 'ضريبة الاستقطاع هي الضريبة السعودية التي تكتشفها الإدارات المالية متأخرة في الغالب. اشتراك برنامج لمورد أجنبي، أو مستشار في الخارج، أو أرباح لمساهم أجنبي، أو قرض من الشركة الأم: لكل منها ضريبة استقطاع قد يلزم الدافع السعودي باستقطاعها والإقرار عنها وسدادها، ولو لم تذكرها الفاتورة. وإن لم يستقطعها الدافع فإنه يظل مسؤولًا عنها في الغالب. يعرض هذا الدليل من يلتزم بالاستقطاع، وجدول النسب، والإقرار الشهري، والغرامات، والاتفاقيات، وما الذي أتى به دليل الهيئة في مايو {lat}2026{/lat}، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'من يلتزم باستقطاع الضريبة في السعودية؟' },
      { p: 'ضريبة الاستقطاع ضريبة يقتطعها الدافع من المنبع من المبالغ التي يدفعها لغير مقيم مقابل دخل مصدره المملكة. والالتزام على الدافع: الشخص المقيم (ومنه الشركات الخاضعة للزكاة فقط) أو المنشأة الدائمة في المملكة لغير المقيم، كما تصفه أدلة الهيئة وملخص {lat}KPMG{/lat}. فالدافع يستقطع، ويسدد الضريبة للهيئة، ويقدم الإقرار الشهري، ويحتفظ بالأدلة.' },
      { p: 'ويترتب على ذلك ثلاث نتائج عملية:' },
      { ul: [
        'يستحق الاستقطاع عند دفع المبلغ (أو قيده لحساب المستفيد)، فنقطة البداية في الحسابات الدائنة والخزينة لا في الإدارة الضريبية.',
        'الشركة السعودية الخاضعة للزكاة فقط ملزمة بالاستقطاع كذلك؛ فسداد الزكاة بدل ضريبة الدخل لا يُسقط الالتزام.',
        'إن لم تُستقطع الضريبة فللهيئة تحصيلها من الدافع مع الغرامات، وتحمّلها لاحقًا عن المستفيد يرفع التكلفة.'
      ] },
      { h2: 'ما نسب ضريبة الاستقطاع؟' },
      { p: 'تتبع النسبة نوع الدفعة. ويستند الجدول إلى جدول نسب الاستقطاع المنشور لدى الهيئة (في تعميمها عن تطبيق الاستقطاع وفق اتفاقيات تجنب الازدواج وفي أدلتها)، مع تعديل {lat}2023{/lat} للخدمات الفنية كما نقلته {lat}PwC{/lat} و{lat}DLA Piper{/lat}.' },
      { table: {
        caption: 'نسب ضريبة الاستقطاع على المدفوعات لغير المقيمين (كما تنشرها الهيئة، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['نوع الدفعة', 'النسبة', 'ملاحظة عملية'],
        rows: [
          ['أتعاب الإدارة', '{lat}20%{/lat}', 'العبرة بالجوهر لا بعنوان الفاتورة؛ وإعادة تحميل تكاليف إدارة المجموعة كثيرًا ما تقع هنا'],
          ['الإتاوات', '{lat}15%{/lat}', 'مدفوعات البرامج والتراخيص تحتاج تصنيفًا؛ فاسأل مستشارك هل الاشتراك إتاوة أم خدمة'],
          ['الخدمات الفنية والاستشارية', '{lat}5%{/lat}', 'تسري على الأطراف ذات العلاقة وغيرها منذ تعديل {lat}2023{/lat}'],
          ['الإيجار', '{lat}5%{/lat}', 'يشمل إيجار المعدات والعقارات'],
          ['الأرباح الموزعة', '{lat}5%{/lat}', 'المدفوعة لمساهمين غير مقيمين'],
          ['عوائد القروض', '{lat}5%{/lat}', 'تشمل القروض بين شركات المجموعة من شركة أم أجنبية'],
          ['أقساط التأمين وإعادة التأمين', '{lat}5%{/lat}', 'المدفوعة لشركات تأمين غير مقيمة'],
          ['تذاكر الطيران الدولية والشحن الجوي والبحري', '{lat}5%{/lat}', 'تذكر {lat}PwC{/lat} أن الشحن من الخارج إلى المملكة مستثنى'],
          ['خدمات الاتصالات الدولية', '{lat}5%{/lat}', 'أوضحت الهيئة نطاقها؛ وتذكر {lat}KPMG{/lat} نسبة أعلى إذا دُفعت للمركز الرئيسي أو لشركة شقيقة'],
          ['أي مدفوعات أخرى', '{lat}15%{/lat}', 'النسبة العامة المتبقية؛ وتقع فيها معظم الخدمات غير المصنفة']
        ]
      } },
      { p: 'وتنبيهان. الأول: ما زالت بعض الجداول الثانوية تعرض {lat}15%{/lat} للخدمات الفنية بين الأطراف ذات العلاقة، وهو الوضع السابق لتعديل {lat}2023{/lat} بحسب {lat}DLA Piper{/lat}. والثاني: التصنيف يحدد النسبة، ومنه تبدأ معظم الخلافات. فاحتفظ بالعقد ومذكرة قصيرة تشرح سبب تصنيف كل دفعة خارجية متكررة.' },
      { h2: 'متى يُقدم إقرار ضريبة الاستقطاع؟' },
      { p: 'يُقدم إقرار الاستقطاع الشهري وتُسدد الضريبة خلال الأيام العشرة الأولى من الشهر التالي لشهر الدفع. وتسير تذكيرات الهيئة على هذا النمط، ومنها حثها المنشآت على تقديم نماذج شهر مايو {lat}2026{/lat} قبل {lat}10{/lat} يونيو {lat}2026{/lat}. وتذكر {lat}KPMG{/lat} أن الدافع يقدم كذلك إقرارًا سنويًا للاستقطاع إلى جانب الإقرارات الشهرية.' },
      { ol: [
        'خلال الشهر: صنّف كل دفعة لغير مقيم بنوعها ونسبتها عند اعتماد الفاتورة لا عند سدادها.',
        'عند السداد: ادفع للمورد الصافي (أو تحمّل الضريبة إن نص العقد على تحمل الجانب السعودي لها)، وسجل ضريبة الاستقطاع المستحقة.',
        'قبل يوم {lat}10{/lat} من الشهر التالي: قدم الإقرار على بوابة الهيئة وسدد الضريبة.',
        'كل شهر: طابق الإقرار مع الدفاتر والمدفوعات الخارجية في البنك وحساب ضريبة الاستقطاع المستحقة.',
        'بعد نهاية السنة: قدم الإقرار السنوي واحفظ الجدول المساند مع ملف الزكاة أو الضريبة.'
      ] },
      { p: 'ويترتب على التأخر في السداد غرامة قدرها {lat}1%{/lat} من الضريبة غير المسددة عن كل {lat}30{/lat} يومًا، بحسب الهيئة. وتجد أنواع الغرامات وطريقة الاستعداد للفحص في [[blog/saudi-zatca-penalties-audit-readiness/|غرامات الهيئة والاستعداد للفحص]].' },
      { h2: 'كيف تخفض اتفاقيات تجنب الازدواج الضريبي ضريبة الاستقطاع؟' },
      { p: 'للمملكة اتفاقيات لتجنب الازدواج الضريبي مع دول كثيرة، وقد تخفض الاتفاقية ضريبة الاستقطاع على بعض المدفوعات أو تلغيها بحسب دولة المستفيد ونوع الدخل. ويحدد تعميم الهيئة بشأن تطبيق الاستقطاع وفق الاتفاقيات الإجراء. وعمليًا يتوقف التخفيض على مستندات تُستوفى قبل الدفع لا بعده:' },
      { ul: [
        'شهادة إقامة ضريبية سارية للمستفيد صادرة من الجهة الضريبية في بلده وتغطي فترة الدفع.',
        'نماذج الاتفاقيات التي تطلبها الهيئة، مستوفاة وموقعة كما يحدد تعميمها.',
        'ما يثبت أن المستفيد هو المالك الفعلي للدخل وأن الدفعة لا ترتبط بمنشأة دائمة له في المملكة.',
        'مراجعة المادة المعنية في الاتفاقية للنسبة وأي شروط.'
      ] },
      { p: 'فإن لم تكتمل المستندات عند الدفع، فالطريق الأسلم غالبًا الاستقطاع بالنسبة المحلية ثم طلب الاسترداد لاحقًا وفق الإجراء الذي تحدده الهيئة. واقرأ التعميم الساري قبل تطبيق أي نسبة مخفضة، وحدّث ملف كل مستفيد سنويًا.' },
      { h2: 'ما الذي تغير في دليل الهيئة الصادر في مايو 2026؟' },
      { p: 'نشرت الهيئة الإصدار الثاني من الدليل الإرشادي العام لضريبة الاستقطاع وفق أحكام نظام ضريبة الدخل ولائحته التنفيذية في مايو {lat}2026{/lat}. وينص الدليل على أن النسخة العربية هي المعتمدة عند الاختلاف، ويذكر سجل تعديلاته أن المعالجة الإيضاحية المحدثة تسري على المعاملات التالية لتاريخ نشر الإصدار المحدث على موقع الهيئة. ولم ننقل هنا تغييراته بندًا بندًا؛ فاقرأ سجل التعديلات في الدليل نفسه، وراجع هل يتأثر أي من أنواع مدفوعاتك المتكررة بالنسبة للمدفوعات التالية للنشر.' },
      { quote: 'ضريبة الاستقطاع تُحسم في الحسابات الدائنة؛ وحين تصل إلى الإقرار تكون إما صحيحة وإما غرامة.' },
      { h2: 'كيف تُعد ضريبة الاستقطاع في Odoo؟' },
      { p: 'لن يقرر النظام التصنيف عنك، لكنه يضمن ألا يفوتك شيء. والإعداد المعتاد في {lat}Odoo{/lat}:' },
      { ul: [
        'علامة غير مقيم (أو وضع مالي) على الموردين الأجانب، لتُراجع كل فاتورة منهم لضريبة الاستقطاع.',
        'سجلات ضريبة استقطاع لكل نسبة، تُرحّل إلى حساب مستقل لضريبة الاستقطاع المستحقة لا إلى حسابات القيمة المضافة.',
        'ضريبة افتراضية على بطاقة المورد أو المنتج لأنواع الدفعات المتكررة (كأتعاب الإدارة أو الإتاوات)، تُراجع عند تغير العقود.',
        'تقرير شهري بالمدفوعات الخارجية وضريبة الاستقطاع المرحلة، يُستخدم لإعداد الإقرار ومطابقته.'
      ] },
      { p: 'وتجد خطوات إعداد الضرائب السعودية في [[blog/academy-saudi-tax-compliance/|دليل أكاديمية {lat}SEG{/lat} للامتثال الضريبي في السعودية]]، ومنهج المراجعة الآلية للضرائب في [[blog/ai-tax-compliance-vat-einvoicing-review/|الذكاء الاصطناعي في مراجعة الامتثال الضريبي والفوترة الإلكترونية]]. وفي المجموعات ذات الأطراف الأجنبية تمس ضريبة الاستقطاع وأسعار التحويل الدفعات نفسها؛ فراجع [[blog/saudi-transfer-pricing-zakat-payers-2027/|أسعار التحويل للمكلفين بالزكاة من {lat}2027{/lat}]].' },
      { p: 'يجري [[services/tax-solutions/|فريق الحلول الضريبية لدى {lat}MFT{/lat}]] مراجعات لضريبة الاستقطاع للمنشآت في السعودية: تصنيف المدفوعات الخارجية المتكررة، وفحص ملفات الاتفاقيات، ومطابقة الإقرارات مع الدفاتر، بالتعاون مع المستشار المرخص حين يلزم رأي.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة نظامية أو ضريبية لحالة بعينها. النسب والإجراءات وشروط الاتفاقيات يحددها النظام والهيئة وقد تتغير؛ فتحقق منها في الإصدارات الحالية للهيئة أو مع مستشار مرخص.' }
    ],
    faq: [
      { q: 'ندفع لشركة برامج أجنبية اشتراكًا شهريًا. هل تستحق ضريبة الاستقطاع؟', a: 'غالبًا نعم، لكن النسبة تتوقف على التصنيف: الإتاوة {lat}15%{/lat}، والخدمة الفنية {lat}5%{/lat}، والمدفوعات الأخرى {lat}15%{/lat}. ويتوقف التصنيف على ما يمنحه العقد. فوثّق التحليل، واسأل مستشارك إن كانت المبالغ جوهرية.' },
      { q: 'هل تلتزم الشركة السعودية الخاضعة للزكاة فقط بالاستقطاع؟', a: 'نعم. يقع الالتزام على الدافع المقيم الذي يدفع لغير مقيم من مصدر في المملكة، سواء كان يسدد الزكاة أو ضريبة الدخل.' },
      { q: 'ماذا لو نسينا الاستقطاع في العام الماضي؟', a: 'يظل الدافع مسؤولًا عمومًا عن الضريبة التي كان يجب استقطاعها، مع غرامة تأخير قدرها {lat}1%{/lat} من الضريبة غير المسددة عن كل {lat}30{/lat} يومًا بحسب الهيئة. صحح الوضع سريعًا، وقدم الإقرارات الناقصة، وتحقق هل شملت مبادرة إلغاء الغرامات الفترات المعنية.' },
      { q: 'هل نطبق نسبة الاتفاقية دون شهادة إقامة؟', a: 'ليس بأمان. يضع تعميم الهيئة بشأن الاستقطاع وفق الاتفاقيات شروطًا مستندية أولها شهادة إقامة المستفيد. ودون المستندات استقطع بالنسبة المحلية واطلب الاسترداد لاحقًا إن كنت مؤهلًا.' },
      { q: 'هل إقرار الاستقطاع شهري أم سنوي؟', a: 'الاثنان. يُقدم الإقرار الشهري وتُسدد الضريبة قبل يوم {lat}10{/lat} من الشهر التالي، وتذكر {lat}KPMG{/lat} إقرارًا سنويًا كذلك.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي العام لضريبة الاستقطاع وفق أحكام نظام ضريبة الدخل ولائحته التنفيذية (الإصدار الثاني، مايو {lat}2026{/lat})', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-In-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، تعميم تطبيق ضريبة الاستقطاع وفق اتفاقيات تجنب الازدواج الضريبي', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Tax-Circular-WHT-Implementation-Under-Double-Taxation-Agreement.PDF' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل المبسط لضريبة الاستقطاع', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Simplified-Guideline-for-Tax-Withholding.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: الهيئة تحث المنشآت الخاضعة لضريبة الاستقطاع على تقديم نماذج مايو {lat}2026{/lat}', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/ZATCA-Urges-Establishments-Subject-to-WHT-to-Submit-Forms-for-May-2026.aspx' },
      { label: '{lat}PwC{/lat}، {lat}Saudi Arabia: amendments to the zakat and income tax bylaws (2023){/lat}', url: 'https://www.pwc.com/m1/en/tax/documents/2023/saudi-arabia-amendments-to-zakat-and-income-tax-by-laws.pdf' },
      { label: '{lat}DLA Piper{/lat}، {lat}Saudi Arabia approves withholding tax reduction for technical or consulting services (2023){/lat}', url: 'https://www.dlapiper.com/insights/publications/gulf-tax-insights/gulf-tax-insights---september-2023/saudi-arabia-approves-withholding-tax-reduction-for-technical-services-or-consulting-services' },
      { label: '{lat}KPMG{/lat} السعودية، ضريبة الاستقطاع {lat}(Withholding tax){/lat}', url: 'https://kpmg.com/sa/en/services/tax/direct-tax-and-zakat/withholding-tax.html' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، السعودية: ضرائب الاستقطاع', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/withholding-taxes' }
    ]
  }
};
