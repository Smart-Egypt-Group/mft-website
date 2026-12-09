// 79. Cash and branch controls in retail: till floats, cash-up, deposits, voids and refunds monitoring, multi-branch reconciliation, with Odoo POS
module.exports = {
  en: {
    slug: 'retail-cash-controls-branches',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: several branch tills flow through a glowing white core onto a white ledger page where daily cash-up sheets, card settlements and bank deposits line up in three columns, with one unmatched deposit highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Cash controls in retail branches: till counts, cash-up, deposits, voids and refunds',
    metaTitle: 'Retail Cash Controls for Branches: Till to Bank',
    dek: 'In a multi-branch retailer, cash passes through many hands every day before it reaches the bank. Here is a practical control set from opening float to bank deposit: blind cash-up, deposits, card settlements, voids, refunds and discounts monitoring, and the daily reconciliation across branches, with Odoo Point of Sale.',
    description: 'Retail cash controls for branches: till float, blind cash-up, cash over and short, deposits, card settlements, voids and refunds monitoring, and Odoo POS.',
    keywords: [
      'retail cash controls',
      'cash handling procedures for retail stores',
      'till count and cash-up procedure',
      'cash over and short in retail',
      'monitoring voids refunds and discounts POS',
      'multi-branch cash reconciliation',
      'Odoo POS cash control'
    ],
    about: ['Cash controls', 'Retail point of sale', 'Bank reconciliation', 'Segregation of duties', 'Odoo Point of Sale'],
    answer: 'Retail cash controls make sure every sale at every branch reaches the bank. The core set is a fixed till float, a blind cash count at session close by someone other than the cashier, daily deposits matched to the POS session, card settlements matched to bank receipts, and exception reports on voids, refunds, discounts and cash differences by cashier and branch, reviewed by someone independent of the branch.',
    takeaways: [
      'Start each session with a fixed, counted float and end it with a blind count: the cashier counts without seeing the expected amount.',
      'Separate duties: the person who sells does not approve their own refunds, voids or cash differences, and does not reconcile the bank.',
      'Deposit cash intact and promptly, and match each deposit and each card settlement to the POS session it came from.',
      'Monitor voids, refunds, discounts, price overrides and no-sale drawer openings by cashier and shift; patterns matter more than single events.',
      'Reconcile every branch daily at head office: POS sales, cash counted, deposits, card settlements and differences, with open items followed up.'
    ],
    body: [
      { p: 'Many shops, restaurants and pharmacies in Egypt and Saudi Arabia still take cash alongside cards and digital wallets. In a chain, it moves through cashiers, supervisors, branch managers, cash-in-transit and the bank before it is reconciled, often days later at head office. Every hand-off is a point where errors and losses can occur and go unnoticed. This guide sets out a practical control set from the opening float to the bank statement, written for finance managers and internal auditors, as of 9 December 2026.' },
      { h2: 'What are the essential retail cash controls and cash handling procedures?' },
      { p: 'Good cash control rests on four principles that apply in any retail format: each amount of cash has one accountable person at any moment; every hand-off is counted and signed by both parties; the people who handle cash do not record or reconcile it; and differences are reported, not absorbed. The procedures below put those principles into the daily routine.' },
      { table: {
        caption: 'The daily cash cycle in a branch and the control at each step',
        head: ['Step', 'Control', 'Evidence'],
        rows: [
          ['Opening float', 'Fixed float counted by cashier and supervisor at session open', 'Signed float sheet or POS opening count'],
          ['Selling', 'Every sale through the POS with a receipt; drawer opens only on a transaction', 'POS journal, e-receipt or simplified invoice records'],
          ['Cash pick-ups', 'Excess cash removed during the day to a safe, counted by two people', 'Pick-up slips, safe log'],
          ['Session close', 'Blind count by cashier, recounted by supervisor; difference recorded with reason', 'Closing count in POS, cash-up sheet'],
          ['Deposit', 'Cash bagged intact with a deposit slip; collected by cash-in-transit or taken to the bank', 'Deposit slip, sealed bag number, collection receipt'],
          ['Head office reconciliation', 'Deposits and card settlements matched to POS sessions daily', 'Daily branch reconciliation, bank statement']
        ]
      } },
      { h2: 'How should a till count and cash-up work?' },
      { p: 'The cash-up is the control that matters most, and it fails when the cashier knows the expected figure before counting. In a blind count, the cashier counts the drawer and enters the amount by denomination without seeing what the system expects. The supervisor then recounts, compares with the system and records the difference. Card, wallet and voucher totals are reconciled to the terminal batch reports at the same time.' },
      { ol: [
        'Remove the float first and confirm it equals the fixed amount.',
        'Count cash by denomination and record it; count vouchers, coupons and paid-out slips separately.',
        'Print or export the card terminal batch total and compare it with POS card sales.',
        'Enter the counted amounts in the POS closing screen; only then compare with expected totals.',
        'Record any difference with a reason and have the supervisor approve it; do not allow cashiers to make up shortages from their own pocket or keep overages.',
        'Bag the cash for deposit with a slip, seal it and record the bag number.'
      ] },
      { h2: 'What should you do about cash over and short?' },
      { p: 'Small differences happen. What matters is that every difference is recorded in a cash over and short account, by cashier and session, not hidden. A cashier who is always exactly right every day can be as interesting as one who is often short, because constant exact balances can indicate that differences are being absorbed or adjusted outside the system. Set a threshold above which a difference is escalated the same day, and review the pattern by cashier monthly. A repeated pattern is a red flag that needs explanation; it is not proof of anything until it is investigated.' },
      { h2: 'How do you monitor voids, refunds and discounts at the POS?' },
      { p: 'Most cash losses at the till do not show as a cash shortage, because the transaction itself is changed: a sale is voided after the customer pays, a refund is issued without a returned item, a discount or price override is applied without reason, or the drawer is opened without a sale. The cash then balances to a smaller expected amount. That is why exception reports on POS transactions are as important as the cash count.' },
      { ul: [
        'Voids after payment and post-close voids: require supervisor approval with a reason, and report by cashier.',
        'Refunds: require the original receipt and the returned goods, approval by someone other than the cashier, and restocking or scrap of the item.',
        'Discounts and price overrides: limit by role, require a reason code, and compare discount rates between cashiers and branches.',
        'No-sale drawer openings: report count by cashier and shift.',
        'Sessions left open or closed late: an unclosed session delays every control downstream.',
        'Sales just under an approval threshold, or many refunds to the same customer or card: review the pattern.'
      ] },
      { p: 'Exceptions should be reviewed by someone outside the branch, typically finance or internal audit, at least weekly. The Academy explains what POS data reveals in [[blog/academy-pos-sales/|the point of sale report]], and our guide to [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] covers the role design behind these approvals.' },
      { quote: 'The till balances to whatever the system expects. The question is who changed what the system expects, and whether anyone looked.' },
      { h2: 'How do you control deposits and card settlements?' },
      { p: 'Cash should be deposited intact, meaning the full takings, without paying expenses out of the drawer, and promptly, ideally daily. Petty cash and supplier payments run through a separate imprest fund, so that takings and expenses never mix. Each deposit should carry the branch and session reference so the bank line can be matched without guesswork.' },
      { p: 'Card and wallet sales arrive in the bank net of fees and often a day or more later, and sometimes batched across branches. Match settlement reports from the acquirer to POS card sales by branch and day, and record fees explicitly. Unmatched settlements and chargebacks are followed up, not left in a suspense account. The bank side of this work is covered in [[blog/bank-reconciliation-controls/|bank reconciliation controls]].' },
      { h2: 'How do you reconcile cash across many branches?' },
      { p: 'Head office should reconcile every branch every day, not at month end. The daily reconciliation brings together, for each branch and session, the POS sales by payment method, the cash counted, the deposit, the card settlement and the differences. Anything that does not match becomes an open item with an owner and a date.' },
      { table: {
        caption: 'Daily multi-branch reconciliation: columns and what a mismatch means',
        head: ['Column', 'Matched to', 'A mismatch usually means'],
        rows: [
          ['POS cash sales', 'Cash counted at close', 'Cash over or short, or an unrecorded paid-out'],
          ['Cash counted', 'Deposit slip and bank credit', 'Deposit delayed, wrong amount or lost in transit'],
          ['POS card sales', 'Acquirer settlement report', 'Timing, fees, batch not closed or chargeback'],
          ['Settlement report', 'Bank credit', 'Fees deducted or settlement batched across branches'],
          ['Refunds and voids', 'Approval log and returned goods', 'Missing approval or goods not returned'],
          ['Open sessions', 'Session close time', 'Session not closed the same day']
        ]
      } },
      { h2: 'Where do e-receipts and e-invoicing fit?' },
      { p: 'In Egypt, B2C sales fall under the Egyptian Tax Authority’s e-receipt system, and in Saudi Arabia retail sales are documented with simplified tax invoices under ZATCA’s e-invoicing (FATOORA) rules. Both create an independent record of each sale. Reconciling the e-receipt or e-invoice totals to POS sales and to cash and card takings adds a strong check: a sale voided in the POS but reported to the authority, or the reverse, becomes visible. See [[blog/egypt-e-receipt-b2c/|the Egyptian e-receipt for B2C sales]] and [[blog/zatca-phase-two-odoo-checklist/|the ZATCA Phase 2 checklist for Odoo]].' },
      { h2: 'How do you set up cash control in Odoo Point of Sale?' },
      { p: 'Odoo Point of Sale opens each session with an opening cash control step, where the opening balance is counted, and closes it with a closing count by payment method; Odoo records the difference between expected and counted cash when the session closes. Cash in and out movements during the session can be recorded with a reason. Behaviour, screen names and the accounting of differences vary between versions, so test them in yours.' },
      { ol: [
        'Configure each branch POS with its own cash journal, so deposits and differences are traceable by branch.',
        'Require opening and closing counts, and close every session the same day.',
        'Restrict refunds, price changes and discounts by user role, with manager approval where the version supports it.',
        'Post cash differences to a dedicated cash over and short account, and review it by cashier monthly.',
        'Record deposits against the branch cash journal with the session reference, and reconcile them to bank statements.',
        'Report voids, refunds and discounts by cashier and branch weekly.'
      ] },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT designs cash and point-of-sale controls for retail chains in Odoo: branch journals, session closing rules, refund and discount approvals, the daily multi-branch reconciliation and exception reports. Internal audit can perform surprise cash counts, test refunds and voids, and report control weaknesses to management. The SEG platform checks point-of-sale controls in Odoo read-only, such as sessions not closed the same day. In Saudi Arabia our role is controls design, Odoo, internal audit support and platform checks, not bookkeeping. MFT does not sign statutory audit opinions and does not conclude on fraud; findings are reported for management to investigate.' }
    ],
    faq: [
      { q: 'What is a blind cash count?', a: 'A count where the cashier records the cash in the drawer without seeing the amount the system expects. It prevents the count from being adjusted to match, and the supervisor then compares and records the difference.' },
      { q: 'How often should a retail branch deposit cash?', a: 'Ideally daily and intact, meaning the full takings without paying expenses from the drawer. The frequency also depends on cash-in-transit arrangements and insurance limits for cash held on site.' },
      { q: 'Should cashiers pay for their shortages?', a: 'Employment rules aside, absorbing differences privately hides them. Record every difference in a cash over and short account by cashier, investigate patterns and act through HR policy.' },
      { q: 'Why monitor refunds if the cash balances?', a: 'Because a false refund or a voided sale reduces the expected cash, so the drawer still balances. Losses at the till often appear in transaction changes, not in cash differences.' },
      { q: 'How do we reconcile card sales across branches?', a: 'Match the acquirer settlement report to POS card sales by branch and day, record fees separately, and follow up unmatched items and chargebacks daily.' }
    ],
    sources: [
      { label: 'Odoo, Point of Sale (Odoo 17.0 documentation)', url: 'https://www.odoo.com/documentation/17.0/applications/sales/point_of_sale.html' },
      { label: 'Odoo, Point of Sale (Odoo 18.0 documentation)', url: 'https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale.html' },
      { label: 'COSO, Internal Control: Integrated Framework', url: 'https://www.coso.org/internal-control' }
    ]
  },
  ar: {
    slug: 'retail-cash-controls-branches',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: خزائن كاشير لعدة فروع تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تصطف فيها كشوف إقفال النقدية اليومية وتسويات البطاقات والإيداعات البنكية في ثلاثة أعمدة، مع إيداع غير مطابق مظلل باللون السماوي.' },
    date: '2026-12-09',
    title: 'الرقابة على النقدية في فروع التجزئة: جرد الخزينة والإقفال والإيداع والإلغاءات والمرتجعات',
    metaTitle: 'الرقابة على النقدية في فروع التجزئة: من الكاشير للبنك',
    dek: 'في سلسلة تجزئة متعددة الفروع تمر النقدية بأيدٍ كثيرة كل يوم قبل أن تصل إلى البنك. هنا مجموعة ضوابط عملية من عهدة الافتتاح إلى الإيداع البنكي: الجرد الأعمى عند الإقفال، والإيداع، وتسويات البطاقات، ومراقبة الإلغاءات والمرتجعات والخصومات، والمطابقة اليومية بين الفروع، مع نقاط بيع {lat}Odoo{/lat}.',
    description: 'الرقابة على النقدية في فروع التجزئة: عهدة الكاشير، والجرد الأعمى، وعجز وزيادة الخزينة، والإيداع، وتسويات البطاقات، ومراقبة الإلغاءات، ونقاط بيع {lat}Odoo{/lat}.',
    keywords: [
      'الرقابة على النقدية في الفروع',
      'إجراءات التعامل مع النقدية في المحلات',
      'جرد الخزينة اليومي للكاشير',
      'عجز وزيادة الكاشير',
      'مراقبة المرتجعات والإلغاءات في نقاط البيع',
      'مطابقة النقدية بين الفروع',
      'الرقابة على النقدية في نقاط بيع أودو'
    ],
    about: ['الرقابة على النقدية', 'نقاط البيع في التجزئة', 'التسوية البنكية', 'الفصل بين المهام', 'نقاط بيع {lat}Odoo{/lat}'],
    answer: 'الرقابة على النقدية في فروع التجزئة تضمن وصول كل عملية بيع في كل فرع إلى البنك. وجوهرها عهدة ثابتة للكاشير، وجرد أعمى عند إقفال الجلسة يجريه شخص غير الكاشير، وإيداع يومي مطابق لجلسة نقاط البيع، ومطابقة تسويات البطاقات مع البنك، وتقارير استثناءات للإلغاءات والمرتجعات والخصومات وفروق النقدية حسب الكاشير والفرع، يراجعها شخص مستقل عن الفرع.',
    takeaways: [
      'ابدأ كل جلسة بعهدة ثابتة معدودة، وأنهِها بجرد أعمى: يعد الكاشير دون أن يرى المبلغ المتوقع.',
      'افصل المهام: من يبيع لا يعتمد مرتجعاته أو إلغاءاته أو فروق نقديته، ولا يجري التسوية البنكية.',
      'أودِع النقدية كاملة وفورًا، وطابق كل إيداع وكل تسوية بطاقات مع جلسة نقاط البيع التي جاءت منها.',
      'راقب الإلغاءات والمرتجعات والخصومات وتعديل الأسعار وفتح الدرج دون بيع حسب الكاشير والوردية؛ فالأنماط أهم من الحالات المنفردة.',
      'طابق كل فرع يوميًا في المركز الرئيسي: المبيعات والنقدية المعدودة والإيداعات وتسويات البطاقات والفروق، مع متابعة البنود المعلقة.'
    ],
    body: [
      { p: 'ما زالت محلات ومطاعم وصيدليات كثيرة في مصر والسعودية تتحصل نقدًا إلى جانب البطاقات والمحافظ الرقمية. وفي السلاسل تمر النقدية بالكاشير والمشرف ومدير الفرع وشركة نقل الأموال والبنك قبل أن تُطابق، وكثيرًا ما يحدث ذلك بعد أيام في المركز الرئيسي. وكل عملية تسليم نقطة قد يقع فيها خطأ أو فقد دون أن يلاحظه أحد. يعرض هذا الدليل مجموعة ضوابط عملية من عهدة الافتتاح إلى كشف الحساب البنكي، موجهة للمديرين الماليين والمراجعين الداخليين، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما الإجراءات الأساسية للرقابة على النقدية في الفروع ومحلات التجزئة؟' },
      { p: 'تقوم الرقابة الجيدة على النقدية على أربعة مبادئ تنطبق على أي نوع من التجزئة: لكل مبلغ نقدي شخص واحد مسؤول عنه في كل لحظة، وكل تسليم يُعد ويوقعه الطرفان، ومن يتعامل مع النقدية لا يسجلها ولا يطابقها، والفروق يُبلغ عنها ولا تُستوعب. والإجراءات التالية تحوّل هذه المبادئ إلى روتين يومي.' },
      { table: {
        caption: 'دورة النقدية اليومية في الفرع والضابط في كل خطوة',
        head: ['الخطوة', 'الضابط', 'الدليل'],
        rows: [
          ['عهدة الافتتاح', 'عهدة ثابتة يعدها الكاشير والمشرف عند فتح الجلسة', 'كشف عهدة موقع أو عدّ الافتتاح في نقاط البيع'],
          ['البيع', 'كل بيع عبر نقاط البيع بإيصال، ولا يُفتح الدرج إلا مع عملية', 'سجل نقاط البيع، وسجلات الإيصال الإلكتروني أو الفاتورة المبسطة'],
          ['سحب النقدية الزائدة', 'سحب الفائض خلال اليوم إلى الخزنة بعدّ شخصين', 'إيصالات السحب، وسجل الخزنة'],
          ['إقفال الجلسة', 'جرد أعمى من الكاشير يعيد المشرف عدّه، وتسجيل الفرق بسببه', 'عدّ الإقفال في نقاط البيع، وكشف الإقفال'],
          ['الإيداع', 'تعبئة النقدية كاملة مع قسيمة إيداع، وتسليمها لنقل الأموال أو للبنك', 'قسيمة الإيداع، ورقم الكيس المختوم، وإيصال الاستلام'],
          ['مطابقة المركز الرئيسي', 'مطابقة الإيداعات وتسويات البطاقات مع جلسات نقاط البيع يوميًا', 'المطابقة اليومية للفرع، وكشف الحساب البنكي']
        ]
      } },
      { h2: 'كيف يتم جرد الخزينة اليومي وإقفال الكاشير؟' },
      { p: 'إقفال النقدية هو أهم الضوابط، ويفشل حين يعرف الكاشير الرقم المتوقع قبل العد. ففي الجرد الأعمى يعد الكاشير الدرج ويدخل المبلغ حسب الفئات دون أن يرى ما يتوقعه النظام، ثم يعيد المشرف العد ويقارن بالنظام ويسجل الفرق. وفي الوقت نفسه تُطابق إجماليات البطاقات والمحافظ والقسائم مع تقارير دفعات أجهزة الدفع.' },
      { ol: [
        'افصل العهدة أولًا وتأكد أنها تساوي المبلغ الثابت.',
        'عُدّ النقدية حسب الفئات وسجلها، وعُدّ القسائم والكوبونات وإيصالات الصرف منفصلة.',
        'اطبع إجمالي دفعة جهاز البطاقات وقارنه بمبيعات البطاقات في نقاط البيع.',
        'أدخل المبالغ المعدودة في شاشة الإقفال، ثم قارنها بعد ذلك فقط بالإجماليات المتوقعة.',
        'سجل أي فرق بسببه واجعل المشرف يعتمده، ولا تسمح للكاشير بتغطية العجز من جيبه أو الاحتفاظ بالزيادة.',
        'عبئ النقدية للإيداع مع قسيمة، واختم الكيس وسجل رقمه.'
      ] },
      { h2: 'كيف تتعامل مع عجز وزيادة الكاشير؟' },
      { p: 'الفروق الصغيرة تحدث، والمهم أن يُسجل كل فرق في حساب عجز وزيادة النقدية حسب الكاشير والجلسة دون إخفاء. والكاشير الذي يطابق تمامًا كل يوم قد يستحق الانتباه مثل الذي يعجز كثيرًا، لأن المطابقة الدائمة قد تعني أن الفروق تُستوعب أو تُعدّل خارج النظام. حدد حدًا يُصعّد فوقه الفرق في اليوم نفسه، وراجع النمط لكل كاشير شهريًا. والنمط المتكرر مؤشر يحتاج إلى تفسير، وليس دليلًا على شيء قبل التحقيق فيه.' },
      { h2: 'كيف تراقب الإلغاءات والمرتجعات والخصومات في نقاط البيع؟' },
      { p: 'معظم خسائر النقدية عند الكاشير لا تظهر عجزًا في النقدية، لأن العملية نفسها تتغير: يُلغى بيع بعد أن يدفع العميل، أو يُصرف مرتجع دون إرجاع صنف، أو يُطبق خصم أو تعديل سعر دون سبب، أو يُفتح الدرج دون بيع. فتتطابق النقدية مع مبلغ متوقع أصغر. ولهذا تساوي تقارير الاستثناءات على عمليات نقاط البيع جرد النقدية أهمية.' },
      { ul: [
        'الإلغاء بعد الدفع والإلغاء بعد الإقفال: يحتاج اعتماد المشرف مع سبب، ويُعرض حسب الكاشير.',
        'المرتجعات: تحتاج الإيصال الأصلي والبضاعة المرتجعة، واعتماد شخص غير الكاشير، وإعادة الصنف للرف أو إتلافه.',
        'الخصومات وتعديل الأسعار: حدها حسب الدور، واشترط رمز سبب، وقارن نسب الخصم بين الكاشيرات والفروع.',
        'فتح الدرج دون بيع: اعرض عدد المرات حسب الكاشير والوردية.',
        'الجلسات المفتوحة أو المقفلة متأخرًا: الجلسة غير المقفلة تؤخر كل الضوابط التالية.',
        'المبيعات تحت حد الاعتماد مباشرة، أو المرتجعات الكثيرة للعميل أو البطاقة نفسها: راجع النمط.'
      ] },
      { p: 'ويراجع الاستثناءات شخص من خارج الفرع، عادة المالية أو المراجعة الداخلية، أسبوعيًا على الأقل. وتشرح الأكاديمية ما تكشفه بيانات نقاط البيع في [[blog/academy-pos-sales/|تقرير نقاط البيع]]، ويغطي دليلنا عن [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]] تصميم الأدوار وراء هذه الاعتمادات.' },
      { quote: 'الخزينة تتطابق مع ما يتوقعه النظام. السؤال: من غيّر ما يتوقعه النظام، وهل نظر أحد؟' },
      { h2: 'كيف تضبط الإيداعات وتسويات البطاقات؟' },
      { p: 'يجب إيداع النقدية كاملة، أي المتحصلات كلها دون صرف مصروفات من الدرج، وفورًا ويفضل يوميًا. وتمر النثريات ومدفوعات الموردين عبر عهدة نثرية مستقلة، حتى لا تختلط المتحصلات بالمصروفات أبدًا. ويحمل كل إيداع مرجع الفرع والجلسة ليُطابق سطر البنك دون تخمين.' },
      { p: 'ومبيعات البطاقات والمحافظ تصل إلى البنك بعد خصم العمولات وكثيرًا ما تتأخر يومًا أو أكثر، وأحيانًا مجمعة لعدة فروع. طابق تقارير التسوية من البنك المحصّل مع مبيعات البطاقات في نقاط البيع حسب الفرع واليوم، وسجل العمولات صراحة. وتُتابع التسويات غير المطابقة والمبالغ المستردة من العملاء ولا تُترك في حساب معلق. والجانب البنكي مشروح في [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
      { h2: 'كيف تطابق النقدية بين الفروع؟' },
      { p: 'يجب أن يطابق المركز الرئيسي كل فرع كل يوم لا في نهاية الشهر. وتجمع المطابقة اليومية لكل فرع وجلسة مبيعات نقاط البيع حسب طريقة الدفع، والنقدية المعدودة، والإيداع، وتسوية البطاقات، والفروق. وكل ما لا يتطابق يصبح بندًا معلقًا له مسؤول وتاريخ.' },
      { table: {
        caption: 'المطابقة اليومية للفروع: الأعمدة ومعنى عدم التطابق',
        head: ['العمود', 'يُطابق مع', 'عدم التطابق يعني عادة'],
        rows: [
          ['مبيعات النقدية في نقاط البيع', 'النقدية المعدودة عند الإقفال', 'عجز أو زيادة، أو صرف غير مسجل'],
          ['النقدية المعدودة', 'قسيمة الإيداع وقيد البنك', 'تأخر الإيداع أو خطأ المبلغ أو فقده أثناء النقل'],
          ['مبيعات البطاقات', 'تقرير تسوية البنك المحصّل', 'توقيت أو عمولات أو دفعة غير مقفلة أو استرداد'],
          ['تقرير التسوية', 'قيد البنك', 'عمولات مخصومة أو تسوية مجمعة لعدة فروع'],
          ['المرتجعات والإلغاءات', 'سجل الاعتماد والبضاعة المرتجعة', 'اعتماد مفقود أو بضاعة لم تُرجع'],
          ['الجلسات المفتوحة', 'وقت إقفال الجلسة', 'جلسة لم تُقفل في اليوم نفسه']
        ]
      } },
      { h2: 'أين يقع الإيصال الإلكتروني والفوترة الإلكترونية؟' },
      { p: 'في مصر تخضع مبيعات المستهلكين لمنظومة الإيصال الإلكتروني لدى مصلحة الضرائب المصرية، وفي السعودية تُوثق مبيعات التجزئة بفواتير ضريبية مبسطة وفق قواعد الفوترة الإلكترونية (فاتورة) لدى هيئة الزكاة والضريبة والجمارك. وكلتاهما تنشئ سجلًا مستقلًا لكل عملية بيع. ومطابقة إجماليات الإيصالات أو الفواتير الإلكترونية مع مبيعات نقاط البيع ومع متحصلات النقدية والبطاقات تضيف فحصًا قويًا: فالبيع الملغى في نقاط البيع والمبلغ عنه للجهة، أو العكس، يصبح ظاهرًا. راجع [[blog/egypt-e-receipt-b2c/|الإيصال الإلكتروني لمبيعات المستهلكين في مصر]] و[[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من الفوترة الإلكترونية في {lat}Odoo{/lat}]].' },
      { h2: 'كيف تضبط الرقابة على النقدية في نقاط بيع {lat}Odoo{/lat}؟' },
      { p: 'تفتح نقاط بيع {lat}Odoo{/lat} كل جلسة بخطوة رقابة نقدية الافتتاح حيث يُعد الرصيد الافتتاحي، وتقفلها بعدّ إقفال لكل طريقة دفع، ويسجل {lat}Odoo{/lat} الفرق بين النقدية المتوقعة والمعدودة عند الإقفال. ويمكن تسجيل حركات إدخال النقدية وإخراجها خلال الجلسة مع سبب. ويختلف السلوك وأسماء الشاشات والمعالجة المحاسبية للفروق بين الإصدارات، فاختبرها في إصدارك.' },
      { ol: [
        'اجعل لكل نقطة بيع في كل فرع دفتر نقدية مستقلًا، لتكون الإيداعات والفروق قابلة للتتبع حسب الفرع.',
        'اشترط عدّ الافتتاح والإقفال، وأقفل كل جلسة في اليوم نفسه.',
        'قيّد المرتجعات وتعديل الأسعار والخصومات حسب دور المستخدم، مع اعتماد المدير حيث يدعمه الإصدار.',
        'رحّل فروق النقدية إلى حساب مخصص لعجز وزيادة النقدية، وراجعه حسب الكاشير شهريًا.',
        'سجل الإيداعات على دفتر نقدية الفرع بمرجع الجلسة، وطابقها مع كشوف البنك.',
        'أصدر تقريرًا أسبوعيًا بالإلغاءات والمرتجعات والخصومات حسب الكاشير والفرع.'
      ] },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تصمم {lat}MFT{/lat} ضوابط النقدية ونقاط البيع لسلاسل التجزئة في {lat}Odoo{/lat}: دفاتر الفروع، وقواعد إقفال الجلسات، واعتمادات المرتجعات والخصومات، والمطابقة اليومية للفروع، وتقارير الاستثناءات. ويمكن للمراجعة الداخلية إجراء جرد مفاجئ للنقدية واختبار المرتجعات والإلغاءات ورفع نقاط ضعف الضوابط إلى الإدارة. وتفحص منصة {lat}SEG{/lat} ضوابط نقاط البيع في {lat}Odoo{/lat} للقراءة فقط، مثل الجلسات غير المقفلة في اليوم نفسه. وفي المملكة يقتصر دورنا على تصميم الضوابط و{lat}Odoo{/lat} ودعم التدقيق الداخلي وفحوص المنصة، دون مسك الدفاتر. ولا توقع {lat}MFT{/lat} تقارير المراجعة القانونية ولا تصدر أحكامًا بالاحتيال؛ فالنتائج تُرفع للإدارة لتبحثها.' }
    ],
    faq: [
      { q: 'ما هو الجرد الأعمى للنقدية؟', a: 'عدّ يسجل فيه الكاشير النقدية في الدرج دون أن يرى المبلغ الذي يتوقعه النظام، فلا يُعدّل العد ليطابق. ثم يقارن المشرف ويسجل الفرق.' },
      { q: 'كم مرة يودع فرع التجزئة النقدية؟', a: 'يفضل يوميًا وكاملة، أي المتحصلات كلها دون صرف مصروفات من الدرج. ويتوقف التكرار أيضًا على ترتيبات نقل الأموال وحدود التأمين على النقدية المحتفظ بها في الفرع.' },
      { q: 'هل يتحمل الكاشير العجز؟', a: 'بعيدًا عن قواعد العمل، استيعاب الفروق بشكل شخصي يخفيها. سجل كل فرق في حساب عجز وزيادة النقدية حسب الكاشير، وابحث الأنماط، وتصرف عبر سياسة الموارد البشرية.' },
      { q: 'لماذا نراقب المرتجعات إذا كانت النقدية مطابقة؟', a: 'لأن المرتجع الوهمي أو البيع الملغى يخفض النقدية المتوقعة، فيظل الدرج مطابقًا. وخسائر الكاشير تظهر كثيرًا في تغيير العمليات لا في فروق النقدية.' },
      { q: 'كيف نطابق مبيعات البطاقات بين الفروع؟', a: 'طابق تقرير تسوية البنك المحصّل مع مبيعات البطاقات في نقاط البيع حسب الفرع واليوم، وسجل العمولات منفصلة، وتابع البنود غير المطابقة والاستردادات يوميًا.' }
    ],
    sources: [
      { label: '{lat}Odoo{/lat}، نقاط البيع (وثائق الإصدار {lat}17.0{/lat})', url: 'https://www.odoo.com/documentation/17.0/applications/sales/point_of_sale.html' },
      { label: '{lat}Odoo{/lat}، نقاط البيع (وثائق الإصدار {lat}18.0{/lat})', url: 'https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale.html' },
      { label: '{lat}COSO{/lat}، الإطار المتكامل للرقابة الداخلية', url: 'https://www.coso.org/internal-control' }
    ]
  }
};
