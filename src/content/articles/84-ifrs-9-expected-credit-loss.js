// 84. IFRS 9 expected credit loss for trade receivables: simplified approach, provision matrix, forward-looking adjustment, EAS 47 in Egypt
module.exports = {
  en: {
    slug: 'ifrs-9-expected-credit-loss',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a ranked collection list with a risk gauge beside each customer, with the first account to call today highlighted in cyan.' },
    date: '2026-04-15',
    updated: '2026-12-09',
    title: 'IFRS 9 expected credit loss for trade receivables: the simplified approach and a provision matrix that survives the audit',
    metaTitle: 'IFRS 9 Expected Credit Loss for Trade Receivables',
    dek: 'Most companies in Egypt and Saudi Arabia do not need a bank-style credit model for their receivables. They need a provision matrix built on their own payment history, adjusted for the outlook and documented well. Here is how the IFRS 9 simplified approach works, with an illustrative matrix and the EAS 47 angle.',
    description: 'IFRS 9 expected credit loss for trade receivables: the simplified approach, building a provision matrix, forward-looking adjustments, EAS 47 and tax effects.',
    keywords: [
      'IFRS 9 expected credit loss',
      'IFRS 9 simplified approach trade receivables',
      'provision matrix IFRS 9 example',
      'ECL calculation for receivables',
      'EAS 47 expected credit loss Egypt',
      'forward-looking information ECL',
      'IFRS 9 impairment of trade receivables'
    ],
    about: ['IFRS 9 Financial Instruments', 'Egyptian Accounting Standard No. 47 Financial Instruments', 'Expected credit losses', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'IFRS 9 expected credit loss for trade receivables is usually measured with the simplified approach: the allowance always equals lifetime expected credit losses, without tracking increases in credit risk. Most companies use a provision matrix, applying loss rates by ageing bucket that come from their own historical collections, adjusted for current conditions and reasonable forecasts. Egypt’s EAS 47 follows the same model.',
    takeaways: [
      'IFRS 9 replaced the incurred loss model with an expected credit loss model: an allowance is needed from day one, not only after a customer defaults.',
      'For trade receivables without a significant financing component, the simplified approach is required: the allowance is always lifetime expected credit losses.',
      'A provision matrix is a practical way to measure lifetime losses: group receivables with similar risk, derive historical loss rates by ageing bucket, then adjust for current and forecast conditions.',
      'Egypt’s EAS 47 Financial Instruments is based on IFRS 9; it was postponed with EAS 48 and 49 to periods beginning on 1 January 2021.',
      'In Egypt, provisions are not tax deductible when charged, so the ECL allowance usually creates a deferred tax asset to assess.'
    ],
    body: [
      { p: 'Ask a finance manager in Cairo or Riyadh how the doubtful debts provision is calculated and the answer is often "100% of anything over a year, plus specific customers we are worried about". That approach is easy to explain and hard to defend under IFRS 9 or EAS 47, because it waits for evidence of loss. The expected credit loss model asks a different question: how much of today’s receivables balance do we expect not to collect? This guide explains how to answer it for trade receivables, as of 9 December 2026.' },
      { h2: 'What is IFRS 9 expected credit loss?' },
      { p: 'IFRS 9 Financial Instruments, issued by the IASB, requires impairment of financial assets measured at amortised cost, such as trade receivables, to be based on expected credit losses (ECL). An expected credit loss is the probability-weighted estimate of the cash shortfalls over the relevant period, discounted where material. The model is forward-looking: an allowance is recognised even when no customer has yet failed to pay, because some loss is always expected on a portfolio.' },
      { p: 'Saudi companies apply IFRS 9 as part of IFRS as endorsed by SOCPA. Egyptian companies apply EAS 47 Financial Instruments, introduced with the 2019 amendments to the Egyptian Accounting Standards and based on IFRS 9; Al Borsa reported that its application, together with EAS 48 and EAS 49, was postponed to financial years beginning on 1 January 2021.' },
      { h2: 'What is the simplified approach for trade receivables?' },
      { p: 'The general IFRS 9 model has stages: 12-month ECL while credit risk has not increased significantly, lifetime ECL once it has. For trade receivables and contract assets that do not contain a significant financing component, IFRS 9 requires the simplified approach instead: the loss allowance is always measured at lifetime expected credit losses. For trade receivables with a significant financing component, and for lease receivables, the simplified approach is an accounting policy choice.' },
      { p: 'Because most trade receivables are due within months, lifetime and 12-month losses are close, and the simplified approach removes the need to track significant increases in credit risk customer by customer. That is why almost every non-financial company uses it.' },
      { h2: 'How do you build a provision matrix?' },
      { p: 'IFRS 9 allows practical expedients when measuring ECL, and a provision matrix is the example most guidance uses, including the PwC and Deloitte practical guides listed below. The steps are the same whatever the size of the company.' },
      { ol: [
        'Segment the receivables into groups with similar credit risk: for example government entities, large corporates, distributors, retail customers, related parties. Do not mix a ministry and a small retailer in one matrix.',
        'Choose ageing buckets that match how the business is managed, usually days past due: current, 1 to 30, 31 to 60, 61 to 90, 91 to 180, over 180.',
        'Collect history: two to three years of month-end ageing reports and what was finally collected from each bucket. A reliable [[blog/academy-aging-analysis/|ageing analysis]] is the raw material; if the ageing in the ERP is wrong, the ECL will be wrong.',
        'Compute historical loss rates by tracking how balances in each bucket rolled into older buckets and, eventually, into write-off.',
        'Adjust the historical rates for current conditions and reasonable and supportable forecasts: the economic outlook, the industry, inflation and interest rates, changes in the customer mix or credit terms.',
        'Apply the adjusted rates to the year-end balances, then add or replace with specific assessments for customers in dispute, in legal proceedings or known to be in financial difficulty.'
      ] },
      { h2: 'Illustrative example: a provision matrix for one customer segment' },
      { p: 'The balances and loss rates below are illustrative only. They do not represent loss rates of any industry in Egypt or Saudi Arabia; your rates must come from your own data.' },
      { table: {
        caption: 'Illustrative provision matrix: domestic distributors segment at year-end (currency units)',
        head: ['Ageing bucket', 'Gross balance', 'Adjusted loss rate (illustrative)', 'Expected credit loss'],
        rows: [
          ['Current', '5,000,000', '0.5%', '25,000'],
          ['1 to 30 days past due', '2,000,000', '2%', '40,000'],
          ['31 to 60 days past due', '1,000,000', '5%', '50,000'],
          ['61 to 90 days past due', '500,000', '15%', '75,000'],
          ['91 to 180 days past due', '300,000', '40%', '120,000'],
          ['Over 180 days past due', '200,000', '80%', '160,000'],
          ['Total', '9,000,000', '', '470,000']
        ]
      } },
      { p: 'If the opening allowance for this segment was 400,000 and 30,000 was written off during the year, the charge for the year is 100,000: Dr Impairment loss on receivables 100,000, Cr Allowance for expected credit losses 100,000. Write-offs are charged against the allowance, not directly to profit or loss, once the company has no reasonable expectation of recovery.' },
      { h2: 'How do you add forward-looking information?' },
      { p: 'History alone is not enough. IFRS 9 requires the estimate to reflect reasonable and supportable information about current conditions and forecasts that is available without undue cost or effort. In practice companies adjust the historical loss rates with an overlay linked to a few indicators that have explained past losses, for example GDP growth, inflation, sector indicators or the company’s own collection trend in the last quarter.' },
      { ul: [
        'Keep the overlay simple and explain the link: "losses rose by roughly this much in the last downturn" is evidence; a round percentage with no support is not.',
        'Use the same economic assumptions as the budget, going concern assessment and impairment tests, so the file is consistent.',
        'Record the source of each indicator and its date.',
        'Revisit the overlay each reporting date; leaving last year’s adjustment unchanged in a changed economy is a common finding.'
      ] },
      { h2: 'What changes in Egypt under EAS 47?' },
      { p: 'The ECL mechanics for trade receivables under EAS 47 follow IFRS 9. Two local points matter. First, the FRA lists a Prime Ministerial Decree No. 4575 of 2023 that added an annex to EAS 47 specifying permissible exceptions for measuring credit risk and expected credit losses; read its text to see whether it applies to your entity before relying on it. Second, tax: under Article 24 of the Income Tax Law, as summarised by NPI Egypt, provisions of every kind are not deductible when charged, and a bad debt becomes deductible only when the conditions of Article 28 are met. The ECL charge is therefore added back in the tax computation, and the allowance usually creates a deductible temporary difference. Whether a deferred tax asset is recognised depends on expected future taxable profit, as explained in our guide to [[blog/deferred-tax-ias-12/|deferred tax under IAS 12 and EAS 24]] and in [[blog/egypt-book-tax-adjustments/|Egypt book-tax adjustments]].' },
      { p: 'Saudi companies should treat the zakat effect separately: how provisions are treated in the zakat base follows ZATCA’s zakat regulations, not the accounting standard. Our [[blog/saudi-zakat-base-calculation-example/|zakat base example]] shows where provisions appear.' },
      { h2: 'What do auditors look for in an ECL file?' },
      { ol: [
        'An accurate ageing report that reconciles to the general ledger, with unapplied receipts and credit notes allocated.',
        'Segmentation that reflects real differences in risk, not convenience.',
        'The historical loss rate calculation, reproducible from the data provided.',
        'Support for the forward-looking overlay and its consistency with other management estimates.',
        'Specific assessments for disputed and legal cases, with correspondence.',
        'A back-test: last year’s allowance compared with what was actually lost, explained if the gap is large.'
      ] },
      { p: 'The ECL allowance is one of the main [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]], and its sensitivity to the overlay is often near [[blog/materiality-isa-320-threshold/|materiality]]. Better collections reduce the number itself; our article on [[blog/ai-accounts-receivable-collections/|AI in accounts receivable and collections]] covers the operational side.' },
      { quote: 'A provision matrix is only as good as the ageing report underneath it.' },
      { p: 'MFT prepares ageing reconciliations, provision matrices and ECL documentation for Egyptian companies, and supports Saudi companies with readiness reviews, internal audit support and Odoo configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; the final estimate is management’s, reviewed by your licensed external auditor.' },
      { p: 'This article is general information as of 9 December 2026, not accounting advice for a specific company.' }
    ],
    faq: [
      { q: 'Is the simplified approach optional for trade receivables?', a: 'For trade receivables and contract assets without a significant financing component it is required: the allowance must be lifetime expected credit losses. For trade receivables with a significant financing component and for lease receivables, it is a policy choice.' },
      { q: 'Can we still provide 100% for balances over one year?', a: 'You can, if your data supports a loss rate close to 100% for that bucket, but it cannot be the whole method. Current and younger balances also need an allowance based on expected losses, adjusted for forward-looking information.' },
      { q: 'How many years of history do we need for a provision matrix?', a: 'IFRS 9 does not set a number. Use a period long enough to show how balances behave through the business cycle and recent enough to reflect current customers and terms; many companies use two to three years and explain the choice.' },
      { q: 'Do related party receivables need an ECL allowance?', a: 'Yes, they are in scope. They often have a different risk profile, so assess them separately, considering the related party’s ability to pay and any support arrangements, rather than putting them in the trade matrix.' },
      { q: 'Is the ECL allowance tax deductible in Egypt?', a: 'Not when it is charged. Provisions are added back under the Income Tax Law, and a bad debt is deductible only when the conditions of Article 28 are met. The difference is usually a deductible temporary difference for deferred tax purposes.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IFRS 9 Financial Instruments', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/' },
      { label: 'PwC Switzerland, "IFRS 9 Impairment: Provision Matrix, Practical Guide"', url: 'https://www.pwc.ch/en/publications/2020/IFRS%209%20-%20Impairment%20-%20Provision%20Matrix%20-%20Practical%20Guide.pdf' },
      { label: 'Deloitte, "A Closer Look: Applying the expected credit loss model to trade receivables using a provision matrix"', url: 'https://www.iasplus.com/en/publications/global/a-closer-look/provision-matrix' },
      { label: 'Forvis Mazars, "How to calculate impairment using the IFRS 9 simplified approach"', url: 'https://www.forvismazars.com/za/en/who-we-are/news-and-publications/our-publications/forvis-mazars-messenger/forvis-mazars-messenger-august-2020/how-to-calculate-impairment' },
      { label: 'Financial Regulatory Authority, Egyptian Accounting Standard No. 47 Financial Instruments', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-47-%D8%A7%D9%84%D8%A3%D8%AF%D9%88%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9.pdf' },
      { label: 'Financial Regulatory Authority, Prime Ministerial Decree No. 4575 of 2023 adding an annex to EAS 47', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%82%D8%B1%D8%A7%D8%B1-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D9%88%D8%B2%D8%B1%D8%A7%D8%A1-%D9%85%D9%84%D8%AD%D9%82-47-%D9%82%D8%B1%D8%A7%D8%B1-4575%D9%84%D8%B3%D9%86%D8%A9-2023.pdf' },
      { label: 'Al Borsa News, postponement of EAS 47, 48 and 49 to 1 January 2021 (23 September 2020)', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: 'NPI Egypt, deductible expenses under the Egyptian Income Tax Law', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' }
    ]
  },
  ar: {
    slug: 'ifrs-9-expected-credit-loss',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر قائمة تحصيل مرتبة بجوار كل عميل مؤشر لدرجة خطره، مع أول حساب يُتصل به اليوم مميزًا باللون السماوي.' },
    date: '2026-04-15',
    updated: '2026-12-09',
    title: 'الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat} للذمم المدينة التجارية: النهج المبسط ومصفوفة مخصصات تصمد أمام المراجعة',
    metaTitle: 'الخسائر الائتمانية المتوقعة {lat}IFRS 9{/lat} للذمم المدينة',
    dek: 'معظم الشركات في مصر والمنشآت في السعودية لا تحتاج نموذج ائتمان مصرفيًا لذممها المدينة، بل تحتاج مصفوفة مخصصات مبنية على تاريخ تحصيلها، معدلة بالتوقعات وموثقة جيدًا. نشرح النهج المبسط في {lat}IFRS 9{/lat} بمصفوفة توضيحية، مع زاوية معيار المحاسبة المصري {lat}47{/lat}.',
    description: 'الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat} للذمم المدينة: النهج المبسط ومصفوفة المخصصات والمعلومات المستقبلية ومعيار المحاسبة المصري {lat}47{/lat} والأثر الضريبي.',
    keywords: [
      'الخسائر الائتمانية المتوقعة IFRS 9',
      'النهج المبسط للذمم المدينة التجارية',
      'مصفوفة المخصصات مثال',
      'حساب مخصص الخسائر الائتمانية المتوقعة للعملاء',
      'معيار المحاسبة المصري 47 الخسائر الائتمانية المتوقعة',
      'مخصص الديون المشكوك في تحصيلها وفق المعايير الدولية',
      'المعلومات المستقبلية في الخسائر الائتمانية'
    ],
    about: ['المعيار الدولي للتقرير المالي {lat}9{/lat} الأدوات المالية', 'معيار المحاسبة المصري رقم {lat}47{/lat} الأدوات المالية', 'الخسائر الائتمانية المتوقعة', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'تُقاس الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat} للذمم المدينة التجارية عادة بالنهج المبسط: يساوي المخصص دائمًا الخسائر المتوقعة على مدى العمر، دون تتبع الزيادة في مخاطر الائتمان. وتستخدم معظم الشركات مصفوفة مخصصات تطبق معدلات خسارة لكل فئة عمرية مستخرجة من تاريخ تحصيلها، معدلة بالظروف الحالية والتوقعات المعقولة. ويتبع معيار المحاسبة المصري {lat}47{/lat} النموذج نفسه.',
    takeaways: [
      'استبدل {lat}IFRS 9{/lat} نموذج الخسارة المتكبدة بنموذج الخسارة المتوقعة: المخصص مطلوب من اليوم الأول، لا بعد تعثر العميل فقط.',
      'للذمم التجارية التي لا تتضمن مكون تمويل جوهري يكون النهج المبسط إلزاميًا، ويقاس المخصص دائمًا بالخسائر على مدى العمر.',
      'مصفوفة المخصصات طريقة عملية: جمّع الذمم ذات المخاطر المتشابهة، واستخرج معدلات الخسارة التاريخية لكل فئة عمرية، ثم عدّلها بالظروف الحالية والمتوقعة.',
      'معيار المحاسبة المصري {lat}47{/lat} الأدوات المالية مبني على {lat}IFRS 9{/lat}، وأُجل مع المعيارين {lat}48{/lat} و{lat}49{/lat} إلى الفترات التي تبدأ في {lat}1{/lat} يناير {lat}2021{/lat}.',
      'في مصر لا تُخصم المخصصات ضريبيًا عند تكوينها، لذا ينشأ عن المخصص عادة أصل ضريبي مؤجل يحتاج إلى تقييم.'
    ],
    body: [
      { p: 'اسأل مديرًا ماليًا في القاهرة أو الرياض كيف يُحسب مخصص الديون المشكوك في تحصيلها، وستكون الإجابة غالبًا: "{lat}100%{/lat} من كل ما تجاوز سنة، إضافة إلى عملاء محددين نقلق بشأنهم". هذه الطريقة سهلة الشرح وصعبة الدفاع وفق {lat}IFRS 9{/lat} أو معيار المحاسبة المصري {lat}47{/lat}، لأنها تنتظر دليل الخسارة. أما نموذج الخسائر الائتمانية المتوقعة فيطرح سؤالًا مختلفًا: كم نتوقع ألا نحصّل من رصيد الذمم اليوم؟ يشرح هذا الدليل الإجابة للذمم المدينة التجارية، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat}؟' },
      { p: 'يشترط المعيار {lat}IFRS 9{/lat} "الأدوات المالية"، الصادر عن مجلس معايير المحاسبة الدولية، أن يقوم انخفاض قيمة الأصول المالية المقيسة بالتكلفة المستهلكة، كالذمم المدينة التجارية، على الخسائر الائتمانية المتوقعة. والخسارة الائتمانية المتوقعة تقدير مرجح بالاحتمالات للعجز في التدفقات النقدية خلال الفترة المعنية، مخصومًا إذا كان الأثر جوهريًا. والنموذج تطلعي: يُثبت المخصص حتى لو لم يتعثر أي عميل بعد، لأن المحفظة تحمل دائمًا قدرًا من الخسارة المتوقعة.' },
      { p: 'تطبق المنشآت السعودية {lat}IFRS 9{/lat} ضمن المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين. وتطبق الشركات المصرية معيار المحاسبة المصري {lat}47{/lat} "الأدوات المالية" الصادر ضمن تعديلات {lat}2019{/lat} والمبني على {lat}IFRS 9{/lat}، ونشرت جريدة البورصة أن تطبيقه مع المعيارين {lat}48{/lat} و{lat}49{/lat} أُجل إلى السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2021{/lat}.' },
      { h2: 'ما النهج المبسط للذمم المدينة التجارية؟' },
      { p: 'للنموذج العام في {lat}IFRS 9{/lat} مراحل: خسائر {lat}12{/lat} شهرًا ما دامت مخاطر الائتمان لم تزد زيادة جوهرية، وخسائر العمر بعد ذلك. أما الذمم التجارية وأصول العقود التي لا تتضمن مكون تمويل جوهري فيشترط لها المعيار النهج المبسط: يُقاس المخصص دائمًا بالخسائر الائتمانية المتوقعة على مدى العمر. وللذمم التجارية التي تتضمن مكون تمويل جوهري ولذمم عقود الإيجار، يكون النهج المبسط اختيارًا في السياسة المحاسبية.' },
      { p: 'ولأن معظم الذمم التجارية تستحق خلال أشهر، تتقارب خسائر العمر وخسائر {lat}12{/lat} شهرًا، ويغني النهج المبسط عن تتبع الزيادة الجوهرية في مخاطر الائتمان لكل عميل. ولهذا تستخدمه تقريبًا كل الشركات غير المالية.' },
      { h2: 'كيف تُبنى مصفوفة المخصصات؟' },
      { p: 'يسمح {lat}IFRS 9{/lat} بوسائل عملية لقياس الخسائر المتوقعة، ومصفوفة المخصصات هي المثال الذي تستخدمه معظم الإرشادات، ومنها أدلة {lat}PwC{/lat} و {lat}Deloitte{/lat} المذكورة في المصادر. والخطوات واحدة أيًا كان حجم الشركة.' },
      { ol: [
        'قسّم الذمم إلى مجموعات متشابهة المخاطر: الجهات الحكومية، والشركات الكبرى، والموزعون، وعملاء التجزئة، والأطراف ذات العلاقة. لا تخلط وزارة وتاجر تجزئة صغيرًا في مصفوفة واحدة.',
        'اختر فئات أعمار تطابق طريقة إدارة النشاط، وغالبًا أيام التأخير: غير مستحق، ومن {lat}1{/lat} إلى {lat}30{/lat}، ومن {lat}31{/lat} إلى {lat}60{/lat}، ومن {lat}61{/lat} إلى {lat}90{/lat}، ومن {lat}91{/lat} إلى {lat}180{/lat}، وأكثر من {lat}180{/lat}.',
        'اجمع التاريخ: تقارير أعمار نهاية الشهر لسنتين أو ثلاث، وما حُصّل فعلًا من كل فئة. و[[blog/academy-aging-analysis/|تحليل أعمار الديون]] الموثوق هو المادة الخام، فإن كانت الأعمار في النظام خاطئة جاء المخصص خاطئًا.',
        'احسب معدلات الخسارة التاريخية بتتبع انتقال الأرصدة من كل فئة إلى الفئات الأقدم ثم إلى الإعدام.',
        'عدّل المعدلات التاريخية بالظروف الحالية والتوقعات المعقولة والمؤيدة: النظرة الاقتصادية والقطاع والتضخم وأسعار الفائدة وتغير مزيج العملاء أو شروط الائتمان.',
        'طبّق المعدلات المعدلة على أرصدة نهاية السنة، ثم أضف أو استبدل بتقييم خاص للعملاء محل النزاع أو القضايا أو المعروف تعثرهم.'
      ] },
      { h2: 'مثال توضيحي: مصفوفة مخصصات لشريحة عملاء واحدة' },
      { p: 'الأرصدة ومعدلات الخسارة أدناه توضيحية فقط، ولا تمثل معدلات خسارة لأي قطاع في مصر أو السعودية، ويجب أن تأتي معدلاتك من بياناتك.' },
      { table: {
        caption: 'مصفوفة مخصصات توضيحية: شريحة الموزعين المحليين في نهاية السنة (بوحدات العملة)',
        head: ['الفئة العمرية', 'الرصيد الإجمالي', 'معدل الخسارة المعدل (توضيحي)', 'الخسارة الائتمانية المتوقعة'],
        rows: [
          ['غير مستحق', '{lat}5,000,000{/lat}', '{lat}0.5%{/lat}', '{lat}25,000{/lat}'],
          ['متأخر من {lat}1{/lat} إلى {lat}30{/lat} يومًا', '{lat}2,000,000{/lat}', '{lat}2%{/lat}', '{lat}40,000{/lat}'],
          ['متأخر من {lat}31{/lat} إلى {lat}60{/lat} يومًا', '{lat}1,000,000{/lat}', '{lat}5%{/lat}', '{lat}50,000{/lat}'],
          ['متأخر من {lat}61{/lat} إلى {lat}90{/lat} يومًا', '{lat}500,000{/lat}', '{lat}15%{/lat}', '{lat}75,000{/lat}'],
          ['متأخر من {lat}91{/lat} إلى {lat}180{/lat} يومًا', '{lat}300,000{/lat}', '{lat}40%{/lat}', '{lat}120,000{/lat}'],
          ['متأخر أكثر من {lat}180{/lat} يومًا', '{lat}200,000{/lat}', '{lat}80%{/lat}', '{lat}160,000{/lat}'],
          ['الإجمالي', '{lat}9,000,000{/lat}', '', '{lat}470,000{/lat}']
        ]
      } },
      { p: 'إذا كان المخصص أول المدة لهذه الشريحة {lat}400,000{/lat} وأُعدم منه {lat}30,000{/lat} خلال السنة، فإن عبء السنة {lat}100,000{/lat}: من ح/ خسائر انخفاض قيمة الذمم المدينة {lat}100,000{/lat} إلى ح/ مخصص الخسائر الائتمانية المتوقعة {lat}100,000{/lat}. ويُحمّل الإعدام على المخصص لا على الأرباح أو الخسائر مباشرة، متى لم يعد لدى الشركة توقع معقول للاسترداد.' },
      { h2: 'كيف تضيف المعلومات المستقبلية؟' },
      { p: 'التاريخ وحده لا يكفي. يشترط المعيار أن يعكس التقدير معلومات معقولة ومؤيدة عن الظروف الحالية والتوقعات، متاحة دون تكلفة أو جهد غير مبرر. وعمليًا تعدّل الشركات المعدلات التاريخية بتعديل إضافي مرتبط بمؤشرات قليلة فسرت الخسائر السابقة، مثل نمو الناتج المحلي والتضخم ومؤشرات القطاع أو اتجاه التحصيل لدى الشركة في الربع الأخير.' },
      { ul: [
        'اجعل التعديل بسيطًا واشرح الصلة: "ارتفعت الخسائر بنحو كذا في آخر تباطؤ" دليل، أما نسبة مقربة بلا سند فليست دليلًا.',
        'استخدم الافتراضات الاقتصادية نفسها المستخدمة في الموازنة وتقييم الاستمرارية واختبارات انخفاض القيمة، ليكون الملف متسقًا.',
        'سجّل مصدر كل مؤشر وتاريخه.',
        'أعد النظر في التعديل في تاريخ كل قوائم، فترك تعديل العام الماضي كما هو في اقتصاد متغير ملاحظة متكررة.'
      ] },
      { h2: 'ما الذي يختلف في مصر وفق معيار المحاسبة المصري {lat}47{/lat}؟' },
      { p: 'آليات الخسائر المتوقعة للذمم التجارية في المعيار {lat}47{/lat} تتبع {lat}IFRS 9{/lat}، مع نقطتين محليتين. الأولى أن الهيئة العامة للرقابة المالية تدرج قرار رئيس مجلس الوزراء رقم {lat}4575{/lat} لسنة {lat}2023{/lat} الذي أضاف ملحقًا للمعيار {lat}47{/lat} يحدد استثناءات مسموحًا بها في قياس مخاطر الائتمان والخسائر الائتمانية المتوقعة، فاقرأ نصه لتعرف هل ينطبق على منشأتك قبل الاعتماد عليه. والثانية الضريبة: وفق المادة {lat}24{/lat} من قانون الضريبة على الدخل كما تلخصها {lat}NPI Egypt{/lat}، لا تُخصم المخصصات بأنواعها عند تكوينها، ولا يُخصم الدين المعدوم إلا باستيفاء شروط المادة {lat}28{/lat}. لذا يُضاف عبء المخصص في الحساب الضريبي، وينشأ عن المخصص عادة فرق مؤقت قابل للخصم. والاعتراف بأصل ضريبي مؤجل يتوقف على الأرباح الضريبية المستقبلية المتوقعة، كما نشرح في دليل [[blog/deferred-tax-ias-12/|الضريبة المؤجلة وفق {lat}IAS 12{/lat} والمعيار المصري {lat}24{/lat}]] وفي [[blog/egypt-book-tax-adjustments/|التسويات الضريبية في مصر]].' },
      { p: 'وعلى المنشآت السعودية معالجة الأثر الزكوي بشكل منفصل، فمعالجة المخصصات في الوعاء الزكوي تتبع لوائح الزكاة الصادرة عن هيئة الزكاة والضريبة والجمارك لا المعيار المحاسبي. ويوضح [[blog/saudi-zakat-base-calculation-example/|مثال حساب الوعاء الزكوي]] موضع المخصصات.' },
      { h2: 'ماذا يبحث المراجع في ملف الخسائر المتوقعة؟' },
      { ol: [
        'تقرير أعمار دقيق يطابق الأستاذ العام، مع توزيع المقبوضات غير المخصصة والإشعارات الدائنة.',
        'تقسيم يعكس فروقًا حقيقية في المخاطر لا مجرد سهولة.',
        'احتساب معدلات الخسارة التاريخية بشكل يمكن إعادته من البيانات المقدمة.',
        'سند التعديل المستقبلي واتساقه مع تقديرات الإدارة الأخرى.',
        'التقييم الخاص لحالات النزاع والقضايا مع المراسلات.',
        'اختبار رجعي: مخصص العام الماضي مقارنة بالخسارة الفعلية، مع تفسير الفجوة إن كانت كبيرة.'
      ] },
      { p: 'مخصص الخسائر الائتمانية المتوقعة من أهم [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]]، وحساسيته للتعديل المستقبلي تقترب كثيرًا من [[blog/materiality-isa-320-threshold/|الأهمية النسبية]]. والتحصيل الأفضل يخفض الرقم نفسه، ويتناول مقالنا عن [[blog/ai-accounts-receivable-collections/|الذكاء الاصطناعي في الذمم المدينة والتحصيل]] الجانب التشغيلي.' },
      { quote: 'مصفوفة المخصصات لا تكون أفضل من تقرير الأعمار الذي تقوم عليه.' },
      { p: 'تُعد {lat}MFT{/lat} مطابقات أعمار الديون ومصفوفات المخصصات وتوثيق الخسائر المتوقعة للشركات المصرية، وتدعم المنشآت السعودية بمراجعات الجاهزية ودعم التدقيق الداخلي وإعداد {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة، فالتقدير النهائي للإدارة ويراجعه مراجعك الخارجي المرخص.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لشركة بعينها.' }
    ],
    faq: [
      { q: 'هل النهج المبسط اختياري للذمم التجارية؟', a: 'للذمم التجارية وأصول العقود التي لا تتضمن مكون تمويل جوهري هو إلزامي، ويجب قياس المخصص بخسائر العمر. أما الذمم التي تتضمن مكون تمويل جوهري وذمم عقود الإيجار فهو اختيار في السياسة المحاسبية.' },
      { q: 'هل يمكن الاستمرار في تكوين مخصص {lat}100%{/lat} للأرصدة التي تجاوزت سنة؟', a: 'يمكن ذلك إن كانت بياناتك تدعم معدل خسارة قريبًا من {lat}100%{/lat} لهذه الفئة، لكنه لا يكون المنهج كله. فالأرصدة الحالية والأحدث تحتاج أيضًا إلى مخصص قائم على الخسائر المتوقعة معدل بالمعلومات المستقبلية.' },
      { q: 'كم سنة من البيانات التاريخية تحتاج مصفوفة المخصصات؟', a: 'لا يحدد المعيار عددًا. استخدم فترة طويلة بما يكفي لإظهار سلوك الأرصدة عبر دورة النشاط وحديثة بما يكفي لتعكس العملاء والشروط الحالية، وكثير من الشركات تستخدم سنتين إلى ثلاث وتشرح اختيارها.' },
      { q: 'هل تحتاج أرصدة الأطراف ذات العلاقة إلى مخصص خسائر متوقعة؟', a: 'نعم، فهي ضمن النطاق. وغالبًا لها مخاطر مختلفة، فقيّمها منفصلة مع مراعاة قدرة الطرف ذي العلاقة على السداد وأي ترتيبات دعم، بدل وضعها في مصفوفة العملاء التجاريين.' },
      { q: 'هل مخصص الخسائر المتوقعة واجب الخصم ضريبيًا في مصر؟', a: 'ليس عند تكوينه. تُضاف المخصصات وفق قانون الضريبة على الدخل، ولا يُخصم الدين المعدوم إلا باستيفاء شروط المادة {lat}28{/lat}. والفرق عادة فرق مؤقت قابل للخصم لأغراض الضريبة المؤجلة.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IFRS 9{/lat} الأدوات المالية', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/' },
      { label: '{lat}PwC{/lat} سويسرا، دليل عملي لمصفوفة المخصصات وفق {lat}IFRS 9{/lat}', url: 'https://www.pwc.ch/en/publications/2020/IFRS%209%20-%20Impairment%20-%20Provision%20Matrix%20-%20Practical%20Guide.pdf' },
      { label: '{lat}Deloitte{/lat}، تطبيق نموذج الخسائر الائتمانية المتوقعة على الذمم التجارية باستخدام مصفوفة المخصصات', url: 'https://www.iasplus.com/en/publications/global/a-closer-look/provision-matrix' },
      { label: '{lat}Forvis Mazars{/lat}، حساب انخفاض القيمة بالنهج المبسط في {lat}IFRS 9{/lat}', url: 'https://www.forvismazars.com/za/en/who-we-are/news-and-publications/our-publications/forvis-mazars-messenger/forvis-mazars-messenger-august-2020/how-to-calculate-impairment' },
      { label: 'الهيئة العامة للرقابة المالية، معيار المحاسبة المصري رقم {lat}47{/lat} الأدوات المالية', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%85%D8%B9%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A-%D8%B1%D9%82%D9%85-47-%D8%A7%D9%84%D8%A3%D8%AF%D9%88%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، قرار رئيس مجلس الوزراء رقم {lat}4575{/lat} لسنة {lat}2023{/lat} بإضافة ملحق للمعيار {lat}47{/lat}', url: 'https://fra.gov.eg/wp-content/uploads/2024/03/%D9%82%D8%B1%D8%A7%D8%B1-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D9%88%D8%B2%D8%B1%D8%A7%D8%A1-%D9%85%D9%84%D8%AD%D9%82-47-%D9%82%D8%B1%D8%A7%D8%B1-4575%D9%84%D8%B3%D9%86%D8%A9-2023.pdf' },
      { label: 'جريدة البورصة، تأجيل تطبيق المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} إلى {lat}1{/lat} يناير {lat}2021{/lat} ({lat}23{/lat} سبتمبر {lat}2020{/lat})', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: '{lat}NPI Egypt{/lat}، المصروفات واجبة الخصم وفق قانون الضريبة على الدخل المصري', url: 'https://npiegypt.com/articles/tax-alerts/deductible-expenses-income-tax-egypt' }
    ]
  }
};
