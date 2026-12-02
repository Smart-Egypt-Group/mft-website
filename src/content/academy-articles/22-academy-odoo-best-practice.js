// أكاديمية SEG 22: odoo_best_practice. المصدر: catalog.py @649e283f، axes: odoo_best_practice.
module.exports = { ar: {
  slug: 'academy-odoo-best-practice',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-30',
  title: 'تقرير أفضل الممارسات حسب النشاط: هل أودو متفصّل على شغلك؟',
  metaTitle: 'أفضل ممارسات {lat}Odoo{/lat} حسب النشاط: تجارة وتصنيع وخدمات',
  dek: 'الإعداد اللي ينفع شركة تجارة ممكن يبوّظ حسابات مصنع.',
  description: 'تقرير أفضل الممارسات حسب النشاط بيطبّق على أودو قواعد مختلفة للتجارة والتجزئة والتصنيع والخدمات: تقييم مخزون آلي، مطابقة ثلاثية، أوامر عمل، وتكلفة المشروعات.',
  keywords: [
    'أفضل ممارسات أودو',
    'إعداد أودو لشركة تجارة',
    'إعداد أودو للمصانع',
    'تكاليف الشحن والجمارك في أودو',
    'تكلفة المشروعات في أودو'
  ],
  about: ['{lat}Odoo{/lat}', 'تصنيف {lat}ISIC{/lat}', 'تقييم المخزون الآلي', 'المطابقة الثلاثية', 'تكلفة المشروعات'],
  answer: 'تقرير أفضل الممارسات حسب النشاط بيجاوب على سؤال: {lat}Odoo{/lat} مناسب لنشاطك؟ بيطبّق قواعد عائلة النشاط اللي شركتك متصنّفة عليها في المنصة (تجارة، تجزئة، تصنيع، خدمات)، وكل قاعدة بتقول اتطبّقت ولا لأ وإزاي اتحقق منها.',
  takeaways: [
    'النشاط مش بيتخمّن من الدفاتر: بيتاخد من تصنيف {lat}ISIC{/lat} المسجّل للشركة في المنصة.',
    'لو النشاط مش متصنّف أو برا القواعد المكتوبة، التقرير بيقول كده ومبيطبّقش ولا قاعدة.',
    'كل قاعدة بتطلع «مطبّق» أو «غير مطبّق» ومعاها طريقة التحقق من البيانات.',
    'القاعدة اللي مش مطبّقة فرصة مش غلطة محاسبية، فشدّتها منخفضة عن قصد.'
  ],
  body: [
    { p: 'الإعداد اللي ينفع شركة تجارة ممكن يبوّظ حسابات مصنع.' },
    { p: 'مفيش «إعداد صح» واحد لكل الشركات. شركة توزيع محتاجة تحمّل الشحن والجمارك على تكلفة الصنف، والمصنع محتاج قائمة مواد وأوامر عمل، وشركة الخدمات محتاجة تعرف ساعات الفريق راحت على أنهي مشروع. تقرير «أفضل الممارسات حسب النشاط» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} هو التالت من تلاتة لمراجعة التنفيذ، وسؤاله: النظام مناسب لنشاطك؟' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. النشاط نفسه الأول. التقرير بياخد تصنيف {lat}ISIC{/lat} اللي شركتك متسجّلة بيه في المنصة، ويحدد العيلة: تجارة، أو تجزئة ونقاط بيع، أو تصنيع، أو خدمات ومشروعات. ولو التصنيف مش موجود أو برا القواعد المكتوبة النهاردة، بيطلع سطر واحد يقول كده، ومبيخمّنش النشاط من الأرقام. السؤال: تصنيف نشاطنا في الإعدادات صح أصلًا؟' },
    { p: '2. تقييم المخزون الآلي (تجارة وتجزئة وتصنيع). بيعدّ سجلات تقييم المخزون اللي النظام عملها آليًا في الفترة. لو مفيش، يبقى المخزون وتكلفة المبيعات بيتحسبوا برا النظام أو بقيد جرد يدوي. السؤال: تكلفة المبيعات عندي بتتسجّل مع كل حركة مخزون، ولا آخر الشهر؟ والفرق بين طرق التقييم نفسها مشروح في [[blog/odoo-inventory-valuation-fifo-avco/|اختيار طريقة تقييم المخزون في {lat}Odoo{/lat}]].' },
    { p: '3. المطابقة الثلاثية (تجارة وتجزئة). نسبة فواتير الموردين المرتبطة بسطر أمر شراء، والحد المكتوب 90%، وده معيار عمل {lat}MFT{/lat}. السؤال: فواتير الموردين عندي بتتقارن باللي اتطلب واتستلم؟' },
    { p: '4. تكاليف الشحن والجمارك (تجارة). هل خاصية تكاليف الشحن ({lat}Landed Costs{/lat}) مفعّلة، وكام تكلفة شحن اتعتمدت في الفترة. ولو مفعّلة ومفيش ولا واحدة، التقرير مبيحكمش، لأنه مبيعرفش إذا كانت مشتريات الفترة كان عليها شحن أصلًا. السؤال: الشحن والجمارك عندي بيدخلوا تكلفة الصنف، ولا بيفضلوا مصروف؟' },
    { p: '5. ممارسات التصنيع. تلات قواعد: فيه قوائم مواد نشطة؟ أوامر الإنتاج المنتهية ليها أوامر عمل؟ وفيه حساب باسم إنتاج تحت التشغيل؟ (القاعدة دي بتدوّر بالاسم مش بالإعداد، والتقرير بيكتب ده). السؤال: تكلفة التشغيل بتتحمّل على المنتج، ولا بتروح مصروف عام؟' },
    { p: '6. قفل نقطة البيع يوميًا (تجزئة) وتكلفة المشروعات (خدمات). في التجزئة بيدوّر على جلسات فضلت مفتوحة أكتر من 24 ساعة. وفي الخدمات بيشوف سجلات الوقت على المشروعات، ونسبة سطور الإيراد والمصروف اللي عليها توزيع تحليلي، والحد المكتوب 50%. السؤال: أقدر أطابق صندوق كل يوم؟ وأعرف ربحية كل مشروع؟' },
    { h2: 'ليه ده مهم' },
    { p: 'لما {lat}Odoo{/lat} يتظبط بإعداد عام مش متفصّل على النشاط، الأرقام بتطلع صحيحة محاسبيًا بس مش مفيدة إداريًا: تكلفة صنف من غير شحنه، أو منتج من غير تكلفة تشغيله، أو مشروع مش معروف كسب ولا خسر. والتقرير هنا مبيقولش إن فيه غلطة، بيقول إن فيه معلومة النظام يقدر يدّيهالك ومش بيدّيهالك. وأحسن وقت تتفصّل فيه الإعدادات دي على النشاط هو التنفيذ نفسه، زي ما شرحنا في [[blog/odoo-accounting-implementation-steps/|مراحل تنفيذ {lat}Odoo{/lat} المحاسبي]].' },
    { quote: 'تصنيف النشاط بيتدخل في المنصة، مش بيتقرا من أودو.' },
    { h2: 'إزاي تقراه' },
    { p: 'أول سطر بيقولك النشاط اللي اتطبّقت قواعده. بعده كل قاعدة: «مطبّق» أو «غير مطبّق»، ومعاها طريقة التحقق والسجلات لما يكون فيه، زي أسماء جلسات نقطة البيع. ولو قاعدة معرفش يحكم عليها، بيقول «تعذّر الحكم» والسبب. ابدأ بالقواعد اللي مش مطبّقة في المجال اللي فيه أكبر حجم شغل عندك.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'حدد عيلة نشاطك الأول. لو تجارة: افتح آخر 10 فواتير موردين في {lat}Odoo{/lat} وشوف كام واحدة مربوطة بأمر شراء. لو تصنيع: افتح آخر 5 أوامر إنتاج منتهية وشوف فيها أوامر عمل ولا لأ. لو خدمات: افتح سجلات الوقت للشهر اللي فات وشوف هل متسجّلة على مشروعات. مثال توضيحي: لو 7 من 10 فواتير مربوطة بأمر شراء، يبقى عندك 3 فواتير محتاجة سؤال. عشرين دقيقة كفاية.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-best-practice|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'التقرير بيعرف نشاط شركتي إزاي؟', a: 'من تصنيف {lat}ISIC{/lat} المسجّل للشركة في المنصة، مش من الدفاتر. ولو التصنيف مش موجود أو برا القواعد المكتوبة، التقرير بيطلّع سطر واحد يقول كده ومبيطبّقش ولا قاعدة.' },
    { q: 'إيه القواعد اللي بتتطبّق على شركة تجارة؟', a: 'تقييم المخزون الآلي، والمطابقة الثلاثية بحد 90% من فواتير الموردين مربوطة بأمر شراء (معيار عمل {lat}MFT{/lat})، وتحميل تكاليف الشحن والجمارك على تكلفة الصنف. وكل قاعدة بتطلع «مطبّق» أو «غير مطبّق» ومعاها طريقة التحقق.' },
    { q: 'القاعدة اللي مش مطبّقة معناها غلطة محاسبية؟', a: 'لأ. معناها إن فيه معلومة النظام يقدر يدّيهالك ومش بيدّيهالك، فشدّتها منخفضة عن قصد. ولو قاعدة معرفش يحكم عليها، بيقول «تعذّر الحكم» والسبب.' }
  ]
},
en: {
  slug: 'academy-odoo-best-practice',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-30',
  title: 'The industry best practice report: is Odoo set up for the way your business works?',
  metaTitle: 'Odoo Best Practices by Industry: Trading to Services',
  dek: 'A setup that suits a trading company can wreck a factory’s accounts.',
  description: 'SEG’s industry best practice report applies Odoo rules for trading, retail, manufacturing and services: automated valuation, three-way match, work orders.',
  keywords: [
    'Odoo best practices',
    'Odoo setup for trading companies',
    'Odoo manufacturing best practices',
    'Odoo landed costs',
    'Odoo project costing services'
  ],
  about: ['Odoo', 'ISIC classification', 'Automated inventory valuation', 'Three-way match', 'Project costing'],
  answer: 'The industry best practice report answers one question: does Odoo fit your business? It applies the rules for the industry family your company is classified under on the platform (trading, retail, manufacturing or services), and each rule states whether it is applied and how that was verified from the data. If the industry is not classified, the report says so and applies no rules.',
  takeaways: [
    'The industry is not guessed from the books: it is taken from the ISIC classification recorded for the company on the platform.',
    'If the industry is not classified, or falls outside the written rules, the report says so and applies no rule.',
    'Each rule comes out as applied or not applied, with the way it was verified from the data.',
    'A rule not applied is an opportunity, not an accounting error, so its severity is deliberately low.'
  ],
  body: [
    { p: 'A setup that suits a trading company can wreck a factory’s accounts.' },
    { p: 'There is no single “correct setup” for every company. A distributor needs freight and customs loaded onto item cost, a factory needs bills of materials and work orders, and a services firm needs to know which project the team’s hours went to. The industry best practice report in Standard Enterprise Governance (SEG), from MFT, is the third of three implementation review reports, and its question is: does the system fit your business?' },
    { h2: 'What does the industry best practice report check?' },
    { p: '1. The industry itself, first. The report takes the ISIC classification your company is registered under on the platform and sets the family: trading, retail and point of sale, manufacturing, or services and projects. If the classification is missing or falls outside the rules written today, a single line says so, and the report does not guess the industry from the figures. The question: is our industry classification in the settings right in the first place?' },
    { p: '2. Automated inventory valuation (trading, retail, manufacturing). The report counts the stock valuation records the system created automatically in the period. If there are none, inventory and cost of sales are being calculated outside the system or by a manual stock entry. The question: is my cost of sales recorded with every stock move, or at the end of the month? How the valuation methods themselves differ is covered in [[blog/odoo-inventory-valuation-fifo-avco/|FIFO and AVCO inventory valuation in Odoo]].' },
    { p: '3. Three-way match (trading, retail). The share of vendor bills linked to a purchase order line, against a written threshold of 90%, which is an MFT working standard. The question: are my vendor bills compared with what was ordered and received? The control behind it is explained in [[blog/three-way-match-purchase-controls/|three-way match purchase controls]].' },
    { p: '4. Freight and customs costs (trading). Whether landed costs are enabled, and how many landed costs were validated in the period. If the feature is enabled but there are none, the report makes no judgement, because it cannot tell whether the period’s purchases carried any freight at all. The question: do freight and customs go into item cost, or do they stay an expense?' },
    { p: '5. Manufacturing practices. Three rules: are there active bills of materials? Do completed manufacturing orders have work orders? Is there an account named work in progress? (That last rule searches by name, not by configuration, and the report says so.) The question: is the cost of conversion charged to the product, or does it go to general overheads?' },
    { p: '6. Daily point of sale close (retail) and project costing (services). In retail, the report looks for sessions left open for more than 24 hours. In services, it looks at timesheets on projects and at the share of revenue and expense lines carrying an analytic distribution, against a written threshold of 50%. The question: can I reconcile each till every day, and do I know the profitability of each project?' },
    { h2: 'Why industry-specific Odoo setup matters' },
    { p: 'When Odoo is set up with a generic configuration that does not fit the business, the figures come out correct for accounting purposes but useless for management: item cost without its freight, a product without its conversion cost, a project nobody knows made or lost money. The report is not saying there is an error. It is saying there is information the system could give you and is not giving you. The best time to fit these settings to the business is during the implementation itself, as the [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]] set out.' },
    { quote: 'The industry classification is entered on the platform. It is not read from Odoo.' },
    { h2: 'How to read the report' },
    { p: 'The first line tells you which industry’s rules were applied. After it comes each rule: applied or not applied, with the way it was verified and, where relevant, the records, such as point of sale session names. If the report cannot judge a rule, it says “could not be determined” and gives the reason. Start with the rules not applied in the area where you have the most volume.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Identify your industry family first. If you trade: open the last 10 vendor bills in Odoo and count how many are linked to a purchase order. If you manufacture: open the last 5 completed manufacturing orders and check whether they have work orders. If you sell services: open last month’s timesheets and check whether they are recorded against projects. For illustration: if 7 out of 10 bills are linked to a purchase order, you have 3 bills that need a question. Twenty minutes is enough.' },
    { p: 'This report is one of the 22 reports in SEG. It reads Odoo with read-only access, and every finding carries its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-best-practice|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'How does the report know my company’s industry?', a: 'From the ISIC classification recorded for your company on the platform, not from the books. If the classification is missing or falls outside the written rules, the report shows a single line saying so and applies no rule.' },
    { q: 'Which rules apply to a trading company?', a: 'Automated inventory valuation, three-way match with a threshold of 90% of vendor bills linked to a purchase order (an MFT working standard), and loading freight and customs onto item cost. Each rule comes out as applied or not applied, with the way it was verified.' },
    { q: 'Does a rule not applied mean an accounting error?', a: 'No. It means there is information the system could give you and is not giving you, so its severity is deliberately low. If the report cannot judge a rule, it says “could not be determined” and gives the reason.' }
  ],
  imageHook: ['A setup that suits a trader', 'Can wreck a factory’s accounts']
} };
