// 67. Financial feasibility study: what a bank or investor expects, assumptions, cash flows, NPV, IRR, payback and sensitivity, with an illustrative worked example
module.exports = {
  en: {
    slug: 'financial-feasibility-study',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a row of yearly cash flow bars, the first one below the line and the rest above it, with a cyan marker where the cumulative line crosses zero.' },
    date: '2026-12-09',
    title: 'Financial feasibility study: what banks and investors expect, with NPV, IRR, payback and sensitivity',
    metaTitle: 'Financial Feasibility Study: NPV, IRR and Payback',
    dek: 'A feasibility study is read by people whose money is at risk. They look for assumptions they can test, cash flows that tie to the business plan, and a clear answer to what happens if things go worse than planned. This guide shows how to build the financial part, with a fully worked illustrative example.',
    description: 'How to prepare a financial feasibility study: assumptions, cash flows, NPV, IRR, payback and sensitivity analysis, and what banks and investors look for.',
    keywords: [
      'financial feasibility study',
      'feasibility study for bank loan',
      'NPV IRR payback period',
      'how to calculate NPV',
      'sensitivity analysis in feasibility study',
      'project appraisal',
      'discounted payback period'
    ],
    about: ['Financial feasibility study', 'Capital investment appraisal', 'Net present value (NPV)', 'Internal rate of return (IRR)', 'Sensitivity analysis'],
    answer: 'A financial feasibility study tests whether a project can pay for itself and repay its financing. It sets out documented assumptions, projects revenue, costs, investment and working capital into yearly free cash flows, then measures value with net present value (NPV), internal rate of return (IRR) and payback, and stress-tests the result with sensitivity and scenario analysis. Banks add one question: can cash flow service the debt?',
    takeaways: [
      'The assumptions page matters more than the model: every revenue, cost and timing figure should have a source or a stated basis.',
      'NPV estimates the value a project adds; IRR is the discount rate at which NPV is zero; payback shows how long capital is at risk. CFA Institute and ACCA teach all three, and ACCA notes that NPV should prevail when NPV and IRR disagree.',
      'Use cash flows, not accounting profit: include capital expenditure, working capital and tax and zakat when paid, and exclude depreciation.',
      'Sensitivity analysis shows how far each key variable can move before NPV turns negative; that margin is what a lender or investor reads first.',
      'A lender also checks debt service capacity year by year; an attractive IRR does not help if year two cannot cover the instalments.'
    ],
    body: [
      { p: 'Owners in Egypt and Saudi Arabia usually commission a feasibility study for one of three reasons: a bank asks for it, an investor asks for it, or the owner wants to decide whether to commit to a new factory, branch or product line. In all three cases the reader is asking the same thing: will this project generate enough cash, soon enough, to justify the money at risk? This guide covers the financial part of a feasibility study. Market and technical studies feed into it, but they are separate disciplines.' },
      { h2: 'What is a financial feasibility study?' },
      { p: 'A financial feasibility study is the part of a project study that translates the market, technical and operating plan into projected financial statements and cash flows, then evaluates whether the project creates value and can meet its financing obligations. Its output is a recommendation supported by NPV, IRR, payback, financing ratios and a sensitivity analysis. The Arab Monetary Fund’s publication on the financial evaluation of investment projects and the investment appraisal material in the ACCA and CFA Institute curricula use the same core tools.' },
      { h2: 'What do banks and investors expect to see?' },
      { p: 'Readers differ in emphasis. An equity investor focuses on return and exit; a bank focuses on repayment and security. Both expect the same building blocks.' },
      { table: {
        caption: 'What banks and investors typically read in a financial feasibility study',
        head: ['Section', 'What it contains', 'What the reader checks'],
        rows: [
          ['Assumptions', 'Prices, volumes, ramp-up, costs, inflation, exchange rate, payment terms, tax and zakat basis', 'Is each assumption sourced or reasoned? Is it consistent with the market study?'],
          ['Investment cost', 'Land, building, equipment, pre-operating costs, contingency, initial working capital', 'Are quotations attached? Is there a contingency?'],
          ['Financing plan', 'Equity, loans, grace periods, instalments, profit rate or interest', 'Is the owner’s equity meaningful? Does the schedule fit the cash flows?'],
          ['Projected statements', 'Income statement, balance sheet and cash flow for each year of the study period', 'Do the three statements tie together?'],
          ['Investment appraisal', 'NPV, IRR, payback and discounted payback', 'Is the discount rate justified? Are cash flows, not profits, discounted?'],
          ['Debt service', 'Cash available for debt service against instalments, year by year', 'Is every year covered, including the ramp-up years?'],
          ['Sensitivity and scenarios', 'Effect of lower prices, lower volumes, higher costs, delays', 'How much can go wrong before the project fails?'],
          ['Break-even', 'Volume or revenue needed to cover fixed costs', 'How far are planned sales above break-even?']
        ]
      } },
      { p: 'Preparing the company side of a bank file, including historical statements and credit reports, is covered in [[blog/financing-readiness-bank-kafalah/|bank financing and Kafalah readiness]].' },
      { h2: 'How do you build the projected cash flows?' },
      { ol: [
        'Write the assumptions on one page, each with its source: a supplier quotation, a signed letter of intent, the market study, a published tariff, or management’s stated estimate.',
        'Build revenue by year from volume and price, with a realistic ramp-up; a new plant rarely sells at full capacity in year one.',
        'Build operating costs: variable costs per unit, fixed costs per year, staffing from a headcount plan.',
        'Add capital expenditure in the year it is paid, including replacement of equipment within the study period.',
        'Add working capital: receivables, inventory and payables from days assumptions. Working capital absorbs cash as sales grow and is released at the end of the project.',
        'Deduct tax and zakat in the year they are paid, on the basis that applies to the company; confirm the current rules with your tax adviser.',
        'Exclude depreciation (it is not a cash flow) and, for the project NPV, exclude financing flows; the discount rate reflects the cost of capital.',
        'Add a terminal value or residual value only if justified, and show results with and without it.'
      ] },
      { h2: 'How do you calculate NPV, IRR and payback?' },
      { p: 'Net present value (NPV) is the sum of the project’s cash flows, each discounted to today at the required rate of return, minus the initial investment. A positive NPV means the project is expected to earn more than the required return. The internal rate of return (IRR) is, in ACCA’s definition, the discount rate which, applied to the project’s cash flows, produces an NPV of nil. Payback is the time until cumulative cash flows recover the investment; it ignores the time value of money, which is why discounted payback, using discounted cash flows, is often shown beside it.' },
      { p: 'Worked example, illustrative and invented for teaching (round currency units, no tax, no terminal value): a project costs 1,000,000 today and generates 300,000 a year for five years. The required rate of return is 12%.' },
      { table: {
        caption: 'Illustrative NPV calculation at 12% (invented figures for teaching; amounts rounded)',
        head: ['Year', 'Cash flow', 'Discount factor at 12%', 'Present value', 'Cumulative present value'],
        rows: [
          ['0', '(1,000,000)', '1.0000', '(1,000,000)', '(1,000,000)'],
          ['1', '300,000', '0.8929', '267,857', '(732,143)'],
          ['2', '300,000', '0.7972', '239,158', '(492,985)'],
          ['3', '300,000', '0.7118', '213,534', '(279,451)'],
          ['4', '300,000', '0.6355', '190,655', '(88,796)'],
          ['5', '300,000', '0.5674', '170,228', '81,433']
        ]
      } },
      { ul: [
        'NPV at 12% = 81,433. Positive, so the project clears the required return.',
        'IRR: the rate at which NPV is zero is about 15.2%, above the 12% required return.',
        'Simple payback = 1,000,000 divided by 300,000 = about 3.3 years.',
        'Discounted payback = 4 years plus 88,796 divided by 170,228 = about 4.5 years.'
      ] },
      { p: 'Choosing the discount rate is a judgement, not a formula. It should reflect the cost of the capital used and the risk of the project; state the basis in the assumptions and show the NPV at more than one rate.' },
      { h2: 'Why is sensitivity analysis the page readers turn to first?' },
      { p: 'Sensitivity analysis changes one variable at a time and measures the effect on NPV. ACCA describes two approaches: find the percentage change in a variable that brings NPV to zero, or measure the change in NPV from a given change in a variable. The variables with the smallest margin are the critical ones.' },
      { p: 'In the example, NPV is 81,433 on present value of inflows of 1,081,433. Annual cash flows can fall by about 7.5% (81,433 divided by 1,081,433) before NPV reaches zero. A 10% fall, to 270,000 a year, gives an NPV of about negative 26,700. That single line tells a reader the project has a thin margin and depends heavily on the volume and price assumptions behind the 300,000.' },
      { ul: [
        'Test price, volume, main input cost, investment cost overrun and a delay of six or twelve months in start-up.',
        'Add scenarios that move several variables together: a base case, a downside and a severe downside.',
        'Remember ACCA’s caution: sensitivity analysis does not assign probabilities, so it shows exposure, not likelihood.',
        'Combine with [[blog/break-even-analysis/|break-even analysis]] to show the margin of safety in volume terms.'
      ] },
      { quote: 'Lenders do not finance the base case. They finance the downside the base case can survive.' },
      { h2: 'How does a bank test debt service capacity?' },
      { p: 'Banks look beyond NPV to whether the project’s cash flow covers its loan instalments every year. The usual measure is the debt service coverage ratio: cash available for debt service divided by principal and profit or interest due. Each bank sets its own minimum and its own definition, so read the term sheet and build the ratio exactly as the bank defines it. Pay special attention to the ramp-up years, where revenue is lowest and instalments may already have started; a grace period that matches the ramp-up is often more valuable than a lower rate.' },
      { h2: 'Which mistakes weaken a feasibility study?' },
      { ul: [
        'Discounting accounting profit instead of cash flow, or forgetting working capital.',
        'Full capacity in year one, and prices that never fall despite new competition.',
        'No contingency on investment cost, and no allowance for start-up delay.',
        'Financing flows mixed into the project cash flows and then discounted again at the cost of capital.',
        'Assumptions with no source, which a credit analyst will simply replace with their own, usually harsher, numbers.'
      ] },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/financial-consulting/|financial consulting team]] builds the financial model, documents the assumptions, computes NPV, IRR, payback and debt service, and prepares the sensitivity and scenario pages for the bank or investor. Our [[services/business-analysis/|business analysis team]] tests the operating assumptions against your historical data. The market and technical studies, any valuation opinion and the lending decision remain with the relevant specialists and the financier. Once the project is approved, its numbers flow into [[blog/how-to-prepare-annual-budget/|the annual budget]] and the [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]].' },
      { p: 'This article is general information as of 9 December 2026. The example is illustrative and invented for teaching; it ignores tax, zakat and inflation for simplicity. Tax and zakat treatment, lender requirements and discount rates must be set for each project.' }
    ],
    faq: [
      { q: 'What is included in a financial feasibility study?', a: 'Documented assumptions, investment cost, financing plan, projected income statements, balance sheets and cash flows, investment appraisal (NPV, IRR, payback), debt service analysis, break-even and sensitivity or scenario analysis, ending with a recommendation.' },
      { q: 'What is the difference between NPV and IRR?', a: 'NPV is an amount: the value the project adds after discounting cash flows at the required return. IRR is a rate: the discount rate that makes NPV zero. When they rank projects differently, ACCA guidance favours NPV.' },
      { q: 'What discount rate should be used in a feasibility study?', a: 'A rate that reflects the cost of the capital used and the risk of the project, often based on the weighted cost of debt and equity plus a risk premium for project-specific risk. State the basis and show results at more than one rate.' },
      { q: 'What do banks look for in a feasibility study?', a: 'Credible assumptions, adequate owner equity, cash flows that cover loan instalments in every year including the ramp-up, sensitivity to lower sales or higher costs, and consistency between the study and the company’s historical records.' },
      { q: 'How long should the study period be?', a: 'Long enough to cover the loan tenor and the main life of the investment, commonly five to ten years for an industrial or commercial project. Longer periods should rely less on precise annual figures and more on clearly stated terminal assumptions.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Capital Investments and Capital Allocation (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/capital-investments-and-capital-allocation' },
      { label: 'ACCA, Technical article: The internal rate of return', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffm/ffm-technical-articles/the-internal-rate-of-return.html' },
      { label: 'ACCA, Student Accountant: The discounted cash flow internal rate of return (Coulthurst)', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/2012s/sa_apr08_coulthurstIRRv2.pdf' },
      { label: 'ACCA, Examiner’s report: Financial Management (FM), December 2023', url: "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f9/examinersreports/D23%20FM%20examiner's%20report.pdf" },
      { label: 'ACCA, Financial Management (FM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f9/studyguides/fm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'Arab Monetary Fund, Financial evaluation of investment projects', url: 'https://www.amf.org.ae/sites/default/files/publications/2022-02/financial-evaluation-of-investment-projects.pdf' }
    ]
  },
  ar: {
    slug: 'financial-feasibility-study',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر صفًا من أعمدة التدفقات النقدية السنوية، أولها تحت الخط والبقية فوقه، وعلامة سماوية حيث يعبر الخط التراكمي الصفر.' },
    date: '2026-12-09',
    title: 'دراسة الجدوى المالية: ماذا يتوقع البنك والمستثمر، مع صافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد',
    metaTitle: 'دراسة الجدوى المالية: صافي القيمة الحالية وفترة الاسترداد',
    dek: 'يقرأ دراسة الجدوى أشخاص أموالهم معرضة للخطر. يبحثون عن افتراضات يمكن اختبارها، وتدفقات نقدية مرتبطة بخطة النشاط، وإجابة واضحة عما يحدث إذا سارت الأمور أسوأ من المخطط. يبين هذا الدليل كيف تبني الجزء المالي من الدراسة، مع مثال توضيحي محلول بالكامل.',
    description: 'كيف تعد دراسة الجدوى المالية: الافتراضات، والتدفقات النقدية المتوقعة، وصافي القيمة الحالية، ومعدل العائد الداخلي، وفترة الاسترداد، وتحليل الحساسية.',
    keywords: [
      'دراسة الجدوى المالية',
      'دراسة جدوى للبنك',
      'صافي القيمة الحالية',
      'معدل العائد الداخلي',
      'فترة الاسترداد',
      'تحليل الحساسية في دراسة الجدوى',
      'التقييم المالي للمشروعات الاستثمارية'
    ],
    about: ['دراسة الجدوى المالية', 'تقييم المشروعات الاستثمارية', 'صافي القيمة الحالية {lat}(NPV){/lat}', 'معدل العائد الداخلي {lat}(IRR){/lat}', 'تحليل الحساسية'],
    answer: 'دراسة الجدوى المالية تختبر هل يستطيع المشروع تغطية تكلفته وسداد تمويله. فهي تعرض افتراضات موثقة، وتسقط الإيرادات والتكاليف والاستثمارات ورأس المال العامل على تدفقات نقدية حرة سنوية، ثم تقيس القيمة بصافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد، وتختبر النتيجة بتحليل الحساسية والسيناريوهات. ويضيف البنك سؤالًا واحدًا: هل يغطي التدفق النقدي خدمة الدين؟',
    takeaways: [
      'صفحة الافتراضات أهم من النموذج: كل رقم للإيرادات والتكاليف والتوقيت يحتاج مصدرًا أو أساسًا معلنًا.',
      'صافي القيمة الحالية يقدّر القيمة التي يضيفها المشروع، ومعدل العائد الداخلي هو معدل الخصم الذي يجعل صافي القيمة الحالية صفرًا، وفترة الاسترداد تبين مدة بقاء رأس المال معرضًا للخطر. ويدرّس معهد {lat}CFA{/lat} وجمعية {lat}ACCA{/lat} المقاييس الثلاثة، وتشير {lat}ACCA{/lat} إلى ترجيح صافي القيمة الحالية عند تعارضه مع معدل العائد الداخلي.',
      'استخدم التدفقات النقدية لا الربح المحاسبي: أدرج المصروفات الرأسمالية ورأس المال العامل والضريبة والزكاة عند سدادها، واستبعد الإهلاك.',
      'تحليل الحساسية يبين إلى أي مدى يمكن لكل متغير رئيسي أن يتحرك قبل أن يصبح صافي القيمة الحالية سالبًا؛ وهذا الهامش أول ما يقرؤه الممول أو المستثمر.',
      'يفحص البنك أيضًا القدرة على خدمة الدين سنة بسنة؛ فمعدل عائد داخلي جذاب لا يفيد إذا عجزت السنة الثانية عن تغطية الأقساط.'
    ],
    body: [
      { p: 'يطلب أصحاب الشركات في مصر والسعودية دراسة الجدوى عادة لأحد ثلاثة أسباب: طلبها البنك، أو طلبها مستثمر، أو أراد المالك أن يقرر هل يلتزم بمصنع أو فرع أو خط منتجات جديد. وفي الحالات الثلاث يسأل القارئ السؤال نفسه: هل سيولّد المشروع نقدية كافية، في وقت مناسب، تبرر الأموال المعرضة للخطر؟ يغطي هذا الدليل الجزء المالي من دراسة الجدوى؛ أما الدراستان السوقية والفنية فتغذيانه، لكنهما تخصصان مستقلان.' },
      { h2: 'ما دراسة الجدوى المالية؟' },
      { p: 'دراسة الجدوى المالية هي الجزء من دراسة المشروع الذي يترجم الخطة السوقية والفنية والتشغيلية إلى قوائم مالية وتدفقات نقدية متوقعة، ثم يقيّم هل يضيف المشروع قيمة ويستطيع الوفاء بالتزامات تمويله. ومخرجها توصية مدعومة بصافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد ونسب التمويل وتحليل الحساسية. وتستخدم مطبوعة صندوق النقد العربي عن التقييم المالي للمشروعات الاستثمارية، ومواد تقييم الاستثمار في مناهج {lat}ACCA{/lat} ومعهد {lat}CFA{/lat}، الأدوات الأساسية نفسها.' },
      { h2: 'ماذا يتوقع البنك والمستثمر أن يجدا في الدراسة؟' },
      { p: 'يختلف القراء في التركيز: المستثمر في رأس المال يركز على العائد والتخارج، والبنك يركز على السداد والضمانات. ويتوقع الاثنان مكونات البناء نفسها.' },
      { table: {
        caption: 'ما يقرؤه البنك والمستثمر عادة في دراسة الجدوى المالية',
        head: ['القسم', 'ما يحتويه', 'ما يفحصه القارئ'],
        rows: [
          ['الافتراضات', 'الأسعار والكميات وفترة التشغيل التدريجي والتكاليف والتضخم وسعر الصرف وشروط السداد وأساس الضريبة والزكاة', 'هل لكل افتراض مصدر أو مبرر؟ هل يتسق مع الدراسة السوقية؟'],
          ['التكاليف الاستثمارية', 'الأرض والمباني والمعدات ومصروفات ما قبل التشغيل والاحتياطي ورأس المال العامل المبدئي', 'هل عروض الأسعار مرفقة؟ هل يوجد احتياطي؟'],
          ['خطة التمويل', 'حقوق الملكية والقروض وفترات السماح والأقساط وهامش الربح أو الفائدة', 'هل مساهمة المالك معتبرة؟ هل يناسب الجدول التدفقات النقدية؟'],
          ['القوائم المتوقعة', 'قائمة الدخل والمركز المالي والتدفقات النقدية لكل سنة من فترة الدراسة', 'هل تترابط القوائم الثلاث؟'],
          ['التقييم الاستثماري', 'صافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد العادية والمخصومة', 'هل معدل الخصم مبرر؟ هل المخصوم تدفقات نقدية لا أرباح؟'],
          ['خدمة الدين', 'النقد المتاح لخدمة الدين مقابل الأقساط سنة بسنة', 'هل كل سنة مغطاة، بما فيها سنوات التشغيل التدريجي؟'],
          ['الحساسية والسيناريوهات', 'أثر انخفاض الأسعار أو الكميات أو ارتفاع التكاليف أو التأخير', 'كم يمكن أن يسوء قبل أن يفشل المشروع؟'],
          ['نقطة التعادل', 'الحجم أو الإيراد اللازم لتغطية التكاليف الثابتة', 'كم تبعد المبيعات المخططة عن نقطة التعادل؟']
        ]
      } },
      { p: 'أما إعداد جانب الشركة من ملف البنك، بما فيه القوائم التاريخية وتقارير الاستعلام الائتماني، فمشروح في [[blog/financing-readiness-bank-kafalah/|الاستعداد للتمويل البنكي وبرنامج كفالة]].' },
      { h2: 'كيف تبني التدفقات النقدية المتوقعة؟' },
      { ol: [
        'اكتب الافتراضات في صفحة واحدة، لكل منها مصدره: عرض سعر من مورد، أو خطاب نوايا موقّع، أو الدراسة السوقية، أو تعرفة منشورة، أو تقدير الإدارة المعلن.',
        'ابنِ الإيرادات سنويًا من الكمية والسعر مع تشغيل تدريجي واقعي؛ فنادرًا ما يبيع مصنع جديد بكامل طاقته في سنته الأولى.',
        'ابنِ تكاليف التشغيل: التكاليف المتغيرة للوحدة، والثابتة سنويًا، والعمالة من خطة الموظفين.',
        'أضف المصروفات الرأسمالية في سنة سدادها، بما فيها إحلال المعدات خلال فترة الدراسة.',
        'أضف رأس المال العامل: الذمم المدينة والمخزون والذمم الدائنة من افتراضات الأيام. يستهلك رأس المال العامل نقدية مع نمو المبيعات، ويُسترد في نهاية المشروع.',
        'اخصم الضريبة والزكاة في سنة سدادهما وفق الأساس المنطبق على الشركة؛ وتحقق من القواعد الحالية مع مستشارك الضريبي.',
        'استبعد الإهلاك (ليس تدفقًا نقديًا)، واستبعد تدفقات التمويل عند حساب صافي القيمة الحالية للمشروع؛ فمعدل الخصم يعكس تكلفة رأس المال.',
        'أضف قيمة نهائية أو متبقية فقط إذا كانت مبررة، واعرض النتائج معها ودونها.'
      ] },
      { h2: 'كيف تحسب صافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد؟' },
      { p: 'صافي القيمة الحالية هو مجموع التدفقات النقدية للمشروع مخصومًا كل منها إلى اليوم بمعدل العائد المطلوب، مطروحًا منه الاستثمار المبدئي. والقيمة الموجبة تعني أن المشروع متوقع أن يحقق أكثر من العائد المطلوب. ومعدل العائد الداخلي، بتعريف {lat}ACCA{/lat}، هو معدل الخصم الذي إذا طُبق على تدفقات المشروع جعل صافي القيمة الحالية صفرًا. وفترة الاسترداد هي المدة حتى تسترد التدفقات التراكمية الاستثمار؛ وهي تتجاهل القيمة الزمنية للنقود، ولذلك تُعرض بجانبها غالبًا فترة الاسترداد المخصومة المحسوبة من التدفقات المخصومة.' },
      { p: 'مثال محلول، توضيحي مختلق لأغراض التعليم (وحدات نقدية مقربة، دون ضريبة ودون قيمة نهائية): مشروع تكلفته {lat}1,000,000{/lat} اليوم، ويولّد {lat}300,000{/lat} سنويًا لمدة خمس سنوات. ومعدل العائد المطلوب {lat}12%{/lat}.' },
      { table: {
        caption: 'حساب توضيحي لصافي القيمة الحالية بمعدل {lat}12%{/lat} (أرقام مختلقة لأغراض التعليم، والمبالغ مقربة)',
        head: ['السنة', 'التدفق النقدي', 'معامل الخصم بمعدل {lat}12%{/lat}', 'القيمة الحالية', 'القيمة الحالية التراكمية'],
        rows: [
          ['{lat}0{/lat}', '({lat}1,000,000{/lat})', '{lat}1.0000{/lat}', '({lat}1,000,000{/lat})', '({lat}1,000,000{/lat})'],
          ['{lat}1{/lat}', '{lat}300,000{/lat}', '{lat}0.8929{/lat}', '{lat}267,857{/lat}', '({lat}732,143{/lat})'],
          ['{lat}2{/lat}', '{lat}300,000{/lat}', '{lat}0.7972{/lat}', '{lat}239,158{/lat}', '({lat}492,985{/lat})'],
          ['{lat}3{/lat}', '{lat}300,000{/lat}', '{lat}0.7118{/lat}', '{lat}213,534{/lat}', '({lat}279,451{/lat})'],
          ['{lat}4{/lat}', '{lat}300,000{/lat}', '{lat}0.6355{/lat}', '{lat}190,655{/lat}', '({lat}88,796{/lat})'],
          ['{lat}5{/lat}', '{lat}300,000{/lat}', '{lat}0.5674{/lat}', '{lat}170,228{/lat}', '{lat}81,433{/lat}']
        ]
      } },
      { ul: [
        'صافي القيمة الحالية بمعدل {lat}12% = 81,433{/lat}. موجب، فالمشروع يتجاوز العائد المطلوب.',
        'معدل العائد الداخلي: المعدل الذي يجعل صافي القيمة الحالية صفرًا نحو {lat}15.2%{/lat}، أعلى من العائد المطلوب {lat}12%{/lat}.',
        'فترة الاسترداد العادية = {lat}1,000,000 ÷ 300,000{/lat} = نحو {lat}3.3{/lat} سنة.',
        'فترة الاسترداد المخصومة = {lat}4{/lat} سنوات زائد ({lat}88,796 ÷ 170,228{/lat}) = نحو {lat}4.5{/lat} سنة.'
      ] },
      { p: 'واختيار معدل الخصم حكم مهني لا معادلة. يجب أن يعكس تكلفة رأس المال المستخدم ومخاطر المشروع؛ فاذكر أساسه في الافتراضات واعرض صافي القيمة الحالية بأكثر من معدل.' },
      { h2: 'لماذا يبدأ القراء بصفحة تحليل الحساسية؟' },
      { p: 'يغيّر تحليل الحساسية متغيرًا واحدًا في كل مرة ويقيس أثره على صافي القيمة الحالية. وتصف {lat}ACCA{/lat} منهجين: إيجاد نسبة التغير في المتغير التي تجعل صافي القيمة الحالية صفرًا، أو قياس تغير صافي القيمة الحالية الناتج عن تغير محدد في المتغير. والمتغيرات ذات الهامش الأصغر هي المتغيرات الحرجة.' },
      { p: 'في المثال، صافي القيمة الحالية {lat}81,433{/lat} مقابل قيمة حالية للتدفقات الداخلة {lat}1,081,433{/lat}. أي أن التدفقات السنوية يمكن أن تنخفض نحو {lat}7.5%{/lat} ({lat}81,433 ÷ 1,081,433{/lat}) قبل أن يبلغ صافي القيمة الحالية الصفر. وانخفاض بنسبة {lat}10%{/lat} إلى {lat}270,000{/lat} سنويًا يعطي صافي قيمة حالية سالبًا بنحو {lat}26,700{/lat}. وهذا السطر وحده يخبر القارئ أن هامش المشروع رقيق، وأنه يعتمد بشدة على افتراضات الكمية والسعر وراء الـ {lat}300,000{/lat}.' },
      { ul: [
        'اختبر السعر والكمية وتكلفة المدخل الرئيسي وتجاوز التكاليف الاستثمارية وتأخر بدء التشغيل ستة أو اثني عشر شهرًا.',
        'أضف سيناريوهات تحرك عدة متغيرات معًا: حالة أساسية، وحالة سلبية، وحالة سلبية حادة.',
        'تذكر تحذير {lat}ACCA{/lat}: تحليل الحساسية لا يضع احتمالات، فهو يبين درجة التعرض لا الاحتمال.',
        'اجمعه مع [[blog/break-even-analysis/|تحليل نقطة التعادل]] لعرض هامش الأمان بالكميات.'
      ] },
      { quote: 'البنوك لا تموّل الحالة الأساسية، بل تموّل الحالة السلبية التي تستطيع الحالة الأساسية أن تصمد أمامها.' },
      { h2: 'كيف يختبر البنك القدرة على خدمة الدين؟' },
      { p: 'ينظر البنك أبعد من صافي القيمة الحالية، إلى هل يغطي التدفق النقدي للمشروع أقساط القرض في كل سنة. والمقياس المعتاد نسبة تغطية خدمة الدين: النقد المتاح لخدمة الدين مقسومًا على الأصل والعائد أو الفائدة المستحقة. وكل بنك يضع حده الأدنى وتعريفه الخاص، فاقرأ مذكرة الشروط وابنِ النسبة كما يعرّفها البنك تمامًا. وانتبه خاصة لسنوات التشغيل التدريجي، حيث الإيرادات في أدنى مستوياتها وقد تكون الأقساط بدأت؛ ففترة سماح تتوافق مع التشغيل التدريجي كثيرًا ما تكون أنفع من سعر أقل.' },
      { h2: 'ما الأخطاء التي تضعف دراسة الجدوى؟' },
      { ul: [
        'خصم الربح المحاسبي بدلًا من التدفق النقدي، أو نسيان رأس المال العامل.',
        'طاقة كاملة في السنة الأولى، وأسعار لا تنخفض أبدًا رغم دخول منافسين.',
        'لا احتياطي للتكاليف الاستثمارية، ولا حساب لتأخر بدء التشغيل.',
        'خلط تدفقات التمويل بتدفقات المشروع ثم خصمها مجددًا بتكلفة رأس المال.',
        'افتراضات بلا مصدر، سيستبدلها محلل الائتمان بأرقامه الخاصة، الأقسى عادة.'
      ] },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يبني [[services/financial-consulting/|فريق الاستشارات المالية]] في {lat}MFT{/lat} النموذج المالي، ويوثق الافتراضات، ويحسب صافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد وخدمة الدين، ويعد صفحات الحساسية والسيناريوهات للبنك أو المستثمر. ويختبر [[services/business-analysis/|فريق تحليل الأعمال]] الافتراضات التشغيلية مقابل بياناتك التاريخية. أما الدراستان السوقية والفنية، وأي رأي في التقييم، وقرار التمويل، فتبقى لدى المتخصصين المعنيين والجهة الممولة. وبعد اعتماد المشروع تنتقل أرقامه إلى [[blog/how-to-prepare-annual-budget/|الموازنة التقديرية]] و[[blog/thirteen-week-cash-flow-forecast/|توقع التدفق النقدي لثلاثة عشر أسبوعًا]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. المثال توضيحي مختلق لأغراض التعليم، ويتجاهل الضريبة والزكاة والتضخم للتبسيط. ويجب تحديد المعالجة الضريبية والزكوية ومتطلبات الممول ومعدلات الخصم لكل مشروع على حدة.' }
    ],
    faq: [
      { q: 'ماذا تتضمن دراسة الجدوى المالية؟', a: 'افتراضات موثقة، والتكاليف الاستثمارية، وخطة التمويل، وقوائم الدخل والمركز المالي والتدفقات النقدية المتوقعة، والتقييم الاستثماري (صافي القيمة الحالية ومعدل العائد الداخلي وفترة الاسترداد)، وتحليل خدمة الدين، ونقطة التعادل، وتحليل الحساسية أو السيناريوهات، وتنتهي بتوصية.' },
      { q: 'ما الفرق بين صافي القيمة الحالية ومعدل العائد الداخلي؟', a: 'صافي القيمة الحالية مبلغ: القيمة التي يضيفها المشروع بعد خصم التدفقات بالعائد المطلوب. ومعدل العائد الداخلي نسبة: معدل الخصم الذي يجعل صافي القيمة الحالية صفرًا. وعندما يختلفان في ترتيب المشروعات ترجّح إرشادات {lat}ACCA{/lat} صافي القيمة الحالية.' },
      { q: 'ما معدل الخصم المستخدم في دراسة الجدوى؟', a: 'معدل يعكس تكلفة رأس المال المستخدم ومخاطر المشروع، وغالبًا يبنى على التكلفة المرجحة للدين وحقوق الملكية مع علاوة لمخاطر المشروع الخاصة. اذكر الأساس واعرض النتائج بأكثر من معدل.' },
      { q: 'ماذا تبحث البنوك عنه في دراسة الجدوى؟', a: 'افتراضات مقنعة، ومساهمة كافية من المالك، وتدفقات نقدية تغطي الأقساط في كل سنة بما فيها التشغيل التدريجي، وحساسية لانخفاض المبيعات أو ارتفاع التكاليف، واتساقًا بين الدراسة والسجلات التاريخية للشركة.' },
      { q: 'كم تكون مدة فترة الدراسة؟', a: 'مدة كافية لتغطية أجل القرض والعمر الرئيسي للاستثمار، وغالبًا من خمس إلى عشر سنوات للمشروع الصناعي أو التجاري. والفترات الأطول يجب أن تعتمد أقل على أرقام سنوية دقيقة وأكثر على افتراضات نهائية واضحة.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Capital Investments and Capital Allocation (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/capital-investments-and-capital-allocation' },
      { label: 'ACCA, Technical article: The internal rate of return', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffm/ffm-technical-articles/the-internal-rate-of-return.html' },
      { label: 'ACCA, Student Accountant: The discounted cash flow internal rate of return (Coulthurst)', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/2012s/sa_apr08_coulthurstIRRv2.pdf' },
      { label: 'ACCA, Examiner’s report: Financial Management (FM), December 2023', url: "https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f9/examinersreports/D23%20FM%20examiner's%20report.pdf" },
      { label: 'ACCA, Financial Management (FM) syllabus and study guide, September 2026 to June 2027', url: 'https://www.accaglobal.com/content/dam/acca/global/PDF-students/acca/f9/studyguides/fm_s26_j27_syllabus_and_study_guide.pdf' },
      { label: 'Arab Monetary Fund, Financial evaluation of investment projects', url: 'https://www.amf.org.ae/sites/default/files/publications/2022-02/financial-evaluation-of-investment-projects.pdf' }
    ]
  }
};
