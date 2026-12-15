/**
 * Scoopful: online-ordering buttons.
 * Fills every element marked data-order-buttons with one button per link set in
 * assets/config.js (ORDER_LINKS). A link that is empty shows nothing, so a button
 * never points at a page that does not exist.
 */
(function () {
  'use strict';
  var links = (window.SCOOPFUL_CONFIG && window.SCOOPFUL_CONFIG.ORDER_LINKS) || {};
  var names = { zomato: 'Zomato', swiggy: 'Swiggy', ownly: 'Ownly' };
  var live = Object.keys(names).filter(function (k) { return /^https:\/\//.test(links[k] || ''); });
  if (!live.length) return;
  var st = document.createElement('style');
  st.textContent = '[data-order-buttons]{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:16px}';
  document.head.appendChild(st);
  Array.prototype.forEach.call(document.querySelectorAll('[data-order-buttons]'), function (box) {
    live.forEach(function (k) {
      var a = document.createElement('a');
      a.className = 'btn btn-outline order-btn';
      a.href = links[k];
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Order on ' + names[k];
      a.addEventListener('click', function () { if (window.scoopfulTrack) window.scoopfulTrack('order_click', { partner: k }); });
      box.appendChild(a);
    });
  });
})();
