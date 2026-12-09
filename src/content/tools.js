// Tools, templates and glossary (AR/EN). Rendered by src/templates/pages/tools.js, client logic in
// src/scripts/tools.js. Rules: every threshold, rate or deadline here carries its source and a
// "last verified" date; nothing is a substitute for advice, and every result says so.
// Facts verified as of 8 December 2026 (see `sources` in each tool).

const VERIFIED = '2026-12-08';

// Tax calendar 2027. `rule` expands to dated events in build (see tools template `calendarEvents`).
// monthlyEnd: last day of the following month; monthlyDay: day N of the following month;
// quarterlyEnd: last day of the month after each quarter; fixed: one date.
const CALENDAR = {
  egypt: [
    { id: 'eg-vat', rule: 'monthlyEnd', title: { ar: 'إقرار ضريبة القيمة المضافة الشهري وسداد الضريبة', en: 'Monthly VAT return and payment' }, note: { ar: 'عن الشهر السابق، خلال الشهر التالي لانتهاء الفترة الضريبية.', en: 'For the previous month, within the month after the tax period ends.' }, source: 'eg-vat' },
    { id: 'eg-wht', rule: 'quarterlyEnd', title: { ar: 'نموذج 41 (الخصم والتحصيل تحت حساب الضريبة)', en: 'Form 41 (withholding on account of tax)' }, note: { ar: 'عن الربع السابق، في أشهر يناير وأبريل ويوليو وأكتوبر.', en: 'For the previous quarter, in January, April, July and October.' }, source: 'eg-it' },
    { id: 'eg-ind', rule: 'fixed', date: '2027-03-31', title: { ar: 'آخر موعد لإقرار ضريبة دخل الأشخاص الطبيعيين عن 2026', en: 'Individual income tax return for 2026 due' }, source: 'eg-it' },
    { id: 'eg-corp', rule: 'fixed', date: '2027-04-30', title: { ar: 'آخر موعد لإقرار ضريبة دخل الأشخاص الاعتبارية عن 2026 (السنة المالية المنتهية في 31 ديسمبر)', en: 'Corporate income tax return for 2026 due (31 December year end)' }, source: 'eg-it' },
    { id: 'eg-waiver', rule: 'fixed', date: '2027-04-02', title: { ar: 'نهاية مهلة الإعفاء من مقابل التأخير المُعلنة (تأكد من النص المنشور)', en: 'Announced end of the late-payment charge waiver (confirm the published text)' }, note: { ar: 'أعلنه وزير المالية في 29 سبتمبر 2026؛ راجع شروطه في الجريدة الرسمية قبل الاعتماد عليه.', en: 'Announced by the Minister of Finance on 29 September 2026; check the conditions in the Official Gazette before relying on it.' }, source: 'eg-mof' }
  ],
  saudi: [
    { id: 'sa-wave25', rule: 'fixed', date: '2027-02-01', title: { ar: 'آخر موعد لربط المجموعة 25 من الفوترة الإلكترونية (المرحلة الثانية)', en: 'ZATCA e-invoicing Wave 25 integration deadline (Phase 2)' }, note: { ar: 'للمنشآت التي تجاوزت إيراداتها الخاضعة للضريبة 187,500 ريال في أي من السنوات 2022 إلى 2025 وتلقت إشعار الهيئة.', en: 'For businesses whose taxable revenue exceeded SAR 187,500 in any year from 2022 to 2025 and were notified by ZATCA.' }, source: 'sa-wave25' },
    { id: 'sa-vat-m', rule: 'monthlyEnd', title: { ar: 'إقرار ضريبة القيمة المضافة الشهري (للمنشآت التي تتجاوز توريداتها 40 مليون ريال)', en: 'Monthly VAT return (businesses with supplies above SAR 40 million)' }, note: { ar: 'عن الشهر السابق، حتى آخر يوم من الشهر التالي.', en: 'For the previous month, by the last day of the following month.' }, source: 'sa-vat' },
    { id: 'sa-vat-q', rule: 'quarterlyEnd', title: { ar: 'إقرار ضريبة القيمة المضافة ربع السنوي', en: 'Quarterly VAT return' }, note: { ar: 'عن الربع السابق، حتى آخر يوم من الشهر التالي لنهاية الربع.', en: 'For the previous quarter, by the last day of the month after the quarter ends.' }, source: 'sa-vat' },
    { id: 'sa-wht', rule: 'monthlyDay', day: 10, title: { ar: 'إقرار ضريبة الاستقطاع وسدادها', en: 'Withholding tax return and payment' }, note: { ar: 'عن المبالغ المدفوعة لغير المقيمين في الشهر السابق، خلال الأيام العشرة الأولى من الشهر التالي.', en: 'For payments to non-residents in the previous month, within the first ten days of the following month.' }, source: 'sa-wht' },
    { id: 'sa-zakat', rule: 'fixed', date: '2027-04-30', title: { ar: 'آخر موعد للإقرار الزكوي والضريبي عن 2026 (السنة المنتهية في 31 ديسمبر)', en: 'Zakat and income tax return for 2026 due (31 December year end)' }, note: { ar: 'خلال 120 يومًا من نهاية السنة المالية.', en: 'Within 120 days of the financial year end.' }, source: 'sa-zakat' },
    { id: 'sa-qawaem', rule: 'fixed', date: '2027-06-30', title: { ar: 'إيداع القوائم المالية لعام 2026 على منصة «قوائم» (السنة المنتهية في 31 ديسمبر)', en: 'File 2026 financial statements on Qawaem (31 December year end)' }, note: { ar: 'خلال ستة أشهر من نهاية السنة المالية.', en: 'Within six months of the financial year end.' }, source: 'sa-qawaem' }
  ]
};

const SOURCES = {
  'eg-vat': { label: 'Egyptian Tax Authority, Value Added Tax Law No. 67 of 2016 and its Executive Regulations', url: 'https://www.eta.gov.eg/ar/law/vat-law' },
  'eg-it': { label: 'Egyptian Tax Authority, Income Tax Law No. 91 of 2005 and Unified Tax Procedures Law No. 206 of 2020', url: 'https://www.eta.gov.eg/ar/law/income-tax-law' },
  'eg-mof': { label: 'Ministry of Finance, Egypt, Ministry of Finance statements on the tax facilitation packages', url: 'https://mof.gov.eg/ar' },
  'eg-simplified': { label: 'Official Gazette, via FRA, Law No. 6 of 2025 on incentives for projects with turnover not exceeding EGP 20 million (Official Gazette)', url: 'https://fra.gov.eg/wp-content/uploads/2025/05/alamiria_2025_6.pdf' },
  'eg-simplified-ey': { label: 'EY, Egypt introduces tax incentives and benefits for small enterprises', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-tax-incentives-and-benefits-for-small-enterprises' },
  'eg-pit-deloitte': { label: 'Deloitte, Amendment to tax brackets and annual personal exemption (Law 7 of 2024)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/amendment-to-tax-brackets-and-annual-personal-exemption.html' },
  'eg-pit-pwc': { label: 'PwC Worldwide Tax Summaries, Egypt: taxes on personal income', url: 'https://taxsummaries.pwc.com/egypt/individual/taxes-on-personal-income' },
  'eg-pit-npi': { label: 'NPI Egypt, Personal income tax brackets in Egypt (worked example)', url: 'https://npiegypt.com/articles/tax-alerts/personal-income-tax-brackets-egypt' },
  'eg-si-pwc': { label: 'PwC Worldwide Tax Summaries, Egypt: other taxes (social insurance 2026)', url: 'https://taxsummaries.pwc.com/egypt/individual/other-taxes' },
  'eg-simplified-andersen': { label: 'Andersen Egypt, English translation of Law No. 6 of 2025', url: 'https://eg.andersen.com/translation-of-law-no-6-of-2025/' },
  'sa-zakat-regs': { label: 'ZATCA, Zakat general guideline 1445H (Implementing Regulations for Zakat Collection, Ministerial Resolution 1007)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Pages/default.aspx' },
  'sa-zakat-faq': { label: 'ZATCA, Zakat FAQs (rate for a Gregorian year)', url: 'https://zatca.gov.sa/en/HelpCenter/FAQ/Pages/default.aspx' },
  'sa-zakat-ey': { label: 'EY, Saudi Arabia issues new Zakat Implementing Regulations', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-issues-new-zakat-implementing-regulations' },
  'sa-wave25': { label: 'ZATCA, ZATCA announces the criteria for Wave 25 of e-invoicing integration', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
  'sa-wave25-ey': { label: 'EY, Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
  'sa-vat': { label: 'ZATCA, VAT Implementing Regulations (tax periods and filing)', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/default.aspx' },
  'sa-wht': { label: 'ZATCA, General Guideline for Withholding Tax (2nd edition, May 2026)', url: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/General-Guideline-for-Withholding-Tax-In-accordance-with-the-provisions-of-the-Income-Tax-Law-and-its-Implementing-Regulations.pdf' },
  'sa-zakat': { label: 'ZATCA, Implementing Regulations for Zakat Collection (filing within 120 days)', url: 'https://zatca.gov.sa/en/RulesRegulations/Zakat/Pages/default.aspx' },
  'sa-qawaem': { label: 'Ministry of Commerce, Ministry of Commerce: filing financial statements within six months on Qawaem', url: 'https://mc.gov.sa/ar/mediacenter/News/Pages/15-05-26-01.aspx' }
};

const ar = {
  hub: {
    title: 'أدوات وقوالب مجانية للمدير المالي والمحاسب',
    metaTitle: 'أدوات وقوالب مالية وضريبية مجانية (مصر والسعودية)',
    description: 'أدوات مجانية: فاحص الموجة 25 من الفوترة الإلكترونية، فاحص النظام الضريبي المبسط، مُقدّر نطاق مشروع أودو، تقويم ضريبي 2027، قوالب قابلة للتنزيل ومسرد مصطلحات.',
    page: { eyebrow: 'الأدوات', title: 'أدوات وقوالب مجانية', intro: 'أدوات قصيرة تجيب عن سؤال محدد، ومصادرها الرسمية مذكورة تحت كل أداة. النتيجة إرشادية وليست رأيًا ضريبيًا أو مهنيًا، ونراجع كل حالة قبل أي قرار.' },
    groups: [
      { title: 'فحوص سريعة', items: ['zatca-wave-checker', 'egypt-simplified-regime-checker', 'egypt-payroll-tax-calculator', 'zakat-base-worksheet', 'odoo-scope-estimator'] },
      { title: 'مراجع', items: ['tax-calendar-2027', 'templates', 'glossary'] }
    ]
  },
  ui: {
    verified: 'آخر تحقق من المصادر:',
    sources: 'المصادر',
    disclaimer: 'هذه النتيجة إرشادية، مبنية على ما أدخلته وعلى النصوص المنشورة في تاريخ آخر تحقق، وليست رأيًا ضريبيًا. راجع حالتك مع مستشارك أو معنا قبل أي قرار.',
    talk: 'ناقش حالتك معنا',
    result: 'النتيجة',
    check: 'افحص',
    reset: 'ابدأ من جديد',
    download: 'تنزيل',
    related: 'مقالات ذات صلة',
    toolsCrumb: 'الأدوات',
    open: 'افتح الأداة',
    tryTool: 'أداة مجانية مرتبطة بهذا المقال'
  },
  tools: {
    'zatca-wave-checker': {
      name: 'فاحص الموجة 25 من الفوترة الإلكترونية',
      short: 'هل منشأتك ملزمة بالربط مع منصة «فاتورة» قبل 1 فبراير 2027؟',
      metaTitle: 'هل منشأتك مشمولة في الموجة 25 من الفوترة الإلكترونية؟',
      description: 'أدخل إيراداتك الخاضعة للضريبة من 2022 إلى 2025 واعرف هل ينطبق عليك حد الموجة 25 (187,500 ريال) وموعد الربط 1 فبراير 2027 والخطوات التالية.',
      intro: 'أعلنت هيئة الزكاة والضريبة والجمارك معايير المجموعة 25 من مرحلة الربط والتكامل: المنشآت التي تجاوزت إيراداتها الخاضعة لضريبة القيمة المضافة 187,500 ريال في أي سنة من 2022 إلى 2025، وآخر موعد للربط 1 فبراير 2027. الإشعار الرسمي من الهيئة هو المرجع النهائي لكل منشأة.',
      fields: { y2022: 'إيرادات 2022 الخاضعة للضريبة (ريال)', y2023: 'إيرادات 2023 الخاضعة للضريبة (ريال)', y2024: 'إيرادات 2024 الخاضعة للضريبة (ريال)', y2025: 'إيرادات 2025 الخاضعة للضريبة (ريال)', earlier: 'هل سبق أن ربطت المنشأة مع «فاتورة» ضمن موجة سابقة؟', yes: 'نعم', no: 'لا' },
      hint: 'اترك السنة فارغة إن لم تكن المنشأة قائمة فيها.',
      results: {
        done: 'المنشأة مربوطة بالفعل ضمن موجة سابقة. المطلوب الآن مراقبة رفض الفواتير وتحذيراتها، ومطابقة «فاتورة» مع الدفاتر وإقرار القيمة المضافة شهريًا.',
        inScope: 'إيرادات المنشأة تجاوزت 187,500 ريال في سنة واحدة على الأقل من 2022 إلى 2025، فهي على الأرجح ضمن المجموعة 25 أو مجموعة سابقة. تأكد من إشعار الهيئة على البوابة، وخطط لإتمام الربط قبل 1 فبراير 2027.',
        outScope: 'لم تتجاوز الإيرادات المدخلة 187,500 ريال في أي سنة، فالمنشأة على الأرجح خارج المجموعة 25. ستعلن الهيئة موجات لاحقة، فاستمر في إصدار الفواتير الإلكترونية وفق المرحلة الأولى وراقب الإعلانات.',
        empty: 'أدخل إيرادات سنة واحدة على الأقل.'
      },
      steps: { title: 'خطة الربط في خطوات', items: ['تأكد من إشعار الهيئة ورقم التسجيل الضريبي لكل فرع أو منشأة.', 'اختر الحل: نظام ERP مثل أودو مع الربط، أو برنامج محاسبة معتمد.', 'جهّز بيانات العملاء والأصناف والعناوين الوطنية بالعربية.', 'سجّل الأجهزة (CSID) واختبر في بيئة المحاكاة.', 'انتقل للإنتاج، وراقب الرفض والتحذيرات أول أسبوعين.'] },
      sources: ['sa-wave25', 'sa-wave25-ey'],
      related: ['saudi-zatca-wave-25-e-invoicing', 'zatca-phase-two-odoo-checklist', 'odoo-zatca-phase-2-integration-cost'],
      service: 'odoo-erp'
    },
    'egypt-simplified-regime-checker': {
      name: 'فاحص النظام الضريبي المبسط (قانون 6 لسنة 2025)',
      short: 'هل تنطبق عليك شروط النظام المبسط للمشروعات حتى 20 مليون جنيه؟ وما الذي يلزمك بعد الانضمام؟',
      metaTitle: 'هل يحق لك الانضمام للنظام الضريبي المبسط؟ فاحص مجاني',
      description: 'افحص شروط النظام الضريبي المبسط في مصر (قانون 6 لسنة 2025): حد رقم الأعمال 20 مليون جنيه، شرط الفاتورة والإيصال الإلكتروني، والبقاء خمس سنوات.',
      intro: 'القانون 6 لسنة 2025 يتيح للمشروعات التي لا يتجاوز رقم أعمالها السنوي 20 مليون جنيه نظامًا مبسطًا تُحسب فيه الضريبة نسبة من رقم الأعمال تبدأ من 0.4%، مع شروط أهمها الالتزام بالفاتورة والإيصال الإلكتروني وعدم الخروج من النظام قبل خمس سنوات. هذا الفاحص يتحقق من الشروط العامة فقط، والاستثناءات التفصيلية في القانون ولائحته.',
      fields: { turnover: 'رقم الأعمال السنوي المتوقع (جنيه)', einvoice: 'هل المنشأة مسجلة على منظومتي الفاتورة الإلكترونية والإيصال الإلكتروني أو مستعدة للتسجيل؟', lockin: 'هل تقبل البقاء في النظام خمس سنوات على الأقل؟', group: 'هل المنشأة تابعة لمجموعة أو شركة قابضة تتجاوز إيراداتها المجمّعة الحد، أو من الجهات المستثناة في القانون؟', yes: 'نعم', no: 'لا', unsure: 'لا أعرف' },
      results: {
        over: 'رقم الأعمال المدخل يتجاوز 20 مليون جنيه، فالمنشأة خارج نطاق النظام المبسط وتخضع للنظام العام. الأهم لها دفاتر منتظمة وتسويات ضريبية سليمة.',
        excluded: 'قد تكون المنشأة من الحالات المستثناة. راجع نص القانون واللائحة التنفيذية، أو أرسل لنا تفاصيل الهيكل لنراجعها.',
        estimate: 'الضريبة التقديرية في النظام المبسط: {rate} من رقم الأعمال، أي نحو {tax} جنيه سنويًا.',
        eligible: 'تبدو المنشأة مستوفية للشروط العامة للنظام المبسط. القرار يحتاج مقارنة الضريبة على رقم الأعمال بالضريبة على صافي الربح في حالتك، وتذكّر أن البقاء إلزامي خمس سنوات.',
        conditions: 'المنشأة في حدود رقم الأعمال، لكن الانضمام مشروط بالالتزام بالفاتورة والإيصال الإلكتروني وبالبقاء خمس سنوات. جهّز ذلك أولًا.',
        empty: 'أدخل رقم الأعمال السنوي.'
      },
      keep: { title: 'ما تظل ملزمًا به حتى في النظام المبسط', items: ['إصدار الفاتورة الإلكترونية للشركات والإيصال الإلكتروني للأفراد.', 'سجلات منتظمة للإيرادات والمشتريات تثبت رقم الأعمال.', 'الإقرارات المقررة في المواعيد، ومنها ضريبة القيمة المضافة إن كنت مسجلًا.', 'التزامات ضريبة المرتبات والتأمينات للعاملين.'] },
      sources: ['eg-simplified', 'eg-simplified-andersen', 'eg-simplified-ey'],
      related: ['egypt-simplified-tax-regime-law-6-2025', 'egypt-law-151-2026-end-of-estimated-assessment', 'outsourced-accounting-egypt'],
      service: 'tax-solutions'
    },
    'egypt-payroll-tax-calculator': {
      name: 'حاسبة ضريبة المرتبات في مصر 2026',
      short: 'من الراتب الإجمالي إلى الصافي: التأمينات وضريبة كسب العمل الشهرية بالشرائح السارية.',
      metaTitle: 'حاسبة ضريبة المرتبات 2026 في مصر: من الإجمالي إلى الصافي',
      description: 'احسب ضريبة كسب العمل والتأمينات وصافي الراتب الشهري في مصر لعام 2026: الإعفاء الشخصي 20 ألف جنيه، الشرائح حتى 27.5%، وقاعدة سقوط الشرائح للدخول المرتفعة.',
      intro: 'الحاسبة تطبق الشرائح المقررة بالقانون 7 لسنة 2024 كما تلخصها Deloitte وPwC: إعفاء شخصي 20,000 جنيه سنويًا، وشرائح من صفر إلى 27.5%، مع سقوط الشرائح الدنيا عندما يتجاوز الدخل الخاضع 600,000 جنيه. لم نعثر على تعديل للشرائح حتى 8 ديسمبر 2026. النتيجة تقديرية لموظف بدوام كامل طوال السنة، ويجب أن يراجعها محاسب قبل استخدامها في كشف الرواتب.',
      fields: { gross: 'الراتب الإجمالي الشهري (جنيه)', insured: 'أجر الاشتراك التأميني الشهري (اختياري)', insuredHint: 'إن تركته فارغًا نستخدم الراتب الإجمالي في حدود الحد الأدنى 2,700 والأقصى 16,700 جنيه لعام 2026.', other: 'إعفاءات أو خصومات سنوية أخرى مسموح بها (اختياري)' },
      out: { si: 'حصة الموظف في التأمينات (11%)', taxable: 'الدخل السنوي الخاضع للضريبة', annualTax: 'الضريبة السنوية', monthlyTax: 'الضريبة الشهرية', net: 'صافي الراتب الشهري', rule: 'تنبيه: الدخل الخاضع يتجاوز 600,000 جنيه، فطُبقت قاعدة سقوط الشرائح. المصادر تختلف في هل يُقاس الحد قبل الإعفاء الشخصي أم بعده؛ الحاسبة تقيسه بعد الإعفاء.', empty: 'أدخل الراتب الإجمالي الشهري.' },
      table: { title: 'الشرائح المطبقة (دخل سنوي خاضع)', head: ['الشريحة', 'السعر'], rows: [['حتى 40,000', '0%'], ['40,000 إلى 55,000', '10%'], ['55,000 إلى 70,000', '15%'], ['70,000 إلى 200,000', '20%'], ['200,000 إلى 400,000', '22.5%'], ['400,000 إلى 1,200,000', '25%'], ['أكثر من 1,200,000', '27.5%']] },
      sources: ['eg-pit-deloitte', 'eg-pit-pwc', 'eg-pit-npi', 'eg-si-pwc'],
      related: ['egypt-payroll-tax-2026', 'outsourced-accounting-egypt', 'egypt-new-tax-laws-2025-2026'],
      service: 'tax-solutions'
    },
    'zakat-base-worksheet': {
      name: 'ورقة احتساب الوعاء الزكوي (الأنشطة العامة)',
      short: 'من حقوق الملكية والإضافات والحسميات إلى الوعاء والزكاة، مع الحد الأدنى والحد الأعلى.',
      metaTitle: 'ورقة احتساب الوعاء الزكوي للشركات: الحد الأدنى والأعلى',
      description: 'ورقة مجانية لتقدير الوعاء الزكوي للمنشأة وفق لائحة جباية الزكاة 1445هـ: الإضافات والحسميات، الحد الأدنى (صافي الربح المعدل) والحد الأعلى، ونسبة السنة الميلادية.',
      intro: 'الورقة تطبق المبادئ العامة للائحة جباية الزكاة الصادرة بالقرار الوزاري 1007 بتاريخ 19/8/1445هـ، للسنوات المالية التي تبدأ من 1 يناير 2024، كما تلخصها أدلة الهيئة وEY: الوعاء = الإضافات ناقص الحسميات المسموح بها مضافًا إليها الفرق بين صافي الربح المعدل والدفتري، مع حد أدنى وحد أعلى. لا تنطبق على أنشطة التمويل ولا على المنشآت المختلطة (زكاة وضريبة دخل). التفاصيل، ومنها شروط كل حسم، في اللائحة وأدلة الهيئة، والنتيجة تقدير يراجعه محاسب.',
      fields: { equity: 'حقوق الملكية في نهاية السنة، شاملة ربح السنة (ريال)', additions: 'إضافات أخرى للوعاء: التمويل والمخصصات والمصادر الأخرى وفق اللائحة (ريال)', deductions: 'الحسميات المسموح بها: صافي الأصول الثابتة والاستثمارات المؤهلة (ريال)', adjnp: 'صافي الربح المعدل لأغراض الزكاة (ريال)', booknp: 'صافي الربح الدفتري (ريال)', nondeducted: 'الأصول غير المحسومة (اختياري، لتطبيق الحد الأدنى)', days: 'عدد أيام السنة المالية', daysHint: '365 لسنة ميلادية كاملة؛ 354 لسنة هجرية.' },
      out: { base: 'الوعاء الزكوي', rate: 'نسبة الزكاة (2.5% × الأيام ÷ 354)', zakat: 'الزكاة التقديرية', flat: 'للمقارنة: الزكاة بنسبة 2.5% ثابتة', min: 'طُبق الحد الأدنى: الوعاء أقل من صافي الربح المعدل، فأصبح الأقل من (الأصول غير المحسومة + فرق الربح) وصافي الربح المعدل.', max: 'طُبق الحد الأعلى: لا يتجاوز الوعاء حقوق الملكية مضافًا إليها فرق الربح المعدل عن الدفتري.', empty: 'أدخل حقوق الملكية أو صافي الربح المعدل على الأقل.' },
      sources: ['sa-zakat-regs', 'sa-zakat-faq', 'sa-zakat-ey'],
      related: ['saudi-zakat-base-calculation-example', 'saudi-zakat-return-fy2026-checklist', 'zakat-vs-corporate-income-tax-saudi'],
      service: 'tax-solutions'
    },
    'odoo-scope-estimator': {
      name: 'مُقدّر نطاق مشروع أودو (Odoo)',
      short: 'ثماني أسئلة تعطيك ملف نطاق مبدئي: التطبيقات والربط ودرجة التعقيد وما يحدد التكلفة.',
      metaTitle: 'مُقدّر نطاق مشروع أودو: التطبيقات والربط ودرجة التعقيد',
      description: 'أجب عن ثماني أسئلة واحصل على نطاق مبدئي لمشروع أودو: التطبيقات المطلوبة، الربط مع الفاتورة الإلكترونية في مصر أو السعودية، درجة التعقيد، وما يحدد التكلفة.',
      intro: 'تكلفة مشروع أودو تتحدد بالنطاق لا بعدد المستخدمين وحده. هذه الأداة لا تعطي سعرًا؛ تعطي ملف نطاق مبدئي تستخدمه لمقارنة العروض، ويمكنك إرساله لنا لنرد بعرض مفصل.',
      q: {
        country: { label: 'بلد التشغيل', options: [['eg', 'مصر'], ['sa', 'السعودية'], ['both', 'مصر والسعودية']] },
        entities: { label: 'عدد الشركات أو الكيانات القانونية', options: [['1', 'شركة واحدة'], ['2', '2 إلى 3'], ['4', '4 أو أكثر']] },
        users: { label: 'عدد المستخدمين المتوقع', options: [['10', 'حتى 10'], ['30', '11 إلى 30'], ['60', 'أكثر من 30']] },
        apps: { label: 'التطبيقات المطلوبة', multi: true, options: [['accounting', 'المحاسبة'], ['sales', 'المبيعات'], ['purchase', 'المشتريات'], ['inventory', 'المخزون'], ['pos', 'نقاط البيع'], ['manufacturing', 'التصنيع'], ['hr', 'الموارد البشرية والرواتب'], ['projects', 'المشروعات'], ['crm', 'إدارة العملاء']] },
        current: { label: 'النظام الحالي', options: [['excel', 'Excel أو دفاتر'], ['cloud', 'برنامج محاسبة سحابي'], ['erp', 'نظام ERP آخر'], ['odoo', 'إصدار أقدم من أودو']] },
        history: { label: 'البيانات المطلوب ترحيلها', options: [['open', 'أرصدة افتتاحية فقط'], ['year', 'حركة السنة الحالية'], ['multi', 'عدة سنوات']] },
        custom: { label: 'تطوير خاص أو ربط مع أنظمة أخرى', options: [['none', 'لا'], ['some', 'تقارير أو تعديلات محدودة'], ['heavy', 'ربط مع أنظمة أخرى أو تطوير كبير']] },
        timeline: { label: 'موعد التشغيل المطلوب', options: [['3', 'خلال 3 أشهر'], ['6', 'خلال 6 أشهر'], ['flex', 'مرن']] }
      },
      out: {
        tier: { s: 'نطاق بسيط', m: 'نطاق متوسط', l: 'نطاق معقد' },
        tierNote: { s: 'غالبًا شركة واحدة وتطبيقات أساسية وترحيل محدود.', m: 'عدة تطبيقات أو كيانات، أو ترحيل حركة، ويحتاج تخطيطًا مرحليًا.', l: 'عدة كيانات أو تصنيع أو ربط وتطوير؛ نوصي بمرحلة تحليل مدفوعة قبل الالتزام بالسعر الكامل.' },
        integrations: { eg: 'الربط مع منظومة الفاتورة الإلكترونية والإيصال الإلكتروني (مصلحة الضرائب المصرية)', sa: 'الربط مع منصة «فاتورة» المرحلة الثانية (هيئة الزكاة والضريبة والجمارك)' },
        drivers: 'ما يحدد التكلفة في حالتك',
        driverText: { entities: 'تعدد الكيانات: شجرة حسابات وإقفال وتقارير موحدة لكل كيان.', manufacturing: 'التصنيع: قوائم المواد ومراكز العمل وتكلفة الإنتاج.', pos: 'نقاط البيع: الأجهزة والفروع والإيصال الإلكتروني.', hr: 'الرواتب: قواعد الضريبة والتأمينات المحلية.', multi: 'ترحيل عدة سنوات: تنظيف ومطابقة البيانات التاريخية.', heavy: 'الربط والتطوير: كل تكامل يحتاج تصميمًا واختبارًا وصيانة.', fast: 'الموعد القريب: يحتاج فريقًا أكبر في وقت أقصر.', users: 'عدد المستخدمين: يؤثر على الترخيص والتدريب.' },
        apps: 'التطبيقات',
        integ: 'الربط الحكومي',
        copy: 'انسخ ملف النطاق',
        copied: 'تم النسخ',
        send: 'اطلب عرضًا بهذا النطاق'
      },
      related: ['odoo-implementation-cost-egypt', 'odoo-zatca-phase-2-integration-cost', 'how-to-choose-odoo-partner-egypt'],
      service: 'odoo-erp'
    },
    'tax-calendar-2027': {
      name: 'التقويم الضريبي 2027 لمصر والسعودية',
      short: 'مواعيد الإقرارات والسداد في 2027، مع ملف تقويم تضيفه إلى Outlook أو Google.',
      metaTitle: 'التقويم الضريبي 2027: مواعيد الإقرارات في مصر والسعودية',
      description: 'مواعيد 2027 للإقرارات الضريبية في مصر والسعودية: القيمة المضافة، نموذج 41، ضريبة الاستقطاع، الإقرار الزكوي، إقرار الشركات، الموجة 25 ومنصة قوائم، مع ملف تقويم.',
      intro: 'المواعيد هنا للسنة المالية المنتهية في 31 ديسمبر، وفق النصوص المنشورة في تاريخ آخر تحقق. إذا وافق الموعد عطلة رسمية فراجع قواعد الجهة في الترحيل إلى أول يوم عمل. نحدّث الصفحة عند أي إعلان رسمي.',
      countries: { egypt: 'مصر', saudi: 'السعودية' },
      ics: 'أضف إلى التقويم (ملف .ics)',
      month: 'الشهر',
      sourcesNote: 'مصدر كل موعد في قائمة المصادر أسفل الصفحة.',
      related: ['egypt-corporate-tax-return-2026', 'saudi-zakat-return-fy2026-checklist', 'saudi-qawaem-financial-statements-filing', 'saudi-zatca-wave-25-e-invoicing'],
      service: 'tax-solutions'
    },
    templates: {
      name: 'قوالب قابلة للتنزيل',
      short: 'شجرة حسابات، قائمة الإقفال السنوي، ميثاق لجنة المراجعة، وبرنامج مراجعة الجرد.',
      metaTitle: 'قوالب مجانية: شجرة حسابات، الإقفال السنوي، ميثاق لجنة المراجعة',
      description: 'قوالب مجانية بالعربية والإنجليزية: شجرة حسابات لشركة مصرية أو سعودية على أودو، قائمة الإقفال السنوي، ميثاق لجنة المراجعة، وبرنامج مراجعة الجرد الفعلي.',
      intro: 'قوالب عملية نستخدم مثلها في مشروعاتنا، بصيغ تعدّلها مباشرة. هي نقطة بداية: عدّلها على نشاطك وعلى المتطلبات النظامية التي تنطبق عليك.',
      items: [
        { file: 'chart-of-accounts-egypt-saudi', ext: 'xlsx', title: 'شجرة حسابات لشركة مصرية أو سعودية (Odoo)', body: 'هيكل من خمس مستويات بقواعد ترقيم، وأنواع حسابات أودو، وحسابات الضرائب لكل بلد.', post: 'odoo-chart-of-accounts-egypt-saudi' },
        { file: 'year-end-close-checklist', ext: 'xlsx', title: 'قائمة الإقفال السنوي', body: 'المهام بالترتيب مع المسؤول والموعد والدليل المطلوب لكل مهمة.', post: 'year-end-close-checklist-egypt-saudi' },
        { file: 'audit-committee-charter', ext: 'docx', title: 'ميثاق لجنة المراجعة (نموذج)', body: 'البنود الأساسية: التكوين، الصلاحيات، المسؤوليات، الاجتماعات، والتقارير.', post: 'audit-committee-charter-template' },
        { file: 'inventory-count-audit-program', ext: 'xlsx', title: 'برنامج مراجعة الجرد الفعلي', body: 'قبل الجرد وأثناءه وبعده: التعليمات، العينات، القطع، والمطابقة مع أودو.', post: 'inventory-count-audit-program' }
      ],
      lang: { ar: 'عربي', en: 'English' },
      related: ['year-end-close-checklist-egypt-saudi', 'odoo-chart-of-accounts-egypt-saudi', 'audit-committee-charter-template'],
      service: 'internal-audit'
    },
    glossary: {
      name: 'مسرد مصطلحات المراجعة والضرائب وأودو',
      short: 'تعريفات قصيرة للمصطلحات التي تتكرر في المراجعة والضرائب في مصر والسعودية وأنظمة ERP.',
      metaTitle: 'مسرد مصطلحات المراجعة والضرائب وأودو (عربي وإنجليزي)',
      description: 'مسرد ثنائي اللغة لمصطلحات المراجعة الداخلية والخارجية، والضرائب في مصر والسعودية، والفوترة الإلكترونية، وأودو: تعريف قصير ورابط لمقالة تشرح أكثر.',
      intro: 'تعريفات عملية مختصرة بالمعنى المستخدم في السوق المصري والسعودي، مع المصطلح الإنجليزي. للتفصيل، اتبع رابط المقالة.',
      related: ['why-internal-audit-matters', 'internal-audit-vs-external-audit', 'zakat-vs-corporate-income-tax-saudi'],
      service: 'internal-audit'
    }
  }
};

const en = {
  hub: {
    title: 'Free tools and templates for finance teams',
    metaTitle: 'Free Finance and Tax Tools (Egypt and Saudi Arabia)',
    description: 'Free tools: ZATCA Wave 25 checker, Egypt simplified tax regime checker, Odoo project scope estimator, 2027 tax calendar, downloadable templates and a glossary.',
    page: { eyebrow: 'Tools', title: 'Free tools and templates', intro: 'Short tools that answer one question each, with their official sources under every tool. Results are guidance, not tax or professional advice, and we review each case before any decision.' },
    groups: [
      { title: 'Quick checks', items: ['zatca-wave-checker', 'egypt-simplified-regime-checker', 'egypt-payroll-tax-calculator', 'zakat-base-worksheet', 'odoo-scope-estimator'] },
      { title: 'References', items: ['tax-calendar-2027', 'templates', 'glossary'] }
    ]
  },
  ui: {
    verified: 'Sources last verified:',
    sources: 'Sources',
    disclaimer: 'This result is guidance, based on what you entered and the texts published on the last-verified date. It is not tax advice. Review your case with your adviser or with us before deciding.',
    talk: 'Discuss your case with us',
    result: 'Result',
    check: 'Check',
    reset: 'Start again',
    download: 'Download',
    related: 'Related articles',
    toolsCrumb: 'Tools',
    open: 'Open the tool',
    tryTool: 'A free tool for this topic'
  },
  tools: {
    'zatca-wave-checker': {
      name: 'ZATCA e-invoicing Wave 25 checker',
      short: 'Must your business integrate with FATOORA before 1 February 2027?',
      metaTitle: 'Are You in ZATCA E-invoicing Wave 25? Free Checker',
      description: 'Enter your taxable revenue for 2022 to 2025 and see whether the Wave 25 threshold (SAR 187,500) and the 1 February 2027 integration deadline apply, plus next steps.',
      intro: 'ZATCA announced the criteria for Wave 25 of the integration phase: businesses whose VAT-taxable revenue exceeded SAR 187,500 in any year from 2022 to 2025, with integration due by 1 February 2027. ZATCA’s notification to each business is the final word.',
      fields: { y2022: '2022 taxable revenue (SAR)', y2023: '2023 taxable revenue (SAR)', y2024: '2024 taxable revenue (SAR)', y2025: '2025 taxable revenue (SAR)', earlier: 'Has the business already integrated with FATOORA in an earlier wave?', yes: 'Yes', no: 'No' },
      hint: 'Leave a year blank if the business did not exist then.',
      results: {
        done: 'The business is already integrated from an earlier wave. Now monitor rejections and warnings, and reconcile FATOORA with the ledger and the VAT return every month.',
        inScope: 'Revenue exceeded SAR 187,500 in at least one year from 2022 to 2025, so the business is likely in Wave 25 or an earlier wave. Check ZATCA’s notification on the portal and plan to finish integration before 1 February 2027.',
        outScope: 'The revenue entered did not exceed SAR 187,500 in any year, so the business is likely outside Wave 25. ZATCA will announce later waves: keep issuing Phase 1 e-invoices and watch the announcements.',
        empty: 'Enter revenue for at least one year.'
      },
      steps: { title: 'The integration plan in steps', items: ['Confirm ZATCA’s notification and the VAT number for each branch or entity.', 'Choose the solution: an ERP such as Odoo with integration, or an approved accounting app.', 'Prepare customer, product and national address data in Arabic.', 'Onboard devices (CSID) and test in the simulation environment.', 'Go live, and watch rejections and warnings for the first two weeks.'] },
      sources: ['sa-wave25', 'sa-wave25-ey'],
      related: ['saudi-zatca-wave-25-e-invoicing', 'zatca-phase-two-odoo-checklist', 'odoo-zatca-phase-2-integration-cost'],
      service: 'odoo-erp'
    },
    'egypt-simplified-regime-checker': {
      name: 'Egypt simplified tax regime checker (Law 6 of 2025)',
      short: 'Do you meet the conditions of the regime for businesses up to EGP 20 million, and what must you still keep?',
      metaTitle: 'Can You Join Egypt’s Simplified Tax Regime? Free Checker',
      description: 'Check the conditions of Egypt’s simplified tax regime (Law 6 of 2025): the EGP 20 million turnover cap, the e-invoice and e-receipt condition and the five-year stay.',
      intro: 'Law 6 of 2025 gives businesses with annual turnover up to EGP 20 million a simplified regime in which tax is a percentage of turnover starting at 0.4%, on conditions that include e-invoice and e-receipt compliance and staying in the regime for at least five years. This checker tests the general conditions only; detailed exclusions are in the law and its regulations.',
      fields: { turnover: 'Expected annual turnover (EGP)', einvoice: 'Is the business registered on the e-invoice and e-receipt systems, or ready to register?', lockin: 'Will you stay in the regime for at least five years?', group: 'Is the business part of a group or holding whose combined revenue exceeds the cap, or one of the categories the law excludes?', yes: 'Yes', no: 'No', unsure: 'Not sure' },
      results: {
        over: 'The turnover entered exceeds EGP 20 million, so the business is outside the simplified regime and stays in the general regime. What matters most then is proper books and sound tax adjustments.',
        excluded: 'The business may fall in an excluded category. Check the law and its executive regulations, or send us the structure to review.',
        estimate: 'Estimated tax in the simplified regime: {rate} of turnover, about EGP {tax} a year.',
        eligible: 'The business appears to meet the general conditions. The decision needs a comparison of tax on turnover with tax on net profit in your case, and remember the stay is five years.',
        conditions: 'The business is within the turnover cap, but joining depends on e-invoice and e-receipt compliance and a five-year stay. Get those ready first.',
        empty: 'Enter the annual turnover.'
      },
      keep: { title: 'What you still must do inside the simplified regime', items: ['Issue e-invoices to businesses and e-receipts to consumers.', 'Keep regular records of sales and purchases that support the turnover.', 'File the required returns on time, including VAT if registered.', 'Meet payroll tax and social insurance obligations for employees.'] },
      sources: ['eg-simplified', 'eg-simplified-andersen', 'eg-simplified-ey'],
      related: ['egypt-simplified-tax-regime-law-6-2025', 'egypt-law-151-2026-end-of-estimated-assessment', 'outsourced-accounting-egypt'],
      service: 'tax-solutions'
    },
    'egypt-payroll-tax-calculator': {
      name: 'Egypt payroll tax calculator 2026',
      short: 'From gross to net pay: social insurance and monthly salary tax on the brackets in force.',
      metaTitle: 'Egypt Payroll Tax Calculator 2026: Gross to Net Salary',
      description: 'Calculate Egyptian salary tax, social insurance and monthly net pay for 2026: the EGP 20,000 personal exemption, brackets up to 27.5% and the falling-bracket rule.',
      intro: 'The calculator applies the brackets set by Law 7 of 2024 as summarised by Deloitte and PwC: an annual personal exemption of EGP 20,000, brackets from 0% to 27.5%, and the loss of the lower brackets once taxable income exceeds EGP 600,000. We found no later amendment to the brackets as of 8 December 2026. The result is an estimate for a full-time employee for the whole year and must be reviewed by an accountant before it is used in payroll.',
      fields: { gross: 'Monthly gross salary (EGP)', insured: 'Monthly insurable wage (optional)', insuredHint: 'If left blank we use the gross salary within the 2026 minimum of EGP 2,700 and maximum of EGP 16,700.', other: 'Other allowed annual exemptions or deductions (optional)' },
      out: { si: 'Employee social insurance (11%)', taxable: 'Annual taxable income', annualTax: 'Annual tax', monthlyTax: 'Monthly tax', net: 'Monthly net salary', rule: 'Note: taxable income exceeds EGP 600,000, so the falling-bracket rule was applied. Sources differ on whether the threshold is tested before or after the personal exemption; the calculator tests it after.', empty: 'Enter the monthly gross salary.' },
      table: { title: 'Brackets applied (annual taxable income)', head: ['Bracket', 'Rate'], rows: [['Up to 40,000', '0%'], ['40,000 to 55,000', '10%'], ['55,000 to 70,000', '15%'], ['70,000 to 200,000', '20%'], ['200,000 to 400,000', '22.5%'], ['400,000 to 1,200,000', '25%'], ['Above 1,200,000', '27.5%']] },
      sources: ['eg-pit-deloitte', 'eg-pit-pwc', 'eg-pit-npi', 'eg-si-pwc'],
      related: ['egypt-payroll-tax-2026', 'outsourced-accounting-egypt', 'egypt-new-tax-laws-2025-2026'],
      service: 'tax-solutions'
    },
    'zakat-base-worksheet': {
      name: 'Zakat base worksheet (general activities)',
      short: 'From equity, additions and deductions to the zakat base and zakat, with the minimum and maximum.',
      metaTitle: 'Saudi Zakat Base Worksheet: Minimum and Maximum Rules',
      description: 'A free worksheet to estimate a Saudi company’s zakat base under the 1445H zakat regulations: additions and deductions, the minimum (adjusted net profit), the maximum and the Gregorian rate.',
      intro: 'The worksheet applies the general principles of the Implementing Regulations for Zakat Collection issued by Ministerial Resolution 1007 dated 19/8/1445H, for financial years starting on or after 1 January 2024, as summarised in ZATCA guidelines and by EY: the base is additions less allowed deductions, plus the difference between adjusted and book net profit, with a minimum and a maximum. It does not apply to financing activities or to mixed zakat and income tax entities. The detail, including the conditions for each deduction, is in the regulations and ZATCA guidelines, and the result is an estimate for an accountant to review.',
      fields: { equity: 'Equity at year end, including the year’s profit (SAR)', additions: 'Other additions: financing, provisions and other sources per the regulations (SAR)', deductions: 'Allowed deductions: net fixed assets and qualifying investments (SAR)', adjnp: 'Adjusted net profit for zakat (SAR)', booknp: 'Book net profit (SAR)', nondeducted: 'Non-deducted assets (optional, for the minimum rule)', days: 'Days in the financial year', daysHint: '365 for a full Gregorian year; 354 for a Hijri year.' },
      out: { base: 'Zakat base', rate: 'Zakat rate (2.5% × days ÷ 354)', zakat: 'Estimated zakat', flat: 'For comparison: zakat at a flat 2.5%', min: 'Minimum applied: the base was below adjusted net profit, so it became the lower of (non-deducted assets + profit difference) and adjusted net profit.', max: 'Maximum applied: the base cannot exceed equity plus the difference between adjusted and book net profit.', empty: 'Enter at least equity or adjusted net profit.' },
      sources: ['sa-zakat-regs', 'sa-zakat-faq', 'sa-zakat-ey'],
      related: ['saudi-zakat-base-calculation-example', 'saudi-zakat-return-fy2026-checklist', 'zakat-vs-corporate-income-tax-saudi'],
      service: 'tax-solutions'
    },
    'odoo-scope-estimator': {
      name: 'Odoo project scope estimator',
      short: 'Eight questions give you a first scope profile: apps, integrations, complexity and what drives the cost.',
      metaTitle: 'Odoo Project Scope Estimator: Apps, Integrations, Complexity',
      description: 'Answer eight questions and get a first scope for an Odoo project: the apps, e-invoicing integration in Egypt or Saudi Arabia, the complexity tier and the cost drivers.',
      intro: 'An Odoo project’s cost is set by its scope, not by user count alone. This tool gives no price; it gives a first scope profile you can use to compare quotes, and you can send it to us for a detailed proposal.',
      q: {
        country: { label: 'Country of operation', options: [['eg', 'Egypt'], ['sa', 'Saudi Arabia'], ['both', 'Egypt and Saudi Arabia']] },
        entities: { label: 'Number of companies or legal entities', options: [['1', 'One company'], ['2', '2 to 3'], ['4', '4 or more']] },
        users: { label: 'Expected users', options: [['10', 'Up to 10'], ['30', '11 to 30'], ['60', 'More than 30']] },
        apps: { label: 'Apps needed', multi: true, options: [['accounting', 'Accounting'], ['sales', 'Sales'], ['purchase', 'Purchase'], ['inventory', 'Inventory'], ['pos', 'Point of Sale'], ['manufacturing', 'Manufacturing'], ['hr', 'HR and Payroll'], ['projects', 'Projects'], ['crm', 'CRM']] },
        current: { label: 'Current system', options: [['excel', 'Excel or paper'], ['cloud', 'Cloud accounting app'], ['erp', 'Another ERP'], ['odoo', 'An older Odoo version']] },
        history: { label: 'Data to migrate', options: [['open', 'Opening balances only'], ['year', 'Current-year transactions'], ['multi', 'Several years']] },
        custom: { label: 'Custom development or integration with other systems', options: [['none', 'No'], ['some', 'Limited reports or changes'], ['heavy', 'Integration with other systems or major development']] },
        timeline: { label: 'Go-live needed', options: [['3', 'Within 3 months'], ['6', 'Within 6 months'], ['flex', 'Flexible']] }
      },
      out: {
        tier: { s: 'Simple scope', m: 'Medium scope', l: 'Complex scope' },
        tierNote: { s: 'Usually one company, core apps and limited migration.', m: 'Several apps or entities, or transaction migration; needs a phased plan.', l: 'Several entities, manufacturing, or integration and development; we recommend a paid analysis phase before committing to a full price.' },
        integrations: { eg: 'Integration with the e-invoice and e-receipt systems (Egyptian Tax Authority)', sa: 'Integration with FATOORA Phase 2 (ZATCA)' },
        drivers: 'What drives the cost in your case',
        driverText: { entities: 'Several entities: a chart of accounts, close and consolidated reporting per entity.', manufacturing: 'Manufacturing: bills of materials, work centres and production costing.', pos: 'Point of Sale: hardware, branches and e-receipts.', hr: 'Payroll: local tax and social insurance rules.', multi: 'Several years of migration: cleaning and reconciling historical data.', heavy: 'Integration and development: each interface needs design, testing and upkeep.', fast: 'A near go-live date: a larger team in less time.', users: 'User count: affects licences and training.' },
        apps: 'Apps',
        integ: 'Government integration',
        copy: 'Copy the scope profile',
        copied: 'Copied',
        send: 'Request a quote for this scope'
      },
      related: ['odoo-implementation-cost-egypt', 'odoo-zatca-phase-2-integration-cost', 'how-to-choose-odoo-partner-egypt'],
      service: 'odoo-erp'
    },
    'tax-calendar-2027': {
      name: '2027 tax calendar for Egypt and Saudi Arabia',
      short: 'Filing and payment dates for 2027, with a calendar file for Outlook or Google.',
      metaTitle: '2027 Tax Calendar: Filing Deadlines in Egypt and Saudi Arabia',
      description: '2027 tax deadlines in Egypt and Saudi Arabia: VAT, Form 41, withholding tax, zakat and corporate returns, ZATCA Wave 25 and Qawaem filing, with a calendar file.',
      intro: 'Dates here assume a financial year ending 31 December and follow the texts published on the last-verified date. When a date falls on a public holiday, check the authority’s rule on moving to the next working day. We update this page when an authority announces a change.',
      countries: { egypt: 'Egypt', saudi: 'Saudi Arabia' },
      ics: 'Add to calendar (.ics file)',
      month: 'Month',
      sourcesNote: 'The source for each date is in the source list at the bottom of the page.',
      related: ['egypt-corporate-tax-return-2026', 'saudi-zakat-return-fy2026-checklist', 'saudi-qawaem-financial-statements-filing', 'saudi-zatca-wave-25-e-invoicing'],
      service: 'tax-solutions'
    },
    templates: {
      name: 'Downloadable templates',
      short: 'Chart of accounts, year-end close checklist, audit committee charter and inventory count program.',
      metaTitle: 'Free Templates: Chart of Accounts, Year-End Close, Charter',
      description: 'Free templates in Arabic and English: an Odoo chart of accounts for Egypt or Saudi Arabia, a year-end close checklist, an audit committee charter and an inventory count program.',
      intro: 'Working templates like the ones we use on projects, in formats you can edit directly. They are a starting point: adapt them to your business and to the rules that apply to you.',
      items: [
        { file: 'chart-of-accounts-egypt-saudi', ext: 'xlsx', title: 'Chart of accounts for an Egyptian or Saudi company (Odoo)', body: 'A five-level structure with numbering rules, Odoo account types and the tax accounts for each country.', post: 'odoo-chart-of-accounts-egypt-saudi' },
        { file: 'year-end-close-checklist', ext: 'xlsx', title: 'Year-end close checklist', body: 'Tasks in order, with owner, due date and the evidence each task needs.', post: 'year-end-close-checklist-egypt-saudi' },
        { file: 'audit-committee-charter', ext: 'docx', title: 'Audit committee charter (model)', body: 'The core sections: composition, authority, responsibilities, meetings and reporting.', post: 'audit-committee-charter-template' },
        { file: 'inventory-count-audit-program', ext: 'xlsx', title: 'Physical inventory count audit program', body: 'Before, during and after the count: instructions, samples, cut-off and reconciliation to Odoo.', post: 'inventory-count-audit-program' }
      ],
      lang: { ar: 'العربية', en: 'English' },
      related: ['year-end-close-checklist-egypt-saudi', 'odoo-chart-of-accounts-egypt-saudi', 'audit-committee-charter-template'],
      service: 'internal-audit'
    },
    glossary: {
      name: 'Audit, tax and Odoo glossary',
      short: 'Short definitions of the terms that recur in audit, tax in Egypt and Saudi Arabia, and ERP.',
      metaTitle: 'Audit, Tax and Odoo Glossary (English and Arabic)',
      description: 'A bilingual glossary of internal and external audit, Egyptian and Saudi tax, e-invoicing and Odoo terms: a short definition and a link to an article that goes further.',
      intro: 'Short working definitions as the terms are used in Egypt and Saudi Arabia, with the Arabic term. For detail, follow the article link.',
      related: ['why-internal-audit-matters', 'internal-audit-vs-external-audit', 'zakat-vs-corporate-income-tax-saudi'],
      service: 'internal-audit'
    }
  }
};

// Glossary: [en term, ar term, en definition, ar definition, related post slug or null]
const GLOSSARY = [
  ['Internal audit', 'المراجعة الداخلية (التدقيق الداخلي)', 'An independent, objective assurance and advisory activity inside the organisation that evaluates risk management, control and governance processes.', 'نشاط مستقل وموضوعي داخل المنشأة يقدم التأكيد والاستشارة، ويقيّم إدارة المخاطر والرقابة والحوكمة.', 'why-internal-audit-matters'],
  ['External audit', 'المراجعة الخارجية', 'An examination of the financial statements by an independent licensed auditor who issues an opinion on whether they are fairly presented.', 'فحص القوائم المالية بواسطة مراجع مستقل مرخّص يُصدر رأيًا في عدالة عرضها.', 'internal-audit-vs-external-audit'],
  ['Audit committee', 'لجنة المراجعة', 'A board committee that oversees financial reporting, internal control, internal audit and the relationship with the external auditor.', 'لجنة منبثقة عن مجلس الإدارة تشرف على التقارير المالية والرقابة الداخلية والمراجعة الداخلية والعلاقة مع المراجع الخارجي.', 'audit-committee-charter-template'],
  ['Internal control', 'الرقابة الداخلية', 'The policies, procedures and checks that give reasonable assurance that transactions are authorised, recorded correctly and assets are protected.', 'السياسات والإجراءات والضوابط التي تعطي تأكيدًا معقولًا بأن المعاملات معتمدة ومسجلة بشكل صحيح وأن الأصول محمية.', 'signs-company-accounts-unreliable'],
  ['Segregation of duties', 'الفصل بين المهام', 'Splitting incompatible tasks (for example creating a supplier and paying it) between different people so one person cannot both make and hide an error.', 'توزيع المهام المتعارضة (مثل إنشاء مورد وسداد مستحقاته) على أشخاص مختلفين حتى لا يستطيع شخص واحد ارتكاب الخطأ وإخفاءه.', 'segregation-of-duties-odoo'],
  ['Journal entry testing', 'اختبار قيود اليومية', 'Selecting and examining manual or unusual journal entries against risk criteria to detect error or management override of controls.', 'اختيار القيود اليدوية أو غير المعتادة وفحصها وفق معايير خطر لاكتشاف الأخطاء أو تجاوز الإدارة للضوابط.', 'journal-entry-testing-checklist'],
  ['Continuous auditing', 'المراجعة المستمرة', 'Running audit tests automatically and frequently on full transaction data instead of on samples at period end.', 'تشغيل اختبارات المراجعة آليًا وبشكل متكرر على كامل بيانات المعاملات بدل العينات في نهاية الفترة.', 'continuous-controls-monitoring-vs-continuous-auditing-odoo'],
  ['Continuous controls monitoring', 'المراقبة المستمرة للضوابط', 'Automated checks owned by management that confirm controls operate as designed and flag exceptions as they happen.', 'فحوص آلية تملكها الإدارة تؤكد أن الضوابط تعمل كما صُممت وتنبّه للاستثناءات عند حدوثها.', 'continuous-controls-monitoring-vs-continuous-auditing-odoo'],
  ['Materiality', 'الأهمية النسبية', 'The size or nature of a misstatement that could change the decisions of users of the financial statements.', 'حجم أو طبيعة التحريف الذي قد يغير قرارات مستخدمي القوائم المالية.', null],
  ['Cut-off', 'القطع (فصل الفترات)', 'Recording transactions in the period in which they occurred, especially sales, purchases and inventory movements around the year end.', 'تسجيل المعاملات في الفترة التي حدثت فيها، خاصة المبيعات والمشتريات وحركة المخزون حول نهاية السنة.', 'inventory-count-audit-program'],
  ['Trial balance', 'ميزان المراجعة', 'A list of all ledger account balances at a date, the starting point for financial statements and tax returns.', 'قائمة بأرصدة جميع حسابات الأستاذ في تاريخ معين، ونقطة البداية للقوائم المالية والإقرارات.', 'egypt-corporate-tax-return-2026'],
  ['Chart of accounts', 'شجرة الحسابات (دليل الحسابات)', 'The structured list of accounts a company uses to record transactions, with numbering and account types.', 'القائمة المنظمة للحسابات التي تسجل بها الشركة معاملاتها، بترقيم وأنواع حسابات.', 'odoo-chart-of-accounts-egypt-saudi'],
  ['Year-end close', 'الإقفال السنوي', 'The steps that finalise the books for the year: reconciliations, adjusting entries, inventory, review and lock.', 'الخطوات التي تُنهي دفاتر السنة: المطابقات وقيود التسوية والمخزون والمراجعة وقفل الفترة.', 'year-end-close-checklist-egypt-saudi'],
  ['Adjusting entries', 'قيود التسوية', 'Entries at period end that record accruals, prepayments, depreciation, provisions and corrections so the accounts follow the accrual basis.', 'قيود في نهاية الفترة تسجل المستحقات والمقدمات والإهلاك والمخصصات والتصحيحات ليتبع الحساب أساس الاستحقاق.', 'year-end-adjusting-entries-audit-ready'],
  ['Book-tax adjustments', 'التسويات الضريبية', 'Additions to and deductions from accounting profit required by tax law to reach taxable profit.', 'الإضافات إلى الربح المحاسبي والخصومات منه التي يتطلبها القانون للوصول إلى الربح الضريبي.', 'egypt-book-tax-adjustments'],
  ['Value added tax (VAT)', 'ضريبة القيمة المضافة', 'A tax on supplies of goods and services collected at each stage, where businesses deduct input tax from output tax.', 'ضريبة على توريد السلع والخدمات تُحصّل في كل مرحلة، وتخصم المنشأة ضريبة المدخلات من ضريبة المخرجات.', 'vat-journal-entries-egypt-saudi'],
  ['Withholding tax', 'ضريبة الاستقطاع / الخصم تحت حساب الضريبة', 'Tax deducted by the payer from a payment and remitted to the tax authority on the recipient’s behalf.', 'ضريبة يخصمها الدافع من المبلغ ويوردها للجهة الضريبية نيابة عن المستفيد.', 'saudi-withholding-tax-guide'],
  ['Form 41', 'نموذج 41', 'The Egyptian quarterly return for amounts withheld or collected on account of tax.', 'النموذج المصري ربع السنوي للمبالغ المخصومة أو المحصلة تحت حساب الضريبة.', 'egypt-withholding-tax-form-41'],
  ['E-invoice (Egypt)', 'الفاتورة الإلكترونية (مصر)', 'A B2B invoice issued in a structured format, signed and submitted to the Egyptian Tax Authority’s system for validation.', 'فاتورة بين الشركات بصيغة منظمة، موقّعة ومرسلة إلى منظومة مصلحة الضرائب المصرية للتحقق.', 'egypt-eta-einvoicing-odoo-mistakes'],
  ['E-receipt (Egypt)', 'الإيصال الإلكتروني (مصر)', 'The B2C counterpart of the e-invoice, issued at the point of sale and sent to the Egyptian Tax Authority.', 'نظير الفاتورة الإلكترونية في البيع للأفراد، يصدر عند نقطة البيع ويُرسل إلى مصلحة الضرائب.', null],
  ['FATOORA', 'فاتورة', 'ZATCA’s e-invoicing platform and programme in Saudi Arabia, with a generation phase and an integration phase rolled out in waves.', 'منصة وبرنامج الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك، بمرحلة إصدار ومرحلة ربط وتكامل تُطبق على موجات.', 'zatca-phase-two-odoo-checklist'],
  ['Clearance and reporting', 'الاعتماد والإبلاغ', 'In FATOORA Phase 2, standard B2B tax invoices are cleared by ZATCA before sharing; simplified B2C invoices are reported within 24 hours.', 'في المرحلة الثانية من «فاتورة» تُعتمد الفواتير الضريبية بين المنشآت من الهيئة قبل مشاركتها، وتُبلَّغ الفواتير المبسطة خلال 24 ساعة.', 'odoo-zatca-invoice-rejected-errors'],
  ['Integration wave', 'موجة الربط (المجموعة)', 'A group of Saudi businesses, defined by revenue threshold, that ZATCA requires to integrate with FATOORA by a set date.', 'مجموعة من المنشآت السعودية يحددها حد إيرادات، تلزمها الهيئة بالربط مع «فاتورة» بحلول موعد محدد.', 'saudi-zatca-wave-25-e-invoicing'],
  ['Zakat base', 'الوعاء الزكوي', 'The amount on which zakat is calculated for a business under the Saudi zakat implementing regulations.', 'المبلغ الذي تُحسب عليه الزكاة للمنشأة وفق اللائحة التنفيذية لجباية الزكاة في السعودية.', 'saudi-zakat-base-calculation-example'],
  ['Transfer pricing', 'أسعار التحويل (تسعير المعاملات)', 'The prices charged between related parties, which tax rules require to be at arm’s length and documented.', 'الأسعار بين الأطراف ذات العلاقة، وتتطلب القواعد الضريبية أن تكون وفق السعر المحايد وموثقة.', 'egypt-transfer-pricing-documentation'],
  ['Master file and local file', 'الملف الرئيسي والملف المحلي', 'Transfer pricing documentation: the group-wide overview and the entity-level analysis of related-party transactions.', 'توثيق أسعار التحويل: نظرة عامة على المجموعة، وتحليل معاملات الأطراف ذات العلاقة على مستوى المنشأة.', 'saudi-transfer-pricing-zakat-payers-2027'],
  ['Simplified tax regime (Egypt)', 'النظام الضريبي المبسط (مصر)', 'The regime under Law 6 of 2025 for businesses with turnover up to EGP 20 million, taxed as a percentage of turnover.', 'نظام القانون 6 لسنة 2025 للمشروعات حتى 20 مليون جنيه رقم أعمال، والضريبة فيه نسبة من رقم الأعمال.', 'egypt-simplified-tax-regime-law-6-2025'],
  ['Estimated assessment', 'المحاسبة التقديرية (الربط التقديري)', 'Assessing tax on estimated income when books are missing or rejected; Law 151 of 2026 changes how it applies.', 'ربط الضريبة على دخل تقديري عند غياب الدفاتر أو عدم الاعتداد بها، وقد غيّر القانون 151 لسنة 2026 أحكامها.', 'egypt-law-151-2026-end-of-estimated-assessment'],
  ['Qawaem', 'قوائم', 'The Saudi platform for filing companies’ financial statements with the Ministry of Commerce.', 'المنصة السعودية لإيداع القوائم المالية للشركات لدى وزارة التجارة.', 'saudi-qawaem-financial-statements-filing'],
  ['IFRS 18', 'المعيار الدولي للتقرير المالي 18', 'The standard replacing IAS 1 on presentation of financial statements, with new income statement categories and defined subtotals.', 'المعيار الذي يحل محل معيار المحاسبة الدولي 1 في عرض القوائم المالية، بفئات جديدة لقائمة الدخل ومجاميع فرعية محددة.', 'ifrs-18-saudi-companies-odoo'],
  ['ISA 240', 'معيار المراجعة الدولي 240', 'The auditing standard on the auditor’s responsibilities relating to fraud in an audit of financial statements.', 'معيار المراجعة الخاص بمسؤوليات المراجع المتعلقة بالغش عند مراجعة القوائم المالية.', 'isa-240-revised-fraud-standard'],
  ['Red flag', 'مؤشر خطر (علامة تحذير)', 'An indicator that needs explanation. It is not proof of error or fraud.', 'مؤشر يحتاج إلى تفسير، وليس دليلًا على خطأ أو غش.', 'signs-company-accounts-unreliable'],
  ['ERP', 'نظام تخطيط موارد المؤسسة (ERP)', 'Integrated software that runs accounting, sales, purchasing, inventory and other functions on one database.', 'برنامج متكامل يدير المحاسبة والمبيعات والمشتريات والمخزون ووظائف أخرى على قاعدة بيانات واحدة.', 'odoo-accounting-implementation-steps'],
  ['Odoo Community and Enterprise', 'أودو Community وEnterprise', 'Odoo’s free open-source edition and its paid edition with additional apps, hosting options and support.', 'الإصدار المجاني مفتوح المصدر من أودو، والإصدار المدفوع بتطبيقات وخيارات استضافة ودعم إضافية.', 'odoo-community-vs-enterprise-egypt'],
  ['Lock date', 'تاريخ القفل', 'An Odoo setting that prevents posting or changing entries before a date, protecting closed periods.', 'إعداد في أودو يمنع ترحيل القيود أو تعديلها قبل تاريخ معين لحماية الفترات المقفلة.', 'month-end-close-checklist-odoo'],
  ['Bank reconciliation', 'التسوية البنكية', 'Matching the ledger to the bank statement and explaining every difference.', 'مطابقة الدفاتر مع كشف البنك وتفسير كل فرق.', 'month-end-close-checklist-odoo'],
  ['Virtual CFO', 'المدير المالي الافتراضي', 'Part-time or outsourced CFO services: reporting, cash planning, budgeting and finance governance without a full-time hire.', 'خدمات مدير مالي بدوام جزئي أو خارجي: التقارير وتخطيط النقد والموازنات والحوكمة المالية دون تعيين بدوام كامل.', 'financing-readiness-bank-kafalah']
];

// Extra articles (beyond each tool's `related`) that show a callout to the tool. First match in TOOL_ORDER wins.
const TOOL_ORDER = ['egypt-payroll-tax-calculator', 'zakat-base-worksheet', 'egypt-simplified-regime-checker', 'zatca-wave-checker', 'odoo-scope-estimator', 'tax-calendar-2027', 'templates'];
const PROMOTE = {
  'egypt-payroll-tax-calculator': ['egypt-social-insurance-employer', 'odoo-payroll-egypt-saudi'],
  'zakat-base-worksheet': ['saudi-corporate-income-tax-foreign-companies'],
  'odoo-scope-estimator': ['odoo-vs-qoyod-daftra-wafeq-zoho', 'odoo-community-vs-enterprise-egypt', 'odoo-chart-of-accounts-egypt-saudi', 'odoo-multi-company-consolidation', 'odoo-analytic-accounting-budgets', 'odoo-manufacturing-costing', 'odoo-data-migration', 'odoo-restaurant-pos'],
  'zatca-wave-checker': ['odoo-zatca-invoice-rejected-errors', 'simplified-tax-invoice-saudi'],
  'tax-calendar-2027': ['saudi-withholding-tax-guide', 'egypt-withholding-tax-form-41', 'egypt-stamp-duty', 'egypt-real-estate-tax-companies', 'saudi-excise-tax', 'saudi-vat-refund'],
  'templates': ['inventory-count-audit-program']
};

module.exports = { ar, en, VERIFIED, CALENDAR, SOURCES, GLOSSARY, TOOL_ORDER, PROMOTE };
