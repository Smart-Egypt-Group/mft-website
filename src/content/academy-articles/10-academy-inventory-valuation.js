// أكاديمية SEG 10: inventory. المصدر: catalog.py @649e283f، axes: inventory_costing, stock_moves.
module.exports = { ar: {
  slug: 'academy-inventory-valuation',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-13',
  title: 'تقرير المخزون: التقييم والحركة، 6 مؤشرات قبل ما تعتمد رقم المخزون',
  metaTitle: 'مراجعة المخزون في أودو: التقييم والحركة في 6 مؤشرات',
  dek: 'رقم المخزون في الميزانية شكله مظبوط. بس اتكوّن إزاي؟',
  description: 'تقرير المخزون: التقييم والحركة في {lat}SEG{/lat}: كميات سالبة، تقييم سالب، حركات بتكلفة صفر، مخزون راكد من غير مخصص، حركات بتاريخ رجعي، وحركات من غير مستند في {lat}Odoo{/lat}.',
  keywords: [
    'مراجعة المخزون في أودو',
    'كميات سالبة في المخزن',
    'مخزون راكد ومخصص المخزون',
    'تقييم المخزون',
    'حركات مخزن بتاريخ رجعي',
    'حركات مخزون من غير مستند'
  ],
  about: ['تقييم المخزون', 'معيار المحاسبة الدولي {lat}IAS 2{/lat} المخزون', 'مخصص المخزون الراكد', '{lat}Odoo{/lat}', '{lat}Standard Enterprise Governance (SEG){/lat}'],
  answer: 'تقرير المخزون بيقرا رصيد المخزون وتقييمه والحركات اللي وراه في {lat}Odoo{/lat}: الكميات، طبقات التقييم، وحركات المخزن بتاريخها ومستندها. بيطلّعلك كل مؤشر بشدّته والسجلات اللي اتقرت، والجرد الفعلي بيفضل خارج نطاقه.',
  takeaways: [
    'الكمية السالبة في مخزن داخلي مستحيلة فعليًا، وغالبًا معناها حركة اتسجّلت غلط.',
    'الصنف اللي ماخرجش منه حاجة 180 يوم ومفيش له مخصص بيتعلّم بشدّة عالية.',
    'حركة اتعملت بعد نهاية الفترة بتاريخ جواها سؤال قطع فترة.',
    'الجرد الفعلي والهالك والصلاحية خارج الفحص الآلي ومحتاجين عدّ في المخزن.'
  ],
  body: [
    { p: 'رقم المخزون في الميزانية شكله مظبوط. بس اتكوّن إزاي؟' },
    { p: 'المخزون من أكبر الأرقام في ميزانية أي شركة تجارية أو صناعية، ومن أصعبها في المراجعة، لأن وراه آلاف الحركات. تقرير المخزون في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيجمع جزئين: التقييم (الرصيد وتكلفته) والحركة (إيه اللي دخل وخرج وإمتى وبمستند إيه). ده أهم 6 مؤشرات.' },
    { h2: '1. كميات سالبة في المخزن (شدّة عالية)' },
    { p: 'صنف رصيده بالسالب في مخزن داخلي أو مخزن ترانزيت. ده مستحيل فعليًا: مايتصرفش حاجة مش موجودة. غالبًا استلام ماتسجّلش، أو صرف اتسجّل مرتين. السؤال: الاستلام ده فين؟' },
    { h2: '2. منتجات تقييمها بالسالب (شدّة عالية)' },
    { p: 'إجمالي قيمة الصنف لحد نهاية الفترة طالع بالسالب. ده خلل في التقييم بيأثّر على رقم المخزون في الميزانية وعلى تكلفة المبيعات. السؤال: الصنف ده اتصرف بتكلفة أعلى من اللي دخل بيها؟' },
    { h2: '3. حركات بتكلفة صفر (شدّة متوسطة)' },
    { p: 'بضاعة دخلت أو خرجت في الفترة بكمية وقيمتها صفر. ممكن تكون عينة مجانية، وممكن تكون منتج من غير تكلفة متسجّلة، فتطلع تكلفة المبيعات أقل من الحقيقة. السؤال: الصنف ده ليه تكلفة في بطاقته؟' },
    { h2: '4. مخزون راكد من غير مخصص (متوسطة ثم عالية)' },
    { p: 'التقرير بيعلّم المخزون اللي استلمته من أكتر من 180 يوم ولسه موجود ومفيش منه حاجة خرجت لعميل أو للإنتاج (شدّة متوسطة). ولو مفيش حركة في الفترة على حساب مخصص أو تخفيض مخزون، ولا إعادة تقييم بالنقص للأصناف دي، بيعلّمها بشدّة عالية لما توصل للمادية. السؤال: الأصناف دي لسه تتباع بتكلفتها؟' },
    { h2: '5. حركات بتاريخ رجعي (شدّة عالية)' },
    { p: 'حركة مخزن اتعملت بعد نهاية الفترة، وتاريخها جوه الفترة. مش مخالفة في حد ذاتها، بس ده بالظبط المكان اللي ممكن النتيجة تتنقل فيه بين فترتين. السؤال: مين عمل الحركة دي، وليه بالتاريخ ده؟' },
    { h2: '6. حركات من غير مستند (شدّة عالية)' },
    { p: 'حركة مخزن منفّذة مالهاش تحويل، ولا أمر تصنيع، ولا فك، ولا إتلاف، ومش متسجّلة كتسوية جرد. يعني اتعملت يدوي أو بكود من غير أثر يتراجع. السؤال: الحركة دي جت منين؟' },
    { h2: 'ليه ده مهم' },
    { p: 'غلطة في المخزون بتأثّر على رقمين مرة واحدة: الأصل في الميزانية، وتكلفة المبيعات في قائمة الدخل. وأي تكلفة ناقصة أو مخزون راكد متقيّم بأكتر من قيمته بيطلّع ربح على الورق مش موجود. وكمان الصنف الراكد فلوس محبوسة على الرف مش راجعة.' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'كل ملاحظة بتطلع بشدّتها والسجلات اللي اتقرت: الأصناف والحركات وطبقات التقييم. ابدأ بالعالي. والتقرير بيقولك صراحة إن الجرد الفعلي والهالك والصلاحية محتاجين عدّ في المخزن وخارج الفحص الآلي، ولو موديول المخزون أو حقل معيّن مش موجود عندك، بيقول إن الفحص ما اتعملش.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح تقرير المخزون في {lat}Odoo{/lat} واعمل فلتر على الكمية الأقل من صفر في المخازن الداخلية. أي صنف يطلع، افتح حركاته الأخيرة ودوّر على الاستلام الناقص. بعدها رتّب الأصناف بتاريخ آخر حركة خروج وشوف إيه اللي ماتحرّكش من 6 شهور. 20 دقيقة وهيبقى عندك قايمة شغل حقيقية.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-inventory-valuation|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'الكمية السالبة في المخزن معناها إيه؟', a: 'في مخزن داخلي ده مستحيل فعليًا، لأن مايتصرفش حاجة مش موجودة. غالبًا استلام ماتسجّلش، أو صرف اتسجّل مرتين، والتقرير بيعلّمها بشدّة عالية.' },
    { q: 'المخزون يتقال عليه راكد إمتى؟', a: 'لما يكون مستلم من أكتر من 180 يوم ولسه موجود، ومفيش منه حاجة خرجت لعميل أو للإنتاج. ولو مفيش مخصص أو تخفيض أو إعادة تقييم بالنقص للأصناف دي، الشدّة بتعلى لعالية لما توصل للمادية.' },
    { q: 'التقرير بيغني عن الجرد الفعلي؟', a: 'لأ. الجرد الفعلي والهالك والصلاحية محتاجين عدّ في المخزن، وخارج الفحص الآلي. والتقرير بيقول كده صراحة.' },
    { q: 'الحركة اللي بتاريخ رجعي مخالفة؟', a: 'مش في حد ذاتها. بس دي بالظبط المكان اللي ممكن النتيجة تتنقل فيه بين فترتين، فلازم تعرف مين عملها وليه بالتاريخ ده.' }
  ]
}, en: {
  slug: 'academy-inventory-valuation',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-13',
  title: 'Inventory Report: Valuation and Movements, 6 Indicators Before You Approve the Stock Figure',
  metaTitle: 'Inventory Valuation Audit in Odoo: 6 Indicators',
  dek: 'The inventory figure on the balance sheet looks right. But how was it built?',
  description: 'SEG’s inventory report checks Odoo for negative stock and values, zero cost moves, slow-moving stock with no provision, and backdated or undocumented moves.',
  keywords: [
    'inventory valuation audit checklist',
    'negative stock quantity Odoo',
    'slow moving inventory provision',
    'backdated stock moves cut-off',
    'zero cost stock moves',
    'inventory audit procedures'
  ],
  about: ['Inventory valuation', 'IAS 2 Inventories', 'Slow-moving inventory provision', 'Stock movements', 'Odoo'],
  answer: 'The inventory report reads the stock balance, its valuation and the movements behind it in Odoo: quantities, valuation layers, and warehouse moves with their dates and source documents. It flags negative quantities and values, zero cost moves, slow-moving stock without a provision, backdated moves and moves without a document, each with its severity. A physical count remains outside its scope.',
  takeaways: [
    'A negative quantity in an internal location is physically impossible and usually means a move was recorded incorrectly.',
    'A product with nothing issued for 180 days and no provision is flagged at high severity.',
    'A move created after period end but dated inside the period raises a cut-off question.',
    'Physical counts, shrinkage and expiry are outside the automated checks and need a count in the warehouse.'
  ],
  body: [
    { p: 'The inventory figure on the balance sheet looks right. But how was it built?' },
    { p: 'Inventory is one of the largest figures on the balance sheet of any trading or manufacturing company, and one of the hardest to audit, because thousands of movements sit behind it. The inventory report in Standard Enterprise Governance (SEG), from MFT, combines two parts: valuation (the balance and its cost) and movements (what came in and went out, when, and on which document). Here are the six indicators that matter most.' },
    { h2: 'What does the inventory valuation report flag?' },
    { h3: '1. Negative quantities in stock (high severity)' },
    { p: 'A product with a negative balance in an internal or transit location. That is physically impossible: you cannot issue what does not exist. It usually means a receipt was never recorded or an issue was recorded twice. The question: where is the missing receipt?' },
    { h3: '2. Products with a negative valuation (high severity)' },
    { p: 'The total value of a product at period end is negative. That is a valuation error that affects both the inventory figure on the balance sheet and cost of sales. The question: was this product issued at a higher cost than it came in at? If you are unsure how cost is assigned, see [[blog/odoo-inventory-valuation-fifo-avco/|FIFO versus AVCO in Odoo]].' },
    { h3: '3. Zero cost moves (medium severity)' },
    { p: 'Goods came in or went out during the period with a quantity but a value of zero. It may be a free sample, or it may be a product with no recorded cost, which understates cost of sales. The question: does this product have a cost on its product record?' },
    { h3: '4. Slow-moving stock without a provision (medium, then high)' },
    { p: 'The report flags stock received more than 180 days ago that is still on hand with nothing issued to a customer or to production (medium severity). If there is no movement in the period on a provision or inventory write-down account, and no downward revaluation for these products, it flags them at high severity once they reach materiality. The question: can these products still be sold at their cost?' },
    { h3: '5. Backdated moves (high severity)' },
    { p: 'A stock move created after the end of the period but dated inside it. That is not a breach in itself, but it is exactly where results can be shifted between two periods. The question: who created this move, and why with this date?' },
    { h3: '6. Moves with no source document (high severity)' },
    { p: 'A completed stock move with no transfer, manufacturing order, unbuild or scrap behind it, and not recorded as an inventory adjustment. In other words, it was created manually or by code with no trail to follow. The question: where did this move come from?' },
    { h2: 'Why does inventory valuation matter?' },
    { p: 'An inventory error hits two figures at once: the asset on the balance sheet and cost of sales on the income statement. Any missing cost, or slow-moving stock carried above its value, produces profit on paper that does not exist. Slow-moving stock is also cash sitting on a shelf that is not coming back. That is why inventory is a standing item on every [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]].' },
    { h2: 'How to read the report' },
    { p: 'Each finding comes with its severity and the records that were read: products, moves and valuation layers. Start with high. The report states clearly that physical counts, shrinkage and expiry need a count in the warehouse and are outside the automated checks. If the Inventory module or a specific field is not present in your database, it says the check was not performed. Teams planning an upgrade should also read [[blog/odoo-20-inventory-valuation-changes/|what changes in inventory valuation in Odoo 20]].' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the inventory report in Odoo and filter for quantities below zero in internal locations. For any product that appears, open its recent moves and look for the missing receipt. Then sort products by the date of their last outgoing move and see what has not moved in 6 months. In 20 minutes you will have a real work list.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-inventory-valuation|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'What does a negative stock quantity in Odoo mean?', a: 'In an internal location it is physically impossible, because you cannot issue goods that are not there. It usually means a receipt was not recorded or an issue was recorded twice, and the report flags it at high severity.' },
    { q: 'When is inventory treated as slow-moving?', a: 'When it was received more than 180 days ago, is still on hand, and nothing has been issued to a customer or to production. If there is no provision, write-down or downward revaluation for those products, the severity rises to high once materiality is reached.' },
    { q: 'Does the report replace a physical stock count?', a: 'No. Physical counts, shrinkage and expiry need a count in the warehouse and sit outside the automated checks. The report says so explicitly.' },
    { q: 'Is a backdated stock move a violation?', a: 'Not in itself. It is, however, exactly where results can move between periods, so you need to know who created it and why it carries that date.' }
  ],
  imageHook: ['The stock figure looks right', 'But how was it built?']
} };
