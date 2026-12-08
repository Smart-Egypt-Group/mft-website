#!/usr/bin/env python3
"""Generate the downloadable templates in src/assets/templates/ (AR + EN).

Run: python3 scripts/make-templates.py   (needs openpyxl and python-docx)
The files are committed; re-run after editing the content below. Templates are starting
points: no client data, no figures, no regulatory claims beyond "align with the rules that apply".
"""
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.datavalidation import DataValidation
from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'assets', 'templates')
os.makedirs(OUT, exist_ok=True)
NAVY = '101B3A'
HEAD = Font(bold=True, color='FFFFFF')
FILL = PatternFill('solid', fgColor=NAVY)


def sheet(ws, headers, rows, widths, rtl):
    ws.sheet_view.rightToLeft = rtl
    ws.append(headers)
    for c in ws[1]:
        c.font = HEAD
        c.fill = FILL
        c.alignment = Alignment(wrap_text=True, vertical='center')
    for r in rows:
        ws.append(list(r))
    for i, w in enumerate(widths):
        ws.column_dimensions[chr(65 + i)].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment = Alignment(wrap_text=True, vertical='top')
    ws.freeze_panes = 'A2'


def notes(wb, title, lines, rtl):
    ws = wb.create_sheet(title)
    ws.sheet_view.rightToLeft = rtl
    for l in lines:
        ws.append([l])
    ws.column_dimensions['A'].width = 110
    ws['A1'].font = Font(bold=True, size=13)


# ---------- Chart of accounts ----------
COA = [
    # code, en name, ar name, odoo type, country (both/eg/sa)
    ('1', 'Assets', 'الأصول', 'View (group)', 'both'),
    ('11', 'Non-current assets', 'الأصول غير المتداولة', 'View (group)', 'both'),
    ('1101', 'Property, plant and equipment', 'العقارات والآلات والمعدات', 'View (group)', 'both'),
    ('110101', 'Land', 'أراضٍ', 'Fixed Assets', 'both'),
    ('110102', 'Buildings', 'مبانٍ', 'Fixed Assets', 'both'),
    ('110103', 'Machinery and equipment', 'آلات ومعدات', 'Fixed Assets', 'both'),
    ('110104', 'Vehicles', 'وسائل نقل', 'Fixed Assets', 'both'),
    ('110105', 'Furniture and IT equipment', 'أثاث وأجهزة حاسب', 'Fixed Assets', 'both'),
    ('1102', 'Accumulated depreciation', 'مجمع الإهلاك', 'View (group)', 'both'),
    ('110201', 'Accumulated depreciation: buildings', 'مجمع إهلاك المباني', 'Fixed Assets', 'both'),
    ('110202', 'Accumulated depreciation: machinery', 'مجمع إهلاك الآلات', 'Fixed Assets', 'both'),
    ('1103', 'Intangible assets', 'الأصول غير الملموسة', 'Non-current Assets', 'both'),
    ('1104', 'Right-of-use assets', 'أصول حق الاستخدام', 'Non-current Assets', 'both'),
    ('12', 'Current assets', 'الأصول المتداولة', 'View (group)', 'both'),
    ('1201', 'Inventory', 'المخزون', 'View (group)', 'both'),
    ('120101', 'Raw materials', 'خامات', 'Current Assets', 'both'),
    ('120102', 'Finished goods', 'إنتاج تام', 'Current Assets', 'both'),
    ('120103', 'Goods for resale', 'بضاعة بغرض البيع', 'Current Assets', 'both'),
    ('120104', 'Stock interim (received not billed)', 'مخزون وسيط (مستلم غير مفوتر)', 'Current Assets', 'both'),
    ('1202', 'Trade receivables', 'العملاء', 'Receivable', 'both'),
    ('1203', 'Notes receivable', 'أوراق القبض', 'Receivable', 'both'),
    ('1204', 'Prepayments and other receivables', 'مصروفات مقدمة وأرصدة مدينة أخرى', 'Current Assets', 'both'),
    ('120401', 'Advances to suppliers', 'دفعات مقدمة للموردين', 'Current Assets', 'both'),
    ('120402', 'Employee advances', 'سلف العاملين', 'Current Assets', 'both'),
    ('1205', 'Tax receivables', 'أرصدة ضريبية مدينة', 'View (group)', 'both'),
    ('120501', 'Input VAT (14%)', 'ضريبة القيمة المضافة على المدخلات (14%)', 'Current Assets', 'eg'),
    ('120501', 'Input VAT (15%)', 'ضريبة القيمة المضافة على المدخلات (15%)', 'Current Assets', 'sa'),
    ('120502', 'Withholding tax deducted by customers (Form 41)', 'ضريبة خصم وتحصيل لدى العملاء (نموذج 41)', 'Current Assets', 'eg'),
    ('120503', 'Advance tax payments', 'دفعات مقدمة من الضريبة', 'Current Assets', 'eg'),
    ('1206', 'Cash and cash equivalents', 'النقدية وما في حكمها', 'View (group)', 'both'),
    ('120601', 'Bank: main account', 'البنك: الحساب الرئيسي', 'Bank and Cash', 'both'),
    ('120602', 'Cash on hand', 'الخزينة', 'Bank and Cash', 'both'),
    ('120603', 'Outstanding receipts', 'مقبوضات تحت التحصيل', 'Current Assets', 'both'),
    ('120604', 'Outstanding payments', 'مدفوعات تحت الصرف', 'Current Assets', 'both'),
    ('2', 'Liabilities', 'الالتزامات', 'View (group)', 'both'),
    ('21', 'Non-current liabilities', 'الالتزامات غير المتداولة', 'View (group)', 'both'),
    ('2101', 'Long-term loans', 'قروض طويلة الأجل', 'Non-current Liabilities', 'both'),
    ('2102', 'Lease liabilities (non-current)', 'التزامات عقود الإيجار (غير متداولة)', 'Non-current Liabilities', 'both'),
    ('2103', 'End-of-service benefits provision', 'مخصص مكافأة نهاية الخدمة', 'Non-current Liabilities', 'sa'),
    ('22', 'Current liabilities', 'الالتزامات المتداولة', 'View (group)', 'both'),
    ('2201', 'Trade payables', 'الموردون', 'Payable', 'both'),
    ('2202', 'Notes payable', 'أوراق الدفع', 'Payable', 'both'),
    ('2203', 'Accrued expenses', 'مصروفات مستحقة', 'Current Liabilities', 'both'),
    ('2204', 'Customer advances', 'دفعات مقدمة من العملاء', 'Current Liabilities', 'both'),
    ('2205', 'Tax payables', 'أرصدة ضريبية دائنة', 'View (group)', 'both'),
    ('220501', 'Output VAT (14%)', 'ضريبة القيمة المضافة على المخرجات (14%)', 'Current Liabilities', 'eg'),
    ('220501', 'Output VAT (15%)', 'ضريبة القيمة المضافة على المخرجات (15%)', 'Current Liabilities', 'sa'),
    ('220502', 'VAT settlement account', 'حساب تسوية ضريبة القيمة المضافة', 'Current Liabilities', 'both'),
    ('220503', 'Withholding tax payable (Form 41)', 'ضريبة خصم وتحصيل مستحقة (نموذج 41)', 'Current Liabilities', 'eg'),
    ('220503', 'Withholding tax payable (non-residents)', 'ضريبة استقطاع مستحقة (غير المقيمين)', 'Current Liabilities', 'sa'),
    ('220504', 'Payroll tax payable', 'ضريبة كسب العمل المستحقة', 'Current Liabilities', 'eg'),
    ('220505', 'Corporate income tax payable', 'ضريبة الدخل المستحقة', 'Current Liabilities', 'eg'),
    ('220505', 'Zakat payable', 'الزكاة المستحقة', 'Current Liabilities', 'sa'),
    ('2206', 'Social insurance payable', 'التأمينات الاجتماعية المستحقة', 'Current Liabilities', 'both'),
    ('2207', 'Short-term loans and overdrafts', 'قروض قصيرة الأجل وسحب على المكشوف', 'Current Liabilities', 'both'),
    ('3', 'Equity', 'حقوق الملكية', 'View (group)', 'both'),
    ('31', 'Share capital', 'رأس المال', 'Equity', 'both'),
    ('32', 'Statutory reserve', 'الاحتياطي النظامي (القانوني)', 'Equity', 'both'),
    ('33', 'Retained earnings', 'الأرباح المرحلة', 'Equity', 'both'),
    ('34', 'Current year earnings', 'أرباح العام', 'Current Year Earnings', 'both'),
    ('35', "Partners' current accounts", 'جاري الشركاء', 'Equity', 'both'),
    ('4', 'Revenue', 'الإيرادات', 'View (group)', 'both'),
    ('41', 'Sales of goods', 'مبيعات البضائع', 'Income', 'both'),
    ('42', 'Revenue from services', 'إيرادات الخدمات', 'Income', 'both'),
    ('43', 'Sales returns and discounts', 'مردودات ومسموحات المبيعات', 'Income', 'both'),
    ('44', 'Other income', 'إيرادات أخرى', 'Other Income', 'both'),
    ('5', 'Cost of sales', 'تكلفة المبيعات', 'View (group)', 'both'),
    ('51', 'Cost of goods sold', 'تكلفة البضاعة المباعة', 'Cost of Revenue', 'both'),
    ('52', 'Inventory differences and write-downs', 'فروق جرد وتخفيض المخزون', 'Cost of Revenue', 'both'),
    ('53', 'Direct labour', 'أجور مباشرة', 'Cost of Revenue', 'both'),
    ('6', 'Operating expenses', 'المصروفات التشغيلية', 'View (group)', 'both'),
    ('61', 'Salaries and wages', 'الرواتب والأجور', 'Expenses', 'both'),
    ('62', 'Social insurance (employer share)', 'حصة المنشأة في التأمينات الاجتماعية', 'Expenses', 'both'),
    ('63', 'Rent', 'الإيجار', 'Expenses', 'both'),
    ('64', 'Utilities and communications', 'المرافق والاتصالات', 'Expenses', 'both'),
    ('65', 'Professional fees', 'أتعاب مهنية', 'Expenses', 'both'),
    ('66', 'Depreciation and amortisation', 'الإهلاك والاستهلاك', 'Depreciation', 'both'),
    ('67', 'Marketing and advertising', 'الدعاية والإعلان', 'Expenses', 'both'),
    ('68', 'Bank charges', 'مصروفات بنكية', 'Expenses', 'both'),
    ('69', 'Non-recoverable VAT', 'ضريبة قيمة مضافة غير قابلة للخصم', 'Expenses', 'both'),
    ('7', 'Other expenses and finance costs', 'مصروفات أخرى وتكاليف تمويل', 'View (group)', 'both'),
    ('71', 'Interest and finance costs', 'فوائد وتكاليف تمويل', 'Expenses', 'both'),
    ('72', 'Foreign exchange differences', 'فروق العملة', 'Expenses', 'both'),
    ('73', 'Provisions', 'المخصصات', 'Expenses', 'both'),
    ('74', 'Income tax expense', 'مصروف ضريبة الدخل', 'Expenses', 'eg'),
    ('74', 'Zakat expense', 'مصروف الزكاة', 'Expenses', 'sa'),
]

COA_TXT = {
    'en': {
        'headers': ['Code', 'Account name', 'Arabic name', 'Odoo account type', 'Reconcile', 'Notes'],
        'eg': 'Egypt', 'sa': 'Saudi Arabia',
        'notes': ['How to use this chart of accounts',
                  'A starting structure for a trading or services company on Odoo. Adapt it to your activity before importing.',
                  'Numbering: 1 digit = class, 2 = group, 4 = sub-group, 6 = posting account. Leave gaps so you can add accounts later.',
                  '"View (group)" rows are Odoo account groups, not posting accounts: create them under Accounting > Configuration > Account Groups.',
                  'Receivable and Payable accounts must allow reconciliation in Odoo; so should outstanding receipts and payments.',
                  'Tax accounts differ by country: use the Egypt sheet or the Saudi sheet. Check rates and accounts with your tax adviser.',
                  'Prefer analytic accounts for branches, projects and cost centres instead of multiplying ledger accounts.',
                  'This template is a starting point, not advice. Source: MFT practice. Free to use and adapt.']},
    'ar': {
        'headers': ['الكود', 'اسم الحساب', 'الاسم بالإنجليزية', 'نوع الحساب في أودو', 'قابل للتسوية', 'ملاحظات'],
        'eg': 'مصر', 'sa': 'السعودية',
        'notes': ['طريقة استخدام شجرة الحسابات',
                  'هيكل مبدئي لشركة تجارية أو خدمية على أودو. عدّله على نشاطك قبل الاستيراد.',
                  'الترقيم: رقم واحد للتصنيف، رقمان للمجموعة، أربعة للمجموعة الفرعية، ستة لحساب الترحيل. اترك فراغات لإضافة حسابات لاحقًا.',
                  'صفوف «View (group)» مجموعات حسابات في أودو وليست حسابات ترحيل: أنشئها من المحاسبة > الإعدادات > مجموعات الحسابات.',
                  'حسابات العملاء والموردين يجب أن تسمح بالتسوية في أودو، وكذلك المقبوضات والمدفوعات تحت التحصيل.',
                  'حسابات الضرائب تختلف بين البلدين: استخدم ورقة مصر أو ورقة السعودية، وراجع النسب والحسابات مع مستشارك الضريبي.',
                  'استخدم الحسابات التحليلية للفروع والمشروعات ومراكز التكلفة بدل تكثير حسابات الأستاذ.',
                  'هذا القالب نقطة بداية وليس استشارة. المصدر: ممارسة MFT. مجاني للاستخدام والتعديل.']},
}


def make_coa(lang):
    T = COA_TXT[lang]
    rtl = lang == 'ar'
    wb = Workbook()
    wb.remove(wb.active)
    notes(wb, 'Read me' if lang == 'en' else 'اقرأ أولًا', T['notes'], rtl)
    for country in ('eg', 'sa'):
        ws = wb.create_sheet(T[country])
        rows = []
        for code, en, ar, typ, c in COA:
            if c not in ('both', country):
                continue
            rec = 'Yes' if typ in ('Receivable', 'Payable') or code in ('120603', '120604') else ''
            if lang == 'ar':
                rec = 'نعم' if rec else ''
                rows.append((code, ar, en, typ, rec, ''))
            else:
                rows.append((code, en, ar, typ, rec, ''))
        sheet(ws, T['headers'], rows, [10, 44, 44, 24, 12, 30], rtl)
        for r in range(2, len(rows) + 2):
            if ws.cell(r, 4).value == 'View (group)':
                for c in range(1, 7):
                    ws.cell(r, c).font = Font(bold=True)
    wb.save(os.path.join(OUT, f'chart-of-accounts-egypt-saudi-{lang}.xlsx'))


# ---------- Year-end close checklist ----------
CLOSE = [
    # phase, en task, ar task, en evidence, ar evidence
    ('1', 'Agree the close calendar, owners and cut-off dates with all departments', 'اعتماد جدول الإقفال والمسؤولين وتواريخ القطع مع كل الإدارات', 'Approved close calendar', 'جدول إقفال معتمد'),
    ('1', 'Plan the physical inventory count and instructions', 'التخطيط للجرد الفعلي وتعليماته', 'Count instructions, teams, sheets', 'تعليمات الجرد والفرق والكشوف'),
    ('1', 'Confirm the list of related parties and intercompany balances', 'تأكيد قائمة الأطراف ذات العلاقة والأرصدة بين الشركات', 'Related-party list', 'قائمة الأطراف ذات العلاقة'),
    ('2', 'Post all sales invoices, credit notes and receipts for the year', 'ترحيل كل فواتير المبيعات والإشعارات الدائنة والمقبوضات عن السنة', 'Sales register vs e-invoicing portal', 'سجل المبيعات مقابل منظومة الفاتورة الإلكترونية'),
    ('2', 'Post all supplier bills and accrue goods received not billed', 'ترحيل كل فواتير الموردين وإثبات المستلم غير المفوتر', 'GRNI listing', 'كشف المستلم غير المفوتر'),
    ('2', 'Reconcile every bank and cash account at year end', 'مطابقة كل الحسابات البنكية والخزائن في نهاية السنة', 'Bank reconciliations, bank confirmations', 'التسويات البنكية وشهادات البنوك'),
    ('2', 'Reconcile customer and supplier sub-ledgers to the control accounts', 'مطابقة دفاتر العملاء والموردين مع الحسابات الإجمالية', 'Aged listings agreeing to the ledger', 'أعمار الديون مطابقة للأستاذ'),
    ('2', 'Count inventory, investigate differences and post adjustments', 'جرد المخزون وتحليل الفروق وترحيل التسويات', 'Signed count sheets, difference analysis', 'كشوف جرد موقعة وتحليل الفروق'),
    ('2', 'Check cut-off of sales, purchases and stock moves around year end', 'فحص قطع المبيعات والمشتريات وحركة المخزون حول نهاية السنة', 'Cut-off test listing', 'كشف اختبار القطع'),
    ('3', 'Run depreciation and review the fixed asset register', 'احتساب الإهلاك ومراجعة سجل الأصول الثابتة', 'Asset register agreeing to the ledger', 'سجل أصول مطابق للأستاذ'),
    ('3', 'Book accruals, prepayments and deferred revenue', 'إثبات المستحقات والمقدمات والإيرادات المؤجلة', 'Accrual schedules', 'جداول المستحقات'),
    ('3', 'Review provisions: doubtful debts, slow-moving stock, end of service, claims', 'مراجعة المخصصات: الديون المشكوك فيها، المخزون الراكد، نهاية الخدمة، المطالبات', 'Provision calculations', 'حسابات المخصصات'),
    ('3', 'Revalue foreign currency balances at the closing rate', 'إعادة تقييم الأرصدة بالعملات الأجنبية بسعر الإقفال', 'FX revaluation report', 'تقرير إعادة التقييم'),
    ('3', 'Reconcile intercompany balances and eliminate where needed', 'مطابقة الأرصدة بين الشركات واستبعادها عند الحاجة', 'Intercompany confirmations', 'تأكيدات الأرصدة بين الشركات'),
    ('4', 'Reconcile VAT returns for the year to the ledger and the e-invoicing data', 'مطابقة إقرارات القيمة المضافة عن السنة مع الدفاتر وبيانات الفوترة الإلكترونية', 'VAT reconciliation', 'مطابقة القيمة المضافة'),
    ('4', 'Reconcile withholding and payroll taxes to filed returns', 'مطابقة ضرائب الخصم/الاستقطاع والمرتبات مع الإقرارات المقدمة', 'Tax reconciliations', 'مطابقات ضريبية'),
    ('4', 'Prepare the income tax or zakat computation and book the charge', 'إعداد احتساب ضريبة الدخل أو الزكاة وإثبات المصروف', 'Tax / zakat computation', 'احتساب الضريبة أو الزكاة'),
    ('5', 'Review the trial balance: unusual balances, suspense accounts, sign errors', 'مراجعة ميزان المراجعة: الأرصدة غير المعتادة والحسابات المعلقة وأخطاء الإشارة', 'Reviewed trial balance', 'ميزان مراجعة تمت مراجعته'),
    ('5', 'Review manual journal entries posted near year end', 'مراجعة القيود اليدوية المرحلة قرب نهاية السنة', 'Journal entry review log', 'سجل مراجعة القيود'),
    ('5', 'Draft financial statements and notes; analytical review vs prior year', 'إعداد مسودة القوائم المالية والإيضاحات والمراجعة التحليلية مقارنة بالسنة السابقة', 'Draft statements, variance analysis', 'مسودة القوائم وتحليل الفروق'),
    ('5', 'Prepare the auditor request list (PBC) with references', 'تجهيز قائمة طلبات المراجع بمراجعها', 'PBC folder', 'ملف طلبات المراجع'),
    ('5', 'Set the lock date in Odoo after sign-off', 'ضبط تاريخ القفل في أودو بعد الاعتماد', 'Lock date screenshot', 'لقطة شاشة لتاريخ القفل'),
]
CLOSE_TXT = {
    'en': {'sheet': 'Close checklist', 'headers': ['#', 'Phase', 'Task', 'Owner', 'Due date', 'Status', 'Evidence required', 'Reviewer', 'Notes'],
           'phases': {'1': 'Plan', '2': 'Transactions and balances', '3': 'Adjustments', '4': 'Tax', '5': 'Review and lock'},
           'status': '"Not started,In progress,Done,N/A"',
           'notes': ['Year-end close checklist', 'Fill owner, due date and reviewer for each task. Keep the evidence in a folder named by task number.', 'Adapt tasks to your business. Taxes differ between Egypt (income tax, Form 41) and Saudi Arabia (zakat or income tax, withholding).', 'Related article: Year-end close checklist for Egypt and Saudi Arabia (MFT Insights).', 'Template: MFT practice. Free to use and adapt.']},
    'ar': {'sheet': 'قائمة الإقفال', 'headers': ['#', 'المرحلة', 'المهمة', 'المسؤول', 'الموعد', 'الحالة', 'الدليل المطلوب', 'المراجع', 'ملاحظات'],
           'phases': {'1': 'التخطيط', '2': 'المعاملات والأرصدة', '3': 'التسويات', '4': 'الضرائب', '5': 'المراجعة والقفل'},
           'status': '"لم تبدأ,جارية,تمت,لا تنطبق"',
           'notes': ['قائمة الإقفال السنوي', 'املأ المسؤول والموعد والمراجع لكل مهمة، واحفظ الأدلة في مجلد باسم رقم المهمة.', 'عدّل المهام على نشاطك. الضرائب تختلف بين مصر (ضريبة الدخل ونموذج 41) والسعودية (الزكاة أو ضريبة الدخل والاستقطاع).', 'مقالة ذات صلة: قائمة الإقفال السنوي لمصر والسعودية (مدونة MFT).', 'القالب: ممارسة MFT. مجاني للاستخدام والتعديل.']},
}


def make_close(lang):
    T = CLOSE_TXT[lang]
    rtl = lang == 'ar'
    wb = Workbook()
    wb.remove(wb.active)
    notes(wb, 'Read me' if lang == 'en' else 'اقرأ أولًا', T['notes'], rtl)
    ws = wb.create_sheet(T['sheet'])
    rows = []
    for i, (ph, en, ar, ev_en, ev_ar) in enumerate(CLOSE, 1):
        rows.append((i, T['phases'][ph], en if lang == 'en' else ar, '', '', '', ev_en if lang == 'en' else ev_ar, '', ''))
    sheet(ws, T['headers'], rows, [5, 20, 60, 16, 12, 14, 34, 16, 24], rtl)
    dv = DataValidation(type='list', formula1=T['status'], allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(f'F2:F{len(rows) + 1}')
    wb.save(os.path.join(OUT, f'year-end-close-checklist-{lang}.xlsx'))


# ---------- Inventory count audit program ----------
INV = [
    ('before', 'Obtain and review the count instructions: cut-off, teams, tagging, recounts, damaged and third-party stock', 'الحصول على تعليمات الجرد ومراجعتها: القطع، الفرق، الترقيم، إعادة العد، التالف ومخزون الغير'),
    ('before', 'Agree the count date and locations, including stock at third parties and in transit', 'الاتفاق على تاريخ الجرد ومواقعه، بما فيها المخزون لدى الغير وفي الطريق'),
    ('before', 'Freeze stock movements in Odoo during the count, or define how movements are recorded', 'إيقاف حركة المخزون في أودو أثناء الجرد، أو تحديد طريقة تسجيل الحركة'),
    ('before', 'Print or prepare count sheets without system quantities (blind count)', 'طباعة أو تجهيز كشوف الجرد بدون الكميات الدفترية (جرد أعمى)'),
    ('during', 'Observe that count teams follow the instructions and are independent of stock custody', 'ملاحظة التزام فرق الجرد بالتعليمات واستقلالها عن أمناء المخازن'),
    ('during', 'Test counts: floor to sheet (completeness) on a sample of items', 'عد اختباري من الرف إلى الكشف (الاكتمال) لعينة من الأصناف'),
    ('during', 'Test counts: sheet to floor (existence) on a sample, weighted to high-value items', 'عد اختباري من الكشف إلى الرف (الوجود) لعينة، مع التركيز على الأصناف عالية القيمة'),
    ('during', 'Record the last receiving and dispatch documents for cut-off', 'تسجيل آخر مستندات استلام وصرف لاختبار القطع'),
    ('during', 'Identify damaged, obsolete and slow-moving items and note their condition', 'تحديد الأصناف التالفة والمتقادمة والراكدة وتوثيق حالتها'),
    ('during', 'Control the count sheets: numbered, all returned, signed by counters and supervisor', 'السيطرة على كشوف الجرد: مرقمة، مستردة بالكامل، موقعة من العدّادين والمشرف'),
    ('after', 'Agree final count quantities to the Odoo inventory adjustment', 'مطابقة كميات الجرد النهائية مع تسوية المخزون في أودو'),
    ('after', 'Analyse count differences by item and value; investigate the significant ones before posting', 'تحليل فروق الجرد بالصنف والقيمة، والتحقق من الجوهري منها قبل الترحيل'),
    ('after', 'Test cut-off: receipts and dispatches before and after the count date are in the right period', 'اختبار القطع: الاستلام والصرف قبل وبعد تاريخ الجرد في الفترة الصحيحة'),
    ('after', 'Roll forward or back if the count date is not the year end', 'التسوية للأمام أو للخلف إذا لم يكن تاريخ الجرد هو نهاية السنة'),
    ('after', 'Test valuation: cost method (FIFO/AVCO), landed costs, and net realisable value for slow-moving items', 'اختبار التقييم: طريقة التكلفة، تكاليف الشحن والتخليص، وصافي القيمة البيعية للراكد'),
    ('after', 'Obtain confirmations for stock held by third parties', 'الحصول على مصادقات للمخزون لدى الغير'),
    ('after', 'Document conclusions and report control weaknesses to management', 'توثيق النتائج وإبلاغ الإدارة بنقاط ضعف الرقابة'),
]
INV_TXT = {
    'en': {'sheet': 'Audit program', 'stages': {'before': 'Before the count', 'during': 'During the count', 'after': 'After the count'},
           'headers': ['#', 'Stage', 'Procedure', 'Done by', 'Date', 'Working paper ref.', 'Result / exceptions'],
           'sample_headers': ['Item code', 'Description', 'Location', 'Odoo qty', 'Counted qty', 'Difference', 'Unit cost', 'Value difference', 'Direction (floor to sheet / sheet to floor)', 'Comment'],
           'sample': 'Test counts',
           'notes': ['Physical inventory count audit program', 'For internal auditors, finance teams preparing for the external auditor, and owners who want an independent count.', 'Use the "Test counts" sheet for your sample. Value difference = difference x unit cost (formula included).', 'Reference: ISA 501 (attendance at physical inventory counting) for auditors; adapt procedures to your risk.', 'Template: MFT practice. Free to use and adapt.']},
    'ar': {'sheet': 'برنامج المراجعة', 'stages': {'before': 'قبل الجرد', 'during': 'أثناء الجرد', 'after': 'بعد الجرد'},
           'headers': ['#', 'المرحلة', 'الإجراء', 'المنفذ', 'التاريخ', 'مرجع ورقة العمل', 'النتيجة والاستثناءات'],
           'sample_headers': ['كود الصنف', 'الوصف', 'الموقع', 'الكمية في أودو', 'الكمية المعدودة', 'الفرق', 'تكلفة الوحدة', 'فرق القيمة', 'الاتجاه (من الرف إلى الكشف / من الكشف إلى الرف)', 'تعليق'],
           'sample': 'العد الاختباري',
           'notes': ['برنامج مراجعة الجرد الفعلي للمخزون', 'للمراجعين الداخليين، وفرق المالية التي تستعد للمراجع الخارجي، وأصحاب الشركات الذين يريدون جردًا مستقلًا.', 'استخدم ورقة «العد الاختباري» لعينتك. فرق القيمة = الفرق × تكلفة الوحدة (المعادلة موجودة).', 'مرجع: معيار المراجعة الدولي 501 (حضور الجرد الفعلي) للمراجعين؛ عدّل الإجراءات حسب المخاطر.', 'القالب: ممارسة MFT. مجاني للاستخدام والتعديل.']},
}


def make_inv(lang):
    T = INV_TXT[lang]
    rtl = lang == 'ar'
    wb = Workbook()
    wb.remove(wb.active)
    notes(wb, 'Read me' if lang == 'en' else 'اقرأ أولًا', T['notes'], rtl)
    ws = wb.create_sheet(T['sheet'])
    rows = [(i, T['stages'][st], en if lang == 'en' else ar, '', '', '', '') for i, (st, en, ar) in enumerate(INV, 1)]
    sheet(ws, T['headers'], rows, [5, 18, 70, 14, 12, 16, 30], rtl)
    ws2 = wb.create_sheet(T['sample'])
    sheet(ws2, T['sample_headers'], [], [12, 30, 14, 12, 14, 12, 12, 16, 30, 24], rtl)
    for r in range(2, 42):
        ws2.cell(r, 6).value = f'=IF(OR(D{r}="",E{r}=""),"",E{r}-D{r})'
        ws2.cell(r, 8).value = f'=IF(OR(F{r}="",G{r}=""),"",F{r}*G{r})'
    wb.save(os.path.join(OUT, f'inventory-count-audit-program-{lang}.xlsx'))


# ---------- Audit committee charter (docx) ----------
CHARTER = {
    'en': {
        'title': 'Audit Committee Charter (model)',
        'intro': 'A model to adapt. Align every clause with the rules that apply to your company (for example the Companies Law and Capital Market Authority Corporate Governance Regulations in Saudi Arabia, or the Financial Regulatory Authority rules and the Egyptian Corporate Governance Code in Egypt) and with your articles of association. Text in [brackets] is to be completed.',
        'sections': [
            ('1. Purpose', ['The Audit Committee (the Committee) assists the Board of Directors of [Company name] (the Company) in overseeing the integrity of financial reporting, the effectiveness of internal control and risk management, the internal audit function, the external auditor, and compliance with laws and regulations.']),
            ('2. Composition', ['The Committee has [three to five] members appointed by [the General Assembly / the Board] for [term].', 'Members are non-executive; [at least one / the majority] are independent as defined by the applicable regulations.', 'At least one member has recent and relevant experience in accounting or finance.', 'The Committee chair is an independent member and is not the Board chair.', 'The Company secretary or another person named by the Committee acts as secretary.']),
            ('3. Authority', ['The Committee may access all records, information and staff it needs, and may require any employee or officer to attend its meetings.', 'The Committee may obtain independent professional advice at the Company’s expense within a budget approved by the Board.', 'The Committee may meet the internal and external auditors without management present.']),
            ('4. Responsibilities', []),
            ('4.1 Financial reporting', ['Review the interim and annual financial statements before Board approval, including significant judgements, estimates, accounting policies and unusual transactions.', 'Review the external auditor’s findings and management’s responses.']),
            ('4.2 Internal control and risk management', ['Review the design and effectiveness of internal control over financial reporting, including information system controls.', 'Review the risk management framework and the main risks reported by management.', 'Oversee the whistleblowing arrangements and the follow-up of reported concerns.']),
            ('4.3 Internal audit', ['Approve the internal audit charter and the risk-based annual internal audit plan.', 'Review internal audit reports, the implementation of agreed actions and the resources of the function.', 'Recommend the appointment, evaluation and removal of the head of internal audit; ensure the function’s independence.']),
            ('4.4 External auditor', ['Recommend to the Board the appointment, fees and removal of the external auditor.', 'Assess the auditor’s independence, objectivity and the effectiveness of the audit, including any non-audit services.', 'Review the audit plan, the management letter and the auditor’s communications.']),
            ('4.5 Compliance', ['Review reports on compliance with laws, regulations and tax obligations, and the results of reviews by regulators.', 'Review related-party transactions and conflicts of interest as required by the applicable regulations.']),
            ('5. Meetings', ['The Committee meets at least [four] times a year, and whenever the chair or [two] members request.', 'Quorum: [the majority of members]. Decisions by majority; the chair has the casting vote [if permitted].', 'Minutes are kept for every meeting, signed by the chair and the secretary, and shared with the Board.']),
            ('6. Reporting', ['The Committee chair reports to the Board after each meeting.', 'The Committee prepares an annual report on its work and its opinion on the adequacy of internal control, for the Board and [the General Assembly].']),
            ('7. Evaluation and review of the charter', ['The Committee evaluates its performance annually.', 'The Committee reviews this charter [annually] and recommends changes to the Board.']),
            ('Approval', ['Approved by [the Board / the General Assembly] on [date].']),
        ],
        'foot': 'Model prepared by MFT (Modern Financial Technology). Free to use and adapt. It is not legal advice.'
    },
    'ar': {
        'title': 'ميثاق لجنة المراجعة (نموذج)',
        'intro': 'نموذج للتعديل. وائم كل بند مع الأنظمة التي تنطبق على شركتك (مثل نظام الشركات ولائحة حوكمة الشركات الصادرة عن هيئة السوق المالية في السعودية، أو قواعد الهيئة العامة للرقابة المالية ودليل حوكمة الشركات في مصر) ومع النظام الأساسي للشركة. النص بين [أقواس] يُستكمل.',
        'sections': [
            ('1. الغرض', ['تساعد لجنة المراجعة (اللجنة) مجلس إدارة [اسم الشركة] (الشركة) في الإشراف على سلامة التقارير المالية، وفاعلية الرقابة الداخلية وإدارة المخاطر، ووظيفة المراجعة الداخلية (التدقيق الداخلي)، والمراجع الخارجي، والالتزام بالأنظمة واللوائح.']),
            ('2. التكوين', ['تتكون اللجنة من [ثلاثة إلى خمسة] أعضاء تعيّنهم [الجمعية العامة / مجلس الإدارة] لمدة [المدة].', 'الأعضاء غير تنفيذيين، و[عضو واحد على الأقل / الأغلبية] مستقلون وفق التعريف في اللوائح المنطبقة.', 'عضو واحد على الأقل لديه خبرة حديثة وذات صلة في المحاسبة أو المالية.', 'رئيس اللجنة عضو مستقل وليس رئيس مجلس الإدارة.', 'يتولى أمانة اللجنة أمين سر الشركة أو من تسميه اللجنة.']),
            ('3. الصلاحيات', ['للجنة حق الاطلاع على جميع السجلات والمعلومات والعاملين الذين تحتاجهم، وطلب حضور أي موظف أو مسؤول اجتماعاتها.', 'للجنة الاستعانة بمستشارين مهنيين مستقلين على نفقة الشركة في حدود ميزانية يعتمدها المجلس.', 'للجنة الاجتماع بالمراجع الداخلي والمراجع الخارجي دون حضور الإدارة.']),
            ('4. المسؤوليات', []),
            ('4.1 التقارير المالية', ['دراسة القوائم المالية الأولية والسنوية قبل عرضها على المجلس، بما فيها التقديرات والاجتهادات الجوهرية والسياسات المحاسبية والمعاملات غير المعتادة.', 'دراسة ملاحظات المراجع الخارجي وردود الإدارة عليها.']),
            ('4.2 الرقابة الداخلية وإدارة المخاطر', ['دراسة تصميم وفاعلية الرقابة الداخلية على التقارير المالية، بما فيها ضوابط نظم المعلومات.', 'دراسة إطار إدارة المخاطر والمخاطر الرئيسية التي تعرضها الإدارة.', 'الإشراف على ترتيبات الإبلاغ عن المخالفات ومتابعة ما يُبلَّغ عنه.']),
            ('4.3 المراجعة الداخلية', ['اعتماد ميثاق المراجعة الداخلية وخطتها السنوية المبنية على المخاطر.', 'دراسة تقارير المراجعة الداخلية ومتابعة تنفيذ الإجراءات المتفق عليها، وموارد الوظيفة.', 'التوصية بتعيين رئيس المراجعة الداخلية وتقييمه وعزله، وضمان استقلال الوظيفة.']),
            ('4.4 المراجع الخارجي', ['التوصية للمجلس بتعيين المراجع الخارجي وتحديد أتعابه وعزله.', 'تقييم استقلال المراجع وموضوعيته وفاعلية المراجعة، بما في ذلك أي خدمات غير المراجعة.', 'دراسة خطة المراجعة وخطاب الإدارة ومراسلات المراجع.']),
            ('4.5 الالتزام', ['دراسة تقارير الالتزام بالأنظمة واللوائح والالتزامات الضريبية، ونتائج فحوص الجهات الرقابية.', 'دراسة معاملات الأطراف ذات العلاقة وتعارض المصالح وفق ما تتطلبه اللوائح المنطبقة.']),
            ('5. الاجتماعات', ['تجتمع اللجنة [أربع] مرات على الأقل سنويًا، وكلما طلب الرئيس أو [عضوان].', 'النصاب: [أغلبية الأعضاء]. تصدر القرارات بالأغلبية، ويرجّح صوت الرئيس [إن جاز ذلك].', 'تُحفظ محاضر لكل اجتماع يوقعها الرئيس وأمين السر، وتُرفع للمجلس.']),
            ('6. التقارير', ['يرفع رئيس اللجنة تقريرًا للمجلس بعد كل اجتماع.', 'تُعد اللجنة تقريرًا سنويًا عن أعمالها ورأيها في كفاية الرقابة الداخلية، للمجلس و[الجمعية العامة].']),
            ('7. التقييم ومراجعة الميثاق', ['تقيّم اللجنة أداءها سنويًا.', 'تراجع اللجنة هذا الميثاق [سنويًا] وتوصي المجلس بالتعديلات.']),
            ('الاعتماد', ['اعتمد هذا الميثاق من [مجلس الإدارة / الجمعية العامة] بتاريخ [التاريخ].']),
        ],
        'foot': 'نموذج من إعداد MFT (Modern Financial Technology). مجاني للاستخدام والتعديل، وليس استشارة قانونية.'
    }
}


def rtl_para(p):
    pPr = p._p.get_or_add_pPr()
    bidi = OxmlElement('w:bidi')
    bidi.set(qn('w:val'), '1')
    pPr.append(bidi)
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    for r in p.runs:
        rPr = r._r.get_or_add_rPr()
        rtl = OxmlElement('w:rtl')
        rtl.set(qn('w:val'), '1')
        rPr.append(rtl)


def make_charter(lang):
    C = CHARTER[lang]
    rtl = lang == 'ar'
    doc = Document()
    st = doc.styles['Normal']
    st.font.name = 'Arial'
    st.font.size = Pt(11)
    paras = [doc.add_heading(C['title'], 0), doc.add_paragraph(C['intro'])]
    for h, items in C['sections']:
        level = 2 if __import__('re').match(r'^\d+\.\d', h) else 1
        paras.append(doc.add_heading(h, level))
        for it in items:
            paras.append(doc.add_paragraph(it, style='List Bullet'))
    paras.append(doc.add_paragraph(C['foot']))
    if rtl:
        for p in paras:
            rtl_para(p)
    doc.save(os.path.join(OUT, f'audit-committee-charter-{lang}.docx'))


for lang in ('en', 'ar'):
    make_coa(lang)
    make_close(lang)
    make_inv(lang)
    make_charter(lang)
print('templates written to', os.path.abspath(OUT))
