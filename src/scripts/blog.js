/* Blog: search and topic filter on the index, table of contents on articles.
   Progressive enhancement only: without this file the index is the full list and the
   table of contents is a plain <details> of in-page links. No dependencies. */
(function () {
  'use strict';

  /* Fold Arabic spelling variants so «الفاتوره», «فاتورة» and «الفاتورة» all meet:
     drop diacritics and tatweel, unify alef / hamza carriers, taa marbuta, alef maqsura,
     and read Arabic-Indic digits as Latin ones. */
  function fold(s) {
    return String(s || '').toLowerCase()
      .replace(/[ً-ٰٟـ]/g, '')
      .replace(/[آأإٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/ؤ/g, 'و')
      .replace(/ئ/g, 'ي')
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/[^0-9a-zء-ي]+/g, ' ')
      .trim();
  }
  /* A query word also matches without its leading «ال» / «وال» / «بال» / «لل». */
  function stem(w) {
    var m = w.match(/^(?:و|ب|ف|ك)?ال(.{3,})$/) || w.match(/^لل(.{3,})$/);
    return m ? m[1] : w;
  }

  /* ---------- Index: search + topic filter ---------- */
  var tools = document.getElementById('blog-tools');
  var list = document.getElementById('post-list');
  if (tools && list) {
    var input = document.getElementById('blog-q');
    var count = document.getElementById('blog-count');
    var empty = document.getElementById('blog-empty');
    var chips = tools.querySelectorAll('.chip-btn');
    var cards = Array.prototype.map.call(list.children, function (li) {
      return { el: li, topic: li.getAttribute('data-topic') || '', slug: li.getAttribute('data-slug') || '', text: fold(li.textContent) };
    });
    var state = { q: '', topic: '' };
    try {
      var qs = new URLSearchParams(location.search);
      state.q = qs.get('q') || '';
      state.topic = qs.get('topic') || '';
    } catch (e) {}
    if (!Array.prototype.some.call(chips, function (c) { return c.getAttribute('data-topic') === state.topic; })) state.topic = '';

    var apply = function (announce) {
      var words = fold(state.q).split(' ').filter(Boolean).map(stem);
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (!state.topic || c.topic === state.topic) && words.every(function (w) { return c.text.indexOf(w) !== -1; });
        c.el.hidden = !ok;
        if (ok) shown++;
      });
      Array.prototype.forEach.call(chips, function (c) {
        c.setAttribute('aria-pressed', c.getAttribute('data-topic') === state.topic ? 'true' : 'false');
      });
      empty.hidden = shown !== 0;
      list.hidden = shown === 0;
      var label = shown === 1 ? tools.getAttribute('data-count-one') : (tools.getAttribute('data-count-many') || '').replace('{n}', String(shown));
      if (announce !== false) count.textContent = label;
      try {
        var p = new URLSearchParams();
        if (state.q) p.set('q', state.q);
        if (state.topic) p.set('topic', state.topic);
        var s = p.toString();
        history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
      } catch (e) {}
    };

    /* Keywords and section headings arrive on first use of the box, so the page itself stays light. */
    var loaded = false;
    var loadIndex = function () {
      if (loaded || !window.fetch) return;
      loaded = true;
      fetch(tools.getAttribute('data-index'), { credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (rows) {
          var extra = {};
          rows.forEach(function (r) { extra[r.s] = fold(r.k); });
          cards.forEach(function (c) { if (extra[c.slug]) c.text += ' ' + extra[c.slug]; });
          if (state.q) apply();
        })
        .catch(function () {});
    };

    var timer = null;
    input.addEventListener('focus', loadIndex);
    input.addEventListener('input', function () {
      state.q = input.value;
      clearTimeout(timer);
      timer = setTimeout(apply, 120);
    });
    tools.addEventListener('submit', function (e) { e.preventDefault(); state.q = input.value; apply(); });
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener('click', function () { state.topic = c.getAttribute('data-topic') || ''; apply(); });
    });

    tools.hidden = false;
    input.value = state.q;
    if (state.q) loadIndex();
    apply();
  }

  /* ---------- Glossary: filter terms as you type ---------- */
  var gl = document.querySelector('dl.glossary');
  if (gl) {
    var en = document.documentElement.lang === 'en';
    var items = Array.prototype.map.call(gl.querySelectorAll('.glossary-item'), function (el) { return { el: el, text: fold(el.textContent) }; });
    var wrap = document.createElement('div');
    wrap.className = 'field glossary-search';
    var lab = document.createElement('label'); lab.htmlFor = 'glossary-q'; lab.textContent = en ? 'Find a term' : 'ابحث عن مصطلح';
    var box = document.createElement('input'); box.type = 'search'; box.id = 'glossary-q'; box.dir = 'auto'; box.autocomplete = 'off';
    var note = document.createElement('p'); note.className = 'blog-count'; note.setAttribute('role', 'status');
    wrap.appendChild(lab); wrap.appendChild(box); wrap.appendChild(note);
    gl.parentNode.insertBefore(wrap, gl);
    box.addEventListener('input', function () {
      var words = fold(box.value).split(' ').filter(Boolean).map(stem), n = 0;
      items.forEach(function (it) { var ok = words.every(function (w) { return it.text.indexOf(w) !== -1; }); it.el.hidden = !ok; if (ok) n++; });
      note.textContent = words.length ? (en ? n + (n === 1 ? ' term' : ' terms') : 'عدد المصطلحات: ' + n) : '';
    });
  }

  /* ---------- Article: table of contents ---------- */
  var toc = document.getElementById('toc');
  if (toc) {
    /* Wide screens show it beside the text (CSS), so it starts open there. */
    var wide = window.matchMedia && window.matchMedia('(min-width: 1400px)');
    if (wide && wide.matches) toc.open = true;
    var links = toc.querySelectorAll('a[href^="#"]');
    /* On small screens the list closes after a choice, so the reader lands on the section. */
    Array.prototype.forEach.call(links, function (a) {
      a.addEventListener('click', function () { if (!(wide && wide.matches)) toc.open = false; });
    });
    if ('IntersectionObserver' in window) {
      var byId = {};
      Array.prototype.forEach.call(links, function (a) { byId[a.getAttribute('href').slice(1)] = a; });
      var current = null;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var a = byId[en.target.id];
          if (!a || a === current) return;
          if (current) current.removeAttribute('aria-current');
          a.setAttribute('aria-current', 'true');
          current = a;
        });
      }, { rootMargin: '-90px 0px -65% 0px' });
      Object.keys(byId).forEach(function (id) { var h = document.getElementById(id); if (h) io.observe(h); });
    }
  }
})();
