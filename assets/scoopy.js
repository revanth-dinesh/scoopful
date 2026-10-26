/**
 * Scoopy — Scoopful's website chat assistant (front-end widget).
 *
 * Add to any page, just before </body>:
 *   <script src="assets/scoopy.js" defer></script>
 *
 * Set DEFAULT_ENDPOINT below to the URL of the deployed Scoopy Worker (worker/scoopy-worker.js).
 * (A data-endpoint attribute on the script tag overrides it, if ever needed.)
 * Until it is set, Scoopy still opens but sends people to WhatsApp instead of answering.
 * No API key lives in this file — the Worker holds it.
 */
(function () {
  'use strict';
  if (window.__scoopyLoaded) return;
  window.__scoopyLoaded = true;

  // >>> After deploying the Worker, replace this with its URL (the only place to edit). <<<
  var DEFAULT_ENDPOINT = 'REPLACE_WITH_WORKER_URL';

  var scriptEl = document.currentScript || document.querySelector('script[src*="scoopy.js"]');
  var ENDPOINT = (scriptEl && scriptEl.getAttribute('data-endpoint')) || DEFAULT_ENDPOINT;
  var CONFIGURED = !!ENDPOINT && ENDPOINT.indexOf('REPLACE_WITH') === -1;

  var WA_URL = 'https://wa.me/919019414130';
  var STORE_KEY = 'scoopy_chat_v1';
  var MAX_USER_MESSAGES = 30;
  var LINK_HOSTS = ['wa.me', 'maps.app.goo.gl', 'www.scoopful.in', 'scoopful.in', 'revanthdinesh.info', 'www.revanthdinesh.info'];
  var GREETING = "Hi, I'm Scoopy, Scoopful's AI assistant. Ask me about flavours, prices, outlets or partnerships. For orders, WhatsApp is the surest route.";
  var CHIPS = ['What flavours do you have?', 'Where are your outlets?', 'How do I partner with Scoopful?', 'I want to place an order'];

  var CSS = [
    ".scoopy-root{position:fixed;right:20px;bottom:20px;z-index:90;font-family:'Work Sans',system-ui,sans-serif;color:#241209;}",
    '.scoopy-root *{box-sizing:border-box;}',
    '.scoopy-launcher{display:flex;align-items:center;gap:10px;background:#241209;color:#fff4e9;border:none;border-radius:999px;padding:8px 18px 8px 8px;',
    "font:600 15px 'Work Sans',system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 2px #fff4e9,0 8px 24px rgba(36,18,9,.3);}",
    '.scoopy-launcher:hover{background:#b23611;}',
    '.scoopy-launcher:focus-visible,.scoopy-close:focus-visible,.scoopy-chip:focus-visible,.scoopy-send:focus-visible,.scoopy-input:focus-visible{outline:3px solid #ff6b35;outline-offset:2px;}',
    '.scoopy-avatar{width:36px;height:36px;border-radius:50%;flex:none;display:block;}',
    '.scoopy-panel{position:absolute;right:0;bottom:68px;width:380px;max-width:calc(100vw - 32px);height:min(560px,calc(100vh - 120px));',
    'background:#fff4e9;border:1px solid #ead9c8;border-radius:20px;box-shadow:0 20px 50px rgba(36,18,9,.28);display:none;flex-direction:column;overflow:hidden;}',
    '.scoopy-panel.open{display:flex;}',
    '.scoopy-head{background:#241209;color:#fff4e9;padding:14px 16px;display:flex;align-items:center;gap:12px;}',
    ".scoopy-head .t{font-family:'Fraunces',Georgia,serif;font-weight:600;font-size:18px;line-height:1.1;}",
    '.scoopy-head .s{font-size:12px;color:#d8c9bc;}',
    '.scoopy-close{margin-left:auto;background:none;border:none;color:#fff4e9;font-size:22px;line-height:1;cursor:pointer;padding:6px 10px;border-radius:8px;}',
    '.scoopy-log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;}',
    '.scoopy-msg{max-width:86%;padding:10px 14px;border-radius:16px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;}',
    '.scoopy-msg.bot{background:#fff;color:#241209;border:1px solid #ead9c8;border-bottom-left-radius:4px;align-self:flex-start;}',
    '.scoopy-msg.user{background:#ff6b35;color:#241209;border-bottom-right-radius:4px;align-self:flex-end;}',
    '.scoopy-msg a{color:#b23611;font-weight:600;text-decoration:underline;}',
    '.scoopy-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 8px;}',
    ".scoopy-chip{background:transparent;border:1.5px solid #241209;color:#241209;border-radius:999px;padding:7px 13px;font:600 13px 'Work Sans',system-ui,sans-serif;cursor:pointer;}",
    '.scoopy-chip:hover{background:#241209;color:#fff4e9;}',
    '.scoopy-typing{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid #ead9c8;border-radius:16px;border-bottom-left-radius:4px;}',
    '.scoopy-typing i{width:7px;height:7px;border-radius:50%;background:#6b5a4e;display:block;}',
    '@media (prefers-reduced-motion:no-preference){.scoopy-typing i{animation:scoopy-bounce 1s infinite ease-in-out;}.scoopy-typing i:nth-child(2){animation-delay:.15s;}.scoopy-typing i:nth-child(3){animation-delay:.3s;}}',
    '@keyframes scoopy-bounce{0%,80%,100%{transform:translateY(0);opacity:.5;}40%{transform:translateY(-4px);opacity:1;}}',
    '.scoopy-form{display:flex;gap:8px;padding:12px 14px 6px;border-top:1px solid #ead9c8;}',
    ".scoopy-input{flex:1;min-width:0;border:1.5px solid #ead9c8;border-radius:12px;padding:10px 12px;font:400 14.5px 'Work Sans',system-ui,sans-serif;background:#fff;color:#241209;}",
    ".scoopy-send{background:#241209;color:#fff4e9;border:none;border-radius:12px;padding:0 16px;font:600 14px 'Work Sans',system-ui,sans-serif;cursor:pointer;}",
    '.scoopy-send:disabled{opacity:.5;cursor:not-allowed;}',
    '.scoopy-foot{padding:0 16px 12px;font-size:11.5px;color:#6b5a4e;line-height:1.4;}',
    '.scoopy-foot a{color:#b23611;font-weight:600;}',
    '.scoopy-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}',
    '@media (max-width:600px){',
    '.scoopy-root{right:12px;bottom:12px;}',
    '.scoopy-launcher{padding:8px;}.scoopy-launcher .lbl{display:none;}',
    '.scoopy-panel{position:fixed;left:8px;right:8px;bottom:8px;width:auto;max-width:none;height:min(78vh,620px);border-radius:18px;}',
    '.scoopy-root.raised .scoopy-panel{bottom:var(--scoopy-raise,150px);height:min(calc(100vh - var(--scoopy-raise,150px) - 16px),560px);}',
    '}',
    '.scoopy-root.raised{bottom:var(--scoopy-raise,150px);}',
    '.scoopy-root.raised .scoopy-panel{height:min(520px,calc(100vh - var(--scoopy-raise,150px) - 90px));}',
    '@media (max-width:600px){.scoopy-root.raised .scoopy-panel{height:min(calc(100vh - var(--scoopy-raise,150px) - 16px),560px);}}'
  ].join('');

  var AVATAR =
    '<svg class="scoopy-avatar" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
    '<circle cx="32" cy="32" r="32" fill="#fff4e9"/><circle cx="32" cy="26" r="14" fill="#ff6b35"/>' +
    '<path d="M23 42 L32 61 L41 42 Z" fill="#4a2c1d"/></svg>';

  var state = { messages: [], open: false, busy: false, userCount: 0 };
  var els = {};

  function save() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ m: state.messages.slice(-30), o: state.open })); } catch (e) {}
  }
  function load() {
    try {
      var raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && Array.isArray(d.m)) {
        state.messages = d.m.filter(function (x) { return x && (x.role === 'user' || x.role === 'assistant') && typeof x.content === 'string'; });
        state.userCount = state.messages.filter(function (x) { return x.role === 'user'; }).length;
        state.open = !!d.o;
      }
    } catch (e) {}
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function linkLabel(u) {
    if (u.hostname === 'wa.me') return 'Chat on WhatsApp';
    if (u.hostname === 'maps.app.goo.gl') return 'Open in Maps';
    return u.hostname.replace(/^www\./, '') + (u.pathname === '/' ? '' : u.pathname) + u.hash;
  }

  // Build DOM nodes (never innerHTML) so model output can't inject markup.
  // Only links to known Scoopful-related hosts become clickable.
  function renderRich(container, text) {
    var re = /(https?:\/\/[^\s<>"']+[^\s<>"'.,;:!?)\]])/g;
    var parts = text.split(re);
    parts.forEach(function (part, i) {
      if (i % 2 === 0) { if (part) container.appendChild(document.createTextNode(part)); return; }
      var u;
      try { u = new URL(part); } catch (e) { container.appendChild(document.createTextNode(part)); return; }
      if (u.protocol !== 'https:' || LINK_HOSTS.indexOf(u.hostname) === -1) { container.appendChild(document.createTextNode(part)); return; }
      var a = el('a', null, linkLabel(u));
      a.href = u.href;
      if (u.hostname !== location.hostname) { a.target = '_blank'; a.rel = 'noopener'; }
      container.appendChild(a);
    });
  }

  function scrollDown() { els.log.scrollTop = els.log.scrollHeight; }

  function addBubble(role, text) {
    var b = el('div', 'scoopy-msg ' + (role === 'user' ? 'user' : 'bot'));
    if (role === 'user') b.textContent = text; else renderRich(b, text);
    els.log.appendChild(b);
    scrollDown();
    return b;
  }

  function showTyping() {
    var t = el('div', 'scoopy-typing');
    t.setAttribute('role', 'status');
    t.setAttribute('aria-label', 'Scoopy is typing');
    t.appendChild(el('i')); t.appendChild(el('i')); t.appendChild(el('i'));
    els.log.appendChild(t);
    els.typing = t;
    scrollDown();
  }
  function hideTyping() { if (els.typing) { els.typing.remove(); els.typing = null; } }

  function setBusy(b) {
    state.busy = b;
    els.send.disabled = b;
    els.input.disabled = b;
    if (!b && state.open) els.input.focus();
  }

  function hideChips() { if (els.chips) { els.chips.remove(); els.chips = null; } }

  function failBubble(kind) {
    var msg = kind === 'rate'
      ? 'That is a lot of messages in a short time. Give it a minute, or message us on WhatsApp: ' + WA_URL
      : "I can't reach my answers right now. For anything urgent, message us on WhatsApp: " + WA_URL;
    addBubble('bot', msg);
  }

  // Owner-facing hints in the browser console (F12). Customers never see these.
  function diagnose(err) {
    var code = err && err.code;
    var status = err && err.status;
    var hint;
    var originHint = 'This page\u2019s origin (' + location.origin + ') is not in the Worker\u2019s allowed list. Allowed by default: https://www.scoopful.in. For testing, add this origin to the EXTRA_ORIGINS variable.';
    if (code === 'forbidden') hint = originHint;
    else if (code === 'not_configured') hint = 'The Worker has no ANTHROPIC_API_KEY secret. Run: wrangler secret put ANTHROPIC_API_KEY';
    else if (code === 'upstream_error' || code === 'upstream_unreachable' || code === 'empty_reply') hint = 'The Worker reached its server but got no usable reply from the Claude API. Check the API key, billing/credits and the model name.';
    else if (code === 'bad_request') hint = 'The Worker rejected the request format.';
    else if (err && err.name === 'AbortError') hint = 'The request timed out after 25 seconds.';
    else if (!status) hint = 'The request never got a readable answer. Usually this is the wrong Worker URL, or a blocked origin. ' + originHint;
    else hint = 'Unexpected response.';
    console.warn('[Scoopy] Could not get a reply (' + ((err && err.message) || err) + '). ' + hint);
  }

  function send(text) {
    text = (text || '').trim();
    if (!text || state.busy) return;
    if (state.userCount >= MAX_USER_MESSAGES) {
      addBubble('bot', 'We have covered a lot here. To keep going, message us on WhatsApp: ' + WA_URL);
      return;
    }
    hideChips();
    addBubble('user', text);
    state.messages.push({ role: 'user', content: text });
    state.userCount++;
    els.input.value = '';
    setBusy(true);
    showTyping();

    function fail(kind) {
      // Drop the unanswered user turn so history stays strictly alternating.
      state.messages.pop();
      state.userCount--;
      hideTyping();
      failBubble(kind);
      setBusy(false);
      save();
    }

    if (!CONFIGURED) {
      console.warn('[Scoopy] No backend URL is set, so Scoopy can only point people to WhatsApp. Set DEFAULT_ENDPOINT near the top of assets/scoopy.js to your deployed Worker URL.');
      setTimeout(function () { fail('down'); }, 600);
      return;
    }

    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 25000);
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: state.messages.slice(-10) }),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) {
        if (r.status === 429) { var e = new Error('rate'); e.kind = 'rate'; throw e; }
        if (!r.ok) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            var e2 = new Error('HTTP ' + r.status + (j && j.error ? ' ' + j.error : ''));
            e2.status = r.status; e2.code = j && j.error;
            throw e2;
          });
        }
        return r.json();
      })
      .then(function (j) {
        clearTimeout(timer);
        if (!j || typeof j.reply !== 'string' || !j.reply) throw new Error('empty');
        hideTyping();
        addBubble('bot', j.reply);
        state.messages.push({ role: 'assistant', content: j.reply });
        setBusy(false);
        save();
      })
      .catch(function (err) {
        clearTimeout(timer);
        if (!(err && err.kind === 'rate')) diagnose(err);
        fail(err && err.kind === 'rate' ? 'rate' : 'down');
      });
  }

  function openPanel() {
    state.open = true;
    els.panel.classList.add('open');
    els.launcher.setAttribute('aria-expanded', 'true');
    els.input.focus();
    save();
  }
  function closePanel(returnFocus) {
    state.open = false;
    els.panel.classList.remove('open');
    els.launcher.setAttribute('aria-expanded', 'false');
    if (returnFocus) els.launcher.focus();
    save();
  }

  var bannerVisible = false;
  function updateRaise() {
    var banner = document.getElementById('cookieBanner');
    var need = bannerVisible && banner && window.innerWidth <= 900;
    if (need) els.root.style.setProperty('--scoopy-raise', (banner.offsetHeight + 28) + 'px');
    els.root.classList.toggle('raised', !!need);
  }
  function setRaised(visible) {
    bannerVisible = !!visible;
    updateRaise();
  }

  function build() {
    var style = el('style');
    style.id = 'scoopy-styles';
    style.textContent = CSS;
    document.head.appendChild(style);

    els.root = el('div', 'scoopy-root');

    els.launcher = el('button', 'scoopy-launcher');
    els.launcher.type = 'button';
    els.launcher.setAttribute('aria-label', 'Chat with Scoopy, Scoopful assistant');
    els.launcher.setAttribute('aria-expanded', 'false');
    els.launcher.setAttribute('aria-controls', 'scoopy-panel');
    els.launcher.innerHTML = AVATAR;
    els.launcher.appendChild(el('span', 'lbl', 'Ask Scoopy'));

    els.panel = el('div', 'scoopy-panel');
    els.panel.id = 'scoopy-panel';
    els.panel.setAttribute('role', 'dialog');
    els.panel.setAttribute('aria-label', 'Chat with Scoopy');

    var head = el('div', 'scoopy-head');
    head.innerHTML = AVATAR;
    var titles = el('div');
    titles.appendChild(el('div', 't', 'Scoopy'));
    titles.appendChild(el('div', 's', "Scoopful's AI assistant"));
    head.appendChild(titles);
    var close = el('button', 'scoopy-close', '\u00d7');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close chat');
    close.addEventListener('click', function () { closePanel(true); });
    head.appendChild(close);

    els.log = el('div', 'scoopy-log');
    els.log.setAttribute('role', 'log');
    els.log.setAttribute('aria-live', 'polite');
    els.log.setAttribute('aria-relevant', 'additions');

    var form = el('form', 'scoopy-form');
    form.setAttribute('novalidate', '');
    els.input = el('input', 'scoopy-input');
    els.input.type = 'text';
    els.input.maxLength = 500;
    els.input.placeholder = 'Ask about flavours, outlets\u2026';
    els.input.setAttribute('aria-label', 'Your message to Scoopy');
    els.input.autocomplete = 'off';
    els.send = el('button', 'scoopy-send', 'Send');
    els.send.type = 'submit';
    form.appendChild(els.input);
    form.appendChild(els.send);
    form.addEventListener('submit', function (e) { e.preventDefault(); send(els.input.value); });

    var foot = el('div', 'scoopy-foot');
    foot.appendChild(document.createTextNode('AI assistant, so it can get things wrong. Please confirm prices and allergens on '));
    var wa = el('a', null, 'WhatsApp');
    wa.href = WA_URL; wa.target = '_blank'; wa.rel = 'noopener';
    foot.appendChild(wa);
    foot.appendChild(document.createTextNode('. Please don\u2019t share personal details here.'));

    els.panel.appendChild(head);
    els.panel.appendChild(els.log);
    els.panel.appendChild(form);
    els.panel.appendChild(foot);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !state.open) return;
      var inside = els.root.contains(document.activeElement);
      closePanel(inside);
    });

    els.root.appendChild(els.panel);
    els.root.appendChild(els.launcher);
    document.body.appendChild(els.root);

    els.launcher.addEventListener('click', function () { state.open ? closePanel(false) : openPanel(); });

    // Conversation: greeting, then anything restored from this tab's session.
    addBubble('bot', GREETING);
    state.messages.forEach(function (m) { addBubble(m.role, m.content); });
    if (state.userCount === 0) {
      els.chips = el('div', 'scoopy-chips');
      CHIPS.forEach(function (c) {
        var b = el('button', 'scoopy-chip', c);
        b.type = 'button';
        b.addEventListener('click', function () { send(c); });
        els.chips.appendChild(b);
      });
      els.panel.insertBefore(els.chips, form);
    }
    if (state.open) { els.panel.classList.add('open'); els.launcher.setAttribute('aria-expanded', 'true'); }

    // Stay clear of the cookie banner on small screens.
    var banner = document.getElementById('cookieBanner');
    if (banner && banner.classList.contains('show')) setRaised(true);
    document.addEventListener('scoopful:cookie-banner', function (e) { setRaised(e.detail && e.detail.visible); });
    window.addEventListener('resize', updateRaise);
  }

  load();
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
