// أكاديمية SEG 21: odoo_adoption. المصدر: catalog.py @649e283f، axes: odoo_adoption.
module.exports = { ar: {
  slug: 'academy-odoo-adoption',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-29',
  title: 'تقرير مدى الاستفادة من أودو: بتستخدم النظام اللي دفعت فيه ولا جزء منه؟',
  metaTitle: 'مدى استخدام {lat}Odoo{/lat} فعليًا: 6 مجالات تقيسها',
  dek: 'اشتريت نظام متكامل… وبتشتغل عليه كأنه دفتر يومية.',
  description: 'تقرير مدى الاستفادة من أودو بيقيس لكل مجال قد إيه الشغل بيعدّي فعلًا على النظام: أوامر البيع والشراء، كشوف البنك، المطابقة، التوزيع التحليلي، والقيود اليدوية.',
  keywords: [
    'مدى الاستفادة من أودو',
    'قياس استخدام نظام ERP',
    'فواتير من غير أوامر شراء',
    'القيود اليدوية في أودو',
    'التوزيع التحليلي في أودو'
  ],
  about: ['{lat}Odoo{/lat}', 'تبنّي نظام {lat}ERP{/lat}', 'المطابقة الثلاثية', 'المحاسبة التحليلية', 'القيود اليدوية'],
  answer: 'تقرير مدى الاستفادة من أودو بيقرا لكل مجال هل التطبيق مركّب، وقد إيه الشغل الفعلي في الفترة بيعدّي عليه. والنتيجة كلمة مستوى لكل مجال، مش درجة، ومع كل فجوة الفايدة اللي بتضيع.',
  takeaways: [
    'التقرير بيدّي مستوى بالكلمة لكل مجال (كامل، جزئي، محدود، مركّب وغير مستخدم، غير مركّب)، مش درجة.',
    'الاستخدام الكامل يعني 90% أو أكتر من المستندات عدّت على التطبيق، والجزئي من 40%، وده معيار عمل {lat}MFT{/lat} مكتوب في التقرير.',
    'الفجوة هنا فرصة مش غلطة، فشدّة ملاحظاته منخفضة ومبتتسعّرش.',
    'القيود اليدوية بتتقاس على نفس الحد المستخدم في تقرير سلامة الدفتر والقيود اليومية: 20% من القيود المرحّلة.'
  ],
  body: [
    { p: 'اشتريت نظام متكامل… وبتشتغل عليه كأنه دفتر يومية.' },
    { p: 'دي حكاية متكررة: الشركة تطبّق {lat}Odoo{/lat}، والمحاسبة تشتغل، بس الفواتير بتتعمل من غير أوامر بيع، والسداد بيتدخل بإيده، وكشف البنك بيتطابق في إكسل. النظام شغّال، بس نص قيمته واقفة. تقرير «مدى الاستفادة من أودو» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} هو التاني من تلاتة تقارير لمراجعة التنفيذ، وسؤاله: النظام مستخدم بالكامل؟' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: 'لكل مجال، التقرير بيسأل الخادم الأول: التطبيق مركّب؟ وبعدين بيعدّ الشغل الفعلي في الفترة. وأهم المجالات:' },
    { p: '1. فواتير بيع من غير أوامر بيع. بيعدّ فواتير البيع المرحّلة اللي طالعة من أمر بيع مقابل الإجمالي. الفايدة اللي بيكتبها: أمر البيع بيثبّت السعر والكمية قبل الفاتورة ويربط التسليم بالفوترة. السؤال: فيه كمية اتسلّمت ومحدش فوترها؟' },
    { p: '2. فواتير موردين من غير أوامر شراء. نفس القياس على المشتريات. من غير أمر شراء مفيش [[blog/three-way-match-purchase-controls/|مطابقة ثلاثية]] بين المطلوب والمستلم والمفوتر. السؤال: أنا بدفع على أساس فاتورة المورد لوحدها؟' },
    { p: '3. كشوف البنك. هل فيه سطور كشف بنك مستوردة في الفترة، ولا كل السدادات متدخلة بإيد؟ السؤال: فرق البنك بيبان عندي كل يوم، ولا وقت الإقفال؟ وده اللي بيخلّي [[blog/bank-reconciliation-controls/|التسوية البنكية]] ضابط رقابي مش شغل آخر الشهر.' },
    { p: '4. المطابقة. نسبة سطور العملاء والموردين المطابقة في الفترة. والتقرير نفسه بيوضّح إن السطر الحديث اللي لسه متسدّدش مفتوح بطبيعته. السؤال: فيه فواتير مدفوعة لسه باينة مفتوحة لأن محدش طابقها؟' },
    { p: '5. التوزيع التحليلي. نسبة سطور الإيراد والمصروف اللي عليها توزيع تحليلي. ده اللي بيدّيك ربحية كل فرع أو مشروع أو خط إنتاج من نفس الدفاتر. السؤال: أقدر أعرف ربح كل فرع من {lat}Odoo{/lat}، ولا من شيت جانبي؟' },
    { p: '6. القيود اليدوية. نسبة القيود المرحّلة اللي اتكتبت بإيد في اليومية العامة من غير مستند، بعد استبعاد قيود المخزون وفروق العملة والقيود الافتتاحية. الحد المكتوب 20%، وفوقه الاستخدام بيتصنّف محدود. السؤال: ليه القيد ده مطلعش من فاتورة أو سند أو حركة مخزون؟' },
    { p: 'وبيقيس كمان المخزون والتصنيع ونقاط البيع: مركّبة؟ وعليها حركة في الفترة؟' },
    { h2: 'ليه ده مهم' },
    { p: 'كل مجال مش مستخدم بيتحوّل لشغل يدوي جنب النظام: إكسل للمطابقة، وقيد جرد آخر الفترة، وتقرير ربحية بيتعمل بإيد. وده وقت، وده كمان رقابة ضايعة، لأن القيد اللي جاي من مستند تشغيلي بيشيل أثره ومعتمده، والقيد اليدوي مبيشيلش غير كاتبه.' },
    { quote: 'الفجوة هنا فرصة، مش غلطة محاسبية.' },
    { h2: 'إزاي تقراه' },
    { p: 'اقرا كلمة المستوى الأول لكل مجال، وبعدين الدليل: كام مستند من كام عدّى على التطبيق، وبعدين الفايدة. ولو التقرير معرفش يتأكد إن التطبيق مركّب، بيقول كده ومبيحكمش. وملاحظات التقرير ده شدّتها منخفضة عن قصد، فمتقراهاش كمخالفات. ابدأ بالمجال اللي فيه أكبر عدد مستندات برا النظام.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'افتح فواتير العملاء في {lat}Odoo{/lat} للشهر اللي فات، وضيف عمود «المستند المصدر» في القائمة. الفاتورة اللي الخانة دي فاضية فيها غالبًا اتعملت من غير أمر بيع. اعمل نفس الحاجة في فواتير الموردين. مثال توضيحي: لو من 50 فاتورة مورد فيه 30 من غير أمر شراء، يبقى عندك 30 فاتورة اتسجّلت من غير ما تتقارن بأمر شراء ولا باستلام. ربع ساعة، وهتعرف أنهي مجال تبدأ بيه.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-adoption|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير بيدّي درجة لاستخدام {lat}Odoo{/lat}؟', a: 'لأ. بيدّي كلمة مستوى لكل مجال: كامل، جزئي، محدود، مركّب وغير مستخدم، أو غير مركّب. ومع كل مستوى الدليل (كام مستند من كام عدّى على التطبيق) والفايدة اللي بتضيع.' },
    { q: 'إيه الفرق بين الاستخدام الكامل والجزئي؟', a: 'الكامل يعني 90% أو أكتر من المستندات عدّت على التطبيق، والجزئي من 40%. ده معيار عمل {lat}MFT{/lat} مكتوب في التقرير نفسه، مش رقم من {lat}Odoo{/lat}.' },
    { q: 'الملاحظات دي معناها إن فيه أخطاء محاسبية؟', a: 'لأ. الفجوة هنا فرصة مش غلطة، فشدّة ملاحظات التقرير منخفضة عن قصد ومبتتسعّرش. هي بتوريك فين الشغل لسه بيتعمل يدوي جنب النظام.' },
    { q: 'لو التطبيق مش مركّب أصلًا، التقرير بيعمل إيه؟', a: 'بيقول إنه غير مركّب. ولو معرفش يتأكد إذا كان مركّب ولا لأ، بيقول كده ومبيحكمش، بدل ما يفترض إن المجال مش مستخدم.' }
  ]
},
en: {
  slug: 'academy-odoo-adoption',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-29',
  title: 'The Odoo adoption report: are you using the system you paid for, or only part of it?',
  metaTitle: 'Odoo Adoption Report: Are You Using the Full System?',
  dek: 'You bought an integrated system, and you are running it like a day book.',
  description: 'SEG’s Odoo adoption report measures how much work really flows through Odoo, area by area: sales and purchase orders, bank statements, matching, manual entries.',
  keywords: [
    'Odoo adoption',
    'Odoo user adoption measurement',
    'ERP utilisation review',
    'vendor bills without purchase orders',
    'manual journal entries Odoo',
    'Odoo analytic distribution'
  ],
  about: ['Odoo', 'ERP adoption', 'Three-way match', 'Analytic accounting', 'Manual journal entries'],
  answer: 'The Odoo adoption report checks, for each business area, whether the app is installed and how much of the period’s actual work flows through it. The result is a level in words for each area, not a score: full, partial, limited, installed but unused, or not installed. Each gap comes with its evidence and the benefit being lost, and findings are deliberately rated low.',
  takeaways: [
    'The report gives each area a level in words (full, partial, limited, installed but unused, not installed), not a score.',
    'Full use means 90% or more of documents went through the app, partial means from 40%; this is an MFT working standard written into the report.',
    'A gap here is an opportunity, not an error, so its findings are rated low and not priced.',
    'Manual entries are measured against the same threshold used in the ledger and journal integrity report: 20% of posted entries.'
  ],
  body: [
    { p: 'You bought an integrated system, and you are running it like a day book.' },
    { p: 'It is a familiar story. The company implements Odoo and accounting goes live, but invoices are raised without sales orders, payments are keyed in by hand and the bank statement is reconciled in Excel. The system works, yet half its value sits idle. The Odoo adoption report in Standard Enterprise Governance (SEG), from MFT, is the second of three implementation review reports, and its question is: is the system fully used?' },
    { h2: 'What does the Odoo adoption report measure?' },
    { p: 'For each area, the report first asks the server whether the app is installed, then counts the actual work in the period. The main areas are these.' },
    { p: '1. Customer invoices without sales orders. The report counts posted customer invoices that came from a sales order against the total. The benefit it records: a sales order fixes price and quantity before the invoice and links delivery to invoicing. The question: has anything been delivered that nobody invoiced?' },
    { p: '2. Vendor bills without purchase orders. The same measure on purchases. Without a purchase order there is no [[blog/three-way-match-purchase-controls/|three-way match]] between what was ordered, received and billed. The question: am I paying on the strength of the supplier’s bill alone?' },
    { p: '3. Bank statements. Were any bank statement lines imported in the period, or was every payment keyed in by hand? The question: do bank differences show up every day, or only at the close? That is what makes [[blog/bank-reconciliation-controls/|bank reconciliation]] a control rather than a month-end chore.' },
    { p: '4. Matching. The share of customer and supplier lines reconciled in the period. The report itself notes that a recent line not yet due is open by nature. The question: are there paid invoices still showing as open because nobody matched them?' },
    { p: '5. Analytic distribution. The share of revenue and expense lines that carry an analytic distribution. This is what gives you the profitability of each branch, project or product line from the same books. The question: can I see each branch’s profit in Odoo, or only in a side spreadsheet?' },
    { p: '6. Manual entries. The share of posted entries written by hand in the general journal with no source document, after excluding inventory, exchange difference and opening entries. The threshold written into the report is 20%; above it, use is rated limited. The question: why did this entry not come from an invoice, a payment or a stock move?' },
    { p: 'It also measures Inventory, Manufacturing and Point of Sale: are they installed, and is there activity on them in the period?' },
    { h2: 'Why Odoo adoption matters' },
    { p: 'Every area that is not used turns into manual work beside the system: Excel for matching, a stock adjustment entry at period-end, a profitability report built by hand. That costs time, and it also costs control, because an entry that comes from an operational document carries its trail and its approver, while a manual entry carries only the name of the person who typed it. The same gap is what holds companies back when they try to put [[blog/erp-data-readiness-for-ai/|their ERP data to work for AI]].' },
    { quote: 'A gap here is an opportunity, not an accounting error.' },
    { h2: 'How to read the report' },
    { p: 'Read each area’s level first, then the evidence (how many documents out of how many went through the app), then the benefit. If the report could not confirm that an app is installed, it says so and makes no judgement. Findings in this report are deliberately rated low, so do not read them as breaches. Start with the area that has the most documents outside the system.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open customer invoices in Odoo for last month and add the Source Document column to the list. An invoice with that field empty was most likely raised without a sales order. Do the same for vendor bills. For illustration: if 30 out of 50 vendor bills have no purchase order, you have 30 bills recorded without being compared with an order or a receipt. Fifteen minutes, and you will know which area to start with.' },
    { p: 'This report is one of the 22 reports in SEG. It reads Odoo with read-only access, and every finding carries its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-adoption|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'Does the report give Odoo adoption a score?', a: 'No. It gives each area a level in words: full, partial, limited, installed but unused, or not installed. Each level comes with its evidence, how many documents out of how many went through the app, and the benefit being lost.' },
    { q: 'What is the difference between full and partial use?', a: 'Full means 90% or more of documents went through the app; partial means from 40%. These thresholds are an MFT working standard written into the report itself, not a figure from Odoo.' },
    { q: 'Do these findings mean there are accounting errors?', a: 'No. A gap here is an opportunity, not an error, so the report’s findings are deliberately rated low and are not priced. They show you where work is still done by hand beside the system.' },
    { q: 'What happens if an app is not installed at all?', a: 'The report says it is not installed. If it cannot confirm whether the app is installed, it says so and makes no judgement, rather than assuming the area is unused.' }
  ],
  imageHook: ['You bought an integrated ERP', 'And you run it like a day book']
} };
