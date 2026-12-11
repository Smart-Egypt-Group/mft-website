// 70. Working capital and the cash conversion cycle: DSO, DIO, DPO, how to read them and how to free cash
module.exports = {
  en: {
    slug: 'working-capital-cash-conversion-cycle',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a ranked collection list with a risk gauge beside each customer, with the first account to call today highlighted in cyan.' },
    date: '2026-02-13',
    updated: '2026-12-09',
    title: 'Cash conversion cycle: how to measure working capital and free cash',
    metaTitle: 'Cash Conversion Cycle: DSO, DIO, DPO and Working Capital',
    dek: 'A profitable company can still run out of cash if its money sits in stock and receivables. The cash conversion cycle shows how many days that takes, and which of three levers to pull first.',
    description: 'The cash conversion cycle explained: DSO, DIO and DPO formulas, a worked example, how to read the result and practical ways to free working capital.',
    keywords: [
      'cash conversion cycle',
      'working capital management',
      'how to calculate DSO DIO DPO',
      'how to improve the cash conversion cycle',
      'days sales outstanding formula',
      'days inventory outstanding',
      'days payable outstanding',
      'free up working capital'
    ],
    about: ['Cash conversion cycle', 'Working capital management', 'Days sales outstanding (DSO)', 'Days inventory outstanding (DIO)', 'Days payable outstanding (DPO)'],
    answer: 'The cash conversion cycle is the number of days between paying for inventory and collecting cash from customers. It equals days inventory outstanding (DIO) plus days sales outstanding (DSO) minus days payable outstanding (DPO). A shorter cycle means less cash tied up in working capital. Measure it monthly from the ledger, find the lever that moved, and act on that lever first.',
    takeaways: [
      'The cash conversion cycle (CCC) is DIO + DSO - DPO, as defined by the Association for Financial Professionals (AFP).',
      'Each component is a ratio of a balance sheet item to a flow: inventory and payables against cost of goods sold, receivables against credit sales.',
      'A shorter cycle generally frees cash, but the AFP describes the goal for payables as optimising DPO, not maximising it.',
      'The number is only as good as the ledger: unreconciled receivables, stale stock and unrecorded bills distort all three days.',
      'Turn the cycle into cash with a short list of actions per lever, an owner for each and a monthly review against the 13-week forecast.'
    ],
    body: [
      { p: 'Many owners in Egypt and Saudi Arabia see a profit on the income statement and an empty bank account in the same month. The gap is usually working capital: cash paid for stock that has not sold, and sales that customers have not paid for. The cash conversion cycle turns that gap into one number of days, and splits it into three parts you can manage separately.' },
      { p: 'This guide explains the formulas, shows a worked example, and sets out the actions we use to shorten the cycle without damaging customer or supplier relationships. It is written for finance managers and founders, and it fits with our [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]], which shows when the cash freed by these actions actually arrives.' },
      { h2: 'What is the cash conversion cycle?' },
      { p: 'The cash conversion cycle is the time, in days, that cash spends inside the operating cycle: from paying suppliers for inventory to collecting from customers for the goods sold. The AFP defines it as days inventory outstanding plus days sales outstanding minus days payable outstanding. A shorter cycle is generally preferred because cash returns to the business sooner and less outside funding is needed to run it.' },
      { p: 'Working capital management is the wider discipline of managing receivables, inventory and payables so that the business has enough liquidity without leaving cash idle. The cash conversion cycle is its headline measure; the three components tell you where to look.' },
      { h2: 'How do you calculate DSO, DIO and DPO?' },
      { p: 'Each component compares a balance with the flow that drives it, scaled to the number of days in the period. The AFP glossary and its payments guide on DPO use the formulas below; some sources use period-end balances and others use averages of opening and closing balances. Pick one convention and keep it every month, or the trend means nothing.' },
      { table: {
        caption: 'Cash conversion cycle components and formulas',
        head: ['Measure', 'Formula', 'What it tells you'],
        rows: [
          ['Days inventory outstanding (DIO)', 'Average inventory / cost of goods sold x days in period', 'How long stock sits before it is sold'],
          ['Days sales outstanding (DSO)', 'Trade receivables / credit sales x days in period', 'How long customers take to pay'],
          ['Days payable outstanding (DPO)', 'Average trade payables / cost of goods sold x days in period', 'How long the company takes to pay suppliers'],
          ['Cash conversion cycle (CCC)', 'DIO + DSO - DPO', 'Days of operations the company must fund itself']
        ]
      } },
      { p: 'Three practical points decide whether the figures are useful. First, use credit sales for DSO where cash sales are material; a retailer with mostly cash sales will show a misleadingly low DSO if total sales are used. Second, measure receivables and payables before VAT or consistently including it: invoices in Egypt and Saudi Arabia carry VAT, while sales and cost of goods sold in the ledger do not, so mixing the two inflates DSO and DPO. Third, exclude non-trade balances such as staff advances, related-party loans and supplier prepayments, or report them separately.' },
      { h2: 'What does a worked example look like?' },
      { p: 'The figures below are illustrative, not a benchmark. A distributor closes a 90-day quarter with the following data from its ledger.' },
      { table: {
        caption: 'Illustrative quarter for a distributor (amounts in thousands, excluding VAT)',
        head: ['Item', 'Amount', 'Calculation', 'Days'],
        rows: [
          ['Credit sales for the quarter', '9,000', '', ''],
          ['Cost of goods sold for the quarter', '6,300', '', ''],
          ['Trade receivables', '5,000', '5,000 / 9,000 x 90', 'DSO 50'],
          ['Average inventory', '4,200', '4,200 / 6,300 x 90', 'DIO 60'],
          ['Average trade payables', '2,100', '2,100 / 6,300 x 90', 'DPO 30'],
          ['Cash conversion cycle', '', '60 + 50 - 30', 'CCC 80']
        ]
      } },
      { p: 'An 80-day cycle means the company funds 80 days of operations from its own cash or from bank facilities. If it could reduce DSO by 10 days, the cash released is roughly 10 days of credit sales: 9,000 / 90 x 10, about 1,000 thousand. That simple translation, days into cash, is what makes the measure useful in a management meeting.' },
      { h2: 'How do you read the result: is a lower cycle always better?' },
      { p: 'Usually, but not at any cost. A short cycle achieved by refusing credit to good customers may lose sales; a long DPO achieved by paying suppliers late may cost discounts, raise prices or stop deliveries. The AFP payments guide on DPO makes the point directly: the goal is to optimise DPO, not to maximise it. A negative cycle is possible in some models, for example where customers pay in advance, and it is a strength only while volumes hold.' },
      { ul: [
        'Compare the cycle with your own history first, month by month, and only then with any sector reference you trust.',
        'Look at each component separately; a stable total can hide rising DSO offset by stretched payables.',
        'Read days together with balances: DSO can fall because sales spiked at month end, not because collections improved.',
        'Separate one-offs, such as a large tender receivable or a strategic stock build, and explain them in the commentary.'
      ] },
      { h2: 'How can you reduce DSO without losing customers?' },
      { p: 'Receivables are often the largest and fastest lever. The actions are mostly discipline rather than pressure.' },
      { ol: [
        'Invoice on the day of delivery or milestone, with the right customer data, so the e-invoice is accepted and the clock starts.',
        'Set credit limits and terms per customer in the ERP and block new orders when a customer is over limit or overdue, with an approval route for exceptions.',
        'Run a weekly collections list by ageing bucket with an owner per customer, and record promises to pay.',
        'Resolve disputes fast: a large share of overdue balances is often a missing delivery note, a price difference or a credit note nobody issued.',
        'Reconcile customer statements for the largest accounts every quarter so both sides agree the balance.'
      ] },
      { p: 'Our guide to [[blog/ai-accounts-receivable-collections/|AI in accounts receivable and collections]] shows how to prioritise the collections list and draft reminders, with a person approving every message.' },
      { h2: 'How can you reduce DIO?' },
      { ul: [
        'Classify stock by movement: fast, slow and no movement in the last 90 or 180 days, and review the slow and obsolete lines monthly.',
        'Set reorder points and minimum quantities from actual consumption, not from habit or the supplier’s preferred order size.',
        'Agree a disposal or promotion plan for slow lines; holding them costs space, insurance and capital.',
        'Check the valuation method and the count: an inflated stock balance from unrecorded issues or wrong costing inflates DIO. See [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO valuation in Odoo]].'
      ] },
      { h2: 'How should you manage DPO responsibly?' },
      { p: 'Paying suppliers on the agreed date, not earlier, is the first and most legitimate gain. Many companies pay early simply because the payment run is weekly and nobody checks due dates. Negotiate longer terms where your volume justifies it, compare the value of early payment discounts with your cost of funds, and keep critical suppliers paid on time. Never extend DPO by holding bills outside the ledger; that hides liabilities and breaks the reconciliation the cycle depends on.' },
      { h2: 'Which data problems distort the cash conversion cycle?' },
      { table: {
        caption: 'Ledger issues that distort the cycle and how to fix them',
        head: ['Problem', 'Effect on the cycle', 'Fix'],
        rows: [
          ['Unapplied customer receipts', 'DSO overstated', 'Match receipts to invoices weekly'],
          ['Old disputed or uncollectable balances', 'DSO overstated, profit overstated', 'Review ageing and provide or write off with approval'],
          ['Supplier bills recorded late', 'DPO understated, liabilities hidden', 'Accrue goods received not invoiced at month end'],
          ['Stock counts not posted', 'DIO wrong in either direction', 'Count, reconcile and post differences before measuring'],
          ['VAT included in balances but not in flows', 'DSO and DPO inflated', 'Use a consistent basis'],
          ['Prepayments mixed with payables', 'DPO understated', 'Map supplier advances to a separate account']
        ]
      } },
      { p: 'If the ageing reports and the general ledger do not agree, fix that first. A month-end close that reconciles sub-ledgers to the ledger, as in our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]], is the foundation for every working capital measure.' },
      { h2: 'How do you turn the cycle into a monthly working capital routine?' },
      { ol: [
        'Calculate DSO, DIO, DPO and the cycle at each month end on the same basis, with a 12-month trend.',
        'Translate each change into cash: one day of DSO equals one day of credit sales.',
        'Agree two or three actions per lever with an owner and a date, and record them in the management pack.',
        'Feed the expected cash from those actions into the 13-week forecast, so the bank and the board see when it lands.',
        'Review results next month: did the days move, and did the cash arrive?'
      ] },
      { quote: 'Profit tells you whether the business works. The cash conversion cycle tells you whether you can afford to wait for it.' },
      { p: 'Banks also look at these measures when they assess facilities; our article on [[blog/financing-readiness-bank-kafalah/|financing readiness]] explains what a credit file usually needs. MFT’s [[services/virtual-cfo/|Virtual CFO service]] includes the working capital position in the monthly management pack, with the actions and owners tracked from one month to the next. If you are deciding how to staff this, see [[blog/virtual-cfo-vs-full-time-cfo/|Virtual CFO or full-time CFO]].' },
      { p: 'This article is general information as of 9 December 2026, not financial advice for a specific case. The worked example uses illustrative figures; apply the formulas to your own reconciled ledger.' }
    ],
    faq: [
      { q: 'What is a good cash conversion cycle?', a: 'There is no single good number: it depends on the business model and sector. A distributor holding stock will run a longer cycle than a services firm. Compare your cycle with your own trend first, then with reliable sector data, and focus on the component that is moving.' },
      { q: 'What is the difference between working capital and the cash conversion cycle?', a: 'Working capital is an amount at a date: current assets minus current liabilities. The cash conversion cycle is a duration: the days cash is tied up in inventory and receivables, net of supplier credit. The cycle explains why the working capital amount changes.' },
      { q: 'Should DSO be calculated on total sales or credit sales?', a: 'Credit sales, where cash sales are material. Using total sales lowers DSO artificially for businesses with many cash or card sales. Whatever you choose, keep the same basis every month.' },
      { q: 'Can the cash conversion cycle be negative?', a: 'Yes, when the company collects from customers before it pays suppliers, for example with advance payments or very fast-moving stock on long supplier terms. It is a funding advantage while volumes hold, and a risk if sales fall.' },
      { q: 'How often should we measure the cycle?', a: 'Monthly, at each month end, after the sub-ledgers have been reconciled to the general ledger. Weekly tracking of receivables and the collections list is useful in between.' }
    ],
    sources: [
      { label: 'Association for Financial Professionals (AFP), Cash Conversion Cycle: what is it and how can you improve it', url: 'https://www.financialprofessionals.org/training-resources/resources/articles/Details/cash-conversion-cycle-what-is-it-and-how-can-you-improve-it' },
      { label: 'Association for Financial Professionals (AFP), Glossary: Cash conversion cycle', url: 'https://www.financialprofessionals.org/glossary/cash-conversion-cycle' },
      { label: 'Association for Financial Professionals (AFP), Payments Guide: Optimizing DPO, A Strategic Approach to Working Capital', url: 'https://resources.financialprofessionals.org/hubfs/GUIDES/PDFs/AFP%20Payments%20Guide%20Optimizing%20DPO%20A%20Strategic%20Approach%20to%20Working%20Capital.pdf' },
      { label: 'Corporate Finance Institute, Cash Conversion Cycle: overview, example, formula', url: 'https://corporatefinanceinstitute.com/resources/accounting/cash-conversion-cycle/' }
    ]
  },
  ar: {
    slug: 'working-capital-cash-conversion-cycle',
    topic: 'intelligence',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر قائمة تحصيل مرتبة بجوار كل عميل مؤشر لدرجة خطره، مع أول حساب يُتصل به اليوم مميزًا باللون السماوي.' },
    date: '2026-02-13',
    updated: '2026-12-09',
    title: 'دورة التحويل النقدي: كيف تقيس رأس المال العامل وتحرر السيولة',
    metaTitle: 'دورة التحويل النقدي ورأس المال العامل: {lat}DSO{/lat} و{lat}DIO{/lat} و{lat}DPO{/lat}',
    dek: 'قد تربح الشركة على الورق وتنفد سيولتها في الوقت نفسه إذا ظلت أموالها محبوسة في المخزون وأرصدة العملاء. دورة التحويل النقدي تقول لك كم يومًا يستغرق ذلك، وأي رافعة من ثلاث تبدأ بها.',
    description: 'دورة التحويل النقدي بالتفصيل: معادلات أيام التحصيل والمخزون والسداد، ومثال محسوب، وكيف تقرأ النتيجة، وخطوات عملية لتحرير رأس المال العامل.',
    keywords: [
      'دورة التحويل النقدي',
      'إدارة رأس المال العامل',
      'حساب متوسط فترة التحصيل',
      'معدل دوران المخزون بالأيام',
      'متوسط فترة السداد للموردين',
      'كيف تحسن دورة التحويل النقدي',
      'تحرير السيولة من المخزون والعملاء'
    ],
    about: ['دورة التحويل النقدي', 'إدارة رأس المال العامل', 'متوسط فترة التحصيل {lat}(DSO){/lat}', 'متوسط فترة بقاء المخزون {lat}(DIO){/lat}', 'متوسط فترة السداد {lat}(DPO){/lat}'],
    answer: 'دورة التحويل النقدي هي عدد الأيام بين سداد ثمن المخزون للمورد وتحصيل النقد من العميل. وتساوي أيام بقاء المخزون {lat}(DIO){/lat} زائد أيام التحصيل {lat}(DSO){/lat} ناقص أيام السداد للموردين {lat}(DPO){/lat}. وكلما قصرت الدورة قلّ النقد المحبوس في رأس المال العامل. قِسها شهريًا من الدفاتر، وحدد الرافعة التي تحركت، وابدأ بها.',
    takeaways: [
      'دورة التحويل النقدي تساوي {lat}DIO + DSO - DPO{/lat} وفق تعريف جمعية المهنيين الماليين {lat}(AFP){/lat}.',
      'كل مكون نسبة بين رصيد في الميزانية وتدفق: المخزون والموردون مقابل تكلفة المبيعات، والعملاء مقابل المبيعات الآجلة.',
      'الدورة الأقصر تحرر النقد عمومًا، لكن الجمعية تصف هدف إدارة الموردين بأنه ضبط أيام السداد لا إطالتها بلا حد.',
      'الرقم لا يزيد دقة عن الدفاتر: أرصدة العملاء غير المطابقة والمخزون الراكد والفواتير غير المسجلة تشوه الأيام الثلاثة.',
      'حوّل الدورة إلى نقد بقائمة قصيرة من الإجراءات لكل رافعة، ومسؤول عن كل إجراء، ومراجعة شهرية مقابل توقعات الثلاثة عشر أسبوعًا.'
    ],
    body: [
      { p: 'يرى كثير من أصحاب الشركات في مصر والسعودية ربحًا في قائمة الدخل وحسابًا بنكيًا شبه فارغ في الشهر نفسه. والفجوة في الغالب هي رأس المال العامل: نقد دُفع في مخزون لم يُبع بعد، ومبيعات لم يسددها العملاء بعد. ودورة التحويل النقدي تحول هذه الفجوة إلى رقم واحد بالأيام، وتقسمه إلى ثلاثة أجزاء يمكن إدارة كل منها على حدة.' },
      { p: 'يشرح هذا الدليل المعادلات، ويعرض مثالًا محسوبًا، ويضع الإجراءات التي نستخدمها لتقصير الدورة دون الإضرار بالعلاقة مع العملاء أو الموردين. وهو مكتوب للمديرين الماليين وأصحاب الشركات، ويكمّل [[blog/thirteen-week-cash-flow-forecast/|توقعات التدفق النقدي لثلاثة عشر أسبوعًا]] التي تبين متى يصل فعلًا النقد الذي تحرره هذه الإجراءات.' },
      { h2: 'ما هي دورة التحويل النقدي؟' },
      { p: 'دورة التحويل النقدي هي المدة بالأيام التي يقضيها النقد داخل الدورة التشغيلية: من سداد ثمن المخزون للموردين إلى تحصيل ثمن البضاعة المبيعة من العملاء. وتعرّفها جمعية المهنيين الماليين بأنها أيام بقاء المخزون زائد أيام التحصيل ناقص أيام السداد. والدورة الأقصر أفضل عمومًا، لأن النقد يعود إلى المنشأة أسرع وتقل حاجتها إلى تمويل خارجي لتشغيل نشاطها.' },
      { p: 'أما إدارة رأس المال العامل فهي المجال الأوسع: إدارة العملاء والمخزون والموردين بحيث تتوافر سيولة كافية دون ترك نقد معطل. ودورة التحويل النقدي مقياسها الرئيسي، ومكوناتها الثلاثة تدلك على موضع المشكلة.' },
      { h2: 'كيف تحسب متوسط فترة التحصيل وأيام المخزون وأيام السداد؟' },
      { p: 'يقارن كل مكون رصيدًا بالتدفق الذي يحركه، ثم يُضرب في عدد أيام الفترة. ويستخدم مسرد الجمعية ودليلها عن أيام السداد المعادلات التالية؛ وبعض المصادر يستخدم أرصدة آخر الفترة وبعضها متوسط الرصيد الافتتاحي والختامي. اختر طريقة واحدة والتزم بها كل شهر، وإلا فقد الاتجاه معناه.' },
      { table: {
        caption: 'مكونات دورة التحويل النقدي ومعادلاتها',
        head: ['المقياس', 'المعادلة', 'ما يخبرك به'],
        rows: [
          ['أيام بقاء المخزون {lat}(DIO){/lat}', 'متوسط المخزون / تكلفة المبيعات × أيام الفترة', 'كم يبقى المخزون قبل بيعه'],
          ['متوسط فترة التحصيل {lat}(DSO){/lat}', 'أرصدة العملاء التجارية / المبيعات الآجلة × أيام الفترة', 'كم يستغرق العملاء للسداد'],
          ['متوسط فترة السداد {lat}(DPO){/lat}', 'متوسط أرصدة الموردين التجارية / تكلفة المبيعات × أيام الفترة', 'كم تستغرق الشركة لسداد الموردين'],
          ['دورة التحويل النقدي {lat}(CCC){/lat}', '{lat}DIO + DSO - DPO{/lat}', 'عدد أيام التشغيل التي تمولها الشركة بنفسها']
        ]
      } },
      { p: 'ثلاث نقاط عملية تحدد هل الأرقام مفيدة. الأولى: استخدم المبيعات الآجلة في حساب فترة التحصيل إذا كانت المبيعات النقدية جوهرية؛ فمتجر تجزئة معظم مبيعاته نقدية سيظهر فترة تحصيل منخفضة بشكل مضلل إذا استُخدم إجمالي المبيعات. الثانية: احسب أرصدة العملاء والموردين قبل ضريبة القيمة المضافة أو بعدها بطريقة ثابتة؛ فالفواتير في مصر والسعودية تحمل الضريبة، بينما المبيعات وتكلفة المبيعات في الدفاتر لا تحملها، والخلط بينهما يضخم أيام التحصيل والسداد. الثالثة: استبعد الأرصدة غير التجارية كسلف الموظفين وقروض الأطراف ذات العلاقة والدفعات المقدمة للموردين، أو اعرضها منفصلة.' },
      { h2: 'كيف يبدو مثال محسوب لدورة التحويل النقدي؟' },
      { p: 'الأرقام التالية توضيحية وليست معيارًا للقطاع. شركة توزيع تقفل ربعًا من تسعين يومًا بالبيانات التالية من دفاترها.' },
      { table: {
        caption: 'ربع توضيحي لشركة توزيع (المبالغ بالآلاف، بدون ضريبة القيمة المضافة)',
        head: ['البند', 'المبلغ', 'طريقة الحساب', 'الأيام'],
        rows: [
          ['المبيعات الآجلة للربع', '{lat}9,000{/lat}', '', ''],
          ['تكلفة المبيعات للربع', '{lat}6,300{/lat}', '', ''],
          ['أرصدة العملاء التجارية', '{lat}5,000{/lat}', '{lat}5,000 / 9,000{/lat} × {lat}90{/lat}', '{lat}DSO 50{/lat}'],
          ['متوسط المخزون', '{lat}4,200{/lat}', '{lat}4,200 / 6,300{/lat} × {lat}90{/lat}', '{lat}DIO 60{/lat}'],
          ['متوسط أرصدة الموردين', '{lat}2,100{/lat}', '{lat}2,100 / 6,300{/lat} × {lat}90{/lat}', '{lat}DPO 30{/lat}'],
          ['دورة التحويل النقدي', '', '{lat}60 + 50 - 30{/lat}', '{lat}CCC 80{/lat}']
        ]
      } },
      { p: 'دورة من ثمانين يومًا تعني أن الشركة تمول ثمانين يومًا من التشغيل من نقدها أو من التسهيلات البنكية. ولو خفضت فترة التحصيل عشرة أيام، فالنقد المتحرر يقارب مبيعات عشرة أيام آجلة: {lat}9,000 / 90{/lat} × {lat}10{/lat}، أي نحو {lat}1,000{/lat} ألف. وهذه الترجمة البسيطة من الأيام إلى النقد هي ما يجعل المقياس مفيدًا في اجتماع الإدارة.' },
      { h2: 'كيف تقرأ النتيجة: هل الدورة الأقصر أفضل دائمًا؟' },
      { p: 'غالبًا نعم، لكن ليس بأي ثمن. فالدورة القصيرة التي تأتي من رفض البيع الآجل لعملاء جيدين قد تخسر مبيعات، وإطالة أيام السداد بالتأخر على الموردين قد تكلف خصومات أو ترفع الأسعار أو توقف التوريد. ويقول دليل الجمعية عن أيام السداد ذلك صراحة: الهدف ضبطها لا تعظيمها. والدورة السالبة ممكنة في بعض النماذج، مثل تحصيل دفعات مقدمة من العملاء، وهي ميزة ما دامت المبيعات مستقرة.' },
      { ul: [
        'قارن الدورة بتاريخ شركتك أولًا شهرًا بشهر، ثم بأي مرجع قطاعي تثق به.',
        'انظر إلى كل مكون منفردًا؛ فالإجمالي المستقر قد يخفي فترة تحصيل ترتفع يقابلها تأخير في سداد الموردين.',
        'اقرأ الأيام مع الأرصدة: قد تنخفض فترة التحصيل لأن المبيعات قفزت في آخر الشهر لا لأن التحصيل تحسن.',
        'افصل البنود غير المتكررة، كمستحقات مناقصة كبيرة أو بناء مخزون مقصود، واشرحها في التعليق.'
      ] },
      { h2: 'كيف تخفض فترة التحصيل دون أن تخسر العملاء؟' },
      { p: 'أرصدة العملاء غالبًا أكبر الروافع وأسرعها، والإجراءات في معظمها انضباط لا ضغط.' },
      { ol: [
        'أصدر الفاتورة يوم التسليم أو إنجاز المرحلة، ببيانات العميل الصحيحة، حتى تُقبل الفاتورة الإلكترونية ويبدأ العد.',
        'حدد حد الائتمان وشروط السداد لكل عميل في نظام {lat}ERP{/lat}، وأوقف الطلبات الجديدة للعميل المتجاوز للحد أو المتأخر، مع مسار اعتماد للاستثناءات.',
        'أعد قائمة تحصيل أسبوعية حسب أعمار الديون، لكل عميل مسؤول، وسجّل وعود السداد.',
        'احسم النزاعات بسرعة: كثير من المتأخرات سببه إذن تسليم ناقص أو فرق سعر أو إشعار دائن لم يصدر.',
        'طابق كشوف الحساب مع أكبر العملاء كل ربع حتى يتفق الطرفان على الرصيد.'
      ] },
      { p: 'ويشرح دليلنا عن [[blog/ai-accounts-receivable-collections/|الذكاء الاصطناعي في إدارة الذمم المدينة والتحصيل]] كيف ترتب قائمة التحصيل وتصوغ رسائل التذكير، مع اعتماد شخص لكل رسالة.' },
      { h2: 'كيف تخفض أيام بقاء المخزون؟' },
      { ul: [
        'صنّف المخزون حسب الحركة: سريع، وبطيء، وراكد بلا حركة في آخر {lat}90{/lat} أو {lat}180{/lat} يومًا، وراجع البطيء والمتقادم شهريًا.',
        'حدد نقاط إعادة الطلب والحد الأدنى من الاستهلاك الفعلي، لا من العادة أو حجم الطلب الذي يفضله المورد.',
        'اتفق على خطة تصريف أو عروض للأصناف البطيئة؛ فالاحتفاظ بها يكلف مساحة وتأمينًا ورأس مال.',
        'تحقق من طريقة التقييم والجرد: رصيد مخزون متضخم بسبب صرف غير مسجل أو تكلفة خاطئة يضخم أيام المخزون. راجع [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون بطريقتي {lat}FIFO{/lat} و{lat}AVCO{/lat} في {lat}Odoo{/lat}]].'
      ] },
      { h2: 'كيف تدير أيام السداد للموردين بمسؤولية؟' },
      { p: 'أول مكسب وأكثرها مشروعية أن تسدد للمورد في التاريخ المتفق عليه لا قبله. فكثير من الشركات تسدد مبكرًا لأن دورة الدفع أسبوعية ولا أحد يراجع تواريخ الاستحقاق. فاوض على آجال أطول حيث يبرر حجم تعاملك ذلك، وقارن قيمة خصم السداد المبكر بتكلفة تمويلك، وحافظ على انتظام السداد للموردين الحرجين. ولا تطل أيام السداد أبدًا بإبقاء الفواتير خارج الدفاتر؛ فهذا يخفي التزامات ويكسر المطابقة التي تعتمد عليها الدورة.' },
      { h2: 'ما مشكلات البيانات التي تشوه دورة التحويل النقدي؟' },
      { table: {
        caption: 'مشكلات في الدفاتر تشوه الدورة وكيف تعالجها',
        head: ['المشكلة', 'أثرها على الدورة', 'العلاج'],
        rows: [
          ['مقبوضات عملاء غير مخصصة لفواتير', 'فترة تحصيل مبالغ فيها', 'تخصيص المقبوضات للفواتير أسبوعيًا'],
          ['أرصدة قديمة متنازع عليها أو غير قابلة للتحصيل', 'فترة تحصيل وربح مبالغ فيهما', 'مراجعة الأعمار وتكوين مخصص أو الإعدام باعتماد'],
          ['تسجيل فواتير الموردين متأخرًا', 'أيام سداد أقل من الحقيقة والتزامات مخفية', 'استحقاق البضاعة المستلمة غير المفوترة في آخر الشهر'],
          ['نتائج جرد غير مرحّلة', 'أيام مخزون خاطئة في أي اتجاه', 'الجرد والمطابقة وترحيل الفروق قبل القياس'],
          ['الضريبة داخل الأرصدة وخارج التدفقات', 'تضخم أيام التحصيل والسداد', 'استخدام أساس ثابت'],
          ['خلط الدفعات المقدمة بأرصدة الموردين', 'أيام سداد أقل من الحقيقة', 'فصل دفعات الموردين المقدمة في حساب مستقل']
        ]
      } },
      { p: 'إذا لم تتطابق تقارير الأعمار مع الأستاذ العام فابدأ بإصلاح ذلك. والإقفال الشهري الذي يطابق الدفاتر المساعدة مع الأستاذ العام، كما في [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري على {lat}Odoo{/lat}]]، هو الأساس لكل مقياس من مقاييس رأس المال العامل.' },
      { h2: 'كيف تحول الدورة إلى روتين شهري لإدارة رأس المال العامل؟' },
      { ol: [
        'احسب أيام التحصيل والمخزون والسداد والدورة في نهاية كل شهر على الأساس نفسه، مع اتجاه اثني عشر شهرًا.',
        'ترجم كل تغير إلى نقد: يوم واحد من فترة التحصيل يساوي مبيعات يوم آجلة.',
        'اتفق على إجراءين أو ثلاثة لكل رافعة، لكل منها مسؤول وتاريخ، وسجلها في التقرير الإداري الشهري.',
        'أدخل النقد المتوقع من هذه الإجراءات في توقعات الثلاثة عشر أسبوعًا، حتى يرى البنك ومجلس الإدارة متى يصل.',
        'راجع النتائج في الشهر التالي: هل تحركت الأيام، وهل وصل النقد؟'
      ] },
      { quote: 'الربح يقول لك هل النشاط ناجح. ودورة التحويل النقدي تقول لك هل تستطيع أن تنتظره.' },
      { p: 'وتنظر البنوك أيضًا إلى هذه المقاييس عند دراسة التسهيلات؛ ويشرح مقالنا عن [[blog/financing-readiness-bank-kafalah/|الجاهزية للتمويل]] ما يحتاجه ملف الائتمان عادة. وتتضمن [[services/virtual-cfo/|خدمة المدير المالي الافتراضي من {lat}MFT{/lat}]] موقف رأس المال العامل في التقرير الإداري الشهري، مع متابعة الإجراءات والمسؤولين من شهر إلى آخر. وإن كنت تفكر في من يتولى هذا العمل، فاقرأ [[blog/virtual-cfo-vs-full-time-cfo/|المدير المالي الافتراضي أم المدير المالي المتفرغ]].' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة مالية لحالة بعينها. والمثال المحسوب يستخدم أرقامًا توضيحية؛ طبّق المعادلات على دفاترك بعد مطابقتها.' }
    ],
    faq: [
      { q: 'ما هي دورة التحويل النقدي الجيدة؟', a: 'لا يوجد رقم واحد جيد؛ فهو يتوقف على نموذج العمل والقطاع. شركة توزيع تحتفظ بمخزون ستكون دورتها أطول من شركة خدمات. قارن دورتك باتجاهها التاريخي أولًا، ثم ببيانات قطاعية موثوقة، وركز على المكون الذي يتحرك.' },
      { q: 'ما الفرق بين رأس المال العامل ودورة التحويل النقدي؟', a: 'رأس المال العامل مبلغ في تاريخ معين: الأصول المتداولة ناقص الالتزامات المتداولة. أما دورة التحويل النقدي فمدة: الأيام التي يظل فيها النقد محبوسًا في المخزون والعملاء بعد خصم ائتمان الموردين. والدورة تفسر لماذا يتغير مبلغ رأس المال العامل.' },
      { q: 'هل يُحسب متوسط فترة التحصيل على إجمالي المبيعات أم المبيعات الآجلة؟', a: 'على المبيعات الآجلة إذا كانت المبيعات النقدية جوهرية؛ فاستخدام الإجمالي يخفض فترة التحصيل بشكل مصطنع في الأنشطة التي تكثر فيها المبيعات النقدية أو بالبطاقات. وأيًا كان اختيارك، التزم بالأساس نفسه كل شهر.' },
      { q: 'هل يمكن أن تكون دورة التحويل النقدي سالبة؟', a: 'نعم، حين تحصّل الشركة من العملاء قبل أن تسدد للموردين، كالدفعات المقدمة أو مخزون سريع الدوران بآجال سداد طويلة. وهي ميزة تمويلية ما دامت المبيعات مستقرة، وخطر إذا تراجعت.' },
      { q: 'كم مرة نقيس الدورة؟', a: 'شهريًا في نهاية كل شهر، بعد مطابقة الدفاتر المساعدة مع الأستاذ العام. والمتابعة الأسبوعية لأرصدة العملاء وقائمة التحصيل مفيدة بين الإقفالين.' }
    ],
    sources: [
      { label: 'جمعية المهنيين الماليين {lat}(AFP){/lat}، {lat}Cash Conversion Cycle{/lat}: {lat}what is it and how can you improve it{/lat}', url: 'https://www.financialprofessionals.org/training-resources/resources/articles/Details/cash-conversion-cycle-what-is-it-and-how-can-you-improve-it' },
      { label: 'جمعية المهنيين الماليين {lat}(AFP){/lat}، مسرد المصطلحات: {lat}Cash conversion cycle{/lat}', url: 'https://www.financialprofessionals.org/glossary/cash-conversion-cycle' },
      { label: 'جمعية المهنيين الماليين {lat}(AFP){/lat}، {lat}Payments Guide{/lat}: {lat}Optimizing DPO, A Strategic Approach to Working Capital{/lat}', url: 'https://resources.financialprofessionals.org/hubfs/GUIDES/PDFs/AFP%20Payments%20Guide%20Optimizing%20DPO%20A%20Strategic%20Approach%20to%20Working%20Capital.pdf' },
      { label: '{lat}Corporate Finance Institute{/lat}، {lat}Cash Conversion Cycle{/lat}: {lat}overview, example, formula{/lat}', url: 'https://corporatefinanceinstitute.com/resources/accounting/cash-conversion-cycle/' }
    ]
  }
};
