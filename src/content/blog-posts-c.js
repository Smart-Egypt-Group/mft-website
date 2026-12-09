// Blog posts batch C: what's new in Odoo 20 for finance teams, Odoo 20 AI agents under finance controls, and Odoo 20
// bank reconciliation and bill payments. Odoo 20 claims come only from Odoo's official Odoo 20 release notes and the
// Odoo 20.0 documentation on odoo.com (see each post's sources). Updated 2026-11-30.
// Same rules as blog.en.js / blog.ar.js: no client amounts, no long dashes, methodology or MFT practice only.
module.exports = {
  en: [
    {
      slug: 'odoo-20-whats-new-for-finance-teams',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a grid of app tiles with new modules marked, one tile lit in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-11-18',
      updated: '2026-11-30',
      title: 'What’s new in Odoo 20 for finance teams: what changes, what to ignore, what to test',
      metaTitle: 'What’s New in Odoo 20 for Finance Teams',
      dek: 'Most of the launch noise is about AI. For a finance team in Egypt or Saudi Arabia, the changes that matter are in the bank, in payables, in the valuation close and in e-invoicing.',
      description: 'What’s new in Odoo 20 for finance teams: bank entries, bill payments, duplicate warnings, inventory valuation, AI credits, ETA and ZATCA, and what to test.',
      keywords: [
        'what’s new in Odoo 20',
        'Odoo 20 new features accounting',
        'Odoo 20 for finance teams',
        'Odoo 20 release notes finance',
        'Odoo 20 ZATCA and ETA changes',
        'Odoo 20 bank reconciliation changes'
      ],
      about: ['Odoo 20', 'Odoo Accounting', 'Bank reconciliation', 'Inventory valuation', 'ZATCA e-invoicing', 'Egyptian Tax Authority (ETA)'],
      answer: 'According to Odoo’s official release notes, what’s new in Odoo 20 for finance is this: bank journal entries must originate from bank transactions, bills can be paid from Odoo through a new PISP interface, duplicate bills get red or yellow warnings, valuation accruals post from the closing report, all AI features consume IAP credits, and the Saudi and Egyptian localizations changed. Test each before upgrading.',
      takeaways: [
        'Odoo 20 was released in September 2026; Odoo’s documentation lists end of standard support for 17.0 in September 2026 and plans it for 20.0 in September 2029.',
        'The bank, payables and valuation changes alter how balances are produced, so they belong in your acceptance tests, not only in user training.',
        'All AI features in Odoo 20 consume IAP credits; the release notes do not state edition availability, so confirm it with Odoo.',
        'The ZATCA flow moved into the Send wizard and Egyptian ETA mappings and reports were updated; re-test e-invoicing in a sandbox before going live.',
        'Several items in the Odoo 20 notes were first released in intermediate online versions (19.x), so teams on 19.0 still receive them as new.'
      ],
      body: [
        { p: 'What’s new in Odoo 20 for finance teams is less about the AI headlines and more about how bank entries, supplier payments, duplicates and inventory valuation are produced. Odoo 20 is the major Odoo release published in September 2026 and unveiled in the opening keynote of Odoo Experience in Brussels on 24 September 2026. This article reads Odoo’s official release notes from the finance side: what changed, what can wait, and what to test before you move.' },
        { p: 'Every Odoo 20 feature below is taken from Odoo’s own release notes or the Odoo 20.0 documentation. Where Odoo does not state something, such as which edition includes AI agents, we say so rather than guess.' },
        { h2: 'What is new in Odoo 20 for finance teams?' },
        { p: 'The new Odoo 20 features that change finance work fall into six areas: bank, payables, inventory valuation, AI, localization and access control. The table summarises them with the control question each one raises.' },
        { table: {
          caption: 'Odoo 20 changes that matter to finance, according to Odoo’s release notes, and the control question each raises',
          head: ['Area', 'What changed in Odoo 20', 'Control question'],
          rows: [
            ['Bank', 'Journal entries affecting bank accounts must originate from bank transactions; a bank reconciliation summary report lists reconciled and unreconciled items at the period end date', 'How do we now record transfers, charges and corrections that we used to post manually?'],
            ['Reconciliation', 'Matching rules set payment tolerance and matching order; analytic distribution on write-offs; a Run Auto Reconciliation option', 'Who may create or change rules and write-off accounts?'],
            ['Payables', 'Pay bills individually or in batches with a single signature through a new PISP interface; red and yellow duplicate warnings; the payment wizard detects pending payments', 'Who may release a payment, and is the bill approved first?'],
            ['Inventory valuation', 'Accruals from the valuation closing report post to the inventory valuation account; delivery value updates retroactively when a cost changes after delivery', 'Who may change costs after a period is reported?'],
            ['AI', 'All AI features consume IAP credits; topics are renamed skills; agents can run from automated and scheduled actions', 'Who approves what an agent produces, and who owns the credit budget?'],
            ['Localization', 'ZATCA synchronisation inside the Send wizard; document-level rounding; Egyptian ETA unit codes and reports updated', 'Has e-invoicing been re-tested end to end?']
          ]
        } },
        { h2: 'Why does the Odoo 20 release date matter if you are not upgrading yet?' },
        { p: 'The release date matters because of support, not features. Odoo’s Odoo 20.0 documentation on standard and extended support says each major version receives standard support for three years, and that security updates are provided only during standard support.' },
        { table: {
          caption: 'Odoo major versions and end of standard support, from Odoo’s 20.0 documentation (November 2026)',
          head: ['Version', 'Released', 'End of standard support'],
          rows: [
            ['17.0', 'November 2023', 'September 2026'],
            ['18.0', 'October 2024', 'September 2027 (planned)'],
            ['19.0', 'September 2025', 'September 2028 (planned)'],
            ['20.0', 'September 2026', 'September 2029 (planned)']
          ]
        } },
        { p: 'After standard support ends, Odoo offers paid extended support only on Odoo.sh (for a limited number of versions) and on-premise, with fixes only where technically feasible. If you run 17.0, the question is no longer whether to upgrade but which version to land on. Our [[blog/odoo-20-upgrade-plan-17-18-19/|Odoo 20 upgrade plan for companies on 17, 18 and 19]] sets out the decision and the test plan.' },
        { h2: 'What changes in Odoo 20 accounting and the bank?' },
        { p: 'The most consequential accounting change is that all journal entries impacting bank accounts must now originate from bank transactions. A manual entry straight to the bank account, the usual cause of a bank balance that no longer agrees with the statement, is no longer possible. Around that rule sit several smaller changes listed in the release notes:' },
        { ul: [
          'Refined statement validation feedback to identify and fix balance inconsistencies.',
          'A bank reconciliation summary report showing reconciled and unreconciled transactions based on the end date of the selected period.',
          'Matching rules that set payment tolerance and matching order for automatic invoice and bill reconciliation.',
          'An analytic distribution on a write-off created during reconciliation.',
          'Exchange gains and losses consolidated into one line per invoice, expandable to show the calculation.',
          'Asset depreciation that accepts rates and decimal numbers, and synchronised intercompany vendor bills automatically matched with synchronised purchase orders.'
        ] },
        { p: 'Each change moves a control. The detail, and the controls we pair with it, are in [[blog/odoo-20-bank-reconciliation-and-bill-payments/|Odoo 20 bank reconciliation and bill payments]].' },
        { h2: 'What changes in Odoo 20 payables?' },
        { p: 'Odoo 20 changes payables in four ways. First, the release notes say bills can be paid individually or in batches with a single signature directly from Odoo through a new payment initiation service provider (PISP) interface. Whether your bank in Egypt or Saudi Arabia is supported is something to confirm with Odoo and the bank before you plan around it.' },
        { p: 'Second, duplicate detection on invoices and bills has two levels: red for a likely duplicate to correct, yellow for a potential duplicate to check before posting; after posting, only red warnings remain. Third, the payment wizard detects pending payments and deducts them from the amount due. Fourth, bill lines are suggested from bill history and the label, pre-encoding product, account, tax and analytic distribution. Prediction speeds entry, but it also repeats last year’s coding mistakes if nobody reviews them. Pair them with a three-way match on purchase-backed bills.' },
        { h2: 'What changes in Odoo 20 inventory valuation?' },
        { p: 'Odoo 20 changes how inventory valuation is closed. Under perpetual valuation, accrual entries can be made from the inventory valuation closing report and hit the inventory valuation account directly rather than the stock variation account. When a product’s cost changes after delivery, for example through a landed cost, the delivery’s value (and, with perpetual accounting, the invoice cost) is updated retroactively.' },
        { p: 'The release notes also add landed costs on individual products of a transfer, a date picker for inventory at a past date, a stock aging report, and stock and valuation managed without the Inventory app. Each changes how a gross profit or balance sheet figure is produced; [[blog/odoo-20-inventory-valuation-changes/|Odoo 20 inventory valuation changes]] covers the controls.' },
        { h2: 'What does AI in Odoo 20 do for accounting?' },
        { p: 'AI in Odoo 20 answers questions and, through agents, acts. The release notes say you can ask the AI assistant for insights into your company’s finances based solely on the accounting data in your database, and that all AI features now need credits bought through in-app purchase (IAP). The Odoo 20.0 documentation adds that agents can be triggered by automated and scheduled actions, and that an agent without skills can only provide information.' },
        { p: 'Treat answers as a fast route to the right report and anything an agent produces as a draft for a person to approve. The governance model is in [[blog/odoo-20-ai-agents-finance-controls/|Odoo 20 AI agents under finance controls]].' },
        { h2: 'What changed for ETA and ZATCA e-invoicing in Odoo 20?' },
        { p: 'Both localizations changed, and both need re-testing after an upgrade. For Saudi Arabia, the release notes list:' },
        { ul: [
          'ZATCA synchronisation integrated into the Send wizard, with pre-check validations in a banner, a ZATCA tab recording history, and batch processing from the list view.',
          'Invoices sent after a ZATCA timeout or server outage no longer blocked.',
          'The rounding method fixed to document-level rounding.',
          'Building Number and Secondary Number restricted to exactly four digits, to prevent XML validation errors.',
          'The invoice date used as the official ZATCA issuing date instead of the confirmation date.'
        ] },
        { p: 'For Egypt, the notes list branch activity types selectable by code and Arabic description, more units of measure mapped to ETA unit codes, the ETA code field shown only on sales taxes, and VAT return and withholding reports updated for ETA compliance. Odoo’s Egypt documentation also says to test on the ETA pre-production portal before issuing real invoices, with separate credentials for each environment. Our [[blog/zatca-phase-two-odoo-checklist/|ZATCA Phase 2 checklist]] and [[blog/egypt-eta-einvoicing-odoo-mistakes/|ETA e-invoicing mistakes]] give the test cases.' },
        { h2: 'Are all Odoo 20 features new if you run 19.0?' },
        { p: 'Not exactly. The Odoo 20 release notes tag some items as available from an intermediate online release, for example 19.2 or 19.3, or even an earlier version. Intermediate releases run on Odoo Online; a database on 19.0 hosted on Odoo.sh or on-premise receives those changes with 20. Read the tags when you build your test list, because a feature already live on Odoo Online may still be new to your team.' },
        { h2: 'What can a finance team safely ignore for now?' },
        { p: 'Anything that does not change how a balance is produced, approved or reported can wait for a second phase. That includes presentation changes such as the consolidated exchange difference line, purchasing helpers such as suggested reordering rules, and AI agents until you have decided who governs them. Ignoring a feature is also a decision, so record it in the project log.' },
        { h2: 'What should you test before upgrading to Odoo 20?' },
        { ol: [
          'Map every process that posted manual entries to bank accounts and agree how each will be recorded from bank transactions.',
          'Run the bank reconciliation summary report for a month you have already closed and compare it with your signed reconciliation.',
          'Enter known duplicates and known legitimate repeat bills, and record which warning each receives.',
          'If PISP is offered for your bank, test a batch end to end with real approvals and confirm a user without payment rights cannot release it.',
          'Run the valuation closing report and post a cost change after delivery on a test product, then trace the COGS effect.',
          'Re-test ETA or ZATCA e-invoicing in the authority’s sandbox or pre-production environment, including credit notes and rejections.',
          'Compare user groups and approval rights before and after the upgrade.'
        ] },
        { h2: 'What mistakes do we see when finance teams read release notes?' },
        { ul: [
          'Reading a feature as available everywhere. Payment initiation depends on supported banks, and AI depends on credits.',
          'Testing screens instead of numbers. A button that works proves nothing about a trial balance that moved.',
          'Assuming a localization upgrade is neutral. Rounding and issue-date rules change what is submitted to the authority.',
          'Leaving AI agents switched on with nobody named as approver or budget owner.'
        ] },
        { quote: 'An upgrade is a change in how your numbers are produced. Test it like one.' },
        { p: 'When we run an Odoo upgrade under our [[services/odoo-erp/|Odoo ERP service]], these tests are part of acceptance, run on a copy of the company’s own closed periods before anyone is asked to sign off.' }
      ],
      faq: [
        { q: 'When was Odoo 20 released?', a: 'Odoo 20 was released in September 2026 and unveiled at the opening keynote of Odoo Experience in Brussels on 24 September 2026. Community and Enterprise share the same version number.' },
        { q: 'How long will Odoo 20 be supported?', a: 'Odoo’s 20.0 documentation plans the end of standard support for Odoo 20 in September 2029, three years after release. Paid extended support may follow on Odoo.sh for some versions and on-premise, but security updates stop when standard support ends.' },
        { q: 'Does Odoo 20 change Saudi ZATCA e-invoicing?', a: 'Yes. The release notes move ZATCA synchronisation into the Send wizard, fix rounding to document level, stop blocking invoices after a ZATCA timeout and use the invoice date as the issuing date. Re-test e-invoicing in a sandbox before production invoices flow.' },
        { q: 'Do Odoo 20 AI features cost extra?', a: 'Odoo’s release notes say all AI features now need credits, which are bought through in-app purchase (IAP). Budget by how often agents and automated actions run, not by the number of users.' },
        { q: 'Is Odoo 20 worth it for a finance team on 19.0?', a: 'It depends on whether a specific change pays for itself, such as the valuation closing accruals, the bank transaction rule or the localization fixes. Some items in the Odoo 20 notes were already released on Odoo Online, so check which are genuinely new to your 19.0 database.' }
      ],
      sources: [
        { label: 'Odoo, "Odoo 20 Release Notes" (official release notes, September 2026)', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'Odoo 20.0 documentation, "Standard and extended support"', url: 'https://www.odoo.com/documentation/20.0/administration/supported_versions.html' },
        { label: 'Odoo 20.0 documentation, "AI agents"', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/agents.html' },
        { label: 'Odoo 20.0 documentation, "Egypt" fiscal localization', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'Odoo 20.0 documentation, "Saudi Arabia" fiscal localization', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/saudi_arabia.html' }
      ]
    },
    {
      slug: 'odoo-20-ai-agents-finance-controls',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing an agent proposing an entry that passes a locked control gate in cyan before it is recorded.' },
      topic: 'intelligence',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-24',
      updated: '2026-11-30',
      title: 'Odoo 20 AI agents in finance: useful, billable, and in need of an approver',
      metaTitle: 'Odoo 20 AI Agents in Finance: Controls That Work',
      dek: 'Odoo 20 lets AI agents act from automated and scheduled actions, not only answer in a chat. That puts them inside your control environment, and they should be governed like it.',
      description: 'Odoo 20 AI agents explained for finance: skills, sources, triggers, IAP credits and MCP, with a control framework: agents draft, a named person approves.',
      keywords: [
        'Odoo 20 AI agents',
        'Odoo AI agents finance controls',
        'Odoo 20 AI skills and triggers',
        'Odoo IAP credits AI',
        'AI agent governance ERP',
        'Odoo MCP server'
      ],
      about: ['Odoo 20', 'AI agents', 'Internal control', 'Segregation of duties', 'Model Context Protocol (MCP)'],
      answer: 'An Odoo 20 AI agent is a configured assistant that understands natural-language requests, reads its knowledge sources and uses tools to perform tasks in the database. According to Odoo’s documentation, agents act only through assigned skills and can be triggered by conversations or by automated and scheduled actions. All AI features consume IAP credits. Govern each agent like a new team member: it drafts, a named person approves.',
      takeaways: [
        'Without skills an Odoo 20 agent can only provide information; skills with tools are what let it change records.',
        'Agents can run from automated and scheduled actions, so they act when nobody is watching the screen.',
        'All AI features consume IAP credits; budget by trigger frequency, and confirm edition availability with Odoo.',
        'Anything that reaches the ledger, a payment or master data stays in draft until a named person approves it.',
        'Review automation chats, agent configuration changes and MCP connections as audit evidence.'
      ],
      body: [
        { p: 'Odoo 20 AI agents move AI from answering questions to doing work. Odoo’s Odoo 20.0 documentation describes an agent that understands natural-language requests, accesses information and performs tasks using the tools available to it, and says agents can be triggered by automated and scheduled actions as well as by a person starting a conversation. For a finance team that is a real capability and a real control question at the same time.' },
        { p: 'An agent that creates or edits records on a schedule is doing work that, done by a person, would sit inside your approval matrix. This article explains what an agent is in Odoo 20, what it costs, and the control framework we use so that it helps the close instead of weakening it.' },
        { h2: 'What is an AI agent in Odoo 20?' },
        { p: 'An AI agent in Odoo 20 is a database record that combines instructions, skills, knowledge sources and triggers, so that a language model can answer questions and, where its skills allow, act on records. In finance terms, an agent is a standing instruction with the ability to act: it wakes on a trigger, reads what its sources allow, and changes records within the tools and rights it has been given.' },
        { table: {
          caption: 'Building blocks of an Odoo 20 AI agent, from Odoo’s release notes and 20.0 documentation, and the finance question each raises',
          head: ['Building block', 'What Odoo says', 'Finance question'],
          rows: [
            ['Skills', 'Formerly called topics: collections of instructions and tools for a specific context; without skills an agent can only provide information', 'Which skills let the agent create or update records, and who approved them?'],
            ['Knowledge sources', 'Uploaded files, web links, Documents files and Knowledge articles; sources can be reprocessed manually to use the latest version', 'Is the agent reading the current policy, or last year’s?'],
            ['Triggers', 'A user starting a conversation, or an automated or scheduled action calling the agent', 'What runs without a person present, and how often?'],
            ['Automation chats', 'Users can check how agents handled automation chats and ask for changes based on errors', 'Who reviews these, and how is the review recorded?'],
            ['Self-updating', 'The release notes say agents can now update themselves to best serve their use cases', 'How is a change in agent behaviour detected and approved?'],
            ['Credits', 'All AI features need credits bought through in-app purchase (IAP)', 'Who owns the credit budget?']
          ]
        } },
        { h2: 'What can Odoo 20 AI agents do for finance today?' },
        { p: 'Out of the box, the clearest finance use is the AI assistant: the release notes say you can ask it for insights into your company’s finances based solely on the accounting data in your database. That anchors it in your books, and it is also its limit: if bank lines are unreconciled or accruals are not posted, it answers from the books as they are.' },
        { p: 'Beyond that, what an agent does depends on the skills and tools you configure. Odoo’s MCP server documentation lists tools that let an external agent search and read records and, where enabled, create and update records. That is exactly why agent configuration is a finance decision and not only an IT one. For a wider map of these features, see [[blog/odoo-20-ai-features-accounting/|Odoo 20 AI features for accounting]].' },
        { h2: 'Who can use Odoo 20 AI agents, and what do they cost?' },
        { p: 'Odoo’s release notes say all AI features now need credits, which can be bought through IAP, and Odoo’s IAP documentation explains that credits are consumed as services are used. The release notes do not state which editions or plans include AI agents, so confirm that with Odoo for your edition and subscription before designing a process around them.' },
        { p: 'An agent on a scheduled trigger can consume credits every time it runs, whether or not there was anything useful to do. A cost that grows with a schedule rather than with use is easy to miss in the budget and easy to fix once someone owns it.' },
        { ul: [
          'Name an owner for the IAP credit balance and review consumption monthly, by agent and by trigger.',
          'Set trigger frequency to the business need: a weekly review does not need a daily trigger.',
          'Retire agents that no longer have a clear purpose instead of letting them run quietly.'
        ] },
        { h2: 'How should finance govern an AI agent that can change records?' },
        { p: 'Finance should govern an agent the same way it governs a person with the same rights. The fact that the actor is software does not remove the need for authorisation; it removes the excuse that somebody looked.' },
        { ul: [
          'The agent drafts. Anything that affects the ledger, a payment or vendor master data stays in draft until a person reviews it.',
          'A named person approves. Not a role mailbox and not the agent’s configurer by default, but a specific approver with authority for that type and size of item, linked to your [[blog/materiality-isa-320-threshold/|materiality threshold]].',
          'Segregation of duties applies. The person who writes an agent’s instructions and skills should not be the only person who approves its output; see [[blog/ai-segregation-of-duties-internal-controls/|AI agents inside segregation of duties]].',
          'Rights are minimal. Run the agent and any MCP connection under a dedicated user with access to the records it needs and no more.',
          'Configuration changes are controlled. Treat a change to instructions, skills or sources, whether by a person or by the agent updating itself, as a change that someone reviews and records.',
          'Evidence is kept. Conversations are stored for up to 30 days after the last message, according to the release notes, so copy anything that supports an entry into the approval record on that entry.'
        ] },
        { quote: 'An agent with write access and no approver is not automation. It is an unreviewed journal entry with a schedule.' },
        { h2: 'What should an AI agent register contain?' },
        { p: 'An agent register is the single list internal audit and the finance lead use to know which agents exist and who answers for each. We keep it as a short table, one row per agent:' },
        { table: {
          caption: 'Minimum fields for an Odoo 20 AI agent register (MFT practice)',
          head: ['Field', 'What to record', 'Why it matters'],
          rows: [
            ['Purpose', 'One sentence on the job the agent does', 'An agent without a purpose should be switched off'],
            ['Trigger and frequency', 'Conversation, automated action or scheduled action, and how often', 'Explains credit consumption and when it acts unattended'],
            ['Skills and tools', 'Which skills are assigned and whether any create or update records', 'Separates read-only agents from agents that act'],
            ['User and rights', 'The user the agent acts under and its access groups', 'Supports segregation of duties testing'],
            ['Approver', 'The named person who approves output that reaches the ledger', 'If this is blank, the agent is not ready'],
            ['Last review', 'Date and reviewer of the last configuration review', 'Shows the control operated, not only that it was designed']
          ]
        } },
        { h2: 'How should internal audit test Odoo 20 AI agents?' },
        { ol: [
          'Obtain the agent register and reconcile it to the agents configured in the database; investigate any agent not on the list.',
          'For each agent with skills that create or update records, list the records it changed in the period.',
          'Sample those changes and confirm each ledger-affecting change was approved by someone other than the agent’s configurer.',
          'Review automation chats for the sample and confirm errors were raised and resolved, not ignored.',
          'Compare user group changes for agent users against approved requests; the Odoo 20 release notes add tracking of user group changes.',
          'List MCP connections and confirm each uses a dedicated user with scoped rights, as described in [[blog/connect-ai-to-odoo-continuous-audit/|connecting AI to Odoo for continuous auditing]].',
          'Compare IAP credit consumption with the agents expected to run; unexplained consumption is often the first sign of a forgotten trigger.'
        ] },
        { h2: 'What mistakes do companies make with ERP AI agents?' },
        { ul: [
          'Treating an interactive permission click by the person who gave the instruction as an independent approval.',
          'Letting the same administrator configure agents, grant their rights and approve their output.',
          'Pointing an agent at outdated sources and never reprocessing them after a policy changes.',
          'Relying on stored conversations as the audit trail, when they are kept for a limited period.',
          'Switching agents on for the whole company before testing them on one process with one approver.'
        ] },
        { h2: 'How does this compare with MFT’s own approach?' },
        { p: 'It is the rule we built our own agents on, explained in [[blog/agents-draft-people-approve/|agents draft, people approve]]. Our agents prepare findings, correcting entries and adjustments; named reviewers approve them according to materiality; and corrections are made as reversals, never deletions. Every statement in a draft must cite the records it came from, the principle set out in [[blog/ai-audit-trail-zero-hallucination/|our article on the AI audit trail]].' },
        { p: 'Odoo 20 agents can be governed the same way. Odoo provides skills, triggers and automation chats; the approval design is yours to set before the first agent goes live. When companies want an independent review of that design, our [[services/internal-audit/|internal audit service]] tests it against the register above.' }
      ],
      faq: [
        { q: 'Are Odoo 20 AI agents available in Community?', a: 'Odoo’s release notes do not state which editions or plans include AI agents. Confirm availability with Odoo for your edition and subscription before you design a process around them.' },
        { q: 'How are Odoo AI agents billed?', a: 'All AI features in Odoo 20 need credits bought through in-app purchase (IAP). An agent on a scheduled trigger can consume credits each time it runs, so set the trigger frequency to the business need and review consumption monthly.' },
        { q: 'Can an Odoo 20 agent post accounting entries without approval?', a: 'An agent with skills and tools that create or update records can act within the rights of the user it runs under. Whether ledger changes need approval is a control you design: keep agent output in draft and require a named approver.' },
        { q: 'How long does Odoo keep AI conversations?', a: 'The Odoo 20 release notes say conversations are stored for up to 30 days after the last message. If a conversation supports an entry or a decision, copy the relevant answer into the approval record rather than relying on the chat history.' },
        { q: 'What is the Odoo MCP server used for?', a: 'Odoo’s documentation describes an MCP server that lets an external AI agent access Odoo data and use tools exposed by the database, including read tools and, where enabled, tools to create and update records. Give each connection a dedicated user with scoped rights and log its activity.' }
      ],
      sources: [
        { label: 'Odoo, "Odoo 20 Release Notes" (official release notes, September 2026)', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'Odoo 20.0 documentation, "AI agents"', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/agents.html' },
        { label: 'Odoo 20.0 documentation, "Available MCP tools"', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server/mcp_tools.html' },
        { label: 'Odoo 20.0 documentation, "In-app purchases (IAP)"', url: 'https://www.odoo.com/documentation/20.0/applications/essentials/in_app_purchase.html' }
      ]
    },
    {
      slug: 'odoo-20-bank-reconciliation-and-bill-payments',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing vendor bills batched into one payment in cyan that matches a bank statement line.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-23',
      updated: '2026-11-30',
      title: 'Odoo 20 bank reconciliation and bill payments: the new rules and the controls they need',
      metaTitle: 'Odoo 20 Bank Reconciliation and Bill Payments',
      dek: 'Bank entries now come from bank transactions, bills can be paid from inside Odoo, and duplicates are flagged in two colours. Each change moves a control.',
      description: 'Odoo 20 bank reconciliation: bank-originated entries, the summary report, matching rules, PISP bill payments, duplicate warnings and the controls they need.',
      keywords: [
        'Odoo 20 bank reconciliation',
        'Odoo 20 pay bills PISP',
        'Odoo bank reconciliation summary report',
        'Odoo 20 duplicate bill detection',
        'Odoo matching rules payment tolerance',
        'bank reconciliation controls Odoo'
      ],
      about: ['Odoo 20', 'Bank reconciliation', 'Accounts payable', 'Payment initiation service provider (PISP)', 'Internal control'],
      answer: 'In Odoo 20, every journal entry affecting a bank account must originate from a bank transaction, a summary report shows reconciled and unreconciled items at the period end date, matching rules set payment tolerance and order, and bills can be paid in batches with a single signature through a PISP interface. Pair these with approval before payment, a small group of payment initiators and a reviewed duplicate queue.',
      takeaways: [
        'Manual journal entries straight to a bank account are no longer possible in Odoo 20; map transfers, charges and corrections before upgrading.',
        'The bank reconciliation summary report is period-end evidence; sign it as preparer and reviewer every month.',
        'Statement balance warnings do not block saving, so a reviewer must clear them before the period is locked.',
        'Paying bills through PISP moves payment release into Odoo, so the approval matrix has to move with it.',
        'Red duplicate warnings need correction and yellow ones need investigation by someone other than the person who entered the bill.'
      ],
      body: [
        { p: 'Odoo 20 bank reconciliation works on a stricter rule than earlier versions: every journal entry affecting a bank account must start from a bank transaction. Bank reconciliation is the monthly process of agreeing the bank balance in the ledger to the bank statement and explaining every difference. Odoo’s official Odoo 20 release notes change both that process and how suppliers are paid, and each change moves a control from one place to another.' },
        { p: 'This article explains what changed, what it means for the month-end file, and which controls to add, with a test plan you can run on a copy of your own data.' },
        { h2: 'Why must bank entries originate from bank transactions in Odoo 20?' },
        { p: 'Bank entries must originate from bank transactions because Odoo 20 removes manual journal entries on bank accounts that break bank consistency. The classic reconciliation problem is a manual entry posted straight to the bank account: a bank charge, a transfer or a correction. The ledger moves, the statement does not, and the difference sits in the reconciliation until someone explains it. Under the new rule, the bank transaction comes first and the accounting follows it.' },
        { p: 'Finance teams that relied on manual bank entries for transfers between accounts, opening balances or corrections should map those cases before upgrading and decide how each will now be recorded. That is a design decision, not a training note, and it belongs in the [[blog/odoo-20-upgrade-plan-17-18-19/|Odoo 20 upgrade plan]].' },
        { h2: 'What changed in Odoo 20 bank reconciliation?' },
        { p: 'Odoo 20 changes six things in the bank and reconciliation workflow, according to its release notes. The table pairs each with the control we add.' },
        { table: {
          caption: 'Odoo 20 bank reconciliation changes from the official release notes, and the control each needs',
          head: ['Odoo 20 change', 'What it means in practice', 'Control to add'],
          rows: [
            ['Bank entries must originate from bank transactions', 'No manual journal entry straight to a bank account', 'Documented route for transfers, charges and corrections'],
            ['Refined statement validation feedback', 'Faster identification of balance inconsistencies', 'Reviewer clears every balance warning before the period is locked'],
            ['Bank reconciliation summary report', 'Reconciled and unreconciled transactions based on the end date of the selected period', 'Report signed by preparer and reviewer in the month-end file'],
            ['Matching rules with payment tolerance and matching order', 'Automatic reconciliation of invoices and bills within a tolerance', 'Rule changes approved and logged; monthly sample of auto-reconciled items'],
            ['Analytic distribution on write-offs', 'Bank charges and small differences assigned to a cost centre', 'Write-off limit and authorised users agreed in writing'],
            ['Run Auto Reconciliation option; manual reconciliation on any account', 'More reconciliation done by rules or by any user with access', 'Restrict who can reconcile control accounts']
          ]
        } },
        { p: 'Two smaller interface changes also affect training notes: the Allow Reconciliation checkbox is renamed Payment Reconciliation, and the Mark as Reconciled button moves to the action menu.' },
        { h2: 'What does the bank reconciliation summary report give you?' },
        { p: 'The bank reconciliation summary report gives you a period-end view of reconciled and unreconciled transactions, which is the document an auditor asks for at every close. Make it part of the month-end file, signed by the preparer and a reviewer. Investigate unreconciled items by age, not only by size: an old small item is often a symptom of a process that nobody owns.' },
        { p: 'Odoo’s 20.0 documentation on transactions adds a detail that matters for control design. A warning appears when a statement’s starting balance does not match the previous ending balance, or when the ending balance does not match the running balance, but it is still possible to save without resolving it. A warning is not a block, so the reviewer’s sign-off must confirm no balance warnings remain open. See also [[blog/bank-reconciliation-controls/|bank reconciliation controls]] for the full control set.' },
        { h2: 'How do matching rules and write-offs change the routine?' },
        { p: 'Matching rules reduce routine work but concentrate risk in configuration. The release notes say you can configure matching rules to set payment tolerance and matching order for automatic bill and invoice reconciliation. A tolerance set too wide reconciles the wrong item and hides a short payment. Review rules when they are created and when they change, and sample automatically reconciled items each month.' },
        { p: 'Analytic distribution on write-offs lets bank charges land on a cost centre instead of a general account. Agree which write-offs are acceptable, up to what limit, and who may post them. If you are automating more of this work, [[blog/ai-journal-entries-bank-reconciliation/|automating journal entries and bank reconciliation with AI]] covers the review layer.' },
        { h2: 'How does paying bills from Odoo 20 work?' },
        { p: 'According to the release notes, Odoo 20 lets you pay bills individually or in batches with a single signature directly from Odoo through a new payment initiation service provider (PISP) interface. Whether your bank in Egypt or Saudi Arabia is supported is not something to assume: confirm it with Odoo and with the bank before planning around it.' },
        { p: 'Where it is available, payment release moves from the bank portal into Odoo, and the bank portal’s approval chain may no longer be the only gate. The release notes also say the payment wizard now detects pending payments and deducts them from the amount due, which reduces one route to double payment.' },
        { h2: 'What do the red and yellow duplicate warnings mean in Odoo 20?' },
        { p: 'Red means a likely duplicate that should be corrected; yellow means a potential duplicate to check before posting. After posting, only red warnings remain. Duplicates are among the most common payables errors, so this is useful, but a warning becomes a control only when someone acts on it and the action is recorded.' },
        { p: 'Bank transactions have their own duplicate logic. Odoo’s documentation says potential duplicate transactions are identified by amount, date and account number, or by transaction ID when they come from bank synchronisation, and provider-flagged duplicates appear in a separate tab. Review both queues at month end.' },
        { h2: 'Which controls need to change for Odoo 20 bill payments?' },
        { ul: [
          'Approval before payment: a bill is approved under your approval matrix before it can be selected for payment, and the approval is visible on the bill. Pair this with [[blog/three-way-match-purchase-controls/|three-way match]] for purchase-backed bills.',
          'Who can initiate payments: limit payment initiation to a small, named group that does not also create vendors or enter bills, in line with [[blog/segregation-of-duties-odoo/|segregation of duties in Odoo]].',
          'Bank-side limits: keep the bank’s own authorisation limits aligned with Odoo so neither side becomes a rubber stamp.',
          'Duplicate review: no red warning is overridden without a documented reason, and yellow warnings are cleared by someone other than the person who entered the bill.',
          'Configuration: changes to matching rules, tolerances and write-off accounts are approved and logged.'
        ] },
        { quote: 'When the payment button moves into the ERP, the approval matrix has to move with it.' },
        { h2: 'How do you close the bank month in Odoo 20?' },
        { ol: [
          'Import or synchronise all bank transactions up to the period end date and clear any statement balance warnings.',
          'Run auto reconciliation, then review unmatched transactions and the duplicate tabs.',
          'Record bank charges and differences through write-offs within the agreed limit, with analytic distribution where relevant.',
          'Sample automatically reconciled items against the source documents.',
          'Run the bank reconciliation summary report at the period end date and agree the ledger balance to the statement.',
          'Explain every unreconciled item by age and owner, then sign the report as preparer and reviewer.',
          'Lock the period, following your [[blog/month-end-close-checklist-odoo/|month-end close checklist]].'
        ] },
        { h2: 'What mistakes should you avoid?' },
        { ul: [
          'Upgrading without deciding how inter-account transfers and opening balances will be recorded from bank transactions.',
          'Setting a generous payment tolerance to make the unmatched list shorter.',
          'Giving payment initiation rights to the same person who enters bills or edits vendor bank details.',
          'Treating a saved statement as a reviewed one when balance warnings were never cleared.'
        ] },
        { h2: 'What should you test before relying on it?' },
        { p: 'Run the summary report for a period you have already closed and compare it with your own signed reconciliation. Enter known duplicates and known legitimate repeat bills and record which warning each receives. If payment initiation is offered by your bank, test a batch end to end with real approvals and confirm that a user without payment rights cannot release it.' },
        { p: 'As part of our [[services/internal-audit/|internal audit service]], we review the access rights, the rule changes and a sample of payments against approved bills, because the new features are only as strong as the people allowed to use them.' }
      ],
      faq: [
        { q: 'Can I still post manual journal entries to a bank account in Odoo 20?', a: 'No. According to the Odoo 20 release notes, all journal entries impacting bank accounts must originate from bank transactions. Decide before upgrading how transfers, charges, opening balances and corrections will be recorded.' },
        { q: 'Can I pay vendor bills directly from Odoo 20 in Egypt or Saudi Arabia?', a: 'Odoo 20 adds a PISP interface to pay bills individually or in batches with a single signature. Support depends on whether your bank is connected, so confirm with Odoo and your bank before you plan for it.' },
        { q: 'What is the difference between red and yellow duplicate warnings?', a: 'Red marks a likely duplicate that should be corrected. Yellow marks a potential duplicate to check before posting, and after posting only red warnings remain.' },
        { q: 'Does Odoo stop me from saving a bank statement with a balance mismatch?', a: 'Odoo’s 20.0 documentation says a warning appears when starting or ending balances do not match, but the statement can still be saved. That is why a reviewer should confirm no balance warnings remain before the period is locked.' },
        { q: 'What should the monthly bank reconciliation file contain in Odoo 20?', a: 'The bank reconciliation summary report at the period end date, the bank statement, an aged list of unreconciled items with owners, and evidence of the sample of auto-reconciled items. The preparer and reviewer sign it before the period is locked.' }
      ],
      sources: [
        { label: 'Odoo, "Odoo 20 Release Notes" (official release notes, September 2026)', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'Odoo 20.0 documentation, "Bank reconciliation"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'Odoo 20.0 documentation, "Transactions"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/transactions.html' },
        { label: 'Odoo 20.0 documentation, "Payments"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/payments.html' }
      ]
    }
  ],
  ar: [
    {
      slug: 'odoo-20-whats-new-for-finance-teams',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر شبكة تطبيقات عليها علامات للوحدات الجديدة، مع إضاءة وحدة واحدة باللون السماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-11-18',
      updated: '2026-11-30',
      title: 'مميزات {lat}Odoo 20{/lat} لفرق المالية والمحاسبة: ما الذي تغيّر، وما الذي يمكن تأجيله، وما الذي يجب اختباره',
      metaTitle: 'مميزات Odoo 20 للمحاسبة: ما الذي تغيّر وما يجب اختباره',
      dek: 'أغلب ضجيج الإطلاق يدور حول الذكاء الاصطناعي. أما لفريق مالي في مصر أو السعودية، فالتغييرات المهمة في البنك والموردين وإقفال تقييم المخزون والفوترة الإلكترونية.',
      description: 'مميزات Odoo 20 لفرق المالية: قيود البنك، وسداد فواتير الموردين، وتحذيرات التكرار، وتقييم المخزون، ورصيد الذكاء الاصطناعي، وتغييرات ETA وZATCA، وما يجب اختباره أولًا.',
      keywords: [
        'مميزات Odoo 20',
        'الجديد في أودو 20',
        'أودو 20 للمحاسبة',
        'ملاحظات إصدار Odoo 20',
        'Odoo 20 والفوترة الإلكترونية ZATCA وETA',
        'التسوية البنكية في أودو 20'
      ],
      about: ['{lat}Odoo 20{/lat}', 'محاسبة {lat}Odoo{/lat}', 'التسوية البنكية', 'تقييم المخزون', 'الفوترة الإلكترونية لدى {lat}ZATCA{/lat}', 'مصلحة الضرائب المصرية ({lat}ETA{/lat})'],
      answer: 'بحسب ملاحظات الإصدار الرسمية من {lat}Odoo{/lat}، أهم مميزات {lat}Odoo 20{/lat} للمالية: قيود حسابات البنك يجب أن تنشأ من معاملات بنكية، وسداد فواتير الموردين من داخل النظام عبر واجهة بدء الدفع ({lat}PISP{/lat})، وتحذيرات حمراء وصفراء للفواتير المكررة، وقيود استحقاق التقييم من تقرير الإقفال، ورصيد {lat}IAP{/lat} لكل ميزات الذكاء الاصطناعي، وتغييرات في التوطين السعودي والمصري. اختبر كل منها قبل الترقية.',
      takeaways: [
        'صدر {lat}Odoo 20{/lat} في سبتمبر {lat}2026{/lat}؛ وتذكر وثائق {lat}Odoo{/lat} انتهاء الدعم القياسي للإصدار {lat}17.0{/lat} في سبتمبر {lat}2026{/lat}، والمخطط للإصدار {lat}20.0{/lat} في سبتمبر {lat}2029{/lat}.',
        'تغييرات البنك والموردين والتقييم تغيّر طريقة إنتاج الأرصدة، فمكانها اختبارات القبول لا تدريب المستخدمين وحده.',
        'كل ميزات الذكاء الاصطناعي في {lat}Odoo 20{/lat} تستهلك رصيد {lat}IAP{/lat}، وملاحظات الإصدار لا تحدد النسخ المتاحة فيها، فتأكد من {lat}Odoo{/lat}.',
        'انتقلت مزامنة {lat}ZATCA{/lat} إلى معالج الإرسال وتحدّثت ربط وحدات القياس والتقارير لدى {lat}ETA{/lat}؛ أعد اختبار الفوترة الإلكترونية في بيئة تجريبية.',
        'بعض بنود ملاحظات {lat}Odoo 20{/lat} صدرت أولًا في إصدارات وسيطة على {lat}Odoo Online{/lat}، فتبقى جديدة لمن يعمل على {lat}19.0{/lat}.'
      ],
      body: [
        { p: 'مميزات {lat}Odoo 20{/lat} التي تهم فريق المالية ليست عناوين الذكاء الاصطناعي، بل طريقة إنشاء قيود البنك وسداد الموردين وكشف التكرار وإقفال تقييم المخزون. و{lat}Odoo 20{/lat} هو الإصدار الرئيسي من {lat}Odoo{/lat} الذي صدر في سبتمبر {lat}2026{/lat} وأُعلن في الكلمة الافتتاحية لمؤتمر {lat}Odoo Experience{/lat} في بروكسل يوم {lat}24{/lat} سبتمبر {lat}2026{/lat}. هذه قراءة لملاحظات الإصدار الرسمية من زاوية المالية: ما الذي تغيّر، وما الذي يمكن تأجيله، وما الذي يجب اختباره قبل الانتقال.' },
        { p: 'كل ميزة في هذا المقال مأخوذة من ملاحظات إصدار {lat}Odoo 20{/lat} أو من وثائق {lat}Odoo 20.0{/lat} الرسمية. وحيث لا تذكر {lat}Odoo{/lat} شيئًا، كالنسخ التي تتضمن وكلاء الذكاء الاصطناعي، نقول ذلك صراحة بدل التخمين.' },
        { h2: 'ما الجديد في {lat}Odoo 20{/lat} لفرق المالية؟' },
        { p: 'الجديد في {lat}Odoo 20{/lat} الذي يغيّر العمل المالي يقع في ست مناطق: البنك، والموردين، وتقييم المخزون، والذكاء الاصطناعي، والتوطين، والصلاحيات. يلخّصها الجدول مع السؤال الرقابي الذي تطرحه كل منها.' },
        { table: {
          caption: 'تغييرات {lat}Odoo 20{/lat} المهمة للمالية بحسب ملاحظات الإصدار، والسؤال الرقابي لكل منها',
          head: ['المنطقة', 'ما الذي تغيّر في {lat}Odoo 20{/lat}', 'السؤال الرقابي'],
          rows: [
            ['البنك', 'قيود حسابات البنك يجب أن تنشأ من معاملات بنكية؛ وتقرير ملخص للتسوية البنكية يعرض المسوّى وغير المسوّى في تاريخ نهاية الفترة', 'كيف نسجّل الآن التحويلات والعمولات والتصحيحات التي كنا نرحّلها يدويًا؟'],
            ['التسوية', 'قواعد مطابقة تحدد هامش السماح وترتيب المطابقة؛ وتوزيع تحليلي على قيود الشطب؛ وخيار تشغيل التسوية الآلية', 'من يحق له إنشاء القواعد وحسابات الشطب أو تعديلها؟'],
            ['الموردون', 'سداد الفواتير فرديًا أو دفعة واحدة بتوقيع واحد عبر واجهة {lat}PISP{/lat}؛ وتحذيرات تكرار حمراء وصفراء؛ ومعالج الدفع يكتشف المدفوعات المعلّقة', 'من يحق له إطلاق الدفع، وهل اعتُمدت الفاتورة أولًا؟'],
            ['تقييم المخزون', 'قيود استحقاق من تقرير إقفال التقييم تُرحّل إلى حساب تقييم المخزون؛ وتحديث قيمة التسليم بأثر رجعي إذا تغيّرت التكلفة بعده', 'من يحق له تغيير التكلفة بعد إصدار تقارير الفترة؟'],
            ['الذكاء الاصطناعي', 'كل الميزات تستهلك رصيد {lat}IAP{/lat}؛ وتغيّر اسم المواضيع إلى مهارات؛ ويمكن تشغيل الوكلاء من الإجراءات الآلية والمجدولة', 'من يعتمد ما يُعدّه الوكيل، ومن يملك موازنة الرصيد؟'],
            ['التوطين', 'مزامنة {lat}ZATCA{/lat} داخل معالج الإرسال؛ وتقريب على مستوى المستند؛ وتحديث رموز الوحدات والتقارير لدى {lat}ETA{/lat}', 'هل أُعيد اختبار الفوترة الإلكترونية من أولها إلى آخرها؟']
          ]
        } },
        { h2: 'لماذا يهم تاريخ إصدار {lat}Odoo 20{/lat} حتى إن لم نرقِّ الآن؟' },
        { p: 'يهم تاريخ الإصدار بسبب الدعم لا الميزات. فوثائق {lat}Odoo 20.0{/lat} عن الدعم القياسي والممتد تنص على أن كل إصدار رئيسي يحظى بدعم قياسي ثلاث سنوات، وأن التحديثات الأمنية لا تُقدَّم إلا خلال الدعم القياسي.' },
        { table: {
          caption: 'إصدارات {lat}Odoo{/lat} الرئيسية وانتهاء الدعم القياسي، من وثائق {lat}Odoo 20.0{/lat} (نوفمبر {lat}2026{/lat})',
          head: ['الإصدار', 'تاريخ الإصدار', 'انتهاء الدعم القياسي'],
          rows: [
            ['{lat}17.0{/lat}', 'نوفمبر {lat}2023{/lat}', 'سبتمبر {lat}2026{/lat}'],
            ['{lat}18.0{/lat}', 'أكتوبر {lat}2024{/lat}', 'سبتمبر {lat}2027{/lat} (مخطط)'],
            ['{lat}19.0{/lat}', 'سبتمبر {lat}2025{/lat}', 'سبتمبر {lat}2028{/lat} (مخطط)'],
            ['{lat}20.0{/lat}', 'سبتمبر {lat}2026{/lat}', 'سبتمبر {lat}2029{/lat} (مخطط)']
          ]
        } },
        { p: 'بعد انتهاء الدعم القياسي تعرض {lat}Odoo{/lat} دعمًا ممتدًا مدفوعًا على {lat}Odoo.sh{/lat} (لعدد محدود من الإصدارات) وعلى الخوادم الخاصة فقط، مع إصلاحات حيث يكون ذلك ممكنًا فنيًا. فإن كنت على {lat}17.0{/lat} فالسؤال لم يعد هل ترقّي، بل إلى أي إصدار. وتجد القرار وخطة الاختبار في [[blog/odoo-20-upgrade-plan-17-18-19/|خطة الترقية إلى {lat}Odoo 20{/lat} من {lat}17{/lat} و{lat}18{/lat} و{lat}19{/lat}]].' },
        { h2: 'ما الذي تغيّر في محاسبة {lat}Odoo 20{/lat} والبنك؟' },
        { p: 'أكثر التغييرات أثرًا أن كل قيود اليومية التي تمس حسابات البنك يجب أن تنشأ الآن من معاملات بنكية. فالقيد اليدوي المباشر على حساب البنك، وهو السبب المعتاد لرصيد بنكي لا يتفق مع الكشف، لم يعد ممكنًا. وحول هذه القاعدة تذكر ملاحظات الإصدار تغييرات أصغر:' },
        { ul: [
          'رسائل أدق عند اعتماد كشف الحساب لاكتشاف فروق الأرصدة وإصلاحها.',
          'تقرير ملخص للتسوية البنكية يعرض المعاملات المسوّاة وغير المسوّاة بحسب تاريخ نهاية الفترة المختارة.',
          'قواعد مطابقة تحدد هامش السماح في السداد وترتيب المطابقة للتسوية الآلية لفواتير العملاء والموردين.',
          'توزيع تحليلي على قيد الشطب الذي يُنشأ أثناء التسوية.',
          'أرباح وخسائر فروق العملة مجمّعة في سطر واحد لكل فاتورة، يمكن فتحه لعرض تفاصيل الحساب.',
          'إهلاك أصول يقبل النسب والأرقام العشرية، وفواتير موردين متزامنة بين الشركات الشقيقة تُطابق آليًا مع أوامر الشراء المتزامنة.'
        ] },
        { p: 'كل تغيير من هذه ينقل ضابطًا رقابيًا من مكان إلى آخر. التفاصيل والضوابط المقابلة في [[blog/odoo-20-bank-reconciliation-and-bill-payments/|التسوية البنكية وسداد الفواتير في {lat}Odoo 20{/lat}]].' },
        { h2: 'ما الذي تغيّر في دورة الموردين في {lat}Odoo 20{/lat}؟' },
        { p: 'تتغير دورة الموردين في أربعة أمور. أولًا، تقول ملاحظات الإصدار إن فواتير الموردين يمكن سدادها فرديًا أو دفعة واحدة بتوقيع واحد من داخل {lat}Odoo{/lat} عبر واجهة جديدة لمزوّدي خدمة بدء الدفع ({lat}PISP{/lat}). أما هل يدعمها بنكك في مصر أو السعودية فأمر تتأكد منه مع {lat}Odoo{/lat} والبنك قبل أن تبني خطتك عليه.' },
        { p: 'ثانيًا، كشف التكرار في فواتير العملاء والموردين بمستويين: أحمر لفاتورة مكررة على الأرجح يجب تصحيحها، وأصفر لاحتمال تكرار يُفحص قبل الترحيل، وبعد الترحيل تبقى التحذيرات الحمراء وحدها. ثالثًا، يكتشف معالج الدفع المدفوعات المعلّقة ويخصمها من المبلغ المستحق. رابعًا، تُقترح بنود الفاتورة من تاريخ الفواتير والبيان، فتُملأ مسبقًا بالمنتج والحساب والضريبة والتوزيع التحليلي. التوقّع يسرّع الإدخال، لكنه يكرر أخطاء التوجيه القديمة إن لم يراجعها أحد. واربطه بالمطابقة الثلاثية للفواتير المرتبطة بأوامر شراء.' },
        { h2: 'ما الذي تغيّر في تقييم المخزون في {lat}Odoo 20{/lat}؟' },
        { p: 'يتغير إقفال تقييم المخزون. ففي التقييم المستمر يمكن إنشاء قيود الاستحقاق من تقرير إقفال تقييم المخزون، فتُرحّل مباشرة إلى حساب تقييم المخزون بدل حساب تغيّر المخزون. وإذا تغيّرت تكلفة منتج بعد تسليمه، بسبب تكاليف إضافية مثلًا، تُحدَّث قيمة التسليم بأثر رجعي، ومعها تكلفة الفاتورة في المحاسبة المستمرة.' },
        { p: 'وتضيف الملاحظات تحميل التكاليف الإضافية على منتجات بعينها داخل عملية النقل، واختيار تاريخ سابق لعرض المخزون، وتقرير أعمار المخزون، وإدارة الكميات والتقييم دون تطبيق المخزون. وكل منها يغيّر طريقة إنتاج مجمل الربح أو بند في الميزانية؛ والضوابط في [[blog/odoo-20-inventory-valuation-changes/|تغييرات تقييم المخزون في {lat}Odoo 20{/lat}]].' },
        { h2: 'ماذا يقدّم الذكاء الاصطناعي في {lat}Odoo 20{/lat} للمحاسبة؟' },
        { p: 'الذكاء الاصطناعي في {lat}Odoo 20{/lat} يجيب، ومن خلال الوكلاء ينفّذ. تقول ملاحظات الإصدار إنك تستطيع سؤال المساعد الذكي عن الوضع المالي لشركتك اعتمادًا على البيانات المحاسبية في قاعدة بياناتك وحدها، وإن كل ميزات الذكاء الاصطناعي تتطلب الآن رصيدًا يُشترى عبر {lat}IAP{/lat}. وتضيف وثائق {lat}Odoo 20.0{/lat} أن الوكلاء يمكن تشغيلهم من الإجراءات الآلية والمجدولة، وأن الوكيل بلا مهارات لا يقدّم إلا معلومات.' },
        { p: 'تعامل مع الإجابات كطريق سريع إلى التقرير الصحيح، ومع أي مخرج للوكيل كمسودة يعتمدها شخص. نموذج الحوكمة في [[blog/odoo-20-ai-agents-finance-controls/|وكلاء الذكاء الاصطناعي في {lat}Odoo 20{/lat} وضوابط المالية]].' },
        { h2: 'ما الذي تغيّر في الفوترة الإلكترونية لدى {lat}ETA{/lat} و{lat}ZATCA{/lat}؟' },
        { p: 'تغيّر التوطينان كلاهما، وكلاهما يحتاج إعادة اختبار بعد الترقية. للسعودية، تذكر ملاحظات الإصدار:' },
        { ul: [
          'دمج مزامنة {lat}ZATCA{/lat} في معالج الإرسال، مع فحوص مسبقة تظهر في شريط تنبيه، وتبويب {lat}ZATCA{/lat} يحفظ سجل المزامنة، ومعالجة دفعات من عرض القائمة.',
          'عدم حجب الفواتير المرسلة بعد انتهاء مهلة الاتصال أو تعطل خوادم {lat}ZATCA{/lat}.',
          'تثبيت طريقة التقريب على مستوى المستند.',
          'تقييد حقلي رقم المبنى والرقم الإضافي بأربعة أرقام بالضبط لتفادي أخطاء التحقق في ملف {lat}XML{/lat}.',
          'اعتماد تاريخ الفاتورة تاريخَ إصدار رسميًا لدى {lat}ZATCA{/lat} بدل تاريخ التأكيد.'
        ] },
        { p: 'ولمصر، تذكر الملاحظات اختيار أنواع نشاط الفروع بالرمز والوصف العربي، وربط وحدات قياس إضافية برموز {lat}ETA{/lat}، وقصر ظهور حقل رمز {lat}ETA{/lat} على ضرائب المبيعات، وتحديث إقرار ضريبة القيمة المضافة وتقارير الخصم لتتوافق مع {lat}ETA{/lat}. وتنص وثائق التوطين المصري على الاختبار في بوابة ما قبل الإنتاج قبل إصدار فواتير حقيقية، ببيانات دخول مختلفة لكل بيئة. وحالات الاختبار في [[blog/zatca-phase-two-odoo-checklist/|قائمة المرحلة الثانية من {lat}ZATCA{/lat}]] و[[blog/egypt-eta-einvoicing-odoo-mistakes/|أخطاء الفوترة الإلكترونية المصرية]].' },
        { h2: 'هل كل مميزات {lat}Odoo 20{/lat} جديدة لمن يعمل على {lat}19.0{/lat}؟' },
        { p: 'ليس تمامًا. تُعلِّم ملاحظات إصدار {lat}Odoo 20{/lat} بعض البنود بأنها متاحة منذ إصدار وسيط على الإنترنت، مثل {lat}19.2{/lat} أو {lat}19.3{/lat}، أو حتى منذ إصدار أقدم. والإصدارات الوسيطة تعمل على {lat}Odoo Online{/lat}، أما قاعدة بيانات على {lat}19.0{/lat} مستضافة على {lat}Odoo.sh{/lat} أو على خادم خاص فتصلها هذه التغييرات مع {lat}20{/lat}. اقرأ هذه العلامات وأنت تبني قائمة الاختبار.' },
        { h2: 'ما الذي يمكن لفريق المالية تأجيله بأمان؟' },
        { p: 'كل ما لا يغيّر طريقة إنتاج رصيد أو اعتماده أو عرضه يمكن أن ينتظر مرحلة ثانية: تغييرات العرض مثل سطر فروق العملة المجمّع، وأدوات المشتريات مثل قواعد إعادة الطلب المقترحة، ووكلاء الذكاء الاصطناعي إلى أن تقرر من يحكمهم. والتأجيل قرار أيضًا، فدوّنه في سجل المشروع.' },
        { h2: 'ما الذي يجب اختباره قبل الترقية إلى {lat}Odoo 20{/lat}؟' },
        { ol: [
          'حصر كل عملية كانت تُرحّل قيودًا يدوية على حسابات البنك، والاتفاق على طريقة تسجيلها من معاملات بنكية.',
          'تشغيل تقرير ملخص التسوية البنكية لشهر مقفل ومقارنته بالتسوية الموقّعة.',
          'إدخال فواتير مكررة معروفة وفواتير متكررة مشروعة، وتسجيل التحذير الذي تلقته كل منها.',
          'إن كانت خدمة {lat}PISP{/lat} متاحة لبنكك، اختبار دفعة كاملة باعتمادات حقيقية، والتأكد أن مستخدمًا بلا صلاحية دفع لا يستطيع إطلاقها.',
          'تشغيل تقرير إقفال التقييم، وتغيير تكلفة منتج تجريبي بعد تسليمه، وتتبّع الأثر على تكلفة المبيعات.',
          'إعادة اختبار الفوترة الإلكترونية لدى {lat}ETA{/lat} أو {lat}ZATCA{/lat} في البيئة التجريبية للجهة، بما فيها الإشعارات الدائنة والمستندات المرفوضة.',
          'مقارنة مجموعات المستخدمين وصلاحيات الاعتماد قبل الترقية وبعدها.'
        ] },
        { h2: 'ما الأخطاء التي نراها عند قراءة ملاحظات الإصدار؟' },
        { ul: [
          'افتراض أن الميزة متاحة في كل مكان، بينما بدء الدفع يعتمد على البنوك المدعومة والذكاء الاصطناعي يعتمد على الرصيد.',
          'اختبار الشاشات لا الأرقام؛ فالزر الذي يعمل لا يثبت شيئًا عن ميزان مراجعة تحرّك.',
          'افتراض أن ترقية التوطين محايدة، بينما قواعد التقريب وتاريخ الإصدار تغيّر ما يُرسل إلى الجهة.',
          'ترك وكلاء الذكاء الاصطناعي يعملون بلا معتمِد مسمّى ولا مالك للموازنة.'
        ] },
        { quote: 'الترقية تغيير في طريقة إنتاج أرقامك. اختبرها على هذا الأساس.' },
        { p: 'وعندما ننفّذ ترقية ضمن [[services/odoo-erp/|خدمة {lat}Odoo ERP{/lat}]] لدينا، تكون هذه الاختبارات جزءًا من القبول، تُجرى على نسخة من الفترات المقفلة لدى الشركة نفسها قبل أن يُطلب من أحد التوقيع.' }
      ],
      faq: [
        { q: 'متى صدر {lat}Odoo 20{/lat}؟', a: 'صدر {lat}Odoo 20{/lat} في سبتمبر {lat}2026{/lat}، وأُعلن في الكلمة الافتتاحية لمؤتمر {lat}Odoo Experience{/lat} في بروكسل يوم {lat}24{/lat} سبتمبر {lat}2026{/lat}. ونسختا {lat}Community{/lat} و{lat}Enterprise{/lat} تحملان رقم الإصدار نفسه.' },
        { q: 'إلى متى سيُدعم {lat}Odoo 20{/lat}؟', a: 'تخطط وثائق {lat}Odoo 20.0{/lat} لانتهاء الدعم القياسي لـ{lat}Odoo 20{/lat} في سبتمبر {lat}2029{/lat}، أي بعد ثلاث سنوات من الإصدار. وقد يليه دعم ممتد مدفوع على {lat}Odoo.sh{/lat} لبعض الإصدارات وعلى الخوادم الخاصة، لكن التحديثات الأمنية تتوقف بانتهاء الدعم القياسي.' },
        { q: 'هل يغيّر {lat}Odoo 20{/lat} الفوترة الإلكترونية لدى {lat}ZATCA{/lat}؟', a: 'نعم. تنقل ملاحظات الإصدار مزامنة {lat}ZATCA{/lat} إلى معالج الإرسال، وتثبّت التقريب على مستوى المستند، وتمنع حجب الفواتير بعد انتهاء المهلة، وتعتمد تاريخ الفاتورة تاريخَ إصدار. أعد اختبار الفوترة في بيئة تجريبية قبل إصدار فواتير حقيقية.' },
        { q: 'هل ميزات الذكاء الاصطناعي في {lat}Odoo 20{/lat} بتكلفة إضافية؟', a: 'تقول ملاحظات الإصدار إن كل ميزات الذكاء الاصطناعي تتطلب الآن رصيدًا يُشترى عبر {lat}IAP{/lat}. ضع الموازنة حسب عدد مرات تشغيل الوكلاء والإجراءات الآلية، لا حسب عدد المستخدمين.' },
        { q: 'هل تستحق الترقية إلى {lat}Odoo 20{/lat} لمن يعمل على {lat}19.0{/lat}؟', a: 'يعتمد ذلك على تغيير بعينه يغطي تكلفته، مثل قيود استحقاق التقييم أو قاعدة معاملات البنك أو إصلاحات التوطين. وبعض البنود صدر مسبقًا على {lat}Odoo Online{/lat}، فتحقق مما هو جديد فعلًا لقاعدة بياناتك.' }
      ],
      sources: [
        { label: '{lat}Odoo{/lat}، ملاحظات الإصدار الرسمية {lat}"Odoo 20 Release Notes"{/lat} (سبتمبر {lat}2026{/lat})', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: الدعم القياسي والممتد {lat}("Standard and extended support"){/lat}', url: 'https://www.odoo.com/documentation/20.0/administration/supported_versions.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: وكلاء الذكاء الاصطناعي {lat}("AI agents"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/agents.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: التوطين المصري {lat}("Egypt"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/egypt.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: التوطين السعودي {lat}("Saudi Arabia"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/fiscal_localizations/saudi_arabia.html' }
      ]
    },
    {
      slug: 'odoo-20-ai-agents-finance-controls',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر وكيل ذكي يقترح قيدًا يمر عبر بوابة رقابة مقفلة باللون السماوي قبل تسجيله.' },
      topic: 'intelligence',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-24',
      updated: '2026-11-30',
      title: 'وكلاء الذكاء الاصطناعي في {lat}Odoo 20{/lat} للمالية: مفيدون، بتكلفة، ويحتاجون إلى معتمِد',
      metaTitle: 'وكلاء الذكاء الاصطناعي في Odoo 20: ضوابط المالية',
      dek: 'يسمح {lat}Odoo 20{/lat} لوكلاء الذكاء الاصطناعي بالعمل من الإجراءات الآلية والمجدولة، لا بالإجابة في المحادثة فقط. وهذا يضعهم داخل بيئة الرقابة لديك، ويجب أن يُحكموا على هذا الأساس.',
      description: 'شرح وكلاء الذكاء الاصطناعي في Odoo 20 للإدارة المالية: المهارات والمصادر والمحفزات ورصيد IAP واتصال MCP، مع إطار رقابي: الوكيل يعدّ المسودة وشخص مسمّى يعتمد.',
      keywords: [
        'وكلاء الذكاء الاصطناعي في أودو 20',
        'Odoo 20 AI agents',
        'حوكمة وكلاء الذكاء الاصطناعي',
        'الذكاء الاصطناعي في أودو والرقابة الداخلية',
        'رصيد IAP في أودو',
        'خادم MCP في أودو'
      ],
      about: ['{lat}Odoo 20{/lat}', 'وكلاء الذكاء الاصطناعي', 'الرقابة الداخلية', 'الفصل بين المهام', 'بروتوكول سياق النموذج ({lat}MCP{/lat})'],
      answer: 'وكيل الذكاء الاصطناعي في {lat}Odoo 20{/lat} مساعد مُهيّأ يفهم الطلبات باللغة الطبيعية، ويقرأ مصادر معرفته، ويستخدم أدوات لتنفيذ مهام داخل قاعدة البيانات. وبحسب وثائق {lat}Odoo{/lat}، لا ينفّذ إلا عبر المهارات المسندة إليه، ويمكن تشغيله من محادثة أو من إجراءات آلية ومجدولة. وكل ميزات الذكاء الاصطناعي تستهلك رصيد {lat}IAP{/lat}. احكمه كموظف جديد: يعدّ المسودة، ويعتمدها شخص مسمّى.',
      takeaways: [
        'الوكيل في {lat}Odoo 20{/lat} بلا مهارات لا يقدّم إلا معلومات؛ المهارات وأدواتها هي ما يسمح له بتغيير السجلات.',
        'يمكن تشغيل الوكلاء من الإجراءات الآلية والمجدولة، أي أنهم يعملون حين لا ينظر أحد إلى الشاشة.',
        'كل ميزات الذكاء الاصطناعي تستهلك رصيد {lat}IAP{/lat}؛ ضع الموازنة حسب تكرار المحفزات، وتأكد من {lat}Odoo{/lat} من النسخ المتاحة.',
        'كل ما يصل إلى دفتر الأستاذ أو الدفع أو بيانات الموردين يبقى مسودة حتى يعتمده شخص مسمّى.',
        'راجع محادثات الأتمتة وتغييرات إعداد الوكلاء واتصالات {lat}MCP{/lat} بوصفها أدلة مراجعة.'
      ],
      body: [
        { p: 'وكلاء الذكاء الاصطناعي في {lat}Odoo 20{/lat} ينقلون الذكاء الاصطناعي من الإجابة عن الأسئلة إلى أداء العمل. فوثائق {lat}Odoo 20.0{/lat} تصف وكيلًا يفهم الطلبات باللغة الطبيعية ويصل إلى المعلومات وينفّذ مهامًا بالأدوات المتاحة له، وتذكر أن الوكلاء يمكن تشغيلهم من الإجراءات الآلية والمجدولة، لا عندما يبدأ شخص محادثة فقط. وهذه لفريق المالية قدرة حقيقية وسؤال رقابي حقيقي في آن واحد.' },
        { p: 'الوكيل الذي ينشئ السجلات أو يعدّلها وفق جدول يؤدي عملًا لو أداه موظف لكان داخل مصفوفة الاعتماد. يشرح هذا المقال ما الوكيل في {lat}Odoo 20{/lat}، وما تكلفته، وإطار الرقابة الذي نستخدمه حتى يساعد الإقفال بدل أن يضعفه.' },
        { h2: 'ما وكيل الذكاء الاصطناعي في {lat}Odoo 20{/lat}؟' },
        { p: 'وكيل الذكاء الاصطناعي في {lat}Odoo 20{/lat} سجل في قاعدة البيانات يجمع التعليمات والمهارات ومصادر المعرفة والمحفزات، ليجيب نموذج لغوي عن الأسئلة، ويتصرف في السجلات حيث تسمح مهاراته. وبلغة المالية: الوكيل تعليمة دائمة قادرة على التنفيذ، يستيقظ على محفز، ويقرأ ما تسمح به مصادره، ويغيّر السجلات في حدود الأدوات والصلاحيات الممنوحة له.' },
        { table: {
          caption: 'مكونات وكيل الذكاء الاصطناعي في {lat}Odoo 20{/lat} من ملاحظات الإصدار والوثائق الرسمية، والسؤال المالي لكل منها',
          head: ['المكوّن', 'ما تقوله {lat}Odoo{/lat}', 'السؤال المالي'],
          rows: [
            ['المهارات', 'كانت تسمى المواضيع: مجموعات من التعليمات والأدوات لسياق محدد؛ والوكيل بلا مهارات لا يقدّم إلا معلومات', 'أي المهارات تسمح للوكيل بإنشاء السجلات أو تعديلها، ومن وافق عليها؟'],
            ['مصادر المعرفة', 'ملفات مرفوعة، وروابط مواقع، وملفات تطبيق المستندات، ومقالات تطبيق المعرفة؛ ويمكن إعادة معالجة المصادر يدويًا لاستخدام أحدث نسخة', 'هل يقرأ الوكيل السياسة الحالية أم سياسة العام الماضي؟'],
            ['المحفزات', 'مستخدم يبدأ محادثة، أو إجراء آلي أو مجدول يستدعي الوكيل', 'ما الذي يعمل دون حضور شخص، وبأي تكرار؟'],
            ['محادثات الأتمتة', 'يستطيع المستخدمون الاطلاع على طريقة تعامل الوكلاء معها وطلب تعديلات بناءً على الأخطاء', 'من يراجعها، وكيف تُوثَّق المراجعة؟'],
            ['التحديث الذاتي', 'تذكر ملاحظات الإصدار أن الوكلاء صاروا يحدّثون أنفسهم لخدمة حالات استخدامهم', 'كيف يُكتشف تغيّر سلوك الوكيل ويُعتمد؟'],
            ['الرصيد', 'كل ميزات الذكاء الاصطناعي تتطلب رصيدًا يُشترى عبر {lat}IAP{/lat}', 'من يملك موازنة الرصيد؟']
          ]
        } },
        { h2: 'ماذا يستطيع وكلاء {lat}Odoo 20{/lat} أن يقدّموا للمالية اليوم؟' },
        { p: 'أوضح استخدام مالي جاهز هو المساعد الذكي: تقول ملاحظات الإصدار إنك تستطيع سؤاله عن الوضع المالي لشركتك اعتمادًا على البيانات المحاسبية في قاعدة بياناتك وحدها. هذا يربطه بدفاترك، وهو أيضًا حدّه: إن كانت حركات البنك غير مسوّاة أو المستحقات غير مرحّلة، فإجابته من الدفاتر كما هي.' },
        { p: 'أما ما عدا ذلك فيعتمد على المهارات والأدوات التي تهيّئها. فوثائق خادم {lat}MCP{/lat} في {lat}Odoo{/lat} تسرد أدوات تسمح لوكيل خارجي بالبحث في السجلات وقراءتها، وحيث تُفعَّل، بإنشائها وتعديلها. ولهذا فإعداد الوكيل قرار مالي لا تقني فقط. وللخريطة الأوسع اقرأ [[blog/odoo-20-ai-features-accounting/|ميزات الذكاء الاصطناعي في {lat}Odoo 20{/lat} للمحاسبة]].' },
        { h2: 'من يستطيع استخدام وكلاء {lat}Odoo 20{/lat}، وما تكلفتهم؟' },
        { p: 'تقول ملاحظات الإصدار إن كل ميزات الذكاء الاصطناعي تتطلب الآن رصيدًا يُشترى عبر {lat}IAP{/lat}، وتشرح وثائق {lat}IAP{/lat} أن الرصيد يُستهلك مع استخدام الخدمات. ولا تحدد ملاحظات الإصدار أي النسخ أو الباقات تتضمن الوكلاء، فتأكد من {lat}Odoo{/lat} لنسختك واشتراكك قبل أن تبني إجراءً عليهم.' },
        { p: 'الوكيل المرتبط بمحفز مجدول قد يستهلك رصيدًا في كل تشغيل، سواء وجد عملًا مفيدًا أم لا. والتكلفة التي تنمو مع الجدول لا مع الاستخدام يسهل أن تفوت الموازنة، ويسهل إصلاحها متى صار لها مالك.' },
        { ul: [
          'سمِّ مالكًا لرصيد {lat}IAP{/lat} وراجع الاستهلاك شهريًا لكل وكيل ولكل محفز.',
          'اضبط تكرار المحفز على حاجة العمل؛ فالمراجعة الأسبوعية لا تحتاج محفزًا يوميًا.',
          'أوقف الوكلاء الذين لم يعد لهم غرض واضح بدل تركهم يعملون بصمت.'
        ] },
        { h2: 'كيف تحكم الإدارة المالية وكيلًا يستطيع تغيير السجلات؟' },
        { p: 'تحكمه كما تحكم موظفًا يملك الصلاحيات نفسها. كون المنفّذ برنامجًا لا يلغي الحاجة إلى التفويض؛ بل يلغي ذريعة أن أحدًا نظر.' },
        { ul: [
          'الوكيل يعدّ المسودة: كل ما يمس دفتر الأستاذ أو الدفع أو بيانات الموردين يبقى مسودة حتى يراجعه شخص.',
          'شخص مسمّى يعتمد: لا صندوق بريد عام ولا من هيّأ الوكيل تلقائيًا، بل معتمِد محدد يملك صلاحية هذا النوع وهذا الحجم، مرتبط بـ[[blog/materiality-isa-320-threshold/|حد الأهمية النسبية]].',
          'الفصل بين المهام قائم: من يكتب تعليمات الوكيل ومهاراته لا يكون وحده من يعتمد مخرجاته؛ انظر [[blog/ai-segregation-of-duties-internal-controls/|وكلاء الذكاء الاصطناعي داخل الفصل بين المهام]].',
          'الصلاحيات في حدها الأدنى: شغّل الوكيل وأي اتصال {lat}MCP{/lat} بمستخدم مخصص يصل إلى ما يحتاجه فقط.',
          'تغييرات الإعداد مضبوطة: أي تغيير في التعليمات أو المهارات أو المصادر، سواء أجراه شخص أو أجراه الوكيل بتحديث نفسه، يراجعه أحد ويُوثَّق.',
          'الأدلة محفوظة: تبقى المحادثات حتى {lat}30{/lat} يومًا بعد آخر رسالة بحسب ملاحظات الإصدار، فانسخ ما يدعم قيدًا إلى سجل الاعتماد على القيد نفسه.'
        ] },
        { quote: 'وكيل يملك صلاحية الكتابة بلا معتمِد ليس أتمتة. إنه قيد يومية لم يراجعه أحد، وله جدول زمني.' },
        { h2: 'ماذا يتضمن سجل وكلاء الذكاء الاصطناعي؟' },
        { p: 'سجل الوكلاء هو القائمة الواحدة التي تعرف منها المراجعة الداخلية والمدير المالي أي الوكلاء موجودون ومن المسؤول عن كل منهم. نحتفظ به جدولًا قصيرًا، صفًا لكل وكيل:' },
        { table: {
          caption: 'الحد الأدنى من حقول سجل وكلاء الذكاء الاصطناعي في {lat}Odoo 20{/lat} (من ممارسة {lat}MFT{/lat})',
          head: ['الحقل', 'ما يُسجَّل', 'لماذا يهم'],
          rows: [
            ['الغرض', 'جملة واحدة عن المهمة التي يؤديها الوكيل', 'الوكيل بلا غرض يجب إيقافه'],
            ['المحفز والتكرار', 'محادثة أو إجراء آلي أو مجدول، وكم مرة', 'يفسّر استهلاك الرصيد ومتى يعمل دون حضور'],
            ['المهارات والأدوات', 'المهارات المسندة وهل ينشئ أي منها سجلات أو يعدّلها', 'يفصل الوكلاء القارئين عن المنفّذين'],
            ['المستخدم والصلاحيات', 'المستخدم الذي يعمل الوكيل باسمه ومجموعات صلاحياته', 'يدعم اختبار الفصل بين المهام'],
            ['المعتمِد', 'الشخص المسمّى الذي يعتمد ما يصل إلى دفتر الأستاذ', 'إن كان فارغًا فالوكيل غير جاهز'],
            ['آخر مراجعة', 'تاريخ آخر مراجعة للإعداد واسم المراجع', 'يثبت أن الضابط يعمل، لا أنه صُمّم فقط']
          ]
        } },
        { h2: 'كيف تختبر المراجعة الداخلية وكلاء {lat}Odoo 20{/lat}؟' },
        { ol: [
          'الحصول على سجل الوكلاء ومطابقته مع الوكلاء المهيّئين في قاعدة البيانات، وفحص أي وكيل غير مدرج.',
          'لكل وكيل لديه مهارات تنشئ السجلات أو تعدّلها، حصر السجلات التي غيّرها في الفترة.',
          'أخذ عينة من هذه التغييرات والتأكد أن كل تغيير يمس الدفاتر اعتمده شخص غير من هيّأ الوكيل.',
          'مراجعة محادثات الأتمتة للعينة والتأكد أن الأخطاء رُفعت وعولجت لا تُجوهلت.',
          'مقارنة تغييرات مجموعات مستخدمي الوكلاء بالطلبات المعتمدة؛ إذ تضيف ملاحظات إصدار {lat}Odoo 20{/lat} تتبّع تغييرات مجموعات المستخدمين.',
          'حصر اتصالات {lat}MCP{/lat} والتأكد أن كلًّا منها يعمل بمستخدم مخصص وصلاحيات محدودة، كما في [[blog/connect-ai-to-odoo-continuous-audit/|ربط الذكاء الاصطناعي بـ{lat}Odoo{/lat} للمراجعة المستمرة]].',
          'مقارنة استهلاك رصيد {lat}IAP{/lat} بالوكلاء المتوقع تشغيلهم؛ فالاستهلاك غير المفسَّر كثيرًا ما يكون أول علامة على محفز منسي.'
        ] },
        { h2: 'ما الأخطاء الشائعة مع وكلاء الذكاء الاصطناعي في أنظمة {lat}ERP{/lat}؟' },
        { ul: [
          'اعتبار ضغطة إذن تفاعلية من صاحب التعليمة نفسه اعتمادًا مستقلًا.',
          'ترك مسؤول النظام نفسه يهيّئ الوكلاء ويمنحهم الصلاحيات ويعتمد مخرجاتهم.',
          'توجيه الوكيل إلى مصادر قديمة وعدم إعادة معالجتها بعد تغيّر السياسة.',
          'الاعتماد على المحادثات المحفوظة كمسار مراجعة، وهي محفوظة لمدة محدودة.',
          'تشغيل الوكلاء على مستوى الشركة كلها قبل تجربتهم على عملية واحدة ومعتمِد واحد.'
        ] },
        { h2: 'كيف يقارن هذا بنهج {lat}MFT{/lat}؟' },
        { p: 'هي القاعدة التي بنينا عليها وكلاءنا، وشرحناها في [[blog/agents-draft-people-approve/|الوكلاء يعدّون والبشر يعتمدون]]. وكلاؤنا يعدّون الملاحظات والقيود التصحيحية والتسويات، ويعتمدها مراجعون مسمّون حسب الأهمية النسبية، وتتم التصحيحات بقيود عكسية لا بالحذف. وكل عبارة في المسودة يجب أن تستشهد بالسجلات التي جاءت منها، وهو المبدأ المشروح في [[blog/ai-audit-trail-zero-hallucination/|مقالنا عن مسار المراجعة للذكاء الاصطناعي]].' },
        { p: 'ويمكن حكم وكلاء {lat}Odoo 20{/lat} بالطريقة نفسها. فـ{lat}Odoo{/lat} توفّر المهارات والمحفزات ومحادثات الأتمتة، أما تصميم الاعتماد فقرارك قبل أن يبدأ أول وكيل. وحين تريد الشركة مراجعة مستقلة لهذا التصميم، تختبره [[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا مقابل السجل أعلاه.' }
      ],
      faq: [
        { q: 'هل وكلاء الذكاء الاصطناعي في {lat}Odoo 20{/lat} متاحون في نسخة {lat}Community{/lat}؟', a: 'لا تحدد ملاحظات إصدار {lat}Odoo 20{/lat} أي النسخ أو الباقات تتضمن الوكلاء. تأكد من {lat}Odoo{/lat} لنسختك واشتراكك قبل أن تصمم إجراءً يعتمد عليهم.' },
        { q: 'كيف تُحتسب تكلفة وكلاء الذكاء الاصطناعي في {lat}Odoo{/lat}؟', a: 'كل ميزات الذكاء الاصطناعي في {lat}Odoo 20{/lat} تتطلب رصيدًا يُشترى عبر {lat}IAP{/lat}. والوكيل المرتبط بمحفز مجدول قد يستهلك رصيدًا في كل تشغيل، فاضبط التكرار على حاجة العمل وراجع الاستهلاك شهريًا.' },
        { q: 'هل يستطيع وكيل في {lat}Odoo 20{/lat} ترحيل قيود محاسبية دون اعتماد؟', a: 'الوكيل الذي يملك مهارات وأدوات لإنشاء السجلات أو تعديلها يعمل في حدود صلاحيات المستخدم الذي يعمل باسمه. أما اشتراط الاعتماد فضابط تصممه أنت: أبقِ مخرجاته مسودة واشترط معتمِدًا مسمّى.' },
        { q: 'كم تحتفظ {lat}Odoo{/lat} بمحادثات الذكاء الاصطناعي؟', a: 'تقول ملاحظات إصدار {lat}Odoo 20{/lat} إن المحادثات تُحفظ حتى {lat}30{/lat} يومًا بعد آخر رسالة. فإن دعمت محادثة قيدًا أو قرارًا، انسخ الإجابة المعنية إلى سجل الاعتماد بدل الاعتماد على سجل المحادثة.' },
        { q: 'ما استخدام خادم {lat}MCP{/lat} في {lat}Odoo{/lat}؟', a: 'تصف وثائق {lat}Odoo{/lat} خادم {lat}MCP{/lat} يسمح لوكيل ذكاء اصطناعي خارجي بالوصول إلى بيانات {lat}Odoo{/lat} واستخدام الأدوات التي تتيحها قاعدة البيانات، ومنها أدوات القراءة، وحيث تُفعَّل، أدوات الإنشاء والتعديل. امنح كل اتصال مستخدمًا مخصصًا بصلاحيات محدودة وسجّل نشاطه.' }
      ],
      sources: [
        { label: '{lat}Odoo{/lat}، ملاحظات الإصدار الرسمية {lat}"Odoo 20 Release Notes"{/lat} (سبتمبر {lat}2026{/lat})', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: وكلاء الذكاء الاصطناعي {lat}("AI agents"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/agents.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: أدوات {lat}MCP{/lat} المتاحة {lat}("Available MCP tools"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server/mcp_tools.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: المشتريات داخل التطبيق {lat}("In-app purchases (IAP)"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/essentials/in_app_purchase.html' }
      ]
    },
    {
      slug: 'odoo-20-bank-reconciliation-and-bill-payments',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر فواتير موردين مجمّعة في دفعة واحدة باللون السماوي تطابق سطرًا في كشف البنك.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-23',
      updated: '2026-11-30',
      title: 'التسوية البنكية وسداد فواتير الموردين في {lat}Odoo 20{/lat}: القواعد الجديدة والضوابط التي تحتاجها',
      metaTitle: 'التسوية البنكية وسداد الفواتير في Odoo 20',
      dek: 'قيود البنك تنشأ الآن من معاملات بنكية، وفواتير الموردين تُسدّد من داخل {lat}Odoo{/lat}، والتكرار يُعلَّم بلونين. وكل تغيير ينقل ضابطًا رقابيًا.',
      description: 'شرح التسوية البنكية في Odoo 20: قيود تنشأ من معاملات البنك، وتقرير الملخص، وقواعد المطابقة، وسداد الفواتير عبر PISP، وتحذيرات التكرار، والضوابط المطلوبة لكل منها.',
      keywords: [
        'التسوية البنكية في أودو 20',
        'سداد فواتير الموردين من أودو',
        'تقرير ملخص التسوية البنكية Odoo',
        'كشف الفواتير المكررة في أودو',
        'قواعد المطابقة في أودو',
        'ضوابط التسوية البنكية'
      ],
      about: ['{lat}Odoo 20{/lat}', 'التسوية البنكية', 'الحسابات الدائنة', 'مزوّد خدمة بدء الدفع ({lat}PISP{/lat})', 'الرقابة الداخلية'],
      answer: 'في {lat}Odoo 20{/lat} يجب أن ينشأ كل قيد يمس حساب البنك من معاملة بنكية، ويعرض تقرير ملخص المعاملات المسوّاة وغير المسوّاة في تاريخ نهاية الفترة، وتحدد قواعد المطابقة هامش السماح وترتيب المطابقة، ويمكن سداد الفواتير دفعة واحدة بتوقيع واحد عبر واجهة {lat}PISP{/lat}. اقرن ذلك باعتماد قبل الدفع، وعدد محدود ممن يطلقون المدفوعات، ومراجعة موثقة لقائمة التكرار.',
      takeaways: [
        'القيد اليدوي المباشر على حساب البنك لم يعد ممكنًا في {lat}Odoo 20{/lat}؛ احصر التحويلات والعمولات والتصحيحات قبل الترقية.',
        'تقرير ملخص التسوية البنكية دليل نهاية الفترة؛ يوقّعه المُعِدّ والمراجع كل شهر.',
        'تحذيرات أرصدة الكشف لا تمنع الحفظ، فيجب أن يزيلها مراجع قبل إقفال الفترة.',
        'السداد عبر {lat}PISP{/lat} ينقل إطلاق الدفع إلى داخل {lat}Odoo{/lat}، فيجب أن تنتقل مصفوفة الاعتماد معه.',
        'التحذير الأحمر يحتاج تصحيحًا والأصفر يحتاج فحصًا من شخص غير مُدخل الفاتورة.'
      ],
      body: [
        { p: 'التسوية البنكية في {lat}Odoo 20{/lat} تعمل بقاعدة أشد مما سبق: كل قيد يمس حساب البنك يجب أن يبدأ من معاملة بنكية. والتسوية البنكية هي العملية الشهرية لمطابقة رصيد البنك في الدفاتر مع كشف البنك وتفسير كل فرق. وتغيّر ملاحظات الإصدار الرسمية لـ{lat}Odoo 20{/lat} هذه العملية وطريقة سداد الموردين معًا، وكل تغيير ينقل ضابطًا رقابيًا من مكان إلى آخر.' },
        { p: 'يشرح هذا المقال ما الذي تغيّر، وماذا يعني لملف نهاية الشهر، وأي الضوابط يجب إضافتها، مع خطة اختبار تشغّلها على نسخة من بياناتك.' },
        { h2: 'لماذا يجب أن تنشأ قيود البنك من معاملات بنكية في {lat}Odoo 20{/lat}؟' },
        { p: 'لأن {lat}Odoo 20{/lat} يمنع القيود اليدوية على حسابات البنك التي تخل باتساق رصيد البنك. فالمشكلة الكلاسيكية في التسوية قيد يدوي مرحّل مباشرة على حساب البنك: عمولة بنكية أو تحويل أو تصحيح. يتحرك الدفتر ولا يتحرك الكشف، ويبقى الفرق معلقًا في التسوية حتى يفسّره أحد. أما بالقاعدة الجديدة فالمعاملة البنكية أولًا، والمحاسبة تتبعها.' },
        { p: 'الفرق المالية التي اعتمدت على قيود بنكية يدوية للتحويل بين الحسابات أو الأرصدة الافتتاحية أو التصحيحات يجب أن تحصر هذه الحالات قبل الترقية وتقرر كيف تُسجَّل كل منها. هذا قرار تصميم لا ملاحظة تدريب، ومكانه [[blog/odoo-20-upgrade-plan-17-18-19/|خطة الترقية إلى {lat}Odoo 20{/lat}]].' },
        { h2: 'ما الذي تغيّر في التسوية البنكية في {lat}Odoo 20{/lat}؟' },
        { p: 'يغيّر {lat}Odoo 20{/lat} ستة أمور في دورة البنك والتسوية بحسب ملاحظات الإصدار. يقرن الجدول كلًّا منها بالضابط الذي نضيفه.' },
        { table: {
          caption: 'تغييرات التسوية البنكية في {lat}Odoo 20{/lat} من ملاحظات الإصدار الرسمية، والضابط المطلوب لكل منها',
          head: ['التغيير في {lat}Odoo 20{/lat}', 'معناه عمليًا', 'الضابط المطلوب'],
          rows: [
            ['قيود البنك تنشأ من معاملات بنكية', 'لا قيد يدوي مباشر على حساب البنك', 'مسار موثق للتحويلات والعمولات والتصحيحات'],
            ['رسائل أدق عند اعتماد الكشف', 'اكتشاف أسرع لفروق الأرصدة', 'مراجع يزيل كل تحذير رصيد قبل إقفال الفترة'],
            ['تقرير ملخص التسوية البنكية', 'المعاملات المسوّاة وغير المسوّاة بحسب تاريخ نهاية الفترة المختارة', 'تقرير موقّع من المُعِدّ والمراجع في ملف نهاية الشهر'],
            ['قواعد مطابقة بهامش سماح وترتيب مطابقة', 'تسوية آلية لفواتير العملاء والموردين ضمن هامش', 'اعتماد تغييرات القواعد وتوثيقها، وعينة شهرية من البنود المسوّاة آليًا'],
            ['توزيع تحليلي على قيود الشطب', 'تحميل العمولات والفروق الصغيرة على مركز تكلفة', 'حد مكتوب للشطب ومستخدمون مخوّلون'],
            ['خيار تشغيل التسوية الآلية، والتسوية اليدوية على أي حساب', 'مزيد من التسوية بالقواعد أو بأي مستخدم لديه صلاحية', 'تقييد من يسوّي الحسابات الرقابية']
          ]
        } },
        { p: 'وهناك تغييران صغيران في الواجهة يمسان أدلة التدريب: خانة السماح بالتسوية صار اسمها تسوية المدفوعات ({lat}Payment Reconciliation{/lat})، وزر التعليم كمسوّى انتقل إلى قائمة الإجراءات.' },
        { h2: 'ماذا يقدّم تقرير ملخص التسوية البنكية؟' },
        { p: 'يقدّم صورة نهاية الفترة للمعاملات المسوّاة وغير المسوّاة، وهو المستند الذي يطلبه المراجع في كل إقفال. اجعله جزءًا من ملف نهاية الشهر، بتوقيع المُعِدّ والمراجع. وافحص البنود غير المسوّاة حسب عمرها لا حجمها وحده؛ فالبند الصغير القديم كثيرًا ما يكون عرضًا لعملية لا يملكها أحد.' },
        { p: 'وتضيف وثائق {lat}Odoo 20.0{/lat} عن المعاملات تفصيلًا مهمًا لتصميم الضوابط: يظهر تحذير إذا لم يطابق الرصيد الافتتاحي للكشف الرصيدَ الختامي السابق، أو لم يطابق الرصيد الختامي الرصيدَ الجاري، لكن الحفظ يبقى ممكنًا دون حلّه. التحذير ليس منعًا، فيجب أن يؤكد توقيع المراجع أن لا تحذيرات أرصدة مفتوحة. وللضوابط كاملة انظر [[blog/bank-reconciliation-controls/|ضوابط التسوية البنكية]].' },
        { h2: 'كيف تغيّر قواعد المطابقة وقيود الشطب العمل اليومي؟' },
        { p: 'قواعد المطابقة تخفف العمل الروتيني لكنها تركّز الخطر في الإعداد. تقول ملاحظات الإصدار إنك تستطيع إعداد قواعد مطابقة تحدد هامش السماح في السداد وترتيب المطابقة للتسوية الآلية. والهامش الواسع يسوّي البند الخطأ ويخفي سدادًا ناقصًا. راجع القواعد عند إنشائها وعند تغييرها، وخذ عينة شهرية من البنود المسوّاة آليًا.' },
        { p: 'أما التوزيع التحليلي على قيود الشطب فيسمح بتحميل العمولات البنكية على مركز تكلفة بدل حساب عام. اتفقوا على أنواع الشطب المقبولة وحدها الأقصى ومن يرحّلها. وإن كنتم تؤتمتون المزيد من هذا العمل، فطبقة المراجعة مشروحة في [[blog/ai-journal-entries-bank-reconciliation/|أتمتة القيود والتسوية البنكية بالذكاء الاصطناعي]].' },
        { h2: 'كيف يعمل سداد فواتير الموردين من {lat}Odoo 20{/lat}؟' },
        { p: 'بحسب ملاحظات الإصدار، يتيح {lat}Odoo 20{/lat} سداد الفواتير فرديًا أو دفعة واحدة بتوقيع واحد من داخل النظام عبر واجهة جديدة لمزوّدي خدمة بدء الدفع ({lat}PISP{/lat}). أما دعم بنكك في مصر أو السعودية فلا يُفترض: تأكد منه مع {lat}Odoo{/lat} ومع البنك قبل التخطيط.' },
        { p: 'وحيث تتاح الخدمة، ينتقل إطلاق الدفع من بوابة البنك إلى داخل {lat}Odoo{/lat}، وقد لا تعود سلسلة الاعتماد في بوابة البنك البوابة الوحيدة. وتذكر الملاحظات أيضًا أن معالج الدفع صار يكتشف المدفوعات المعلّقة ويخصمها من المبلغ المستحق، ما يغلق طريقًا من طرق السداد المزدوج.' },
        { h2: 'ماذا تعني تحذيرات التكرار الحمراء والصفراء في {lat}Odoo 20{/lat}؟' },
        { p: 'الأحمر يعني فاتورة مكررة على الأرجح يجب تصحيحها، والأصفر يعني احتمال تكرار يُفحص قبل الترحيل، وبعد الترحيل تبقى التحذيرات الحمراء وحدها. والفواتير المكررة من أكثر أخطاء الموردين شيوعًا، فالميزة مفيدة، لكن التحذير لا يصير ضابطًا إلا إذا تصرّف أحد بناءً عليه وسُجّل التصرف.' },
        { p: 'ولمعاملات البنك منطق تكرار خاص بها. تقول وثائق {lat}Odoo{/lat} إن المعاملات المحتمل تكرارها تُحدَّد بالمبلغ والتاريخ ورقم الحساب، أو برقم المعاملة إن جاءت من المزامنة البنكية، وتظهر المعاملات التي يعلّمها مزوّد المزامنة في تبويب مستقل. راجع القائمتين في نهاية كل شهر.' },
        { h2: 'أي الضوابط يجب أن تتغير مع سداد الفواتير في {lat}Odoo 20{/lat}؟' },
        { ul: [
          'الاعتماد قبل الدفع: تُعتمد الفاتورة وفق مصفوفة الاعتماد قبل أن يمكن اختيارها للسداد، ويظهر الاعتماد عليها. واقرن ذلك بـ[[blog/three-way-match-purchase-controls/|المطابقة الثلاثية]] للفواتير المرتبطة بأوامر شراء.',
          'من يطلق المدفوعات: قصر بدء الدفع على مجموعة صغيرة مسمّاة لا تنشئ الموردين ولا تُدخل الفواتير، اتساقًا مع [[blog/segregation-of-duties-odoo/|الفصل بين المهام في {lat}Odoo{/lat}]].',
          'حدود البنك: إبقاء حدود التفويض لدى البنك متسقة مع {lat}Odoo{/lat} حتى لا يصير أي طرف ختمًا شكليًا.',
          'مراجعة التكرار: لا يُتجاوز تحذير أحمر دون سبب موثق، ويزيل التحذيرات الصفراء شخص غير مُدخل الفاتورة.',
          'الإعداد: تغييرات قواعد المطابقة وهوامش السماح وحسابات الشطب تُعتمد وتُوثَّق.'
        ] },
        { quote: 'حين ينتقل زر الدفع إلى داخل نظام {lat}ERP{/lat}، يجب أن تنتقل مصفوفة الاعتماد معه.' },
        { h2: 'كيف تُقفل شهر البنك في {lat}Odoo 20{/lat}؟' },
        { ol: [
          'استيراد كل معاملات البنك أو مزامنتها حتى تاريخ نهاية الفترة، وإزالة أي تحذيرات أرصدة على الكشف.',
          'تشغيل التسوية الآلية، ثم مراجعة المعاملات غير المطابقة وتبويبات التكرار.',
          'تسجيل العمولات والفروق بقيود شطب ضمن الحد المتفق عليه، مع التوزيع التحليلي حيث يلزم.',
          'أخذ عينة من البنود المسوّاة آليًا ومطابقتها مع المستندات الأصلية.',
          'تشغيل تقرير ملخص التسوية البنكية في تاريخ نهاية الفترة ومطابقة رصيد الدفتر مع الكشف.',
          'تفسير كل بند غير مسوّى حسب عمره ومالكه، ثم توقيع التقرير من المُعِدّ والمراجع.',
          'إقفال الفترة وفق [[blog/month-end-close-checklist-odoo/|قائمة إقفال نهاية الشهر]].'
        ] },
        { h2: 'ما الأخطاء التي يجب تجنبها؟' },
        { ul: [
          'الترقية قبل تقرير طريقة تسجيل التحويلات بين الحسابات والأرصدة الافتتاحية من معاملات بنكية.',
          'توسيع هامش السماح لتقصير قائمة البنود غير المطابقة.',
          'منح صلاحية بدء الدفع لمن يُدخل الفواتير أو يعدّل الحسابات البنكية للموردين.',
          'اعتبار الكشف المحفوظ كشفًا مراجَعًا رغم أن تحذيرات الأرصدة لم تُزل.'
        ] },
        { h2: 'ما الذي يجب اختباره قبل الاعتماد على هذه الميزات؟' },
        { p: 'شغّل تقرير الملخص لفترة أقفلتها بالفعل وقارنه بتسويتك الموقّعة. أدخل فواتير مكررة معروفة وفواتير متكررة مشروعة وسجّل التحذير الذي تلقته كل منها. وإن كان بنكك يتيح بدء الدفع، فاختبر دفعة كاملة باعتمادات حقيقية وتأكد أن مستخدمًا بلا صلاحية دفع لا يستطيع إطلاقها.' },
        { p: 'وضمن [[services/internal-audit/|خدمة المراجعة الداخلية]] لدينا نراجع الصلاحيات وتغييرات القواعد وعينة من المدفوعات مقابل الفواتير المعتمدة، لأن الميزات الجديدة لا تكون أقوى من الأشخاص المسموح لهم باستخدامها.' }
      ],
      faq: [
        { q: 'هل ما زال ممكنًا ترحيل قيود يدوية على حساب البنك في {lat}Odoo 20{/lat}؟', a: 'لا. بحسب ملاحظات إصدار {lat}Odoo 20{/lat}، يجب أن تنشأ كل قيود اليومية التي تمس حسابات البنك من معاملات بنكية. قرّر قبل الترقية كيف ستُسجَّل التحويلات والعمولات والأرصدة الافتتاحية والتصحيحات.' },
        { q: 'هل أستطيع سداد فواتير الموردين مباشرة من {lat}Odoo 20{/lat} في مصر أو السعودية؟', a: 'يضيف {lat}Odoo 20{/lat} واجهة {lat}PISP{/lat} لسداد الفواتير فرديًا أو دفعة واحدة بتوقيع واحد. والدعم يعتمد على ارتباط بنكك بالخدمة، فتأكد مع {lat}Odoo{/lat} والبنك قبل التخطيط لها.' },
        { q: 'ما الفرق بين تحذير التكرار الأحمر والأصفر؟', a: 'الأحمر يعلّم فاتورة مكررة على الأرجح يجب تصحيحها. والأصفر يعلّم احتمال تكرار يُفحص قبل الترحيل، وبعد الترحيل تبقى التحذيرات الحمراء وحدها.' },
        { q: 'هل يمنعني {lat}Odoo{/lat} من حفظ كشف بنك فيه فرق في الأرصدة؟', a: 'تقول وثائق {lat}Odoo 20.0{/lat} إن تحذيرًا يظهر إذا لم تتطابق الأرصدة الافتتاحية أو الختامية، لكن الكشف يمكن حفظه. ولهذا يجب أن يؤكد مراجع خلوّ الكشف من تحذيرات الأرصدة قبل إقفال الفترة.' },
        { q: 'ماذا يحتوي ملف التسوية البنكية الشهري في {lat}Odoo 20{/lat}؟', a: 'تقرير ملخص التسوية البنكية في تاريخ نهاية الفترة، وكشف البنك، وقائمة بأعمار البنود غير المسوّاة ومالكيها، ودليل عينة البنود المسوّاة آليًا. ويوقّعه المُعِدّ والمراجع قبل إقفال الفترة.' }
      ],
      sources: [
        { label: '{lat}Odoo{/lat}، ملاحظات الإصدار الرسمية {lat}"Odoo 20 Release Notes"{/lat} (سبتمبر {lat}2026{/lat})', url: 'https://www.odoo.com/odoo-20-release-notes' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: التسوية البنكية {lat}("Bank reconciliation"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: المعاملات {lat}("Transactions"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/transactions.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}: المدفوعات {lat}("Payments"){/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/payments.html' }
      ]
    }
  ]
};
