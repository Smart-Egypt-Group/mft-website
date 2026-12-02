// أكاديمية SEG 14: related_parties. المصدر: catalog.py @649e283f، axes: related_parties.
module.exports = { ar: {
  slug: 'academy-related-parties',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-19',
  title: 'تقرير الأطراف ذات العلاقة: علاقات بتبان في بيانات الشركاء قبل الإفصاح',
  metaTitle: 'تقرير الأطراف ذات العلاقة في أودو قبل الإفصاح',
  dek: 'أودو مفيهوش خانة اسمها «طرف ذو علاقة»… بس البيانات بتقول كتير.',
  description: 'تقرير الأطراف ذات العلاقة بيقرا بيانات الشركاء في أودو: حساب بنكي مشترك، رقم ضريبي مكرر، تعاملات الشركات الشقيقة، وحسابات جاري الشركاء قبل الإفصاح.',
  keywords: [
    'الأطراف ذات العلاقة',
    'إزاي أعرف الأطراف ذات العلاقة',
    'الإفصاح عن الأطراف ذات العلاقة',
    'معيار المراجعة {lat}ISA 550{/lat}',
    'جاري الشركاء',
    'حساب بنكي مكرر للموردين في أودو'
  ],
  about: ['الأطراف ذات العلاقة', 'معيار المراجعة الدولي {lat}ISA 550{/lat}', 'الإفصاح في القوائم المالية', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير الأطراف ذات العلاقة بيدوّر في بيانات الشركاء والقيود في {lat}Odoo{/lat} على علامات علاقة محتملة لم تُفصح: حساب بنكي مشترك، رقم ضريبي مكرر، تعاملات مع شركات في نفس قاعدة البيانات، وحسابات جاري للشركاء. وهو استدلال مكمّل لقائمة الإدارة، مش بديل عنها.',
  takeaways: [
    'حساب بنكي واحد على أكتر من شريك، أو رقم ضريبي واحد على كيانين مختلفين، ملاحظتين بشدّة عالية.',
    'التعامل مع شركات تانية في نفس قاعدة بيانات {lat}Odoo{/lat} هو أوضح صورة للطرف ذي العلاقة.',
    'التقرير بيعلن في كل تشغيلة إن خلوّه من النتايج مش معناه إن مفيش أطراف ذات علاقة.'
  ],
  body: [
    { p: 'أودو مفيهوش خانة اسمها «طرف ذو علاقة»… بس البيانات بتقول كتير.' },
    { p: 'المعيار الدولي للمراجعة الخاص بالأطراف ذات العلاقة ({lat}ISA 550{/lat}) بيبدأ من قائمة بتقرّها الإدارة. المشكلة إن القائمة دي بتتكتب من الذاكرة، والذاكرة بتنسى شركة الأخ، والمورد اللي صاحبه شريك قديم. تقرير «الأطراف ذات العلاقة» في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيشتغل من الناحية التانية: بيقرا بيانات الشركاء والقيود ويطلّع العلامات اللي بتقول «هنا ممكن يكون فيه علاقة». والزاوية هنا الإفصاح، مش الاحتيال.' },
    { h2: 'التقرير ده بيكشف إيه' },
    { p: '1. حساب بنكي مشترك بين أكتر من شريك (شدّة عالية). نفس رقم الحساب البنكي متسجّل على شريكين أو أكتر. ده ممكن يكون غلطة إدخال، وممكن يكون سيطرة مشتركة أو علاقة مباشرة بينهم. السؤال: ليه شريكين مختلفين بيقبضوا على نفس الحساب؟' },
    { p: '2. رقم ضريبي مكرر بين كيانات مختلفة (شدّة عالية). نفس الرقم الضريبي على كيانين تجاريين مختلفين. التقرير بيعدّي الشركة وجهات الاتصال التابعة ليها، لأن {lat}Odoo{/lat} بينسخ الرقم عليهم بطبيعته. اللي بيفضل هو كيان واحد متسجّل مرتين، أو كيانات مرتبطة. السؤال: ده عميل واحد بسجلّين، ولا شركتين ورا بعض؟' },
    { p: '3. تعاملات مع الشركات الشقيقة في نفس قاعدة البيانات (شدّة متوسطة). لو {lat}Odoo{/lat} عندك فيه أكتر من شركة، كل واحدة فيهم طرف ذو علاقة واضح للتانية. التقرير بيقيس حركة الفترة مع كل شركة شقيقة على حسابات العملاء والموردين. السؤال: التعاملات دي متوثّقة بشروطها ومتجهّزة للإفصاح؟' },
    { p: '4. حسابات جاري الشركاء والشركات الشقيقة (شدّة متوسطة). حسابات اسمها أو طرفها بيقول «جاري شريك» أو «شقيقة» أو تعامل بين الشركات، ومتحرّكة في الفترة. التقرير بيوريك المدين والدائن والرصيد، وقد إيه من الحركة جه بقيود يدوية. ولأنه بيتعرّف على الحسابات من اسمها، بيطلب تأكيد التصنيف قبل الإفصاح. السؤال: كل حركة كبيرة على الجاري ده وراها مستند؟' },
    { p: '5. حدّ معلَن: قائمة الإدارة (شدّة عالية). في كل تشغيلة التقرير بيكتب صراحة إن {lat}Odoo{/lat} مفيهوش علامة «طرف ذو علاقة»، وإن اللي فوق استدلال مكمّل. يعني لو التقرير طلع فاضي، ده مش شهادة إن مفيش أطراف ذات علاقة. الحصر والإفصاح مسؤولية الإدارة. السؤال: إمتى آخر مرة القائمة دي اتحدّثت؟' },
    { h2: 'ليه ده مهم' },
    { p: 'المعاملة مع طرف ذي علاقة مش غلط في حد ذاتها. الغلط إنها تتعمل من غير ما تتعرف وتتفصح بطبيعتها وشروطها. بيع لشركة شقيقة بسعر مختلف، أو سلفة لشريك قاعدة في حساب جاري، بيأثر على الربح وعلى الأرصدة وعلى ثقة أي قارئ للقوائم.' },
    { quote: 'التقرير بيدوّر على العلاقة اللي محدّش قالك عليها، مش بيحكم على العلاقة اللي تعرفها.' },
    { h2: 'إزاي تقراه' },
    { p: 'كل ملاحظة بتظهر بشدّتها ودليلها: أسماء الشركاء، آخر أربع أرقام من الحساب البنكي، الرقم الضريبي المكرر، والحسابات بحركتها. ابدأ بالعالي (الحساب المشترك والرقم المكرر)، لأنهم أسرع حاجة تتحسم. وافتكر إن المؤشر سؤال يستاهل فحص، مش اتهام لحد.' },
    { h2: 'الخطوة العملية (نفّذها النهاردة)' },
    { ul: [
      'اطلب من الإدارة القائمة المكتوبة للأطراف ذات العلاقة: الشركاء، أعضاء مجلس الإدارة، والشركات اللي ليهم فيها مصلحة.',
      'صدّر من {lat}Odoo{/lat} قائمة الشركاء بالرقم الضريبي والحسابات البنكية لإكسل، ورتّبها بالرقم الضريبي ثم بالحساب، ودوّر على أي تكرار.',
      'قارن أي تكرار تلاقيه بقائمة الإدارة: اللي مش فيها هو أول سؤال.',
      'افتح دليل الحسابات ودوّر على كلمة «جاري» و«شريك»، وشوف حركة الفترة على كل حساب.'
    ] },
    { p: 'ربع ساعة لقائمة، وربع ساعة لإكسل. والفرق بين اللي في القائمة واللي في البيانات هو شغلك الحقيقي.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-related-parties|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'يعني إيه طرف ذو علاقة؟', a: 'هو أي حد أو شركة ليه سيطرة أو تأثير على الشركة أو العكس: الشركاء، أعضاء مجلس الإدارة، والشركات اللي ليهم فيها مصلحة، والشركات الشقيقة. المعاملة معاهم مش غلط، الغلط إنها ماتتعرفش وماتتفصحش.' },
    { q: 'لو التقرير طلع فاضي، يبقى مفيش أطراف ذات علاقة؟', a: 'لأ. {lat}Odoo{/lat} مفيهوش علامة «طرف ذو علاقة»، والتقرير بيقول ده صراحة في كل تشغيلة. اللي بيطلّعه استدلال مكمّل، والحصر والإفصاح مسؤولية الإدارة.' },
    { q: 'حساب بنكي واحد على شريكين يبقى معناه إيه؟', a: 'ممكن يكون غلطة إدخال، وممكن يكون سيطرة مشتركة أو علاقة مباشرة. عشان كده التقرير بيعرضه كسؤال يستاهل فحص، مش اتهام.' },
    { q: 'التقرير ده بيدوّر على احتيال؟', a: 'الزاوية هنا الإفصاح، مش الاحتيال. هو بيدوّر على العلاقة اللي محدّش قالك عليها عشان تتحط في قائمة الإدارة وتتفصح صح.' }
  ]
},
en: {
  slug: 'academy-related-parties',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-19',
  title: 'Related parties report: relationships that show up in partner data before disclosure',
  metaTitle: 'Related Party Transactions in Odoo: 5 Signals',
  dek: 'Odoo has no field called “related party”, but the data says a great deal.',
  description: 'The SEG related parties report reads Odoo partner data for shared bank accounts, duplicate tax IDs, sister-company trades and partner current accounts.',
  keywords: [
    'related party transactions',
    'how to identify related parties',
    'related party disclosure audit',
    'ISA 550 related parties',
    'duplicate vendor bank account Odoo',
    'partner current account'
  ],
  about: ['Related party transactions', 'ISA 550 Related Parties', 'Financial statement disclosure', 'Odoo', 'Standard Enterprise Governance (SEG)'],
  answer: 'The related parties report searches partner records and journal entries in Odoo for signs of a relationship that may not have been disclosed: a bank account shared by several partners, a tax ID used by different entities, transactions with other companies in the same database, and partner current accounts. It complements management’s list of related parties; it does not replace it.',
  takeaways: [
    'One bank account on several partners, or one tax ID on two different entities, are both high-severity findings.',
    'Transactions with other companies in the same Odoo database are the clearest form of related party.',
    'In every run, the report states that an empty result does not mean there are no related parties.'
  ],
  body: [
    { p: 'Odoo has no field called “related party”, but the data says a great deal.' },
    { p: 'The international auditing standard on related parties (ISA 550) starts from a list that management confirms. The trouble is that the list is written from memory, and memory forgets the brother’s company and the supplier owned by a former partner. The “Related parties” report in Standard Enterprise Governance (SEG), from MFT, works from the other direction: it reads partner records and journal entries and surfaces the signs that say “there may be a relationship here”. The angle is disclosure, not fraud. If you are still mapping who does what in an audit, our comparison of [[blog/internal-audit-vs-external-audit/|internal audit and external audit]] sets out where each one picks up related parties.' },
    { h2: 'What does the related parties report flag?' },
    { p: '1. A bank account shared by several partners (high). The same bank account number is recorded on two or more partners. It may be a data entry error, or it may reflect common control or a direct relationship between them. The question: why are two different partners being paid into the same account?' },
    { p: '2. A tax ID duplicated across different entities (high). The same tax ID on two different business entities. The report ignores a company and its own child contacts, because Odoo copies the tax ID to them by design. What remains is one entity recorded twice, or entities that are linked. The question: is this one customer with two records, or two companies behind each other?' },
    { p: '3. Transactions with sister companies in the same database (medium). If your Odoo holds more than one company, each is an obvious related party of the others. The report measures the period’s activity with each sister company on receivable and payable accounts. The question: are these transactions documented with their terms and ready for disclosure?' },
    { p: '4. Partner and sister-company current accounts (medium). Accounts whose name or counterparty indicates a partner current account, a sister company or intercompany dealings, with movement in the period. The report shows debits, credits and the balance, and how much of the movement came from manual entries. Because it identifies these accounts by name, it asks you to confirm the classification before disclosure. The question: is every large movement on this current account backed by a document?' },
    { p: '5. A declared limit: management’s list (high). In every run, the report states explicitly that Odoo has no “related party” flag and that the findings above are supplementary inference. So if the report comes back empty, that is not a certificate that no related parties exist. Identifying and disclosing them is management’s responsibility. The question: when was the list last updated?' },
    { h2: 'Why do related party transactions matter?' },
    { p: 'A transaction with a related party is not wrong in itself. What is wrong is for it to happen without being identified and disclosed, with its nature and terms. A sale to a sister company at a different price, or an advance to a partner left sitting in a current account, affects profit, balances and the confidence of anyone reading the financial statements. Whether an undisclosed balance is material is a judgement the auditor makes against [[blog/materiality-isa-320-threshold/|materiality under ISA 320]], and auditors weigh the nature of a related party transaction, not only its size.' },
    { quote: 'The report looks for the relationship nobody told you about. It does not judge the one you already know.' },
    { h2: 'How to read the report' },
    { p: 'Each finding shows its severity and its evidence: partner names, the last four digits of the bank account, the duplicated tax ID, and the accounts with their movements. Start with the high items (the shared account and the duplicated tax ID), because they are the quickest to resolve. Remember that an indicator is a question worth examining, not an accusation against anyone.' },
    { h2: 'The practical step (do it today)' },
    { ul: [
      'Ask management for the written list of related parties: shareholders, board members, and the companies in which they have an interest.',
      'Export the partner list from Odoo with tax IDs and bank accounts to Excel, sort by tax ID and then by account, and look for any duplicate.',
      'Compare every duplicate you find with management’s list: anything not on it is your first question.',
      'Open the chart of accounts, search for “current account” and “partner”, and review the period’s movement on each one. At year-end, these balances belong in the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]] alongside confirmations.'
    ] },
    { p: 'Fifteen minutes for the list and fifteen for Excel. The gap between what is on the list and what is in the data is the real work.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with a [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-related-parties|free check of your company’s trial balance]].' }
  ],
  faq: [
    { q: 'What is a related party?', a: 'A person or company that controls or significantly influences the business, or is controlled or influenced by it: shareholders, board members, companies in which they have an interest, and sister companies. Transacting with them is not wrong; failing to identify and disclose the transactions is.' },
    { q: 'If the report finds nothing, are there no related parties?', a: 'No. Odoo has no “related party” flag, and the report says so in every run. Its findings are supplementary inference; identifying and disclosing related parties remains management’s responsibility.' },
    { q: 'What does one bank account on two partners mean?', a: 'It may be a data entry error, or it may indicate common control or a direct relationship. That is why the report presents it as a question to examine, not an accusation.' },
    { q: 'Is this a fraud detection report?', a: 'The angle is disclosure, not fraud. It looks for relationships nobody mentioned so they can be added to management’s list and disclosed correctly.' }
  ],
  imageHook: ['No “related party” field', 'But your data says a lot']
}
};
