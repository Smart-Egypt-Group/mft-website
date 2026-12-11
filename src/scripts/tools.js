// Client logic for /tools/ pages. No network calls; everything runs in the browser.
(function () {
  'use strict';
  function n(v) {
    if (v == null) return NaN;
    var s = String(v).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace(/[,\s٬]/g, '');
    return s === '' ? NaN : Number(s);
  }
  function show(form, text, isHtml) {
    var box = form.querySelector('.tool-result');
    var out = box.querySelector('.tool-result-text');
    if (isHtml) out.innerHTML = text; else out.textContent = text;
    box.hidden = false;
    actions(form, box);
    box.scrollIntoView({ behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
  }
  /* After a result: the inputs go into the address bar (nothing is sent anywhere), so the same
     calculation can be reopened or shared, and the result can be printed with its sources. */
  var EN = document.documentElement.lang === 'en';
  function fields(form) {
    return Array.prototype.filter.call(form.elements, function (el) { return el.name && /^(INPUT|SELECT)$/.test(el.tagName) && el.type !== 'hidden'; });
  }
  function actions(form, box) {
    try {
      var p = new URLSearchParams();
      fields(form).forEach(function (el) {
        if (el.type === 'radio' || el.type === 'checkbox') { if (el.checked) p.append(el.name, el.value); }
        else if (el.value !== '') p.set(el.name, el.value);
      });
      history.replaceState(null, '', location.pathname + '?' + p.toString());
    } catch (e) { return; }
    if (box.querySelector('.tool-actions')) return;
    var row = document.createElement('p');
    row.className = 'tool-actions';
    var mk = function (label, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-link'; b.textContent = label;
      b.addEventListener('click', function () { fn(b); });
      row.appendChild(b); return b;
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      mk(EN ? 'Copy a link to this result' : 'انسخ رابط هذه النتيجة', function (b) {
        navigator.clipboard.writeText(location.href).then(function () {
          var old = b.textContent; b.textContent = EN ? 'Link copied' : 'تم نسخ الرابط';
          setTimeout(function () { b.textContent = old; }, 2000);
        }, function () {});
      });
    }
    mk(EN ? 'Print' : 'اطبع', function () { window.print(); });
    box.appendChild(row);
  }
  function restore(form) {
    var p;
    try { p = new URLSearchParams(location.search); } catch (e) { return; }
    var any = false;
    fields(form).forEach(function (el) {
      var all = p.getAll(el.name);
      if (!all.length) return;
      any = true;
      if (el.type === 'radio' || el.type === 'checkbox') el.checked = all.indexOf(el.value) !== -1;
      else el.value = all[0];
    });
    if (any) setTimeout(function () {
      if (form.requestSubmit) form.requestSubmit(); else form.dispatchEvent(new Event('submit', { cancelable: true }));
    }, 0);
  }
  function val(form, name) {
    var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]');
    return el ? el.value : '';
  }
  function reset(form) {
    form.addEventListener('reset', function () {
      var b = form.querySelector('.tool-result'); if (b) b.hidden = true;
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
    });
  }
  function track(name) {
    try { window.dispatchEvent(new CustomEvent('mft:tool', { detail: { tool: name } })); } catch (e) { /* old browser */ }
  }

  // ZATCA Wave 25: revenue above the threshold in any year 2022 to 2025.
  var wave = document.querySelector('form[data-tool="wave"]');
  if (wave) {
    reset(wave);
    wave.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = wave.dataset;
      if (val(wave, 'earlier') === 'yes') { show(wave, d.rDone); return track('wave'); }
      var limit = Number(d.threshold), any = false, over = false;
      ['y2022', 'y2023', 'y2024', 'y2025'].forEach(function (k) {
        var x = n(wave.querySelector('#' + k).value);
        if (!isNaN(x)) { any = true; if (x > limit) over = true; }
      });
      show(wave, !any ? d.rEmpty : over ? d.rIn : d.rOut);
      track('wave');
    });
  }

  // Egypt simplified regime: general conditions only.
  var simp = document.querySelector('form[data-tool="simplified"]');
  if (simp) {
    reset(simp);
    simp.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = simp.dataset;
      var x = n(simp.querySelector('#turnover').value);
      if (isNaN(x)) return show(simp, d.rEmpty);
      if (x > Number(d.cap)) return show(simp, d.rOver);
      if (val(simp, 'group') !== 'no') return show(simp, d.rExcluded);
      var rate = 0;
      d.bands.split(',').some(function (b) { var p = b.split(':'); if (x < Number(p[0]) || Number(p[0]) === Number(d.cap)) { rate = Number(p[1]); return true; } return false; });
      var est = d.rEstimate.replace('{rate}', (rate * 100).toLocaleString('en', { maximumFractionDigits: 2 }) + '%').replace('{tax}', Math.round(x * rate).toLocaleString('en'));
      show(simp, ((val(simp, 'einvoice') === 'yes' && val(simp, 'lockin') === 'yes') ? d.rEligible : d.rConditions) + ' ' + est);
      track('simplified');
    });
  }

  // Egypt salary tax (Law 7 of 2024 brackets, falling-bracket rule above EGP 600,000 taxable).
  var BANDS = [[40000, 0], [55000, 0.10], [70000, 0.15], [200000, 0.20], [400000, 0.225], [1200000, 0.25], [Infinity, 0.275]];
  function bandTax(T, start) { // start: index of the first band kept; it is taxed from zero up to its ceiling
    var tax = 0, lo = 0;
    for (var i = start; i < BANDS.length; i++) {
      var hi = BANDS[i][0];
      if (T > lo) tax += (Math.min(T, hi) - lo) * BANDS[i][1];
      lo = hi;
    }
    return tax;
  }
  function egyptSalaryTax(T) {
    if (T <= 0) return { tax: 0, falling: false };
    if (T <= 600000) return { tax: bandTax(T, 0), falling: false };
    var start = T <= 700000 ? 1 : T <= 800000 ? 2 : T <= 900000 ? 3 : T <= 1200000 ? 4 : 5;
    return { tax: bandTax(T, start), falling: true };
  }
  var pay = document.querySelector('form[data-tool="payroll"]');
  if (pay) {
    reset(pay);
    pay.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = pay.dataset;
      var gross = n(pay.querySelector('#gross').value);
      if (isNaN(gross) || gross <= 0) return show(pay, d.oEmpty);
      var ins = n(pay.querySelector('#insured').value);
      if (isNaN(ins)) ins = gross;
      ins = Math.min(Math.max(ins, Number(d.siMin)), Number(d.siMax));
      var si = ins * Number(d.siRate);
      var other = n(pay.querySelector('#other').value); if (isNaN(other)) other = 0;
      var taxable = Math.max(0, (gross - si) * 12 - Number(d.exemption) - other);
      var r = egyptSalaryTax(taxable);
      var fmt = function (v) { return Math.round(v).toLocaleString('en'); };
      var rows = [[d.oSi, si], [d.oTaxable, taxable], [d.oAnnual, r.tax], [d.oMonthly, r.tax / 12], [d.oNet, gross - si - r.tax / 12]];
      var html = '<table class="result-table"><tbody>' + rows.map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td class="lat" dir="ltr">' + fmt(x[1]) + '</td></tr>'; }).join('') + '</tbody></table>' + (r.falling ? '<p class="small">' + d.oRule + '</p>' : '');
      show(pay, html, true);
      track('payroll');
    });
  }

  // Saudi zakat base worksheet (general activities; regulation of 1445H, years from 1 Jan 2024).
  var zk = document.querySelector('form[data-tool="zakat"]');
  if (zk) {
    reset(zk);
    zk.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = zk.dataset;
      var g = function (id) { var v = n(zk.querySelector('#' + id).value); return isNaN(v) ? 0 : v; };
      var equity = g('z-equity'), otherAdd = g('z-additions'), deduct = g('z-deductions'), adjNP = g('z-adjnp'), bookNP = g('z-booknp');
      var days = g('z-days') || 365;
      var nonDed = zk.querySelector('#z-nondeducted').value.trim() === '' ? null : g('z-nondeducted');
      if (!equity && !adjNP) return show(zk, d.oEmpty);
      var diff = adjNP - bookNP;
      var base = equity + otherAdd - deduct + diff; // equity at year end includes the year's book profit
      var note = [];
      if (base < adjNP) { var minBase = nonDed == null ? adjNP : Math.min(nonDed + diff, adjNP); note.push(d.oMin); base = minBase; }
      var cap = equity + diff;
      if (base > cap) { base = cap; note.push(d.oMax); }
      base = Math.max(0, base);
      var rate = 0.025 * days / 354;
      var fmt = function (v) { return Math.round(v).toLocaleString('en'); };
      var rows = [[d.oBase, fmt(base)], [d.oRate, (rate * 100).toFixed(4) + '%'], [d.oZakat, fmt(base * rate)], [d.oFlat, fmt(base * 0.025)]];
      var html = '<table class="result-table"><tbody>' + rows.map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td class="lat" dir="ltr">' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>' + note.map(function (x) { return '<p class="small">' + x + '</p>'; }).join('');
      show(zk, html, true);
      track('zakat');
    });
  }

  // Odoo scope estimator: points to a tier, plus drivers and a copyable profile.
  var odoo = document.querySelector('form[data-tool="odoo"]');
  if (odoo) {
    var O = JSON.parse(odoo.querySelector('[data-odoo-text]').textContent);
    var lastText = '';
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    odoo.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = {};
      ['country', 'entities', 'users', 'current', 'history', 'custom', 'timeline'].forEach(function (k) { a[k] = val(odoo, k); });
      var apps = Array.prototype.map.call(odoo.querySelectorAll('[name="apps"]:checked'), function (x) { return x.value; });
      var pts = 0;
      pts += { '1': 0, '2': 2, '4': 4 }[a.entities] || 0;
      pts += { '10': 0, '30': 1, '60': 2 }[a.users] || 0;
      pts += Math.max(0, apps.length - 3);
      if (apps.indexOf('manufacturing') > -1) pts += 2;
      if (apps.indexOf('pos') > -1) pts += 1;
      if (apps.indexOf('hr') > -1) pts += 1;
      pts += { open: 0, year: 1, multi: 2 }[a.history] || 0;
      pts += { none: 0, some: 1, heavy: 3 }[a.custom] || 0;
      pts += a.country === 'both' ? 2 : 0;
      pts += a.timeline === '3' ? 1 : 0;
      var tier = pts <= 3 ? 's' : pts <= 7 ? 'm' : 'l';
      var integ = [];
      if (a.country === 'eg' || a.country === 'both') integ.push(O.integrations.eg);
      if (a.country === 'sa' || a.country === 'both') integ.push(O.integrations.sa);
      var drivers = [];
      if (a.entities !== '1') drivers.push(O.driverText.entities);
      if (apps.indexOf('manufacturing') > -1) drivers.push(O.driverText.manufacturing);
      if (apps.indexOf('pos') > -1) drivers.push(O.driverText.pos);
      if (apps.indexOf('hr') > -1) drivers.push(O.driverText.hr);
      if (a.history === 'multi') drivers.push(O.driverText.multi);
      if (a.custom === 'heavy') drivers.push(O.driverText.heavy);
      if (a.timeline === '3') drivers.push(O.driverText.fast);
      drivers.push(O.driverText.users);
      var appNames = apps.map(function (v) { return O.labels.apps.options[v]; });
      var html = '<p><strong>' + esc(O.tier[tier]) + '</strong>: ' + esc(O.tierNote[tier]) + '</p>' +
        '<p><strong>' + esc(O.apps) + ':</strong> ' + esc(appNames.join(document.documentElement.lang === 'ar' ? '، ' : ', ')) + '</p>' +
        (integ.length ? '<p><strong>' + esc(O.integ) + ':</strong> ' + esc(integ.join(' / ')) + '</p>' : '') +
        '<p><strong>' + esc(O.drivers) + '</strong></p><ul>' + drivers.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
      var lines = [O.tier[tier]];
      ['country', 'entities', 'users', 'current', 'history', 'custom', 'timeline'].forEach(function (k) { lines.push(O.labels[k].label + ': ' + O.labels[k].options[a[k]]); });
      lines.push(O.labels.apps.label + ': ' + appNames.join(', '));
      lastText = lines.join('\n');
      var send = odoo.querySelector('[data-send]');
      send.href = O.contact + '?service=odoo-erp&scope=' + encodeURIComponent(lastText.slice(0, 900)) + '#lead-form';
      show(odoo, html, true);
      track('odoo');
    });
    odoo.querySelector('[data-copy]').addEventListener('click', function (ev) {
      var b = ev.currentTarget;
      if (navigator.clipboard) navigator.clipboard.writeText(lastText).then(function () { b.textContent = O.copied; });
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('form[data-tool]'), restore);
})();
