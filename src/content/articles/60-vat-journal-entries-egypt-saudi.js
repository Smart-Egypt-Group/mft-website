// 60. VAT journal entries with worked examples for Egypt (14%) and Saudi Arabia (15%): sales, purchases, imports, credit notes, settlement, non-recoverable VAT
module.exports = {
  en: {
    slug: 'vat-journal-entries-egypt-saudi',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: a white ledger page with two columns, debit and credit, receives flows of sales, purchases and imports through a glowing white core; output VAT and input VAT collect in two navy boxes that meet at a cyan settlement line marked payable.' },
    date: '2027-04-09',
    title: 'VAT journal entries in Egypt and Saudi Arabia: worked examples',
    metaTitle: 'VAT Journal Entries: Egypt and Saudi Examples',
    dek: 'Most VAT return problems start as journal entry problems. Here are the entries for sales, purchases, imports, credit notes, the period settlement and non-recoverable VAT, worked side by side at Egypt’s 14% and Saudi Arabia’s 15%, with illustrative round numbers.',
    description: 'VAT journal entries with worked examples for Egypt (14%) and Saudi Arabia (15%): sales, purchases, imports, credit notes, settlement and non-recoverable VAT.',
    keywords: [
      'VAT journal entries',
      'قيود ضريبة القيمة المضافة',
      'VAT accounting entries Egypt 14%',
      'VAT journal entry Saudi Arabia 15%',
      'import VAT journal entry',
      'VAT settlement entry'
    ],
    about: ['Value added tax accounting', 'Egyptian VAT Law No. 67 of 2016', 'Saudi VAT Law and Implementing Regulations', 'Zakat, Tax and Customs Authority (ZATCA)', 'Egyptian Tax Authority (ETA)', 'Odoo Accounting'],
    answer: 'VAT accounting uses three accounts: output VAT (a liability credited on sales), input VAT (an asset debited on recoverable purchases and imports), and a VAT settlement or payable account. At the end of each period, output VAT is offset against input VAT and the net is paid or carried forward. Egypt’s standard rate is 14% and Saudi Arabia’s is 15%; non-recoverable VAT is added to cost.',
    takeaways: [
      'Egypt’s standard VAT rate is 14% under Law No. 67 of 2016; Saudi Arabia’s standard rate has been 15% since 1 July 2020.',
      'Keep output VAT, input VAT and the VAT settlement account separate; never net them inside one account during the period.',
      'Import VAT is paid to customs on the customs value plus duties and other charges, and is recorded as input VAT when it is recoverable.',
      'A credit note reverses output VAT only when it is a valid tax document: an ETA e-invoice credit note in Egypt, or a credit note referencing the original invoice under ZATCA’s rules.',
      'VAT that the law does not allow you to deduct is part of the cost of the item, not a receivable.'
    ],
    body: [
      { p: 'A VAT return is only as good as the journal entries behind it. When the return and the ledger disagree, the cause is almost always an entry: VAT posted to the wrong account, a credit note that did not reverse the tax, an import booked at the invoice value instead of the customs value, or blocked VAT left sitting as a receivable. This guide sets out the core VAT journal entries, worked side by side for Egypt and Saudi Arabia, as of 8 December 2026.' },
      { p: 'All amounts below are illustrative round numbers chosen to make the arithmetic easy to follow. They are not drawn from any client and are not benchmarks. Currency is EGP for Egypt and SAR for Saudi Arabia; the same net amounts are used in both columns so the rate difference is visible.' },
      { h2: 'Which accounts does VAT accounting use?' },
      { p: 'Three accounts do the work. Output VAT is a liability: the tax you charge customers and owe the authority. Input VAT is an asset: the tax you paid on purchases and imports that the law allows you to deduct. The VAT settlement account (often called VAT payable) receives both balances at period end and shows the net amount to pay or carry forward. Keeping the three apart is what makes the monthly reconciliation possible.' },
      { table: {
        caption: 'Standard VAT rates used in the examples (confirm current rates; as of 8 December 2026)',
        head: ['Country', 'Standard rate', 'Legal basis'],
        rows: [
          ['Egypt', '14%', 'VAT Law No. 67 of 2016, as amended (including Law No. 157 of 2025)'],
          ['Saudi Arabia', '15%', 'VAT Law and Implementing Regulations; rate raised from 5% to 15% from 1 July 2020']
        ]
      } },
      { p: 'Both countries also have zero-rated and exempt supplies, and Egypt has specific schedule rates for some goods and services. The examples use the standard rate only.' },
      { h2: 'What is the journal entry for a taxable sale?' },
      { p: 'Example: a sale of goods for a net amount of 200,000, invoiced on credit.' },
      { table: {
        caption: 'Taxable sale, net 200,000 (illustrative)',
        head: ['Account', 'Egypt (14%) Dr', 'Egypt (14%) Cr', 'Saudi (15%) Dr', 'Saudi (15%) Cr'],
        rows: [
          ['Accounts receivable', '228,000', '', '230,000', ''],
          ['Sales revenue', '', '200,000', '', '200,000'],
          ['Output VAT', '', '28,000', '', '30,000']
        ]
      } },
      { p: 'The output VAT is recognised when the tax becomes due under each law, which is normally linked to the invoice, delivery or payment, whichever the law specifies first. In both countries the invoice must also exist as a valid e-invoice: on the ETA system in Egypt, and through FATOORA in Saudi Arabia.' },
      { h2: 'What is the journal entry for a purchase with recoverable VAT?' },
      { p: 'Example: a purchase of goods for resale for a net amount of 60,000, on credit, supported by a valid tax invoice.' },
      { table: {
        caption: 'Purchase with recoverable VAT, net 60,000 (illustrative)',
        head: ['Account', 'Egypt (14%) Dr', 'Egypt (14%) Cr', 'Saudi (15%) Dr', 'Saudi (15%) Cr'],
        rows: [
          ['Inventory (or expense)', '60,000', '', '60,000', ''],
          ['Input VAT', '8,400', '', '9,000', ''],
          ['Accounts payable', '', '68,400', '', '69,000']
        ]
      } },
      { p: 'Input VAT is recoverable only with a valid tax document in the company’s name, related to taxable activity. In Egypt that generally means a valid e-invoice on the ETA system, which is why the problems in [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes in Odoo]] become VAT problems. In Saudi Arabia, ZATCA’s input tax deduction guideline sets out the conditions, including holding a valid tax invoice.' },
      { h2: 'How do you record VAT on imports?' },
      { p: 'Import VAT is paid to customs at the point of import, calculated on the customs value plus customs duty and other charges as each law defines them, not on the supplier’s invoice alone. Egypt’s VAT Law sets the base for imported goods as the customs value plus customs duty and other taxes and fees. ZATCA’s guideline on imports sets the Saudi base. Saudi Arabia also allows VAT-registered importers, subject to ZATCA’s approval, to account for import VAT through the VAT return instead of paying it at customs; check whether your company has that approval before you choose the entry.' },
      { p: 'Example: goods with a customs value of 40,000 and customs duty of 2,000 (both illustrative), so a VAT base of 42,000.' },
      { table: {
        caption: 'Import VAT paid at customs, VAT base 42,000 (illustrative)',
        head: ['Account', 'Egypt (14%) Dr', 'Egypt (14%) Cr', 'Saudi (15%) Dr', 'Saudi (15%) Cr'],
        rows: [
          ['Inventory (customs value plus duty)', '42,000', '', '42,000', ''],
          ['Input VAT on imports', '5,880', '', '6,300', ''],
          ['Bank (paid to customs)', '', '5,880', '', '6,300'],
          ['Bank or customs broker (duty)', '', '2,000', '', '2,000'],
          ['Accounts payable (foreign supplier)', '', '40,000', '', '40,000']
        ]
      } },
      { p: 'Keep the customs declaration with the entry: it is the tax document that supports the input VAT. A separate input VAT on imports account, or a tag on the entry, makes the import line on the return easy to reconcile. Customs duty is part of the inventory cost and is not recoverable as VAT.' },
      { h2: 'What is the journal entry for a credit note?' },
      { p: 'Example: the customer returns goods worth a net 10,000 from the earlier sale. A credit note reverses the revenue and the output VAT.' },
      { table: {
        caption: 'Sales credit note, net 10,000 (illustrative)',
        head: ['Account', 'Egypt (14%) Dr', 'Egypt (14%) Cr', 'Saudi (15%) Dr', 'Saudi (15%) Cr'],
        rows: [
          ['Sales returns (or revenue)', '10,000', '', '10,000', ''],
          ['Output VAT', '1,400', '', '1,500', ''],
          ['Accounts receivable', '', '11,400', '', '11,500']
        ]
      } },
      { p: 'The entry is only half of it. The output VAT reduction is supported only if the credit note is a valid tax document: in Egypt it is issued through the ETA e-invoicing system against the original invoice, and in Saudi Arabia ZATCA’s invoicing guideline requires the credit note to reference the original tax invoice and, in the integration phase, to pass through FATOORA. A credit note posted in the ledger but not issued electronically creates a difference between the return and the authority’s data.' },
      { h2: 'How do you settle VAT at the end of the period?' },
      { p: 'At period end, transfer output and input VAT to the settlement account, then pay the net. Using the examples above, Egypt has output VAT of 28,000 less 1,400 on the credit note, so 26,600, and input VAT of 8,400 plus 5,880, so 14,280. Saudi Arabia has output VAT of 30,000 less 1,500, so 28,500, and input VAT of 9,000 plus 6,300, so 15,300.' },
      { table: {
        caption: 'Period-end VAT settlement using the examples above (illustrative)',
        head: ['Account', 'Egypt Dr', 'Egypt Cr', 'Saudi Dr', 'Saudi Cr'],
        rows: [
          ['Output VAT (close the balance)', '26,600', '', '28,500', ''],
          ['Input VAT, including imports (close the balance)', '', '14,280', '', '15,300'],
          ['VAT payable (net due)', '', '12,320', '', '13,200']
        ]
      } },
      { p: 'When the return is paid, debit VAT payable and credit bank for the same amount. If input VAT exceeds output VAT, the net is a debit balance carried forward or claimed under each country’s refund rules. Egypt’s VAT return is filed monthly, within the month following the period; Saudi returns are monthly or quarterly as ZATCA assigns and are due by the end of the month following the period. Our guide to [[blog/egypt-vat-return-odoo/|preparing the Egypt VAT return from Odoo]] shows the reconciliation step by step.' },
      { h2: 'How do you record non-recoverable VAT?' },
      { p: 'VAT that the law does not allow you to deduct is part of the cost of what you bought. In Saudi Arabia, article 50 of the VAT Implementing Regulations blocks input tax on specified categories; EY reports that the 2025 amendments extended the restriction to food, hospitality and workplace beverage services. In Egypt, VAT is not deductible where the conditions of the law are not met, for example where the purchase is not related to taxable activity or is not supported by a valid tax document.' },
      { p: 'Example: an expense in a blocked or non-deductible category for a net 5,000.' },
      { table: {
        caption: 'Non-recoverable VAT, net 5,000 (illustrative)',
        head: ['Account', 'Egypt (14%) Dr', 'Egypt (14%) Cr', 'Saudi (15%) Dr', 'Saudi (15%) Cr'],
        rows: [
          ['Expense (net plus VAT)', '5,700', '', '5,750', ''],
          ['Accounts payable or bank', '', '5,700', '', '5,750']
        ]
      } },
      { p: 'Do not post the VAT to input VAT and leave it there. Blocked VAT sitting in the receivable account overstates the claim on the return and is one of the first things an examiner tests.' },
      { quote: 'Every VAT difference we investigate ends at a journal entry. Fix the entry and the return follows.' },
      { h2: 'How does this work in Odoo?' },
      { p: 'In Odoo, each tax is configured with the account that receives the tax amount and the tax grid that maps it to a box on the return. Separate taxes for standard-rated sales, standard-rated purchases, imports and non-deductible purchases (where the tax amount is added to the expense rather than posted to input VAT) give the entries above automatically. Odoo’s tax return feature then produces the closing entry that moves output and input VAT to the settlement account for the period, which replaces the manual settlement entry. The month-end steps are in our [[blog/month-end-close-checklist-odoo/|month-end close checklist for Odoo]], and for Saudi entities the e-invoicing side is in the [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist for Odoo]].' },
      { h2: 'What is a VAT entries checklist?' },
      { ul: [
        'Output VAT, input VAT, input VAT on imports and VAT payable kept as separate accounts.',
        'Every sales invoice and credit note matched to a valid e-invoice in the authority’s system.',
        'Every import entry supported by the customs declaration, at the customs value plus duty.',
        'Blocked and non-deductible categories configured to post VAT to cost, not to input VAT.',
        'Monthly reconciliation of the ledger to the VAT return and the e-invoicing data.',
        'Settlement entry posted for every period, and the payment matched to it.'
      ] },
      { p: 'MFT sets up the tax configuration in Odoo and reviews VAT entries and reconciliations for companies in Egypt; in Saudi Arabia we do this as a readiness review and Odoo configuration alongside the company’s own accounting team, and the SEG Audit platform can test the full population of VAT entries. Contact the [[services/tax-solutions/|tax solutions team]].' },
      { p: 'This article is general information as of 8 December 2026, not tax advice. All amounts are illustrative. Rates, bases and deduction rules are set by law and change; confirm them with the ETA, ZATCA or your adviser.' }
    ],
    faq: [
      { q: 'Should output and input VAT be in the same account?', a: 'No. Keep them in separate accounts during the period and move both to a VAT settlement account at period end. A single netted account makes it hard to reconcile each box of the return and to spot errors.' },
      { q: 'Is customs duty part of the import VAT base?', a: 'Yes, in both countries the import VAT base includes the customs value plus customs duty and other charges as each law defines them. Customs duty itself is a cost of the goods, not recoverable VAT.' },
      { q: 'Can I reduce output VAT with a credit note posted only in the ledger?', a: 'No. The credit note must be a valid tax document: issued on the ETA e-invoicing system in Egypt, or referencing the original invoice and passing through FATOORA in Saudi Arabia. Otherwise the ledger and the authority’s data will differ.' },
      { q: 'What happens if input VAT is larger than output VAT?', a: 'The net is a debit balance that is carried forward or claimed as a refund under each country’s rules and conditions. Keep the supporting invoices and customs documents ready, because refund claims attract review.' },
      { q: 'Where does non-recoverable VAT go?', a: 'Into the cost of the item: the expense, inventory or asset. Leaving it in input VAT overstates the deduction on the return.' }
    ],
    sources: [
      { label: 'Egyptian Tax Authority, VAT Law No. 67 of 2016 (English, PDF)', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
      { label: 'Egyptian Tax Authority, VAT Executive Regulations (English, PDF)', url: 'https://eta.gov.eg/sites/default/files/2024-02/VAT-Executive-Regulations-English.pdf' },
      { label: 'EY, Egypt introduces significant VAT updates on certain goods and services (Law No. 157 of 2025)', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
      { label: 'PwC Worldwide Tax Summaries, Saudi Arabia: other taxes (VAT)', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes' },
      { label: 'ZATCA, Guideline on Imports and Exports under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf' },
      { label: 'ZATCA, Guideline on Input Tax Deduction under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Input-Tax-Deduction-under-VAT-Provisions.pdf' },
      { label: 'ZATCA, Guideline for Tax Invoicing and Records under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'EY, Saudi Arabia approves amendments to VAT Implementing Regulations (article 50)', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-approves-amendments-to-vat-implementing-regulations' },
      { label: 'ZATCA, Zakat Declaration and Tax Returns Calendar', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: tax administration (monthly VAT return)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'Odoo documentation, Tax returns', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
    ]
  },
  ar: {
    slug: 'vat-journal-entries-egypt-saudi',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: صفحة دفتر بيضاء بعمودين، مدين ودائن، تستقبل تدفقات المبيعات والمشتريات والواردات عبر نواة بيضاء مضيئة؛ وتتجمع ضريبة المخرجات وضريبة المدخلات في صندوقين كحليين يلتقيان عند خط تسوية سماوي مكتوب عليه المستحق.' },
    date: '2027-04-09',
    title: 'قيود ضريبة القيمة المضافة في مصر والسعودية: أمثلة محلولة',
    metaTitle: 'قيود القيمة المضافة: أمثلة مصر والسعودية',
    dek: 'معظم مشكلات إقرار القيمة المضافة تبدأ مشكلاتٍ في القيود. نعرض هنا قيود المبيعات والمشتريات والواردات والإشعارات الدائنة وتسوية الفترة والضريبة غير القابلة للخصم، محلولة جنبًا إلى جنب بسعر {lat}14%{/lat} في مصر و{lat}15%{/lat} في السعودية، بأرقام توضيحية مقربة.',
    description: 'قيود ضريبة القيمة المضافة بأمثلة لمصر {lat}(14%){/lat} والسعودية {lat}(15%){/lat}: المبيعات والمشتريات والواردات والإشعارات الدائنة والتسوية والضريبة غير القابلة للخصم.',
    keywords: [
      'قيود ضريبة القيمة المضافة',
      'قيد ضريبة المبيعات والمشتريات',
      'قيود القيمة المضافة في مصر 14%',
      'قيود ضريبة القيمة المضافة في السعودية 15%',
      'قيد ضريبة الواردات',
      'قيد تسوية ضريبة القيمة المضافة'
    ],
    about: ['محاسبة ضريبة القيمة المضافة', 'قانون الضريبة على القيمة المضافة المصري رقم {lat}67{/lat} لسنة {lat}2016{/lat}', 'نظام ضريبة القيمة المضافة السعودي ولائحته التنفيذية', 'هيئة الزكاة والضريبة والجمارك', 'مصلحة الضرائب المصرية', '{lat}Odoo{/lat} للمحاسبة'],
    answer: 'تعتمد محاسبة ضريبة القيمة المضافة على ثلاثة حسابات: ضريبة المخرجات (التزام يُجعل دائنًا عند البيع)، وضريبة المدخلات (أصل يُجعل مدينًا عند الشراء والاستيراد القابلين للخصم)، وحساب تسوية أو ضريبة مستحقة. وفي نهاية كل فترة تُقاص المخرجات بالمدخلات، ويُسدد الصافي أو يُرحَّل. السعر العام {lat}14%{/lat} في مصر و{lat}15%{/lat} في السعودية، والضريبة غير القابلة للخصم تُضاف إلى التكلفة.',
    takeaways: [
      'السعر العام لضريبة القيمة المضافة في مصر {lat}14%{/lat} وفق القانون رقم {lat}67{/lat} لسنة {lat}2016{/lat}، وفي السعودية {lat}15%{/lat} منذ {lat}1{/lat} يوليو {lat}2020{/lat}.',
      'افصل ضريبة المخرجات وضريبة المدخلات وحساب التسوية، ولا تُجرِ المقاصة بينها داخل حساب واحد أثناء الفترة.',
      'تُسدد ضريبة الواردات للجمارك على القيمة الجمركية مضافًا إليها الرسوم والأعباء الأخرى، وتُسجل ضريبة مدخلات متى كانت قابلة للخصم.',
      'لا يخفض الإشعار الدائن ضريبة المخرجات إلا إذا كان مستندًا ضريبيًا صحيحًا: إشعارًا إلكترونيًا على منظومة المصلحة في مصر، أو إشعارًا يشير إلى الفاتورة الأصلية وفق قواعد الهيئة في السعودية.',
      'الضريبة التي لا يجيز النظام خصمها جزء من تكلفة البند، لا رصيد مدين.'
    ],
    body: [
      { p: 'إقرار القيمة المضافة لا يكون أدق من القيود التي تقف خلفه. فعندما يختلف الإقرار عن الدفاتر، يكون السبب في الغالب قيدًا: ضريبة رُحّلت إلى حساب خاطئ، أو إشعار دائن لم يعكس الضريبة، أو واردات سُجلت بقيمة الفاتورة بدل القيمة الجمركية، أو ضريبة غير قابلة للخصم تُركت رصيدًا مدينًا. يعرض هذا الدليل قيود القيمة المضافة الأساسية محلولة جنبًا إلى جنب لمصر والسعودية، وذلك حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}.' },
      { p: 'كل المبالغ أدناه أرقام توضيحية مقربة اختيرت لتيسير الحساب، وليست مأخوذة من أي عميل ولا تمثل معايير. العملة جنيه مصري لمصر وريال سعودي للسعودية، واستُخدمت المبالغ الصافية نفسها في العمودين ليظهر أثر اختلاف السعر.' },
      { h2: 'ما الحسابات المستخدمة في محاسبة القيمة المضافة؟' },
      { p: 'ثلاثة حسابات تؤدي العمل. ضريبة المخرجات التزام: الضريبة التي تحصلها من العملاء وتستحق للجهة الضريبية. وضريبة المدخلات أصل: الضريبة التي سددتها على المشتريات والواردات ويجيز النظام خصمها. وحساب التسوية (ويسمى غالبًا ضريبة القيمة المضافة المستحقة) يستقبل الرصيدين في نهاية الفترة، ويُظهر الصافي الواجب سداده أو ترحيله. والفصل بين الحسابات الثلاثة هو ما يجعل المطابقة الشهرية ممكنة.' },
      { table: {
        caption: 'الأسعار العامة المستخدمة في الأمثلة (تأكد من الأسعار السارية؛ حتى {lat}8{/lat} ديسمبر {lat}2026{/lat})',
        head: ['الدولة', 'السعر العام', 'الأساس النظامي'],
        rows: [
          ['مصر', '{lat}14%{/lat}', 'قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} وتعديلاته (ومنها القانون رقم {lat}157{/lat} لسنة {lat}2025{/lat})'],
          ['السعودية', '{lat}15%{/lat}', 'نظام ضريبة القيمة المضافة ولائحته التنفيذية؛ رُفع السعر من {lat}5%{/lat} إلى {lat}15%{/lat} اعتبارًا من {lat}1{/lat} يوليو {lat}2020{/lat}']
        ]
      } },
      { p: 'ولدى البلدين توريدات خاضعة لنسبة الصفر وأخرى معفاة، ولدى مصر أسعار جدول خاصة لبعض السلع والخدمات. والأمثلة هنا بالسعر العام وحده.' },
      { h2: 'ما قيد البيع الخاضع للضريبة؟' },
      { p: 'مثال: بيع بضاعة بمبلغ صافٍ قدره {lat}200,000{/lat} بالأجل.' },
      { table: {
        caption: 'بيع خاضع للضريبة، صافي {lat}200,000{/lat} (توضيحي)',
        head: ['الحساب', 'مصر {lat}(14%){/lat} مدين', 'مصر {lat}(14%){/lat} دائن', 'السعودية {lat}(15%){/lat} مدين', 'السعودية {lat}(15%){/lat} دائن'],
        rows: [
          ['العملاء (المدينون)', '{lat}228,000{/lat}', '', '{lat}230,000{/lat}', ''],
          ['إيرادات المبيعات', '', '{lat}200,000{/lat}', '', '{lat}200,000{/lat}'],
          ['ضريبة المخرجات', '', '{lat}28,000{/lat}', '', '{lat}30,000{/lat}']
        ]
      } },
      { p: 'تُثبت ضريبة المخرجات عندما تستحق وفق كل نظام، وهو ما يرتبط عادةً بالفاتورة أو التسليم أو السداد، أيها يحدده النظام أولًا. ويجب في البلدين أن توجد الفاتورة فاتورةً إلكترونية صحيحة: على منظومة المصلحة في مصر، وعبر منصة فاتورة في السعودية.' },
      { h2: 'ما قيد الشراء بضريبة قابلة للخصم؟' },
      { p: 'مثال: شراء بضاعة بغرض البيع بمبلغ صافٍ قدره {lat}60,000{/lat} بالأجل، مؤيد بفاتورة ضريبية صحيحة.' },
      { table: {
        caption: 'شراء بضريبة قابلة للخصم، صافي {lat}60,000{/lat} (توضيحي)',
        head: ['الحساب', 'مصر {lat}(14%){/lat} مدين', 'مصر {lat}(14%){/lat} دائن', 'السعودية {lat}(15%){/lat} مدين', 'السعودية {lat}(15%){/lat} دائن'],
        rows: [
          ['المخزون (أو المصروف)', '{lat}60,000{/lat}', '', '{lat}60,000{/lat}', ''],
          ['ضريبة المدخلات', '{lat}8,400{/lat}', '', '{lat}9,000{/lat}', ''],
          ['الموردون (الدائنون)', '', '{lat}68,400{/lat}', '', '{lat}69,000{/lat}']
        ]
      } },
      { p: 'لا تُخصم ضريبة المدخلات إلا بمستند ضريبي صحيح باسم الشركة ومرتبط بنشاط خاضع. وفي مصر يعني ذلك عادةً فاتورة إلكترونية صحيحة على منظومة المصلحة، ولهذا تتحول المشكلات الواردة في مقال [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية على {lat}Odoo{/lat}]] إلى مشكلات قيمة مضافة. وفي السعودية يحدد دليل الهيئة لخصم ضريبة المدخلات الشروط، ومنها حيازة فاتورة ضريبية صحيحة.' },
      { h2: 'كيف تُسجل ضريبة القيمة المضافة على الواردات؟' },
      { p: 'تُسدد ضريبة الواردات للجمارك عند الاستيراد، وتُحسب على القيمة الجمركية مضافًا إليها الضريبة الجمركية والأعباء الأخرى كما يحددها كل نظام، لا على فاتورة المورد وحدها. فقانون القيمة المضافة المصري يجعل وعاء السلع المستوردة القيمة الجمركية مضافًا إليها الضريبة الجمركية والضرائب والرسوم الأخرى. ويحدد دليل الهيئة للاستيراد الوعاء في السعودية. كما تتيح السعودية للمستورد المسجل، بعد موافقة الهيئة، احتساب ضريبة الواردات من خلال الإقرار بدل سدادها في الجمارك؛ فتحقق هل لدى منشأتك هذه الموافقة قبل اختيار القيد.' },
      { p: 'مثال: بضاعة قيمتها الجمركية {lat}40,000{/lat} وضريبتها الجمركية {lat}2,000{/lat} (كلاهما توضيحي)، فيكون وعاء الضريبة {lat}42,000{/lat}.' },
      { table: {
        caption: 'ضريبة واردات مسددة للجمارك، وعاء {lat}42,000{/lat} (توضيحي)',
        head: ['الحساب', 'مصر {lat}(14%){/lat} مدين', 'مصر {lat}(14%){/lat} دائن', 'السعودية {lat}(15%){/lat} مدين', 'السعودية {lat}(15%){/lat} دائن'],
        rows: [
          ['المخزون (القيمة الجمركية مع الرسوم)', '{lat}42,000{/lat}', '', '{lat}42,000{/lat}', ''],
          ['ضريبة المدخلات على الواردات', '{lat}5,880{/lat}', '', '{lat}6,300{/lat}', ''],
          ['البنك (مسدد للجمارك)', '', '{lat}5,880{/lat}', '', '{lat}6,300{/lat}'],
          ['البنك أو المخلص الجمركي (الرسوم)', '', '{lat}2,000{/lat}', '', '{lat}2,000{/lat}'],
          ['الموردون (المورد الأجنبي)', '', '{lat}40,000{/lat}', '', '{lat}40,000{/lat}']
        ]
      } },
      { p: 'احفظ البيان الجمركي مع القيد، فهو المستند الضريبي المؤيد لضريبة المدخلات. ووجود حساب مستقل لضريبة المدخلات على الواردات، أو وسم على القيد، يسهل مطابقة بند الواردات في الإقرار. والضريبة الجمركية جزء من تكلفة المخزون ولا تُخصم بوصفها ضريبة قيمة مضافة.' },
      { h2: 'ما قيد الإشعار الدائن؟' },
      { p: 'مثال: يرد العميل بضاعة صافي قيمتها {lat}10,000{/lat} من البيع السابق. يعكس الإشعار الدائن الإيراد وضريبة المخرجات.' },
      { table: {
        caption: 'إشعار دائن للمبيعات، صافي {lat}10,000{/lat} (توضيحي)',
        head: ['الحساب', 'مصر {lat}(14%){/lat} مدين', 'مصر {lat}(14%){/lat} دائن', 'السعودية {lat}(15%){/lat} مدين', 'السعودية {lat}(15%){/lat} دائن'],
        rows: [
          ['مردودات المبيعات (أو الإيراد)', '{lat}10,000{/lat}', '', '{lat}10,000{/lat}', ''],
          ['ضريبة المخرجات', '{lat}1,400{/lat}', '', '{lat}1,500{/lat}', ''],
          ['العملاء (المدينون)', '', '{lat}11,400{/lat}', '', '{lat}11,500{/lat}']
        ]
      } },
      { p: 'القيد نصف العمل فقط. فتخفيض ضريبة المخرجات لا يُقبل إلا إذا كان الإشعار الدائن مستندًا ضريبيًا صحيحًا: ففي مصر يصدر عبر منظومة الفاتورة الإلكترونية مرتبطًا بالفاتورة الأصلية، وفي السعودية يشترط دليل الهيئة أن يشير الإشعار إلى الفاتورة الضريبية الأصلية، وأن يمر عبر منصة فاتورة في مرحلة الربط. والإشعار المرحَّل في الدفاتر دون إصداره إلكترونيًا يخلق فرقًا بين الإقرار وبيانات الجهة الضريبية.' },
      { h2: 'كيف تُسوّى الضريبة في نهاية الفترة؟' },
      { p: 'في نهاية الفترة تُحوَّل ضريبة المخرجات وضريبة المدخلات إلى حساب التسوية، ثم يُسدد الصافي. وبالأمثلة السابقة: في مصر ضريبة مخرجات {lat}28,000{/lat} ناقص {lat}1,400{/lat} للإشعار الدائن، أي {lat}26,600{/lat}، وضريبة مدخلات {lat}8,400{/lat} زائد {lat}5,880{/lat}، أي {lat}14,280{/lat}. وفي السعودية ضريبة مخرجات {lat}30,000{/lat} ناقص {lat}1,500{/lat}، أي {lat}28,500{/lat}، وضريبة مدخلات {lat}9,000{/lat} زائد {lat}6,300{/lat}، أي {lat}15,300{/lat}.' },
      { table: {
        caption: 'تسوية ضريبة نهاية الفترة بالأمثلة السابقة (توضيحي)',
        head: ['الحساب', 'مصر مدين', 'مصر دائن', 'السعودية مدين', 'السعودية دائن'],
        rows: [
          ['ضريبة المخرجات (إقفال الرصيد)', '{lat}26,600{/lat}', '', '{lat}28,500{/lat}', ''],
          ['ضريبة المدخلات شاملة الواردات (إقفال الرصيد)', '', '{lat}14,280{/lat}', '', '{lat}15,300{/lat}'],
          ['ضريبة القيمة المضافة المستحقة (الصافي)', '', '{lat}12,320{/lat}', '', '{lat}13,200{/lat}']
        ]
      } },
      { p: 'وعند السداد يُجعل حساب الضريبة المستحقة مدينًا والبنك دائنًا بالمبلغ نفسه. وإذا زادت المدخلات على المخرجات، يكون الصافي رصيدًا مدينًا يُرحّل أو يُسترد وفق قواعد الاسترداد في كل بلد. ويُقدم إقرار القيمة المضافة في مصر شهريًا خلال الشهر التالي للفترة؛ وفي السعودية تكون الإقرارات شهرية أو ربع سنوية حسب ما تحدده الهيئة، وتستحق بنهاية الشهر التالي للفترة. ويعرض دليلنا [[blog/egypt-vat-return-odoo/|إعداد إقرار القيمة المضافة من {lat}Odoo{/lat}]] المطابقة خطوة بخطوة.' },
      { h2: 'كيف تُسجل الضريبة غير القابلة للخصم؟' },
      { p: 'الضريبة التي لا يجيز النظام خصمها جزء من تكلفة ما اشتريته. ففي السعودية تمنع المادة {lat}50{/lat} من اللائحة التنفيذية لنظام ضريبة القيمة المضافة خصم ضريبة المدخلات على فئات محددة، وتذكر {lat}EY{/lat} أن تعديلات {lat}2025{/lat} وسّعت المنع ليشمل خدمات الطعام والضيافة والمشروبات في مكان العمل. وفي مصر لا تُخصم الضريبة إذا لم تتوافر شروط القانون، كأن يكون الشراء غير مرتبط بنشاط خاضع أو غير مؤيد بمستند ضريبي صحيح.' },
      { p: 'مثال: مصروف في فئة ممنوعة أو غير قابلة للخصم بمبلغ صافٍ قدره {lat}5,000{/lat}.' },
      { table: {
        caption: 'ضريبة غير قابلة للخصم، صافي {lat}5,000{/lat} (توضيحي)',
        head: ['الحساب', 'مصر {lat}(14%){/lat} مدين', 'مصر {lat}(14%){/lat} دائن', 'السعودية {lat}(15%){/lat} مدين', 'السعودية {lat}(15%){/lat} دائن'],
        rows: [
          ['المصروف (الصافي مع الضريبة)', '{lat}5,700{/lat}', '', '{lat}5,750{/lat}', ''],
          ['الموردون أو البنك', '', '{lat}5,700{/lat}', '', '{lat}5,750{/lat}']
        ]
      } },
      { p: 'لا ترحّل الضريبة إلى حساب المدخلات وتتركها هناك. فالضريبة الممنوعة القابعة في الحساب المدين تضخم المطالبة في الإقرار، وهي من أول ما يختبره الفاحص.' },
      { quote: 'كل فرق في القيمة المضافة نتتبعه ينتهي عند قيد. أصلح القيد يتبعه الإقرار.' },
      { h2: 'كيف يعمل ذلك على {lat}Odoo{/lat}؟' },
      { p: 'على {lat}Odoo{/lat} تُعد كل ضريبة بالحساب الذي يستقبل مبلغها وبشبكة الضريبة التي تربطها ببند في الإقرار. والضرائب المستقلة لمبيعات السعر العام، ومشتريات السعر العام، والواردات، والمشتريات غير القابلة للخصم (حيث يُضاف مبلغ الضريبة إلى المصروف بدل ترحيله إلى المدخلات) تنتج القيود السابقة تلقائيًا. ثم تنتج خاصية الإقرار الضريبي في {lat}Odoo{/lat} قيد الإقفال الذي ينقل المخرجات والمدخلات إلى حساب التسوية عن الفترة، فيحل محل قيد التسوية اليدوي. وخطوات نهاية الشهر في [[blog/month-end-close-checklist-odoo/|قائمة إقفال الشهر على {lat}Odoo{/lat}]]، وجانب الفوترة الإلكترونية للمنشآت السعودية في [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من فاتورة على {lat}Odoo{/lat}]].' },
      { h2: 'ما قائمة فحص قيود القيمة المضافة؟' },
      { ul: [
        'حسابات مستقلة لضريبة المخرجات، وضريبة المدخلات، وضريبة المدخلات على الواردات، والضريبة المستحقة.',
        'مطابقة كل فاتورة مبيعات وإشعار دائن مع فاتورة إلكترونية صحيحة في منظومة الجهة الضريبية.',
        'تأييد كل قيد واردات بالبيان الجمركي، بالقيمة الجمركية مع الرسوم.',
        'إعداد الفئات الممنوعة وغير القابلة للخصم لترحيل الضريبة إلى التكلفة لا إلى المدخلات.',
        'مطابقة شهرية بين الدفاتر والإقرار وبيانات الفوترة الإلكترونية.',
        'ترحيل قيد التسوية لكل فترة ومطابقة السداد معه.'
      ] },
      { p: 'تتولى {lat}MFT{/lat} إعداد الضرائب على {lat}Odoo{/lat} ومراجعة قيود القيمة المضافة ومطابقاتها للشركات في مصر؛ وفي السعودية نقدم ذلك مراجعةً للجاهزية وإعدادًا لنظام {lat}Odoo{/lat} إلى جانب فريق المحاسبة في المنشأة، ويمكن لمنصة {lat}SEG Audit{/lat} فحص قيود القيمة المضافة كاملة. تواصل مع [[services/tax-solutions/|فريق الحلول الضريبية]].' },
      { p: 'هذا المقال معلومات عامة حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة ضريبية. كل المبالغ توضيحية. الأسعار والأوعية وقواعد الخصم يحددها النظام وقد تتغير؛ فتأكد منها مع المصلحة أو الهيئة أو مستشارك.' }
    ],
    faq: [
      { q: 'هل تُسجل ضريبة المخرجات والمدخلات في حساب واحد؟', a: 'لا. افصلهما أثناء الفترة وانقلهما إلى حساب تسوية في نهايتها. فالحساب الواحد المُقاص يصعّب مطابقة كل بند في الإقرار واكتشاف الأخطاء.' },
      { q: 'هل الضريبة الجمركية جزء من وعاء ضريبة الواردات؟', a: 'نعم، يشمل الوعاء في البلدين القيمة الجمركية مضافًا إليها الضريبة الجمركية والأعباء الأخرى كما يحددها كل نظام. أما الضريبة الجمركية نفسها فتكلفة على البضاعة لا ضريبة قابلة للخصم.' },
      { q: 'هل أستطيع تخفيض ضريبة المخرجات بإشعار دائن مرحّل في الدفاتر فقط؟', a: 'لا. يجب أن يكون الإشعار مستندًا ضريبيًا صحيحًا: صادرًا على منظومة الفاتورة الإلكترونية في مصر، أو مشيرًا إلى الفاتورة الأصلية ومارًا عبر منصة فاتورة في السعودية، وإلا اختلفت الدفاتر عن بيانات الجهة الضريبية.' },
      { q: 'ماذا لو زادت ضريبة المدخلات على المخرجات؟', a: 'يكون الصافي رصيدًا مدينًا يُرحّل أو يُطلب استرداده وفق قواعد كل بلد وشروطه. جهّز الفواتير والمستندات الجمركية المؤيدة، لأن طلبات الاسترداد تخضع للمراجعة.' },
      { q: 'أين تذهب الضريبة غير القابلة للخصم؟', a: 'إلى تكلفة البند: المصروف أو المخزون أو الأصل. وتركها في حساب المدخلات يضخم الخصم في الإقرار.' }
    ],
    sources: [
      { label: 'مصلحة الضرائب المصرية، قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} (نص إنجليزي، {lat}PDF{/lat})', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
      { label: 'مصلحة الضرائب المصرية، اللائحة التنفيذية لقانون الضريبة على القيمة المضافة (نص إنجليزي، {lat}PDF{/lat})', url: 'https://eta.gov.eg/sites/default/files/2024-02/VAT-Executive-Regulations-English.pdf' },
      { label: '{lat}EY{/lat}، مصر تُدخل تحديثات جوهرية على القيمة المضافة لبعض السلع والخدمات (القانون رقم {lat}157{/lat} لسنة {lat}2025{/lat})', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، السعودية: الضرائب الأخرى (القيمة المضافة)', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الاستيراد والتصدير وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل خصم ضريبة المدخلات وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Input-Tax-Deduction-under-VAT-Provisions.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الفواتير الضريبية والسجلات وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: '{lat}EY{/lat}، السعودية تعتمد تعديلات على اللائحة التنفيذية لضريبة القيمة المضافة (المادة {lat}50{/lat})', url: 'https://www.ey.com/en_gl/technical/tax-alerts/saudi-arabia-approves-amendments-to-vat-implementing-regulations' },
      { label: 'هيئة الزكاة والضريبة والجمارك، تقويم الإقرارات الزكوية والضريبية', url: 'https://zatca.gov.sa/en/MediaCenter/Publications/Documents/Zakat%20Declaration%20and%20Tax%20Returns%20Calendar%20(EN).pdf' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الإدارة الضريبية (الإقرار الشهري للقيمة المضافة)', url: 'https://taxsummaries.pwc.com/egypt/corporate/tax-administration' },
      { label: 'وثائق {lat}Odoo{/lat}، الإقرارات الضريبية', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/tax_returns.html' }
    ]
  }
};
