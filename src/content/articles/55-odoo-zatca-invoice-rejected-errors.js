// 55. ZATCA rejected your Odoo invoice: response codes, Odoo pre-submission checks, common rejection and warning causes, blocked chains and fixes (Saudi Arabia)
module.exports = {
  en: {
    slug: 'odoo-zatca-invoice-rejected-errors',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a row of invoices passing a gateway, most marked with cyan checks, one flagged amber with a warning and one stopped in red, with the error message traced back to a missing master data field.' },
    date: '2027-03-23',
    title: 'ZATCA rejected your Odoo invoice? Common rejection and warning causes and how to fix them',
    metaTitle: 'ZATCA Rejected Your Odoo Invoice? Causes and Fixes',
    dek: 'When ZATCA returns a red or yellow message in the invoice chatter, the cause is almost always data, not the integration. This guide explains how to read ZATCA’s responses in Odoo, the checks Odoo runs before sending, the most common rejection and warning causes, and how to fix and resubmit safely.',
    description: 'Why ZATCA rejects or warns on Odoo e-invoices: response codes 202, 400 and 401, Odoo pre-submission checks, blocked invoice chains, and how to fix and resubmit.',
    keywords: [
      'ZATCA invoice rejected Odoo',
      'Odoo ZATCA error',
      'ZATCA 202 warning',
      'ZATCA 400 rejected invoice',
      'Odoo invoice blocked chain head ZATCA',
      'BR-KSA error Odoo'
    ],
    about: [
      'Zakat, Tax and Customs Authority (ZATCA)',
      'FATOORA e-invoicing Phase 2',
      'Clearance and reporting',
      'Odoo Saudi Arabia localization (l10n_sa_edi)',
      'ZATCA business rules (BR-KSA)'
    ],
    answer: 'ZATCA rejects an Odoo invoice (code 400) when the invoice fails a ZATCA business rule, and returns a warning (202) when it is accepted with a rule breach that should be corrected. Most causes are master data: incomplete seller or buyer addresses, invalid VAT or identification numbers, missing tax on a line, or credit notes without a ZATCA reason and original invoice reference. Fix the data, then use Retry in Odoo.',
    takeaways: [
      'Odoo shows ZATCA’s response in the invoice chatter: green for accepted, yellow for accepted with warnings, red for rejected; rejected invoices stay in a Rejected state and are not legally valid.',
      'Odoo’s documentation states that warnings are temporarily accepted but may become rejections, and frequent warnings may trigger investigation, education or auditing by ZATCA.',
      'Odoo runs its own checks before sending (VAT number format, seller address, taxes on lines, credit note reason and reference, no future dates), so many errors appear before ZATCA sees the invoice.',
      'An invoice can be blocked because an earlier invoice in the same journal’s chain was not submitted successfully; fix the earlier invoice first.',
      'Codes 429, 500, 503 and 504 mean the invoice was not received: resend, do not edit.'
    ],
    body: [
      { p: 'Once an Odoo database is live with ZATCA Phase 2, the finance team meets a new kind of message: a coloured banner in the invoice chatter with a code and a rule reference. Most establishments resolve the first few by trial and error. This guide gives you a method instead: how to read the response, which layer produced the error, the common causes and their fixes, and what not to do. It builds on our [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 go-live checklist in Odoo]], which covers setup, and focuses on what happens after go-live. It reflects Odoo 19.0 documentation and source code as of 8 December 2026.' },
      { h2: 'How does ZATCA respond to an invoice sent from Odoo?' },
      { p: 'ZATCA Phase 2 uses clearance for B2B tax invoices and reporting for B2C simplified tax invoices, according to Odoo’s Saudi documentation. After submission, ZATCA returns a structured response that Odoo posts in the invoice chatter. Odoo’s documentation lists the common codes and the action for each.' },
      {
        table: {
          caption: 'ZATCA response codes in Odoo and the action for each (per Odoo documentation)',
          head: ['Code', 'Meaning', 'What to do'],
          rows: [
            ['200', 'Action successful', 'Nothing.'],
            [
              '202',
              'Action successful with warnings',
              'Correct the cause for future invoices as soon as possible; warnings may become rejections.'
            ],
            [
              '303',
              'Clearance switched off',
              'Submit through the reporting flow instead of clearance.'
            ],
            [
              '400',
              'Action failed (rejected)',
              'Read the detailed error, correct the issue and resubmit.'
            ],
            [
              '401',
              'Unauthorised',
              'Check the certificate and secret; correct the credentials and resubmit.'
            ],
            [
              '413',
              'Payload too large (not received)',
              'Reduce the invoice size and resend.'
            ],
            [
              '429, 500, 503, 504',
              'Too many requests, server error, unavailable or timed out (not received)',
              'Resend the invoice; do not change it.'
            ]
          ]
        }
      },
      { p: 'The chatter colour gives the same information at a glance: green means accepted and fully compliant, yellow means accepted with a warning and legally valid, and red means rejected and not legally valid until corrected and resubmitted with the Retry button.' },
      { h2: 'Which layer produced the error: Odoo or ZATCA?' },
      { p: 'Errors come from two layers, and the fix starts with knowing which. Odoo runs configuration checks before it sends anything; if one fails, the invoice never reaches ZATCA. If the checks pass, ZATCA validates the XML against its business rules, published in its XML Implementation Standard, and returns a code with rule references such as BR-KSA-F-13. Odoo’s documentation gives this example of a warning: "[202] BR-KSA-F-13: Please recheck Other Seller/Buyer ID (BT-29 or BT-46) as it contains an invalid value."' },
      { h2: 'What does Odoo check before sending an invoice?' },
      { p: 'Odoo’s Saudi e-invoicing module (l10n_sa_edi) blocks submission when one of these conditions is found. The messages below are paraphrased from Odoo 19.0’s source code.' },
      {
        ul: [
          'The supplier and the buyer are the same partner.',
          'An invoice line has no tax.',
          'The sales journal has not been onboarded.',
          'The company VAT number does not contain 15 digits with the first and last digits being 3, which Odoo links to ZATCA rules BR-KSA-39 and BR-KSA-40.',
          'No private key was generated for the company, so no certificate signing request can be produced.',
          'The seller’s state or city is missing.',
          'The buyer is set with the Tax Identification Number scheme but has no VAT number.',
          'A line uses the healthcare or education exemption reason (VATEX-SA-HEA or VATEX-SA-EDU) but the buyer is not set with a National ID and number.',
          'The invoice date is after today in the Asia/Riyadh time zone; ZATCA does not accept future-dated invoices.',
          'A credit or debit note has no ZATCA reason, or no original invoice number in the Customer Reference field.'
        ]
      },
      { h2: 'What are the most common causes of rejections and warnings?' },
      { p: 'In practice most rejections and warnings trace back to a handful of causes. The table maps the symptom to the usual cause and the fix.' },
      {
        table: {
          caption: 'Common ZATCA rejection and warning causes in Odoo and how to fix them',
          head: ['Symptom', 'Usual cause', 'Fix'],
          rows: [
            [
              'Rule on seller ID or address',
              'Company record incomplete: district, building number, plot identification, identification scheme or commercial registration missing or badly formatted',
              'Complete the company and branch records as listed in Odoo’s Saudi documentation, then Retry'
            ],
            [
              'Rule on buyer ID (for example BR-KSA-F-13)',
              'Customer identification number has an invalid value for its scheme',
              'Correct the customer’s identification scheme and number, then Retry'
            ],
            [
              'B2B invoice sent to the wrong flow',
              'The invoice has a related contact (for example an invoicing address), which Odoo sends to clearance',
              'Check the customer and address set up for B2B or B2C as intended'
            ],
            [
              'Credit note blocked or rejected',
              'No ZATCA reason, or the original invoice number missing in Customer Reference',
              'Select the ZATCA reason and enter the original invoice’s sequence number'
            ],
            [
              'Rejection on a discounted invoice',
              'Global discount line without the 15% tax',
              'Assign the 15% tax to the global discount line, as Odoo’s documentation requires'
            ],
            [
              'Retention invoice issues',
              'Retention configured outside the documented tax position',
              'Follow Odoo’s retention workflow; do not modify the preconfigured 0% Not Subject to VAT tax'
            ],
            [
              '401 Unauthorised',
              'Certificate expired or journal credentials wrong',
              'Renew or re-onboard the journal; Odoo allows renewal of the production certificate only after it expires'
            ]
          ]
        }
      },
      { h2: 'Why is an invoice "blocked" by another invoice?' },
      { p: 'ZATCA invoices are chained: each invoice in a journal carries a reference to the previous one. Odoo’s source code checks that the last invoice in the chain was actually posted to ZATCA; if it was not, for example after a timeout, the new invoice shows "This invoice is blocked due to" the earlier invoice. Odoo’s source code also notes that when a submission times out, the invoice has to be submitted again, and that ZATCA may contact the taxpayer if the same invoice is submitted more than once. The fix is to open the chain head, resolve it, and then process the blocked invoices in order. Odoo also refuses to re-onboard a journal while it has pending invoices ("the journal is stuck"); submit them first.' },
      { h2: 'What should you never do with a rejected invoice?' },
      {
        ul: [
          'Do not delete it. In production, Odoo prevents changes to invoices linked to a rejected ZATCA document, and the record is part of your audit trail.',
          'Do not reset a successfully submitted invoice to draft to "correct" it. Odoo allows that only in Sandbox or Simulation; in production, issue a credit or debit note with the correct ZATCA reason.',
          'Do not edit an invoice that returned 429, 500, 503 or 504; it was not received, so resend it as it is.',
          'Do not ignore yellow warnings because the invoice is valid. Fix the cause in master data so the next invoice is clean.'
        ]
      },
      { h2: 'What if ZATCA’s system or your connection is down?' },
      { p: 'Odoo’s documentation advises notifying ZATCA through its failure notification service in case of incidents, technical errors or emergencies that prevent generating e-invoices or e-receipts, and contacting ZATCA again through the same channel once resolved. ZATCA’s detailed e-invoicing guideline describes the steps for specific failure scenarios. Keep a dated record of the incident and the notification.' },
      { h2: 'How do you keep rejections from coming back?' },
      { p: 'Rejections return when the data that caused them keeps being created. A monthly routine prevents most of them:' },
      {
        ol: [
          'List all invoices in Rejected or warning status for the month and group them by rule code.',
          'Fix the master data behind each recurring code: customer identification, addresses, taxes on products.',
          'Restrict who can create customers and change taxes, as in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
          'Reconcile the VAT return with the ZATCA-accepted invoices and the ledger, as part of [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA audit readiness]].',
          'Track certificate expiry dates per journal so renewal is planned, not discovered.'
        ]
      },
      { p: 'If you are still scoping the integration, the work behind these checks is explained in [[blog/odoo-zatca-phase-2-integration-cost/|what you pay for in Odoo ZATCA Phase 2 integration]].' },
      { p: 'MFT supports Saudi establishments with Phase 2 readiness reviews of Odoo setups, Odoo configuration fixes, internal audit support and SEG Audit platform checks that flag invoices needing explanation across a full period. We do not provide bookkeeping in Saudi Arabia. Contact our [[services/odoo-erp/|Odoo ERP team]]. This guide is general information as of 8 December 2026; ZATCA rule texts and Odoo behaviour change with versions, so confirm against ZATCA’s current standard and your Odoo version.' }
    ],
    faq: [
      { q: 'Is an invoice accepted with warnings (202) legally valid?', a: 'Yes. Odoo’s documentation describes it as legally valid but accepted with a warning that should be corrected for future submissions. Warnings may become rejections in the future, and frequent warnings may attract ZATCA’s attention.' },
      { q: 'Can I edit and resend a rejected invoice?', a: 'Correct the underlying issue in the invoice, customer or company settings, then click Retry in Odoo. Do not delete the rejected invoice. For an invoice already accepted in production, use a credit or debit note instead of editing it.' },
      { q: 'Why does Odoo say my invoice is blocked by another invoice?', a: 'Because invoices in a journal are chained, and the previous invoice was not successfully submitted, often after a timeout. Open the invoice named in the message, resolve it, then process the blocked invoices in order.' },
      { q: 'What does a 401 error mean?', a: 'ZATCA did not accept the credentials. Check the journal’s certificate and secret, renew the certificate if it has expired, or re-onboard the journal, then resubmit.' },
      { q: 'Where can I find the meaning of a BR-KSA code?', a: 'In ZATCA’s Electronic Invoice XML Implementation Standard, which lists the business rules. Odoo shows the rule code and message in the chatter; compare it with the current version of the standard.' }
    ],
    sources: [
      { label: 'Odoo documentation 19.0, Saudi Arabia fiscal localization (invoice submission, response codes)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'Odoo source code 19.0, l10n_sa_edi account_edi_format.py (pre-submission checks, chain)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/models/account_edi_format.py' },
      { label: 'Odoo source code 19.0, l10n_sa_edi account_journal.py (onboarding, certificate renewal)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/models/account_journal.py' },
      { label: 'ZATCA, Electronic Invoice XML Implementation Standard (business rules)', url: 'https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf' },
      { label: 'ZATCA, E-Invoicing Detailed Guideline', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf' },
      { label: 'ZATCA, E-invoicing failure notifications', url: 'https://zatca.gov.sa/en/E-Invoicing/FailureNotifications/Pages/VerifyTaxpayer.aspx' }
    ]
  },
  ar: {
    slug: 'odoo-zatca-invoice-rejected-errors',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر صفًا من الفواتير يمر عبر بوابة، معظمها بعلامات صح سماوية، وواحدة بتحذير كهرماني وأخرى متوقفة بالأحمر، مع تتبع رسالة الخطأ إلى حقل ناقص في البيانات الأساسية.' },
    date: '2027-03-23',
    title: 'رفضت الهيئة فاتورتك من أودو {lat}(Odoo){/lat}؟ أسباب الرفض والتحذيرات الشائعة وطريقة معالجتها',
    metaTitle: 'رفض فواتير أودو {lat}(Odoo){/lat} لدى الهيئة: الأسباب والحلول',
    dek: 'حين تعيد هيئة الزكاة والضريبة والجمارك رسالة حمراء أو صفراء في سجل الفاتورة، يكون السبب في الغالب البيانات لا الربط نفسه. يشرح هذا الدليل كيف تقرأ ردود الهيئة في أودو، والفحوص التي يجريها {lat}Odoo{/lat} قبل الإرسال، وأكثر أسباب الرفض والتحذير شيوعًا، وكيف تعالجها وتعيد الإرسال بأمان.',
    description: 'لماذا ترفض الهيئة فواتير أودو الإلكترونية أو تقبلها بتحذير: رموز {lat}202{/lat} و{lat}400{/lat} و{lat}401{/lat}، وفحوص {lat}Odoo{/lat} قبل الإرسال، وتوقف سلسلة الفواتير، وطريقة المعالجة وإعادة الإرسال.',
    keywords: [
      'رفض الفاتورة الإلكترونية أودو',
      'أخطاء الربط مع الزكاة في أودو',
      'تحذير 202 فاتورة',
      'رفض الفاتورة 400 هيئة الزكاة',
      'الفاتورة متوقفة في أودو',
      'قواعد الأعمال BR-KSA'
    ],
    about: [
      'هيئة الزكاة والضريبة والجمارك',
      'الفوترة الإلكترونية (فاتورة): المرحلة الثانية',
      'الاعتماد {lat}(Clearance){/lat} والإبلاغ {lat}(Reporting){/lat}',
      'الحزمة المحلية السعودية في {lat}Odoo{/lat} {lat}(l10n_sa_edi){/lat}',
      'قواعد الأعمال لدى الهيئة {lat}(BR-KSA){/lat}'
    ],
    answer: 'ترفض الهيئة فاتورة أودو (الرمز {lat}400{/lat}) حين تخالف إحدى قواعد الأعمال لديها، وتعيد تحذيرًا {lat}(202){/lat} حين تُقبل الفاتورة مع مخالفة يجب تصحيحها. ومعظم الأسباب في البيانات الأساسية: عناوين ناقصة للبائع أو المشتري، أو أرقام ضريبية أو أرقام تعريف غير صحيحة، أو سطر بلا ضريبة، أو إشعار دائن بلا سبب معتمد ومرجع للفاتورة الأصلية. صحّح البيانات ثم استخدم زر إعادة المحاولة في {lat}Odoo{/lat}.',
    takeaways: [
      'يعرض {lat}Odoo{/lat} رد الهيئة في سجل المحادثة على الفاتورة: الأخضر للقبول، والأصفر للقبول مع تحذيرات، والأحمر للرفض؛ والفواتير المرفوضة تبقى بحالة مرفوضة وغير صحيحة نظامًا.',
      'ينص توثيق {lat}Odoo{/lat} على أن التحذيرات مقبولة مؤقتًا لكنها قد تتحول إلى رفض، وأن تكرارها قد يستدعي تحقيقًا أو توعية أو تدقيقًا من الهيئة.',
      'يجري {lat}Odoo{/lat} فحوصه قبل الإرسال (صيغة الرقم الضريبي، وعنوان البائع، والضرائب على الأسطر، وسبب الإشعار ومرجعه، ومنع التواريخ المستقبلية)، فتظهر أخطاء كثيرة قبل أن تصل الفاتورة إلى الهيئة.',
      'قد تتوقف فاتورة لأن فاتورة سابقة في سلسلة الدفتر نفسه لم تُرسل بنجاح؛ فعالج الفاتورة السابقة أولًا.',
      'الرموز {lat}429{/lat} و{lat}500{/lat} و{lat}503{/lat} و{lat}504{/lat} تعني أن الفاتورة لم تُستلم: أعد إرسالها ولا تعدّلها.'
    ],
    body: [
      { p: 'بعد تشغيل قاعدة بيانات أودو مع المرحلة الثانية، يقابل الفريق المالي نوعًا جديدًا من الرسائل: شريطًا ملونًا في سجل الفاتورة برمز ومرجع لقاعدة أعمال. ومعظم المنشآت تعالج الرسائل الأولى بالتجربة والخطأ. يقدم لك هذا الدليل منهجًا بدلًا من ذلك: كيف تقرأ الرد، وأي طبقة أنتجت الخطأ، والأسباب الشائعة وحلولها، وما الذي يجب ألا تفعله. وهو مبني على مقالنا [[blog/zatca-phase-two-odoo-checklist/|قائمة التشغيل للمرحلة الثانية في {lat}Odoo{/lat}]] الذي يغطي الإعداد، ويركز على ما يحدث بعد التشغيل. ويعكس توثيق {lat}Odoo 19.0{/lat} وكوده المصدري حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'كيف ترد الهيئة على فاتورة مرسلة من أودو؟' },
      { p: 'تعتمد المرحلة الثانية نموذج الاعتماد المسبق للفواتير الضريبية بين المنشآت، ونموذج الإبلاغ للفواتير المبسطة للمستهلكين، وفق توثيق {lat}Odoo{/lat} للحزمة السعودية. وبعد الإرسال تعيد الهيئة ردًا منظمًا يضعه {lat}Odoo{/lat} في سجل المحادثة على الفاتورة. ويسرد توثيق {lat}Odoo{/lat} الرموز الشائعة والإجراء المناسب لكل منها.' },
      {
        table: {
          caption: 'رموز رد الهيئة في أودو والإجراء لكل منها (وفق توثيق {lat}Odoo{/lat})',
          head: ['الرمز', 'المعنى', 'ما تفعله'],
          rows: [
            ['{lat}200{/lat}', 'تم الإجراء بنجاح', 'لا شيء.'],
            [
              '{lat}202{/lat}',
              'تم الإجراء بنجاح مع تحذيرات',
              'صحّح السبب للفواتير القادمة في أقرب وقت؛ فالتحذيرات قد تتحول إلى رفض.'
            ],
            [
              '{lat}303{/lat}',
              'الاعتماد المسبق متوقف',
              'أرسل الفاتورة عبر مسار الإبلاغ بدلًا من الاعتماد.'
            ],
            [
              '{lat}400{/lat}',
              'فشل الإجراء (رفض)',
              'اقرأ تفاصيل الخطأ، وصحّح المشكلة، وأعد الإرسال.'
            ],
            [
              '{lat}401{/lat}',
              'غير مصرح',
              'تحقق من الشهادة والرمز السري؛ صحّح بيانات الاعتماد وأعد الإرسال.'
            ],
            [
              '{lat}413{/lat}',
              'حجم الفاتورة كبير جدًا (لم تُستلم)',
              'قلّل حجم الفاتورة وأعد الإرسال.'
            ],
            [
              '{lat}429{/lat} و{lat}500{/lat} و{lat}503{/lat} و{lat}504{/lat}',
              'طلبات كثيرة، أو خطأ في الخادم، أو الخدمة غير متاحة، أو انتهاء المهلة (لم تُستلم)',
              'أعد إرسال الفاتورة؛ ولا تغيّرها.'
            ]
          ]
        }
      },
      { p: 'ولون السجل يعطيك المعلومة نفسها بنظرة: الأخضر يعني القبول والتوافق الكامل، والأصفر يعني القبول مع تحذير والفاتورة صحيحة نظامًا، والأحمر يعني الرفض والفاتورة غير صحيحة نظامًا حتى تُصحح وتُعاد عبر زر إعادة المحاولة.' },
      { h2: 'أي طبقة أنتجت الخطأ: أودو أم الهيئة؟' },
      { p: 'تأتي الأخطاء من طبقتين، والمعالجة تبدأ بمعرفة أيهما. فـ{lat}Odoo{/lat} يجري فحوص إعداد قبل أن يرسل أي شيء؛ وإذا فشل أحدها لا تصل الفاتورة إلى الهيئة أصلًا. وإذا نجحت الفحوص تتحقق الهيئة من ملف {lat}XML{/lat} وفق قواعد الأعمال المنشورة في معيار تنفيذ الفاتورة الإلكترونية بصيغة {lat}XML{/lat}، وتعيد رمزًا مع مراجع للقواعد مثل {lat}BR-KSA-F-13{/lat}. ويضرب توثيق {lat}Odoo{/lat} مثالًا على تحذير من هذا النوع يطلب إعادة التحقق من رقم التعريف الآخر للبائع أو المشتري ({lat}BT-29{/lat} أو {lat}BT-46{/lat}) لاحتوائه على قيمة غير صحيحة.' },
      { h2: 'ماذا يفحص أودو قبل إرسال الفاتورة؟' },
      { p: 'توقف وحدة الفوترة الإلكترونية السعودية في {lat}Odoo{/lat} {lat}(l10n_sa_edi){/lat} الإرسال إذا وجدت أحد الأوضاع التالية. والرسائل أدناه بصياغتنا اعتمادًا على الكود المصدري لـ{lat}Odoo 19.0{/lat}.' },
      {
        ul: [
          'المورد والمشتري جهة واحدة.',
          'سطر في الفاتورة بلا ضريبة.',
          'دفتر يومية المبيعات لم يُهيأ بعد.',
          'الرقم الضريبي للمنشأة لا يتكون من {lat}15{/lat} رقمًا يبدأ وينتهي بالرقم {lat}3{/lat}، ويربط {lat}Odoo{/lat} ذلك بقاعدتي الهيئة {lat}BR-KSA-39{/lat} و{lat}BR-KSA-40{/lat}.',
          'لم يُولَّد مفتاح خاص للمنشأة، فلا يمكن إنشاء طلب توقيع الشهادة.',
          'المنطقة أو المدينة ناقصة في بيانات البائع.',
          'المشتري مسجل بنظام تعريف الرقم الضريبي دون رقم ضريبي.',
          'سطر يستخدم سبب الإعفاء للصحة أو التعليم ({lat}VATEX-SA-HEA{/lat} أو {lat}VATEX-SA-EDU{/lat}) والمشتري غير مسجل بالهوية الوطنية ورقمها.',
          'تاريخ الفاتورة بعد اليوم بتوقيت الرياض؛ فالهيئة لا تقبل الفواتير المؤرخة بتاريخ مستقبلي.',
          'إشعار دائن أو مدين بلا سبب معتمد من الهيئة، أو بلا رقم الفاتورة الأصلية في حقل مرجع العميل.'
        ]
      },
      { h2: 'ما أكثر أسباب الرفض والتحذير شيوعًا؟' },
      { p: 'عمليًا يعود معظم حالات الرفض والتحذير إلى عدد قليل من الأسباب. ويربط الجدول بين العَرَض والسبب المعتاد والمعالجة.' },
      {
        table: {
          caption: 'أسباب الرفض والتحذير الشائعة في أودو وطريقة معالجتها',
          head: ['العَرَض', 'السبب المعتاد', 'المعالجة'],
          rows: [
            [
              'قاعدة تخص تعريف البائع أو عنوانه',
              'بيانات المنشأة ناقصة: الحي أو رقم المبنى أو رقم القطعة أو نظام التعريف أو السجل التجاري ناقص أو بصيغة خاطئة',
              'استكمل بيانات المنشأة والفروع كما يسردها توثيق {lat}Odoo{/lat} للحزمة السعودية، ثم أعد المحاولة'
            ],
            [
              'قاعدة تخص تعريف المشتري (مثل {lat}BR-KSA-F-13{/lat})',
              'رقم تعريف العميل يحمل قيمة غير صحيحة لنظام التعريف المختار',
              'صحّح نظام التعريف ورقمه في بطاقة العميل، ثم أعد المحاولة'
            ],
            [
              'فاتورة أُرسلت إلى مسار غير المقصود',
              'للفاتورة جهة اتصال مرتبطة (مثل عنوان الفوترة)، فيرسلها {lat}Odoo{/lat} إلى الاعتماد المسبق',
              'راجع إعداد العميل والعنوان لتكون الفاتورة ضريبية أو مبسطة كما تقصد'
            ],
            [
              'إشعار دائن متوقف أو مرفوض',
              'لا يوجد سبب معتمد من الهيئة، أو رقم الفاتورة الأصلية ناقص في مرجع العميل',
              'اختر سبب الهيئة وأدخل الرقم التسلسلي للفاتورة الأصلية'
            ],
            [
              'رفض فاتورة فيها خصم',
              'سطر الخصم الإجمالي بلا ضريبة {lat}15%{/lat}',
              'أسند ضريبة {lat}15%{/lat} إلى سطر الخصم الإجمالي كما يشترط توثيق {lat}Odoo{/lat}'
            ],
            [
              'مشكلات فواتير المحتجزات',
              'إعداد المحتجزات خارج المركز الضريبي الموثق',
              'اتبع مسار المحتجزات في {lat}Odoo{/lat}؛ ولا تعدّل ضريبة {lat}0%{/lat} غير الخاضعة المهيأة مسبقًا'
            ],
            [
              '{lat}401{/lat} غير مصرح',
              'انتهاء الشهادة أو خطأ في بيانات اعتماد الدفتر',
              'جدد الشهادة أو أعد تهيئة الدفتر؛ ولا يسمح {lat}Odoo{/lat} بتجديد شهادة الإنتاج إلا بعد انتهائها'
            ]
          ]
        }
      },
      { h2: 'لماذا تتوقف فاتورة بسبب فاتورة أخرى؟' },
      { p: 'فواتير المرحلة الثانية مترابطة في سلسلة: تحمل كل فاتورة في الدفتر إشارة إلى الفاتورة السابقة. ويتحقق كود {lat}Odoo{/lat} من أن آخر فاتورة في السلسلة أُرسلت إلى الهيئة فعلًا؛ فإن لم تكن كذلك، بعد انتهاء مهلة مثلًا، تظهر على الفاتورة الجديدة رسالة بأنها متوقفة بسبب الفاتورة السابقة. ويشير الكود المصدري أيضًا إلى أن الفاتورة التي انتهت مهلة إرسالها يجب إرسالها من جديد، وأن الهيئة قد تتواصل مع المكلف إذا أُرسلت الفاتورة نفسها أكثر من مرة. والمعالجة أن تفتح رأس السلسلة وتعالجه، ثم تعالج الفواتير المتوقفة بالترتيب. كما يرفض {lat}Odoo{/lat} إعادة تهيئة دفتر ما دامت فيه فواتير معلقة، فأرسلها أولًا.' },
      { h2: 'ما الذي يجب ألا تفعله أبدًا بفاتورة مرفوضة؟' },
      {
        ul: [
          'لا تحذفها. ففي وضع الإنتاج يمنع {lat}Odoo{/lat} تعديل الفواتير المرتبطة بمستند مرفوض لدى الهيئة، والسجل جزء من مسار التدقيق لديك.',
          'لا تُعِد فاتورة أُرسلت بنجاح إلى المسودة «لتصحيحها». فـ{lat}Odoo{/lat} لا يسمح بذلك إلا في وضعي التجربة والمحاكاة؛ أما في الإنتاج فأصدر إشعارًا دائنًا أو مدينًا بسبب الهيئة الصحيح.',
          'لا تعدّل فاتورة عاد لها الرمز {lat}429{/lat} أو {lat}500{/lat} أو {lat}503{/lat} أو {lat}504{/lat}؛ فهي لم تُستلم، فأعد إرسالها كما هي.',
          'لا تتجاهل التحذيرات الصفراء لأن الفاتورة صحيحة. صحّح السبب في البيانات الأساسية لتكون الفاتورة التالية سليمة.'
        ]
      },
      { h2: 'ماذا لو تعطل نظام الهيئة أو اتصالك؟' },
      { p: 'ينصح توثيق {lat}Odoo{/lat} بإبلاغ الهيئة عبر خدمة الإبلاغ عن الأعطال عند وقوع حوادث أو أخطاء فنية أو حالات طارئة تمنع إصدار الفواتير أو الإيصالات الإلكترونية، ثم التواصل مع الهيئة مرة أخرى عبر القناة نفسها بعد زوال المشكلة. ويصف الدليل التفصيلي للفوترة الإلكترونية لدى الهيئة خطوات حالات الأعطال المحددة. احتفظ بسجل مؤرخ للحادثة والإبلاغ.' },
      { h2: 'كيف تمنع عودة حالات الرفض؟' },
      { p: 'تعود حالات الرفض حين تستمر البيانات التي سببتها في التكوّن. والإجراء الشهري التالي يمنع معظمها:' },
      {
        ol: [
          'استخرج كل الفواتير المرفوضة أو المقبولة بتحذير خلال الشهر وجمّعها حسب رمز القاعدة.',
          'صحّح البيانات الأساسية وراء كل رمز متكرر: تعريف العملاء، والعناوين، والضرائب على الأصناف.',
          'قيّد صلاحية إنشاء العملاء وتعديل الضرائب، كما في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].',
          'طابق إقرار ضريبة القيمة المضافة مع الفواتير المقبولة لدى الهيئة ومع الدفتر، ضمن [[blog/saudi-zatca-penalties-audit-readiness/|الاستعداد لفحص الهيئة]].',
          'تابع تواريخ انتهاء الشهادات لكل دفتر ليكون التجديد مخططًا لا مفاجئًا.'
        ]
      },
      { p: 'وإن كنت ما زلت تحدد نطاق الربط، فالعمل وراء هذه الفحوص مشروح في مقال [[blog/odoo-zatca-phase-2-integration-cost/|على ماذا تدفع في ربط أودو بالمرحلة الثانية]].' },
      { p: 'تدعم {lat}MFT{/lat} المنشآت في السعودية بمراجعات جاهزية المرحلة الثانية لأنظمة {lat}Odoo{/lat}، وتصحيح الإعداد، ودعم التدقيق الداخلي (المراجعة الداخلية)، وفحوص منصة {lat}SEG Audit{/lat} التي تُبرز الفواتير التي تحتاج إلى تفسير على مدى فترة كاملة. ولا نقدم خدمات مسك الدفاتر داخل المملكة. تواصل مع [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. هذا الدليل معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}؛ ونصوص قواعد الهيئة وسلوك {lat}Odoo{/lat} يتغيران مع الإصدارات، فتحقق من المعيار الساري لدى الهيئة ومن إصدار {lat}Odoo{/lat} لديك.' }
    ],
    faq: [
      { q: 'هل الفاتورة المقبولة بتحذير {lat}(202){/lat} صحيحة نظامًا؟', a: 'نعم. يصفها توثيق {lat}Odoo{/lat} بأنها صحيحة نظامًا لكنها قُبلت مع تحذير يجب تصحيحه في الإرسالات القادمة. وقد تتحول التحذيرات إلى رفض مستقبلًا، وتكرارها قد يلفت انتباه الهيئة.' },
      { q: 'هل أستطيع تعديل فاتورة مرفوضة وإعادة إرسالها؟', a: 'صحّح السبب في الفاتورة أو بيانات العميل أو إعدادات المنشأة، ثم اضغط إعادة المحاولة في {lat}Odoo{/lat}. ولا تحذف الفاتورة المرفوضة. أما الفاتورة المقبولة في الإنتاج فاستخدم معها إشعارًا دائنًا أو مدينًا بدلًا من تعديلها.' },
      { q: 'لماذا يقول أودو إن فاتورتي متوقفة بسبب فاتورة أخرى؟', a: 'لأن فواتير الدفتر مترابطة في سلسلة، والفاتورة السابقة لم تُرسل بنجاح، غالبًا بعد انتهاء مهلة. افتح الفاتورة المذكورة في الرسالة وعالجها، ثم عالج الفواتير المتوقفة بالترتيب.' },
      { q: 'ماذا يعني الخطأ {lat}401{/lat}؟', a: 'لم تقبل الهيئة بيانات الاعتماد. تحقق من شهادة الدفتر ورمزه السري، وجدد الشهادة إن انتهت، أو أعد تهيئة الدفتر، ثم أعد الإرسال.' },
      { q: 'أين أجد معنى رمز {lat}BR-KSA{/lat}؟', a: 'في معيار تنفيذ الفاتورة الإلكترونية بصيغة {lat}XML{/lat} لدى الهيئة، الذي يسرد قواعد الأعمال. ويعرض {lat}Odoo{/lat} رمز القاعدة ورسالتها في سجل الفاتورة؛ فقارنها بالإصدار الساري من المعيار.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية السعودية (إرسال الفواتير ورموز الرد)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/saudi_arabia.html' },
      { label: 'الكود المصدري لـ{lat}Odoo 19.0{/lat}، ملف {lat}account_edi_format.py{/lat} في وحدة {lat}l10n_sa_edi{/lat} (فحوص ما قبل الإرسال والسلسلة)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/models/account_edi_format.py' },
      { label: 'الكود المصدري لـ{lat}Odoo 19.0{/lat}، ملف {lat}account_journal.py{/lat} في وحدة {lat}l10n_sa_edi{/lat} (التهيئة وتجديد الشهادة)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_sa_edi/models/account_journal.py' },
      { label: 'هيئة الزكاة والضريبة والجمارك، معيار تنفيذ الفاتورة الإلكترونية بصيغة {lat}XML{/lat} (قواعد الأعمال)', url: 'https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل التفصيلي للفوترة الإلكترونية', url: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-Invoicing_Detailed__Guideline.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الإبلاغ عن أعطال الفوترة الإلكترونية', url: 'https://zatca.gov.sa/en/E-Invoicing/FailureNotifications/Pages/VerifyTaxpayer.aspx' }
    ]
  }
};
