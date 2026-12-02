// أكاديمية SEG 09: liquidity_and_going_concern. المصدر: catalog.py @649e283f، axes: cash_flow, cash_flow_forecast, going_concern, financial_distress.
module.exports = { ar: {
  slug: 'academy-liquidity-going-concern',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-12',
  title: 'تقرير السيولة والاستمرارية: هل شركتك تقدر تكمّل تدفع التزاماتها؟',
  metaTitle: 'تقرير السيولة والاستمرارية: شركتك تقدر تكمّل تدفع؟',
  dek: 'الشركة بتكسب على الورق، بس الخزنة بتقول كلام تاني.',
  description: 'تقرير السيولة والاستمرارية في {lat}SEG{/lat}: حقوق ملكية سالبة، عجز رأس المال العامل، خسائر نص رأس المال، شهور النقدية، تركّز المدينين، ونماذج التعثّر.',
  keywords: [
    'تحليل السيولة للشركات',
    'مؤشرات الاستمرارية',
    'حقوق ملكية سالبة',
    'خسائر وصلت نص رأس المال',
    'عجز رأس المال العامل',
    'نموذج ألتمان للتعثر'
  ],
  about: ['مبدأ الاستمرارية', 'معيار المراجعة الدولي {lat}ISA 570{/lat}', 'رأس المال العامل', 'نموذج {lat}Altman Z-score{/lat}', '{lat}Odoo{/lat}'],
  answer: 'تقرير السيولة والاستمرارية بيجاوب على سؤال واحد: الشركة تقدر تكمّل تدفع التزاماتها؟ بيقرا الأرصدة والتدفقات من {lat}Odoo{/lat} ويطلّعلك مؤشرات الاستمرارية ونماذج التعثّر وتوقّع التدفق، كل مؤشر بشدّته ودليله.',
  takeaways: [
    'حقوق الملكية السالبة أعلى مؤشر شدّة في التقرير: حرج.',
    'الخسائر المتراكمة لما توصل نص رأس المال بتتعلّم بشدّة عالية.',
    'النقدية اللي تغطي أقل من 3 شهور إنفاق مؤشر، والحد ده افتراضي قابل للضبط.',
    'نماذج التعثّر مش بتتحسب على فترة أقصر من 90 يوم.'
  ],
  body: [
    { p: 'الشركة بتكسب على الورق، بس الخزنة بتقول كلام تاني.' },
    { p: 'صاحب الشركة مش محتاج قائمة دخل بس، محتاج يعرف: الفلوس هتكفّي؟ تقرير السيولة والاستمرارية في {lat}Standard Enterprise Governance (SEG){/lat} من {lat}MFT{/lat} بيجمع التدفق النقدي، والتدفق المتوقّع على 30 و60 و90 يوم، ومؤشرات الاستمرارية، ونماذج التنبؤ بالتعثّر في تقرير واحد. ده أهم 6 حاجات بيكشفها.' },
    { h2: '1. حقوق ملكية سالبة (شدّة حرجة)' },
    { p: 'لما الالتزامات تبقى أكبر من الأصول، حقوق الملكية بتطلع بالسالب. ده مؤشر استمرارية جوهري حسب معيار {lat}ISA 570{/lat}. السؤال: الشركاء عارفين، وفيه خطة تمويل أو زيادة رأس مال؟' },
    { h2: '2. عجز في رأس المال العامل (شدّة عالية)' },
    { p: 'الالتزامات المتداولة أكبر من الأصول المتداولة. يعني اللي عليك تدفعه قريب أكبر من اللي في إيدك أو هيتحصّل قريب. السؤال: هسدّ الفرق ده منين في الشهور الجاية؟' },
    { h2: '3. خسائر متراكمة وصلت نص رأس المال (شدّة عالية)' },
    { p: 'التقرير بيقارن الخسائر المتراكمة برصيد حساب رأس المال، ولو وصلت 50% بيعلّمها، لأن قانون الشركات في مصر ونظام الشركات في السعودية بيربطوا الحالة دي بإجراء من الجمعية العامة. ورأس المال بيتعرف من اسم الحساب، فلازم يتطابق مع السجل التجاري. السؤال: رأس المال المدفوع عندي متسجّل صح؟' },
    { h2: '4. النقدية تكفي كام شهر؟ (شدّة متوسطة)' },
    { p: 'التقرير بيقسم رصيد النقدية على صافي الإنفاق الشهري، ولو الناتج أقل من 3 شهور بيعلّمه. الحد ده افتراضي قابل للضبط ومش منصوص في المعيار، والحساب على أساس الاستحقاق مش التحصيل الفعلي. السؤال: لو المبيعات وقفت شهرين، هقدر أدفع المرتبات؟' },
    { h2: '5. تركّز المدينين (شدّة عالية)' },
    { p: 'في توقّع التدفق، لو أكبر عميل مدين بيمثّل أكتر من 40% من أرصدة العملاء، التقرير بيعلّمه، لأن تعثّر عميل واحد بيقلب التوقّع كله. السؤال: لو العميل ده اتأخر، خطتي إيه؟' },
    { h2: '6. نماذج التنبؤ بالتعثّر' },
    { p: 'التقرير بيحسب ثلاث نماذج معروفة: {lat}Altman Z\'\'{/lat} و{lat}Springate{/lat} و{lat}Zmijewski{/lat}. كل نموذج بيحط الشركة في منطقة: آمن، رمادي، أو متعثّر، والمتعثّر شدّته حرجة. ولو الفترة أقصر من 90 يوم، النماذج مش بتتحسب والتقرير بيقولك ليه، عشان غياب الملاحظة مايتقريش إن المخاطر قليلة. السؤال: النماذج متفقة ولا مختلفة؟' },
    { h2: 'ليه ده مهم' },
    { p: 'الشركة ممكن تكون كسبانة ومع ذلك تقع لو الفلوس خلصت. البنك بيسأل عن السيولة، والمراجع الخارجي بيسأل عن الاستمرارية، والشركاء بيسألوا عن الاتنين. لما تشوف المؤشرات دي بدري، بيبقى عندك وقت تتصرّف: تمويل، تحصيل، أو تأجيل مصروف.' },
    { h2: 'إزاي تقرا التقرير' },
    { p: 'ابدأ بالحرج والعالي. كل مؤشر بيطلع بالأرقام اللي اتحسب منها والحسابات اللي اتقرت، وأي حد افتراضي مكتوب إنه افتراضي. وهتلاقي جنبهم مؤشر الخسائر المتكررة: خسارة في الفترة وفي الفترة اللي قبلها، شدّته عالية، وبتنزل لمتوسطة لو الفترتين أقصر من 90 يوم لأنهم مايكفوش يثبتوا نمط. والمؤشر سؤال يستاهل فحص، مش حكم إن الشركة متعثّرة.' },
    { h2: 'نفّذها النهاردة' },
    { p: 'افتح الميزانية في {lat}Odoo{/lat} على آخر يوم في الشهر. اجمع الأصول المتداولة واطرح منها الالتزامات المتداولة. بعدها خد رصيد البنوك والخزنة واقسمه على متوسط مصروفاتك الشهرية في آخر 3 شهور. الرقمين دول في 15 دقيقة هيقولولك إنت فين.' },
    { p: 'التقرير ده واحد من 22 تقرير في {lat}SEG{/lat}، بيقرا {lat}Odoo{/lat} بصلاحية قراءة بس، ولكل ملاحظة دليلها. وتقدر تبدأ من النهاردة بـ[[https://app.seg-audit.com/ar/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-liquidity-going-concern|فحص مجاني لميزان شركتك]].' }
  ],
  faq: [
    { q: 'إيه أخطر مؤشر في تقرير السيولة والاستمرارية؟', a: 'حقوق الملكية السالبة، وشدّتها حرجة. معناها إن الالتزامات أكبر من الأصول، وده مؤشر استمرارية جوهري حسب معيار {lat}ISA 570{/lat}.' },
    { q: 'حد الـ3 شهور نقدية ده من المعيار؟', a: 'لأ. ده حد افتراضي في التقرير وقابل للضبط، ومش منصوص في المعيار. والحساب على أساس الاستحقاق، مش التحصيل الفعلي.' },
    { q: 'ليه نماذج التعثّر ما اتحسبتش عندي؟', a: 'لأن الفترة أقصر من 90 يوم، والنماذج محتاجة فترة أطول عشان تبقى ليها معنى. التقرير بيقولك كده صراحة، عشان غياب الملاحظة مايتقريش إن المخاطر قليلة.' },
    { q: 'الخسائر لما توصل نص رأس المال، أعمل إيه؟', a: 'قانون الشركات في مصر ونظام الشركات في السعودية بيربطوا الحالة دي بإجراء من الجمعية العامة. ارجع لمستشارك القانوني، واتأكد إن رأس المال المدفوع متسجّل صح على السيستم ومطابق للسجل التجاري.' }
  ]
}, en: {
  slug: 'academy-liquidity-going-concern',
  topic: 'audit',
  author: 'ahmed',
  reviewer: 'practice',
  date: '2026-11-12',
  title: 'Liquidity and Going Concern Report: Can Your Company Keep Paying Its Obligations?',
  metaTitle: 'Liquidity and Going Concern Indicators from Odoo',
  dek: 'The company is profitable on paper, but the cash position tells another story.',
  description: 'How the SEG liquidity and going concern report reads Odoo: negative equity, working capital deficit, losses at half of capital, cash runway and distress models.',
  keywords: [
    'going concern indicators checklist',
    'liquidity analysis for companies',
    'ISA 570 going concern',
    'negative equity going concern',
    'losses reaching half of share capital',
    'Altman Z score Springate Zmijewski'
  ],
  about: ['Going concern', 'ISA 570 Going Concern', 'Working capital', 'Altman Z-score', 'Odoo'],
  answer: 'The liquidity and going concern report answers one question: can the company keep paying its obligations? It reads balances and cash flows from Odoo and presents going concern indicators, financial distress models and a 30, 60 and 90 day cash flow forecast, each with its severity and evidence. Negative equity is its most serious indicator, at critical severity.',
  takeaways: [
    'Negative equity is the highest severity indicator in the report: critical.',
    'Accumulated losses that reach half of share capital are flagged at high severity.',
    'Cash covering less than 3 months of spending is an indicator, and that limit is an adjustable default.',
    'Distress models are not calculated for a period shorter than 90 days.'
  ],
  body: [
    { p: 'The company is profitable on paper, but the cash position tells another story.' },
    { p: 'An owner needs more than an income statement. The real question is whether the cash will be enough. The liquidity and going concern report in Standard Enterprise Governance (SEG), from MFT, brings together cash flow, a forecast over 30, 60 and 90 days, going concern indicators and financial distress prediction models in a single report. Here are the six things it reveals that matter most.' },
    { h2: 'What does the liquidity and going concern report flag?' },
    { h3: '1. Negative equity (critical severity)' },
    { p: 'When liabilities exceed assets, equity turns negative. Under ISA 570, this is a significant going concern indicator. The question: do the partners know, and is there a plan for funding or a capital increase?' },
    { h3: '2. A working capital deficit (high severity)' },
    { p: 'Current liabilities exceed current assets. In other words, what you must pay soon is greater than what you hold or will collect soon. The question: where will the gap be covered from over the coming months?' },
    { h3: '3. Accumulated losses at half of share capital (high severity)' },
    { p: 'The report compares accumulated losses with the share capital account balance and flags them when they reach 50%, because Egypt’s Companies Law and Saudi Arabia’s Companies Law both tie this situation to action by the general assembly. Share capital is identified from the account name, so it must match the commercial register. The question: is our paid-up capital recorded correctly?' },
    { h3: '4. How many months will cash last? (medium severity)' },
    { p: 'The report divides the cash balance by net monthly spending and flags a result below 3 months. That limit is an adjustable default, not a requirement of the standard, and the calculation is on an accrual basis rather than actual collections. The question: if sales stopped for two months, could we still pay salaries? A [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]] is the natural next step once this indicator appears.' },
    { h3: '5. Concentration of receivables (high severity)' },
    { p: 'In the cash flow forecast, if the largest customer accounts for more than 40% of customer balances, the report flags it, because one customer’s default would overturn the whole forecast. The question: if this customer pays late, what is the plan?' },
    { h3: '6. Financial distress prediction models' },
    { p: 'The report calculates three well-known models: Altman Z’’, Springate and Zmijewski. Each places the company in a zone: safe, grey or distressed, and the distressed zone carries critical severity. If the period is shorter than 90 days, the models are not calculated and the report says why, so that the absence of a finding is not read as low risk. The question: do the models agree or disagree?' },
    { h2: 'Why do liquidity and going concern indicators matter?' },
    { p: 'A company can be profitable and still fail if the cash runs out. The bank asks about liquidity, the external auditor asks about going concern, and the partners ask about both. Seeing these indicators early gives you time to act: arrange funding, accelerate collections or defer spending. Many owner-managed businesses find that a [[blog/virtual-cfo-vs-full-time-cfo/|virtual CFO]] is the practical way to keep this view current.' },
    { h2: 'How to read the report' },
    { p: 'Start with critical and high. Each indicator shows the figures it was calculated from and the accounts that were read, and any default limit is labelled as a default. Alongside them you will find the recurring losses indicator: a loss in the current period and in the period before, at high severity, reduced to medium when both periods are shorter than 90 days, because they are too short to establish a pattern. An indicator is a question worth examining, not a conclusion that the company is in distress.' },
    { h2: 'The practical step (do it today)' },
    { p: 'Open the balance sheet in Odoo as at the last day of the month. Add up current assets and subtract current liabilities. Then take your bank and cash balances and divide them by average monthly spending over the last 3 months. In 15 minutes, those two numbers will tell you where you stand.' },
    { p: 'This report is one of 22 reports in SEG. It reads Odoo with read-only access, and every finding comes with its evidence. You can start today with [[https://app.seg-audit.com/en/signup?utm_source=blog&utm_medium=academy&utm_campaign=academy-nov-2026&utm_content=academy-liquidity-going-concern|a free check of your company’s ledger]].' }
  ],
  faq: [
    { q: 'What is the most serious indicator in the liquidity and going concern report?', a: 'Negative equity, at critical severity. It means liabilities exceed assets, which ISA 570 treats as a significant going concern indicator.' },
    { q: 'Is the 3 month cash threshold set by the auditing standard?', a: 'No. It is an adjustable default in the report and is not prescribed by the standard. The calculation is on an accrual basis, not actual cash collections.' },
    { q: 'Why were the distress models not calculated for my company?', a: 'Because the period is shorter than 90 days, which is too short for the models to be meaningful. The report states this explicitly, so the absence of a finding is not read as low risk.' },
    { q: 'What should we do when losses reach half of share capital?', a: 'Egypt’s Companies Law and Saudi Arabia’s Companies Law both link this situation to action by the general assembly, so take legal advice promptly. Also confirm that paid-up capital is recorded correctly in Odoo and matches the commercial register.' }
  ],
  imageHook: ['Profitable on paper', 'But the cash tells another story']
} };
