// 25. ZATCA Wave 25: scope test (SAR 187,500 in any of 2022 to 2025), the 1 February 2027 deadline, a step plan and the Odoo angle
module.exports = {
  en: {
    slug: 'saudi-zatca-wave-25-e-invoicing',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered invoices flow through a glowing white core into a white ledger page showing a calendar strip that ends on 1 February, with four small yearly revenue bars from 2022 to 2025 and a cyan threshold line crossing them, the bar above the line marked by a cyan check.' },
    date: '2026-12-08',
    title: 'ZATCA Wave 25: are you in scope, and a plan to integrate before 1 February 2027',
    metaTitle: 'ZATCA Wave 25 E-invoicing: Scope and Integration Plan',
    dek: 'Wave 25 halves the threshold to SAR 187,500 and, for the first time, counts 2025 revenue. If your business, a new branch or a group entity crosses the line in any year from 2022 to 2025, it must be integrated with FATOORA by 1 February 2027. Here is the scope test and an eight-week plan.',
    description: 'ZATCA Wave 25 e-invoicing: who is in scope (SAR 187,500 in any of 2022 to 2025), the 1 February 2027 deadline, an eight-week integration plan and Odoo steps.',
    keywords: [
      'ZATCA wave 25',
      'e-invoicing wave 25 Saudi Arabia',
      'FATOORA integration deadline 1 February 2027',
      'ZATCA phase 2 SAR 187,500 threshold',
      'Odoo ZATCA integration',
      'e-invoicing integration plan Saudi Arabia'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'FATOORA e-invoicing platform', 'E-invoicing Phase 2 (Integration Phase)', 'Saudi VAT Law', 'Odoo Saudi e-invoicing localization'],
    answer: 'You are in Wave 25 if your revenue subject to VAT exceeded SAR 187,500 in any of the calendar years 2022, 2023, 2024 or 2025, according to ZATCA’s announcement of 24 July 2026 as reported by EY, KPMG and Grant Thornton. In-scope businesses must integrate their e-invoicing solution with ZATCA’s FATOORA platform by 1 February 2027. ZATCA notifies targeted taxpayers directly.',
    takeaways: [
      'The Wave 25 threshold is VAT-subject revenue above SAR 187,500, half the SAR 375,000 used for Wave 24.',
      'For the first time, calendar year 2025 counts: a business that crossed the line only in 2025, including one set up in 2025, can be caught.',
      'The integration deadline is 1 February 2027; ZATCA has said it notifies each following wave at least six months before its integration date.',
      'Some vendor pages described Wave 24 as the last wave. It was not, so plan on further waves rather than assume the rollout is over.',
      'Integration is more than software: it touches the company profile, every invoicing point, credit notes, POS and the monthly VAT reconciliation.',
      'Odoo has a native Saudi e-invoicing module; the key steps are onboarding each sales journal, testing in simulation and then moving to production, which cannot be reversed.'
    ],
    body: [
      { p: 'ZATCA’s e-invoicing rollout has moved in waves since 2023, each with a lower revenue threshold. Wave 25 is the one most small businesses in Saudi Arabia will meet: the threshold falls to SAR 187,500 and the deadline is 1 February 2027, eight weeks from the date of this article. This guide explains the scope test, what integration means in practice, a step plan you can still complete, and what to watch if you run Odoo. It reflects published information as of 8 December 2026.' },
      { p: 'One warning first. Some software vendors wrote in mid 2026 that Wave 24 would be the final wave. ZATCA then announced Wave 25 on 24 July 2026 and repeated that it informs later waves directly. Treat the rollout as continuing until ZATCA says otherwise.' },
      { h2: 'Who is in scope of Wave 25?' },
      { p: 'A resident taxpayer is in scope of Wave 25 if its revenue subject to VAT exceeded SAR 187,500 in any one of the calendar years 2022, 2023, 2024 or 2025. This is how EY, KPMG and Grant Thornton summarise ZATCA’s announcement of 24 July 2026. The test is "any one year", not an average: a single year above the line is enough.' },
      { table: {
        caption: 'Recent e-invoicing integration waves (as reported by EY and ZATCA, as of 8 December 2026)',
        head: ['Wave', 'Revenue threshold (VAT-subject)', 'Integration deadline'],
        rows: [
          ['Wave 23', 'Above SAR 750,000', '31 March 2026'],
          ['Wave 24', 'Above SAR 375,000', '30 June 2026'],
          ['Wave 25', 'Above SAR 187,500 in any of 2022 to 2025', '1 February 2027']
        ]
      } },
      { p: 'Three points cause most of the confusion we see:' },
      { ul: [
        'Revenue means revenue subject to VAT as reported to ZATCA, so start from the VAT returns for each year, not from the audited income statement, and reconcile the two if they differ.',
        'Adding 2025 changes the population. A business that was small in 2022 to 2024 but grew in 2025, or that was incorporated in 2025, can now be in scope.',
        'The test applies to the taxpayer, that is, the VAT registration. In a group, check each VAT-registered entity separately; a group VAT registration needs its own review with your adviser.'
      ] },
      { p: 'ZATCA states that it notifies targeted taxpayers. Do not wait for the message: if your own figures put you above the line, start now and confirm with ZATCA through its portal or call centre. The full eligibility wording, including any exclusions, should be read in ZATCA’s own announcement.' },
      { h2: 'What does integration with FATOORA actually require?' },
      { p: 'Integration, the second phase of e-invoicing, means your invoicing system connects to ZATCA’s FATOORA platform and exchanges each invoice electronically in the prescribed format. Standard tax invoices (business to business) are cleared by ZATCA before they are shared with the buyer; simplified tax invoices (business to consumer) are reported to ZATCA after issue, within the period the rules set. Each invoicing unit is onboarded with a cryptographic identity, and invoices carry the required fields, a QR code and a digital stamp.' },
      { p: 'In practice this touches more than the accounting system. Every point that issues invoices or credit notes must be covered: the ERP, the point of sale, a branch that still uses a separate app, and any manual process for adjustments. A credit note that does not reference the original invoice, or a branch left on a spreadsheet, is the kind of gap that produces rejected invoices and, later, a violation notice.' },
      { h2: 'What is a realistic plan to meet 1 February 2027?' },
      { p: 'Eight weeks is enough for a single entity with a capable system, but only if the work starts this week. This is the plan we use for readiness reviews, compressed to the time left.' },
      { ol: [
        'Week 1, scope: pull the VAT returns for 2022 to 2025 for each VAT registration, confirm which entities cross SAR 187,500, and list every invoicing point (ERP, POS, branches, manual credit notes).',
        'Week 1, master data: correct the company profile (legal name in Arabic, VAT number, commercial registration, national address) and clean customer master data for B2B buyers, including their VAT numbers and addresses.',
        'Week 2, solution: confirm that your system or provider supports Phase 2 integration, and decide on the approach for each invoicing point. If you are changing systems, do it now or postpone the change until after go-live; do not do both at the last minute.',
        'Weeks 3 to 4, configuration and onboarding: configure invoice types, tax codes and credit note flows, then onboard each invoicing unit in ZATCA’s simulation environment.',
        'Weeks 4 to 5, testing: issue test standard and simplified invoices, credit notes and debit notes; resolve every rejection and warning; test POS separately.',
        'Week 6, cut-over: move to production on a planned date, before the deadline, with a person who reviews FATOORA responses every day.',
        'Weeks 7 to 8, stabilisation: clear rejected and warning invoices daily, reconcile issued invoices to the ledger, and document the process for your next VAT return.',
        'From the first VAT return after go-live: run the monthly three-way reconciliation of the VAT return, FATOORA records and the general ledger.'
      ] },
      { p: 'If you are a group adding a newly in-scope branch or subsidiary, the risk is different: the parent’s integration usually works, but the new entity is configured in a hurry and inherits settings that do not fit it. Review it as a separate project.' },
      { h2: 'What should Odoo users check?' },
      { p: 'Odoo provides a native Saudi e-invoicing localization. Its official documentation describes onboarding each sales journal separately with a one-time password (OTP) generated in the FATOORA portal, testing first, and then switching to production. The points that matter most:' },
      { ul: [
        'Each sales journal is onboarded separately; revoke unused journals in the FATOORA portal so they do not remain active.',
        'OTPs expire quickly (Odoo’s documentation says 60 minutes), so generate them when the person configuring Odoo is ready.',
        'Odoo 19 documents three modes: sandbox, simulation (pre-production) and production. Invoices sent in simulation are not legally valid; invoices sent in production are.',
        'Moving the API mode to production is irreversible once an invoice has been submitted, so complete testing first. Odoo recommends testing simulation on a duplicate of the production database.',
        'Complete all company fields before onboarding; Odoo warns that missing information leads to rejection, and its Saudi documentation notes a 63-character limit on the company name used.',
        'Point of sale is a separate flow from back-office invoicing; test simplified invoices from POS before go-live.'
      ] },
      { p: 'Our [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist for Odoo]] lists the configuration steps in detail. Third-party Odoo modules also exist; if you use one, confirm who supports it and test it in simulation like any other solution.' },
      { h2: 'What happens if you miss the deadline?' },
      { p: 'Missing the integration deadline exposes the business to e-invoicing violations. Under ZATCA’s violations framework, many e-invoicing violations start with a warning and a period to correct, and fines apply and rise if the violation is repeated. The penalty types and how to stay ready for a review are covered in [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]]. Fines are only part of the cost: a buyer that cannot receive a cleared invoice may delay payment, and rejected invoices create VAT reconciliation work every month.' },
      { quote: 'The deadline is about integration, but the real test comes a month later, when the first VAT return must agree with what FATOORA already knows.' },
      { h2: 'How does Wave 25 fit with the rest of the compliance calendar?' },
      { p: 'For calendar-year companies, Wave 25 lands in the busiest quarter. The fines cancellation initiative ends on 31 December 2026, transfer pricing documentation rules for zakat payers change for years starting 1 January 2027, and the FY2026 zakat return is due by 30 April 2027. Our own guides to both follow this month and in early 2027. Build one calendar with an owner for each date rather than handling each deadline as it arrives.' },
      { p: 'MFT supports companies in Saudi Arabia with e-invoicing readiness reviews and [[services/odoo-erp/|Odoo implementation and ZATCA configuration]], and the [[services/tax-solutions/|tax solutions team]] reviews the VAT reconciliation after go-live.' },
      { p: 'This article is general information as of 8 December 2026, not legal or tax advice. Wave criteria, deadlines and technical requirements are set by ZATCA and can change; confirm your status and the current rules on ZATCA’s portal.' }
    ],
    faq: [
      { q: 'Our revenue was below SAR 187,500 in 2022 to 2024 but above it in 2025. Are we in Wave 25?', a: 'Based on ZATCA’s announcement as summarised by EY, KPMG and Grant Thornton, yes: exceeding the threshold in any one of 2022, 2023, 2024 or 2025 is enough. Wave 25 is the first wave to include 2025 revenue. Confirm with ZATCA if you have not received a notification.' },
      { q: 'Is the threshold based on total revenue or VAT revenue?', a: 'It is based on revenue subject to VAT. Start from your VAT returns for each year and reconcile them to the financial statements. Revenue that is outside the scope of VAT may not count, so ask your adviser if a large part of your income is exempt or out of scope.' },
      { q: 'We did not receive a notification from ZATCA. Can we ignore Wave 25?', a: 'No. ZATCA has said it notifies targeted taxpayers, but the obligation follows the criteria. If your figures cross the threshold, plan to integrate by 1 February 2027 and contact ZATCA to confirm your status.' },
      { q: 'Does Odoo support ZATCA Phase 2?', a: 'Odoo’s official documentation describes a native Saudi e-invoicing localization with journal onboarding through an OTP, a simulation mode for testing and a production mode. Configuration quality decides whether invoices clear, so test in simulation before moving to production.' },
      { q: 'Will there be a Wave 26?', a: 'ZATCA has not announced one as of 8 December 2026. It has said it informs following waves at least six months before their integration date, and earlier statements that Wave 24 would be the last proved wrong. Monitor ZATCA’s announcements.' }
    ],
    sources: [
      { label: 'ZATCA, news: Wave 25 of e-invoicing integration', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
      { label: 'EY, Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
      { label: 'KPMG, Saudi Arabia: e-invoicing mandatory for taxpayers with revenue above SAR 187,500', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html' },
      { label: 'Grant Thornton Saudi Arabia, ZATCA announces Wave 25 of e-invoicing', url: 'https://www.grantthornton.sa/insights/articles-and-publications/ZATCA_announces_wave_25_of_e-Invoicing_in_saudi_arabia/' },
      { label: 'EY, Saudi Arabia announces 24th wave of Phase 2 e-invoicing integration', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-24th-wave-of-phase-2-e-invoicing-integration' },
      { label: 'Odoo, Saudi Arabia fiscal localization (Odoo 19.0 documentation)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'ZATCA, news: e-invoicing violations and fines', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx' }
    ]
  },
  ar: {
    slug: 'saudi-zatca-wave-25-e-invoicing',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: فواتير متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شريط تقويم ينتهي عند {lat}1{/lat} فبراير، وأربعة أعمدة صغيرة لإيرادات الأعوام من {lat}2022{/lat} إلى {lat}2025{/lat} يقطعها خط حد سماوي، والعمود الذي يعلوه مميز بعلامة صح سماوية.' },
    date: '2026-12-08',
    title: 'الموجة 25 من الفوترة الإلكترونية: هل منشأتك مشمولة؟ وخطة الربط قبل 1 فبراير 2027',
    metaTitle: 'الموجة 25 من الفوترة الإلكترونية: النطاق وخطة الربط',
    dek: 'تخفض الموجة {lat}25{/lat} الحد إلى {lat}187,500{/lat} ريال، وتحتسب إيرادات {lat}2025{/lat} لأول مرة. فإن تجاوزت منشأتك أو فرع جديد أو شركة في مجموعتك هذا الحد في أي سنة من {lat}2022{/lat} إلى {lat}2025{/lat}، فعليها الربط مع منصة فاتورة قبل {lat}1{/lat} فبراير {lat}2027{/lat}. إليك اختبار الشمول وخطة من ثمانية أسابيع.',
    description: 'الموجة {lat}25{/lat} من الفوترة الإلكترونية: من المشمول (أكثر من {lat}187,500{/lat} ريال في أي سنة من {lat}2022{/lat} إلى {lat}2025{/lat})، وموعد {lat}1{/lat} فبراير {lat}2027{/lat}، وخطة ربط، وخطوات {lat}Odoo{/lat}.',
    keywords: [
      'الموجة 25 الفوترة الإلكترونية',
      'المجموعة الخامسة والعشرون للربط مع فاتورة',
      'موعد الربط مع منصة فاتورة 1 فبراير 2027',
      'المرحلة الثانية من الفوترة الإلكترونية 187,500 ريال',
      'ربط أودو مع هيئة الزكاة والضريبة والجمارك',
      'خطة الربط والتكامل مع فاتورة'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'منصة فاتورة', 'المرحلة الثانية من الفوترة الإلكترونية (مرحلة الربط والتكامل)', 'نظام ضريبة القيمة المضافة', 'حزمة الفوترة الإلكترونية السعودية في {lat}Odoo{/lat}'],
    answer: 'تكون منشأتك ضمن الموجة {lat}25{/lat} إذا تجاوزت إيراداتها الخاضعة لضريبة القيمة المضافة {lat}187,500{/lat} ريال في أي سنة من السنوات الميلادية {lat}2022{/lat} أو {lat}2023{/lat} أو {lat}2024{/lat} أو {lat}2025{/lat}، وفق إعلان الهيئة في {lat}24{/lat} يوليو {lat}2026{/lat} كما لخصته {lat}EY{/lat} و{lat}KPMG{/lat} و{lat}Grant Thornton{/lat}. وعلى المنشآت المشمولة ربط حلول الفوترة لديها مع منصة فاتورة في موعد أقصاه {lat}1{/lat} فبراير {lat}2027{/lat}، وتبلغ الهيئة المكلفين المستهدفين مباشرة.',
    takeaways: [
      'حد الموجة {lat}25{/lat} إيرادات خاضعة للضريبة تزيد على {lat}187,500{/lat} ريال، أي نصف حد الموجة {lat}24{/lat} البالغ {lat}375,000{/lat} ريال.',
      'لأول مرة تُحتسب سنة {lat}2025{/lat}: فالمنشأة التي تجاوزت الحد في {lat}2025{/lat} وحدها، ومنها المنشأة المؤسسة في {lat}2025{/lat}، قد تكون مشمولة.',
      'آخر موعد للربط {lat}1{/lat} فبراير {lat}2027{/lat}، وقد أعلنت الهيئة أنها تبلغ كل موجة لاحقة قبل موعد ربطها بستة أشهر على الأقل.',
      'وصفت بعض صفحات مزودي البرامج الموجة {lat}24{/lat} بأنها الأخيرة، ولم تكن كذلك؛ فخطط على أساس استمرار الموجات.',
      'الربط ليس برنامجًا فقط: إنه يمس بيانات المنشأة وكل نقطة إصدار فواتير والإشعارات الدائنة ونقاط البيع والمطابقة الشهرية لإقرار القيمة المضافة.',
      'في {lat}Odoo{/lat} حزمة سعودية أصلية للفوترة الإلكترونية؛ وأهم الخطوات ربط كل دفتر مبيعات على حدة، والاختبار في بيئة المحاكاة، ثم الانتقال إلى بيئة الإنتاج الذي لا رجعة فيه.'
    ],
    body: [
      { p: 'تسير الفوترة الإلكترونية في السعودية على موجات منذ {lat}2023{/lat}، ولكل موجة حد إيرادات أقل من سابقتها. والموجة {lat}25{/lat} هي التي ستبلغها معظم المنشآت الصغيرة: ينخفض الحد إلى {lat}187,500{/lat} ريال، والموعد {lat}1{/lat} فبراير {lat}2027{/lat}، أي بعد ثمانية أسابيع من تاريخ هذا المقال. يشرح هذا الدليل اختبار الشمول، وماذا يعني الربط عمليًا، وخطة ما زال إنجازها ممكنًا، وما يجب الانتباه له إن كنت تعمل على {lat}Odoo{/lat}، وذلك وفق المعلومات المنشورة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'وتنبيه قبل البدء: كتب بعض مزودي البرامج في منتصف {lat}2026{/lat} أن الموجة {lat}24{/lat} ستكون الأخيرة، ثم أعلنت الهيئة الموجة {lat}25{/lat} في {lat}24{/lat} يوليو {lat}2026{/lat} وأكدت أنها تبلغ الموجات اللاحقة مباشرة. فتعامل مع التطبيق على أنه مستمر حتى تعلن الهيئة غير ذلك.' },
      { h2: 'من المشمول بالموجة 25؟' },
      { p: 'يشمل نطاق الموجة {lat}25{/lat} المكلف المقيم الذي تجاوزت إيراداته الخاضعة لضريبة القيمة المضافة {lat}187,500{/lat} ريال في أي سنة واحدة من السنوات الميلادية {lat}2022{/lat} و{lat}2023{/lat} و{lat}2024{/lat} و{lat}2025{/lat}. هكذا تلخص {lat}EY{/lat} و{lat}KPMG{/lat} و{lat}Grant Thornton{/lat} إعلان الهيئة الصادر في {lat}24{/lat} يوليو {lat}2026{/lat}. والاختبار «أي سنة»، لا المتوسط: يكفي تجاوز الحد في سنة واحدة.' },
      { table: {
        caption: 'موجات الربط الأخيرة (بحسب {lat}EY{/lat} والهيئة، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['الموجة', 'حد الإيرادات الخاضعة للضريبة', 'آخر موعد للربط'],
        rows: [
          ['الموجة {lat}23{/lat}', 'أكثر من {lat}750,000{/lat} ريال', '{lat}31{/lat} مارس {lat}2026{/lat}'],
          ['الموجة {lat}24{/lat}', 'أكثر من {lat}375,000{/lat} ريال', '{lat}30{/lat} يونيو {lat}2026{/lat}'],
          ['الموجة {lat}25{/lat}', 'أكثر من {lat}187,500{/lat} ريال في أي سنة من {lat}2022{/lat} إلى {lat}2025{/lat}', '{lat}1{/lat} فبراير {lat}2027{/lat}']
        ]
      } },
      { p: 'وثلاث نقاط تسبب معظم الالتباس الذي نراه:' },
      { ul: [
        'المقصود الإيرادات الخاضعة لضريبة القيمة المضافة كما أُقرّت للهيئة، فابدأ من إقرارات القيمة المضافة لكل سنة لا من قائمة الدخل المراجعة، وطابق بينهما إن اختلفتا.',
        'إضافة سنة {lat}2025{/lat} تغير الفئة المشمولة: فالمنشأة التي كانت صغيرة من {lat}2022{/lat} إلى {lat}2024{/lat} ثم نمت في {lat}2025{/lat}، أو التي أُسست في {lat}2025{/lat}، قد تصبح مشمولة.',
        'يُطبق الاختبار على المكلف، أي على التسجيل في ضريبة القيمة المضافة. وفي المجموعات افحص كل منشأة مسجلة على حدة، أما التسجيل الضريبي للمجموعة فيحتاج مراجعة خاصة مع مستشارك.'
      ] },
      { p: 'تذكر الهيئة أنها تبلغ المكلفين المستهدفين. لا تنتظر الرسالة: إن وضعتك أرقامك فوق الحد فابدأ الآن، وتحقق من وضعك مع الهيئة عبر بوابتها أو مركز الاتصال. ويُقرأ نص معايير الشمول كاملًا، بما فيه أي استثناءات، في إعلان الهيئة نفسه.' },
      { h2: 'ماذا يتطلب الربط مع منصة فاتورة فعليًا؟' },
      { p: 'الربط والتكامل، وهو المرحلة الثانية من الفوترة الإلكترونية، يعني أن يتصل نظام الفوترة لديك بمنصة فاتورة ويتبادل معها كل فاتورة إلكترونيًا بالصيغة المحددة. فالفواتير الضريبية القياسية (بين المنشآت) تعتمدها الهيئة قبل مشاركتها مع المشتري، والفواتير الضريبية المبسطة (للمستهلكين) تُبلّغ للهيئة بعد إصدارها خلال المدة المحددة. وتُربط كل وحدة إصدار بهوية تشفيرية، وتحمل الفواتير الحقول المطلوبة ورمز الاستجابة السريعة والختم الرقمي.' },
      { p: 'وعمليًا يمس ذلك أكثر من النظام المحاسبي: يجب أن تغطي كل نقطة تصدر فواتير أو إشعارات دائنة، من نظام تخطيط الموارد ونقاط البيع إلى فرع ما زال يستخدم تطبيقًا منفصلًا، وأي إجراء يدوي للتعديلات. فالإشعار الدائن الذي لا يشير إلى الفاتورة الأصلية، أو الفرع المتروك على جدول بيانات، هو نوع الثغرة الذي يولد فواتير مرفوضة ثم إشعار مخالفة.' },
      { h2: 'ما الخطة الواقعية لإنجاز الربط قبل 1 فبراير 2027؟' },
      { p: 'ثمانية أسابيع تكفي منشأة واحدة لديها نظام قادر، بشرط أن يبدأ العمل هذا الأسبوع. وهذه الخطة التي نستخدمها في مراجعات الجاهزية، مختصرة على الوقت المتبقي.' },
      { ol: [
        'الأسبوع الأول، النطاق: استخرج إقرارات القيمة المضافة من {lat}2022{/lat} إلى {lat}2025{/lat} لكل تسجيل ضريبي، وحدد المنشآت التي تتجاوز {lat}187,500{/lat} ريال، وأحصِ كل نقاط الإصدار (النظام، ونقاط البيع، والفروع، والإشعارات الدائنة اليدوية).',
        'الأسبوع الأول، البيانات الأساسية: صحح بيانات المنشأة (الاسم النظامي بالعربية، والرقم الضريبي، والسجل التجاري، والعنوان الوطني)، ونظّف بيانات العملاء من المنشآت بما فيها أرقامهم الضريبية وعناوينهم.',
        'الأسبوع الثاني، الحل: تأكد أن نظامك أو مزودك يدعم الربط في المرحلة الثانية، وحدد طريقة التعامل مع كل نقطة إصدار. وإن كنت تنوي تغيير النظام فافعله الآن أو أجّله إلى ما بعد الربط؛ ولا تجمع الاثنين في اللحظة الأخيرة.',
        'الأسبوعان الثالث والرابع، الإعداد والربط: اضبط أنواع الفواتير ورموز الضريبة ومسارات الإشعارات الدائنة، ثم اربط كل وحدة إصدار في بيئة المحاكاة لدى الهيئة.',
        'الأسبوعان الرابع والخامس، الاختبار: أصدر فواتير قياسية ومبسطة تجريبية وإشعارات دائنة ومدينة، وعالج كل رفض وتحذير، واختبر نقاط البيع منفصلة.',
        'الأسبوع السادس، الانتقال: انتقل إلى بيئة الإنتاج في تاريخ محدد قبل الموعد، مع شخص يراجع ردود منصة فاتورة يوميًا.',
        'الأسبوعان السابع والثامن، الاستقرار: عالج الفواتير المرفوضة والتحذيرات يوميًا، وطابق الفواتير الصادرة مع الدفاتر، ووثّق الإجراء لإقرار القيمة المضافة القادم.',
        'من أول إقرار بعد الربط: أجرِ المطابقة الثلاثية الشهرية بين الإقرار وسجلات منصة فاتورة والدفتر العام.'
      ] },
      { p: 'وإن كنت مجموعة تضيف فرعًا أو شركة تابعة دخلت النطاق حديثًا، فالخطر مختلف: ربط الشركة الأم يعمل غالبًا، لكن المنشأة الجديدة تُضبط على عجل وترث إعدادات لا تناسبها. فراجعها كمشروع مستقل.' },
      { h2: 'ما الذي يجب أن يفحصه مستخدمو Odoo؟' },
      { p: 'يوفر {lat}Odoo{/lat} حزمة سعودية أصلية للفوترة الإلكترونية. وتصف وثائقه الرسمية ربط كل دفتر مبيعات على حدة برمز تحقق لمرة واحدة ({lat}OTP{/lat}) يُستخرج من بوابة فاتورة، والاختبار أولًا، ثم الانتقال إلى الإنتاج. وأهم النقاط:' },
      { ul: [
        'يُربط كل دفتر مبيعات منفصلًا، وتُلغى الدفاتر غير المستخدمة في بوابة فاتورة حتى لا تبقى نشطة.',
        'تنتهي صلاحية رمز التحقق بسرعة (تذكر وثائق {lat}Odoo{/lat} أنها {lat}60{/lat} دقيقة)، فاستخرجه حين يكون المسؤول عن الإعداد جاهزًا.',
        'توثق نسخة {lat}Odoo 19{/lat} ثلاث بيئات: التجربة ({lat}Sandbox{/lat})، والمحاكاة (ما قبل الإنتاج)، والإنتاج. فواتير المحاكاة لا تُعد صحيحة نظامًا، أما فواتير الإنتاج فتُعد كذلك.',
        'الانتقال إلى وضع الإنتاج لا رجعة فيه بعد إرسال أول فاتورة، فأكمل الاختبار أولًا. ويوصي {lat}Odoo{/lat} باختبار المحاكاة على نسخة مكررة من قاعدة بيانات الإنتاج.',
        'أكمل كل حقول المنشأة قبل الربط؛ إذ تنبه وثائق {lat}Odoo{/lat} إلى أن نقص البيانات يؤدي إلى الرفض، وتذكر حدًا قدره {lat}63{/lat} حرفًا لاسم المنشأة المستخدم.',
        'نقاط البيع مسار مستقل عن فوترة المكاتب؛ فاختبر الفواتير المبسطة منها قبل الانتقال.'
      ] },
      { p: 'وتسرد [[blog/zatca-phase-two-odoo-checklist/|قائمة تحقق المرحلة الثانية من {lat}ZATCA{/lat} على {lat}Odoo{/lat}]] خطوات الإعداد بالتفصيل. وتوجد كذلك وحدات من طرف ثالث؛ فإن استخدمت إحداها فتأكد من الجهة التي تدعمها، واختبرها في المحاكاة كأي حل آخر.' },
      { h2: 'ماذا يحدث إن فاتك الموعد؟' },
      { p: 'تفويت موعد الربط يعرض المنشأة لمخالفات الفوترة الإلكترونية. ووفق إطار المخالفات لدى الهيئة يبدأ كثير منها بتنبيه ومهلة للتصحيح، ثم تُطبق الغرامات وتزداد عند التكرار. وتجد أنواع الغرامات وطريقة الاستعداد للفحص في [[blog/saudi-zatca-penalties-audit-readiness/|غرامات الهيئة والاستعداد للفحص]]. والغرامة جزء من التكلفة فقط: فالمشتري الذي لا يستلم فاتورة معتمدة قد يؤخر السداد، والفواتير المرفوضة تولد عمل مطابقة في كل شهر.' },
      { quote: 'الموعد يخص الربط، لكن الاختبار الحقيقي يأتي بعد شهر، حين يجب أن يتطابق أول إقرار مع ما تعرفه منصة فاتورة مسبقًا.' },
      { h2: 'كيف تتسق الموجة 25 مع بقية مواعيد الامتثال؟' },
      { p: 'بالنسبة للشركات التي تنتهي سنتها في ديسمبر، تقع الموجة {lat}25{/lat} في أكثر الأرباع ازدحامًا: مبادرة إلغاء الغرامات تنتهي في {lat}31{/lat} ديسمبر {lat}2026{/lat}، وقواعد توثيق أسعار التحويل للمكلفين بالزكاة تتغير للسنوات التي تبدأ في {lat}1{/lat} يناير {lat}2027{/lat}، والإقرار الزكوي عن {lat}2026{/lat} مستحق قبل {lat}30{/lat} أبريل {lat}2027{/lat}. وننشر دليلين مفصلين لهما هذا الشهر ومطلع {lat}2027{/lat}. وابنِ تقويمًا واحدًا لكل موعد فيه مسؤول، بدل التعامل مع كل موعد عند وصوله.' },
      { p: 'تدعم {lat}MFT{/lat} المنشآت في السعودية بمراجعات جاهزية الفوترة الإلكترونية و[[services/odoo-erp/|تطبيق {lat}Odoo{/lat} وإعداد الربط مع الهيئة]]، ويراجع [[services/tax-solutions/|فريق الحلول الضريبية]] مطابقة القيمة المضافة بعد الربط.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة نظامية أو ضريبية. معايير الموجات ومواعيدها ومتطلباتها الفنية تحددها الهيئة وقد تتغير؛ فتحقق من وضعك ومن القواعد السارية على بوابة الهيئة.' }
    ],
    faq: [
      { q: 'كانت إيراداتنا أقل من {lat}187,500{/lat} ريال من {lat}2022{/lat} إلى {lat}2024{/lat} وأعلى منها في {lat}2025{/lat}. هل نحن ضمن الموجة {lat}25{/lat}؟', a: 'وفق إعلان الهيئة كما لخصته {lat}EY{/lat} و{lat}KPMG{/lat} و{lat}Grant Thornton{/lat}، نعم: يكفي تجاوز الحد في أي سنة من {lat}2022{/lat} أو {lat}2023{/lat} أو {lat}2024{/lat} أو {lat}2025{/lat}، والموجة {lat}25{/lat} أول موجة تحتسب إيرادات {lat}2025{/lat}. وتحقق من الهيئة إن لم يصلك إشعار.' },
      { q: 'هل الحد مبني على إجمالي الإيرادات أم الإيرادات الخاضعة للضريبة؟', a: 'مبني على الإيرادات الخاضعة لضريبة القيمة المضافة. ابدأ من إقراراتك لكل سنة وطابقها مع القوائم المالية. وقد لا تُحتسب الإيرادات المعفاة أو الخارجة عن النطاق، فاسأل مستشارك إن كان جزء كبير من دخلك كذلك.' },
      { q: 'لم يصلنا إشعار من الهيئة. هل نتجاهل الموجة {lat}25{/lat}؟', a: 'لا. ذكرت الهيئة أنها تبلغ المكلفين المستهدفين، لكن الالتزام يتبع المعايير. فإن تجاوزت أرقامك الحد فخطط للربط قبل {lat}1{/lat} فبراير {lat}2027{/lat} وتواصل مع الهيئة لتأكيد وضعك.' },
      { q: 'هل يدعم {lat}Odoo{/lat} المرحلة الثانية؟', a: 'تصف وثائق {lat}Odoo{/lat} الرسمية حزمة سعودية أصلية للفوترة الإلكترونية، فيها ربط الدفاتر برمز تحقق، وبيئة محاكاة للاختبار، ووضع إنتاج. وجودة الإعداد هي التي تحدد اعتماد الفواتير، فاختبر في المحاكاة قبل الإنتاج.' },
      { q: 'هل ستكون هناك موجة {lat}26{/lat}؟', a: 'لم تعلن الهيئة عنها حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}. وقد ذكرت أنها تبلغ الموجات اللاحقة قبل موعد ربطها بستة أشهر على الأقل، وثبت أن القول بأن الموجة {lat}24{/lat} هي الأخيرة لم يكن صحيحًا. فتابع إعلانات الهيئة.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: الموجة الخامسة والعشرون للربط والتكامل', url: 'https://zatca.gov.sa/ar/MediaCenter/News/Pages/Wave25-E-invoicing.aspx' },
      { label: '{lat}EY{/lat}، {lat}Saudi Arabia announces 25th wave of Phase 2 e-invoicing integration{/lat}', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration' },
      { label: '{lat}KPMG{/lat}، {lat}Saudi Arabia: e-invoicing mandatory for taxpayers with revenue above SAR 187,500{/lat}', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/07/saudi-arabia-e-invoicing-mandatory-for-taxpayers-with-revenue-above-sar-187500.html' },
      { label: '{lat}Grant Thornton{/lat} السعودية، {lat}ZATCA announces Wave 25 of e-invoicing{/lat}', url: 'https://www.grantthornton.sa/insights/articles-and-publications/ZATCA_announces_wave_25_of_e-Invoicing_in_saudi_arabia/' },
      { label: '{lat}EY{/lat}، {lat}Saudi Arabia announces 24th wave of Phase 2 e-invoicing integration{/lat}', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-announces-24th-wave-of-phase-2-e-invoicing-integration' },
      { label: '{lat}Odoo{/lat}، وثائق الحزمة السعودية {lat}(Odoo 19.0){/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: مخالفات الفوترة الإلكترونية وغراماتها', url: 'https://zatca.gov.sa/ar/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx' }
    ]
  }
};
