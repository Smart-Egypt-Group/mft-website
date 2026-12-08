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
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function val(form, name) {
    var el = form.querySelector('[name="' + name + '"]:checked') || form.querySelector('[name="' + name + '"]');
    return el ? el.value : '';
  }
  function reset(form) {
    form.addEventListener('reset', function () { var b = form.querySelector('.tool-result'); if (b) b.hidden = true; });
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
      if (val(simp, 'einvoice') === 'yes' && val(simp, 'lockin') === 'yes') show(simp, d.rEligible);
      else show(simp, d.rConditions);
      track('simplified');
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
})();
