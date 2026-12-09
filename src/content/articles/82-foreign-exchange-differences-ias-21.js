// 82. Foreign exchange differences under IAS 21 and EAS 13: monetary vs non-monetary items, realised vs unrealised, the Egyptian temporary annexes
module.exports = {
  en: {
    slug: 'foreign-exchange-differences-ias-21',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: two currency streams, one navy and one cyan, flow through a glowing white core onto a white ledger page split into two columns, monetary items retranslated at a new rate and non-monetary items held at their original rate, with the closing rate line highlighted in cyan.' },
    date: '2026-12-09',
    title: 'Foreign exchange differences under IAS 21 and EAS 13: monetary items, closing rates and what Egyptian companies did after the pound moved',
    metaTitle: 'Foreign Exchange Differences: IAS 21 and EAS 13 Guide',
    dek: 'Foreign exchange differences are simple in principle and messy in a real ledger. Here is how IAS 21 and Egypt’s EAS 13 treat monetary and non-monetary items, why "unrealised" is not a separate category, and what the temporary Egyptian annexes after each devaluation changed.',
    description: 'Foreign exchange differences under IAS 21 and EAS 13: monetary vs non-monetary items, closing rate, realised vs unrealised, and Egypt’s temporary FX annexes.',
    keywords: [
      'foreign exchange differences IAS 21',
      'monetary and non-monetary items IAS 21',
      'realised and unrealised exchange differences',
      'EAS 13 foreign exchange Egypt',
      'year-end revaluation of foreign currency balances',
      'Egypt devaluation accounting treatment annex',
      'closing rate translation'
    ],
    about: ['IAS 21 The Effects of Changes in Foreign Exchange Rates', 'Egyptian Accounting Standard No. 13', 'Financial Regulatory Authority (FRA)', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'Foreign exchange differences under IAS 21 arise when a foreign currency transaction is recorded at the spot rate on the transaction date and later settled or retranslated at a different rate. Monetary items such as receivables, payables, cash and loans are retranslated at the closing rate and the difference goes to profit or loss; non-monetary items at historical cost keep their original rate. Egypt’s EAS 13 follows the same model.',
    takeaways: [
      'Every foreign currency transaction is first recorded at the spot rate on the transaction date (or an average rate that approximates it).',
      'At each reporting date, monetary items are retranslated at the closing rate; non-monetary items at historical cost are not retranslated.',
      'IAS 21 does not split exchange differences into realised and unrealised for recognition: both go to profit or loss, with limited exceptions such as hedge accounting and net investments in foreign operations.',
      'Egypt replaced EAS 13 by Prime Ministerial Decree No. 636 of 2024, and has issued temporary optional annexes after major moves in the pound; each annex has its own scope and dates, so read the decree before using it.',
      'Most audit findings on FX are not about the standard; they are about wrong rates, items classified in the wrong category, and revaluation runs that skip accounts.'
    ],
    body: [
      { p: 'Every year-end, finance teams in Egypt and Saudi Arabia run a foreign currency revaluation and then spend days explaining the result to the auditor. The rule itself is short. The difficulty is in the ledger: which balances count as monetary, which rate is the right one, and what happens when the local regulator issues a temporary treatment after a sharp currency move. This guide explains foreign exchange differences under IAS 21 and Egyptian Accounting Standard No. 13, as of 9 December 2026.' },
      { h2: 'What are foreign exchange differences under IAS 21?' },
      { p: 'IAS 21 The Effects of Changes in Foreign Exchange Rates, issued by the IASB, prescribes how an entity records transactions in a currency other than its functional currency and how it translates the financial statements of foreign operations. A foreign exchange difference is the difference that results from translating the same number of units of a foreign currency into the functional currency at different exchange rates. Saudi companies apply IAS 21 as part of IFRS as endorsed in the Kingdom by SOCPA; Egyptian companies apply EAS 13, which is built on the same model.' },
      { p: 'The starting point is the functional currency: the currency of the primary economic environment in which the entity operates. For most Egyptian companies that is the Egyptian pound and for most Saudi companies the Saudi riyal, but a subsidiary whose sales, prices and financing are mainly in US dollars may have a different functional currency. That assessment is a judgement, and it should be documented before any revaluation is run.' },
      { h2: 'What is the difference between monetary and non-monetary items?' },
      { p: 'IAS 21 defines monetary items as units of currency held and assets and liabilities to be received or paid in a fixed or determinable number of units of currency. Everything else is non-monetary. The classification decides whether a balance moves with the exchange rate after initial recognition.' },
      { table: {
        caption: 'Monetary and non-monetary items: typical balances in an Egyptian or Saudi ledger',
        head: ['Balance', 'Classification', 'Rate at the reporting date'],
        rows: [
          ['Foreign currency bank accounts and cash', 'Monetary', 'Closing rate'],
          ['Trade receivables and payables in USD or EUR', 'Monetary', 'Closing rate'],
          ['Foreign currency loans and Murabaha facilities', 'Monetary', 'Closing rate'],
          ['Lease liabilities in foreign currency', 'Monetary', 'Closing rate'],
          ['Advances paid to a supplier for goods or services', 'Non-monetary (the right is to receive goods, not cash)', 'Rate on the payment date'],
          ['Inventory and fixed assets bought in foreign currency', 'Non-monetary', 'Historical rate (or the rate when fair value was measured, for items at fair value)'],
          ['Equity investments carried at fair value', 'Non-monetary', 'Rate at the date fair value was measured']
        ]
      } },
      { p: 'Advances are where classifications most often go wrong. A prepayment to a Chinese supplier for goods is non-monetary and should not be revalued, while a refundable deposit that will be returned in dollars is monetary. Odoo and most ERPs will revalue whatever sits in an account flagged for revaluation, so the account structure has to separate the two.' },
      { h2: 'How are exchange differences recognised?' },
      { ol: [
        'On initial recognition, record the transaction at the spot rate on the transaction date. An average rate for a week or a month can be used if rates did not fluctuate significantly.',
        'At each reporting date, retranslate monetary items at the closing rate. Non-monetary items at historical cost stay at the historical rate.',
        'Recognise exchange differences on settlement and on retranslation of monetary items in profit or loss in the period they arise.',
        'Where a gain or loss on a non-monetary item is recognised in other comprehensive income (for example a revaluation), the exchange component follows it to other comprehensive income.'
      ] },
      { p: 'The main exceptions are hedge accounting under IFRS 9 and exchange differences on a monetary item that forms part of a net investment in a foreign operation, which go to other comprehensive income in the consolidated statements. Most single-entity trading companies in Egypt and Saudi Arabia will not meet either exception.' },
      { h2: 'Realised vs unrealised exchange differences: does IAS 21 treat them differently?' },
      { p: 'No, not for recognition. "Realised" usually means the balance was settled during the period (the invoice was paid at a different rate), and "unrealised" means it is still open and was retranslated at the closing rate. IAS 21 puts both in profit or loss. The distinction still matters in three places: management reporting, because unrealised gains can reverse next period; tax, because the tax treatment of FX differences can follow its own rules; and dividends, where boards sometimes want to know how much of profit is unrealised.' },
      { p: 'In Egypt, the tax treatment of FX gains and losses has been the subject of specific guidance, for example Deloitte’s note on the tax treatment of FX differences for FY2023. Treat the tax position as a separate question from the accounting entry, and carry any difference into the [[blog/egypt-book-tax-adjustments/|book-tax adjustments]] and deferred tax.' },
      { h2: 'Illustrative example: a USD payable across a year-end' },
      { p: 'The figures below are illustrative only. They do not represent actual exchange rates on any date.' },
      { table: {
        caption: 'Illustrative example: USD 100,000 supplier invoice, Egyptian company with EGP functional currency',
        head: ['Date', 'Event', 'Rate (illustrative)', 'EGP amount', 'Entry'],
        rows: [
          ['1 November', 'Goods received, invoice USD 100,000', '40.00', '4,000,000', 'Dr Inventory, Cr Payable 4,000,000'],
          ['31 December', 'Year-end retranslation of the open payable', '45.00', '4,500,000', 'Dr FX loss, Cr Payable 500,000 (unrealised)'],
          ['15 February', 'Invoice paid', '47.00', '4,700,000', 'Dr Payable 4,500,000, Dr FX loss 200,000, Cr Bank 4,700,000 (realised)']
        ]
      } },
      { p: 'The inventory stays at EGP 4,000,000 because it is non-monetary. Only the payable moves. If the goods were sold before year-end, the cost of sales also stays at the historical rate. This is why companies with large dollar payables report FX losses after a devaluation even when their gross margin looks healthy.' },
      { h2: 'What did Egyptian companies do after the pound moved?' },
      { p: 'Egypt has used temporary, optional accounting treatments after major moves in the pound. According to the IFRS Foundation’s Egypt jurisdiction profile, a special foreign currency translation treatment applied to the 2016 and 2022 devaluations and was extended until the end of 2023. In broad terms, these annexes allowed affected entities, under conditions, to deal with exchange differences on foreign currency liabilities linked to fixed assets differently from the base rule of recognising them in profit or loss.' },
      { p: 'Two 2024 developments matter. First, Prime Ministerial Decree No. 636 of 2024 replaced EAS 13 (together with EAS 17 and EAS 34), as listed by the FRA; the IASB’s 2023 Lack of Exchangeability amendments to IAS 21, effective internationally from 1 January 2025, deal with currencies that cannot be exchanged. Second, the Egyptian press reported that Prime Ministerial Decree No. 1711 of 2024 added a further optional annex to EAS 13 for entities with foreign currency liabilities related to fixed assets, investment property or intangible assets, using 6 March 2024 as a reference date. The FRA hosts a file for this decree under the number 1171, so confirm the decree number, conditions and periods in the Official Gazette text before relying on it.' },
      { ul: [
        'Each annex is optional and has its own scope; an entity that uses it must meet the conditions and make the required disclosures.',
        'The annexes generally carry consequences beyond the year of use, for example on depreciation of assets whose cost was adjusted.',
        'They are Egyptian-specific. A Saudi or international parent consolidating an Egyptian subsidiary under IFRS will reverse them in the consolidation bridge.',
        'The tax treatment does not automatically follow the accounting option; agree it separately.'
      ] },
      { p: 'Separately, FRA Decision No. 3061 of 2025, published in the Official Gazette on 6 January 2026, amended an FRA decision on exchange rate changes. Public summaries indicate it addresses insurance companies; we have not read its full operative text, so check whether it applies to your entity.' },
      { h2: 'What about Saudi companies?' },
      { p: 'Saudi companies apply IAS 21 as endorsed by SOCPA, without local temporary annexes of the Egyptian kind. Because the riyal is pegged to the US dollar, dollar balances usually generate small differences; the material exposures tend to be in euro, sterling, Egyptian pound or other currencies, and in group balances with subsidiaries abroad. Listed groups should also keep IFRS 18 in mind: from 2027, FX differences are classified in the income statement category of the item that gave rise to them, as explained in our [[blog/ifrs-18-saudi-companies-odoo/|IFRS 18 guide for Saudi companies]].' },
      { h2: 'What do auditors check on FX at year-end?' },
      { ol: [
        'The source and date of the closing rate (central bank rate or a documented market rate) and its consistent use across the ledger.',
        'The account-level classification of monetary and non-monetary items, especially advances, deposits and intercompany balances.',
        'Completeness of the revaluation run: every foreign currency monetary account included, none of the non-monetary ones.',
        'Reversal or carry-forward logic for unrealised entries, so the next period does not double count.',
        'If an Egyptian annex was used: eligibility, the decree text, the calculation and the disclosures.'
      ] },
      { p: 'FX revaluation is one of the standard [[blog/year-end-adjusting-entries-audit-ready/|year-end adjusting entries]]. Whether a misclassification matters depends on its size against [[blog/materiality-isa-320-threshold/|materiality]], but a wrong closing rate affects every foreign balance at once.' },
      { quote: 'The exchange rate is public. The judgement is in deciding which balances should move with it.' },
      { p: 'MFT prepares FX revaluation schedules, account classifications and reconciliations for Egyptian companies, and supports Saudi companies with readiness reviews and Odoo configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; accounting policy choices are agreed with your licensed external auditor.' },
      { p: 'This article is general information as of 9 December 2026, not accounting advice for a specific company.' }
    ],
    faq: [
      { q: 'Are unrealised exchange gains recognised in profit or loss?', a: 'Yes. Under IAS 21 and EAS 13, exchange differences on retranslation of monetary items at the closing rate are recognised in profit or loss, whether or not the balance has been settled. The exceptions are mainly hedge accounting and net investments in foreign operations.' },
      { q: 'Is a supplier advance a monetary item?', a: 'Usually not. An advance that gives the right to receive goods or services is non-monetary and stays at the rate on the payment date. A refundable deposit to be repaid in a fixed amount of foreign currency is monetary and is retranslated.' },
      { q: 'Which exchange rate should be used at year-end?', a: 'The closing rate, meaning the spot exchange rate at the end of the reporting period. Document the source, such as the central bank rate, and apply it consistently across all foreign currency monetary balances.' },
      { q: 'Can Egyptian companies still capitalise FX losses on asset-related loans?', a: 'Only where a temporary annex to EAS 13 allows it, within its scope, conditions and periods. The 2016 and 2022 treatments were extended to the end of 2023, and a 2024 annex was reported; confirm the current decree text in the Official Gazette with your auditor.' },
      { q: 'Does IFRS 18 change how FX differences are measured?', a: 'No. IFRS 18 changes presentation, not measurement. From 2027 it classifies FX differences in the income statement category of the item that gave rise to them, so FX on borrowings and FX on trade balances need separate accounts.' }
    ],
    sources: [
      { label: 'IFRS Foundation, IAS 21 The Effects of Changes in Foreign Exchange Rates', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/' },
      { label: 'IFRS Foundation, news: IASB sets out accounting requirements for when a currency is not exchangeable (August 2023)', url: 'https://www.ifrs.org/news-and-events/news/2023/08/iasb-sets-out-accounting-requirements-for-when-currency-not-exchangeable/' },
      { label: 'IFRS Foundation, Egypt jurisdiction profile', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'Financial Regulatory Authority, Prime Ministerial Decree No. 636 of 2024 amending Egyptian Accounting Standards', url: 'https://fra.gov.eg/wp-content/uploads/2024/07/Decree-no-636_.pdf' },
      { label: 'Financial Regulatory Authority, decisions made in 2024 (Egyptian Accounting Standards)', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'Financial Regulatory Authority, Prime Ministerial Decree on the EAS 13 annex (file named 1171 of 2024)', url: 'https://fra.gov.eg/wp-content/uploads/2025/01/%D9%82%D8%B1%D8%A7%D8%B1-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D9%88%D8%B2%D8%B1%D8%A7%D8%A1-%D8%B1%D9%82%D9%85-1171-%D9%84%D8%B3%D9%86%D8%A9-2024.pdf' },
      { label: 'Al Dostor, Prime Ministerial Decree No. 1711 of 2024 adding an annex to EAS 13', url: 'https://www.dostor.org/4718573' },
      { label: 'Financial Regulatory Authority, Official Gazette text of FRA Decision No. 3061 of 2025', url: 'https://fra.gov.eg/wp-content/uploads/2025/12/alamiria_2025_3061-1.pdf' },
      { label: 'KPMG, "Lack of exchangeability" (amendments to IAS 21)', url: 'https://assets.kpmg.com/content/dam/kpmg/xx/pdf/2023/08/isg-lack-of-exchangeability-printable.pdf' },
      { label: 'Deloitte Middle East, tax treatment of forex gains and losses differences for FY2023 (Egypt)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/tax-treatment-of-forex-gains-and-losses-differences-for-FY2023.html' },
      { label: 'IFRS Foundation, Saudi Arabia jurisdiction profile (IFRS as endorsed by SOCPA)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' }
    ]
  },
  ar: {
    slug: 'foreign-exchange-differences-ias-21',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: تياران من العملات، أحدهما كحلي والآخر سماوي، يتدفقان عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء مقسومة إلى عمودين: بنود نقدية يعاد ترجمتها بسعر جديد وبنود غير نقدية تبقى بسعرها الأصلي، مع إبراز خط سعر الإقفال باللون السماوي.' },
    date: '2026-12-09',
    title: 'فروق العملة وفق معيار المحاسبة المصري {lat}13{/lat} والمعيار الدولي {lat}IAS 21{/lat}: البنود النقدية وسعر الإقفال وما فعلته الشركات المصرية بعد تحرك الجنيه',
    metaTitle: 'فروق العملة: معيار المحاسبة المصري {lat}13{/lat} و {lat}IAS 21{/lat}',
    dek: 'فروق العملة بسيطة من حيث المبدأ ومعقدة في الدفاتر الفعلية. نشرح كيف يعالج المعيار الدولي {lat}IAS 21{/lat} ومعيار المحاسبة المصري {lat}13{/lat} البنود النقدية وغير النقدية، ولماذا لا يفصل المعيار بين فروق العملة المحققة وغير المحققة في الاعتراف، وما الذي غيّرته الملاحق المؤقتة بعد كل تخفيض للجنيه.',
    description: 'فروق العملة وفق معيار المحاسبة المصري {lat}13{/lat} و {lat}IAS 21{/lat}: البنود النقدية وغير النقدية، وسعر الإقفال، والفروق المحققة وغير المحققة، والملاحق المؤقتة في مصر.',
    keywords: [
      'فروق العملة معيار المحاسبة المصري 13',
      'فروق أسعار الصرف IAS 21',
      'البنود النقدية وغير النقدية',
      'فروق العملة المحققة وغير المحققة',
      'إعادة تقييم الأرصدة بالعملة الأجنبية في نهاية السنة',
      'ملحق معيار 13 المعالجة المحاسبية الخاصة لتحرير سعر الصرف',
      'قيد فروق العملة'
    ],
    about: ['المعيار الدولي {lat}IAS 21{/lat} آثار التغيرات في أسعار صرف العملات الأجنبية', 'معيار المحاسبة المصري رقم {lat}13{/lat}', 'الهيئة العامة للرقابة المالية', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'تنشأ فروق العملة وفق معيار المحاسبة المصري {lat}13{/lat} والمعيار الدولي {lat}IAS 21{/lat} عندما تُسجل معاملة بعملة أجنبية بسعر الصرف الفوري في تاريخها ثم تُسدد أو يعاد ترجمتها بسعر مختلف. البنود النقدية مثل العملاء والموردين والنقدية والقروض يعاد ترجمتها بسعر الإقفال ويذهب الفرق إلى الأرباح أو الخسائر، أما البنود غير النقدية المقيسة بالتكلفة التاريخية فتبقى بسعرها الأصلي.',
    takeaways: [
      'تُسجل كل معاملة بعملة أجنبية أول مرة بسعر الصرف الفوري في تاريخ المعاملة، أو بسعر متوسط يقاربه.',
      'في تاريخ كل قوائم مالية يعاد ترجمة البنود النقدية بسعر الإقفال، ولا يعاد ترجمة البنود غير النقدية المقيسة بالتكلفة التاريخية.',
      'لا يفصل المعيار في الاعتراف بين فروق محققة وغير محققة: كلاهما في الأرباح أو الخسائر، مع استثناءات محدودة مثل محاسبة التغطية وصافي الاستثمار في عملية أجنبية.',
      'استُبدل معيار المحاسبة المصري {lat}13{/lat} بقرار رئيس مجلس الوزراء رقم {lat}636{/lat} لسنة {lat}2024{/lat}، وصدرت ملاحق اختيارية مؤقتة بعد التحركات الكبيرة للجنيه، ولكل ملحق نطاقه وتواريخه.',
      'معظم ملاحظات المراجعة على فروق العملة لا تتعلق بالمعيار، بل بسعر خاطئ، أو بند في تصنيف خاطئ، أو تشغيل إعادة تقييم يتجاوز حسابات.'
    ],
    body: [
      { p: 'في نهاية كل سنة مالية تشغّل الإدارات المالية في مصر والسعودية إعادة تقييم الأرصدة بالعملة الأجنبية، ثم تقضي أيامًا في شرح النتيجة للمراجع الخارجي. القاعدة نفسها قصيرة، والصعوبة في الدفتر: أي الأرصدة نقدية، وأي سعر هو الصحيح، وماذا يحدث عندما تصدر الجهة المنظمة معالجة مؤقتة بعد تحرك حاد في سعر الصرف. يشرح هذا المقال فروق العملة وفق المعيار الدولي {lat}IAS 21{/lat} ومعيار المحاسبة المصري رقم {lat}13{/lat}، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'ما فروق العملة وفق المعيار الدولي {lat}IAS 21{/lat}؟' },
      { p: 'يحدد المعيار الدولي {lat}IAS 21{/lat} "آثار التغيرات في أسعار صرف العملات الأجنبية"، الصادر عن مجلس معايير المحاسبة الدولية، كيفية تسجيل المعاملات بعملة غير عملة التعامل، وكيفية ترجمة قوائم العمليات الأجنبية. وفرق العملة هو الفرق الناتج عن ترجمة العدد نفسه من وحدات العملة الأجنبية إلى عملة التعامل بأسعار صرف مختلفة. وتطبق المنشآت السعودية هذا المعيار ضمن المعايير الدولية المعتمدة في المملكة من الهيئة السعودية للمراجعين والمحاسبين، بينما تطبق الشركات المصرية معيار المحاسبة المصري {lat}13{/lat} القائم على النموذج نفسه.' },
      { p: 'نقطة البداية هي عملة التعامل، أي عملة البيئة الاقتصادية الرئيسية التي تعمل فيها المنشأة. وهي الجنيه المصري لمعظم الشركات المصرية والريال لمعظم المنشآت السعودية، لكن شركة تابعة تتم مبيعاتها وتسعيرها وتمويلها أساسًا بالدولار قد تكون عملة تعاملها مختلفة. وهذا تقدير مهني يجب توثيقه قبل تشغيل أي إعادة تقييم.' },
      { h2: 'ما الفرق بين البنود النقدية وغير النقدية؟' },
      { p: 'يعرّف المعيار البنود النقدية بأنها وحدات العملة المحتفظ بها، والأصول والالتزامات التي ستُقبض أو تُدفع بعدد ثابت أو قابل للتحديد من وحدات العملة. وكل ما عدا ذلك بند غير نقدي. وهذا التصنيف هو ما يحدد هل يتحرك الرصيد مع سعر الصرف بعد الاعتراف الأولي.' },
      { table: {
        caption: 'البنود النقدية وغير النقدية: أرصدة معتادة في دفاتر شركة مصرية أو منشأة سعودية',
        head: ['الرصيد', 'التصنيف', 'السعر في تاريخ القوائم'],
        rows: [
          ['الحسابات البنكية والنقدية بالعملة الأجنبية', 'نقدي', 'سعر الإقفال'],
          ['أرصدة العملاء والموردين بالدولار أو اليورو', 'نقدي', 'سعر الإقفال'],
          ['القروض وتسهيلات المرابحة بالعملة الأجنبية', 'نقدي', 'سعر الإقفال'],
          ['التزامات عقود التأجير بالعملة الأجنبية', 'نقدي', 'سعر الإقفال'],
          ['الدفعات المقدمة للموردين مقابل بضاعة أو خدمة', 'غير نقدي (الحق هو استلام بضاعة لا نقدية)', 'سعر تاريخ الدفع'],
          ['المخزون والأصول الثابتة المشتراة بعملة أجنبية', 'غير نقدي', 'السعر التاريخي (أو سعر تاريخ قياس القيمة العادلة للبنود المقيسة بها)'],
          ['استثمارات حقوق الملكية بالقيمة العادلة', 'غير نقدي', 'سعر تاريخ قياس القيمة العادلة']
        ]
      } },
      { p: 'الدفعات المقدمة هي أكثر موضع يقع فيه الخطأ. فالدفعة المقدمة لمورد صيني مقابل بضاعة بند غير نقدي لا يعاد تقييمه، بينما التأمين المسترد بالدولار بند نقدي. ونظام {lat}Odoo{/lat} ومعظم أنظمة تخطيط الموارد تعيد تقييم كل ما في الحسابات المعلّمة لإعادة التقييم، لذا يجب أن يفصل دليل الحسابات بين النوعين.' },
      { h2: 'كيف يُعترف بفروق العملة؟' },
      { ol: [
        'عند الاعتراف الأولي سجّل المعاملة بسعر الصرف الفوري في تاريخها، ويجوز استخدام سعر متوسط لأسبوع أو شهر إذا لم تتقلب الأسعار تقلبًا كبيرًا.',
        'في تاريخ كل قوائم مالية أعد ترجمة البنود النقدية بسعر الإقفال، واترك البنود غير النقدية المقيسة بالتكلفة التاريخية بسعرها التاريخي.',
        'اعترف بفروق العملة الناتجة عن تسوية البنود النقدية أو إعادة ترجمتها في الأرباح أو الخسائر في الفترة التي تنشأ فيها.',
        'إذا اعتُرف بربح أو خسارة بند غير نقدي في الدخل الشامل الآخر، كإعادة التقييم، فإن مكوّن فرق العملة يتبعه إلى الدخل الشامل الآخر.'
      ] },
      { p: 'والاستثناءات الرئيسية هي محاسبة التغطية وفق {lat}IFRS 9{/lat}، وفروق العملة على بند نقدي يمثل جزءًا من صافي الاستثمار في عملية أجنبية، وهذه تذهب إلى الدخل الشامل الآخر في القوائم المجمعة. ومعظم الشركات التجارية المستقلة في مصر والسعودية لا ينطبق عليها أي من الاستثناءين.' },
      { h2: 'فروق العملة المحققة وغير المحققة: هل يفرق المعيار بينهما؟' },
      { p: 'لا، ليس في الاعتراف. يُقصد عادة بالفرق "المحقق" ما نتج عن رصيد سُدد خلال الفترة بسعر مختلف، وبـ"غير المحقق" ما نتج عن رصيد ما زال مفتوحًا وأعيدت ترجمته بسعر الإقفال. والمعيار يضع الاثنين في الأرباح أو الخسائر. ومع ذلك يبقى التمييز مهمًا في ثلاثة مواضع: التقارير الإدارية لأن الأرباح غير المحققة قد تنعكس في الفترة التالية، والضريبة لأن معالجة فروق العملة ضريبيًا قد تتبع قواعد خاصة، وتوزيعات الأرباح حين يسأل مجلس الإدارة عن الجزء غير المحقق من الربح.' },
      { p: 'وفي مصر صدرت إرشادات خاصة بالمعالجة الضريبية لأرباح وخسائر فروق العملة، ومنها مذكرة {lat}Deloitte{/lat} عن المعالجة الضريبية لفروق العملة لعام {lat}2023{/lat}. لذا تعامل مع الموقف الضريبي كمسألة مستقلة عن القيد المحاسبي، وانقل أي فرق إلى [[blog/egypt-book-tax-adjustments/|التسويات الضريبية]] وإلى الضريبة المؤجلة.' },
      { h2: 'مثال توضيحي: رصيد مورد بالدولار عبر نهاية السنة' },
      { p: 'الأرقام التالية توضيحية فقط، ولا تمثل أسعار صرف فعلية في أي تاريخ.' },
      { table: {
        caption: 'مثال توضيحي: فاتورة مورد بمبلغ {lat}100,000{/lat} دولار لشركة مصرية عملة تعاملها الجنيه',
        head: ['التاريخ', 'الحدث', 'السعر (توضيحي)', 'المبلغ بالجنيه', 'القيد'],
        rows: [
          ['{lat}1{/lat} نوفمبر', 'استلام البضاعة وفاتورة بمبلغ {lat}100,000{/lat} دولار', '{lat}40.00{/lat}', '{lat}4,000,000{/lat}', 'من ح/ المخزون إلى ح/ الموردين {lat}4,000,000{/lat}'],
          ['{lat}31{/lat} ديسمبر', 'إعادة ترجمة رصيد المورد المفتوح في نهاية السنة', '{lat}45.00{/lat}', '{lat}4,500,000{/lat}', 'من ح/ خسائر فروق العملة إلى ح/ الموردين {lat}500,000{/lat} (غير محققة)'],
          ['{lat}15{/lat} فبراير', 'سداد الفاتورة', '{lat}47.00{/lat}', '{lat}4,700,000{/lat}', 'من ح/ الموردين {lat}4,500,000{/lat} ومن ح/ خسائر فروق العملة {lat}200,000{/lat} إلى ح/ البنك {lat}4,700,000{/lat} (محققة)']
        ]
      } },
      { p: 'يبقى المخزون بمبلغ {lat}4,000,000{/lat} جنيه لأنه بند غير نقدي، ولا يتحرك إلا رصيد المورد. وإن بيعت البضاعة قبل نهاية السنة تبقى تكلفة المبيعات أيضًا بالسعر التاريخي. ولهذا تُظهر الشركات ذات المديونيات الدولارية الكبيرة خسائر فروق عملة بعد التخفيض حتى لو بدا مجمل الربح جيدًا.' },
      { h2: 'ماذا فعلت الشركات المصرية بعد تحرك الجنيه؟' },
      { p: 'لجأت مصر إلى معالجات محاسبية مؤقتة واختيارية بعد التحركات الكبيرة للجنيه. ووفق الملف التعريفي لمصر لدى مؤسسة المعايير الدولية للتقرير المالي، طُبقت معالجة خاصة لترجمة العملات الأجنبية على تخفيضي {lat}2016{/lat} و{lat}2022{/lat} ومُدّت حتى نهاية {lat}2023{/lat}. وبصورة عامة سمحت هذه الملاحق للمنشآت المتأثرة، بشروط، بمعالجة فروق العملة على الالتزامات بالعملة الأجنبية المرتبطة بأصول ثابتة على نحو يختلف عن القاعدة الأساسية بالاعتراف بها في الأرباح أو الخسائر.' },
      { p: 'وفي {lat}2024{/lat} تطوران مهمان. الأول أن قرار رئيس مجلس الوزراء رقم {lat}636{/lat} لسنة {lat}2024{/lat} استبدل معيار المحاسبة المصري {lat}13{/lat} مع المعيارين {lat}17{/lat} و{lat}34{/lat}، وفق قائمة قرارات الهيئة العامة للرقابة المالية، بينما عالجت تعديلات مجلس معايير المحاسبة الدولية لعام {lat}2023{/lat} على {lat}IAS 21{/lat} بشأن عدم قابلية العملة للتبادل، السارية دوليًا من {lat}1{/lat} يناير {lat}2025{/lat}، حالة العملة التي لا يمكن تبادلها. والثاني أن الصحافة المصرية نشرت أن قرار رئيس مجلس الوزراء رقم {lat}1711{/lat} لسنة {lat}2024{/lat} أضاف ملحقًا اختياريًا جديدًا للمعيار {lat}13{/lat} للمنشآت التي لديها التزامات بالعملة الأجنبية مرتبطة بأصول ثابتة أو استثمارات عقارية أو أصول غير ملموسة، بتاريخ مرجعي هو {lat}6{/lat} مارس {lat}2024{/lat}. وتنشر الهيئة ملف القرار تحت رقم {lat}1171{/lat}، لذا تأكد من رقم القرار وشروطه وفتراته من نص الجريدة الرسمية قبل الاعتماد عليه.' },
      { ul: [
        'كل ملحق اختياري وله نطاقه، والمنشأة التي تستخدمه يجب أن تستوفي شروطه وتقدم الإفصاحات المطلوبة.',
        'للملاحق عادة آثار تتجاوز سنة الاستخدام، مثل أثرها على إهلاك الأصول التي عُدلت تكلفتها.',
        'هي معالجات مصرية خاصة، والشركة الأم السعودية أو الدولية التي تجمع شركة تابعة مصرية وفق المعايير الدولية تستبعدها في جدول التسوية عند التجميع.',
        'المعالجة الضريبية لا تتبع الخيار المحاسبي تلقائيًا، فاتفق عليها بشكل مستقل.'
      ] },
      { p: 'وبشكل منفصل، عدّل قرار الهيئة العامة للرقابة المالية رقم {lat}3061{/lat} لسنة {lat}2025{/lat}، المنشور في الجريدة الرسمية في {lat}6{/lat} يناير {lat}2026{/lat}، قرارًا سابقًا للهيئة بشأن تغيرات سعر الصرف. وتشير الملخصات المنشورة إلى أنه يخص شركات التأمين، ولم نطلع على نصه الكامل، فتحقق من انطباقه على منشأتك.' },
      { h2: 'وماذا عن المنشآت السعودية؟' },
      { p: 'تطبق المنشآت السعودية المعيار الدولي {lat}IAS 21{/lat} كما اعتمدته الهيئة السعودية للمراجعين والمحاسبين، دون ملاحق مؤقتة من النوع المصري. ولأن الريال مربوط بالدولار الأمريكي فإن الأرصدة الدولارية تولد عادة فروقًا صغيرة، وتتركز المخاطر الجوهرية في اليورو والجنيه الإسترليني والجنيه المصري وغيرها، وفي أرصدة المجموعة مع الشركات التابعة في الخارج. وعلى المجموعات المدرجة أن تضع المعيار {lat}IFRS 18{/lat} في الحسبان: فمن {lat}2027{/lat} تُصنف فروق العملة في فئة قائمة الدخل الخاصة بالبند الذي نشأت عنه، كما نشرح في [[blog/ifrs-18-saudi-companies-odoo/|دليل {lat}IFRS 18{/lat} للمنشآت السعودية]].' },
      { h2: 'ماذا يفحص المراجع في فروق العملة عند نهاية السنة؟' },
      { ol: [
        'مصدر سعر الإقفال وتاريخه (سعر البنك المركزي أو سعر سوق موثق) واتساق استخدامه في كل الدفاتر.',
        'تصنيف الحسابات إلى نقدية وغير نقدية، خاصة الدفعات المقدمة والتأمينات وأرصدة الشركات الشقيقة.',
        'اكتمال تشغيل إعادة التقييم: كل حساب نقدي بعملة أجنبية مشمول، ولا حساب غير نقدي فيه.',
        'منطق عكس القيود غير المحققة أو ترحيلها، حتى لا تتكرر في الفترة التالية.',
        'إن استُخدم ملحق مصري: أهلية المنشأة، ونص القرار، والحساب، والإفصاحات.'
      ] },
      { p: 'إعادة تقييم الأرصدة بالعملة الأجنبية من [[blog/year-end-adjusting-entries-audit-ready/|قيود التسوية في نهاية السنة]] المعتادة. وأهمية خطأ التصنيف تتوقف على حجمه مقارنة بـ[[blog/materiality-isa-320-threshold/|الأهمية النسبية]]، لكن سعر الإقفال الخاطئ يؤثر في كل الأرصدة الأجنبية دفعة واحدة.' },
      { quote: 'سعر الصرف معلن للجميع، والتقدير المهني في تحديد الأرصدة التي يجب أن تتحرك معه.' },
      { p: 'تُعد {lat}MFT{/lat} جداول إعادة تقييم العملات وتصنيف الحسابات والمطابقات للشركات المصرية، وتدعم المنشآت السعودية بمراجعات الجاهزية وإعداد {lat}Odoo{/lat} عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة، والسياسات المحاسبية يُتفق عليها مع مراجعك الخارجي المرخص.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لشركة بعينها.' }
    ],
    faq: [
      { q: 'هل تُعترف أرباح فروق العملة غير المحققة في قائمة الدخل؟', a: 'نعم. وفق {lat}IAS 21{/lat} ومعيار المحاسبة المصري {lat}13{/lat} يُعترف بفروق إعادة ترجمة البنود النقدية بسعر الإقفال في الأرباح أو الخسائر سواء سُدد الرصيد أم لا. والاستثناءات أساسًا هي محاسبة التغطية وصافي الاستثمار في عملية أجنبية.' },
      { q: 'هل الدفعة المقدمة للمورد بند نقدي؟', a: 'غالبًا لا. الدفعة التي تمنح حق استلام بضاعة أو خدمة بند غير نقدي يبقى بسعر تاريخ الدفع. أما التأمين المسترد بمبلغ ثابت من العملة الأجنبية فبند نقدي يعاد ترجمته.' },
      { q: 'ما سعر الصرف الذي يُستخدم في نهاية السنة؟', a: 'سعر الإقفال، أي سعر الصرف الفوري في نهاية الفترة. وثّق مصدره، مثل سعر البنك المركزي، وطبّقه باتساق على كل الأرصدة النقدية بالعملة الأجنبية.' },
      { q: 'هل ما زال بإمكان الشركات المصرية رسملة خسائر فروق العملة على القروض المرتبطة بالأصول؟', a: 'فقط إن سمح بذلك ملحق مؤقت لمعيار {lat}13{/lat} في حدود نطاقه وشروطه وفتراته. مُدّت معالجتا {lat}2016{/lat} و{lat}2022{/lat} حتى نهاية {lat}2023{/lat}، ونُشر عن ملحق في {lat}2024{/lat}، فتأكد من النص الحالي في الجريدة الرسمية مع مراجعك.' },
      { q: 'هل يغير المعيار {lat}IFRS 18{/lat} قياس فروق العملة؟', a: 'لا. يغير العرض لا القياس. ومن {lat}2027{/lat} يصنف فروق العملة في فئة قائمة الدخل الخاصة بالبند الذي نشأت عنه، لذا تحتاج فروق عملة القروض وفروق عملة الأرصدة التجارية إلى حسابات منفصلة.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IAS 21{/lat} آثار التغيرات في أسعار صرف العملات الأجنبية', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، خبر: متطلبات المحاسبة عند عدم قابلية العملة للتبادل (أغسطس {lat}2023{/lat})', url: 'https://www.ifrs.org/news-and-events/news/2023/08/iasb-sets-out-accounting-requirements-for-when-currency-not-exchangeable/' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي لمصر', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، قرار رئيس مجلس الوزراء رقم {lat}636{/lat} لسنة {lat}2024{/lat} بتعديل بعض أحكام معايير المحاسبة المصرية', url: 'https://fra.gov.eg/wp-content/uploads/2024/07/Decree-no-636_.pdf' },
      { label: 'الهيئة العامة للرقابة المالية، قرارات {lat}2024{/lat} الخاصة بمعايير المحاسبة المصرية', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'الهيئة العامة للرقابة المالية، قرار رئيس مجلس الوزراء بشأن ملحق المعيار {lat}13{/lat} (ملف باسم {lat}1171{/lat} لسنة {lat}2024{/lat})', url: 'https://fra.gov.eg/wp-content/uploads/2025/01/%D9%82%D8%B1%D8%A7%D8%B1-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D9%88%D8%B2%D8%B1%D8%A7%D8%A1-%D8%B1%D9%82%D9%85-1171-%D9%84%D8%B3%D9%86%D8%A9-2024.pdf' },
      { label: 'جريدة الدستور، قرار رئيس مجلس الوزراء رقم {lat}1711{/lat} لسنة {lat}2024{/lat} بإضافة ملحق إلى معيار المحاسبة المصري {lat}13{/lat}', url: 'https://www.dostor.org/4718573' },
      { label: 'الهيئة العامة للرقابة المالية، نص الجريدة الرسمية لقرار الهيئة رقم {lat}3061{/lat} لسنة {lat}2025{/lat}', url: 'https://fra.gov.eg/wp-content/uploads/2025/12/alamiria_2025_3061-1.pdf' },
      { label: '{lat}KPMG{/lat}، تعديلات {lat}IAS 21{/lat} بشأن عدم قابلية العملة للتبادل', url: 'https://assets.kpmg.com/content/dam/kpmg/xx/pdf/2023/08/isg-lack-of-exchangeability-printable.pdf' },
      { label: '{lat}Deloitte{/lat} الشرق الأوسط، المعالجة الضريبية لأرباح وخسائر فروق العملة لعام {lat}2023{/lat} (مصر)', url: 'https://www.deloitte.com/middle-east/en/services/tax/perspectives/tax-treatment-of-forex-gains-and-losses-differences-for-FY2023.html' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي للمملكة العربية السعودية (المعايير المعتمدة من الهيئة السعودية للمراجعين والمحاسبين)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/saudi-arabia-ifrs-profile.pdf' }
    ]
  }
};
