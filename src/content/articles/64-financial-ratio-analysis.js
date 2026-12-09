// 64. Financial ratio analysis from the trial balance: liquidity, profitability, efficiency and leverage, with a worked illustrative example
module.exports = {
  en: {
    slug: 'financial-ratio-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page where a trial balance splits into four columns, liquidity, profitability, efficiency and leverage, each ending in a small ratio card, the leverage card outlined in cyan.' },
    date: '2026-12-09',
    title: 'Financial ratio analysis from the trial balance: a step-by-step method with a worked example',
    metaTitle: 'Financial Ratio Analysis From the Trial Balance',
    dek: 'Ratios are easy to compute and easy to misread. This guide shows how to go from a trial balance to liquidity, profitability, efficiency and leverage ratios, with a fully worked illustrative example and the questions each ratio should trigger.',
    description: 'Financial ratio analysis from the trial balance: liquidity, profitability, efficiency and leverage ratios, formulas and a worked illustrative example.',
    keywords: [
      'financial ratio analysis',
      'ratio analysis example',
      'liquidity ratios',
      'profitability ratios',
      'efficiency ratios',
      'leverage ratios',
      'DuPont analysis',
      'ratio analysis from trial balance'
    ],
    about: ['Financial ratio analysis', 'Trial balance', 'DuPont analysis', 'Working capital ratios', 'Financial statement analysis'],
    answer: 'Financial ratio analysis turns the balances in a trial balance into four groups of measures: liquidity (can the company pay what falls due), profitability (does it earn enough on sales and capital), efficiency (how fast it turns stock and receivables into cash) and leverage (how much of the business is financed by debt). Map the trial balance first, compute consistently, then compare against history, budget and peers.',
    takeaways: [
      'Start from a balanced, closed and mapped trial balance; a ratio computed on an unreconciled balance is wrong before it is calculated.',
      'Use four groups: liquidity, profitability, efficiency and leverage, the same families CFA Institute and ACCA teach.',
      'A ratio alone means nothing; compare it with the prior period, the budget and, where reliable, comparable companies.',
      'DuPont analysis splits return on equity into margin, asset turnover and leverage, which shows why returns moved, not only that they moved.',
      'Each ratio should end in a question for management, not a conclusion; an unusual ratio is a red flag that needs explanation, never proof of an error.'
    ],
    body: [
      { p: 'Most finance managers can compute a current ratio. Fewer can explain, in one paragraph, why it moved and what the owner should do about it. That is the difference between calculating ratios and doing financial ratio analysis. This guide follows the method we use on client engagements: start from the trial balance, map it to a management view of the statements, compute four families of ratios, then turn the results into questions.' },
      { p: 'If you only need the short list of measures an owner should watch each month, read [[blog/financial-kpis-for-business-owners/|financial KPIs for business owners]]. This article goes one level deeper.' },
      { h2: 'Why start financial ratio analysis from the trial balance?' },
      { p: 'Published financial statements arrive months after year end and group balances for statutory presentation. The trial balance is available every month, at account level, straight from Odoo or any ledger. Starting there lets you see what sits inside each line: whether “other receivables” contains owner balances, whether “accruals” are real, whether cost of sales includes freight. It also lets you run the analysis monthly rather than once a year.' },
      { p: 'Before computing anything, check three things. The trial balance balances. The period is closed: bank reconciliations, accruals, depreciation and stock valuation are posted. And the balances agree with their sub-ledgers, especially receivables, payables and inventory. Our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]] and the guide to [[blog/academy-financial-statements-review/|reviewing financial statements]] cover these checks.' },
      { h2: 'How do you map a trial balance for ratio analysis?' },
      { p: 'Mapping means assigning every account to one line of a simplified balance sheet and income statement. Keep it stable from month to month; changing the mapping changes the ratios.' },
      { ol: [
        'Current assets: cash and bank, trade receivables, other receivables, inventory, prepayments.',
        'Non-current assets: property and equipment net of depreciation, intangibles, long-term deposits.',
        'Current liabilities: trade payables, accruals, short-term borrowings, the current portion of long-term loans, tax and zakat payable.',
        'Non-current liabilities: long-term borrowings, end-of-service provisions, lease liabilities.',
        'Equity: capital, reserves, retained earnings and the current period result.',
        'Income statement: revenue, cost of sales, operating expenses, finance costs, tax and zakat.'
      ] },
      { p: 'Two judgement calls matter most. Owner and related-party balances should be shown separately, because treating an owner withdrawal as a receivable flatters liquidity. And the current portion of long-term debt must be reclassified to current liabilities, or the current ratio will look better than it is.' },
      { h2: 'What is the worked example? (illustrative figures)' },
      { p: 'The figures below are illustrative, invented for teaching, in round thousands of currency units. They do not describe any client, industry or market. For simplicity the example ignores tax and zakat, and assumes all sales are on credit.' },
      { table: {
        caption: 'Illustrative mapped trial balance (thousands of currency units, invented for teaching)',
        head: ['Balance sheet line', 'Amount', 'Income statement line', 'Amount'],
        rows: [
          ['Cash and bank', '800', 'Revenue (all on credit)', '12,000'],
          ['Trade receivables', '2,000', 'Cost of sales', '(7,200)'],
          ['Inventory', '1,500', 'Gross profit', '4,800'],
          ['Prepayments', '200', 'Operating expenses', '(3,600)'],
          ['Total current assets', '4,500', 'Operating profit', '1,200'],
          ['Property and equipment, net', '3,500', 'Finance costs', '(240)'],
          ['Total assets', '8,000', 'Net profit (before tax and zakat)', '960'],
          ['Trade payables', '1,200', '', ''],
          ['Accruals', '500', '', ''],
          ['Short-term loan', '800', '', ''],
          ['Total current liabilities', '2,500', '', ''],
          ['Long-term loan', '1,500', '', ''],
          ['Equity', '4,000', '', '']
        ]
      } },
      { h2: 'Which liquidity ratios should you calculate?' },
      { p: 'Liquidity ratios ask whether short-term assets cover short-term obligations.' },
      { ul: [
        'Current ratio = current assets divided by current liabilities. Example: 4,500 divided by 2,500 = 1.8.',
        'Quick ratio = (current assets minus inventory) divided by current liabilities. Example: (4,500 minus 1,500) divided by 2,500 = 1.2.',
        'Cash ratio = cash divided by current liabilities. Example: 800 divided by 2,500 = 0.32.'
      ] },
      { p: 'Reading: the business covers its current liabilities 1.8 times, but only 0.32 times from cash. Liquidity depends on collecting receivables. The next question is how quickly those receivables turn into cash, which is an efficiency question. For a forward-looking view, pair these ratios with a [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]] and the going-concern indicators in [[blog/academy-liquidity-going-concern/|liquidity and going concern]].' },
      { h2: 'Which profitability ratios matter most?' },
      { ul: [
        'Gross margin = gross profit divided by revenue. Example: 4,800 divided by 12,000 = 40%.',
        'Operating margin = operating profit divided by revenue. Example: 1,200 divided by 12,000 = 10%.',
        'Net margin = net profit divided by revenue. Example: 960 divided by 12,000 = 8%.',
        'Return on assets (ROA) = net profit divided by total assets. Example: 960 divided by 8,000 = 12%.',
        'Return on equity (ROE) = net profit divided by equity. Example: 960 divided by 4,000 = 24%.'
      ] },
      { p: 'Analysts often use average balances for ROA and ROE; with one balance sheet we use closing balances, and the report should say so. The gap between gross margin (40%) and operating margin (10%) shows that operating expenses absorb three quarters of gross profit, so the cost base deserves as much attention as pricing. Our guide to [[blog/product-pricing-cost-plus/|cost-based product pricing]] picks up that thread.' },
      { h2: 'How do efficiency ratios link profit to cash?' },
      { p: 'Efficiency (activity) ratios measure how quickly working capital turns over. ACCA’s working capital article defines the cash operating cycle as inventory days plus receivable days minus payable days.' },
      { ul: [
        'Receivable days = trade receivables divided by credit sales, times 365. Example: 2,000 divided by 12,000, times 365 = about 61 days.',
        'Inventory days = inventory divided by cost of sales, times 365. Example: 1,500 divided by 7,200, times 365 = about 76 days.',
        'Payable days = trade payables divided by cost of sales (as a proxy for purchases), times 365. Example: 1,200 divided by 7,200, times 365 = about 61 days.',
        'Cash conversion cycle = 61 plus 76 minus 61 = about 76 days.',
        'Asset turnover = revenue divided by total assets. Example: 12,000 divided by 8,000 = 1.5 times.'
      ] },
      { p: 'Reading: cash is tied up for about 76 days between paying suppliers and collecting from customers, driven mainly by inventory. The questions for management: is slow-moving stock building up, and are credit terms being enforced? An [[blog/academy-aging-analysis/|ageing analysis]] and an inventory ageing report answer both, and [[blog/working-capital-cash-conversion-cycle/|the cash conversion cycle guide]] covers how to release the cash.' },
      { h2: 'Which leverage ratios show financial risk?' },
      { ul: [
        'Debt to equity = total borrowings divided by equity. Example: (800 plus 1,500) divided by 4,000 = about 0.58.',
        'Interest cover = operating profit divided by finance costs. Example: 1,200 divided by 240 = 5.0 times.',
        'Equity multiplier = total assets divided by equity. Example: 8,000 divided by 4,000 = 2.0.'
      ] },
      { p: 'Reading: borrowings are a little over half of equity and operating profit covers interest five times. Whether that is comfortable depends on the cash flow behind it and on the covenants in the facility agreement, which banks define in their own terms. Lenders’ view is covered in [[blog/financing-readiness-bank-kafalah/|bank financing and Kafalah readiness]].' },
      { h2: 'What does DuPont analysis add?' },
      { p: 'DuPont analysis breaks return on equity into its drivers. In the three-step form taught in CFA Institute’s financial analysis reading, ROE equals net margin times asset turnover times the equity multiplier.' },
      { p: 'Example: 8% net margin times 1.5 asset turnover times 2.0 equity multiplier = 24%, which matches the ROE computed directly. If next year ROE falls to 18%, DuPont tells you whether margin, turnover or leverage changed. A fall driven by asset turnover points to working capital or idle assets; a fall driven by margin points to pricing or costs.' },
      { quote: 'A ratio is a question, not an answer. The analysis is the explanation management gives when you ask it.' },
      { h2: 'How do you interpret ratios without misleading yourself?' },
      { ul: [
        'Compare like with like: the same month last year, the budget, and a trend of at least twelve months. CFA Institute describes both trend analysis and cross-sectional comparison as essential.',
        'Check seasonality: a year-end balance sheet can flatter or penalise working capital ratios.',
        'Watch the denominators: small or negative equity makes ROE meaningless.',
        'Keep VAT consistent: receivables include VAT, revenue does not, so large VAT effects distort receivable days.',
        'Treat an unusual ratio as a red flag that needs explanation, not as evidence of an error or wrongdoing.'
      ] },
      { h2: 'How can MFT help?' },
      { p: 'MFT’s [[services/business-analysis/|business analysis team]] maps the trial balance, builds the ratio model once and refreshes it each month from Odoo, so management sees the trend rather than a one-off calculation. Our [[services/financial-consulting/|financial consulting team]] turns the results into questions and actions for the owner. We do not express an audit opinion on the figures. Monthly reporting of the results is covered in [[blog/monthly-management-report/|the monthly management report]].' },
      { p: 'This article is general information as of 9 December 2026. The example figures are illustrative and invented for teaching; formulas follow standard professional definitions and may differ from definitions in a loan agreement.' }
    ],
    faq: [
      { q: 'What are the four main types of financial ratios?', a: 'Liquidity, profitability, efficiency (also called activity) and leverage (also called solvency). Some analysts add valuation ratios for listed companies, which need a share price and are outside the scope of a trial balance analysis.' },
      { q: 'Can ratio analysis be done from a trial balance instead of audited statements?', a: 'Yes, and it is often more useful for management because it is available monthly and at account level. The trial balance must be closed, balanced and reconciled first, and the mapping to statement lines must be consistent.' },
      { q: 'What is a good current ratio?', a: 'There is no universal figure. A ratio that is comfortable for one business model can be weak for another. Judge it against your own trend, your budget, your cash forecast and, where reliable data exist, comparable companies.' },
      { q: 'What is the difference between ROA and ROE?', a: 'ROA divides net profit by total assets and shows how well all assets are used. ROE divides net profit by equity and shows the return to owners; the difference between them reflects leverage.' },
      { q: 'How often should financial ratios be analysed?', a: 'Monthly for management purposes, using closed periods, with a fuller review at quarter and year end. Ratios computed on the same basis every month build the trend that makes interpretation possible.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Financial Analysis Techniques (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques' },
      { label: 'CFA Institute, Refresher reading: Analyzing Balance Sheets (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-balance-sheets' },
      { label: 'ACCA, Technical article: Ratio analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f2/technical-articles/ratio-analysis.html' },
      { label: 'ACCA, Technical article: Working capital management', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html' },
      { label: 'Odoo documentation, Accounting and Invoicing (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting.html' }
    ]
  },
  ar: {
    slug: 'financial-ratio-analysis',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء ينقسم فيها ميزان المراجعة إلى أربعة أعمدة، السيولة والربحية والكفاءة والرفع المالي، ينتهي كل منها ببطاقة نسبة صغيرة، وبطاقة الرفع المالي محاطة باللون السماوي.' },
    date: '2026-12-09',
    title: 'تحليل النسب المالية من ميزان المراجعة: منهج خطوة بخطوة مع مثال محلول',
    metaTitle: 'تحليل النسب المالية من ميزان المراجعة خطوة بخطوة',
    dek: 'حساب النسب سهل، وسوء قراءتها أسهل. يبين هذا الدليل كيف تنتقل من ميزان المراجعة إلى نسب السيولة والربحية والنشاط والمديونية، مع مثال توضيحي محلول بالكامل، والأسئلة التي يجب أن تثيرها كل نسبة.',
    description: 'تحليل النسب المالية من ميزان المراجعة: نسب السيولة والربحية والنشاط والمديونية، ومعادلاتها، ومثال توضيحي محلول، وكيف تفسر النتائج.',
    keywords: [
      'تحليل النسب المالية',
      'النسب المالية ومعادلاتها',
      'نسب السيولة',
      'نسب الربحية',
      'نسب النشاط',
      'نسب المديونية',
      'تحليل ديبونت',
      'مثال على تحليل النسب المالية'
    ],
    about: ['تحليل النسب المالية', 'ميزان المراجعة', 'تحليل ديبونت {lat}(DuPont){/lat}', 'نسب رأس المال العامل', 'تحليل القوائم المالية'],
    answer: 'تحليل النسب المالية يحوّل أرصدة ميزان المراجعة إلى أربع مجموعات من المقاييس: السيولة (هل تستطيع الشركة سداد ما يستحق عليها)، والربحية (هل تكسب ما يكفي على المبيعات ورأس المال)، والنشاط (بأي سرعة تحوّل المخزون والذمم إلى نقدية)، والمديونية (كم من النشاط ممول بالدين). ابدأ بتبويب الميزان، واحسب بثبات، ثم قارن بالتاريخ والموازنة والشركات المماثلة.',
    takeaways: [
      'ابدأ من ميزان مراجعة متوازن ومقفل ومبوّب؛ فالنسبة المحسوبة على رصيد غير مطابق خاطئة قبل أن تُحسب.',
      'استخدم أربع مجموعات: السيولة والربحية والنشاط والمديونية، وهي العائلات نفسها التي يدرّسها معهد {lat}CFA{/lat} وجمعية {lat}ACCA{/lat}.',
      'النسبة وحدها لا تعني شيئًا؛ قارنها بالفترة السابقة والموازنة، وحيث تتوافر بيانات موثوقة، بشركات مماثلة.',
      'تحليل ديبونت يقسم العائد على حقوق الملكية إلى الهامش ودوران الأصول والرفع المالي، فيبين لماذا تحرك العائد لا أنه تحرك فقط.',
      'كل نسبة يجب أن تنتهي بسؤال للإدارة لا بحكم؛ والنسبة غير المعتادة مؤشر يحتاج تفسيرًا، لا دليل على خطأ.'
    ],
    body: [
      { p: 'يستطيع معظم المديرين الماليين حساب نسبة التداول، وقليل منهم يستطيع أن يشرح في فقرة واحدة لماذا تحركت وماذا ينبغي لصاحب الشركة أن يفعل. هذا هو الفرق بين حساب النسب وتحليل النسب المالية. ويتبع هذا الدليل المنهج الذي نستخدمه في أعمالنا مع العملاء: نبدأ من ميزان المراجعة، ونبوّبه في عرض إداري للقوائم، ونحسب أربع عائلات من النسب، ثم نحوّل النتائج إلى أسئلة.' },
      { p: 'وإن كنت تحتاج فقط القائمة القصيرة من المقاييس التي يتابعها صاحب الشركة شهريًا، فاقرأ [[blog/financial-kpis-for-business-owners/|مؤشرات الأداء المالي لأصحاب الشركات]]. أما هذا المقال فيتعمق مستوى إضافيًا.' },
      { h2: 'لماذا يبدأ تحليل النسب المالية من ميزان المراجعة؟' },
      { p: 'تصل القوائم المالية المنشورة بعد أشهر من نهاية السنة، وتجمع الأرصدة بحسب متطلبات العرض النظامي. أما ميزان المراجعة فمتاح كل شهر، على مستوى الحساب، مباشرة من أودو أو من أي دفتر. والبدء منه يتيح لك رؤية ما في داخل كل بند: هل تحتوي «الذمم المدينة الأخرى» أرصدة للشركاء، وهل «المستحقات» حقيقية، وهل تتضمن تكلفة المبيعات مصاريف الشحن. كما يتيح إجراء التحليل شهريًا لا مرة في السنة.' },
      { p: 'قبل أي حساب تحقق من ثلاثة أمور: أن الميزان متوازن، وأن الفترة مقفلة (التسويات البنكية والمستحقات والإهلاك وتقييم المخزون مرحّلة)، وأن الأرصدة تطابق الدفاتر المساعدة، خاصة الذمم المدينة والدائنة والمخزون. وتغطي [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري في أودو]] ودليل [[blog/academy-financial-statements-review/|مراجعة القوائم المالية]] هذه الفحوص.' },
      { h2: 'كيف تبوّب ميزان المراجعة لتحليل النسب؟' },
      { p: 'التبويب يعني إسناد كل حساب إلى بند واحد في قائمة مركز مالي وقائمة دخل مبسطتين. حافظ على ثباته من شهر لآخر، فتغيير التبويب يغيّر النسب.' },
      { ol: [
        'الأصول المتداولة: النقدية والبنوك، والذمم المدينة التجارية، والذمم المدينة الأخرى، والمخزون، والمصروفات المدفوعة مقدمًا.',
        'الأصول غير المتداولة: الممتلكات والمعدات بالصافي بعد الإهلاك، والأصول غير الملموسة، والتأمينات طويلة الأجل.',
        'الخصوم المتداولة: الذمم الدائنة التجارية، والمستحقات، والقروض قصيرة الأجل، والجزء المتداول من القروض طويلة الأجل، والضرائب والزكاة المستحقة.',
        'الخصوم غير المتداولة: القروض طويلة الأجل، ومخصص مكافأة نهاية الخدمة، والتزامات الإيجار.',
        'حقوق الملكية: رأس المال، والاحتياطيات، والأرباح المبقاة، ونتيجة الفترة الجارية.',
        'قائمة الدخل: الإيرادات، وتكلفة المبيعات، والمصروفات التشغيلية، وتكاليف التمويل، والضريبة والزكاة.'
      ] },
      { p: 'وأهم قرارين تقديريين: أن تُعرض أرصدة الشركاء والأطراف ذات العلاقة منفصلة، لأن معاملة مسحوبات الشريك كذمم مدينة تجمّل السيولة؛ وأن يُعاد تبويب الجزء المتداول من القروض طويلة الأجل ضمن الخصوم المتداولة، وإلا بدت نسبة التداول أفضل من حقيقتها.' },
      { h2: 'ما المثال المحلول؟ (أرقام توضيحية)' },
      { p: 'الأرقام التالية توضيحية مختلقة لأغراض التعليم، بآلاف الوحدات النقدية وبأرقام مقربة. ولا تصف أي عميل أو قطاع أو سوق. وللتبسيط يتجاهل المثال الضريبة والزكاة، ويفترض أن المبيعات كلها آجلة.' },
      { table: {
        caption: 'ميزان مراجعة مبوّب توضيحي (بآلاف الوحدات النقدية، مختلق لأغراض التعليم)',
        head: ['بند المركز المالي', 'المبلغ', 'بند قائمة الدخل', 'المبلغ'],
        rows: [
          ['النقدية والبنوك', '{lat}800{/lat}', 'الإيرادات (كلها آجلة)', '{lat}12,000{/lat}'],
          ['الذمم المدينة التجارية', '{lat}2,000{/lat}', 'تكلفة المبيعات', '({lat}7,200{/lat})'],
          ['المخزون', '{lat}1,500{/lat}', 'مجمل الربح', '{lat}4,800{/lat}'],
          ['مصروفات مدفوعة مقدمًا', '{lat}200{/lat}', 'المصروفات التشغيلية', '({lat}3,600{/lat})'],
          ['إجمالي الأصول المتداولة', '{lat}4,500{/lat}', 'الربح التشغيلي', '{lat}1,200{/lat}'],
          ['الممتلكات والمعدات بالصافي', '{lat}3,500{/lat}', 'تكاليف التمويل', '({lat}240{/lat})'],
          ['إجمالي الأصول', '{lat}8,000{/lat}', 'صافي الربح (قبل الضريبة والزكاة)', '{lat}960{/lat}'],
          ['الذمم الدائنة التجارية', '{lat}1,200{/lat}', '', ''],
          ['المستحقات', '{lat}500{/lat}', '', ''],
          ['قرض قصير الأجل', '{lat}800{/lat}', '', ''],
          ['إجمالي الخصوم المتداولة', '{lat}2,500{/lat}', '', ''],
          ['قرض طويل الأجل', '{lat}1,500{/lat}', '', ''],
          ['حقوق الملكية', '{lat}4,000{/lat}', '', '']
        ]
      } },
      { h2: 'ما نسب السيولة التي تحسبها؟' },
      { p: 'تسأل نسب السيولة: هل تغطي الأصول قصيرة الأجل الالتزامات قصيرة الأجل؟' },
      { ul: [
        'نسبة التداول = الأصول المتداولة ÷ الخصوم المتداولة. في المثال: {lat}4,500 ÷ 2,500 = 1.8{/lat} مرة.',
        'نسبة السيولة السريعة = (الأصول المتداولة ناقص المخزون) ÷ الخصوم المتداولة. في المثال: ({lat}4,500{/lat} ناقص {lat}1,500{/lat}) ÷ {lat}2,500 = 1.2{/lat} مرة.',
        'نسبة النقدية = النقدية ÷ الخصوم المتداولة. في المثال: {lat}800 ÷ 2,500 = 0.32{/lat} مرة.'
      ] },
      { p: 'القراءة: تغطي الشركة خصومها المتداولة {lat}1.8{/lat} مرة، لكن {lat}0.32{/lat} مرة فقط من النقدية. فالسيولة معتمدة على تحصيل الذمم، والسؤال التالي هو سرعة تحول هذه الذمم إلى نقدية، وهو سؤال كفاءة. وللنظرة المستقبلية اقرن هذه النسب مع [[blog/thirteen-week-cash-flow-forecast/|توقع التدفق النقدي لثلاثة عشر أسبوعًا]] وبمؤشرات الاستمرارية في دليل [[blog/academy-liquidity-going-concern/|السيولة والاستمرارية]].' },
      { h2: 'ما أهم نسب الربحية؟' },
      { ul: [
        'هامش الربح الإجمالي = مجمل الربح ÷ الإيرادات. في المثال: {lat}4,800 ÷ 12,000 = 40%{/lat}.',
        'هامش الربح التشغيلي = الربح التشغيلي ÷ الإيرادات. في المثال: {lat}1,200 ÷ 12,000 = 10%{/lat}.',
        'هامش صافي الربح = صافي الربح ÷ الإيرادات. في المثال: {lat}960 ÷ 12,000 = 8%{/lat}.',
        'العائد على الأصول = صافي الربح ÷ إجمالي الأصول. في المثال: {lat}960 ÷ 8,000 = 12%{/lat}.',
        'العائد على حقوق الملكية = صافي الربح ÷ حقوق الملكية. في المثال: {lat}960 ÷ 4,000 = 24%{/lat}.'
      ] },
      { p: 'كثيرًا ما يستخدم المحللون متوسط الأرصدة في العائد على الأصول وحقوق الملكية؛ ولأن لدينا مركزًا ماليًا واحدًا استخدمنا أرصدة آخر المدة، ويجب أن يذكر التقرير ذلك. والفجوة بين هامش الربح الإجمالي ({lat}40%{/lat}) والهامش التشغيلي ({lat}10%{/lat}) تبين أن المصروفات التشغيلية تستهلك ثلاثة أرباع مجمل الربح، فهيكل التكاليف يستحق اهتمامًا لا يقل عن التسعير. ويتابع دليلنا عن [[blog/product-pricing-cost-plus/|تسعير المنتجات على أساس التكلفة]] هذا الخيط.' },
      { h2: 'كيف تربط نسب النشاط بين الربح والنقدية؟' },
      { p: 'تقيس نسب النشاط (الكفاءة) سرعة دوران رأس المال العامل. وتعرّف مقالة {lat}ACCA{/lat} عن إدارة رأس المال العامل الدورة النقدية التشغيلية بأنها أيام المخزون زائد أيام التحصيل ناقص أيام السداد.' },
      { ul: [
        'أيام التحصيل = الذمم المدينة التجارية ÷ المبيعات الآجلة × {lat}365{/lat}. في المثال: {lat}2,000 ÷ 12,000 × 365{/lat} = نحو {lat}61{/lat} يومًا.',
        'أيام المخزون = المخزون ÷ تكلفة المبيعات × {lat}365{/lat}. في المثال: {lat}1,500 ÷ 7,200 × 365{/lat} = نحو {lat}76{/lat} يومًا.',
        'أيام السداد = الذمم الدائنة التجارية ÷ تكلفة المبيعات (بديلًا عن المشتريات) × {lat}365{/lat}. في المثال: {lat}1,200 ÷ 7,200 × 365{/lat} = نحو {lat}61{/lat} يومًا.',
        'دورة التحويل النقدي = {lat}61{/lat} زائد {lat}76{/lat} ناقص {lat}61{/lat} = نحو {lat}76{/lat} يومًا.',
        'معدل دوران الأصول = الإيرادات ÷ إجمالي الأصول. في المثال: {lat}12,000 ÷ 8,000 = 1.5{/lat} مرة.'
      ] },
      { p: 'القراءة: النقدية محتجزة نحو {lat}76{/lat} يومًا بين السداد للموردين والتحصيل من العملاء، ومصدر ذلك أساسًا المخزون. وأسئلة الإدارة: هل يتراكم مخزون بطيء الحركة؟ وهل تُطبَّق شروط الائتمان؟ ويجيب عن السؤالين [[blog/academy-aging-analysis/|تحليل أعمار الذمم]] وتقرير أعمار المخزون، ويشرح [[blog/working-capital-cash-conversion-cycle/|دليل دورة التحويل النقدي]] كيف تحرر النقدية.' },
      { h2: 'أي نسب المديونية تكشف المخاطر المالية؟' },
      { ul: [
        'نسبة الدين إلى حقوق الملكية = إجمالي القروض ÷ حقوق الملكية. في المثال: ({lat}800{/lat} زائد {lat}1,500{/lat}) ÷ {lat}4,000{/lat} = نحو {lat}0.58{/lat}.',
        'تغطية الفوائد = الربح التشغيلي ÷ تكاليف التمويل. في المثال: {lat}1,200 ÷ 240 = 5.0{/lat} مرات.',
        'مضاعف حقوق الملكية = إجمالي الأصول ÷ حقوق الملكية. في المثال: {lat}8,000 ÷ 4,000 = 2.0{/lat}.'
      ] },
      { p: 'القراءة: القروض تزيد قليلًا على نصف حقوق الملكية، والربح التشغيلي يغطي الفوائد خمس مرات. وكون ذلك مريحًا أو لا يتوقف على التدفق النقدي وراءه وعلى التعهدات في اتفاقية التسهيلات، التي تعرّفها البنوك بشروطها. ونظرة الممولين مشروحة في [[blog/financing-readiness-bank-kafalah/|الاستعداد للتمويل البنكي وبرنامج كفالة]].' },
      { h2: 'ماذا يضيف تحليل ديبونت؟' },
      { p: 'يفكك تحليل ديبونت العائد على حقوق الملكية إلى محركاته. وفي الصيغة الثلاثية التي تعرضها قراءة معهد {lat}CFA{/lat} عن التحليل المالي: العائد على حقوق الملكية = هامش صافي الربح × معدل دوران الأصول × مضاعف حقوق الملكية.' },
      { p: 'في المثال: {lat}8% × 1.5 × 2.0 = 24%{/lat}، وهو ما يطابق العائد المحسوب مباشرة. فإذا انخفض العائد في العام التالي إلى {lat}18%{/lat}، أخبرك ديبونت هل تغير الهامش أم الدوران أم الرفع المالي. الانخفاض الناتج عن دوران الأصول يشير إلى رأس المال العامل أو الأصول العاطلة، والناتج عن الهامش يشير إلى التسعير أو التكاليف.' },
      { quote: 'النسبة سؤال لا جواب. والتحليل هو التفسير الذي تقدمه الإدارة حين تسألها.' },
      { h2: 'كيف تفسر النسب دون أن تضلل نفسك؟' },
      { ul: [
        'قارن المتماثل: الشهر نفسه من العام السابق، والموازنة، واتجاه لا يقل عن اثني عشر شهرًا. ويصف معهد {lat}CFA{/lat} تحليل الاتجاه والمقارنة مع الشركات المماثلة بأنهما أساسيان.',
        'انتبه للموسمية: مركز مالي في نهاية السنة قد يجمّل نسب رأس المال العامل أو يظلمها.',
        'راقب المقامات: حقوق ملكية صغيرة أو سالبة تجعل العائد عليها بلا معنى.',
        'وحّد أساس ضريبة القيمة المضافة: الذمم تشملها والإيرادات لا تشملها، فتأثيرها الكبير يشوه أيام التحصيل.',
        'تعامل مع النسبة غير المعتادة كمؤشر يحتاج تفسيرًا، لا كدليل على خطأ أو مخالفة.'
      ] },
      { h2: 'كيف تساعدك {lat}MFT{/lat}؟' },
      { p: 'يبوّب [[services/business-analysis/|فريق تحليل الأعمال]] في {lat}MFT{/lat} ميزان المراجعة، ويبني نموذج النسب مرة واحدة ويحدّثه كل شهر من أودو، فترى الإدارة الاتجاه لا حسابًا منفردًا. ويحوّل [[services/financial-consulting/|فريق الاستشارات المالية]] النتائج إلى أسئلة وإجراءات لصاحب الشركة. ولا نبدي رأي مراجعة على الأرقام. أما عرض النتائج شهريًا فمشروح في [[blog/monthly-management-report/|التقرير المالي الشهري]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. أرقام المثال توضيحية مختلقة لأغراض التعليم، والمعادلات تتبع التعريفات المهنية القياسية وقد تختلف عن تعريفاتها في اتفاقيات القروض.' }
    ],
    faq: [
      { q: 'ما أنواع النسب المالية الأربعة الرئيسية؟', a: 'نسب السيولة، ونسب الربحية، ونسب النشاط (الكفاءة)، ونسب المديونية (الملاءة). ويضيف بعض المحللين نسب التقييم للشركات المدرجة، وهي تحتاج سعر السهم وتقع خارج نطاق تحليل ميزان المراجعة.' },
      { q: 'هل يمكن تحليل النسب المالية من ميزان المراجعة بدلًا من القوائم المراجعة؟', a: 'نعم، وغالبًا يكون أنفع للإدارة لأنه متاح شهريًا وعلى مستوى الحساب. لكن يجب أن يكون الميزان مقفلًا ومتوازنًا ومطابقًا أولًا، وأن يكون تبويبه إلى بنود القوائم ثابتًا.' },
      { q: 'ما نسبة التداول الجيدة؟', a: 'لا يوجد رقم عام. فالنسبة المريحة لنموذج نشاط قد تكون ضعيفة لنموذج آخر. احكم عليها مقابل اتجاهك وموازنتك وتوقع نقديتك، وحيث تتوافر بيانات موثوقة، مقابل شركات مماثلة.' },
      { q: 'ما الفرق بين العائد على الأصول والعائد على حقوق الملكية؟', a: 'العائد على الأصول يقسم صافي الربح على إجمالي الأصول ويبين كفاءة استخدام كل الأصول. والعائد على حقوق الملكية يقسم صافي الربح على حقوق الملكية ويبين العائد للملاك؛ والفرق بينهما يعكس الرفع المالي.' },
      { q: 'كم مرة يجب تحليل النسب المالية؟', a: 'شهريًا للأغراض الإدارية من فترات مقفلة، مع مراجعة أوسع في نهاية كل ربع وسنة. والنسب المحسوبة على الأساس نفسه كل شهر تبني الاتجاه الذي يجعل التفسير ممكنًا.' }
    ],
    sources: [
      { label: 'CFA Institute, Refresher reading: Financial Analysis Techniques (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/financial-analysis-techniques' },
      { label: 'CFA Institute, Refresher reading: Analyzing Balance Sheets (2026)', url: 'https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/analyzing-balance-sheets' },
      { label: 'ACCA, Technical article: Ratio analysis', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f2/technical-articles/ratio-analysis.html' },
      { label: 'ACCA, Technical article: Working capital management', url: 'https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html' },
      { label: 'Odoo documentation, Accounting and Invoicing (Odoo 19.0)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting.html' }
    ]
  }
};
