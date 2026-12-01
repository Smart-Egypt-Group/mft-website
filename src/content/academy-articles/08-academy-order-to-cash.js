// أكاديمية SEG 08: o2c. المصدر: catalog.py @649e283f، axes: o2c.
module.exports = { ar: {
  slug: 'academy-order-to-cash',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-11',
  title: 'تقرير دورة البيع والتحصيل ({lat}O2C{/lat}): 6 أماكن بيتسرّب منها الإيراد',
  metaTitle: 'دورة البيع والتحصيل في أودو: 6 أماكن بيتسرّب منها الإيراد',
  dek: 'البيع اتعمل، بس هل الفلوس هتيجي كاملة؟',
  description: 'تقرير دورة البيع والتحصيل في {lat}SEG{/lat}: أوامر بيع ما اتفوترتش، فواتير مكررة، سعر أقل من أمر البيع، حد ائتمان متعدّي، وإشعارات دائنة من غير مرتجع بضاعة.',
  keywords: [
    'مراجعة دورة البيع والتحصيل',
    'أوامر بيع ما اتفوترتش في أودو',
    'فواتير بيع مكررة',
    'تجاوز حد الائتمان للعملاء',
    'إشعارات دائنة من غير مرتجع',
    'تسرّب الإيراد'
  ],
  about: ['دورة البيع والتحصيل {lat}(Order to Cash){/lat}', 'الإشعارات الدائنة', 'حد الائتمان', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير دورة البيع والتحصيل بيقرا أوامر البيع والفواتير والإشعارات الدائنة وحركات المخزون في {lat}Odoo{/lat}، ويدوّر على الأماكن اللي الإيراد ممكن يضيع فيها أو يتسجّل غلط. كل ملاحظة بتطلع بشدّتها والمستندات اللي وراها.',
  takeaways: [
    'أمر بيع مؤكد ومفتوح آخر الفترة من غير فاتورة إيراد ممكن يكون ناقص.',
    'الفاتورة بسعر أقل من أمر البيع بأكتر من 5% بتتعلّم بشدّة عالية.',
    'الإشعار الدائن على صنف مخزني من غير مرتجع بضاعة بيستاهل سؤال.',
    'المؤشر سؤال يستاهل فحص، مش اتهام لحد.'
  ],
  body: [
    { p: 'البيع اتعمل، بس هل الفلوس هتيجي كاملة؟' },
    { p: 'دورة البيع والتحصيل ({lat}O2C{/lat}) فيها محطات كتير: أمر بيع، تسليم، فاتورة، تحصيل، وأحيانًا مرتجع أو إشعار دائن. كل محطة ممكن يحصل فيها فرق صغير محدّش ياخد باله منه. تقرير دورة البيع والتحصيل في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيقرا المحطات دي في {lat}Odoo{/lat} ويطلّعلك الفروق. ده أهم 6.' },
    { h2: '1. أوامر بيع مؤكدة ما اتفوترتش (شدّة عالية)' },
    { p: 'كل أمر بيع لسه مفتوح في آخر الفترة، مش بس اللي اتأكد جواها. اللي اتسلّم منه ومااتفوترش إيراد لسه ما اتسجّلش. السؤال: الأوامر دي مستنية فاتورة، ولا كان المفروض تتقفل أو تتلغي؟' },
    { h2: '2. فواتير بيع مكررة (شدّة عالية)' },
    { p: 'فواتير لنفس العميل بنفس المبلغ في نفس التاريخ. الفاتورة اللي اتلغت بإشعار دائن واتعملت تاني في نفس اليوم مش بتتحسب، لأنها تصحيح. السؤال: كل فاتورة من دول وراها توريد مستقل؟ ولا العميل هيرجعلك باعتراض؟' },
    { h2: '3. فاتورة بسعر أقل من أمر البيع (شدّة عالية)' },
    { p: 'السعر الفعلي في الفاتورة بعد الخصم أقل من سعر أمر البيع المعتمد بأكتر من 5%. ده خصم اتدّى وقت الفوترة برّه الاعتماد. وفرق العملة مش بيتحسب انحراف. السؤال: مين وافق على السعر ده، وفين الموافقة؟' },
    { h2: '4. عملاء عدّوا حد الائتمان (شدّة عالية)' },
    { p: 'عميل ليه حد ائتمان متسجّل، ورصيده في آخر الفترة من الدفتر أكبر منه. التقرير بياخد الرصيد في تاريخ الفترة، مش رصيد النهاردة، عشان الحكم يبقى على نفس اليوم. السؤال: البيع استمر لعميل عدّى حده بموافقة مين؟' },
    { h2: '5. نسبة إشعارات دائنة عالية (شدّة عالية)' },
    { p: 'لو قيمة الإشعارات الدائنة للعملاء في الفترة عدّت 5% من قيمة فواتير المبيعات، التقرير بيعلّمها وبيعرض نسبتها بالعدد جنبها. والشدّة دي سقف بيتظبط على المادية. السؤال: ده أخطاء فوترة بتتصلّح، ولا مرتجعات فعلًا؟' },
    { h2: '6. إشعار دائن من غير مرتجع بضاعة (شدّة متوسطة)' },
    { p: 'إشعار دائن على صنف مخزني لعميل استلم الصنف ده قبل كده، ومفيش حركة مرتجع منه في 30 يوم قبل الإشعار أو بعده. الفاتورة المصحّحة بنفس الكمية مش بتتحسب. السؤال: البضاعة رجعت فعلًا؟ ولو رجعت، ليه مش في المخزن؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الإيراد هو أول سطر في قائمة الدخل، وأي فرق فيه بيمشي لحد صافي الربح والضريبة والتحصيل. أمر ما اتفوترش يعني إيراد ناقص، وفاتورة مكررة تعني إيراد زيادة وعميل زعلان، وخصم من غير اعتماد يعني هامش بيقل في السكوت. والجزء الرقابي هنا مهم: مين يقدر يغيّر السعر أو يعمل إشعار دائن؟' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'كل ملاحظة بتطلع بشدّتها والمستندات اللي اتقرت: أرقام الأوامر والفواتير والإشعارات. ابدأ بالعالي. ولو فحص ماقدرش يشتغل، زي إن ربط سطر الفاتورة بسطر أمر البيع مش متاح عندك، التقرير بيقولك إنه ما اتعملش بدل ما يطلّعه نضيف.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح المبيعات في {lat}Odoo{/lat} واعمل فلتر على الأوامر اللي حالة الفوترة بتاعتها «للفوترة». رتّبها بالتاريخ وشوف أقدم 10. بعدها افتح الإشعارات الدائنة بتاعة الشهر وقارن إجماليها بإجمالي الفواتير. لو النسبة عالية أو فيه أوامر قديمة، دي بداية مراجعتك. 20 دقيقة كفاية.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-order-to-cash|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير بيعتبر الأمر ما اتفوترش إمتى؟', a: 'التقرير بيبص على كل أمر بيع لسه مفتوح في آخر الفترة، مش بس اللي اتأكد جواها. والجزء اللي اتسلّم ومااتفوترش معناه إيراد لسه ما اتسجّلش.' },
    { q: 'فرق العملة بيتحسب خصم على السعر؟', a: 'لأ. التقرير بيقارن السعر الفعلي في الفاتورة بعد الخصم بسعر أمر البيع المعتمد، وبيعلّم الفرق لو أكتر من 5%. وفرق العملة مش بيتحسب انحراف في السعر.' },
    { q: 'نسبة الإشعارات الدائنة العالية معناها غش؟', a: 'لأ. ممكن تكون أخطاء فوترة بتتصلّح أو مرتجعات حقيقية. التقرير بيعلّم النسبة لو عدّت 5% من قيمة الفواتير، والمؤشر سؤال يستاهل فحص، مش اتهام لحد.' },
    { q: 'لو ربط سطر الفاتورة بأمر البيع مش متاح عندي؟', a: 'التقرير بيقولك إن الفحص ده ما اتعملش بدل ما يطلّعه نضيف. كده بتعرف إن غياب الملاحظة مش معناه إن مفيش مشكلة.' }
  ]
}, en: {
  slug: 'academy-order-to-cash',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-11',
  title: 'Order-to-Cash (O2C) Report: 6 Places Where Revenue Leaks',
  metaTitle: 'Order-to-Cash Audit in Odoo: 6 Revenue Leakage Checks',
  dek: 'The sale has been made. Will the cash arrive in full?',
  description: 'How the SEG order-to-cash report finds revenue leakage in Odoo: uninvoiced sales orders, duplicate invoices, price overrides, credit limits and credit notes.',
  keywords: [
    'order to cash audit checklist',
    'revenue leakage controls',
    'uninvoiced sales orders Odoo',
    'duplicate sales invoices detection',
    'customer credit limit exceeded',
    'credit notes without returns'
  ],
  about: ['Order to cash (O2C)', 'Revenue leakage', 'Credit notes', 'Customer credit limit', 'Odoo'],
  answer: 'The order-to-cash report reads sales orders, customer invoices, credit notes and stock movements in Odoo, and looks for the points where revenue can be lost or recorded incorrectly: orders never invoiced, duplicate invoices, prices below the approved order, customers over their credit limit, and credit notes with no matching return. Each finding comes with its severity and supporting documents.',
  takeaways: [
    'A confirmed sales order still open at period end with no revenue invoice may mean understated revenue.',
    'An invoice priced more than 5% below its sales order is flagged at high severity.',
    'A credit note on a stockable product with no goods return deserves a question.',
    'An indicator is a question worth examining, not an accusation against anyone.'
  ],
  body: [
    { p: 'The sale has been made. Will the cash arrive in full?' },
    { p: 'The order-to-cash (O2C) cycle has many stations: sales order, delivery, invoice, collection, and sometimes a return or a credit note. At each one, a small difference can slip through unnoticed. The order-to-cash report in Standard Enterprise Governance (SEG), from MFT, reads these stations in Odoo and surfaces the differences. Here are the six that matter most.' },
    { h2: 'What does the order-to-cash report flag?' },
    { h3: '1. Confirmed sales orders not invoiced (high severity)' },
    { p: 'The report covers every sales order still open at the end of the period, not only those confirmed within it. Anything delivered and not invoiced is revenue that has not yet been recorded. The question: are these orders waiting for an invoice, or should they have been closed or cancelled?' },
    { h3: '2. Duplicate sales invoices (high severity)' },
    { p: 'Invoices to the same customer, for the same amount, on the same date. An invoice reversed by a credit note and reissued on the same day is excluded, because that is a correction. The question: does each of these invoices reflect a separate supply, or will the customer come back with a dispute?' },
    { h3: '3. Invoice price below the sales order (high severity)' },
    { p: 'The effective invoice price after discount is more than 5% below the approved sales order price. That is a discount granted at invoicing, outside the approval. Exchange rate differences do not count as a variance. The question: who approved this price, and where is the approval?' },
    { h3: '4. Customers over their credit limit (high severity)' },
    { p: 'A customer has a recorded credit limit, and the ledger balance at period end exceeds it. The report uses the balance at the period date, not today’s balance, so the judgement relates to the same day. The question: who approved continued sales to a customer over the limit?' },
    { h3: '5. A high ratio of credit notes (high severity)' },
    { p: 'If the value of customer credit notes in the period exceeds 5% of the value of sales invoices, the report flags it and shows the ratio by count alongside. This severity is a ceiling that is calibrated to materiality. The question: are these billing errors being corrected, or genuine returns?' },
    { h3: '6. Credit notes with no goods return (medium severity)' },
    { p: 'A credit note on a stockable product for a customer who previously received that product, with no return movement from that customer in the 30 days before or after the credit note. A corrective invoice for the same quantity is excluded. The question: did the goods actually come back, and if they did, why are they not in the warehouse?' },
    { h2: 'Why does revenue leakage matter?' },
    { p: 'Revenue is the first line of the income statement, and any difference in it flows through to net profit, tax and collections. An uninvoiced order means understated revenue, a duplicate invoice means overstated revenue and an unhappy customer, and an unapproved discount means margin eroding quietly. The control question matters just as much: who can change a price or issue a credit note? That is a [[blog/segregation-of-duties-odoo/|segregation of duties]] question as much as an accounting one.' },
    { h2: 'How to read the report' },
    { p: 'Each finding comes with its severity and the documents that were read: order, invoice and credit note numbers. Start with high. If a check cannot run, for example because the link between invoice lines and sales order lines is not available in your database, the report tells you it was not performed instead of showing it as clean. For a wider view of how the same cycle can be analysed end to end, see [[blog/process-mining-audit-p2p-o2c/|process mining for P2P and O2C audits]].' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open Sales in Odoo and filter orders whose invoice status is “To Invoice”. Sort them by date and look at the oldest 10. Then open this month’s customer credit notes and compare their total with total invoices. If the ratio is high or old orders are sitting there, that is where your review starts. Twenty minutes is enough. Once invoicing is clean, [[blog/ai-accounts-receivable-collections/|collections]] become the next lever.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-order-to-cash|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'Which sales orders count as not invoiced?', a: 'The report looks at every sales order still open at period end, not only those confirmed during the period. The part that was delivered but not invoiced is revenue that has not yet been recorded.' },
    { q: 'Is an exchange rate difference treated as a price discount?', a: 'No. The report compares the effective invoice price after discount with the approved sales order price and flags differences above 5%. Exchange rate differences are not counted as price variances.' },
    { q: 'Does a high credit note ratio indicate fraud?', a: 'No. It may reflect billing errors being corrected or genuine returns. The report flags the ratio when it exceeds 5% of invoice value, and the indicator is a question to examine, not an accusation.' },
    { q: 'What if invoice lines are not linked to sales order lines in my Odoo?', a: 'The report states that the check was not performed rather than showing a clean result. That way, the absence of a finding is never mistaken for the absence of a problem.' }
  ],
  imageHook: ['The sale is made', 'But will the cash arrive in full?']
} };
