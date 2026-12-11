/* MFT website — progressive enhancement only. The site works without this file. */
(function () {
  'use strict';

  /* ---------- Training (graduate program) and Careers links in the header menu and footer ----------
     The training/ and careers/ pages live on gh-pages only (not built from src), so the build cannot link
     them without failing the internal-link check; this adds the links in the browser instead. Ported from
     the live main.js (gh-pages, Nov 2026) so full deploys from main keep them. */
  (function () {
    var lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
    var href = '/' + lang + '/training/';
    var label = lang === 'en' ? 'Graduate program' : 'برنامج الخريجين'; // not client training (Odoo / Claude training live on the service pages)
    var footLabel = lang === 'en' ? 'Graduate Program' : 'برنامج التدريب';
    var here = location.pathname.indexOf(href) === 0;
    var has = function (root) { return root && root.querySelector('a[href="' + href + '"]'); };
    var make = function (text) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = href; a.textContent = text; if (here) a.setAttribute('aria-current', 'page');
      li.appendChild(a); return li;
    };
    var menu = document.querySelector('#site-nav > ul');
    if (menu && !has(menu)) {
      var contact = menu.querySelector('a[href="/' + lang + '/contact/"]');
      menu.insertBefore(make(label), contact ? contact.parentNode : null);
    }
    var foot = document.querySelector('.site-footer');
    if (foot && !has(foot)) {
      var after = foot.querySelector('a[href="/' + lang + '/intelligence/"]');
      if (after && after.parentNode.parentNode) after.parentNode.parentNode.insertBefore(make(footLabel), after.parentNode.nextSibling);
    }
    // Careers: same bridge, placed before Training in the menu and the footer.
    var cHref = '/' + lang + '/careers/';
    var cLabel = lang === 'en' ? 'Careers' : 'الوظائف';
    var cHas = function (root) { return root && root.querySelector('a[href="' + cHref + '"]'); };
    var cMake = function () {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = cHref; a.textContent = cLabel; if (location.pathname.indexOf(cHref) === 0) a.setAttribute('aria-current', 'page');
      li.appendChild(a); return li;
    };
    [menu, foot && foot.querySelector('a[href="' + href + '"]') && foot.querySelector('a[href="' + href + '"]').parentNode.parentNode].forEach(function (ul) {
      if (!ul || cHas(ul)) return;
      var tr = ul.querySelector('a[href="' + href + '"]');
      ul.insertBefore(cMake(), tr ? tr.parentNode : null);
    });
  })();
  /* ---------- Faster next page: fetch a same-site page when the visitor shows intent ----------
     Hover (after a short pause) or touch start on an internal link adds <link rel="prefetch"> once.
     Skipped on Save-Data and slow connections. HTML only, so no tracking pixel fires early. */
  (function () {
    var c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return;
    var probe = document.createElement('link');
    if (!probe.relList || !probe.relList.supports || !probe.relList.supports('prefetch')) return;
    var done = {}, timer = null;
    var target = function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.origin !== location.origin) return null;
      if (a.pathname === location.pathname || /\.[a-z0-9]{2,5}$/i.test(a.pathname)) return null;
      return a.origin + a.pathname;
    };
    var fetchIt = function (href) {
      if (!href || done[href]) return;
      done[href] = 1;
      var l = document.createElement('link');
      l.rel = 'prefetch'; l.href = href; l.as = 'document';
      document.head.appendChild(l);
    };
    document.addEventListener('mouseover', function (e) {
      var href = target(e); if (!href) return;
      clearTimeout(timer); timer = setTimeout(function () { fetchIt(href); }, 80);
    }, { passive: true });
    document.addEventListener('mouseout', function () { clearTimeout(timer); }, { passive: true });
    document.addEventListener('touchstart', function (e) { fetchIt(target(e)); }, { passive: true });
  })();

  /* ---------- Back to top on long pages ----------
     Appears after about two screens. A sentinel and IntersectionObserver, so no scroll listener. */
  (function () {
    if (!('IntersectionObserver' in window)) return;
    if (document.documentElement.scrollHeight < window.innerHeight * 4) return;
    var en = document.documentElement.lang === 'en';
    var mark = document.createElement('div');
    mark.className = 'top-sentinel'; mark.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(mark, document.body.firstChild);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'to-top'; b.hidden = true;
    b.setAttribute('aria-label', en ? 'Back to top' : 'العودة إلى الأعلى');
    b.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M5 12l7-7 7 7"/></svg>';
    b.addEventListener('click', function () {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
      var main = document.getElementById('main'); if (main) main.focus({ preventScroll: true });
    });
    document.body.appendChild(b);
    new IntersectionObserver(function (entries) { b.hidden = entries[0].isIntersecting; }).observe(mark);
  })();

  /* ---------- Contact form draft ----------
     What the visitor typed survives a reload or a trip to another page in the same tab.
     Kept in sessionStorage only; cleared when the form resets after a successful send. */
  (function () {
    var f = document.getElementById('lead-form');
    if (!f) return;
    var KEY = 'mft-draft:' + location.pathname;
    var keep = function (el) { return el.name && /^(text|email|tel|textarea|select-one)$/.test(el.type) && el.tabIndex !== -1 && !/^(website|company_website|url)$/.test(el.name); };
    try {
      var saved = JSON.parse(sessionStorage.getItem(KEY) || '{}');
      Array.prototype.forEach.call(f.elements, function (el) { if (keep(el) && !el.value && saved[el.name]) el.value = saved[el.name]; });
      var save = function () {
        var d = {};
        Array.prototype.forEach.call(f.elements, function (el) { if (keep(el) && el.value) d[el.name] = el.value; });
        sessionStorage.setItem(KEY, JSON.stringify(d));
      };
      f.addEventListener('input', save);
      f.addEventListener('change', save);
      f.addEventListener('reset', function () { sessionStorage.removeItem(KEY); });
    } catch (e) {}
  })();

  /* ---------- Mobile navigation ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    var nav = document.getElementById('site-nav');
    var focusables = function () {
      return Array.prototype.filter.call(header.querySelectorAll('a[href], button:not([disabled])'), function (el) { return el.offsetParent !== null; });
    };
    var setOpen = function (open) {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      // The page behind the open menu does not scroll, and focus moves into the menu.
      document.documentElement.classList.toggle('nav-locked', open);
      if (open && nav) { var first = nav.querySelector('a[href]'); if (first) first.focus(); }
    };
    // Keep Tab inside the header while the menu is open (brand, toggle, menu links).
    header.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || !header.classList.contains('nav-open')) return;
      var f = focusables(); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1080 && header.classList.contains('nav-open')) setOpen(false);
    });
  }

  /* ---------- Motion ----------
     Scroll reveals live in motion.js (GSAP + ScrollTrigger, loaded only on pages that opt in).
     Here: only the hero's load-time counters, using the shared counter when motion.js is present. */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function localCountUp(el) {
    if (el.getAttribute('data-counted')) return;
    el.setAttribute('data-counted', '1');
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (isNaN(target)) return;
    var fmt = function (v) { var s = v.toFixed(decimals); return decimals ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
    if (reduce) { el.textContent = fmt(target); return; }
    var start = null, dur = 1100;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(frame); else el.textContent = fmt(target);
    }
    requestAnimationFrame(frame);
  }
  var countUp = window.mftCountUp || localCountUp;
  var heroSeen = document.documentElement.classList.contains('hero-seen');
  Array.prototype.forEach.call(document.querySelectorAll('.hero [data-count]'), function (el) {
    if (heroSeen) { el.setAttribute('data-counted', '1'); return; }   // settled hero on later pages: final numbers, no replay
    setTimeout(function () { countUp(el); }, 350);
  });

  /* ---------- Reports generated on SEG, live ----------
     Contract: seg-audit docs/api/public-reports-count.md. Elements [data-reports-live] carry the
     endpoint (site.config reportsCounter).
       200 {"reports": N}        fill every [data-reports="count"], show the elements, remember N
       429                       keep what is shown; wait Retry-After before the next call
       502 / 503 (any 5xx)       hide: the platform is down, so no number is shown
       network / CORS failure    keep the last number this visitor saw, else stay hidden
     Polls every data-reports-poll seconds (30 to 60) while the tab is visible. */
  (function () {
    var els = document.querySelectorAll('[data-reports-live]');
    if (!els.length) return;
    var api = els[0].getAttribute('data-reports-api') || '';
    var poll = Math.min(60, Math.max(30, parseInt(els[0].getAttribute('data-reports-poll'), 10) || 45)) * 1000;
    var built = { reports: parseInt(els[0].getAttribute('data-reports-last'), 10), at: Date.parse(els[0].getAttribute('data-reports-asof') || '') || 0 };
    var KEY = 'mft-reports';
    var timer = null, shown = false;
    function ok(d) { return d && typeof d.reports === 'number' && isFinite(d.reports) && d.reports >= 0 && Math.floor(d.reports) === d.reports; }
    function read() { try { return JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
    function write(v) { try { window.localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
    function each(fn) { Array.prototype.forEach.call(els, fn); }
    function show(d) {
      var txt = String(d.reports).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      Array.prototype.forEach.call(document.querySelectorAll('[data-reports="count"]'), function (el) { el.textContent = txt; });
      each(function (el) { el.hidden = false; });
      shown = true;
    }
    function hide() { each(function (el) { el.hidden = true; }); shown = false; }
    function last() {
      var l = read();
      return ok(l) && l.at > built.at ? l : ok(built) ? built : null;
    }
    function keepLast() { if (!shown) { var l = last(); if (l) show(l); } }
    function next(ms) { clearTimeout(timer); timer = setTimeout(tick, ms); }
    function tick() {
      if (document.hidden) return;   // resumes on visibilitychange
      fetch(api, { credentials: 'omit', cache: 'no-store' })
        .then(function (r) {
          if (r.status === 200) {
            return r.json().then(function (b) {
              var d = { reports: b && b.reports, at: Date.now() };
              if (!ok(d)) throw new Error('bad body');
              write(d); show(d); next(poll);
            });
          }
          if (r.status === 429) {
            var wait = parseInt(r.headers.get('Retry-After'), 10);
            keepLast(); next(Math.max(poll, (isFinite(wait) ? wait : 60) * 1000));
            return;
          }
          if (r.status >= 500) { hide(); next(poll); return; }
          throw new Error('HTTP ' + r.status);
        })
        .catch(function () { keepLast(); next(poll); });
    }
    if (!api || !window.fetch) { keepLast(); return; }
    keepLast();   // last known first, so the number does not flash in
    tick();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) next(0); });
  })();

  /* ---------- Campaign attribution ----------
     Ads land here with utm_* in the URL. Carry them, for this tab's session, onto every app
     sign-up link, so the sign-up is credited to the ad and not to the site's own
     utm_source=website. The site placement (hero, tb-check…) moves to `cta`. Without incoming
     UTMs the links keep the site's own tags. */
  (function () {
    var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    var params = new URLSearchParams(window.location.search);
    var utm = null;
    KEYS.forEach(function (k) {
      var v = params.get(k);
      if (v) { utm = utm || {}; utm[k] = v.slice(0, 100); }
    });
    try {
      if (utm) window.sessionStorage.setItem('mft-utm', JSON.stringify(utm));
      else utm = JSON.parse(window.sessionStorage.getItem('mft-utm') || 'null');
    } catch (e) { /* storage blocked: use this page's UTMs only */ }
    if (!utm || !utm.utm_source) return;
    Array.prototype.forEach.call(document.querySelectorAll('a[href^="https://app.seg-audit.com/"]'), function (a) {
      var u;
      try { u = new URL(a.href); } catch (e) { return; }
      if (!/\/signup\/?$/.test(u.pathname)) return;
      var placement = u.searchParams.get('utm_content');
      KEYS.forEach(function (k) { u.searchParams.delete(k); });
      KEYS.forEach(function (k) { if (utm[k]) u.searchParams.set(k, utm[k]); });
      if (placement) u.searchParams.set('cta', placement);
      a.href = u.toString();
    });
  })();

  /* ---------- Founding applications: open, closed or off ----------
     Decision (8 Nov 2026): applications close at a deadline; there is no seat count. The platform's
     public endpoint (contract: seg-audit docs/api/founding-applications.md):
       200 {open:true,  deadline}  open until the deadline
       200 {open:false, deadline}  the deadline passed: applications closed
       200 {open:false}            the offer is switched off
     The older answer {open, total, left} works too: only `open` and an optional `deadline` are read;
     without a deadline the one from site.config applies (data-founding-deadline). Past the deadline
     by this browser's clock the state is 'closed' as well.
     anything else / network / CORS failure: the last good answer this browser saw (localStorage),
     else site.config's deadline, quietly.
     States: open | closed | off, on <html data-seats-state>. [data-seats-hide="off closed"] hides an
     element in those states, [data-seats-show="closed"] shows it only then. A platform deadline is
     written into every [data-close="day|month|time"] span in Cairo time, whatever its UTC offset.
     apply.js reports a 410 (applications closed) with a 'mft:founding-closed' event. */
  (function () {
    var me = document.querySelector('script[data-seats-api]');
    if (!me) return;
    var api = me.getAttribute('data-seats-api');
    // v2: the answer is now {open, deadline}; the old 'mft-seats' cache held seat counts.
    var KEY = 'mft-founding-v2', TTL = 60 * 1000;
    var MONTHS = (me.getAttribute('data-founding-months') || '').split('|');
    var built = { open: true, deadline: me.getAttribute('data-founding-deadline') || '', at: 0 };
    var timer = null;
    try { window.localStorage.removeItem('mft-seats'); window.sessionStorage.removeItem('mft-seats'); } catch (e) { /* storage blocked */ }
    function read(store) { try { return JSON.parse(window[store].getItem(KEY) || 'null'); } catch (e) { return null; } }
    function write(store, v) { try { window[store].setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
    function valid(d) { return d && typeof d.open === 'boolean'; }
    function when(iso) { var t = Date.parse(iso || ''); return isNaN(t) ? null : t; }

    function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
    // The deadline as Cairo wall-clock parts, e.g. 2026-11-30T21:59:59+00:00 → 30, November, 23:59.
    function cairo(t) {
      var o = {};
      try {
        new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
          .formatToParts(new Date(t)).forEach(function (p) { o[p.type] = p.value; });
      } catch (e) { return null; }
      if (!o.day || !o.month || !MONTHS[+o.month - 1]) return null;
      return { day: String(+o.day), month: MONTHS[+o.month - 1], time: ('0' + (+o.hour % 24)).slice(-2) + ':' + o.minute };
    }
    // d = {open, deadline}: the platform's answer, or the fallback.
    function apply(d, fromPlatform) {
      var given = when(d.deadline), end = given !== null ? given : when(built.deadline);
      var state = !d.open ? (given !== null ? 'closed' : 'off') : end !== null && Date.now() >= end ? 'closed' : 'open';
      document.documentElement.setAttribute('data-seats-state', state);
      if (given !== null) {
        var c = cairo(given);
        if (c) each('[data-close]', function (el) { var k = el.getAttribute('data-close'); if (c[k]) el.textContent = c[k]; });
      }
      each('[data-seats-hide]', function (el) { el.hidden = el.getAttribute('data-seats-hide').split(' ').indexOf(state) !== -1; });
      each('[data-seats-show]', function (el) { el.hidden = el.getAttribute('data-seats-show').split(' ').indexOf(state) === -1; });
      // Still open with the deadline less than a day away: flip to closed at the deadline itself.
      if (timer) clearTimeout(timer);
      if (state === 'open' && end !== null && end - Date.now() < 864e5) timer = setTimeout(function () { apply(d, fromPlatform); }, end - Date.now() + 1000);
      try { document.dispatchEvent(new CustomEvent('mft:seats', { detail: { state: state, deadline: given !== null ? d.deadline : built.deadline, stale: !fromPlatform } })); } catch (e) { /* old browser */ }
    }
    function fallback() {
      var last = read('localStorage');
      apply(valid(last) ? last : built, false);
    }
    // apply.js: the platform answered 410 (closed) to an application.
    document.addEventListener('mft:founding-closed', function (e) {
      var dl = e.detail && e.detail.deadline;
      apply({ open: false, deadline: when(dl) !== null ? dl : built.deadline }, true);
    });

    var cached = read('sessionStorage');
    if (valid(cached) && Date.now() - cached.at < TTL) { apply(cached, true); return; }
    if (!window.fetch) { fallback(); return; }
    var ctl = window.AbortController ? new AbortController() : null;
    var abort = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch(api, { credentials: 'omit', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (r.status !== 200) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        if (!valid(d)) throw new Error('bad body');
        d = { open: d.open, deadline: typeof d.deadline === 'string' ? d.deadline : '', at: Date.now() };
        write('sessionStorage', d);
        write('localStorage', d);
        apply(d, true);
      })
      .catch(fallback)
      .then(function () { clearTimeout(abort); });
  })();

  /* ---------- Landing page and referrer, once per tab session (added to a lead's description) ---------- */
  try {
    if (!window.sessionStorage.getItem('mft-landing')) {
      window.sessionStorage.setItem('mft-landing', JSON.stringify({ page: location.pathname + location.search, ref: document.referrer ? document.referrer.slice(0, 200) : '' }));
    }
  } catch (err) { /* storage blocked */ }

  /* ---------- Lead form ---------- */
  var form = document.getElementById('lead-form');
  if (!form) return;

  var status = form.querySelector('.form-status');
  var endpoint = form.getAttribute('data-endpoint') || '';
  var mode = form.getAttribute('data-mode') || 'function';
  var SERVICE_LABELS = {
    'odoo-erp': 'Odoo ERP Solutions', 'tax-solutions': 'Innovative Tax Solutions', 'internal-audit': 'Internal Audit', 'virtual-cfo': 'Virtual CFO',
    'financial-consulting': 'Financial Consulting', 'business-analysis': 'Business Analysis',
    'training': 'User Training', 'technical-support': 'Technical Support', 'unsure': 'Not sure yet',
    'partners': 'Partner programme',
    'claude-team': 'Claude Team implementation & training'
  };
  var submitBtn = form.querySelector('button[type="submit"]');
  // ?service=<slug> (article and service buttons) preselects the service, when the form offers it.
  try {
    var pre = new URLSearchParams(location.search).get('service');
    var sel = form.querySelector('select[name="service"]');
    if (pre && sel && sel.querySelector('option[value="' + pre.replace(/[^a-z0-9-]/g, '') + '"]')) sel.value = pre;
    // ?scope=<text> (Odoo scope estimator) prefills the message, as plain text.
    var scope = new URLSearchParams(location.search).get('scope');
    var msg = form.querySelector('textarea[name="message"]');
    if (scope && msg && !msg.value) msg.value = scope.slice(0, 900);
  } catch (err) { /* old browser */ }

  function setStatus(kind, text) {
    status.className = 'form-status' + (kind ? ' ' + kind : '');
    status.textContent = text || '';
  }

  function fieldWrap(input) { return input.closest('.field'); }

  function showError(input, msg) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    wrap.classList.add('invalid');
    var err = wrap.querySelector('.field-error');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.id = input.id + '-error';
      wrap.appendChild(err);
    }
    err.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', ((input.getAttribute('aria-describedby') || '').replace(err.id, '') + ' ' + err.id).trim());
  }

  function clearError(input) {
    var wrap = fieldWrap(input);
    if (!wrap) return;
    wrap.classList.remove('invalid');
    var err = wrap.querySelector('.field-error');
    if (err) err.remove();
    input.removeAttribute('aria-invalid');
  }

  function validate() {
    var firstBad = null;
    var fields = form.querySelectorAll('[required]');
    Array.prototype.forEach.call(fields, function (input) {
      clearError(input);
      var bad = false, msg = input.getAttribute('data-required');
      if (input.type === 'checkbox') bad = !input.checked;
      else if (!input.value.trim()) bad = true;
      else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
        bad = true; msg = input.getAttribute('data-invalid') || msg;
      }
      if (bad) { showError(input, msg); if (!firstBad) firstBad = input; }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  Array.prototype.forEach.call(form.querySelectorAll('[required]'), function (input) {
    input.addEventListener('input', function () { clearError(input); });
    input.addEventListener('change', function () { clearError(input); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    setStatus('', '');
    if (!validate()) return;

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (form.querySelector('[name="website"]').value) {
      setStatus('ok', status.getAttribute('data-success'));
      form.reset();
      return;
    }

    if (!endpoint) {
      setStatus('info', status.getAttribute('data-offline'));
      return;
    }

    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.name === 'website') return;
      data[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim();
    });
    data.page = location.pathname;
    // Attribution: this visit's UTMs (an ad's, carried by the UTM block above), landing page and referrer.
    var visit = [];
    try {
      var utmS = JSON.parse(window.sessionStorage.getItem('mft-utm') || 'null');
      if (utmS) visit.push('UTM: ' + ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].filter(function (k) { return utmS[k]; }).map(function (k) { return k + '=' + utmS[k]; }).join('&'));
      var land = JSON.parse(window.sessionStorage.getItem('mft-landing') || 'null');
      if (land) { visit.push('Landing: ' + land.page); if (land.ref) visit.push('Referrer: ' + land.ref); }
    } catch (err) { /* storage blocked */ }
    data.visit = visit.join('\n');

    submitBtn.disabled = true;
    setStatus('info', status.getAttribute('data-sending'));

    var request;
    if (mode === 'odoo-direct') {
      // Odoo public website-form route (crm.lead). Field names are Odoo's.
      var service = SERVICE_LABELS[data.service] || data.service || '';
      var params = new URLSearchParams();
      var kind = form.getAttribute('data-kind') || '';
      params.set('name', (kind ? kind + ': ' : '') + (service || 'Website') + ' \u2014 ' + (data.company || data.name));
      params.set('contact_name', data.name);
      params.set('partner_name', data.company);
      params.set('email_from', data.email);
      params.set('phone', data.phone || '');
      var extra = [];
      ['agents', 'erp', 'entities', 'volume', 'cadence', 'partner_type', 'odoo_clients'].forEach(function (k) { if (data[k]) extra.push(k.charAt(0).toUpperCase() + k.slice(1) + ': ' + data[k]); });
      params.set('description', [data.message, ''].concat(extra, ['Service: ' + service, 'Country: ' + data.country, 'Language: ' + data.lang, 'Page: ' + data.page], visit).join('\n'));
      // Odoo sends no CORS header: the response is opaque, so a resolved fetch means the
      // request was delivered; a network failure rejects and shows the error message.
      request = fetch(endpoint, { method: 'POST', mode: 'no-cors', credentials: 'omit', body: params })
        .then(function () { return {}; });
    } else {
      request = fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json().catch(function () { return {}; }); });
    }

    // The same request as text, for the one-tap WhatsApp / email copy shown after sending.
    function requestText() {
      var lines = [status.getAttribute('data-prefill') || 'Website request'];
      [['name', data.name], ['company', data.company], ['email', data.email], ['phone', data.phone], ['service', SERVICE_LABELS[data.service] || data.service], ['country', data.country]]
        .forEach(function (p) { if (p[1]) lines.push(p[0] + ': ' + p[1]); });
      if (data.message) lines.push('', data.message);
      lines.push('', location.href);
      return lines.join('\n').slice(0, 1500);
    }
    function showDirectCopy() {
      var wa = status.getAttribute('data-wa'), email = status.getAttribute('data-email');
      if (!wa && !email) return;
      var box = document.createElement('span');
      box.className = 'form-direct-links form-status-actions';
      var text = requestText();
      if (wa) {
        var a = document.createElement('a');
        a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(text);
        a.target = '_blank'; a.rel = 'noopener'; a.className = 'btn btn-navy btn-sm';
        a.textContent = status.getAttribute('data-send-wa') || 'WhatsApp';
        box.appendChild(a);
      }
      if (email) {
        var m = document.createElement('a');
        m.href = 'mailto:' + email + '?subject=' + encodeURIComponent(status.getAttribute('data-prefill') || 'Website request') + '&body=' + encodeURIComponent(text);
        m.className = 'btn btn-ghost btn-sm';
        m.textContent = status.getAttribute('data-send-email') || 'Email';
        box.appendChild(m);
      }
      status.appendChild(document.createTextNode(' '));
      status.appendChild(box);
    }
    function leadEvent() {
      try { document.dispatchEvent(new CustomEvent('mft:lead', { detail: { name: (form.getAttribute('data-kind') || 'contact').toLowerCase().split(' ').join('-') + '-form', category: data.service || 'unsure' } })); } catch (err) { /* old browser */ }
    }

    request
      .then(function () {
        leadEvent();
        // Delivery not verified (opaque Odoo route): never claim "received"; offer the same request
        // as a one-tap WhatsApp message or email, built from what the visitor typed.
        var unverified = status.getAttribute('data-unverified');
        if (unverified) { setStatus('info', unverified); showDirectCopy(); status.setAttribute('tabindex', '-1'); status.focus(); return; }
        setStatus('ok', status.getAttribute('data-success'));
        form.reset();
        status.focus && status.setAttribute('tabindex', '-1');
        status.focus();
      })
      .catch(function () {
        setStatus('err', status.getAttribute('data-error'));
        showDirectCopy();
      })
      .then(function () { submitBtn.disabled = false; });
  });
})();

/* ---------- Support form (contracted Odoo clients) ---------- */
/* Separate from the lead form: this endpoint answers with CORS headers and JSON,
   so the ticket number comes back and delivery is verified rather than assumed.
   The client code comes from the link (?client=epcw) and decides which support
   team the ticket lands on. */
(function () {
  var form = document.getElementById('support-form');
  if (!form) return;

  var status = form.querySelector('.form-status');
  var endpoint = form.getAttribute('data-endpoint') || '';
  var submitBtn = form.querySelector('button[type="submit"]');
  var SUPPORT_EMAIL = 'technical-support@seg-audit.com';

  function setStatus(kind, text) {
    status.className = 'form-status' + (kind ? ' ' + kind : '');
    status.textContent = text || '';
  }
  function announce() {
    status.setAttribute('tabindex', '-1');
    if (status.focus) status.focus();
  }
  function wrapOf(input) { return input.closest ? input.closest('.field') : null; }
  function clearError(input) {
    var w = wrapOf(input);
    if (!w) return;
    w.classList.remove('invalid');
    var e = w.querySelector('.field-error');
    if (e) e.remove();
  }
  function showError(input, msg) {
    var w = wrapOf(input);
    if (!w) return;
    w.classList.add('invalid');
    var e = w.querySelector('.field-error');
    if (!e) {
      e = document.createElement('span');
      e.className = 'field-error';
      w.appendChild(e);
    }
    e.textContent = msg;
  }
  function clientCode() {
    try {
      return new URLSearchParams(location.search).get('client') || '';
    } catch (err) {
      return '';
    }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (!endpoint) { setStatus('err', status.getAttribute('data-error')); return; }

    var subject = form.querySelector('#s-subject');
    var email = form.querySelector('#s-email');
    var bad = null;

    [subject, email].forEach(function (el) { clearError(el); });
    if (!subject.value.trim()) { showError(subject, subject.getAttribute('data-required')); bad = bad || subject; }
    if (!email.value.trim()) { showError(email, email.getAttribute('data-required')); bad = bad || email; }
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) {
      showError(email, email.getAttribute('data-invalid')); bad = bad || email;
    }
    if (bad) { bad.focus(); return; }

    var data = {};
    Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (el) {
      if (!el.name) return;
      data[el.name] = el.value.trim();
    });
    data.client = clientCode();
    data.source = location.pathname + location.search;

    submitBtn.disabled = true;
    setStatus('info', status.getAttribute('data-sending'));

    fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (out) {
        if (out && out.ok) {
          var ref = out.ref || out.id || '';
          setStatus('ok', (status.getAttribute('data-success') || '').replace('{ref}', ref));
          form.reset();
          announce();
          return;
        }
        var key = out && out.error === 'busy' ? 'data-busy' : 'data-error';
        setStatus('err', (status.getAttribute(key) || '').replace('{email}', SUPPORT_EMAIL));
        announce();
      })
      .catch(function () {
        setStatus('err', (status.getAttribute('data-error') || '').replace('{email}', SUPPORT_EMAIL));
        announce();
      })
      .then(function () { submitBtn.disabled = false; });
  });
})();
