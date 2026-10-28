/**
 * Scoopful menu booklet. Progressive enhancement: with no JavaScript every page is simply stacked and readable.
 * With JavaScript the pages become a flip-through booklet (buttons, dots, swipe, arrow keys, #page-N links).
 */
(function () {
  'use strict';
  var book = document.querySelector('[data-book]');
  if (!book) return;
  var stage = book.querySelector('.stage');
  var leaves = [].slice.call(stage.querySelectorAll('.leaf'));
  var n = leaves.length;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var cur = 0, busy = false;
  document.documentElement.classList.add('js-book');

  // ---- controls
  var ctl = document.createElement('div');
  ctl.className = 'book-controls';
  ctl.innerHTML = '<button type="button" class="bc-btn" data-prev aria-label="Previous page">←</button>' +
    '<div class="dots" role="group" aria-label="Menu pages"></div>' +
    '<button type="button" class="bc-btn" data-next aria-label="Next page">→</button>' +
    '<p class="bc-count" aria-live="polite"></p>';
  book.appendChild(ctl);
  var prevBtn = ctl.querySelector('[data-prev]'), nextBtn = ctl.querySelector('[data-next]');
  var dots = ctl.querySelector('.dots'), count = ctl.querySelector('.bc-count');
  leaves.forEach(function (lf, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'dot';
    b.setAttribute('aria-label', 'Go to page ' + (i + 1) + ': ' + lf.getAttribute('data-title'));
    b.addEventListener('click', function () { go(i, true); });
    dots.appendChild(b);
  });

  function setHeight() { stage.style.height = leaves[cur].offsetHeight + 'px'; }
  function preload(i) {
    if (i < 0 || i >= n) return;
    [].forEach.call(leaves[i].querySelectorAll('img[loading="lazy"]'), function (im) { im.loading = 'eager'; });
  }
  function sync() {
    prevBtn.disabled = cur === 0; nextBtn.disabled = cur === n - 1;
    [].forEach.call(dots.children, function (d, i) { if (i === cur) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    count.textContent = 'Page ' + (cur + 1) + ' of ' + n + ': ' + leaves[cur].getAttribute('data-title');
    try { history.replaceState(null, '', cur === 0 ? location.pathname + location.search : '#page-' + (cur + 1)); } catch (e) {}
    preload(cur); preload(cur - 1); preload(cur + 1);
  }
  function reveal(focus) {
    var r = book.getBoundingClientRect();
    if (r.top < 0) book.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    if (focus) leaves[cur].focus({ preventScroll: true });
  }

  function go(i, focus) {
    if (i < 0 || i >= n || i === cur || busy) return;
    var dir = i > cur ? 1 : -1, out = leaves[cur], inn = leaves[i];
    var hadFocus = out.contains(document.activeElement);   // keyboard user: carry focus to the new page
    preload(i);
    inn.hidden = false;
    var done = function () { out.hidden = true; out.style.zIndex = ''; inn.style.zIndex = ''; busy = false; setHeight(); };
    cur = i; sync(); stage.style.height = inn.offsetHeight + 'px';
    if (reduce.matches || !out.animate) { done(); reveal(focus || hadFocus); return; }
    busy = true;
    var opts = { duration: 620, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards' }, a;
    if (dir > 0) {   // turn the current page away to the left, revealing the next
      out.style.zIndex = 3; inn.style.zIndex = 1;
      a = out.animate([{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(-100deg)', opacity: 0 }], opts);
    } else {         // bring the previous page back over the top
      out.style.zIndex = 1; inn.style.zIndex = 3;
      a = inn.animate([{ transform: 'rotateY(-100deg)', opacity: 0 }, { transform: 'rotateY(0deg)', opacity: 1 }], opts);
    }
    a.onfinish = function () { a.cancel(); done(); };
    reveal(focus || hadFocus);
  }

  // ---- init: show the requested page (from #page-N), hide the rest
  var m = /^#page-(\d+)$/.exec(location.hash), start = m ? Math.min(Math.max(parseInt(m[1], 10) - 1, 0), n - 1) : 0;
  leaves.forEach(function (lf, i) { lf.hidden = i !== start; });
  cur = start; sync(); setHeight();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(function () { if (!busy) setHeight(); }).observe(leaves[cur]);
  window.addEventListener('resize', function () { if (!busy) setHeight(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!busy) setHeight(); });
  window.addEventListener('load', function () { setHeight(); preload(1); });

  // ---- inputs
  prevBtn.addEventListener('click', function () { go(cur - 1, true); });
  nextBtn.addEventListener('click', function () { go(cur + 1, true); });
  [].forEach.call(document.querySelectorAll('[data-next]'), function (b) { if (!ctl.contains(b)) b.addEventListener('click', function () { go(cur + 1, true); }); });
  [].forEach.call(document.querySelectorAll('[data-goto]'), function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(parseInt(a.getAttribute('data-goto'), 10) - 1, true); reveal(false); book.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); });
  });
  book.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, false); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, false); }
  });
  var sx = 0, sy = 0, tracking = false;
  stage.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; tracking = true; sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', function (e) {
    if (!tracking) return; tracking = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 55 && Math.abs(dy) < 45) go(dx < 0 ? cur + 1 : cur - 1, false);
  });
  stage.addEventListener('pointercancel', function () { tracking = false; });
  window.addEventListener('hashchange', function () { var h = /^#page-(\d+)$/.exec(location.hash); if (h) go(Math.min(Math.max(parseInt(h[1], 10) - 1, 0), n - 1), false); });
})();
