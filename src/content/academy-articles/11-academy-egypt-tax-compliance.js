// أكاديمية SEG 11: egypt_tax_compliance. المصدر: catalog.py @649e283f، axes: tax_eta, einvoice_item_data, vat_reconciliation, wht.
module.exports = { ar: {
  slug: 'academy-egypt-tax-compliance',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-15',
  title: 'تقرير الامتثال الضريبي (مصر): الفاتورة الإلكترونية والقيمة المضافة',
  metaTitle: 'الفاتورة الإلكترونية والقيمة المضافة في مصر: تقرير الامتثال',
  dek: 'الفاتورة اترحّلت في {lat}Odoo{/lat}. بس هل وصلت المنظومة واتقبلت؟',
  description: 'تقرير الامتثال الضريبي لمصر في {lat}SEG{/lat}: الفاتورة الإلكترونية {lat}ETA{/lat}، كود الصنف، نسبة القيمة المضافة، مطابقة الإقرار بالدفاتر، والخصم والإضافة تحت حساب الضريبة.',
  keywords: [
    'الفاتورة الإلكترونية في أودو مصر',
    'فواتير مرفوضة على المنظومة',
    'كود الصنف للفاتورة الإلكترونية',
    'مطابقة إقرار القيمة المضافة بالدفاتر',
    'الخصم والإضافة تحت حساب الضريبة',
    'نسبة القيمة المضافة 14%'
  ],
  about: ['مصلحة الضرائب المصرية {lat}(ETA){/lat}', 'منظومة الفاتورة الإلكترونية', 'ضريبة القيمة المضافة في مصر', 'نظام الخصم والإضافة تحت حساب الضريبة', '{lat}Odoo{/lat}'],
  answer: 'تقرير الامتثال الضريبي (مصر) بيقرا فواتيرك وضرايبك في {lat}Odoo{/lat} ويراجع أربع حاجات: الفاتورة الإلكترونية، وبيانات الأصناف، ومطابقة إقرار القيمة المضافة بالدفاتر، والخصم والإضافة. التقرير ده بيظهر للشركات المسجّلة في مصر بس.',
  takeaways: [
    'التقرير مقفول على الشركات المصرية، لأن محتواه مربوط بالقانون المصري ومنظومة {lat}ETA{/lat}.',
    'الفاتورة المرحّلة من غير توقيع أو من غير إرسال أو من غير قبول بتتعلّم بشدّة حرجة.',
    'مطابقة الإقرار بالدفاتر محتاجة تدخّل رقم الإقرار بإيدك، لأنه مش جوه {lat}Odoo{/lat}.',
    'فواتير الموردين من 300 جنيه من غير سطر خصم وإضافة بتتعلّم للمراجعة.'
  ],
  body: [
    { p: 'الفاتورة اترحّلت في {lat}Odoo{/lat}. بس هل وصلت المنظومة واتقبلت؟' },
    { p: 'الامتثال الضريبي في مصر بقى شغل يومي: كل فاتورة لازم تتوقّع وتتبعت وتتقبل، وكل شهر فيه إقرار قيمة مضافة، وكل فاتورة مورد ممكن يكون عليها خصم وإضافة. تقرير الامتثال الضريبي (مصر) في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيظهر للشركات المسجّلة في مصر بس، لأن التقارير المرتبطة بقانون بلد معيّن مقفولة على البلد ده. ده أهم 6 حاجات بيكشفها.' },
    { h2: '1. الشركة لسه على البيئة التجريبية (شدّة حرجة)' },
    { p: 'لو إعداد الشركة في {lat}Odoo{/lat} لسه على بيئة الـ{lat}Sandbox{/lat} مش بيئة الإنتاج، الفواتير مش نافذة عند المصلحة. السؤال: إحنا اتنقلنا للإنتاج فعلًا، ولا حد نسي الإعداد؟' },
    { h2: '2. فواتير مش موقّعة أو ما اتبعتتش أو ما اتقبلتش (شدّة حرجة)' },
    { p: 'فواتير مرحّلة في الفترة من غير توقيع إلكتروني، أو ما اتبعتتش للبوابة، أو اتبعتت ومالهاش {lat}UUID{/lat} يعني لسه معلّقة أو مرفوضة. وجنبهم مؤشر متوسط: فواتير اتوقّعت بعد أكتر من 72 ساعة من تاريخها. والـ72 ساعة دي حد تسامح في التقرير مش الموعد القانوني، وبيتأكّد بوقت الإرسال في البوابة. السؤال: مين بيتابع الفواتير المرفوضة كل يوم؟' },
    { h2: '3. نسبة قيمة مضافة غير 14% (متوسطة أو عالية)' },
    { p: 'ضريبة مبيعات بنسبة غير 14% اتستخدمت فعلًا في فواتير عملاء مرحّلة. الصفر والإعفاء مستثنيين، والضريبة المعرّفة اللي ما اتستخدمتش مش بتتحسب. ولو النسبة 15%، وهي نسبة السعودية، الشدّة بتبقى عالية. السؤال: النسبة دي اتختارت ليه على الفاتورة دي؟' },
    { h2: '4. أصناف من غير كود صنف (شدّة عالية)' },
    { p: 'أصناف اتفوترت ومالهاش كود صنف للمنظومة ({lat}ETA Item code{/lat}) ولا باركود، فمفيش كود يتبعت والفاتورة بتترفض. ولو للصنف مرجع داخلي، التقرير بيقولك إنه ممكن يتبني عليه الكود. السؤال: مين مسؤول عن بيانات الأصناف قبل ما تتباع؟' },
    { h2: '5. فرق بين الدفاتر والإقرار (شدّة عالية)' },
    { p: 'التقرير بيحسب ضريبة المخرجات والمدخلات من الدفاتر، وبيقارنها برقم الإقرار اللي إنت بتدخّله بإيدك، لأن الإقرار مش جوه {lat}Odoo{/lat}. أي فرق فوق تقريب القرش بيتعلّم، والشدّة العالية بتتظبط على المادية. السؤال: أقدر أفسّر الفرق بند ببند قبل الفحص؟' },
    { h2: '6. فواتير موردين من غير خصم وإضافة (شدّة عالية)' },
    { p: 'فواتير موردين محليين بـ300 جنيه أو أكتر من غير سطر خصم وإضافة. فواتير الموردين المسجّلين في دولة تانية بتتستبعد، وبعض التعاملات معفية بطبيعتها، والحكم النهائي للمراجع. السؤال: الخصم اتعمل برّه السيستم، ولا اتنسي؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الفاتورة اللي ما اتقبلتش في المنظومة بتفضل مشكلة مفتوحة لحد ما تتعالج، والفاتورة على بيئة تجريبية مش نافذة أصلًا. والفرق بين الإقرار والدفاتر أول سؤال في أي فحص ضريبي.' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'ابدأ بالحرج: البيئة والفواتير اللي برّه المنظومة. كل ملاحظة بتطلع بأرقام الفواتير والأصناف اللي اتقرت. ولو موديول الفاتورة الإلكترونية المصري مش متسطّب، التقرير بيقولك كده بدل ما يطلّع نتيجة نضيفة. والمؤشر سؤال يستاهل فحص، مش حكم بمخالفة.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح فواتير العملاء في {lat}Odoo{/lat} للشهر ده، واعمل فلتر على الفواتير المرحّلة اللي حالة الفاتورة الإلكترونية بتاعتها مش «مقبولة». بعدها افتح الضرايب ودوّر على أي ضريبة مبيعات بنسبة غير 14%. في 20 دقيقة هتعرف وضعك.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-egypt-tax-compliance|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير ده بيظهر لمين؟', a: 'للشركات المسجّلة في مصر بس، لأن محتواه مربوط بالقانون المصري ومنظومة {lat}ETA{/lat}. والتقارير المرتبطة بقانون بلد معيّن مقفولة على البلد ده.' },
    { q: 'الـ72 ساعة في التقرير هي الموعد القانوني للتوقيع؟', a: 'لأ. الـ72 ساعة حد تسامح في التقرير، مش الموعد القانوني، والتأكيد بيبقى بوقت الإرسال في البوابة. الفاتورة اللي اتوقّعت بعدها بتطلع بشدّة متوسطة.' },
    { q: 'ليه لازم أدخّل رقم الإقرار بإيدي؟', a: 'لأن إقرار القيمة المضافة مش جوه {lat}Odoo{/lat}. التقرير بيحسب ضريبة المخرجات والمدخلات من الدفاتر، ويقارنها بالرقم اللي إنت بتدخّله، وأي فرق فوق تقريب القرش بيتعلّم.' },
    { q: 'فاتورة مورد من غير خصم وإضافة تبقى مخالفة؟', a: 'مش بالضرورة. فواتير الموردين المسجّلين في دولة تانية بتتستبعد، وبعض التعاملات معفية بطبيعتها. التقرير بيعلّمها للمراجعة، والحكم النهائي للمراجع.' }
  ]
}, en: {
  slug: 'academy-egypt-tax-compliance',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-15',
  title: 'Tax Compliance Report (Egypt): E-Invoicing and VAT',
  metaTitle: 'Egypt E-Invoicing and VAT Compliance Checks in Odoo',
  dek: 'The invoice is posted in Odoo. Did it reach the ETA system, and was it accepted?',
  description: 'How the SEG Egypt tax compliance report checks Odoo: ETA e-invoices, item codes, the 14% VAT rate, VAT return to ledger reconciliation and withholding tax.',
  keywords: [
    'Egypt e-invoicing compliance Odoo',
    'ETA rejected invoices',
    'ETA item code in Odoo',
    'Egypt VAT return reconciliation',
    'Egypt withholding tax on supplier invoices',
    'Egypt tax compliance checklist'
  ],
  about: ['Egyptian Tax Authority (ETA)', 'Egyptian e-invoicing system', 'Value added tax in Egypt', 'Withholding tax (discount and addition system)', 'Odoo'],
  answer: 'The Egypt tax compliance report reads your invoices and taxes in Odoo and reviews four areas: electronic invoicing with the Egyptian Tax Authority, product data, reconciliation of the VAT return to the ledger, and withholding tax on supplier invoices. It appears only for companies registered in Egypt, because its content is tied to Egyptian law and the ETA system.',
  takeaways: [
    'The report is limited to Egyptian companies, because its content is tied to Egyptian law and the ETA system.',
    'A posted invoice that is unsigned, unsent or not accepted is flagged at critical severity.',
    'Reconciling the return to the ledger requires you to enter the return figure manually, because it is not in Odoo.',
    'Supplier invoices of EGP 300 or more with no withholding tax line are flagged for review.'
  ],
  body: [
    { p: 'The invoice is posted in Odoo. Did it reach the ETA system, and was it accepted?' },
    { p: 'Tax compliance in Egypt is now daily work: every invoice must be signed, submitted and accepted, there is a VAT return every month, and any supplier invoice may be subject to withholding tax. The Egypt tax compliance report in Standard Enterprise Governance (SEG), from MFT, appears only for companies registered in Egypt, because reports tied to a specific country’s law are limited to that country. Here are the six things it reveals that matter most.' },
    { h2: 'What does the Egypt tax compliance report flag?' },
    { h3: '1. The company is still on the test environment (critical severity)' },
    { p: 'If the company’s configuration in Odoo is still pointing at the ETA sandbox rather than the production environment, its invoices have no effect with the tax authority. The question: have we actually moved to production, or did someone forget the setting?' },
    { h3: '2. Invoices unsigned, unsent or not accepted (critical severity)' },
    { p: 'Invoices posted in the period without an electronic signature, never submitted to the portal, or submitted but with no UUID, meaning they are still pending or were rejected. Alongside them sits a medium indicator: invoices signed more than 72 hours after their date. Those 72 hours are a tolerance set in the report, not the legal deadline, and are confirmed against the submission time on the portal. The question: who follows up rejected invoices every day? Common causes are covered in [[blog/egypt-eta-einvoicing-odoo-mistakes/|the most frequent ETA e-invoicing mistakes in Odoo]].' },
    { h3: '3. A VAT rate other than 14% (medium or high severity)' },
    { p: 'A sales tax at a rate other than 14% that was actually used on posted customer invoices. Zero-rated and exempt taxes are excluded, and a tax that is defined but never used does not count. If the rate is 15%, which is the Saudi rate, the severity is high. The question: why was this rate selected on this invoice?' },
    { h3: '4. Products without an item code (high severity)' },
    { p: 'Products that were invoiced with no ETA item code and no barcode, so there is no code to submit and the invoice is rejected. If the product has an internal reference, the report notes that the code could be built from it. The question: who is responsible for product data before a product is sold?' },
    { h3: '5. A difference between the ledger and the return (high severity)' },
    { p: 'The report calculates output and input tax from the ledger and compares them with the return figure that you enter manually, because the return is not held in Odoo. Any difference above rounding to the piastre is flagged, and the high severity is calibrated to materiality. The question: can I explain the difference line by line before an inspection? The full method is in [[blog/egypt-vat-return-odoo/|how to prepare the Egypt VAT return from Odoo]].' },
    { h3: '6. Supplier invoices without withholding tax (high severity)' },
    { p: 'Local supplier invoices of EGP 300 or more with no withholding tax line under the discount and addition system. Invoices from suppliers registered in another country are excluded, some transactions are exempt by nature, and the final judgement rests with the reviewer. The question: was the deduction made outside the system, or was it forgotten?' },
    { h2: 'Why does e-invoicing and VAT compliance matter?' },
    { p: 'An invoice the system has not accepted remains an open problem until it is resolved, and an invoice issued on a test environment has no effect at all. A difference between the return and the ledger is the first question in any tax inspection, which is why [[blog/egypt-tax-inspection-readiness/|inspection readiness]] starts with this reconciliation.' },
    { h2: 'How to read the report' },
    { p: 'Start with critical: the environment and invoices outside the system. Each finding shows the invoice and product numbers that were read. If the Egyptian e-invoicing module is not installed, the report says so instead of showing a clean result. An indicator is a question worth examining, not a finding of a violation.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open this month’s customer invoices in Odoo and filter for posted invoices whose electronic invoice status is not accepted. Then open the taxes list and look for any sales tax with a rate other than 14%. In 20 minutes you will know where you stand.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-egypt-tax-compliance|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'Which companies see the Egypt tax compliance report?', a: 'Only companies registered in Egypt, because its content is tied to Egyptian law and the ETA system. Reports linked to a specific country’s law are limited to that country.' },
    { q: 'Is the 72 hour signing window the legal deadline?', a: 'No. The 72 hours are a tolerance set in the report, not the legal deadline, and they are confirmed against the submission time on the portal. Invoices signed after that window are flagged at medium severity.' },
    { q: 'Why do I have to enter the VAT return figure manually?', a: 'Because the VAT return is not held in Odoo. The report calculates output and input tax from the ledger and compares them with the figure you enter, flagging any difference above rounding.' },
    { q: 'Is a supplier invoice without withholding tax always a violation?', a: 'Not necessarily. Invoices from suppliers registered in another country are excluded, and some transactions are exempt by nature. The report flags them for review, and the final judgement rests with the reviewer.' }
  ],
  imageHook: ['Posted in Odoo', 'But did the ETA system accept it?']
} };
