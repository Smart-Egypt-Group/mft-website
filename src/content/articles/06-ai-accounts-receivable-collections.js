// 06. AI in accounts receivable and collections: prediction, prioritisation, cash application and controls
module.exports = {
  en: {
    slug: 'ai-accounts-receivable-collections',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a ranked collection list with a risk gauge beside each customer, with the first account to call today highlighted in cyan.' },
    date: '2026-01-29',
    title: 'AI in accounts receivable and collections: who to call first, and why',
    metaTitle: 'AI in Accounts Receivable and Collections',
    dek: 'AI can predict which invoices will be paid late, rank who to call today, match receipts to invoices and draft the reminder. A person still decides what is said to a customer, and what is written off.',
    description: 'AI in accounts receivable and collections: payment prediction, ranked call lists, risk scores, cash application, dunning drafts, IFRS 9 and controls.',
    keywords: [
      'AI in accounts receivable',
      'AI collections',
      'payment prediction model',
      'automated cash application',
      'collections prioritisation',
      'AI dunning letters'
    ],
    about: ['Accounts receivable', 'Artificial intelligence', 'Credit control', 'IFRS 9 Financial Instruments (expected credit losses)', 'Cash application', 'Odoo'],
    answer: 'AI in accounts receivable predicts when each open invoice is likely to be paid, ranks customers so the collections team calls the right ones first, scores customer credit risk, matches incoming receipts to invoices and drafts reminders for a person to approve. It improves where effort goes. Credit limits, disputes, settlements and write-offs remain human decisions.',
    takeaways: [
      'The aim is not more reminders; it is the right call to the right customer before the invoice is late.',
      'Payment prediction needs clean history: invoice dates, due dates, actual payment dates, disputes and credit notes.',
      'Cash application is often the fastest win, because unapplied receipts distort every other receivables number.',
      'AI drafts the reminder; a person approves the tone and the content before anything reaches a customer.',
      'Payment behaviour data can inform the IFRS 9 provision matrix, but the model does not set the provision.'
    ],
    body: [
      { p: 'Most collections teams work the ageing report from the top: the biggest balance over 90 days gets the first call. It feels logical, and it is often the least productive call of the day. That customer may have a dispute nobody has logged, while a usually reliable customer is drifting from 30 days to 50 and nobody has noticed. AI in accounts receivable is useful because it looks forward, at who is likely to pay late, rather than back at who already has.' },
      { p: 'This article explains what AI can do in receivables and collections, what data it needs, where it connects to the expected credit loss provision, and which decisions stay with people.' },
      { h2: 'What is AI in accounts receivable?' },
      { p: 'AI in accounts receivable is the use of payment history and statistical models to predict when invoices will be paid, prioritise collection effort, score customer credit risk, match receipts to invoices and draft customer communications, with people approving credit decisions, customer messages and write-offs. It is a decision aid for the credit controller, not an autonomous collector.' },
      { p: 'It complements the wider uses of AI in finance described in [[blog/ai-in-accounting-guide-2026/|our guide to AI in accounting]], and it feeds directly into cash planning, covered in [[blog/ai-cash-flow-forecasting-treasury/|AI for cash-flow forecasting]].' },
      { h2: 'How does AI predict when a customer will pay?' },
      { p: 'AI predicts payment timing by learning from each customer’s past behaviour, how many days after the due date they actually paid, and from the features of each new invoice. The output is an expected payment date or a probability of paying late for every open invoice.' },
      { p: 'The features that usually matter are simple and already in the ledger:' },
      { ul: [
        'The customer’s average and recent days beyond terms, and whether the trend is getting worse.',
        'Invoice size relative to that customer’s usual invoices.',
        'Disputes, credit notes and partial payments on recent invoices.',
        'Payment terms, salesperson and product line.',
        'Calendar effects: month-end and quarter-end paying habits, public holidays and, for many customers in Egypt and Saudi Arabia, Ramadan and Eid periods.'
      ] },
      { p: 'A useful check before trusting any model: compare its predictions with a naive rule, such as “this customer pays as late as their last three invoices”. If the model does not beat the naive rule on past data, it is not ready.' },
      { h2: 'How does AI prioritise the collection list?' },
      { p: 'AI prioritises collections by combining the probability of late payment with the amount at stake and the cost of delay, so the team sees a ranked list each morning instead of a static ageing report. The top of the list is the customer where a call today changes the outcome most.' },
      { table: {
        caption: 'Ageing report versus an AI-prioritised collection list',
        head: ['Aspect', 'Ageing report', 'AI-prioritised list'],
        rows: [
          ['Looks at', 'How late invoices already are', 'How likely each invoice is to become late'],
          ['First call', 'Largest balance in the oldest bucket', 'Highest expected impact of acting today'],
          ['Catches', 'Problems after they happen', 'Customers drifting before they cross the due date'],
          ['Disputes', 'Often hidden inside old balances', 'Flagged from credit notes and partial payments'],
          ['Weakness', 'Treats all customers alike', 'Only as good as the payment history behind it']
        ]
      } },
      { p: 'Keep the ageing report. Your auditor, your bank and your provision model still use it. The ranked list changes the order of work, not the record.' },
      { h2: 'What is customer risk scoring and how should it be used?' },
      { p: 'Customer risk scoring gives each customer a grade based on payment behaviour, exposure against the credit limit, disputes and any external information the company is allowed to use. It should inform credit limit reviews and payment terms, not set them automatically.' },
      { p: 'Two rules keep scoring safe. First, every score must be explainable in plain terms: “paid on average 40 days late over the last six invoices, two disputes open”. Second, a change in credit limit or terms is approved by the person the delegation of authority names, usually the finance manager or the credit committee, with sales consulted. A score is an input to that decision.' },
      { h2: 'How does AI help with cash application?' },
      { p: 'Cash application is matching each incoming receipt to the invoices it pays, and AI helps by reading remittance details and proposing matches when the payment reference is missing or wrong. In many companies this is the quickest win, because unapplied receipts make the ageing, the follow-up and the forecast all wrong at once.' },
      { p: 'The typical hard cases are a single transfer paying several invoices, a payment net of bank charges or withholding, a payment from a related company or a person rather than the customer, and a reference that quotes the order number instead of the invoice. Rules handle exact amounts and references; models suggest the rest from patterns in the customer’s history. In Odoo, reconciliation models handle the rule part, and our article on [[blog/ai-journal-entries-bank-reconciliation/|AI for journal entries and bank reconciliation]] explains how to add suggestions without losing the review. The control behind it is in [[blog/bank-reconciliation-controls/|bank reconciliation controls]].' },
      { p: 'Odoo’s own documentation gives the right order of work: reconcile bank transactions before processing payment follow-ups, so reminders are not sent for invoices already paid. A reminder to a customer who has paid is the fastest way to lose goodwill.' },
      { h2: 'Can AI write dunning letters and reminders?' },
      { p: 'AI can draft reminders and dunning letters tailored to the customer, the invoice and the stage of follow-up, but a person should approve each message before it is sent. Tone, timing and what is promised to a customer are commercial decisions.' },
      { ol: [
        'Define the follow-up levels and their timing in the ERP, for example a courtesy reminder before the due date and firmer steps after it. Odoo’s follow-up feature schedules actions by the number of overdue days.',
        'Let AI draft the message for each level, using only facts from the ledger: invoice numbers, dates, amounts outstanding and payments received.',
        'Exclude invoices under dispute from automatic reminders until the dispute is resolved.',
        'Route each draft to the account owner for approval, with key accounts always reviewed by the finance manager.',
        'Log what was sent, when and by whom, on the customer record.'
      ] },
      { p: 'Every number in a draft must come from the ledger. A model that invents a balance or a due date in a letter to a customer creates a dispute, which is why we apply the rule in [[blog/agents-draft-people-approve/|agents draft, people approve]] to every outgoing message.' },
      { h2: 'How does AI in receivables relate to expected credit loss under IFRS 9?' },
      { p: 'Payment behaviour data from receivables can support the expected credit loss estimate under IFRS 9, but it does not replace the accounting judgement. For trade receivables without a significant financing component, IFRS 9 paragraph 5.5.15 requires the loss allowance to be measured at lifetime expected credit losses, the simplified approach.' },
      { p: 'IFRS 9 allows practical expedients for this measurement, and its application guidance gives a provision matrix as an example: historical loss rates by ageing band or customer group, adjusted for current conditions and forward-looking information. Better data on how customer groups actually pay can sharpen those groupings and loss rates. It does not decide them. The provision, the groupings and the forward-looking adjustments are management estimates, reviewed by the external auditor, and our article on [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]] shows how to document them.' },
      { h2: 'What data and controls does AI in receivables need?' },
      { p: 'AI in receivables needs complete, consistent history and a clear line on who decides what. Check these before any model is trained or switched on.' },
      { ul: [
        'At least two years of invoices with issue date, due date and the actual date each was settled, not only the current balance.',
        'Credit notes linked to the invoices they correct, and disputes recorded with a reason.',
        'One customer record per customer, with related companies identified.',
        'Receipts reconciled promptly, so the history reflects real payment dates.',
        'Written credit policy: who approves limits, terms, settlements and write-offs.',
        'Data protection: where customers are individuals, their data is personal data under Egypt’s Personal Data Protection Law No. 151 of 2020 or Saudi Arabia’s Personal Data Protection Law, supervised by SDAIA, so limit what is sent to any external AI service.'
      ] },
      { p: 'Then add the controls: a named owner for the model, monthly comparison of predicted and actual payment dates, a review of overridden recommendations, and an audit trail of every message sent. Internal audit can test these like any other control; see [[blog/continuous-auditing-ai-vs-traditional-audit/|continuous auditing with AI]].' },
      { h2: 'Where should a finance team start?' },
      { p: 'Start with cash application and a ranked call list, because both use data you already have and both are easy to check. Measure days sales outstanding, the share of receipts applied on the day they arrive and the share of overdue balance under dispute before and after. When those are stable, add payment prediction to the cash forecast. If you want help setting up the policy and the measures, our [[services/virtual-cfo/|Virtual CFO service]] runs receivables reviews with finance teams in Egypt and Saudi Arabia.' }
    ],
    faq: [
      { q: 'Can AI decide a customer’s credit limit?', a: 'It can recommend one and explain why, but the decision belongs to the person or committee named in the delegation of authority. Credit limits are commercial and risk decisions that affect sales. Keep the recommendation, the decision and the reason on file.' },
      { q: 'How accurate are payment prediction models?', a: 'Accuracy depends on the quality of your payment history and how stable your customers’ behaviour is. Measure it yourself by comparing predicted and actual payment dates each month. If the model does not beat a simple rule based on each customer’s recent history, do not use it.' },
      { q: 'Should AI send reminders to customers automatically?', a: 'Courtesy reminders before the due date can be automated once the templates are approved and disputed invoices are excluded. Firmer messages, and anything to key accounts, should be approved by a person. Every figure in a message must come from the ledger.' },
      { q: 'What is cash application in accounts receivable?', a: 'Cash application is matching each customer payment to the specific invoices it settles. It is hard when one payment covers several invoices, the reference is missing or bank charges are deducted. Unapplied cash makes the ageing, the reminders and the forecast unreliable.' },
      { q: 'Does AI replace the ageing report for the IFRS 9 provision?', a: 'No. The ageing report and a provision matrix remain the usual basis for trade receivables under the IFRS 9 simplified approach. AI-derived payment behaviour can help refine customer groupings and loss rates, but the estimate stays a management judgement reviewed by the auditor.' }
    ],
    sources: [
      { label: 'Odoo 19.0 documentation, "Follow-up on invoices"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/payments/follow_up.html' },
      { label: 'Odoo 19.0 documentation, "Reconciliation models"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation_models.html' },
      { label: 'IFRS Foundation, IFRS 9 Financial Instruments (paragraph 5.5.15, simplified approach)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs9.html' },
      { label: 'Library of Congress, Global Legal Monitor, "Egypt: Country’s First Law on Protection of Personal Data Enters into Force" (October 2020)', url: 'https://www.loc.gov/item/global-legal-monitor/2020-10-29/egypt-countrys-first-law-on-protection-of-personal-data-enters-into-force/' },
      { label: 'SDAIA, Regulation on Personal Data Transfer outside the Kingdom (under the Personal Data Protection Law)', url: 'https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf' }
    ]
  },
  ar: {
    slug: 'ai-accounts-receivable-collections',
    topic: 'ai',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر قائمة تحصيل مرتبة بجوار كل عميل مؤشر لدرجة خطره، مع أول حساب يُتصل به اليوم مميزًا باللون السماوي.' },
    date: '2026-01-29',
    title: 'الذكاء الاصطناعي في الذمم المدينة والتحصيل: بمن تتصل أولًا ولماذا',
    metaTitle: 'الذكاء الاصطناعي في الذمم المدينة وتحصيل المديونيات',
    dek: 'الذكاء الاصطناعي يتوقع أي الفواتير ستتأخر، ويرتب من تتصل به اليوم، ويطابق التحصيلات مع الفواتير، ويصوغ خطاب المطالبة. لكن الإنسان يقرر ما يُقال للعميل وما يُعدم من الديون.',
    description: 'الذكاء الاصطناعي في الذمم المدينة وتحصيل المديونيات: توقع السداد، وترتيب قائمة التحصيل، وتقييم خطر العملاء، ومطابقة التحصيلات، وخطابات المطالبة، والربط بالمعيار {lat}IFRS 9{/lat}.',
    keywords: [
      'الذكاء الاصطناعي في الذمم المدينة',
      'تحصيل المديونيات بالذكاء الاصطناعي',
      'توقع سداد العملاء',
      'مطابقة التحصيلات مع الفواتير',
      'خطابات المطالبة للعملاء',
      'الخسائر الائتمانية المتوقعة {lat}IFRS 9{/lat}'
    ],
    about: ['الذمم المدينة', 'الذكاء الاصطناعي', 'إدارة الائتمان', 'المعيار الدولي {lat}IFRS 9{/lat} (الخسائر الائتمانية المتوقعة)', 'مطابقة التحصيلات', '{lat}Odoo{/lat}'],
    answer: 'الذكاء الاصطناعي في الذمم المدينة يتوقع موعد سداد كل فاتورة مفتوحة، ويرتب العملاء ليتصل فريق التحصيل بالأهم أولًا، ويقيّم خطر الائتمان لكل عميل، ويطابق التحصيلات الواردة مع الفواتير، ويصوغ رسائل التذكير ليعتمدها شخص. إنه يحسّن توجيه الجهد. أما حدود الائتمان والنزاعات والتسويات وإعدام الديون فتبقى قرارات بشرية.',
    takeaways: [
      'الهدف ليس مزيدًا من رسائل التذكير، بل الاتصال الصحيح بالعميل الصحيح قبل أن تتأخر الفاتورة.',
      'توقع السداد يحتاج تاريخًا نظيفًا: تاريخ الفاتورة، وتاريخ الاستحقاق، وتاريخ السداد الفعلي، والنزاعات، والإشعارات الدائنة.',
      'مطابقة التحصيلات غالبًا أسرع مكسب، لأن التحصيلات غير المطابقة تشوّه كل أرقام المدينين الأخرى.',
      'الذكاء الاصطناعي يصوغ رسالة التذكير، والإنسان يعتمد نبرتها ومحتواها قبل أن تصل إلى العميل.',
      'بيانات سلوك السداد قد تدعم مصفوفة المخصص وفق {lat}IFRS 9{/lat}، لكن النموذج لا يحدد المخصص.'
    ],
    body: [
      { p: 'أغلب فرق التحصيل تعمل على تقرير أعمار الديون من أعلاه: أكبر رصيد تجاوز {lat}90{/lat} يومًا يأخذ أول اتصال. يبدو هذا منطقيًا، وكثيرًا ما يكون أقل اتصالات اليوم جدوى. فقد يكون لدى هذا العميل نزاع لم يسجله أحد، بينما عميل منتظم عادة ينزلق من {lat}30{/lat} يومًا إلى {lat}50{/lat} دون أن ينتبه أحد. وفائدة الذكاء الاصطناعي في الذمم المدينة أنه ينظر إلى الأمام، إلى من يُرجّح أن يتأخر، لا إلى الخلف، إلى من تأخر بالفعل.' },
      { p: 'يشرح هذا المقال ما يستطيعه الذكاء الاصطناعي في الذمم المدينة والتحصيل، والبيانات التي يحتاجها، وصلته بمخصص الخسائر الائتمانية المتوقعة، والقرارات التي تبقى عند الإنسان.' },
      { h2: 'ما الذكاء الاصطناعي في الذمم المدينة؟' },
      { p: 'الذكاء الاصطناعي في الذمم المدينة هو استخدام تاريخ السداد والنماذج الإحصائية لتوقع موعد سداد الفواتير، وترتيب جهد التحصيل، وتقييم خطر ائتمان العملاء، ومطابقة التحصيلات مع الفواتير، وصياغة المراسلات، على أن يعتمد الإنسان قرارات الائتمان والرسائل الموجهة للعملاء وإعدام الديون. إنه أداة دعم قرار لمسؤول الائتمان، لا محصّل مستقل.' },
      { p: 'وهو يكمّل الاستخدامات الأوسع للذكاء الاصطناعي في الإدارة المالية التي عرضناها في [[blog/ai-in-accounting-guide-2026/|دليلنا للذكاء الاصطناعي في المحاسبة]]، ويغذي مباشرة تخطيط النقدية الذي نتناوله في [[blog/ai-cash-flow-forecasting-treasury/|الذكاء الاصطناعي في التنبؤ بالتدفقات النقدية]].' },
      { h2: 'كيف يتوقع الذكاء الاصطناعي موعد سداد العميل؟' },
      { p: 'يتوقع الذكاء الاصطناعي موعد السداد بالتعلم من سلوك كل عميل في الماضي، أي كم يومًا بعد الاستحقاق سدد فعلًا، ومن خصائص كل فاتورة جديدة. والمُخرج تاريخ سداد متوقع أو احتمال تأخر لكل فاتورة مفتوحة.' },
      { p: 'والخصائص المؤثرة عادة بسيطة وموجودة بالفعل في الدفاتر:' },
      { ul: [
        'متوسط أيام التأخر عن شروط السداد لدى العميل وآخرها، وهل الاتجاه يسوء.',
        'حجم الفاتورة مقارنة بفواتير العميل المعتادة.',
        'النزاعات والإشعارات الدائنة والسداد الجزئي في الفواتير الأخيرة.',
        'شروط السداد، ومندوب المبيعات، وخط المنتج.',
        'أثر التقويم: عادات السداد في نهاية الشهر والربع، والعطلات الرسمية، وفترتا رمضان والعيد لدى كثير من العملاء في مصر والسعودية.'
      ] },
      { p: 'وقبل أن تثق بأي نموذج اختبره: قارن توقعاته بقاعدة ساذجة مثل «العميل يسدد متأخرًا بقدر آخر ثلاث فواتير له». فإن لم يتفوق النموذج على هذه القاعدة في البيانات السابقة فهو غير جاهز.' },
      { h2: 'كيف يرتب الذكاء الاصطناعي قائمة التحصيل؟' },
      { p: 'يرتب الذكاء الاصطناعي التحصيل بالجمع بين احتمال التأخر والمبلغ المعرض للخطر وتكلفة التأخير، فيرى الفريق كل صباح قائمة مرتبة بدلًا من تقرير أعمار ثابت. وأول القائمة هو العميل الذي يغيّر الاتصال به اليوم النتيجة أكثر من غيره.' },
      { table: {
        caption: 'تقرير أعمار الديون مقابل قائمة تحصيل يرتبها الذكاء الاصطناعي',
        head: ['الجانب', 'تقرير أعمار الديون', 'القائمة المرتبة بالذكاء الاصطناعي'],
        rows: [
          ['ينظر إلى', 'كم تأخرت الفواتير بالفعل', 'احتمال أن تتأخر كل فاتورة'],
          ['أول اتصال', 'أكبر رصيد في أقدم شريحة', 'أعلى أثر متوقع للتحرك اليوم'],
          ['يلتقط', 'المشكلات بعد وقوعها', 'العملاء المنزلقين قبل تجاوز الاستحقاق'],
          ['النزاعات', 'مختبئة غالبًا داخل الأرصدة القديمة', 'تظهر من الإشعارات الدائنة والسداد الجزئي'],
          ['نقطة الضعف', 'يعامل كل العملاء معاملة واحدة', 'جودته من جودة تاريخ السداد خلفه']
        ]
      } },
      { p: 'احتفظ بتقرير الأعمار. فالمراجع والبنك ونموذج المخصص ما زالوا يستخدمونه. القائمة المرتبة تغيّر ترتيب العمل، لا السجل.' },
      { h2: 'ما تقييم خطر العملاء وكيف يُستخدم؟' },
      { p: 'تقييم خطر العملاء يمنح كل عميل درجة مبنية على سلوك السداد، والانكشاف مقابل حد الائتمان، والنزاعات، وأي معلومات خارجية يحق للشركة استخدامها. ويجب أن يغذي مراجعة حدود الائتمان وشروط السداد، لا أن يحددها آليًا.' },
      { p: 'قاعدتان تحفظان سلامة التقييم. الأولى أن تكون كل درجة قابلة للشرح بلغة بسيطة: «سدد في المتوسط متأخرًا {lat}40{/lat} يومًا في آخر ست فواتير، ولديه نزاعان مفتوحان». والثانية أن تغيير حد الائتمان أو شروط السداد يعتمده من تسمّيه مصفوفة الصلاحيات، عادة المدير المالي أو لجنة الائتمان، بعد التشاور مع المبيعات. الدرجة مُدخل لهذا القرار فقط.' },
      { h2: 'كيف يساعد الذكاء الاصطناعي في مطابقة التحصيلات مع الفواتير؟' },
      { p: 'مطابقة التحصيلات هي ربط كل تحصيل وارد بالفواتير التي يسددها، ويساعد الذكاء الاصطناعي بقراءة بيانات التحويل واقتراح المطابقات حين يكون مرجع السداد ناقصًا أو خاطئًا. وفي كثير من الشركات هذا أسرع مكسب، لأن التحصيلات غير المطابقة تجعل تقرير الأعمار والمتابعة والتنبؤ كلها خاطئة دفعة واحدة.' },
      { p: 'والحالات الصعبة المعتادة: تحويل واحد يسدد عدة فواتير، أو سداد مخصوم منه رسوم بنكية أو ضريبة خصم، أو سداد من شركة شقيقة أو شخص لا من العميل نفسه، أو مرجع يذكر رقم أمر البيع بدل رقم الفاتورة. القواعد تعالج المبالغ والمراجع المطابقة تمامًا، والنماذج تقترح الباقي من أنماط تاريخ العميل. وفي {lat}Odoo{/lat} تعالج نماذج التسوية جزء القواعد، ويشرح مقال [[blog/ai-journal-entries-bank-reconciliation/|الذكاء الاصطناعي في القيود والتسوية البنكية]] كيف تضيف الاقتراحات دون أن تفقد المراجعة. أما الضابط الرقابي خلف ذلك ففي [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
      { p: 'وتعطي وثائق {lat}Odoo{/lat} الترتيب الصحيح للعمل: سوِّ المعاملات البنكية قبل معالجة متابعات السداد، حتى لا تُرسل تذكيرات عن فواتير سُددت. فتذكير عميل سدد بالفعل أسرع طريق لخسارة علاقته.' },
      { h2: 'هل يكتب الذكاء الاصطناعي خطابات المطالبة ورسائل التذكير؟' },
      { p: 'يستطيع الذكاء الاصطناعي صياغة رسائل التذكير وخطابات المطالبة بما يناسب العميل والفاتورة ومرحلة المتابعة، لكن يجب أن يعتمد شخص كل رسالة قبل إرسالها. فالنبرة والتوقيت وما يُوعد به العميل قرارات تجارية.' },
      { ol: [
        'حدد مستويات المتابعة وتوقيتها في النظام، مثل تذكير ودي قبل الاستحقاق وخطوات أكثر حزمًا بعده. وخاصية المتابعة في {lat}Odoo{/lat} تجدول الإجراءات بحسب عدد أيام التأخر.',
        'دع الذكاء الاصطناعي يصوغ رسالة كل مستوى باستخدام حقائق من الدفاتر فقط: أرقام الفواتير وتواريخها والمبالغ المستحقة والمسدد منها.',
        'استبعد الفواتير محل النزاع من التذكير الآلي إلى أن يُحسم النزاع.',
        'وجّه كل مسودة إلى مسؤول الحساب لاعتمادها، مع مراجعة المدير المالي دائمًا للعملاء الرئيسيين.',
        'سجّل ما أُرسل ومتى ومن أرسله على ملف العميل.'
      ] },
      { p: 'كل رقم في المسودة يجب أن يأتي من الدفاتر. فالنموذج الذي يخترع رصيدًا أو تاريخ استحقاق في خطاب لعميل يصنع نزاعًا، ولهذا نطبّق قاعدة [[blog/agents-draft-people-approve/|الوكيل يصوغ والإنسان يعتمد]] على كل رسالة صادرة.' },
      { h2: 'ما علاقة الذكاء الاصطناعي في الذمم المدينة بالخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat}؟' },
      { p: 'بيانات سلوك السداد يمكن أن تدعم تقدير الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat}، لكنها لا تحل محل الحكم المحاسبي. فبالنسبة للذمم التجارية التي لا تتضمن مكوّن تمويل جوهريًا، تشترط الفقرة {lat}5.5.15{/lat} من المعيار قياس مخصص الخسارة بالخسائر الائتمانية المتوقعة على مدى العمر، وهو ما يُعرف بالمدخل المبسط.' },
      { p: 'ويسمح المعيار بحلول عملية لهذا القياس، ويضرب إرشاده التطبيقي مثلًا بمصفوفة المخصص: معدلات خسارة تاريخية لكل شريحة عمر أو مجموعة عملاء، معدّلة بالظروف الحالية والمعلومات المستقبلية. والبيانات الأفضل عن طريقة سداد كل مجموعة عملاء قد تحسّن هذه المجموعات والمعدلات، لكنها لا تقررها. فالمخصص والمجموعات والتعديلات المستقبلية تقديرات للإدارة يراجعها المراجع الخارجي، ويشرح مقال [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية الجردية في نهاية السنة]] كيف توثّقها.' },
      { h2: 'ما البيانات والضوابط التي يحتاجها الذكاء الاصطناعي في المدينين؟' },
      { p: 'يحتاج الذكاء الاصطناعي في المدينين تاريخًا كاملًا ومتسقًا وخطًا واضحًا لمن يقرر ماذا. افحص هذه النقاط قبل تدريب أي نموذج أو تشغيله.' },
      { ul: [
        'فواتير سنتين على الأقل بتاريخ الإصدار وتاريخ الاستحقاق والتاريخ الفعلي لتسوية كل منها، لا الرصيد الحالي فقط.',
        'إشعارات دائنة مربوطة بالفواتير التي تصححها، ونزاعات مسجلة بسببها.',
        'سجل واحد لكل عميل، مع تحديد الشركات الشقيقة.',
        'تسوية التحصيلات أولًا بأول، حتى يعكس التاريخ مواعيد السداد الحقيقية.',
        'سياسة ائتمان مكتوبة: من يعتمد الحدود والشروط والتسويات وإعدام الديون.',
        'حماية البيانات: إذا كان العملاء أفرادًا فبياناتهم بيانات شخصية يحميها في مصر قانون حماية البيانات الشخصية رقم {lat}151{/lat} لسنة {lat}2020{/lat}، وفي السعودية نظام حماية البيانات الشخصية الذي تشرف عليه {lat}SDAIA{/lat}، فقلّل ما يُرسل منها إلى أي خدمة ذكاء اصطناعي خارجية.'
      ] },
      { p: 'ثم أضف الضوابط: مالك مسمّى للنموذج، ومقارنة شهرية بين مواعيد السداد المتوقعة والفعلية، ومراجعة التوصيات التي تجاوزها الفريق، ومسار تدقيق لكل رسالة أُرسلت. وتستطيع المراجعة الداخلية اختبار هذه الضوابط كأي ضابط آخر؛ راجع [[blog/continuous-auditing-ai-vs-traditional-audit/|المراجعة المستمرة بالذكاء الاصطناعي]].' },
      { h2: 'من أين يبدأ الفريق المالي؟' },
      { p: 'ابدأ بمطابقة التحصيلات وقائمة اتصال مرتبة، لأن كليهما يستخدم بيانات لديك بالفعل وكليهما سهل التحقق. قِس متوسط فترة التحصيل، ونسبة التحصيلات المطابقة في يوم ورودها، ونسبة الرصيد المتأخر محل النزاع قبل التطبيق وبعده. وحين تستقر هذه المقاييس أضف توقع السداد إلى تنبؤ النقدية. وإن أردت مساعدة في وضع السياسة والمقاييس، فخدمة [[services/virtual-cfo/|المدير المالي الافتراضي]] لدينا تجري مراجعات للمدينين مع الفرق المالية في مصر والسعودية.' }
    ],
    faq: [
      { q: 'هل يحدد الذكاء الاصطناعي حد الائتمان للعميل؟', a: 'يستطيع أن يوصي بحد ويشرح السبب، لكن القرار لمن تسمّيه مصفوفة الصلاحيات من شخص أو لجنة. فحدود الائتمان قرارات تجارية وقرارات خطر تؤثر في المبيعات. احتفظ بالتوصية والقرار وسببه في الملف.' },
      { q: 'ما مدى دقة نماذج توقع السداد؟', a: 'تعتمد الدقة على جودة تاريخ السداد لديك ومدى استقرار سلوك عملائك. قِسها بنفسك بمقارنة مواعيد السداد المتوقعة والفعلية كل شهر. فإن لم يتفوق النموذج على قاعدة بسيطة مبنية على تاريخ كل عميل القريب فلا تستخدمه.' },
      { q: 'هل يرسل الذكاء الاصطناعي رسائل التذكير للعملاء تلقائيًا؟', a: 'يمكن أتمتة التذكير الودي قبل الاستحقاق بعد اعتماد القوالب واستبعاد الفواتير محل النزاع. أما الرسائل الأكثر حزمًا وأي رسالة لعميل رئيسي فيعتمدها شخص. وكل رقم في الرسالة يجب أن يأتي من الدفاتر.' },
      { q: 'ما المقصود بمطابقة التحصيلات في الذمم المدينة؟', a: 'هي ربط كل سداد من العميل بالفواتير المحددة التي يسويها. وتصعب حين يغطي سداد واحد عدة فواتير، أو يغيب المرجع، أو تُخصم رسوم بنكية. والتحصيلات غير المطابقة تجعل تقرير الأعمار والتذكيرات والتنبؤ غير موثوقة.' },
      { q: 'هل يغني الذكاء الاصطناعي عن تقرير أعمار الديون في مخصص {lat}IFRS 9{/lat}؟', a: 'لا. يبقى تقرير الأعمار ومصفوفة المخصص الأساس المعتاد للذمم التجارية وفق المدخل المبسط في {lat}IFRS 9{/lat}. وسلوك السداد المستخلص بالذكاء الاصطناعي قد يساعد في تحسين مجموعات العملاء ومعدلات الخسارة، لكن التقدير يبقى حكمًا للإدارة يراجعه المراجع.' }
    ],
    sources: [
      { label: 'وثائق {lat}Odoo 19.0{/lat}، {lat}"Follow-up on invoices"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/payments/follow_up.html' },
      { label: 'وثائق {lat}Odoo 19.0{/lat}، {lat}"Reconciliation models"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation_models.html' },
      { label: 'مؤسسة {lat}IFRS{/lat}، المعيار الدولي {lat}IFRS 9{/lat} الأدوات المالية (الفقرة {lat}5.5.15{/lat}، المدخل المبسط)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2024/issued/ifrs9.html' },
      { label: 'مكتبة الكونغرس، {lat}Global Legal Monitor{/lat}: دخول أول قانون مصري لحماية البيانات الشخصية حيز التنفيذ (أكتوبر {lat}2020{/lat})', url: 'https://www.loc.gov/item/global-legal-monitor/2020-10-29/egypt-countrys-first-law-on-protection-of-personal-data-enters-into-force/' },
      { label: 'الهيئة السعودية للبيانات والذكاء الاصطناعي ({lat}SDAIA{/lat})، لائحة نقل البيانات الشخصية خارج المملكة (بموجب نظام حماية البيانات الشخصية)', url: 'https://sdaia.gov.sa/Documents/RegulationonPersonalDataEN.pdf' }
    ]
  }
};
