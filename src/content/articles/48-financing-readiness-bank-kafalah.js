// 48. Financing readiness: before applying for bank financing in Egypt or Kafalah-guaranteed financing in Saudi Arabia, what lenders read in your statements
module.exports = {
  en: {
    slug: 'financing-readiness-bank-kafalah',
    topic: 'compliance',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page that opens into a lender’s file, with the income statement, cash flow and bank statements aligned under one cyan line that leads to a guarantee seal.' },
    date: '2027-02-26',
    title: 'Before you apply for bank financing or Kafalah: what lenders read in your financial statements',
    metaTitle: 'Bank Financing and Kafalah: What Lenders Read',
    dek: 'A credit officer in Cairo and a bank analyst in Riyadh ask the same question: can this company repay from its own cash? This guide explains what lenders read in your statements, how Kafalah works in Saudi Arabia, and how to prepare your financial file before you apply.',
    description: 'Preparing for bank financing in Egypt or Kafalah in Saudi Arabia: what lenders read in your statements, how Kafalah works, and a financing readiness checklist.',
    keywords: [
      'bank financing requirements Egypt',
      'Kafalah program requirements',
      'SME financing Saudi Arabia',
      'what banks look for in financial statements',
      'credit file preparation',
      'I-Score SIMAH credit report'
    ],
    about: ['Kafalah Program (SME Loan Guarantee Program)', 'Bank credit analysis', 'I-Score (Egyptian Credit Bureau)', 'SIMAH (Saudi Credit Bureau)', 'Financial statements'],
    answer: 'Lenders read your statements to answer one question: can the company repay from its own cash flow? They test whether revenue matches tax and bank records, whether margins and working capital are stable, how much debt exists, and whether the books are audited and reconciled. In Saudi Arabia, Kafalah guarantees part of a bank’s risk, but the bank still applies its own credit assessment, so the same preparation applies.',
    takeaways: [
      'Kafalah does not lend: according to kafalah.gov.sa, it guarantees financing granted by participating financiers, and the bank submits the guarantee request.',
      'A guarantee reduces the bank’s risk; it does not replace the bank’s own credit standards, so your statements still have to pass a normal credit review.',
      'Lenders cross-check: revenue in the statements against VAT returns, e-invoicing data and bank statements; inconsistencies cost more credibility than weak numbers.',
      'Credit bureau reports (I-Score in Egypt, SIMAH in Saudi Arabia) show your existing facilities and any delinquencies; check yours before the bank does.',
      'Prepare three things before applying: reconciled and preferably audited statements, current management accounts, and a cash flow forecast that shows how the facility is repaid.'
    ],
    body: [
      { p: 'Many owners approach a bank with a good business and a weak file: statements that arrive late, management figures that do not match the audited ones, revenue that is higher in the presentation than in the VAT returns. The application then stalls, not because the business cannot carry debt, but because the lender cannot verify that it can. This guide covers bank financing in Egypt and Kafalah-guaranteed financing in Saudi Arabia, as of 8 December 2026.' },
      { h2: 'How does Kafalah work in Saudi Arabia?' },
      { p: 'The Kafalah Program is the Saudi loan guarantee program for small and medium enterprises. According to its official site, kafalah.gov.sa, the program does not grant loans itself; it works through cooperating financiers. When a bank needs cover for its risk on an SME facility, the bank sends the guarantee request to the program, which reviews it and, if approved, issues the guarantee in the financier’s favour. The program states that it guarantees credit facilities granted to SMEs under Sharia-compliant financing forms approved by financiers, and that it charges the SME nothing for the guarantee; financiers pay an annual administrative fee.' },
      { p: 'Two practical consequences follow. First, you apply to a participating bank, not to Kafalah. Second, the bank still runs its own credit assessment: Bank Albilad, for example, notes that eligibility remains subject to its own credit standards and target sectors. The program’s eligible activities, guarantee percentages and limits are published on kafalah.gov.sa and can change, so confirm them on the site or with the bank before you plan around them. The program also notes that activities under establishment are accepted only under certain conditions.' },
      { h2: 'What do lenders read in your financial statements?' },
      { p: 'Whatever the country, a credit analyst reads your statements to judge repayment capacity, and then looks for evidence that the statements can be trusted. The table summarises what they typically look at and what weakens a file.' },
      { table: {
        caption: 'What lenders typically read in an SME’s financial file',
        head: ['Area', 'What the lender reads', 'What weakens the file'],
        rows: [
          ['Revenue quality', 'Trend, customer concentration, recurring versus one-off sales', 'Revenue that does not match VAT returns, e-invoicing data or bank inflows'],
          ['Profitability', 'Gross and operating margins and their stability', 'Large unexplained swings; profit driven by one-off items'],
          ['Cash generation', 'Operating cash flow versus profit; cash conversion', 'Profit rising while cash falls'],
          ['Working capital', 'Receivable and payable days, stock levels, ageing', 'Old receivables never written off; stock that does not match counts'],
          ['Debt and repayment capacity', 'Existing facilities, repayment schedule, cash available to service debt', 'Undisclosed facilities, overdrafts used as permanent funding, leases left out'],
          ['Owner and related-party balances', 'Amounts due to and from owners and related companies', 'Large owner withdrawals booked as receivables; unexplained related-party balances'],
          ['Equity and solvency', 'Retained earnings, capital, losses', 'Accumulated losses that erode capital'],
          ['Compliance', 'Tax filings up to date, no disputes outstanding, licences valid', 'Unfiled returns, open tax assessments, expired registrations'],
          ['Reliability of the books', 'Audit opinion, management letter, consistency between management and audited figures', 'Qualified opinion, repeated audit adjustments, management accounts that change']
        ]
      } },
      { p: 'Notice that half of the table is about reliability rather than performance. An analyst will usually accept modest margins that are well evidenced over strong margins that cannot be traced. If you are unsure whether your own books would pass that test, start with [[blog/signs-company-accounts-unreliable/|signs your company accounts are unreliable]].' },
      { h2: 'Which cross-checks will the bank run?' },
      { ul: [
        'Statements against bank statements: total inflows across your accounts compared with reported revenue and collections.',
        'Statements against tax records: revenue compared with VAT returns and, where the lender has access or asks for them, e-invoicing records. In Egypt and Saudi Arabia both, e-invoicing means the tax authority already holds your sales data.',
        'Management accounts against audited statements: the year-end management figures should be close to the audited ones, and any difference explained.',
        'Credit bureau report: in Egypt, I-Score is the licensed credit bureau supervised by the Central Bank of Egypt, and its reports cover facilities, overdrafts and bounced cheques registered against companies. In Saudi Arabia, SIMAH’s commercial credit report shows a company’s existing facilities and delinquencies; SIMAH states that the report presents information without recommending a credit decision.',
        'Collateral and guarantees: personal guarantees, assets offered and, in Saudi Arabia, whether a Kafalah guarantee is requested.'
      ] },
      { h2: 'How should an Egyptian company prepare for bank financing?' },
      { p: 'In Egypt the documents banks ask for vary by bank and product, so ask the bank for its list early. In our experience the file is stronger when it includes the following.' },
      { ol: [
        'Audited financial statements for recent years, with the auditor’s report and, if available, the management letter and evidence that its points were addressed.',
        'Current-year management accounts that reconcile to the general ledger, with a bridge to the last audited figures.',
        'A reconciliation of revenue to VAT returns and to documents accepted on the ETA e-invoicing and e-receipt systems.',
        'Ageing reports for receivables and payables, a stock report reconciled to the last count, and a schedule of all existing facilities.',
        'Evidence of tax status: filed returns and any open assessments or disputes, with their stage.',
        'A cash flow forecast that shows how the new facility is drawn and repaid; a [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]] is a good base for the short term.'
      ] },
      { h2: 'How should a Saudi company prepare for Kafalah-guaranteed financing?' },
      { p: 'The file is similar, with Saudi records in place of Egyptian ones. Expect the bank to check your commercial registration and licences, VAT registration, and the consistency of your statements with your filings to ZATCA. SAIB, for example, lists a valid Saudization certificate, commercial licence, national address and VAT registration certificate among the documents it requests for Kafalah applications; these are that bank’s requirements, so ask your own bank for its list.' },
      { ul: [
        'Financial statements filed on Qawaem where required, and audited where the Companies Law requires an auditor.',
        'VAT returns reconciled to FATOORA e-invoicing records and the ledger; the method is in [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA audit readiness]].',
        'Zakat and tax filings up to date, with any ZATCA assessment and its status documented.',
        'Management accounts and a cash flow forecast that show repayment capacity for the requested facility.',
        'Your SIMAH commercial report reviewed in advance, with any errors raised with the reporting member.'
      ] },
      { h2: 'What is a financing readiness checklist?' },
      { p: 'A financing readiness checklist is the short list of evidence that lets a lender verify repayment capacity quickly. Use it three to six months before you apply, because fixing reconciliations takes time.' },
      { table: {
        caption: 'Financing readiness checklist (Egypt and Saudi Arabia)',
        head: ['Item', 'Ready when', 'Owner'],
        rows: [
          ['Year-end statements', 'Closed, audited where required, with adjustments posted in the ledger', 'CFO, external auditor'],
          ['Monthly close', 'Current-year months closed and locked, management pack consistent with the ledger', 'Chief accountant'],
          ['Revenue reconciliation', 'Revenue reconciled to VAT returns, e-invoicing records and bank inflows', 'Chief accountant'],
          ['Working capital', 'Receivables and payables aged and reviewed; stock reconciled to counts; doubtful balances provided for', 'Finance manager'],
          ['Debt schedule', 'All facilities, leases and guarantees listed with repayment terms', 'CFO'],
          ['Owner balances', 'Owner and related-party balances explained, settled or formalised', 'Owner, CFO'],
          ['Compliance', 'Tax and zakat filings current; open assessments documented', 'Tax manager'],
          ['Forecast', 'Cash flow forecast showing drawdown and repayment, with assumptions', 'CFO']
        ]
      } },
      { p: 'Year-end readiness is covered in our [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist for Egypt and Saudi Arabia]], and how audit readiness affects the audit itself is in [[blog/external-audit-fees-readiness/|what drives external audit fees]].' },
      { quote: 'Banks lend against cash flow they can verify. Your job before applying is to make verification easy.' },
      { p: 'MFT prepares financing files for companies in Egypt and runs financing readiness reviews for companies in Saudi Arabia: we reconcile and test the figures, build the cash flow forecast and the lender pack through our [[services/virtual-cfo/|Virtual CFO]] and [[services/financial-consulting/|financial consulting]] teams. We do not sign audit opinions, act as a lender or apply to Kafalah on your behalf; the application goes through your bank.' },
      { p: 'This article is general information as of 8 December 2026. Kafalah’s products, eligibility rules and fees, and each bank’s requirements, are set by the program and the banks and can change; confirm them on kafalah.gov.sa and with your bank.' }
    ],
    faq: [
      { q: 'Can I apply to Kafalah directly?', a: 'According to kafalah.gov.sa, the program does not grant financing itself; it guarantees financing granted by participating financiers. You apply for financing to a participating bank, and the bank submits the guarantee request to Kafalah.' },
      { q: 'Does Kafalah charge the business for the guarantee?', a: 'The program states that it charges SMEs nothing for the guarantee, and that financiers pay an annual administrative fee. The bank’s own financing costs are separate; ask the bank for the full cost of the facility.' },
      { q: 'Do banks require audited financial statements?', a: 'Requirements vary by bank, product and company size, so ask your bank for its list. In practice audited statements, or at least reconciled statements prepared to recognised standards, make a credit file much easier to verify.' },
      { q: 'What makes a bank reject a financing application?', a: 'Banks do not always give reasons, but common weaknesses include revenue that does not match tax or bank records, insufficient cash flow to service debt, undisclosed existing facilities, delinquencies on the credit bureau report, and books the lender cannot rely on.' },
      { q: 'How early should we prepare?', a: 'Three to six months before applying is a sensible target. Reconciling revenue to tax records, cleaning working capital balances and closing the books on time takes several monthly cycles.' }
    ],
    sources: [
      { label: 'Kafalah Program, About Kafalah', url: 'https://www.kafalah.gov.sa/en/About' },
      { label: 'Kafalah Program, FAQ', url: 'https://kafalah.gov.sa/en/Help/FAQ/Pages/default.aspx' },
      { label: 'Kafalah Program, FAQ: What are the steps taken to benefit from Kafalah', url: 'https://www.kafalah.gov.sa/en/Help/FAQ/Pages/What-are-the-steps-taken-to-benefit-from-Kafalah.aspx' },
      { label: 'Kafalah Program, FAQ: Why is the activity under establishment not accepted by the financiers', url: 'https://kafalah.gov.sa/en/Help/FAQ/Pages/Why-is-the-activity-under-establishment-not-accepted-by-the-financiers.aspx' },
      { label: 'Bank Albilad, Kafalah Program', url: 'https://bankalbilad.com/en/sme/financing/Pages/KAFALAH.aspx' },
      { label: 'SAIB, Kafalah Program', url: 'https://rewards.saib.com.sa/en/kafalah-program' },
      { label: 'SIMAH, Commercial credit report', url: 'https://simah.com/en/business/Pages/commercial-report.aspx' },
      { label: 'Enterprise, "Your guide to understanding, obtaining and maintaining your iScore" (December 2026)', url: 'https://enterpriseam.com/egypt/2026/12/06/your-guide-to-understanding-obtaining-and-maintaining-your-iscore/' }
    ]
  },
  ar: {
    slug: 'financing-readiness-bank-kafalah',
    topic: 'compliance',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تنفتح على ملف الجهة الممولة، تصطف فيه قائمة الدخل والتدفقات النقدية وكشوف البنوك تحت خط سماوي واحد يقود إلى ختم ضمان.' },
    date: '2027-02-26',
    title: 'قبل أن تطلب تمويلًا بنكيًا أو ضمان كفالة: ما الذي يقرؤه المموّل في قوائمك المالية',
    metaTitle: 'التمويل البنكي وكفالة: ما الذي يقرؤه المموّل',
    dek: 'مسؤول الائتمان في القاهرة ومحلل البنك في الرياض يسألان السؤال ذاته: هل تستطيع هذه المنشأة السداد من نقديتها؟ يشرح هذا الدليل ما يقرؤه المموّل في قوائمك، وكيف يعمل برنامج كفالة في السعودية، وكيف تجهز ملفك المالي قبل التقديم.',
    description: 'الاستعداد للتمويل البنكي في مصر أو تمويل كفالة في السعودية: ما يقرؤه المموّل في قوائمك، وكيف يعمل برنامج كفالة، وقائمة جاهزية للتمويل.',
    keywords: [
      'شروط التمويل البنكي للشركات في مصر',
      'متطلبات برنامج كفالة',
      'تمويل المنشآت الصغيرة والمتوسطة في السعودية',
      'ما الذي يبحث عنه البنك في القوائم المالية',
      'تجهيز الملف الائتماني',
      'تقرير سمة والاستعلام الائتماني'
    ],
    about: ['برنامج كفالة تمويل المنشآت الصغيرة والمتوسطة', 'التحليل الائتماني البنكي', 'الشركة المصرية للاستعلام الائتماني {lat}(I-Score){/lat}', 'الشركة السعودية للمعلومات الائتمانية (سمة)', 'القوائم المالية'],
    answer: 'يقرأ المموّل قوائمك ليجيب عن سؤال واحد: هل تستطيع المنشأة السداد من تدفقها النقدي؟ فيختبر هل الإيرادات حقيقية ومطابقة للسجلات الضريبية والبنكية، وهل الهوامش ورأس المال العامل مستقرة، وحجم الديون القائمة، وهل الدفاتر مراجعة ومطابقة. وفي السعودية يضمن برنامج كفالة جزءًا من مخاطر البنك، لكن البنك يطبق تقييمه الائتماني الخاص، فالاستعداد ذاته مطلوب.',
    takeaways: [
      'كفالة لا تُقرض: وفق موقعها الرسمي {lat}kafalah.gov.sa{/lat}، تضمن التمويل الذي تمنحه الجهات الممولة المتعاونة، والبنك هو من يرفع طلب الضمان.',
      'الضمان يخفض مخاطر البنك ولا يحل محل معاييره الائتمانية، فيجب أن تجتاز قوائمك مراجعة ائتمانية عادية.',
      'المموّل يطابق: الإيرادات في القوائم مقابل إقرارات القيمة المضافة وبيانات الفوترة الإلكترونية وكشوف البنوك؛ والتعارض يُفقد المصداقية أكثر من ضعف الأرقام.',
      'تقارير الاستعلام الائتماني ({lat}I-Score{/lat} في مصر وسمة في السعودية) تُظهر تسهيلاتك القائمة وأي تعثر؛ راجع تقريرك قبل أن يراجعه البنك.',
      'جهّز ثلاثة أمور قبل التقديم: قوائم مطابقة ومراجعة إن أمكن، وحسابات إدارية حديثة، وتوقعات تدفق نقدي تبين كيف يُسدد التمويل.'
    ],
    body: [
      { p: 'يتقدم كثير من أصحاب المنشآت إلى البنك بنشاط جيد وملف ضعيف: قوائم تصل متأخرة، وأرقام إدارية لا تطابق المراجعة، وإيرادات أعلى في العرض التقديمي منها في إقرارات القيمة المضافة. فيتعثر الطلب، لا لأن النشاط لا يحتمل الدين، بل لأن المموّل لا يستطيع التحقق من قدرته. يتناول هذا الدليل التمويل البنكي في مصر والتمويل المضمون من برنامج كفالة في السعودية، كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'كيف يعمل برنامج كفالة في السعودية؟' },
      { p: 'برنامج كفالة هو برنامج ضمان التمويل للمنشآت الصغيرة والمتوسطة في المملكة. ووفق موقعه الرسمي، لا يمنح البرنامج التمويل أو القروض بنفسه، بل يعمل عبر الجهات الممولة المتعاونة. فحين يحتاج البنك تغطية لمخاطره على تسهيل لمنشأة صغيرة أو متوسطة، يرفع طلب الضمان إلى البرنامج، فيدرسه ويصدر الضمان لصالح الجهة الممولة عند الموافقة. ويذكر البرنامج أنه يضمن التسهيلات الائتمانية الممنوحة للمنشآت وفق صيغ التمويل المتوافقة مع الشريعة المعتمدة لدى الجهات الممولة، وأنه لا يتقاضى من المنشأة أي مقابل عن الضمان، بينما تدفع الجهات الممولة رسومًا إدارية سنوية.' },
      { p: 'ويترتب على ذلك أمران عمليان. الأول: أنك تتقدم إلى بنك مشارك لا إلى كفالة. والثاني: أن البنك يجري تقييمه الائتماني الخاص؛ فبنك البلاد مثلًا يشير إلى أن الأهلية تخضع لمعاييره الائتمانية وقطاعاته المستهدفة. والأنشطة المؤهلة ونسب الضمان وحدوده منشورة على موقع البرنامج وقابلة للتغيير، فتأكد منها على الموقع أو مع البنك قبل أن تبني خطتك عليها. ويشير البرنامج أيضًا إلى أن الأنشطة تحت التأسيس لا تُقبل إلا بشروط معينة.' },
      { h2: 'ما الذي يقرؤه المموّل في قوائمك المالية؟' },
      { p: 'أيًا كان البلد، يقرأ محلل الائتمان قوائمك ليحكم على القدرة على السداد، ثم يبحث عن أدلة على أن هذه القوائم يُعتمد عليها. يلخص الجدول ما ينظر إليه عادة وما يُضعف الملف.' },
      { table: {
        caption: 'ما يقرؤه المموّل عادة في الملف المالي لمنشأة صغيرة أو متوسطة',
        head: ['المجال', 'ما يقرؤه المموّل', 'ما يُضعف الملف'],
        rows: [
          ['جودة الإيرادات', 'الاتجاه، وتركّز العملاء، والمبيعات المتكررة مقابل غير المتكررة', 'إيرادات لا تطابق إقرارات القيمة المضافة أو بيانات الفوترة الإلكترونية أو المقبوضات البنكية'],
          ['الربحية', 'هوامش إجمالي الربح والربح التشغيلي واستقرارها', 'تقلبات كبيرة غير مفسرة؛ ربح تصنعه بنود غير متكررة'],
          ['توليد النقدية', 'التدفق النقدي التشغيلي مقابل الربح؛ وتحويل الربح إلى نقد', 'ربح يرتفع ونقدية تنخفض'],
          ['رأس المال العامل', 'أيام التحصيل والسداد، ومستويات المخزون، والأعمار', 'ذمم قديمة لم تُعدم؛ مخزون لا يطابق الجرد'],
          ['الديون والقدرة على السداد', 'التسهيلات القائمة وجدول السداد والنقد المتاح لخدمة الدين', 'تسهيلات غير مفصح عنها، وسحب على المكشوف كتمويل دائم، وعقود إيجار مُغفلة'],
          ['أرصدة الملاك والأطراف ذات العلاقة', 'المستحق للملاك والشركات الشقيقة والمستحق منهم', 'مسحوبات كبيرة للملاك مقيدة كذمم مدينة؛ أرصدة أطراف ذات علاقة غير مفسرة'],
          ['حقوق الملكية والملاءة', 'الأرباح المبقاة ورأس المال والخسائر', 'خسائر متراكمة تآكل رأس المال'],
          ['الالتزام', 'الإقرارات الضريبية والزكوية محدثة، ولا نزاعات قائمة، والتراخيص سارية', 'إقرارات غير مقدمة، وربوط مفتوحة، وتسجيلات منتهية'],
          ['موثوقية الدفاتر', 'رأي المراجع وخطاب الإدارة واتساق الأرقام الإدارية مع المراجعة', 'رأي متحفظ، وتسويات مراجعة متكررة، وحسابات إدارية تتغير']
        ]
      } },
      { p: 'لاحظ أن نصف الجدول يتعلق بالموثوقية لا بالأداء. فالمحلل يقبل عادة هوامش متواضعة موثقة جيدًا أكثر من هوامش قوية لا يمكن تتبعها. وإن لم تكن متأكدًا من اجتياز دفاترك هذا الاختبار، فابدأ بمقال [[blog/signs-company-accounts-unreliable/|علامات أن حسابات شركتك غير موثوقة]].' },
      { h2: 'ما المطابقات التي يجريها البنك؟' },
      { ul: [
        'القوائم مقابل كشوف البنوك: إجمالي المقبوضات عبر حساباتك مقارنة بالإيرادات والتحصيلات المعلنة.',
        'القوائم مقابل السجلات الضريبية: الإيرادات مقارنة بإقرارات القيمة المضافة، وبسجلات الفوترة الإلكترونية حين يطلبها المموّل. وفي مصر والسعودية معًا تعني الفوترة الإلكترونية أن الجهة الضريبية تملك بيانات مبيعاتك بالفعل.',
        'الحسابات الإدارية مقابل القوائم المراجعة: يجب أن تقترب أرقام نهاية السنة الإدارية من الأرقام المراجعة، وأن يُفسر أي فرق.',
        'تقرير الاستعلام الائتماني: في مصر، {lat}I-Score{/lat} هي جهة الاستعلام الائتماني المرخصة الخاضعة لإشراف البنك المركزي المصري، وتغطي تقاريرها التسهيلات والسحب على المكشوف والشيكات المرتدة المسجلة على الشركات. وفي السعودية، يُظهر التقرير الائتماني التجاري من سمة التسهيلات القائمة وحالات التعثر، وتذكر سمة أن التقرير يعرض المعلومات دون توصية بقرار ائتماني.',
        'الضمانات: الكفالات الشخصية والأصول المقدمة، وفي السعودية طلب ضمان كفالة من عدمه.'
      ] },
      { h2: 'كيف تستعد الشركة المصرية للتمويل البنكي؟' },
      { p: 'تختلف المستندات التي تطلبها البنوك في مصر بحسب البنك والمنتج، فاطلب قائمة البنك مبكرًا. وتجربتنا أن الملف يكون أقوى حين يشمل ما يلي.' },
      { ol: [
        'قوائم مالية مراجعة للسنوات الأخيرة، مع تقرير مراقب الحسابات، وخطاب الإدارة إن وجد مع ما يثبت معالجة ملاحظاته.',
        'حسابات إدارية للسنة الجارية مطابقة للأستاذ العام، مع جسر يربطها بآخر أرقام مراجعة.',
        'مطابقة الإيرادات مع إقرارات القيمة المضافة والمستندات المقبولة على منظومتي الفاتورة والإيصال الإلكتروني.',
        'تقارير أعمار العملاء والموردين، وتقرير مخزون مطابق لآخر جرد، وجدول بكل التسهيلات القائمة.',
        'ما يثبت الموقف الضريبي: الإقرارات المقدمة وأي ربوط أو نزاعات مفتوحة ومرحلتها.',
        'توقعات تدفق نقدي تبين كيف يُسحب التمويل الجديد ويُسدد؛ و[[blog/thirteen-week-cash-flow-forecast/|توقعات التدفق النقدي لثلاثة عشر أسبوعًا]] أساس جيد للمدى القصير.'
      ] },
      { h2: 'كيف تستعد المنشأة السعودية لتمويل مضمون من كفالة؟' },
      { p: 'الملف مشابه، مع السجلات السعودية بدل المصرية. توقّع أن يتحقق البنك من السجل التجاري والتراخيص وتسجيل القيمة المضافة واتساق قوائمك مع إقراراتك لدى هيئة الزكاة والضريبة والجمارك. فالبنك السعودي للاستثمار مثلًا يذكر ضمن المستندات المطلوبة لطلبات كفالة شهادة السعودة السارية والترخيص التجاري والعنوان الوطني وشهادة تسجيل القيمة المضافة؛ وهذه متطلبات ذلك البنك، فاطلب قائمة بنكك.' },
      { ul: [
        'القوائم المالية المودعة على منصة قوائم حيث يلزم، ومراجعة حيث يشترط نظام الشركات تعيين مراجع.',
        'إقرارات القيمة المضافة مطابقة لسجلات الفوترة الإلكترونية (فاتورة) والدفتر؛ والطريقة في مقال [[blog/saudi-zatca-penalties-audit-readiness/|الاستعداد لفحص هيئة الزكاة والضريبة والجمارك]].',
        'الإقرارات الزكوية والضريبية محدثة، مع توثيق أي ربط من الهيئة وحالته.',
        'حسابات إدارية وتوقعات تدفق نقدي تبين القدرة على سداد التسهيل المطلوب.',
        'مراجعة التقرير التجاري من سمة مسبقًا، ورفع أي خطأ إلى الجهة العضو المبلّغة.'
      ] },
      { h2: 'ما قائمة الجاهزية للتمويل؟' },
      { p: 'قائمة الجاهزية للتمويل قائمة قصيرة بالأدلة التي تتيح للمموّل التحقق من القدرة على السداد بسرعة. استخدمها قبل التقديم بثلاثة إلى ستة أشهر، لأن إصلاح المطابقات يستغرق وقتًا.' },
      { table: {
        caption: 'قائمة الجاهزية للتمويل (مصر والسعودية)',
        head: ['البند', 'يكون جاهزًا حين', 'المسؤول'],
        rows: [
          ['قوائم نهاية السنة', 'مقفلة ومراجعة حيث يلزم، والتسويات مرحلة في الدفتر', 'المدير المالي والمراجع الخارجي'],
          ['الإقفال الشهري', 'شهور السنة الجارية مقفلة ومحمية بتاريخ قفل، والتقرير الإداري متسق مع الدفتر', 'رئيس الحسابات'],
          ['مطابقة الإيرادات', 'الإيرادات مطابقة لإقرارات القيمة المضافة وسجلات الفوترة الإلكترونية والمقبوضات البنكية', 'رئيس الحسابات'],
          ['رأس المال العامل', 'أعمار العملاء والموردين مراجعة، والمخزون مطابق للجرد، والأرصدة المشكوك فيها مخصصة', 'المدير المالي'],
          ['جدول الديون', 'كل التسهيلات والإيجارات والضمانات مدرجة بشروط سدادها', 'المدير المالي'],
          ['أرصدة الملاك', 'أرصدة الملاك والأطراف ذات العلاقة مفسرة أو مسددة أو موثقة', 'المالك والمدير المالي'],
          ['الالتزام', 'الإقرارات الضريبية والزكوية محدثة، والربوط المفتوحة موثقة', 'مسؤول الضرائب'],
          ['التوقعات', 'توقعات تدفق نقدي تبين السحب والسداد مع الافتراضات', 'المدير المالي']
        ]
      } },
      { p: 'وجاهزية نهاية السنة مشروحة في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال نهاية السنة لمصر والسعودية]]، وأثر الجاهزية على المراجعة ذاتها في مقال [[blog/external-audit-fees-readiness/|ما الذي يحدد أتعاب المراجعة الخارجية]].' },
      { quote: 'البنوك تموّل التدفق النقدي الذي تستطيع التحقق منه، ومهمتك قبل التقديم أن تجعل التحقق سهلًا.' },
      { p: 'تُعد {lat}MFT{/lat} ملفات التمويل للشركات في مصر، وتنفذ مراجعات جاهزية التمويل للمنشآت في السعودية: نطابق الأرقام ونختبرها، ونبني توقعات التدفق النقدي وملف المموّل عبر فريقي [[services/virtual-cfo/|المدير المالي الافتراضي]] و[[services/financial-consulting/|الاستشارات المالية]]. ولا نوقّع آراء مراجعة، ولا نعمل جهة تمويل، ولا نتقدم إلى كفالة نيابة عنك؛ فالطلب يمر عبر بنكك.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}. منتجات كفالة وشروط أهليتها ورسومها، ومتطلبات كل بنك، يحددها البرنامج والبنوك وقابلة للتغيير؛ فتأكد منها على موقع البرنامج ومع بنكك.' }
    ],
    faq: [
      { q: 'هل أتقدم إلى كفالة مباشرة؟', a: 'وفق موقع البرنامج، لا تمنح كفالة التمويل بنفسها، بل تضمن التمويل الذي تمنحه الجهات الممولة المشاركة. فتتقدم بطلب التمويل إلى بنك مشارك، ويرفع البنك طلب الضمان إلى كفالة.' },
      { q: 'هل تتقاضى كفالة من المنشأة مقابل الضمان؟', a: 'يذكر البرنامج أنه لا يتقاضى من المنشآت أي مقابل عن الضمان، وأن الجهات الممولة تدفع رسومًا إدارية سنوية. أما تكاليف التمويل لدى البنك فمنفصلة؛ فاطلب من البنك التكلفة الكاملة للتسهيل.' },
      { q: 'هل تشترط البنوك قوائم مالية مراجعة؟', a: 'تختلف المتطلبات بحسب البنك والمنتج وحجم المنشأة، فاطلب قائمة بنكك. وعمليًا تجعل القوائم المراجعة، أو على الأقل القوائم المطابقة المعدة وفق معايير معترف بها، التحقق من الملف الائتماني أسهل كثيرًا.' },
      { q: 'ما الذي يجعل البنك يرفض طلب التمويل؟', a: 'لا تذكر البنوك الأسباب دائمًا، لكن من نقاط الضعف الشائعة: إيرادات لا تطابق السجلات الضريبية أو البنكية، وتدفق نقدي لا يكفي لخدمة الدين، وتسهيلات قائمة غير مفصح عنها، وتعثر في تقرير الاستعلام الائتماني، ودفاتر لا يستطيع المموّل الاعتماد عليها.' },
      { q: 'متى نبدأ الاستعداد؟', a: 'قبل التقديم بثلاثة إلى ستة أشهر هدف معقول؛ فمطابقة الإيرادات مع السجلات الضريبية وتنظيف أرصدة رأس المال العامل وإقفال الدفاتر في موعدها تحتاج عدة دورات شهرية.' }
    ],
    sources: [
      { label: 'برنامج كفالة، عن كفالة', url: 'https://www.kafalah.gov.sa/en/About' },
      { label: 'برنامج كفالة، الأسئلة الشائعة', url: 'https://kafalah.gov.sa/en/Help/FAQ/Pages/default.aspx' },
      { label: 'برنامج كفالة، الأسئلة الشائعة: ما خطوات الاستفادة من كفالة', url: 'https://www.kafalah.gov.sa/en/Help/FAQ/Pages/What-are-the-steps-taken-to-benefit-from-Kafalah.aspx' },
      { label: 'برنامج كفالة، الأسئلة الشائعة: لماذا لا يقبل الممولون النشاط تحت التأسيس', url: 'https://kafalah.gov.sa/en/Help/FAQ/Pages/Why-is-the-activity-under-establishment-not-accepted-by-the-financiers.aspx' },
      { label: 'بنك البلاد، برنامج كفالة', url: 'https://bankalbilad.com/en/sme/financing/Pages/KAFALAH.aspx' },
      { label: 'البنك السعودي للاستثمار، برنامج كفالة', url: 'https://rewards.saib.com.sa/en/kafalah-program' },
      { label: 'سمة، التقرير الائتماني التجاري', url: 'https://simah.com/en/business/Pages/commercial-report.aspx' },
      { label: '{lat}Enterprise{/lat}، دليل فهم تقرير {lat}iScore{/lat} والحصول عليه والحفاظ عليه (ديسمبر {lat}2026{/lat})', url: 'https://enterpriseam.com/egypt/2026/12/06/your-guide-to-understanding-obtaining-and-maintaining-your-iscore/' }
    ]
  }
};
