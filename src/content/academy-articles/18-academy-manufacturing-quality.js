// أكاديمية SEG 18: manufacturing_and_quality. المصدر: catalog.py @649e283f، axes: manufacturing_cycle, quality_control, product_spec_tds.
module.exports = { ar: {
  slug: 'academy-manufacturing-quality',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-24',
  title: 'تقرير التصنيع والجودة: أمر الإنتاج بيقول إيه عن تكلفتك وجودتك؟',
  metaTitle: 'مراجعة أوامر الإنتاج والجودة في {lat}Odoo{/lat}: 6 فحوص',
  dek: 'المنتج دخل المخزن… بس المواد اللي اتصرفت عليه فين؟',
  description: 'تقرير التصنيع والجودة بيقرا أوامر الإنتاج وقوائم المواد وفحوص الجودة في أودو: استهلاك ناقص، انحراف مواد، هالك بلا تكلفة، ودفعات راسبة اتشحنت لعميل.',
  keywords: [
    'مراجعة أوامر الإنتاج في أودو',
    'انحراف استهلاك المواد عن قائمة المواد',
    'تكلفة الهالك في التصنيع',
    'الإنتاج تحت التشغيل في أودو',
    'رقابة الجودة على الدفعات قبل الشحن'
  ],
  about: ['{lat}Odoo{/lat}', 'أوامر الإنتاج', 'قائمة المواد', 'رقابة الجودة', 'تكلفة الإنتاج'],
  answer: 'تقرير التصنيع والجودة بيقرا أمر الإنتاج وقائمة المواد وفحوص الجودة والمواصفات على نفس المنتجات في {lat}Odoo{/lat}. وبيطلّعلك المؤشرات اللي بتأثر على تكلفة المنتج وعلى جودة اللي خرج للعميل، كل واحدة بدليلها.',
  takeaways: [
    'أمر إنتاج منفّذ من غير حركة استهلاك مواد معناه منتج دخل المخزن ومدخلاته لسه في الدفاتر.',
    'دفعة رسبت في فحص الجودة وخرجت لعميل هي أعلى ملاحظة في التقرير (حرجة).',
    'وحدة الجودة في {lat}Odoo{/lat} موجودة في {lat}Enterprise{/lat} بس، ولو مش مركّبة التقرير بيقولها صراحة بدل ما يطلع فاضي.',
    'خلوّ مستند المواصفة من النظام مش معناه إن المواصفة غلط، معناه إنها مش موجودة كمرجع جوه النظام.'
  ],
  body: [
    { p: 'المنتج دخل المخزن… بس المواد اللي اتصرفت عليه فين؟' },
    { p: 'في المصانع، تقرير المخزون بيوريك الرصيد والقيمة، وتقرير الحركة بيوريك اللي دخل وخرج. بس ولا واحد فيهم بيقرا الوصفة نفسها: كان المفروض يتصرف كام، واتصرف فعلًا كام، والوحدة كلّفت كام، والهالك راح فين. تقرير «التصنيع والجودة» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} معمول للسؤال ده بالظبط: بيقرا أمر الإنتاج، وفحوص الجودة على اللي خرج منه، والمواصفات اللي الفحوص دي بتتقاس عليها.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. أوامر إنتاج منفّذة من غير استهلاك مواد (شدّة عالية). الأمر اتقفل والمنتج التام دخل المخزن، بس مفيش ولا حركة صرف مواد خام منفّذة عليه. ده بيحصل لما حد يقفل الأمر بسرعة أو يصرف المواد بحركة منفصلة. السؤال: المواد دي اتصرفت فعلًا؟ ولو آه، اتحمّلت على أنهي منتج؟' },
    { p: '2. انحراف المواد عن قائمة المواد (شدّة متوسطة). الفحص بيقارن استهلاك كل مكوّن فعليًا باللي خطّطه {lat}Odoo{/lat} للأمر نفسه من قائمة المواد ({lat}BoM{/lat})، وبيطلّع اللي انحرف بأكتر من 5%، وده الحد المكتوب في الفحص. السؤال: الانحراف ده هالك حقيقي، ولا الوصفة نفسها مش مظبوطة؟' },
    { p: '3. الإنتاج تحت التشغيل مش مطابق للأستاذ (شدّة عالية). بيقارن رصيد حسابات موقع الإنتاج في الأستاذ بقيمة المواد المستهلكة ناقص المنتج التام في الأوامر اللي لسه مفتوحة. والتقرير نفسه بينبّه إن تكلفة مراكز العمل سبب لازم يتستبعد الأول. السؤال: الفرق ده تكلفة عمالة متحمّلة، ولا قيد في المكان الغلط؟' },
    { p: '4. هالك لأصناف تكلفتها القياسية صفر (شدّة عالية). الهالك بيتسجّل كمية، بس مبيخفّضش قيمة المخزون ولا بيتحمّل على تكلفة الإنتاج. السؤال: الفاقد عندنا ظاهر في الأرقام، ولا ظاهر في المخزن بس؟' },
    { p: '5. دفعات رسبت في الجودة وخرجت لعميل (شدّة حرجة). الفحص بياخد الدفعة اللي آخر فحص ليها قبل الشحن كان راسب، من غير إعادة فحص ناجحة في النص. وجنبه فحص فصل مهام: فحص جودة ناجح أجازه مسؤول أمر الإنتاج نفسه (متوسطة). السؤال: مين اللي بيقرّ الجودة عندنا، وهل هو نفس اللي بينتج؟ والمبدأ هنا هو نفسه [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
    { p: '6. منتجات مصنّعة من غير مستند مواصفة (شدّة عالية). بيدوّر على أي مستند مرفق بالمنتج في النظام، من غير ما يفتح محتواه. السؤال: لو جالي سؤال عن مواصفة منتج، المرجع موجود جوه {lat}Odoo{/lat} ولا في ملف عند حد؟' },
    { h2: 'ليه ده مهم' },
    { p: 'التصنيع هو المكان اللي التكلفة فيه بتتبني، مش بتتسجّل بس. أمر إنتاج من غير استهلاك، أو هالك بلا قيمة، أو فرق تحت التشغيل، كل ده بيوصل في الآخر لتكلفة المبيعات ومجمل الربح. والجودة نفس الحكاية: دفعة راسبة اتشحنت ممكن تتحوّل لمرتجع أو شكوى، والتقرير هنا مبيسعّرش ده، بيقيسه بالعدد والدليل. وأي غلط في التكلفة هنا بيتنقل لقيمة المخزون نفسها، وده مشروح أكتر في [[blog/odoo-inventory-valuation-fifo-avco/|اختيار طريقة تقييم المخزون في {lat}Odoo{/lat}]].' },
    { quote: 'التقرير بيقول «لا مستند»، لكنه مبيقولش «المستند سليم». صحة المواصفة حكم فني بشري.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها وبالسجلات اللي اتقرت: أسماء أوامر الإنتاج، أو الدفعات، أو المنتجات. ابدأ بالحرج والعالي. ولو موديول مش مركّب عندك (الجودة مثلًا، وهي {lat}Enterprise{/lat} بس)، التقرير بيقول كده صراحة، لأن خلوّ النتايج ساعتها معناه «مفيش فحص» مش «الجودة سليمة». وأي مؤشر هنا سؤال يستاهل مراجعة، مش اتهام لحد.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'افتح التصنيع في {lat}Odoo{/lat}، وفلتر أوامر الإنتاج المنفّذة في الشهر ده. اختار 5 أوامر وافتح تبويب المكوّنات في كل واحد. قارن الكمية المستهلكة بالمخطط ليها، واتأكد إن فيه استهلاك أصلًا. مثال توضيحي: أمر مخطط له 100 كيلو دقيق واستهلك 108، يبقى ده انحراف يستاهل سؤال للمشرف. وبعدين افتح عمليات الهالك في نفس الفترة وشوف تكلفة الصنف على كل واحدة. ربع ساعة وهتعرف الوصفة عندك ماشية ولا لأ.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-manufacturing-quality|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير ده محتاج وحدة الجودة في {lat}Odoo{/lat}؟', a: 'فحوص الجودة بس هي اللي محتاجاها، والوحدة دي في {lat}Enterprise{/lat} بس. لو مش مركّبة، التقرير بيقول كده صراحة وبيكمّل فحوص التصنيع والمواصفات، عشان خلوّ النتايج ساعتها معناه «مفيش فحص» مش «الجودة سليمة».' },
    { q: 'إمتى انحراف المواد بيظهر كملاحظة؟', a: 'لما استهلاك أي مكوّن فعليًا يبعد عن المخطط ليه في نفس الأمر من قائمة المواد بأكتر من 5%، وده الحد المكتوب في الفحص. والانحراف مش دايمًا هالك: ساعات الوصفة نفسها هي اللي محتاجة تتظبط.' },
    { q: 'التقرير بيحكم إن المواصفة الفنية صح؟', a: 'لأ. هو بيدوّر على وجود مستند مرفق بالمنتج من غير ما يفتح محتواه. صحة المواصفة حكم فني بشري، والتقرير بيقولك بس إن المرجع موجود جوه النظام ولا لأ.' },
    { q: 'هل التقرير بيعدّل أوامر الإنتاج أو التكلفة؟', a: 'لأ. {lat}SEG{/lat} بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، وكل ملاحظة معاها أسماء أوامر الإنتاج أو الدفعات أو المنتجات اللي اتقرت. التصحيح قرار فريقك جوه {lat}Odoo{/lat}.' }
  ]
},
en: {
  slug: 'academy-manufacturing-quality',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-24',
  title: 'The manufacturing and quality report: what your manufacturing orders say about cost and quality',
  metaTitle: 'Odoo Manufacturing Audit: 6 Cost and Quality Checks',
  dek: 'The finished goods reached the warehouse. Where did the materials consumed to make them go?',
  description: 'SEG’s manufacturing and quality report reads Odoo production orders, BoMs and quality checks: missing consumption, BoM variance, zero-cost scrap, failed lots.',
  keywords: [
    'Odoo manufacturing audit',
    'manufacturing order material variance',
    'bill of materials variance analysis',
    'work in progress reconciliation Odoo',
    'scrap cost accounting manufacturing',
    'quality control failed lot shipped'
  ],
  about: ['Odoo', 'Manufacturing order', 'Bill of materials', 'Quality control', 'Work in progress'],
  answer: 'The manufacturing and quality report reads manufacturing orders, bills of materials, quality checks and product specifications for the same products in Odoo. It flags the issues that affect product cost and the quality of what reached customers: orders closed without material consumption, material variances above 5%, work in progress that does not agree with the ledger, zero-cost scrap and failed lots that were shipped, each with evidence.',
  takeaways: [
    'A manufacturing order completed with no material consumption means finished goods entered stock while their inputs are still on the books.',
    'A lot that failed its quality check and was then shipped to a customer is the most serious finding in the report (critical).',
    'The Quality app in Odoo is Enterprise only; if it is not installed, the report says so instead of showing an empty result.',
    'A product with no specification document in the system does not mean the specification is wrong. It means there is no reference for it inside the system.'
  ],
  body: [
    { p: 'The finished goods reached the warehouse. Where did the materials consumed to make them go?' },
    { p: 'In a factory, the inventory report shows quantities and values, and the stock moves report shows what came in and went out. Neither reads the recipe itself: what should have been consumed, what was actually consumed, what each unit cost and where the scrap went. The manufacturing and quality report in Standard Enterprise Governance (SEG), from MFT, is built for exactly that question. It reads the manufacturing order, the quality checks on what came out of it and the specifications those checks are measured against.' },
    { h2: 'What does the manufacturing and quality report flag?' },
    { p: '1. Completed manufacturing orders with no material consumption (high). The order is closed and the finished product is in stock, but no raw material consumption move was ever processed against it. This happens when someone closes the order in a hurry or issues the materials through a separate move. The question: were the materials actually consumed, and if so, which product carried their cost?' },
    { p: '2. Material variance against the bill of materials (medium). The check compares the actual consumption of each component with what Odoo planned for that same order from the bill of materials (BoM), and flags any component that deviates by more than 5%, the threshold written into the check. The question: is the variance real waste, or is the recipe itself wrong?' },
    { p: '3. Work in progress that does not agree with the ledger (high). The check compares the ledger balance of the production location accounts with the value of materials consumed less finished goods produced on orders that are still open. The report itself notes that work centre costs are a cause to rule out first. The question: is the difference absorbed labour cost, or an entry in the wrong place?' },
    { p: '4. Scrap of items with a zero standard cost (high). The scrap is recorded as a quantity, but it neither reduces the inventory value nor reaches production cost. The question: is our waste visible in the figures, or only on the shop floor?' },
    { p: '5. Lots that failed quality and were shipped to a customer (critical). The check picks up any lot whose last quality check before shipment was a fail, with no successful re-test in between. Alongside it sits a segregation check: a passed quality check approved by the person responsible for the same manufacturing order (medium). The question: who signs off quality here, and is it the same person who produces? The principle is the one behind [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
    { p: '6. Manufactured products with no specification document (high). The check looks for any document attached to the product in the system, without opening its content. The question: if someone asks about a product’s specification, is the reference inside Odoo or in a file on someone’s laptop?' },
    { h2: 'Why manufacturing and quality checks matter' },
    { p: 'Manufacturing is where cost is built, not just recorded. A manufacturing order without consumption, scrap with no value or a gap in work in progress all end up in cost of sales and gross margin, and any error in product cost carries straight into the value of inventory, as our guide to [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO inventory valuation in Odoo]] explains. Quality follows the same logic: a failed lot that was shipped can turn into a return or a complaint. The report does not put a price on that. It measures it by count and evidence.' },
    { quote: 'The report says “no document”. It does not say “the document is correct”. Whether a specification is right is a human, technical judgement.' },
    { h2: 'How to read the report' },
    { p: 'Each finding comes with its severity and the records read: manufacturing order names, lots or products. Start with critical and high. If a module is not installed on your system (Quality, for example, which is Enterprise only), the report says so plainly, because an empty result would then mean “no check was made”, not “quality is fine”. Every flag here is a question worth reviewing, not an accusation against anyone.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open Manufacturing in Odoo and filter the manufacturing orders completed this month. Pick five orders and open the Components tab on each. Compare the quantity consumed with the quantity planned, and check that there was any consumption at all. For illustration: an order planned for 100 kg of flour that consumed 108 kg has a variance worth raising with the supervisor. Then open the scrap orders for the same period and look at the item cost on each one. In fifteen minutes you will know whether your recipes hold. The same discipline belongs in your [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]].' },
    { p: 'This report is one of the 22 reports in SEG. It reads Odoo with read-only access, and every finding carries its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-manufacturing-quality|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'Does the report need the Odoo Quality app?', a: 'Only the quality checks need it, and that app is available in Odoo Enterprise only. If it is not installed, the report says so plainly and still runs the manufacturing and specification checks, because an empty quality result would mean no check was made, not that quality is fine.' },
    { q: 'When does a material variance become a finding?', a: 'When the actual consumption of any component differs by more than 5% from what was planned for the same order from the bill of materials, which is the threshold written into the check. A variance is not always waste: sometimes the recipe itself needs correcting.' },
    { q: 'Does the report confirm that a technical specification is correct?', a: 'No. It checks whether a document is attached to the product, without opening it. Whether the specification is right is a technical judgement for people; the report only tells you whether the reference exists inside the system.' },
    { q: 'Does the report change manufacturing orders or costs in Odoo?', a: 'No. SEG reads Odoo with read-only access, and each finding lists the manufacturing orders, lots or products read as evidence. Any correction is a decision your team makes in Odoo.' }
  ],
  imageHook: ['The finished goods are in stock', 'Where did the materials go?']
} };
