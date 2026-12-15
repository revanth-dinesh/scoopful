/**
 * Scoopful — cookie consent banner + consent-gated analytics.
 * Loaded on every page so one choice applies site-wide.
 *
 * The GA4 Measurement ID is set in assets/config.js. Until it is, no analytics script loads (nothing breaks).
 */
(function () {
  'use strict';
  var KEY = 'scoopful_cookie_consent';
  var GA_ID = (window.SCOOPFUL_CONFIG && window.SCOOPFUL_CONFIG.GA_ID) || 'G-XXXXXXXXXX';

  function loadAnalytics() {
    if (!GA_ID || /X{6,}/.test(GA_ID) || window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID);
    installTracking();
  }

  // Lead tracking. Runs only after the visitor accepted cookies and a GA4 ID is set.
  // Sends GA4 'whatsapp_click' for every WhatsApp link, and GA4's recommended 'generate_lead'
  // for partnership enquiries (franchise, distributor, white label, cafe programme, B2B, consulting).
  var LEAD_TYPES = [
    ['franchise', /franchise/i], ['distributor', /distributor/i], ['white_label', /white\s*label/i],
    ['cafe_programme', /cafe\s*programme|cafe\s*program/i], ['horeca', /horeca/i], ['b2b', /b2b|corporate|party|bulk|event|gifting/i], ['consulting', /consultation|revanth/i]
  ];
  function leadTypeFrom(text) {
    for (var i = 0; i < LEAD_TYPES.length; i++) if (LEAD_TYPES[i][1].test(text)) return LEAD_TYPES[i][0];
    return /order/i.test(text) ? 'order' : 'general';
  }
  function installTracking() {
    if (window.__scoopfulTracking) return;
    window.__scoopfulTracking = true;
    window.scoopfulTrack = function (name, params) {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var place = a.closest('.scoopy-root') ? 'scoopy' : a.closest('nav') ? 'nav' : a.closest('footer') ? 'footer' : (a.closest('section[id]') ? a.closest('section[id]').id : 'page');
      var base = { link_text: (a.textContent || '').trim().slice(0, 60), placement: place, page_path: location.pathname };
      if (/^https:\/\/wa\.me\//.test(href)) {
        var text = '';
        try { text = decodeURIComponent((href.split('text=')[1] || '').replace(/\+/g, ' ')).replace(/\(via [^)]*\)/g, ''); } catch (err) {}
        var type = leadTypeFrom(text);
        base.lead_type = type;
        window.scoopfulTrack('whatsapp_click', base);
        if (type !== 'order' && type !== 'general') window.scoopfulTrack('generate_lead', { lead_type: type, method: 'whatsapp', placement: place, page_path: location.pathname });
      } else if (/^tel:/.test(href)) window.scoopfulTrack('phone_click', base);
      else if (/^mailto:/.test(href)) window.scoopfulTrack('email_click', base);
    }, true);
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'accepted') { loadAnalytics(); return; }
  if (saved === 'declined') return;

  var css = [
    '.cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:560px;margin:0 auto;',
    'background:#241209;color:#fff4e9;border-radius:16px;padding:20px 24px;box-shadow:0 12px 32px rgba(0,0,0,.25);',
    "display:none;gap:16px;align-items:center;flex-wrap:wrap;font-family:'Work Sans',system-ui,sans-serif;}",
    '.cookie-banner.show{display:flex;}',
    '.cookie-banner p{font-size:13.5px;color:#d8c9bc;margin:0;flex:1;min-width:220px;line-height:1.5;}',
    '.cookie-banner a{color:#fff4e9;text-decoration:underline;}',
    '.cookie-actions{display:flex;gap:10px;}',
    ".cookie-actions button{border-radius:999px;padding:9px 18px;font:600 13px 'Work Sans',system-ui,sans-serif;cursor:pointer;border:none;}",
    '.cookie-accept{background:#ff6b35;color:#241209;}',
    '.cookie-decline{background:transparent;color:#fff4e9;border:1px solid rgba(255,255,255,.35)!important;}'
  ].join('');

  function announce(visible) {
    document.dispatchEvent(new CustomEvent('scoopful:cookie-banner', { detail: { visible: visible } }));
  }

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var banner = document.createElement('div');
    banner.className = 'cookie-banner show';
    banner.id = 'cookieBanner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p>We use cookies for basic analytics — nothing sold to third parties. See our ' +
      '<a href="privacy-policy.html">Privacy Policy</a>.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="cookie-decline" id="cookieDecline">Decline</button>' +
      '<button type="button" class="cookie-accept" id="cookieAccept">Accept</button>' +
      '</div>';
    document.body.appendChild(banner);

    function choose(value) {
      try { localStorage.setItem(KEY, value); } catch (e) {}
      banner.classList.remove('show');
      announce(false);
      if (value === 'accepted') loadAnalytics();
    }
    document.getElementById('cookieAccept').addEventListener('click', function () { choose('accepted'); });
    document.getElementById('cookieDecline').addEventListener('click', function () { choose('declined'); });
    announce(true);
  }

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);
})();
