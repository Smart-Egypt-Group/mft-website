// أكاديمية SEG 13: tax_file_readiness. المصدر: catalog.py @649e283f، axes: tax_file_readiness.
module.exports = { ar: {
  slug: 'academy-tax-file-readiness',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-17',
  title: 'تقرير جاهزية الملف الضريبي: 5 حاجات تقفلها قبل ما الفحص يبدأ',
  metaTitle: 'جاهزية الملف الضريبي قبل الفحص في أودو',
  dek: 'مأمور الفحص مش هيبدأ من الإقرار، هيبدأ من السيستم اللي طلع منه الإقرار.',
  description: 'تقرير جاهزية الملف الضريبي قبل الفحص بيقرا أودو: رقم تسجيل الشركة، فجوات تسلسل فواتير البيع، المسودات، تواريخ القفل، وأرقام تسجيل العملاء في مصر والسعودية.',
  keywords: [
    'إزاي أجهّز للفحص الضريبي',
    'جاهزية الملف الضريبي',
    'فجوات تسلسل الفواتير في أودو',
    'تاريخ القفل في أودو',
    'الرقم الضريبي للعملاء في أودو',
    'مستندات الفحص الضريبي'
  ],
  about: ['الفحص الضريبي', 'مصلحة الضرائب المصرية', 'هيئة الزكاة والضريبة والجمارك', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير جاهزية الملف الضريبي بيقرا بيانات {lat}Odoo{/lat} اللي أي فحص ضريبي هيبدأ منها: رقم تسجيل الشركة، تسلسل فواتير البيع، المسودات، تواريخ القفل، وأرقام تسجيل العملاء. وهو مشترك بين مصر والسعودية لأنه بيقرا السيستم نفسه مش نص قانون بلد معيّن.',
  takeaways: [
    'شركة من غير رقم تسجيل ضريبي على السيستم هي أعلى ملاحظة في التقرير (حرجة).',
    'رقم فاتورة بيع ناقص من التسلسل من غير أي أثر في السيستم محتاج تفسير موثّق (عالية).',
    'شهر اتقدّم إقراره ولسه مش مقفول في السيستم معناه إن أرقامه ممكن تتعدّل بأثر رجعي.',
    'لو جزء من الفحص ماتعملش، التقرير بيقول كده صراحة بدل ما يطلّعه سليم.'
  ],
  body: [
    { p: 'مأمور الفحص مش هيبدأ من الإقرار، هيبدأ من السيستم اللي طلع منه الإقرار.' },
    { p: 'أغلب الشركات بتجهّز للفحص الضريبي لما الخطاب يوصل. ساعتها بتكتشف إن فيه رقم فاتورة ناقص، ومسودات قاعدة من شهور، وفترات اتقدّم عنها إقرار ولسه مفتوحة للتعديل. تقرير «جاهزية الملف الضريبي قبل الفحص» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} معمول عشان تشوف الحاجات دي قبل ما حد تاني يشوفها. والتقرير ده مشترك بين السوقين: بيظهر للشركات في مصر وفي السعودية، لأنه بيقرا بيانات {lat}Odoo{/lat} نفسها مش مواد قانون بلد معيّن.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. شركة من غير رقم تسجيل ضريبي (شدّة حرجة). التقرير بيقرا بيانات الشركة اللي بتطلع التقرير (وفروعها) ويطلّع أي واحدة مالهاش رقم تسجيل متسجّل على السيستم. بيحصل غالبًا لما التطبيق يتعمل بسرعة والحقل يتساب فاضي لأن الفواتير «شغالة». السؤال: رقم التسجيل اللي على الإقرار هو نفسه اللي في إعدادات الشركة؟' },
    { p: '2. فجوات في تسلسل فواتير البيع (شدّة عالية). التقرير بيرتّب فواتير البيع المرحّلة في الفترة لكل دفتر ولكل بادئة، ويدوّر على أرقام مالهاش وجود في السيستم خالص. الرقم اللي فاتورته ملغاة بيتقال إنه فجوة مفسَّرة تحتفظ بسند إلغائها، والرقم اللي فاتورته لسه مسودة بيتذكر لوحده. اللي بيفضل هو الرقم اللي مالوش أي أثر. السؤال: لو اتسألت عن رقم ناقص، عندي تفسير موثّق ولا هقول «مش عارف»؟' },
    { p: '3. مسودات فواتير جوه الفترة (شدّة متوسطة). فواتير بيع أو شراء تاريخها في الفترة ولسه ماترحّلتش. المسودة مش في الدفاتر ولا في الإقرار، بس موجودة. يعني إما فاتورة حقيقية ناقصة من الإقرار، أو حاجة المفروض تتلغي قبل إقفال الملف. السؤال: كل مسودة هنا، هتترحّل ولا هتتلغي؟' },
    { p: '4. مفيش تاريخ قفل، أو القفل متأخر (شدّة متوسطة). التقرير بيسأل نسختك من {lat}Odoo{/lat} عن حقول القفل الموجودة فيها (بتختلف من إصدار للتاني) بدل ما يفترض. لو مفيش تاريخ قفل، أو آخر قفل قبل نهاية آخر شهر استحق إقراره، بيطلع المؤشر. المنطق: إقرار كل شهر بيتقدّم في الشهر اللي بعده، فالشهر اللي اتقدّم عنه إقرار المفروض يكون مقفول. السؤال: حد يقدر النهاردة يعدّل فاتورة في شهر قدّمت إقراره؟' },
    { p: '5. عملاء مفوتَرين من غير رقم تسجيل (شدّة متوسطة). عملاء ليهم فواتير بيع مرحّلة في الفترة ومالهمش رقم تسجيل ضريبي. التقرير بيستبعد العملاء الأفراد ويقول عددهم، لأن الرقم بيتطلب للعملاء الشركات، والنتيجة بتتقرا حسب نسبة عملاء التجزئة عندك. السؤال: العملاء الشركات اللي بفوترهم، كلهم أرقامهم متسجّلة؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الفحص الضريبي بيتعامل مع السيستم كدليل. رقم فاتورة ناقص من غير تفسير، أو فترة اتقدّم عنها إقرار ولسه بتتعدّل، بيحوّل النقاش من «إقرارك صح؟» لـ«نقدر نثق في دفاترك؟». وده سؤال أصعب بكتير من أي فرق في رقم.' },
    { quote: 'الملف الجاهز مش اللي مفيهوش ملاحظات، ده اللي كل سؤال فيه ليه إجابة بمستند.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها ودليلها: أسماء الشركات، أرقام الفواتير، أسماء العملاء، يعني السجلات اللي اتقرت فعلًا. ابدأ بالحرج (رقم تسجيل الشركة)، وبعده العالي (فجوات التسلسل). ولو جزء من الفحص ماتعملش، زي تسلسل أرقامه الناقصة أكتر من إنها تتتبّع واحد واحد، أو حقول القفل ماتقرتش، التقرير بيقول كده صراحة بدل ما يحسبه «سليم». وأي مؤشر هنا سؤال يستاهل فحص، مش اتهام.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { ul: [
      'افتح بيانات الشركة في الإعدادات واتأكد إن رقم التسجيل الضريبي متسجّل ومطابق للي على الإقرار.',
      'من فواتير العملاء وفواتير الموردين، فلتر على حالة «مسودة» وتاريخ الفترة، وقرّر لكل واحدة: ترحيل ولا إلغاء.',
      'رتّب فواتير البيع المرحّلة بالرقم في كل دفتر، وعدّي بعينك على أي قفزة في الأرقام.',
      'افتح تواريخ القفل في إعدادات المحاسبة، واتأكد إن آخر شهر اتقدّم إقراره مقفول.'
    ] },
    { p: 'دي نص ساعة. واللي هتلاقيه فيها النهاردة أرخص بكتير من اللي هيلاقيه غيرك بعدين.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-tax-file-readiness|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'أبدأ أجهّز للفحص الضريبي إمتى؟', a: 'قبل ما الخطاب يوصل، مش بعده. لو قفلت كل شهر بعد ما تقدّم إقراره، وفسّرت أي رقم فاتورة ناقص أول بأول، الفحص بيبقى مراجعة لملف جاهز مش تدوير على مستندات.' },
    { q: 'رقم فاتورة ناقص من التسلسل يبقى مشكلة دايمًا؟', a: 'لأ، المشكلة الرقم اللي مالوش أي أثر في السيستم. الفاتورة الملغاة فجوة مفسَّرة طالما سند إلغائها موجود، والمسودة بتتذكر لوحدها. اللي محتاج تفسير موثّق هو الرقم اللي محدّش يعرف راح فين.' },
    { q: 'التقرير ده للشركات المصرية بس؟', a: 'لأ، التقرير مشترك بين مصر والسعودية. هو بيقرا بيانات {lat}Odoo{/lat} نفسها (رقم التسجيل، التسلسل، المسودات، تواريخ القفل)، مش مواد قانون بلد معيّن، فبيظهر للشركات في السوقين.' },
    { q: 'لازم كل العملاء يبقى ليهم رقم تسجيل ضريبي؟', a: 'الرقم بيتطلب للعملاء الشركات. التقرير بيستبعد العملاء الأفراد ويقول عددهم، فالنتيجة بتتقرا حسب نسبة عملاء التجزئة عندك.' }
  ]
},
en: {
  slug: 'academy-tax-file-readiness',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-17',
  title: 'Tax file readiness report: 5 things to close before a tax inspection starts',
  metaTitle: 'Tax Inspection Readiness in Odoo: 5 Checks',
  dek: 'A tax inspector does not start from the return. They start from the system that produced it.',
  description: 'The SEG tax file readiness report reads Odoo before an inspection: company tax ID, invoice sequence gaps, drafts, lock dates and customer tax IDs.',
  keywords: [
    'tax inspection readiness',
    'how to prepare for a tax audit',
    'invoice sequence gaps Odoo',
    'Odoo lock date tax return',
    'customer VAT number missing Odoo',
    'tax audit checklist Egypt Saudi Arabia'
  ],
  about: ['Tax inspection (tax audit)', 'Egyptian Tax Authority (ETA)', 'Zakat, Tax and Customs Authority (ZATCA)', 'Odoo', 'Standard Enterprise Governance (SEG)'],
  answer: 'The tax file readiness report reads the Odoo data any tax inspection starts from: the company’s tax registration number, the sequence of posted sales invoices, draft invoices in the period, lock dates, and customer tax IDs. It applies to companies in both Egypt and Saudi Arabia, because it reads the system itself rather than one country’s statute.',
  takeaways: [
    'A company with no tax registration number in the system is the most serious finding in the report (critical).',
    'A sales invoice number missing from the sequence with no trace in the system needs a documented explanation (high).',
    'A month whose return has been filed but which is still open in the system can be changed retroactively.',
    'If part of a check could not run, the report says so explicitly instead of showing it as clean.'
  ],
  body: [
    { p: 'A tax inspector does not start from the return. They start from the system that produced it.' },
    { p: 'Most companies prepare for a tax inspection when the notice arrives. That is when they find a missing invoice number, drafts sitting untouched for months, and periods whose returns were filed but which are still open for editing. The “Tax file readiness before inspection” report in Standard Enterprise Governance (SEG), from MFT, is built so you see these issues before anyone else does. It is shared across both markets: it appears for companies in Egypt and in Saudi Arabia, because it reads the Odoo data itself, not the articles of one country’s law. For the wider preparation, from open years to the reconciliations an inspector asks for, see our guide to [[blog/egypt-tax-inspection-readiness/|tax inspection readiness in Egypt]].' },
    { h2: 'What does the tax file readiness report flag?' },
    { p: '1. A company with no tax registration number (critical). The report reads the details of the reporting company (and its branches) and lists any that has no registration number recorded in the system. This usually happens when an implementation is rushed and the field is left blank because invoicing “works”. The question: is the registration number on the return the same one held in the company settings?' },
    { p: '2. Gaps in the sales invoice sequence (high). The report orders the posted sales invoices in the period by journal and by prefix, and looks for numbers that do not exist in the system at all. A number whose invoice was cancelled is treated as an explained gap that keeps its cancellation record, and a number whose invoice is still a draft is reported separately. What remains is the number with no trace at all. The question: if you were asked about a missing number, do you have a documented explanation, or would the answer be “we don’t know”?' },
    { p: '3. Draft invoices inside the period (medium). Sales or purchase invoices dated in the period that have not been posted. A draft is in neither the books nor the return, but it exists. Either it is a real invoice missing from the return, or it should be cancelled before the file is closed. The question: will each draft here be posted or cancelled?' },
    { p: '4. No lock date, or a late one (medium). The report asks your version of Odoo which lock date fields it actually has (they differ between versions) instead of assuming. If there is no lock date, or the latest lock is earlier than the end of the last month whose return is due, the indicator is raised. The logic: each month’s return is filed in the following month, so a month whose return has been filed should be locked. The question: can anyone today edit an invoice in a month you have already filed?' },
    { p: '5. Invoiced customers with no registration number (medium). Customers with posted sales invoices in the period and no tax registration number. The report excludes individual customers and states how many there are, because the number is required for business customers, so the result should be read against your share of retail customers. The question: do all the business customers you invoice have their numbers recorded?' },
    { h2: 'Why does tax file readiness matter?' },
    { p: 'A tax inspection treats the system as evidence. An unexplained missing invoice number, or a filed period that can still be edited, moves the conversation from “is your return correct?” to “can we rely on your books?”. That is a much harder question than any difference in a figure. In Saudi Arabia, where record-keeping and e-invoicing obligations carry their own penalties, the same logic applies; our article on [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]] covers that side.' },
    { quote: 'A ready file is not one with no findings. It is one where every question has an answer backed by a document.' },
    { h2: 'How to read the report' },
    { p: 'Each finding shows its severity and its evidence: company names, invoice numbers, customer names, meaning the records that were actually read. Start with the critical item (the company registration number), then the high one (sequence gaps). If part of a check could not run, for example a sequence with more missing numbers than can be traced one by one, or lock date fields that could not be read, the report says so explicitly instead of counting it as clean. Any indicator here is a question worth examining, not an accusation.' },
    { h2: 'The practical step (do it today)' },
    { ul: [
      'Open the company details in Settings and confirm the tax registration number is recorded and matches the one on the return.',
      'In customer invoices and vendor bills, filter on Draft status and the period dates, and decide for each one: post or cancel.',
      'Sort posted sales invoices by number in each journal and scan for any jump in the numbering.',
      'Open the lock dates in the Accounting settings and confirm the last month you filed is locked. Our [[blog/month-end-close-checklist-odoo/|month-end close checklist in Odoo]] shows where locking fits in the monthly routine.'
    ] },
    { p: 'That is half an hour. Whatever you find today costs far less than what someone else finds later.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-tax-file-readiness|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'When should a company start preparing for a tax inspection?', a: 'Before the notice arrives, not after. If every month is locked once its return is filed and every missing invoice number is explained as it happens, the inspection becomes a review of a ready file rather than a search for documents.' },
    { q: 'Is a missing invoice number always a problem?', a: 'No. The problem is a number with no trace in the system. A cancelled invoice is an explained gap as long as its cancellation record exists, and a draft is reported separately; only the untraceable number needs a documented explanation.' },
    { q: 'Does the report apply to Egypt or Saudi Arabia?', a: 'Both. It reads the Odoo data itself (registration number, sequences, drafts, lock dates) rather than one country’s law, so it appears for companies in either market.' },
    { q: 'Do all customers need a tax registration number?', a: 'The number is required for business customers. The report excludes individual customers and states how many there are, so the result should be read against your share of retail customers.' }
  ],
  imageHook: ['Tax inspectors skip the return', 'They start with your system']
}
};
