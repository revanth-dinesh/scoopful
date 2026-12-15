/**
 * Scoopful: tells us which page an enquiry came from.
 *
 * Adds a short "(via scoopful.in/franchise)" line to the end of every pre-filled WhatsApp message,
 * and gives enquiry forms the same text through window.scoopfulSource(). No cookies, no storage,
 * nothing about the visitor: only the page path, the section of the page, and (if the link carried
 * ?utm_source=... or came from another site) where the visit started.
 */
(function () {
  'use strict';

  function host() { return location.hostname.replace(/^www\./, '') || 'scoopful.in'; }

  function pagePath() {
    var p = location.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    return host() + (p || '/');
  }

  function origin() {
    try {
      var q = new URLSearchParams(location.search).get('utm_source');
      if (q) return q.slice(0, 30).replace(/[^\w.\-]/g, '');
    } catch (e) {}
    try {
      if (document.referrer) {
        var h = new URL(document.referrer).hostname.replace(/^www\./, '');
        if (h && h !== host()) return h;
      }
    } catch (e) {}
    return '';
  }

  function section(el) {
    var n = el;
    while (n && n !== document.body && n.nodeType === 1) {
      if (n.id && /^(SECTION|HEADER|FOOTER|ASIDE|ARTICLE)$/.test(n.tagName)) return '#' + n.id;
      n = n.parentElement;
    }
    return '';
  }

  window.scoopfulSource = function (el) {
    var o = origin();
    return '(via ' + pagePath() + (el ? section(el) : '') + (o ? ', ' + o : '') + ')';
  };
  window.scoopfulOrigin = origin;
  window.scoopfulPagePath = pagePath;

  function tag(a) {
    if (!a || a.getAttribute('data-src-done')) return;
    var u;
    try { u = new URL(a.href, location.href); } catch (e) { return; }
    if (u.hostname !== 'wa.me') return;
    var t = (u.searchParams.get('text') || 'Hi Scoopful!').replace(/\s+$/, '');
    if (/\(via [^)]*\)\s*$/.test(t)) { a.setAttribute('data-src-done', '1'); return; }
    u.searchParams.set('text', t + '\n' + window.scoopfulSource(a));
    a.href = u.toString();
    a.setAttribute('data-src-done', '1');
  }

  function tagAll() {
    var links = document.querySelectorAll('a[href^="https://wa.me/"]');
    for (var i = 0; i < links.length; i++) tag(links[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tagAll);
  else tagAll();

  // Links added later (the Scoopy chat, form fallbacks) are tagged the moment they are clicked.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
    if (a) tag(a);
  }, true);
})();
