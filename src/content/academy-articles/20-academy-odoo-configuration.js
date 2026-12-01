// أكاديمية SEG 20: odoo_configuration. المصدر: catalog.py @649e283f، axes: odoo_configuration.
module.exports = { ar: {
  slug: 'academy-odoo-configuration',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-27',
  title: 'تقرير مراجعة إعدادات أودو: هل نظامك اتظبط صح من أول يوم تشغيل؟',
  metaTitle: 'مراجعة إعدادات {lat}Odoo{/lat} المحاسبية: 6 أخطاء بتتكرر',
  dek: 'أودو شغّال من سنين… بس مين راجع إعداداته؟',
  description: 'تقرير مراجعة إعدادات أودو بيقرا دليل الحسابات والضرائب واليوميات وقفل الفترات من بياناتك، ويطلّع الإعدادات اللي بتغيّر أرقامك من غير ما حد ياخد باله.',
  keywords: [
    'مراجعة إعدادات أودو',
    'أخطاء إعداد دليل الحسابات في أودو',
    'تاريخ قفل القيود في أودو',
    'قيد إقفال السنة في أودو',
    'إعداد الضرائب في أودو'
  ],
  about: ['{lat}Odoo{/lat}', 'دليل الحسابات', 'إعداد الضرائب', 'تواريخ القفل', 'مراجعة تنفيذ {lat}ERP{/lat}'],
  answer: 'تقرير مراجعة إعدادات أودو بيجاوب على سؤال واحد: النظام اتظبط صح؟ بيقرا دليل الحسابات والضرائب واليوميات وتقييم المخزون وإقفال السنة وتواريخ القفل من بيانات {lat}Odoo{/lat} نفسها، ويقول لقى إيه بدليله.',
  takeaways: [
    'حساب بيشيل أرصدة عملاء أو موردين ومش مسموح فيه بالمطابقة معناه إن أعمار الذمم كلها على الحساب ده مش مظبوطة.',
    'ضريبة نازلة على حساب إيراد أو مصروف معناها إن الضريبة المحصّلة ممكن تظهر كإيراد.',
    '{lat}Odoo{/lat} مش محتاج قيد يصفّر حسابات الإيرادات والمصروفات في نهاية السنة، والقيد ده لو اتعمل بيبوّظ أي مقارنة بتعدّي اليوم ده.',
    'التقرير بيقرا الإعداد أو أثره في القيود المرحّلة، ومبيستنتجش حاجة من رقم الإصدار.'
  ],
  body: [
    { p: 'أودو شغّال من سنين… بس مين راجع إعداداته؟' },
    { p: 'أغلب الشركات بتراجع أرقامها كل شهر، بس نادرًا ما حد بيراجع الإعداد اللي بيطلّع الأرقام دي. وإعداد غلط واحد في دليل الحسابات أو في ضريبة بيكرّر نفسه في كل قيد من يوم التشغيل. تقرير «مراجعة إعدادات أودو» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} أول تقرير من تلاتة لمراجعة التنفيذ، وسؤاله: النظام اتظبط صح؟ (التاني: مستخدم بالكامل؟ والتالت: مناسب لنشاطك؟)' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. حسابات بتشيل أرصدة عملاء أو موردين ومش مسموح فيها بالمطابقة (شدّة عالية). {lat}Odoo{/lat} بيفرض المطابقة على أي حساب نوعه «مدينون» أو «دائنون»، فالحالة دي غالبًا بتيجي من حساب عملاء أو موردين اتعمل بنوع تاني، زي أصول أو خصوم متداولة. ومن غير المطابقة، الفاتورة عمرها ما بتتربط بسدادها، فالأعمار والبنود المفتوحة بتفضل غلط لكل طرف على الحساب ده. السؤال: تقرير أعمار الديون عندي بيقول الحقيقة، ولا كل حاجة باينة مفتوحة؟' },
    { p: '2. ضريبة نازلة على حساب إيراد أو مصروف (شدّة متوسطة). لما سطر توزيع الضريبة يكون من غير حساب، المبلغ بينزل على حساب سطر الفاتورة نفسه، فالضريبة المحصّلة تظهر كإيراد. التقرير بيقرا الأثر ده في القيود المرحّلة. السؤال: رصيد الضريبة في الميزانية هو كل الضريبة فعلًا؟' },
    { p: '3. تكلفة مبيعات بقيود جرد يدوية (شدّة عالية). بيدوّر على إشارتين: مشتريات نازلة على حساب مصروف باسم مشتريات من غير ما تعدّي على المخزون، وقيود يدوية في آخر الشهر بتسجّل تكلفة المبيعات. وكل قيد بيتعرض بتاريخه وتاريخ إنشائه، لأن قيد اتعمل بعد الفترة بأسابيع بيغيّر نتيجتها. السؤال: المخزون عندي بيتقيّم مع كل حركة، ولا بقيد آخر الربع؟' },
    { p: '4. قيد إقفال سنة يدوي (شدّة عالية). {lat}Odoo{/lat} بيعرض نتيجة السنة في حساب أرباح السنة الحالية من غير ما حد يقفل حسابات الإيراد والمصروف، وتوزيعها على حقوق الملكية قيد على الحساب ده بس. أما القيد اليدوي اللي بيصفّر الإيرادات والمصروفات في آخر يوم، فبيخلّي كل مقارنة بتعدّي اليوم ده تطلع مشوّهة. السؤال: مين قرر يعمل قيد الإقفال ده، وعلى أي أساس؟' },
    { p: '5. الدفاتر مش مقفولة لحد آخر سنة مالية خلصت (شدّة متوسطة). الشركة بتعدّي الفحص بس لو فيه قفل على القيود واصل لنهاية آخر سنة مالية. قفل ضريبي بعد إقرار، أو قفل قديم من سنين، مبيمنعش قيد يدوي بتاريخ قديم. السؤال: أي حد عنده صلاحية يقدر يرحّل قيد في سنة اتقفلت؟ والقفل ده خطوة أساسية في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية]].' },
    { p: '6. شركة شقيقة أو حساب وسيط جوه العملاء (شدّة عالية). طرف من المجموعة متسجّل في حساب العملاء أو الموردين بيخلط العملاء الحقيقيين بأرصدة المجموعة. التقرير بيدوّر عليه بأسماء الشركات التانية وكلمات الوسيط، من سطور الحساب نفسه. السؤال: رصيد العملاء عندي كله عملاء فعلًا؟' },
    { p: 'وجنبهم فحوص تانية زي اليوميات بعملة أجنبية من غير عملة، والتعديلات المخصّصة اللي بتشتغل جوه الدورة المالية.' },
    { h2: 'ليه ده مهم' },
    { p: 'الإعداد الغلط مبيعملش غلطة مرة واحدة، بيعملها في كل عملية. ولأن القيود بتطلع متوازنة، محدش بيلاحظ. النتيجة: أعمار ديون مش حقيقية، وضريبة جوه الإيراد، وتكلفة مبيعات بتتحدد بقيد يدوي، ومقارنات سنوية مش بتقارن نفس الحاجة. وأغلب الإعدادات دي بتتحدد في أول أسابيع التنفيذ، وده سبب إننا بنعاملها كاختبارات قبول في [[blog/odoo-accounting-implementation-steps/|مراحل تنفيذ {lat}Odoo{/lat} المحاسبي]].' },
    { quote: 'القيد المتوازن مش معناه إن الإعداد اللي طلّعه صح.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بشدّتها والسجلات اللي اتقرت: أكواد الحسابات، أو أرقام القيود، أو أسماء الأطراف. ابدأ بالعالي، لأنه غالبًا بيأثر على كل الفترات مش على فترة واحدة. واعتبر كل مؤشر سؤال لاستشاري التنفيذ أو للمحاسب، مش حكم على حد.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'افتح دليل الحسابات في {lat}Odoo{/lat} من إعدادات المحاسبة، وابحث بالاسم عن أي حساب فيه «عملاء» أو «موردين» أو «أوراق قبض». شوف نوع كل واحد: لو مش «مدينون» أو «دائنون»، اتأكد إن خانة السماح بالمطابقة متعلّمة عليه. بعدين افتح شاشة تواريخ القفل ({lat}Lock Dates{/lat}) من قايمة المحاسبة، ومكانها بيختلف شوية حسب الإصدار، وشوف تاريخ القفل: واصل لنهاية آخر سنة خلصت ولا لأ؟ مثال توضيحي: لو السنة بتخلص 31 ديسمبر واحنا في نوفمبر، يبقى القفل المفروض على الأقل 31 ديسمبر من السنة اللي فاتت. عشرين دقيقة، وهتعرف لو فيه بابين مفتوحين.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-configuration|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'ليه أراجع إعدادات {lat}Odoo{/lat} لو الأرقام بتطلع متوازنة؟', a: 'لأن الإعداد الغلط بيطلّع قيود متوازنة برضه. ضريبة نازلة على حساب إيراد أو حساب عملاء من غير مطابقة مش هيبوّظوا الميزان، بس هيبوّظوا أعمار الديون ورصيد الضريبة في كل فترة.' },
    { q: 'هل لازم أعمل قيد إقفال في نهاية السنة على {lat}Odoo{/lat}؟', a: 'مش محتاج قيد يصفّر حسابات الإيرادات والمصروفات، لأن {lat}Odoo{/lat} بيعرض نتيجة السنة في حساب أرباح السنة الحالية. التوزيع على حقوق الملكية قيد على الحساب ده بس، والقيد اللي بيصفّر الإيراد والمصروف هو اللي التقرير بيطلّعه.' },
    { q: 'تاريخ القفل المفروض يكون فين؟', a: 'التقرير بيعتبر الشركة سليمة لو فيه قفل على القيود واصل لنهاية آخر سنة مالية خلصت. قفل ضريبي بعد إقرار، أو قفل قديم من سنين، مبيكفيش لأنه مبيمنعش قيد يدوي بتاريخ قديم.' },
    { q: 'التقرير بيعتمد على رقم إصدار {lat}Odoo{/lat}؟', a: 'لأ. هو بيقرا الإعداد نفسه أو أثره في القيود المرحّلة، ومبيستنتجش حاجة من رقم الإصدار. وزي كل تقارير {lat}SEG{/lat}، بيقرا بصلاحية قراءة بس.' }
  ]
},
en: {
  slug: 'academy-odoo-configuration',
  topic: 'odoo',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-27',
  title: 'The Odoo configuration review report: was your system set up correctly from go-live?',
  metaTitle: 'Odoo Configuration Review: 6 Accounting Setup Errors',
  dek: 'Odoo has been running for years. Has anyone reviewed how it was configured?',
  description: 'SEG’s Odoo configuration review reads the chart of accounts, taxes, journals and lock dates from your data and flags settings that quietly change your figures.',
  keywords: [
    'Odoo configuration review',
    'Odoo chart of accounts setup errors',
    'Odoo lock date year end',
    'Odoo year-end closing entry',
    'Odoo tax configuration audit'
  ],
  about: ['Odoo', 'Chart of accounts', 'Tax configuration', 'Lock dates', 'ERP implementation review'],
  answer: 'The Odoo configuration review report answers one question: was the system set up correctly? It reads the chart of accounts, taxes, journals, inventory valuation, year-end closing and lock dates from your Odoo data itself, and reports what it found with evidence. It reads either the setting or its effect on posted entries, and draws no conclusion from the version number.',
  takeaways: [
    'An account holding customer or supplier balances that does not allow reconciliation means every ageing on that account is wrong.',
    'A tax posting to a revenue or expense account means tax collected can show up as revenue.',
    'Odoo does not need an entry that zeroes revenue and expense accounts at year-end, and such an entry distorts every comparison across that date.',
    'The report reads the setting, or its effect on posted entries, and infers nothing from the version number.'
  ],
  body: [
    { p: 'Odoo has been running for years. Has anyone reviewed how it was configured?' },
    { p: 'Most companies review their figures every month, but few review the configuration that produces them. One wrong setting in the chart of accounts or in a tax repeats itself in every entry from go-live onwards. The Odoo configuration review report in Standard Enterprise Governance (SEG), from MFT, is the first of three implementation review reports, and its question is: was the system set up correctly? (The second asks whether it is fully used, the third whether it fits your business.)' },
    { h2: 'What does the Odoo configuration review report flag?' },
    { p: '1. Accounts holding customer or supplier balances that do not allow reconciliation (high). Odoo enforces reconciliation on any account of type Receivable or Payable, so this usually comes from a customer or supplier account created with another type, such as current assets or current liabilities. Without reconciliation, an invoice is never linked to its payment, so ageing and open items stay wrong for every partner on that account. The question: does my aged receivables report tell the truth, or does everything look open?' },
    { p: '2. Tax posting to a revenue or expense account (medium). When a tax distribution line has no account, the amount posts to the account of the invoice line itself, so tax collected shows up as revenue. The report reads that effect in posted entries. The question: is the tax balance on the balance sheet really all of the tax?' },
    { p: '3. Cost of sales booked through manual stock entries (high). The report looks for two signals: purchases posted to an expense account named purchases without passing through inventory, and manual month-end entries recording cost of sales. Each entry is shown with its accounting date and its creation date, because an entry made weeks after the period changes that period’s result. The question: is my inventory valued with every move, or by an entry at the end of the quarter?' },
    { p: '4. A manual year-end closing entry (high). Odoo shows the year’s result in the current year earnings account without anyone closing the revenue and expense accounts, and allocating it to equity is an entry on that account alone. A manual entry that zeroes revenue and expenses on the last day distorts every comparison that crosses that date. The question: who decided to post this closing entry, and on what basis?' },
    { p: '5. Books not locked up to the end of the last completed fiscal year (medium). The company passes the check only if there is a lock on journal entries reaching the end of the last completed fiscal year. A tax lock after a return, or an old lock from years ago, does not stop a back-dated manual entry. Locking the year is a core step in any [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]]. The question: can anyone with access post an entry into a year that is already closed?' },
    { p: '6. A sister company or clearing account inside receivables (high). A group entity recorded in the receivables or payables account mixes real customers with group balances. The report looks for it by the names of the other companies and by clearing-account keywords, in the account lines themselves. The question: is every balance in my receivables really a customer?' },
    { p: 'Alongside these sit further checks, such as foreign-currency journals with no currency set and customisations that run inside the accounting cycle.' },
    { h2: 'Why an Odoo configuration review matters' },
    { p: 'A wrong setting does not make one mistake. It makes the same mistake in every transaction, and because the entries still balance, nobody notices. The result: ageing that is not real, tax inside revenue, cost of sales set by a manual entry and year-on-year comparisons that do not compare like with like. Most of these settings are decided in the first weeks of a project, which is why the [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]] treat them as acceptance tests.' },
    { quote: 'A balanced entry does not mean the configuration that produced it is right.' },
    { h2: 'How to read the report' },
    { p: 'Each finding comes with its severity and the records read: account codes, entry numbers or partner names. Start with high, because it usually affects every period, not just one. Treat each flag as a question for your implementation partner or your accountant, not a judgement on anyone.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the chart of accounts in Odoo from the Accounting configuration menu and search by name for any account containing customers, suppliers or notes receivable. Check each one’s type: if it is not Receivable or Payable, make sure Allow Reconciliation is ticked. Then open the Lock Dates screen from the Accounting menu (its exact place varies a little by version) and check the lock date: does it reach the end of the last completed year? For illustration: if your year ends on 31 December and it is now November, the lock should be at least 31 December of the previous year. Twenty minutes, and you will know whether two doors are open. Who holds the right to change those dates is a question of [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
    { p: 'This report is one of the 22 reports in SEG. It reads Odoo with read-only access, and every finding carries its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-odoo-configuration|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'Why review the Odoo configuration if the figures balance?', a: 'Because a wrong setting still produces balanced entries. A tax posting to revenue, or a customer account with no reconciliation, will not break the trial balance, but it will distort ageing and the tax balance in every period.' },
    { q: 'Do I need a year-end closing entry in Odoo?', a: 'You do not need an entry that zeroes revenue and expense accounts, because Odoo shows the year’s result in the current year earnings account. Allocating that result to equity is an entry on that account only; the entry that zeroes revenue and expenses is the one the report flags.' },
    { q: 'Where should the Odoo lock date be?', a: 'The report treats the company as compliant when a lock on journal entries reaches the end of the last completed fiscal year. A tax lock after a return, or an old lock from years ago, is not enough, because it does not stop a back-dated manual entry.' },
    { q: 'Does the report depend on my Odoo version?', a: 'No. It reads the setting itself, or its effect on posted entries, and infers nothing from the version number. Like every SEG report, it works with read-only access.' }
  ],
  imageHook: ['Odoo has run for years', 'Who has reviewed its configuration?']
} };
