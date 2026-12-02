// أكاديمية SEG 16: zakat. المصدر: catalog.py @649e283f، axes: zakat (مقصور على السعودية).
module.exports = { ar: {
  slug: 'academy-zakat',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-22',
  title: 'تقرير الزكاة: وعاء محسوب من دفاترك قبل ما تطابقه بالإقرار',
  metaTitle: 'تقرير الزكاة: احسب وعاء الزكاة من أودو',
  dek: 'وعاء الزكاة مش رقم بيتكتب في الإقرار، ده رقم لازم تقدر تطلّعه من دفاترك.',
  description: 'تقرير الزكاة للشركات السعودية بيحسب وعاء الزكاة من أرصدة أودو بالطريقة غير المباشرة، ويطابقه بالمُقرّ، ويرفع بنود الحسم والحد الأدنى للمراجعة.',
  keywords: [
    'حساب وعاء الزكاة',
    'وعاء الزكاة بالطريقة غير المباشرة',
    'إقرار الزكاة في السعودية',
    'حسومات وعاء الزكاة',
    'الزكاة في أودو'
  ],
  about: ['الزكاة', 'هيئة الزكاة والضريبة والجمارك', 'اللائحة التنفيذية لجباية الزكاة', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير الزكاة بيحسب وعاء الزكاة من أرصدة {lat}Odoo{/lat} بالطريقة غير المباشرة (مصادر التمويل ناقص الحسومات)، ويطابقه بوعاء الإقرار لو أدخلته، ويرفع البنود اللي بتحتاج مراجعة. وهو تقرير سعودي، بيظهر للشركات في السعودية بس.',
  takeaways: [
    'التقرير بيظهر للشركات السعودية بس، لأنه مربوط بلائحة جباية الزكاة.',
    'كل مدخل للوعاء بيتقرا من نوع الحساب في {lat}Odoo{/lat}، واللي ناقص بيتعلن ومايتخمّنش.',
    'فرق بين الوعاء المحسوب والمُقرّ أكبر من 1% بيطلع ملاحظة عالية تتفسّر بند ببند.',
    'التقرير بيرفع المؤشرات، والموقف النهائي بيتحدد مع الإقرار وتسوياته.'
  ],
  body: [
    { p: 'وعاء الزكاة مش رقم بيتكتب في الإقرار، ده رقم لازم تقدر تطلّعه من دفاترك.' },
    { p: 'في شركات كتير، وعاء الزكاة بيتحسب في ملف إكسل منفصل، والملف ده بيتبني كل سنة من الأول. والسؤال اللي محدّش بيسأله: الرقم ده يطلع من الدفاتر نفسها؟ تقرير «الزكاة (السعودية)» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيحسب الوعاء من أرصدة {lat}Odoo{/lat} مباشرة ويقارنه باللي في الإقرار. والتقرير مقفول على السعودية: بيظهر للشركات السعودية بس، لأنه مربوط بلائحة جباية الزكاة هناك، ومش بيظهر لشركة في مصر.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. الوعاء نفسه، ومدخلاته واحدة واحدة. التقرير بيحسب بالطريقة غير المباشرة: حقوق الملكية والالتزامات غير المتداولة كمصادر، ناقص صافي الأصول الثابتة والاستثمارات طويلة الأجل كحسومات. كل مدخل بيتقرا من نوع الحساب ويظهر لوحده. ولو مدخل أساسي (حقوق الملكية أو الأصول الثابتة) مش موجود، التقرير مابيحسبش بالتخمين. والمخصصات زي مكافأة نهاية الخدمة مالهاش نوع حساب مستقل في {lat}Odoo{/lat}، فبيعلن إنها ماتقرتش. السؤال: مدخلات وعائي متصنّفة صح في دليل الحسابات؟' },
    { p: '2. فرق مع الوعاء المُقرّ (شدّة عالية). لو أدخلت وعاء الإقرار يدويًا، التقرير بيقارنه بالمحسوب، ولو الفرق أكبر من 1% من الوعاء المُقرّ (الحد المكتوب في الفحص) بيطلع ملاحظة تتفسّر بند ببند. ولو ما أدخلتوش، بيقول إن المطابقة محتاجة رقم الإقرار. السؤال: أقدر أشرح الفرق بين رقمي ورقم الإقرار سطر سطر؟' },
    { p: '3. الوعاء أقل من صافي ربح الدفاتر (شدّة عالية). قاعدة الحد الأدنى بتقول إن الوعاء مايقلّش عن صافي الربح المعدَّل. التقرير بيقارن بصافي ربح الدفاتر ويقول إنه دفتري مش معدَّل، وبيطبّق الاختبار على سنة مالية كاملة بس. ولو حسابات حقوق الملكية اتحرّكت جوه الفترة، بيوقف الاختبار ويقول ليه. السؤال: قاعدة الحد الأدنى هتنطبق عليّ السنة دي؟' },
    { p: '4. استثمارات طويلة الأجل محسومة (شدّة متوسطة). حسمها من الوعاء مشروط بأحكام اللائحة، فالتقرير بيطلب توثيق الشروط. السؤال: عندي المستند اللي بيثبت إن الاستثمار ده مستوفي شروط الحسم؟' },
    { p: '5. أرصدة مدينة على أطراف ذات علاقة (شدّة عالية). أرصدة عملاء على الشركات الشقيقة في نفس قاعدة البيانات، وحسمها مش مقبول عادةً. السؤال: الأرصدة دي داخلة في حسبة الوعاء إزاي؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الوعاء اللي مابيتطابقش مع الدفاتر بيبقى نقطة ضعف في أي فحص. والحسم اللي من غير مستند، أو المخصص اللي اتشال من المصادر، بيصغّر الوعاء من غير ما حد ياخد باله. التقرير مش بيقدّم إقرارك ومش بيقرّر بداله: بيوريك فين الرقم محتاج سند.' },
    { quote: 'لو مش قادر تطلّع الوعاء من دفاترك، يبقى الإقرار مبني على ملف مش على سجلات.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها ومبلغها، وكل مدخل بمصدره. ابدأ بالعالي: فرق الإقرار، والحد الأدنى، والأطراف ذات العلاقة. واقرا ملاحظات النطاق كويس، لأنها بتقولك إيه اللي ماتحسبش وليه. وأي مؤشر هنا سؤال لمختص الزكاة، مش حكم نهائي.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { ul: [
      'افتح دليل الحسابات في {lat}Odoo{/lat} واتأكد إن القروض طويلة الأجل متصنّفة التزامات غير متداولة، والأصول الثابتة متصنّفة أصول ثابتة.',
      'دوّر على حسابات مكافأة نهاية الخدمة والإجازات وشوف هي متصنّفة إزاي.',
      'حط وعاء آخر إقرار جنب أرصدة نفس التاريخ من الميزان في إكسل، ووصّل كل سطر في الإقرار بحساب أو أكتر.'
    ] },
    { p: 'مثال توضيحي: لو الإقرار فيه بند حسم مالوش حساب مقابل واضح في الميزان، ده أول سؤال. نص ساعة وهتعرف وعاءك مبني على دفاترك ولا على ملف.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-zakat|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'يعني إيه الطريقة غير المباشرة لحساب وعاء الزكاة؟', a: 'هي إنك تبدأ من مصادر التمويل (حقوق الملكية والالتزامات غير المتداولة) وتطرح منها الحسومات (صافي الأصول الثابتة والاستثمارات طويلة الأجل). التقرير بيحسبها من أنواع الحسابات في {lat}Odoo{/lat}، وكل مدخل بيظهر لوحده.' },
    { q: 'التقرير ده بيظهر لشركة في مصر؟', a: 'لأ، تقرير الزكاة مقفول على السعودية لأنه مربوط بلائحة جباية الزكاة هناك. الشركات في مصر مابيظهرلهاش.' },
    { q: 'التقرير بيقدّم الإقرار بدالي؟', a: 'لأ. التقرير بيحسب الوعاء من دفاترك ويطابقه بالمُقرّ لو أدخلته، ويرفع البنود اللي محتاجة سند. الموقف النهائي بيتحدد مع الإقرار وتسوياته ومع مختص الزكاة.' },
    { q: 'ليه التقرير بيقول إن مكافأة نهاية الخدمة ماتقرتش؟', a: 'لأن المخصصات زي مكافأة نهاية الخدمة مالهاش نوع حساب مستقل في {lat}Odoo{/lat}. فبدل ما يخمّن، التقرير بيعلن إنها ماتقرتش عشان تراجعها بنفسك.' }
  ]
},
en: {
  slug: 'academy-zakat',
  topic: 'compliance',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-22',
  title: 'Zakat report: a zakat base calculated from your books before you reconcile it to the return',
  metaTitle: 'Zakat Base Calculation from Odoo: 5 Checks',
  dek: 'Your zakat base is not a figure you type into the return. It is a figure you should be able to derive from your books.',
  description: 'SEG’s zakat report for Saudi companies calculates the zakat base from Odoo balances by the indirect method, reconciles it to the return and flags deductions.',
  keywords: [
    'zakat base calculation',
    'zakat base indirect method',
    'zakat return reconciliation Saudi Arabia',
    'zakat deductions long-term investments',
    'zakat adjusted net profit minimum',
    'zakat Odoo'
  ],
  about: ['Zakat', 'Zakat, Tax and Customs Authority (ZATCA)', 'Implementing Regulations for Zakat Collection', 'Odoo', 'Standard Enterprise Governance (SEG)'],
  answer: 'The zakat report calculates the zakat base from Odoo balances using the indirect method (sources of funds less deductions), reconciles it to the base on the return if you enter it, and flags the items that need review. It is a Saudi report and appears only for companies in Saudi Arabia, because it is tied to the Kingdom’s zakat collection regulations.',
  takeaways: [
    'The report appears only for Saudi companies, because it is tied to the zakat collection regulations.',
    'Every input to the base is read from the account type in Odoo, and anything missing is declared, not estimated.',
    'A difference of more than 1% between the calculated and declared base is a high finding to be explained line by line.',
    'The report raises indicators; the final position is settled with the return and its adjustments.'
  ],
  body: [
    { p: 'Your zakat base is not a figure you type into the return. It is a figure you should be able to derive from your books.' },
    { p: 'In many companies the zakat base is calculated in a separate Excel file, rebuilt from scratch every year. The question nobody asks is whether that figure can be derived from the books themselves. The “Zakat (Saudi Arabia)” report in Standard Enterprise Governance (SEG), from MFT, calculates the base directly from Odoo balances and compares it with the figure on the return. The report is restricted to Saudi Arabia: it appears only for Saudi companies, because it is tied to the zakat collection regulations there, and it does not appear for a company in Egypt. Groups that also pay corporate income tax can see how the two interact in our article on [[blog/zakat-vs-corporate-income-tax-saudi/|zakat versus corporate income tax in Saudi Arabia]].' },
    { h2: 'What does the zakat report flag?' },
    { p: '1. The base itself, input by input. The report uses the indirect method: equity and non-current liabilities as sources, less net fixed assets and long-term investments as deductions. Each input is read from the account type and shown on its own line. If a core input (equity or fixed assets) is missing, the report does not calculate by guesswork. Provisions such as end-of-service benefits have no separate account type in Odoo, so the report declares that they were not read. The question: are the inputs to my base classified correctly in the chart of accounts?' },
    { p: '2. A difference from the declared base (high). If you enter the base from the return manually, the report compares it with the calculated figure, and if the difference exceeds 1% of the declared base (the threshold written into the check), it raises a finding to be explained line by line. If you have not entered it, the report states that the reconciliation needs the figure from the return. The question: can I explain the difference between my figure and the return, line by line?' },
    { p: '3. A base below book net profit (high). The minimum rule says the zakat base should not be lower than adjusted net profit. The report compares the base with book net profit and states that this is book profit, not adjusted profit, and it applies the test to a full financial year only. If equity accounts moved during the period, it stops the test and says why. The question: will the minimum rule apply to me this year?' },
    { p: '4. Long-term investments deducted (medium). Deducting them from the base is subject to conditions in the regulations, so the report asks for those conditions to be documented. The question: do I have the document that shows this investment meets the conditions for deduction?' },
    { p: '5. Receivables from related parties (high). Customer balances owed by sister companies in the same database, which are not usually accepted as a deduction. The question: how are these balances treated in the base calculation?' },
    { h2: 'Why does the zakat base calculation matter?' },
    { p: 'A base that does not reconcile to the books is a weak point in any review. A deduction without a supporting document, or a provision removed from sources, shrinks the base without anyone noticing. The report does not file your return and does not decide in your place: it shows you where a figure needs support. Assessments and penalties are where these gaps become costly, as our article on [[blog/saudi-zatca-penalties-audit-readiness/|ZATCA penalties and audit readiness]] explains.' },
    { quote: 'If you cannot derive the base from your books, the return rests on a spreadsheet, not on records.' },
    { h2: 'How to read the report' },
    { p: 'Each finding shows its severity and amount, and each input shows its source. Start with the high items: the difference from the return, the minimum rule and related parties. Read the scope notes carefully, because they tell you what was not calculated and why. Any indicator here is a question for your zakat specialist, not a final ruling.' },
    { h2: 'The practical step (do it today)' },
    { ul: [
      'Open the chart of accounts in Odoo and confirm that long-term loans are classified as non-current liabilities and fixed assets as fixed assets.',
      'Find the end-of-service and leave accounts and check how they are classified.',
      'Put the base from your last return next to the trial balance at the same date in Excel, and link every line of the return to one or more accounts.'
    ] },
    { p: 'For illustration: if the return contains a deduction with no clear matching account in the trial balance, that is your first question. Half an hour and you will know whether your base is built on your books or on a file.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-zakat|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'What is the indirect method for calculating the zakat base?', a: 'It starts from sources of funds (equity and non-current liabilities) and subtracts deductions (net fixed assets and long-term investments). The report derives each input from the account types in Odoo and shows it separately.' },
    { q: 'Does the zakat report appear for companies in Egypt?', a: 'No. It is restricted to Saudi Arabia because it is tied to the zakat collection regulations there, so companies in Egypt do not see it.' },
    { q: 'Does the report file the zakat return?', a: 'No. It calculates the base from your books, reconciles it to the declared base if you enter it, and flags items that need support. The final position is settled with the return, its adjustments and your zakat specialist.' },
    { q: 'Why does the report say end-of-service benefits were not read?', a: 'Provisions such as end-of-service benefits have no separate account type in Odoo. Rather than guess, the report declares that they were not read so you can review them yourself.' }
  ],
  imageHook: ['Your zakat base isn’t typed in', 'It comes out of your books']
}
};
