// أكاديمية SEG 19: local_content. المصدر: catalog.py @649e283f، axes: local_content.
module.exports = { ar: {
  slug: 'academy-local-content',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-26',
  title: 'تقرير جاهزية المحتوى المحلي: دفاترك جاهزة قبل ما تتقدّم للشهادة؟',
  metaTitle: 'جاهزية شهادة المحتوى المحلي من دفاتر {lat}Odoo{/lat}',
  dek: 'نسبة المحتوى المحلي بتتحسب من دفاترك… قبل ما يحسبها حد تاني.',
  description: 'تقرير جاهزية المحتوى المحلي للشركات السعودية بيقيس من أودو إنفاق المشتريات حسب بلد المورد، ويطلّع المورّدين بلا بلد واتساع النطاق قبل التقدّم للشهادة.',
  keywords: [
    'نسبة المحتوى المحلي',
    'شهادة المحتوى المحلي السعودية',
    'هيئة المحتوى المحلي والمشتريات الحكومية',
    'حساب المحتوى المحلي من أودو',
    'تصنيف المورّدين حسب البلد'
  ],
  about: ['هيئة المحتوى المحلي والمشتريات الحكومية ({lat}LCGPA{/lat})', 'المحتوى المحلي', 'المشتريات الحكومية في السعودية', '{lat}Odoo{/lat}', 'بيانات المورّدين'],
  answer: 'تقرير جاهزية المحتوى المحلي بيعمل قياس تقديري داخلي من دفاتر {lat}Odoo{/lat} لنسبة الإنفاق المحلي، ويكشف الفجوة ويجهّز الأدلة قبل التقدّم. وهو مش شهادة ولا بديل عنها، وبيظهر للشركات السعودية بس.',
  takeaways: [
    'التقرير مقفول على السوق السعودي، لأن موضوعه مربوط بجهة سعودية بعينها.',
    'أول سطر فيه دايمًا بيقول إن الرقم قياس تقديري، مش شهادة المحتوى المحلي.',
    'المورّد اللي ملوش بلد متسجّل مبيتخمّنش: بيتعزل ويحوّل النتيجة لنطاق بدل رقم واحد.',
    'المحاور اللي مش في الدفاتر (القوى العاملة وبناء القدرات) بتتعلن كمدخل يدوي، مش بتتحط صفر.'
  ],
  body: [
    { p: 'نسبة المحتوى المحلي بتتحسب من دفاترك… قبل ما يحسبها حد تاني.' },
    { p: 'نسبة المحتوى المحلي اللي بتعتمدها هيئة المحتوى المحلي والمشتريات الحكومية ({lat}LCGPA{/lat}) بتتحسب على نموذج القياس بتاعها، وبتتبني على إفصاح الشركة وتقرير من مكتب تدقيق معتمد. المشكلة إن شركات كتير بتكتشف قبل التقدّم بأيام إن بياناتها نفسها مش جاهزة: مورّدين من غير بلد، ومستورد مش متحدّد مصدره. ودي مشكلة بيانات أساسية قبل ما تكون مشكلة محتوى محلي، زي ما شرحنا في [[blog/erp-data-readiness-for-ai/|جاهزية بيانات {lat}ERP{/lat}]]. تقرير «جاهزية المحتوى المحلي» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} معمول للمرحلة اللي قبل كده: يوريك الفجوة وانت لسه عندك وقت.' },
    { p: 'وخلّي بالك: التقرير ده بيظهر للشركات السعودية بس. التقارير المرتبطة بجهة أو قانون بلد معيّن في {lat}SEG{/lat} مقفولة على البلد ده.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. حدود القياس، أول سطر دايمًا (معلوماتي). قبل أي رقم، التقرير بيكتب إن ده قياس تقديري داخلي، مش الشهادة ولا بديل عنها. والسطر ده بيطلع حتى لو مفيش ولا ملاحظة، عشان محدش يقرا الرقم على إنه نسبة معتمدة. السؤال: الرقم اللي في إيدي هستخدمه في عرض رسمي، ولا للتجهيز الداخلي؟' },
    { p: '2. افتراض درجة المورّد (معلوماتي). كل مورّد سعودي بيتحسب محلي بالكامل، لأن درجة توطين كل مورّد من شهادته مش موجودة في نظامك. فالنسبة هنا حد أعلى، مش رقم محايد. السؤال: أكبر مورّديني المحليين عندهم شهادات أقدر أطلبها؟' },
    { p: '3. مورّدين من غير بلد مسجّل (عالية أو متوسطة). إنفاق مع مورّدين حقل البلد عندهم فاضي. التقرير مبيخمّنش إنهم محليين ولا مستوردين، وبيرفع الشدّة لعالية لما حصّتهم تعدّي 5% من إجمالي الإنفاق، وده الحد المكتوب في الفحص. السؤال: مين اللي بيفتح كارت المورّد عندنا، وليه البلد مش إجباري؟' },
    { p: '4. النطاق واسع (عالية). لأن المورّد بلا بلد مبيتخمّنش، النتيجة بتطلع نطاق: حد أدنى لو اعتبرناهم كلهم مستوردين، وحد أعلى لو اعتبرناهم كلهم محليين. ولو الفرق بين الحدّين عدّى 10 نقاط مئوية، التقرير بيقول إن الرقم مش صالح يتبني عليه عرض حكومي قبل تصنيف المورّدين. السؤال: نسبتي رقم، ولا مدى واسع؟' },
    { p: '5. تركّز الاستيراد (متوسطة). أكبر بنود الإنفاق المستورد ببلد كل مورّد. دي مش غلطة، دي خريطة: الأماكن اللي الإحلال المحلي فيها ليه أكبر أثر على النسبة. السؤال: فيه بديل محلي لأي واحد من أكبر خمس مورّدين مستوردين؟' },
    { p: '6. محاور مش محسوبة (عالية). نموذج القياس الرسمي مش مشتريات بس، فيه كمان القوى العاملة وبنود تانية. التقرير بيحسب من الدفاتر محورين: السلع والخدمات (مشتريات الفترة حسب بلد المورّد) والإهلاك (على أصول جوه المملكة). أما القوى العاملة وبناء القدرات فمش في دفتر الأستاذ، فبيتعلنوا مدخل يدوي وبيخرجوا من البسط والمقام مع بعض، بدل ما يتحطوا صفر وينزّلوا النسبة غلط. السؤال: بيانات الرواتب والتدريب جاهزة عندي في مكان تاني؟' },
    { h2: 'ليه ده مهم' },
    { p: 'لو بتشتغل مع جهات حكومية، نسبة المحتوى المحلي بتأثر على فرصك في المنافسة. والرقم اللي بيتبني على بيانات ناقصة ممكن يطلع أعلى من الحقيقة أو أقل منها. التقرير هنا مبيوعدكش بنسبة، بيوريك قد إيه رقمك يستاهل الثقة.' },
    { quote: 'ضيق النطاق هو شرط الاعتماد على الرقم.' },
    { h2: 'إزاي تقراه' },
    { p: 'اقرا سطور الحدود الأول، وبعدين الملاحظات بشدّتها. كل ملاحظة معاها السجلات: أسماء المورّدين ومبالغهم، أو أكبر البنود المستوردة. ابدأ بالعالي، وأولهم المورّدين بلا بلد، لأن تصنيفهم بيضيّق النطاق كله مرة واحدة.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'افتح جهات الاتصال في {lat}Odoo{/lat}، واعمل فلتر على المورّدين اللي حقل البلد عندهم فاضي. صدّرهم لإكسل، وجنب كل واحد حط إجمالي مشترياتك منه السنة دي من تقرير المشتريات. رتّب تنازلي، وكمّل البلد لأكبر عشرة. مثال توضيحي: لو أكبر عشرة دول بيمثلوا معظم الإنفاق غير المصنّف، يبقى نص ساعة شغل ضيّقت النطاق أكتر من أي حاجة تانية.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-local-content|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'الرقم اللي بيطلّعه التقرير ينفع أقدّمه كنسبة محتوى محلي؟', a: 'لأ. ده قياس تقديري داخلي من دفاترك، وأول سطر في التقرير بيقول كده دايمًا. النسبة المعتمدة بتطلع على نموذج الهيئة ومن مكتب تدقيق معتمد، والتقرير بيجهّزك للمرحلة دي.' },
    { q: 'ليه النتيجة بتطلع نطاق مش رقم واحد؟', a: 'لأن المورّد اللي ملوش بلد متسجّل مبيتخمّنش. الحد الأدنى بيعتبرهم كلهم مستوردين والأعلى بيعتبرهم كلهم محليين، ولو الفرق عدّى 10 نقاط مئوية التقرير بيقول إن الرقم مش صالح يتبني عليه عرض حكومي قبل تصنيفهم.' },
    { q: 'التقرير ده بيظهر لشركة مصرية؟', a: 'لأ. هو بيظهر للشركات السعودية بس، لأن موضوعه مربوط بجهة سعودية بعينها، والتقارير المرتبطة بقانون أو جهة بلد معيّن في {lat}SEG{/lat} مقفولة على البلد ده.' },
    { q: 'الرواتب والتدريب بيدخلوا في الحساب؟', a: 'مش من الدفاتر. القوى العاملة وبناء القدرات مش في دفتر الأستاذ، فالتقرير بيعلنهم مدخل يدوي وبيخرّجهم من البسط والمقام مع بعض، بدل ما يحطهم صفر وينزّل النسبة غلط.' }
  ]
},
en: {
  slug: 'academy-local-content',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-26',
  title: 'The local content readiness report: are your books ready before you apply for the certificate?',
  metaTitle: 'Saudi Local Content Score: Check Your Odoo Data First',
  dek: 'Your local content score is calculated from your books. Work it out yourself before someone else does.',
  description: 'SEG’s local content readiness report for Saudi companies measures Odoo purchase spend by supplier country and flags suppliers with no country before you apply.',
  keywords: [
    'Saudi local content score',
    'LCGPA local content certificate',
    'local content calculation Saudi Arabia',
    'local content readiness Odoo',
    'supplier country master data'
  ],
  about: ['Local Content and Government Procurement Authority (LCGPA)', 'Local content', 'Saudi government procurement', 'Odoo', 'Supplier master data'],
  answer: 'The local content readiness report produces an internal estimate, from your Odoo books, of the share of spend that is local, shows the gap and prepares the evidence before you apply. It is not a local content certificate and does not replace one. It appears for Saudi companies only, and it reports a range rather than one figure while suppliers have no recorded country.',
  takeaways: [
    'The report is limited to the Saudi market, because its subject is tied to a specific Saudi authority.',
    'Its first line always states that the figure is an internal estimate, not a local content certificate.',
    'A supplier with no recorded country is never guessed: it is isolated, and the result becomes a range instead of a single figure.',
    'Areas not held in the books (workforce and capacity building) are declared as manual inputs, not counted as zero.'
  ],
  body: [
    { p: 'Your local content score is calculated from your books. Work it out yourself before someone else does.' },
    { p: 'The local content score that the Local Content and Government Procurement Authority (LCGPA) approves is calculated on its own measurement model, based on the company’s disclosure and a report from an approved audit firm. The problem is that many companies discover, days before applying, that their own data is not ready: suppliers with no country, and imports whose origin was never recorded. That is a master data problem before it is a local content problem, as we explain in [[blog/erp-data-readiness-for-ai/|ERP data readiness]]. The local content readiness report in Standard Enterprise Governance (SEG), from MFT, is built for the stage before that: it shows you the gap while you still have time.' },
    { p: 'Note that this report appears for Saudi companies only. Reports in SEG that are tied to one country’s authority or law are limited to that country.' },
    { h2: 'What does the local content readiness report flag?' },
    { p: '1. The limits of the measurement, always the first line (informational). Before any figure, the report states that this is an internal estimate, not the certificate and not a substitute for it. The line appears even when there are no findings, so that nobody reads the figure as an approved score. The question: will I use this figure in a formal submission, or for internal preparation?' },
    { p: '2. The supplier score assumption (informational). Every Saudi supplier is counted as fully local, because each supplier’s own localisation score, taken from its certificate, is not held in your system. The figure is therefore an upper bound, not a neutral number. The question: do my largest local suppliers hold certificates I can ask for?' },
    { p: '3. Suppliers with no recorded country (high or medium). Spend with suppliers whose country field is empty. The report does not guess whether they are local or imported, and raises the severity to high when their share exceeds 5% of total spend, the threshold written into the check. The question: who creates supplier records here, and why is the country not mandatory?' },
    { p: '4. A wide range (high). Because suppliers with no country are not guessed, the result is a range: a lower bound if they are all treated as imported, an upper bound if they are all treated as local. If the gap between the two exceeds 10 percentage points, the report states that the figure is not fit to support a government bid until the suppliers are classified. The question: is my score a number, or a wide band?' },
    { p: '5. Import concentration (medium). The largest imported spend items, with each supplier’s country. This is not an error, it is a map: the places where local substitution would move the score most. The question: is there a local alternative to any of my five largest imported suppliers?' },
    { p: '6. Areas not calculated (high). The official measurement model covers more than purchases; it also includes the workforce and other areas. The report calculates two areas from the books: goods and services (purchases in the period by supplier country) and depreciation (on assets inside the Kingdom). Workforce and capacity building are not in the general ledger, so they are declared as manual inputs and removed from the numerator and the denominator together, instead of being counted as zero and pulling the score down wrongly. The question: are my payroll and training data ready somewhere else?' },
    { h2: 'Why local content readiness matters' },
    { p: 'If you work with government entities, your local content score affects how competitive your bids are. A figure built on incomplete data can come out higher or lower than the truth. This report does not promise you a score. It shows you how far your figure deserves to be trusted. The supplier records behind it are set up during implementation, which is why [[blog/odoo-accounting-implementation-steps/|the Odoo implementation steps]] treat master data as a deliverable, not an afterthought.' },
    { quote: 'A narrow range is the condition for relying on the figure.' },
    { h2: 'How to read the report' },
    { p: 'Read the limit lines first, then the findings by severity. Each finding comes with its records: supplier names and amounts, or the largest imported items. Start with high, and with suppliers that have no country above all, because classifying them narrows the whole range at once.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open Contacts in Odoo and filter for suppliers whose country field is empty. Export them to Excel and, next to each one, add your total purchases from that supplier this year from the purchase report. Sort in descending order and complete the country for the top ten. For illustration: if those ten account for most of the unclassified spend, half an hour of work will have narrowed the range more than anything else you could do.' },
    { p: 'This report is one of the 22 reports in SEG. It reads Odoo with read-only access, and every finding carries its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-local-content|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'Can I submit the report’s figure as my local content score?', a: 'No. It is an internal estimate from your books, and the report’s first line always says so. The approved score is produced on the LCGPA’s measurement model with an approved audit firm; the report prepares you for that stage.' },
    { q: 'Why does the report give a range instead of one figure?', a: 'Because suppliers with no recorded country are not guessed. The lower bound treats them all as imported and the upper bound as local, and if the gap exceeds 10 percentage points the report states that the figure should not support a government bid until they are classified.' },
    { q: 'Does the report appear for Egyptian companies?', a: 'No. It appears for Saudi companies only, because its subject is tied to a specific Saudi authority. Reports in SEG that depend on one country’s law or authority are limited to that country.' },
    { q: 'Are payroll and training included in the calculation?', a: 'Not from the books. Workforce and capacity building are not held in the general ledger, so the report declares them as manual inputs and removes them from both the numerator and the denominator, instead of counting them as zero.' }
  ],
  imageHook: ['Your local content score', 'Work it out from your books first']
} };
