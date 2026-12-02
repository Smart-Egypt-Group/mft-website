// أكاديمية SEG 15: accounting_treatment_and_assets. المصدر: catalog.py @649e283f، axes: accounting_treatment, fixed_assets.
module.exports = { ar: {
  slug: 'academy-accounting-treatment-fixed-assets',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-20',
  title: 'تقرير المعالجة المحاسبية والأصول الثابتة: 6 أسئلة قبل ما تعتمد الأرقام',
  metaTitle: 'المعالجة المحاسبية والأصول الثابتة في أودو',
  dek: 'الرقم ممكن يكون متسجّل صح… في المكان الغلط.',
  description: 'تقرير المعالجة المحاسبية والأصول الثابتة بيقرا أودو: أرصدة في الاتجاه العكسي، حسابات معلّقة بتكبر، مصروف مقدّم ما اتحمّلش، إهلاك غايب، ومصروف اترسمل.',
  keywords: [
    'المعالجة المحاسبية للأصول الثابتة',
    'إهلاك الأصول الثابتة في أودو',
    'رسملة المصروفات',
    'المصروفات المدفوعة مقدمًا',
    'الحسابات المعلقة',
    'أرصدة عكسية في ميزان المراجعة'
  ],
  about: ['الأصول الثابتة', 'الإهلاك', 'رسملة المصروفات', 'ميزان المراجعة', '{lat}Odoo{/lat}'],
  answer: 'تقرير المعالجة المحاسبية والأصول الثابتة بيجمع محورين: طبيعة أرصدة الحسابات وطريقة تحميلها، وحسابات الأصول الثابتة وإهلاكها في {lat}Odoo{/lat}. وبيطلّعلك المؤشرات اللي بتأثر على ربح الفترة وقيمة الأصول، كل واحدة بدليلها.',
  takeaways: [
    'حساب أصل برصيد دائن أو مصروف برصيد دائن ملاحظة عالية، والتقرير بيستبعد حسابات المقابلة وحسابات المقاصة البنكية ويقول كده.',
    'حساب معلّق رصيده بيزيد في نهاية كل شهر من آخر 3 شهور معناه بنود بتتركن ومش بتتصفّى.',
    'أصول قابلة للإهلاك من غير إهلاك في الفترة ولا في الـ12 شهر اللي قبلها ملاحظة عالية، والأراضي مستبعدة.',
    'سطر فاتورة مورد صنفه خدمة واترحّل على حساب أصل ثابت سؤال رسملة، شدّته عالية لما المبلغ يوصل للأهمية النسبية.'
  ],
  body: [
    { p: 'الرقم ممكن يكون متسجّل صح… في المكان الغلط.' },
    { p: 'الميزان المتوازن مش معناه إن المعالجة سليمة. مصروف اترحّل على أصل بيرفع الربح، وإهلاك ما اتحمّلش بيرفعه كمان، وحساب معلّق بيكبر بيخبّي بنود محدّش صفّاها. تقرير «المعالجة المحاسبية والأصول الثابتة» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيجمع محورين في تقرير واحد: طبيعة أرصدة الحسابات، والأصول الثابتة وإهلاكها.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. أرصدة في الاتجاه العكسي (شدّة عالية). أصل برصيد دائن، التزام برصيد مدين، إيراد مبيعات برصيد مدين، أو مصروف برصيد دائن في الفترة. التقرير بيستبعد حسابات المقابلة زي مجمّع الإهلاك والمخصصات والمردودات، وحسابات المقاصة البنكية، ويقول كده في الملاحظة. السؤال: كل رصيد عكسي عندي ليه تفسير بمستند؟' },
    { p: '2. حساب معلّق أو وسيط بيكبر (شدّة متوسطة). حساب اسمه بيقول إنه معلّق أو وسيط، ورصيده زاد في نهاية كل شهر من آخر 3 شهور على نفس الجانب. ده مش فرق توقيت، دي بنود بتتركن ومش بتروح لحساباتها. السؤال: أقدر أحلّل الرصيد ده بند بند بتاريخه؟' },
    { p: '3. مصروف مدفوع مقدمًا ما اتحمّلش (شدّة متوسطة). حساب مصروفات مقدّمة عليه رصيد، ومفيش عليه ولا قيد دائن في آخر 3 شهور. يعني إيجار أو تأمين اتدفع مقدّم ومحدّش حمّل منه حاجة على المصروف. السؤال: العقد ده بيغطي أنهي مدة، واتحمّل منه قد إيه؟' },
    { p: '4. أصول من غير إهلاك (شدّة عالية). أصول قابلة للإهلاك عليها رصيد، ومفيش إهلاك في الفترة ولا في الـ12 شهر اللي بتنتهي في آخرها. الأراضي مستبعدة لأنها مابتتهلكش، ولو العميل بيرحّل الإهلاك ربع سنوي أو سنوي التقرير بيشوف ده ومابيعدّوش ملاحظة. السؤال: الإهلاك اتحمّل فعلًا، ولا اتحمّل على حساب اسمه مايدلّش عليه؟' },
    { p: '5. مصروف اترسمل (شدّة عالية لما المبلغ يوصل للأهمية النسبية). سطور فواتير موردين اترحّلت على حساب أصل ثابت وصنفها «خدمة». المصروف المرسمَل بيرفع ربح الفترة وقيمة الأصول مع بعض. السؤال: الخدمة دي بتضيف منفعة لأكتر من سنة فعلًا؟' },
    { p: '6. إضافات أصول من غير فاتورة مورد (شدّة متوسطة). قيود زوّدت تكلفة أصل ثابت في الفترة ومش جاية من فاتورة مورد. التقرير بيستبعد النقل بين حسابات الأصول، وعكس قيد سابق، والقيد الافتتاحي، وقيود حركة المخزون. السؤال: مين اعتمد رسملة الإضافة دي، وفين المستند اللي بيثبت تكلفتها؟' },
    { h2: 'ليه ده مهم' },
    { p: 'كل ملاحظة من دول ليها أثر مباشر على قائمة الدخل أو الميزانية. مصروف مرسمَل وإهلاك غايب بيكبّروا الربح والأصول. ومصروف مقدّم ما اتحمّلش بيأجّل مصروف لفترة جاية. والحساب المعلّق اللي بيكبر بيأجّل السؤال لحد ما يبقى أكبر من إنه يتحلّ في يوم.' },
    { quote: 'المعالجة المحاسبية مش إن القيد يتسجّل، المعالجة إن القيد يتسجّل في مكانه.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها ودليلها: أسماء الحسابات بأرصدتها، أو أرقام القيود والفواتير. ابدأ بالعالي. وخد بالك إن التقرير بيقرا حسابات الأصول والإهلاك في الأستاذ، وبيعلن حدود قراءته لسجل الأصول في كل تقرير. وأي مؤشر هنا سؤال يستاهل مراجعة، مش حكم.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { p: 'افتح ميزان المراجعة في {lat}Odoo{/lat} لآخر يوم في الشهر. أولًا: عدّي على حسابات الأصول الثابتة وشوف مصروف الإهلاك اتحرّك الشهر ده ولا لأ. ثانيًا: افتح أستاذ حسابات الأصول وفلتر على فواتير الموردين، واقرا وصف كل سطر: لو لقيت «صيانة» أو «خدمة» اسأل ليه اترسملت. ثالثًا: قارن رصيد كل حساب معلّق ومصروف مقدّم بآخر 3 شهور. مثال توضيحي: حساب وسيط كان 1,000 ثم 2,000 ثم 3,500، ده مش صدفة. نص ساعة وهتعرف أرقامك متسجّلة في مكانها ولا لأ.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-accounting-treatment-fixed-assets|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'الميزان متوازن، يبقى المعالجة سليمة؟', a: 'لأ. الميزان المتوازن معناه إن المدين بيساوي الدائن، مش إن كل رقم في حسابه الصح. مصروف اترحّل على أصل، أو إهلاك ما اتحمّلش، بيسيبوا الميزان متوازن والربح أعلى من الحقيقة.' },
    { q: 'إمتى المصروف يترسمل على الأصل؟', a: 'لما يضيف منفعة لأكتر من سنة. الصيانة العادية والخدمات المتكررة مصروف فترة. عشان كده التقرير بيرفع أي سطر فاتورة مورد صنفه «خدمة» اترحّل على حساب أصل ثابت كسؤال رسملة.' },
    { q: 'التقرير بيعدّ الأراضي أصول من غير إهلاك؟', a: 'لأ، الأراضي مستبعدة لأنها مابتتهلكش. ولو الإهلاك بيترحّل ربع سنوي أو سنوي، التقرير بيبص على الـ12 شهر كلها ومابيعدّوش ملاحظة.' },
    { q: 'الحساب المعلّق بيبقى مشكلة إمتى؟', a: 'لما رصيده يزيد في نهاية كل شهر من آخر 3 شهور على نفس الجانب. ده مش فرق توقيت، دي بنود بتتركن ومش بتروح لحساباتها.' }
  ]
},
en: {
  slug: 'academy-accounting-treatment-fixed-assets',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-20',
  title: 'Accounting treatment and fixed assets report: 6 questions before you sign off the numbers',
  metaTitle: 'Fixed Assets and Accounting Treatment in Odoo',
  dek: 'A figure can be recorded correctly, in the wrong place.',
  description: 'SEG’s accounting treatment and fixed assets report reads Odoo for reversed balances, growing suspense accounts, prepayments, depreciation and capitalised costs.',
  keywords: [
    'fixed asset depreciation Odoo',
    'capitalised expenses audit',
    'suspense account reconciliation',
    'prepaid expenses not amortised',
    'abnormal account balances trial balance',
    'fixed assets audit checklist'
  ],
  about: ['Fixed assets', 'Depreciation', 'Capitalisation of expenditure', 'Trial balance', 'Odoo'],
  answer: 'The accounting treatment and fixed assets report combines two areas: the nature of account balances and how they are released to profit, and the fixed asset and depreciation accounts in Odoo. It surfaces the indicators that affect the period’s profit and the carrying value of assets, each with its evidence, from reversed balances to capitalised services and missing depreciation.',
  takeaways: [
    'An asset account with a credit balance, or an expense account with a credit balance, is a high finding; the report excludes contra accounts and bank clearing accounts and says so.',
    'A suspense account whose balance has grown at every month-end for the last 3 months means items are being parked, not cleared.',
    'Depreciable assets with no depreciation in the period or the preceding 12 months are a high finding; land is excluded.',
    'A vendor bill line for a service posted to a fixed asset account is a capitalisation question, high severity once the amount reaches materiality.'
  ],
  body: [
    { p: 'A figure can be recorded correctly, in the wrong place.' },
    { p: 'A balanced trial balance does not mean the treatment is right. An expense posted to an asset raises profit, depreciation that was never charged raises it further, and a growing suspense account hides items nobody has cleared. The “Accounting treatment and fixed assets” report in Standard Enterprise Governance (SEG), from MFT, combines two areas in one report: the nature of account balances, and fixed assets with their depreciation. Many of these items are the same ones that surface as [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]] when they are left until the audit.' },
    { h2: 'What does the accounting treatment and fixed assets report flag?' },
    { p: '1. Balances on the wrong side (high). An asset with a credit balance, a liability with a debit balance, sales revenue with a debit balance, or an expense with a credit balance in the period. The report excludes contra accounts such as accumulated depreciation, provisions and returns, as well as bank clearing accounts, and says so in the finding. The question: does every reversed balance have a documented explanation?' },
    { p: '2. A suspense or clearing account that keeps growing (medium). An account whose name marks it as suspense or interim, and whose balance has increased at every month-end for the last 3 months on the same side. That is not a timing difference; it is items being parked instead of going to their proper accounts. The question: can I analyse this balance item by item, with dates?' },
    { p: '3. A prepaid expense that is not being released (medium). A prepaid expenses account with a balance and no credit entry at all in the last 3 months. In other words, rent or insurance was paid in advance and none of it has been charged to expense. The question: what period does this contract cover, and how much of it has been charged?' },
    { p: '4. Assets with no depreciation (high). Depreciable assets with a balance and no depreciation in the period or in the 12 months ending at its close. Land is excluded because it is not depreciated, and if the company posts depreciation quarterly or annually, the report sees that and does not count it as a finding. The question: was depreciation actually charged, or was it charged to an account whose name does not show it?' },
    { p: '5. Expenses that were capitalised (high once the amount reaches materiality). Vendor bill lines posted to a fixed asset account whose product type is “service”. A capitalised expense inflates both the period’s profit and the value of assets. The question: does this service really provide a benefit beyond one year?' },
    { p: '6. Asset additions with no vendor bill (medium). Entries that increased the cost of a fixed asset in the period and did not come from a vendor bill. The report excludes transfers between asset accounts, reversals of earlier entries, the opening entry and stock movement entries. The question: who approved capitalising this addition, and where is the document that supports its cost?' },
    { h2: 'Why does accounting treatment matter?' },
    { p: 'Each of these findings has a direct effect on the income statement or the balance sheet. A capitalised expense and missing depreciation both overstate profit and assets. An unreleased prepayment defers an expense to a later period. And a growing suspense account defers the question until it is too large to resolve in a day. Whether a given item matters for the audit opinion depends on [[blog/materiality-isa-320-threshold/|materiality under ISA 320]], which is also the point at which the capitalisation finding becomes high.' },
    { quote: 'Accounting treatment is not recording the entry. It is recording the entry in the right place.' },
    { h2: 'How to read the report' },
    { p: 'Each finding shows its severity and its evidence: account names with their balances, or entry and bill numbers. Start with the high items. Note that the report reads the asset and depreciation accounts in the general ledger, and states the limits of its reading of the asset register in every report. Any indicator here is a question worth reviewing, not a verdict.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the trial balance in Odoo as at the last day of the month. First: go through the fixed asset accounts and check whether depreciation expense moved this month. Second: open the ledger of the asset accounts, filter on vendor bills and read each line’s description; if you see “maintenance” or “service”, ask why it was capitalised. Third: compare the balance of every suspense and prepaid account with the last 3 months. For illustration: a clearing account that went from 1,000 to 2,000 to 3,500 is not a coincidence. Half an hour and you will know whether your figures sit where they belong. If you want to make this a monthly habit, add it to your [[blog/month-end-close-checklist-odoo/|month-end close checklist in Odoo]].' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-accounting-treatment-fixed-assets|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'If the trial balance balances, is the accounting treatment correct?', a: 'No. A balanced trial balance only means debits equal credits, not that each figure sits in the right account. An expense posted to an asset or depreciation that was never charged leaves the trial balance in balance while overstating profit.' },
    { q: 'When should an expense be capitalised as a fixed asset?', a: 'When it provides a benefit beyond one year. Routine maintenance and recurring services are period expenses, which is why the report raises any service-type vendor bill line posted to a fixed asset account as a capitalisation question.' },
    { q: 'Does the report treat land as an asset without depreciation?', a: 'No. Land is excluded because it is not depreciated. If depreciation is posted quarterly or annually, the report looks across the full 12 months and does not count it as a finding.' },
    { q: 'When is a suspense account a problem?', a: 'When its balance grows at every month-end for the last 3 months on the same side. That is not a timing difference; it means items are being parked instead of reaching their proper accounts.' }
  ],
  imageHook: ['Recorded correctly', 'In the wrong place']
}
};
