// 87. Egyptian Accounting Standards vs IFRS: the differences companies meet in practice, and how to bridge EAS figures to IFRS for a group
module.exports = {
  en: {
    slug: 'egyptian-accounting-standards-vs-ifrs',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing two audit lenses side by side, one over a process flow and one over the financial statements, with the evidence they share highlighted in cyan.' },
    date: '2026-04-30',
    updated: '2026-12-09',
    title: 'Egyptian Accounting Standards vs IFRS: the differences companies actually meet, and how to bridge them',
    metaTitle: 'Egyptian Accounting Standards vs IFRS: Key Differences',
    dek: 'Egypt applies Egyptian Accounting Standards, not IFRS. They are close, but not identical, and the gaps show up in group reporting, bank covenants and investor due diligence. Here are the differences finance teams meet in practice, as of December 2026, and how to build an EAS to IFRS bridge.',
    description: 'Egyptian Accounting Standards vs IFRS: who issues EAS, the main practical differences (profit share, revaluation, FX annexes, timing) and an IFRS bridge.',
    keywords: [
      'Egyptian Accounting Standards vs IFRS',
      'difference between EAS and IFRS',
      'Egyptian Accounting Standards 2015 amendments',
      'EAS to IFRS reconciliation for group reporting',
      'employee profit share EAS vs IAS 19',
      'Egypt IFRS adoption status',
      'IFRS as endorsed in Saudi Arabia vs EAS'
    ],
    about: ['Egyptian Accounting Standards (EAS)', 'IFRS Accounting Standards', 'Financial Regulatory Authority (FRA)', 'Ministry of Investment (Egypt)', 'Saudi Organization for Chartered and Professional Accountants (SOCPA)'],
    answer: 'Egyptian Accounting Standards vs IFRS: Egypt has not adopted IFRS; it applies Egyptian Accounting Standards, which the IFRS Foundation describes as close to IFRS but not identical or as comprehensive. In practice the main differences are employees’ profit share treated as a distribution, temporary FX annexes, later adoption of new IFRS, and local options issued by decree. Saudi companies apply IFRS as endorsed by SOCPA.',
    takeaways: [
      'Egypt applies Egyptian Accounting Standards (EAS), issued in 2015 and amended since then, including in 2019, 2023 and 2024; they are based on IFRS but are a separate national framework.',
      'Employees’ share of profits is a distribution of profit in equity under EAS, while under IFRS it is an employee benefit expense.',
      'Revaluation models were not permitted under EAS until 2023, when amendments introduced a revaluation model for fixed and intangible assets and a fair value option for investment property.',
      'New IFRS arrive in Egypt later and by decree: EAS 47, 48 and 49 (based on IFRS 9, 15 and 16) applied from 2021, years after their IFRS effective dates.',
      'Egypt has issued temporary, optional annexes, notably for exchange differences after devaluations, which have no IFRS equivalent and are reversed in an IFRS group bridge.',
      'Saudi companies apply IFRS as endorsed by SOCPA, so Egyptian subsidiaries of Saudi groups need a documented EAS to IFRS bridge each year.'
    ],
    body: [
      { p: 'A Saudi group buys an Egyptian company, or an Egyptian company raises money from an international fund, and the same question comes up: are these financial statements IFRS? The short answer is no. They are prepared under Egyptian Accounting Standards, which are built on IFRS but differ in specific places. Knowing exactly where saves weeks in due diligence and group reporting. This article sets out the differences companies meet in practice, as of 9 December 2026.' },
      { h2: 'Does Egypt use IFRS?' },
      { p: 'No. According to the IFRS Foundation’s Egypt jurisdiction profile, Egypt has not adopted IFRS Accounting Standards and applies Egyptian Accounting Standards (EAS), which are close to IFRS but not identical or as comprehensive. The profile records that the Standard Setting Committee decided not to adopt IFRS when it developed the 2015 EAS, which were later amended in 2019 and 2023. The profile was last updated in January 2024, so later changes are not reflected in it.' },
      { p: 'The Minister of Investment has authority to issue the standards, with the Financial Regulatory Authority (FRA) proposing amendments and issuing guidance; recent amendments have been issued by Prime Ministerial decree, for example Decree No. 636 of 2024, which replaced EAS 13, EAS 17 and EAS 34, and Decree No. 3527 of 2024 amending certain standards. In Saudi Arabia, by contrast, listed companies and other public interest entities apply IFRS as endorsed by SOCPA, which IFAC describes as IFRS as issued by the IASB plus requirements and disclosures SOCPA added to some standards, while non-public interest entities may apply the IFRS for SMEs Accounting Standard as adopted in the Kingdom.' },
      { h2: 'Egyptian Accounting Standards vs IFRS: what are the main differences in practice?' },
      { table: {
        caption: 'Egyptian Accounting Standards vs IFRS: differences companies meet in practice (as of 9 December 2026)',
        head: ['Area', 'EAS position', 'IFRS position', 'Practical effect'],
        rows: [
          ['Employees’ profit share', 'Recognised as a distribution of profit in equity, according to the IFRS Foundation profile', 'Employee benefit expense in profit or loss (IAS 19)', 'Profit before tax under EAS is higher than under IFRS by the profit share'],
          ['Revaluation of fixed and intangible assets', 'Not permitted until 2023; 2023 amendments introduced a revaluation model', 'Cost or revaluation model permitted (IAS 16, IAS 38)', 'Older EAS statements show cost only; check which model the company now uses'],
          ['Investment property', 'Fair value or cost model as a policy choice after the 2023 amendments, as described by the FRA; EAS 34 replaced in 2024', 'Fair value or cost model (IAS 40)', 'Policies are now closer, but check the transition and the current EAS 34 text'],
          ['Foreign exchange', 'EAS 13 base rule as IAS 21, plus temporary optional annexes after devaluations', 'IAS 21 only, no temporary relief', 'Annex adjustments are reversed in an IFRS bridge'],
          ['Financial instruments, revenue, leases', 'EAS 47, 48, 49 based on IFRS 9, 15, 16, applied from 2021; an annex to EAS 47 sets permitted ECL exceptions', 'IFRS 9 and 15 from 2018, IFRS 16 from 2019', 'Comparatives and transition adjustments differ for earlier years'],
          ['Insurance contracts', 'EAS 50, based on IFRS 17; the IFRS profile notes older insurance guidance superseded from July 2024', 'IFRS 17 from 2023', 'Mainly relevant to insurers and groups that own them'],
          ['Presentation (IFRS 18)', 'We have not seen an Egyptian standard equivalent to IFRS 18 as of 9 December 2026', 'IFRS 18 applies from 1 January 2027', 'Saudi parents will need to map Egyptian income statements to IFRS 18 categories']
        ]
      } },
      { h2: 'Why does employees’ profit share matter so much?' },
      { p: 'Egyptian companies distribute part of their profit to employees under the Companies Law framework. Under EAS this is treated as a distribution of profit, approved with the dividends, rather than an expense. Under IFRS it is an employee benefit, recognised as an expense in the period the service is rendered when there is a present obligation that can be measured reliably. For an IFRS group, the Egyptian subsidiary’s profit before tax is therefore overstated by the profit share, and an accrual is usually needed at year-end. The amount is often large enough to cross group [[blog/materiality-isa-320-threshold/|materiality]].' },
      { h2: 'How did the 2023 amendments on revaluation change things?' },
      { p: 'Until 2023, the IFRS Foundation profile notes, revaluation models for property, plant and equipment, intangible assets and investment property were not permitted under EAS. The 2023 amendments, as described by the FRA, introduced a revaluation model for fixed assets and intangible assets and a fair value model for investment property, so that an entity chooses between the fair value model and the cost model. This narrowed one of the largest historical gaps. Two cautions remain: the deferred tax and the tax treatment of revaluations should be assessed separately, and a revaluation adopted under EAS must still meet the IFRS requirements, such as regular revaluations of the whole class, if it is carried into IFRS group accounts.' },
      { h2: 'What about the temporary foreign exchange annexes?' },
      { p: 'After the currency moves of 2016 and 2022, Egypt issued optional annexes to EAS 13 that allowed affected companies, under conditions, to treat certain exchange differences on liabilities linked to assets differently from the base rule; the IFRS Foundation profile notes these were extended until the end of 2023. A further annex linked to the March 2024 move was reported in the Egyptian press under Prime Ministerial Decree No. 1711 of 2024. IFRS has no equivalent relief, so a company that used an annex must reverse its effects, including later depreciation, in the IFRS bridge. Our guide to [[blog/foreign-exchange-differences-ias-21/|foreign exchange differences under IAS 21 and EAS 13]] sets out the base rules and the verification points.' },
      { h2: 'Are there differences in the standards that are the same on paper?' },
      { p: 'Often the differences are not in the text but in practice and timing. EAS 47, 48 and 49 were based on IFRS 9, 15 and 16, but Al Borsa reported that their application was postponed to financial years beginning on 1 January 2021, so the transition adjustments and comparatives for 2018 to 2020 differ from those of an IFRS reporter. Annexes issued later, such as the annex to EAS 47 on permitted exceptions for measuring expected credit losses, can create further differences for specific entities. When the IASB amends a standard, the change does not apply in Egypt until a corresponding Egyptian amendment is issued, so the EAS text in force is always the reference.' },
      { p: 'Areas where the models are aligned still need checking in each file: [[blog/ifrs-16-leases/|leases under IFRS 16 and EAS 49]], [[blog/ifrs-9-expected-credit-loss/|expected credit losses under IFRS 9 and EAS 47]], [[blog/deferred-tax-ias-12/|deferred tax under IAS 12 and EAS 24]] and [[blog/inventory-net-realisable-value/|inventory net realisable value under IAS 2 and EAS 2]].' },
      { h2: 'How do you build an EAS to IFRS bridge for a group?' },
      { ol: [
        'Agree the group accounting manual: the IFRS policies the parent applies, including choices such as cost or revaluation models.',
        'List the known EAS to IFRS differences that apply to the subsidiary, starting with the table above, and add entity-specific items such as annexes used.',
        'Quantify each adjustment for the current year and the opening balance, including deferred tax on each adjustment.',
        'Prepare the reconciliation of equity and profit from EAS to IFRS, with a short explanation per line.',
        'Have the bridge reviewed by the group auditor before the group close, not after.',
        'Keep the bridge as a standing schedule, rolled forward each year, rather than rebuilt from scratch.',
        'For Saudi parents, map the IFRS figures to IFRS 18 categories from 2027, as explained in our [[blog/ifrs-18-saudi-companies-odoo/|IFRS 18 guide for Saudi companies]].'
      ] },
      { p: 'Where both ledgers run in Odoo, the bridge can be held as a separate adjustment journal or a separate company used only for group adjustments, so that the statutory EAS books are untouched and the IFRS adjustments remain traceable.' },
      { h2: 'What should Egyptian companies watch in 2027?' },
      { ul: [
        'Any Egyptian response to IFRS 18, which changes the international income statement from 1 January 2027.',
        'Further amendments by decree; the FRA lists recent decisions on its accounting standards pages.',
        'The new Egyptian auditing standards, which affect how auditors work rather than what the accounts say; see [[blog/egypt-new-auditing-standards-2027/|Egypt’s new auditing standards]].',
        'Whether further temporary annexes are issued if the exchange rate moves sharply again.'
      ] },
      { quote: 'EAS and IFRS share a grammar. The differences are in a handful of words, and those words decide the numbers.' },
      { p: 'MFT prepares EAS to IFRS bridges, reconciliations and group reporting packs for Egyptian subsidiaries, and supports Saudi groups with readiness reviews, internal audit support and Odoo multi-company configuration through our [[services/odoo-erp/|Odoo ERP team]]. MFT does not sign audit opinions; policy choices are agreed with your licensed external auditors in each country.' },
      { p: 'This article is general information as of 9 December 2026, not accounting advice for a specific company. Confirm current texts with the FRA and the Official Gazette before relying on a specific difference.' }
    ],
    faq: [
      { q: 'Are Egyptian Accounting Standards the same as IFRS?', a: 'No. Egypt applies its own Egyptian Accounting Standards, which are based on IFRS but are a separate framework issued by decree. The IFRS Foundation describes them as close to IFRS but not identical or as comprehensive.' },
      { q: 'What is the biggest difference between EAS and IFRS?', a: 'For most companies it is employees’ profit share, which EAS treats as a distribution of profit in equity and IFRS treats as an expense. Temporary FX annexes and the later timing of new standards are the other common differences.' },
      { q: 'Can an Egyptian company prepare IFRS financial statements?', a: 'Statutory statements in Egypt are prepared under EAS. A company can prepare additional IFRS statements or an IFRS reporting pack for a parent, lender or investor, usually by adjusting the EAS figures through a documented bridge.' },
      { q: 'Does Saudi Arabia use IFRS or local standards?', a: 'Listed companies and other public interest entities in Saudi Arabia apply IFRS as endorsed by SOCPA, which adds some requirements and disclosures. Non-public interest entities may apply the IFRS for SMEs Accounting Standard as adopted in the Kingdom.' },
      { q: 'Is there an Egyptian equivalent of IFRS 18?', a: 'As of 9 December 2026 we have not seen one. IFRS 18 applies internationally from 1 January 2027. Check the FRA’s announcements and the Official Gazette for any Egyptian amendment to EAS 1.' }
    ],
    sources: [
      { label: 'IFRS Foundation, Egypt jurisdiction profile', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'IFRS Foundation, use of IFRS Accounting Standards by jurisdiction: Egypt', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: 'Financial Regulatory Authority, Financial Reporting Standards (EAS amendments)', url: 'https://fra.gov.eg/en/?p=13760752' },
      { label: 'Financial Regulatory Authority, decisions made in 2024 (Egyptian Accounting Standards)', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'Financial Regulatory Authority, FRA Chairman keynote at ACCA’s 120th anniversary (30 January 2025)', url: 'https://fra.gov.eg/en/?p=13949281' },
      { label: 'Financial Regulatory Authority, Prime Ministerial Decree No. 636 of 2024 amending Egyptian Accounting Standards', url: 'https://fra.gov.eg/wp-content/uploads/2024/07/Decree-no-636_.pdf' },
      { label: 'Al Dostor, Prime Ministerial Decree No. 1711 of 2024 adding an annex to EAS 13', url: 'https://www.dostor.org/4718573' },
      { label: 'Al Borsa News, postponement of EAS 47, 48 and 49 to 1 January 2021 (23 September 2020)', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: 'IFAC, Saudi Arabia member profile (SOCPA, IFRS as endorsed and IFRS for SMEs)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' },
      { label: 'IFRS Foundation, IFRS 18 Presentation and Disclosure in Financial Statements', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/' }
    ]
  },
  ar: {
    slug: 'egyptian-accounting-standards-vs-ifrs',
    topic: 'audit',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر عدستي مراجعة متجاورتين، واحدة فوق مسار عملية وأخرى فوق القوائم المالية، مع الأدلة المشتركة بينهما مميزة باللون السماوي.' },
    date: '2026-04-30',
    updated: '2026-12-09',
    title: 'الفرق بين معايير المحاسبة المصرية والمعايير الدولية {lat}IFRS{/lat}: الفروق التي تواجهها الشركات فعلًا وكيف تُسوّى',
    metaTitle: 'الفرق بين معايير المحاسبة المصرية و {lat}IFRS{/lat}',
    dek: 'تطبق مصر معايير المحاسبة المصرية لا المعايير الدولية للتقرير المالي. المعياران متقاربان لكنهما غير متطابقين، وتظهر الفجوات في تقارير المجموعات وتعهدات البنوك والفحص النافي للجهالة. نعرض الفروق التي تواجهها الإدارات المالية عمليًا كما في ديسمبر {lat}2026{/lat}، وكيف تُبنى تسوية من المعايير المصرية إلى الدولية.',
    description: 'الفرق بين معايير المحاسبة المصرية و {lat}IFRS{/lat}: جهة الإصدار، وأهم الفروق العملية (حصة العاملين، إعادة التقييم، ملاحق العملة، التوقيت)، وتسوية المجموعة.',
    keywords: [
      'الفرق بين معايير المحاسبة المصرية والمعايير الدولية',
      'معايير المحاسبة المصرية و IFRS',
      'تعديلات معايير المحاسبة المصرية 2015',
      'حصة العاملين في الأرباح معايير المحاسبة المصرية',
      'هل تطبق مصر المعايير الدولية للتقرير المالي',
      'تسوية القوائم من المعايير المصرية إلى الدولية للمجموعة',
      'المعايير الدولية المعتمدة في السعودية'
    ],
    about: ['معايير المحاسبة المصرية', 'المعايير الدولية للتقرير المالي', 'الهيئة العامة للرقابة المالية', 'وزارة الاستثمار (مصر)', 'الهيئة السعودية للمراجعين والمحاسبين'],
    answer: 'الفرق بين معايير المحاسبة المصرية والمعايير الدولية {lat}IFRS{/lat}: لم تتبنَّ مصر المعايير الدولية، بل تطبق معايير محاسبة مصرية تصفها مؤسسة المعايير الدولية بأنها قريبة منها لكنها غير متطابقة ولا بالشمول نفسه. وأهم الفروق عمليًا معالجة حصة العاملين في الأرباح كتوزيع، والملاحق المؤقتة لفروق العملة، وتأخر تبني المعايير الجديدة، والخيارات المحلية الصادرة بقرارات. أما المنشآت السعودية فتطبق المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين.',
    takeaways: [
      'تطبق مصر معايير المحاسبة المصرية الصادرة في {lat}2015{/lat} والمعدلة بعدها، ومنها تعديلات {lat}2019{/lat} و{lat}2023{/lat} و{lat}2024{/lat}، وهي مبنية على المعايير الدولية لكنها إطار وطني مستقل.',
      'حصة العاملين في الأرباح توزيع للربح في حقوق الملكية وفق المعايير المصرية، بينما هي مصروف مزايا عاملين وفق المعايير الدولية.',
      'لم تكن نماذج إعادة التقييم مسموحة في المعايير المصرية حتى {lat}2023{/lat}، حين أُدخل نموذج إعادة التقييم للأصول الثابتة وغير الملموسة وخيار القيمة العادلة للاستثمار العقاري.',
      'تصل المعايير الدولية الجديدة إلى مصر لاحقًا وبقرار: المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} المبنية على {lat}IFRS 9{/lat} و{lat}15{/lat} و{lat}16{/lat} طُبقت من {lat}2021{/lat}، بعد سنوات من تواريخ سريانها الدولية.',
      'أصدرت مصر ملاحق مؤقتة اختيارية، أبرزها لفروق العملة بعد التخفيضات، ولا مقابل لها في المعايير الدولية، وتُستبعد في تسوية المجموعة.',
      'تطبق المنشآت السعودية المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، لذا تحتاج الشركات التابعة المصرية لمجموعات سعودية إلى تسوية موثقة كل سنة.'
    ],
    body: [
      { p: 'تشتري مجموعة سعودية شركة مصرية، أو تجمع شركة مصرية تمويلًا من صندوق دولي، فيتكرر السؤال نفسه: هل هذه القوائم وفق المعايير الدولية؟ الإجابة المختصرة لا. فهي معدة وفق معايير المحاسبة المصرية المبنية على المعايير الدولية لكنها تختلف في مواضع محددة، ومعرفة هذه المواضع بدقة توفر أسابيع في الفحص النافي للجهالة وفي تقارير المجموعة. يعرض هذا المقال الفروق التي تواجهها الشركات عمليًا، كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}.' },
      { h2: 'هل تطبق مصر المعايير الدولية للتقرير المالي؟' },
      { p: 'لا. وفق الملف التعريفي لمصر لدى مؤسسة المعايير الدولية للتقرير المالي، لم تتبنَّ مصر المعايير الدولية، وتطبق معايير المحاسبة المصرية القريبة منها لكن غير المتطابقة ولا بالشمول نفسه. ويذكر الملف أن لجنة إعداد المعايير قررت عدم تبني المعايير الدولية عند إعداد معايير {lat}2015{/lat} التي عُدلت لاحقًا في {lat}2019{/lat} و{lat}2023{/lat}. وآخر تحديث للملف كان في يناير {lat}2024{/lat}، فلا تنعكس فيه التغييرات اللاحقة.' },
      { p: 'ويملك وزير الاستثمار سلطة إصدار المعايير، وتقترح الهيئة العامة للرقابة المالية التعديلات وتصدر الإرشادات، وقد صدرت تعديلات حديثة بقرارات من رئيس مجلس الوزراء، مثل القرار رقم {lat}636{/lat} لسنة {lat}2024{/lat} الذي استبدل المعايير {lat}13{/lat} و{lat}17{/lat} و{lat}34{/lat}، والقرار رقم {lat}3527{/lat} لسنة {lat}2024{/lat} بتعديل بعض المعايير. وفي المقابل تطبق الشركات المدرجة والمنشآت ذات المصلحة العامة في السعودية المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، ويصفها الاتحاد الدولي للمحاسبين بأنها المعايير الصادرة عن المجلس الدولي مضافًا إليها متطلبات وإفصاحات أضافتها الهيئة إلى بعض المعايير، بينما يجوز للمنشآت غير ذات المصلحة العامة تطبيق المعيار الدولي للمنشآت الصغيرة والمتوسطة المعتمد في المملكة.' },
      { h2: 'ما أهم الفروق بين المعايير المصرية والدولية عمليًا؟' },
      { table: {
        caption: 'الفرق بين معايير المحاسبة المصرية والمعايير الدولية: فروق تواجهها الشركات عمليًا (كما في {lat}9{/lat} ديسمبر {lat}2026{/lat})',
        head: ['المجال', 'موقف المعايير المصرية', 'موقف المعايير الدولية', 'الأثر العملي'],
        rows: [
          ['حصة العاملين في الأرباح', 'توزيع للربح في حقوق الملكية وفق الملف التعريفي لمؤسسة المعايير الدولية', 'مصروف مزايا عاملين في الأرباح أو الخسائر {lat}(IAS 19){/lat}', 'الربح قبل الضريبة وفق المعايير المصرية أعلى منه وفق الدولية بمقدار الحصة'],
          ['إعادة تقييم الأصول الثابتة وغير الملموسة', 'غير مسموحة حتى {lat}2023{/lat}، ثم أدخلت تعديلات {lat}2023{/lat} نموذج إعادة التقييم', 'نموذج التكلفة أو إعادة التقييم ({lat}IAS 16{/lat} و {lat}IAS 38{/lat})', 'القوائم المصرية الأقدم بالتكلفة فقط، فتحقق من النموذج المطبق حاليًا'],
          ['الاستثمار العقاري', 'اختيار بين القيمة العادلة والتكلفة بعد تعديلات {lat}2023{/lat} كما تصفه الهيئة، واستُبدل المعيار {lat}34{/lat} في {lat}2024{/lat}', 'القيمة العادلة أو التكلفة {lat}(IAS 40){/lat}', 'السياسات أقرب الآن، لكن راجع الانتقال والنص الحالي للمعيار {lat}34{/lat}'],
          ['فروق العملة', 'القاعدة الأساسية في المعيار {lat}13{/lat} كما في {lat}IAS 21{/lat}، مع ملاحق مؤقتة اختيارية بعد التخفيضات', '{lat}IAS 21{/lat} فقط دون إعفاءات مؤقتة', 'تُستبعد آثار الملاحق في التسوية مع المعايير الدولية'],
          ['الأدوات المالية والإيراد والإيجار', 'المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} المبنية على {lat}IFRS 9{/lat} و{lat}15{/lat} و{lat}16{/lat} مطبقة من {lat}2021{/lat}، مع ملحق للمعيار {lat}47{/lat} يحدد استثناءات مسموحة في الخسائر المتوقعة', '{lat}IFRS 9{/lat} و{lat}15{/lat} من {lat}2018{/lat} و {lat}IFRS 16{/lat} من {lat}2019{/lat}', 'تختلف أرقام المقارنة وتسويات الانتقال للسنوات الأسبق'],
          ['عقود التأمين', 'المعيار {lat}50{/lat} المبني على {lat}IFRS 17{/lat}، ويذكر الملف التعريفي إحلاله محل إرشادات التأمين القديمة من يوليو {lat}2024{/lat}', '{lat}IFRS 17{/lat} من {lat}2023{/lat}', 'يهم أساسًا شركات التأمين والمجموعات المالكة لها'],
          ['العرض {lat}(IFRS 18){/lat}', 'لم نرَ معيارًا مصريًا مقابلًا لـ {lat}IFRS 18{/lat} حتى {lat}9{/lat} ديسمبر {lat}2026{/lat}', 'يسري {lat}IFRS 18{/lat} من {lat}1{/lat} يناير {lat}2027{/lat}', 'ستحتاج الشركات الأم السعودية إلى ربط قوائم الدخل المصرية بفئات {lat}IFRS 18{/lat}']
        ]
      } },
      { h2: 'لماذا تهم حصة العاملين في الأرباح إلى هذا الحد؟' },
      { p: 'توزع الشركات المصرية جزءًا من أرباحها على العاملين في إطار قانون الشركات. ووفق المعايير المصرية يُعامل ذلك كتوزيع للربح يُعتمد مع التوزيعات، لا كمصروف. أما وفق المعايير الدولية فهو منفعة للعاملين تُحمّل مصروفًا في الفترة التي تُقدم فيها الخدمة متى وُجد التزام حالي يمكن قياسه بموثوقية. لذا يكون ربح الشركة التابعة المصرية قبل الضريبة مبالغًا فيه بمقدار الحصة في قوائم المجموعة الدولية، ويلزم عادة استحقاق في نهاية السنة. وكثيرًا ما يكون المبلغ كبيرًا بما يتجاوز [[blog/materiality-isa-320-threshold/|الأهمية النسبية]] للمجموعة.' },
      { h2: 'كيف غيّرت تعديلات {lat}2023{/lat} مسألة إعادة التقييم؟' },
      { p: 'يذكر الملف التعريفي لمؤسسة المعايير الدولية أن نماذج إعادة التقييم للأصول الثابتة والأصول غير الملموسة والاستثمار العقاري لم تكن مسموحة في المعايير المصرية حتى {lat}2023{/lat}. ووفق وصف الهيئة العامة للرقابة المالية أدخلت تعديلات {lat}2023{/lat} نموذج إعادة التقييم للأصول الثابتة وغير الملموسة ونموذج القيمة العادلة للاستثمار العقاري، بحيث تختار المنشأة بين نموذج القيمة العادلة ونموذج التكلفة. وبذلك ضاقت إحدى أكبر الفجوات التاريخية. ويبقى تحفظان: يجب تقييم الضريبة المؤجلة والمعالجة الضريبية لإعادة التقييم بشكل منفصل، وإعادة التقييم المطبقة وفق المعايير المصرية يجب أن تستوفي متطلبات المعايير الدولية، مثل إعادة تقييم الفئة كاملة بانتظام، إن نُقلت إلى قوائم المجموعة.' },
      { h2: 'وماذا عن الملاحق المؤقتة لفروق العملة؟' },
      { p: 'بعد تحركات العملة في {lat}2016{/lat} و{lat}2022{/lat} أصدرت مصر ملاحق اختيارية للمعيار {lat}13{/lat} سمحت للشركات المتأثرة، بشروط، بمعالجة بعض فروق العملة على الالتزامات المرتبطة بالأصول على نحو يختلف عن القاعدة الأساسية، ويذكر الملف التعريفي أنها مُدت حتى نهاية {lat}2023{/lat}. ونشرت الصحافة المصرية عن ملحق آخر مرتبط بتحرك مارس {lat}2024{/lat} بقرار رئيس مجلس الوزراء رقم {lat}1711{/lat} لسنة {lat}2024{/lat}. ولا يوجد إعفاء مقابل في المعايير الدولية، فالشركة التي استخدمت ملحقًا يجب أن تستبعد آثاره، ومنها الإهلاك اللاحق، في التسوية مع المعايير الدولية. ويشرح دليلنا عن [[blog/foreign-exchange-differences-ias-21/|فروق العملة وفق {lat}IAS 21{/lat} والمعيار المصري {lat}13{/lat}]] القواعد الأساسية ونقاط التحقق.' },
      { h2: 'هل توجد فروق في معايير متطابقة على الورق؟' },
      { p: 'كثيرًا ما تكون الفروق في التطبيق والتوقيت لا في النص. فالمعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} مبنية على {lat}IFRS 9{/lat} و{lat}15{/lat} و{lat}16{/lat}، لكن جريدة البورصة نشرت أن تطبيقها أُجل إلى السنوات المالية التي تبدأ في {lat}1{/lat} يناير {lat}2021{/lat}، فتختلف تسويات الانتقال وأرقام المقارنة لسنوات {lat}2018{/lat} إلى {lat}2020{/lat} عن نظيرتها لدى من يطبق المعايير الدولية. والملاحق اللاحقة، مثل ملحق المعيار {lat}47{/lat} بشأن الاستثناءات المسموحة في قياس الخسائر الائتمانية المتوقعة، قد تنشئ فروقًا إضافية لمنشآت بعينها. وعندما يعدل المجلس الدولي معيارًا لا يسري التعديل في مصر حتى يصدر تعديل مصري مقابل، فالنص المصري النافذ هو المرجع دائمًا.' },
      { p: 'والمجالات المتوافقة في النموذج تحتاج مع ذلك إلى فحص في كل ملف: [[blog/ifrs-16-leases/|عقود الإيجار وفق {lat}IFRS 16{/lat} والمعيار المصري {lat}49{/lat}]]، و[[blog/ifrs-9-expected-credit-loss/|الخسائر الائتمانية المتوقعة وفق {lat}IFRS 9{/lat} والمعيار المصري {lat}47{/lat}]]، و[[blog/deferred-tax-ias-12/|الضريبة المؤجلة وفق {lat}IAS 12{/lat} والمعيار المصري {lat}24{/lat}]]، و[[blog/inventory-net-realisable-value/|صافي القيمة البيعية للمخزون وفق {lat}IAS 2{/lat} والمعيار المصري {lat}2{/lat}]].' },
      { h2: 'كيف تُبنى تسوية من المعايير المصرية إلى الدولية للمجموعة؟' },
      { ol: [
        'اتفق على دليل السياسات المحاسبية للمجموعة: السياسات الدولية التي تطبقها الشركة الأم، ومنها اختيارات مثل نموذج التكلفة أو إعادة التقييم.',
        'حصر الفروق المعروفة بين المعايير المصرية والدولية التي تنطبق على الشركة التابعة، بدءًا من الجدول أعلاه، وأضف البنود الخاصة بالمنشأة مثل الملاحق المستخدمة.',
        'احسب كل تسوية للسنة الحالية وللرصيد الافتتاحي، مع الضريبة المؤجلة على كل تسوية.',
        'أعد مطابقة حقوق الملكية والربح من المعايير المصرية إلى الدولية، مع شرح مختصر لكل سطر.',
        'اطلب مراجعة التسوية من مراجع المجموعة قبل إقفال المجموعة لا بعده.',
        'احتفظ بالتسوية كجدول دائم يُرحّل كل سنة بدل إعادة بنائه من الصفر.',
        'للشركات الأم السعودية: اربط الأرقام الدولية بفئات {lat}IFRS 18{/lat} من {lat}2027{/lat}، كما في [[blog/ifrs-18-saudi-companies-odoo/|دليل {lat}IFRS 18{/lat} للمنشآت السعودية]].'
      ] },
      { p: 'وإذا كانت الدفاتر على {lat}Odoo{/lat}، يمكن الاحتفاظ بالتسوية في دفتر يومية مستقل للتسويات أو في شركة مستقلة مخصصة لتسويات المجموعة، فتبقى الدفاتر القانونية وفق المعايير المصرية دون مساس وتبقى تسويات المعايير الدولية قابلة للتتبع.' },
      { h2: 'ماذا تراقب الشركات المصرية في {lat}2027{/lat}؟' },
      { ul: [
        'أي استجابة مصرية للمعيار {lat}IFRS 18{/lat} الذي يغير قائمة الدخل دوليًا من {lat}1{/lat} يناير {lat}2027{/lat}.',
        'تعديلات إضافية بقرارات، وتنشر الهيئة العامة للرقابة المالية القرارات الحديثة في صفحات معايير المحاسبة.',
        'معايير المراجعة المصرية الجديدة التي تؤثر في طريقة عمل المراجعين لا في مضمون القوائم، انظر [[blog/egypt-new-auditing-standards-2027/|معايير المراجعة المصرية الجديدة]].',
        'هل ستصدر ملاحق مؤقتة إضافية إن تحرك سعر الصرف بحدة مرة أخرى.'
      ] },
      { quote: 'المعايير المصرية والدولية تتكلمان اللغة نفسها، والفروق في كلمات قليلة، لكن هذه الكلمات هي التي تحدد الأرقام.' },
      { p: 'تُعد {lat}MFT{/lat} تسويات المعايير المصرية إلى الدولية والمطابقات وحزم تقارير المجموعة للشركات التابعة المصرية، وتدعم المجموعات السعودية بمراجعات الجاهزية ودعم التدقيق الداخلي وإعداد {lat}Odoo{/lat} متعدد الشركات عبر [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat}]]. ولا توقّع {lat}MFT{/lat} آراء مراجعة، والسياسات يُتفق عليها مع مراجعيك الخارجيين المرخصين في كل دولة.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}9{/lat} ديسمبر {lat}2026{/lat}، وليس استشارة محاسبية لشركة بعينها. تأكد من النصوص الحالية لدى الهيئة العامة للرقابة المالية والجريدة الرسمية قبل الاعتماد على أي فرق بعينه.' }
    ],
    faq: [
      { q: 'هل معايير المحاسبة المصرية هي نفسها المعايير الدولية؟', a: 'لا. تطبق مصر معايير محاسبة مصرية مبنية على المعايير الدولية لكنها إطار مستقل يصدر بقرارات. وتصفها مؤسسة المعايير الدولية بأنها قريبة منها لكنها غير متطابقة ولا بالشمول نفسه.' },
      { q: 'ما أكبر فرق بين المعايير المصرية والدولية؟', a: 'لمعظم الشركات هو حصة العاملين في الأرباح، التي تعاملها المعايير المصرية كتوزيع للربح في حقوق الملكية وتعاملها الدولية كمصروف. ومن الفروق الشائعة الأخرى الملاحق المؤقتة لفروق العملة وتأخر توقيت المعايير الجديدة.' },
      { q: 'هل يمكن لشركة مصرية إعداد قوائم وفق المعايير الدولية؟', a: 'القوائم القانونية في مصر تُعد وفق المعايير المصرية. ويمكن للشركة إعداد قوائم إضافية وفق المعايير الدولية أو حزمة تقارير لشركة أم أو مقرض أو مستثمر، عادة بتسوية الأرقام المصرية عبر جدول موثق.' },
      { q: 'هل تطبق السعودية المعايير الدولية أم معايير محلية؟', a: 'تطبق الشركات المدرجة والمنشآت ذات المصلحة العامة في السعودية المعايير الدولية المعتمدة من الهيئة السعودية للمراجعين والمحاسبين، مع بعض المتطلبات والإفصاحات الإضافية. ويجوز للمنشآت غير ذات المصلحة العامة تطبيق المعيار الدولي للمنشآت الصغيرة والمتوسطة المعتمد في المملكة.' },
      { q: 'هل يوجد معيار مصري مقابل لـ {lat}IFRS 18{/lat}؟', a: 'حتى {lat}9{/lat} ديسمبر {lat}2026{/lat} لم نرَ معيارًا مقابلًا. يسري {lat}IFRS 18{/lat} دوليًا من {lat}1{/lat} يناير {lat}2027{/lat}، فتابع إعلانات الهيئة العامة للرقابة المالية والجريدة الرسمية لأي تعديل مصري على المعيار {lat}1{/lat}.' }
    ],
    sources: [
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، الملف التعريفي لمصر', url: 'https://www.ifrs.org/content/dam/ifrs/publications/jurisdictions/pdf-profiles/egypt-ifrs-profile.pdf' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، استخدام المعايير حسب الدولة: مصر', url: 'https://www.ifrs.org/use-around-the-world/use-of-ifrs-standards-by-jurisdiction/view-jurisdiction/egypt/' },
      { label: 'الهيئة العامة للرقابة المالية، معايير التقرير المالي (تعديلات معايير المحاسبة المصرية)', url: 'https://fra.gov.eg/en/?p=13760752' },
      { label: 'الهيئة العامة للرقابة المالية، قرارات {lat}2024{/lat} الخاصة بمعايير المحاسبة المصرية', url: 'https://fra.gov.eg/en/?p=13760728' },
      { label: 'الهيئة العامة للرقابة المالية، كلمة رئيس الهيئة في الذكرى {lat}120{/lat} لجمعية {lat}ACCA{/lat} ({lat}30{/lat} يناير {lat}2025{/lat})', url: 'https://fra.gov.eg/en/?p=13949281' },
      { label: 'الهيئة العامة للرقابة المالية، قرار رئيس مجلس الوزراء رقم {lat}636{/lat} لسنة {lat}2024{/lat} بتعديل بعض أحكام معايير المحاسبة المصرية', url: 'https://fra.gov.eg/wp-content/uploads/2024/07/Decree-no-636_.pdf' },
      { label: 'جريدة الدستور، قرار رئيس مجلس الوزراء رقم {lat}1711{/lat} لسنة {lat}2024{/lat} بإضافة ملحق إلى معيار المحاسبة المصري {lat}13{/lat}', url: 'https://www.dostor.org/4718573' },
      { label: 'جريدة البورصة، تأجيل تطبيق المعايير {lat}47{/lat} و{lat}48{/lat} و{lat}49{/lat} إلى {lat}1{/lat} يناير {lat}2021{/lat} ({lat}23{/lat} سبتمبر {lat}2020{/lat})', url: 'https://alborsaanews.com/2020/09/23/1385208' },
      { label: 'الاتحاد الدولي للمحاسبين، الملف التعريفي للسعودية (المعايير الدولية المعتمدة والمعيار الدولي للمنشآت الصغيرة والمتوسطة)', url: 'https://www.ifac.org/about-ifac/membership/profile/saudi-arabia' },
      { label: 'مؤسسة المعايير الدولية للتقرير المالي، المعيار {lat}IFRS 18{/lat} العرض والإفصاح في القوائم المالية', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/' }
    ]
  }
};
