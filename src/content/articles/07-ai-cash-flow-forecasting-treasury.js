// 07. AI for cash-flow forecasting and treasury: methods, features, accuracy measures and a 30-60-90 day start
module.exports = {
  en: {
    slug: 'ai-cash-flow-forecasting-treasury',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a cash balance line that continues as a dashed forecast inside a widening confidence band, with the forecast point being tested highlighted in cyan.' },
    date: '2026-11-30',
    title: 'AI cash-flow forecasting: how to build, test and govern a better forecast',
    metaTitle: 'AI Cash Flow Forecasting: Methods, Accuracy, Governance',
    dek: 'Machine learning can make a 13-week cash forecast sharper, if it learns from the right drivers and is tested against what actually happened. Here is the method, the measures and a 90-day start.',
    description: 'AI cash flow forecasting: direct vs indirect methods, drivers like Ramadan and Eid, back-testing, MAPE and bias, governance and a 30-60-90 day plan.',
    keywords: [
      'AI cash flow forecasting',
      'machine learning cash forecast',
      'cash flow forecast accuracy MAPE',
      'treasury forecasting with AI',
      '13-week cash flow forecast AI',
      'Ramadan effect on cash flow forecast'
    ],
    about: ['Cash-flow forecasting', 'Treasury management', 'Machine learning', 'IAS 7 Statement of Cash Flows', 'NIST AI Risk Management Framework', 'Forecast accuracy (MAPE)'],
    answer: 'AI cash-flow forecasting uses machine learning on your own ledger and bank history to predict receipts and payments, usually week by week for the next 13 weeks. It learns patterns that spreadsheets handle poorly: customer payment habits, seasonality, holidays such as Ramadan and Eid, and currency effects. It must be back-tested against actual cash, measured with accuracy and bias, and owned by a named person.',
    takeaways: [
      'Use the direct method for short-term cash: forecast receipts and payments by line, starting from the reconciled bank balance.',
      'Machine learning helps most on the uncertain lines: customer receipts, variable supplier payments and seasonal swings.',
      'Model Ramadan and Eid as moving calendar features, because their Gregorian dates shift every year.',
      'Back-test before you trust: compare forecasts made in the past with what actually happened, and track both error and bias.',
      'Keep the forecast owned by finance, with documented assumptions and a weekly variance review.'
    ],
    body: [
      { p: 'A cash forecast is only judged on one day: the day the bank balance is lower than expected. Most forecasts we review fail the same way. Payroll, rent and tax are right, because they are fixed. Customer receipts are wrong, because they were typed in as “expected next week” and never compared with what came in. AI cash-flow forecasting is worth the effort precisely on those uncertain lines.' },
      { p: 'This article explains how machine learning fits into a short-term cash forecast, which drivers to model, how to test accuracy honestly, and how to start in 90 days without losing control of the numbers.' },
      { h2: 'What is AI cash-flow forecasting?' },
      { p: 'AI cash-flow forecasting is the use of machine learning models, trained on a company’s own historical receipts, payments and bank balances, to predict future cash flows by category and period, with finance reviewing the forecast, explaining the variances and owning the final numbers. The model proposes; the treasurer or finance manager decides what goes to the board and the bank.' },
      { p: 'It builds on the weekly rolling forecast described in [[blog/thirteen-week-cash-flow-forecast/|how to build a 13-week cash flow forecast from your ledger]]. If you do not have that structure yet, build it first; AI improves a forecast, it does not create the discipline of rolling it forward each week.' },
      { h2: 'What is the difference between direct and indirect cash forecasting?' },
      { p: 'Direct forecasting projects cash receipts and payments line by line, while indirect forecasting starts from forecast profit and adjusts for non-cash items and working capital movements. It is the same distinction IAS 7 draws for the statement of cash flows, where paragraphs 18 and 19 describe the direct and indirect methods for operating cash flows.' },
      { table: {
        caption: 'Direct and indirect cash forecasting compared',
        head: ['Aspect', 'Direct method', 'Indirect method'],
        rows: [
          ['Starts from', 'Reconciled bank balance', 'Forecast profit or loss'],
          ['Built from', 'Receipts and payments by category', 'Profit adjusted for non-cash items and working capital'],
          ['Best horizon', 'Days to about 13 weeks', 'Months to years'],
          ['Use', 'Liquidity, payment timing, covenant headroom', 'Budgeting, funding plans, valuation'],
          ['Where AI helps', 'Timing of customer receipts and variable payments', 'Driver relationships between sales, margin and working capital']
        ]
      } },
      { p: 'For treasury decisions over the next quarter, use the direct method. Reconcile the indirect long-range plan to it at the point where the two horizons meet, so the board does not see two stories about the same cash.' },
      { h2: 'How does machine learning improve the 13-week forecast?' },
      { p: 'Machine learning improves the 13-week forecast by replacing manual guesses on uncertain lines with predictions learned from history, and by updating those predictions every week as new transactions post. Fixed lines stay as they are.' },
      { p: 'Split the forecast into three kinds of line and treat each differently:' },
      { ul: [
        'Contractual and fixed: payroll, rent, loan instalments, known tax payments. Use the schedule; no model needed.',
        'Driven by open documents: receipts from open invoices and payments on approved bills. Use predicted payment dates per invoice, the approach in [[blog/ai-accounts-receivable-collections/|AI in accounts receivable and collections]].',
        'Not yet invoiced: future sales receipts and variable purchases. Use time-series models with seasonality and calendar features, and keep sales input from the commercial team.'
      ] },
      { p: 'The gain usually comes from the second and third groups. A customer who has paid fifteen days late on every invoice for two years will probably do so again, and a model that knows it beats a spreadsheet that assumes the due date.' },
      { h2: 'Which features should an AI cash forecast use?' },
      { p: 'An AI cash forecast should use features that explain when cash actually moves, starting with what is already in the ledger and the bank. Each feature should have a business reason a treasurer could explain to the board.' },
      { ul: [
        'Seasonality: day of week, day of month, month-end and quarter-end patterns, and annual peaks in your sector.',
        'Payment behaviour: each major customer’s historical delay beyond terms, and your own supplier payment runs.',
        'Public holidays and religious calendars: Ramadan, Eid al-Fitr and Eid al-Adha change sales patterns, working hours, salary advance timing and collection speed for many businesses in Egypt and Saudi Arabia. Their Gregorian dates move earlier each year because they follow the Hijri calendar, so encode them as moving events, not fixed months.',
        'Bank and settlement timing: weekends and bank holidays that push settlements, and card or wallet settlement delays.',
        'Foreign currency: receipts and payments in foreign currency, the exchange rate assumptions applied, and the timing of large import payments.',
        'Known events: tax payment dates, dividend decisions, capital expenditure approvals and loan drawdowns.'
      ] },
      { p: 'A common mistake is to model Ramadan as a fixed month in the Gregorian year. A model trained that way learns the wrong lesson from history and moves the effect to the wrong weeks.' },
      { h2: 'How do you measure cash forecast accuracy?' },
      { p: 'You measure cash forecast accuracy by comparing each forecast with the actual cash that later moved, for the same category and period, and summarising the errors with a few standard measures. Use more than one, because each hides something.' },
      { table: {
        caption: 'Forecast accuracy measures and what they tell you',
        head: ['Measure', 'How it is calculated', 'What it shows', 'Watch out for'],
        rows: [
          ['MAPE (mean absolute percentage error)', 'Average of absolute error divided by actual, across periods', 'Typical size of error in percentage terms', 'Breaks down when actuals are near zero; small weeks dominate'],
          ['WAPE (weighted absolute percentage error)', 'Sum of absolute errors divided by sum of actuals', 'Error weighted by the size of the flows', 'Can hide poor accuracy on small but critical lines'],
          ['Bias (mean error)', 'Average of forecast minus actual', 'Whether you are consistently optimistic or pessimistic', 'Positive and negative errors cancel, so read it with MAPE or WAPE'],
          ['Balance error by week', 'Forecast closing balance minus actual closing balance', 'What the board cares about: the cash position', 'Errors accumulate over the horizon']
        ]
      } },
      { p: 'A worked example without currency: if receipts in three weeks were forecast 10 percent above, 5 percent below and 15 percent above the actual amounts, MAPE is the average of 10, 5 and 15, which is 10 percent. Bias is positive, because two of three weeks were over-forecast. A forecast that is persistently optimistic on receipts is the one that surprises you.' },
      { h3: 'What is back-testing a cash forecast?' },
      { p: 'Back-testing is running the model as if you were standing at past dates, using only the data available on each date, and comparing its forecasts with what then happened. Rolling the start date forward week by week gives an honest picture of how the model would have performed. Compare it with your current method, and with a naive forecast such as “same as the same week last year”. If the model does not beat both on past data, it should not run your treasury.' },
      { h2: 'How should an AI cash forecast be governed?' },
      { p: 'An AI cash forecast should be governed like any other key estimate: a named owner, documented assumptions, regular comparison with actuals and clear limits on what the model can change. NIST’s AI Risk Management Framework (AI RMF 1.0, January 2023) offers a voluntary structure of four functions, govern, map, measure and manage, and ISO/IEC 42001:2023 sets requirements for an AI management system for organisations that want a certifiable approach.' },
      { ul: [
        'Owner: the finance manager or treasurer signs the forecast; the model is a tool they use.',
        'Assumptions log: every manual override, with the reason and who made it.',
        'Weekly variance review: actual against forecast by category, with the three largest variances explained.',
        'Model change control: retraining, new features or new data sources are recorded and back-tested before use.',
        'Data access: read-only access to the ledger and bank data, as described in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo]].',
        'Board view: report the forecast with its recent accuracy and bias, so readers know how much to trust it.'
      ] },
      { p: 'The same evidence discipline applies as elsewhere in finance: every number in a narrative must trace to a source, as set out in [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].' },
      { h2: 'How do you start AI cash forecasting in 30, 60 and 90 days?' },
      { p: 'Start small and measured: build the base forecast, add a model to one uncertain line, then widen once the back-test proves the gain.' },
      { h3: 'Days 1 to 30: foundation' },
      { ol: [
        'Reconcile bank accounts to the ledger up to date; see [[blog/odoo-20-bank-reconciliation-and-bill-payments/|bank reconciliation and bill payments in Odoo 20]].',
        'Build or clean the 13-week direct forecast by category, with a weekly roll-forward routine.',
        'Extract at least two years of history: invoices with due and paid dates, bills, payroll, tax payments and bank lines.',
        'Start recording actual against forecast every week, even before any model exists.'
      ] },
      { h3: 'Days 31 to 60: first model' },
      { ol: [
        'Pick the line with the largest unexplained variance, usually customer receipts.',
        'Train a model on payment behaviour and calendar features, including Ramadan and Eid as moving events.',
        'Back-test it against the current method and a naive forecast over the past year.',
        'Run it in parallel for four weeks without changing the official forecast.'
      ] },
      { h3: 'Days 61 to 90: adopt and govern' },
      { ol: [
        'Adopt the model for that line only if it beat both comparisons in back-test and in parallel run.',
        'Write the governance note: owner, overrides, review cadence, change control.',
        'Report accuracy and bias to management monthly.',
        'Choose the next line to model, and repeat.'
      ] },
      { p: 'MFT supports finance teams with forecasting and treasury routines as part of our [[services/virtual-cfo/|Virtual CFO service]], where the forecast is reviewed weekly with the owner, not left to run on its own.' }
    ],
    faq: [
      { q: 'Is machine learning better than a spreadsheet for cash forecasting?', a: 'Only on lines where history predicts the future, such as customer receipts and seasonal sales. For fixed lines like payroll and rent, a schedule is just as accurate and easier to explain. Prove the gain with a back-test before you switch.' },
      { q: 'What is a good MAPE for a cash flow forecast?', a: 'There is no universal threshold, because accuracy depends on the business, the horizon and the line being forecast. Set your own baseline from your current method and aim to improve on it. Track bias alongside MAPE, since a persistently optimistic forecast is more dangerous than a noisy one.' },
      { q: 'How much history do we need for AI cash forecasting?', a: 'Two years of transaction history is a practical minimum, because the model needs to see each season and holiday at least twice. Ramadan and Eid move through the Gregorian year, so more history helps the model separate their effect from ordinary monthly patterns.' },
      { q: 'Can AI forecast cash for a new product or customer?', a: 'Not well on its own, because there is no history to learn from. Use the commercial team’s estimate or the behaviour of similar customers, and mark the line as judgement-based in the forecast. Replace it with model output once real data accumulates.' },
      { q: 'Who should own an AI-generated cash forecast?', a: 'The finance manager or treasurer, not the model or the IT team. The owner reviews variances, approves overrides and presents the forecast to the board and the bank. The model is a tool inside that process.' }
    ],
    sources: [
      { label: 'IFRS Foundation, "IAS 7 Statement of Cash Flows" (paragraphs 18 and 19)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/ias7.html' },
      { label: 'NIST, Artificial Intelligence Risk Management Framework (AI RMF 1.0), NIST AI 100-1 (January 2023)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' },
      { label: 'ISO, ISO/IEC 42001:2023 Information technology, Artificial intelligence, Management system', url: 'https://www.iso.org/standard/42001' },
      { label: 'Odoo 20.0 documentation, "Bank synchronization"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/bank_synchronization.html' }
    ]
  },
  ar: {
    slug: 'ai-cash-flow-forecasting-treasury',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر خط رصيد نقدي يمتد كتنبؤ متقطع داخل نطاق ثقة يتسع، مع نقطة التنبؤ المختبرة مميزة باللون السماوي.' },
    date: '2026-11-30',
    title: 'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي: كيف تبني تنبؤًا أدق وتختبره وتحكمه',
    metaTitle: 'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي',
    dek: 'التعلم الآلي يجعل تنبؤ النقدية لثلاثة عشر أسبوعًا أدق، إذا تعلم من المحركات الصحيحة واختُبر مقابل ما حدث فعلًا. هذه هي الطريقة والمقاييس وخطة بداية في {lat}90{/lat} يومًا.',
    description: 'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي: الطريقة المباشرة وغير المباشرة، وأثر رمضان والعيد، والاختبار الرجعي، ومقياس {lat}MAPE{/lat} والانحياز، والحوكمة، وخطة {lat}30-60-90{/lat} يومًا.',
    keywords: [
      'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي',
      'توقع التدفق النقدي',
      'دقة تنبؤ النقدية {lat}MAPE{/lat}',
      'إدارة الخزينة بالذكاء الاصطناعي',
      'تنبؤ النقدية لثلاثة عشر أسبوعًا',
      'أثر رمضان على التدفقات النقدية'
    ],
    about: ['التنبؤ بالتدفقات النقدية', 'إدارة الخزينة', 'التعلم الآلي', 'معيار المحاسبة الدولي {lat}IAS 7{/lat} قائمة التدفقات النقدية', 'إطار {lat}NIST{/lat} لإدارة مخاطر الذكاء الاصطناعي', 'دقة التنبؤ ({lat}MAPE{/lat})'],
    answer: 'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي يستخدم التعلم الآلي على تاريخ دفاترك وحساباتك البنكية لتوقع المقبوضات والمدفوعات، أسبوعًا بأسبوع غالبًا للأسابيع الثلاثة عشر القادمة. ويتعلم أنماطًا تعجز عنها الجداول اليدوية: عادات سداد العملاء، والموسمية، والمناسبات مثل رمضان والعيد، وأثر العملات. ويجب اختباره رجعيًا مقابل النقدية الفعلية، وقياس دقته وانحيازه، وأن يكون له مالك مسمّى.',
    takeaways: [
      'استخدم الطريقة المباشرة للنقدية قصيرة الأجل: توقع المقبوضات والمدفوعات بندًا بندًا بدءًا من الرصيد البنكي المسوّى.',
      'يفيد التعلم الآلي أكثر في البنود غير المؤكدة: تحصيلات العملاء، ومدفوعات الموردين المتغيرة، والتقلبات الموسمية.',
      'عامل رمضان والعيد كمناسبات متحركة في التقويم، لأن تواريخهما الميلادية تتغير كل سنة.',
      'اختبر رجعيًا قبل أن تثق: قارن تنبؤات صُنعت في الماضي بما حدث فعلًا، وتتبع الخطأ والانحياز معًا.',
      'يبقى التنبؤ ملكًا للإدارة المالية، بافتراضات موثقة ومراجعة أسبوعية للفروق.'
    ],
    body: [
      { p: 'تنبؤ النقدية يُحكم عليه في يوم واحد: اليوم الذي يكون فيه الرصيد البنكي أقل من المتوقع. وأغلب التنبؤات التي نراجعها تفشل بالطريقة نفسها. الرواتب والإيجار والضرائب صحيحة لأنها ثابتة. أما تحصيلات العملاء فخاطئة، لأنها كُتبت «متوقع الأسبوع القادم» ولم تُقارن قط بما ورد فعلًا. وفي هذه البنود غير المؤكدة تحديدًا يستحق التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي الجهد.' },
      { p: 'يشرح هذا المقال موقع التعلم الآلي في تنبؤ النقدية قصير الأجل، والمحركات التي تُنمذج، وكيف تختبر الدقة بأمانة، وكيف تبدأ في {lat}90{/lat} يومًا دون أن تفقد السيطرة على الأرقام.' },
      { h2: 'ما التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي؟' },
      { p: 'التنبؤ بالتدفقات النقدية بالذكاء الاصطناعي هو استخدام نماذج تعلم آلي مدربة على مقبوضات الشركة ومدفوعاتها وأرصدتها البنكية التاريخية لتوقع التدفقات النقدية المستقبلية حسب الفئة والفترة، على أن تراجع الإدارة المالية التنبؤ وتفسر الفروق وتملك الأرقام النهائية. النموذج يقترح، والمدير المالي أو أمين الخزينة يقرر ما يذهب إلى مجلس الإدارة والبنك.' },
      { p: 'وهو يبني على التنبؤ الأسبوعي المتجدد الذي شرحناه في [[blog/thirteen-week-cash-flow-forecast/|كيف تبني تنبؤ نقدية لثلاثة عشر أسبوعًا من دفاترك]]. فإن لم يكن لديك هذا الهيكل بعد فابنه أولًا؛ فالذكاء الاصطناعي يحسّن التنبؤ ولا يصنع انضباط تحديثه كل أسبوع.' },
      { h2: 'ما الفرق بين الطريقة المباشرة وغير المباشرة في تنبؤ النقدية؟' },
      { p: 'الطريقة المباشرة تتوقع المقبوضات والمدفوعات النقدية بندًا بندًا، أما غير المباشرة فتبدأ من الربح المتوقع وتعدله بالبنود غير النقدية وحركة رأس المال العامل. وهو التمييز نفسه الذي يضعه المعيار {lat}IAS 7{/lat} لقائمة التدفقات النقدية، إذ تصف الفقرتان {lat}18{/lat} و{lat}19{/lat} الطريقتين المباشرة وغير المباشرة للتدفقات التشغيلية.' },
      { table: {
        caption: 'مقارنة بين الطريقة المباشرة وغير المباشرة في تنبؤ النقدية',
        head: ['الجانب', 'الطريقة المباشرة', 'الطريقة غير المباشرة'],
        rows: [
          ['تبدأ من', 'الرصيد البنكي المسوّى', 'الربح أو الخسارة المتوقعة'],
          ['تُبنى من', 'المقبوضات والمدفوعات حسب الفئة', 'الربح معدلًا بالبنود غير النقدية ورأس المال العامل'],
          ['الأفق الأنسب', 'من أيام إلى نحو {lat}13{/lat} أسبوعًا', 'من شهور إلى سنوات'],
          ['الاستخدام', 'السيولة، وتوقيت المدفوعات، وهامش التعهدات البنكية', 'الموازنة، وخطط التمويل، والتقييم'],
          ['أين يفيد الذكاء الاصطناعي', 'توقيت تحصيلات العملاء والمدفوعات المتغيرة', 'العلاقات بين المبيعات والهامش ورأس المال العامل']
        ]
      } },
      { p: 'لقرارات الخزينة في الربع القادم استخدم الطريقة المباشرة. وطابق الخطة طويلة الأجل غير المباشرة معها عند النقطة التي يلتقي فيها الأفقان، حتى لا يرى مجلس الإدارة روايتين عن النقدية نفسها.' },
      { h2: 'كيف يحسّن التعلم الآلي تنبؤ الأسابيع الثلاثة عشر؟' },
      { p: 'يحسّن التعلم الآلي تنبؤ الأسابيع الثلاثة عشر باستبدال التخمين اليدوي في البنود غير المؤكدة بتوقعات متعلمة من التاريخ، وبتحديث هذه التوقعات كل أسبوع مع ترحيل معاملات جديدة. أما البنود الثابتة فتبقى كما هي.' },
      { p: 'قسّم التنبؤ إلى ثلاثة أنواع من البنود وعامل كلًا منها بطريقة مختلفة:' },
      { ul: [
        'تعاقدية وثابتة: الرواتب، والإيجار، وأقساط القروض، والمدفوعات الضريبية المعروفة. استخدم الجدول الزمني، ولا حاجة إلى نموذج.',
        'مرتبطة بمستندات مفتوحة: تحصيلات الفواتير المفتوحة ومدفوعات فواتير الموردين المعتمدة. استخدم مواعيد السداد المتوقعة لكل فاتورة، كما في [[blog/ai-accounts-receivable-collections/|الذكاء الاصطناعي في الذمم المدينة والتحصيل]].',
        'لم تُفوتر بعد: تحصيلات المبيعات المستقبلية والمشتريات المتغيرة. استخدم نماذج السلاسل الزمنية مع الموسمية وخصائص التقويم، واحتفظ بمدخلات الفريق التجاري.'
      ] },
      { p: 'والمكسب يأتي غالبًا من المجموعتين الثانية والثالثة. فالعميل الذي سدد متأخرًا خمسة عشر يومًا في كل فاتورة طوال سنتين سيفعلها على الأرجح مرة أخرى، والنموذج الذي يعرف ذلك يتفوق على جدول يفترض تاريخ الاستحقاق.' },
      { h2: 'ما الخصائص التي يستخدمها تنبؤ النقدية بالذكاء الاصطناعي؟' },
      { p: 'يجب أن يستخدم تنبؤ النقدية بالذكاء الاصطناعي خصائص تفسر متى تتحرك النقدية فعلًا، بدءًا مما في الدفاتر والبنك. ولكل خاصية سبب تجاري يستطيع أمين الخزينة شرحه لمجلس الإدارة.' },
      { ul: [
        'الموسمية: يوم الأسبوع، ويوم الشهر، وأنماط نهاية الشهر والربع، وذروات السنة في قطاعك.',
        'سلوك السداد: تأخر كل عميل رئيسي التاريخي عن شروط السداد، ودورات سداد الموردين لديك.',
        'العطلات الرسمية والتقويم الهجري: رمضان وعيد الفطر وعيد الأضحى تغيّر أنماط المبيعات وساعات العمل وتوقيت صرف السلف والرواتب وسرعة التحصيل لدى كثير من الشركات في مصر والسعودية. وتواريخها الميلادية تتقدم كل سنة لأنها تتبع التقويم الهجري، فعرّفها كمناسبات متحركة لا كأشهر ثابتة.',
        'توقيت البنوك والتسويات: عطلات نهاية الأسبوع والعطلات البنكية التي تؤخر التسويات، وتأخر تسوية البطاقات والمحافظ الإلكترونية.',
        'العملات الأجنبية: المقبوضات والمدفوعات بالعملة الأجنبية، وافتراضات سعر الصرف المطبقة، وتوقيت مدفوعات الاستيراد الكبيرة.',
        'أحداث معروفة: مواعيد سداد الضرائب، وقرارات توزيع الأرباح، واعتمادات الإنفاق الرأسمالي، وسحب القروض.'
      ] },
      { p: 'ومن الأخطاء الشائعة نمذجة رمضان كشهر ثابت في السنة الميلادية. فالنموذج المدرب بهذه الطريقة يتعلم الدرس الخطأ من التاريخ وينقل الأثر إلى الأسابيع الخطأ.' },
      { h2: 'كيف تقيس دقة تنبؤ التدفقات النقدية؟' },
      { p: 'تقيس دقة تنبؤ النقدية بمقارنة كل تنبؤ بالنقدية الفعلية التي تحركت لاحقًا، للفئة والفترة نفسيهما، ثم تلخيص الأخطاء ببضعة مقاييس معيارية. واستخدم أكثر من مقياس، لأن كلًا منها يخفي شيئًا.' },
      { table: {
        caption: 'مقاييس دقة التنبؤ وما يخبرك به كل منها',
        head: ['المقياس', 'طريقة الحساب', 'ما يُظهره', 'انتبه إلى'],
        rows: [
          ['{lat}MAPE{/lat} (متوسط نسبة الخطأ المطلق)', 'متوسط الخطأ المطلق مقسومًا على الفعلي عبر الفترات', 'الحجم المعتاد للخطأ كنسبة مئوية', 'يختل حين يقترب الفعلي من الصفر، فتطغى الأسابيع الصغيرة'],
          ['{lat}WAPE{/lat} (نسبة الخطأ المطلق المرجحة)', 'مجموع الأخطاء المطلقة مقسومًا على مجموع الفعلي', 'الخطأ مرجحًا بحجم التدفقات', 'قد يخفي ضعف الدقة في بنود صغيرة لكنها حرجة'],
          ['الانحياز (متوسط الخطأ)', 'متوسط التنبؤ ناقص الفعلي', 'هل أنت متفائل أو متشائم باستمرار', 'الأخطاء الموجبة والسالبة تلغي بعضها، فاقرأه مع {lat}MAPE{/lat} أو {lat}WAPE{/lat}'],
          ['خطأ الرصيد لكل أسبوع', 'الرصيد الختامي المتوقع ناقص الرصيد الختامي الفعلي', 'ما يهم مجلس الإدارة: المركز النقدي', 'الأخطاء تتراكم على امتداد الأفق']
        ]
      } },
      { p: 'مثال محسوب بلا عملات: إذا كان تنبؤ التحصيلات في ثلاثة أسابيع أعلى من الفعلي بنسبة {lat}10%{/lat}، ثم أقل بنسبة {lat}5%{/lat}، ثم أعلى بنسبة {lat}15%{/lat}، فإن {lat}MAPE{/lat} هو متوسط {lat}10{/lat} و{lat}5{/lat} و{lat}15{/lat}، أي {lat}10%{/lat}. والانحياز موجب لأن أسبوعين من ثلاثة كانا أعلى من الفعلي. والتنبؤ المتفائل باستمرار في التحصيلات هو الذي يفاجئك.' },
      { h3: 'ما الاختبار الرجعي لتنبؤ النقدية؟' },
      { p: 'الاختبار الرجعي هو تشغيل النموذج كأنك تقف في تواريخ سابقة، باستخدام البيانات المتاحة في كل تاريخ فقط، ثم مقارنة تنبؤاته بما حدث بعد ذلك. وتحريك تاريخ البداية أسبوعًا بعد أسبوع يعطي صورة أمينة لما كان سيحققه النموذج. قارنه بطريقتك الحالية، وبتنبؤ ساذج مثل «مثل الأسبوع نفسه من العام الماضي». فإن لم يتفوق النموذج على الاثنين في البيانات السابقة فلا ينبغي أن يدير خزينتك.' },
      { h2: 'كيف يُحكم تنبؤ النقدية المبني على الذكاء الاصطناعي؟' },
      { p: 'يُحكم تنبؤ النقدية بالذكاء الاصطناعي كأي تقدير رئيسي آخر: مالك مسمّى، وافتراضات موثقة، ومقارنة منتظمة بالفعلي، وحدود واضحة لما يستطيع النموذج تغييره. ويقدم إطار إدارة مخاطر الذكاء الاصطناعي من {lat}NIST{/lat} ({lat}AI RMF 1.0{/lat}، يناير {lat}2023{/lat}) هيكلًا طوعيًا من أربع وظائف: الحوكمة، والتحديد، والقياس، والإدارة. ويضع المعيار {lat}ISO/IEC 42001:2023{/lat} متطلبات نظام إدارة الذكاء الاصطناعي للمنشآت التي تريد مدخلًا قابلًا للاعتماد.' },
      { ul: [
        'المالك: المدير المالي أو أمين الخزينة يوقّع التنبؤ، والنموذج أداة يستخدمها.',
        'سجل الافتراضات: كل تعديل يدوي بسببه ومن أجراه.',
        'مراجعة أسبوعية للفروق: الفعلي مقابل التنبؤ حسب الفئة، مع تفسير أكبر ثلاثة فروق.',
        'ضبط تغيير النموذج: إعادة التدريب أو الخصائص الجديدة أو مصادر البيانات الجديدة تُسجل وتُختبر رجعيًا قبل الاستخدام.',
        'الوصول إلى البيانات: صلاحية قراءة فقط على الدفاتر والبيانات البنكية، كما في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat}]].',
        'عرض مجلس الإدارة: قدّم التنبؤ مع دقته وانحيازه الأخيرين، ليعرف القارئ إلى أي حد يثق به.'
      ] },
      { p: 'وينطبق هنا انضباط الدليل نفسه المطبق في بقية الإدارة المالية: كل رقم في أي سرد يجب أن يعود إلى مصدره، كما في [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مسار التدقيق لمخرجات الذكاء الاصطناعي]].' },
      { h2: 'كيف تبدأ التنبؤ بالنقدية بالذكاء الاصطناعي في {lat}30{/lat} و{lat}60{/lat} و{lat}90{/lat} يومًا؟' },
      { p: 'ابدأ صغيرًا ومقيسًا: ابنِ التنبؤ الأساسي، وأضف نموذجًا لبند واحد غير مؤكد، ثم وسّع حين يثبت الاختبار الرجعي المكسب.' },
      { h3: 'الأيام من {lat}1{/lat} إلى {lat}30{/lat}: الأساس' },
      { ol: [
        'سوِّ الحسابات البنكية مع الدفاتر حتى تاريخه؛ راجع [[blog/odoo-20-bank-reconciliation-and-bill-payments/|التسوية البنكية وسداد الفواتير في {lat}Odoo 20{/lat}]].',
        'ابنِ تنبؤ الأسابيع الثلاثة عشر بالطريقة المباشرة حسب الفئة أو نظّفه، مع روتين تحديث أسبوعي.',
        'استخرج تاريخ سنتين على الأقل: الفواتير بتواريخ الاستحقاق والسداد، وفواتير الموردين، والرواتب، والمدفوعات الضريبية، والحركات البنكية.',
        'ابدأ تسجيل الفعلي مقابل التنبؤ كل أسبوع، حتى قبل وجود أي نموذج.'
      ] },
      { h3: 'الأيام من {lat}31{/lat} إلى {lat}60{/lat}: النموذج الأول' },
      { ol: [
        'اختر البند صاحب أكبر فرق غير مفسر، وغالبًا تحصيلات العملاء.',
        'درّب نموذجًا على سلوك السداد وخصائص التقويم، ومنها رمضان والعيد كمناسبات متحركة.',
        'اختبره رجعيًا مقابل الطريقة الحالية والتنبؤ الساذج على السنة الماضية.',
        'شغّله بالتوازي أربعة أسابيع دون تغيير التنبؤ الرسمي.'
      ] },
      { h3: 'الأيام من {lat}61{/lat} إلى {lat}90{/lat}: الاعتماد والحوكمة' },
      { ol: [
        'اعتمد النموذج لهذا البند فقط إذا تفوق على المقارنتين في الاختبار الرجعي والتشغيل الموازي.',
        'اكتب مذكرة الحوكمة: المالك، والتعديلات اليدوية، ودورية المراجعة، وضبط التغيير.',
        'قدّم الدقة والانحياز للإدارة شهريًا.',
        'اختر البند التالي للنمذجة، وكرر.'
      ] },
      { p: 'تدعم {lat}MFT{/lat} الفرق المالية في روتين التنبؤ والخزينة ضمن [[services/virtual-cfo/|خدمة المدير المالي الافتراضي]]، حيث يُراجع التنبؤ أسبوعيًا مع مالكه ولا يُترك يعمل وحده.' }
    ],
    faq: [
      { q: 'هل التعلم الآلي أفضل من جداول البيانات في تنبؤ النقدية؟', a: 'فقط في البنود التي يتنبأ فيها التاريخ بالمستقبل، مثل تحصيلات العملاء والمبيعات الموسمية. أما البنود الثابتة كالرواتب والإيجار فالجدول الزمني دقيق بالقدر نفسه وأسهل شرحًا. أثبت المكسب باختبار رجعي قبل التحول.' },
      { q: 'ما قيمة {lat}MAPE{/lat} الجيدة لتنبؤ التدفقات النقدية؟', a: 'لا يوجد حد عام، لأن الدقة تعتمد على النشاط والأفق والبند المتوقع. ضع خط أساسك من طريقتك الحالية واسعَ إلى تحسينه. وتتبع الانحياز مع {lat}MAPE{/lat}، فالتنبؤ المتفائل باستمرار أخطر من التنبؤ المتذبذب.' },
      { q: 'كم سنة من البيانات نحتاج للتنبؤ بالنقدية بالذكاء الاصطناعي؟', a: 'سنتان من تاريخ المعاملات حد أدنى عملي، لأن النموذج يحتاج أن يرى كل موسم وعطلة مرتين على الأقل. ورمضان والعيد يتحركان عبر السنة الميلادية، فكلما زاد التاريخ ساعد النموذج على فصل أثرهما عن الأنماط الشهرية العادية.' },
      { q: 'هل يتنبأ الذكاء الاصطناعي بنقدية منتج أو عميل جديد؟', a: 'ليس جيدًا وحده، لأنه لا يوجد تاريخ يتعلم منه. استخدم تقدير الفريق التجاري أو سلوك عملاء مشابهين، وعلّم البند في التنبؤ بأنه قائم على التقدير. ثم استبدل به مخرجات النموذج حين تتراكم بيانات حقيقية.' },
      { q: 'من يملك تنبؤ النقدية الذي يولّده الذكاء الاصطناعي؟', a: 'المدير المالي أو أمين الخزينة، لا النموذج ولا فريق تقنية المعلومات. فالمالك يراجع الفروق ويعتمد التعديلات ويقدم التنبؤ لمجلس الإدارة والبنك. والنموذج أداة داخل هذه العملية.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 7{/lat} قائمة التدفقات النقدية (الفقرتان {lat}18{/lat} و{lat}19{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/ias7.html' },
      { label: 'المعهد الوطني الأمريكي للمعايير والتقنية، إطار إدارة مخاطر الذكاء الاصطناعي {lat}(AI RMF 1.0, NIST AI 100-1){/lat}، يناير {lat}2023{/lat}', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' },
      { label: 'المنظمة الدولية للمعايير، {lat}ISO/IEC 42001:2023{/lat} نظام إدارة الذكاء الاصطناعي', url: 'https://www.iso.org/standard/42001' },
      { label: 'وثائق {lat}Odoo 20.0{/lat}، {lat}"Bank synchronization"{/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/bank_synchronization.html' }
    ]
  }
};
