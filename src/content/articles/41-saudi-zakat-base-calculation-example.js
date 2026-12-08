// 41. Calculating the zakat base under the 1445H Implementing Regulations: additions, deductions, the minimum and maximum limits, the rate, and an illustrative worked example
module.exports = {
  en: {
    slug: 'saudi-zakat-base-calculation-example',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: balance sheet lines flow through a glowing white core onto a white ledger page where additions stack on one side and deductions on the other, with a resulting bar held between a lower and an upper cyan guide line.' },
    date: '2027-02-02',
    title: 'Calculating the zakat base in Saudi Arabia: minimum and maximum limits, with a worked example',
    metaTitle: 'Zakat Base Calculation in Saudi Arabia: Worked Example',
    dek: 'The 1445H Implementing Regulations for Zakat Collection did not just reshuffle additions and deductions: they added a lower and an upper limit to the zakat base. Here is how the calculation runs, the two tests most returns forget, and an illustrative example with hypothetical figures.',
    description: 'How to calculate the Saudi zakat base under the 1445H regulations: additions, deductions, adjusted profit, minimum and maximum limits, and a worked example.',
    keywords: [
      'zakat base calculation Saudi Arabia',
      'how to calculate zakat base',
      'minimum zakat base adjusted net profit',
      'maximum zakat base equity',
      'zakat implementing regulations 1445H',
      'zakat rate Gregorian year 354 days'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Implementing Regulations for Zakat Collection (Ministerial Resolution No. 1007 of 1445H)', 'Zakat base', 'Adjusted net profit for zakat'],
    answer: 'Under the 1445H Implementing Regulations, the zakat base is built from zakat additions (equity, provisions, financing and similar sources), less deductible non-zakat assets, adjusted for the gap between adjusted and book net profit. Two tests follow: below adjusted net profit, a minimum applies; and it cannot exceed total equity plus that profit difference. Zakat is 2.5% for a Hijri year, prorated by days for a Gregorian year.',
    takeaways: [
      'The regulations issued by Ministerial Resolution No. 1007 dated 19 Sha’ban 1445H (29 February 2024) apply to fiscal years starting on or after 1 January 2024, as ZATCA’s guidelines state.',
      'The base is additions minus deductions, with the difference between adjusted net profit and book net profit added separately, as EY summarises.',
      'Minimum: when the base is below adjusted net profit, ZATCA’s general guideline sets the base at the lesser of (non-deducted assets plus the profit difference) and adjusted net profit.',
      'Maximum: the base cannot exceed total equity plus the difference between adjusted and book net profit, as the published regulation text reads.',
      'For a Gregorian year, ZATCA’s FAQ applies 2.5% divided by 354 and multiplied by the days in the zakat year; adjusted net profit is subject to 2.5% for any fiscal period.',
      'Financing activities (banks and finance companies) have their own multiples of net profit; do not apply them to a trading or industrial company.'
    ],
    body: [
      { p: 'Every zakat season we see the same pattern: a zakat base calculated as additions minus deductions, filed, and later assessed because the two limit tests in the new regulations were never run. This article explains the structure of the zakat base for a company keeping regular accounts, the minimum and maximum limits introduced by the 1445H Implementing Regulations for Zakat Collection, the rate for a Gregorian year, and a fully worked example. The figures in the example are hypothetical, chosen for illustration; they do not describe any client.' },
      { p: 'If you are new to zakat, start with [[blog/zakat-vs-corporate-income-tax-saudi/|zakat versus corporate income tax in Saudi Arabia]], and for how the SEG platform reads a zakat base from a trial balance, see the [[blog/academy-zakat/|SEG Academy guide to zakat]]. Rules here are as of 8 December 2026.' },
      { h2: 'Which rules apply to the zakat base?' },
      { p: 'The Implementing Regulations for Zakat Collection were issued by Ministerial Resolution No. 1007 dated 19 Sha’ban 1445H (29 February 2024) and apply to fiscal years beginning on or after 1 January 2024, according to ZATCA’s guidelines and KPMG. They replaced the regulation issued in 2019 and have since been amended, so always read the consolidated text on ZATCA’s portal. ZATCA has also issued a series of 1445H guidelines (on additions, deductions, modification of the activity result, and zakat base concepts) that explain the articles with examples. Where the English and Arabic texts differ, the Arabic prevails.' },
      { h2: 'How is the zakat base built?' },
      { p: 'For a zakat payer keeping regular accounts, the base is calculated by adding zakat items (sources of funds) and deducting non-zakat items (uses of funds that are not subject to zakat), and then adding or deducting the net adjustments to the profit or loss of the year, which are calculated separately. EY describes the structure this way in its summary of the regulations.' },
      { table: {
        caption: 'Structure of the zakat base for a company keeping regular accounts (simplified; read the regulation for the full lists)',
        head: ['Component', 'Typical items', 'Where the detail is'],
        rows: [
          ['Additions', 'Paid-up capital, reserves, retained earnings, the year’s book profit, certain provisions, financing and other sources the regulation lists', 'ZATCA guideline on zakat base additions'],
          ['Deductions', 'Non-zakat assets the regulation allows, such as fixed assets and qualifying investments, within its conditions', 'ZATCA guideline on deduction items'],
          ['Profit adjustment', 'Difference between adjusted net profit and book net profit (for example, disallowed provisions charged or expenses above market price)', 'ZATCA guideline on modification of the activity result'],
          ['Limit tests', 'Minimum when the base is below adjusted net profit; maximum of equity plus the profit difference', 'Regulation and ZATCA’s general zakat guideline']
        ]
      } },
      { p: 'Adjusted net profit is the book result after the adjustments the regulation requires. KPMG notes, for example, that related-party expenses above market price are disallowed when calculating the zakat-adjusted profit, which links zakat to [[blog/saudi-transfer-pricing-zakat-payers-2027/|transfer pricing for zakat payers]].' },
      { h2: 'What is the minimum zakat base?' },
      { p: 'The minimum applies only when the base calculated from additions and deductions is lower than adjusted net profit. In that case, ZATCA’s general zakat guideline under the 1445H regulations sets the base at the lesser of two amounts:' },
      { ul: [
        'total non-deducted assets (assets not deducted from the base) plus the difference between adjusted net profit and book net profit; and',
        'adjusted net profit.'
      ] },
      { p: 'If the calculated base is already equal to or above adjusted net profit, the minimum is not relevant. The logic is simple: a profitable company should not report a zakat base below its adjusted profit just because its deductions are large, unless its remaining assets are themselves smaller than that profit.' },
      { h2: 'What is the maximum zakat base?' },
      { p: 'The published text of the regulation, as reproduced in Saudi legal databases, sets an upper limit: the zakat base determined under the addition and deduction rules cannot exceed total equity plus the difference between adjusted net profit for the year and the book net profit or loss. This matters for companies financed heavily by loans or with large additions that are not equity. Confirm the article and wording in ZATCA’s consolidated text before relying on it, because article numbers differ between the draft and the issued version in public sources.' },
      { p: 'A note on multiples: you may read that the base is "four times net profit". That formula belongs to financing activities. For banks and finance companies, the regulation sets the minimum at four times and the maximum at eight times the net profit shown in the financial statements (with a percentage of gross profit if there is no net profit). It does not apply to ordinary trading, industrial or service companies.' },
      { h2: 'What rate applies, and how is a Gregorian year handled?' },
      { p: 'Zakat is 2.5% of the base for a Hijri year of 354 days. For a Gregorian fiscal year, ZATCA’s FAQ guideline applies 2.5% divided by 354 and multiplied by the number of days in the zakat year, which gives about 2.5777% for a 365-day year. The same guideline states that adjusted net profit is subject to zakat at 2.5% for any fiscal period, which matters when the base equals adjusted net profit under the minimum. Confirm the treatment of your case with your adviser.' },
      { h2: 'A worked example with hypothetical figures' },
      { p: 'Illustration only. Company X is a hypothetical Saudi trading company, wholly owned by Saudi shareholders, with a Gregorian fiscal year of 365 days. All figures are invented for illustration and simplified; a real calculation applies the conditions of each article.' },
      { table: {
        caption: 'Illustrative example: Company X, base case (hypothetical figures, SAR)',
        head: ['Line', 'Amount (SAR)', 'Comment'],
        rows: [
          ['Paid-up capital', '5,000,000', 'Addition'],
          ['Statutory reserve', '500,000', 'Addition'],
          ['Retained earnings brought forward', '2,000,000', 'Addition'],
          ['Book net profit for the year', '1,200,000', 'Addition; total equity 8,700,000'],
          ['Other additions (provisions and financing, as the regulation allows)', '1,300,000', 'Addition'],
          ['Profit adjustment: disallowed provisions 150,000 and fines 50,000', '200,000', 'Adjusted net profit 1,400,000 less book profit 1,200,000'],
          ['Less: net fixed assets', '(6,500,000)', 'Deduction'],
          ['Less: investment in a Saudi company subject to zakat', '(1,500,000)', 'Deduction'],
          ['Zakat base before limit tests', '2,200,000', '8,700,000 + 1,300,000 + 200,000 less 8,000,000'],
          ['Minimum test', 'Not triggered', 'Base 2,200,000 is above adjusted net profit 1,400,000'],
          ['Maximum test', 'Not triggered', 'Cap is equity 8,700,000 + 200,000 = 8,900,000'],
          ['Zakat at 2.5% x 365 / 354', '56,709', '2,200,000 x 2.5777% (rounded)']
        ]
      } },
      { p: 'Scenario 2, the minimum. Keep everything the same but assume Company X has invested heavily in fixed assets, so deductions are SAR 9,800,000 and total assets are SAR 12,000,000. The calculated base is 10,200,000 less 9,800,000, that is SAR 400,000, which is below adjusted net profit of SAR 1,400,000, so the minimum applies. Non-deducted assets are 12,000,000 less 9,800,000, that is SAR 2,200,000; adding the profit difference of SAR 200,000 gives SAR 2,400,000. The lesser of SAR 2,400,000 and SAR 1,400,000 is SAR 1,400,000, so the base is SAR 1,400,000. At 2.5%, as ZATCA’s FAQ describes for adjusted net profit, zakat is SAR 35,000 (it would be SAR 36,088 if the day-count factor were applied; confirm which applies with your adviser).' },
      { p: 'Scenario 3, the maximum. Now assume Company X is financed with large loans, so other additions are SAR 4,000,000 and deductions are only SAR 3,000,000. The calculated base is 8,700,000 plus 4,000,000 plus 200,000 less 3,000,000, that is SAR 9,900,000. The cap is total equity of SAR 8,700,000 plus the profit difference of SAR 200,000, that is SAR 8,900,000, so the base is capped at SAR 8,900,000 and zakat at 2.5777% is about SAR 229,414.' },
      { quote: 'Additions minus deductions is a draft. The zakat base is the number that has survived both limit tests.' },
      { h2: 'Which mistakes cause assessments?' },
      { ul: [
        'Skipping the limit tests and filing the raw result of additions minus deductions.',
        'Deducting assets that do not meet the conditions of the deduction articles, or deducting them in full when only part qualifies.',
        'Computing adjusted net profit without the disallowed items, including related-party expenses above market price.',
        'Using a flat 2.5% for a Gregorian year on the whole base, or prorating where the regulation does not.',
        'Not reconciling the zakat base workings to the audited financial statements and the trial balance, account by account.'
      ] },
      { p: 'The year-end entries that feed these figures are covered in [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries that make the books audit-ready]], and the common disputes in [[blog/saudi-zakat-tax-problems-legal-solutions/|zakat and tax problems in Saudi Arabia and their legal solutions]].' },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] prepares zakat base workings mapped account by account, runs the limit tests and reviews them against the audited statements, alongside the licensed firm that signs the return where required.' },
      { p: 'This article is general information as of 8 December 2026, not legal, tax or Sharia advice. The example uses hypothetical figures. Zakat rules are set by the regulations and ZATCA and can change; confirm them in ZATCA’s current publications or with a licensed adviser.' }
    ],
    faq: [
      { q: 'Is the minimum zakat base always equal to adjusted net profit?', a: 'No. According to ZATCA’s general guideline, when the calculated base is below adjusted net profit, the base becomes the lesser of non-deducted assets plus the profit difference, and adjusted net profit. Usually that is adjusted net profit, but not always.' },
      { q: 'Is the maximum zakat base four times net profit?', a: 'Not for an ordinary company. The four and eight times multiples apply to financing activities. For a company keeping regular accounts, the published regulation text caps the base at total equity plus the difference between adjusted and book net profit.' },
      { q: 'What zakat rate applies to a Gregorian fiscal year?', a: 'ZATCA’s FAQ guideline applies 2.5% divided by 354 and multiplied by the days in the zakat year, about 2.5777% for 365 days, and states that adjusted net profit is subject to 2.5% for any fiscal period.' },
      { q: 'From which year do the 1445H regulations apply?', a: 'To fiscal years beginning on or after 1 January 2024, according to ZATCA’s guidelines. An early adoption option for earlier years existed under conditions and deadlines ZATCA announced.' },
      { q: 'Are the example figures from a real company?', a: 'No. They are hypothetical and simplified for illustration only.' }
    ],
    sources: [
      { label: 'ZATCA, Implementing Regulations for Zakat Collection 1445H (Arabic text)', url: 'https://zatca.gov.sa/ar/RulesRegulations/Taxes/Documents/ZakatRegulation_1445.pdf' },
      { label: 'ZATCA, General zakat guideline under the Implementing Regulations for Zakat Collection 1445H (Arabic)', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Zakat_General_1445H.pdf' },
      { label: 'ZATCA, Zakat base concepts guideline 1445H (Arabic)', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Zakat%20Base%20Concepts%20Guideline.pdf' },
      { label: 'ZATCA, Guideline for zakat base additions (Zakat Collection 1445AH)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-For-Zakat-Base-Additions-Zakat-Collection-1445AH.pdf' },
      { label: 'ZATCA, Guideline for deduction items from the zakat base (Zakat Collection 1445AH)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Deduction-Items-from-Zakat-Base-Zakat-Collection-1445AH.pdf' },
      { label: 'ZATCA, Guideline for zakat on financing activities (Zakat Collection 1445AH)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Zakat-on-Financing-Activities-Zakat-Collection-1445AH.pdf' },
      { label: 'ZATCA, Guideline for the frequently asked questions (zakat rate for a Gregorian year)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/FAQ%27s.pdf' },
      { label: 'KPMG, Tax alert: Saudi Minister of Finance approves new zakat implementing regulation', url: 'https://kpmg.com/sa/en/insights/tax-insights/tax-alert-saudi-minister-of-finance-approves-new-zakat-implementing-regulation.html' },
      { label: 'EY, Saudi Arabia issues new Executive Regulations for Zakat Collection', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-issues-new-executive-regulations-for-zakat-collecti' }
    ]
  },
  ar: {
    slug: 'saudi-zakat-base-calculation-example',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: بنود قائمة المركز المالي تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تتراكم فيها الإضافات في جانب والحسميات في الجانب الآخر، ويقع العمود الناتج بين خط إرشادي سماوي أدنى وآخر أعلى.' },
    date: '2027-02-02',
    title: 'حساب الوعاء الزكوي في السعودية: الحد الأدنى والحد الأعلى بمثال محلول',
    metaTitle: 'حساب الوعاء الزكوي: الحدان الأدنى والأعلى بمثال',
    dek: 'لم تكتفِ اللائحة التنفيذية لجباية الزكاة الصادرة عام {lat}1445{/lat}هـ بإعادة ترتيب الإضافات والحسميات، بل أضافت حدًا أدنى وحدًا أعلى للوعاء الزكوي. إليك طريقة الحساب، والاختبارين اللذين تغفلهما إقرارات كثيرة، ومثالًا توضيحيًا بأرقام افتراضية.',
    description: 'كيف يُحسب الوعاء الزكوي وفق اللائحة التنفيذية لجباية الزكاة {lat}1445{/lat}هـ: الإضافات والحسميات وصافي الربح المعدل والحدان الأدنى والأعلى والنسبة ومثال محلول.',
    keywords: [
      'حساب الوعاء الزكوي للشركات',
      'طريقة حساب الوعاء الزكوي',
      'الحد الأدنى للوعاء الزكوي صافي الربح المعدل',
      'الحد الأعلى للوعاء الزكوي حقوق الملكية',
      'اللائحة التنفيذية لجباية الزكاة 1445',
      'نسبة الزكاة للسنة الميلادية 354 يومًا'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'اللائحة التنفيذية لجباية الزكاة (القرار الوزاري رقم {lat}1007{/lat} لعام {lat}1445{/lat}هـ)', 'الوعاء الزكوي', 'صافي الربح المعدل لأغراض الزكاة'],
    answer: 'وفق اللائحة التنفيذية لجباية الزكاة {lat}1445{/lat}هـ، يتكون الوعاء من الإضافات الزكوية (حقوق الملكية والمخصصات والتمويل ونحوها) مطروحًا منها الأصول غير الزكوية القابلة للحسم، معدلًا بالفرق بين صافي الربح المعدل والدفتري. ثم يأتي اختباران: إن قل الناتج عن صافي الربح المعدل طُبق الحد الأدنى، ولا يجوز أن يتجاوز إجمالي حقوق الملكية مضافًا إليها ذلك الفرق. والنسبة {lat}2.5%{/lat} للسنة الهجرية، وتُعدل بعدد الأيام للسنة الميلادية.',
    takeaways: [
      'اللائحة الصادرة بالقرار الوزاري رقم {lat}1007{/lat} وتاريخ {lat}19/8/1445{/lat}هـ ({lat}29{/lat} فبراير {lat}2024{/lat}) تسري على السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده، كما تذكر أدلة الهيئة.',
      'الوعاء إضافات ناقص حسميات، ويُضاف إليه منفصلًا الفرق بين صافي الربح المعدل وصافي الربح الدفتري، كما تلخصه {lat}EY{/lat}.',
      'الحد الأدنى: إذا قل الوعاء عن صافي الربح المعدل، يحدد الدليل العام للهيئة الوعاء بالأقل من (الأصول غير المحسومة مضافًا إليها فرق الربح) وصافي الربح المعدل.',
      'الحد الأعلى: لا يتجاوز الوعاء إجمالي حقوق الملكية مضافًا إليها الفرق بين صافي الربح المعدل والدفتري، وفق نص اللائحة المنشور.',
      'للسنة الميلادية يطبق دليل الأسئلة الشائعة للهيئة {lat}2.5%{/lat} مقسومة على {lat}354{/lat} ومضروبة في أيام السنة الزكوية، ويخضع صافي الربح المعدل لنسبة {lat}2.5%{/lat} عن أي فترة مالية.',
      'لأنشطة التمويل (البنوك وشركات التمويل) مضاعفات خاصة لصافي الربح؛ فلا تطبقها على شركة تجارية أو صناعية.'
    ],
    body: [
      { p: 'في كل موسم زكاة نرى النمط نفسه: وعاء زكوي محسوب بطرح الحسميات من الإضافات، يُقدم، ثم يُربط عليه لاحقًا لأن اختباري الحدين في اللائحة الجديدة لم يُجريا. يشرح هذا المقال بنية الوعاء الزكوي للمنشأة الممسكة لحسابات نظامية، والحدين الأدنى والأعلى اللذين أتت بهما اللائحة التنفيذية لجباية الزكاة الصادرة عام {lat}1445{/lat}هـ، ونسبة الزكاة للسنة الميلادية، ومثالًا محلولًا بالكامل. والأرقام في المثال افتراضية اخترناها للتوضيح، ولا تصف أي عميل.' },
      { p: 'وإن كنت جديدًا على الزكاة فابدأ بمقال [[blog/zakat-vs-corporate-income-tax-saudi/|الزكاة مقابل ضريبة دخل الشركات في السعودية]]، ولمعرفة كيف تقرأ منصة {lat}SEG{/lat} الوعاء الزكوي من ميزان المراجعة راجع [[blog/academy-zakat/|دليل أكاديمية {lat}SEG{/lat} للزكاة]]. والأحكام هنا كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما الأحكام التي تحكم الوعاء الزكوي؟' },
      { p: 'صدرت اللائحة التنفيذية لجباية الزكاة بالقرار الوزاري رقم {lat}1007{/lat} وتاريخ {lat}19{/lat} شعبان {lat}1445{/lat}هـ ({lat}29{/lat} فبراير {lat}2024{/lat})، وتسري على السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده، بحسب أدلة الهيئة و{lat}KPMG{/lat}. وقد حلت محل اللائحة الصادرة عام {lat}2019{/lat} وعُدلت بعد ذلك، فاقرأ النص المحدث على بوابة الهيئة دائمًا. كما أصدرت الهيئة سلسلة أدلة إرشادية لعام {lat}1445{/lat}هـ (للإضافات، وبنود الحسم، والتعديل على نتيجة النشاط، ومفاهيم الوعاء الزكوي) تشرح المواد بأمثلة. والنص العربي هو المعتمد عند الاختلاف.' },
      { h2: 'كيف يُبنى الوعاء الزكوي؟' },
      { p: 'للمكلف الممسك لحسابات نظامية يُحسب الوعاء بإضافة البنود الزكوية (مصادر الأموال) وحسم البنود غير الزكوية (استخدامات الأموال غير الخاضعة للزكاة)، ثم يُضاف أو يُحسم صافي التعديلات على ربح السنة أو خسارتها، وتُحسب منفصلة. هكذا تصف {lat}EY{/lat} البنية في ملخصها للائحة.' },
      { table: {
        caption: 'بنية الوعاء الزكوي للمنشأة الممسكة لحسابات نظامية (مبسطة؛ والقوائم الكاملة في اللائحة)',
        head: ['المكون', 'بنود نموذجية', 'أين التفاصيل'],
        rows: [
          ['الإضافات', 'رأس المال المدفوع والاحتياطيات والأرباح المبقاة وربح السنة الدفتري وبعض المخصصات والتمويل وغيرها من المصادر التي تعددها اللائحة', 'دليل الهيئة لإضافات الوعاء الزكوي'],
          ['الحسميات', 'الأصول غير الزكوية التي تجيز اللائحة حسمها، كالأصول الثابتة والاستثمارات المؤهلة، وفق شروطها', 'دليل الهيئة لبنود الحسم'],
          ['تعديل الربح', 'الفرق بين صافي الربح المعدل وصافي الربح الدفتري (كالمخصصات المحملة غير المقبولة أو المصروفات الزائدة على سعر السوق)', 'دليل الهيئة للتعديل على نتيجة النشاط'],
          ['اختبارا الحدين', 'الحد الأدنى إذا قل الوعاء عن صافي الربح المعدل؛ والحد الأعلى حقوق الملكية مضافًا إليها فرق الربح', 'اللائحة والدليل العام للزكاة']
        ]
      } },
      { p: 'وصافي الربح المعدل هو النتيجة الدفترية بعد التعديلات التي تفرضها اللائحة. وتذكر {lat}KPMG{/lat} مثلًا أن مصروفات الأطراف ذات العلاقة الزائدة على سعر السوق تُستبعد عند حساب الربح المعدل لأغراض الزكاة، وهذا ما يربط الزكاة بـ[[blog/saudi-transfer-pricing-zakat-payers-2027/|أسعار التحويل للمكلفين بالزكاة]].' },
      { h2: 'ما الحد الأدنى للوعاء الزكوي؟' },
      { p: 'لا يُطبق الحد الأدنى إلا إذا كان الوعاء المحسوب من الإضافات والحسميات أقل من صافي الربح المعدل. وحينها يحدد الدليل الإرشادي العام للزكاة وفق لائحة {lat}1445{/lat}هـ الوعاء بالأقل من مبلغين:' },
      { ul: [
        'مجموع الأصول غير المحسومة (الأصول التي لم تُحسم من الوعاء) مضافًا إليه الفرق بين صافي الربح المعدل وصافي الربح الدفتري؛',
        'وصافي الربح المعدل.'
      ] },
      { p: 'فإن كان الوعاء المحسوب مساويًا لصافي الربح المعدل أو أعلى منه فلا محل للحد الأدنى. والمنطق بسيط: لا ينبغي أن تقر منشأة رابحة بوعاء أقل من ربحها المعدل لمجرد كبر حسمياتها، إلا إذا كانت أصولها المتبقية نفسها أقل من ذلك الربح.' },
      { h2: 'ما الحد الأعلى للوعاء الزكوي؟' },
      { p: 'يضع نص اللائحة المنشور، كما تعيد نشره قواعد الأنظمة السعودية، حدًا أعلى: لا يتجاوز الوعاء المحدد وفق أحكام الإضافة والحسم إجمالي حقوق الملكية مضافًا إليها الفرق بين صافي ربح السنة المعدل وصافي الربح أو الخسارة الدفترية. ويهم ذلك المنشآت الممولة بالقروض بكثافة أو ذات الإضافات الكبيرة من غير حقوق الملكية. وتحقق من رقم المادة وصياغتها في النص المحدث للهيئة قبل الاعتماد عليه، لأن أرقام المواد تختلف في المصادر العامة بين المسودة والنسخة الصادرة.' },
      { p: 'وملاحظة عن المضاعفات: قد تقرأ أن الوعاء «أربعة أضعاف صافي الربح». هذه المعادلة تخص أنشطة التمويل؛ إذ تجعل اللائحة الحد الأدنى للبنوك وشركات التمويل أربعة أضعاف صافي الربح الظاهر في القوائم المالية، والحد الأعلى ثمانية أضعافه (مع نسبة من إجمالي الربح إن لم يتحقق صافي ربح). ولا تنطبق على الشركات التجارية أو الصناعية أو الخدمية العادية.' },
      { h2: 'ما النسبة، وكيف تُعامل السنة الميلادية؟' },
      { p: 'الزكاة {lat}2.5%{/lat} من الوعاء للسنة الهجرية البالغة {lat}354{/lat} يومًا. وللسنة المالية الميلادية يطبق دليل الأسئلة الشائعة للهيئة {lat}2.5%{/lat} مقسومة على {lat}354{/lat} ومضروبة في عدد أيام السنة الزكوية، أي نحو {lat}2.5777%{/lat} لسنة من {lat}365{/lat} يومًا. ويذكر الدليل نفسه أن صافي الربح المعدل يخضع للزكاة بنسبة {lat}2.5%{/lat} عن أي فترة مالية، وهو ما يهم حين يساوي الوعاء صافي الربح المعدل بموجب الحد الأدنى. فتحقق من معالجة حالتك مع مستشارك.' },
      { h2: 'مثال محلول بأرقام افتراضية' },
      { p: 'للتوضيح فقط. الشركة «س» شركة تجارية سعودية افتراضية مملوكة بالكامل لمساهمين سعوديين، وسنتها المالية ميلادية من {lat}365{/lat} يومًا. وكل الأرقام مخترعة ومبسطة للتوضيح؛ والحساب الفعلي يطبق شروط كل مادة.' },
      { table: {
        caption: 'مثال توضيحي: الشركة «س»، الحالة الأساسية (أرقام افتراضية بالريال)',
        head: ['البند', 'المبلغ (ريال)', 'تعليق'],
        rows: [
          ['رأس المال المدفوع', '{lat}5,000,000{/lat}', 'إضافة'],
          ['الاحتياطي النظامي', '{lat}500,000{/lat}', 'إضافة'],
          ['الأرباح المبقاة المرحلة', '{lat}2,000,000{/lat}', 'إضافة'],
          ['صافي ربح السنة الدفتري', '{lat}1,200,000{/lat}', 'إضافة؛ وإجمالي حقوق الملكية {lat}8,700,000{/lat}'],
          ['إضافات أخرى (مخصصات وتمويل بحسب ما تجيزه اللائحة)', '{lat}1,300,000{/lat}', 'إضافة'],
          ['تعديل الربح: مخصصات غير مقبولة {lat}150,000{/lat} وغرامات {lat}50,000{/lat}', '{lat}200,000{/lat}', 'صافي الربح المعدل {lat}1,400,000{/lat} ناقص الربح الدفتري {lat}1,200,000{/lat}'],
          ['يُحسم: صافي الأصول الثابتة', '{lat}(6,500,000){/lat}', 'حسم'],
          ['يُحسم: استثمار في شركة سعودية خاضعة للزكاة', '{lat}(1,500,000){/lat}', 'حسم'],
          ['الوعاء قبل اختباري الحدين', '{lat}2,200,000{/lat}', '{lat}8,700,000 + 1,300,000 + 200,000{/lat} ناقص {lat}8,000,000{/lat}'],
          ['اختبار الحد الأدنى', 'لا يُطبق', 'الوعاء {lat}2,200,000{/lat} أعلى من صافي الربح المعدل {lat}1,400,000{/lat}'],
          ['اختبار الحد الأعلى', 'لا يُطبق', 'الحد حقوق الملكية {lat}8,700,000 + 200,000 = 8,900,000{/lat}'],
          ['الزكاة بنسبة {lat}2.5% × 365 / 354{/lat}', '{lat}56,709{/lat}', '{lat}2,200,000 × 2.5777%{/lat} (مقربة)']
        ]
      } },
      { p: 'الحالة الثانية، الحد الأدنى. أبقِ كل شيء كما هو، وافترض أن الشركة «س» استثمرت بكثافة في الأصول الثابتة فبلغت الحسميات {lat}9,800,000{/lat} ريال وإجمالي الأصول {lat}12,000,000{/lat} ريال. يكون الوعاء المحسوب {lat}10,200,000{/lat} ناقص {lat}9,800,000{/lat}، أي {lat}400,000{/lat} ريال، وهو أقل من صافي الربح المعدل البالغ {lat}1,400,000{/lat} ريال، فيُطبق الحد الأدنى. والأصول غير المحسومة {lat}12,000,000{/lat} ناقص {lat}9,800,000{/lat}، أي {lat}2,200,000{/lat} ريال، وبإضافة فرق الربح {lat}200,000{/lat} ريال تصبح {lat}2,400,000{/lat} ريال. والأقل بين {lat}2,400,000{/lat} و{lat}1,400,000{/lat} هو {lat}1,400,000{/lat} ريال، فيكون الوعاء {lat}1,400,000{/lat} ريال. وبنسبة {lat}2.5%{/lat}، كما يصف دليل الأسئلة الشائعة لصافي الربح المعدل، تكون الزكاة {lat}35,000{/lat} ريال (وتصبح {lat}36,088{/lat} ريالًا لو طُبق معامل الأيام؛ فتحقق من المنطبق مع مستشارك).' },
      { p: 'الحالة الثالثة، الحد الأعلى. افترض الآن أن الشركة «س» ممولة بقروض كبيرة، فبلغت الإضافات الأخرى {lat}4,000,000{/lat} ريال والحسميات {lat}3,000,000{/lat} ريال فقط. يكون الوعاء المحسوب {lat}8,700,000{/lat} زائد {lat}4,000,000{/lat} زائد {lat}200,000{/lat} ناقص {lat}3,000,000{/lat}، أي {lat}9,900,000{/lat} ريال. والحد الأعلى إجمالي حقوق الملكية {lat}8,700,000{/lat} ريال مضافًا إليه فرق الربح {lat}200,000{/lat} ريال، أي {lat}8,900,000{/lat} ريال، فيُقيد الوعاء عند {lat}8,900,000{/lat} ريال، وتكون الزكاة بنسبة {lat}2.5777%{/lat} نحو {lat}229,414{/lat} ريالًا.' },
      { quote: 'الإضافات ناقص الحسميات مسودة؛ أما الوعاء الزكوي فهو الرقم الذي اجتاز اختباري الحدين.' },
      { h2: 'ما الأخطاء التي تؤدي إلى الربط؟' },
      { ul: [
        'إغفال اختباري الحدين وتقديم ناتج الإضافات ناقص الحسميات كما هو.',
        'حسم أصول لا تستوفي شروط مواد الحسم، أو حسمها كاملة والمؤهل جزء منها فقط.',
        'حساب صافي الربح المعدل دون البنود غير المقبولة، ومنها مصروفات الأطراف ذات العلاقة الزائدة على سعر السوق.',
        'تطبيق {lat}2.5%{/lat} ثابتة على كامل الوعاء لسنة ميلادية، أو تعديلها بالأيام حيث لا تنص اللائحة على ذلك.',
        'عدم مطابقة أوراق الوعاء مع القوائم المالية المراجعة وميزان المراجعة حسابًا حسابًا.'
      ] },
      { p: 'وتجد قيود نهاية السنة التي تغذي هذه الأرقام في [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة لجاهزية المراجعة]]، والخلافات الشائعة في [[blog/saudi-zakat-tax-problems-legal-solutions/|مشاكل الزكاة والضرائب في السعودية وحلولها النظامية]].' },
      { p: 'يعد [[services/tax-solutions/|فريق الحلول الضريبية لدى {lat}MFT{/lat}]] أوراق الوعاء الزكوي مربوطة حسابًا حسابًا، ويجري اختباري الحدين، ويراجعها مقابل القوائم المراجعة، بالتعاون مع المكتب المرخص الذي يوقع الإقرار حيث يلزم.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة نظامية أو ضريبية أو شرعية. والمثال بأرقام افتراضية. أحكام الزكاة تحددها اللائحة والهيئة وقد تتغير؛ فتحقق منها في الإصدارات الحالية للهيئة أو مع مستشار مرخص.' }
    ],
    faq: [
      { q: 'هل الحد الأدنى للوعاء يساوي صافي الربح المعدل دائمًا؟', a: 'لا. بحسب الدليل العام للهيئة، إذا قل الوعاء المحسوب عن صافي الربح المعدل يصبح الوعاء الأقل من الأصول غير المحسومة مضافًا إليها فرق الربح، وصافي الربح المعدل. وغالبًا يكون صافي الربح المعدل، لكن ليس دائمًا.' },
      { q: 'هل الحد الأعلى للوعاء أربعة أضعاف صافي الربح؟', a: 'ليس للمنشأة العادية. مضاعفات الأربعة والثمانية تخص أنشطة التمويل. أما للمنشأة الممسكة لحسابات نظامية فيقيد نص اللائحة المنشور الوعاء بإجمالي حقوق الملكية مضافًا إليه الفرق بين صافي الربح المعدل والدفتري.' },
      { q: 'ما نسبة الزكاة للسنة المالية الميلادية؟', a: 'يطبق دليل الأسئلة الشائعة للهيئة {lat}2.5%{/lat} مقسومة على {lat}354{/lat} ومضروبة في أيام السنة الزكوية، أي نحو {lat}2.5777%{/lat} لسنة من {lat}365{/lat} يومًا، وينص على أن صافي الربح المعدل يخضع لنسبة {lat}2.5%{/lat} عن أي فترة مالية.' },
      { q: 'من أي سنة تسري لائحة {lat}1445{/lat}هـ؟', a: 'على السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2024{/lat} أو بعده، بحسب أدلة الهيئة. وقد أتيح خيار التطبيق المبكر لسنوات سابقة بشروط ومواعيد أعلنتها الهيئة.' },
      { q: 'هل أرقام المثال من شركة حقيقية؟', a: 'لا. هي أرقام افتراضية ومبسطة للتوضيح فقط.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، اللائحة التنفيذية لجباية الزكاة {lat}1445{/lat}هـ', url: 'https://zatca.gov.sa/ar/RulesRegulations/Taxes/Documents/ZakatRegulation_1445.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي العام للزكاة وفق اللائحة التنفيذية لجباية الزكاة {lat}1445{/lat}هـ', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Zakat_General_1445H.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي لمفاهيم الوعاء الزكوي {lat}1445{/lat}هـ', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Zakat%20Base%20Concepts%20Guideline.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي لإضافات الوعاء الزكوي {lat}(1445AH){/lat}', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-For-Zakat-Base-Additions-Zakat-Collection-1445AH.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي لبنود الحسم من الوعاء الزكوي {lat}(1445AH){/lat}', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Deduction-Items-from-Zakat-Base-Zakat-Collection-1445AH.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي لزكاة أنشطة التمويل {lat}(1445AH){/lat}', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Zakat-on-Financing-Activities-Zakat-Collection-1445AH.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الأسئلة الشائعة (نسبة الزكاة للسنة الميلادية)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/FAQ%27s.pdf' },
      { label: '{lat}KPMG{/lat}، {lat}Tax alert: Saudi Minister of Finance approves new zakat implementing regulation{/lat}', url: 'https://kpmg.com/sa/en/insights/tax-insights/tax-alert-saudi-minister-of-finance-approves-new-zakat-implementing-regulation.html' },
      { label: '{lat}EY{/lat}، {lat}Saudi Arabia issues new Executive Regulations for Zakat Collection{/lat}', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-issues-new-executive-regulations-for-zakat-collecti' }
    ]
  }
};
