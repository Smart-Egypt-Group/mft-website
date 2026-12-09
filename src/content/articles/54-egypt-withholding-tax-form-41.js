// 54. Egypt withholding tax (form 41): rates by transaction type, quarterly deadlines, why a quarter fails to close, Odoo setup
module.exports = {
  en: {
    slug: 'egypt-withholding-tax-form-41',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a tabbed inspection file beside three reconciled columns, with the matched reconciliation row highlighted in cyan.' },
    date: '2026-04-10',
    updated: '2026-12-08',
    title: 'Withholding tax in Egypt: filing form 41 each quarter without a rejected close',
    metaTitle: 'Egypt Withholding Tax Form 41: Rates and Deadlines',
    dek: 'Form 41 is small, quarterly and easy to get wrong. Here are the withholding rates by transaction type under the decree in force, the quarterly deadlines, the reconciliation failures that stop a quarter from closing cleanly, and how to set it up in Odoo.',
    description: 'Egypt withholding tax (form 41): rates by transaction type, quarterly deadlines, why a quarter fails to close on the ETA portal, and Odoo setup.',
    keywords: [
      'Egypt withholding tax form 41',
      'نموذج 41 خصم وتحصيل',
      'withholding tax rates Egypt 1% 3% 5%',
      'form 41 deadline Egypt',
      'Egypt withholding tax Odoo',
      'Income Tax Law article 59 withholding'
    ],
    about: ['Egyptian Tax Authority (ETA)', 'Income Tax Law No. 91 of 2005 (article 59)', 'Minister of Finance Decree No. 405 of 2018', 'Withholding and collection under account of tax (form 41)', 'Odoo Accounting'],
    answer: 'Under article 59 of the Income Tax Law and Minister of Finance Decree No. 405 of 2018, Egyptian payers withhold 1% on contracting, supplies and purchases, 3% on services and 5% on commissions and brokerage, on payments above EGP 300 to private-sector suppliers. The amounts are reported and paid on form 41 each quarter, by the end of April, July, October and January.',
    takeaways: [
      'Decree No. 405 of 2018, issued under article 59, sets 1% for contracting, transport, supplies and purchases, 3% for services and 5% for commission agency and brokerage, as reported by Egyptian press and PwC.',
      'The withholding applies to payments above EGP 300 to private-sector persons, with exclusions such as insurance premiums and suppliers under the advance payments system.',
      'The ETA announces form 41 together with the quarterly payroll return: by the end of April, July, October and January for the four quarters.',
      'Most failed quarters are reconciliation problems: a supplier tax number that does not match, a payment not linked to the form, or a ledger that disagrees with what was filed.',
      'In Odoo, withholding is configured as a negative tax per transaction type, and the vendor master must hold a valid tax registration number for every supplier.'
    ],
    body: [
      { p: 'Withholding under account of tax, known in Egypt as الخصم والتحصيل تحت حساب الضريبة, is one of the least glamorous filings a finance team makes, and one of the easiest to get wrong. The amounts are small, the form is quarterly, and the work is usually left to the last week. This guide sets out the rates by transaction type under the decree in force, the quarterly deadlines, the reconciliation failures that stop a quarter from closing cleanly, and how to set the process up in Odoo, as of 8 December 2026.' },
      { p: 'Withholding tax in Egypt is an advance payment of the supplier’s income tax: the payer deducts a percentage from the amount it pays, remits it to the Egyptian Tax Authority (ETA) and reports it on form 41, and the supplier later credits it against its own annual tax. It is not an extra cost to the payer, but a payer that fails to withhold can be held liable for the amount.' },
      { h2: 'What are the withholding tax rates in Egypt by transaction type?' },
      { p: 'The rates are set by the Minister of Finance under article 59 of the Income Tax Law No. 91 of 2005. The decree in force, as reported by Egyptian press when it was issued and still cited by PwC’s country summary, is Decree No. 405 of 2018. We could not retrieve the decree from the Official Gazette for this article, so confirm on the ETA portal that it has not been replaced before you rely on the table.' },
      { table: {
        caption: 'Withholding rates under Decree No. 405 of 2018, as reported (confirm the decree in force; as of 8 December 2026)',
        head: ['Transaction type', 'Rate', 'Notes'],
        rows: [
          ['Contracting, transport, supplies and purchases', '1%', 'The largest group by volume for most companies'],
          ['Services', '3%', 'Covers most service fees paid to companies'],
          ['Commission agency and brokerage', '5%', 'Also applies to discounts, grants and commissions granted by tobacco, fertiliser and cement companies'],
          ['Discounts, grants and commissions granted by petroleum and telecom companies and similar payers', '2%', 'A specific category in the decree; check whether your company is in it'],
          ['Payments of EGP 300 or less', 'No withholding', 'Article 59 applies to amounts above EGP 300']
        ]
      } },
      { p: 'Article 59 also excludes some payments, including insurance premiums paid to insurers, and suppliers who are under the advance payments system are not subject to withholding. Practitioner guides compute the withholding on the net amount before VAT; confirm the base your adviser uses and apply it consistently, because a base difference shows up as a mismatch at the supplier’s end.' },
      { p: 'Professional fees paid to individuals, payments to non-residents and salaries follow different rules and different forms. Keep them out of the form 41 process, and keep payroll on its own quarterly return.' },
      { h2: 'When is form 41 due?' },
      { p: 'Form 41 is a quarterly filing. The ETA announces it together with the quarterly payroll return, and its announcements state that the end of April is the deadline for the first quarter. The same rhythm gives the end of July, October and January for the second, third and fourth quarters. Practitioner guides tie this to the executive regulations of the Income Tax Law; treat the ETA’s announcement for each quarter as the final word, because deadlines can be extended or moved when the last day falls on a holiday.' },
      { table: {
        caption: 'Form 41 calendar for a calendar-year company (confirm each quarter’s ETA announcement)',
        head: ['Quarter', 'Period covered', 'File and pay by', 'Internal cut-off we recommend'],
        rows: [
          ['Q1', 'January to March', 'End of April', 'Reconciliation signed off by 15 April'],
          ['Q2', 'April to June', 'End of July', 'Reconciliation signed off by 15 July'],
          ['Q3', 'July to September', 'End of October', 'Reconciliation signed off by 15 October'],
          ['Q4', 'October to December', 'End of January', 'Reconciliation signed off by 15 January, before year-end close work peaks']
        ]
      } },
      { p: 'The internal cut-offs are our recommendation, not a legal requirement. They leave two weeks for the problems described below, which is usually enough.' },
      { h2: 'Why does a quarter fail to close on the ETA portal?' },
      { p: 'Finance teams often describe a rejected or blocked period close on the portal. The ETA does not publish a list of rejection reasons that we could verify, so the list below is not the ETA’s list: it is the checklist we use when a form 41 quarter will not close, ordered by how often each cause turns out to be the problem.' },
      { ol: [
        'Supplier tax registration number missing or wrong: the line cannot be matched to a registered taxpayer. Fix the vendor master, not the form.',
        'Withheld amounts not paid, or paid without the right reference: the filing and the payment do not meet. Pay against the form and keep the payment evidence with it.',
        'Rate applied to the wrong transaction type: a service coded as a supply (1% instead of 3%), or a commission coded as a service. The supplier sees a different figure from yours.',
        'Withholding taken on the gross amount including VAT in some lines and on the net in others.',
        'Withholding recorded on invoices in one quarter but paid in another, so the form and the ledger cover different periods.',
        'Lines for suppliers under the advance payments system, or for payments below EGP 300, that should not be on the form at all.',
        'Credit notes and cancelled invoices: withholding was taken on an invoice that was later reduced, and nobody adjusted the next form.',
        'A previous quarter still open or amended, which affects the following one.'
      ] },
      { p: 'Every cause on this list is a data or reconciliation problem, and every one can be found before filing with a single reconciliation: the withholding payable account in the general ledger, by supplier and by rate, against the draft form 41 lines and the payments made. If the three agree, the quarter usually closes.' },
      { h2: 'What about withholding that customers deduct from you?' },
      { p: 'Form 41 has a mirror image. When your customers pay you, they withhold from you and report it on their own form 41. Those amounts are a credit against your annual corporate tax, but only if the customers reported them correctly under your tax number. Reconcile the withholding receivable account against what customers filed every quarter, not once a year when the corporate return is due; a customer that withheld and did not file is a problem that is far easier to fix in the same quarter. The annual reconciliation is part of the book-to-tax work covered in our [[blog/egypt-tax-inspection-readiness/|tax inspection readiness guide]].' },
      { h2: 'How do you set up Egypt withholding tax in Odoo?' },
      { p: 'Odoo’s documentation models withholding as a negative tax: a tax with a negative amount that reduces the payable to the supplier and credits a withholding payable account. The Egyptian fiscal localization provides the chart of accounts and VAT taxes; the withholding taxes are usually added or adjusted during implementation. A clean setup looks like this.' },
      { ol: [
        'Create one negative tax per rate and transaction type: supplies and contracting 1%, services 3%, commissions and brokerage 5%, and the 2% category if it applies to you. Name them so the transaction type is obvious on the bill.',
        'Point each tax to a withholding payable account, separated by rate if your chart of accounts allows, so the ledger reconciles to the form line by line.',
        'Set the default purchase taxes on products and expense categories, so the rate follows the nature of the purchase rather than the clerk’s choice.',
        'Hold a valid tax registration number on every supplier, and flag suppliers under the advance payments system so no withholding is applied to them.',
        'Decide whether withholding is recognised on the bill or on payment, and apply it the same way every time; mixing the two is the main source of period mismatches.',
        'Build a quarterly report from the withholding accounts grouped by supplier tax number and rate, and use it as the source for the form 41 upload.',
        'Lock the period in Odoo once the form is filed, so a late edit does not silently change what was reported.'
      ] },
      { p: 'The same discipline applies to the monthly VAT return, which shares the vendor master and the purchase coding; see [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]] and the related [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes in Odoo]], because a supplier whose e-invoice data is wrong is usually wrong on form 41 too.' },
      { quote: 'Form 41 rarely fails because of the rate. It fails because the supplier, the payment and the ledger do not describe the same transaction.' },
      { h2: 'What is a form 41 quarterly checklist?' },
      { ul: [
        'Vendor master reviewed: tax number present and valid for every supplier paid in the quarter.',
        'Purchases above EGP 300 reviewed for missing withholding.',
        'Rate by transaction type checked on a sample of bills, especially services coded as supplies.',
        'Withholding payable account reconciled to the draft form, by supplier and rate.',
        'Payment made against the form, with evidence filed with the return.',
        'Credit notes and cancelled bills reflected in the quarter they affect.',
        'Withholding receivable from customers reconciled to what customers filed.',
        'Period locked after filing, and the filed form archived with its reconciliation.'
      ] },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] sets up the Odoo configuration and runs the quarterly reconciliation with your finance team; the filing itself remains the company’s obligation. Wider changes to the Egyptian system are summarised in [[blog/egypt-new-tax-laws-2025-2026/|new tax laws in Egypt]].' },
      { p: 'This article is general information as of 8 December 2026, not tax advice for a specific case. Rates and deadlines are set by law and ministerial decree and can change; confirm them on the ETA portal or with your adviser.' }
    ],
    faq: [
      { q: 'Is form 41 monthly or quarterly?', a: 'Quarterly. The ETA announces form 41 together with the quarterly payroll return, with deadlines at the end of April, July, October and January. Some guides describe monthly remittance; follow the ETA’s announcement for each quarter.' },
      { q: 'Do I withhold on the amount including VAT?', a: 'Practitioner guides compute withholding on the net amount before VAT. Confirm the base with your adviser and apply it consistently across all suppliers, because mixing gross and net is a common cause of mismatches.' },
      { q: 'What happens if we forget to withhold?', a: 'The payer can be held liable for the amount it should have withheld, in addition to late payment charges. Correct it in the next filing with your adviser rather than waiting for an inspection to find it.' },
      { q: 'Are payments of EGP 300 or less subject to withholding?', a: 'No. Article 59 applies to payments above EGP 300. Keep the threshold in your Odoo rule so small payments are not picked up by mistake.' },
      { q: 'Does Odoo file form 41 for us?', a: 'No. Odoo records the withholding and produces the data; the form is filed on the ETA portal by the company. A good setup makes that filing a reconciliation exercise rather than a reconstruction.' }
    ],
    sources: [
      { label: 'Egyptian Tax Authority, news: quarterly payroll return and form 41 withholding and collection', url: 'https://www.eta.gov.eg/ar/news/aqrar-drybt-almrtbat-alrb-snwy-wnmwdhj-41-khsm-wthsyl' },
      { label: 'Income Tax Law promulgated by Law No. 91 of 2005 (English text, article 59)', url: 'https://a-tla.org/sites/default/files/2026-04/Egypt%20-%20Law%20No.%2091-2005%20Income%20Tax%20Law%20ENGLISH.pdf' },
      { label: 'Youm7, text of the Minister of Finance decree on withholding under account of commercial and industrial profits tax (4 October 2018)', url: 'https://www.youm7.com/story/2018/10/4/%D9%86%D9%86%D8%B4%D8%B1-%D9%86%D8%B5-%D9%82%D8%B1%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9-%D8%A8%D8%B4%D8%A3%D9%86-%D8%A7%D9%84%D8%AE%D8%B5%D9%85-%D8%AA%D8%AD%D8%AA-%D8%AD%D8%B3%D8%A7%D8%A8-%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%A7%D8%AD/3976074' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: withholding taxes', url: 'https://taxsummaries.pwc.com/egypt/corporate/withholding-taxes' },
      { label: 'Odoo documentation, Withholding taxes', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/taxes/retention.html' },
      { label: 'Odoo documentation, Egypt fiscal localization', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' }
    ]
  },
  ar: {
    slug: 'egypt-withholding-tax-form-41',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ملف فحص بفواصل مبوبة بجانب ثلاثة أعمدة متطابقة، مع صف المطابقة المتطابق مميزًا باللون السماوي.' },
    date: '2026-04-10',
    updated: '2026-12-08',
    title: 'الخصم والتحصيل تحت حساب الضريبة في مصر: نموذج {lat}41{/lat} كل ربع سنة دون رفض غلق الفترة',
    metaTitle: 'نموذج {lat}41{/lat} خصم وتحصيل: النسب والمواعيد',
    dek: 'نموذج {lat}41{/lat} صغير وربع سنوي، والخطأ فيه سهل. نعرض هنا نسب الخصم حسب نوع التعامل وفق القرار الساري، والمواعيد الربع سنوية، وأخطاء المطابقة التي تمنع إغلاق الفترة، وطريقة الإعداد على {lat}Odoo{/lat}.',
    description: 'الخصم والتحصيل تحت حساب الضريبة في مصر: نسب نموذج {lat}41{/lat} حسب نوع التعامل، والمواعيد الربع سنوية، وأسباب تعثر غلق الفترة على بوابة المصلحة، والإعداد على {lat}Odoo{/lat}.',
    keywords: [
      'نموذج 41 خصم وتحصيل',
      'نسب الخصم تحت حساب الضريبة',
      'ميعاد تقديم نموذج 41',
      'رفض غلق الفترة الضريبية',
      'الخصم والتحصيل على Odoo',
      'المادة 59 من قانون الضريبة على الدخل'
    ],
    about: ['مصلحة الضرائب المصرية', 'قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat} (المادة {lat}59{/lat})', 'قرار وزير المالية رقم {lat}405{/lat} لسنة {lat}2018{/lat}', 'الخصم والتحصيل تحت حساب الضريبة (نموذج {lat}41{/lat})', '{lat}Odoo{/lat} للمحاسبة'],
    answer: 'وفق المادة {lat}59{/lat} من قانون الضريبة على الدخل وقرار وزير المالية رقم {lat}405{/lat} لسنة {lat}2018{/lat}، تخصم الجهات الملزمة {lat}1%{/lat} على المقاولات والتوريدات والمشتريات، و{lat}3%{/lat} على الخدمات، و{lat}5%{/lat} على العمولة والسمسرة، من المبالغ التي تزيد على {lat}300{/lat} جنيه المدفوعة لأشخاص القطاع الخاص. وتُبلَّغ المبالغ وتُسدَّد على نموذج {lat}41{/lat} كل ربع سنة، بنهاية أبريل ويوليو وأكتوبر ويناير.',
    takeaways: [
      'حدد القرار رقم {lat}405{/lat} لسنة {lat}2018{/lat}، الصادر استنادًا إلى المادة {lat}59{/lat}، نسبة {lat}1%{/lat} للمقاولات والنقل والتوريدات والمشتريات، و{lat}3%{/lat} للخدمات، و{lat}5%{/lat} للوكالة بالعمولة والسمسرة، وفق ما نشرته الصحافة المصرية وملخص {lat}PwC{/lat}.',
      'يسري الخصم على المبالغ التي تزيد على {lat}300{/lat} جنيه المدفوعة لأشخاص القطاع الخاص، مع استثناءات مثل أقساط التأمين والموردين الخاضعين لنظام الدفعات المقدمة.',
      'تعلن المصلحة عن نموذج {lat}41{/lat} مع إقرار المرتبات الربع سنوي: بنهاية أبريل ويوليو وأكتوبر ويناير عن الأرباع الأربعة.',
      'معظم الفترات المتعثرة مشكلات مطابقة: رقم تسجيل ضريبي للمورد لا يتطابق، أو سداد غير مربوط بالنموذج، أو دفتر يختلف عما قُدِّم.',
      'يُعَدّ الخصم على {lat}Odoo{/lat} ضريبةً سالبة لكل نوع تعامل، ويجب أن يحمل ملف كل مورد رقم تسجيل ضريبي صحيحًا.'
    ],
    body: [
      { p: 'الخصم والتحصيل تحت حساب الضريبة من أقل الالتزامات جاذبية في عمل الإدارة المالية، ومن أسهلها خطأً. فالمبالغ صغيرة، والنموذج ربع سنوي، والعمل يُترك عادةً للأسبوع الأخير. يعرض هذا الدليل نسب الخصم حسب نوع التعامل وفق القرار الساري، والمواعيد الربع سنوية، وأخطاء المطابقة التي تمنع إغلاق الفترة بسلاسة، وطريقة إعداد العملية على {lat}Odoo{/lat}، وذلك حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'الخصم تحت حساب الضريبة دفعة مقدمة من ضريبة دخل المورد: تخصم الجهة الدافعة نسبة من المبلغ الذي تسدده، وتوردها إلى مصلحة الضرائب المصرية وتبلغ عنها على نموذج {lat}41{/lat}، ثم يخصمها المورد لاحقًا من ضريبته السنوية. فهي ليست تكلفة إضافية على الدافع، لكن الجهة التي لا تخصم قد تُسأل عن المبلغ.' },
      { h2: 'ما نسب الخصم تحت حساب الضريبة في مصر حسب نوع التعامل؟' },
      { p: 'يحدد وزير المالية النسب استنادًا إلى المادة {lat}59{/lat} من قانون الضريبة على الدخل رقم {lat}91{/lat} لسنة {lat}2005{/lat}. والقرار الساري، كما نشرته الصحافة المصرية عند صدوره وكما يذكره ملخص {lat}PwC{/lat} للدولة حتى الآن، هو القرار رقم {lat}405{/lat} لسنة {lat}2018{/lat}. ولم نتمكن من الاطلاع على نص القرار في الجريدة الرسمية عند إعداد هذا المقال، فتأكد من بوابة المصلحة أنه لم يُستبدل قبل الاعتماد على الجدول.' },
      { table: {
        caption: 'نسب الخصم وفق القرار رقم {lat}405{/lat} لسنة {lat}2018{/lat} كما نُشرت (تأكد من القرار الساري؛ حتى {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['نوع التعامل', 'النسبة', 'ملاحظات'],
        rows: [
          ['المقاولات والنقل والتوريدات والمشتريات', '{lat}1%{/lat}', 'المجموعة الأكبر حجمًا لدى معظم الشركات'],
          ['الخدمات', '{lat}3%{/lat}', 'تشمل معظم أتعاب الخدمات المدفوعة للشركات'],
          ['الوكالة بالعمولة والسمسرة', '{lat}5%{/lat}', 'وتسري كذلك على الخصومات والمنح والعمولات التي تمنحها شركات الدخان والأسمدة والأسمنت'],
          ['الخصومات والمنح والعمولات التي تمنحها شركات البترول والاتصالات وما يماثلها', '{lat}2%{/lat}', 'فئة خاصة في القرار؛ تحقق هل تنطبق على شركتك'],
          ['المدفوعات التي لا تزيد على {lat}300{/lat} جنيه', 'لا خصم', 'تسري المادة {lat}59{/lat} على ما يزيد على {lat}300{/lat} جنيه']
        ]
      } },
      { p: 'وتستثني المادة {lat}59{/lat} بعض المدفوعات، منها أقساط التأمين المدفوعة لشركات التأمين، كما لا يخضع للخصم الموردون الداخلون في نظام الدفعات المقدمة. وتحسب أدلة الممارسين الخصم على صافي المبلغ قبل ضريبة القيمة المضافة؛ فتأكد من الوعاء الذي يعتمده مستشارك وطبّقه بثبات، لأن اختلاف الوعاء يظهر فرقًا عند المورد.' },
      { p: 'أما أتعاب المهن الحرة المدفوعة للأفراد، والمدفوعات لغير المقيمين، والمرتبات، فلها قواعد ونماذج مختلفة. أبقها خارج عملية نموذج {lat}41{/lat}، وأبقِ المرتبات على إقرارها الربع سنوي المستقل.' },
      { h2: 'متى يُقدَّم نموذج {lat}41{/lat}؟' },
      { p: 'نموذج {lat}41{/lat} التزام ربع سنوي. تعلن عنه المصلحة مع إقرار المرتبات الربع سنوي، وتنص إعلاناتها على أن نهاية أبريل هي الأجل المحدد للربع الأول. وبالإيقاع نفسه تكون نهاية يوليو وأكتوبر ويناير للأرباع الثاني والثالث والرابع. وتربط أدلة الممارسين ذلك باللائحة التنفيذية لقانون الضريبة على الدخل؛ واعتبر إعلان المصلحة عن كل ربع هو الفيصل، لأن المواعيد قد تُمد أو تتغير إذا وافق آخر يوم عطلة رسمية.' },
      { table: {
        caption: 'تقويم نموذج {lat}41{/lat} لشركة سنتها المالية تقويمية (تأكد من إعلان المصلحة عن كل ربع)',
        head: ['الربع', 'الفترة', 'التقديم والسداد بحد أقصى', 'الموعد الداخلي الذي نوصي به'],
        rows: [
          ['الأول', 'يناير إلى مارس', 'نهاية أبريل', 'اعتماد المطابقة بحلول {lat}15{/lat} أبريل'],
          ['الثاني', 'أبريل إلى يونيو', 'نهاية يوليو', 'اعتماد المطابقة بحلول {lat}15{/lat} يوليو'],
          ['الثالث', 'يوليو إلى سبتمبر', 'نهاية أكتوبر', 'اعتماد المطابقة بحلول {lat}15{/lat} أكتوبر'],
          ['الرابع', 'أكتوبر إلى ديسمبر', 'نهاية يناير', 'اعتماد المطابقة بحلول {lat}15{/lat} يناير، قبل ذروة أعمال الإقفال السنوي']
        ]
      } },
      { p: 'المواعيد الداخلية توصية منا لا التزام قانوني، وهي تترك أسبوعين لمعالجة المشكلات الموضحة أدناه، وهذا يكفي غالبًا.' },
      { h2: 'لماذا يتعثر غلق الفترة على بوابة المصلحة؟' },
      { p: 'كثيرًا ما تشكو الإدارات المالية من رفض غلق الفترة أو تعثره على البوابة. ولا تنشر المصلحة قائمة بأسباب الرفض أمكننا التحقق منها، لذلك فالقائمة التالية ليست قائمة المصلحة، بل هي قائمة الفحص التي نستخدمها عندما يتعثر ربع نموذج {lat}41{/lat}، مرتبة حسب تكرار كل سبب في التجربة العملية.' },
      { ol: [
        'رقم التسجيل الضريبي للمورد ناقص أو خاطئ: فلا يمكن ربط السطر بممول مسجل. أصلح ملف المورد، لا النموذج.',
        'مبالغ الخصم لم تُسدَّد، أو سُددت دون المرجع الصحيح: فلا يلتقي الإقرار بالسداد. سدد على النموذج واحفظ إثبات السداد معه.',
        'نسبة مطبقة على نوع تعامل خاطئ: خدمة مسجلة كتوريد ({lat}1%{/lat} بدلًا من {lat}3%{/lat})، أو عمولة مسجلة كخدمة، فيرى المورد رقمًا مختلفًا عن رقمك.',
        'خصم محسوب على الإجمالي شاملًا القيمة المضافة في بعض السطور، وعلى الصافي في سطور أخرى.',
        'خصم مسجل على فواتير في ربع ومسدد في ربع آخر، فيغطي النموذج والدفتر فترتين مختلفتين.',
        'سطور لموردين داخلين في نظام الدفعات المقدمة، أو لمدفوعات لا تزيد على {lat}300{/lat} جنيه، لا مكان لها في النموذج أصلًا.',
        'إشعارات دائنة وفواتير ملغاة: خُصم على فاتورة خُفضت لاحقًا، ولم يعدّل أحد النموذج التالي.',
        'ربع سابق ما زال مفتوحًا أو معدّلًا، فيؤثر في الربع الذي يليه.'
      ] },
      { p: 'كل سبب في هذه القائمة مشكلة بيانات أو مطابقة، ويمكن اكتشافها جميعًا قبل التقديم بمطابقة واحدة: حساب الخصم المستحق في الدفتر العام، حسب المورد والنسبة، مقابل سطور مسودة نموذج {lat}41{/lat} والمبالغ المسددة. فإذا اتفقت الثلاثة، أُغلق الربع عادةً.' },
      { h2: 'وماذا عن الخصم الذي يخصمه العملاء منك؟' },
      { p: 'لنموذج {lat}41{/lat} صورة مقابلة. فعندما يسدد لك عملاؤك، يخصمون منك ويبلغون عن ذلك على نموذج {lat}41{/lat} الخاص بهم. وهذه المبالغ رصيد دائن يُخصم من ضريبة أرباحك السنوية، بشرط أن يكون العملاء قد أبلغوا عنها صحيحًا على رقمك الضريبي. طابق حساب الخصم المدين مع ما قدمه العملاء كل ربع، لا مرة واحدة عند حلول الإقرار السنوي؛ فالعميل الذي خصم ولم يقدم النموذج مشكلة يسهل حلها في الربع نفسه أكثر بكثير. والمطابقة السنوية جزء من التسويات الضريبية التي يتناولها [[blog/egypt-tax-inspection-readiness/|دليل الاستعداد للفحص الضريبي]].' },
      { h2: 'كيف تُعِدّ الخصم والتحصيل على {lat}Odoo{/lat}؟' },
      { p: 'تصف وثائق {lat}Odoo{/lat} الخصم بأنه ضريبة سالبة: ضريبة بمبلغ سالب تخفض المستحق للمورد وتجعل الدائن حساب خصم مستحق. وتوفر حزمة التوطين المصرية دليل الحسابات وضرائب القيمة المضافة، أما ضرائب الخصم فتُضاف أو تُضبط عادةً أثناء التنفيذ. والإعداد السليم يكون كالتالي.' },
      { ol: [
        'أنشئ ضريبة سالبة لكل نسبة ونوع تعامل: التوريدات والمقاولات {lat}1%{/lat}، والخدمات {lat}3%{/lat}، والعمولة والسمسرة {lat}5%{/lat}، وفئة {lat}2%{/lat} إن انطبقت عليك، وسمّها بحيث يظهر نوع التعامل على فاتورة المورد بوضوح.',
        'اربط كل ضريبة بحساب خصم مستحق، مفصول حسب النسبة إن سمح دليل الحسابات، لتتطابق الدفاتر مع النموذج سطرًا بسطر.',
        'حدد ضرائب الشراء الافتراضية على المنتجات وفئات المصروفات، لتتبع النسبة طبيعة الشراء لا اختيار الموظف.',
        'احفظ رقم تسجيل ضريبي صحيحًا لكل مورد، وميّز الموردين الداخلين في نظام الدفعات المقدمة حتى لا يُطبق عليهم خصم.',
        'قرر هل يُثبت الخصم عند تسجيل الفاتورة أم عند السداد، وطبّق ذلك بالطريقة نفسها دائمًا؛ فالخلط بين الطريقتين هو المصدر الرئيسي لاختلاف الفترات.',
        'أنشئ تقريرًا ربع سنوي من حسابات الخصم مجمعًا حسب الرقم الضريبي للمورد والنسبة، واجعله مصدر رفع نموذج {lat}41{/lat}.',
        'أغلق الفترة على {lat}Odoo{/lat} بعد تقديم النموذج، حتى لا يغيّر تعديل متأخر ما أُبلغ عنه دون أن يلاحظ أحد.'
      ] },
      { p: 'والانضباط نفسه ينطبق على إقرار القيمة المضافة الشهري، الذي يشترك في ملف الموردين وترميز المشتريات؛ راجع [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]] ومقال [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية على {lat}Odoo{/lat}]]، لأن المورد الذي تكون بيانات فاتورته الإلكترونية خاطئة يكون خاطئًا في نموذج {lat}41{/lat} أيضًا في الغالب.' },
      { quote: 'نادرًا ما يتعثر نموذج {lat}41{/lat} بسبب النسبة، بل لأن المورد والسداد والدفتر لا تصف المعاملة نفسها.' },
      { h2: 'ما قائمة الفحص الربع سنوية لنموذج {lat}41{/lat}؟' },
      { ul: [
        'مراجعة ملف الموردين: رقم ضريبي موجود وصحيح لكل مورد سُدد له خلال الربع.',
        'مراجعة المشتريات التي تزيد على {lat}300{/lat} جنيه بحثًا عن خصم لم يُطبق.',
        'فحص النسبة حسب نوع التعامل على عينة من الفواتير، وخاصة الخدمات المسجلة كتوريدات.',
        'مطابقة حساب الخصم المستحق مع مسودة النموذج حسب المورد والنسبة.',
        'السداد على النموذج، مع حفظ الإثبات مع الإقرار.',
        'إظهار الإشعارات الدائنة والفواتير الملغاة في الربع الذي تؤثر فيه.',
        'مطابقة الخصم المدين لدى العملاء مع ما قدموه.',
        'إغلاق الفترة بعد التقديم، وأرشفة النموذج المقدم مع مطابقته.'
      ] },
      { p: 'يتولى [[services/tax-solutions/|فريق الحلول الضريبية في {lat}MFT{/lat}]] إعداد {lat}Odoo{/lat} وتشغيل المطابقة الربع سنوية مع إدارتك المالية، ويبقى تقديم النموذج التزامًا على الشركة. وتجد ملخص التغييرات الأوسع في النظام المصري في مقال [[blog/egypt-new-tax-laws-2025-2026/|القوانين الضريبية الجديدة في مصر]].' },
      { p: 'هذا المقال معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية لحالة بعينها. النسب والمواعيد يحددها القانون والقرارات الوزارية وقد تتغير؛ فتأكد منها على بوابة المصلحة أو مع مستشارك.' }
    ],
    faq: [
      { q: 'هل نموذج {lat}41{/lat} شهري أم ربع سنوي؟', a: 'ربع سنوي. تعلن عنه المصلحة مع إقرار المرتبات الربع سنوي، ومواعيده نهاية أبريل ويوليو وأكتوبر ويناير. وبعض الأدلة تتحدث عن توريد شهري؛ فاتبع إعلان المصلحة عن كل ربع.' },
      { q: 'هل أخصم على المبلغ شاملًا القيمة المضافة؟', a: 'تحسب أدلة الممارسين الخصم على صافي المبلغ قبل القيمة المضافة. تأكد من الوعاء مع مستشارك وطبّقه بثبات على كل الموردين، لأن الخلط بين الإجمالي والصافي سبب شائع للفروق.' },
      { q: 'ماذا لو نسينا الخصم؟', a: 'قد تُسأل الجهة الدافعة عن المبلغ الذي كان يجب خصمه، إضافةً إلى مقابل التأخير. صحّح ذلك في التقديم التالي مع مستشارك بدلًا من انتظار أن يكتشفه الفحص.' },
      { q: 'هل تخضع المدفوعات التي لا تزيد على {lat}300{/lat} جنيه للخصم؟', a: 'لا. تسري المادة {lat}59{/lat} على المدفوعات التي تزيد على {lat}300{/lat} جنيه. احتفظ بهذا الحد في قاعدة {lat}Odoo{/lat} حتى لا تلتقط المدفوعات الصغيرة خطأً.' },
      { q: 'هل يقدم {lat}Odoo{/lat} نموذج {lat}41{/lat} نيابةً عنا؟', a: 'لا. يسجل {lat}Odoo{/lat} الخصم وينتج البيانات، وتقدم الشركة النموذج على بوابة المصلحة. والإعداد الجيد يجعل التقديم عملية مطابقة لا إعادة بناء.' }
    ],
    sources: [
      { label: 'مصلحة الضرائب المصرية، خبر: إقرار ضريبة المرتبات الربع سنوي ونموذج {lat}41{/lat} خصم وتحصيل', url: 'https://www.eta.gov.eg/ar/news/aqrar-drybt-almrtbat-alrb-snwy-wnmwdhj-41-khsm-wthsyl' },
      { label: 'قانون الضريبة على الدخل الصادر بالقانون رقم {lat}91{/lat} لسنة {lat}2005{/lat} (نص إنجليزي، المادة {lat}59{/lat})', url: 'https://a-tla.org/sites/default/files/2026-04/Egypt%20-%20Law%20No.%2091-2005%20Income%20Tax%20Law%20ENGLISH.pdf' },
      { label: 'اليوم السابع، نص قرار المالية بشأن الخصم تحت حساب ضريبة الأرباح التجارية والصناعية ({lat}4{/lat} أكتوبر {lat}2018{/lat})', url: 'https://www.youm7.com/story/2018/10/4/%D9%86%D9%86%D8%B4%D8%B1-%D9%86%D8%B5-%D9%82%D8%B1%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9-%D8%A8%D8%B4%D8%A3%D9%86-%D8%A7%D9%84%D8%AE%D8%B5%D9%85-%D8%AA%D8%AD%D8%AA-%D8%AD%D8%B3%D8%A7%D8%A8-%D8%B6%D8%B1%D9%8A%D8%A8%D8%A9-%D8%A7%D9%84%D8%A3%D8%B1%D8%A8%D8%A7%D8%AD/3976074' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: ضرائب الخصم', url: 'https://taxsummaries.pwc.com/egypt/corporate/withholding-taxes' },
      { label: 'وثائق {lat}Odoo{/lat}، ضرائب الخصم', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/taxes/retention.html' },
      { label: 'وثائق {lat}Odoo{/lat}، التوطين المالي لمصر', url: 'https://www.odoo.com/documentation/18.0/applications/finance/fiscal_localizations/egypt.html' }
    ]
  }
};
