// 102. Migrating data to Odoo: master data cleansing, opening balances with clearing accounts, open invoices and bills, opening inventory, from Excel or another ERP, and the cut-over checklist (as of 9 Dec 2026)
module.exports = {
  en: {
    slug: 'odoo-data-migration',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a master-data table with two duplicate records merging into one and a missing field, the cleaned record highlighted in cyan.' },
    date: '2026-09-23',
    updated: '2026-12-09',
    title: 'Odoo data migration: opening balances, open items, master data and the cut-over checklist',
    metaTitle: 'Odoo Data Migration: Opening Balances and Cut-Over',
    dek: 'Most failed go-lives are data problems, not software problems: duplicate customers, receivables that do not match the invoices, stock that does not match the ledger. Here is the order Odoo expects, how clearing accounts prevent double counting, and the cut-over checklist we use.',
    description: 'Odoo data migration from Excel or another ERP: master data cleansing, opening balances with clearing accounts, open invoices, opening stock and cut-over.',
    keywords: [
      'Odoo data migration',
      'Odoo opening balances import',
      'import open invoices into Odoo',
      'migrate from Excel to Odoo',
      'Odoo opening inventory import',
      'ERP cut-over checklist',
      'master data cleansing before ERP go-live'
    ],
    about: ['Odoo data import', 'Opening balances and opening entries', 'Clearing accounts', 'Master data management', 'ERP cut-over'],
    answer: 'Odoo data migration moves master data first (chart of accounts, taxes, journals, products, contacts), then opening entries: open invoices and bills imported against clearing accounts, the opening stock count, and the opening trial balance, so receivables, payables and inventory are not counted twice. Odoo recommends switching at a fiscal year end or tax period end, and every clearing account must net to zero.',
    takeaways: [
      'As documented in Odoo 19 and 20 documentation as of 9 December 2026, the easiest switch date is the fiscal year end; switching in the middle of a tax period is not recommended.',
      'Import open invoices and bills with the total amount due only, against a receivable or payable clearing account, to avoid counting taxes and balances twice.',
      'Before importing, receivables must equal open invoices minus credit notes, payables must equal open bills minus refunds, and inventory accounts must equal quantity times cost.',
      'Negative invoices are credit notes and negative bills are refunds: import them separately as positive amounts.',
      'Clean master data before migration, not after: duplicates, tax numbers, item codes and addresses decide whether e-invoicing works on day one.',
      'Keep the legacy system readable for the legal record retention period, and archive a signed reconciliation pack for the auditor.'
    ],
    body: [
      { p: 'An Odoo go-live is only as good as the data it starts with. When the first month-end shows receivables that do not match the customer statements or stock that does not match the ledger, the cause is almost always the migration: balances loaded twice, open items loaded without their history, or a customer master with three versions of the same company. This guide sets out how Odoo data migration works as documented in Odoo 19 and 20 documentation as of 9 December 2026, from cleansing to cut-over, for companies moving from Excel or another ERP in Egypt and Saudi Arabia.' },
      { p: 'It complements our guide to [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]], which places migration within the full project, and our note on [[blog/erp-data-readiness-for-ai/|ERP data readiness]], which explains why clean master data pays off long after go-live.' },
      { h2: 'What is Odoo data migration?' },
      { p: 'Odoo data migration is the controlled transfer of master data and opening positions from a legacy system or spreadsheets into Odoo, so that the new system starts with balances, open items and stock that reconcile to the old books at the cut-over date. It is not a copy of every historical transaction; for most companies, it is master data plus a reconciled opening position.' },
      { h2: 'In what order should data be migrated into Odoo?' },
      { p: 'Data should be migrated into Odoo in dependency order, because records rely on each other: an invoice needs a customer, a customer needs payment terms, a product needs a category with accounts. Odoo’s documentation groups the work as follows.' },
      { table: {
        caption: 'Odoo data migration sequence, as documented in Odoo 19 and 20 documentation as of 9 December 2026',
        head: ['Stage', 'Data', 'Watch out for'],
        rows: [
          ['At database creation', 'Fiscal localisation package', 'The package can be changed only before any journal entry is posted'],
          ['Accounting master data', 'Chart of accounts, currencies, journals, fiscal positions, taxes, payment terms', 'Rename and recode standard accounts rather than deleting them; deleting default accounts can break invoicing'],
          ['Other master data', 'Product categories, products, contact bank accounts, contacts', 'Import categories before products so each product gets its category, accounts and costing method'],
          ['Accounting settings', 'Company data, tax periodicity, rounding, default accounts, fiscal year end, sequences', 'Set the fiscal year end and sequences before importing documents'],
          ['Opening entries', 'Open invoices and bills, opening inventory, opening trial balance, bank opening balances', 'Clearing accounts, so balances and open items are not counted twice']
        ]
      } },
      { p: 'Our guide to [[blog/odoo-chart-of-accounts-egypt-saudi/|the Odoo chart of accounts for Egypt and Saudi Arabia]] covers the first master data decision. Spend time there; every later import refers to it.' },
      { h2: 'How do you clean master data before migrating to Odoo?' },
      { p: 'You clean master data before migrating to Odoo by fixing it in the source, or in a controlled staging file, and having its owner sign it off, never by importing everything and correcting in production. These are the checks we run on every migration:' },
      { ul: [
        'Customers and vendors: remove duplicates, merge variants of the same name, and confirm tax registration numbers. Saudi VAT numbers have 15 digits; in Egypt, the tax registration number on e-invoices must match the ETA record.',
        'Addresses: complete the fields e-invoicing needs. ZATCA standard tax invoices need the buyer’s details, and Egyptian e-invoices need the receiver’s data for business customers.',
        'Products: one code per item, units of measure that match how you buy and sell, the correct tax per item, and in Egypt the GS1 or EGS item codes required for e-invoices and e-receipts.',
        'Product categories: the costing method and inventory accounts decided before import; changing them after stock exists creates revaluation entries. Our guide to [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo]] explains the choice.',
        'Inactive records: archive or exclude customers, vendors and items with no activity and no open balance, instead of carrying them into the new system.',
        'Ownership: each master data file has a named owner who signs the final version before import.'
      ] },
      { h2: 'How do you import opening balances into Odoo without double counting?' },
      { p: 'You import opening balances into Odoo without double counting by using clearing accounts. Odoo’s documentation gives the reason with a simple example: if a company has 1,000 of receivables and imports both the opening trial balance and the open invoices behind it, receivables show 2,000. The same applies to payables and inventory.' },
      { p: 'The solution is to import open invoices against a receivable clearing account and open bills against a payable clearing account, then load the trial balance with those clearing accounts in place of receivables and payables. When everything is imported, each clearing account nets to zero. Odoo then suggests changing their account type to off-balance sheet so they disappear from reports.' },
      { h3: 'When to switch' },
      { p: 'Odoo’s documentation lists three options. The fiscal year end is the easiest, because it minimises the data to transfer. The end of a tax period works, posting either all entries of the past period or only closing balances. The middle of a tax period is not recommended, because the VAT return would then combine data from two systems. For companies in Egypt and Saudi Arabia filing monthly or quarterly VAT returns, aligning the switch with the end of a VAT period avoids a split return.' },
      { h3: 'Checks before you import' },
      { ol: [
        'The opening trial balance is balanced.',
        'Total receivables equal open customer invoices minus credit notes.',
        'Total payables equal open vendor bills minus refunds.',
        'Inventory accounts equal the sum of quantity multiplied by cost for every product.',
        'Each foreign currency open item has a historical exchange rate for its date.'
      ] },
      { h2: 'How do you import open invoices and bills into Odoo?' },
      { p: 'You import open invoices and bills into Odoo with the templates Odoo provides on the invoice and bill lists, one record per document with the total amount due, rather than individual lines. Odoo recommends this to avoid tax accounts being affected twice. The key rules from the documentation are:' },
      { ul: [
        'The customer or vendor name must match a contact in Odoo exactly.',
        'The document number must not already exist in the database, and its year must match the invoice date year.',
        'Each document has either a due date or payment terms, not both; payment terms are only worth importing for instalments.',
        'The line account is the clearing account, and the amount is the remaining balance after any partial payments.',
        'Negative invoices are credit notes and negative bills are refunds; import them separately as positive amounts in their own menus.',
        'Records are imported as drafts; review them, then confirm them in bulk.'
      ] },
      { p: 'One caution for e-invoicing: open invoices migrated from the legacy system were already issued and, where required, submitted to the ETA or ZATCA from the old system. Make sure the migrated drafts are posted in a way that does not resubmit them as new e-invoices; agree the method with your partner and test it in a copy of the database first.' },
      { h2: 'How do you import opening inventory into Odoo?' },
      { p: 'You import opening inventory into Odoo in two steps: first set the cost of each product, then import the counted quantities with the inventory adjustment template from the physical inventory screen, by location and by lot or serial number where tracked, and apply them. For FIFO products with several layers at different costs, Odoo’s documentation suggests setting the cost, importing the quantity at that cost, and repeating for each layer.' },
      { p: 'Base the opening quantities on a physical count at the cut-over date, not on the legacy system’s book quantity; our [[blog/inventory-count-audit-program/|inventory count audit programme]] describes how to run one. Then confirm that quantity times cost equals the inventory accounts in the opening trial balance.' },
      { h2: 'Should you migrate historical transactions to Odoo?' },
      { p: 'Usually not in full. Historical transactions bring the old system’s errors into the new one and multiply testing. We generally recommend one of three levels, chosen by the reporting need:' },
      { ul: [
        'Balances only: the opening trial balance and open items at the cut-over date. Simplest and the most common.',
        'Monthly summary history: one entry per month per account for the previous year, so Odoo can show comparative figures.',
        'Detailed history: only where there is a clear need, such as an ongoing tax inspection or a business that analyses multi-year sales by customer inside Odoo.'
      ] },
      { p: 'Whatever you choose, keep the legacy system or a complete export readable for the legal record retention period. In Saudi Arabia, ZATCA’s guideline on tax invoicing and records sets a general retention period of six years for VAT records; in Egypt, confirm the period for your records with your tax adviser under the Unified Tax Procedures Law.' },
      { quote: 'The migration is finished when every clearing account is zero and someone has signed the reconciliation, not when the import says success.' },
      { h2: 'What is the Odoo cut-over checklist?' },
      { ol: [
        'Freeze the master data change window a few days before cut-over, with an exception route for urgent changes.',
        'Close the legacy books at the cut-over date: post all invoices, bills, payments and adjustments for the period, and file or prepare the last VAT return from the legacy system.',
        'Run a physical stock count at the cut-over date and value it.',
        'Extract the final trial balance, aged receivables, aged payables and stock valuation from the legacy system, and reconcile them with each other.',
        'Import in a test copy first, reconcile, fix, then repeat in production.',
        'Set each bank journal’s opening statement balance to the real bank balance at the cut-over date, and remove any synchronised transactions before that date.',
        'Confirm that every clearing account is zero, then change their type to off-balance sheet.',
        'Sign off a reconciliation pack: legacy versus Odoo for trial balance, receivables, payables, stock and bank, with the differences explained.',
        'Switch off posting in the legacy system and keep it read-only.'
      ] },
      { p: 'Data migration is one of the main drivers of implementation effort; our guide to [[blog/odoo-implementation-cost-egypt/|Odoo implementation cost in Egypt]] and the [[tools/odoo-scope-estimator/|Odoo scope estimator]] show how volume and source quality affect the plan.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo team]] runs data cleansing, migration and cut-over reconciliations for companies in Egypt, and supports Saudi companies with Odoo migration and readiness reviews. Because we come from audit, the reconciliation pack is part of the deliverable, not an extra.' },
      { p: 'This article is general information as of 9 December 2026. Import templates and menus vary between Odoo versions; follow the documentation for your version and test every import in a copy of the database.' }
    ],
    faq: [
      { q: 'When is the best time to migrate to Odoo?', a: 'Odoo’s documentation says the fiscal year end is the easiest, because it minimises the data to transfer. The end of a tax period also works. Switching in the middle of a tax period is not recommended, because the tax return would combine data from two systems.' },
      { q: 'Why does Odoo recommend clearing accounts for opening balances?', a: 'Because importing both the opening trial balance and the open invoices behind it would count receivables twice, and the same for payables. Open items are imported against clearing accounts, the trial balance uses those accounts, and each clearing account then nets to zero.' },
      { q: 'Should I import invoice lines or totals for open invoices?', a: 'Odoo recommends importing each open invoice or bill with the total amount due only, rather than individual lines, to avoid errors such as tax accounts being affected twice.' },
      { q: 'Can I migrate from Excel to Odoo?', a: 'Yes. Odoo imports spreadsheet files for master data and opening entries using its templates. The work is in cleaning the spreadsheets first: duplicates, tax numbers, item codes and balances that reconcile to each other.' },
      { q: 'Do I need to migrate all my historical transactions?', a: 'Usually not. Most companies migrate balances and open items, sometimes with monthly summaries for comparatives, and keep the legacy system readable for the legal retention period.' }
    ],
    sources: [
      { label: 'Odoo documentation 20.0, Accounting: Get started (master data, opening entries, clearing accounts, open invoices, opening inventory, trial balance)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started.html' },
      { label: 'Odoo documentation 19.0, Accounting: Get started', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html' },
      { label: 'Odoo documentation 20.0, Export and import data', url: 'https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html' },
      { label: 'ZATCA, Guideline for Tax Invoicing and Records under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'Egyptian Tax Authority, eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  },
  ar: {
    slug: 'odoo-data-migration',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر جدول بيانات أساسية فيه سجلان مكرران يندمجان في سجل واحد وحقل ناقص، والسجل بعد تنظيفه مُبرز باللون السماوي.' },
    date: '2026-09-23',
    updated: '2026-12-09',
    title: 'نقل البيانات إلى أودو: الأرصدة الافتتاحية والبنود المفتوحة والبيانات الأساسية وقائمة الانتقال',
    metaTitle: 'نقل البيانات إلى أودو: الأرصدة الافتتاحية والانتقال',
    dek: 'معظم حالات التشغيل المتعثر مشكلات بيانات لا مشكلات برامج: عملاء مكررون، وذمم لا تطابق الفواتير، ومخزون لا يطابق الدفاتر. نعرض الترتيب الذي يتوقعه {lat}Odoo{/lat}، وكيف تمنع الحسابات الوسيطة الازدواج، وقائمة الانتقال التي نستخدمها.',
    description: 'نقل البيانات إلى أودو من إكسل أو نظام آخر: تنقية البيانات الأساسية، والأرصدة الافتتاحية بالحسابات الوسيطة، والفواتير المفتوحة، ومخزون أول المدة.',
    keywords: [
      'نقل البيانات إلى أودو',
      'ترحيل البيانات إلى أودو',
      'إدخال الأرصدة الافتتاحية في أودو',
      'استيراد الفواتير المفتوحة في أودو',
      'الانتقال من الإكسل إلى أودو',
      'مخزون أول المدة في أودو',
      'تنقية البيانات قبل تطبيق نظام ERP'
    ],
    about: ['استيراد البيانات في {lat}Odoo{/lat}', 'الأرصدة والقيود الافتتاحية', 'الحسابات الوسيطة', 'إدارة البيانات الأساسية', 'الانتقال إلى نظام تخطيط الموارد'],
    answer: 'يبدأ نقل البيانات إلى أودو بالبيانات الأساسية (دليل الحسابات والضرائب واليوميات والأصناف وجهات الاتصال)، ثم القيود الافتتاحية: الفواتير المفتوحة مستوردة على حسابات وسيطة، وجرد المخزون الافتتاحي، وميزان المراجعة الافتتاحي، حتى لا تُحسب الذمم والمخزون مرتين. ويوصي {lat}Odoo{/lat} بالانتقال في نهاية السنة المالية أو الفترة الضريبية، ويجب أن يصفر كل حساب وسيط.',
    takeaways: [
      'وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، أسهل موعد للانتقال نهاية السنة المالية، والانتقال في منتصف الفترة الضريبية غير موصى به.',
      'استورد الفواتير المفتوحة بإجمالي المبلغ المستحق فقط، على حساب وسيط للذمم المدينة أو الدائنة، لتجنب احتساب الضرائب والأرصدة مرتين.',
      'قبل الاستيراد يجب أن تساوي الذمم المدينة الفواتير المفتوحة ناقص الإشعارات الدائنة، والدائنة فواتير الموردين المفتوحة ناقص المرتجعات، وحسابات المخزون الكمية مضروبة في التكلفة.',
      'الفاتورة السالبة إشعار دائن وفاتورة المورد السالبة مرتجع: استوردهما منفصلين بقيم موجبة.',
      'نقِّ البيانات الأساسية قبل النقل لا بعده: فالتكرار والأرقام الضريبية وأكواد الأصناف والعناوين تحدد نجاح الفاتورة الإلكترونية من اليوم الأول.',
      'أبقِ النظام القديم قابلًا للقراءة طوال مدة الاحتفاظ النظامية، واحفظ ملف مطابقة معتمدًا لمراجع الحسابات.'
    ],
    body: [
      { p: 'لا يكون تشغيل {lat}Odoo{/lat} أفضل من البيانات التي يبدأ بها. فحين يكشف أول إقفال شهري ذممًا لا تطابق كشوف العملاء أو مخزونًا لا يطابق الدفاتر، يكون السبب في الغالب عملية النقل: أرصدة حُمّلت مرتين، أو بنود مفتوحة بلا تاريخها، أو بيانات عملاء فيها ثلاث صيغ للشركة نفسها. يعرض هذا الدليل كيف يجري نقل البيانات إلى أودو وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، من التنقية حتى الانتقال، للشركات التي تنتقل من الإكسل أو من نظام آخر في مصر والسعودية.' },
      { p: 'وهو يكمل دليل [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق المحاسبة على أودو]] الذي يضع النقل في سياق المشروع كاملًا، ومقال [[blog/erp-data-readiness-for-ai/|جاهزية بيانات نظام ERP]] الذي يشرح لماذا تؤتي البيانات الأساسية النظيفة ثمارها بعد التشغيل بوقت طويل.' },
      { h2: 'ما المقصود بنقل البيانات إلى أودو؟' },
      { p: 'نقل البيانات إلى أودو هو تحويل منضبط للبيانات الأساسية والمراكز الافتتاحية من نظام قديم أو جداول إلى {lat}Odoo{/lat}، بحيث يبدأ النظام الجديد بأرصدة وبنود مفتوحة ومخزون تطابق الدفاتر القديمة في تاريخ الانتقال. وهو ليس نسخًا لكل معاملة تاريخية؛ فلمعظم الشركات يعني البيانات الأساسية ومركزًا افتتاحيًا مطابقًا.' },
      { h2: 'بأي ترتيب تُنقل البيانات إلى أودو؟' },
      { p: 'تُنقل البيانات إلى {lat}Odoo{/lat} بترتيب الاعتماد، لأن السجلات يعتمد بعضها على بعض: الفاتورة تحتاج إلى عميل، والعميل يحتاج إلى شروط سداد، والصنف يحتاج إلى فئة بحساباتها. ويجمع التوثيق العمل كما يلي.' },
      { table: {
        caption: 'تسلسل نقل البيانات إلى {lat}Odoo{/lat}، وفق توثيق {lat}Odoo 19{/lat} و{lat}20{/lat} كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}',
        head: ['المرحلة', 'البيانات', 'انتبه إلى'],
        rows: [
          ['عند إنشاء قاعدة البيانات', 'الحزمة المحلية', 'لا يمكن تغيير الحزمة إلا قبل ترحيل أي قيد'],
          ['البيانات المحاسبية الأساسية', 'دليل الحسابات والعملات واليوميات والمراكز الضريبية والضرائب وشروط السداد', 'أعد تسمية الحسابات القياسية وترقيمها بدل حذفها؛ فحذف الحسابات الافتراضية قد يعطل الفوترة'],
          ['بيانات أساسية أخرى', 'فئات الأصناف والأصناف والحسابات البنكية لجهات الاتصال وجهات الاتصال', 'استورد الفئات قبل الأصناف ليأخذ كل صنف فئته وحساباته وطريقة تكلفته'],
          ['إعدادات المحاسبة', 'بيانات الشركة ودورية الضريبة والتقريب والحسابات الافتراضية ونهاية السنة المالية والتسلسلات', 'حدد نهاية السنة المالية والتسلسلات قبل استيراد المستندات'],
          ['القيود الافتتاحية', 'الفواتير المفتوحة والمخزون الافتتاحي وميزان المراجعة الافتتاحي وأرصدة البنوك', 'الحسابات الوسيطة، حتى لا تُحسب الأرصدة والبنود المفتوحة مرتين']
        ]
      } },
      { p: 'ويغطي دليل [[blog/odoo-chart-of-accounts-egypt-saudi/|شجرة الحسابات في أودو لمصر والسعودية]] أول قرار في البيانات الأساسية. امنحه وقته؛ فكل استيراد لاحق يعود إليه.' },
      { h2: 'كيف تنقّي البيانات الأساسية قبل النقل إلى أودو؟' },
      { p: 'تنقّي البيانات الأساسية قبل النقل إلى {lat}Odoo{/lat} بتصحيحها في المصدر أو في ملف وسيط منضبط، واعتمادها من مسؤولها، لا باستيراد كل شيء ثم التصحيح في بيئة التشغيل. وهذه الفحوص التي نجريها في كل عملية نقل:' },
      { ul: [
        'العملاء والموردون: حذف المكرر، ودمج صيغ الاسم الواحد، والتحقق من أرقام التسجيل الضريبي. فرقم ضريبة القيمة المضافة السعودي من {lat}15{/lat} رقمًا، وفي مصر يجب أن يطابق رقم التسجيل في الفاتورة الإلكترونية سجل مصلحة الضرائب.',
        'العناوين: استكمال الحقول التي تحتاجها الفوترة الإلكترونية. فالفاتورة الضريبية القياسية لدى هيئة الزكاة والضريبة والجمارك تحتاج بيانات المشتري، والفاتورة الإلكترونية المصرية تحتاج بيانات المستلم للعملاء من الشركات.',
        'الأصناف: كود واحد لكل صنف، ووحدات قياس تطابق طريقة الشراء والبيع، والضريبة الصحيحة لكل صنف، وفي مصر أكواد {lat}GS1{/lat} أو {lat}EGS{/lat} المطلوبة للفاتورة والإيصال الإلكترونيين.',
        'فئات الأصناف: تحديد طريقة التكلفة وحسابات المخزون قبل الاستيراد؛ فتغييرها بعد وجود مخزون يولّد قيود إعادة تقييم. ويشرح دليل [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في أودو]] هذا الاختيار.',
        'السجلات غير النشطة: أرشفة أو استبعاد العملاء والموردين والأصناف الخالية من النشاط والأرصدة، بدل حملها إلى النظام الجديد.',
        'المسؤولية: لكل ملف بيانات أساسية مسؤول مسمى يعتمد الإصدار النهائي قبل الاستيراد.'
      ] },
      { h2: 'كيف تُدخل الأرصدة الافتتاحية في أودو دون ازدواج؟' },
      { p: 'تُدخل الأرصدة الافتتاحية في {lat}Odoo{/lat} دون ازدواج باستخدام حسابات وسيطة. ويشرح التوثيق السبب بمثال بسيط: شركة لديها ذمم مدينة {lat}1,000{/lat}، فإن استوردت ميزان المراجعة الافتتاحي والفواتير المفتوحة التي خلفه معًا، ظهرت الذمم {lat}2,000{/lat}. والأمر نفسه في الذمم الدائنة والمخزون.' },
      { p: 'والحل استيراد فواتير العملاء المفتوحة على حساب وسيط للذمم المدينة، وفواتير الموردين المفتوحة على حساب وسيط للذمم الدائنة، ثم تحميل ميزان المراجعة مع وضع الحسابين الوسيطين مكان الذمم. وبعد اكتمال الاستيراد يصفر كل حساب وسيط. ثم يقترح التوثيق تغيير نوعهما إلى حساب خارج الميزانية ليختفيا من التقارير.' },
      { h3: 'متى تنتقل؟' },
      { p: 'يذكر التوثيق ثلاثة خيارات. نهاية السنة المالية هي الأسهل لأنها تقلل البيانات المنقولة. ونهاية الفترة الضريبية مقبولة، بترحيل كل قيود الفترة الماضية أو أرصدة الإقفال فقط. أما منتصف الفترة الضريبية فغير موصى به، لأن الإقرار الضريبي سيجمع بيانات من نظامين. وللشركات في مصر والسعودية التي تقدم إقرارات القيمة المضافة شهريًا أو ربع سنويًا، يمنع توقيت الانتقال مع نهاية فترة الإقرار انقسام الإقرار.' },
      { h3: 'فحوص قبل الاستيراد' },
      { ol: [
        'ميزان المراجعة الافتتاحي متوازن.',
        'إجمالي الذمم المدينة يساوي فواتير العملاء المفتوحة ناقص الإشعارات الدائنة.',
        'إجمالي الذمم الدائنة يساوي فواتير الموردين المفتوحة ناقص المرتجعات.',
        'حسابات المخزون تساوي مجموع الكمية مضروبة في التكلفة لكل صنف.',
        'لكل بند مفتوح بعملة أجنبية سعر صرف تاريخي في تاريخه.'
      ] },
      { h2: 'كيف تستورد الفواتير المفتوحة في أودو؟' },
      { p: 'تستورد الفواتير المفتوحة في {lat}Odoo{/lat} بالقوالب التي يوفرها النظام في قوائم الفواتير وفواتير الموردين، سجلًا لكل مستند بإجمالي المبلغ المستحق، لا بالأسطر التفصيلية. ويوصي التوثيق بذلك لتجنب التأثير على حسابات الضرائب مرتين. وأهم القواعد:' },
      { ul: [
        'يجب أن يطابق اسم العميل أو المورد جهة اتصال في النظام تمامًا.',
        'يجب ألا يكون رقم المستند موجودًا في قاعدة البيانات، وأن تطابق سنته سنة تاريخ الفاتورة.',
        'لكل مستند تاريخ استحقاق أو شروط سداد لا الاثنان معًا؛ ولا تستحق شروط السداد الاستيراد إلا للأقساط.',
        'حساب السطر هو الحساب الوسيط، والمبلغ هو الرصيد المتبقي بعد أي سداد جزئي.',
        'الفواتير السالبة إشعارات دائنة وفواتير الموردين السالبة مرتجعات؛ استوردها منفصلة بقيم موجبة في قوائمها.',
        'تُستورد السجلات كمسودات؛ راجعها ثم اعتمدها دفعة واحدة.'
      ] },
      { p: 'وتنبيه يخص الفوترة الإلكترونية: الفواتير المفتوحة المنقولة صدرت أصلًا من النظام القديم، وأُرسلت عند اللزوم إلى مصلحة الضرائب أو إلى منصة فاتورة من خلاله. فتأكد أن ترحيل المسودات المنقولة لا يعيد إرسالها كفواتير إلكترونية جديدة؛ واتفق على الطريقة مع شريكك واختبرها على نسخة من قاعدة البيانات أولًا.' },
      { h2: 'كيف تستورد مخزون أول المدة في أودو؟' },
      { p: 'تستورد مخزون أول المدة في {lat}Odoo{/lat} على خطوتين: تحدد أولًا تكلفة كل صنف، ثم تستورد الكميات المجرودة بقالب تسويات المخزون من شاشة الجرد الفعلي، حسب الموقع والدفعة أو الرقم التسلسلي عند التتبع، ثم تطبقها. وللأصناف بطريقة الوارد أولًا التي لها شرائح بتكاليف مختلفة، يقترح التوثيق ضبط التكلفة ثم استيراد الكمية بها، وتكرار ذلك لكل شريحة.' },
      { p: 'وابنِ الكميات الافتتاحية على جرد فعلي في تاريخ الانتقال، لا على الرصيد الدفتري في النظام القديم؛ ويصف [[blog/inventory-count-audit-program/|برنامج مراجعة الجرد الفعلي للمخزون]] طريقة تنفيذه. ثم تأكد أن الكمية مضروبة في التكلفة تساوي حسابات المخزون في ميزان المراجعة الافتتاحي.' },
      { h2: 'هل تنقل المعاملات التاريخية إلى أودو؟' },
      { p: 'في الغالب لا تنقلها كاملة. فالمعاملات التاريخية تنقل أخطاء النظام القديم إلى الجديد وتضاعف الاختبارات. ونوصي عادة بأحد ثلاثة مستويات بحسب حاجة التقارير:' },
      { ul: [
        'الأرصدة فقط: ميزان المراجعة الافتتاحي والبنود المفتوحة في تاريخ الانتقال. وهو الأبسط والأكثر شيوعًا.',
        'ملخص شهري للتاريخ: قيد واحد لكل حساب في كل شهر من السنة السابقة، ليعرض النظام أرقام المقارنة.',
        'تاريخ تفصيلي: عند الحاجة الواضحة فقط، كفحص ضريبي جارٍ أو نشاط يحلل مبيعات سنوات متعددة حسب العميل داخل النظام.'
      ] },
      { p: 'وأيًا كان اختيارك، أبقِ النظام القديم أو تصديرًا كاملًا منه قابلًا للقراءة طوال مدة الاحتفاظ النظامية. ففي السعودية يحدد دليل هيئة الزكاة والضريبة والجمارك للفواتير الضريبية والسجلات مدة احتفاظ عامة بسجلات القيمة المضافة قدرها ست سنوات؛ وفي مصر تحقق من مدة الاحتفاظ بسجلاتك مع مستشارك الضريبي وفق قانون الإجراءات الضريبية الموحد.' },
      { quote: 'ينتهي النقل حين يصفر كل حساب وسيط ويوقّع أحدهم المطابقة، لا حين تقول شاشة الاستيراد إن العملية نجحت.' },
      { h2: 'ما قائمة الانتقال إلى أودو؟' },
      { ol: [
        'جمّد تعديل البيانات الأساسية قبل الانتقال بأيام، مع مسار استثنائي للتعديلات العاجلة.',
        'أقفل الدفاتر القديمة في تاريخ الانتقال: رحّل كل الفواتير والسدادات والتسويات للفترة، وقدّم أو جهّز آخر إقرار قيمة مضافة من النظام القديم.',
        'نفّذ جردًا فعليًا للمخزون في تاريخ الانتقال وقيّمه.',
        'استخرج ميزان المراجعة النهائي وأعمار الذمم المدينة والدائنة وتقييم المخزون من النظام القديم، وطابقها ببعضها.',
        'استورد في نسخة تجريبية أولًا، وطابق، وصحح، ثم كرر في بيئة التشغيل.',
        'اضبط الرصيد الافتتاحي لكشف كل يومية بنكية على الرصيد الفعلي في تاريخ الانتقال، واحذف أي حركات مزامنة قبل ذلك التاريخ.',
        'تأكد أن كل حساب وسيط صفر، ثم غيّر نوعه إلى خارج الميزانية.',
        'اعتمد ملف المطابقة: النظام القديم مقابل {lat}Odoo{/lat} لميزان المراجعة والذمم المدينة والدائنة والمخزون والبنوك، مع تفسير الفروق.',
        'أوقف الترحيل في النظام القديم وأبقه للقراءة فقط.'
      ] },
      { p: 'ونقل البيانات من أهم محركات جهد التطبيق؛ ويوضح دليل [[blog/odoo-implementation-cost-egypt/|تكلفة تطبيق أودو في مصر]] و[[tools/odoo-scope-estimator/|أداة تقدير نطاق مشروع أودو]] كيف يؤثر حجم البيانات وجودة مصدرها في الخطة.' },
      { p: 'يتولى [[services/odoo-erp/|فريق أودو في MFT]] تنقية البيانات ونقلها ومطابقات الانتقال للشركات في مصر، ويدعم المنشآت السعودية في نقل البيانات إلى {lat}Odoo{/lat} ومراجعات الجاهزية. ولأن خلفيتنا المراجعة، فملف المطابقة جزء من التسليم لا إضافة عليه.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}. تختلف قوالب الاستيراد والقوائم بين إصدارات {lat}Odoo{/lat}؛ فاتبع توثيق إصدارك واختبر كل استيراد على نسخة من قاعدة البيانات.' }
    ],
    faq: [
      { q: 'ما أفضل وقت للانتقال إلى أودو؟', a: 'يذكر توثيق {lat}Odoo{/lat} أن نهاية السنة المالية هي الأسهل لأنها تقلل البيانات المنقولة، ونهاية الفترة الضريبية مقبولة أيضًا. أما منتصف الفترة الضريبية فغير موصى به، لأن الإقرار سيجمع بيانات من نظامين.' },
      { q: 'لماذا يوصي أودو بالحسابات الوسيطة للأرصدة الافتتاحية؟', a: 'لأن استيراد ميزان المراجعة الافتتاحي والفواتير المفتوحة التي خلفه يحسب الذمم المدينة مرتين، وكذلك الدائنة. فتُستورد البنود المفتوحة على حسابات وسيطة، ويستخدم الميزان هذه الحسابات، ثم يصفر كل حساب وسيط.' },
      { q: 'هل أستورد أسطر الفواتير المفتوحة أم إجمالياتها؟', a: 'يوصي {lat}Odoo{/lat} باستيراد كل فاتورة مفتوحة بإجمالي المبلغ المستحق فقط، لا بأسطرها، لتجنب أخطاء مثل التأثير على حسابات الضرائب مرتين.' },
      { q: 'هل يمكن الانتقال من الإكسل إلى أودو؟', a: 'نعم. يستورد {lat}Odoo{/lat} ملفات الجداول للبيانات الأساسية والقيود الافتتاحية بقوالبه. والجهد الحقيقي في تنقية الجداول أولًا: التكرار والأرقام الضريبية وأكواد الأصناف وأرصدة تطابق بعضها.' },
      { q: 'هل أحتاج إلى نقل كل معاملاتي التاريخية؟', a: 'في الغالب لا. تنقل معظم الشركات الأرصدة والبنود المفتوحة، وأحيانًا ملخصات شهرية للمقارنة، وتُبقي النظام القديم قابلًا للقراءة طوال مدة الاحتفاظ النظامية.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 20.0{/lat}، المحاسبة: البدء (البيانات الأساسية والقيود الافتتاحية والحسابات الوسيطة والفواتير المفتوحة والمخزون الافتتاحي وميزان المراجعة)', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/get_started.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، المحاسبة: البدء', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/get_started.html' },
      { label: 'توثيق {lat}Odoo 20.0{/lat}، تصدير البيانات واستيرادها', url: 'https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html' },
      { label: 'هيئة الزكاة والضريبة والجمارك، دليل الفواتير الضريبية والسجلات وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
      { label: 'مصلحة الضرائب المصرية، حزمة المطورين للفاتورة والإيصال الإلكتروني', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  }
};
