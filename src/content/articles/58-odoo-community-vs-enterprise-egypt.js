// 58. Odoo Community vs Enterprise in Egypt: ETA e-invoicing availability, USB signing, e-receipt, apps, support, upgrades, hosting and long-run cost
module.exports = {
  en: {
    slug: 'odoo-community-vs-enterprise-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a purchase order passing approval steps, a second approver above the threshold, and the released order in cyan.' },
    date: '2026-04-17',
    updated: '2026-12-08',
    title: 'Odoo Community vs Enterprise in Egypt: ETA integration, support and long-run cost',
    metaTitle: 'Odoo Community vs Enterprise in Egypt: ETA and Cost',
    dek: 'The Community edition has no licence fee, and Odoo’s ETA e-invoicing connector is part of its open-source code. So why do many Egyptian companies still choose Enterprise? The answer lies in apps, support, upgrades, hosting and total cost, and in how ETA signing will run in the edition you pick.',
    description: 'Odoo Community vs Enterprise for Egyptian companies: ETA e-invoicing availability, USB signing, e-receipt, apps, support, upgrades, hosting and long-run cost.',
    keywords: [
      'Odoo Community vs Enterprise Egypt',
      'Odoo Community ETA e-invoice',
      'Odoo Enterprise Egypt',
      'is Odoo Community free',
      'Odoo ETA integration Community edition',
      'switch Odoo Community to Enterprise'
    ],
    about: [
      'Odoo Community',
      'Odoo Enterprise',
      'Egyptian Tax Authority (ETA) e-invoicing',
      'l10n_eg_edi_eta module',
      'Odoo Enterprise Subscription Agreement'
    ],
    answer: 'Both Odoo editions can integrate with Egypt’s ETA e-invoicing, because the official connector, l10n_eg_edi_eta, is published under LGPL-3 in Odoo’s open-source code. The differences lie elsewhere. Enterprise adds Enterprise-only apps, Odoo’s hosting options, bug fixing, support and an upgrade service under the subscription. Community has no licence fee but leaves hosting, upgrades and support to you or your partner. Confirm how USB signing will work in either edition before you choose.',
    takeaways: [
      'Odoo’s ETA e-invoicing module (l10n_eg_edi_eta) is in the open-source Community code under LGPL-3, available from Odoo 15.0, so ETA e-invoicing is not by itself a reason to buy Enterprise.',
      'Signing is the practical question. Odoo documents signing through a USB token and its Windows virtual IoT, so test this end to end on ETA’s preproduction portal in the edition you choose.',
      'Odoo’s Egypt documentation covers e-invoicing only. In either edition, scope the e-receipt solution separately.',
      'The Enterprise subscription includes bug fixing, support for standard features and an upgrade service for covered versions (the three most recent major versions, per Odoo’s agreement).',
      'Community saves the licence fee but moves hosting, upgrades and support onto you or your partner. Compare total cost over several years instead of the first-year invoice alone.'
    ],
    body: [
      { p: 'The choice between Odoo Community and Odoo Enterprise is usually framed as free versus paid. For an Egyptian company the more useful question is what each edition makes you responsible for, especially around ETA e-invoicing, upgrades and support. The comparison below draws on Odoo’s documentation, source code and Enterprise agreement as of 8 December 2026. For the full cost model, read [[blog/odoo-implementation-cost-egypt/|how much Odoo costs in Egypt]].' },
      { h2: 'What is the difference between Odoo Community and Enterprise?' },
      { p: 'Odoo Community is the open-source edition, published under LGPL-3, with no per-user licence fee. Odoo Enterprise is the subscription edition, priced per user per month on the plans shown at odoo.com/pricing. It adds Enterprise-only apps and features, Odoo’s hosting options (Odoo Online, and Odoo.sh or on-premise on the Custom plan), and the services defined in Odoo’s Enterprise Subscription Agreement. Odoo publishes the list of Enterprise-only apps and features. Check it against the apps your processes need, because that list often decides the question more than the licence fee does.' },
      {
        table: {
          caption: 'Odoo Community vs Enterprise for an Egyptian company (as of 8 December 2026)',
          head: ['Point', 'Community', 'Enterprise'],
          rows: [
            [
              'Licence',
              'LGPL-3, no per-user fee',
              'Subscription per user per month (plans on odoo.com/pricing)'
            ],
            [
              'ETA e-invoicing connector',
              'Yes: l10n_eg_edi_eta is in the open-source code',
              'Yes: same module'
            ],
            [
              'USB signing',
              'Documented route uses Odoo’s Windows virtual IoT. Confirm how it will run in your database',
              'Same documented route, within the subscription'
            ],
            [
              'E-receipt (B2C)',
              'Not in Odoo’s Egypt documentation, scope separately',
              'Not in Odoo’s Egypt documentation, scope separately'
            ],
            [
              'Apps',
              'Community apps only',
              'Community plus Enterprise-only apps and features (for example Odoo Studio on the Custom plan)'
            ],
            [
              'Hosting',
              'Your own server or a third-party cloud',
              'Odoo Online; Odoo.sh or on-premise on the Custom plan'
            ],
            [
              'Bug fixing and support',
              'From your partner or your team',
              'Odoo SA bug fixing and support for standard features under the agreement, directly or through a partner'
            ],
            [
              'Version upgrades',
              'Done by your partner or your team',
              'Upgrade service for covered versions, which you then validate'
            ]
          ]
        }
      },
      { h2: 'Is ETA e-invoicing available in Odoo Community?' },
      { p: 'Yes, in terms of code. Odoo’s Egypt documentation lists two modules for the Egyptian localization: l10n_eg (the accounting localization) and l10n_eg_edi_eta (the ETA e-invoicing integration). It states that Egyptian e-invoicing is available from Odoo 15.0. In Odoo’s public source code for versions 17.0, 18.0 and 19.0, the l10n_eg_edi_eta manifest declares the LGPL-3 licence and depends only on standard accounting modules. The connector itself is therefore not an Enterprise-only feature.' },
      { p: 'The configuration work is the same in both editions. You register Odoo as an ERP on the ETA portal to get the client ID and secrets, and test on preproduction. You then configure a sales journal per branch with its ETA branch ID and activity code, code products with GS1 or EGS codes, and check tax codes. The most frequent mistakes are covered in [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoice mistakes in Odoo]].' },
      { h2: 'USB signing, the open question in Community' },
      { p: 'Each person who signs invoices needs a USB key, which Odoo’s documentation says can be obtained from ETA or Egypt Trust. Odoo documents the signing route through its Windows virtual IoT. You install it on a Windows computer and copy the proxy access token shown for Egypt. You then register the USB key in Odoo under Accounting, Thumb Drive, with its PIN and the token, and fetch the certificate.' },
      { p: 'Here the edition can matter in practice. The ETA thumb drive configuration is part of the open-source ETA module, but the IoT app that manages gateways from the database is not in Odoo’s public Community source. Odoo’s IoT documentation also sets conditions for a gateway’s HTTPS certificate that include an ongoing Odoo subscription. Odoo’s documentation does not spell out how the Egyptian signing flow behaves in a Community database. Do not assume. Before you sign the contract, ask your partner to show signing working end to end on ETA’s preproduction portal, in the edition and hosting you will use.' },
      { h2: 'E-receipt needs separate scoping in both editions' },
      { p: 'ETA’s e-receipt system for sales to final consumers is separate from e-invoicing, with its own requirements. As of 8 December 2026, Odoo’s Egypt documentation covers e-invoicing only. If you are obliged to issue e-receipts from a point of sale, the solution will be a third-party app or custom work in either edition. Evaluate it like any custom code: who maintains it, how it is tested, and what happens at the next Odoo version. See [[blog/egypt-e-receipt-b2c/|the Egyptian e-receipt system]] for the obligation itself.' },
      { h2: 'What the Enterprise subscription adds beyond apps' },
      { p: 'Odoo’s Enterprise Subscription Agreement defines three services that matter to a finance team:' },
      {
        ul: [
          'Bug fixing: Odoo SA commits to reasonable efforts to remedy bugs in the software and covered extra modules, and to start handling submissions within two business days.',
          'Support: unlimited tickets for bugs and for guidance on standard features. Development and customisation questions need a separate agreement.',
          'Upgrade service: technical conversion of the database to a newer version for covered versions. The agreement defines those as the three most recently released major versions, with one major version released per year. The customer must validate the upgraded database.'
        ]
      },
      { p: 'Custom modules are not covered unless they are covered extra modules under the agreement, so customisation still adds upgrade work in Enterprise. Our [[blog/odoo-20-upgrade-plan-17-18-19/|Odoo upgrade plan]] shows what that work involves.' },
      { h2: 'Long-run cost, line by line' },
      { p: 'Compare total cost over the whole period you expect to keep the system. The first year is only part of it. The licence line favours Community. Most other lines move cost from Odoo to you or your partner.' },
      {
        table: {
          caption: 'Where the cost sits in each edition',
          head: ['Cost line', 'Community', 'Enterprise'],
          rows: [
            ['Licence', 'None', 'Per user per month'],
            [
              'Hosting and backups',
              'Your server or cloud, run by you or a partner',
              'Included on Odoo Online; your choice on the Custom plan'
            ],
            [
              'Missing features',
              'Built or bought as custom or third-party modules, then maintained',
              'Covered where an Enterprise app exists'
            ],
            [
              'Upgrades',
              'Partner or internal project at each version',
              'Upgrade service plus validation and custom-module work'
            ],
            [
              'Support',
              'Partner retainer or internal team',
              'Odoo support for standard features, plus partner for the rest'
            ],
            [
              'ETA integration',
              'Same configuration work, signing route to confirm',
              'Same configuration work within the documented route'
            ]
          ]
        }
      },
      { h2: 'Which edition fits which Egyptian company?' },
      { p: 'Community tends to fit when the processes are covered by Community apps and the ETA signing route has been proven on preproduction. It also needs a capable technical team, in-house or contracted, to host, secure and upgrade the system. Enterprise tends to fit when the company needs Enterprise-only apps, wants Odoo’s hosting and upgrade service, or prefers to keep fewer technical responsibilities in-house. In both cases, the finance controls matter more than the edition: user roles, approvals and segregation of duties, described in [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].' },
      { h2: 'Can you start on Community and move to Enterprise later?' },
      { p: 'Yes. Odoo documents switching an on-premise Community installation to Enterprise: back up the database, install the Enterprise modules, update the database and enter the subscription code. Treat it as a small project. Test it on a copy, check custom and third-party modules, and retest ETA signing afterwards. Our [[blog/odoo-accounting-implementation-steps/|Odoo accounting implementation steps]] apply either way.' },
      { p: 'MFT’s [[services/odoo-erp/|Odoo ERP team]] can review your processes and ETA obligations and recommend an edition before you commit, and we will tell you when Community is enough.' },
      { p: 'This article is general information as of 8 December 2026, not advice for a specific company. Check Odoo’s current documentation, agreement and pricing.' }
    ],
    faq: [
      { q: 'Does Odoo Community support ETA e-invoicing?', a: 'The official connector, l10n_eg_edi_eta, is part of Odoo’s open-source code under LGPL-3, from Odoo 15.0. Configuration is the same as in Enterprise. Confirm how USB signing will run in your Community database and test it on ETA’s preproduction portal.' },
      { q: 'Is Odoo Community really free?', a: 'The licence is free. Hosting, implementation, ETA configuration, support, upgrades and any custom modules for missing features still cost money, and the responsibility for them sits with you or your partner.' },
      { q: 'Does Odoo Enterprise include upgrades?', a: 'The Enterprise Subscription Agreement includes an upgrade service for covered versions, defined as the three most recent major versions. Odoo converts the database and you validate it. Custom modules may need their own work.' },
      { q: 'Does either edition include e-receipt?', a: 'Odoo’s Egypt documentation covers e-invoicing only, as of 8 December 2026. E-receipt from a point of sale needs a third-party app or custom work in either edition. Scope it separately.' },
      { q: 'Can we switch from Community to Enterprise?', a: 'Yes. Odoo documents the switch for on-premise installations: back up, install the Enterprise modules, update the database and enter the subscription code. Test on a copy first and recheck integrations, including ETA signing.' }
    ],
    sources: [
      { label: 'Odoo documentation 19.0, Egypt fiscal localization (modules, ETA e-invoicing, USB authentication)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'Odoo source code, l10n_eg_edi_eta module manifest (LGPL-3)', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg_edi_eta/__manifest__.py' },
      { label: 'Odoo documentation 19.0, Connect an IoT system (HTTPS certificate eligibility)', url: 'https://www.odoo.com/documentation/19.0/applications/general/iot/connect.html' },
      { label: 'Odoo, Odoo Enterprise Subscription Agreement (bug fixing, support, upgrade services, covered versions)', url: 'https://www.odoo.com/documentation/19.0/legal/terms/enterprise.html' },
      { label: 'Odoo documentation 19.0, Switch from Community to Enterprise', url: 'https://www.odoo.com/documentation/19.0/administration/on_premise/community_to_enterprise.html' },
      { label: 'Odoo, Pricing', url: 'https://www.odoo.com/pricing' },
      { label: 'Egyptian Tax Authority, eInvoicing and eReceipt SDK', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  },
  ar: {
    slug: 'odoo-community-vs-enterprise-egypt',
    topic: 'odoo',
    author: 'ahmed',
    reviewer: 'practice',
    image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر أمر شراء يمر بخطوات الاعتماد، مع معتمد ثانٍ فوق حد الصلاحية، والأمر المعتمد باللون السماوي.' },
    date: '2026-04-17',
    updated: '2026-12-08',
    title: 'أودو {lat}(Odoo){/lat} {lat}Community{/lat} أم {lat}Enterprise{/lat} في مصر: الربط مع منظومة الفاتورة الإلكترونية والدعم والتكلفة على المدى الطويل',
    metaTitle: 'أودو {lat}(Odoo){/lat} {lat}Community{/lat} أم {lat}Enterprise{/lat} في مصر؟',
    dek: 'إصدار {lat}Community{/lat} بلا رسوم ترخيص، ووحدة الربط مع منظومة الفاتورة الإلكترونية جزء من كوده المفتوح. فلماذا تختار شركات مصرية كثيرة {lat}Enterprise{/lat}؟ الجواب في التطبيقات والدعم والترقيات والاستضافة والتكلفة الكلية، وفي طريقة عمل التوقيع بالتوكن في الإصدار الذي تختاره.',
    description: 'أودو {lat}Community{/lat} أم {lat}Enterprise{/lat} للشركات المصرية: ربط الفاتورة الإلكترونية، والتوقيع بالتوكن، والإيصال الإلكتروني، والتطبيقات، والدعم، والترقيات، والتكلفة.',
    keywords: [
      'أودو كوميونيتي ولا انتربرايز',
      'أودو كوميونيتي الفاتورة الإلكترونية',
      'أودو إنتربرايز مصر',
      'هل أودو كوميونيتي مجاني',
      'ربط أودو بالفاتورة الإلكترونية كوميونيتي',
      'التحويل من أودو كوميونيتي إلى إنتربرايز'
    ],
    about: [
      '{lat}Odoo Community{/lat}',
      '{lat}Odoo Enterprise{/lat}',
      'منظومة الفاتورة الإلكترونية لمصلحة الضرائب المصرية',
      'وحدة {lat}l10n_eg_edi_eta{/lat}',
      'اتفاقية اشتراك {lat}Odoo Enterprise{/lat}'
    ],
    answer: 'يستطيع إصدارا أودو كلاهما الربط مع منظومة الفاتورة الإلكترونية المصرية، فوحدة الربط الرسمية {lat}l10n_eg_edi_eta{/lat} منشورة بترخيص {lat}LGPL-3{/lat} في الكود المفتوح لـ{lat}Odoo{/lat}. والفروق في مواضع أخرى. يضيف {lat}Enterprise{/lat} تطبيقات حصرية، وخيارات الاستضافة لدى {lat}Odoo{/lat}، وإصلاح الأخطاء والدعم وخدمة الترقية ضمن الاشتراك. أما {lat}Community{/lat} فلا يحمل رسوم ترخيص لكنه يترك الاستضافة والترقيات والدعم لك أو لشريكك. وتأكد من طريقة التوقيع بالتوكن في أي من الإصدارين قبل الاختيار.',
    takeaways: [
      'وحدة الفاتورة الإلكترونية المصرية في {lat}Odoo{/lat} {lat}(l10n_eg_edi_eta){/lat} موجودة في كود {lat}Community{/lat} المفتوح بترخيص {lat}LGPL-3{/lat} ومتاحة منذ الإصدار {lat}15.0{/lat}، فالفاتورة الإلكترونية وحدها ليست سببًا لشراء {lat}Enterprise{/lat}.',
      'التوقيع هو السؤال العملي. يوثق {lat}Odoo{/lat} التوقيع بتوكن {lat}USB{/lat} عبر {lat}Windows virtual IoT{/lat}، فاختبر ذلك من البداية إلى النهاية على بوابة ما قبل الإنتاج لدى المصلحة في الإصدار الذي تختاره.',
      'توثيق {lat}Odoo{/lat} لمصر يغطي الفاتورة الإلكترونية فقط. وفي أي من الإصدارين حدد حل الإيصال الإلكتروني منفصلًا.',
      'يشمل اشتراك {lat}Enterprise{/lat} إصلاح الأخطاء، والدعم في الخصائص القياسية، وخدمة ترقية للإصدارات المشمولة (أحدث ثلاثة إصدارات رئيسية وفق اتفاقية {lat}Odoo{/lat}).',
      'يوفر {lat}Community{/lat} رسوم الترخيص لكنه ينقل الاستضافة والترقيات والدعم إليك أو إلى شريكك. فقارن التكلفة الكلية على عدة سنوات بدل الاكتفاء بفاتورة السنة الأولى.'
    ],
    body: [
      { p: 'يُطرح الاختيار بين أودو {lat}Community{/lat} وأودو {lat}Enterprise{/lat} عادةً كاختيار بين المجاني والمدفوع. لكن السؤال الأنفع للشركة المصرية هو: ما الذي يجعلك كل إصدار مسؤولًا عنه، خصوصًا في الفاتورة الإلكترونية والترقيات والدعم. وتعتمد المقارنة التالية على توثيق {lat}Odoo{/lat} وكوده المصدري واتفاقية اشتراك {lat}Enterprise{/lat} حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}. ولنموذج التكلفة الكامل اقرأ [[blog/odoo-implementation-cost-egypt/|كم تكلفة أودو في مصر]].' },
      { h2: 'ما الفرق بين أودو {lat}Community{/lat} و{lat}Enterprise{/lat}؟' },
      { p: 'أودو {lat}Community{/lat} هو الإصدار مفتوح المصدر المنشور بترخيص {lat}LGPL-3{/lat} بلا رسم ترخيص لكل مستخدم. وأودو {lat}Enterprise{/lat} هو إصدار الاشتراك، بسعر لكل مستخدم شهريًا وفق الباقات المعروضة على {lat}odoo.com/pricing{/lat}. ويضيف تطبيقات وخصائص حصرية، وخيارات الاستضافة لدى {lat}Odoo{/lat} ({lat}Odoo Online{/lat}، و{lat}Odoo.sh{/lat} أو الخادم الخاص في باقة {lat}Custom{/lat})، والخدمات المحددة في اتفاقية اشتراك {lat}Odoo Enterprise{/lat}. وتنشر {lat}Odoo{/lat} قائمة التطبيقات والخصائص الحصرية لإصدار {lat}Enterprise{/lat}، فقارنها بالتطبيقات التي تحتاجها عملياتك. فهذه القائمة تحسم السؤال في الغالب أكثر مما يحسمه رسم الترخيص.' },
      {
        table: {
          caption: 'أودو {lat}Community{/lat} مقابل {lat}Enterprise{/lat} لشركة مصرية (حتى {lat}8{/lat} ديسمبر {lat}2026{/lat})',
          head: ['النقطة', '{lat}Community{/lat}', '{lat}Enterprise{/lat}'],
          rows: [
            [
              'الترخيص',
              '{lat}LGPL-3{/lat} بلا رسم لكل مستخدم',
              'اشتراك لكل مستخدم شهريًا (الباقات على {lat}odoo.com/pricing{/lat})'
            ],
            [
              'وحدة الربط مع منظومة الفاتورة الإلكترونية',
              'نعم: {lat}l10n_eg_edi_eta{/lat} موجودة في الكود المفتوح',
              'نعم: الوحدة نفسها'
            ],
            [
              'التوقيع بتوكن {lat}USB{/lat}',
              'المسار الموثق يستخدم {lat}Windows virtual IoT{/lat} من {lat}Odoo{/lat}. تأكد من طريقة عمله في قاعدة بياناتك',
              'المسار الموثق نفسه، ضمن الاشتراك'
            ],
            [
              'الإيصال الإلكتروني',
              'غير موجود في توثيق {lat}Odoo{/lat} لمصر، ويُحدد منفصلًا',
              'غير موجود في توثيق {lat}Odoo{/lat} لمصر، ويُحدد منفصلًا'
            ],
            [
              'التطبيقات',
              'تطبيقات {lat}Community{/lat} فقط',
              'تطبيقات {lat}Community{/lat} مع التطبيقات والخصائص الحصرية (مثل {lat}Odoo Studio{/lat} في باقة {lat}Custom{/lat})'
            ],
            [
              'الاستضافة',
              'خادمك الخاص أو سحابة طرف ثالث',
              '{lat}Odoo Online{/lat}؛ و{lat}Odoo.sh{/lat} أو الخادم الخاص في باقة {lat}Custom{/lat}'
            ],
            [
              'إصلاح الأخطاء والدعم',
              'من شريكك أو فريقك',
              'إصلاح الأخطاء والدعم في الخصائص القياسية من {lat}Odoo{/lat} وفق الاتفاقية، مباشرة أو عبر شريك'
            ],
            [
              'ترقية الإصدارات',
              'ينفذها شريكك أو فريقك',
              'خدمة ترقية للإصدارات المشمولة، وأنت تعتمد النتيجة'
            ]
          ]
        }
      },
      { h2: 'هل الفاتورة الإلكترونية متاحة في أودو {lat}Community{/lat}؟' },
      { p: 'نعم، من حيث الكود. فتوثيق {lat}Odoo{/lat} لمصر يذكر وحدتين للحزمة المحلية المصرية: {lat}l10n_eg{/lat} (الحزمة المحاسبية) و{lat}l10n_eg_edi_eta{/lat} (الربط مع منظومة الفاتورة الإلكترونية). وينص على أن الفاتورة الإلكترونية المصرية متاحة منذ الإصدار {lat}15.0{/lat}. وفي الكود المصدري العام لـ{lat}Odoo{/lat} للإصدارات {lat}17.0{/lat} و{lat}18.0{/lat} و{lat}19.0{/lat} يعلن ملف تعريف وحدة {lat}l10n_eg_edi_eta{/lat} ترخيص {lat}LGPL-3{/lat}، ولا يعتمد إلا على وحدات محاسبية قياسية. فوحدة الربط نفسها ليست خاصية حصرية لإصدار {lat}Enterprise{/lat}.' },
      { p: 'وأعمال الإعداد واحدة في الإصدارين. تبدأ بتسجيل {lat}Odoo{/lat} كنظام {lat}ERP{/lat} على بوابة المصلحة للحصول على معرّف العميل والرموز السرية، ثم الاختبار على بيئة ما قبل الإنتاج. ويلي ذلك إعداد دفتر مبيعات لكل فرع برقم الفرع وكود النشاط، وتكويد الأصناف بأكواد {lat}GS1{/lat} أو {lat}EGS{/lat}، ومراجعة أكواد الضرائب. وأكثر الأخطاء شيوعًا مشروحة في مقال [[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفاتورة الإلكترونية في {lat}Odoo{/lat}]].' },
      { h2: 'كيف يعمل التوقيع بالتوكن، وهل يهم الإصدار؟' },
      { p: 'يحتاج كل من يوقّع الفواتير إلى مفتاح {lat}USB{/lat}، يذكر توثيق {lat}Odoo{/lat} أنه يمكن الحصول عليه من المصلحة أو من {lat}Egypt Trust{/lat}. ويوثق {lat}Odoo{/lat} مسار التوقيع عبر {lat}Windows virtual IoT{/lat}. تثبته على جهاز يعمل بنظام {lat}Windows{/lat} وتنسخ رمز الوصول المخصص لمصر الظاهر في صفحته. ثم تسجل مفتاح {lat}USB{/lat} في {lat}Odoo{/lat} من قائمة المحاسبة تحت بند {lat}Thumb Drive{/lat} برقمه السري والرمز، ثم تستدعي الشهادة.' },
      { p: 'وهنا قد يهم الإصدار عمليًا. فإعداد التوكن جزء من وحدة الفاتورة الإلكترونية المفتوحة، لكن تطبيق {lat}IoT{/lat} الذي يدير البوابات من قاعدة البيانات غير موجود في كود {lat}Community{/lat} العام. ويضع توثيق {lat}IoT{/lat} لدى {lat}Odoo{/lat} شروطًا لحصول البوابة على شهادة {lat}HTTPS{/lat} منها وجود اشتراك {lat}Odoo{/lat} ساري. ولا يوضح توثيق {lat}Odoo{/lat} كيف يعمل مسار التوقيع المصري في قاعدة بيانات {lat}Community{/lat}. فلا تفترض شيئًا. اطلب من شريكك قبل توقيع العقد أن يريك التوقيع يعمل من البداية إلى النهاية على بوابة ما قبل الإنتاج لدى المصلحة، في الإصدار والاستضافة اللذين ستستخدمهما.' },
      { h2: 'الإيصال الإلكتروني خارج توثيق {lat}Odoo{/lat} لمصر' },
      { p: 'منظومة الإيصال الإلكتروني للمبيعات للمستهلك النهائي مستقلة عن الفاتورة الإلكترونية، ولها متطلباتها. وحتى {lat}8{/lat} ديسمبر {lat}2026{/lat} يغطي توثيق {lat}Odoo{/lat} لمصر الفاتورة الإلكترونية فقط. فإن كنت ملزمًا بإصدار إيصالات إلكترونية من نقاط البيع فسيكون الحل تطبيقًا لطرف ثالث أو تطويرًا خاصًا في أي من الإصدارين. وقيّمه كأي كود مخصص: من يصونه، وكيف يُختبر، وماذا يحدث عند الإصدار التالي من {lat}Odoo{/lat}. وانظر [[blog/egypt-e-receipt-b2c/|منظومة الإيصال الإلكتروني]] للالتزام نفسه.' },
      { h2: 'ما يضيفه اشتراك {lat}Enterprise{/lat} غير التطبيقات' },
      { p: 'تحدد اتفاقية اشتراك {lat}Odoo Enterprise{/lat} ثلاث خدمات تهم الإدارة المالية:' },
      {
        ul: [
          'إصلاح الأخطاء: تلتزم {lat}Odoo{/lat} ببذل جهد معقول لمعالجة أخطاء البرنامج والوحدات الإضافية المشمولة، وببدء التعامل مع البلاغات خلال يومي عمل.',
          'الدعم: عدد غير محدود من التذاكر للأخطاء وللإرشاد في استخدام الخصائص القياسية. أما أسئلة التطوير والتخصيص فتحتاج اتفاقًا منفصلًا.',
          'خدمة الترقية: التحويل الفني لقاعدة البيانات إلى إصدار أحدث للإصدارات المشمولة. وتعرّفها الاتفاقية بأنها أحدث ثلاثة إصدارات رئيسية، مع صدور إصدار رئيسي واحد كل عام. وعلى العميل التحقق من قاعدة البيانات بعد الترقية واعتمادها.'
        ]
      },
      { p: 'والوحدات المخصصة غير مشمولة ما لم تكن وحدات إضافية مشمولة وفق الاتفاقية، فالتخصيص يضيف أعمال ترقية حتى في {lat}Enterprise{/lat}. ويوضح مقال [[blog/odoo-20-upgrade-plan-17-18-19/|خطة ترقية أودو]] ما يتضمنه هذا العمل.' },
      { h2: 'التكلفة على المدى الطويل بندًا بندًا' },
      { p: 'قارن التكلفة الكلية على المدة التي تتوقع أن تحتفظ فيها بالنظام كلها، فالسنة الأولى جزء منها فقط. وبند الترخيص يرجّح {lat}Community{/lat}، بينما تنقل معظم البنود الأخرى التكلفة من {lat}Odoo{/lat} إليك أو إلى شريكك.' },
      {
        table: {
          caption: 'أين تقع التكلفة في كل إصدار',
          head: ['بند التكلفة', '{lat}Community{/lat}', '{lat}Enterprise{/lat}'],
          rows: [
            ['الترخيص', 'لا يوجد', 'لكل مستخدم شهريًا'],
            [
              'الاستضافة والنسخ الاحتياطي',
              'خادمك أو سحابتك، تديرها أنت أو شريك',
              'مشمولة في {lat}Odoo Online{/lat}؛ وباختيارك في باقة {lat}Custom{/lat}'
            ],
            [
              'الخصائص الناقصة',
              'تُطوَّر أو تُشترى كوحدات مخصصة أو لطرف ثالث، ثم تُصان',
              'مغطاة حيث يوجد تطبيق {lat}Enterprise{/lat}'
            ],
            [
              'الترقيات',
              'مشروع لدى الشريك أو الفريق الداخلي عند كل إصدار',
              'خدمة الترقية مع التحقق وأعمال الوحدات المخصصة'
            ],
            [
              'الدعم',
              'عقد مع شريك أو فريق داخلي',
              'دعم {lat}Odoo{/lat} في الخصائص القياسية، مع شريك لما عداها'
            ],
            [
              'الربط مع المنظومة',
              'أعمال الإعداد نفسها، ومسار التوقيع يحتاج تأكيدًا',
              'أعمال الإعداد نفسها ضمن المسار الموثق'
            ]
          ]
        }
      },
      { h2: 'أي إصدار يناسب أي شركة مصرية؟' },
      { p: 'يناسب {lat}Community{/lat} غالبًا حين تغطي تطبيقاته العمليات المطلوبة، ويكون مسار التوقيع قد ثبت نجاحه على بيئة ما قبل الإنتاج. ويلزم معهما فريق فني قادر على الاستضافة والتأمين والترقية، من داخل الشركة أو بالتعاقد. ويناسب {lat}Enterprise{/lat} غالبًا حين تحتاج الشركة تطبيقات حصرية، أو تريد استضافة {lat}Odoo{/lat} وخدمة الترقية، أو تفضل تقليل المسؤوليات الفنية داخلها. وفي الحالتين تهم الرقابة المالية أكثر من الإصدار: أدوار المستخدمين والاعتمادات والفصل بين المهام، كما في [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].' },
      { h2: 'البدء بـ{lat}Community{/lat} ثم الانتقال إلى {lat}Enterprise{/lat} ممكن' },
      { p: 'يوثق {lat}Odoo{/lat} تحويل تثبيت {lat}Community{/lat} على خادم خاص إلى {lat}Enterprise{/lat}: نسخة احتياطية من قاعدة البيانات، ثم تثبيت وحدات {lat}Enterprise{/lat}، ثم تحديث قاعدة البيانات، ثم إدخال كود الاشتراك. وتعامل معه كمشروع صغير، فاختبره على نسخة، وراجع الوحدات المخصصة ووحدات الطرف الثالث، وأعد اختبار التوقيع مع المنظومة بعده. وتنطبق [[blog/odoo-accounting-implementation-steps/|خطوات تطبيق الحسابات على {lat}Odoo{/lat}]] في الحالتين.' },
      { p: 'يستطيع [[services/odoo-erp/|فريق {lat}Odoo ERP{/lat} في {lat}MFT{/lat}]] مراجعة عملياتك والتزاماتك أمام المصلحة والتوصية بالإصدار المناسب قبل أن تلتزم، وسنخبرك حين يكفي {lat}Community{/lat}.' },
      { p: 'هذا المقال معلومات عامة كما في {lat}8{/lat} ديسمبر {lat}2026{/lat}، وليس مشورة لشركة بعينها. فراجع التوثيق والاتفاقية والتسعير الحالية لدى {lat}Odoo{/lat}.' }
    ],
    faq: [
      { q: 'هل يدعم أودو {lat}Community{/lat} الفاتورة الإلكترونية المصرية؟', a: 'وحدة الربط الرسمية {lat}l10n_eg_edi_eta{/lat} جزء من الكود المفتوح لـ{lat}Odoo{/lat} بترخيص {lat}LGPL-3{/lat} منذ الإصدار {lat}15.0{/lat}، والإعداد مثل {lat}Enterprise{/lat}. تأكد من طريقة التوقيع بالتوكن في قاعدة بيانات {lat}Community{/lat}، واختبرها على بوابة ما قبل الإنتاج لدى المصلحة.' },
      { q: 'هل أودو {lat}Community{/lat} مجاني فعلًا؟', a: 'الترخيص مجاني. أما الاستضافة والتنفيذ وإعداد الربط مع المنظومة والدعم والترقيات وأي وحدات مخصصة للخصائص الناقصة فكلها تكلف مالًا، والمسؤولية عنها عليك أو على شريكك.' },
      { q: 'هل يشمل أودو {lat}Enterprise{/lat} الترقيات؟', a: 'تتضمن اتفاقية اشتراك {lat}Enterprise{/lat} خدمة ترقية للإصدارات المشمولة، وهي أحدث ثلاثة إصدارات رئيسية. تحوّل {lat}Odoo{/lat} قاعدة البيانات، وتعتمدها أنت، وقد تحتاج الوحدات المخصصة إلى عمل مستقل.' },
      { q: 'هل يتضمن أي من الإصدارين الإيصال الإلكتروني؟', a: 'يغطي توثيق {lat}Odoo{/lat} لمصر الفاتورة الإلكترونية فقط حتى {lat}8{/lat} ديسمبر {lat}2026{/lat}. والإيصال الإلكتروني من نقاط البيع يحتاج تطبيقًا لطرف ثالث أو تطويرًا خاصًا في أي من الإصدارين، فحدده منفصلًا.' },
      { q: 'هل نستطيع التحويل من {lat}Community{/lat} إلى {lat}Enterprise{/lat}؟', a: 'نعم. يوثق {lat}Odoo{/lat} التحويل للتثبيت على خادم خاص: نسخة احتياطية، ثم تثبيت وحدات {lat}Enterprise{/lat}، ثم تحديث قاعدة البيانات، ثم إدخال كود الاشتراك. اختبر على نسخة أولًا وأعد فحص الربط، بما فيه التوقيع مع المنظومة.' }
    ],
    sources: [
      { label: 'توثيق {lat}Odoo 19.0{/lat}، الحزمة المحلية لمصر (الوحدات، والفاتورة الإلكترونية، والتوقيع بـ{lat}USB{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/egypt.html' },
      { label: 'الكود المصدري لـ{lat}Odoo{/lat}، ملف تعريف وحدة {lat}l10n_eg_edi_eta{/lat} (ترخيص {lat}LGPL-3{/lat})', url: 'https://github.com/odoo/odoo/blob/19.0/addons/l10n_eg_edi_eta/__manifest__.py' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، ربط نظام {lat}IoT{/lat} (شروط شهادة {lat}HTTPS{/lat})', url: 'https://www.odoo.com/documentation/19.0/applications/general/iot/connect.html' },
      { label: '{lat}Odoo{/lat}، اتفاقية اشتراك {lat}Odoo Enterprise{/lat} (إصلاح الأخطاء والدعم والترقية والإصدارات المشمولة)', url: 'https://www.odoo.com/documentation/19.0/legal/terms/enterprise.html' },
      { label: 'توثيق {lat}Odoo 19.0{/lat}، التحويل من {lat}Community{/lat} إلى {lat}Enterprise{/lat}', url: 'https://www.odoo.com/documentation/19.0/administration/on_premise/community_to_enterprise.html' },
      { label: '{lat}Odoo{/lat}، صفحة التسعير', url: 'https://www.odoo.com/pricing' },
      { label: 'مصلحة الضرائب المصرية، حزمة المطورين للفاتورة والإيصال الإلكتروني', url: 'https://sdk.invoicing.eta.gov.eg/' }
    ]
  }
};
