// 77. Landed cost for importers in Egypt and Saudi Arabia: customs duty, freight, insurance, clearing, import VAT and exchange rates
module.exports = {
  en: {
    slug: 'landed-cost-import-egypt-saudi',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: a container shipment flows through a glowing white core onto a white ledger page where freight, insurance, customs duty and clearing charges stack as cyan layers onto the supplier invoice, while import VAT is set aside in a separate box.' },
    date: '2026-12-09',
    title: 'Landed cost for importers in Egypt and Saudi Arabia: customs duty, freight and import VAT',
    metaTitle: 'Landed Cost for Importers in Egypt and Saudi Arabia',
    dek: 'The supplier invoice is only the start of what an imported item costs. Here is what goes into landed cost under IAS 2, how customs duty and import VAT work in Egypt and Saudi Arabia, which exchange rate to use, how to allocate costs across a shipment, and how to do it in Odoo.',
    description: 'Landed cost for importers in Egypt and Saudi Arabia: customs duty, freight, insurance, clearing, import VAT recovery, exchange rates and allocation in Odoo.',
    keywords: [
      'landed cost',
      'how to calculate landed cost of imported goods',
      'import VAT Egypt',
      'import VAT Saudi Arabia ZATCA',
      'customs duty included in inventory cost',
      'exchange rate for imported inventory IAS 21',
      'Odoo landed costs'
    ],
    about: ['Landed cost', 'IAS 2 Inventories', 'IAS 21 The Effects of Changes in Foreign Exchange Rates', 'Egyptian VAT Law No. 67 of 2016', 'Egyptian Customs Law No. 207 of 2020', 'Saudi VAT and customs (ZATCA)', 'Odoo landed costs'],
    answer: 'Landed cost is the full cost of bringing imported goods to your warehouse: the supplier price plus freight, insurance, customs duty, clearing and inland transport. Under IAS 2 it becomes inventory cost, but import VAT that you can recover from the tax authority is excluded. In Egypt and Saudi Arabia import VAT is paid at customs and is generally recoverable by the registered importer on the declaration.',
    takeaways: [
      'IAS 2 includes purchase price, import duties and non-recoverable taxes, transport, handling and other directly attributable costs in inventory cost; recoverable VAT is excluded.',
      'Import VAT is collected at customs in both countries: the standard rate is 14% in Egypt and 15% in Saudi Arabia, as of 9 December 2026.',
      'Recovery of import VAT depends on the customs declaration being in the name of the VAT-registered importer and on keeping the customs documents.',
      'The supplier invoice is recorded at the spot rate on the transaction date; later exchange differences on the payable go to profit or loss, not to inventory.',
      'Allocate shared costs by a basis that matches the cost driver: duty by tariff line, freight by weight or volume, insurance by value.'
    ],
    body: [
      { p: 'For trading and distribution companies, margin is made or lost in the landed cost. If freight, customs duty and clearing charges are booked as expenses instead of inventory, gross margin swings with the timing of shipments and the inventory value is understated. If recoverable import VAT is added to inventory, cost is overstated and the VAT is never claimed. This guide sets out what belongs in landed cost, how import duty and VAT work in Egypt and Saudi Arabia as of 9 December 2026, and how to allocate and record it. It is not a customs classification guide: tariff rates depend on the HS code of each item, and your customs broker and the official tariff decide them.' },
      { h2: 'What is included in landed cost under IAS 2?' },
      { p: 'IAS 2 Inventories says the costs of purchase of inventories comprise the purchase price, import duties and other taxes (other than those subsequently recoverable by the entity from the taxing authorities), and transport, handling and other costs directly attributable to the acquisition of finished goods, materials and services. Trade discounts, rebates and similar items are deducted. Egyptian Accounting Standard No. 2 is based on IAS 2, and Saudi entities reporting under IFRS apply IAS 2 as endorsed by SOCPA.' },
      { table: {
        caption: 'Typical import costs and where they go',
        head: ['Cost', 'Inventory cost?', 'Comment'],
        rows: [
          ['Supplier price (net of trade discounts)', 'Yes', 'At the spot rate on the transaction date'],
          ['International freight and insurance (if paid by the buyer)', 'Yes', 'Directly attributable to acquisition'],
          ['Customs duty', 'Yes', 'A non-recoverable import duty'],
          ['Import VAT', 'No, if recoverable', 'Recorded as input VAT receivable; added to cost only if it cannot be recovered'],
          ['Customs clearing agent, port handling, inspection fees', 'Yes', 'Directly attributable; keep the invoices'],
          ['Inland transport to your warehouse', 'Yes', 'Brings goods to their present location'],
          ['Bank charges on letters of credit', 'Policy judgement', 'Treat consistently; many companies expense them as finance costs'],
          ['Demurrage and storage caused by delays', 'Usually no', 'Abnormal costs and storage are excluded by IAS 2'],
          ['Exchange differences on paying the supplier later', 'No', 'Profit or loss under IAS 21']
        ]
      } },
      { h2: 'How does import VAT work in Egypt?' },
      { p: 'Under VAT Law No. 67 of 2016, imported goods are subject to VAT at the time of customs release, collected by customs together with the duty. The standard rate is 14%. As summarised by EY and KPMG when the law was issued, the taxable value of imported goods is built on the customs value plus customs duty and other taxes and fees imposed on the goods; confirm the current wording in the law and its Executive Regulations, since summaries differ on the detail. Law No. 157 of 2025 amended the VAT law with effect from 18 July 2025, as reported by EY; check whether any of its changes affect your goods.' },
      { p: 'Import VAT is deductible as input tax by the registered person who is the importer. Andersen’s guidance notes that a registered person who is not the importer is not eligible to deduct VAT on imported goods, which matters when an agent or a related company clears goods on your behalf. Keep the customs declaration and the payment evidence; they are the documents that support the deduction in your VAT return. Our guide to [[blog/egypt-vat-return-odoo/|the Egyptian VAT return in Odoo]] covers how import VAT appears in the return, and [[blog/vat-journal-entries-egypt-saudi/|VAT journal entries for Egypt and Saudi Arabia]] covers the entries.' },
      { p: 'Customs procedures are governed by Customs Law No. 207 of 2020, in force since 12 November 2020, with Executive Regulations issued by Minister of Finance Decree No. 430 of 2021 and amended since. In practice the customs value is based on the transaction value of the goods with the freight and insurance to the point of entry; confirm the valuation basis and the duty rate for each HS code with your customs broker and the official tariff.' },
      { h2: 'How does import VAT work in Saudi Arabia?' },
      { p: 'In Saudi Arabia, VAT on imports is collected at the point of import by the Zakat, Tax and Customs Authority (ZATCA), which administers both VAT and customs. The standard rate is 15%, in force since 1 July 2020. ZATCA’s Guideline on Imports and Exports under VAT Provisions covers the charging and collection of VAT on imports, the valuation of imports, amending customs declarations and paying import VAT through the VAT return; check the current edition for the conditions that apply to your company. ZATCA’s Input Tax Deduction guideline has a dedicated section on deducting VAT paid on imports, which in practice depends on the importer named on the customs declaration being the VAT-registered person claiming it.' },
      { p: 'Customs duty is assessed on the customs value, which ZATCA’s customs guidance bases on the value of the goods with freight and insurance to the place of import. The GCC common external tariff applies 5% to most goods, with higher rates on specific items; ZATCA amended duty rates on selected agricultural and food tariff items in June 2026, as reported by EY. Confirm the rate for each HS code in the official tariff before costing a product.' },
      { h2: 'Which exchange rate should you use?' },
      { p: 'There are two different exchange rates in an import, and they serve different purposes. Under IAS 21, a foreign currency transaction is recorded on initial recognition at the spot exchange rate on the date of the transaction. For inventory, that is usually the date the goods are recognised, which depends on the delivery terms. The supplier payable is a monetary item: it is retranslated at each reporting date at the closing rate, and the exchange difference on settlement or retranslation goes to profit or loss. It does not adjust the inventory cost already recorded.' },
      { p: 'Customs applies its own rate to convert the customs value. ZATCA’s customs guidance links the exchange rate to the time customs duties are paid, and in Egypt the rate is the one applied on the customs declaration. The duty and import VAT you actually pay in local currency are the amounts you record. Do not restate the supplier invoice to the customs rate, and do not push exchange differences on the payable into inventory.' },
      { h2: 'Worked example: landed cost of one shipment' },
      { p: 'A company imports two products in one container. All figures are hypothetical and in local currency units after translation at the transaction-date rate; the duty rates are illustrative, not real tariff rates.' },
      { table: {
        caption: 'Landed cost build-up and allocation (hypothetical figures, in local currency units)',
        head: ['Item', 'Product A', 'Product B', 'Total', 'Allocation basis'],
        rows: [
          ['Supplier price', '600,000', '400,000', '1,000,000', 'Invoice lines'],
          ['International freight', '30,000', '30,000', '60,000', 'Weight (50/50)'],
          ['Insurance', '6,000', '4,000', '10,000', 'Value'],
          ['Customs duty (illustrative 10% on A, 5% on B)', '63,600', '21,700', '85,300', 'Tariff line of each item'],
          ['Clearing agent and port fees', '9,000', '6,000', '15,000', 'Value'],
          ['Inland transport', '4,000', '4,000', '8,000', 'Weight (50/50)'],
          ['Landed cost', '712,600', '465,700', '1,178,300', ''],
          ['Import VAT paid at customs', 'Not in cost', 'Not in cost', 'Recorded as input VAT', 'Recoverable by the importer']
        ]
      } },
      { p: 'Duty is allocated by the tariff line of each item, not by value across the shipment, because the products carry different rates. The duty base in the example is the supplier price plus its share of freight and insurance. If the company could not recover the import VAT, for example because the declaration was in another company’s name, the VAT would become part of the cost; that is the expensive outcome to avoid.' },
      { h2: 'How should shared costs be allocated?' },
      { ul: [
        'Customs duty: by the actual duty on each tariff line in the customs declaration, not by a shipment average.',
        'Freight and inland transport: by weight or volume, whichever drives the freight charge.',
        'Insurance: by value, since insurance is priced on value.',
        'Clearing and port fees: by value or equally per line; choose one basis and apply it consistently.',
        'Costs that arrive after the goods are sold: allocate the share relating to sold units to cost of sales, not to remaining inventory.'
      ] },
      { h2: 'How do you record landed costs in Odoo?' },
      { p: 'Odoo has a Landed Costs feature in Inventory. Odoo’s documentation describes split methods for allocating a landed cost across the products on a receipt: equal, by quantity, by current cost, by weight and by volume. Landed costs apply to products whose category uses AVCO or FIFO costing. The feature can be linked to the vendor bill for freight, duty or clearing so the cost flows into the inventory valuation of the receipt.' },
      { ol: [
        'Create landed cost products for each cost type (freight, insurance, customs duty, clearing) with the right split method and accounts.',
        'Record the customs duty and clearing invoices as vendor bills and create landed costs from them, linked to the receipt.',
        'Record import VAT on the customs declaration as input VAT, not as a landed cost, with the declaration number as reference.',
        'Validate the landed cost and review the valuation adjustment per product.',
        'For costs arriving after part of the goods were sold, check how your version splits the adjustment between stock and cost of sales.',
        'Reconcile customs payments and import VAT to the customs declarations monthly.'
      ] },
      { p: 'Behaviour differs between Odoo versions, so test it in yours. Costing methods are explained in [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation in Odoo: FIFO vs AVCO]], and the purchase control that should precede every landed cost is in [[blog/three-way-match-purchase-controls/|the three-way match: purchase order, receipt and bill]].' },
      { quote: 'Landed cost is where purchasing, customs, tax and accounting meet. If one of them keeps its own spreadsheet, the margin report is wrong.' },
      { h2: 'What are the common mistakes?' },
      { ul: [
        'Booking freight and duty as expenses, so gross margin depends on shipment timing.',
        'Adding recoverable import VAT to inventory and never claiming it.',
        'Clearing goods under an agent’s or affiliate’s name, so the importer of record is not the company that owns the goods.',
        'Restating inventory every time the exchange rate moves, instead of recording exchange differences on the payable.',
        'Allocating duty by value across items with different tariff rates.',
        'Leaving landed costs in a suspense account for months after the goods were sold.'
      ] },
      { h2: 'Where does MFT fit?' },
      { p: 'MFT configures landed costs and import flows in Odoo, designs the allocation policy, reconciles customs declarations to the ledger and the VAT return, and reviews import VAT recovery. In Saudi Arabia our role is readiness reviews, Odoo set-up, internal audit support and SEG platform checks; we do not provide bookkeeping services there. MFT does not issue customs classifications; tariff codes and rates are confirmed with your licensed customs broker.' }
    ],
    faq: [
      { q: 'Is customs duty part of inventory cost?', a: 'Yes. IAS 2 includes import duties in the cost of purchase. Customs duty is not recoverable, so it is capitalised into inventory and expensed through cost of sales when the goods are sold.' },
      { q: 'Is import VAT part of inventory cost?', a: 'Not if you can recover it. IAS 2 excludes taxes that are subsequently recoverable from the tax authority. Import VAT that the registered importer can deduct is recorded as input VAT; only non-recoverable VAT is added to cost.' },
      { q: 'Can we recover import VAT if the goods were cleared in our agent’s name?', a: 'Generally not by you: recovery depends on being the importer named on the customs declaration. Andersen notes this for Egypt, and ZATCA’s guidance ties deduction to the importer in Saudi Arabia. Structure clearance in your company’s name.' },
      { q: 'Which exchange rate do we use for the supplier invoice?', a: 'Under IAS 21, the spot rate on the transaction date, usually the date the goods are recognised. Exchange differences when you pay the supplier later go to profit or loss, not to inventory.' },
      { q: 'What if freight is invoiced after the goods are sold?', a: 'Allocate the late cost between the units still in stock and the units already sold; the sold share goes to cost of sales.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 2 Inventories (standard page and summary)', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'IFRS Foundation, IAS 21 The Effects of Changes in Foreign Exchange Rates', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/' },
      { label: 'Egyptian Tax Authority, VAT Law No. 67 of 2016 (English translation)', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
      { label: 'EY, Egypt issues VAT Law No. 67 of 2016 (September 2016)', url: 'https://taxnews.ey.com/news/2016-1519-egypt-issues-vat-law-no-67-of-2016' },
      { label: 'EY, Egypt introduces significant VAT updates (Law No. 157 of 2025)', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
      { label: 'Andersen in Egypt, Importing under the VAT Law', url: 'https://eg.andersen.com/importing-under-vat-law-egypt/' },
      { label: 'PwC, Egypt: the new Customs Law No. 207 of 2020', url: 'https://www.pwc.com/m1/en/tax/documents/2020/egypt-the-new-customs-law-no-207-2020.pdf' },
      { label: 'PwC, Egypt: new customs regulations, Minister of Finance Decree No. 430 of 2021', url: 'https://www.pwc.com/m1/en/tax/documents/2021/egypt-new-customs-regulations-minister-of-finance-decree-no430-2021.pdf' },
      { label: 'ZATCA, Guideline on Imports and Exports under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf' },
      { label: 'ZATCA, Guideline on Input Tax Deduction under VAT Provisions', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Input-Tax-Deduction-under-VAT-Provisions.pdf' },
      { label: 'ZATCA, Basics of customs value', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs_bussiness/basics-of-customs-value.aspx' },
      { label: 'PwC Worldwide Tax Summaries, Saudi Arabia: other taxes (VAT and customs)', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes' },
      { label: 'PwC Worldwide Tax Summaries, Egypt: other taxes (VAT)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' },
      { label: 'US International Trade Administration, Saudi Arabia import tariffs', url: 'https://trade.gov/knowledge-product/saudi-arabia-import-tariffs' },
      { label: 'EY, Saudi Arabia revises customs duty rates on selected agricultural and food tariff items (July 2026)', url: 'https://globaltaxnews.ey.com/news/2026-1555-saudi-arabia-revises-customs-duty-rates-on-selected-agricultural-and-food-tariff-items' },
      { label: 'Odoo, Landed costs (Odoo 18.0 documentation)', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/landed_costs.html' }
    ]
  },
  ar: {
    slug: 'landed-cost-import-egypt-saudi',
    topic: 'tax',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: شحنة حاوية تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تتراكم فيها تكاليف الشحن والتأمين والرسوم الجمركية والتخليص طبقات سماوية فوق فاتورة المورد، بينما توضع ضريبة القيمة المضافة على الواردات جانبًا في صندوق مستقل.' },
    date: '2026-12-09',
    title: 'تكلفة البضاعة المستوردة في مصر والسعودية: الجمارك والشحن وضريبة القيمة المضافة على الواردات',
    metaTitle: 'تكلفة البضاعة المستوردة في مصر والسعودية',
    dek: 'فاتورة المورد ليست إلا بداية تكلفة الصنف المستورد. هنا ما يدخل في تكلفة الاستيراد وفق معيار المخزون، وكيف تعمل الرسوم الجمركية وضريبة القيمة المضافة على الواردات في مصر والسعودية، وأي سعر صرف تستخدم، وكيف توزع التكاليف على الشحنة، وكيف تسجلها في {lat}Odoo{/lat}.',
    description: 'تكلفة البضاعة المستوردة في مصر والسعودية: الرسوم الجمركية والشحن والتأمين والتخليص، واسترداد ضريبة الواردات، وسعر الصرف، والتوزيع في {lat}Odoo{/lat}.',
    keywords: [
      'تكلفة البضاعة المستوردة',
      'حساب تكلفة الاستيراد',
      'التكاليف الواصلة للمخزون',
      'ضريبة القيمة المضافة على الواردات في مصر',
      'ضريبة الاستيراد في السعودية هيئة الزكاة والضريبة والجمارك',
      'هل الجمارك تدخل في تكلفة المخزون',
      'سعر الصرف للبضاعة المستوردة',
      'التكاليف الإضافية للشحنة في أودو'
    ],
    about: ['تكلفة الاستيراد', 'معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'معيار المحاسبة الدولي {lat}IAS 21{/lat} آثار التغيرات في أسعار الصرف', 'قانون الضريبة على القيمة المضافة المصري رقم {lat}67{/lat} لسنة {lat}2016{/lat}', 'قانون الجمارك المصري رقم {lat}207{/lat} لسنة {lat}2020{/lat}', 'هيئة الزكاة والضريبة والجمارك'],
    answer: 'تكلفة البضاعة المستوردة هي التكلفة الكاملة لإيصالها إلى مخزنك: سعر المورد مضافًا إليه الشحن والتأمين والرسوم الجمركية والتخليص والنقل الداخلي. ووفق معيار المخزون تصبح جزءًا من تكلفة المخزون، باستثناء ضريبة القيمة المضافة التي تستردها من الجهة الضريبية. وفي مصر والسعودية تُدفع ضريبة الواردات في الجمارك ويستردها عادة المستورد المسجل الوارد اسمه في البيان الجمركي.',
    takeaways: [
      'يُدخل {lat}IAS 2{/lat} في تكلفة المخزون سعر الشراء والرسوم الجمركية والضرائب غير القابلة للاسترداد والنقل والمناولة وأي تكلفة مباشرة أخرى، ويستبعد الضريبة القابلة للاسترداد.',
      'تُحصّل ضريبة القيمة المضافة على الواردات في الجمارك في البلدين: السعر العام {lat}14%{/lat} في مصر و{lat}15%{/lat} في السعودية، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.',
      'استرداد ضريبة الواردات مرتبط بأن يكون البيان الجمركي باسم المستورد المسجل، وبالاحتفاظ بالمستندات الجمركية.',
      'تُسجل فاتورة المورد بسعر الصرف الفوري في تاريخ المعاملة، وفروق الصرف اللاحقة على المورد تذهب إلى قائمة الدخل لا إلى المخزون.',
      'وزع التكاليف المشتركة على أساس يطابق محركها: الجمارك حسب البند الجمركي، والشحن حسب الوزن أو الحجم، والتأمين حسب القيمة.'
    ],
    body: [
      { p: 'في شركات التجارة والتوزيع يُصنع الهامش أو يضيع في تكلفة الاستيراد. فإذا سُجل الشحن والجمارك والتخليص مصروفات بدل إضافتها للمخزون، يتأرجح مجمل الربح مع توقيت الشحنات وتقل قيمة المخزون. وإذا أُضيفت ضريبة الواردات القابلة للاسترداد إلى المخزون، تتضخم التكلفة ولا تُسترد الضريبة أبدًا. يعرض هذا الدليل ما يدخل في تكلفة الاستيراد، وكيف تعمل الرسوم الجمركية وضريبة الواردات في مصر والسعودية كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وكيف توزع التكلفة وتسجلها. وهو ليس دليلًا للتصنيف الجمركي: فئات الرسوم تتوقف على البند الجمركي لكل صنف، ويحددها مستخلصك الجمركي والتعريفة الرسمية.' },
      { h2: 'ما الذي يدخل في تكلفة البضاعة المستوردة وفق معيار المخزون؟' },
      { p: 'يقرر معيار المحاسبة الدولي {lat}IAS 2{/lat} «المخزون» أن تكاليف شراء المخزون تشمل سعر الشراء، والرسوم الجمركية والضرائب الأخرى (عدا ما تسترده المنشأة لاحقًا من الجهات الضريبية)، وتكاليف النقل والمناولة وغيرها من التكاليف المرتبطة مباشرة باقتناء البضاعة والمواد والخدمات، مع خصم الخصومات التجارية والتخفيضات. ومعيار المحاسبة المصري رقم {lat}2{/lat} مبني على {lat}IAS 2{/lat}، والمنشآت السعودية التي تعد قوائمها وفق المعايير الدولية تطبق {lat}IAS 2{/lat} كما اعتمدته الهيئة السعودية للمراجعين والمحاسبين.' },
      { table: {
        caption: 'تكاليف الاستيراد المعتادة وأين تُسجل',
        head: ['التكلفة', 'جزء من تكلفة المخزون؟', 'ملاحظة'],
        rows: [
          ['سعر المورد (بعد الخصم التجاري)', 'نعم', 'بسعر الصرف الفوري في تاريخ المعاملة'],
          ['الشحن الدولي والتأمين (إن تحملهما المشتري)', 'نعم', 'مرتبطة مباشرة بالاقتناء'],
          ['الرسوم الجمركية', 'نعم', 'رسوم استيراد غير قابلة للاسترداد'],
          ['ضريبة القيمة المضافة على الواردات', 'لا، إن كانت قابلة للاسترداد', 'تُسجل ضريبة مدخلات، ولا تُضاف للتكلفة إلا إذا تعذر استردادها'],
          ['أتعاب المستخلص الجمركي ورسوم الميناء والفحص', 'نعم', 'مرتبطة مباشرة؛ احتفظ بالفواتير'],
          ['النقل الداخلي إلى المخزن', 'نعم', 'يوصل البضاعة إلى موقعها الراهن'],
          ['مصاريف البنك على الاعتمادات المستندية', 'قرار سياسة محاسبية', 'عاملها بثبات؛ وكثير من الشركات تعدها تكاليف تمويل'],
          ['الأرضيات والتخزين بسبب التأخير', 'غالبًا لا', 'المعيار يستبعد التكاليف غير العادية والتخزين'],
          ['فروق الصرف عند سداد المورد لاحقًا', 'لا', 'قائمة الدخل وفق {lat}IAS 21{/lat}']
        ]
      } },
      { h2: 'كيف تعمل ضريبة القيمة المضافة على الواردات في مصر؟' },
      { p: 'وفق قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} تستحق الضريبة على السلع المستوردة عند الإفراج الجمركي، وتحصلها الجمارك مع الرسوم. والسعر العام {lat}14%{/lat}. وبحسب ملخصات {lat}EY{/lat} و{lat}KPMG{/lat} عند صدور القانون، تُبنى قيمة السلع المستوردة الخاضعة للضريبة على القيمة الجمركية مضافًا إليها الضريبة الجمركية والضرائب والرسوم الأخرى المفروضة على السلعة؛ وارجع إلى نص القانون ولائحته التنفيذية للصياغة الحالية لأن الملخصات تختلف في التفاصيل. وقد عدّل القانون رقم {lat}157{/lat} لسنة {lat}2025{/lat} قانون الضريبة على القيمة المضافة اعتبارًا من {lat}18{/lat} يوليو {lat}2025{/lat} بحسب {lat}EY{/lat}، فتحقق من أثر تعديلاته على سلعك.' },
      { p: 'وضريبة الواردات قابلة للخصم بوصفها ضريبة مدخلات للمسجل الذي هو المستورد. ويشير دليل {lat}Andersen{/lat} إلى أن المسجل الذي ليس هو المستورد لا يحق له خصم ضريبة السلع المستوردة، وهذا مهم حين يخلّص وكيل أو شركة شقيقة البضاعة نيابة عنك. احتفظ بالبيان الجمركي ودليل السداد، فهما ما يؤيد الخصم في إقرارك. ويشرح دليلنا عن [[blog/egypt-vat-return-odoo/|إقرار القيمة المضافة المصري في {lat}Odoo{/lat}]] ظهور ضريبة الواردات في الإقرار، ويشرح [[blog/vat-journal-entries-egypt-saudi/|قيود ضريبة القيمة المضافة في مصر والسعودية]] القيود.' },
      { p: 'وتحكم الإجراءات الجمركية قانون الجمارك رقم {lat}207{/lat} لسنة {lat}2020{/lat} المعمول به منذ {lat}12{/lat} نوفمبر {lat}2020{/lat}، ولائحته التنفيذية الصادرة بقرار وزير المالية رقم {lat}430{/lat} لسنة {lat}2021{/lat} وتعديلاتها. وعمليًا تقوم القيمة الجمركية على قيمة الصفقة مضافًا إليها الشحن والتأمين حتى منفذ الدخول؛ فتأكد من أساس التقييم وفئة الرسوم لكل بند جمركي مع مستخلصك والتعريفة الرسمية.' },
      { h2: 'كيف تعمل ضريبة القيمة المضافة على الواردات في السعودية؟' },
      { p: 'في المملكة تُحصّل ضريبة القيمة المضافة على الواردات عند الاستيراد من هيئة الزكاة والضريبة والجمارك، التي تدير الضريبة والجمارك معًا. والسعر الأساسي {lat}15%{/lat} المعمول به منذ {lat}1{/lat} يوليو {lat}2020{/lat}. ويغطي دليل الهيئة الإرشادي للاستيراد والتصدير وفق أحكام ضريبة القيمة المضافة فرض الضريبة على الواردات وتحصيلها، وتقييم الواردات، وتعديل البيانات الجمركية، وسداد ضريبة الاستيراد من خلال الإقرار الضريبي؛ فراجع الإصدار الحالي للشروط المنطبقة على منشأتك. ويتضمن دليل خصم ضريبة المدخلات قسمًا خاصًا بخصم الضريبة المدفوعة على الواردات، ويتوقف الخصم عمليًا على أن يكون المستورد الوارد في البيان الجمركي هو المسجل الذي يطالب به.' },
      { p: 'وتُحسب الرسوم الجمركية على القيمة الجمركية، التي تبنيها إرشادات الهيئة على قيمة البضاعة مع الشحن والتأمين حتى مكان الاستيراد. وتطبق التعريفة الجمركية الموحدة لدول مجلس التعاون {lat}5%{/lat} على معظم السلع مع فئات أعلى لبنود محددة، وقد عدّلت الهيئة في يونيو {lat}2026{/lat} فئات الرسوم على بنود زراعية وغذائية مختارة بحسب {lat}EY{/lat}. فتحقق من الفئة لكل بند جمركي في التعريفة الرسمية قبل تسعير المنتج.' },
      { h2: 'أي سعر صرف تستخدم للبضاعة المستوردة؟' },
      { p: 'في عملية الاستيراد سعرا صرف مختلفان لغرضين مختلفين. فوفق {lat}IAS 21{/lat} تُسجل المعاملة بالعملة الأجنبية عند الاعتراف الأولي بسعر الصرف الفوري في تاريخ المعاملة، وهو في المخزون عادة تاريخ الاعتراف بالبضاعة الذي تحدده شروط التسليم. ورصيد المورد بند نقدي يُعاد تحويله في كل تاريخ تقرير بسعر الإقفال، وفرق الصرف عند السداد أو إعادة التحويل يذهب إلى قائمة الدخل، ولا يعدل تكلفة المخزون المسجلة.' },
      { p: 'وللجمارك سعرها الخاص لتحويل القيمة الجمركية. فإرشادات الهيئة في السعودية تربط سعر الصرف بوقت سداد الرسوم الجمركية، وفي مصر يُطبق السعر الوارد في البيان الجمركي. والرسوم وضريبة الواردات التي تدفعها فعلًا بالعملة المحلية هي ما تسجله. فلا تعِد تقييم فاتورة المورد بسعر الجمارك، ولا تدفع فروق صرف المورد إلى المخزون.' },
      { h2: 'مثال محسوب: تكلفة شحنة واحدة' },
      { p: 'شركة تستورد منتجين في حاوية واحدة. كل الأرقام افتراضية وبوحدات العملة المحلية بعد التحويل بسعر تاريخ المعاملة، وفئات الرسوم توضيحية وليست فئات حقيقية.' },
      { table: {
        caption: 'بناء تكلفة الاستيراد وتوزيعها (أرقام افتراضية بوحدات العملة المحلية)',
        head: ['البند', 'المنتج أ', 'المنتج ب', 'الإجمالي', 'أساس التوزيع'],
        rows: [
          ['سعر المورد', '{lat}600,000{/lat}', '{lat}400,000{/lat}', '{lat}1,000,000{/lat}', 'بنود الفاتورة'],
          ['الشحن الدولي', '{lat}30,000{/lat}', '{lat}30,000{/lat}', '{lat}60,000{/lat}', 'الوزن (مناصفة)'],
          ['التأمين', '{lat}6,000{/lat}', '{lat}4,000{/lat}', '{lat}10,000{/lat}', 'القيمة'],
          ['الرسوم الجمركية (توضيحية {lat}10%{/lat} على أ و{lat}5%{/lat} على ب)', '{lat}63,600{/lat}', '{lat}21,700{/lat}', '{lat}85,300{/lat}', 'البند الجمركي لكل صنف'],
          ['التخليص ورسوم الميناء', '{lat}9,000{/lat}', '{lat}6,000{/lat}', '{lat}15,000{/lat}', 'القيمة'],
          ['النقل الداخلي', '{lat}4,000{/lat}', '{lat}4,000{/lat}', '{lat}8,000{/lat}', 'الوزن (مناصفة)'],
          ['تكلفة الاستيراد', '{lat}712,600{/lat}', '{lat}465,700{/lat}', '{lat}1,178,300{/lat}', ''],
          ['ضريبة الواردات المدفوعة في الجمارك', 'خارج التكلفة', 'خارج التكلفة', 'تُسجل ضريبة مدخلات', 'يستردها المستورد']
        ]
      } },
      { p: 'وُزعت الرسوم الجمركية حسب البند الجمركي لكل صنف لا حسب القيمة على الشحنة كلها، لأن الصنفين يخضعان لفئتين مختلفتين. ووعاء الرسوم في المثال هو سعر المورد مضافًا إليه نصيبه من الشحن والتأمين. ولو تعذر على الشركة استرداد ضريبة الواردات، كأن يكون البيان باسم شركة أخرى، لأصبحت الضريبة جزءًا من التكلفة، وهذه هي النتيجة المكلفة التي يجب تجنبها.' },
      { h2: 'كيف توزع التكاليف المشتركة على الشحنة؟' },
      { ul: [
        'الرسوم الجمركية: بالرسوم الفعلية لكل بند في البيان الجمركي، لا بمتوسط الشحنة.',
        'الشحن والنقل الداخلي: بالوزن أو الحجم، أيهما يحدد تكلفة الشحن.',
        'التأمين: بالقيمة، لأن التأمين يُسعّر على القيمة.',
        'التخليص ورسوم الميناء: بالقيمة أو بالتساوي على البنود؛ اختر أساسًا واحدًا والتزم به.',
        'التكاليف التي تصل بعد بيع البضاعة: حمّل نصيب الوحدات المباعة على تكلفة المبيعات لا على المخزون المتبقي.'
      ] },
      { h2: 'كيف تسجل التكاليف الإضافية للشحنة في {lat}Odoo{/lat}؟' },
      { p: 'في تطبيق المخزون في {lat}Odoo{/lat} خاصية التكاليف الإضافية {lat}(Landed Costs){/lat}. وتصف وثائق {lat}Odoo{/lat} طرق توزيع التكلفة على منتجات الاستلام: بالتساوي، أو بالكمية، أو بالتكلفة الحالية، أو بالوزن، أو بالحجم. وتنطبق على المنتجات التي تستخدم فئتها متوسط التكلفة أو الوارد أولًا صادر أولًا. ويمكن ربطها بفاتورة المورد للشحن أو الجمارك أو التخليص لتدخل التكلفة في تقييم مخزون الاستلام.' },
      { ol: [
        'أنشئ منتجات تكاليف إضافية لكل نوع تكلفة (شحن، تأمين، رسوم جمركية، تخليص) بطريقة التوزيع والحسابات الصحيحة.',
        'سجل فواتير الجمارك والتخليص فواتير موردين وأنشئ منها التكاليف الإضافية مرتبطة بالاستلام.',
        'سجل ضريبة الواردات الواردة في البيان الجمركي ضريبة مدخلات لا تكلفة إضافية، مع رقم البيان مرجعًا.',
        'اعتمد التكلفة الإضافية وراجع تعديل التقييم لكل منتج.',
        'للتكاليف التي تصل بعد بيع جزء من البضاعة، تحقق كيف يقسم إصدارك التعديل بين المخزون وتكلفة المبيعات.',
        'طابق مدفوعات الجمارك وضريبة الواردات مع البيانات الجمركية شهريًا.'
      ] },
      { p: 'ويختلف السلوك بين إصدارات {lat}Odoo{/lat}، فاختبره في إصدارك. وطرق التكلفة مشروحة في [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون في {lat}Odoo{/lat}: الوارد أولًا ومتوسط التكلفة]]، والرقابة على الشراء التي يجب أن تسبق كل تكلفة إضافية في [[blog/three-way-match-purchase-controls/|المطابقة الثلاثية: أمر الشراء والاستلام والفاتورة]].' },
      { quote: 'تكلفة الاستيراد نقطة التقاء المشتريات والجمارك والضرائب والمحاسبة، وإذا احتفظ أحدهم بجدول خاص به، فتقرير الهوامش خاطئ.' },
      { h2: 'ما الأخطاء الشائعة؟' },
      { ul: [
        'تسجيل الشحن والجمارك مصروفات، فيتوقف مجمل الربح على توقيت الشحنات.',
        'إضافة ضريبة الواردات القابلة للاسترداد إلى المخزون وعدم المطالبة بها.',
        'تخليص البضاعة باسم وكيل أو شركة شقيقة، فلا يكون المستورد المسجل هو مالك البضاعة.',
        'إعادة تقييم المخزون كلما تحرك سعر الصرف بدل تسجيل الفروق على حساب المورد.',
        'توزيع الرسوم بالقيمة على أصناف بفئات جمركية مختلفة.',
        'ترك التكاليف الإضافية في حساب معلق شهورًا بعد بيع البضاعة.'
      ] },
      { h2: 'أين تقف {lat}MFT{/lat}؟' },
      { p: 'تُعد {lat}MFT{/lat} التكاليف الإضافية ودورات الاستيراد في {lat}Odoo{/lat}، وتصمم سياسة التوزيع، وتطابق البيانات الجمركية مع الدفاتر والإقرار الضريبي، وتراجع استرداد ضريبة الواردات. وفي المملكة يقتصر دورنا على مراجعات الجاهزية وإعداد {lat}Odoo{/lat} ودعم التدقيق الداخلي (المراجعة الداخلية) وفحوص منصة {lat}SEG{/lat}، ولا نقدم خدمات مسك الدفاتر هناك. ولا تصدر {lat}MFT{/lat} تصنيفات جمركية؛ فالبنود والفئات يؤكدها مستخلصك الجمركي المرخص.' }
    ],
    faq: [
      { q: 'هل الجمارك تدخل في تكلفة المخزون؟', a: 'نعم. يُدخل {lat}IAS 2{/lat} الرسوم الجمركية في تكلفة الشراء. والرسوم غير قابلة للاسترداد، فتُرسمل في المخزون وتُحمّل على تكلفة المبيعات عند بيع البضاعة.' },
      { q: 'هل ضريبة القيمة المضافة على الواردات جزء من تكلفة المخزون؟', a: 'لا إن كان استردادها ممكنًا. يستبعد المعيار الضرائب التي تُسترد لاحقًا من الجهة الضريبية. فالضريبة التي يخصمها المستورد المسجل تُسجل ضريبة مدخلات، ولا يُضاف إلى التكلفة إلا غير القابل للاسترداد.' },
      { q: 'هل نسترد ضريبة الواردات إذا خُلّصت البضاعة باسم الوكيل؟', a: 'في الغالب لا، لأن الاسترداد مرتبط بالمستورد الوارد في البيان الجمركي. يذكر {lat}Andersen{/lat} ذلك في مصر، وتربط إرشادات الهيئة الخصم بالمستورد في السعودية. اجعل التخليص باسم منشأتك.' },
      { q: 'أي سعر صرف نستخدم لفاتورة المورد؟', a: 'وفق {lat}IAS 21{/lat} السعر الفوري في تاريخ المعاملة، وهو عادة تاريخ الاعتراف بالبضاعة. وفروق الصرف عند السداد لاحقًا تذهب إلى قائمة الدخل لا إلى المخزون.' },
      { q: 'ماذا لو وصلت فاتورة الشحن بعد بيع البضاعة؟', a: 'وزع التكلفة المتأخرة بين الوحدات الباقية في المخزون والوحدات المباعة، ويذهب نصيب المباع إلى تكلفة المبيعات.' }
    ],
    sources: [
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/' },
      { label: 'مؤسسة {lat}IFRS{/lat}، معيار المحاسبة الدولي {lat}IAS 21{/lat} آثار التغيرات في أسعار صرف العملات الأجنبية', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/' },
      { label: 'مصلحة الضرائب المصرية، قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat} (ترجمة إنجليزية)', url: 'https://eta.gov.eg/sites/default/files/2024-02/Law-english-no.67-2016.pdf.pdf' },
      { label: '{lat}EY{/lat}، صدور قانون الضريبة على القيمة المضافة رقم {lat}67{/lat} لسنة {lat}2016{/lat}', url: 'https://taxnews.ey.com/news/2016-1519-egypt-issues-vat-law-no-67-of-2016' },
      { label: '{lat}EY{/lat}، تعديلات ضريبة القيمة المضافة في مصر (القانون رقم {lat}157{/lat} لسنة {lat}2025{/lat})', url: 'https://www.ey.com/en_gl/technical/tax-alerts/egypt-introduces-significant-vat-updates-on-certain-goods-and-services' },
      { label: '{lat}Andersen{/lat} مصر، الاستيراد وفق قانون الضريبة على القيمة المضافة', url: 'https://eg.andersen.com/importing-under-vat-law-egypt/' },
      { label: '{lat}PwC{/lat}، قانون الجمارك المصري الجديد رقم {lat}207{/lat} لسنة {lat}2020{/lat}', url: 'https://www.pwc.com/m1/en/tax/documents/2020/egypt-the-new-customs-law-no-207-2020.pdf' },
      { label: '{lat}PwC{/lat}، اللائحة التنفيذية لقانون الجمارك، قرار وزير المالية رقم {lat}430{/lat} لسنة {lat}2021{/lat}', url: 'https://www.pwc.com/m1/en/tax/documents/2021/egypt-new-customs-regulations-minister-of-finance-decree-no430-2021.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي للاستيراد والتصدير وفق أحكام ضريبة القيمة المضافة', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، الدليل الإرشادي لخصم ضريبة المدخلات', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Input-Tax-Deduction-under-VAT-Provisions.pdf' },
      { label: 'هيئة الزكاة والضريبة والجمارك، أساسيات القيمة الجمركية', url: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/customs_bussiness/basics-of-customs-value.aspx' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، السعودية: الضرائب الأخرى (القيمة المضافة والجمارك)', url: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes' },
      { label: '{lat}PwC Worldwide Tax Summaries{/lat}، مصر: الضرائب الأخرى (القيمة المضافة)', url: 'https://taxsummaries.pwc.com/egypt/corporate/other-taxes' },
      { label: 'إدارة التجارة الدولية الأمريكية، التعريفة الجمركية في السعودية', url: 'https://trade.gov/knowledge-product/saudi-arabia-import-tariffs' },
      { label: '{lat}EY{/lat}، تعديل فئات الرسوم الجمركية على بنود زراعية وغذائية في السعودية (يوليو {lat}2026{/lat})', url: 'https://globaltaxnews.ey.com/news/2026-1555-saudi-arabia-revises-customs-duty-rates-on-selected-agricultural-and-food-tariff-items' },
      { label: '{lat}Odoo{/lat}، التكاليف الإضافية (وثائق الإصدار {lat}18.0{/lat})', url: 'https://www.odoo.com/documentation/18.0/applications/inventory_and_mrp/inventory/product_management/inventory_valuation/landed_costs.html' }
    ]
  }
};
