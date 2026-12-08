// 24. ZATCA penalties and audit readiness: penalty types, how a review works, records and reconciliations to keep
module.exports = {
  en: {
    slug: 'saudi-zatca-penalties-audit-readiness',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing three documents, the VAT return, the e-invoice record and the ledger, joined under a magnifying glass, with the point where they reconcile marked by a cyan check on the golden line.' },
    date: '2026-11-30',
    updated: '2026-12-08',
    title: 'ZATCA penalties and audit readiness: how to stay ready for a review',
    metaTitle: 'ZATCA Penalties and Audit Readiness Checklist',
    dek: 'Most ZATCA penalties are not about tax rates; they are about dates, documents and reconciliations. Here are the main penalty types for VAT, zakat and e-invoicing, how a ZATCA review works, and the readiness checklist we use.',
    description: 'ZATCA penalties for VAT, zakat, withholding tax and e-invoicing, how a ZATCA review or field visit works, records, reconciliations and a readiness checklist.',
    keywords: [
      'ZATCA penalties',
      'ZATCA audit readiness checklist',
      'VAT penalties in Saudi Arabia',
      'e-invoicing violations and fines Saudi Arabia',
      'ZATCA field visit',
      'VAT record retention Saudi Arabia'
    ],
    about: ['Zakat, Tax and Customs Authority (ZATCA)', 'Saudi VAT Law and Implementing Regulations', 'FATOORA e-invoicing', 'Income Tax Law (withholding tax)', 'Implementing Regulations for Zakat Collection'],
    answer: 'ZATCA penalties fall into four groups: late registration, late filing, late payment and incorrect returns, plus specific e-invoicing violations that usually start with a warning and escalate on repetition. Staying audit-ready means filing on time, keeping records for the periods the law sets, reconciling the VAT return to FATOORA and the ledger every month, keeping zakat base workings, and correcting errors voluntarily before ZATCA finds them.',
    takeaways: [
      'ZATCA has stated that late VAT returns attract a penalty of 5% to 25% of the tax due, and late withholding tax payment 1% of the unpaid tax for every thirty days.',
      'Many e-invoicing violations start with a warning and escalate to fines on repetition under ZATCA’s violations framework.',
      'ZATCA’s invoicing and records guideline sets a general VAT record retention period of six years, with longer periods for some assets; zakat and income tax assessments can reach back five years, and longer in specified cases.',
      'The single most useful readiness control is a monthly three-way reconciliation: VAT return, FATOORA and the general ledger.',
      'As of 8 December 2026, eligible fines can still be waived under the initiative that ends on 31 December 2026; no extension has been announced, and ZATCA says any later extension will not cover returns due after 30 June 2026.'
    ],
    body: [
      { p: 'Finance teams in Saudi Arabia often treat ZATCA penalties as bad luck. In our experience they are mostly predictable: a return filed a day late, an e-invoice that was rejected and never reissued, a withholding tax payment nobody owned, a ledger that cannot explain the VAT return. This article sets out the main ZATCA penalty types for VAT, zakat, withholding tax and e-invoicing, how a ZATCA review works, which records and reconciliations to keep, how voluntary correction works, and a readiness checklist, as of 30 November 2026.' },
      { p: 'It is part of a research series that starts with [[blog/saudi-zakat-tax-problems-legal-solutions/|zakat and tax problems in Saudi Arabia and their legal solutions]].' },
      { h2: 'What are the main ZATCA penalties?' },
      { p: 'The main ZATCA penalties are fines for late registration, late filing, late payment and incorrect returns, and fines for specific violations such as e-invoicing breaches. A ZATCA penalty is a financial sanction set by law for failing a zakat or tax obligation; it is separate from, and added to, the tax itself. The table describes each type without currency amounts; the amounts and ceilings are in the laws and in ZATCA’s violations guidance.' },
      { table: {
        caption: 'Main ZATCA penalty types and how to avoid them (as of 30 November 2026)',
        head: ['Area', 'Penalty type', 'How the law describes it', 'How to avoid it'],
        rows: [
          ['VAT registration', 'Late registration', 'A fixed fine set by law', 'Monitor taxable supplies against the registration threshold every month'],
          ['VAT return', 'Late filing', '5% to 25% of the tax due, according to ZATCA', 'Close the VAT period on a fixed calendar with a backup preparer'],
          ['VAT payment', 'Late payment', 'A percentage of the unpaid tax for each month or part of a month of delay', 'Pay on filing; never file without a funded payment'],
          ['VAT return accuracy', 'Incorrect return', 'A fine linked to the difference between the tax declared and the tax due', 'Monthly reconciliation and voluntary correction of errors'],
          ['VAT, other violations', 'Breach of other provisions', 'A fine up to a ceiling set in the VAT Law, applied by ZATCA’s violations classification', 'Follow ZATCA’s invoicing and records guideline'],
          ['E-invoicing', 'Not issuing, not storing or not integrating e-invoices, missing required fields', 'Usually a warning first, then fines that rise with repetition', 'Daily review of rejected and warning invoices'],
          ['Withholding tax', 'Late payment', '1% of the unpaid tax for every thirty days of delay, according to ZATCA', 'Monthly WHT return owned by one person, due on the 10th'],
          ['Zakat and income tax', 'Late or missing return', 'Fines under the Income Tax Law and the zakat rules, and possible estimated assessment', 'File within 120 days of year-end with reconciled workings']
        ]
      } },
      { p: 'Penalties for tax evasion are a separate and heavier category under the VAT Law and are excluded from the fines exemption initiative. Never treat an error as evasion in your own records or correspondence; describe it accurately as an error, a difference or a disputed position.' },
      { h2: 'How does a ZATCA review or field visit work?' },
      { p: 'A ZATCA review usually takes one of two forms: a desk examination of filed returns, or a field visit to the business premises. ZATCA’s guideline on examination, assessment, correction and objection describes how it examines returns, requests information and issues assessments for VAT. Field visits typically check invoicing, e-invoicing and record-keeping on site.' },
      { ol: [
        'Selection: ZATCA selects a return or a business, often on risk indicators such as refunds, unusual ratios or mismatches between data sources.',
        'Information request: ZATCA asks for documents, reconciliations or explanations, with a deadline for the response.',
        'Examination or visit: ZATCA reviews the documents, and on a field visit checks invoices, systems and records on site.',
        'Findings: ZATCA issues an assessment, a correction or a fine, or closes the review.',
        'Response: the company accepts, corrects or objects within the statutory period, following [[blog/saudi-zatca-objection-appeal-gstc/|the ZATCA objection and appeal path]].'
      ] },
      { p: 'Assessments can reach back years. Professional summaries of the Income Tax Law describe a general period of five years from the filing deadline, extended to ten years in specified cases such as non-filing, and the VAT Law and Zakat Regulations have their own periods. Plan your records on that horizon.' },
      { h2: 'What records must a company keep, and for how long?' },
      { p: 'A company must keep the records that support every return, for at least the period the law sets. ZATCA’s Guideline for Tax Invoicing and Records under VAT Provisions sets a general retention period of six years for VAT invoices, books and records, with longer periods for records relating to capital assets and real estate. For zakat and income tax, keep the books, the audited financial statements and the workings at least as long as an assessment can still be made.' },
      { ul: [
        'Tax invoices, credit and debit notes, and the FATOORA submission records.',
        'Import and export documents and customs declarations.',
        'Contracts, especially with related parties, non-residents and for real estate.',
        'General ledger, trial balances, sub-ledgers and the audited financial statements.',
        'Zakat base and tax computation workings, with the mapping from each account.',
        'Withholding tax returns, payment evidence and residency certificates for treaty claims.',
        'Every ZATCA notice, response and decision, indexed by tax and period.'
      ] },
      { h2: 'Which reconciliations keep a company audit-ready?' },
      { p: 'Four reconciliations do most of the work, and each should be prepared monthly or at each period end and kept with its evidence.' },
      { table: {
        caption: 'Reconciliations that keep a company ready for a ZATCA review',
        head: ['Reconciliation', 'What it compares', 'How often', 'What it catches'],
        rows: [
          ['VAT three-way', 'VAT return vs FATOORA records vs general ledger, for output and input VAT', 'Every VAT period', 'Unreported or rejected invoices, credit notes without reference, posting errors'],
          ['Input VAT support', 'Input VAT claimed vs valid tax invoices, by supplier and expense type', 'Every VAT period', 'Missing invoices, blocked categories, invoices not in the company’s name'],
          ['Withholding tax', 'Payments to non-residents in the ledger vs the WHT return', 'Monthly', 'Missed or under-withheld payments, wrong rates, missing treaty evidence'],
          ['Zakat base and tax computation', 'Each addition, deduction and adjustment vs the trial balance and audited statements', 'Quarterly draft, annual final', 'Misclassified balances, unsupported deductions, wrong ownership split']
        ]
      } },
      { p: 'If you run Odoo, the VAT three-way reconciliation starts from the steps in our [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist for Odoo]], and the zakat base draft fits into the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist for Egypt and Saudi Arabia]].' },
      { h2: 'How does voluntary correction work, and does it reduce penalties?' },
      { p: 'Voluntary correction is the mechanism in the VAT Implementing Regulations by which a registrant that discovers an error in a filed return notifies ZATCA and corrects it; ZATCA’s guideline on examination and correction describes it as a notification by the taxable person of an error in a filed return. The regulations set when an error must be notified and when it can be corrected in a later return, so read the current text before choosing a route.' },
      { p: 'Correcting an error yourself is generally better than waiting for ZATCA to find it, because the error is then on your terms and your evidence. A correction can still carry a fine under the rules; under the fines exemption initiative, VAT return correction fines are among the categories covered for eligible periods, according to ZATCA and KPMG. As of 30 November 2026 the initiative runs to 31 December 2026, excludes fines on returns due after 30 June 2026, and requires principal tax to be paid. Recent changes are summarised in [[blog/saudi-new-laws-2025-2026-companies/|what changed for companies in 2025 and 2026]].' },
      { h2: 'Before 31 December 2026 and after: what happens to the fines cancellation initiative?' },
      { p: 'As of 8 December 2026, the fines cancellation initiative runs until 31 December 2026. ZATCA announced on 29 June 2026 the Minister of Finance’s decision to extend it for six months, from 1 July to 31 December 2026, for taxpayers under the tax laws ZATCA administers. No further extension had been announced as of 8 December 2026, and ZATCA has stated that if the initiative is extended beyond 31 December 2026, any later extension will not cover fines associated with any return due for submission after 30 June 2026.' },
      { table: {
        caption: 'Fines cancellation initiative: terms as published (as of 8 December 2026)',
        head: ['Point', 'What ZATCA and the Big Four report'],
        rows: [
          ['Period', '1 July to 31 December 2026 (latest extension, announced 29 June 2026)'],
          ['Fines covered', 'Late registration, late payment and late filing fines across the tax laws, and VAT return correction fines'],
          ['Fines excluded', 'Fines for tax evasion, fines under Article 45 of the VAT Law, and fines already paid before the initiative'],
          ['Returns covered', 'KPMG reads the current round as excluding fines on returns due after 30 June 2026; ZATCA states this exclusion for any extension after 31 December 2026'],
          ['Conditions', 'Be registered, file every outstanding return and pay the principal tax by 31 December 2026; an instalment plan can be requested, and KPMG notes late payment fines on instalments due after 31 December 2026 under an approved plan can also be waived'],
          ['E-invoicing fines', 'An earlier round named e-invoicing field inspection fines; the latest announcement as reported does not, so confirm with ZATCA before relying on a waiver for them']
        ]
      } },
      { p: 'Before 31 December 2026, a company with old fines should:' },
      { ol: [
        'Pull the list of fines and unpaid balances from the ZATCA portal for every tax, and match each fine to its return and period.',
        'File every return that is still outstanding, including nil returns, and correct known VAT errors through the voluntary correction route.',
        'Pay the principal tax, or request an instalment plan while the initiative is still open, and keep the request and approval.',
        'Check that the waiver has been applied on the portal after payment, and keep evidence for each period.',
        'Do not wait for an extension: even if there is one, ZATCA has said it will not cover returns due after 30 June 2026.'
      ] },
      { p: 'After 31 December 2026, unless ZATCA announces otherwise, fines apply in full under the laws, and the only protection is the discipline described in this article: file and pay on time, reconcile monthly and correct errors yourself. If the initiative is extended again, it will help only with fines on returns that fell due by 30 June 2026. Confirm the final position on ZATCA’s news page or through its call centre before deciding.' },
      { quote: 'ZATCA rarely asks a question your reconciliations cannot answer. The risk is the question nobody reconciled for.' },
      { h2: 'What is a ZATCA audit readiness checklist?' },
      { p: 'A ZATCA audit readiness checklist is a short list of controls that, if evidenced every period, lets a company answer a ZATCA review within days instead of weeks. This is the one we use.' },
      { ul: [
        'A compliance calendar for VAT, withholding tax, zakat, income tax, RETT and transfer pricing, with an owner and a backup for every date.',
        'VAT three-way reconciliation signed off every period.',
        'Rejected and warning e-invoices cleared daily, with the reason recorded.',
        'Input VAT reviewed by supplier and expense type against valid invoices and blocked categories.',
        'Non-resident flag in the vendor master; WHT return reconciled to foreign payments monthly.',
        'Zakat base drafted quarterly and mapped account by account.',
        'An indexed archive of invoices, contracts, returns and ZATCA correspondence, retained for the legal periods.',
        'A rule that every ZATCA notice is logged on the day it arrives, with its response deadline.',
        'A list of open errors and the decision taken on each: correct, disclose or document.'
      ] },
      { p: 'MFT’s [[services/tax-solutions/|tax solutions team]] runs readiness reviews against this checklist for companies in Saudi Arabia.' },
      { p: 'This article is general information as of 30 November 2026, not legal or tax advice for a specific case. Penalty amounts, retention periods and procedures are set by law and can change; confirm them in ZATCA’s current publications or with a licensed adviser.' }
    ],
    faq: [
      { q: 'Does ZATCA always fine an e-invoicing error immediately?', a: 'Not always. Under ZATCA’s violations framework, many e-invoicing violations start with a warning and a period to correct, and fines apply and rise if the violation is repeated. The classification depends on the violation, so read the notice carefully and correct within the period it gives.' },
      { q: 'How long should a Saudi company keep VAT invoices?', a: 'ZATCA’s Guideline for Tax Invoicing and Records under VAT Provisions sets a general retention period of six years, with longer periods for records relating to capital assets and real estate. Keep zakat and income tax records for at least as long as an assessment can be made.' },
      { q: 'What triggers a ZATCA review?', a: 'ZATCA does not publish a full list, but common triggers include refund claims, mismatches between VAT returns and e-invoicing data, unusual ratios compared with the sector, late or missing returns, and information from other government data. A company whose data sources agree is less likely to be questioned.' },
      { q: 'Can penalties be objected to?', a: 'Yes. A fine is a ZATCA decision and can be objected to within 60 days from the day following notification under the committee procedures, following the same path as an assessment. Pay or settle any amount you do not dispute.' },
      { q: 'Is a voluntary correction an admission of wrongdoing?', a: 'No. It is a mechanism provided in the VAT Implementing Regulations to correct an error in a filed return. Describe it accurately as an error and keep the evidence of how it arose and how it was corrected.' }
    ],
    sources: [
      { label: 'ZATCA, VAT Violations and Penalties (guideline)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/VAT%20Violations%20Penalties_EN.pdf' },
      { label: 'ZATCA, news: e-invoicing violations and fines', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx' },
      { label: 'ZATCA, Zakat Declaration and Tax Returns Calendar', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'ZATCA, Guideline for Tax Invoicing and Records under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'ZATCA, Guideline: Examination, Assessment, Correction and Objection on VAT Decisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-Examination-Assessment-Correction-Objection-on-VAT-Decision.pdf' },
      { label: 'ZATCA, news: the Minister of Finance extends the Exemption of Fines Initiative (June 2026)', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Fines-Exemption-June-2026.aspx' },
      { label: 'ZATCA, news: cancellation of fines initiative, December 2026', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Cancellation-of-fines-Dec-2026.aspx' },
      { label: 'KPMG, Extension of the tax amnesty scheme until 31 December 2026', url: 'https://kpmg.com/sa/en/insights/tax-insights/extension-of-the-tax-amnesty-scheme-until-31-december-2026.html' },
      { label: 'PwC, Extension in the timelines of tax amnesty until 31 December 2026', url: 'https://www.pwc.com/m1/en/tax/documents/2026/extension-in-the-timelines-of-tax-amnesty-until-31-december-2026.pdf' },
      { label: 'Deloitte Middle East, ZATCA tax amnesty initiative', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/zatca-tax-amnesty-initiative.html' }
    ]
  },
  ar: {
    slug: 'saudi-zatca-penalties-audit-readiness',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر ثلاث وثائق، إقرار القيمة المضافة وسجل الفواتير الإلكترونية والدفتر العام، مجتمعة تحت عدسة مكبرة، ونقطة تطابقها مميزة بعلامة صح سماوية على الخط الذهبي.' },
    date: '2026-11-30',
    updated: '2026-12-08',
    title: 'غرامات هيئة الزكاة والضريبة والجمارك وكيف تستعد للفحص الضريبي',
    metaTitle: 'غرامات هيئة الزكاة والضريبة والاستعداد للفحص',
    dek: 'معظم غرامات الهيئة لا علاقة لها بنسب الضريبة، بل بالمواعيد والمستندات والمطابقات. إليك أنواع الغرامات الرئيسية في القيمة المضافة والزكاة والفوترة الإلكترونية، وكيف يجري الفحص، وقائمة الجاهزية التي نستخدمها.',
    description: 'غرامات هيئة الزكاة والضريبة والجمارك في القيمة المضافة والزكاة والاستقطاع والفوترة الإلكترونية، وكيف يجري الفحص والزيارة الميدانية، والسجلات والمطابقات، والتصحيح الطوعي، وقائمة جاهزية.',
    keywords: [
      'غرامات هيئة الزكاة والضريبة والجمارك',
      'غرامات ضريبة القيمة المضافة في السعودية',
      'مخالفات الفوترة الإلكترونية وغراماتها',
      'الاستعداد للفحص الضريبي',
      'الزيارات الميدانية لهيئة الزكاة والضريبة',
      'مدة الاحتفاظ بالفواتير والسجلات الضريبية'
    ],
    about: ['هيئة الزكاة والضريبة والجمارك', 'نظام ضريبة القيمة المضافة ولائحته التنفيذية', 'الفوترة الإلكترونية (فاتورة)', 'نظام ضريبة الدخل (ضريبة الاستقطاع)', 'اللائحة التنفيذية لجباية الزكاة'],
    answer: 'تنقسم غرامات هيئة الزكاة والضريبة والجمارك إلى أربع مجموعات: التأخر في التسجيل، والتأخر في تقديم الإقرار، والتأخر في السداد، وعدم صحة الإقرار، إضافة إلى مخالفات الفوترة الإلكترونية التي تبدأ غالبًا بالتنبيه وتتدرج عند التكرار. والجاهزية للفحص تعني التقديم في الموعد، والاحتفاظ بالسجلات للمدد النظامية، ومطابقة إقرار القيمة المضافة مع منصة فاتورة والدفاتر شهريًا، والاحتفاظ بأوراق الوعاء الزكوي، وتصحيح الأخطاء طوعًا قبل أن تكتشفها الهيئة.',
    takeaways: [
      'أعلنت الهيئة أن التأخر في إقرارات القيمة المضافة يترتب عليه غرامة من {lat}5%{/lat} إلى {lat}25%{/lat} من الضريبة المستحقة، والتأخر في سداد ضريبة الاستقطاع {lat}1%{/lat} من الضريبة غير المسددة عن كل ثلاثين يومًا.',
      'كثير من مخالفات الفوترة الإلكترونية يبدأ بالتنبيه ثم يتدرج إلى الغرامة عند التكرار وفق إطار المخالفات لدى الهيئة.',
      'يحدد دليل الهيئة للفواتير والسجلات مدة عامة للاحتفاظ بسجلات القيمة المضافة قدرها ست سنوات، ومددًا أطول لبعض الأصول؛ ويمتد الربط الزكوي والضريبي إلى خمس سنوات وأكثر في حالات محددة.',
      'أنفع ضابط للجاهزية مطابقة ثلاثية شهرية: إقرار القيمة المضافة ومنصة فاتورة والدفتر العام.',
      'حتى {lat}8{/lat} ديسمبر {lat}2026{/lat} ما زال إلغاء الغرامات المؤهلة ممكنًا ضمن المبادرة التي تنتهي في {lat}31{/lat} ديسمبر {lat}2026{/lat}؛ ولم يُعلن تمديد، وتذكر الهيئة أن أي تمديد لاحق لن يشمل الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}.'
    ],
    body: [
      { p: 'كثيرًا ما تتعامل الإدارات المالية في السعودية مع غرامات الهيئة كأنها سوء حظ. وتجربتنا أنها في معظمها متوقعة: إقرار قُدم متأخرًا يومًا، وفاتورة إلكترونية رُفضت ولم يُعد إصدارها، ودفعة استقطاع لم يتولها أحد، ودفاتر لا تفسر إقرار القيمة المضافة. يعرض هذا المقال أنواع غرامات الهيئة الرئيسية في القيمة المضافة والزكاة والاستقطاع والفوترة الإلكترونية، وكيف يجري الفحص، وأي السجلات والمطابقات يجب الاحتفاظ بها، وكيف يعمل التصحيح الطوعي، مع قائمة جاهزية، كما في {lat}30{/lat} نوفمبر {lat}2026{/lat}.' },
      { p: 'وهو جزء من سلسلة بحثية تبدأ بمقال [[blog/saudi-zakat-tax-problems-legal-solutions/|مشاكل الزكاة والضرائب في السعودية وحلولها النظامية]].' },
      { h2: 'ما أبرز غرامات هيئة الزكاة والضريبة والجمارك؟' },
      { p: 'أبرز غرامات الهيئة غرامات التأخر في التسجيل والتقديم والسداد وعدم صحة الإقرار، وغرامات مخالفات محددة كمخالفات الفوترة الإلكترونية. والغرامة الضريبية جزاء مالي يحدده النظام على الإخلال بالتزام زكوي أو ضريبي، وهي منفصلة عن الضريبة نفسها وتُضاف إليها. يصف الجدول كل نوع دون مبالغ نقدية؛ فالمبالغ والحدود القصوى في الأنظمة وفي أدلة المخالفات لدى الهيئة.' },
      { table: {
        caption: 'أنواع غرامات الهيئة الرئيسية وكيف تتجنبها (كما في {lat}30{/lat} نوفمبر {lat}2026{/lat})',
        head: ['المجال', 'نوع الغرامة', 'كيف يصفها النظام', 'كيف تتجنبها'],
        rows: [
          ['التسجيل في القيمة المضافة', 'التأخر في التسجيل', 'غرامة مقطوعة يحددها النظام', 'مراقبة التوريدات الخاضعة مقابل حد التسجيل كل شهر'],
          ['إقرار القيمة المضافة', 'التأخر في التقديم', 'من {lat}5%{/lat} إلى {lat}25%{/lat} من الضريبة المستحقة، بحسب الهيئة', 'إقفال الفترة الضريبية بتقويم ثابت ومُعِدّ بديل'],
          ['سداد القيمة المضافة', 'التأخر في السداد', 'نسبة من الضريبة غير المسددة عن كل شهر أو جزء منه', 'السداد مع التقديم؛ لا تقديم دون تمويل السداد'],
          ['صحة إقرار القيمة المضافة', 'إقرار غير صحيح', 'غرامة مرتبطة بالفرق بين الضريبة المقرّة والضريبة المستحقة', 'مطابقة شهرية وتصحيح طوعي للأخطاء'],
          ['القيمة المضافة، مخالفات أخرى', 'مخالفة أحكام أخرى', 'غرامة بحد أقصى يحدده النظام، وفق تصنيف المخالفات لدى الهيئة', 'الالتزام بدليل الهيئة للفواتير والسجلات'],
          ['الفوترة الإلكترونية', 'عدم إصدار الفواتير إلكترونيًا أو حفظها أو ربطها، أو نقص الحقول المطلوبة', 'تنبيه أولًا غالبًا، ثم غرامات تزداد بالتكرار', 'متابعة يومية للفواتير المرفوضة والتحذيرات'],
          ['ضريبة الاستقطاع', 'التأخر في السداد', '{lat}1%{/lat} من الضريبة غير المسددة عن كل ثلاثين يومًا، بحسب الهيئة', 'إقرار استقطاع شهري يتولاه شخص واحد، موعده يوم {lat}10{/lat}'],
          ['الزكاة وضريبة الدخل', 'التأخر في الإقرار أو عدم تقديمه', 'غرامات وفق نظام ضريبة الدخل وأحكام الزكاة، واحتمال الربط التقديري', 'التقديم خلال {lat}120{/lat} يومًا من نهاية السنة بأوراق عمل مطابقة']
        ]
      } },
      { p: 'أما غرامات التهرب الضريبي ففئة مستقلة وأشد في نظام القيمة المضافة، ومستثناة من مبادرة إلغاء الغرامات. ولا تصف أي خطأ بأنه تهرب في سجلاتك أو مراسلاتك؛ صِفه بدقة: خطأ، أو فرق، أو مركز محل خلاف.' },
      { h2: 'كيف يجري الفحص الضريبي أو الزيارة الميدانية من الهيئة؟' },
      { p: 'يأخذ فحص الهيئة عادة إحدى صورتين: فحص مكتبي للإقرارات المقدمة، أو زيارة ميدانية لمقر المنشأة. ويصف دليل الهيئة للفحص والربط والتصحيح والاعتراض كيف تفحص إقرارات القيمة المضافة وتطلب المعلومات وتصدر الربوط. وتتحقق الزيارات الميدانية عادة من الفواتير والفوترة الإلكترونية وحفظ السجلات في الموقع.' },
      { ol: [
        'الاختيار: تختار الهيئة إقرارًا أو منشأة، غالبًا بناءً على مؤشرات خطر كطلبات الاسترداد أو النسب غير المعتادة أو عدم التطابق بين مصادر البيانات.',
        'طلب المعلومات: تطلب الهيئة مستندات أو مطابقات أو إيضاحات بمهلة للرد.',
        'الفحص أو الزيارة: تراجع الهيئة المستندات، وفي الزيارة الميدانية تتحقق من الفواتير والأنظمة والسجلات في الموقع.',
        'النتائج: تصدر الهيئة ربطًا أو تصحيحًا أو غرامة، أو تغلق الفحص.',
        'الرد: تقبل الشركة أو تصحح أو تعترض في المدة النظامية، وفق [[blog/saudi-zatca-objection-appeal-gstc/|مسار الاعتراض على قرارات الهيئة والاستئناف]].'
      ] },
      { p: 'وقد يمتد الربط إلى سنوات سابقة. تصف ملخصات مهنية لنظام ضريبة الدخل مدة عامة قدرها خمس سنوات من الموعد النظامي للإقرار، تمتد إلى عشر سنوات في حالات محددة كعدم التقديم، ولنظام القيمة المضافة ولائحة الزكاة مددهما الخاصة. فخطط لسجلاتك على هذا الأفق.' },
      { h2: 'ما السجلات التي يجب الاحتفاظ بها، وإلى متى؟' },
      { p: 'يجب على الشركة الاحتفاظ بالسجلات التي تسند كل إقرار، للمدة التي يحددها النظام على الأقل. ويحدد دليل الهيئة للفواتير الضريبية والسجلات وفق أحكام القيمة المضافة مدة عامة قدرها ست سنوات للفواتير والدفاتر والسجلات، ومددًا أطول للسجلات المتعلقة بالأصول الرأسمالية والعقارات. وفي الزكاة وضريبة الدخل، احتفظ بالدفاتر والقوائم المراجعة وأوراق العمل ما دام الربط ممكنًا على الأقل.' },
      { ul: [
        'الفواتير الضريبية والإشعارات الدائنة والمدينة وسجلات الإرسال إلى منصة فاتورة.',
        'مستندات الاستيراد والتصدير والبيانات الجمركية.',
        'العقود، وبخاصة مع الأطراف ذات العلاقة وغير المقيمين وعقود العقار.',
        'الدفتر العام وموازين المراجعة والدفاتر المساعدة والقوائم المالية المراجعة.',
        'أوراق عمل الوعاء الزكوي والحساب الضريبي، مع ربط كل حساب.',
        'إقرارات الاستقطاع وإثبات السداد وشهادات الإقامة لمطالبات الاتفاقيات.',
        'كل إشعار من الهيئة وكل رد وقرار، مفهرسة حسب الضريبة والفترة.'
      ] },
      { h2: 'ما المطابقات التي تبقي الشركة جاهزة للفحص؟' },
      { p: 'أربع مطابقات تؤدي معظم العمل، وتُعد كل منها شهريًا أو في نهاية كل فترة وتُحفظ مع أدلتها.' },
      { table: {
        caption: 'المطابقات التي تبقي الشركة جاهزة لفحص الهيئة',
        head: ['المطابقة', 'ما تقارنه', 'التكرار', 'ما تكشفه'],
        rows: [
          ['المطابقة الثلاثية للقيمة المضافة', 'الإقرار مقابل سجلات منصة فاتورة مقابل الدفتر العام، لضريبة المخرجات والمدخلات', 'كل فترة ضريبية', 'فواتير غير مبلغة أو مرفوضة، وإشعارات دائنة بلا مرجع، وأخطاء ترحيل'],
          ['مستندات ضريبة المدخلات', 'ضريبة المدخلات المطالب بها مقابل فواتير ضريبية صحيحة، حسب المورد ونوع المصروف', 'كل فترة ضريبية', 'فواتير ناقصة، وفئات مستبعدة، وفواتير لا تحمل اسم الشركة'],
          ['ضريبة الاستقطاع', 'المدفوعات لغير المقيمين في الدفاتر مقابل إقرار الاستقطاع', 'شهريًا', 'دفعات لم يُستقطع منها أو استُقطع منها أقل، ونسب خاطئة، ونقص مستندات الاتفاقيات'],
          ['الوعاء الزكوي والحساب الضريبي', 'كل إضافة وحسم وتعديل مقابل ميزان المراجعة والقوائم المراجعة', 'مسودة ربع سنوية ونهائي سنوي', 'أرصدة مصنفة خطأ، وحسميات بلا سند، وتوزيع ملكية خاطئ']
        ]
      } },
      { p: 'إن كنت تعمل على {lat}Odoo{/lat}، فالمطابقة الثلاثية للقيمة المضافة تبدأ من خطوات [[blog/zatca-phase-two-odoo-checklist/|قائمة تحقق المرحلة الثانية من {lat}ZATCA{/lat} على {lat}Odoo{/lat}]]، ومسودة الوعاء الزكوي جزء من [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية في مصر والسعودية]].' },
      { h2: 'كيف يعمل التصحيح الطوعي، وهل يخفف الغرامات؟' },
      { p: 'التصحيح الطوعي آلية في اللائحة التنفيذية لنظام ضريبة القيمة المضافة يبلغ بها المسجل الهيئة عن خطأ اكتشفه في إقرار مقدم ويصححه؛ ويصفه دليل الهيئة للفحص والتصحيح بأنه إشعار من الخاضع للضريبة بخطأ في إقرار مقدم. وتحدد اللائحة متى يجب الإبلاغ عن الخطأ ومتى يجوز تصحيحه في إقرار لاحق، فاقرأ النص الساري قبل اختيار الطريق.' },
      { p: 'تصحيح الخطأ بنفسك أفضل عمومًا من انتظار أن تكتشفه الهيئة، لأن الخطأ يكون حينها بشروطك وأدلتك. وقد يظل التصحيح محلًا لغرامة وفق القواعد؛ وضمن مبادرة إلغاء الغرامات تدخل غرامات تصحيح إقرارات القيمة المضافة في الفئات المشمولة للفترات المؤهلة، بحسب الهيئة و{lat}KPMG{/lat}. وحتى {lat}30{/lat} نوفمبر {lat}2026{/lat} تمتد المبادرة حتى {lat}31{/lat} ديسمبر {lat}2026{/lat}، ولا تشمل غرامات الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}، وتشترط سداد أصل الضريبة. وتجد ملخص التغييرات الأخيرة في [[blog/saudi-new-laws-2025-2026-companies/|ما الذي تغير على الشركات في {lat}2025{/lat} و{lat}2026{/lat}]].' },
      { h2: 'قبل 31 ديسمبر 2026 وبعده: ماذا يحدث لمبادرة إلغاء الغرامات؟' },
      { p: 'حتى {lat}8{/lat} ديسمبر {lat}2026{/lat} تستمر مبادرة إلغاء الغرامات إلى {lat}31{/lat} ديسمبر {lat}2026{/lat}. فقد أعلنت الهيئة في {lat}29{/lat} يونيو {lat}2026{/lat} قرار وزير المالية بتمديدها ستة أشهر، من {lat}1{/lat} يوليو إلى {lat}31{/lat} ديسمبر {lat}2026{/lat}، للمكلفين وفق الأنظمة الضريبية التي تطبقها الهيئة. ولم يُعلن أي تمديد آخر حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وذكرت الهيئة أنه إذا دعت الحاجة إلى تمديد المبادرة بعد {lat}31{/lat} ديسمبر {lat}2026{/lat}، فلن يشمل أي تمديد لاحق الغرامات المرتبطة بأي إقرار واجب التقديم بعد {lat}30{/lat} يونيو {lat}2026{/lat}.' },
      { table: {
        caption: 'مبادرة إلغاء الغرامات: الشروط كما نُشرت (كما في {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['البند', 'ما تذكره الهيئة ومكاتب المحاسبة الكبرى'],
        rows: [
          ['المدة', 'من {lat}1{/lat} يوليو إلى {lat}31{/lat} ديسمبر {lat}2026{/lat} (آخر تمديد، أُعلن في {lat}29{/lat} يونيو {lat}2026{/lat})'],
          ['الغرامات المشمولة', 'غرامات التأخر في التسجيل والسداد وتقديم الإقرارات في الأنظمة الضريبية، وغرامات تصحيح إقرارات القيمة المضافة'],
          ['الغرامات المستثناة', 'غرامات التهرب الضريبي، والغرامات المفروضة بموجب المادة {lat}45{/lat} من نظام ضريبة القيمة المضافة، والغرامات المسددة قبل المبادرة'],
          ['الإقرارات المشمولة', 'تقرأ {lat}KPMG{/lat} الجولة الحالية بأنها تستثني غرامات الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}؛ وتنص الهيئة على هذا الاستثناء لأي تمديد بعد {lat}31{/lat} ديسمبر {lat}2026{/lat}'],
          ['الشروط', 'التسجيل، وتقديم كل الإقرارات المتأخرة، وسداد أصل الضريبة قبل {lat}31{/lat} ديسمبر {lat}2026{/lat}؛ ويجوز طلب التقسيط، وتذكر {lat}KPMG{/lat} إمكان إلغاء غرامات التأخر عن الأقساط المستحقة بعد {lat}31{/lat} ديسمبر {lat}2026{/lat} وفق خطة تقسيط معتمدة'],
          ['غرامات الفوترة الإلكترونية', 'ذكرت جولة سابقة غرامات الضبط الميداني للفوترة الإلكترونية، ولا يذكرها الإعلان الأخير كما نُقل، فتحقق من الهيئة قبل الاعتماد على إلغائها']
        ]
      } },
      { p: 'وقبل {lat}31{/lat} ديسمبر {lat}2026{/lat} ينبغي للمنشأة التي عليها غرامات سابقة أن:' },
      { ol: [
        'تستخرج قائمة الغرامات والأرصدة غير المسددة من بوابة الهيئة لكل ضريبة، وتربط كل غرامة بإقرارها وفترتها.',
        'تقدم كل إقرار ما زال متأخرًا، ومنها الإقرارات الصفرية، وتصحح أخطاء القيمة المضافة المعروفة عبر التصحيح الطوعي.',
        'تسدد أصل الضريبة، أو تطلب خطة تقسيط ما دامت المبادرة مفتوحة، وتحتفظ بالطلب والموافقة.',
        'تتحقق بعد السداد من تطبيق الإلغاء على البوابة، وتحتفظ بالدليل لكل فترة.',
        'لا تنتظر التمديد: فحتى لو حدث، ذكرت الهيئة أنه لن يشمل الإقرارات المستحقة بعد {lat}30{/lat} يونيو {lat}2026{/lat}.'
      ] },
      { p: 'وبعد {lat}31{/lat} ديسمبر {lat}2026{/lat}، ما لم تعلن الهيئة غير ذلك، تُطبق الغرامات كاملة وفق الأنظمة، والحماية الوحيدة هي الانضباط الذي يصفه هذا المقال: التقديم والسداد في الموعد، والمطابقة الشهرية، وتصحيح الأخطاء بنفسك. وإن مُددت المبادرة مرة أخرى فلن تفيد إلا في غرامات الإقرارات التي استحقت حتى {lat}30{/lat} يونيو {lat}2026{/lat}. فتحقق من الوضع النهائي على صفحة أخبار الهيئة أو عبر مركز الاتصال قبل أن تقرر.' },
      { quote: 'نادرًا ما تسأل الهيئة سؤالًا لا تجيب عنه مطابقاتك. الخطر في السؤال الذي لم يطابقه أحد.' },
      { h2: 'ما قائمة الاستعداد للفحص الضريبي؟' },
      { p: 'قائمة الاستعداد للفحص الضريبي مجموعة قصيرة من الضوابط، إذا وُثّقت كل فترة استطاعت الشركة أن ترد على فحص الهيئة في أيام لا أسابيع. وهذه القائمة التي نستخدمها.' },
      { ul: [
        'تقويم امتثال للقيمة المضافة والاستقطاع والزكاة وضريبة الدخل والتصرفات العقارية وأسعار التحويل، لكل موعد مسؤول وبديل.',
        'مطابقة ثلاثية للقيمة المضافة معتمدة كل فترة.',
        'معالجة الفواتير الإلكترونية المرفوضة والتحذيرات يوميًا مع تسجيل السبب.',
        'مراجعة ضريبة المدخلات حسب المورد ونوع المصروف مقابل فواتير صحيحة والفئات المستبعدة.',
        'علامة لغير المقيم في بطاقة المورد، ومطابقة شهرية لإقرار الاستقطاع مع المدفوعات الخارجية.',
        'مسودة وعاء زكوي ربع سنوية مربوطة حسابًا حسابًا.',
        'أرشيف مفهرس للفواتير والعقود والإقرارات ومراسلات الهيئة، محفوظ للمدد النظامية.',
        'قاعدة تسجيل كل إشعار من الهيئة يوم وصوله مع موعد الرد.',
        'قائمة بالأخطاء المفتوحة والقرار المتخذ في كل منها: تصحيح أو إفصاح أو توثيق.'
      ] },
      { p: 'يجري [[services/tax-solutions/|فريق الحلول الضريبية لدى {lat}MFT{/lat}]] مراجعات جاهزية وفق هذه القائمة للشركات في السعودية.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}30{/lat} نوفمبر {lat}2026{/lat}، وليس استشارة نظامية أو ضريبية لحالة بعينها. مبالغ الغرامات ومدد الاحتفاظ والإجراءات يحددها النظام وقد تتغير؛ فتحقق منها في الإصدارات الحالية للهيئة أو مع مستشار مرخّص.' }
    ],
    faq: [
      { q: 'هل تفرض الهيئة غرامة فورية على كل خطأ في الفوترة الإلكترونية؟', a: 'ليس دائمًا. وفق إطار المخالفات لدى الهيئة يبدأ كثير من مخالفات الفوترة الإلكترونية بتنبيه ومهلة للتصحيح، ثم تُطبق الغرامات وتزداد عند تكرار المخالفة. ويتوقف التصنيف على نوع المخالفة، فاقرأ الإشعار بعناية وصحح خلال المهلة الواردة فيه.' },
      { q: 'كم مدة الاحتفاظ بفواتير القيمة المضافة في السعودية؟', a: 'يحدد دليل الهيئة للفواتير الضريبية والسجلات وفق أحكام القيمة المضافة مدة عامة قدرها ست سنوات، ومددًا أطول للسجلات المتعلقة بالأصول الرأسمالية والعقارات. واحتفظ بسجلات الزكاة وضريبة الدخل ما دام الربط ممكنًا على الأقل.' },
      { q: 'ما الذي يستدعي فحص الهيئة؟', a: 'لا تنشر الهيئة قائمة كاملة، لكن من الأسباب الشائعة طلبات الاسترداد، وعدم التطابق بين إقرارات القيمة المضافة وبيانات الفوترة الإلكترونية، والنسب غير المعتادة مقارنة بالقطاع، والإقرارات المتأخرة أو غير المقدمة، والمعلومات من جهات حكومية أخرى. والشركة التي تتطابق مصادر بياناتها أقل عرضة للسؤال.' },
      { q: 'هل يجوز الاعتراض على الغرامات؟', a: 'نعم. الغرامة قرار من الهيئة يجوز الاعتراض عليه خلال {lat}60{/lat} يومًا من اليوم التالي للتبليغ وفق قواعد عمل اللجان، بالمسار نفسه الذي يتبعه الربط. وسدّد أو سوِّ أي مبلغ لا تنازع فيه.' },
      { q: 'هل التصحيح الطوعي اعتراف بمخالفة؟', a: 'لا. إنه آلية نصت عليها اللائحة التنفيذية لنظام ضريبة القيمة المضافة لتصحيح خطأ في إقرار مقدم. صِفه بدقة بأنه خطأ، واحتفظ بما يثبت كيف نشأ وكيف صُحح.' }
    ],
    sources: [
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل مخالفات وغرامات ضريبة القيمة المضافة {lat}(VAT Violations and Penalties){/lat}', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/VAT%20Violations%20Penalties_EN.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: مخالفات الفوترة الإلكترونية وغراماتها', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات الزكوية والضريبية {lat}(Zakat Declaration and Tax Returns Calendar){/lat}', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الفواتير الضريبية والسجلات وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الفحص والربط والتصحيح والاعتراض على قرارات القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-Examination-Assessment-Correction-Objection-on-VAT-Decision.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: وزير المالية يمدد مبادرة إلغاء الغرامات (يونيو {lat}2026{/lat})', url: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Fines-Exemption-June-2026.aspx' },
      { label: 'هيئة الزكاة والضريبة والجمارك، خبر: مبادرة إلغاء الغرامات، ديسمبر {lat}2026{/lat}', url: 'https://zatca.gov.sa/ar/MediaCenter/News/Pages/Cancellation-of-fines-Dec-2026.aspx' },
      { label: '{lat}KPMG{/lat}، {lat}Extension of the tax amnesty scheme until 31 December 2026{/lat}', url: 'https://kpmg.com/sa/en/insights/tax-insights/extension-of-the-tax-amnesty-scheme-until-31-december-2026.html' },
      { label: '{lat}PwC{/lat}، {lat}Extension in the timelines of tax amnesty until 31 December 2026{/lat}', url: 'https://www.pwc.com/m1/en/tax/documents/2026/extension-in-the-timelines-of-tax-amnesty-until-31-december-2026.pdf' },
      { label: '{lat}Deloitte{/lat} الشرق الأوسط، {lat}ZATCA tax amnesty initiative{/lat}', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/zatca-tax-amnesty-initiative.html' }
    ]
  }
};
