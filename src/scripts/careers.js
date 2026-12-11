/* Careers: lists open positions from Odoo (mft_web_forms GET /mft/jobs), shows one role with its
   details, and posts the application to /mft/form/job. The role comes from #job-<id> in the URL so
   a single role can be shared as a link. */
(function () {
  'use strict';
  var API = 'https://erp.seg-audit.com';
  var EN = document.documentElement.lang === 'en';
  var list = document.getElementById('cr-list');
  var empty = document.getElementById('cr-empty');
  var detail = document.getElementById('cr-detail');
  var form = document.getElementById('career-form');
  var done = document.getElementById('career-done');
  if (!list || !detail || !form) return;
  var status = form.querySelector('.form-status');
  var btn = form.querySelector('button[type="submit"]');
  var MAX = 5 * 1024 * 1024;
  // The server proxy currently accepts requests up to about 1 MB; a larger CV is held back and the
  // applicant is asked to send it by email or WhatsApp instead of losing the whole application.
  var PROXY_LIMIT = 950 * 1024;
  var L = EN ? {
    work: { onsite: 'On site', hybrid: 'Hybrid', remote: 'Remote' },
    emp: { full_time: 'Full time', part_time: 'Part time', internship: 'Internship' },
    more: 'View role', test: 'Includes a technical test',
    loadFail: 'We could not load the positions right now. Please refresh the page, or email info@seg-audit.com.',
    missing: 'Please complete the required fields.', phone: 'The mobile number is not valid.',
    email: 'The email address is not valid.', cv_type: 'The CV must be a PDF or Word file.',
    cv_size: 'The CV is larger than 5 MB.', busy: 'The server is busy. Please try again in a few minutes.',
    consent: 'Please agree to the use of your data.', job_closed: 'This position is no longer open.',
    sending: 'Sending…',
    fail: 'We could not send your application right now. Please try again, or message us on WhatsApp +20 106 239 9941 or info@seg-audit.com.',
    doneTitle: 'Application received', doneText: 'Thank you. We sent a confirmation to your email.',
    doneTest: 'The next step is a technical test: we emailed you a personal link. Check your inbox and spam folder.',
    cvLater: 'Your CV file is too large to upload here, so please email it to info@seg-audit.com or send it on WhatsApp +20 106 239 9941, mentioning the role.'
  } : {
    work: { onsite: 'حضوري', hybrid: 'هجين', remote: 'عن بعد' },
    emp: { full_time: 'دوام كامل', part_time: 'دوام جزئي', internship: 'تدريب' },
    more: 'تفاصيل الوظيفة', test: 'تشمل اختبارًا فنيًا',
    loadFail: 'تعذّر تحميل الوظائف الآن. حدّث الصفحة، أو راسلنا على info@seg-audit.com.',
    missing: 'برجاء استكمال الحقول المطلوبة.', phone: 'رقم الموبايل غير صحيح.',
    email: 'البريد الإلكتروني غير صحيح.', cv_type: 'السيرة الذاتية يجب أن تكون PDF أو Word.',
    cv_size: 'حجم السيرة الذاتية أكبر من 5 ميجابايت.', busy: 'يوجد ضغط على الخادم الآن، حاول مرة أخرى بعد دقائق.',
    consent: 'برجاء الموافقة على استخدام البيانات.', job_closed: 'هذه الوظيفة لم تعد متاحة.',
    sending: 'جارٍ الإرسال…',
    fail: 'تعذّر الإرسال الآن. حاول مرة أخرى، أو راسلنا على واتساب ‎+20 106 239 9941 أو info@seg-audit.com.',
    doneTitle: 'استلمنا طلبك', doneText: 'شكرًا لك. أرسلنا تأكيدًا على بريدك الإلكتروني.',
    doneTest: 'الخطوة التالية اختبار فني: أرسلنا لك رابطه الشخصي على البريد. راجع صندوق الوارد والرسائل غير المرغوب فيها.',
    cvLater: 'ملف السيرة الذاتية أكبر من المسموح به هنا، فأرسله على info@seg-audit.com أو على واتساب ‎+20 106 239 9941 مع ذكر اسم الوظيفة.'
  };
  var jobs = [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function name(j) { return EN ? j.name_en : j.name_ar; }
  function tags(j) {
    var t = [];
    if (j.work_type && L.work[j.work_type]) t.push(L.work[j.work_type]);
    if (j.employment && L.emp[j.employment]) t.push(L.emp[j.employment]);
    var loc = EN ? (j.location_en || j.location) : j.location;
    if (loc) t.push(loc);
    if (j.has_test) t.push(L.test);
    return t;
  }
  function tagList(j, ul) {
    ul.innerHTML = '';
    tags(j).forEach(function (x) { ul.appendChild(el('li', null, x)); });
    return ul;
  }
  // Odoo already sanitizes these fields; this removes anything executable as a second guard.
  function safeHtml(html) {
    var tpl = document.createElement('template');
    tpl.innerHTML = html || '';
    tpl.content.querySelectorAll('script,style,iframe,object,embed,form').forEach(function (n) { n.remove(); });
    tpl.content.querySelectorAll('*').forEach(function (n) {
      Array.prototype.slice.call(n.attributes).forEach(function (a) {
        if (/^on/i.test(a.name) || (/^(href|src)$/i.test(a.name) && /^\s*javascript:/i.test(a.value))) n.removeAttribute(a.name);
      });
    });
    return tpl.innerHTML;
  }

  function renderList() {
    list.innerHTML = '';
    if (!jobs.length) { empty.hidden = false; return; }
    jobs.forEach(function (j) {
      var b = el('button', 'cr-job');
      b.type = 'button';
      b.appendChild(el('h3', null, name(j)));
      var s = EN ? j.summary_en : j.summary_ar;
      if (s) b.appendChild(el('p', null, s));
      b.appendChild(tagList(j, el('ul', 'cr-tags')));
      b.appendChild(el('span', 'cr-more', L.more));
      b.addEventListener('click', function () { location.hash = 'job-' + j.id; });
      list.appendChild(b);
    });
  }

  function showJob(id) {
    fetch(API + '/mft/jobs?id=' + encodeURIComponent(id))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { location.hash = 'jobs'; return; }
        var j = d.job;
        document.getElementById('cr-title').textContent = name(j);
        tagList(j, document.getElementById('cr-meta'));
        var body = document.getElementById('cr-body');
        body.innerHTML = safeHtml(EN ? (j.details_en || j.details_ar) : (j.details_ar || j.details_en));
        if (!body.textContent.trim()) body.textContent = EN ? j.summary_en : j.summary_ar;
        form.job.value = j.id;
        form.hidden = false; done.hidden = true; say('');
        detail.hidden = false;
        detail.scrollIntoView({ behavior: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        document.getElementById('cr-title').focus({ preventScroll: true });
        try { document.title = name(j) + (EN ? ' | Careers | MFT' : ' | الوظائف | MFT'); } catch (e) {}
      })
      .catch(function () { location.hash = 'jobs'; });
  }

  function route() {
    var m = /^#job-(\d+)$/.exec(location.hash);
    if (m) showJob(m[1]); else detail.hidden = true;
  }

  function say(text, kind) {
    status.textContent = text || '';
    status.className = 'form-status' + (kind ? ' is-' + kind : '');
    if (text) status.focus();
  }

  function validate() {
    if (!form.name.value.trim() || !form.phone.value.trim() || !form.email.value.trim()) return L.missing;
    if (!/^[0-9+()\-\s]{7,20}$/.test(form.phone.value.trim())) return L.phone;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.value.trim())) return L.email;
    var f = form.cv.files && form.cv.files[0];
    if (f) {
      if (!/\.(pdf|docx?)$/i.test(f.name)) return L.cv_type;
      if (f.size > MAX) return L.cv_size;
    }
    if (!form.consent.checked) return L.consent;
    return '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var err = validate();
    if (err) return say(err, 'error');
    var fd = new FormData(form);
    var f = fd.get('cv');
    var cvLater = false;
    if (!(f && f.size)) fd.delete('cv');
    else if (f.size > PROXY_LIMIT) { fd.delete('cv'); cvLater = true; }
    fd.append('lang', EN ? 'en' : 'ar');
    try {
      var qs = new URLSearchParams(location.search);
      ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { if (qs.get(k)) fd.append(k, qs.get(k)); });
    } catch (x) {}
    btn.disabled = true;
    say(L.sending);
    fetch(API + '/mft/form/job', { method: 'POST', body: fd })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) {
        btn.disabled = false;
        if (!(j && j.ok)) return say(L[j && j.error] || L.fail, 'error');
        done.innerHTML = '';
        done.appendChild(el('h2', null, L.doneTitle));
        done.appendChild(el('p', null, L.doneText));
        if (j.test) done.appendChild(el('p', null, L.doneTest));
        if (cvLater) done.appendChild(el('p', null, L.cvLater));
        form.hidden = true; done.hidden = false; done.focus();
        try { if (window.fbq) window.fbq('track', 'SubmitApplication'); } catch (x) {}
      })
      .catch(function () { btn.disabled = false; say(L.fail, 'error'); });
  }, true);

  document.getElementById('cr-back').addEventListener('click', function () { detail.hidden = true; });
  window.addEventListener('hashchange', route);

  fetch(API + '/mft/jobs')
    .then(function (r) { return r.json(); })
    .then(function (d) {
      jobs = (d && d.ok && d.jobs) || [];
      renderList();
      route();
    })
    .catch(function () { list.innerHTML = ''; list.appendChild(el('p', 'cr-note', L.loadFail)); });
})();
