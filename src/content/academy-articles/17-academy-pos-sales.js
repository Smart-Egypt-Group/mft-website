// أكاديمية SEG 17: pos_sales. المصدر: catalog.py @649e283f، axes: pos_sales.
module.exports = { ar: {
  slug: 'academy-pos-sales',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-23',
  title: 'تقرير نقاط البيع: اللي بيحصل على الكاشير ومابيظهرش في القيد',
  metaTitle: 'تقرير نقاط البيع في أودو: الجلسات والخصومات',
  dek: 'قيد الجلسة بيوصلك رقم واحد… والمشاكل كلها جوه الطلبات.',
  description: 'تقرير نقاط البيع بيقرا طلبات وجلسات نقطة البيع في أودو: طلبات ما اترحّلتش، فروق صندوق، خصومات فوق السياسة، مرتجعات عالية، ومبيعات من غير عميل.',
  keywords: [
    'مراجعة نقاط البيع في أودو',
    'فرق الصندوق في نقطة البيع',
    'خصومات الكاشير',
    'جلسة نقطة البيع مفتوحة',
    'مرتجعات المبيعات في التجزئة'
  ],
  about: ['نقاط البيع', 'ضوابط مبيعات التجزئة', 'فروق الصندوق', '{lat}Odoo Point of Sale{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير نقاط البيع بيقرا كل طلب وكل جلسة في نقطة البيع في {lat}Odoo{/lat}، مش القيد المجمّع بس. وبيطلّعلك الطلبات اللي ما وصلتش الدفاتر، وفروق الصندوق، والخصومات والمرتجعات اللي محتاجة تفسير، كل واحدة بدليلها.',
  takeaways: [
    'طلب متعلّم إنه مرحّل ومالوش فاتورة ولا قيد إقفال جلسة هو أعلى ملاحظة في التقرير (حرجة).',
    'جلسة مفتوحة من فترة معناها مبيعات ونقدية لسه برّه الدفاتر.',
    'خصم السطر فوق 20% ومرتجعات فوق 5% من المبيعات هما الحدّين المكتوبين في الفحوص.',
    'لو نقطة البيع مش مركّبة، التقرير بيقول إنه خارج النطاق بدل ما يطلع «سليم».'
  ],
  body: [
    { p: 'قيد الجلسة بيوصلك رقم واحد… والمشاكل كلها جوه الطلبات.' },
    { p: 'جلسة نقطة البيع بتترحّل للمحاسبة مجمّعة: قيد واحد لجلسة فيها مئات الطلبات. يعني اللي بيشوفه المحاسب هو الإجمالي، مش الطلب، ولا الخصم، ولا فرق الصندوق. ودي بالظبط أماكن الخطر في التجزئة والمطاعم. تقرير «نقاط البيع» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيقرا طلبات الفترة كلها وجلساتها، مش عيّنة.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. طلبات معلَنة مرحّلة ومالهاش قيد (شدّة حرجة). طلب حالته بتقول إنه اترحّل، ومالوش فاتورة ولا قيد إقفال جلسة. ترحيل اتعلن وماحصلش. السؤال: الطلبات دي إيرادها فين في الدفاتر؟' },
    { p: '2. طلبات مدفوعة ما اترحّلتش (شدّة عالية). طلبات اتدفعت وجلستها لسه ماتقفلتش، فالإيراد والنقدية برّه الدفاتر لحد ما الجلسة تتقفل. التقرير بيعدّي الجلسات اللي اتفتحت من أقل من يوم لأنها شغل جاري، وبيوريك الجلسات المفتوحة وأقدم طلب فيها. السؤال: ليه الجلسة دي مفتوحة من أسابيع؟' },
    { p: '3. فرق صندوق عند الإقفال (شدّة عالية). جلسات اتقفلت بفرق صندوق أكبر من 50 بعملة التقرير، وده الحد المكتوب في الفحص، وكل واحدة محتاجة تفسير موثّق. والشدّة بتنزل لو الفروق تحت الأهمية النسبية. السؤال: مين بيوقّع على فرق الصندوق، وفين تفسيره؟' },
    { p: '4. خصومات فوق السياسة (شدّة عالية). سطور عليها خصم أكبر من 20%. الخصم في نقطة البيع في إيد الكاشير وقت البيع، ومابيعدّيش على اعتماد، ومابيظهرش في القيد المجمّع. والمبلغ اللي بيتحسب هو قيمة الخصم نفسه. السؤال: مين مسموحله يدّي الخصم ده، وفين موافقته؟' },
    { p: '5. نسبة مرتجعات عالية (شدّة عالية). لو قيمة المرتجعات أكبر من 5% من المبيعات في الفترة بيطلع المؤشر، ولو أقل بيتكتب الرقم كمعلومة. السؤال: المرتجعات دي وراها بضاعة رجعت فعلًا؟' },
    { p: '6. مبيعات من غير عميل (قياس). نسبة الطلبات اللي مالهاش عميل مسجّل. ده طبيعي في التجزئة، فالتقرير بيعرضه قياس مش ملاحظة، وشدّته بتبقى متوسطة لو عدّى نص الطلبات. الغرض إنك تعرف حجم المبيعات اللي مش هتقدر تربطها بعميل لو اتسألت عنها ضريبيًا. السؤال: النسبة دي منطقية لنوع نشاطي؟' },
    { h2: 'ليه ده مهم' },
    { p: 'في التجزئة، الفلوس بتعدّي على الكاشير قبل ما تعدّي على المحاسب. طلب ما اترحّلش، أو خصم من غير اعتماد، أو عجز صندوق متكرر، كل ده بيأثر على الإيراد والنقدية، ومابيبانش في القيد المجمّع أبدًا.' },
    { quote: 'القيد المجمّع بيقولك كام اتباع، والطلبات بتقولك اتباع إزاي.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها ودليلها: أرقام الطلبات والجلسات ومبالغها. ابدأ بالحرج ثم العالي. ولو موديول نقطة البيع مش مركّب عندك، التقرير بيقول إن المحور خارج النطاق، لأن «مفيش نتايج» ساعتها معناها «مفيش فحص». وأي مؤشر هنا سؤال يستاهل مراجعة، مش اتهام لكاشير.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { ul: [
      'افتح جلسات نقطة البيع في {lat}Odoo{/lat} وفلتر على المفتوحة: أي جلسة عدّى عليها أكتر من يوم تتقفل أو يتعرف سببها.',
      'افتح الجلسات المقفولة الشهر ده وشوف فرق الصندوق في كل واحدة، وعلّم اللي محتاجة تفسير.',
      'افتح سطور الطلبات ورتّبها بالخصم من الأكبر، وشوف مين الكاشير على أكبر 10.'
    ] },
    { p: 'مثال توضيحي: لو نفس الكاشير عنده أكبر خمس خصومات وأكبر فرقين صندوق في نفس الأسبوع، ده سؤال يستاهل قعدة. ربع ساعة وهتعرف الكاشير عندك ماشي على السياسة ولا لأ.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-pos-sales|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'ليه مراجعة قيد جلسة نقطة البيع مش كفاية؟', a: 'لأن الجلسة بتترحّل قيد واحد مجمّع لمئات الطلبات. الخصم وفرق الصندوق والطلب اللي ما اترحّلش كلهم جوه الطلبات، ومابيظهروش في الإجمالي.' },
    { q: 'إيه الحدود اللي التقرير بيستخدمها؟', a: 'خصم السطر فوق 20%، ومرتجعات فوق 5% من المبيعات، وفرق صندوق أكبر من 50 بعملة التقرير. ودي الحدود المكتوبة في الفحوص نفسها.' },
    { q: 'لو مش مركّب نقطة البيع، التقرير هيطلع سليم؟', a: 'لأ، التقرير بيقول إن المحور خارج النطاق. لأن «مفيش نتايج» ساعتها معناها «مفيش فحص»، مش إن كله تمام.' },
    { q: 'المبيعات من غير عميل تبقى مشكلة؟', a: 'في التجزئة ده طبيعي، فالتقرير بيعرضها قياس مش ملاحظة، وشدّتها بتبقى متوسطة لو عدّت نص الطلبات. الغرض إنك تعرف حجم المبيعات اللي مش هتقدر تربطها بعميل لو اتسألت عنها.' }
  ]
},
en: {
  slug: 'academy-pos-sales',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-23',
  title: 'Point of sale report: what happens at the till and never shows in the journal entry',
  metaTitle: 'Odoo POS Audit: Sessions, Cash and Discounts',
  dek: 'The session entry gives you one figure. The problems are all inside the orders.',
  description: 'SEG’s point of sale report reads Odoo POS orders and sessions: unposted orders, cash differences, discounts above policy, high returns, sales with no customer.',
  keywords: [
    'Odoo POS audit',
    'point of sale cash difference',
    'POS discount control',
    'POS returns ratio retail',
    'Odoo POS session not closed',
    'retail sales audit checklist'
  ],
  about: ['Point of sale (POS)', 'Retail sales controls', 'Cash handling', 'Odoo Point of Sale', 'Standard Enterprise Governance (SEG)'],
  answer: 'The point of sale report reads every order and every session in Odoo Point of Sale, not just the summarised journal entry. It surfaces orders that never reached the books, cash differences at closing, and discounts and returns that need an explanation, each with its evidence, so retail and restaurant businesses can see what the session total hides.',
  takeaways: [
    'An order marked as posted with no invoice and no session closing entry is the most serious finding in the report (critical).',
    'A session left open for a long time means sales and cash are still outside the books.',
    'A line discount above 20% and returns above 5% of sales are the thresholds written into the checks.',
    'If Point of Sale is not installed, the report states it is out of scope instead of showing a clean result.'
  ],
  body: [
    { p: 'The session entry gives you one figure. The problems are all inside the orders.' },
    { p: 'A point of sale session is posted to accounting in summary: one entry for a session that may hold hundreds of orders. What the accountant sees is the total, not the order, the discount or the cash difference. Those are exactly where the risk sits in retail and restaurants. The “Point of sale” report in Standard Enterprise Governance (SEG), from MFT, reads all of the period’s orders and sessions, not a sample. That is the same logic as [[blog/full-population-testing-ai-vs-sampling/|full-population testing instead of sampling]], applied to the till.' },
    { h2: 'What does the point of sale report flag?' },
    { p: '1. Orders declared posted with no entry (critical). An order whose status says it was posted, with no invoice and no session closing entry. A posting was declared and did not happen. The question: where is the revenue from these orders in the books?' },
    { p: '2. Paid orders that were not posted (high). Orders that were paid while their session is still not closed, so the revenue and cash stay outside the books until the session closes. The report ignores sessions opened less than a day ago, because they are work in progress, and shows the open sessions with the oldest order in each. The question: why has this session been open for weeks?' },
    { p: '3. A cash difference at closing (high). Sessions closed with a cash difference greater than 50 in the report currency, the threshold written into the check, each needing a documented explanation. The severity drops if the differences are below materiality. The question: who signs off the cash difference, and where is the explanation?' },
    { p: '4. Discounts above policy (high). Lines with a discount above 20%. A POS discount is in the cashier’s hands at the moment of sale, does not go through approval and does not appear in the summarised entry. The amount counted is the value of the discount itself. The question: who is allowed to give this discount, and where is the approval? Access rights for discounts are a [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]] question as much as a sales one.' },
    { p: '5. A high returns ratio (high). If the value of returns exceeds 5% of sales in the period, the indicator is raised; below that, the figure is recorded for information. The question: are these returns backed by goods that actually came back?' },
    { p: '6. Sales with no customer (measure). The share of orders with no registered customer. This is normal in retail, so the report presents it as a measure rather than a finding, and its severity becomes medium if it exceeds half of all orders. The purpose is to know how much of your sales you could not link to a customer if asked about them for tax purposes. The question: is this share reasonable for my type of business?' },
    { h2: 'Why do point of sale controls matter?' },
    { p: 'In retail, money passes through the cashier before it reaches the accountant. An order that was not posted, a discount without approval, or a recurring cash shortage all affect revenue and cash, and none of them ever appears in the summarised entry. In Egypt, where B2C sales also feed the e-receipt system, the same orders are the starting point for [[blog/egypt-e-receipt-b2c/|e-receipt compliance]].' },
    { quote: 'The summarised entry tells you how much was sold. The orders tell you how it was sold.' },
    { h2: 'How to read the report' },
    { p: 'Each finding shows its severity and its evidence: order and session numbers and their amounts. Start with the critical item, then the high ones. If the Point of Sale module is not installed, the report states that the area is out of scope, because “no findings” would then mean “no check”. Any indicator here is a question worth reviewing, not an accusation against a cashier.' },
    { h2: 'The practical step (do it today)' },
    { ul: [
      'Open Point of Sale sessions in Odoo and filter on open ones: any session open for more than a day should be closed or its reason known.',
      'Open the sessions closed this month, check the cash difference on each one, and mark those that need an explanation.',
      'Open the order lines, sort by discount from largest, and see which cashier is behind the top 10.'
    ] },
    { p: 'For illustration: if the same cashier has the five largest discounts and the two largest cash differences in the same week, that is a question worth a conversation. Fifteen minutes and you will know whether your tills are following the policy.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-pos-sales|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'Why is reviewing the POS session entry not enough?', a: 'Each session is posted as one summarised entry covering hundreds of orders. Discounts, cash differences and orders that were never posted all sit inside the orders and do not show in the total.' },
    { q: 'What thresholds does the point of sale report use?', a: 'A line discount above 20%, returns above 5% of sales, and a cash difference greater than 50 in the report currency. These are the thresholds written into the checks themselves.' },
    { q: 'If Point of Sale is not installed, will the report show as clean?', a: 'No. The report states that the area is out of scope, because “no findings” would then mean “no check”, not that everything is fine.' },
    { q: 'Are sales without a customer a problem?', a: 'In retail they are normal, so the report shows them as a measure rather than a finding, rising to medium severity above half of all orders. The point is to know how much of your sales you could not link to a customer if asked.' }
  ],
  imageHook: ['One session entry', 'Every problem sits in the orders']
}
};
