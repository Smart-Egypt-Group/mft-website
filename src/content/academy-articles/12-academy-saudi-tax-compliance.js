// أكاديمية SEG 12: saudi_tax_compliance. المصدر: catalog.py @649e283f، axes: zatca_einvoicing, saudi_vat_reconciliation, saudi_withholding.
module.exports = { ar: {
  slug: 'academy-saudi-tax-compliance',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-16',
  title: 'تقرير الامتثال الضريبي (السعودية): فاتورة والقيمة المضافة والاستقطاع',
  metaTitle: 'فاتورة والقيمة المضافة والاستقطاع: الامتثال في السعودية',
  dek: 'الفاتورة اترحّلت في {lat}Odoo{/lat}. بس هل المنصة قبلتها؟',
  description: 'تقرير الامتثال الضريبي للسعودية في {lat}SEG{/lat}: الربط بمنصة فاتورة، فواتير من غير {lat}UUID{/lat}، سلسلة الـ{lat}hash{/lat}، نسبة 15%، مطابقة الإقرار، واستقطاع غير المقيمين.',
  keywords: [
    'الربط مع منصة فاتورة في أودو',
    'المرحلة الثانية من الفوترة الإلكترونية',
    'فواتير مرفوضة من زاتكا',
    'مطابقة إقرار القيمة المضافة السعودية',
    'ضريبة الاستقطاع على غير المقيمين',
    'نسبة القيمة المضافة 15%'
  ],
  about: ['هيئة الزكاة والضريبة والجمارك {lat}(ZATCA){/lat}', 'منصة فاتورة', 'ضريبة القيمة المضافة في السعودية', 'ضريبة الاستقطاع', '{lat}Odoo{/lat}'],
  answer: 'تقرير الامتثال الضريبي (السعودية) بيقرا دفاتر المبيعات والفواتير والضرايب في {lat}Odoo{/lat} ويراجع الفوترة الإلكترونية مع {lat}ZATCA{/lat}، ومطابقة إقرار القيمة المضافة بالدفاتر، وضريبة الاستقطاع على غير المقيمين. التقرير ده بيظهر للشركات المسجّلة في السعودية بس.',
  takeaways: [
    'التقرير مقفول على الشركات السعودية، لأن محتواه مربوط بنظام بلد واحد.',
    'دفتر مبيعات مش مربوط بمنصة فاتورة معناه إنه لسه على المرحلة الأولى بس.',
    'أي فجوة في سلسلة الـ{lat}hash{/lat} بتتعلّم بشدّة حرجة.',
    'فاتورة مورد غير مقيم من غير استقطاع مجتمع مراجعة، مش مخالفة مؤكدة.'
  ],
  body: [
    { p: 'الفاتورة اترحّلت في {lat}Odoo{/lat}. بس هل المنصة قبلتها؟' },
    { p: 'في السعودية الفاتورة الإلكترونية مش مجرد شكل: الدفتر لازم يكون مربوط بالمنصة، والفاتورة لازم تتقبل، والسلسلة لازم تكون متصلة. ومعاها إقرار قيمة مضافة واستقطاع شهري. تقرير الامتثال الضريبي (السعودية) في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيظهر للشركات المسجّلة في السعودية بس، لأن التقارير المرتبطة بقانون بلد معيّن مقفولة على البلد ده. ده أهم 6 حاجات بيكشفها.' },
    { h2: '1. دفاتر مبيعات مش مربوطة بالمنصة (حرجة أو عالية)' },
    { p: 'دفتر مبيعات ما عدّاش فحوص الامتثال مع منصة فاتورة، يعني مالوش {lat}CSID{/lat} إنتاجي وشغّال على المرحلة الأولى بس. لو مفيش ولا دفتر مربوط الشدّة حرجة، ولو بعضها بس عالية. السؤال: كل دفاتر المبيعات اتربطت، ولا فيه دفتر فرع اتنسي؟' },
    { h2: '2. فواتير برّه المنظومة (شدّة حرجة)' },
    { p: 'فواتير مرحّلة من غير {lat}UUID{/lat}، وفواتير مالهاش رقم في السلسلة يعني المنصة ما قبلتهاش ولسه معلّقة أو مرفوضة. الفاتورة القياسية محتاجة إجازة قبل ما توصل للمشتري، والمبسّطة محتاجة إبلاغ خلال 24 ساعة. والتقرير بيقولك صراحة إن تأخير إبلاغ المبسّطة مش بيتقاس من البيانات. السؤال: مين بيتابع الفواتير المرفوضة؟' },
    { h2: '3. فجوة في سلسلة الـ{lat}hash{/lat} (شدّة حرجة)' },
    { p: 'جوه كل دفتر، الفواتير متسلسلة برقم. لو فيه رقم ناقص في النص، السلسلة مقطوعة، وده بيتعارض مع سلامتها. السؤال: الفاتورة الناقصة دي اتمسحت، ولا حصل خطأ في الإرسال؟' },
    { h2: '4. نسبة قيمة مضافة غير 15% (شدّة عالية)' },
    { p: 'ضريبة مبيعات نشطة متعرّفة بنسبة غير 15%، والصفر والإعفاء مستثنيين. ولو النسبة 14%، التقرير بيقولك إنها نسبة مصر على كيان سعودي. السؤال: الضريبة دي جت منين، ولسه شغّالة ليه؟' },
    { h2: '5. فرق بين الدفاتر والإقرار (شدّة عالية)' },
    { p: 'التقرير بيحسب ضريبة المخرجات والمدخلات من الدفاتر، وبيقارنها برقم الإقرار المقدّم لهيئة الزكاة والضريبة والجمارك، اللي إنت بتدخّله بإيدك لأنه مش جوه {lat}Odoo{/lat}. أي فرق فوق التقريب بيتعلّم. السؤال: أقدر أفسّر الفرق بند ببند قبل أي فحص؟' },
    { h2: '6. استقطاع غير المقيمين (شدّة عالية)' },
    { p: 'فواتير موردين غير مقيمين من غير أي سطر استقطاع. ودي مجتمع مراجعة مش مخالفة مؤكدة: فيه دخل مصدره برّه المملكة، وفيه اللي بتحكمه اتفاقية. وجنبها فحص تاني: نسبة استقطاع ضمنية برّه جدول النسب النظامية. السؤال: الاستقطاع اتحسب على الوعاء الصح وبالنسبة الصح؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الفاتورة اللي المنصة ما قبلتهاش، أو الدفتر اللي مش مربوط، مشكلة امتثال مفتوحة كل يوم. والفرق بين الإقرار والدفاتر أول حاجة بتتسأل عنها في الفحص.' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'ابدأ بالحرج: الربط والفواتير والسلسلة. كل ملاحظة بتطلع بأسماء الدفاتر وأرقام الفواتير اللي اتقرت. ولو موديول الفوترة السعودي مش متسطّب، التقرير بيقولك كده بدل ما يطلّع نتيجة نضيفة. والمؤشر سؤال يستاهل فحص، مش حكم بمخالفة.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح إعدادات دفاتر المبيعات في {lat}Odoo{/lat} واتأكد إن كل دفتر عدّى فحوص الامتثال مع المنصة. بعدها افتح فواتير الشهر واعمل فلتر على المرحّلة اللي حالتها الإلكترونية مش مقبولة. وآخر خطوة: افتح الضرايب ودوّر على أي ضريبة مبيعات نشطة بنسبة غير 15%. 20 دقيقة كفاية.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-saudi-tax-compliance|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير ده بيظهر لمين؟', a: 'للشركات المسجّلة في السعودية بس، لأن محتواه مربوط بنظام بلد واحد. والتقارير المرتبطة بقانون بلد معيّن مقفولة على البلد ده.' },
    { q: 'يعني إيه دفتر مبيعات مش مربوط بالمنصة؟', a: 'يعني الدفتر ما عدّاش فحوص الامتثال مع منصة فاتورة ومالوش {lat}CSID{/lat} إنتاجي، فهو شغّال على المرحلة الأولى بس. لو مفيش ولا دفتر مربوط الشدّة حرجة، ولو بعضها بس عالية.' },
    { q: 'التقرير بيقيس تأخير إبلاغ الفاتورة المبسّطة؟', a: 'لأ. الفاتورة المبسّطة محتاجة إبلاغ خلال 24 ساعة، بس التقرير بيقولك صراحة إن التأخير ده مش بيتقاس من البيانات المتاحة.' },
    { q: 'فاتورة مورد غير مقيم من غير استقطاع تبقى مخالفة؟', a: 'مش بالضرورة. دي مجتمع مراجعة: فيه دخل مصدره برّه المملكة، وفيه تعاملات بتحكمها اتفاقية ضريبية. والتقرير بيعلّمها عشان تتراجع.' }
  ]
}, en: {
  slug: 'academy-saudi-tax-compliance',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-16',
  title: 'Tax Compliance Report (Saudi Arabia): Fatoora, VAT and Withholding Tax',
  metaTitle: 'ZATCA E-Invoicing, VAT and WHT Checks in Odoo',
  dek: 'The invoice is posted in Odoo. Did the Fatoora platform accept it?',
  description: 'How the SEG Saudi tax compliance report checks Odoo: Fatoora onboarding, invoices without a UUID, hash chain gaps, the 15% rate, VAT return and withholding tax.',
  keywords: [
    'ZATCA e-invoicing compliance Odoo',
    'ZATCA phase 2 integration',
    'Fatoora rejected invoices',
    'Saudi VAT return reconciliation',
    'Saudi withholding tax non-residents',
    'ZATCA invoice hash chain'
  ],
  about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Fatoora e-invoicing platform', 'Value added tax in Saudi Arabia', 'Withholding tax', 'Odoo'],
  answer: 'The Saudi tax compliance report reads sales journals, invoices and taxes in Odoo and reviews three areas: electronic invoicing with ZATCA, reconciliation of the VAT return to the ledger, and withholding tax on payments to non-residents. It appears only for companies registered in Saudi Arabia. Unconnected journals, invoices outside the platform and hash chain gaps are its most serious findings.',
  takeaways: [
    'The report is limited to Saudi companies, because its content is tied to one country’s rules.',
    'A sales journal not onboarded to Fatoora is still operating on Phase 1 only.',
    'Any gap in the invoice hash chain is flagged at critical severity.',
    'A non-resident supplier invoice without withholding tax is a population for review, not a confirmed violation.'
  ],
  body: [
    { p: 'The invoice is posted in Odoo. Did the Fatoora platform accept it?' },
    { p: 'In Saudi Arabia, electronic invoicing is more than a format: each journal must be connected to the platform, each invoice must be accepted, and the chain must be unbroken. On top of that come the VAT return and monthly withholding tax. The Saudi tax compliance report in Standard Enterprise Governance (SEG), from MFT, appears only for companies registered in Saudi Arabia, because reports tied to a specific country’s law are limited to that country. Here are the six things it reveals that matter most.' },
    { h2: 'What does the Saudi tax compliance report flag?' },
    { h3: '1. Sales journals not connected to the platform (critical or high severity)' },
    { p: 'A sales journal that has not passed the compliance checks with the Fatoora platform has no production CSID and is operating on Phase 1 only. If no journal is connected, the severity is critical; if only some are, it is high. The question: have all sales journals been onboarded, or was a branch journal forgotten? The onboarding steps are in [[blog/zatca-phase-two-odoo-checklist/|our ZATCA Phase 2 checklist for Odoo]].' },
    { h3: '2. Invoices outside the system (critical severity)' },
    { p: 'Invoices posted without a UUID, and invoices with no number in the chain, meaning the platform did not accept them and they are still pending or were rejected. A standard tax invoice must be cleared before it reaches the buyer, and a simplified invoice must be reported within 24 hours. The report states plainly that late reporting of simplified invoices cannot be measured from the data. The question: who follows up rejected invoices?' },
    { h3: '3. A gap in the hash chain (critical severity)' },
    { p: 'Within each journal, invoices are chained in sequence. If a number is missing in the middle, the chain is broken, which conflicts with its integrity. The question: was the missing invoice deleted, or did a submission error occur?' },
    { h3: '4. A VAT rate other than 15% (high severity)' },
    { p: 'An active sales tax defined at a rate other than 15%, with zero-rated and exempt taxes excluded. If the rate is 14%, the report points out that this is the Egyptian rate on a Saudi entity. The question: where did this tax come from, and why is it still active?' },
    { h3: '5. A difference between the ledger and the return (high severity)' },
    { p: 'The report calculates output and input tax from the ledger and compares them with the return filed with the Zakat, Tax and Customs Authority, which you enter manually because it is not held in Odoo. Any difference above rounding is flagged. The question: can I explain the difference line by line before any audit?' },
    { h3: '6. Withholding tax on non-residents (high severity)' },
    { p: 'Invoices from non-resident suppliers with no withholding tax line at all. This is a population for review, not a confirmed violation: some income has its source outside the Kingdom, and some is governed by a tax treaty. A second check sits alongside it: an implied withholding rate that falls outside the statutory rate table. The question: was withholding calculated on the right base and at the right rate?' },
    { h2: 'Why does ZATCA e-invoicing and VAT compliance matter?' },
    { p: 'An invoice the platform has not accepted, or a journal that is not connected, is an open compliance problem every day it continues. A difference between the return and the ledger is the first thing raised in an audit, and both feed directly into [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalty exposure]]. Withholding and VAT also sit beside zakat or corporate income tax, which [[blog/zakat-vs-corporate-income-tax-saudi/|follow different rules]].' },
    { h2: 'How to read the report' },
    { p: 'Start with critical: onboarding, invoices and the chain. Each finding shows the journal names and invoice numbers that were read. If the Saudi e-invoicing module is not installed, the report says so instead of showing a clean result. An indicator is a question worth examining, not a finding of a violation.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the sales journal settings in Odoo and confirm that every journal has passed the compliance checks with the platform. Then open this month’s invoices and filter for posted invoices whose electronic status is not accepted. Finally, open the taxes list and look for any active sales tax at a rate other than 15%. Twenty minutes is enough.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-saudi-tax-compliance|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'Which companies see the Saudi tax compliance report?', a: 'Only companies registered in Saudi Arabia, because its content is tied to one country’s rules. Reports linked to a specific country’s law are limited to that country.' },
    { q: 'What does it mean when a sales journal is not connected to Fatoora?', a: 'The journal has not passed the compliance checks with the platform and has no production CSID, so it is operating on Phase 1 only. If no journal is connected the severity is critical, and if only some are it is high.' },
    { q: 'Does the report measure late reporting of simplified invoices?', a: 'No. Simplified invoices must be reported within 24 hours, but the report states explicitly that this delay cannot be measured from the available data.' },
    { q: 'Is a non-resident supplier invoice without withholding tax a violation?', a: 'Not necessarily. It is a population for review: some income has its source outside the Kingdom, and some transactions are governed by a tax treaty. The report flags these invoices so they can be checked.' }
  ],
  imageHook: ['Posted in Odoo', 'But did ZATCA’s Fatoora accept it?']
} };
