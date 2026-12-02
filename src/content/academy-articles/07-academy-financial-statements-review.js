// أكاديمية SEG 07: financial_statements_review. المصدر: catalog.py @649e283f، axes: executive_summary, balance_sheet, profit_and_loss, cash_flow_statement, analytical_procedures.
module.exports = { ar: {
  slug: 'academy-financial-statements-review',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-09',
  title: 'تقرير مراجعة القوائم المالية: 6 أسئلة قبل ما توقّع على الأرقام',
  metaTitle: 'مراجعة القوائم المالية في أودو: 6 أسئلة قبل التوقيع',
  dek: 'القوائم طلعت من {lat}Odoo{/lat} بضغطة زرار. السؤال: مين راجعها قبل ما تتبعت؟',
  description: 'تقرير مراجعة القوائم المالية في {lat}SEG{/lat}: توازن الميزانية، مجمل الربح السالب، الإهلاك الناقص، مخصص الضريبة، الربح اللي مابقاش فلوس، والانحرافات التحليلية.',
  keywords: [
    'مراجعة القوائم المالية',
    'الميزانية مش متوازنة في أودو',
    'مجمل ربح سالب',
    'أصول ثابتة من غير إهلاك',
    'الإجراءات التحليلية في المراجعة',
    'مخصص ضريبة الدخل والزكاة'
  ],
  about: ['القوائم المالية', 'الإجراءات التحليلية', 'الإهلاك', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير مراجعة القوائم المالية بيقرا الميزانية وقائمة الدخل وقائمة التدفقات النقدية من {lat}Odoo{/lat} ويراجعها، مش بيصدرها. بيطلّعلك كل مؤشر بشدّته ودليله: ميزانية مش متوازنة، مجمل ربح سالب، أصول من غير إهلاك، ربح من غير فلوس، وانحرافات عن الفترة المقارنة.',
  takeaways: [
    'التقرير بيراجع القوائم اللي {lat}Odoo{/lat} طلّعها، مش بيصدر قوائم بديلة.',
    'أخطر مؤشر: ميزانية الأصول فيها مش مساوية للالتزامات وحقوق الملكية.',
    'ربح من غير تدفق تشغيلي موجب سؤال لازم يتجاوب قبل أي توزيع.',
    'الانحراف التحليلي يتعلّم لما يعدّي 10% في المبالغ أو 3 نقاط في النسب.'
  ],
  body: [
    { p: 'القوائم طلعت من {lat}Odoo{/lat} بضغطة زرار. السؤال: مين راجعها قبل ما تتبعت؟' },
    { p: 'النظام بيطلّع القوائم من الأرصدة زي ما هي. لو حساب متصنّف غلط، أو قيد اتنسي، القائمة هتطلع شكلها نضيف وجواها المشكلة. تقرير مراجعة القوائم المالية في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيقرا الملخص التنفيذي والميزانية وقائمة الدخل وقائمة التدفقات النقدية والإجراءات التحليلية، ويسأل الأسئلة اللي المراجع بيسألها. ده أهم 6 منهم.' },
    { h2: '1. الميزانية مش متوازنة (شدّة عالية)' },
    { p: 'لو الأصول مش مساوية للالتزامات وحقوق الملكية في تاريخ القائمة، التقرير بيعلّمها وبيطلّعلك الحسابات اللي مالهاش تصنيف واضح، عشان تبدأ منها. السؤال: كل حساب في شجرة الحسابات ليه نوع صح؟' },
    { h2: '2. مجمل ربح سالب (شدّة عالية)' },
    { p: 'تكلفة المبيعات أكبر من الإيرادات في الفترة. لو نمط التكلفة بيقول إنها بتتسجّل بقيود دورية والربع نفسه مش خسران، الشدّة بتنزل لمنخفضة والتقرير بيقولك ليه. السؤال: إحنا بنبيع بأقل من التكلفة فعلًا، ولا التكلفة اتسجّلت دفعة واحدة؟' },
    { h2: '3. أصول ثابتة من غير إهلاك (شدّة متوسطة)' },
    { p: 'أصول ثابتة بصافي موجب ومفيش إهلاك مترحّل في آخر 12 شهر، لا على حساب نوعه إهلاك ولا على حساب اسمه إهلاك. النتيجة: الأصول والربح متضخّمين بالقسط اللي اتنسي. السؤال: الأصول دي أراضي ما بتتهلكش، ولا الإهلاك مش متسجّل؟' },
    { h2: '4. سنة كسبانة من غير مخصص ضريبة أو زكاة (شدّة متوسطة)' },
    { p: 'آخر سنة مالية كاملة طلعت بربح، ولحد 3 شهور بعد إقفالها مفيش مصروف أو التزام على حساب اسمه ضريبة دخل أو زكاة. وسداد ضريبة سنة قديمة مش بيتحسب مخصص. السؤال: المخصص متسجّل فين؟' },
    { h2: '5. ربح ما اتحوّلش لفلوس (شدّة متوسطة)' },
    { p: 'قائمة الدخل فيها ربح، والتدفق من الأنشطة التشغيلية صفر أو سالب. ومعاها مؤشر تاني: التشغيل بيستهلك نقدية والتمويل هو اللي بيسدّها. السؤال: الربح راح فين؟ عملاء، مخزون، ولا حاجة تانية؟' },
    { h2: '6. انحرافات عن الفترة المقارنة (شدّة متوسطة)' },
    { p: 'الإجراءات التحليلية بتقارن الإيراد، وتكلفة المبيعات، والمصروفات التشغيلية، وهامش مجمل الربح، ونسبة المصروفات للإيراد، وأيام التحصيل والسداد. المبلغ بيتعلّم لو انحرف أكتر من 10% ووصل لعتبة المادية، والنسبة لو اتحرّكت أكتر من 3 نقاط مئوية. السؤال: عندي تفسير تشغيلي لكل انحراف؟' },
    { h2: 'ليه ده مهم' },
    { p: 'القوائم دي هي اللي بتروح للبنك والشركاء ومصلحة الضرائب. غلطة تصنيف أو إهلاك ناقص بتغيّر الربح، والربح بيغيّر الضريبة والتوزيعات وقرار التمويل. اكتشافها قبل الإرسال أرخص بكتير من تصحيحها بعده.' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'كل ملاحظة بتتعرض بشدّتها ودليلها: الحسابات والقيود اللي اتقرت، وأكبر القيود ورا كل حركة جوهرية. ابدأ بالعالي، وبعدين المتوسط. وافتكر إن المؤشر سؤال يستاهل فحص، مش حكم إن القوائم غلط. والتقرير بيقولك بوضوح اللي خارج نطاقه، زي تبويب العرض النهائي للقوائم.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح الميزانية في {lat}Odoo{/lat} على آخر يوم في الشهر، واتأكد إن الإجمالي متوازن. بعدها افتح قائمة الدخل على آخر 12 شهر ودوّر على سطر الإهلاك. لو عندك أصول ومفيش إهلاك، أو الميزانية فيها فرق، دي أول حاجة تراجعها قبل ما تبعت أي رقم. الموضوع مش هياخد أكتر من 20 دقيقة.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-financial-statements-review|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير ده بيطلّع قوائم مالية بديلة؟', a: 'لأ. التقرير بيقرا القوائم اللي {lat}Odoo{/lat} طلّعها ويراجعها، ومش بيصدر قوائم بديلة. وتبويب العرض النهائي للقوائم خارج نطاقه، والتقرير بيقول كده صراحة.' },
    { q: 'إمتى الانحراف التحليلي يتعلّم؟', a: 'المبلغ بيتعلّم لو انحرف عن الفترة المقارنة أكتر من 10% ووصل لعتبة المادية. والنسبة، زي هامش مجمل الربح أو أيام التحصيل، بتتعلّم لو اتحرّكت أكتر من 3 نقاط مئوية.' },
    { q: 'مجمل الربح السالب معناه إننا بنبيع بخسارة؟', a: 'مش لازم. لو التكلفة بتتسجّل بقيود دورية والربع نفسه مش خسران، التقرير بينزّل الشدّة لمنخفضة وبيقولك ليه. والمؤشر في الآخر سؤال يستاهل فحص، مش حكم إن القوائم غلط.' },
    { q: 'عندي أصول ثابتة ومفيش إهلاك، أعمل إيه؟', a: 'اتأكد الأول إن الأصول دي مش أراضي، لأن الأرض ما بتتهلكش. لو مش أراضي، راجع إن قيود الإهلاك بتترحّل فعلًا قبل ما تبعت القوائم لأي حد.' }
  ]
}, en: {
  slug: 'academy-financial-statements-review',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-09',
  title: 'Financial Statements Review Report: 6 Questions Before You Sign Off',
  metaTitle: 'Financial Statements Review in Odoo: 6 Key Checks',
  dek: 'Odoo produced the statements in one click. The real question is who reviewed them before they went out.',
  description: 'How SEG reviews Odoo financial statements: unbalanced balance sheet, negative gross profit, missing depreciation, tax provision, cash and analytical variances.',
  keywords: [
    'financial statements review checklist',
    'how to review financial statements before signing',
    'balance sheet not balancing in Odoo',
    'analytical procedures audit thresholds',
    'fixed assets without depreciation',
    'profit but negative operating cash flow'
  ],
  about: ['Financial statements', 'Analytical procedures', 'Depreciation', 'Odoo', 'Standard Enterprise Governance (SEG)'],
  answer: 'The financial statements review report reads the balance sheet, income statement and cash flow statement that Odoo produces and reviews them; it does not issue replacement statements. Every indicator comes with its severity and evidence: an unbalanced balance sheet, negative gross profit, assets without depreciation, profit that never became cash, and variances against the comparative period.',
  takeaways: [
    'The report reviews the statements Odoo produces. It does not issue alternative statements.',
    'The most serious indicator is a balance sheet where assets do not equal liabilities plus equity.',
    'Profit without positive operating cash flow is a question to answer before any distribution.',
    'An analytical variance is flagged when an amount moves more than 10% or a ratio moves more than 3 points.'
  ],
  body: [
    { p: 'Odoo produced the statements in one click. The real question is who reviewed them before they went out.' },
    { p: 'An ERP builds financial statements from account balances exactly as they stand. If an account is misclassified or an entry was never posted, the statements still look clean, with the problem buried inside. The financial statements review report in Standard Enterprise Governance (SEG), from MFT, reads the executive summary, balance sheet, income statement, cash flow statement and analytical procedures, and asks the questions an auditor would ask. Here are the six that matter most.' },
    { h2: 'What does the financial statements review report flag?' },
    { h3: '1. The balance sheet does not balance (high severity)' },
    { p: 'If assets do not equal liabilities plus equity at the statement date, the report flags it and lists the accounts that have no clear classification, so you know where to start. The question: does every account in the chart of accounts carry the correct account type?' },
    { h3: '2. Negative gross profit (high severity)' },
    { p: 'Cost of sales exceeds revenue for the period. If the cost pattern shows that cost is booked through periodic entries and the quarter as a whole is not loss-making, the severity drops to low and the report explains why. The question: are we really selling below cost, or was a period’s cost booked in one entry?' },
    { h3: '3. Fixed assets without depreciation (medium severity)' },
    { p: 'Fixed assets carry a positive net book value, yet no depreciation has been posted in the last 12 months, either to an account of depreciation type or to an account named as depreciation. The result is that both assets and profit are overstated by the missing charge. The question: is this land, which is not depreciated, or has depreciation simply not been recorded?' },
    { h3: '4. A profitable year with no income tax or zakat provision (medium severity)' },
    { p: 'The last complete financial year closed with a profit, and within three months of the year end there is no expense or liability on an account named as income tax or zakat. Paying an earlier year’s tax does not count as a provision. The question: where is the provision recorded? For the Saudi side of this question, see [[blog/zakat-vs-corporate-income-tax-saudi/|zakat versus corporate income tax in Saudi Arabia]].' },
    { h3: '5. Profit that never turned into cash (medium severity)' },
    { p: 'The income statement shows a profit while cash flow from operating activities is zero or negative. A second indicator sits alongside it: operations are consuming cash and financing is covering the gap. The question: where did the profit go? Receivables, inventory, or something else?' },
    { h3: '6. Variances against the comparative period (medium severity)' },
    { p: 'The analytical procedures compare revenue, cost of sales, operating expenses, gross margin, the expense to revenue ratio, and days sales outstanding and days payable outstanding. An amount is flagged when it moves more than 10% and reaches the materiality threshold, and a ratio is flagged when it moves more than 3 percentage points. How that threshold is set is covered in [[blog/materiality-isa-320-threshold/|our guide to materiality under ISA 320]]. The question: do I have an operational explanation for every variance?' },
    { h2: 'Why does reviewing the statements before sending them matter?' },
    { p: 'These are the statements that go to the bank, the partners and the tax authority. A classification error or a missing depreciation charge changes profit, and profit drives tax, distributions and financing decisions. Finding the problem before the statements are sent costs far less than correcting it afterwards, which is why the review belongs in every [[blog/year-end-close-checklist-egypt-saudi/|year-end close]], not after it.' },
    { h2: 'How to read the report' },
    { p: 'Each finding is shown with its severity and evidence: the accounts and entries that were read, and the largest entries behind every material movement. Start with high, then medium. Remember that an indicator is a question worth examining, not a conclusion that the statements are wrong. The report also states plainly what is outside its scope, such as the final presentation and classification of the published statements.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the balance sheet in Odoo as at the last day of the month and confirm that the totals balance. Then open the income statement for the last 12 months and look for the depreciation line. If you have fixed assets and no depreciation, or the balance sheet shows a difference, that is the first thing to review before you send any figure. It takes no more than 20 minutes.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-financial-statements-review|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'Does the report produce its own financial statements?', a: 'No. It reads the statements Odoo produces and reviews them. The final presentation and classification of the published statements is outside its scope, and the report says so explicitly.' },
    { q: 'When is an analytical variance flagged?', a: 'An amount is flagged when it moves more than 10% against the comparative period and reaches the materiality threshold. A ratio, such as gross margin or days sales outstanding, is flagged when it moves more than 3 percentage points.' },
    { q: 'Does negative gross profit mean we are selling at a loss?', a: 'Not necessarily. If cost is booked through periodic entries and the quarter as a whole is not loss-making, the report lowers the severity to low and explains why. Either way, the indicator is a question to examine, not a verdict.' },
    { q: 'What should I do if fixed assets show no depreciation?', a: 'First confirm whether the assets are land, which is not depreciated. If they are not, check that depreciation entries are actually being posted before the statements are sent to anyone.' }
  ],
  imageHook: ['Statements out in one click', 'Who reviewed them before they went out?']
} };
