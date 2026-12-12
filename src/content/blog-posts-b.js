// Blog batch B: six posts on internal audit, controls, Odoo reconciliation, Virtual CFO vs full-time CFO and cash forecasting.
// Same rules as blog.en.js / blog.ar.js: founder's voice, no client figures, no long dashes, {lat} in Arabic.
// Expanded and sourced 30 Nov 2026 (updated, reviewer, metaTitle, keywords, about, sources).

module.exports = {
  en: [
    {
      slug: 'what-is-internal-audit',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a process flow under a magnifying lens, the step in focus highlighted in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-04-25',
      updated: '2026-11-30',
      title: 'What is internal audit? Definition, standards and how an engagement works',
      metaTitle: 'What Is Internal Audit? Definition and Standards',
      dek: 'Internal audit is not a smaller external audit. It answers a different question, for a different reader, on a different timetable. Here is what it is, which standards govern it, and what a real engagement produces.',
      description: 'What is internal audit? The IIA definition, the 2024 Global Internal Audit Standards, the Three Lines Model, how an engagement runs and what a finding contains.',
      keywords: [
        'what is internal audit',
        'internal audit definition',
        'Global Internal Audit Standards 2024',
        'internal audit process steps',
        'internal audit finding example',
        'Three Lines Model internal audit'
      ],
      about: ['Internal audit', 'The Institute of Internal Auditors (IIA)', 'Global Internal Audit Standards', 'IIA Three Lines Model', 'COSO Internal Control Integrated Framework'],
      answer: 'Internal audit is an independent, objective function that gives the board and management assurance and advice on whether governance, risk management and controls actually work. It follows the IIA’s Global Internal Audit Standards, effective 9 January 2025, reports to the board or owners rather than to the people it reviews, and delivers findings with a root cause, an owner and a deadline.',
      takeaways: [
        'Internal audit tests whether governance, risk management and controls work; it does not give an opinion on the financial statements.',
        'Since 9 January 2025 the profession follows the IIA’s Global Internal Audit Standards: five domains and 15 principles.',
        'Independence comes from the reporting line: the function answers to the board or owners, not to management.',
        'An engagement runs from risk assessment to follow-up, and every finding names a cause, an owner and a date.',
        'A finding reports an anomaly with evidence; whether it is an error or something worse is established later, not assumed.'
      ],
      body: [
        { p: 'Most owners first meet the word audit through their external auditor: a firm that arrives after year-end, asks for confirmations and schedules, and signs an opinion on the financial statements. So when someone proposes internal audit, the natural assumption is that it is the same exercise, done more often, by someone closer to home. It is not. What is internal audit, then? This article is the definitional answer: what the function is, which standards govern it, how a single engagement runs, and what a usable finding looks like.' },
        { h2: 'What is internal audit?' },
        { p: 'Internal audit is an independent, objective assurance and advisory function that evaluates whether an organisation’s governance, risk management and control processes are effective, and reports its conclusions to the board and management. The output is not an opinion on the numbers. It is a set of findings and recommendations about the system that produces them.' },
        { p: 'The Institute of Internal Auditors (IIA), which sets the global standards for the profession, states the purpose this way in its 2024 Global Internal Audit Standards: internal auditing strengthens the organisation’s ability to create, protect and sustain value by providing the board and management with independent, risk-based and objective assurance, advice, insight and foresight. Insight is about what is happening now; foresight is about the risk that has not arrived yet.' },
        { p: 'In practice that means a systematic look at three questions. How does the business identify and manage its risks? Do its controls work as designed, every time, not only when someone is watching? Does governance give the board and owners an accurate, timely picture?' },
        { h2: 'Which standards govern internal audit?' },
        { p: 'Internal audit is governed by the IIA’s Global Internal Audit Standards, published on 9 January 2024 and effective from 9 January 2025, when they replaced the 2017 International Professional Practices Framework requirements. External quality assessments after that date are measured against the new Standards. They are organised in five domains, with 15 principles in domains II to V.' },
        { table: {
          caption: 'The five domains of the IIA Global Internal Audit Standards (2024) and what each one asks for',
          head: ['Domain', 'Principles', 'What it means in practice'],
          rows: [
            ['I. Purpose of Internal Auditing', 'None: a statement of purpose', 'Why the function exists: assurance, advice, insight and foresight for the board and management'],
            ['II. Ethics and Professionalism', '1 to 5: integrity, objectivity, competency, due professional care, confidentiality', 'How each internal auditor behaves, whether in-house or outsourced'],
            ['III. Governing the Internal Audit Function', '6 to 8: authorised by the board, positioned independently, overseen by the board', 'A charter, a direct line to the board and board oversight of the plan and results'],
            ['IV. Managing the Internal Audit Function', '9 to 12: plan strategically, manage resources, communicate effectively, enhance quality', 'A risk-based plan, the right skills and a quality programme'],
            ['V. Performing Internal Audit Services', '13 to 15: plan engagements, conduct engagement work, communicate results and monitor action plans', 'How each review is scoped, tested, reported and followed up']
          ]
        } },
        { p: 'The IIA also issues topical requirements that become mandatory 12 months after issue. The first, on cybersecurity, was issued on 5 February 2025 and took effect on 5 February 2026, so an internal audit function that covers cybersecurity in its plan now has a minimum baseline to apply. For the criteria used to judge whether controls are adequate, most functions use COSO’s Internal Control: Integrated Framework (2013), with its five components and 17 principles.' },
        { h2: 'Where does internal audit sit in the organisation?' },
        { p: 'Internal audit sits in the third line of the IIA’s Three Lines Model, independent of management and accountable to the board or governing body. The model, updated by the IIA in July 2020, describes roles rather than departments.' },
        { ul: [
          'First line: management and operational staff who own the processes and run the controls day to day, such as the payables clerk and the finance manager who approves payments.',
          'Second line: specialist support and oversight of risk, such as compliance, risk management or a financial controller who monitors exceptions.',
          'Third line: internal audit, which gives independent assurance and advice on everything the first two lines do.',
          'The governing body (the board, an audit committee, or in an owner-managed company the owners) receives the reports and holds management to account.'
        ] },
        { p: 'Independence is a matter of reporting line. An internal auditor who reports to the finance manager cannot credibly report on the finance manager’s controls. The function, whether in-house or outsourced, reports its findings to the governing body; management responds and owns the fixes. The auditor does not design the controls it will later test and does not run the processes it reviews.' },
        { h2: 'How does an internal audit engagement work, step by step?' },
        { p: 'An internal audit engagement runs through eight steps, from a risk-based scope to a follow-up that confirms the fixes work. Principles 13 to 15 of the Standards cover this cycle.' },
        { ol: [
          'Risk assessment and scope: agree which process is reviewed, for which period, and which risks matter most, such as payments to fictitious vendors or stock losses.',
          'Criteria: state what good looks like before testing, for example the approval matrix, the purchasing policy or a COSO principle.',
          'Walkthrough: follow one transaction from start to finish with the people who run it, and note where controls actually sit, not where the procedure manual says they sit.',
          'Testing: test the design of each key control, then its operation over the period, using samples or the full population pulled from the ERP.',
          'Findings: document each exception with its evidence, and discuss it with the process owner before the report is written.',
          'Reporting: issue a written report to the board or owners with each finding, its rating and management’s agreed action.',
          'Action plans: management commits to an owner and a date for each action.',
          'Follow-up: check later that each action was implemented and works, with evidence, not that someone said it was done.'
        ] },
        { h2: 'What does an internal audit finding look like?' },
        { p: 'A useful internal audit finding states what was tested, what was found, why it matters, what caused it and what would fix it, with an owner and a date. A sentence such as “controls over payments should be strengthened” is not a finding. The structure below is the one we use, with an illustrative example from a payables review.' },
        { table: {
          caption: 'The parts of an internal audit finding, with an illustrative payables example',
          head: ['Element', 'Question it answers', 'Illustrative example'],
          rows: [
            ['Condition', 'What did we find?', 'The user who releases vendor payments can also change vendor bank details, and changes are not reviewed.'],
            ['Criteria', 'What should be happening?', 'The approval policy requires vendor master changes to be made and approved by someone who does not pay vendors.'],
            ['Cause', 'Why did it happen?', 'Access groups were copied from an administrator profile when the ERP went live and never reviewed.'],
            ['Effect (risk)', 'Why does it matter?', 'A fraudulent bank change followed by a payment could go unnoticed until the real vendor chases its invoice.'],
            ['Recommendation', 'What would fix it?', 'Move vendor bank changes to a separate role and review a monthly report of vendor changes.'],
            ['Action, owner, date', 'Who does what by when?', 'Finance manager to restrict access within thirty days; internal audit to retest at the next follow-up.']
          ]
        } },
        { p: 'Wording matters as much as structure. A finding reports an anomaly with its evidence. Whether it is an error, a control weakness or something worse is established by investigation, not assumed in the report. Writing “fraud” in a draft before the facts are known damages people and the credibility of the function.' },
        { h2: 'What does internal audit review in a mid-sized company?' },
        { p: 'In a mid-sized company internal audit usually starts with the processes where cash leaves the business or where one person can act alone. The usual first-year plan covers:' },
        { ul: [
          'Access and [[blog/segregation-of-duties-odoo/|segregation of duties in the ERP]]: who can create a vendor, approve a bill and release a payment.',
          'Purchasing and payables, including whether bills are paid only after a [[blog/three-way-match-purchase-controls/|three-way match of order, receipt and bill]].',
          'Cash and bank, starting with whether [[blog/bank-reconciliation-controls/|the bank reconciliation works as a control]] or only as a month-end task.',
          'The close: whether the month-end close checklist is followed, reviewed and evidenced.',
          'Sales and receivables, inventory, payroll and tax compliance, ranked by the risk assessment rather than covered all at once.'
        ] },
        { h2: 'Why does internal audit matter, and how is it different from external audit?' },
        { p: 'Internal audit matters because it finds control failures while they can still be fixed, rather than after they have become losses. The value to owners and boards, and the choice between an in-house team and an outsourced provider, are covered in [[blog/why-internal-audit-matters/|why internal audit matters to owners and boards]].' },
        { p: 'The short version of the difference: the external auditor gives an opinion on the annual financial statements for outside users under the International Standards on Auditing; internal audit works for the organisation, all year, on its controls. The full comparison of purpose, scope, timing, standards and reporting is in [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]].' },
        { h2: 'What are the most common mistakes when setting up internal audit?' },
        { ul: [
          'Reporting to the CFO or finance manager, which makes the function a second line of management rather than an independent check.',
          'Starting from a generic checklist instead of a risk assessment, so effort goes to low-risk areas and the real exposures stay untested.',
          'Asking the internal auditor to fix what it finds, which leaves nobody independent to test the fix.',
          'Reports without owners and dates, which turn findings into a list nobody is accountable for.',
          'No follow-up, so the same findings reappear in next year’s report, and the year after.'
        ] },
        { quote: 'External audit tells you whether last year’s numbers were fair. Internal audit tells you whether next year’s will be.' },
        { h2: 'When should a company start internal audit?' },
        { p: 'The usual triggers are growth that has outpaced the finance team, a new ERP going live, a second branch or a second country, preparing for investors or a bank facility, or an owner who no longer sees every payment personally. Each moves decisions away from the people who used to check them by eye. When MFT runs [[services/internal-audit/|internal audit as an outsourced service]], the first deliverable is a risk assessment and a one-year plan agreed with the owners, and every report follows the finding structure above.' }
      ],
      faq: [
        { q: 'Is internal audit mandatory for private companies?', a: 'Generally not, although requirements depend on the country, the sector and whether the company is listed or regulated, so check what applies to you. Most private companies adopt internal audit voluntarily because owners, lenders or investors want assurance over controls.' },
        { q: 'What are the three main types of internal audit work?', a: 'Practitioners commonly group engagements into financial, operational and compliance reviews, with IT and cybersecurity reviews increasingly treated as a fourth area. The IIA Standards themselves distinguish two kinds of service, assurance and advisory, and any of these areas can be reviewed in either way.' },
        { q: 'Can internal audit be outsourced?', a: 'Yes. Many small and mid-sized companies outsource or co-source internal audit to a specialist firm. Independence still depends on the reporting line: the provider reports to the board or owners, and management remains responsible for the controls.' },
        { q: 'What is an internal audit charter?', a: 'It is a short document, approved by the board, that sets out the function’s purpose, authority, access to records and people, and reporting line. Under the 2024 Global Internal Audit Standards, the board’s authorisation of the function, including the charter, is part of Principle 6.' },
        { q: 'How often should internal audit report?', a: 'Most programmes report after each review and give the board or owners a periodic summary, often quarterly, of findings and the status of agreed actions. The frequency should follow the risk assessment rather than a fixed calendar.' }
      ],
      sources: [
        { label: 'The Institute of Internal Auditors, "Global Internal Audit Standards" (2024)', url: 'https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/' },
        { label: 'The IIA, "The IIA Celebrates the Effective Date of the Global Internal Audit Standards" (press release, January 2025)', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
        { label: 'The IIA, "Cybersecurity Topical Requirement" (issued 5 February 2025, effective 5 February 2026)', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/cybersecurity' },
        { label: 'The IIA, "The IIA’s Three Lines Model: An update of the Three Lines of Defense" (2020)', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/' },
        { label: 'COSO, "Internal Control: Integrated Framework" (2013)', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'segregation-of-duties-odoo',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a role and permission matrix with one conflicting pair of permissions ringed in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-17',
      updated: '2026-11-30',
      title: 'Segregation of duties in Odoo: who should never hold both keys',
      metaTitle: 'Segregation of Duties in Odoo: Matrix and Controls',
      dek: 'The conflicting pairs every finance process has, how to separate them with Odoo access rights, approvals and lock dates, and what to do when the team is too small to split them.',
      description: 'Segregation of duties in Odoo: conflicting duties, a role matrix, access rights, approvals, lock dates, compensating controls for small teams and testing.',
      keywords: [
        'segregation of duties in Odoo',
        'segregation of duties',
        'segregation of duties matrix',
        'Odoo access rights accounting',
        'compensating controls small business',
        'incompatible duties examples'
      ],
      about: ['Segregation of duties', 'COSO Internal Control Integrated Framework', 'Odoo', 'Access rights', 'Compensating controls'],
      answer: 'Segregation of duties means no single person controls every stage of a transaction: authorising it, recording it, holding the asset and reconciling the result. In Odoo it is enforced through access rights that keep incompatible tasks in different hands, approval steps above set amounts, and lock dates on closed periods. Where the team is too small, independent documented review compensates.',
      takeaways: [
        'Separate four functions: authorising, recording, custody of assets and reconciliation.',
        'Map conflicts by process into a role matrix before creating Odoo users, not after go-live.',
        'Odoo access rights are additive, so check the combined rights of every user, not each group alone.',
        'Approvals and lock dates add control where roles cannot be split.',
        'Small teams compensate with review by someone outside the transaction, evidenced every month.'
      ],
      body: [
        { p: 'In our reviews, the control weaknesses that matter most are rarely sophisticated. They come down to one person being able to do two things that should have been done by two people: add a supplier and pay it, or receive cash and record the receipt. Segregation of duties in Odoo is the practical answer, and it is also one of the easiest controls to undo with a single change in the user settings while a colleague is on leave.' },
        { h2: 'What is segregation of duties?' },
        { p: 'Segregation of duties is the internal control principle that no single person should control every stage of a transaction, so that an error or a deliberate misstatement has to pass through a second pair of hands before it reaches the books or the bank. Control frameworks split a transaction into four functions: authorising it, recording it, having custody of the asset, and reconciling the records to reality.' },
        { p: 'COSO’s Internal Control: Integrated Framework (2013) places it under the control activities component: Principle 10, on selecting and developing control activities, lists addressing segregation of duties as a point of focus, and expects alternative controls where segregation is not practical. When one person holds two of the four functions, they can both create an error and hide it. The aim is not distrust of any individual. It is a design in which nobody is asked to be the only control.' },
        { h2: 'Which duties conflict in a finance team?' },
        { p: 'Duties conflict when combining them lets one person both initiate and conceal a transaction. These are the pairs we test first in every Odoo review.' },
        { table: {
          caption: 'Common incompatible duties in finance processes and the risk when one person holds both',
          head: ['Process', 'Duty A', 'Duty B', 'Risk if one person holds both'],
          rows: [
            ['Vendors and payments', 'Create or change a vendor, including bank details', 'Approve or release vendor payments', 'Payment to a fictitious vendor or a diverted bank account'],
            ['Purchasing', 'Raise a purchase order', 'Validate the receipt or approve the bill for the same order', 'Paying for goods never ordered properly or never received'],
            ['Sales and credit', 'Create customers and set credit limits', 'Approve credit sales or issue credit notes', 'Unrecoverable sales or credit notes that hide stolen receipts'],
            ['Cash', 'Receive customer payments', 'Post receipts or reconcile the bank', 'Receipts diverted and the gap covered in the reconciliation'],
            ['General ledger', 'Post manual journal entries', 'Approve entries or change lock dates', 'Unreviewed adjustments, including to closed periods'],
            ['System', 'Administer users and access', 'Process financial transactions', 'Granting oneself any right, then using it'],
            ['Inventory', 'Adjust stock quantities', 'Count or value the same stock', 'Losses written off without independent evidence']
          ]
        } },
        { h2: 'How do you set up segregation of duties in Odoo?' },
        { p: 'You set up segregation of duties in Odoo by designing a role matrix from the process, translating it into access rights per application, and adding approvals and lock dates where roles cannot be split. The sequence below is the one we follow on every implementation.' },
        { ol: [
          'Map the process, not the system: list who does what in purchasing, sales, treasury, inventory and the close, and mark the conflicting pairs from the table above.',
          'Build a role matrix: one row per role (payables clerk, treasurer, chief accountant), one column per sensitive action, and an X where the role may act. Have the finance lead sign it.',
          'Translate the matrix into Odoo access rights. Each application has its own levels: in Accounting they run from invoicing-only access up to full accounting and administrator rights, and Purchase, Sales and Inventory each have user and administrator levels. Give each person the lowest level that lets them do the job.',
          'Add approval steps where one role must check another, for example a purchase order approval above an amount you set in the Purchase settings. What approval features exist depends on the version and edition, so confirm them before you design around them.',
          'Protect closed periods with lock dates. Odoo’s Lock Everything date blocks changes to posted entries on or before it and blocks new postings with an earlier date; restrict who can set it or grant exceptions.',
          'Keep administration separate: nobody who processes transactions holds administrator rights, and a separate administrator account is used only for configuration, with each use explained.',
          'Review users and their rights at least quarterly, and every time someone changes role or covers for a colleague.'
        ] },
        { h3: 'Why do additive access rights matter?' },
        { p: 'Odoo’s developer documentation is explicit that access rights are additive: a user’s access is the union of the rights granted by all the groups they belong to. That is convenient for administrators and dangerous for segregation. A user who is a purchase user and an accounting user may, in combination, be able to do what neither group allows alone. Test the combined rights of each named user against the matrix, not each group in isolation. Odoo 19 adds roles (Administrator, User, Portal, Public) on top of the groups, which simplifies set-up but does not change the need to check combinations.' },
        { h3: 'What do lock dates add?' },
        { p: 'Lock dates turn a closed month into evidence that does not move. Odoo’s documentation also describes temporary exceptions to a lock date, granted with a reason and logged in the company record’s chatter, and a hard lock date that cannot be changed or overridden regardless of access rights. Review that chatter log as part of the close: every exception should match an approved request.' },
        { h2: 'What if the team is too small to split duties?' },
        { p: 'When the team is too small to split duties, compensating controls are used: checks by someone outside the transaction, usually the owner or general manager, that would detect what segregation would have prevented. A finance team of two cannot separate seven pairs. It can make sure that nothing important goes unseen.' },
        { table: {
          caption: 'Compensating controls for small finance teams, and the evidence each one should leave',
          head: ['Conflict that cannot be split', 'Compensating control', 'Evidence to keep'],
          rows: [
            ['Vendor changes and payments', 'Owner approves every new vendor and every bank detail change from a change report', 'Signed or approved change report, monthly'],
            ['Cash receipts and bank reconciliation', 'Bank statements go directly to the owner, who reviews the reconciliation', 'Reconciliation signed and dated by the owner'],
            ['Posting and approving journal entries', 'A monthly list of manual entries, credit notes and stock adjustments reviewed by someone who did not post them', 'Annotated list with reviewer name and date'],
            ['Payment release', 'Second approver for payments above a set amount, even from outside finance', 'Approval trail in the bank portal or in Odoo']
          ]
        } },
        { p: 'A compensating control that is not evidenced did not happen, as far as any auditor is concerned. The review has to leave a trace: a signature, an approval in the system, or an annotated report kept with the month’s close file.' },
        { h2: 'How do you test segregation of duties in Odoo?' },
        { p: 'You test segregation of duties by comparing what users can do and what they actually did against the approved matrix. An [[blog/what-is-internal-audit/|internal audit review]] of access is short when the design is sound.' },
        { ol: [
          'Export every active user with their groups, or their role and groups in newer versions, and compare the combined rights with the signed matrix.',
          'List users with administrator rights and confirm each one is justified and does not process transactions.',
          'Select vendor master changes in the period and check who made each change and who approved it.',
          'Look for anyone who created and approved the same purchase order, or posted and approved the same entry.',
          'Review lock date changes and exceptions for the period against approved requests.',
          'Confirm that leavers and role changes were reflected in Odoo within the agreed time.'
        ] },
        { h2: 'What are the common mistakes?' },
        { ul: [
          'Copying an administrator profile to new users at go-live “to avoid blocking anyone”, then never removing it.',
          'Designing the matrix after the system is live, when every restriction feels like a new obstacle.',
          'Granting temporary rights for holiday cover with no end date.',
          'Ignoring integration and API users, and now AI agents, which also post transactions; our article on [[blog/ai-segregation-of-duties-internal-controls/|segregation of duties when AI agents are users]] covers this.',
          'Treating approvals as segregation when the approver is the same person who prepared the transaction.'
        ] },
        { quote: 'Segregation of duties is not about trusting people less. It is about not asking anyone to be the only control.' },
        { p: 'Segregation of duties is tested by internal audit during the year and relied on, or not, by the external auditor at year-end; [[blog/internal-audit-vs-external-audit/|internal audit vs external audit]] explains who looks at what.' },
        { h2: 'Where does segregation of duties connect to other controls?' },
        { p: 'Segregation is what makes the other controls credible. A [[blog/three-way-match-purchase-controls/|three-way match]] means little if the same user raises the order and validates the receipt, and a [[blog/bank-reconciliation-controls/|bank reconciliation]] proves little if it is prepared by the person who pays. If you use approval rules in recent versions, our guide to [[blog/odoo-20-purchase-approvals-automation/|purchase approvals and automation in Odoo 20]] shows where they fit.' },
        { p: 'This is part of how MFT runs an [[services/odoo-erp/|Odoo implementation]]: the access matrix is signed off by the finance lead before users are created, so the system starts with the separation built in instead of having it retrofitted after the first audit.' }
      ],
      faq: [
        { q: 'What is an example of segregation of duties?', a: 'A common example is that the person who creates a vendor or changes its bank details is not the person who approves or releases payments to that vendor. Another is that the person who receives customer cash does not reconcile the bank account.' },
        { q: 'Can Odoo enforce segregation of duties?', a: 'Yes, mainly through access rights per application, approval steps such as purchase order approval above a set amount, and lock dates on closed periods. Available groups and approval features vary by version and edition, so check the design against your installation and test the combined rights of each user.' },
        { q: 'What are compensating controls?', a: 'They are checks performed by someone independent of the transaction, such as an owner reviewing bank reconciliations or vendor changes, that detect what segregation of duties would otherwise have prevented. COSO expects alternative controls where segregation is not practical, and they must be evidenced to count.' },
        { q: 'How often should user access be reviewed?', a: 'At least quarterly, and whenever someone joins, leaves, changes role or covers for a colleague. The review compares each user’s actual rights with the approved matrix and is signed by someone who does not administer the system.' },
        { q: 'What is a segregation of duties matrix?', a: 'It is a table that lists roles against sensitive actions, such as creating vendors, approving bills and releasing payments, and marks which role may perform each one. Conflicting combinations are flagged so they are never assigned to the same person without a compensating control.' }
      ],
      sources: [
        { label: 'COSO, "Internal Control: Integrated Framework" (2013)', url: 'https://www.coso.org/guidance-on-ic' },
        { label: 'Odoo 19.0 documentation, "Access rights"', url: 'https://www.odoo.com/documentation/19.0/applications/general/users/access_rights.html' },
        { label: 'Odoo 19.0 documentation, "Security in Odoo" (developer reference)', url: 'https://www.odoo.com/documentation/19.0/developer/reference/backend/security.html' },
        { label: 'Odoo 19.0 documentation, "Year-end closing" (lock dates)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
      ]
    },
    {
      slug: 'three-way-match-purchase-controls',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a purchase order, a goods receipt and a vendor bill converging on one match in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-18',
      updated: '2026-11-30',
      title: 'Three-way match: the purchase control that stops paying for what never arrived',
      metaTitle: 'Three-Way Match: How It Works and How to Set It in Odoo',
      dek: 'Purchase order, receipt and vendor bill should agree before money leaves. How the match works, where tolerances belong, how Odoo flags exceptions, and how to test that nobody goes around it.',
      description: 'What a three-way match is, how PO, receipt and vendor bill are compared, how to set tolerances, and how Odoo bill control and 3-way matching work.',
      keywords: [
        'three-way match',
        'three-way matching in accounts payable',
        'two-way vs three-way match',
        'Odoo 3-way matching',
        'purchase order receipt invoice matching',
        'accounts payable controls'
      ],
      about: ['Three-way match', 'Accounts payable', 'Odoo Purchase', 'COSO Internal Control Integrated Framework', 'Internal control'],
      answer: 'A three-way match compares the purchase order, the goods receipt and the vendor bill before a payment is approved. Quantities and prices on the bill must agree with what was ordered and what was actually received, within written tolerances. Differences are held for review instead of being paid, so the company pays only for goods and services it ordered and received.',
      takeaways: [
        'Match three documents: what was ordered, what was received, and what was billed.',
        'Tolerances must be written, small, separate for quantity and price, and approved outside purchasing.',
        'In Odoo, billing on received quantities plus the 3-way matching setting ties each bill to a validated receipt.',
        'Odoo flags a changed bill as an exception but does not block it, so the payment run must respect the flag.',
        'Partial deliveries, returns and price changes are where the control is really tested.'
      ],
      body: [
        { p: 'Ask a finance team how it knows a vendor bill is right and the usual answer is that purchasing confirmed it. That is a two-way check at best: the bill agrees with what someone remembers ordering. The three-way match adds the piece that matters most, evidence that the goods or services actually arrived, and it does so before the payment rather than after.' },
        { h2: 'What is a three-way match?' },
        { p: 'A three-way match is an accounts payable control that compares a vendor bill line by line with the purchase order and the goods receipt, and releases the bill for payment only when all three agree within approved tolerances. The three documents are:' },
        { ul: [
          'The purchase order: what the company authorised, at what price, from which vendor.',
          'The goods receipt: what the warehouse or the requester confirms was physically received, and in what quantity.',
          'The vendor bill: what the supplier is asking to be paid for.'
        ] },
        { p: 'If the bill agrees with the order on price and with the receipt on quantity, it proceeds. If it does not, the difference is held and investigated. In COSO terms it is a transaction-level control activity: it prevents an error or an improper payment rather than detecting it afterwards.' },
        { h2: 'What is the difference between a two-way, three-way and four-way match?' },
        { p: 'The difference is how much evidence is required before payment: the order alone, the order plus the receipt, or the order, the receipt and an inspection or acceptance.' },
        { table: {
          caption: 'Two-way, three-way and four-way matching compared',
          head: ['Match', 'Documents compared', 'Typical use', 'What it does not prove'],
          rows: [
            ['Two-way', 'Purchase order and vendor bill', 'Services and low-risk purchases with no physical receipt', 'That anything was delivered'],
            ['Three-way', 'Order, goods receipt and bill', 'Stocked goods and most physical purchases', 'That the goods met the required quality'],
            ['Four-way', 'Order, receipt, inspection or acceptance, and bill', 'Goods where quality or specification matters, such as raw materials', 'Little, at the cost of slower processing']
          ]
        } },
        { p: 'For services, a confirmation from the requester, recorded against the order, plays the part of the receipt. Without it a two-way match on services is often a one-way trust.' },
        { h2: 'How does a three-way match work, step by step?' },
        { ol: [
          'Purchasing raises an order within an approved budget and approval limits.',
          'The warehouse or requester records what was actually received, against the order lines, without editing prices.',
          'Accounts payable enters the vendor bill from the order, so each bill line references an order line.',
          'The system compares bill quantities with received quantities and bill prices with order prices.',
          'Lines within tolerance proceed; differences are held with a reason.',
          'A person with authority resolves each difference: the vendor corrects the bill, the order is amended and approved, or the excess is rejected.',
          'Only bills marked as cleared enter the payment run.'
        ] },
        { h2: 'What tolerances are reasonable for a three-way match?' },
        { p: 'A reasonable tolerance is the smallest difference the company can accept without investigation, set in writing by finance and reviewed for patterns. Exact agreement on every line is rarely practical: rounding, freight and small currency differences all create noise. There is no standard figure. It should reflect the value of typical purchases and the company’s materiality, and it should be:' },
        { ul: [
          'Written in the purchasing policy, separately for quantity and for price.',
          'Small enough that repeated differences cannot add up to something material over a year.',
          'Approved by finance, not set by the purchasing team whose bills it applies to.',
          'Reviewed monthly: a list of bills accepted within tolerance shows whether one vendor is consistently using the full allowance.'
        ] },
        { h2: 'How do you set up three-way matching in Odoo?' },
        { p: 'You set up three-way matching in Odoo by billing on received quantities and enabling the 3-way matching option, then making the payment run respect the result. Odoo links the three documents natively: a vendor bill created from a purchase order keeps a reference to each order line.' },
        { ul: [
          'Bill control policy: with ordered quantities a bill can be raised as soon as the order is confirmed; with received quantities only what has been validated on a receipt can be billed, and Odoo shows an error if nothing has been received. Odoo 17 documents this as a Purchase setting; the Odoo 19 documentation sets the control policy on each product’s Purchase tab. For stocked goods we use received quantities.',
          '3-way matching: enabled in the Purchase settings, it works only with the received quantities policy. Each bill then carries a Should Be Paid status (Yes, No or Exception) under Other Info.',
          'Exceptions: if someone edits a draft bill to increase a quantity, change a price or add a product, the status becomes Exception. Odoo flags the discrepancy but does not block the change, because there may be a valid reason.',
          'Price tolerances: there is no standard tolerance setting, so where a client needs one we enforce the rule through the approval workflow or a small documented customisation, tested on the client’s version.'
        ] },
        { p: 'The practical consequence of the third point is the one teams miss. Because Odoo does not block an exception, the control only works if the payment run excludes bills with a status other than Yes, and someone reviews the exceptions list before each run. Write that rule into the payables procedure.' },
        { h2: 'How do partial deliveries, returns and price changes work?' },
        { table: {
          caption: 'Three-way match scenarios: what Odoo does and what the control requires',
          head: ['Scenario', 'What happens in Odoo (received quantities policy)', 'Control action'],
          rows: [
            ['Partial delivery', 'Only received quantities are billed; the balance stays open on the order', 'Close or chase the open balance; never bill ahead of receipt'],
            ['Return to vendor', 'The received quantity reduces; billed goods need a vendor credit note', 'Keep the return open until the credit note is matched'],
            ['Over-delivery', 'Received quantity exceeds the order', 'Approve as an order change or return before billing'],
            ['Price above order', 'The edited bill line moves to Exception', 'Vendor corrects the bill, or someone with authority approves an order change'],
            ['Service with no receipt', 'No stock receipt exists', 'Requester confirms delivery against the order before billing']
          ]
        } },
        { h3: 'Why does the match reach the balance sheet?' },
        { p: 'Where inventory is valued automatically, the receipt values stock at the order price, and a bill at a different price creates a difference that has to be treated according to the costing method. Leaving those differences unreviewed is how inventory valuation drifts away from what was paid; our guide to [[blog/odoo-inventory-valuation-fifo-avco/|inventory valuation with FIFO and AVCO in Odoo]] explains the mechanics.' },
        { h2: 'How do you test a three-way match control?' },
        { p: 'You test a three-way match by tracing paid bills back to approved orders and validated receipts, and by looking for the workarounds. In an MFT internal audit review the tests are:' },
        { ol: [
          'Trace a risk-based selection of paid bills to an approved order and a validated receipt, or test the full paid population where the data allows, as explained in [[blog/full-population-testing-ai-vs-sampling/|moving from sampling to full-population testing]].',
          'List bills recorded without a purchase order and check each against the policy’s permitted exceptions.',
          'Find orders created on or after the bill date: an order raised to fit a bill is not a control.',
          'Find receipts validated by the person who approved the order, a [[blog/segregation-of-duties-odoo/|segregation of duties]] conflict.',
          'List bills paid while their Should Be Paid status was No or Exception, and who released them.',
          'Review differences accepted within tolerance by vendor, looking for one vendor using the full allowance every time.'
        ] },
        { h2: 'What are the common mistakes?' },
        { ul: [
          'Setting the bill control to ordered quantities for stocked goods “to speed things up”, which removes the receipt from the control.',
          'Letting the warehouse validate receipts for the full ordered quantity by default without counting.',
          'Treating an Exception flag as information rather than as a hold on payment.',
          'Raising purchase orders after the bill arrives, which turns the match into paperwork.',
          'Leaving the month-end list of received-not-billed and billed-not-received items unreviewed; it belongs in the [[blog/month-end-close-checklist-odoo/|month-end close checklist]].'
        ] },
        { quote: 'A bill without a receipt is a request for payment. A bill with one is evidence.' },
        { p: 'Purchase controls are one of the first areas an internal audit function tests. For what that function adds beyond the external audit, see [[blog/why-internal-audit-matters/|why internal audit matters]].' },
        { h2: 'Where should you start?' },
        { p: 'Start with stocked goods and your largest vendors: set received quantities, enable 3-way matching, and add the payment-run rule. Then extend to services with requester confirmation. If you are on a recent version, approval rules can carry the price tolerance, as shown in [[blog/odoo-20-purchase-approvals-automation/|purchase approvals and automation in Odoo 20]]. When MFT runs an [[services/odoo-erp/|Odoo implementation]], the bill control policy, the matching setting and the payment-run procedure are configured and tested with the finance team before the first payment run.' }
      ],
      faq: [
        { q: 'What is the difference between a two-way and a three-way match?', a: 'A two-way match compares the purchase order with the vendor bill. A three-way match adds the goods receipt, so the company confirms that what is billed was actually received before it pays.' },
        { q: 'Does Odoo support three-way matching?', a: 'Yes. With the bill control policy on received quantities and the 3-way matching option enabled in Purchase settings, each bill gets a Should Be Paid status. Odoo flags edited bills as exceptions but does not block them, so the payment procedure must respect the status.' },
        { q: 'What tolerance should a three-way match allow?', a: 'There is no standard figure. The tolerance should be small, written in the purchasing policy separately for quantity and price, approved by finance, and reviewed so that repeated differences cannot add up to a material amount.' },
        { q: 'Who should resolve three-way match exceptions?', a: 'Someone with authority over the purchase who did not prepare the bill, usually the budget owner or purchasing manager for price and quantity, with finance approving any write-off. The resolution and its reason should be recorded on the bill or the order.' },
        { q: 'Is three-way matching needed for services?', a: 'Services have no goods receipt, so most companies use a two-way match plus a delivery confirmation from the requester recorded against the order. That confirmation does the job of the receipt and should come from someone other than the person who enters the bill.' }
      ],
      sources: [
        { label: 'Odoo 17.0 documentation, "Bill control policies" (Purchase)', url: 'https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
        { label: 'Odoo 19.0 documentation, "Control policies" (Purchase)', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
        { label: 'Odoo 19.0 documentation, "Manage vendor bills"', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/manage.html' },
        { label: 'COSO, "Internal Control: Integrated Framework" (2013)', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'bank-reconciliation-controls',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing bank statement lines matched to ledger lines, with one unmatched item outlined in cyan.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-19',
      updated: '2026-11-30',
      title: 'Bank reconciliation is a control, not a chore: how to do it properly',
      metaTitle: 'Bank Reconciliation Controls: Steps, Review and Odoo',
      dek: 'Done often and reviewed by someone else, the bank reconciliation is the cheapest error and fraud detection a company has. Done late by the person who pays, it is decoration.',
      description: 'Bank reconciliation as an internal control: the steps, how often to reconcile, reconciling items, unexplained differences, Odoo reconciliation and review.',
      keywords: [
        'bank reconciliation',
        'bank reconciliation controls',
        'bank reconciliation process steps',
        'reconciling items examples',
        'Odoo bank reconciliation',
        'who should review bank reconciliation'
      ],
      about: ['Bank reconciliation', 'Internal control', 'Odoo Accounting', 'Reconciliation models', 'COSO Internal Control Integrated Framework'],
      answer: 'A bank reconciliation is a control because it proves, against third-party evidence, that every movement on the bank statement is recorded in the ledger and every recorded payment actually went through the bank. To work as a control it is done at least monthly, reconciling items are explained and aged, no unexplained difference is carried forward, and someone who makes no payments reviews it.',
      takeaways: [
        'Reconcile every account at least monthly, and active operating accounts weekly or daily.',
        'Every reconciling item needs an explanation, an owner and an age.',
        'An unexplained difference is a finding, not a balancing figure.',
        'In Odoo, a balance left on the bank suspense account means statement lines are still unreconciled.',
        'The reviewer must not be the person who creates or releases payments.'
      ],
      body: [
        { p: 'In many companies the bank reconciliation is the last task of the close, done quickly by whoever has time, with a small difference posted to a suspense account so that the numbers agree. That is the reconciliation as a chore. Treated as a control, the same exercise is the most direct evidence a company has that its cash records are complete and real, and it costs almost nothing beyond discipline.' },
        { h2: 'What is a bank reconciliation, and why is it a control?' },
        { p: 'A bank reconciliation is the comparison of the cash balance and movements in the company’s ledger with the bank statement for the same period, with every difference identified, explained and either corrected or carried as a known timing item. It is a control because the bank statement is evidence produced by a third party.' },
        { p: 'Comparing it with the ledger tests two directions at once. Every movement on the statement must be recorded, which catches unrecorded payments, charges and receipts. Every payment and receipt in the ledger must have gone through the bank, which catches entries that never happened. In COSO’s Internal Control: Integrated Framework (2013) reconciliations are a classic control activity, and few other controls give independent evidence so cheaply.' },
        { h2: 'How do you do a bank reconciliation, step by step?' },
        { ol: [
          'Obtain the complete statement for the period directly from the bank or the bank feed, not a copy forwarded by the person who makes payments.',
          'Agree the opening balance to the closing balance of the last reviewed reconciliation.',
          'Match each statement line to a ledger entry: customer receipts to invoices, vendor payments to bills, transfers to the other account.',
          'Record what is genuinely missing from the ledger, such as bank charges, interest and fees, with evidence.',
          'List the reconciling items: outstanding payments and deposits in transit, each with a date and an expected clearing date.',
          'Confirm that the adjusted ledger balance equals the statement balance, with no unexplained difference.',
          'Hand the reconciliation, the statement and the list of items to the reviewer, who signs and dates it.',
          'Lock the period once the review is done.'
        ] },
        { h2: 'How often should you reconcile bank accounts?' },
        { p: 'Reconcile every bank account at least monthly, and more often where money moves daily. The reason is practical: an error found within a week is easy to trace because the people involved remember the transaction; one found three months later is an investigation.' },
        { table: {
          caption: 'Suggested reconciliation frequency by type of bank account',
          head: ['Account type', 'Suggested frequency', 'Why'],
          rows: [
            ['Main operating account', 'Daily or weekly matching, monthly sign-off', 'High volume; errors and fraud are cheapest to catch early'],
            ['Payroll or payments account', 'After each payment run, monthly sign-off', 'Each run should clear exactly; anything left over needs an answer'],
            ['Foreign currency account', 'Monthly at least', 'Exchange differences hide errors unless reviewed separately'],
            ['Dormant or low-activity account', 'Monthly', 'Unexpected movement on a quiet account is a red flag in itself'],
            ['Deposits and facilities', 'Monthly against bank confirmation or statement', 'Interest, fees and covenants need to be recorded on time']
          ]
        } },
        { h2: 'What counts as a reconciling item?' },
        { p: 'A reconciling item is a legitimate timing difference between the bank and the books, with a known cause and an expected clearing date. Anything that does not meet that definition is an error to correct or a difference to investigate.' },
        { table: {
          caption: 'Reconciling items: what they are, when they should clear and when to escalate',
          head: ['Item', 'Example', 'Should clear', 'Escalate if'],
          rows: [
            ['Outstanding payment', 'Cheque issued or transfer recorded, not yet cleared by the bank', 'Within days for transfers; within the cheque’s normal clearing time', 'Still open after the period set in the close procedure, for example thirty days'],
            ['Deposit in transit', 'Receipt recorded in the books, not yet credited by the bank', 'Within one or two business days', 'Not on the next statement: it may be a receivable, not cash'],
            ['Unrecorded bank charge or interest', 'Fees on the statement not yet posted', 'Posted in the same close', 'Unusual size or frequency'],
            ['Identified error', 'Bank or ledger error being corrected', 'When the correction is posted', 'Not corrected by the next reconciliation']
          ]
        } },
        { p: 'Each item should have a description, an owner and an age. A cheque that has not cleared for months may be lost, cancelled or misused, and a deposit that never arrives is a receivable, not cash.' },
        { h2: 'What do you do with an unexplained difference?' },
        { p: 'You keep an unexplained difference open and investigate it; you never post it away. An unexplained difference means the reconciliation is not finished, however small the amount. Posting it to a suspense or rounding account hides exactly what the control exists to find, and a small difference can be the visible part of a larger pattern, such as a recurring transfer split into small amounts.' },
        { p: 'In Odoo this has a concrete check. Bank transactions are posted to the journal’s suspense account until they are reconciled, and reconciliation replaces the suspense account with the receivable, payable or outstanding account. So at month-end the suspense account for each bank journal should be zero, or consist only of items flagged To Check with an explanation. A growing suspense balance is a reconciliation that has quietly stopped.' },
        { quote: 'A reconciliation that always balances on the last day, with a small adjustment, has not been reconciled. It has been closed.' },
        { h2: 'How does Odoo help with bank reconciliation?' },
        { p: 'Odoo helps by bringing statement lines in automatically, proposing matches, and letting routine items be handled by rules, while leaving judgement to a person. The useful features are:' },
        { ul: [
          'Statement import from files, or bank synchronisation where your bank is supported. Odoo’s documentation states that synchronisation requires an Enterprise subscription, syncs journals about every 12 hours, and imports only posted transactions, not pending ones.',
          'Automatic matching: Odoo compares the transaction label with invoice and bill references where there is no partner, and matches on amount where there is one.',
          'Reconciliation models: manual models appear as buttons for recurring items, and automated models apply on their own when their conditions match, with the first matching model in sequence applied. Default models such as bank fees and internal transfers vary by fiscal localisation.',
          'A To Check flag for lines that cannot be resolved yet, and tools in the reconciliation view to find duplicate and missing transactions.',
          'Lock dates, so that a period agreed to the bank cannot be changed by a back-dated entry.'
        ] },
        { p: 'Automation belongs only on items that are genuinely routine, and the models themselves need review, because a badly written automated model reconciles the wrong things silently. Our guide to [[blog/odoo-20-bank-reconciliation-and-bill-payments/|bank reconciliation and bill payments in Odoo 20]] covers the latest screens, and [[blog/ai-journal-entries-bank-reconciliation/|AI for journal entries and bank reconciliation]] explains where AI suggestions help and where they need a reviewer.' },
        { h2: 'Who should review the bank reconciliation?' },
        { p: 'The reviewer should be someone who does not create or release payments and who is senior enough to ask questions; in a small company that is usually the owner or general manager. This is a direct application of [[blog/segregation-of-duties-odoo/|segregation of duties]]: a reconciliation prepared and approved by the person who pays tells the company only what that person chose to show. An evidenced review covers:' },
        { ul: [
          'The closing balance agreed to the statement obtained independently.',
          'The list of reconciling items, with their ages, and an answer for anything older than the agreed limit.',
          'The suspense account balance for each bank journal.',
          'Any new or changed automated reconciliation models in the period.',
          'Signature and date, kept with the month’s close file.'
        ] },
        { h2: 'What red flags should a reviewer look for?' },
        { ul: [
          'Outstanding payments that stay open for months, or are reversed and reissued around period-end.',
          'Transfers to accounts that do not belong to a known vendor or employee.',
          'Repeated small differences written off to an expense account by a reconciliation model.',
          'Receipts recorded in the ledger days before they appear on the statement, especially at month-end.',
          'Statements provided as spreadsheets or edited PDFs instead of directly from the bank.'
        ] },
        { p: 'Each of these is a question, not a conclusion; [[blog/ai-financial-fraud-detection/|our article on fraud detection]] explains why a red flag is never proof on its own.' },
        { h2: 'What are the common mistakes?' },
        { ul: [
          'Reconciling only the main account and ignoring dormant, foreign currency and deposit accounts.',
          'Reconciling once a quarter, when differences are too old to trace.',
          'Posting the difference to suspense “for now”, then never clearing it.',
          'Letting the preparer obtain the statement from the bank portal they also use to pay.',
          'Skipping the reconciliation in the month-end close because the close is late.'
        ] },
        { p: 'At year-end the bank reconciliation is joined by bank confirmations to the auditor; both appear in the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]].' },
        { h2: 'Why does it matter beyond the close?' },
        { p: 'A reconciled bank balance is the starting point of every cash decision, including the [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]]. When MFT runs an [[services/odoo-erp/|Odoo implementation]], the statement import, the reconciliation models and the lock-date procedure are configured and tested with the finance team before the first close, and the review step is written into the close calendar with a named reviewer.' }
      ],
      faq: [
        { q: 'How often should bank accounts be reconciled?', a: 'At least monthly for every account, including dormant and foreign currency accounts. Active operating accounts benefit from weekly or even daily matching, because recent differences are much easier to trace.' },
        { q: 'What are reconciliation models in Odoo?', a: 'They are rules that help process bank statement lines. Manual models appear as buttons that create a counterpart entry, for example for bank fees, and automated models apply on their own when conditions such as journal, partner, amount or label match. Because automated models act silently, they should be reviewed whenever they change.' },
        { q: 'Who should review the bank reconciliation?', a: 'Someone who does not create or release payments, often the owner, general manager or finance manager. The reviewer agrees the balances to an independently obtained statement, questions old or unusual reconciling items, and signs and dates the reconciliation.' },
        { q: 'What is the bank suspense account in Odoo?', a: 'It is the account where Odoo posts bank statement lines until they are reconciled. Reconciling a line moves it to the receivable, payable or outstanding account, so an unexplained balance on the suspense account at month-end means lines are still unreconciled.' },
        { q: 'Can a bank reconciliation detect fraud?', a: 'It can reveal signs of it, such as payments to unknown accounts, receipts that never arrive or items reversed around period-end. Whether a difference is an error or something worse is established by investigation, not by the reconciliation itself.' }
      ],
      sources: [
        { label: 'Odoo 19.0 documentation, "Bank reconciliation"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'Odoo 18.0 documentation, "Bank reconciliation" (suspense account and To Check)', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'Odoo 19.0 documentation, "Reconciliation models"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation_models.html' },
        { label: 'Odoo 20.0 documentation, "Bank synchronization"', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/bank_synchronization.html' },
        { label: 'Odoo 19.0 documentation, "Year-end closing" (lock dates)', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: 'COSO, "Internal Control: Integrated Framework" (2013)', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'virtual-cfo-vs-full-time-cfo',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing a finance dashboard of four tiles, the live forecast tile highlighted in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-11',
      updated: '2026-11-30',
      title: 'Virtual CFO or full-time CFO: how to tell which one you need',
      metaTitle: 'Virtual CFO vs Full-Time CFO: Which Do You Need?',
      dek: 'The first question is not budget. It is how much senior finance judgement the business needs each week, and how much of the work is building rather than running.',
      description: 'Virtual CFO vs full-time CFO: what each does, a side-by-side comparison, a decision rule, what the engagement letter covers, the first 90 days, red flags.',
      keywords: [
        'virtual CFO',
        'virtual CFO vs full-time CFO',
        'virtual CFO services',
        'outsourced CFO for SMEs',
        'part-time CFO',
        'when to hire a CFO'
      ],
      about: ['Virtual CFO', 'Chief financial officer', 'International Federation of Accountants (IFAC)', 'Management reporting', 'Cash flow forecasting'],
      answer: 'A Virtual CFO is a senior finance professional who performs the CFO role part-time, usually remotely, under a defined scope and cadence. It suits growing or owner-managed companies that need senior judgement on cash, reporting, planning and controls, but not every day. A full-time CFO is the better choice when significant finance decisions arise daily, the team needs an on-site leader, or investors expect one.',
      takeaways: [
        'Decide on the quantity of senior judgement needed each week, not the job title.',
        'A Virtual CFO works on a fixed cadence with written monthly deliverables.',
        'Daily decisions, a larger team, several entities or investor requirements point to a full-time hire.',
        'Neither model works without reliable books and a disciplined close.',
        'Many companies use a Virtual CFO to build the function, then hire a full-time CFO into it.'
      ],
      body: [
        { p: 'Owners usually ask this question when something has started to slip: the bank asks for a forecast nobody can produce, a new branch opens without a budget, or the monthly numbers arrive too late to change anything. The instinct is to hire a CFO. Sometimes that is right. Often what the business needs first is a CFO’s judgement for a few days a month, applied to a finance function that is not yet ready for a full-time leader. This article gives you a way to tell the two situations apart.' },
        { h2: 'What is a Virtual CFO?' },
        { p: 'A Virtual CFO is a senior finance professional, or a small team, who performs the chief financial officer role part-time and usually remotely, under an engagement with a defined scope, cadence and deliverables. The work sits above bookkeeping and below the board: turning the ledger into decisions. It is different from an outsourced accountant, who records transactions and prepares filings, and from a consultant, who delivers one project and leaves.' },
        { h2: 'What does a CFO do, whatever the model?' },
        { p: 'A CFO leads finance, protects the company’s value and helps leadership decide. IFAC, the global body for the accountancy profession, set out the expectations in its paper The Role and Expectations of a CFO: the CFO is a member of senior management who balances stewardship with business partnership, acts as integrator and navigator across the organisation, leads the finance function, and brings professional qualities such as ethics and independence of judgement to the role.' },
        { p: 'Those expectations do not change with the contract. A Virtual CFO who only produces reports is not doing the stewardship part; one who only advises is not leading the function. The test of either model is whether all four roles are covered.' },
        { h2: 'What does a Virtual CFO deliver, and how often?' },
        { p: 'A Virtual CFO delivers a fixed set of outputs on a fixed rhythm, not on request. A typical scope looks like this.' },
        { table: {
          caption: 'Typical Virtual CFO deliverables and cadence',
          head: ['Deliverable', 'Cadence', 'What the owners receive'],
          rows: [
            ['Cash review', 'Weekly', 'Updated 13-week cash forecast, the lowest week in the quarter and actions to protect it'],
            ['Close review', 'Monthly', 'Confirmation that reconciliations are done and reviewed, and a list of open issues'],
            ['Management pack', 'Monthly', 'P&L, balance sheet, cash flow and a few KPIs, with commentary on what moved and why'],
            ['Budget and forecast', 'Annual budget, quarterly reforecast', 'A budget the team owns and a variance review that keeps it useful'],
            ['Controls and governance', 'Quarterly', 'Approval limits, access review and the status of audit findings'],
            ['Decision support', 'As needed, within the agreed hours', 'Pricing, investment cases, bank facilities, investor and auditor meetings']
          ]
        } },
        { p: 'If the arrangement is only activated when something goes wrong, it is advisory work, not a CFO function.' },
        { h2: 'What is the difference between a Virtual CFO and a full-time CFO?' },
        { p: 'The difference is how much senior judgement you buy and where it sits: a Virtual CFO provides a defined share of a senior person’s time under a scope, while a full-time CFO is an employee who owns finance every day and sits in the leadership team.' },
        { table: {
          caption: 'Virtual CFO and full-time CFO compared',
          head: ['Dimension', 'Virtual CFO', 'Full-time CFO'],
          rows: [
            ['Time', 'A defined number of days or hours per month', 'Every working day'],
            ['Presence', 'Mostly remote, on site for key meetings', 'On site, part of daily operations'],
            ['Cost structure', 'A fee for a defined scope, flexible as needs change', 'Salary and benefits, a fixed commitment'],
            ['Team leadership', 'Directs and reviews the existing team at set points', 'Hires, trains and manages the team daily'],
            ['Breadth of experience', 'Often brings patterns from many companies and sectors', 'Deep knowledge of one business'],
            ['Speed of response', 'Within agreed service levels', 'Immediate'],
            ['Best fit', 'Growing or owner-managed firms with a small team', 'Larger, multi-entity or investor-backed companies']
          ]
        } },
        { h2: 'When does a Virtual CFO make sense?' },
        { ul: [
          'The company has a bookkeeper or a small accounting team that records transactions well, but nobody who interprets them for the owners.',
          'Finance decisions of consequence come up monthly, not daily.',
          'The business is preparing for something specific, such as a bank facility, a new market or an ERP change, and needs senior input for a defined period.',
          'The owners want the discipline of monthly reporting and forecasting before committing to a permanent senior hire.'
        ] },
        { h2: 'When should you hire a full-time CFO?' },
        { ul: [
          'Significant finance decisions arise every day: pricing, treasury, contracts, credit.',
          'The finance team has grown to the point where it needs a leader on site to direct, train and review its work.',
          'The company is raising capital, managing several entities or preparing for a listing, and investors or lenders expect a dedicated executive.',
          'The role needs to sit permanently in the leadership team and own outcomes beyond finance.'
        ] },
        { h2: 'How do you decide? A simple decision rule' },
        { p: 'Answer five questions honestly. Each yes points toward a full-time CFO; each no points toward a Virtual CFO for now.' },
        { ol: [
          'Do finance decisions that need senior judgement arise most days of the week?',
          'Does the finance team have more people than one senior person can review in a few days a month?',
          'Do investors, lenders or a regulator expect a named, dedicated finance executive?',
          'Does the company run several legal entities or countries with separate books?',
          'Are the books already reliable and closed on time every month?'
        ] },
        { p: 'Three or more yes answers usually justify a full-time hire. The fifth question is the gate: if the books are not reliable, start with a Virtual CFO to fix the close first, because a new full-time CFO who spends the first year cleaning up is an expensive way to do it.' },
        { h2: 'What should a Virtual CFO engagement letter cover?' },
        { ul: [
          'The list of deliverables with their dates, as in the table above.',
          'Hours or days included, and how extra work is agreed.',
          'Access: read access to the ERP and bank, and who provides what by which day.',
          'Boundaries: the Virtual CFO reviews and advises but does not post entries or release payments, so independent review is preserved.',
          'Confidentiality, data handling and what happens to files at the end of the engagement.',
          'A review point, typically after the first quarter, to adjust the scope.'
        ] },
        { h2: 'What should the first 90 days look like?' },
        { ol: [
          'Weeks 1 to 2: review the books, the chart of accounts, the bank reconciliations and the last close; list the issues that make the numbers unreliable.',
          'Weeks 3 to 6: stabilise the close with a calendar and a [[blog/month-end-close-checklist-odoo/|month-end close checklist]]; build the first [[blog/thirteen-week-cash-flow-forecast/|13-week cash flow forecast]].',
          'Weeks 7 to 10: issue the first management pack and agree the KPIs the owners will manage by.',
          'Weeks 11 to 13: review approval limits and [[blog/segregation-of-duties-odoo/|segregation of duties]], set the budget or reforecast process, and agree the next quarter’s priorities.'
        ] },
        { quote: 'A CFO is not a job title. It is a quantity of judgement per week. Buy the quantity you need.' },
        { h2: 'What are the red flags in either model?' },
        { ul: [
          'No defined deliverables: if the engagement letter does not list what arrives each month, nothing reliably will.',
          'Reports built outside the ledger: spreadsheets that cannot be traced back to the accounting system are opinions, not management information.',
          'A Virtual CFO who also posts the entries and approves the payments, which removes the independent review the role should provide.',
          'Forecasts without variance review: a forecast nobody compares with actuals is a document, not a tool.',
          'On the hiring side, recruiting a CFO before the books are reliable, which turns a strategic hire into a clean-up project.'
        ] },
        { p: 'The first test of any finance lead is the year-end close; the [[blog/year-end-close-checklist-egypt-saudi/|year-end close checklist]] shows what a well-run close looks like.' },
        { h2: 'Can you combine the two?' },
        { p: 'Yes, and many companies do. A Virtual CFO builds the reporting, the forecast and the controls; the company then hires a full-time CFO into a function that already works, with the Virtual CFO helping to define the role and hand over. Year-end is a natural checkpoint, because the [[blog/year-end-close-checklist-egypt-saudi/|year-end close]] shows quickly whether the function is ready. Where AI tools are part of the close, our guide to [[blog/ai-month-end-close-financial-reporting/|AI in the month-end close and reporting]] shows what a CFO should still review personally.' },
        { p: 'Whichever model you choose, start with the ledger: review the books and stabilise the close before the first management pack is issued, because every decision in the role depends on numbers the owners can trust. MFT’s [[services/financial-consulting/|financial consulting team]] can help with that review and with setting up the management reporting.' }
      ],
      faq: [
        { q: 'What is a Virtual CFO?', a: 'A Virtual CFO is a senior finance professional or team who performs the CFO role part-time and usually remotely, under an engagement with a defined scope, cadence and deliverables. The role covers cash, reporting, planning, controls and decision support.' },
        { q: 'Is a Virtual CFO the same as an outsourced accountant?', a: 'No. An outsourced accountant records transactions and prepares the books and filings. A Virtual CFO interprets those numbers, runs forecasting and management reporting, strengthens controls and supports the owners’ decisions.' },
        { q: 'Is a Virtual CFO the same as a fractional CFO?', a: 'In practice the terms overlap: both describe a CFO who works part-time for several companies. Virtual usually stresses remote delivery, fractional stresses the share of time. What matters is the written scope and cadence, not the label.' },
        { q: 'How many days a month does a Virtual CFO work?', a: 'It depends on the size and complexity of the company and on what is being built. A stable, smaller business may need a few days a month, while one going through a financing or an ERP change needs more for that period. The engagement should state the time and review it quarterly.' },
        { q: 'When should a company hire a full-time CFO?', a: 'Usually when significant finance decisions arise daily, the finance team needs an on-site leader, the group has several entities, or investors and lenders expect a dedicated finance executive. Many companies make the hire after a Virtual CFO has built reliable reporting and controls.' }
      ],
      sources: [
        { label: 'IFAC, "The Role and Expectations of a CFO: A Global Debate on Preparing Accountants for Finance Leadership"', url: 'https://www.ifac.org/knowledge-gateway/professional-accountants-business-paib/publications/role-and-expectations-cfo-global-debate-preparing-accountants-finance-leadership' },
        { label: 'IFAC, "Future-Ready CFO and Finance Function"', url: 'https://www.ifac.org/knowledge-gateway/discussion/future-ready-cfo-and-finance-function' }
      ]
    },
    {
      slug: 'thirteen-week-cash-flow-forecast',
      image: { alt: 'Illustration: scattered transactions flow through a glowing white core onto a white ledger page showing weekly cash balances against a minimum cash line, the week that touches it in cyan.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-15',
      updated: '2026-11-30',
      title: 'How to build a 13-week cash flow forecast from your ledger',
      metaTitle: '13-Week Cash Flow Forecast: How to Build It Step by Step',
      dek: 'Thirteen weeks is long enough to see a problem coming and short enough to forecast from real invoices. A practical method using the direct approach, a weekly roll and variance review.',
      description: 'How to build a 13-week cash flow forecast from the ledger: the direct method, a template, realistic receipts, tax timing, the weekly roll and variance review.',
      keywords: [
        '13-week cash flow forecast',
        'how to build a 13-week cash flow forecast',
        'direct method cash flow forecast',
        'weekly cash flow forecast template',
        'rolling cash forecast',
        'cash flow forecast variance analysis'
      ],
      about: ['13-week cash flow forecast', 'IAS 7 Statement of Cash Flows', 'Direct method', 'Working capital', 'Odoo'],
      answer: 'A 13-week cash flow forecast projects cash receipts and payments week by week for the next quarter using the direct method. It starts from the reconciled bank balance, builds receipts from open receivables and expected sales, and payments from payables, payroll, tax and debt service. It is rolled forward every week and compared with actual results, so the weak weeks show up while there is time to act.',
      takeaways: [
        'Start from the reconciled bank balance, not from profit.',
        'Use the direct method: actual receipts and payments, week by week, each traceable to a document or a written assumption.',
        'Place customer receipts by each customer’s actual payment behaviour, not the due date.',
        'Roll the forecast every week, dropping the past week and adding a new one.',
        'Compare forecast with actual weekly; fix the assumption behind each large variance, not just the number.'
      ],
      body: [
        { p: 'Profit and cash rarely move together in the short term. A profitable month can end with less cash than it began, because customers paid late, stock was bought ahead of a season, or a tax payment fell due. The 13-week cash flow forecast exists to answer one question the profit and loss account cannot: will we have enough cash in each of the next thirteen weeks, and if not, in which week does the problem start?' },
        { h2: 'What is a 13-week cash flow forecast?' },
        { p: 'A 13-week cash flow forecast is a week-by-week projection of cash receipts and cash payments over the next quarter, built with the direct method from the company’s open documents and updated every week, that shows the expected closing cash balance for each week against a minimum the business needs to operate safely.' },
        { h2: 'Why thirteen weeks?' },
        { p: 'Thirteen weeks is one quarter: long enough to see a shortfall coming while there is still time to act, and short enough that most numbers come from documents that already exist. Within a quarter you can chase collections, reschedule payments or draw on a facility. And the inputs are largely in the ledger: open invoices, open bills, purchase orders, payroll and loan schedules. Beyond a quarter a forecast leans more on assumptions.' },
        { h2: 'Should you use the direct or the indirect method?' },
        { p: 'Use the direct method for a 13-week forecast, because it projects actual receipts and payments that can be traced to invoices, bills and schedules. The indirect method starts from profit and adjusts for non-cash items, which suits annual planning and financial statements better.' },
        { table: {
          caption: 'Direct and indirect method compared for short-term cash forecasting',
          head: ['Dimension', 'Direct method', 'Indirect method'],
          rows: [
            ['Starting point', 'Opening bank balance', 'Profit for the period'],
            ['Lines', 'Gross receipts and payments by category', 'Adjustments for depreciation, working capital and accruals'],
            ['Traceability', 'Each line traces to invoices, bills or schedules', 'Lines trace to the P&L and balance sheet movements'],
            ['Best horizon', 'Weeks to a few months', 'Quarters to years'],
            ['Who reads it easily', 'Owners, treasury, operations', 'Finance, auditors, investors']
          ]
        } },
        { p: 'The accounting standard points the same way for reporting. IAS 7 Statement of Cash Flows allows either method for operating cash flows (paragraph 18) but encourages the direct method (paragraph 19), because it provides information that may be useful in estimating future cash flows and is not available under the indirect method.' },
        { h2: 'How do you build a 13-week cash flow forecast from the ledger?' },
        { p: 'You build it in eight steps, starting from the reconciled bank balance and ending with a weekly closing balance compared with a minimum cash line.' },
        { ol: [
          'Opening balance: take the bank balances [[blog/bank-reconciliation-controls/|reconciled to the statements]], for every account the company can actually use. Exclude blocked deposits and guarantee margins.',
          'Customer receipts: take open receivables from the aged balance and place each invoice in the week it is realistically expected to be paid.',
          'New sales: add expected collections from sales not yet invoiced, from confirmed orders or the pipeline, on a separate line so their uncertainty stays visible.',
          'Supplier payments: take open payables and committed purchase orders, scheduled by agreed terms and your actual payment-run days.',
          'Payroll and recurring costs: salaries, rent, utilities and subscriptions, in the weeks they actually leave the account.',
          'Tax and statutory payments: VAT, withholding, social insurance, zakat or income tax, on their filing calendar.',
          'Financing: loan repayments, interest, facility drawdowns, and owner funding or distributions.',
          'Closing balance per week, compared with the minimum cash line; mark every week that falls below it.'
        ] },
        { h3: 'What does the template look like?' },
        { table: {
          caption: 'A 13-week cash flow forecast template: lines, where the data comes from in Odoo, and the timing rule',
          head: ['Line', 'Source in Odoo', 'Timing rule'],
          rows: [
            ['Opening cash', 'Reconciled bank journals', 'Actual balance at the start of the week'],
            ['Receipts from existing invoices', 'Aged receivable report', 'Due date plus the customer’s typical delay'],
            ['Receipts from new sales', 'Confirmed sales orders and pipeline', 'Expected invoice date plus typical collection time, kept separate'],
            ['Payments to suppliers', 'Aged payable report and open purchase orders', 'Agreed terms, moved to the next payment-run day'],
            ['Payroll', 'Payroll schedule', 'Fixed pay dates'],
            ['Rent and recurring costs', 'Recurring bills and contracts', 'Contract dates'],
            ['Taxes and statutory payments', 'Tax returns and payroll filings', 'Statutory due dates'],
            ['Financing', 'Loan schedules and facility agreements', 'Repayment and interest dates'],
            ['Closing cash', 'Calculated', 'Opening plus receipts minus payments']
          ]
        } },
        { p: 'The forecast itself usually lives in a spreadsheet or a planning tool fed from those reports. Every line should trace either to the ledger or to a named, written assumption.' },
        { h2: 'How do you forecast customer receipts realistically?' },
        { p: 'Forecast receipts from each customer’s actual payment behaviour, not from the due date on the invoice. In our experience the receipts line is where most 13-week forecasts go wrong, because the due date is what the customer agreed and not what the customer does.' },
        { ul: [
          'Measure each major customer’s typical delay from the last few months of paid invoices, and add it to the due date.',
          'Treat disputed or very old invoices as zero until there is a confirmed payment date.',
          'Show the largest customers on their own lines; one late payment from a large customer can move the low point of the quarter.',
          'Keep new sales separate and apply a lower confidence to pipeline than to confirmed orders.'
        ] },
        { h2: 'How do you schedule tax and statutory payments?' },
        { p: 'Schedule each tax and statutory payment on its legal due date for your filing period, and check those dates with your tax adviser each year. In Saudi Arabia, ZATCA’s VAT guidelines state that the VAT return must be filed and the net VAT paid no later than the last day of the month following the end of the tax period, which is monthly or quarterly depending on the taxpayer’s size. Zakat and income tax follow the annual return; our note on [[blog/zakat-vs-corporate-income-tax-saudi/|zakat versus corporate income tax in Saudi Arabia]] explains which applies. In Egypt, the monthly VAT return cycle is covered in [[blog/egypt-vat-return-odoo/|preparing the Egyptian VAT return in Odoo]]; confirm the deadline in force for each period with your adviser.' },
        { h2: 'How does the weekly roll work?' },
        { ol: [
          'Replace the forecast opening balance with the actual reconciled balance.',
          'Record the actual receipts and payments of the week just ended beside the forecast.',
          'Drop the past week and add a new thirteenth week.',
          'Refresh open receivables, payables and purchase orders from the ledger.',
          'Revisit the assumptions that produced the largest variances.',
          'Review the closing balances, the lowest week and the actions agreed for tight weeks.'
        ] },
        { p: 'The roll should take hours, not days. If it takes longer, the inputs are not coming cleanly from the system, which usually points to a late close or unreconciled bank journals.' },
        { h2: 'Why does variance review matter?' },
        { p: 'Variance review turns a forecast into a tool, because it shows which assumptions are wrong and how far the forecast can be trusted. Each week, compare what was forecast for the week just ended with what happened, line by line.' },
        { table: {
          caption: 'Common causes of cash forecast variances and what to change',
          head: ['Variance', 'Usual cause', 'What to change'],
          rows: [
            ['Receipts lower than forecast', 'A customer paid later than assumed', 'Update that customer’s typical delay'],
            ['Payments higher than forecast', 'A supplier was paid early or an unlisted cost appeared', 'Add the cost line; enforce payment-run days'],
            ['Tax payment different', 'Wrong period or amount assumed', 'Link the line to the filed return'],
            ['Timing swing with no net effect', 'Item moved between weeks', 'Note it; no assumption change needed']
          ]
        } },
        { p: 'Fix the assumption, not just the number. Over several weeks this review shows the owners which parts of the forecast deserve confidence.' },
        { h2: 'How much minimum cash should the forecast protect?' },
        { p: 'Set the minimum cash line as the amount that covers your unavoidable outflows, such as payroll, rent, tax and debt service, for a period the owners choose, plus a margin for the receipts you are least sure of. There is no universal figure; what matters is that the line is written, agreed and the same every week, so a week that falls below it triggers a decision rather than a discussion.' },
        { h2: 'What are the common mistakes?' },
        { ul: [
          'Starting from the profit forecast or the budget instead of the bank.',
          'Using contractual due dates for customer receipts.',
          'Monthly buckets labelled as weeks, which hide the payroll week and the tax week.',
          'Forgetting annual and quarterly payments such as insurance, zakat, licence renewals and bonuses.',
          'Never comparing the forecast with actuals, so its errors repeat every week.'
        ] },
        { quote: 'The point of a cash forecast is not to be right. It is to be wrong early enough to do something about it.' },
        { h2: 'Who should own the 13-week forecast?' },
        { p: 'The forecast belongs to finance, but its inputs come from sales, purchasing and operations, and the decisions it prompts belong to the owners or management. In a [[blog/virtual-cfo-vs-full-time-cfo/|Virtual CFO]] engagement it is reviewed in a short weekly cash meeting: the closing balance per week, the lowest point in the quarter, last week’s variances and the actions agreed to protect the tight weeks. MFT’s [[services/financial-consulting/|financial consulting team]] can help set up that meeting and the forecast behind it.' }
      ],
      faq: [
        { q: 'What is a 13-week cash flow forecast?', a: 'It is a week-by-week projection of cash receipts and payments over the next thirteen weeks, built with the direct method and updated every week. It shows the expected cash balance at the end of each week and highlights when a shortfall could occur.' },
        { q: 'Should a 13-week forecast use the direct or the indirect method?', a: 'The direct method is usually preferred, because it projects actual receipts and payments that can be traced to invoices, bills and schedules. IAS 7 also encourages the direct method for operating cash flows in financial statements. The indirect method, which starts from profit, suits longer-term planning better.' },
        { q: 'How often should a 13-week cash flow forecast be updated?', a: 'Weekly. Each week the past week is replaced with actuals, a new week is added at the end, and the forecast is compared with actual results to improve the assumptions.' },
        { q: 'What is the difference between a cash flow forecast and a cash flow statement?', a: 'A cash flow statement reports cash movements that have already happened, under IAS 7, for a past period. A cash flow forecast projects future receipts and payments to support decisions, and it is a management tool rather than a financial statement.' },
        { q: 'How accurate should a 13-week forecast be?', a: 'Accuracy should improve over the first weeks as variance review corrects the assumptions, and the near weeks should be more accurate than the far ones. Track the forecast-to-actual difference for the closing balance each week; a pattern of misses on one line shows where to work.' }
      ],
      sources: [
        { label: 'IFRS Foundation, "IAS 7 Statement of Cash Flows" (paragraphs 18 and 19)', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/ias7.html' },
        { label: 'ZATCA, "Guideline for Tax Invoicing and Records under VAT Provisions" (Version 3)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
        { label: 'Odoo 19.0 documentation, "Bank reconciliation"', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html' }
      ]
    }
  ],
  ar: [
    {
      slug: 'what-is-internal-audit',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مخطط إجراءات تحت عدسة مكبرة، مع إبراز الخطوة محل الفحص باللون السماوي.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-04-25',
      updated: '2026-11-30',
      title: 'ما هي المراجعة الداخلية؟ التعريف والمعايير وكيف تسير مهمة المراجعة',
      metaTitle: 'ما هي المراجعة الداخلية؟ التعريف والمعايير والخطوات',
      dek: 'المراجعة الداخلية ليست مراجعة خارجية مصغّرة. إنها تجيب عن سؤال مختلف، لقارئ مختلف، وفق جدول زمني مختلف. هنا تعريفها، والمعايير التي تحكمها، وما تُنتجه مهمة مراجعة حقيقية.',
      description: 'ما هي المراجعة الداخلية؟ تعريف معهد المراجعين الداخليين {lat}IIA{/lat}، والمعايير العالمية للمراجعة الداخلية {lat}2024{/lat}، ونموذج الخطوط الثلاثة، وخطوات مهمة المراجعة، ومكونات الملاحظة.',
      keywords: [
        'ما هي المراجعة الداخلية',
        'تعريف المراجعة الداخلية',
        'المعايير العالمية للمراجعة الداخلية {lat}2024{/lat}',
        'خطوات المراجعة الداخلية',
        'مثال على ملاحظة مراجعة داخلية',
        'نموذج الخطوط الثلاثة'
      ],
      about: ['المراجعة الداخلية', 'معهد المراجعين الداخليين ({lat}IIA{/lat})', 'المعايير العالمية للمراجعة الداخلية', 'نموذج الخطوط الثلاثة', 'إطار {lat}COSO{/lat} للرقابة الداخلية'],
      answer: 'المراجعة الداخلية وظيفة مستقلة وموضوعية تقدّم لمجلس الإدارة والإدارة التنفيذية تأكيدًا ومشورة حول ما إذا كانت الحوكمة وإدارة المخاطر والضوابط الرقابية تعمل فعلًا. تلتزم بالمعايير العالمية للمراجعة الداخلية الصادرة عن {lat}IIA{/lat} والسارية منذ {lat}9{/lat} يناير {lat}2025{/lat}، وترفع تقاريرها إلى المجلس أو الملّاك لا إلى من تراجع أعمالهم، وتقدّم ملاحظات محددة السبب والمسؤول والموعد.',
      takeaways: [
        'المراجعة الداخلية تختبر هل تعمل الحوكمة وإدارة المخاطر والضوابط؛ ولا تُبدي رأيًا في القوائم المالية.',
        'منذ {lat}9{/lat} يناير {lat}2025{/lat} تعمل المهنة وفق المعايير العالمية للمراجعة الداخلية: خمسة مجالات و{lat}15{/lat} مبدأً.',
        'الاستقلال يأتي من خط التقرير: الوظيفة مسؤولة أمام المجلس أو الملّاك، لا أمام الإدارة.',
        'المهمة تبدأ بتقييم المخاطر وتنتهي بالمتابعة، وكل ملاحظة تحدد السبب والمسؤول والموعد.',
        'الملاحظة تعرض شذوذًا بدليله؛ أما هل هو خطأ أو ما هو أسوأ فيُحسم لاحقًا ولا يُفترض.'
      ],
      body: [
        { p: 'يتعرّف أغلب الملّاك على كلمة «مراجعة» أول مرة من خلال مراجع الحسابات الخارجي: مكتب يصل بعد نهاية السنة، ويطلب المصادقات والكشوف، ويوقّع رأيًا في القوائم المالية. لذلك حين يقترح أحد مراجعة داخلية يكون الافتراض الطبيعي أنها التمرين نفسه، يتكرر أكثر، ويقوم به شخص أقرب. وهي ليست كذلك. فما هي المراجعة الداخلية إذن؟ هذا المقال هو الإجابة التعريفية: ما الوظيفة، وما المعايير التي تحكمها، وكيف تسير مهمة مراجعة واحدة، وكيف تبدو الملاحظة القابلة للتنفيذ.' },
        { h2: 'ما هي المراجعة الداخلية؟' },
        { p: 'المراجعة الداخلية (أو التدقيق الداخلي) وظيفة تأكيد ومشورة مستقلة وموضوعية، تقيّم فاعلية عمليات الحوكمة وإدارة المخاطر والرقابة في المنشأة، وترفع استنتاجاتها إلى مجلس الإدارة والإدارة التنفيذية. ومُخرجها ليس رأيًا في الأرقام، بل ملاحظات وتوصيات عن النظام الذي يُنتج تلك الأرقام.' },
        { p: 'ويصوغ معهد المراجعين الداخليين ({lat}IIA{/lat})، الذي يضع المعايير العالمية للمهنة، الغرض في معايير {lat}2024{/lat} على هذا النحو: تعزز المراجعة الداخلية قدرة المنشأة على خلق القيمة وحمايتها واستدامتها، بتزويد المجلس والإدارة بتأكيد ومشورة ورؤية واستشراف، على نحو مستقل وموضوعي وقائم على المخاطر. الرؤية تخص ما يحدث الآن، والاستشراف يخص الخطر الذي لم يصل بعد.' },
        { p: 'وعمليًا يعني ذلك نظرة منهجية إلى ثلاثة أسئلة: كيف تحدد الشركة مخاطرها وتديرها؟ وهل تعمل ضوابطها كما صُممت في كل مرة، لا حين يراقبها أحد فقط؟ وهل تمنح الحوكمة المجلس والملّاك صورة دقيقة وفي وقتها؟' },
        { h2: 'ما المعايير التي تحكم المراجعة الداخلية؟' },
        { p: 'تحكم المراجعة الداخلية المعايير العالمية للمراجعة الداخلية ({lat}Global Internal Audit Standards{/lat}) الصادرة عن {lat}IIA{/lat} في {lat}9{/lat} يناير {lat}2024{/lat} والسارية من {lat}9{/lat} يناير {lat}2025{/lat}، وقد حلّت محل متطلبات الإطار الدولي للممارسة المهنية لعام {lat}2017{/lat}. ومنذ ذلك التاريخ تُقاس تقييمات الجودة الخارجية على المعايير الجديدة. وهي منظمة في خمسة مجالات، تتوزع عليها {lat}15{/lat} مبدأً في المجالات من الثاني إلى الخامس.' },
        { table: {
          caption: 'المجالات الخمسة في المعايير العالمية للمراجعة الداخلية ({lat}2024{/lat}) وما يطلبه كل منها',
          head: ['المجال', 'المبادئ', 'المعنى العملي'],
          rows: [
            ['الأول: غرض المراجعة الداخلية', 'لا مبادئ: بيان للغرض', 'لماذا توجد الوظيفة: تأكيد ومشورة ورؤية واستشراف للمجلس والإدارة'],
            ['الثاني: الأخلاقيات والمهنية', 'من {lat}1{/lat} إلى {lat}5{/lat}: النزاهة والموضوعية والكفاءة والعناية المهنية الواجبة والسرية', 'كيف يتصرف كل مراجع داخلي، موظفًا كان أو من جهة خارجية'],
            ['الثالث: حوكمة وظيفة المراجعة الداخلية', 'من {lat}6{/lat} إلى {lat}8{/lat}: تفويض من المجلس، وتموضع مستقل، وإشراف المجلس', 'ميثاق مراجعة، وخط مباشر إلى المجلس، وإشراف المجلس على الخطة والنتائج'],
            ['الرابع: إدارة وظيفة المراجعة الداخلية', 'من {lat}9{/lat} إلى {lat}12{/lat}: التخطيط الاستراتيجي، وإدارة الموارد، والتواصل الفعّال، وتحسين الجودة', 'خطة قائمة على المخاطر، ومهارات مناسبة، وبرنامج للجودة'],
            ['الخامس: أداء خدمات المراجعة الداخلية', 'من {lat}13{/lat} إلى {lat}15{/lat}: تخطيط المهام، وتنفيذها، وإبلاغ النتائج ومتابعة خطط العمل', 'كيف تُحدَّد كل مراجعة وتُختبر ويُكتب تقريرها وتُتابع']
          ]
        } },
        { p: 'ويصدر المعهد أيضًا «متطلبات موضوعية» تصبح ملزمة بعد {lat}12{/lat} شهرًا من صدورها. أولها في الأمن السيبراني، صدر في {lat}5{/lat} فبراير {lat}2025{/lat} وسرى في {lat}5{/lat} فبراير {lat}2026{/lat}، فأصبح لدى أي وظيفة مراجعة تغطي الأمن السيبراني في خطتها حد أدنى واجب التطبيق. أما المعايير التي يُحكم بها على كفاية الضوابط، فتعتمد أغلب الوظائف على إطار {lat}COSO{/lat} للرقابة الداخلية ({lat}2013{/lat}) بمكوناته الخمسة ومبادئه السبعة عشر.' },
        { h2: 'أين تقع المراجعة الداخلية في الهيكل التنظيمي؟' },
        { p: 'تقع المراجعة الداخلية في الخط الثالث من نموذج الخطوط الثلاثة الصادر عن {lat}IIA{/lat}، مستقلة عن الإدارة ومسؤولة أمام المجلس أو جهة الحوكمة. وقد حدّث المعهد النموذج في يوليو {lat}2020{/lat}، وهو يصف أدوارًا لا إدارات.' },
        { ul: [
          'الخط الأول: الإدارة والموظفون التشغيليون الذين يملكون العمليات ويشغّلون الضوابط يوميًا، مثل محاسب الموردين والمدير المالي الذي يعتمد المدفوعات.',
          'الخط الثاني: الدعم المتخصص والإشراف على المخاطر، مثل الالتزام وإدارة المخاطر أو المراقب المالي الذي يتابع الاستثناءات.',
          'الخط الثالث: المراجعة الداخلية، التي تقدّم تأكيدًا ومشورة مستقلين على كل ما يفعله الخطان الأول والثاني.',
          'جهة الحوكمة (مجلس الإدارة أو لجنة المراجعة، أو الملّاك في الشركة التي يديرها ملّاكها) تتلقى التقارير وتحاسب الإدارة.'
        ] },
        { p: 'والاستقلال مسألة خط تقرير. المراجع الداخلي الذي يتبع المدير المالي لا يستطيع أن يقدّم تقريرًا موثوقًا عن ضوابط المدير المالي. الوظيفة، داخلية كانت أو مُسندة إلى جهة خارجية، ترفع ملاحظاتها إلى جهة الحوكمة، والإدارة ترد وتتولى الإصلاح. ولا يصمم المراجع الضوابط التي سيختبرها لاحقًا، ولا يدير العمليات التي يراجعها.' },
        { h2: 'ما خطوات المراجعة الداخلية في المهمة الواحدة؟' },
        { p: 'تمر مهمة المراجعة الداخلية بثماني خطوات، من نطاق قائم على المخاطر إلى متابعة تتأكد أن الإصلاح يعمل. وتغطي المبادئ من {lat}13{/lat} إلى {lat}15{/lat} في المعايير هذه الدورة.' },
        { ol: [
          'تقييم المخاطر وتحديد النطاق: الاتفاق على العملية محل المراجعة، والفترة، وأهم المخاطر، مثل الصرف لموردين وهميين أو فقد المخزون.',
          'المعايير: تحديد شكل الأداء السليم قبل الاختبار، مثل مصفوفة الصلاحيات أو سياسة المشتريات أو أحد مبادئ {lat}COSO{/lat}.',
          'التتبع العملي: متابعة معاملة واحدة من أولها إلى آخرها مع من ينفذها، وتسجيل مكان الضوابط فعلًا لا مكانها في دليل الإجراءات.',
          'الاختبار: اختبار تصميم كل ضابط رئيسي، ثم تشغيله خلال الفترة، بعينة أو بالمجتمع الكامل المستخرج من نظام {lat}ERP{/lat}.',
          'الملاحظات: توثيق كل استثناء بدليله، ومناقشته مع صاحب العملية قبل كتابة التقرير.',
          'التقرير: إصدار تقرير مكتوب للمجلس أو الملّاك بكل ملاحظة وتصنيفها والإجراء الذي وافقت عليه الإدارة.',
          'خطط العمل: تلتزم الإدارة بمسؤول وموعد لكل إجراء.',
          'المتابعة: التحقق لاحقًا، بالدليل، من أن كل إجراء نُفذ ويعمل، لا أن أحدًا قال إنه نُفذ.'
        ] },
        { h2: 'كيف تبدو ملاحظة المراجعة الداخلية؟' },
        { p: 'ملاحظة المراجعة الداخلية المفيدة تذكر ما اختُبر، وما وُجد، ولماذا يهم، وما سببه، وما يصلحه، مع مسؤول وموعد. أما عبارة «ينبغي تعزيز الرقابة على المدفوعات» فليست ملاحظة. والجدول التالي هو الهيكل الذي نستخدمه، بمثال توضيحي من مراجعة دورة الموردين.' },
        { table: {
          caption: 'عناصر ملاحظة المراجعة الداخلية، بمثال توضيحي من دورة الموردين',
          head: ['العنصر', 'السؤال الذي يجيب عنه', 'مثال توضيحي'],
          rows: [
            ['الواقعة', 'ماذا وجدنا؟', 'المستخدم الذي يُصدر مدفوعات الموردين يستطيع تعديل بياناتهم البنكية، ولا أحد يراجع التعديلات.'],
            ['المعيار', 'ما الذي ينبغي أن يحدث؟', 'سياسة الاعتماد تشترط أن يُجري تعديل بيانات المورد ويعتمده شخص لا يصرف للموردين.'],
            ['السبب', 'لماذا حدث؟', 'نُسخت مجموعات الصلاحيات من ملف مدير النظام عند التشغيل ولم تُراجع.'],
            ['الأثر (الخطر)', 'لماذا يهم؟', 'تعديل احتيالي للحساب البنكي يتبعه صرف قد يمر دون ملاحظة حتى يطالب المورد الحقيقي بفاتورته.'],
            ['التوصية', 'ما الذي يصلحه؟', 'نقل تعديل البيانات البنكية إلى دور منفصل، ومراجعة تقرير شهري بتعديلات بيانات الموردين.'],
            ['الإجراء والمسؤول والموعد', 'من يفعل ماذا ومتى؟', 'المدير المالي يقيّد الصلاحية خلال ثلاثين يومًا، والمراجعة الداخلية تعيد الاختبار في المتابعة القادمة.']
          ]
        } },
        { p: 'والصياغة لا تقل أهمية عن الهيكل. الملاحظة تعرض شذوذًا بدليله، أما هل هو خطأ أو ضعف رقابي أو ما هو أسوأ فيحسمه التحقيق، لا افتراض في التقرير. وكتابة كلمة «احتيال» في مسودة قبل اكتمال الوقائع تضر بالأشخاص وبمصداقية الوظيفة.' },
        { h2: 'ماذا تراجع المراجعة الداخلية في الشركة المتوسطة؟' },
        { p: 'في الشركة المتوسطة تبدأ المراجعة الداخلية عادة بالعمليات التي يخرج فيها النقد، أو التي يستطيع فيها شخص واحد أن يتصرف منفردًا. وتغطي خطة السنة الأولى المعتادة:' },
        { ul: [
          'الصلاحيات و[[blog/segregation-of-duties-odoo/|الفصل بين المهام في نظام {lat}ERP{/lat}]]: من يستطيع إنشاء مورد واعتماد فاتورة وإصدار دفعة.',
          'المشتريات والموردين، ومنها هل تُسدد الفواتير فقط بعد [[blog/three-way-match-purchase-controls/|المطابقة الثلاثية بين أمر الشراء والاستلام والفاتورة]].',
          'النقدية والبنوك، بدءًا بهل [[blog/bank-reconciliation-controls/|التسوية البنكية تعمل كضابط رقابي]] أم كمهمة نهاية شهر فقط.',
          'الإقفال: هل تُتبع قائمة الإقفال الشهري وتُراجع وتُوثّق.',
          'المبيعات والعملاء، والمخزون، والرواتب، والالتزام الضريبي، مرتبة حسب تقييم المخاطر لا دفعة واحدة.'
        ] },
        { h2: 'لماذا تهم المراجعة الداخلية، وما الفرق بينها وبين المراجعة الخارجية؟' },
        { p: 'تهم المراجعة الداخلية لأنها تكتشف إخفاق الضوابط وهو ما زال قابلًا للإصلاح، لا بعد أن يصبح خسارة. أما قيمتها للملّاك ومجالس الإدارة، والاختيار بين فريق داخلي ومزوّد خارجي، فنتناولهما في [[blog/why-internal-audit-matters/|أهمية المراجعة الداخلية للملّاك ومجالس الإدارة]].' },
        { p: 'والفرق باختصار: المراجع الخارجي يُبدي رأيًا في القوائم المالية السنوية لمستخدمين من خارج الشركة وفق معايير المراجعة الدولية ({lat}ISA{/lat})، والمراجعة الداخلية تعمل لصالح المنشأة طوال السنة على ضوابطها. والمقارنة الكاملة في الغرض والنطاق والتوقيت والمعايير والتقارير تجدها في [[blog/internal-audit-vs-external-audit/|الفرق بين المراجعة الداخلية والخارجية]].' },
        { h2: 'ما الأخطاء الشائعة عند تأسيس المراجعة الداخلية؟' },
        { ul: [
          'تبعية الوظيفة للمدير المالي، فتصبح خطًا ثانيًا للإدارة لا فحصًا مستقلًا.',
          'البدء من قائمة فحص عامة بدل تقييم المخاطر، فيذهب الجهد إلى مناطق قليلة الخطر وتبقى المخاطر الحقيقية دون اختبار.',
          'تكليف المراجع الداخلي بإصلاح ما يكتشفه، فلا يبقى أحد مستقل يختبر الإصلاح.',
          'تقارير بلا مسؤولين ولا مواعيد، فتتحول الملاحظات إلى قائمة لا يُحاسب عليها أحد.',
          'غياب المتابعة، فتعود الملاحظات نفسها في تقرير العام التالي والذي بعده.'
        ] },
        { quote: 'المراجعة الخارجية تخبرك هل كانت أرقام العام الماضي عادلة. والمراجعة الداخلية تخبرك هل ستكون أرقام العام القادم كذلك.' },
        { h2: 'متى تبدأ الشركة المراجعة الداخلية؟' },
        { p: 'المحفزات المعتادة: نمو سبق قدرة فريق المالية، أو نظام {lat}ERP{/lat} جديد يدخل التشغيل، أو فرع ثانٍ أو دولة ثانية، أو استعداد لمستثمرين أو لتسهيل بنكي، أو مالك لم يعد يرى كل دفعة بنفسه. كل واحد منها ينقل القرارات بعيدًا عن الأشخاص الذين اعتادوا فحصها بأعينهم. وحين تتولى {lat}MFT{/lat} [[services/internal-audit/|المراجعة الداخلية كخدمة خارجية]]، يكون أول ما نسلّمه تقييمًا للمخاطر وخطة سنة متفقًا عليها مع الملّاك، ويتبع كل تقرير هيكل الملاحظة الموضح أعلاه.' }
      ],
      faq: [
        { q: 'هل المراجعة الداخلية إلزامية للشركات الخاصة؟', a: 'غالبًا لا، وإن كانت المتطلبات تتوقف على الدولة والقطاع وهل الشركة مدرجة أو خاضعة لجهة رقابية، فتحقق مما ينطبق عليك. وأغلب الشركات الخاصة تتبنى المراجعة الداخلية طوعًا لأن الملّاك أو المقرضين أو المستثمرين يريدون تأكيدًا على الضوابط.' },
        { q: 'ما أنواع المراجعة الداخلية الرئيسية؟', a: 'يقسّم الممارسون المهام عادة إلى مراجعة مالية وتشغيلية ومراجعة التزام، مع تزايد معاملة مراجعة تقنية المعلومات والأمن السيبراني كمجال رابع. أما معايير {lat}IIA{/lat} نفسها فتميّز بين نوعين من الخدمات، التأكيد والمشورة، ويمكن تناول أي مجال من هذه بأي من الطريقتين.' },
        { q: 'هل يمكن إسناد المراجعة الداخلية إلى جهة خارجية؟', a: 'نعم. كثير من الشركات الصغيرة والمتوسطة تُسند المراجعة الداخلية كليًا أو جزئيًا إلى مكتب متخصص. ويبقى الاستقلال مرهونًا بخط التقرير: يرفع المزوّد تقاريره إلى المجلس أو الملّاك، وتظل الإدارة مسؤولة عن الضوابط.' },
        { q: 'ما ميثاق المراجعة الداخلية؟', a: 'وثيقة قصيرة يعتمدها المجلس، تحدد غرض الوظيفة وصلاحياتها وحقها في الوصول إلى السجلات والأشخاص وخط تقريرها. وفي المعايير العالمية للمراجعة الداخلية لعام {lat}2024{/lat} يندرج تفويض المجلس للوظيفة، ومنه الميثاق، تحت المبدأ السادس.' },
        { q: 'كم مرة ينبغي أن ترفع المراجعة الداخلية تقاريرها؟', a: 'أغلب البرامج تُصدر تقريرًا بعد كل مراجعة، وتقدّم للمجلس أو الملّاك ملخصًا دوريًا، ربع سنوي غالبًا، بالملاحظات وحالة الإجراءات المتفق عليها. وينبغي أن يتبع التكرار تقييم المخاطر لا تقويمًا ثابتًا.' }
      ],
      sources: [
        { label: 'معهد المراجعين الداخليين، {lat}"Global Internal Audit Standards"{/lat} ({lat}2024{/lat})', url: 'https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/' },
        { label: 'معهد المراجعين الداخليين، بيان صحفي بسريان المعايير العالمية للمراجعة الداخلية (يناير {lat}2025{/lat})', url: 'https://www.theiia.org/en/content/communications/press-releases/2025/january/the-iia-celebrates-the-effective-date-of-the-global-internal-audit-standards/' },
        { label: 'معهد المراجعين الداخليين، المتطلب الموضوعي للأمن السيبراني (صدر {lat}5{/lat} فبراير {lat}2025{/lat}، وسرى {lat}5{/lat} فبراير {lat}2026{/lat})', url: 'https://www.theiia.org/en/standards/2024-standards/topical-requirements/cybersecurity' },
        { label: 'معهد المراجعين الداخليين، {lat}"The IIA’s Three Lines Model"{/lat} ({lat}2020{/lat})', url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/' },
        { label: 'لجنة {lat}COSO{/lat}، {lat}"Internal Control: Integrated Framework"{/lat} ({lat}2013{/lat})', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'segregation-of-duties-odoo',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر مصفوفة أدوار وصلاحيات، مع صلاحيتين متعارضتين محاطتين باللون السماوي.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-17',
      updated: '2026-11-30',
      title: 'الفصل بين المهام في {lat}Odoo{/lat}: من لا ينبغي أن يحمل المفتاحين معًا',
      metaTitle: 'الفصل بين المهام في {lat}Odoo{/lat}: المصفوفة والضوابط',
      dek: 'المهام المتعارضة الموجودة في كل دورة مالية، وكيف تفصلها بصلاحيات {lat}Odoo{/lat} والاعتمادات وتواريخ الإقفال، وماذا تفعل حين يكون الفريق أصغر من أن يُقسَّم.',
      description: 'الفصل بين المهام في {lat}Odoo{/lat}: المهام المتعارضة، ومصفوفة الصلاحيات، ومجموعات المستخدمين والاعتمادات وتواريخ القفل، والضوابط التعويضية للفرق الصغيرة، وطريقة الاختبار.',
      keywords: [
        'الفصل بين المهام',
        'الفصل بين المهام في {lat}Odoo{/lat}',
        'مصفوفة الصلاحيات',
        'صلاحيات المستخدمين في أودو',
        'الضوابط التعويضية',
        'أمثلة على المهام المتعارضة'
      ],
      about: ['الفصل بين المهام', 'إطار {lat}COSO{/lat} للرقابة الداخلية', '{lat}Odoo{/lat}', 'صلاحيات الوصول', 'الضوابط التعويضية'],
      answer: 'الفصل بين المهام يعني ألا يتحكم شخص واحد في كل مراحل المعاملة: اعتمادها وتسجيلها وحيازة الأصل وتسوية النتيجة. ويُطبَّق في {lat}Odoo{/lat} بصلاحيات وصول تضع المهام المتعارضة في أيدٍ مختلفة، وخطوات اعتماد فوق مبالغ محددة، وتواريخ قفل للفترات المقفلة. وحين يكون الفريق صغيرًا، تعوّض عنه مراجعة مستقلة موثّقة.',
      takeaways: [
        'افصل بين أربع وظائف: الاعتماد، والتسجيل، وحيازة الأصول، والتسوية.',
        'ارسم المهام المتعارضة لكل دورة في مصفوفة أدوار قبل إنشاء المستخدمين في {lat}Odoo{/lat}، لا بعد التشغيل.',
        'صلاحيات {lat}Odoo{/lat} تراكمية، فافحص مجموع صلاحيات كل مستخدم لا كل مجموعة منفردة.',
        'الاعتمادات وتواريخ القفل تضيف رقابة حيث يتعذر تقسيم الأدوار.',
        'الفرق الصغيرة تعوّض بمراجعة شخص من خارج المعاملة، موثّقة كل شهر.'
      ],
      body: [
        { p: 'في مراجعاتنا، نادرًا ما تكون نقاط الضعف الرقابية الأخطر معقدة. فهي ترجع غالبًا إلى شخص واحد يستطيع أن يفعل شيئين كان ينبغي أن يقوم بهما شخصان: أن يضيف موردًا ويصرف له، أو أن يستلم النقدية ويسجل التحصيل. والفصل بين المهام في {lat}Odoo{/lat} هو الحل العملي، وهو أيضًا من أسهل الضوابط إلغاءً بتغيير واحد في إعدادات المستخدم أثناء إجازة زميل.' },
        { h2: 'ما هو الفصل بين المهام؟' },
        { p: 'الفصل بين المهام مبدأ رقابي يقضي بألا يتحكم شخص واحد في كل مراحل المعاملة، بحيث يمر أي خطأ أو تحريف متعمد على يد ثانية قبل أن يصل إلى الدفاتر أو البنك. وتقسم أطر الرقابة المعاملة إلى أربع وظائف: اعتمادها، وتسجيلها، وحيازة الأصل المرتبط بها، وتسوية السجلات مع الواقع.' },
        { p: 'ويضعه إطار {lat}COSO{/lat} للرقابة الداخلية ({lat}2013{/lat}) ضمن مكوّن الأنشطة الرقابية: فالمبدأ العاشر، الخاص باختيار الأنشطة الرقابية وتطويرها، يذكر الفصل بين المهام ضمن نقاط التركيز، ويتوقع ضوابط بديلة حين يتعذر الفصل عمليًا. وحين يجمع شخص واحد وظيفتين من الأربع، يستطيع أن يُحدث الخطأ وأن يخفيه معًا. والهدف ليس الشك في أحد، بل تصميم لا يُطلب فيه من أي شخص أن يكون الضابط الوحيد.' },
        { h2: 'ما المهام المتعارضة في الإدارة المالية؟' },
        { p: 'تتعارض المهام حين يسمح الجمع بينها لشخص واحد بأن يبدأ المعاملة ويخفيها. وهذه هي الأزواج التي نختبرها أولًا في كل مراجعة على {lat}Odoo{/lat}.' },
        { table: {
          caption: 'مهام متعارضة شائعة في الدورات المالية، والخطر حين يجمعها شخص واحد',
          head: ['الدورة', 'المهمة الأولى', 'المهمة الثانية', 'الخطر عند الجمع بينهما'],
          rows: [
            ['الموردون والمدفوعات', 'إنشاء مورد أو تعديله، ومنه البيانات البنكية', 'اعتماد مدفوعات الموردين أو إصدارها', 'صرف لمورد وهمي أو لحساب بنكي محوّل'],
            ['المشتريات', 'إصدار أمر الشراء', 'تأكيد الاستلام أو اعتماد فاتورة الأمر نفسه', 'الدفع مقابل بضاعة لم تُطلب كما يجب أو لم تصل'],
            ['المبيعات والائتمان', 'إنشاء العملاء وتحديد حدود الائتمان', 'اعتماد البيع الآجل أو إصدار إشعارات دائنة', 'مبيعات غير قابلة للتحصيل أو إشعارات تخفي تحصيلات مختلسة'],
            ['النقدية', 'استلام مدفوعات العملاء', 'ترحيل التحصيل أو إعداد التسوية البنكية', 'تحويل التحصيلات وتغطية الفرق في التسوية'],
            ['الأستاذ العام', 'ترحيل قيود يومية يدوية', 'اعتماد القيود أو تغيير تواريخ القفل', 'تسويات غير مراجعة، حتى على فترات مقفلة'],
            ['النظام', 'إدارة المستخدمين والصلاحيات', 'تنفيذ معاملات مالية', 'منح النفس أي صلاحية ثم استخدامها'],
            ['المخزون', 'تعديل الكميات', 'جرد المخزون نفسه أو تقييمه', 'شطب فاقد دون دليل مستقل']
          ]
        } },
        { h2: 'كيف تطبّق الفصل بين المهام في {lat}Odoo{/lat}؟' },
        { p: 'تطبّق الفصل بين المهام في {lat}Odoo{/lat} بتصميم مصفوفة أدوار انطلاقًا من الدورة، ثم ترجمتها إلى صلاحيات لكل تطبيق، ثم إضافة اعتمادات وتواريخ قفل حيث يتعذر تقسيم الأدوار. وهذا هو التسلسل الذي نتبعه في كل تطبيق.' },
        { ol: [
          'ارسم الدورة لا النظام: من يفعل ماذا في المشتريات والمبيعات والخزينة والمخزون والإقفال، وحدد الأزواج المتعارضة من الجدول السابق.',
          'ابنِ مصفوفة الأدوار: صف لكل دور (محاسب الموردين، أمين الخزينة، رئيس الحسابات)، وعمود لكل إجراء حساس، وعلامة حيث يُسمح للدور بالتصرف. واجعل مسؤول المالية يوقّعها.',
          'ترجم المصفوفة إلى صلاحيات {lat}Odoo{/lat}. لكل تطبيق مستوياته: في المحاسبة تبدأ من صلاحية الفوترة فقط وتصل إلى المحاسبة الكاملة ومدير النظام، وللمشتريات والمبيعات والمخزون مستويات مستخدم ومدير. امنح كل شخص أدنى مستوى يكفي لعمله.',
          'أضف خطوات اعتماد حيث يجب أن يفحص دور دورًا آخر، مثل اعتماد أوامر الشراء فوق مبلغ تحدده في إعدادات المشتريات. وتتوقف خصائص الاعتماد المتاحة على الإصدار والنسخة، فتأكد منها قبل أن تبني التصميم عليها.',
          'احمِ الفترات المقفلة بتواريخ القفل. تاريخ «قفل الكل» في {lat}Odoo{/lat} يمنع تعديل القيود المرحّلة في تاريخه أو قبله، ويمنع ترحيل قيود جديدة بتاريخ سابق؛ وقيّد من يستطيع تحديده أو منح استثناءات منه.',
          'افصل الإدارة الفنية: لا يحمل صلاحية مدير النظام أي شخص ينفذ معاملات، ويُستخدم حساب إدارة منفصل للإعدادات فقط مع تبرير كل استخدام.',
          'راجع المستخدمين وصلاحياتهم ربع سنويًا على الأقل، وكلما تغيّر دور أحدهم أو غطّى عن زميل.'
        ] },
        { h3: 'لماذا تهم الصلاحيات التراكمية؟' },
        { p: 'تنص الوثائق الفنية لـ{lat}Odoo{/lat} صراحة على أن الصلاحيات تراكمية: صلاحية المستخدم هي مجموع ما تمنحه كل المجموعات التي ينتمي إليها. هذا مريح لمدير النظام وخطِر على الفصل بين المهام. فالمستخدم العضو في مجموعة المشتريات ومجموعة المحاسبة قد يستطيع، بالجمع بينهما، ما لا تسمح به أي منهما وحدها. لذلك اختبر مجموع صلاحيات كل مستخدم باسمه مقابل المصفوفة، لا كل مجموعة منفردة. ويضيف {lat}Odoo 19{/lat} أدوارًا (مدير، ومستخدم، وبوابة، وعام) فوق المجموعات، ما يبسّط الإعداد لكنه لا يُغني عن فحص التركيبات.' },
        { h3: 'ماذا تضيف تواريخ القفل؟' },
        { p: 'تحوّل تواريخ القفل الشهر المقفل إلى دليل لا يتحرك. وتصف وثائق {lat}Odoo{/lat} أيضًا استثناءات مؤقتة من تاريخ القفل تُمنح مع سبب وتُسجَّل في سجل محادثة الشركة، وتاريخ قفل نهائي لا يمكن تغييره أو تجاوزه أيًا كانت الصلاحيات. راجع ذلك السجل ضمن الإقفال: كل استثناء يجب أن يقابله طلب معتمد.' },
        { h2: 'ماذا لو كان الفريق أصغر من أن تُقسَّم المهام؟' },
        { p: 'حين يكون الفريق أصغر من أن تُقسَّم المهام، تُستخدم الضوابط التعويضية: فحوص يقوم بها شخص من خارج المعاملة، غالبًا المالك أو المدير العام، تكشف ما كان الفصل سيمنعه. فريق مالي من شخصين لا يستطيع فصل سبعة أزواج، لكنه يستطيع أن يضمن ألا يمر شيء مهم دون أن يراه أحد.' },
        { table: {
          caption: 'ضوابط تعويضية للفرق المالية الصغيرة، والدليل الذي يجب أن يتركه كل منها',
          head: ['التعارض الذي يتعذر فصله', 'الضابط التعويضي', 'الدليل الواجب حفظه'],
          rows: [
            ['تعديل الموردين والمدفوعات', 'يعتمد المالك كل مورد جديد وكل تعديل بنكي من تقرير التعديلات', 'تقرير تعديلات موقّع أو معتمد شهريًا'],
            ['التحصيل والتسوية البنكية', 'تصل كشوف البنك إلى المالك مباشرة ويراجع التسوية', 'تسوية موقّعة ومؤرخة من المالك'],
            ['ترحيل القيود واعتمادها', 'قائمة شهرية بالقيود اليدوية والإشعارات الدائنة وتسويات المخزون يراجعها من لم يرحّلها', 'قائمة عليها اسم المراجع وتاريخ المراجعة'],
            ['إصدار المدفوعات', 'معتمد ثانٍ للمدفوعات فوق مبلغ محدد، ولو من خارج المالية', 'أثر الاعتماد في بوابة البنك أو في {lat}Odoo{/lat}']
          ]
        } },
        { p: 'الضابط التعويضي غير الموثّق لم يحدث، في نظر أي مراجع. يجب أن تترك المراجعة أثرًا: توقيعًا، أو اعتمادًا في النظام، أو تقريرًا عليه ملاحظات يُحفظ في ملف إقفال الشهر.' },
        { h2: 'كيف تختبر الفصل بين المهام في {lat}Odoo{/lat}؟' },
        { p: 'تختبر الفصل بين المهام بمقارنة ما يستطيع المستخدمون فعله، وما فعلوه فعلًا، بالمصفوفة المعتمدة. و[[blog/what-is-internal-audit/|مراجعة داخلية]] للصلاحيات تكون قصيرة حين يكون التصميم سليمًا.' },
        { ol: [
          'صدّر كل المستخدمين النشطين بمجموعاتهم، أو بأدوارهم ومجموعاتهم في الإصدارات الأحدث، وقارن مجموع الصلاحيات بالمصفوفة الموقّعة.',
          'استخرج من يحملون صلاحية مدير النظام، وتأكد أن لكل منهم مبررًا وأنه لا ينفذ معاملات.',
          'اختر تعديلات بيانات الموردين خلال الفترة وتحقق ممن أجرى كل تعديل ومن اعتمده.',
          'ابحث عمن أنشأ أمر شراء واعتمده بنفسه، أو رحّل قيدًا واعتمده بنفسه.',
          'راجع تغييرات تواريخ القفل واستثناءاتها خلال الفترة مقابل الطلبات المعتمدة.',
          'تأكد أن المغادرين وتغييرات الأدوار انعكست في {lat}Odoo{/lat} خلال المدة المتفق عليها.'
        ] },
        { h2: 'ما الأخطاء الشائعة؟' },
        { ul: [
          'نسخ ملف مدير النظام للمستخدمين الجدد عند التشغيل «حتى لا يتعطل أحد»، ثم عدم سحبه أبدًا.',
          'تصميم المصفوفة بعد تشغيل النظام، حين يبدو كل قيد عائقًا جديدًا.',
          'منح صلاحيات مؤقتة لتغطية الإجازات دون تاريخ انتهاء.',
          'تجاهل مستخدمي التكامل و{lat}API{/lat}، والآن وكلاء الذكاء الاصطناعي، وهم يرحّلون معاملات أيضًا؛ ويتناول ذلك مقالنا عن [[blog/ai-segregation-of-duties-internal-controls/|الفصل بين المهام حين يكون وكلاء الذكاء الاصطناعي مستخدمين]].',
          'اعتبار الاعتماد فصلًا للمهام بينما المعتمِد هو نفسه من أعدّ المعاملة.'
        ] },
        { quote: 'الفصل بين المهام لا يعني أن نثق بالناس أقل، بل ألا نطلب من أحد أن يكون الضابط الوحيد.' },
        { p: 'تختبر المراجعة الداخلية الفصل بين المهام خلال السنة، ويقرر المراجع الخارجي في نهايتها مدى اعتماده عليه؛ ويوضح مقال [[blog/internal-audit-vs-external-audit/|الفرق بين المراجعة الداخلية والمراجعة الخارجية]] من يفحص ماذا.' },
        { h2: 'كيف يرتبط الفصل بين المهام بالضوابط الأخرى؟' },
        { p: 'الفصل هو ما يجعل الضوابط الأخرى ذات معنى. فلا تعني [[blog/three-way-match-purchase-controls/|المطابقة الثلاثية]] الكثير إذا كان المستخدم نفسه يُصدر الأمر ويؤكد الاستلام، ولا تثبت [[blog/bank-reconciliation-controls/|التسوية البنكية]] الكثير إذا أعدّها من يصرف. وإن كنت تستخدم قواعد الاعتماد في الإصدارات الحديثة، فدليلنا عن [[blog/odoo-20-purchase-approvals-automation/|اعتمادات المشتريات والأتمتة في {lat}Odoo 20{/lat}]] يوضح موقعها.' },
        { p: 'وهذا جزء من طريقة {lat}MFT{/lat} في [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]]: يوقّع مسؤول المالية مصفوفة الصلاحيات قبل إنشاء المستخدمين، فيبدأ النظام والفصل مبني فيه بدل أن يُضاف بعد أول مراجعة.' }
      ],
      faq: [
        { q: 'ما مثال الفصل بين المهام؟', a: 'المثال الشائع ألا يكون من ينشئ المورد أو يعدّل بياناته البنكية هو نفسه من يعتمد المدفوعات لذلك المورد أو يُصدرها. ومثال آخر ألا يُعدّ التسوية البنكية من يستلم نقدية العملاء.' },
        { q: 'هل يستطيع {lat}Odoo{/lat} تطبيق الفصل بين المهام؟', a: 'نعم، أساسًا عبر صلاحيات الوصول لكل تطبيق، وخطوات الاعتماد مثل اعتماد أوامر الشراء فوق مبلغ محدد، وتواريخ القفل للفترات المقفلة. وتختلف المجموعات وخصائص الاعتماد بحسب الإصدار والنسخة، فطابق التصميم مع نظامك واختبر مجموع صلاحيات كل مستخدم.' },
        { q: 'ما الضوابط التعويضية؟', a: 'هي فحوص يقوم بها شخص مستقل عن المعاملة، كأن يراجع المالك التسويات البنكية أو تعديلات الموردين، فتكشف ما كان الفصل بين المهام سيمنعه. ويتوقع إطار {lat}COSO{/lat} ضوابط بديلة حين يتعذر الفصل، ولا تُحتسب إلا إذا وُثّقت.' },
        { q: 'كم مرة يجب مراجعة صلاحيات المستخدمين؟', a: 'ربع سنويًا على الأقل، وكلما انضم شخص أو غادر أو تغيّر دوره أو غطّى عن زميل. وتقارن المراجعة الصلاحيات الفعلية لكل مستخدم بالمصفوفة المعتمدة، ويوقّعها شخص لا يدير النظام.' },
        { q: 'ما مصفوفة الفصل بين المهام؟', a: 'جدول يضع الأدوار مقابل الإجراءات الحساسة، مثل إنشاء الموردين واعتماد الفواتير وإصدار المدفوعات، ويحدد الدور المسموح له بكل إجراء. وتُعلَّم التركيبات المتعارضة حتى لا تُمنح لشخص واحد دون ضابط تعويضي.' }
      ],
      sources: [
        { label: 'لجنة {lat}COSO{/lat}، {lat}"Internal Control: Integrated Framework"{/lat} ({lat}2013{/lat})', url: 'https://www.coso.org/guidance-on-ic' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، صلاحيات الوصول {lat}"Access rights"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/general/users/access_rights.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، المرجع الفني {lat}"Security in Odoo"{/lat}', url: 'https://www.odoo.com/documentation/19.0/developer/reference/backend/security.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، إقفال نهاية السنة وتواريخ القفل {lat}"Year-end closing"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' }
      ]
    },
    {
      slug: 'three-way-match-purchase-controls',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر أمر شراء وإذن استلام وفاتورة مورد تلتقي عند مطابقة واحدة باللون السماوي.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-18',
      updated: '2026-11-30',
      title: 'المطابقة الثلاثية: ضابط المشتريات الذي يمنعك من الدفع مقابل ما لم يصل',
      metaTitle: 'المطابقة الثلاثية: كيف تعمل وكيف تضبطها في {lat}Odoo{/lat}',
      dek: 'أمر الشراء وإذن الاستلام وفاتورة المورد يجب أن تتفق قبل خروج المال. كيف تعمل المطابقة، وأين توضع حدود التسامح، وكيف يعلّم {lat}Odoo{/lat} الاستثناءات، وكيف تختبر أن أحدًا لا يلتف عليها.',
      description: 'ما المطابقة الثلاثية بين أمر الشراء وإذن الاستلام وفاتورة المورد، وكيف تحدد حدود التسامح، وكيف تعمل سياسة الفوترة والمطابقة الثلاثية في {lat}Odoo{/lat}، وكيف تختبرها.',
      keywords: [
        'المطابقة الثلاثية',
        'المطابقة الثلاثية في المشتريات',
        'الفرق بين المطابقة الثنائية والثلاثية',
        'المطابقة الثلاثية في أودو',
        'مطابقة أمر الشراء والاستلام والفاتورة',
        'ضوابط دورة المشتريات والموردين'
      ],
      about: ['المطابقة الثلاثية', 'الموردون والذمم الدائنة', 'تطبيق المشتريات في {lat}Odoo{/lat}', 'إطار {lat}COSO{/lat} للرقابة الداخلية', 'الرقابة الداخلية'],
      answer: 'المطابقة الثلاثية تقارن أمر الشراء وإذن الاستلام وفاتورة المورد قبل اعتماد الدفع. يجب أن تتفق الكميات والأسعار في الفاتورة مع ما طُلب وما استُلم فعلًا، في حدود تسامح مكتوبة. وتُحجز الفروق للمراجعة بدل أن تُدفع، فلا تدفع الشركة إلا مقابل بضاعة وخدمات طلبتها واستلمتها.',
      takeaways: [
        'طابق ثلاثة مستندات: ما طُلب، وما استُلم، وما فُوتر.',
        'حدود التسامح مكتوبة وصغيرة ومنفصلة للكمية والسعر، وتعتمدها جهة من خارج المشتريات.',
        'في {lat}Odoo{/lat} تربط الفوترة على الكميات المستلمة مع خيار المطابقة الثلاثية كل فاتورة بإذن استلام مؤكد.',
        '{lat}Odoo{/lat} يعلّم الفاتورة المعدّلة كاستثناء لكنه لا يمنعها، فيجب أن تحترم دورة السداد هذه العلامة.',
        'التسليم الجزئي والمرتجعات وتغيّر الأسعار هي الاختبار الحقيقي للضابط.'
      ],
      body: [
        { p: 'اسأل أي فريق مالي كيف يعرف أن فاتورة المورد صحيحة، وستكون الإجابة المعتادة أن المشتريات أكدتها. هذه مطابقة ثنائية في أحسن الأحوال: الفاتورة تتفق مع ما يتذكر أحدهم أنه طلبه. أما المطابقة الثلاثية فتضيف القطعة الأهم، وهي دليل على أن البضاعة أو الخدمة وصلت فعلًا، وتفعل ذلك قبل الدفع لا بعده.' },
        { h2: 'ما هي المطابقة الثلاثية؟' },
        { p: 'المطابقة الثلاثية ضابط رقابي في دورة الموردين، يقارن فاتورة المورد بندًا بندًا بأمر الشراء وإذن الاستلام، ولا يُفرج عن الفاتورة للدفع إلا إذا اتفقت المستندات الثلاثة في حدود التسامح المعتمدة. والمستندات الثلاثة هي:' },
        { ul: [
          'أمر الشراء: ما اعتمدته الشركة، وبأي سعر، ومن أي مورد.',
          'إذن الاستلام: ما يؤكد المستودع أو الطالب أنه استُلم فعليًا، وبأي كمية.',
          'فاتورة المورد: ما يطلب المورد أن يُدفع له مقابله.'
        ] },
        { p: 'إذا اتفقت الفاتورة مع الأمر في السعر ومع الاستلام في الكمية، تمضي. وإن لم تتفق، يُحجز الفرق ويُفحص. وبلغة إطار {lat}COSO{/lat} فهو نشاط رقابي على مستوى المعاملة: يمنع الخطأ أو الدفع غير السليم بدل أن يكتشفه لاحقًا.' },
        { h2: 'ما الفرق بين المطابقة الثنائية والثلاثية والرباعية؟' },
        { p: 'الفرق هو حجم الدليل المطلوب قبل الدفع: الأمر وحده، أو الأمر مع الاستلام، أو الأمر والاستلام مع فحص أو قبول.' },
        { table: {
          caption: 'مقارنة بين المطابقة الثنائية والثلاثية والرباعية',
          head: ['المطابقة', 'المستندات المقارنة', 'الاستخدام المعتاد', 'ما لا تثبته'],
          rows: [
            ['ثنائية', 'أمر الشراء وفاتورة المورد', 'الخدمات والمشتريات منخفضة الخطر بلا استلام مادي', 'أن شيئًا قد سُلّم'],
            ['ثلاثية', 'الأمر وإذن الاستلام والفاتورة', 'البضاعة المخزنية وأغلب المشتريات المادية', 'أن البضاعة مطابقة للجودة المطلوبة'],
            ['رباعية', 'الأمر والاستلام والفحص أو القبول والفاتورة', 'بضاعة تهم فيها الجودة أو المواصفات، مثل المواد الخام', 'القليل، مقابل معالجة أبطأ']
          ]
        } },
        { p: 'وفي الخدمات يقوم تأكيد الطالب، المسجّل على أمر الشراء، مقام إذن الاستلام. ومن دونه تصبح المطابقة الثنائية للخدمات ثقة من طرف واحد.' },
        { h2: 'كيف تعمل المطابقة الثلاثية خطوة بخطوة؟' },
        { ol: [
          'تُصدر المشتريات أمرًا في حدود الموازنة وصلاحيات الاعتماد.',
          'يسجّل المستودع أو الطالب ما استُلم فعلًا مقابل بنود الأمر، دون تعديل الأسعار.',
          'يُدخل قسم الموردين الفاتورة من أمر الشراء، فيرتبط كل بند في الفاتورة ببند في الأمر.',
          'يقارن النظام الكميات المفوترة بالمستلمة، والأسعار المفوترة بأسعار الأمر.',
          'تمضي البنود الواقعة في حدود التسامح، وتُحجز الفروق مع سببها.',
          'يحسم كل فرق شخص ذو صلاحية: يصحح المورد فاتورته، أو يُعدَّل الأمر ويُعتمد، أو تُرفض الزيادة.',
          'لا تدخل دورة السداد إلا الفواتير المعلَّمة كجاهزة للدفع.'
        ] },
        { h2: 'ما حدود التسامح المعقولة في المطابقة الثلاثية؟' },
        { p: 'حد التسامح المعقول هو أصغر فرق تستطيع الشركة قبوله دون فحص، تحدده المالية كتابةً وتراجع أنماطه. فالاتفاق التام في كل بند نادرًا ما يكون عمليًا، لأن التقريب والشحن وفروق العملة الصغيرة كلها تُحدث ضجيجًا. ولا يوجد رقم معياري. يجب أن يعكس قيمة المشتريات المعتادة والأهمية النسبية للشركة، وأن يكون:' },
        { ul: [
          'مكتوبًا في سياسة المشتريات، منفصلًا للكمية وللسعر.',
          'صغيرًا بما يكفي حتى لا تتراكم الفروق المتكررة إلى مبلغ جوهري خلال السنة.',
          'معتمدًا من المالية، لا من فريق المشتريات الذي يُطبَّق على فواتيره.',
          'مراجَعًا شهريًا: قائمة الفواتير المقبولة في حدود التسامح تكشف هل يستنفد مورد بعينه الحد كاملًا في كل مرة.'
        ] },
        { h2: 'كيف تضبط المطابقة الثلاثية في {lat}Odoo{/lat}؟' },
        { p: 'تضبط المطابقة الثلاثية في {lat}Odoo{/lat} بالفوترة على الكميات المستلمة وتفعيل خيار المطابقة الثلاثية، ثم جعل دورة السداد تحترم النتيجة. ويربط {lat}Odoo{/lat} المستندات الثلاثة أصلًا: الفاتورة المنشأة من أمر الشراء تحتفظ بمرجع لكل بند في الأمر.' },
        { ul: [
          'سياسة التحكم في الفواتير: مع الكميات المطلوبة يمكن إصدار الفاتورة بمجرد تأكيد الأمر؛ ومع الكميات المستلمة لا يُفوتر إلا ما تأكد استلامه، ويُظهر {lat}Odoo{/lat} رسالة خطأ إن لم يُستلم شيء. توثّق نسخة {lat}Odoo 17{/lat} ذلك كإعداد في المشتريات، بينما تضع وثائق {lat}Odoo 19{/lat} السياسة في تبويب المشتريات لكل منتج. وللبضاعة المخزنية نستخدم الكميات المستلمة.',
          'المطابقة الثلاثية: تُفعَّل من إعدادات المشتريات، ولا تعمل إلا مع سياسة الكميات المستلمة. وعندها تحمل كل فاتورة حالة «يجب الدفع» ({lat}Should Be Paid{/lat}) بقيم نعم أو لا أو استثناء.',
          'الاستثناءات: إذا عدّل أحدهم مسودة فاتورة بزيادة كمية أو تغيير سعر أو إضافة منتج، تصبح الحالة «استثناء». ويعلّم {lat}Odoo{/lat} الفرق لكنه لا يمنع التعديل، لأنه قد يكون له سبب مشروع.',
          'حدود تسامح السعر: لا يوجد إعداد قياسي لها، فحين يحتاجها العميل نطبّق القاعدة عبر مسار الاعتماد أو تخصيص صغير موثّق، ونختبره على إصدار العميل.'
        ] },
        { p: 'والنتيجة العملية للنقطة الثالثة هي ما تغفله الفرق. فلأن {lat}Odoo{/lat} لا يمنع الاستثناء، لا يعمل الضابط إلا إذا استبعدت دورة السداد كل فاتورة حالتها غير «نعم»، وراجع شخص قائمة الاستثناءات قبل كل دورة. اكتب هذه القاعدة في إجراءات الموردين.' },
        { h2: 'ماذا يحدث في التسليم الجزئي والمرتجعات وتغيّر الأسعار؟' },
        { table: {
          caption: 'حالات المطابقة الثلاثية: ما يفعله {lat}Odoo{/lat} وما يتطلبه الضابط',
          head: ['الحالة', 'ما يحدث في {lat}Odoo{/lat} (سياسة الكميات المستلمة)', 'الإجراء الرقابي'],
          rows: [
            ['تسليم جزئي', 'لا يُفوتر إلا المستلم، ويبقى الرصيد مفتوحًا على الأمر', 'أغلق الرصيد المفتوح أو تابعه؛ ولا تُفوتر قبل الاستلام أبدًا'],
            ['مرتجع للمورد', 'تنخفض الكمية المستلمة، وتحتاج البضاعة المفوترة إلى إشعار دائن من المورد', 'أبقِ المرتجع مفتوحًا حتى يُطابَق الإشعار الدائن'],
            ['زيادة في التسليم', 'الكمية المستلمة تتجاوز الأمر', 'اعتمادها كتعديل للأمر أو إرجاعها قبل الفوترة'],
            ['سعر أعلى من الأمر', 'ينتقل بند الفاتورة المعدّل إلى «استثناء»', 'يصحح المورد فاتورته، أو يعتمد صاحب الصلاحية تعديل الأمر'],
            ['خدمة بلا استلام', 'لا يوجد إذن استلام مخزني', 'يؤكد الطالب التسليم على الأمر قبل الفوترة']
          ]
        } },
        { h3: 'لماذا تصل المطابقة إلى الميزانية؟' },
        { p: 'حين يُقيَّم المخزون آليًا، يقيّم إذن الاستلام البضاعة بسعر الأمر، والفاتورة بسعر مختلف تُحدث فرقًا يُعالج وفق طريقة التكلفة. وترك هذه الفروق دون مراجعة هو الطريق الذي ينحرف به تقييم المخزون عما دُفع فعلًا؛ ويشرح دليلنا عن [[blog/odoo-inventory-valuation-fifo-avco/|تقييم المخزون بطريقتي {lat}FIFO{/lat} و{lat}AVCO{/lat} في {lat}Odoo{/lat}]] الآلية.' },
        { h2: 'كيف تختبر ضابط المطابقة الثلاثية؟' },
        { p: 'تختبر المطابقة الثلاثية بتتبع الفواتير المدفوعة إلى أوامر معتمدة وأذون استلام مؤكدة، وبالبحث عن طرق الالتفاف. وفي مراجعة داخلية من {lat}MFT{/lat} تكون الاختبارات:' },
        { ol: [
          'تتبّع عينة مختارة حسب الخطر من الفواتير المدفوعة إلى أمر معتمد وإذن استلام مؤكد، أو اختبر مجتمع المدفوعات كاملًا حين تسمح البيانات، كما في [[blog/full-population-testing-ai-vs-sampling/|الانتقال من العينة إلى اختبار المجتمع الكامل]].',
          'استخرج الفواتير المسجلة بلا أمر شراء، وطابق كلًا منها مع الاستثناءات التي تسمح بها السياسة.',
          'ابحث عن أوامر أُنشئت في تاريخ الفاتورة أو بعده: الأمر الذي يُصنع ليناسب فاتورة ليس ضابطًا.',
          'ابحث عن أذون استلام أكّدها من اعتمد الأمر نفسه، وهو تعارض في [[blog/segregation-of-duties-odoo/|الفصل بين المهام]].',
          'استخرج الفواتير التي دُفعت وحالتها «لا» أو «استثناء»، ومن أفرج عنها.',
          'راجع الفروق المقبولة في حدود التسامح حسب المورد، بحثًا عن مورد يستنفد الحد كاملًا كل مرة.'
        ] },
        { h2: 'ما الأخطاء الشائعة؟' },
        { ul: [
          'ضبط سياسة الفوترة على الكميات المطلوبة للبضاعة المخزنية «لتسريع العمل»، وهذا يُخرج الاستلام من الضابط.',
          'ترك المستودع يؤكد الاستلام بكامل الكمية المطلوبة افتراضيًا دون عدّ.',
          'معاملة علامة «استثناء» كمعلومة لا كحجز على الدفع.',
          'إصدار أوامر الشراء بعد وصول الفاتورة، فتتحول المطابقة إلى أوراق.',
          'ترك قائمة «مستلم غير مفوتر» و«مفوتر غير مستلم» في نهاية الشهر دون مراجعة؛ ومكانها [[blog/month-end-close-checklist-odoo/|قائمة الإقفال الشهري]].'
        ] },
        { quote: 'الفاتورة بلا إذن استلام طلبُ دفع. والفاتورة معه دليل.' },
        { p: 'ضوابط المشتريات من أول ما تختبره المراجعة الداخلية. ولمعرفة ما تضيفه هذه الوظيفة فوق المراجعة الخارجية راجع [[blog/why-internal-audit-matters/|أهمية المراجعة الداخلية]].' },
        { h2: 'من أين تبدأ؟' },
        { p: 'ابدأ بالبضاعة المخزنية وكبار الموردين: اضبط الكميات المستلمة، وفعّل المطابقة الثلاثية، وأضف قاعدة دورة السداد. ثم وسّعها إلى الخدمات بتأكيد الطالب. وإن كنت على إصدار حديث، فقواعد الاعتماد تستطيع أن تحمل حد تسامح السعر، كما في [[blog/odoo-20-purchase-approvals-automation/|اعتمادات المشتريات والأتمتة في {lat}Odoo 20{/lat}]]. وحين تتولى {lat}MFT{/lat} [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]]، تُضبط سياسة الفوترة وخيار المطابقة وإجراء دورة السداد وتُختبر مع الفريق المالي قبل أول دورة سداد.' }
      ],
      faq: [
        { q: 'ما الفرق بين المطابقة الثنائية والمطابقة الثلاثية؟', a: 'المطابقة الثنائية تقارن أمر الشراء بفاتورة المورد. والمطابقة الثلاثية تضيف إذن الاستلام، فتتأكد الشركة أن ما فُوتر قد استُلم فعلًا قبل أن تدفع.' },
        { q: 'هل يدعم {lat}Odoo{/lat} المطابقة الثلاثية؟', a: 'نعم. مع سياسة الفوترة على الكميات المستلمة وتفعيل خيار المطابقة الثلاثية في إعدادات المشتريات، تحصل كل فاتورة على حالة «يجب الدفع». ويعلّم {lat}Odoo{/lat} الفواتير المعدّلة كاستثناء لكنه لا يمنعها، فيجب أن يحترم إجراء السداد هذه الحالة.' },
        { q: 'ما حد التسامح المناسب في المطابقة الثلاثية؟', a: 'لا يوجد رقم معياري. يجب أن يكون الحد صغيرًا، ومكتوبًا في سياسة المشتريات منفصلًا للكمية والسعر، ومعتمدًا من المالية، ومراجَعًا حتى لا تتراكم الفروق المتكررة إلى مبلغ جوهري.' },
        { q: 'من يحسم استثناءات المطابقة الثلاثية؟', a: 'شخص له صلاحية على الشراء ولم يُعدّ الفاتورة، غالبًا صاحب الموازنة أو مدير المشتريات للسعر والكمية، مع اعتماد المالية لأي شطب. ويُسجَّل الحسم وسببه على الفاتورة أو الأمر.' },
        { q: 'هل تحتاج الخدمات إلى مطابقة ثلاثية؟', a: 'لا يوجد للخدمات إذن استلام، فتستخدم أغلب الشركات مطابقة ثنائية مع تأكيد تسليم من الطالب يُسجَّل على الأمر. هذا التأكيد يقوم بدور الاستلام، ويجب أن يأتي من شخص غير من يُدخل الفاتورة.' }
      ],
      sources: [
        { label: 'وثائق {lat}Odoo 17.0{/lat}، سياسات التحكم في الفواتير {lat}"Bill control policies"{/lat}', url: 'https://www.odoo.com/documentation/17.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، سياسات التحكم {lat}"Control policies"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/control_bills.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، إدارة فواتير الموردين {lat}"Manage vendor bills"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/inventory_and_mrp/purchase/manage_deals/manage.html' },
        { label: 'لجنة {lat}COSO{/lat}، {lat}"Internal Control: Integrated Framework"{/lat} ({lat}2013{/lat})', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'bank-reconciliation-controls',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر بنود كشف الحساب البنكي مطابقة لبنود الدفتر، مع بند واحد غير مطابق بإطار سماوي.' },
      topic: 'odoo',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-09-19',
      updated: '2026-11-30',
      title: 'التسوية البنكية ضابط رقابي، لا عبء روتيني: كيف تُعدّها بشكل صحيح',
      metaTitle: 'التسوية البنكية كضابط رقابي: الخطوات والمراجعة و{lat}Odoo{/lat}',
      dek: 'حين تُعدّ كثيرًا ويراجعها شخص آخر، تكون التسوية البنكية أرخص وسيلة لاكتشاف الأخطاء والاحتيال في الشركة. وحين يُعدّها متأخرًا من يصرف المدفوعات، تصبح مجرد زينة.',
      description: 'التسوية البنكية كضابط رقابي: خطوات إعداد مذكرة التسوية، وكم مرة تُعدّ، وبنود التسوية، والفروق غير المفسرة، ونماذج التسوية في {lat}Odoo{/lat}، ومن يراجعها.',
      keywords: [
        'التسوية البنكية',
        'مذكرة التسوية البنكية',
        'خطوات إعداد التسوية البنكية',
        'بنود التسوية البنكية',
        'التسوية البنكية في أودو',
        'من يراجع التسوية البنكية'
      ],
      about: ['التسوية البنكية', 'الرقابة الداخلية', 'المحاسبة في {lat}Odoo{/lat}', 'نماذج التسوية', 'إطار {lat}COSO{/lat} للرقابة الداخلية'],
      answer: 'التسوية البنكية ضابط رقابي لأنها تثبت، بدليل من طرف ثالث، أن كل حركة في كشف البنك مسجلة في الدفاتر وأن كل دفعة مسجلة مرّت فعلًا عبر البنك. ولكي تعمل كضابط، تُعدّ شهريًا على الأقل، وتُفسَّر بنود التسوية وتُحسب أعمارها، ولا يُرحَّل فرق غير مفسر، ويراجعها شخص لا يصرف مدفوعات.',
      takeaways: [
        'سوِّ كل حساب شهريًا على الأقل، والحسابات التشغيلية النشطة أسبوعيًا أو يوميًا.',
        'كل بند تسوية يحتاج تفسيرًا ومسؤولًا وعمرًا.',
        'الفرق غير المفسر ملاحظة رقابية، لا رقم موازنة.',
        'في {lat}Odoo{/lat}، الرصيد المتبقي في الحساب الوسيط للبنك يعني أن بنود الكشف لم تُسوَّ بعد.',
        'يجب ألا يكون المراجع هو من يُنشئ المدفوعات أو يُصدرها.'
      ],
      body: [
        { p: 'في كثير من الشركات تكون التسوية البنكية آخر مهام الإقفال، يُعدّها على عجل من يجد وقتًا، ويُرحَّل فرق صغير إلى حساب معلّق حتى تتطابق الأرقام. هذه هي التسوية كعبء روتيني. أما حين تُعامل كضابط رقابي، فالتمرين نفسه هو أوضح دليل لدى الشركة على أن سجلات النقدية كاملة وحقيقية، ولا يكلف شيئًا يُذكر غير الانضباط.' },
        { h2: 'ما هي التسوية البنكية، ولماذا تُعد ضابطًا رقابيًا؟' },
        { p: 'التسوية البنكية هي مقارنة رصيد النقدية وحركتها في دفاتر الشركة بكشف البنك للفترة نفسها، مع تحديد كل فرق وتفسيره، ثم تصحيحه أو إبقائه كبند توقيت معروف. وهي ضابط رقابي لأن كشف البنك دليل يُصدره طرف ثالث.' },
        { p: 'ومقارنته بالدفاتر تختبر اتجاهين معًا. كل حركة في الكشف يجب أن تكون مسجلة، وهذا يكشف المدفوعات والرسوم والمقبوضات غير المسجلة. وكل دفعة أو تحصيل في الدفاتر يجب أن يكون قد مرّ عبر البنك، وهذا يكشف القيود التي لم تحدث أصلًا. وفي إطار {lat}COSO{/lat} للرقابة الداخلية ({lat}2013{/lat}) تُعد التسويات نشاطًا رقابيًا تقليديًا، وقليلة هي الضوابط التي تمنح دليلًا مستقلًا بهذا القدر من الرخص.' },
        { h2: 'ما خطوات إعداد التسوية البنكية؟' },
        { ol: [
          'احصل على الكشف الكامل للفترة مباشرة من البنك أو من الربط البنكي، لا على نسخة يرسلها من يصرف المدفوعات.',
          'طابق الرصيد الافتتاحي مع الرصيد الختامي لآخر تسوية روجعت.',
          'طابق كل بند في الكشف مع قيد في الدفاتر: تحصيلات العملاء مع الفواتير، ومدفوعات الموردين مع فواتيرهم، والتحويلات مع الحساب الآخر.',
          'سجّل ما ينقص الدفاتر فعلًا، مثل الرسوم والفوائد والعمولات البنكية، بدليلها.',
          'أعدّ قائمة بنود التسوية: الشيكات والتحويلات المعلّقة والإيداعات في الطريق، لكل منها تاريخ وتاريخ تسوية متوقع.',
          'تأكد أن رصيد الدفاتر بعد التسوية يساوي رصيد الكشف، دون أي فرق غير مفسر.',
          'سلّم التسوية والكشف وقائمة البنود إلى المراجع، ليوقّعها ويؤرخها.',
          'اقفل الفترة بعد انتهاء المراجعة.'
        ] },
        { h2: 'كم مرة يجب إعداد التسوية البنكية؟' },
        { p: 'سوِّ كل حساب بنكي شهريًا على الأقل، وأكثر من ذلك حيث تتحرك الأموال يوميًا. والسبب عملي: الخطأ الذي يُكتشف خلال أسبوع يسهل تتبعه لأن المعنيين يتذكرون المعاملة، أما الذي يُكتشف بعد ثلاثة أشهر فيتحول إلى تحقيق.' },
        { table: {
          caption: 'التكرار المقترح للتسوية حسب نوع الحساب البنكي',
          head: ['نوع الحساب', 'التكرار المقترح', 'السبب'],
          rows: [
            ['الحساب التشغيلي الرئيسي', 'مطابقة يومية أو أسبوعية، واعتماد شهري', 'حركة كثيرة؛ والأخطاء والاحتيال أرخص اكتشافًا مبكرًا'],
            ['حساب الرواتب أو المدفوعات', 'بعد كل دورة صرف، واعتماد شهري', 'كل دورة يجب أن تُسوّى تمامًا؛ وأي متبقٍ يحتاج إجابة'],
            ['حساب بالعملة الأجنبية', 'شهريًا على الأقل', 'فروق الصرف تخفي الأخطاء ما لم تُراجع منفصلة'],
            ['حساب خامل أو قليل الحركة', 'شهريًا', 'أي حركة غير متوقعة في حساب هادئ مؤشر خطر بذاتها'],
            ['الودائع والتسهيلات', 'شهريًا مقابل مصادقة البنك أو الكشف', 'الفوائد والرسوم والتعهدات يجب أن تُسجَّل في وقتها']
          ]
        } },
        { h2: 'ما الذي يُعد بندًا من بنود التسوية البنكية؟' },
        { p: 'بند التسوية فرق توقيت مشروع بين البنك والدفاتر، له سبب معروف وتاريخ تسوية متوقع. وكل ما لا ينطبق عليه هذا التعريف خطأ يُصحَّح أو فرق يُفحص.' },
        { table: {
          caption: 'بنود التسوية: ما هي، ومتى يجب أن تُسوّى، ومتى تُصعَّد',
          head: ['البند', 'مثال', 'يجب أن يُسوّى', 'يُصعَّد إذا'],
          rows: [
            ['دفعة معلّقة', 'شيك صادر أو تحويل مسجل لم يخصمه البنك بعد', 'خلال أيام للتحويلات، وخلال مدة التحصيل المعتادة للشيك', 'بقي مفتوحًا بعد المدة المحددة في إجراءات الإقفال، مثل ثلاثين يومًا'],
            ['إيداع في الطريق', 'تحصيل مسجل في الدفاتر لم يضفه البنك بعد', 'خلال يوم أو يومي عمل', 'لم يظهر في الكشف التالي: قد يكون مديونية لا نقدية'],
            ['رسوم أو فوائد غير مسجلة', 'عمولات في الكشف لم تُرحَّل بعد', 'تُرحَّل في الإقفال نفسه', 'حجمها أو تكرارها غير معتاد'],
            ['خطأ محدد', 'خطأ من البنك أو في الدفاتر قيد التصحيح', 'عند ترحيل التصحيح', 'لم يُصحَّح بحلول التسوية التالية']
          ]
        } },
        { p: 'ولكل بند وصف ومسؤول وعمر. فالشيك الذي لم يُصرف منذ شهور قد يكون مفقودًا أو ملغى أو أُسيء استخدامه، والإيداع الذي لا يصل أبدًا مديونية لا نقدية.' },
        { h2: 'ماذا تفعل بالفرق غير المفسر؟' },
        { p: 'تُبقي الفرق غير المفسر مفتوحًا وتفحصه، ولا تُرحّله بعيدًا أبدًا. الفرق غير المفسر يعني أن التسوية لم تنتهِ، مهما صغر المبلغ. وترحيله إلى حساب معلّق أو حساب تقريب يُخفي بالضبط ما وُجد الضابط لاكتشافه، والفرق الصغير قد يكون الجزء الظاهر من نمط أكبر، كتحويل متكرر مقسّم إلى مبالغ صغيرة.' },
        { p: 'وفي {lat}Odoo{/lat} لهذا فحص ملموس. فالمعاملات البنكية تُرحَّل إلى الحساب الوسيط ({lat}Suspense{/lat}) لدفتر البنك حتى تُسوّى، والتسوية تستبدل به حساب العملاء أو الموردين أو الحساب المعلّق المناسب. لذلك يجب أن يكون الحساب الوسيط لكل دفتر بنكي في نهاية الشهر صفرًا، أو مقتصرًا على بنود معلَّمة «للفحص» ({lat}To Check{/lat}) مع تفسيرها. والرصيد الوسيط المتزايد تسوية توقفت بصمت.' },
        { quote: 'التسوية التي تتوازن دائمًا في اليوم الأخير بتعديل صغير لم تُسوَّ، بل أُقفلت.' },
        { h2: 'كيف يساعد {lat}Odoo{/lat} في التسوية البنكية؟' },
        { p: 'يساعد {lat}Odoo{/lat} بجلب بنود الكشف آليًا، واقتراح المطابقات، وترك البنود الروتينية للقواعد، مع إبقاء الحكم لشخص. وأهم الخصائص:' },
        { ul: [
          'استيراد الكشوف من الملفات، أو الربط البنكي حيث يكون بنكك مدعومًا. وتذكر وثائق {lat}Odoo{/lat} أن الربط يتطلب اشتراك {lat}Enterprise{/lat}، ويزامن الدفاتر كل {lat}12{/lat} ساعة تقريبًا، ولا يستورد إلا المعاملات المرحّلة لا المعلّقة.',
          'المطابقة الآلية: يقارن {lat}Odoo{/lat} وصف المعاملة بمراجع الفواتير حين لا يوجد شريك، ويطابق على المبلغ حين يوجد.',
          'نماذج التسوية: النماذج اليدوية تظهر كأزرار للبنود المتكررة، والنماذج الآلية تُطبَّق وحدها عند تحقق شروطها، ويُطبَّق أول نموذج مطابق في الترتيب. وتختلف النماذج الافتراضية مثل الرسوم البنكية والتحويلات الداخلية حسب الحزمة المحلية.',
          'علامة «للفحص» للبنود التي لا يمكن حسمها بعد، وأدوات في شاشة التسوية لاكتشاف المعاملات المكررة والناقصة.',
          'تواريخ القفل، حتى لا تتغير فترة طوبقت مع البنك بقيد بتاريخ سابق.'
        ] },
        { p: 'والأتمتة مكانها البنود الروتينية حقًا فقط، والنماذج نفسها تحتاج مراجعة، لأن النموذج الآلي السيئ يسوّي أشياء خاطئة بصمت. ويغطي دليلنا عن [[blog/odoo-20-bank-reconciliation-and-bill-payments/|التسوية البنكية وسداد الفواتير في {lat}Odoo 20{/lat}]] أحدث الشاشات، ويشرح مقال [[blog/ai-journal-entries-bank-reconciliation/|الذكاء الاصطناعي في القيود والتسوية البنكية]] أين تفيد اقتراحاته وأين تحتاج مراجعًا.' },
        { h2: 'من يجب أن يراجع التسوية البنكية؟' },
        { p: 'المراجع يجب أن يكون شخصًا لا يُنشئ المدفوعات ولا يُصدرها، وله من الأقدمية ما يكفي ليسأل؛ وفي الشركة الصغيرة يكون غالبًا المالك أو المدير العام. وهذا تطبيق مباشر لـ[[blog/segregation-of-duties-odoo/|الفصل بين المهام]]: فالتسوية التي يُعدّها ويعتمدها من يصرف لا تخبر الشركة إلا بما اختار أن يُظهره. والمراجعة الموثّقة تغطي:' },
        { ul: [
          'مطابقة الرصيد الختامي مع كشف حُصل عليه باستقلال.',
          'قائمة بنود التسوية وأعمارها، وإجابة عن كل ما تجاوز الحد المتفق عليه.',
          'رصيد الحساب الوسيط لكل دفتر بنكي.',
          'أي نماذج تسوية آلية جديدة أو معدّلة خلال الفترة.',
          'التوقيع والتاريخ، ويُحفظ ذلك في ملف إقفال الشهر.'
        ] },
        { h2: 'ما المؤشرات التي يجب أن ينتبه لها المراجع؟' },
        { ul: [
          'دفعات معلّقة تبقى مفتوحة شهورًا، أو تُلغى وتُعاد قرب نهاية الفترة.',
          'تحويلات إلى حسابات لا تخص موردًا أو موظفًا معروفًا.',
          'فروق صغيرة متكررة يشطبها نموذج تسوية إلى حساب مصروف.',
          'تحصيلات مسجلة في الدفاتر قبل ظهورها في الكشف بأيام، خصوصًا في نهاية الشهر.',
          'كشوف مقدمة كجداول بيانات أو ملفات معدّلة بدل الحصول عليها من البنك مباشرة.'
        ] },
        { p: 'كل واحد من هذه سؤال لا استنتاج؛ ويشرح [[blog/ai-financial-fraud-detection/|مقالنا عن كشف الاحتيال]] لماذا لا يكون المؤشر دليلًا بذاته أبدًا.' },
        { h2: 'ما الأخطاء الشائعة؟' },
        { ul: [
          'تسوية الحساب الرئيسي فقط وتجاهل الحسابات الخاملة وحسابات العملة الأجنبية والودائع.',
          'التسوية مرة كل ربع سنة، حين تكون الفروق أقدم من أن تُتتبع.',
          'ترحيل الفرق إلى حساب معلّق «مؤقتًا»، ثم عدم تصفيته أبدًا.',
          'ترك من يُعدّ التسوية يحصل على الكشف من بوابة البنك نفسها التي يصرف منها.',
          'تخطي التسوية في الإقفال الشهري لأن الإقفال متأخر.'
        ] },
        { p: 'في نهاية السنة تُضاف إلى التسوية البنكية مصادقات البنوك للمراجع، وكلاهما في [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية]].' },
        { h2: 'لماذا تهم التسوية بعد الإقفال أيضًا؟' },
        { p: 'الرصيد البنكي المُسوّى هو نقطة بداية كل قرار نقدي، ومنه [[blog/thirteen-week-cash-flow-forecast/|توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا]]. وحين تتولى {lat}MFT{/lat} [[services/odoo-erp/|تطبيق {lat}Odoo{/lat}]]، يُضبط استيراد الكشوف ونماذج التسوية وإجراء تواريخ القفل ويُختبر مع الفريق المالي قبل أول إقفال، وتُكتب خطوة المراجعة في تقويم الإقفال باسم مراجع محدد.' }
      ],
      faq: [
        { q: 'كم مرة يجب إعداد التسوية البنكية؟', a: 'شهريًا على الأقل لكل حساب، ومنها الحسابات الخاملة وحسابات العملة الأجنبية. والحسابات التشغيلية النشطة تستفيد من المطابقة الأسبوعية أو حتى اليومية، لأن الفروق الحديثة أسهل كثيرًا في التتبع.' },
        { q: 'ما نماذج التسوية في {lat}Odoo{/lat}؟', a: 'قواعد تساعد في معالجة بنود الكشف البنكي. النماذج اليدوية أزرار تُنشئ قيدًا مقابلًا، للرسوم البنكية مثلًا، والنماذج الآلية تُطبَّق وحدها عند تحقق شروط مثل الدفتر أو الشريك أو المبلغ أو الوصف. ولأن النماذج الآلية تعمل بصمت، يجب مراجعتها كلما تغيّرت.' },
        { q: 'من يراجع التسوية البنكية؟', a: 'شخص لا يُنشئ المدفوعات ولا يُصدرها، غالبًا المالك أو المدير العام أو المدير المالي. يطابق الأرصدة مع كشف حُصل عليه باستقلال، ويسأل عن البنود القديمة أو غير المعتادة، ويوقّع التسوية ويؤرخها.' },
        { q: 'ما الحساب الوسيط للبنك في {lat}Odoo{/lat}؟', a: 'هو الحساب الذي يرحّل إليه {lat}Odoo{/lat} بنود الكشف البنكي حتى تُسوّى. وتسوية البند تنقله إلى حساب العملاء أو الموردين أو الحساب المعلّق المناسب، فوجود رصيد غير مفسر فيه في نهاية الشهر يعني أن بنودًا لم تُسوَّ بعد.' },
        { q: 'هل تكشف التسوية البنكية الاحتيال؟', a: 'قد تكشف علاماته، مثل مدفوعات لحسابات مجهولة، أو تحصيلات لا تصل أبدًا، أو بنود تُلغى قرب نهاية الفترة. أما هل الفرق خطأ أو ما هو أسوأ فيحسمه التحقيق، لا التسوية نفسها.' }
      ],
      sources: [
        { label: 'وثائق {lat}Odoo 19.0{/lat}، التسوية البنكية {lat}"Bank reconciliation"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'وثائق {lat}Odoo 18.0{/lat}، التسوية البنكية: الحساب الوسيط وعلامة الفحص', url: 'https://www.odoo.com/documentation/18.0/applications/finance/accounting/bank/reconciliation.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، نماذج التسوية {lat}"Reconciliation models"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation_models.html' },
        { label: 'وثائق {lat}Odoo 20.0{/lat}، الربط البنكي {lat}"Bank synchronization"{/lat}', url: 'https://www.odoo.com/documentation/20.0/applications/finance/accounting/bank/bank_synchronization.html' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، إقفال نهاية السنة وتواريخ القفل {lat}"Year-end closing"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/reporting/year_end.html' },
        { label: 'لجنة {lat}COSO{/lat}، {lat}"Internal Control: Integrated Framework"{/lat} ({lat}2013{/lat})', url: 'https://www.coso.org/guidance-on-ic' }
      ]
    },
    {
      slug: 'virtual-cfo-vs-full-time-cfo',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر لوحة مؤشرات مالية من أربع بطاقات، مع إبراز بطاقة التوقعات باللون السماوي.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-11',
      updated: '2026-11-30',
      title: 'مدير مالي افتراضي أم مدير مالي متفرغ: كيف تعرف أيهما تحتاج',
      metaTitle: 'المدير المالي الافتراضي أم المتفرغ: أيهما تحتاج شركتك؟',
      dek: 'السؤال الأول ليس الميزانية، بل حجم الحكم المالي الرفيع الذي تحتاجه الشركة كل أسبوع، وكم من العمل بناء لا تشغيل.',
      description: 'المدير المالي الافتراضي أم المدير المالي المتفرغ: دور كل منهما، ومقارنة مباشرة، وقاعدة قرار، وما يجب أن يتضمنه خطاب التكليف، وأول {lat}90{/lat} يومًا، والمؤشرات المقلقة.',
      keywords: [
        'المدير المالي الافتراضي',
        'الفرق بين المدير المالي الافتراضي والمتفرغ',
        'خدمات المدير المالي الافتراضي',
        'مدير مالي بدوام جزئي',
        'المدير المالي للشركات الصغيرة والمتوسطة',
        'متى توظف مديرًا ماليًا'
      ],
      about: ['المدير المالي الافتراضي', 'المدير المالي ({lat}CFO{/lat})', 'الاتحاد الدولي للمحاسبين ({lat}IFAC{/lat})', 'التقارير الإدارية', 'توقعات التدفق النقدي'],
      answer: 'المدير المالي الافتراضي متخصص مالي رفيع يؤدي دور المدير المالي بدوام جزئي، وغالبًا عن بُعد، وفق نطاق وإيقاع محددين. ويناسب الشركات النامية أو التي يديرها ملّاكها حين تحتاج حكمًا رفيعًا في النقدية والتقارير والتخطيط والضوابط، لكن ليس كل يوم. أما المدير المالي المتفرغ فالخيار الأفضل حين تنشأ قرارات مالية مهمة يوميًا، أو يحتاج الفريق قائدًا حاضرًا، أو يتوقع المستثمرون ذلك.',
      takeaways: [
        'قرّر بناءً على حجم الحكم الرفيع المطلوب أسبوعيًا، لا على المسمى الوظيفي.',
        'المدير المالي الافتراضي يعمل بإيقاع ثابت ومخرجات شهرية مكتوبة.',
        'القرارات اليومية، والفريق الأكبر، وتعدد الكيانات، ومتطلبات المستثمرين تشير إلى التوظيف المتفرغ.',
        'لا ينجح أي من النموذجين دون دفاتر موثوقة وإقفال منضبط.',
        'كثير من الشركات تستعين بمدير مالي افتراضي لبناء الوظيفة، ثم توظف مديرًا متفرغًا داخلها.'
      ],
      body: [
        { p: 'يطرح الملّاك هذا السؤال عادة حين يبدأ شيء بالانزلاق: يطلب البنك توقعات نقدية لا يستطيع أحد إعدادها، أو يُفتتح فرع جديد بلا موازنة، أو تصل الأرقام الشهرية متأخرة جدًا لتغيّر أي شيء. والرد الغريزي توظيف مدير مالي. وأحيانًا يكون ذلك صحيحًا. لكن ما تحتاجه الشركة أولًا في كثير من الأحيان هو حكم مدير مالي لبضعة أيام في الشهر، يُطبَّق على وظيفة مالية ليست جاهزة بعد لقائد متفرغ. يقدّم هذا المقال طريقة للتمييز بين الحالتين.' },
        { h2: 'من هو المدير المالي الافتراضي؟' },
        { p: 'المدير المالي الافتراضي متخصص مالي رفيع، أو فريق صغير، يؤدي دور المدير المالي ({lat}CFO{/lat}) بدوام جزئي وغالبًا عن بُعد، بموجب تكليف له نطاق وإيقاع ومخرجات محددة. ويقع عمله فوق مسك الدفاتر ودون مجلس الإدارة: تحويل الدفاتر إلى قرارات. وهو يختلف عن المحاسب الخارجي الذي يسجل المعاملات ويُعدّ الإقرارات، وعن المستشار الذي ينفذ مشروعًا واحدًا ثم يغادر.' },
        { h2: 'ماذا يفعل المدير المالي أيًا كان النموذج؟' },
        { p: 'المدير المالي يقود المالية، ويحمي قيمة الشركة، ويساعد القيادة على اتخاذ القرار. وقد عرض الاتحاد الدولي للمحاسبين ({lat}IFAC{/lat})، الهيئة العالمية لمهنة المحاسبة، هذه التوقعات في ورقته عن دور المدير المالي وتوقعاته: المدير المالي عضو في الإدارة العليا يوازن بين الأمانة على الموارد والشراكة في الأعمال، ويعمل كمنسّق وموجّه عبر المنشأة، ويقود الوظيفة المالية، ويجلب إلى الدور صفات مهنية كالأخلاقيات واستقلال الحكم.' },
        { p: 'وهذه التوقعات لا تتغير بتغيّر العقد. فالمدير المالي الافتراضي الذي يُنتج التقارير فقط لا يؤدي جانب الأمانة، والذي يقدّم المشورة فقط لا يقود الوظيفة. واختبار أي من النموذجين هو هل تُغطّى الأدوار الأربعة كلها.' },
        { h2: 'ماذا يقدّم المدير المالي الافتراضي، وبأي إيقاع؟' },
        { p: 'يقدّم المدير المالي الافتراضي مجموعة ثابتة من المخرجات بإيقاع ثابت، لا عند الطلب. وهذا نطاق نموذجي:' },
        { table: {
          caption: 'مخرجات المدير المالي الافتراضي المعتادة وإيقاعها',
          head: ['المُخرج', 'الإيقاع', 'ما يتسلمه الملّاك'],
          rows: [
            ['مراجعة النقدية', 'أسبوعيًا', 'توقعات نقدية محدّثة لمدة {lat}13{/lat} أسبوعًا، وأدنى أسبوع في الربع، وإجراءات حمايته'],
            ['مراجعة الإقفال', 'شهريًا', 'تأكيد أن التسويات أُعدّت وروجعت، وقائمة بالمسائل المفتوحة'],
            ['التقرير الإداري', 'شهريًا', 'قائمة الدخل والمركز المالي والتدفقات النقدية وبضعة مؤشرات، مع تعليق على ما تحرك ولماذا'],
            ['الموازنة والتوقعات', 'موازنة سنوية وتحديث ربع سنوي', 'موازنة يملكها الفريق، ومراجعة انحرافات تبقيها مفيدة'],
            ['الضوابط والحوكمة', 'ربع سنوي', 'حدود الاعتماد، ومراجعة الصلاحيات، وحالة ملاحظات المراجعة'],
            ['دعم القرار', 'عند الحاجة، في حدود الساعات المتفق عليها', 'التسعير، ودراسات الاستثمار، والتسهيلات البنكية، واجتماعات المستثمرين والمراجعين']
          ]
        } },
        { p: 'وإذا كان الترتيب لا يُفعَّل إلا حين يسوء شيء، فهو عمل استشاري لا وظيفة مدير مالي.' },
        { h2: 'ما الفرق بين المدير المالي الافتراضي والمدير المالي المتفرغ؟' },
        { p: 'الفرق هو حجم الحكم الرفيع الذي تشتريه ومكانه: المدير المالي الافتراضي يقدّم حصة محددة من وقت شخص رفيع وفق نطاق، والمدير المالي المتفرغ موظف يملك المالية كل يوم ويجلس في فريق القيادة.' },
        { table: {
          caption: 'مقارنة بين المدير المالي الافتراضي والمدير المالي المتفرغ',
          head: ['البُعد', 'المدير المالي الافتراضي', 'المدير المالي المتفرغ'],
          rows: [
            ['الوقت', 'عدد محدد من الأيام أو الساعات شهريًا', 'كل يوم عمل'],
            ['الحضور', 'عن بُعد غالبًا، وحضوريًا في الاجتماعات المهمة', 'في الموقع، وجزء من التشغيل اليومي'],
            ['هيكل التكلفة', 'أتعاب لنطاق محدد، مرنة مع تغير الاحتياج', 'راتب ومزايا، والتزام ثابت'],
            ['قيادة الفريق', 'يوجّه الفريق القائم ويراجع عمله في نقاط محددة', 'يوظف الفريق ويدربه ويديره يوميًا'],
            ['اتساع الخبرة', 'يحمل غالبًا أنماطًا من شركات وقطاعات كثيرة', 'معرفة عميقة بشركة واحدة'],
            ['سرعة الاستجابة', 'وفق مستويات خدمة متفق عليها', 'فورية'],
            ['الأنسب لـ', 'الشركات النامية أو التي يديرها ملّاكها بفريق صغير', 'الشركات الأكبر أو متعددة الكيانات أو المدعومة بمستثمرين']
          ]
        } },
        { h2: 'متى يكون المدير المالي الافتراضي هو الخيار المناسب؟' },
        { ul: [
          'لدى الشركة ماسك دفاتر أو فريق محاسبة صغير يسجل المعاملات جيدًا، لكن لا أحد يفسّرها للملّاك.',
          'القرارات المالية المؤثرة تظهر شهريًا لا يوميًا.',
          'الشركة تستعد لشيء محدد، كتسهيل بنكي أو سوق جديدة أو تغيير نظام {lat}ERP{/lat}، وتحتاج مدخلات رفيعة لفترة محددة.',
          'يريد الملّاك انضباط التقارير والتوقعات الشهرية قبل الالتزام بتوظيف دائم رفيع.'
        ] },
        { h2: 'متى يجب أن توظف مديرًا ماليًا متفرغًا؟' },
        { ul: [
          'تنشأ قرارات مالية مهمة كل يوم: التسعير، والخزينة، والعقود، والائتمان.',
          'كبر الفريق المالي إلى حد يحتاج معه قائدًا حاضرًا يوجّه عمله ويدربه ويراجعه.',
          'الشركة تجمع رأس مال، أو تدير عدة كيانات، أو تستعد للإدراج، ويتوقع المستثمرون أو المقرضون تنفيذيًا مخصصًا.',
          'الدور يحتاج أن يكون دائمًا في فريق القيادة وأن يملك نتائج تتجاوز المالية.'
        ] },
        { h2: 'كيف تقرر؟ قاعدة قرار بسيطة' },
        { p: 'أجب بصدق عن خمسة أسئلة. كل «نعم» تشير إلى مدير مالي متفرغ، وكل «لا» تشير إلى مدير مالي افتراضي في الوقت الحالي.' },
        { ol: [
          'هل تنشأ قرارات مالية تحتاج حكمًا رفيعًا في أغلب أيام الأسبوع؟',
          'هل في الفريق المالي أشخاص أكثر مما يستطيع شخص رفيع مراجعة عمله في بضعة أيام شهريًا؟',
          'هل يتوقع المستثمرون أو المقرضون أو جهة رقابية تنفيذيًا ماليًا مسمّى ومخصصًا؟',
          'هل تدير الشركة عدة كيانات قانونية أو دول بدفاتر منفصلة؟',
          'هل الدفاتر موثوقة بالفعل وتُقفل في موعدها كل شهر؟'
        ] },
        { p: 'ثلاث إجابات «نعم» أو أكثر تبرر عادة التوظيف المتفرغ. والسؤال الخامس هو البوابة: إن لم تكن الدفاتر موثوقة، فابدأ بمدير مالي افتراضي يصلح الإقفال أولًا، لأن المدير المتفرغ الجديد الذي يقضي سنته الأولى في التنظيف طريقة مكلفة لفعل ذلك.' },
        { h2: 'ماذا يجب أن يتضمن خطاب تكليف المدير المالي الافتراضي؟' },
        { ul: [
          'قائمة المخرجات بمواعيدها، كما في الجدول السابق.',
          'الساعات أو الأيام المشمولة، وطريقة الاتفاق على العمل الإضافي.',
          'الوصول: صلاحية قراءة في نظام {lat}ERP{/lat} والبنك، ومن يقدّم ماذا وفي أي يوم.',
          'الحدود: المدير المالي الافتراضي يراجع وينصح لكنه لا يرحّل القيود ولا يُصدر المدفوعات، حفاظًا على المراجعة المستقلة.',
          'السرية، والتعامل مع البيانات، ومصير الملفات عند انتهاء التكليف.',
          'نقطة مراجعة، غالبًا بعد الربع الأول، لتعديل النطاق.'
        ] },
        { h2: 'كيف تبدو أول {lat}90{/lat} يومًا؟' },
        { ol: [
          'الأسبوعان الأول والثاني: مراجعة الدفاتر ودليل الحسابات والتسويات البنكية وآخر إقفال، وحصر المسائل التي تجعل الأرقام غير موثوقة.',
          'من الأسبوع الثالث إلى السادس: تثبيت الإقفال بتقويم و[[blog/month-end-close-checklist-odoo/|قائمة إقفال شهري]]، وبناء أول [[blog/thirteen-week-cash-flow-forecast/|توقعات تدفق نقدي لمدة {lat}13{/lat} أسبوعًا]].',
          'من الأسبوع السابع إلى العاشر: إصدار أول تقرير إداري والاتفاق على المؤشرات التي سيدير بها الملّاك.',
          'من الأسبوع الحادي عشر إلى الثالث عشر: مراجعة حدود الاعتماد و[[blog/segregation-of-duties-odoo/|الفصل بين المهام]]، وضبط مسار الموازنة أو تحديث التوقعات، والاتفاق على أولويات الربع التالي.'
        ] },
        { quote: 'المدير المالي ليس مسمى وظيفيًا، بل كمية من الحكم المهني كل أسبوع. اشترِ الكمية التي تحتاجها.' },
        { h2: 'ما المؤشرات المقلقة في أي من النموذجين؟' },
        { ul: [
          'غياب مخرجات محددة: إن لم يذكر خطاب التكليف ما يصل كل شهر، فلن يصل شيء بانتظام.',
          'تقارير مبنية خارج الدفاتر: جداول البيانات التي لا يمكن تتبعها إلى النظام المحاسبي آراء لا معلومات إدارية.',
          'مدير مالي افتراضي يرحّل القيود ويعتمد المدفوعات أيضًا، فتضيع المراجعة المستقلة التي يُفترض أن يقدمها الدور.',
          'توقعات بلا مراجعة انحرافات: التوقعات التي لا يقارنها أحد بالفعلي وثيقة لا أداة.',
          'وفي جانب التوظيف، تعيين مدير مالي قبل أن تصبح الدفاتر موثوقة، فيتحول التوظيف الاستراتيجي إلى مشروع تنظيف.'
        ] },
        { p: 'أول اختبار لأي قائد مالي هو إقفال السنة؛ وتعرض [[blog/year-end-close-checklist-egypt-saudi/|قائمة إقفال السنة المالية]] شكل الإقفال المنضبط.' },
        { h2: 'هل يمكن الجمع بين النموذجين؟' },
        { p: 'نعم، وكثير من الشركات تفعل. يبني المدير المالي الافتراضي التقارير والتوقعات والضوابط، ثم توظف الشركة مديرًا ماليًا متفرغًا داخل وظيفة تعمل بالفعل، ويساعد المدير الافتراضي في تحديد الدور والتسليم. ونهاية السنة نقطة فحص طبيعية، لأن [[blog/year-end-close-checklist-egypt-saudi/|إقفال السنة المالية]] يُظهر سريعًا هل الوظيفة جاهزة. وحين تكون أدوات الذكاء الاصطناعي جزءًا من الإقفال، يوضح دليلنا عن [[blog/ai-month-end-close-financial-reporting/|الذكاء الاصطناعي في الإقفال الشهري والتقارير المالية]] ما يجب أن يراجعه المدير المالي بنفسه.' },
        { p: 'وأيًّا كان النموذج الذي تختاره، ابدأ من الدفاتر: راجعها وثبّت الإقفال قبل إصدار أول تقرير إداري، لأن كل قرار في هذا الدور يعتمد على أرقام يثق بها الملّاك. ويمكن أن يساعدك [[services/financial-consulting/|فريق الاستشارات المالية في {lat}MFT{/lat}]] في هذه المراجعة وفي إعداد التقارير الإدارية.' }
      ],
      faq: [
        { q: 'ما هو المدير المالي الافتراضي؟', a: 'متخصص مالي رفيع أو فريق يؤدي دور المدير المالي بدوام جزئي وغالبًا عن بُعد، بموجب تكليف له نطاق وإيقاع ومخرجات محددة. ويغطي الدور النقدية والتقارير والتخطيط والضوابط ودعم القرار.' },
        { q: 'هل المدير المالي الافتراضي هو نفسه المحاسب الخارجي؟', a: 'لا. المحاسب الخارجي يسجل المعاملات ويُعدّ الدفاتر والإقرارات. أما المدير المالي الافتراضي فيفسّر هذه الأرقام، ويدير التوقعات والتقارير الإدارية، ويقوّي الضوابط، ويدعم قرارات الملّاك.' },
        { q: 'هل المدير المالي الافتراضي هو المدير المالي بدوام جزئي؟', a: 'المصطلحان متداخلان عمليًا: كلاهما يصف مديرًا ماليًا يعمل بدوام جزئي لأكثر من شركة. «الافتراضي» يؤكد العمل عن بُعد، و«الجزئي» يؤكد حصة الوقت. والمهم هو النطاق والإيقاع المكتوبان لا التسمية.' },
        { q: 'كم يومًا في الشهر يعمل المدير المالي الافتراضي؟', a: 'يتوقف ذلك على حجم الشركة وتعقيدها وما يُبنى فيها. الشركة الأصغر والمستقرة قد تحتاج بضعة أيام شهريًا، بينما تحتاج الشركة التي تمر بتمويل أو تغيير نظام {lat}ERP{/lat} وقتًا أكثر خلال تلك الفترة. ويجب أن يحدد التكليف الوقت ويراجعه ربع سنويًا.' },
        { q: 'متى توظف الشركة مديرًا ماليًا متفرغًا؟', a: 'عادة حين تنشأ قرارات مالية مهمة يوميًا، أو يحتاج الفريق المالي قائدًا حاضرًا، أو تضم المجموعة عدة كيانات، أو يتوقع المستثمرون والمقرضون تنفيذيًا ماليًا مخصصًا. وكثير من الشركات توظفه بعد أن يبني المدير المالي الافتراضي تقارير وضوابط موثوقة.' }
      ],
      sources: [
        { label: 'الاتحاد الدولي للمحاسبين، {lat}"The Role and Expectations of a CFO: A Global Debate on Preparing Accountants for Finance Leadership"{/lat}', url: 'https://www.ifac.org/knowledge-gateway/professional-accountants-business-paib/publications/role-and-expectations-cfo-global-debate-preparing-accountants-finance-leadership' },
        { label: 'الاتحاد الدولي للمحاسبين، {lat}"Future-Ready CFO and Finance Function"{/lat}', url: 'https://www.ifac.org/knowledge-gateway/discussion/future-ready-cfo-and-finance-function' }
      ]
    },
    {
      slug: 'thirteen-week-cash-flow-forecast',
      image: { alt: 'رسم توضيحي: معاملات متناثرة تتدفق عبر نواة بيضاء مضيئة إلى صفحة دفتر بيضاء تُظهر أرصدة نقدية أسبوعية مقابل خط الحد الأدنى للنقد، مع إبراز الأسبوع الذي يلامسه باللون السماوي.' },
      topic: 'audit',
      author: 'ahmed',
      reviewer: 'practice',
      date: '2026-01-15',
      updated: '2026-11-30',
      title: 'كيف تبني توقعات تدفق نقدي لمدة {lat}13{/lat} أسبوعًا من دفاترك',
      metaTitle: 'توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا: خطوة بخطوة',
      dek: 'ثلاثة عشر أسبوعًا مدة تكفي لترى المشكلة قادمة، وقصيرة بما يكفي لتبني التوقعات من فواتير حقيقية. طريقة عملية بالأسلوب المباشر، مع تحديث أسبوعي ومراجعة للانحرافات.',
      description: 'كيف تبني توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا من الدفاتر: الطريقة المباشرة، ونموذج بندًا بندًا، وتحصيلات واقعية، ومواعيد الضرائب، والتحديث الأسبوعي، ومراجعة الانحرافات.',
      keywords: [
        'توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا',
        'كيفية إعداد التدفق النقدي المتوقع',
        'التدفق النقدي بالطريقة المباشرة',
        'نموذج تدفق نقدي أسبوعي',
        'التوقعات النقدية المتجددة',
        'تحليل انحرافات التدفق النقدي'
      ],
      about: ['توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا', 'معيار {lat}IAS 7{/lat} قائمة التدفقات النقدية', 'الطريقة المباشرة', 'رأس المال العامل', '{lat}Odoo{/lat}'],
      answer: 'توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا تقدّر المقبوضات والمدفوعات النقدية أسبوعًا بأسبوع للربع القادم بالطريقة المباشرة. تبدأ من الرصيد البنكي المُسوّى، وتبني المقبوضات من أرصدة العملاء المفتوحة والمبيعات المتوقعة، والمدفوعات من الموردين والرواتب والضرائب وخدمة الدين. وتُحدَّث كل أسبوع وتُقارن بالفعلي، فتظهر الأسابيع الضعيفة والوقت ما زال يسمح بالتصرف.',
      takeaways: [
        'ابدأ من الرصيد البنكي المُسوّى، لا من الربح.',
        'استخدم الطريقة المباشرة: مقبوضات ومدفوعات فعلية أسبوعًا بأسبوع، كل بند منها يُتتبع إلى مستند أو افتراض مكتوب.',
        'ضع تحصيلات كل عميل حسب سلوكه الفعلي في السداد، لا حسب تاريخ الاستحقاق.',
        'حدّث التوقعات كل أسبوع: احذف الأسبوع المنقضي وأضف أسبوعًا جديدًا.',
        'قارن التوقع بالفعلي أسبوعيًا، وأصلح الافتراض خلف كل انحراف كبير لا الرقم وحده.'
      ],
      body: [
        { p: 'الربح والنقدية نادرًا ما يتحركان معًا في المدى القصير. فقد ينتهي شهر رابح بنقدية أقل مما بدأ به، لأن العملاء تأخروا في السداد، أو اشتُري مخزون قبل الموسم، أو حلّ موعد دفعة ضريبية. وتوقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا وُجدت لتجيب عن سؤال لا تجيب عنه قائمة الدخل: هل ستكفي النقدية في كل أسبوع من الأسابيع الثلاثة عشر القادمة، وإن لم تكفِ، ففي أي أسبوع تبدأ المشكلة؟' },
        { h2: 'ما هي توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا؟' },
        { p: 'توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا تقدير أسبوعي للمقبوضات والمدفوعات النقدية خلال الربع القادم، يُبنى بالطريقة المباشرة من المستندات المفتوحة في الشركة ويُحدَّث كل أسبوع، ويُظهر الرصيد النقدي المتوقع في نهاية كل أسبوع مقابل حد أدنى تحتاجه الشركة لتعمل بأمان.' },
        { h2: 'لماذا ثلاثة عشر أسبوعًا؟' },
        { p: 'ثلاثة عشر أسبوعًا هي ربع سنة: مدة تكفي لرؤية العجز قادمًا والوقت ما زال يسمح بالتصرف، وقصيرة بما يكفي لأن تأتي أغلب الأرقام من مستندات موجودة بالفعل. فخلال ربع سنة تستطيع متابعة التحصيل، أو إعادة جدولة المدفوعات، أو السحب من تسهيل بنكي. والمدخلات في معظمها داخل الدفاتر: فواتير مفتوحة، وفواتير موردين مفتوحة، وأوامر شراء، ورواتب، وجداول قروض. وبعد ربع السنة تعتمد التوقعات على الافتراضات أكثر.' },
        { h2: 'هل تستخدم الطريقة المباشرة أم غير المباشرة؟' },
        { p: 'استخدم الطريقة المباشرة لتوقعات الأسابيع الثلاثة عشر، لأنها تقدّر مقبوضات ومدفوعات فعلية يمكن تتبعها إلى الفواتير والجداول. أما الطريقة غير المباشرة فتبدأ من الربح وتعدّله بالبنود غير النقدية، وهي أنسب للتخطيط السنوي والقوائم المالية.' },
        { table: {
          caption: 'مقارنة بين الطريقة المباشرة وغير المباشرة في التوقعات النقدية قصيرة الأجل',
          head: ['البُعد', 'الطريقة المباشرة', 'الطريقة غير المباشرة'],
          rows: [
            ['نقطة البداية', 'الرصيد البنكي الافتتاحي', 'ربح الفترة'],
            ['البنود', 'إجمالي المقبوضات والمدفوعات حسب الفئة', 'تعديلات الإهلاك ورأس المال العامل والمستحقات'],
            ['قابلية التتبع', 'كل بند يُتتبع إلى فواتير أو جداول', 'البنود تُتتبع إلى قائمة الدخل وحركة المركز المالي'],
            ['الأفق الأنسب', 'من أسابيع إلى بضعة أشهر', 'من أرباع إلى سنوات'],
            ['من يقرؤها بسهولة', 'الملّاك والخزينة والتشغيل', 'المالية والمراجعون والمستثمرون']
          ]
        } },
        { p: 'والمعيار المحاسبي يشير إلى الاتجاه نفسه في التقارير. فمعيار المحاسبة الدولي {lat}IAS 7{/lat} «قائمة التدفقات النقدية» يسمح بأي من الطريقتين للتدفقات التشغيلية (الفقرة {lat}18{/lat})، لكنه يشجع الطريقة المباشرة (الفقرة {lat}19{/lat})، لأنها تقدّم معلومات قد تفيد في تقدير التدفقات المستقبلية ولا تتوفر في الطريقة غير المباشرة.' },
        { h2: 'كيف تبني توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا من الدفاتر؟' },
        { p: 'تبنيها في ثماني خطوات، تبدأ من الرصيد البنكي المُسوّى وتنتهي برصيد ختامي أسبوعي يُقارن بخط الحد الأدنى للنقد.' },
        { ol: [
          'الرصيد الافتتاحي: خذ الأرصدة البنكية [[blog/bank-reconciliation-controls/|المُسوّاة مع الكشوف]] لكل حساب تستطيع الشركة استخدامه فعلًا، واستبعد الودائع المحجوزة وتأمينات خطابات الضمان.',
          'تحصيلات العملاء: خذ أرصدة العملاء المفتوحة من تقرير أعمار الديون، وضع كل فاتورة في الأسبوع الذي يُتوقع سدادها فيه واقعيًا.',
          'المبيعات الجديدة: أضف التحصيلات المتوقعة من مبيعات لم تُفوتر بعد، من أوامر مؤكدة أو فرص بيع، في بند منفصل حتى يبقى عدم يقينها ظاهرًا.',
          'مدفوعات الموردين: خذ أرصدة الموردين المفتوحة وأوامر الشراء الملتزم بها، مجدولة حسب الشروط المتفق عليها وأيام دورات السداد الفعلية.',
          'الرواتب والتكاليف المتكررة: الرواتب والإيجار والمرافق والاشتراكات، في الأسابيع التي تخرج فيها فعلًا من الحساب.',
          'الضرائب والمدفوعات النظامية: ضريبة القيمة المضافة، والخصم والتحصيل، والتأمينات الاجتماعية، والزكاة أو ضريبة الدخل، حسب تقويم الإقرارات.',
          'التمويل: أقساط القروض، والفوائد، والسحب من التسهيلات، وتمويل الملّاك أو توزيعاتهم.',
          'الرصيد الختامي لكل أسبوع مقارنًا بخط الحد الأدنى للنقد، مع تعليم كل أسبوع ينزل تحته.'
        ] },
        { h3: 'كيف يبدو النموذج؟' },
        { table: {
          caption: 'نموذج توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا: البنود، ومصدر البيانات في {lat}Odoo{/lat}، وقاعدة التوقيت',
          head: ['البند', 'المصدر في {lat}Odoo{/lat}', 'قاعدة التوقيت'],
          rows: [
            ['النقدية الافتتاحية', 'دفاتر البنوك المُسوّاة', 'الرصيد الفعلي في بداية الأسبوع'],
            ['تحصيلات من فواتير قائمة', 'تقرير أعمار أرصدة العملاء', 'تاريخ الاستحقاق مضافًا إليه التأخير المعتاد للعميل'],
            ['تحصيلات من مبيعات جديدة', 'أوامر البيع المؤكدة وفرص البيع', 'تاريخ الفوترة المتوقع مضافًا إليه مدة التحصيل المعتادة، في بند منفصل'],
            ['مدفوعات الموردين', 'تقرير أعمار أرصدة الموردين وأوامر الشراء المفتوحة', 'الشروط المتفق عليها، مرحّلة إلى يوم دورة السداد التالي'],
            ['الرواتب', 'جدول الرواتب', 'مواعيد الصرف الثابتة'],
            ['الإيجار والتكاليف المتكررة', 'الفواتير المتكررة والعقود', 'مواعيد العقود'],
            ['الضرائب والمدفوعات النظامية', 'الإقرارات الضريبية وإقرارات الرواتب', 'المواعيد النظامية'],
            ['التمويل', 'جداول القروض واتفاقيات التسهيلات', 'مواعيد الأقساط والفوائد'],
            ['النقدية الختامية', 'محسوبة', 'الافتتاحية زائد المقبوضات ناقص المدفوعات']
          ]
        } },
        { p: 'وتعيش التوقعات نفسها عادة في جدول بيانات أو أداة تخطيط تُغذّى من تلك التقارير. والمهم أن يُتتبع كل بند إما إلى الدفاتر أو إلى افتراض مكتوب ومسمّى.' },
        { h2: 'كيف تتوقع تحصيلات العملاء بواقعية؟' },
        { p: 'توقّع التحصيلات من سلوك كل عميل الفعلي في السداد، لا من تاريخ الاستحقاق على الفاتورة. ومن واقع خبرتنا، بند التحصيلات هو أكثر ما تخطئ فيه هذه التوقعات، لأن تاريخ الاستحقاق هو ما وافق عليه العميل لا ما يفعله.' },
        { ul: [
          'احسب التأخير المعتاد لكل عميل رئيسي من فواتيره المسددة في الأشهر الأخيرة، وأضفه إلى تاريخ الاستحقاق.',
          'اعتبر الفواتير المتنازع عليها أو القديمة جدًا صفرًا حتى يتأكد موعد سداد.',
          'اعرض كبار العملاء في بنود مستقلة؛ فتأخر سداد واحد من عميل كبير قد يغيّر أدنى نقطة في الربع.',
          'أبقِ المبيعات الجديدة منفصلة، وامنح فرص البيع ثقة أقل من الأوامر المؤكدة.'
        ] },
        { h2: 'كيف تجدول الضرائب والمدفوعات النظامية؟' },
        { p: 'جدول كل دفعة ضريبية أو نظامية في موعد استحقاقها القانوني لفترة إقرارك، وتحقق من هذه المواعيد مع مستشارك الضريبي كل عام. ففي السعودية تنص أدلة ضريبة القيمة المضافة الصادرة عن هيئة الزكاة والضريبة والجمارك ({lat}ZATCA{/lat}) على تقديم الإقرار وسداد صافي الضريبة في موعد لا يتجاوز آخر يوم من الشهر التالي لنهاية الفترة الضريبية، وهي شهرية أو ربع سنوية بحسب حجم المكلف. والزكاة وضريبة الدخل تتبعان الإقرار السنوي، ويشرح مقالنا عن [[blog/zakat-vs-corporate-income-tax-saudi/|الزكاة وضريبة دخل الشركات في السعودية]] أيهما ينطبق. وفي مصر نتناول دورة الإقرار الشهري لضريبة القيمة المضافة في [[blog/egypt-vat-return-odoo/|إعداد إقرار ضريبة القيمة المضافة المصري على {lat}Odoo{/lat}]]؛ وتحقق من الموعد الساري لكل فترة مع مستشارك.' },
        { h2: 'كيف يعمل التحديث الأسبوعي؟' },
        { ol: [
          'استبدل الرصيد الافتتاحي المتوقع بالرصيد الفعلي المُسوّى.',
          'سجّل المقبوضات والمدفوعات الفعلية للأسبوع المنقضي بجانب التوقع.',
          'احذف الأسبوع المنقضي وأضف أسبوعًا ثالث عشر جديدًا.',
          'حدّث أرصدة العملاء والموردين وأوامر الشراء المفتوحة من الدفاتر.',
          'راجع الافتراضات التي أنتجت أكبر الانحرافات.',
          'راجع الأرصدة الختامية وأدنى أسبوع والإجراءات المتفق عليها للأسابيع الضيقة.'
        ] },
        { p: 'ويجب أن يستغرق التحديث ساعات لا أيامًا. وإن طال، فالمدخلات لا تخرج من النظام نظيفة، وهذا يشير غالبًا إلى إقفال متأخر أو دفاتر بنوك غير مُسوّاة.' },
        { h2: 'لماذا تهم مراجعة الانحرافات؟' },
        { p: 'مراجعة الانحرافات تحوّل التوقعات إلى أداة، لأنها تُظهر أي الافتراضات خاطئ وإلى أي حد يمكن الوثوق بالتوقعات. قارن كل أسبوع ما توقعته للأسبوع المنقضي بما حدث فعلًا، بندًا بندًا.' },
        { table: {
          caption: 'أسباب شائعة لانحرافات التوقعات النقدية وما يجب تغييره',
          head: ['الانحراف', 'السبب المعتاد', 'ما يجب تغييره'],
          rows: [
            ['تحصيلات أقل من المتوقع', 'عميل سدد متأخرًا عما افتُرض', 'حدّث التأخير المعتاد لهذا العميل'],
            ['مدفوعات أعلى من المتوقع', 'مورد دُفع له مبكرًا أو ظهرت تكلفة غير مدرجة', 'أضف بند التكلفة، والتزم بأيام دورات السداد'],
            ['دفعة ضريبية مختلفة', 'افتراض فترة أو مبلغ خاطئ', 'اربط البند بالإقرار المقدَّم'],
            ['تأرجح توقيت بلا أثر صافٍ', 'بند انتقل بين أسبوعين', 'دوّنه، ولا حاجة لتغيير الافتراض']
          ]
        } },
        { p: 'أصلح الافتراض لا الرقم وحده. ومع مرور الأسابيع تُظهر هذه المراجعة للملّاك أي أجزاء التوقعات تستحق الثقة.' },
        { h2: 'ما الحد الأدنى للنقد الذي يجب أن تحميه التوقعات؟' },
        { p: 'حدد خط الحد الأدنى للنقد بالمبلغ الذي يغطي مدفوعاتك التي لا مفر منها، كالرواتب والإيجار والضرائب وخدمة الدين، لمدة يختارها الملّاك، مع هامش للتحصيلات الأقل يقينًا. لا يوجد رقم عام؛ المهم أن يكون الخط مكتوبًا ومتفقًا عليه وثابتًا كل أسبوع، فيصبح الأسبوع الذي ينزل تحته سببًا لقرار لا لنقاش.' },
        { h2: 'ما الأخطاء الشائعة؟' },
        { ul: [
          'البدء من توقعات الربح أو الموازنة بدل البنك.',
          'استخدام تواريخ الاستحقاق التعاقدية لتحصيلات العملاء.',
          'فترات شهرية مسماة أسابيع، فتختفي أسابيع الرواتب والضرائب.',
          'نسيان المدفوعات السنوية والربع سنوية مثل التأمين والزكاة وتجديد التراخيص والمكافآت.',
          'عدم مقارنة التوقعات بالفعلي أبدًا، فتتكرر أخطاؤها كل أسبوع.'
        ] },
        { quote: 'الغاية من التوقعات النقدية ليست أن تكون صحيحة، بل أن تخطئ مبكرًا بما يكفي لتفعل شيئًا.' },
        { h2: 'من يملك توقعات الأسابيع الثلاثة عشر؟' },
        { p: 'التوقعات ملك المالية، لكن مدخلاتها تأتي من المبيعات والمشتريات والتشغيل، والقرارات التي تستدعيها ملك الملّاك أو الإدارة. وفي تكليف [[blog/virtual-cfo-vs-full-time-cfo/|المدير المالي الافتراضي]] تُراجع في اجتماع نقدية أسبوعي قصير: الرصيد الختامي لكل أسبوع، وأدنى نقطة في الربع، وانحرافات الأسبوع الماضي، والإجراءات المتفق عليها لحماية الأسابيع الضيقة. ويمكن أن يساعدك [[services/financial-consulting/|فريق الاستشارات المالية في {lat}MFT{/lat}]] في إعداد هذا الاجتماع والتوقعات التي يقوم عليها.' }
      ],
      faq: [
        { q: 'ما توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا؟', a: 'تقدير أسبوعي للمقبوضات والمدفوعات النقدية خلال الأسابيع الثلاثة عشر القادمة، يُبنى بالطريقة المباشرة ويُحدَّث كل أسبوع. ويُظهر الرصيد النقدي المتوقع في نهاية كل أسبوع، ويبرز متى قد يحدث عجز.' },
        { q: 'هل تُبنى توقعات الأسابيع الثلاثة عشر بالطريقة المباشرة أم غير المباشرة؟', a: 'تُفضَّل الطريقة المباشرة عادة، لأنها تقدّر مقبوضات ومدفوعات فعلية يمكن تتبعها إلى الفواتير والجداول. ويشجع معيار {lat}IAS 7{/lat} أيضًا الطريقة المباشرة للتدفقات التشغيلية في القوائم المالية. أما الطريقة غير المباشرة، التي تبدأ من الربح، فأنسب للتخطيط طويل الأجل.' },
        { q: 'كم مرة تُحدَّث توقعات التدفق النقدي لمدة {lat}13{/lat} أسبوعًا؟', a: 'أسبوعيًا. كل أسبوع يُستبدل الأسبوع المنقضي بالفعلي، ويُضاف أسبوع جديد في النهاية، وتُقارن التوقعات بالنتائج الفعلية لتحسين الافتراضات.' },
        { q: 'ما الفرق بين توقعات التدفق النقدي وقائمة التدفقات النقدية؟', a: 'قائمة التدفقات النقدية تعرض حركة نقدية حدثت بالفعل لفترة سابقة وفق {lat}IAS 7{/lat}. أما توقعات التدفق النقدي فتقدّر المقبوضات والمدفوعات المستقبلية لدعم القرار، وهي أداة إدارية لا قائمة مالية.' },
        { q: 'ما الدقة المطلوبة في توقعات الأسابيع الثلاثة عشر؟', a: 'يجب أن تتحسن الدقة خلال الأسابيع الأولى مع تصحيح الافتراضات بمراجعة الانحرافات، وأن تكون الأسابيع القريبة أدق من البعيدة. تابع الفرق بين المتوقع والفعلي للرصيد الختامي كل أسبوع؛ فنمط الأخطاء المتكرر في بند واحد يدلك على موضع العمل.' }
      ],
      sources: [
        { label: 'مؤسسة {lat}IFRS{/lat}، معيار {lat}"IAS 7 Statement of Cash Flows"{/lat} (الفقرتان {lat}18{/lat} و{lat}19{/lat})', url: 'https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/ias7.html' },
        { label: 'هيئة الزكاة والضريبة والجمارك، {lat}"Guideline for Tax Invoicing and Records under VAT Provisions"{/lat} (الإصدار الثالث)', url: 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-for-Tax-Invoicing-and-Records-under-VAT-Provisions.pdf' },
        { label: 'وثائق {lat}Odoo 19.0{/lat}، التسوية البنكية {lat}"Bank reconciliation"{/lat}', url: 'https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html' }
      ]
    }
  ]
};
